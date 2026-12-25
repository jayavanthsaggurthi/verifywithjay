/**
 * VerifyWithJay VeriLab — Multi-Toolchain Real EDA Simulation Server
 * Supports Verilator 5.x (SV + UVM 1.2 + SVUnit), Icarus Verilog (iverilog/vvp), and GHDL (VHDL)
 * Executes real compilers/simulators in isolated per-job temporary workspaces with hard timeouts & memory caps.
 */
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.VERILAB_PORT || process.env.PORT || 8787);
const HOST = process.env.VERILAB_HOST || '127.0.0.1';
const USE_WSL = process.platform === 'win32';
const MAX_BODY_BYTES = 512 * 1024;
const MAX_FILES = 30;
const STD_TIMEOUT_MS = Number(process.env.VERILAB_TIMEOUT_MS || 45000);
const UVM_TIMEOUT_MS = Number(process.env.VERILAB_UVM_TIMEOUT_MS || 60000);
const RUN_TIMEOUT_MS = Number(process.env.VERILAB_RUN_TIMEOUT_MS || 18000);
const SIM_MEM_LIMIT_KB = Number(process.env.VERILAB_SIM_MEM_KB || 524288);
const BUILD_JOBS = /^[0-8]$/.test(String(process.env.VERILAB_BUILD_JOBS || '')) ? String(process.env.VERILAB_BUILD_JOBS) : '0';

const EDA_LIBS_DIR = process.env.EDA_LIBS_DIR || '/opt/eda_libs';
const ENV_UVM_HOME = process.env.UVM_HOME || path.posix.join(EDA_LIBS_DIR, 'uvm');
const ENV_SVUNIT_HOME = process.env.SVUNIT_HOME || process.env.SVUNIT_INSTALL || path.posix.join(EDA_LIBS_DIR, 'svunit');

