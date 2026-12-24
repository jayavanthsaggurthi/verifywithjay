/**
 * VerifyWithJay VeriLab — Multi-Toolchain Real EDA Simulation Server
 * Supports Verilator 5.x (SV + UVM 1.2), Icarus Verilog (iverilog/vvp), and GHDL (VHDL)
 * Executes real compilers/simulators in isolated per-job temporary workspaces with hard timeouts.
 */
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { execFile, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.VERILAB_PORT || process.env.PORT || 8787);
const HOST = process.env.VERILAB_HOST || '127.0.0.1';
const USE_WSL = process.platform === 'win32';
const MAX_BODY_BYTES = 512 * 1024;
const MAX_FILES = 30;
const STD_TIMEOUT_MS = Number(process.env.VERILAB_TIMEOUT_MS || 35000);
const UVM_TIMEOUT_MS = Number(process.env.VERILAB_UVM_TIMEOUT_MS || 45000);
const RUN_TIMEOUT_MS = 12000;
const BUILD_JOBS = /^[0-8]$/.test(String(process.env.VERILAB_BUILD_JOBS || '')) ? String(process.env.VERILAB_BUILD_JOBS) : '0';

const ALLOWED_ORIGINS = new Set([
  'http://127.0.0.1:4173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
  'https://verifywithjay.in',
  'https://www.verifywithjay.in',
  'https://jayavanthsaggurthi.github.io'
]);

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(origin);
}

function setCors(req, res) {
  const origin = req.headers.origin;
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function toWslPath(winPath) {
  const m = winPath.match(/^([A-Za-z]):[\\/](.*)$/);
  if (!m) return winPath.replace(/\\/g, '/');
  return `/mnt/${m[1].toLowerCase()}/${m[2].replace(/\\/g, '/')}`;
}

function runShell(bashScript, timeoutMs) {
  const cmd = USE_WSL ? 'wsl' : 'sh';
  const args = USE_WSL ? ['bash', '-s'] : ['-s'];
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'] });
    const outChunks = [];
    const errChunks = [];
    let killed = false;
    let settled = false;

    const timer = setTimeout(() => {
      killed = true;
      try { child.kill('SIGKILL'); } catch {}
    }, timeoutMs);

    child.stdout.on('data', (d) => outChunks.push(d));
    child.stderr.on('data', (d) => errChunks.push(d));
    child.on('error', (err) => {
      clearTimeout(timer);
      if (settled) return;
      settled = true;
      resolve({
        code: 1,
        stdout: Buffer.concat(outChunks).toString('utf8'),
        stderr: String(err && err.message ? err.message : err),
        killed
      });
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (settled) return;
      settled = true;
      resolve({
        code: typeof code === 'number' ? code : 1,
        stdout: Buffer.concat(outChunks).toString('utf8'),
        stderr: Buffer.concat(errChunks).toString('utf8'),
        killed
      });
    });

    child.stdin.end(`${bashScript}\n`);
  });
}

function shQuote(s) {
  return `'${String(s).replace(/'/g, "'\\''")}'`;
}

