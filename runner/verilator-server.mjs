/**
 * VerifyWithJay VeriLab — Sandboxed Verilator 5.x + UVM 1.2 Simulation Runner
 * Executes real Verilator C++ compilation & simulation (via native Linux or WSL on Windows)
 */
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.VERILAB_PORT || 8787);
const HOST = '127.0.0.1';
const USE_WSL = process.platform === 'win32';
const MAX_BODY_BYTES = 512 * 1024;
const SIM_TIMEOUT_MS = 90000;

const ALLOWED_ORIGINS = new Set([
  'http://127.0.0.1:4173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
  'https://verifywithjay.in',
  'https://www.verifywithjay.in'
]);

function setCors(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function toWslPath(winPath) {
  const m = winPath.match(/^([A-Za-z]):[\\/](.*)$/);
  if (!m) return winPath.replace(/\\/g, '/');
  return `/mnt/${m[1].toLowerCase()}/${m[2].replace(/\\/g, '/')}`;
}

function runCmd(cmd, args, opts = {}) {
  return new Promise((resolve) => {
    execFile(cmd, args, { timeout: SIM_TIMEOUT_MS, maxBuffer: 8 * 1024 * 1024, ...opts }, (err, stdout, stderr) => {
      resolve({
        code: err ? (typeof err.code === 'number' ? err.code : 1) : 0,
        stdout: String(stdout || ''),
        stderr: String(stderr || ''),
        killed: Boolean(err && err.killed)
      });
    });
  });
}

function stripComments(src) {
  return String(src || '').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
}

function findTopModule(tbFiles, dutFiles = []) {
  for (const f of [...tbFiles, ...dutFiles]) {
    const clean = stripComments(f.content);
    const m = clean.match(/\bmodule\s+(?:automatic\s+|static\s+)?([a-zA-Z_]\w*)/);
    if (m) return m[1];
  }
  return 'tb_top';
}

function fileSortRank(f, topMod) {
  const name = String(f.name || '').toLowerCase();
  const clean = stripComments(f.content);
  if (/\binterface\s+[a-zA-Z_]\w*/.test(clean) || /_if\.(sv|v)$/i.test(name)) return 1;
  if (/\bpackage\s+[a-zA-Z_]\w*/.test(clean) || /_pkg\.(sv|pkg)$/i.test(name)) return 2;
  const modRe = new RegExp(`\\bmodule\\s+(?:automatic\\s+|static\\s+)?${topMod}\\b`);
  if (modRe.test(clean)) return 4;
  return 3;
}

async function runWithVerilator(payload) {
  const mode = String(payload.mode || 'verilog');
  const tbFiles = Array.isArray(payload.tbFiles) ? payload.tbFiles : [];
  const dutFiles = Array.isArray(payload.dutFiles) ? payload.dutFiles : [];
  const rawAll = [...dutFiles, ...tbFiles];
  if (!rawAll.length) return { ok: false, logs: [{ type: 'err', text: 'No source files submitted.' }] };

  const topMod = findTopModule(tbFiles, dutFiles);
  const allFiles = [...rawAll].sort((a, b) => fileSortRank(a, topMod) - fileSortRank(b, topMod));
  const hasDumpfile = allFiles.some((f) => /\$dumpfile\b/.test(stripComments(f.content)));

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'vwj-verilator-'));
  const objTag = `vwj-obj-${path.basename(tmpDir)}`;
  const linuxObjDir = USE_WSL ? `/tmp/${objTag}` : path.join(tmpDir, 'obj');

  try {
    const srcPaths = [];
    let injectedDump = false;

    for (const f of allFiles) {
      const safeName = path.basename(String(f.name || 'file.sv')).replace(/[^a-zA-Z0-9_.-]/g, '');
      if (!/\.(v|vh|sv|svh|pkg)$/i.test(safeName)) {
        return { ok: false, logs: [{ type: 'err', text: `Disallowed file extension: ${safeName}` }] };
      }
      const fp = path.join(tmpDir, safeName);
      // Force $dumpfile target to local wave.vcd cleanly inside sandbox
      let patchedContent = String(f.content || '').replace(/\$dumpfile\s*\(\s*"[^"]*"\s*\)/g, '$dumpfile("wave.vcd")');

      if (!hasDumpfile && !injectedDump) {
        const modRe = new RegExp(`\\bmodule\\s+(?:automatic\\s+|static\\s+)?${topMod}\\b`);
        if (modRe.test(stripComments(patchedContent)) && /\bendmodule\b/.test(patchedContent)) {
          const autoTrace = `\n  initial begin\n    $dumpfile("wave.vcd");\n    $dumpvars(0, ${topMod});\n  end\nendmodule`;
          patchedContent = patchedContent.replace(/\bendmodule\b(?![\s\S]*\bendmodule\b)/, autoTrace);
          injectedDump = true;
        }
      }

      await fs.writeFile(fp, patchedContent, 'utf8');
      srcPaths.push(fp);
    }

    const uvmDir = path.join(__dirname, 'uvm12_pkg');
    const execSources = [];

    if (mode === 'uvm12') {
      execSources.push(path.join(uvmDir, 'uvm_pkg.sv'));
    }
    execSources.push(...srcPaths);

    const wslTmp = USE_WSL ? toWslPath(tmpDir) : tmpDir;
    const wslObj = linuxObjDir;
    const wslUvm = USE_WSL ? toWslPath(uvmDir) : uvmDir;
    const wslSrcs = USE_WSL ? execSources.map(toWslPath) : execSources;

    const vArgs = [
      '--binary',
      '-j', '0',
      '-CFLAGS', '-O0',
      '--timing',
      '--trace',
      '-Wno-fatal',
      '-Wno-DECLFILENAME',
      '-Mdir', wslObj,
      '-o', 'sim',
      '--top-module', topMod
    ];
    if (mode === 'uvm12') {
      vArgs.push(`+incdir+${wslUvm}`);
    }
    vArgs.push(...wslSrcs);

    const quotedArgs = vArgs.map((a) => `'${a.replace(/'/g, "'\\''")}'`).join(' ');
    const bashScript = `trap 'rm -rf "${wslObj}"' EXIT; cd "${wslTmp}" && verilator ${quotedArgs} && "${wslObj}/sim"`;

    const compileCmd = USE_WSL
      ? ['wsl', ['bash', '-lc', bashScript]]
      : ['sh', ['-c', bashScript]];

    const res = await runCmd(compileCmd[0], compileCmd[1]);
    const rawLines = (res.stdout + '\n' + res.stderr).split(/\r?\n/).filter((l) => l.trim());
    const logs = rawLines.map((line) => {
      const isSummary = /UVM Report Summary/i.test(line);
      const hasZeroSummaryErr = isSummary && /UVM_ERROR\s*:\s*0\b.*UVM_FATAL\s*:\s*0\b/.test(line);
      const isErr = !hasZeroSummaryErr && (/^%Error|\bUVM_ERROR\b|\bUVM_FATAL\b/i.test(line));
      const isWarn = !isErr && !isSummary && (/^%Warning|\bUVM_WARNING\b/i.test(line));
      return { type: isErr ? 'err' : (isWarn ? 'warn' : 'info'), text: line };
    });

    if (res.killed) {
      logs.push({ type: 'err', text: `Simulation timed out after ${Math.round(SIM_TIMEOUT_MS / 1000)}s.` });
      return { ok: false, topModule: topMod, logs };
    }

    if (res.code !== 0) {
      return { ok: false, topModule: topMod, logs };
    }

    let vcdText = '';
    try {
      vcdText = await fs.readFile(path.join(tmpDir, 'wave.vcd'), 'utf8');
    } catch {}

    return { ok: true, topModule: topMod, logs, vcdText };
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

const server = http.createServer((req, res) => {
  setCors(req, res);
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  if (req.method === 'GET' && req.url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, engine: 'verilator', uvm: '1.2' }));
    return;
  }

  if (req.method === 'POST' && req.url === '/api/simulate') {
    const chunks = [];
    let bytes = 0;
    req.on('data', (c) => {
      bytes += c.length;
      if (bytes > MAX_BODY_BYTES) { res.writeHead(413); res.end('Payload too large'); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', async () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const out = await runWithVerilator(body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(out));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: err && err.message ? err.message : 'Bad request' }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end('Not Found');
});

server.listen(PORT, HOST, () => {
  console.log(`VeriLab Verilator 5.x + UVM 1.2 Runner listening on http://${HOST}:${PORT}`);
});