const ALLOWED_ORIGINS = new Set([
  'http://127.0.0.1:4173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
  'https://verifywithjay.in',
  'https://www.verifywithjay.in',
  'https://jayavanthsaggurthi.github.io',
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
        killed,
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
        killed,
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
  if (/[;|&$`><\n\r\\'"*?~{}()[\]]/.test(raw)) {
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

function isHeaderFile(filename) {
  return /\.(vh|svh)$/i.test(String(filename || ''));
}

function findTopModule(tbFiles, dutFiles = []) {
  // Prefer a testbench module that looks like a simulation top (no ports or contains run_test/$dumpvars/$finish/initial)
  for (const f of tbFiles) {
    const clean = stripComments(f.content);
    const matches = [...clean.matchAll(/\bmodule\s+(?:automatic\s+|static\s+)?([a-zA-Z_]\w*)/g)];
    if (matches.length === 1) return matches[0][1];
    if (matches.length > 1) {
      const preferred = matches.find((m) => /^(tb|tbench|top)/i.test(m[1]));
      if (preferred) return preferred[1];
      return matches[matches.length - 1][1];
    }
  }
  for (const f of dutFiles) {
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
  if (isHeaderFile(name)) return 0;
  const clean = stripComments(f.content);
  if (/\bpackage\s+[a-zA-Z_]\w*/.test(clean) || /_pkg\.(sv|pkg)$/i.test(name)) return 1;
  if (/\binterface\s+[a-zA-Z_]\w*/.test(clean) || /_if\.(sv|v)$/i.test(name)) return 2;
  const modRe = new RegExp(`\\bmodule\\s+(?:automatic\\s+|static\\s+)?${topMod}\\b`);
  if (f.role === 'testbench' || modRe.test(clean)) return 4;
  return 3;
}

function detectUvmUsage(language, files) {
  if (language === 'uvm12') return true;
  return files.some((f) => {
    const clean = stripComments(f.content);
    return /\bimport\s+uvm_pkg::\*|\buvm_test\b|\buvm_env\b|\brun_test\s*\(/.test(clean)
      || /`include\s+"uvm_macros\.svh"/.test(f.content);
  });
}

function detectSvunitUsage(language, enableSvunit, files) {
  if (language === 'svunit' || enableSvunit === true) return true;
  return files.some((f) => /\bimport\s+svunit_pkg::\*/.test(stripComments(f.content))
    || /`include\s+"svunit_defines\.svh"/.test(f.content));
}

function detectVerilatorRequired(language, usesUvm, usesSvunit, files) {
  if (usesUvm || usesSvunit || language === 'uvm12' || language === 'svunit') return true;
  return files.some((f) => {
    const clean = stripComments(f.content);
    return /\b(class|endclass|interface|endinterface|modport|clocking|endclocking|rand|randc|constraint|covergroup|endgroup|property|endproperty|sequence|endsequence|assert\s+property|assume\s+property|cover\s+property)\b/.test(clean)
      || /\.randomize\s*\(/.test(clean)
      || /import\s+"DPI-C"/.test(clean);
  });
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

function detectSvUsage(language, files) {
  if (language === 'sv' || language === 'uvm12' || language === 'svunit') return true;
  return files.some((f) => {
    if (/\.(sv|svh|pkg)$/i.test(f.name)) return true;
    const clean = stripComments(f.content);
    return /\b(logic|bit|byte|int|shortint|longint|interface|modport|always_ff|always_comb|always_latch|class|endclass|package|endpackage|typedef|enum|struct|rand|randc|constraint|covergroup|property|sequence|assert\s+property)\b/.test(clean);
  });
}

// Detect installed EDA tools and pre-installed verification libraries once on boot
let TOOLS = { verilator: false, iverilog: false, vvp: false, ghdl: false, ccache: false, versions: {} };
let LIBS = {
  edaLibsDir: EDA_LIBS_DIR,
  uvm: {
    available: false,
    mode: 'bundled_stub',
    home: path.join(__dirname, 'uvm12_pkg'),
    incDir: path.join(__dirname, 'uvm12_pkg'),
    pkgPath: path.join(__dirname, 'uvm12_pkg', 'uvm_pkg.sv'),
    dpiPath: '',
    hasDpi: false,
  },
  svunit: {
    available: false,
    home: ENV_SVUNIT_HOME,
    incDir: '',
    pkgPath: '',
  },
};

async function detectToolsAndLibs() {
  const localUvmDir = USE_WSL ? toWslPath(path.join(__dirname, 'uvm12_pkg')) : path.join(__dirname, 'uvm12_pkg');
  const probeScript = `
export PATH="$PATH:/usr/local/bin:/usr/bin"
for cmd in verilator iverilog vvp ghdl ccache; do
  if command -v "$cmd" >/dev/null 2>&1; then
    echo "FOUND:$cmd:$($cmd --version 2>/dev/null | head -n 1)"
  fi
done
if [ -f ${shQuote(`${ENV_UVM_HOME}/src/uvm_pkg.sv`)} ]; then
  echo "UVM_SRC:${ENV_UVM_HOME}/src"
  [ -f ${shQuote(`${ENV_UVM_HOME}/src/dpi/uvm_dpi.cc`)} ] && echo "UVM_DPI:${ENV_UVM_HOME}/src/dpi/uvm_dpi.cc"
elif [ -f ${shQuote(`${ENV_UVM_HOME}/uvm_pkg.sv`)} ]; then
  echo "UVM_SRC:${ENV_UVM_HOME}"
  [ -f ${shQuote(`${ENV_UVM_HOME}/dpi/uvm_dpi.cc`)} ] && echo "UVM_DPI:${ENV_UVM_HOME}/dpi/uvm_dpi.cc"
elif [ -f ${shQuote(`${localUvmDir}/uvm_pkg.sv`)} ]; then
  echo "UVM_STUB:${localUvmDir}"
fi
if [ -d ${shQuote(`${ENV_SVUNIT_HOME}/svunit_base`)} ]; then
  echo "SVUNIT_BASE:${ENV_SVUNIT_HOME}/svunit_base"
  [ -f ${shQuote(`${ENV_SVUNIT_HOME}/svunit_base/svunit_pkg.sv`)} ] && echo "SVUNIT_PKG:${ENV_SVUNIT_HOME}/svunit_base/svunit_pkg.sv"
fi
`;
  const probe = await runShell(probeScript, 12000);
  const nextTools = { verilator: false, iverilog: false, vvp: false, ghdl: false, ccache: false, versions: {} };
  const nextLibs = {
    edaLibsDir: EDA_LIBS_DIR,
    uvm: {
      available: false,
      mode: 'bundled_stub',
      home: path.join(__dirname, 'uvm12_pkg'),
      incDir: localUvmDir,
      pkgPath: `${localUvmDir}/uvm_pkg.sv`,
      dpiPath: '',
      hasDpi: false,
    },
    svunit: {
      available: false,
      home: ENV_SVUNIT_HOME,
      incDir: '',
      pkgPath: '',
    },
  };

  for (const line of probe.stdout.split(/\r?\n/)) {
    const toolMatch = line.match(/^FOUND:([^:]+):(.*)$/);
    if (toolMatch) {
      nextTools[toolMatch[1]] = true;
      nextTools.versions[toolMatch[1]] = toolMatch[2].trim();
      continue;
    }
    if (line.startsWith('UVM_SRC:')) {
      const inc = line.slice('UVM_SRC:'.length).trim();
      nextLibs.uvm = {
        available: true,
        mode: 'uvm_verilator',
        home: ENV_UVM_HOME,
        incDir: inc,
        pkgPath: `${inc}/uvm_pkg.sv`,
        dpiPath: nextLibs.uvm.dpiPath,
        hasDpi: nextLibs.uvm.hasDpi,
      };
    } else if (line.startsWith('UVM_DPI:')) {
      const dpi = line.slice('UVM_DPI:'.length).trim();
      nextLibs.uvm.dpiPath = dpi;
      nextLibs.uvm.hasDpi = true;
    } else if (line.startsWith('UVM_STUB:')) {
      const inc = line.slice('UVM_STUB:'.length).trim();
      nextLibs.uvm.available = true;
      nextLibs.uvm.mode = 'bundled_stub';
      nextLibs.uvm.incDir = inc;
      nextLibs.uvm.pkgPath = `${inc}/uvm_pkg.sv`;
    } else if (line.startsWith('SVUNIT_BASE:')) {
      nextLibs.svunit.available = true;
      nextLibs.svunit.incDir = line.slice('SVUNIT_BASE:'.length).trim();
    } else if (line.startsWith('SVUNIT_PKG:')) {
      nextLibs.svunit.pkgPath = line.slice('SVUNIT_PKG:'.length).trim();
    }
  }

  TOOLS = nextTools;
  LIBS = nextLibs;
  return { tools: TOOLS, libs: LIBS };
}

function normalizePayload(payload) {
  let files = [];
  if (Array.isArray(payload.files) && payload.files.length) {
    files = payload.files.map((f) => ({
      name: String(f.name || 'file.sv'),
      content: String(f.content || ''),
      role: f.role === 'design' || f.role === 'dut' ? 'design' : 'testbench',
    }));
  } else {
    const dut = Array.isArray(payload.dutFiles) ? payload.dutFiles : [];
    const tb = Array.isArray(payload.tbFiles) ? payload.tbFiles : [];
    files = [
      ...dut.map((f) => ({ name: String(f.name || 'design.sv'), content: String(f.content || ''), role: 'design' })),
      ...tb.map((f) => ({ name: String(f.name || 'testbench.sv'), content: String(f.content || ''), role: 'testbench' })),
    ];
  }

  let language = String(payload.language || payload.mode || 'sv').toLowerCase();
  if (language === 'systemverilog') language = 'sv';
  if (language === 'uvm') language = 'uvm12';

  const simulator = String(payload.simulator || 'auto').toLowerCase();
  const enableWaveform = payload.enableWaveform !== false;
  const enableSvunit = payload.enableSvunit === true;
  const compileOptions = String(payload.compileOptions || '');
  const runOptions = String(payload.runOptions || '');

  return { files, language, simulator, enableWaveform, enableSvunit, compileOptions, runOptions };
}

async function readVcdFromDir(tmpDir) {
  try {
    return await fs.readFile(path.join(tmpDir, 'wave.vcd'), 'utf8');
  } catch {
    try {
      const entries = await fs.readdir(tmpDir);
      const vcdName = entries.find((n) => /\.vcd$/i.test(n));
      if (vcdName) {
        return await fs.readFile(path.join(tmpDir, vcdName), 'utf8');
      }
    } catch {}
    return null;
  }
}

async function runSimulationJob(payload) {
  const { files, language, simulator, enableWaveform, enableSvunit, compileOptions, runOptions } = normalizePayload(payload);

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

  const usesUvm = language !== 'vhdl' && detectUvmUsage(language, cleanFiles);
  const usesSvunit = language !== 'vhdl' && detectSvunitUsage(language, enableSvunit, cleanFiles);
  const usesSv = language !== 'vhdl' && (usesUvm || usesSvunit || detectSvUsage(language, cleanFiles));
  const needsVerilator = language !== 'vhdl' && detectVerilatorRequired(language, usesUvm, usesSvunit, cleanFiles);

  // Auto-detect concrete toolchain:
  // - Use ultra-fast Icarus Verilog (-g2005 / -g2012) for standard Verilog & synthesizable SV (~150ms)
  // - Use Verilator 5.x for OOP, constraints, interfaces, SVA, SVUnit, and UVM
  let chosenSim = simulator;
  if (chosenSim === 'auto') {
    if (language === 'vhdl') chosenSim = 'ghdl';
    else if (needsVerilator) chosenSim = TOOLS.verilator ? 'verilator' : (TOOLS.iverilog && TOOLS.vvp ? 'iverilog' : 'verilator');
    else if (TOOLS.iverilog && TOOLS.vvp) chosenSim = 'iverilog';
    else if (TOOLS.verilator) chosenSim = 'verilator';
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
    const tbList = cleanFiles.filter((f) => f.role === 'testbench');
    const dutList = cleanFiles.filter((f) => f.role !== 'testbench');
    const topMod = language === 'vhdl' ? findTopVhdlEntity(tbList, dutList) : findTopModule(tbList, dutList);

    // Smart deterministic ordering: headers -> packages -> interfaces -> design -> testbench/top
    const orderedFiles = language === 'vhdl'
      ? [...dutList, ...tbList]
      : cleanFiles
        .map((f, idx) => ({ f, idx, rank: fileSortRank(f, topMod) }))
        .sort((a, b) => (a.rank - b.rank) || (a.idx - b.idx))
        .map((x) => x.f);

    const hasDumpfile = orderedFiles.some((f) => /\$dumpfile\b/.test(stripComments(f.content)));
    const compileSrcPaths = [];
    let injectedDump = false;

    for (const f of orderedFiles) {
      const fp = path.join(tmpDir, f.name);
      let patched = f.content;

      if (!isHeaderFile(f.name) && language !== 'vhdl') {
        patched = patched.replace(/\$dumpfile\s*\(\s*"[^"]*"\s*\)/g, '$dumpfile("wave.vcd")');
        if (enableWaveform && !hasDumpfile && !injectedDump) {
          const modRe = new RegExp(`\\bmodule\\s+(?:automatic\\s+|static\\s+)?${topMod}\\b`);
          if (modRe.test(stripComments(patched)) && /\bendmodule\b/.test(patched)) {
            const autoTrace = `\n  initial begin\n    $dumpfile("wave.vcd");\n    $dumpvars(0, ${topMod});\n  end\nendmodule`;
            patched = patched.replace(/\bendmodule\b(?![\s\S]*\bendmodule\b)/, autoTrace);
            injectedDump = true;
          }
        }
      }

      if (!patched.endsWith('\n')) patched += '\n';
      await fs.writeFile(fp, patched, 'utf8');

      // Only pass compilation units (.v/.sv/.pkg/.vhd/.vhdl) to CLI; .vh/.svh resolve via -I / +incdir+
      if (!isHeaderFile(f.name)) {
        compileSrcPaths.push(fp);
      }
    }

    const wslTmp = USE_WSL ? toWslPath(tmpDir) : tmpDir;
    const wslCompileSrcs = USE_WSL ? compileSrcPaths.map(toWslPath) : compileSrcPaths;
    const memLimitPrefix = !USE_WSL && SIM_MEM_LIMIT_KB > 0 ? `ulimit -v ${SIM_MEM_LIMIT_KB} 2>/dev/null || true; ` : '';

    let compileRes = { code: 0, stdout: '', stderr: '', killed: false };
    let simRes = { code: 0, stdout: '', stderr: '', killed: false };
    let compileLog = '';
    let simLog = '';

    if (chosenSim === 'iverilog') {
      const stdFlag = usesSv ? '-g2012' : '-g2005';
      const vvpOut = path.join(tmpDir, 'sim.vvp');
      const wslVvp = USE_WSL ? toWslPath(vvpOut) : vvpOut;
      const args = [stdFlag, '-Wall', '-I', wslTmp, ...cFlagsCheck.flags, '-o', wslVvp, ...wslCompileSrcs].map(shQuote).join(' ');
      compileRes = await runShell(`cd ${shQuote(wslTmp)} && iverilog ${args}`, STD_TIMEOUT_MS);
      compileLog = (compileRes.stdout + '\n' + compileRes.stderr).trim();
      if (compileRes.killed) {
        return { ok: false, status: 'timeout', simulatorUsed: 'iverilog', topModule: topMod, compileLog: 'Compilation timed out.', compileStdout: compileRes.stdout, compileStderr: compileRes.stderr, simLog: '', vcd: null, logs: [{ type: 'err', text: 'Compilation timed out.' }] };
      }
      if (compileRes.code !== 0) {
        return { ok: false, status: 'compile_error', simulatorUsed: 'iverilog', topModule: topMod, compileLog, compileStdout: compileRes.stdout, compileStderr: compileRes.stderr, simLog: '', vcd: null, logs: toTypedLogs(compileLog, 'compile') };
      }
      const rArgs = rFlagsCheck.flags.map(shQuote).join(' ');
      simRes = await runShell(`${memLimitPrefix}cd ${shQuote(wslTmp)} && vvp ${shQuote(wslVvp)} ${rArgs}`, RUN_TIMEOUT_MS);
      simLog = (simRes.stdout + '\n' + simRes.stderr).trim();
    } else if (chosenSim === 'ghdl') {
      const cArgs = cFlagsCheck.flags.map(shQuote).join(' ');
      const fileArgs = wslCompileSrcs.map(shQuote).join(' ');
      compileRes = await runShell(`cd ${shQuote(wslTmp)} && ghdl -a ${cArgs} ${fileArgs} && ghdl -e ${cArgs} ${shQuote(topMod)}`, STD_TIMEOUT_MS);
      compileLog = (compileRes.stdout + '\n' + compileRes.stderr).trim();
      if (compileRes.killed) {
        return { ok: false, status: 'timeout', simulatorUsed: 'ghdl', topModule: topMod, compileLog: 'GHDL compilation timed out.', compileStdout: compileRes.stdout, compileStderr: compileRes.stderr, simLog: '', vcd: null, logs: [{ type: 'err', text: 'GHDL compilation timed out.' }] };
      }
      if (compileRes.code !== 0) {
        return { ok: false, status: 'compile_error', simulatorUsed: 'ghdl', topModule: topMod, compileLog, compileStdout: compileRes.stdout, compileStderr: compileRes.stderr, simLog: '', vcd: null, logs: toTypedLogs(compileLog, 'compile') };
      }
      const vcdOpt = enableWaveform ? '--vcd=wave.vcd' : '';
      const rArgs = rFlagsCheck.flags.map(shQuote).join(' ');
      simRes = await runShell(`${memLimitPrefix}cd ${shQuote(wslTmp)} && ghdl -r ${shQuote(topMod)} ${vcdOpt} --stop-time=500ns ${rArgs}`, RUN_TIMEOUT_MS);
      simLog = (simRes.stdout + '\n' + simRes.stderr).trim();
    } else {
      // Verilator 5.x (--binary or --lint-only)
      const isLint = chosenSim === 'verilator_lint';
      const vArgs = isLint
        ? ['--lint-only', '-Wno-DECLFILENAME', '-Wno-WIDTHEXPAND', '-Wno-WIDTHTRUNC', `+incdir+${wslTmp}`, ...cFlagsCheck.flags]
        : [
            '--binary',
            '--timing',
            '--trace',
            '--threads',
            '1',
            '-j',
            BUILD_JOBS,
            '-CFLAGS',
            '-O0 -g0 -pipe',
            '-Wno-fatal',
            '-Wno-WIDTHEXPAND',
            '-Wno-WIDTHTRUNC',
            '-Wno-DECLFILENAME',
            `+incdir+${wslTmp}`,
            '-Mdir',
            linuxObjDir,
            '-o',
            'sim',
            '--top-module',
            topMod,
            ...cFlagsCheck.flags,
          ];

      const execSrcs = [];

      if (usesUvm) {
        vArgs.push(`+incdir+${LIBS.uvm.incDir}`);
        const userRequestsDpi = cFlagsCheck.flags.includes('+define+UVM_USE_DPI');
        const userDisablesDpi = cFlagsCheck.flags.includes('+define+UVM_NO_DPI');
        if (LIBS.uvm.mode === 'uvm_verilator') {
          if (userRequestsDpi && LIBS.uvm.hasDpi) {
            execSrcs.push(LIBS.uvm.pkgPath, LIBS.uvm.dpiPath);
          } else {
            if (!userDisablesDpi) vArgs.push('+define+UVM_NO_DPI');
            execSrcs.push(LIBS.uvm.pkgPath);
          }
        } else {
          execSrcs.push(LIBS.uvm.pkgPath);
        }
      }

      if (usesSvunit && LIBS.svunit.available) {
        vArgs.push(`+incdir+${LIBS.svunit.incDir}`);
        if (LIBS.svunit.pkgPath) {
          execSrcs.push(LIBS.svunit.pkgPath);
        }
      }

      execSrcs.push(...wslCompileSrcs);
      vArgs.push(...execSrcs);

      const quotedVArgs = vArgs.map(shQuote).join(' ');
      const timeoutMs = usesUvm ? UVM_TIMEOUT_MS : STD_TIMEOUT_MS;
      const ccachePrefix = TOOLS.ccache ? 'CC="ccache gcc" CXX="ccache g++" ' : '';
      const buildScript = `cd ${shQuote(wslTmp)} && ${ccachePrefix}verilator ${quotedVArgs}`;

      compileRes = await runShell(buildScript, timeoutMs);
      if (compileRes.killed) {
        await runShell(`rm -rf ${shQuote(linuxObjDir)}`, 3000);
        return { ok: false, status: 'timeout', simulatorUsed: chosenSim, topModule: topMod, compileLog: 'Verilator compilation timed out.', compileStdout: compileRes.stdout, compileStderr: compileRes.stderr, simLog: '', vcd: null, logs: [{ type: 'err', text: 'Verilator compilation timed out.' }] };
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
          compileStdout: compileRes.stdout,
          compileStderr: compileRes.stderr,
          simLog: '',
          vcd: null,
          logs: toTypedLogs(cleanedErr, 'compile'),
        };
      }

      if (isLint) {
        return {
          ok: true,
          status: 'success',
          simulatorUsed: 'verilator_lint',
          topModule: topMod,
          compileLog: compileLog || 'Lint check passed with 0 errors.',
          compileStdout: compileRes.stdout,
          compileStderr: compileRes.stderr,
          simLog: 'Lint-only mode selected (simulation skipped).',
          simStdout: '',
          simStderr: '',
          vcd: null,
          logs: [
            ...toTypedLogs(compileLog, 'compile'),
            { type: 'pass', text: '[Verilator Lint] Completed with 0 errors.' },
          ],
        };
      }

      const rArgs = rFlagsCheck.flags.map(shQuote).join(' ');
      simRes = await runShell(
        `trap 'rm -rf ${shQuote(linuxObjDir)}' EXIT; ${memLimitPrefix}cd ${shQuote(wslTmp)} && ${shQuote(`${linuxObjDir}/sim`)} ${rArgs}`,
        RUN_TIMEOUT_MS,
      );
      simLog = (simRes.stdout + '\n' + simRes.stderr).trim();
    }

    if (simRes.killed) {
      return {
        ok: false,
        status: 'timeout',
        simulatorUsed: chosenSim,
        topModule: topMod,
        compileLog,
        compileStdout: compileRes.stdout,
        compileStderr: compileRes.stderr,
        simLog: (simLog ? simLog + '\n' : '') + `Simulation timed out after ${Math.round(RUN_TIMEOUT_MS / 1000)}s (check for infinite loop or missing $finish).`,
        simStdout: simRes.stdout,
        simStderr: simRes.stderr,
        vcd: null,
        logs: [
          ...toTypedLogs(compileLog, 'compile'),
          ...toTypedLogs(simLog, 'sim'),
          { type: 'err', text: `Simulation timed out after ${Math.round(RUN_TIMEOUT_MS / 1000)}s.` },
        ],
      };
    }

    const vcdText = enableWaveform ? await readVcdFromDir(tmpDir) : null;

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
      ...toTypedLogs(simLog, 'sim'),
    ];

    return {
      ok: !runtimeFailed,
      status,
      simulatorUsed: chosenSim,
      topModule: topMod,
      usesUvm,
      usesSvunit,
      compileLog: compileLog || `Compiled cleanly with ${chosenSim}.`,
      compileStdout: stripHostTmp(compileRes.stdout),
      compileStderr: stripHostTmp(compileRes.stderr),
      simLog,
      simStdout: stripHostTmp(simRes.stdout),
      simStderr: stripHostTmp(simRes.stderr),
      vcd: vcdText,
      vcdText,
      logs: combinedLogs,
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
    res.end(JSON.stringify({
      ok: true,
      status: 'ready',
      uptimeSec: Math.round(process.uptime()),
      engine: 'verilator',
      engines: TOOLS,
      uvm: '1.2',
      libs: LIBS,
    }));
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

detectToolsAndLibs().then(() => {
  server.listen(PORT, HOST, () => {
    console.log(`VeriLab EDA Server listening on http://${HOST}:${PORT} | tools:`, JSON.stringify(TOOLS), '| libs:', JSON.stringify(LIBS));
  });
});