function sanitizeFlags(flagStr) {
  const raw = String(flagStr || '').trim();
  if (!raw) return { ok: true, flags: [] };
  if (/[;|&$`><\n\r\\'"*?~{}()\[\]]/.test(raw)) {
    return { ok: false, error: 'Unsupported shell character in compiler/run options.' };
  }
  const tokens = raw.split(/\s+/).filter(Boolean);
  for (const tok of tokens) {
    if (!/^[-+][a-zA-Z0-9_.:=/-]+$/.test(tok)) {
      return { ok: false, error: `Invalid option token "${tok}". Only flags starting with - or + are permitted.` };
    }
  }
  return { ok: true, flags: tokens };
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

function findTopVhdlEntity(tbFiles, dutFiles = []) {
  for (const f of [...tbFiles, ...dutFiles]) {
    const clean = String(f.content || '').replace(/--.*$/gm, '');
    const m = clean.match(/\bentity\s+([a-zA-Z_]\w*)\s+is\b/i);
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

function cleanVerilatorCompileText(raw, isError) {
  const lines = raw.split(/\r?\n/).filter((l) => l.trim());
  if (isError) {
    return lines.filter((l) => !/^(make:|g\+\+|python3 .*verilator_includer|rm )/.test(l)).join('\n');
  }
  const interesting = lines.filter((l) => /^%(?:Warning|Error)|^- (?:V e r i|Verilator:)/.test(l));
  return interesting.join('\n');
}

function toTypedLogs(text, kind) {
  if (!text || !text.trim()) return [];
  return text.split(/\r?\n/).filter((l) => l.trim()).map((line) => {
    const isSummaryZero = /UVM Report Summary/i.test(line) && /UVM_ERROR\s*:\s*0\b.*UVM_FATAL\s*:\s*0\b/.test(line);
    if (isSummaryZero) return { type: 'pass', text: line };
    if (/^%Error|\bUVM_ERROR\b|\bUVM_FATAL\b|\berror:/i.test(line)) return { type: 'err', text: line };
    if (/^%Warning|\bUVM_WARNING\b|\bwarning:/i.test(line)) return { type: 'warn', text: line };
    return { type: kind === 'compile' ? 'info' : 'info', text: line };
  });
}

// Detect installed EDA tools once on boot
let TOOLS = { verilator: false, iverilog: false, vvp: false, ghdl: false, versions: {} };
async function detectTools() {
  const probe = await runShell(
    'export PATH="$PATH:/usr/local/bin:/usr/bin"\nfor cmd in verilator iverilog vvp ghdl; do if command -v "$cmd" >/dev/null 2>&1; then echo "FOUND:$cmd:$($cmd --version 2>/dev/null | head -n 1)"; fi; done',
    12000
  );
  const next = { verilator: false, iverilog: false, vvp: false, ghdl: false, versions: {} };
  for (const line of probe.stdout.split(/\r?\n/)) {
    const m = line.match(/^FOUND:([^:]+):(.*)$/);
    if (m) {
      next[m[1]] = true;
      next.versions[m[1]] = m[2].trim();
    }
  }
  TOOLS = next;
  return next;
}

function normalizePayload(payload) {
  let files = [];
  if (Array.isArray(payload.files) && payload.files.length) {
    files = payload.files.map((f) => ({
      name: String(f.name || 'file.sv'),
      content: String(f.content || ''),
      role: f.role === 'design' || f.role === 'dut' ? 'design' : 'testbench'
    }));
  } else {
    const dut = Array.isArray(payload.dutFiles) ? payload.dutFiles : [];
    const tb = Array.isArray(payload.tbFiles) ? payload.tbFiles : [];
    files = [
      ...dut.map((f) => ({ name: String(f.name || 'design.sv'), content: String(f.content || ''), role: 'design' })),
      ...tb.map((f) => ({ name: String(f.name || 'testbench.sv'), content: String(f.content || ''), role: 'testbench' }))
    ];
  }

  let language = String(payload.language || payload.mode || 'sv').toLowerCase();
  if (language === 'systemverilog') language = 'sv';
  if (language === 'uvm') language = 'uvm12';

  const simulator = String(payload.simulator || 'auto').toLowerCase();
  const enableWaveform = payload.enableWaveform !== false;
  const compileOptions = String(payload.compileOptions || '');
  const runOptions = String(payload.runOptions || '');

  return { files, language, simulator, enableWaveform, compileOptions, runOptions };
}

async function runSimulationJob(payload) {
  const { files, language, simulator, enableWaveform, compileOptions, runOptions } = normalizePayload(payload);

  if (!files.length) {
    return { ok: false, status: 'compile_error', compileLog: 'No source files provided.', simLog: '', vcd: null, logs: [{ type: 'err', text: 'No source files provided.' }] };
  }
  if (files.length > MAX_FILES) {
    return { ok: false, status: 'compile_error', compileLog: `Too many files (max ${MAX_FILES}).`, simLog: '', vcd: null, logs: [{ type: 'err', text: `Too many files (max ${MAX_FILES}).` }] };
  }

  const cFlagsCheck = sanitizeFlags(compileOptions);
  if (!cFlagsCheck.ok) {
    return { ok: false, status: 'compile_error', compileLog: cFlagsCheck.error, simLog: '', vcd: null, logs: [{ type: 'err', text: cFlagsCheck.error }] };
  }
  const rFlagsCheck = sanitizeFlags(runOptions);
  if (!rFlagsCheck.ok) {
    return { ok: false, status: 'compile_error', compileLog: rFlagsCheck.error, simLog: '', vcd: null, logs: [{ type: 'err', text: rFlagsCheck.error }] };
  }

  // Choose concrete toolchain strictly based on available tools & request
  let chosenSim = simulator;
  if (chosenSim === 'auto') {
    if (language === 'vhdl') chosenSim = 'ghdl';
    else if (language === 'uvm12') chosenSim = 'verilator';
    else if (language === 'verilog' && TOOLS.iverilog && TOOLS.vvp) chosenSim = 'iverilog';
    else if (TOOLS.verilator) chosenSim = 'verilator';
    else if (TOOLS.iverilog && TOOLS.vvp) chosenSim = 'iverilog';
    else chosenSim = 'verilator';
  }

  if (chosenSim === 'iverilog' && (!TOOLS.iverilog || !TOOLS.vvp)) {
    const msg = 'Icarus Verilog (iverilog/vvp) is not installed on this runner host. Select Verilator 5.x or deploy with runner/Dockerfile.';
    return { ok: false, status: 'compile_error', simulatorUsed: 'iverilog', compileLog: msg, simLog: '', vcd: null, logs: [{ type: 'err', text: msg }] };
  }
  if (chosenSim === 'ghdl' && !TOOLS.ghdl) {
    const msg = 'GHDL is not installed on this runner host. Deploy with runner/Dockerfile for VHDL simulation.';
    return { ok: false, status: 'compile_error', simulatorUsed: 'ghdl', compileLog: msg, simLog: '', vcd: null, logs: [{ type: 'err', text: msg }] };
  }
  if ((chosenSim === 'verilator' || chosenSim === 'verilator_lint') && !TOOLS.verilator) {
    const msg = 'Verilator is not installed on this runner host.';
    return { ok: false, status: 'compile_error', simulatorUsed: chosenSim, compileLog: msg, simLog: '', vcd: null, logs: [{ type: 'err', text: msg }] };
  }

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'vwj-sim-'));
  const objTag = `vwj-obj-${path.basename(tmpDir)}`;
  const linuxObjDir = USE_WSL ? `/tmp/${objTag}` : path.join(tmpDir, 'obj');

  try {
    const seenNames = new Set();
    const cleanFiles = [];
    for (const f of files) {
      const safeName = path.basename(f.name).replace(/[^a-zA-Z0-9_.-]/g, '');
      if (!/\.(v|vh|sv|svh|pkg|vhd|vhdl)$/i.test(safeName)) {
        const msg = `Disallowed file extension: ${safeName}`;
        return { ok: false, status: 'compile_error', compileLog: msg, simLog: '', vcd: null, logs: [{ type: 'err', text: msg }] };
      }
      if (seenNames.has(safeName)) {
        const msg = `Duplicate filename across panes: ${safeName}`;
        return { ok: false, status: 'compile_error', compileLog: msg, simLog: '', vcd: null, logs: [{ type: 'err', text: msg }] };
      }
      seenNames.add(safeName);
      cleanFiles.push({ ...f, name: safeName });
    }

    const tbList = cleanFiles.filter((f) => f.role === 'testbench');
    const dutList = cleanFiles.filter((f) => f.role !== 'testbench');
    const topMod = language === 'vhdl' ? findTopVhdlEntity(tbList, dutList) : findTopModule(tbList, dutList);
    const orderedFiles = language === 'vhdl'
      ? [...dutList, ...tbList]
      : [...cleanFiles].sort((a, b) => fileSortRank(a, topMod) - fileSortRank(b, topMod));

    const hasDumpfile = orderedFiles.some((f) => /\$dumpfile\b/.test(stripComments(f.content)));
    const usesUvm = language === 'uvm12' || orderedFiles.some((f) => /\bimport\s+uvm_pkg::\*|`include\s+"uvm_macros\.svh"/.test(stripComments(f.content)));
    const srcPaths = [];
    let injectedDump = false;

    for (const f of orderedFiles) {
      const fp = path.join(tmpDir, f.name);
      let patched = f.content.replace(/\$dumpfile\s*\(\s*"[^"]*"\s*\)/g, '$dumpfile("wave.vcd")');
      if (language !== 'vhdl' && enableWaveform && !hasDumpfile && !injectedDump) {
        const modRe = new RegExp(`\\bmodule\\s+(?:automatic\\s+|static\\s+)?${topMod}\\b`);
        if (modRe.test(stripComments(patched)) && /\bendmodule\b/.test(patched)) {
          const autoTrace = `\n  initial begin\n    $dumpfile("wave.vcd");\n    $dumpvars(0, ${topMod});\n  end\nendmodule`;
          patched = patched.replace(/\bendmodule\b(?![\s\S]*\bendmodule\b)/, autoTrace);
          injectedDump = true;
        }
      }
      if (!patched.endsWith('\n')) patched += '\n';
      await fs.writeFile(fp, patched, 'utf8');
      srcPaths.push(fp);
    }

    const wslTmp = USE_WSL ? toWslPath(tmpDir) : tmpDir;
    const wslSrcs = USE_WSL ? srcPaths.map(toWslPath) : srcPaths;
    const uvmDir = process.env.UVM_HOME && !USE_WSL ? process.env.UVM_HOME : path.join(__dirname, 'uvm12_pkg');
    const wslUvm = USE_WSL ? toWslPath(uvmDir) : uvmDir;

    let compileRes;
    let simRes = { code: 0, stdout: '', stderr: '', killed: false };
    let compileLog = '';
    let simLog = '';

    if (chosenSim === 'iverilog') {
      const stdFlag = language === 'sv' ? '-g2012' : '-g2005';
      const vvpOut = path.join(tmpDir, 'sim.vvp');
      const wslVvp = USE_WSL ? toWslPath(vvpOut) : vvpOut;
      const args = [stdFlag, '-Wall', ...cFlagsCheck.flags, '-o', wslVvp, ...wslSrcs].map(shQuote).join(' ');
      compileRes = await runShell(`cd ${shQuote(wslTmp)} && iverilog ${args}`, STD_TIMEOUT_MS);
      compileLog = (compileRes.stdout + '\n' + compileRes.stderr).trim();
      if (compileRes.killed) {
        return { ok: false, status: 'timeout', simulatorUsed: 'iverilog', topModule: topMod, compileLog: 'Compilation timed out.', simLog: '', vcd: null, logs: [{ type: 'err', text: 'Compilation timed out.' }] };
      }
      if (compileRes.code !== 0) {
        return { ok: false, status: 'compile_error', simulatorUsed: 'iverilog', topModule: topMod, compileLog, simLog: '', vcd: null, logs: toTypedLogs(compileLog, 'compile') };
      }
      const rArgs = rFlagsCheck.flags.map(shQuote).join(' ');
      simRes = await runShell(`cd ${shQuote(wslTmp)} && vvp ${shQuote(wslVvp)} ${rArgs}`, RUN_TIMEOUT_MS);
      simLog = (simRes.stdout + '\n' + simRes.stderr).trim();
    } else if (chosenSim === 'ghdl') {
      const cArgs = cFlagsCheck.flags.map(shQuote).join(' ');
      const fileArgs = wslSrcs.map(shQuote).join(' ');
      compileRes = await runShell(`cd ${shQuote(wslTmp)} && ghdl -a ${cArgs} ${fileArgs} && ghdl -e ${cArgs} ${shQuote(topMod)}`, STD_TIMEOUT_MS);
      compileLog = (compileRes.stdout + '\n' + compileRes.stderr).trim();
      if (compileRes.killed) {
        return { ok: false, status: 'timeout', simulatorUsed: 'ghdl', topModule: topMod, compileLog: 'GHDL compilation timed out.', simLog: '', vcd: null, logs: [{ type: 'err', text: 'GHDL compilation timed out.' }] };
      }
      if (compileRes.code !== 0) {
        return { ok: false, status: 'compile_error', simulatorUsed: 'ghdl', topModule: topMod, compileLog, simLog: '', vcd: null, logs: toTypedLogs(compileLog, 'compile') };
      }
      const vcdOpt = enableWaveform ? '--vcd=wave.vcd' : '';
      const rArgs = rFlagsCheck.flags.map(shQuote).join(' ');
      simRes = await runShell(`cd ${shQuote(wslTmp)} && ghdl -r ${shQuote(topMod)} ${vcdOpt} --stop-time=500ns ${rArgs}`, RUN_TIMEOUT_MS);
      simLog = (simRes.stdout + '\n' + simRes.stderr).trim();
    } else {
      // Verilator (--binary or --lint-only)
      const isLint = chosenSim === 'verilator_lint';
      const execSrcs = usesUvm ? [path.join(uvmDir, 'uvm_pkg.sv'), ...srcPaths] : srcPaths;
      const wslExecSrcs = USE_WSL ? execSrcs.map(toWslPath) : execSrcs;

      const vArgs = isLint
        ? ['--lint-only', '-Wno-DECLFILENAME', ...cFlagsCheck.flags]
        : [
            '--binary', '-j', BUILD_JOBS, '-CFLAGS', '-O0',
            '--timing', '--trace', '-Wno-fatal', '-Wno-DECLFILENAME',
            '-Mdir', linuxObjDir, '-o', 'sim', '--top-module', topMod,
            ...cFlagsCheck.flags
          ];

      if (usesUvm) {
        vArgs.push(`+incdir+${wslUvm}`);
      }
      vArgs.push(...wslExecSrcs);

      const quotedVArgs = vArgs.map(shQuote).join(' ');
      const timeoutMs = usesUvm ? UVM_TIMEOUT_MS : STD_TIMEOUT_MS;
      const buildScript = isLint
        ? `cd ${shQuote(wslTmp)} && verilator ${quotedVArgs}`
        : `cd ${shQuote(wslTmp)} && verilator ${quotedVArgs}`;

      compileRes = await runShell(buildScript, timeoutMs);
      if (compileRes.killed) {
        await runShell(`rm -rf ${shQuote(linuxObjDir)}`, 3000);
        return { ok: false, status: 'timeout', simulatorUsed: chosenSim, topModule: topMod, compileLog: 'Verilator compilation timed out.', simLog: '', vcd: null, logs: [{ type: 'err', text: 'Verilator compilation timed out.' }] };
      }

      compileLog = cleanVerilatorCompileText(compileRes.stdout + '\n' + compileRes.stderr, compileRes.code !== 0);
      if (compileRes.code !== 0) {
        await runShell(`rm -rf ${shQuote(linuxObjDir)}`, 3000);
        const escTmp = (USE_WSL ? wslTmp : tmpDir).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const cleanedErr = (compileLog || 'Verilator compilation failed.').replace(new RegExp(escTmp + '[\\\\/]', 'g'), '');
        return {
          ok: false,
          status: 'compile_error',
          simulatorUsed: chosenSim,
          topModule: topMod,
          compileLog: cleanedErr,
          simLog: '',
          vcd: null,
          logs: toTypedLogs(cleanedErr, 'compile')
        };
      }

      if (isLint) {
        return {
          ok: true,
          status: 'success',
          simulatorUsed: 'verilator_lint',
          topModule: topMod,
          compileLog: compileLog || 'Lint check passed with 0 errors.',
          simLog: 'Lint-only mode selected (simulation skipped).',
          vcd: null,
          logs: [
            ...toTypedLogs(compileLog, 'compile'),
            { type: 'pass', text: '[Verilator Lint] Completed with 0 errors.' }
          ]
        };
      }

      const rArgs = rFlagsCheck.flags.map(shQuote).join(' ');
      simRes = await runShell(`trap 'rm -rf ${shQuote(linuxObjDir)}' EXIT; cd ${shQuote(wslTmp)} && ${shQuote(`${linuxObjDir}/sim`)} ${rArgs}`, RUN_TIMEOUT_MS);
      simLog = (simRes.stdout + '\n' + simRes.stderr).trim();
    }

    if (simRes.killed) {
      return {
        ok: false,
        status: 'timeout',
        simulatorUsed: chosenSim,
        topModule: topMod,
        compileLog,
        simLog: (simLog ? simLog + '\n' : '') + `Simulation timed out after ${Math.round(RUN_TIMEOUT_MS / 1000)}s (check for infinite loop or missing $finish).`,
        vcd: null,
        logs: [
          ...toTypedLogs(compileLog, 'compile'),
          ...toTypedLogs(simLog, 'sim'),
          { type: 'err', text: `Simulation timed out after ${Math.round(RUN_TIMEOUT_MS / 1000)}s.` }
        ]
      };
    }

    let vcdText = null;
    if (enableWaveform) {
      try {
        vcdText = await fs.readFile(path.join(tmpDir, 'wave.vcd'), 'utf8');
      } catch {
        vcdText = null;
      }
    }

    const stripHostTmp = (txt) => {
      const escTmp = (USE_WSL ? wslTmp : tmpDir).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return String(txt || '').replace(new RegExp(escTmp + '[\\\\/]', 'g'), '');
    };
    compileLog = stripHostTmp(compileLog);
    simLog = stripHostTmp(simLog);

    const uvmErrMatch = simLog.match(/UVM_ERROR\s*:\s*(\d+)/);
    const uvmFatalMatch = simLog.match(/UVM_FATAL\s*:\s*(\d+)/);
    const hasUvmErr = (uvmErrMatch && Number(uvmErrMatch[1]) > 0) || (uvmFatalMatch && Number(uvmFatalMatch[1]) > 0);
    const runtimeFailed = simRes.code !== 0 || hasUvmErr || /^%Error/m.test(simLog);

    const status = runtimeFailed ? 'runtime_error' : 'success';
    const combinedLogs = [
      ...toTypedLogs(compileLog, 'compile'),
      ...toTypedLogs(simLog, 'sim')
    ];

    return {
      ok: !runtimeFailed,
      status,
      simulatorUsed: chosenSim,
      topModule: topMod,
      compileLog: compileLog || `Compiled cleanly with ${chosenSim}.`,
      simLog,
      vcd: vcdText,
      vcdText,
      logs: combinedLogs
    };
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

const server = http.createServer((req, res) => {
  setCors(req, res);
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  if ((req.method === 'GET' || req.method === 'HEAD') && (req.url === '/api/health' || req.url === '/')) {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    if (req.method === 'HEAD') { res.end(); return; }
    res.end(JSON.stringify({ ok: true, status: 'ready', uptimeSec: Math.round(process.uptime()), engine: 'verilator', engines: TOOLS, uvm: '1.2' }));
    return;
  }

  if (req.method === 'POST' && req.url === '/api/simulate') {
    const chunks = [];
    let bytes = 0;
    let aborted = false;
    req.on('data', (c) => {
      if (aborted) return;
      bytes += c.length;
      if (bytes > MAX_BODY_BYTES) {
        aborted = true;
        res.writeHead(413, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, status: 'compile_error', compileLog: 'Payload exceeds 512 KB limit.', error: 'Payload too large' }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', async () => {
      if (aborted) return;
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const out = await runSimulationJob(body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(out));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, status: 'compile_error', error: err && err.message ? err.message : 'Bad request' }));
      }
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: false, error: 'Not Found' }));
});

detectTools().then(() => {
  server.listen(PORT, HOST, () => {
    console.log(`VeriLab EDA Server listening on http://${HOST}:${PORT} | tools:`, JSON.stringify(TOOLS));
  });
});
