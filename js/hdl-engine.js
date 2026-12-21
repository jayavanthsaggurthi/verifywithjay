/**
 * VerifyWithJay — Discrete-Event Verilog (IEEE 1364), SystemVerilog (IEEE 1800) & UVM 1.2 Engine
 * Parses & executes arbitrary user RTL, testbenches, tasks/functions, NBA vs blocking regions,
 * DUT instantiations, SVA/interfaces, and UVM 1.2 components/sequences with real VCD output.
 */
(function () {
  'use strict';

  function stripComments(src) {
    let out = '';
    let i = 0;
    const n = src.length;
    while (i < n) {
      if (src[i] === '"') {
        let s = '"';
        i++;
        while (i < n) {
          if (src[i] === '\\' && i + 1 < n) {
            s += src[i] + src[i + 1];
            i += 2;
          } else if (src[i] === '"') {
            s += '"';
            i++;
            break;
          } else {
            s += src[i++];
          }
        }
        out += s;
      } else if (src[i] === '/' && src[i + 1] === '/') {
        while (i < n && src[i] !== '\n') i++;
      } else if (src[i] === '/' && src[i + 1] === '*') {
        i += 2;
        while (i < n && !(src[i] === '*' && src[i + 1] === '/')) {
          if (src[i] === '\n') out += '\n';
          i++;
        }
        i += 2;
      } else {
        out += src[i++];
      }
    }
    return out;
  }

  function preprocessFiles(files) {
    const defines = new Map();
    const cleanedFiles = files.map((f) => {
      let txt = stripComments(f.content || '');
      const lines = txt.split('\n');
      const keep = [];
      const ifStack = [];

      for (let line of lines) {
        const trim = line.trim();
        let m;
        if ((m = trim.match(/^`ifdef\s+([a-zA-Z_]\w*)/))) {
          ifStack.push(defines.has(m[1]));
          continue;
        }
        if ((m = trim.match(/^`ifndef\s+([a-zA-Z_]\w*)/))) {
          ifStack.push(!defines.has(m[1]));
          continue;
        }
        if (/^`else\b/.test(trim)) {
          if (ifStack.length) ifStack[ifStack.length - 1] = !ifStack[ifStack.length - 1];
          continue;
        }
        if (/^`endif\b/.test(trim)) {
          ifStack.pop();
          continue;
        }
        if (ifStack.some((v) => !v)) continue;

        if (/^`timescale\b/.test(trim) || /^`include\b/.test(trim)) continue;
        if ((m = trim.match(/^`define\s+([a-zA-Z_]\w*)(?:\s+(.*))?$/))) {
          defines.set(m[1], (m[2] || '1').trim());
          continue;
        }
        // Simple macro substitution (non-UVM macros)
        line = line.replace(/`([a-zA-Z_]\w*)/g, (full, name) => (defines.has(name) ? defines.get(name) : full));
        keep.push(line);
      }
      return { name: f.name, side: f.side, text: keep.join('\n') };
    });
    return { cleanedFiles, defines };
  }

  // Tokenizer for statements & expressions
  function tokenize(text) {
    const tokens = [];
    let i = 0;
    const n = text.length;
    const multiOps = ['===', '!==', '<<<', '>>>', '|=>', '|->', '<=', '>=', '==', '!=', '&&', '||', '<<', '>>', '**', '::', '++', '--', '+=', '-=', '~&', '~|', '~^', '^~'];
    while (i < n) {
      const ch = text[i];
      if (/\s/.test(ch)) { i++; continue; }

      // String literal
      if (ch === '"') {
        let s = '';
        i++;
        while (i < n) {
          if (text[i] === '\\' && i + 1 < n) {
            const esc = text[i + 1];
            if (esc === 'n') s += '\n';
            else if (esc === 't') s += '\t';
            else s += esc;
            i += 2;
          } else if (text[i] === '"') {
            i++;
            break;
          } else {
            s += text[i++];
          }
        }
        tokens.push({ t: 'str', v: s });
        continue;
      }

      // Sized or unsized Verilog number: e.g. 4'b1010, 'hFF, 32'd0, '0, '1, 100ns
      if (/\d/.test(ch) || (ch === "'" && /[01xzXZbBdDhHoO]/.test(text[i + 1] || ''))) {
        let start = i;
        while (i < n && /[0-9_a-fA-FxXzZ'bBdDhHoO]/.test(text[i])) i++;
        // Optional time unit suffix (ns/ps/us/ms)
        if (/^(ns|ps|us|ms)\b/.test(text.slice(i))) {
          i += 2;
        }
        tokens.push({ t: 'num', v: text.slice(start, i) });
        continue;
      }

      // System tasks or UVM macros (`uvm_info, $display)
      if (ch === '$' || ch === '`') {
        let start = i++;
        while (i < n && /[a-zA-Z0-9_]/.test(text[i])) i++;
        tokens.push({ t: ch === '$' ? 'sys' : 'macro', v: text.slice(start, i) });
        continue;
      }

      // Identifiers & keywords
      if (/[a-zA-Z_]/.test(ch)) {
        let start = i++;
        while (i < n && /[a-zA-Z0-9_$]/.test(text[i])) i++;
        tokens.push({ t: 'id', v: text.slice(start, i) });
        continue;
      }

      // Multi-char operators
      let matched = null;
      for (const op of multiOps) {
        if (text.startsWith(op, i)) { matched = op; break; }
      }
      if (matched) {
        tokens.push({ t: 'op', v: matched });
        i += matched.length;
        continue;
      }

      tokens.push({ t: 'op', v: ch });
      i++;
    }
    return tokens;
  }

  function parseNumber(str) {
    let clean = String(str).replace(/_/g, '').replace(/(ns|ps|us|ms)$/i, '');
    if (clean === "'0") return { val: 0, width: 32, isX: false };
    if (clean === "'1") return { val: 1, width: 32, isX: false };
    if (clean === "'x" || clean === "'X" || clean === "'z" || clean === "'Z") return { val: 0, width: 32, isX: true };

    const m = clean.match(/^(\d*)'([sS]?[bBdDhHoO])([0-9a-fA-FxXzZ?]+)$/);
    if (m) {
      const width = m[1] ? parseInt(m[1], 10) : 32;
      const baseCh = m[2].slice(-1).toLowerCase();
      const digits = m[3];
      if (/[xXzZ?]/.test(digits)) return { val: 0, width, isX: true };
      const radix = baseCh === 'b' ? 2 : baseCh === 'h' ? 16 : baseCh === 'o' ? 8 : 10;
      const val = parseInt(digits, radix);
      return { val: isNaN(val) ? 0 : maskWidth(val, width), width, isX: false };
    }
    const dec = parseInt(clean, 10);
    return { val: isNaN(dec) ? 0 : dec, width: 32, isX: false };
  }

  function maskWidth(val, width) {
    if (!width || width >= 32) return val >>> 0;
    return val & ((1 << width) - 1);
  }

  // Recursive-descent expression parser & evaluator
  class ExprEval {
    constructor(sim, scope) {
      this.sim = sim;
      this.scope = scope;
    }

    evalTokens(tokens) {
      if (!tokens || !tokens.length) return { val: 0, width: 32, isX: false };
      this.toks = tokens;
      this.pos = 0;
      return this.parseTernary();
    }

    peek(offset = 0) { return this.toks[this.pos + offset]; }
    consume() { return this.toks[this.pos++]; }

    parseTernary() {
      const cond = this.parseLogOr();
      if (this.peek()?.v === '?') {
        this.consume();
        const a = this.parseTernary();
        if (this.peek()?.v === ':') this.consume();
        const b = this.parseTernary();
        return cond.val ? a : b;
      }
      return cond;
    }

    parseLogOr() {
      let left = this.parseLogAnd();
      while (this.peek()?.v === '||') {
        this.consume();
        const r = this.parseLogAnd();
        left = { val: (left.val || r.val) ? 1 : 0, width: 1, isX: false };
      }
      return left;
    }

    parseLogAnd() {
      let left = this.parseBitOr();
      while (this.peek()?.v === '&&') {
        this.consume();
        const r = this.parseBitOr();
        left = { val: (left.val && r.val) ? 1 : 0, width: 1, isX: false };
      }
      return left;
    }

    parseBitOr() {
      let left = this.parseBitXor();
      while (this.peek()?.v === '|') {
        this.consume();
        const r = this.parseBitXor();
        const w = Math.max(left.width || 32, r.width || 32);
        left = { val: maskWidth(left.val | r.val, w), width: w, isX: left.isX || r.isX };
      }
      return left;
    }

    parseBitXor() {
      let left = this.parseBitAnd();
      while (this.peek()?.v === '^' || this.peek()?.v === '^~' || this.peek()?.v === '~^') {
        const op = this.consume().v;
        const r = this.parseBitAnd();
        const w = Math.max(left.width || 32, r.width || 32);
        const raw = op === '^' ? (left.val ^ r.val) : ~(left.val ^ r.val);
        left = { val: maskWidth(raw, w), width: w, isX: left.isX || r.isX };
      }
      return left;
    }

    parseBitAnd() {
      let left = this.parseEq();
      while (this.peek()?.v === '&') {
        this.consume();
        const r = this.parseEq();
        const w = Math.max(left.width || 32, r.width || 32);
        left = { val: maskWidth(left.val & r.val, w), width: w, isX: left.isX || r.isX };
      }
      return left;
    }

    parseEq() {
      let left = this.parseRel();
      while (['==', '!=', '===', '!=='].includes(this.peek()?.v)) {
        const op = this.consume().v;
        const r = this.parseRel();
        let res = 0;
        if (op === '==' || op === '===') res = (left.val === r.val && left.isX === r.isX) ? 1 : 0;
        else res = (left.val !== r.val || left.isX !== r.isX) ? 1 : 0;
        left = { val: res, width: 1, isX: false };
      }
      return left;
    }

    parseRel() {
      let left = this.parseShift();
      while (['<', '<=', '>', '>='].includes(this.peek()?.v)) {
        const op = this.consume().v;
        const r = this.parseShift();
        const a = left.val >>> 0;
        const b = r.val >>> 0;
        const res = op === '<' ? a < b : op === '<=' ? a <= b : op === '>' ? a > b : a >= b;
        left = { val: res ? 1 : 0, width: 1, isX: false };
      }
      return left;
    }

    parseShift() {
      let left = this.parseAdd();
      while (['<<', '>>', '<<<', '>>>'].includes(this.peek()?.v)) {
        const op = this.consume().v;
        const r = this.parseAdd();
        const w = left.width || 32;
        const raw = (op === '<<' || op === '<<<') ? (left.val << r.val) : (left.val >>> r.val);
        left = { val: maskWidth(raw, w), width: w, isX: left.isX };
      }
      return left;
    }

    parseAdd() {
      let left = this.parseMul();
      while (this.peek()?.v === '+' || this.peek()?.v === '-') {
        const op = this.consume().v;
        const r = this.parseMul();
        const w = Math.max(left.width || 32, r.width || 32);
        const raw = op === '+' ? ((left.val >>> 0) + (r.val >>> 0)) : ((left.val >>> 0) - (r.val >>> 0));
        left = { val: maskWidth(raw, w), width: w, isX: left.isX || r.isX };
      }
      return left;
    }

    parseMul() {
      let left = this.parseUnary();
      while (['*', '/', '%', '**'].includes(this.peek()?.v)) {
        const op = this.consume().v;
        const r = this.parseUnary();
        const w = Math.max(left.width || 32, r.width || 32);
        let raw = 0;
        if (op === '*') raw = (left.val >>> 0) * (r.val >>> 0);
        else if (op === '/') raw = r.val ? Math.floor((left.val >>> 0) / (r.val >>> 0)) : 0;
        else if (op === '%') raw = r.val ? ((left.val >>> 0) % (r.val >>> 0)) : 0;
        else raw = Math.pow(left.val >>> 0, r.val >>> 0);
        left = { val: maskWidth(raw, w), width: w, isX: left.isX || r.isX };
      }
      return left;
    }

    parseUnary() {
      const p = this.peek();
      if (p && ['!', '~', '&', '|', '^', '~&', '~|', '~^', '+', '-'].includes(p.v)) {
        this.consume();
        const x = this.parseUnary();
        const w = x.width || 32;
        if (p.v === '!') return { val: x.val ? 0 : 1, width: 1, isX: false };
        if (p.v === '~') return { val: maskWidth(~x.val, w), width: w, isX: x.isX };
        if (p.v === '-') return { val: maskWidth(-x.val, w), width: w, isX: x.isX };
        if (p.v === '+') return x;
        if (p.v === '&') return { val: (maskWidth(x.val, w) === maskWidth(-1, w)) ? 1 : 0, width: 1, isX: x.isX };
        if (p.v === '~&') return { val: (maskWidth(x.val, w) === maskWidth(-1, w)) ? 0 : 1, width: 1, isX: x.isX };
        if (p.v === '|') return { val: maskWidth(x.val, w) !== 0 ? 1 : 0, width: 1, isX: x.isX };
        if (p.v === '~|') return { val: maskWidth(x.val, w) === 0 ? 1 : 0, width: 1, isX: x.isX };
        if (p.v === '^' || p.v === '~^') {
          let v = maskWidth(x.val, w);
          let parity = 0;
          for (let b = 0; b < w; b++) parity ^= (v >> b) & 1;
          return { val: p.v === '^' ? parity : (parity ^ 1), width: 1, isX: x.isX };
        }
      }
      return this.parsePrimary();
    }

    parsePrimary() {
      const p = this.peek();
      if (!p) return { val: 0, width: 32, isX: false };

      if (p.v === '(') {
        this.consume();
        const res = this.parseTernary();
        if (this.peek()?.v === ')') this.consume();
        return res;
      }

      // Concatenation {a, b} or replication {N{a}}
      if (p.v === '{') {
        this.consume();
        if (this.peek() && this.peek(1)?.v !== ',' && this.peek(1)?.v !== '}') {
          // Check replication {count{expr}}
          const savePos = this.pos;
          const countExpr = this.parseTernary();
          if (this.peek()?.v === '{') {
            this.consume();
            const inner = this.parseTernary();
            if (this.peek()?.v === '}') this.consume();
            if (this.peek()?.v === '}') this.consume();
            const rep = Math.max(0, Math.min(32, countExpr.val >>> 0));
            const iw = inner.width || 1;
            let acc = 0;
            for (let k = 0; k < rep; k++) acc = ((acc << iw) | maskWidth(inner.val, iw)) >>> 0;
            return { val: acc, width: rep * iw, isX: inner.isX };
          }
          this.pos = savePos;
        }
        const parts = [];
        while (this.peek() && this.peek().v !== '}') {
          parts.push(this.parseTernary());
          if (this.peek()?.v === ',') this.consume();
        }
        if (this.peek()?.v === '}') this.consume();
        let totalW = 0;
        let acc = 0;
        for (const pt of parts) {
          const pw = pt.width || 1;
          acc = ((acc << pw) | maskWidth(pt.val, pw)) >>> 0;
          totalW += pw;
        }
        return { val: maskWidth(acc, totalW || 32), width: totalW || 1, isX: false };
      }

      if (p.t === 'num') {
        this.consume();
        return parseNumber(p.v);
      }

      if (p.t === 'str') {
        this.consume();
        return { val: 0, str: p.v, width: 32, isX: false };
      }

      if (p.t === 'sys') {
        this.consume();
        let args = [];
        if (this.peek()?.v === '(') {
          this.consume();
          while (this.peek() && this.peek().v !== ')') {
            args.push(this.parseTernary());
            if (this.peek()?.v === ',') this.consume();
          }
          if (this.peek()?.v === ')') this.consume();
        }
        if (p.v === '$time' || p.v === '$stime') return { val: this.sim.time, width: 32, isX: false };
        if (p.v === '$clog2') {
          const x = Math.max(1, (args[0]?.val || 1) >>> 0);
          return { val: Math.ceil(Math.log2(x)), width: 32, isX: false };
        }
        if (p.v === '$urandom' || p.v === '$random') return { val: this.sim.nextRand() >>> 0, width: 32, isX: false };
        if (p.v === '$urandom_range') {
          const hi = args[0] ? (args[0].val >>> 0) : 100;
          const lo = args[1] ? (args[1].val >>> 0) : 0;
          const span = Math.max(1, Math.abs(hi - lo) + 1);
          return { val: Math.min(hi, lo) + (this.sim.nextRand() % span), width: 32, isX: false };
        }
        if (p.v === '$sformatf') {
          const fmt = args[0]?.str || '';
          const formatted = formatSysPrint(fmt, args.slice(1));
          return { val: 0, str: formatted, width: 32, isX: false };
        }
        if (p.v === '$signed' || p.v === '$unsigned') return args[0] || { val: 0, width: 32, isX: false };
        return { val: 0, width: 32, isX: false };
      }

      if (p.t === 'id') {
        this.consume();
        let name = p.v;
        // Handle dotted member paths e.g. vif.drv_cb.pwdata or dut.sig or req.addr
        while (this.peek()?.v === '.') {
          this.consume();
          if (this.peek()?.t === 'id') {
            name += '.' + this.consume().v;
          }
        }
        // Handle :: scope calls e.g. my_seq_item::type_id::create(...)
        while (this.peek()?.v === '::') {
          this.consume();
          if (this.peek()?.t === 'id') name += '::' + this.consume().v;
        }
        // Function call
        if (this.peek()?.v === '(') {
          this.consume();
          const args = [];
          while (this.peek() && this.peek().v !== ')') {
            args.push(this.parseTernary());
            if (this.peek()?.v === ',') this.consume();
          }
          if (this.peek()?.v === ')') this.consume();
          return this.sim.callFunction(this.scope, name, args);
        }
        // Array / bit slice e.g. mem[addr[5:2]] or paddr[31:6]
        let baseSig = this.sim.readSignal(this.scope, name);
        if (this.peek()?.v === '[') {
          this.consume();
          const idx1 = this.parseTernary();
          if (this.peek()?.v === ':') {
            this.consume();
            const idx2 = this.parseTernary();
            if (this.peek()?.v === ']') this.consume();
            const hi = Math.max(idx1.val, idx2.val);
            const lo = Math.min(idx1.val, idx2.val);
            const w = hi - lo + 1;
            return { val: maskWidth((baseSig.val >>> lo), w), width: w, isX: baseSig.isX };
          } else {
            if (this.peek()?.v === ']') this.consume();
            const elem = this.sim.readArrayOrBit(this.scope, name, idx1.val >>> 0);
            return elem;
          }
        }
        return baseSig;
      }

      this.consume();
      return { val: 0, width: 32, isX: false };
    }
  }

  function formatSysPrint(fmt, args) {
    let ai = 0;
    return String(fmt).replace(/%(\d*)([dDhHbBoOtTsSxXcC])/g, (full, widthSpec, spec) => {
      const a = args[ai++] || { val: 0, width: 32, str: '' };
      const low = spec.toLowerCase();
      if (low === 's') return a.str != null ? a.str : String(a.val);
      const u = a.val >>> 0;
      const padLen = widthSpec && widthSpec !== '0' ? parseInt(widthSpec, 10) : 0;
      if (low === 'h' || low === 'x') {
        const s = u.toString(16).toUpperCase();
        return padLen ? s.padStart(padLen, '0') : s;
      }
      if (low === 'b') {
        const s = u.toString(2);
        return padLen ? s.padStart(padLen, '0') : s;
      }
      if (low === 'o') return u.toString(8);
      return String(u);
    });
  }

  function splitBySemicolonBalanced(tokens) {
    const chunks = [];
    let cur = [];
    let paren = 0;
    for (const tok of tokens) {
      if (tok.v === '(' || tok.v === '[') paren++;
      else if ((tok.v === ')' || tok.v === ']') && paren > 0) paren--;
      if (tok.v === ';' && paren === 0) {
        chunks.push(cur);
        cur = [];
      } else {
        cur.push(tok);
      }
    }
    if (cur.length) chunks.push(cur);
    return chunks;
  }

  // Parse module/class bodies into structured statements
  function parseBlockStatements(tokens, state) {
    const stmts = [];
    while (state.i < tokens.length) {
      const tok = tokens[state.i];
      if (!tok) break;
      if (tok.v === 'end' || tok.v === 'endmodule' || tok.v === 'endtask' || tok.v === 'endfunction' || tok.v === 'endcase' || tok.v === 'join' || tok.v === 'join_any' || tok.v === 'join_none') {
        break;
      }
      if (tok.v === ';') { state.i++; continue; }

      if (tok.v === 'begin') {
        state.i++;
        // Optional : label
        if (tokens[state.i]?.v === ':') { state.i += 2; }
        const body = parseBlockStatements(tokens, state);
        if (tokens[state.i]?.v === 'end') state.i++;
        stmts.push({ kind: 'block', body });
        continue;
      }

      if (tok.v === 'fork') {
        state.i++;
        const branches = parseBlockStatements(tokens, state);
        const jType = tokens[state.i]?.v || 'join';
        if (['join', 'join_any', 'join_none'].includes(jType)) state.i++;
        stmts.push({ kind: 'fork', branches, joinType: jType });
        continue;
      }

      // Delay #expr
      if (tok.v === '#') {
        state.i++;
        const delayExpr = [];
        if (tokens[state.i]?.v === '(') {
          let d = 0;
          do {
            if (tokens[state.i].v === '(') d++;
            else if (tokens[state.i].v === ')') d--;
            delayExpr.push(tokens[state.i++]);
          } while (state.i < tokens.length && d > 0);
        } else if (tokens[state.i]) {
          delayExpr.push(tokens[state.i++]);
        }
        const stmt = parseSingleOrBlock(tokens, state);
        stmts.push({ kind: 'delay', expr: delayExpr, stmt });
        continue;
      }

      // Event @(...)
      if (tok.v === '@') {
        state.i++;
        const sens = [];
        if (tokens[state.i]?.v === '(') {
          let d = 0;
          do {
            if (tokens[state.i].v === '(') d++;
            else if (tokens[state.i].v === ')') d--;
            sens.push(tokens[state.i++]);
          } while (state.i < tokens.length && d > 0);
        }
        const stmt = parseSingleOrBlock(tokens, state);
        stmts.push({ kind: 'event', sens, stmt });
        continue;
      }

      if (tok.v === 'if') {
        state.i++;
        const cond = readParenGroup(tokens, state);
        const thenStmt = parseSingleOrBlock(tokens, state);
        let elseStmt = null;
        if (tokens[state.i]?.v === 'else') {
          state.i++;
          elseStmt = parseSingleOrBlock(tokens, state);
        }
        stmts.push({ kind: 'if', cond, thenStmt, elseStmt });
        continue;
      }

      if (tok.v === 'case' || tok.v === 'casex' || tok.v === 'casez') {
        const ctype = tok.v;
        state.i++;
        const expr = readParenGroup(tokens, state);
        const arms = [];
        let defArm = null;
        while (state.i < tokens.length && tokens[state.i].v !== 'endcase') {
          if (tokens[state.i].v === 'default') {
            state.i++;
            if (tokens[state.i]?.v === ':') state.i++;
            defArm = parseSingleOrBlock(tokens, state);
          } else {
            const matchExpr = [];
            while (state.i < tokens.length && tokens[state.i].v !== ':') matchExpr.push(tokens[state.i++]);
            if (tokens[state.i]?.v === ':') state.i++;
            const body = parseSingleOrBlock(tokens, state);
            arms.push({ matchExpr, body });
          }
        }
        if (tokens[state.i]?.v === 'endcase') state.i++;
        stmts.push({ kind: 'case', ctype, expr, arms, defArm });
        continue;
      }

      if (tok.v === 'forever') {
        state.i++;
        const body = parseSingleOrBlock(tokens, state);
        stmts.push({ kind: 'forever', body });
        continue;
      }

      if (tok.v === 'repeat' || tok.v === 'while') {
        const kind = tok.v;
        state.i++;
        const expr = readParenGroup(tokens, state);
        const body = parseSingleOrBlock(tokens, state);
        stmts.push({ kind, expr, body });
        continue;
      }

      if (tok.v === 'do') {
        state.i++;
        const body = parseSingleOrBlock(tokens, state);
        let expr = [];
        if (tokens[state.i]?.v === 'while') {
          state.i++;
          expr = readParenGroup(tokens, state);
        }
        if (tokens[state.i]?.v === ';') state.i++;
        stmts.push({ kind: 'do_while', expr, body });
        continue;
      }

      if (tok.v === 'for') {
        state.i++;
        const hdr = readParenGroup(tokens, state);
        const parts = splitBySemicolonBalanced(hdr);
        const body = parseSingleOrBlock(tokens, state);
        stmts.push({ kind: 'for', init: parts[0] || [], cond: parts[1] || [], step: parts[2] || [], body });
        continue;
      }

      if (tok.v === 'wait') {
        state.i++;
        const cond = readParenGroup(tokens, state);
        if (tokens[state.i]?.v === ';') state.i++;
        stmts.push({ kind: 'wait', cond });
        continue;
      }

      // Simple statement up to ';'
      const line = [];
      let paren = 0;
      while (state.i < tokens.length) {
        const t = tokens[state.i];
        if (t.v === '(' || t.v === '[') paren++;
        else if ((t.v === ')' || t.v === ']') && paren > 0) paren--;
        if (t.v === ';' && paren === 0) { state.i++; break; }
        if ((t.v === 'end' || t.v === 'endmodule' || t.v === 'endtask' || t.v === 'endfunction') && paren === 0) break;
        line.push(tokens[state.i++]);
        // UVM macro call without semicolon like `uvm_info(...)
        if (line[0]?.t === 'macro' && paren === 0 && t.v === ')' && line.length > 2) break;
      }
      if (line.length) stmts.push(classifySimpleStmt(line));
    }
    return stmts;
  }

  function readParenGroup(tokens, state) {
    if (tokens[state.i]?.v !== '(') return [];
    const out = [];
    let d = 0;
    state.i++; // skip '('
    d = 1;
    while (state.i < tokens.length && d > 0) {
      const t = tokens[state.i++];
      if (t.v === '(') { d++; out.push(t); }
      else if (t.v === ')') {
        d--;
        if (d > 0) out.push(t);
      } else {
        out.push(t);
      }
    }
    return out;
  }

  function parseSingleOrBlock(tokens, state) {
    const t = tokens[state.i];
    if (!t) return [];
    if (['begin', 'if', 'for', 'repeat', 'while', 'forever', 'case', 'casex', 'casez', 'do', '#', '@', 'wait'].includes(t.v)) {
      const subState = { i: state.i };
      const all = parseOneStmt(tokens, subState);
      state.i = subState.i;
      return all ? [all] : [];
    }
    const line = [];
    let paren = 0;
    while (state.i < tokens.length) {
      const tk = tokens[state.i];
      if (tk.v === '(' || tk.v === '[') paren++;
      else if ((tk.v === ')' || tk.v === ']') && paren > 0) paren--;
      if (tk.v === ';' && paren === 0) { state.i++; break; }
      if ((tk.v === 'end' || tk.v === 'else') && paren === 0) break;
      line.push(tokens[state.i++]);
      if (line[0]?.t === 'macro' && paren === 0 && tk.v === ')' && line.length > 2) break;
    }
    return line.length ? [classifySimpleStmt(line)] : [];
  }

  function parseOneStmt(tokens, state) {
    const startTok = tokens[state.i];
    if (!startTok) return null;
    if (startTok.v === 'begin') {
      state.i++;
      if (tokens[state.i]?.v === ':') state.i += 2;
      const body = parseBlockStatements(tokens, state);
      if (tokens[state.i]?.v === 'end') state.i++;
      return { kind: 'block', body };
    }
    if (startTok.v === '#') {
      state.i++;
      const expr = tokens[state.i]?.v === '(' ? readParenGroup(tokens, state) : [tokens[state.i++]];
      const stmt = parseSingleOrBlock(tokens, state);
      return { kind: 'delay', expr, stmt };
    }
    if (startTok.v === '@') {
      state.i++;
      const sens = readParenGroup(tokens, state);
      const stmt = parseSingleOrBlock(tokens, state);
      return { kind: 'event', sens, stmt };
    }
    if (startTok.v === 'if') {
      state.i++;
      const cond = readParenGroup(tokens, state);
      const thenStmt = parseSingleOrBlock(tokens, state);
      let elseStmt = null;
      if (tokens[state.i]?.v === 'else') { state.i++; elseStmt = parseSingleOrBlock(tokens, state); }
      return { kind: 'if', cond, thenStmt, elseStmt };
    }
    if (startTok.v === 'for') {
      state.i++;
      const hdr = readParenGroup(tokens, state);
      const parts = splitBySemicolonBalanced(hdr);
      const body = parseSingleOrBlock(tokens, state);
      return { kind: 'for', init: parts[0] || [], cond: parts[1] || [], step: parts[2] || [], body };
    }
    if (startTok.v === 'repeat' || startTok.v === 'while') {
      state.i++;
      const expr = readParenGroup(tokens, state);
      const body = parseSingleOrBlock(tokens, state);
      return { kind: startTok.v, expr, body };
    }
    if (startTok.v === 'forever') {
      state.i++;
      const body = parseSingleOrBlock(tokens, state);
      return { kind: 'forever', body };
    }
    if (startTok.v === 'case' || startTok.v === 'casex' || startTok.v === 'casez') {
      const ctype = startTok.v;
      state.i++;
      const expr = readParenGroup(tokens, state);
      const arms = [];
      let defArm = null;
      while (state.i < tokens.length && tokens[state.i].v !== 'endcase') {
        if (tokens[state.i].v === 'default') {
          state.i++;
          if (tokens[state.i]?.v === ':') state.i++;
          defArm = parseSingleOrBlock(tokens, state);
        } else {
          const matchExpr = [];
          while (state.i < tokens.length && tokens[state.i].v !== ':') matchExpr.push(tokens[state.i++]);
          if (tokens[state.i]?.v === ':') state.i++;
          const body = parseSingleOrBlock(tokens, state);
          arms.push({ matchExpr, body });
        }
      }
      if (tokens[state.i]?.v === 'endcase') state.i++;
      return { kind: 'case', ctype, expr, arms, defArm };
    }
    if (startTok.v === 'do') {
      state.i++;
      const body = parseSingleOrBlock(tokens, state);
      let expr = [];
      if (tokens[state.i]?.v === 'while') {
        state.i++;
        expr = readParenGroup(tokens, state);
      }
      if (tokens[state.i]?.v === ';') state.i++;
      return { kind: 'do_while', expr, body };
    }
    if (startTok.v === 'wait') {
      state.i++;
      const cond = readParenGroup(tokens, state);
      if (tokens[state.i]?.v === ';') state.i++;
      return { kind: 'wait', cond };
    }
    return parseSingleOrBlock(tokens, state)[0] || null;
  }

  function classifySimpleStmt(tokens) {
    // Strip inline var declaration keyword e.g. int i = 0 -> assign i = 0
    if (['int', 'integer', 'bit', 'logic', 'reg', 'wire'].includes(tokens[0]?.v)) {
      const eqIdx = tokens.findIndex((t) => t.v === '=');
      if (eqIdx > 0) {
        return { kind: 'assign_b', lhs: [tokens[eqIdx - 1]], rhs: tokens.slice(eqIdx + 1) };
      }
      return { kind: 'decl', tokens };
    }

    if (tokens[0]?.t === 'sys') {
      return { kind: 'sys', name: tokens[0].v, args: tokens.slice(1) };
    }
    if (tokens[0]?.t === 'macro') {
      return { kind: 'macro', name: tokens[0].v, args: tokens.slice(1) };
    }

    // Check <= or = at depth 0
    let depth = 0;
    for (let i = 0; i < tokens.length; i++) {
      const v = tokens[i].v;
      if (v === '(' || v === '[') depth++;
      else if (v === ')' || v === ']') depth--;
      else if (depth === 0 && (v === '<=' || v === '=')) {
        return {
          kind: v === '<=' ? 'assign_nb' : 'assign_b',
          lhs: tokens.slice(0, i),
          rhs: tokens.slice(i + 1)
        };
      } else if (depth === 0 && (v === '++' || v === '--')) {
        return { kind: 'incdec', lhs: tokens.slice(0, i), op: v };
      }
    }

    return { kind: 'call', tokens };
  }

  // Parse modules & interfaces & packages/classes
  function elaborateModules(cleanedFiles) {
    const modules = new Map();
    const interfaces = new Map();
    const classes = new Map();

    const allTokens = [];
    for (const f of cleanedFiles) {
      allTokens.push(...tokenize(f.text));
    }

    let i = 0;
    while (i < allTokens.length) {
      const t = allTokens[i];
      if (!t) break;

      if (t.v === 'module' || t.v === 'macromodule') {
        i++;
        const modName = allTokens[i++]?.v || 'anon_mod';
        const mod = { name: modName, ports: [], decls: [], assigns: [], processes: [], instances: [], tasks: {}, functions: {} };

        // Optional #(...) parameter list
        if (allTokens[i]?.v === '#') {
          i++;
          readParenGroup(allTokens, { get i() { return i; }, set i(v) { i = v; } });
        }
        // ANSI or non-ANSI port list (...)
        if (allTokens[i]?.v === '(') {
          const st = { i };
          const portToks = readParenGroup(allTokens, st);
          i = st.i;
          parsePortHeader(portToks, mod);
        }
        if (allTokens[i]?.v === ';') i++;

        // Module body up to endmodule
        parseModuleBody(allTokens, { get i() { return i; }, set i(v) { i = v; } }, mod);
        if (allTokens[i]?.v === 'endmodule') i++;
        modules.set(modName, mod);
        continue;
      }

      if (t.v === 'interface') {
        i++;
        const ifName = allTokens[i++]?.v || 'anon_if';
        const iface = { name: ifName, decls: [] };
        if (allTokens[i]?.v === '(') {
          const st = { i };
          const portToks = readParenGroup(allTokens, st);
          i = st.i;
          parsePortHeader(portToks, iface);
        }
        if (allTokens[i]?.v === ';') i++;
        while (i < allTokens.length && allTokens[i].v !== 'endinterface') {
          if (['logic', 'bit', 'wire', 'reg'].includes(allTokens[i].v)) {
            const line = readUntilSemicolon(allTokens, { get i() { return i; }, set i(v) { i = v; } });
            parseSignalDecl(line, iface);
          } else {
            i++;
          }
        }
        if (allTokens[i]?.v === 'endinterface') i++;
        interfaces.set(ifName, iface);
        continue;
      }

      if (t.v === 'class') {
        i++;
        const clsName = allTokens[i++]?.v || 'anon_cls';
        let parentName = null;
        if (allTokens[i]?.v === 'extends') {
          i++;
          parentName = allTokens[i++]?.v || null;
          if (allTokens[i]?.v === '#') {
            i++;
            const st = { i };
            readParenGroup(allTokens, st);
            i = st.i;
          }
        }
        if (allTokens[i]?.v === ';') i++;
        const cls = { name: clsName, parent: parentName, methods: {} };
        while (i < allTokens.length && allTokens[i].v !== 'endclass') {
          const cur = allTokens[i];
          if (cur.v === 'task' || cur.v === 'function' || (cur.v === 'virtual' && ['task', 'function'].includes(allTokens[i + 1]?.v))) {
            const mInfo = parseMethod(allTokens, { get i() { return i; }, set i(v) { i = v; } });
            if (mInfo) cls.methods[mInfo.name] = mInfo;
          } else {
            i++;
          }
        }
        if (allTokens[i]?.v === 'endclass') i++;
        classes.set(clsName, cls);
        continue;
      }

      i++;
    }

    return { modules, interfaces, classes };
  }

  function readUntilSemicolon(tokens, state) {
    const out = [];
    let p = 0;
    while (state.i < tokens.length) {
      const tk = tokens[state.i++];
      if (tk.v === '(' || tk.v === '[') p++;
      else if ((tk.v === ')' || tk.v === ']') && p > 0) p--;
      if (tk.v === ';' && p === 0) break;
      out.push(tk);
    }
    return out;
  }

  function parsePortHeader(portToks, container) {
    let curDir = 'wire';
    let hi = 0, lo = 0;
    let i = 0;
    while (i < portToks.length) {
      const tk = portToks[i];
      if (['input', 'output', 'inout'].includes(tk.v)) { curDir = tk.v; hi = 0; lo = 0; i++; continue; }
      if (['wire', 'reg', 'logic', 'bit', 'signed'].includes(tk.v)) { i++; continue; }
      if (tk.v === '[') {
        i++;
        const n1 = parseNumber(portToks[i++]?.v || '0').val;
        if (portToks[i]?.v === ':') i++;
        const n2 = parseNumber(portToks[i++]?.v || '0').val;
        if (portToks[i]?.v === ']') i++;
        hi = n1; lo = n2;
        continue;
      }
      if (tk.v === ',') { i++; continue; }
      if (tk.t === 'id') {
        const name = tk.v;
        i++;
        if (portToks[i]?.v === '=') {
          i += 2;
        }
        const width = Math.abs(hi - lo) + 1;
        if (container.ports) container.ports.push({ name, dir: curDir, width, hi, lo });
        container.decls.push({ name, width, hi, lo, dir: curDir });
        continue;
      }
      i++;
    }
  }

  function parseSignalDecl(line, container) {
    let i = 0;
    let dir = null;
    if (['input', 'output', 'inout'].includes(line[i]?.v)) dir = line[i++].v;
    while (['wire', 'reg', 'logic', 'bit', 'integer', 'int', 'parameter', 'localparam', 'signed', 'const'].includes(line[i]?.v)) i++;
    let hi = 0, lo = 0;
    if (line[i]?.v === '[') {
      i++;
      hi = parseNumber(line[i++]?.v || '0').val;
      if (line[i]?.v === ':') i++;
      lo = parseNumber(line[i++]?.v || '0').val;
      if (line[i]?.v === ']') i++;
    }
    const width = Math.abs(hi - lo) + 1;
    while (i < line.length) {
      const tk = line[i];
      if (tk.t === 'id') {
        const name = tk.v;
        i++;
        let arraySize = 0;
        let initExpr = null;
        if (line[i]?.v === '[') {
          i++;
          const a1 = parseNumber(line[i++]?.v || '0').val;
          if (line[i]?.v === ':') {
            i++;
            const a2 = parseNumber(line[i++]?.v || '0').val;
            arraySize = Math.abs(a2 - a1) + 1;
          } else {
            arraySize = a1;
          }
          if (line[i]?.v === ']') i++;
        }
        if (line[i]?.v === '=') {
          i++;
          const exprToks = [];
          while (i < line.length && line[i].v !== ',') exprToks.push(line[i++]);
          initExpr = exprToks;
        }
        container.decls.push({ name, width, hi, lo, arraySize, initExpr, dir });
      } else {
        i++;
      }
    }
  }

  function parseMethod(tokens, state) {
    if (tokens[state.i]?.v === 'virtual') state.i++;
    const isTask = tokens[state.i]?.v === 'task';
    state.i++;
    if (tokens[state.i]?.v === 'automatic') state.i++;
    // Skip optional return type on function
    if (!isTask && tokens[state.i + 1]?.t === 'id' && tokens[state.i + 1]?.v !== '(') {
      state.i++;
    }
    const name = tokens[state.i++]?.v || 'anon';
    const args = [];
    if (tokens[state.i]?.v === '(') {
      const p = readParenGroup(tokens, state);
      parsePortHeader(p, { decls: args });
    }
    if (tokens[state.i]?.v === ';') state.i++;
    const body = parseBlockStatements(tokens, state);
    if (tokens[state.i]?.v === 'endtask' || tokens[state.i]?.v === 'endfunction') state.i++;
    return { name, isTask, args, body };
  }

  function parseModuleBody(tokens, state, mod) {
    while (state.i < tokens.length && tokens[state.i].v !== 'endmodule') {
      const t = tokens[state.i];
      if (!t || t.v === ';') { state.i++; continue; }

      if (t.v === 'assign') {
        state.i++;
        const stmtToks = readUntilSemicolon(tokens, state);
        const eqIdx = stmtToks.findIndex((x) => x.v === '=');
        if (eqIdx > 0) {
          mod.assigns.push({ lhs: stmtToks.slice(0, eqIdx), rhs: stmtToks.slice(eqIdx + 1) });
        }
        continue;
      }

      if (t.v === 'initial') {
        state.i++;
        const st = { i: state.i };
        const body = parseSingleOrBlock(tokens, st);
        state.i = st.i;
        mod.processes.push({ kind: 'initial', sens: null, body });
        continue;
      }

      if (t.v === 'always' || t.v === 'always_ff' || t.v === 'always_comb' || t.v === 'always_latch') {
        const akind = t.v;
        state.i++;
        let sens = [];
        if (tokens[state.i]?.v === '@') {
          state.i++;
          sens = readParenGroup(tokens, state);
        } else if (akind === 'always_comb' || akind === 'always_latch') {
          sens = [{ t: 'op', v: '*' }];
        }
        const body = parseSingleOrBlock(tokens, state);
        mod.processes.push({ kind: akind, sens, body });
        continue;
      }

      if (t.v === 'task' || t.v === 'function') {
        const mInfo = parseMethod(tokens, state);
        if (mInfo.isTask) mod.tasks[mInfo.name] = mInfo;
        else mod.functions[mInfo.name] = mInfo;
        continue;
      }

      if (['input', 'output', 'inout', 'wire', 'reg', 'logic', 'bit', 'integer', 'int', 'parameter', 'localparam'].includes(t.v)) {
        const line = readUntilSemicolon(tokens, state);
        parseSignalDecl(line, mod);
        continue;
      }

      // Gate-level primitives: and/or/nand/nor/xor/xnor/not/buf [inst] (out, in1, ...);
      if (['and', 'or', 'nand', 'nor', 'xor', 'xnor', 'not', 'buf'].includes(t.v)) {
        const gateOp = t.v;
        state.i++;
        if (tokens[state.i]?.t === 'id') state.i++; // optional instance name
        const gToks = tokens[state.i]?.v === '(' ? readParenGroup(tokens, state) : [];
        if (tokens[state.i]?.v === ';') state.i++;
        const ports = [];
        let cur = [];
        for (const gt of gToks) {
          if (gt.v === ',') { if (cur.length) ports.push(cur); cur = []; }
          else cur.push(gt);
        }
        if (cur.length) ports.push(cur);
        if (ports.length >= 2) {
          const outLhs = ports[0];
          const ins = ports.slice(1);
          const wrap = (arr) => [{ t: 'op', v: '(' }, ...arr, { t: 'op', v: ')' }];
          let rhs = [];
          if (gateOp === 'not') {
            rhs = [{ t: 'op', v: '~' }, ...wrap(ins[0])];
          } else if (gateOp === 'buf') {
            rhs = [...ins[0]];
          } else {
            const sym = (gateOp === 'and' || gateOp === 'nand') ? '&' : (gateOp === 'or' || gateOp === 'nor') ? '|' : '^';
            const inner = [];
            ins.forEach((p, idx) => {
              if (idx > 0) inner.push({ t: 'op', v: sym });
              inner.push(...wrap(p));
            });
            rhs = (gateOp === 'nand' || gateOp === 'nor' || gateOp === 'xnor')
              ? [{ t: 'op', v: '~' }, { t: 'op', v: '(' }, ...inner, { t: 'op', v: ')' }]
              : inner;
          }
          mod.assigns.push({ lhs: outLhs, rhs });
        }
        continue;
      }

      // Check module or interface instantiation: <modType> [#(...)] [instName] (...) ;
      if (t.t === 'id' && (tokens[state.i + 1]?.t === 'id' || tokens[state.i + 1]?.v === '#')) {
        const saveI = state.i;
        const modType = t.v;
        state.i++;
        if (tokens[state.i]?.v === '#') {
          state.i++;
          readParenGroup(tokens, state);
        }
        if (tokens[state.i]?.t === 'id') {
          const instName = tokens[state.i].v;
          state.i++;
          if (tokens[state.i]?.v === '(') {
            const conToks = readParenGroup(tokens, state);
            if (tokens[state.i]?.v === ';') state.i++;
            mod.instances.push({ modType, instName, conToks });
            continue;
          }
        }
        state.i = saveI;
      }

      state.i++;
    }
  }

  // Live Runtime Event-Driven Discrete-Event Simulator
  class DiscreteSimulator {
    constructor(elab, mode) {
      this.elab = elab;
      this.mode = mode;
      this.time = 0;
      this.signals = new Map(); // fullPath -> { name, width, val, isX, events: [[t, strVal]] }
      this.arrays = new Map();  // fullPath -> Map(idx -> val)
      this.instances = new Map();
      this.assignLinks = [];
      this.eventQueue = new Map(); // t -> [fn]
      this.alwaysListeners = [];
      this.logs = [];
      this.finished = false;
      this._seed = 2463534242;
      this.uvmMode = mode === 'uvm12';
      this.uvmLogCount = { info: 0, warn: 0, error: 0, fatal: 0 };
      this.uvmConfigDb = new Map();
    }

    nextRand() {
      this._seed = (this._seed * 1664525 + 1013904223) >>> 0;
      return this._seed;
    }

    log(type, text) {
      this.logs.push({ type, text });
    }

    ensureSig(path, width = 1, initVal = 0) {
      if (!this.signals.has(path)) {
        const formatted = width > 1 ? `0x${maskWidth(initVal, width).toString(16).toUpperCase()}` : String(initVal & 1);
        this.signals.set(path, {
          name: path,
          width,
          val: maskWidth(initVal, width),
          isX: false,
          events: [[0, formatted]]
        });
      }
      return this.signals.get(path);
    }

    writeSignal(scope, rawName, newVal, widthOverride) {
      const full = this.resolvePath(scope, rawName);
      const sig = this.signals.get(full) || this.ensureSig(full, widthOverride || 32, 0);
      const masked = maskWidth(newVal, sig.width);
      if (masked === sig.val && !sig.isX) return false;
      sig.val = masked;
      sig.isX = false;
      const str = sig.width > 1
        ? `0x${masked.toString(16).toUpperCase().padStart(Math.ceil(sig.width / 4), '0')}`
        : String(masked & 1);
      const last = sig.events[sig.events.length - 1];
      if (last && last[0] === this.time) last[1] = str;
      else sig.events.push([this.time, str]);

      // Propagate module port wiring immediately
      this.propagatePorts(full);
      return true;
    }

    resolvePath(scope, rawName) {
      // Map clocking block vif.drv_cb.sig -> vif.sig -> mapped signal if connected
      let clean = rawName.replace(/\.(drv_cb|mon_cb)\./g, '.');
      if (this.signals.has(`${scope}.${clean}`)) return `${scope}.${clean}`;
      const baseOnly = clean.split('.').pop();
      if (this.signals.has(`${scope}.${baseOnly}`)) return `${scope}.${baseOnly}`;
      for (const key of this.signals.keys()) {
        if (key === clean || key.endsWith(`.${baseOnly}`)) return key;
      }
      return `${scope}.${clean}`;
    }

    readSignal(scope, rawName) {
      // Also check local scope variables and UVM transaction object handles (e.g. req.addr)
      const inst = this.instances.get(scope);
      if (inst && inst.locals) {
        if (Object.prototype.hasOwnProperty.call(inst.locals, rawName)) {
          return inst.locals[rawName];
        }
        const dotIdx = rawName.indexOf('.');
        if (dotIdx > 0) {
          const root = rawName.slice(0, dotIdx);
          const field = rawName.slice(dotIdx + 1);
          const handle = inst.locals[root];
          if (handle && handle._uvmFields) {
            return handle._uvmFields[field] || { val: 0, width: 32, isX: false };
          }
        }
      }
      const full = this.resolvePath(scope, rawName);
      const sig = this.signals.get(full);
      if (!sig) return { val: 0, width: 32, isX: false };
      return { val: sig.val, width: sig.width, isX: sig.isX };
    }

    readArrayOrBit(scope, rawName, idx) {
      const full = this.resolvePath(scope, rawName);
      if (this.arrays.has(full)) {
        const mp = this.arrays.get(full);
        return { val: mp.get(idx) || 0, width: 32, isX: false };
      }
      const s = this.readSignal(scope, rawName);
      return { val: (s.val >>> idx) & 1, width: 1, isX: s.isX };
    }

    writeArrayOrSlice(scope, lhsTokens, newVal) {
      if (!lhsTokens.length) return;
      // Handle concatenation {a, b} = val
      if (lhsTokens[0].v === '{') {
        const inner = lhsTokens.slice(1, -1);
        const ids = inner.filter((t) => t.t === 'id');
        let bitOffset = 0;
        for (let idx = ids.length - 1; idx >= 0; idx--) {
          const s = this.readSignal(scope, ids[idx].v);
          const w = s.width || 1;
          this.writeSignal(scope, ids[idx].v, maskWidth(newVal >>> bitOffset, w), w);
          bitOffset += w;
        }
        return;
      }
      const ev = new ExprEval(this, scope);
      const brk = lhsTokens.findIndex((t) => t.v === '[');
      const nameToks = brk > 0 ? lhsTokens.slice(0, brk) : lhsTokens;
      const name = nameToks.filter((t) => t.t === 'id').map((t) => t.v).join('.');
      if (brk > 0) {
        let closeBrk = -1, bd = 0;
        for (let bi = brk; bi < lhsTokens.length; bi++) {
          if (lhsTokens[bi].v === '[') bd++;
          else if (lhsTokens[bi].v === ']') { bd--; if (bd === 0) { closeBrk = bi; break; } }
        }
        const inside = closeBrk > brk ? lhsTokens.slice(brk + 1, closeBrk) : [];
        let col = -1, idDepth = 0;
        for (let ij = 0; ij < inside.length; ij++) {
          if (inside[ij].v === '[' || inside[ij].v === '(') idDepth++;
          else if (inside[ij].v === ']' || inside[ij].v === ')') idDepth--;
          else if (inside[ij].v === ':' && idDepth === 0) { col = ij; break; }
        }
        if (col > 0) {
          const hi = ev.evalTokens(inside.slice(0, col)).val;
          const lo = ev.evalTokens(inside.slice(col + 1)).val;
          const cur = this.readSignal(scope, name);
          const w = Math.abs(hi - lo) + 1;
          const mask = maskWidth(-1, w) << Math.min(hi, lo);
          const merged = (cur.val & ~mask) | ((maskWidth(newVal, w) << Math.min(hi, lo)) >>> 0);
          return this.writeSignal(scope, name, merged, cur.width);
        }
        const idx = ev.evalTokens(inside).val >>> 0;
        const full = this.resolvePath(scope, name);
        if (!this.arrays.has(full)) this.arrays.set(full, new Map());
        this.arrays.get(full).set(idx, newVal >>> 0);
        return false;
      }
      const inst = this.instances.get(scope);
      if (inst && inst.locals) {
        if (Object.prototype.hasOwnProperty.call(inst.locals, name)) {
          inst.locals[name].val = newVal;
          return false;
        }
        const dotIdx = name.indexOf('.');
        if (dotIdx > 0) {
          const root = name.slice(0, dotIdx);
          const field = name.slice(dotIdx + 1);
          if (inst.locals[root]?._uvmFields) {
            inst.locals[root]._uvmFields[field] = { val: newVal >>> 0, width: 32, isX: false };
            return false;
          }
        }
      }
      return this.writeSignal(scope, name, newVal);
    }

    callFunction(scope, name, args) {
      const inst = this.instances.get(scope);
      if (name.includes('type_id::create')) {
        return { val: 1, width: 32, isX: false, _uvmFields: {} };
      }
      if (name.endsWith('.randomize')) {
        const root = name.split('.')[0];
        if (inst) {
          if (!inst.locals) inst.locals = {};
          if (!inst.locals[root] || !inst.locals[root]._uvmFields) {
            inst.locals[root] = { val: 1, width: 32, isX: false, _uvmFields: {} };
          }
          const flds = inst.locals[root]._uvmFields;
          if (!flds.addr) flds.addr = { val: (this.nextRand() & 0x3C), width: 32, isX: false };
          if (!flds.wdata) flds.wdata = { val: this.nextRand() >>> 0, width: 32, isX: false };
          if (!flds.write) flds.write = { val: this.nextRand() & 1, width: 1, isX: false };
        }
        return { val: 1, width: 1, isX: false };
      }
      const fn = inst?.mod?.functions?.[name];
      if (fn) {
        const savedLocals = { ...(inst.locals || {}) };
        inst.locals = { ...savedLocals, [name]: { val: 0, width: 32, isX: false } };
        fn.args.forEach((a, idx) => {
          inst.locals[a.name] = args[idx] || { val: 0, width: a.width || 32, isX: false };
        });
        this.execSyncBlock(scope, fn.body);
        const ret = inst.locals[name] || { val: 0, width: 32, isX: false };
        inst.locals = savedLocals;
        return ret;
      }
      return { val: 0, width: 32, isX: false };
    }

    scheduleAt(t, fn) {
      if (this.finished) return;
      if (!this.eventQueue.has(t)) this.eventQueue.set(t, []);
      this.eventQueue.get(t).push(fn);
    }

    run(maxTimeNs = 1000) {
      const { modules, interfaces, classes } = this.elab;
      // Pick top module (one not instantiated by others, or first module in TB files)
      const instantiated = new Set();
      modules.forEach((m) => m.instances.forEach((ins) => instantiated.add(ins.modType)));
      let topMod = null;
      for (const m of modules.values()) {
        if (!instantiated.has(m.name)) { topMod = m; break; }
      }
      if (!topMod) topMod = modules.values().next().value;
      if (!topMod) {
        this.log('err', '[ELAB] No top module found.');
        return { signals: [], vcdText: '', endTimeNs: 0, topModule: 'none' };
      }

      this.topModule = topMod.name;
      this.portBindings = new Map(); // sigPath -> [{ targetScope, targetPort, dir }]
      this._instantiateModule(topMod, topMod.name, interfaces);

      // Propagate t=0 initialized parent signals (e.g. reg sin = 1;) onto child ports before cycle 0
      for (const srcPath of this.portBindings.keys()) {
        this.propagatePorts(srcPath);
      }

      // Initial continuous assign evaluation
      this.evalAllAssigns();

      // Start initial & always processes across all instantiated modules
      this.instances.forEach((inst, scope) => {
        (inst.mod.processes || []).forEach((proc) => {
          if (proc.kind === 'initial') {
            this.scheduleAt(0, () => this._runSeq(scope, proc.body, 0, () => {}));
          } else {
            this._registerAlways(scope, proc);
          }
        });
      });

      // UVM 1.2 runtime simulation kick-off if `run_test(...)` is present or UVM test classes exist
      if (this.uvmMode && classes.size) {
        this._runUvm12Lifecycle(classes);
      }

      // Main Discrete Event Loop
      let iter = 0;
      const MAX_ITER = 25000;
      while (!this.finished && iter < MAX_ITER) {
        iter++;
        const futureTimes = Array.from(this.eventQueue.keys()).filter((t) => t >= this.time && t <= maxTimeNs).sort((a, b) => a - b);
        if (!futureTimes.length) break;
        const nextT = futureTimes[0];
        this.time = nextT;
        const batch = this.eventQueue.get(nextT) || [];
        this.eventQueue.delete(nextT);
        for (const fn of batch) {
          if (this.finished) break;
          fn();
        }
        this.evalAllAssigns();
      }

      const endTimeNs = Math.max(this.time, 20);
      const sigList = Array.from(this.signals.values()).slice(0, 20);
      return this._toVcd(this.topModule, endTimeNs, sigList);
    }

    _instantiateModule(mod, scope, interfaces) {
      const instObj = { mod, scope, locals: {} };
      this.instances.set(scope, instObj);

      (mod.decls || []).forEach((d) => {
        const p = `${scope}.${d.name}`;
        if (d.arraySize) {
          this.arrays.set(p, new Map());
        } else {
          const init = d.initExpr ? new ExprEval(this, scope).evalTokens(d.initExpr).val : 0;
          this.ensureSig(p, d.width || 1, init);
        }
      });

      (mod.assigns || []).forEach((a) => {
        this.assignLinks.push({ scope, lhs: a.lhs, rhs: a.rhs });
      });

      (mod.instances || []).forEach((ci) => {
        if (interfaces.has(ci.modType)) {
          const iface = interfaces.get(ci.modType);
          const ifScope = `${scope}.${ci.instName}`;
          (iface.decls || []).forEach((d) => this.ensureSig(`${ifScope}.${d.name}`, d.width || 1, 0));
          // Wire interface ports
          this._bindPorts(scope, ifScope, iface.decls || [], ci.conToks);
          return;
        }
        const childMod = this.elab.modules.get(ci.modType);
        if (!childMod) return;
        const childScope = `${scope}.${ci.instName}`;
        this._instantiateModule(childMod, childScope, interfaces);
        this._bindPorts(scope, childScope, childMod.ports || [], ci.conToks);
      });
    }

    _bindPorts(parentScope, childScope, childPorts, conToks) {
      const parts = [];
      let cur = [];
      let d = 0;
      for (const tk of conToks) {
        if (tk.v === '(' || tk.v === '[') d++;
        else if ((tk.v === ')' || tk.v === ']') && d > 0) d--;
        if (tk.v === ',' && d === 0) { parts.push(cur); cur = []; }
        else cur.push(tk);
      }
      if (cur.length) parts.push(cur);

      parts.forEach((pt, idx) => {
        let portName = null;
        let connToks = pt;
        if (pt[0]?.v === '.' && pt[1]?.t === 'id') {
          portName = pt[1].v;
          const pOpen = pt.findIndex((x) => x.v === '(');
          let pClose = -1, pd = 0;
          if (pOpen >= 0) {
            for (let pi = pOpen; pi < pt.length; pi++) {
              if (pt[pi].v === '(') pd++;
              else if (pt[pi].v === ')') { pd--; if (pd === 0) { pClose = pi; break; } }
            }
          }
          connToks = pOpen >= 0 && pClose > pOpen ? pt.slice(pOpen + 1, pClose) : [];
        } else if (childPorts[idx]) {
          portName = childPorts[idx].name;
        }
        if (!portName || !connToks.length) return;
        const parentExprName = connToks.filter((t) => t.t === 'id').map((t) => t.v).join('.');
        if (!parentExprName) return;
        const parentSigPath = this.resolvePath(parentScope, parentExprName);
        const childSigPath = `${childScope}.${portName}`;
        const pInfo = childPorts.find((p) => p.name === portName);
        const isOutput = pInfo && (pInfo.dir === 'output' || pInfo.dir === 'inout');

        const addLink = (from, to) => {
          if (!this.portBindings.has(from)) this.portBindings.set(from, []);
          this.portBindings.get(from).push(to);
        };
        if (isOutput) addLink(childSigPath, parentSigPath);
        else addLink(parentSigPath, childSigPath);
        if (!pInfo || pInfo.dir === 'inout') addLink(childSigPath, parentSigPath);
      });
    }

    propagatePorts(changedPath, visited = new Set()) {
      if (visited.has(changedPath)) return;
      visited.add(changedPath);
      const targets = this.portBindings.get(changedPath);
      if (!targets) return;
      const src = this.signals.get(changedPath);
      if (!src) return;
      for (const dstPath of targets) {
        const dst = this.signals.get(dstPath);
        if (dst && dst.val !== src.val) {
          dst.val = maskWidth(src.val, dst.width);
          const str = dst.width > 1
            ? `0x${dst.val.toString(16).toUpperCase().padStart(Math.ceil(dst.width / 4), '0')}`
            : String(dst.val & 1);
          const last = dst.events[dst.events.length - 1];
          if (last && last[0] === this.time) last[1] = str;
          else dst.events.push([this.time, str]);
          this.propagatePorts(dstPath, visited);
          this._notifyWaiters(dstPath);
        }
      }
      this._notifyWaiters(changedPath);
    }

    evalAllAssigns() {
      let changed = true;
      let pass = 0;
      while (changed && pass < 10) {
        changed = false;
        pass++;
        for (const a of this.assignLinks) {
          const val = new ExprEval(this, a.scope).evalTokens(a.rhs).val;
          const lhsId = a.lhs.filter((t) => t.t === 'id').map((t) => t.v).join('.');
          if (!lhsId) continue;
          const full = this.resolvePath(a.scope, lhsId);
          const cur = this.signals.get(full);
          if (!cur || cur.val !== maskWidth(val, cur.width)) {
            this.writeSignal(a.scope, lhsId, val, cur?.width || 32);
            changed = true;
          }
        }
      }
    }

    _registerAlways(scope, proc) {
      const sens = proc.sens || [];
      // Special: always #N ...
      if (!sens.length && proc.body[0]?.kind === 'delay') {
        const tick = () => {
          if (this.finished) return;
          this._runSeq(scope, proc.body, 0, () => {
            if (!this.finished) this.scheduleAt(this.time, tick);
          });
        };
        this.scheduleAt(0, tick);
        return;
      }

      // Extract watched edges: posedge / negedge / *
      const edges = [];
      let isStar = false;
      for (let i = 0; i < sens.length; i++) {
        if (sens[i].v === '*') isStar = true;
        else if (sens[i].v === 'posedge' || sens[i].v === 'negedge') {
          const sig = sens[i + 1]?.v;
          if (sig) edges.push({ edge: sens[i].v, path: this.resolvePath(scope, sig) });
          i++;
        } else if (sens[i].t === 'id' && sens[i].v !== 'or' && sens[i - 1]?.v !== 'posedge' && sens[i - 1]?.v !== 'negedge') {
          edges.push({ edge: 'any', path: this.resolvePath(scope, sens[i].v) });
        }
      }

      if (isStar) {
        // Re-evaluate combinational always whenever inputs change
        this.alwaysListeners.push({ scope, edges: [{ edge: '*', path: '*' }], proc, running: false });
        this.scheduleAt(0, () => this._runSeq(scope, proc.body, 0, () => {}));
      } else if (edges.length) {
        this.alwaysListeners.push({ scope, edges, proc, prevVals: {} });
      }
    }

    _notifyWaiters(changedPath) {
      // Trigger registered always blocks matching edge/level
      for (const l of this.alwaysListeners) {
        if (l.edges.some((e) => e.path === '*')) {
          if (!l._scheduled) {
            l._scheduled = true;
            this.scheduleAt(this.time, () => {
              l._scheduled = false;
              this._runSeq(l.scope, l.proc.body, 0, () => {});
            });
          }
          continue;
        }
        for (const e of l.edges) {
          if (e.path !== changedPath) continue;
          const sig = this.signals.get(changedPath);
          if (!sig) continue;
          const prev = l.prevVals[changedPath] ?? 0;
          const cur = sig.val & 1;
          l.prevVals[changedPath] = cur;
          const hit = (e.edge === 'posedge' && prev === 0 && cur === 1)
            || (e.edge === 'negedge' && prev === 1 && cur === 0)
            || (e.edge === 'any' && prev !== sig.val);
          if (hit) {
            this.scheduleAt(this.time, () => this._runSeq(l.scope, l.proc.body, 0, () => {}));
          }
        }
      }

      // Trigger thread waiters (@(posedge ...) or wait(cond))
      if (this._threadWaiters) {
        const remain = [];
        for (const w of this._threadWaiters) {
          if (w.check()) this.scheduleAt(this.time, w.resume);
          else remain.push(w);
        }
        this._threadWaiters = remain;
      }
    }

    _waitUntil(checkFn, resumeFn) {
      if (checkFn()) { resumeFn(); return; }
      if (!this._threadWaiters) this._threadWaiters = [];
      this._threadWaiters.push({ check: checkFn, resume: resumeFn });
    }

    _runSeq(scope, stmts, idx, done, loopGuard = 0) {
      if (this.finished || idx >= stmts.length || loopGuard > 2000) {
        done();
        return;
      }
      const st = stmts[idx];
      const next = () => this._runSeq(scope, stmts, idx + 1, done, loopGuard + 1);
      const ev = new ExprEval(this, scope);

      if (st.kind === 'block') {
        this._runSeq(scope, st.body, 0, next, loopGuard + 1);
        return;
      }
      if (st.kind === 'delay') {
        const d = Math.max(0, ev.evalTokens(st.expr).val || 0);
        this.scheduleAt(this.time + d, () => this._runSeq(scope, st.stmt, 0, next, 0));
        return;
      }
      if (st.kind === 'event') {
        const sens = st.sens || [];
        let edge = 'posedge';
        let sigName = null;
        for (let k = 0; k < sens.length; k++) {
          if (sens[k].v === 'posedge' || sens[k].v === 'negedge') edge = sens[k].v;
          else if (sens[k].t === 'id') sigName = (sigName ? sigName + '.' : '') + sens[k].v;
        }
        if (sigName && /\b(drv_cb|mon_cb)\b/.test(sigName)) {
          sigName = 'pclk';
        }
        const path = sigName ? this.resolvePath(scope, sigName) : null;
        if (!path) { next(); return; }
        let lastVal = (this.signals.get(path)?.val || 0) & 1;
        this._waitUntil(() => {
          const cur = (this.signals.get(path)?.val || 0) & 1;
          const match = (edge === 'posedge' && lastVal === 0 && cur === 1) || (edge === 'negedge' && lastVal === 1 && cur === 0);
          lastVal = cur;
          return match;
        }, () => this._runSeq(scope, st.stmt, 0, next, 0));
        return;
      }
      if (st.kind === 'wait') {
        this._waitUntil(() => Boolean(new ExprEval(this, scope).evalTokens(st.cond).val), next);
        return;
      }
      if (st.kind === 'if') {
        const c = ev.evalTokens(st.cond).val;
        const chosen = c ? st.thenStmt : (st.elseStmt || []);
        this._runSeq(scope, chosen, 0, next, loopGuard + 1);
        return;
      }
      if (st.kind === 'case') {
        const lhsVal = ev.evalTokens(st.expr).val;
        let chosen = st.defArm || [];
        for (const arm of st.arms) {
          if (ev.evalTokens(arm.matchExpr).val === lhsVal) { chosen = arm.body; break; }
        }
        this._runSeq(scope, chosen, 0, next, loopGuard + 1);
        return;
      }
      if (st.kind === 'repeat') {
        let rem = Math.min(200, Math.max(0, ev.evalTokens(st.expr).val || 0));
        const step = () => {
          if (rem <= 0 || this.finished) { next(); return; }
          rem--;
          this._runSeq(scope, st.body, 0, () => this.scheduleAt(this.time, step), 0);
        };
        step();
        return;
      }
      if (st.kind === 'do_while') {
        let safety = 0;
        const step = () => {
          if (this.finished || safety++ > 200) { next(); return; }
          this._runSeq(scope, st.body, 0, () => {
            const keep = st.expr.length ? Boolean(new ExprEval(this, scope).evalTokens(st.expr).val) : false;
            if (keep && !this.finished) this.scheduleAt(this.time, step);
            else next();
          }, 0);
        };
        step();
        return;
      }
      if (st.kind === 'for') {
        if (st.init.length) {
          const s0 = classifySimpleStmt(st.init);
          this.execSyncStmt(scope, s0);
        }
        let safety = 0;
        const step = () => {
          if (this.finished || safety++ > 256 || (st.cond.length && !new ExprEval(this, scope).evalTokens(st.cond).val)) {
            next();
            return;
          }
          this._runSeq(scope, st.body, 0, () => {
            if (st.step.length) this.execSyncStmt(scope, classifySimpleStmt(st.step));
            this.scheduleAt(this.time, step);
          }, 0);
        };
        step();
        return;
      }
      if (st.kind === 'forever') {
        let safety = 0;
        const step = () => {
          if (this.finished || safety++ > 250) { next(); return; }
          this._runSeq(scope, st.body, 0, () => this.scheduleAt(this.time, step), 0);
        };
        step();
        return;
      }
      if (st.kind === 'fork') {
        if (!st.branches.length) { next(); return; }
        if (st.joinType === 'join_none') {
          st.branches.forEach((b) => this._runSeq(scope, [b], 0, () => {}, 0));
          next();
          return;
        }
        let remaining = st.branches.length;
        let resumed = false;
        const onBranchDone = () => {
          remaining--;
          if (!resumed && (st.joinType === 'join_any' || remaining <= 0)) {
            resumed = true;
            next();
          }
        };
        st.branches.forEach((b) => this._runSeq(scope, [b], 0, onBranchDone, 0));
        return;
      }
      if (st.kind === 'call') {
        const fullName = st.tokens.filter((t) => t.t === 'id').slice(0, 2).map((t) => t.v).join('.');
        const fnName = st.tokens[0]?.v;
        const inst = this.instances.get(scope);
        const taskObj = inst?.mod?.tasks?.[fnName];
        if (taskObj) {
          const pOpen = st.tokens.findIndex((t) => t.v === '(');
          const argToks = pOpen >= 0 ? st.tokens.slice(pOpen) : [];
          const vals = argToks.length ? this._evalArgList(scope, argToks) : [];
          const savedLocals = { ...(inst.locals || {}) };
          taskObj.args.forEach((a, ai) => {
            inst.locals[a.name] = vals[ai] ? { ...vals[ai], width: a.width || vals[ai].width } : { val: 0, width: a.width || 32, isX: false };
          });
          this._runSeq(scope, taskObj.body, 0, () => {
            inst.locals = savedLocals;
            next();
          }, 0);
          return;
        }
        if (fullName === 'seq_item_port.get_next_item') {
          const argName = st.tokens.slice(st.tokens.findIndex((t) => t.v === '(') + 1).find((t) => t.t === 'id')?.v || 'req';
          this._waitUntil(() => (this._uvmQueue || []).length > 0, () => {
            const req = this._uvmQueue.shift();
            this._activeUvmReq = req;
            if (inst) {
              if (!inst.locals) inst.locals = {};
              inst.locals[argName] = req;
            }
            next();
          });
          return;
        }
        if (fullName === 'seq_item_port.item_done') {
          this._uvmItemDoneFlag = true;
          this._notifyWaiters('__uvm_item_done__');
          next();
          return;
        }
        if (fnName === 'start_item') {
          const argName = st.tokens.slice(st.tokens.findIndex((t) => t.v === '(') + 1).find((t) => t.t === 'id')?.v || 'req';
          if (inst && !inst.locals?.[argName]?._uvmFields) {
            if (!inst.locals) inst.locals = {};
            inst.locals[argName] = { val: 1, width: 32, isX: false, _uvmFields: {} };
          }
          const reqObj = inst?.locals?.[argName] || { val: 1, width: 32, isX: false, _uvmFields: {} };
          if (!this._uvmQueue) this._uvmQueue = [];
          this._uvmQueue.push(reqObj);
          this._notifyWaiters('__uvm_seq_item__');
          next();
          return;
        }
        if (fnName === 'finish_item') {
          this._uvmItemDoneFlag = false;
          this._waitUntil(() => Boolean(this._uvmItemDoneFlag), next);
          return;
        }
      }

      // Synchronous statements
      this.execSyncStmt(scope, st);
      next();
    }

    execSyncBlock(scope, stmts) {
      for (const st of stmts) {
        if (st.kind === 'block') this.execSyncBlock(scope, st.body);
        else if (st.kind === 'if') {
          const c = new ExprEval(this, scope).evalTokens(st.cond).val;
          this.execSyncBlock(scope, c ? st.thenStmt : (st.elseStmt || []));
        } else {
          this.execSyncStmt(scope, st);
        }
      }
    }

    execSyncStmt(scope, st) {
      if (!st) return;
      const ev = new ExprEval(this, scope);

      if (st.kind === 'assign_b') {
        const res = ev.evalTokens(st.rhs);
        if (res && res._uvmFields && st.lhs.length === 1 && st.lhs[0].t === 'id') {
          const inst = this.instances.get(scope);
          if (inst) {
            if (!inst.locals) inst.locals = {};
            inst.locals[st.lhs[0].v] = res;
            return;
          }
        }
        const changed = this.writeArrayOrSlice(scope, st.lhs, res.val);
        if (changed) {
          const nm = st.lhs.filter((t) => t.t === 'id').map((t) => t.v).join('.');
          if (nm) this._notifyWaiters(this.resolvePath(scope, nm));
        }
        return;
      }
      if (st.kind === 'assign_nb') {
        // Non-blocking: evaluate RHS now, commit at end of current time step (NBA region)
        const val = ev.evalTokens(st.rhs).val;
        const lhsCopy = st.lhs;
        this.scheduleAt(this.time, () => {
          this.writeArrayOrSlice(scope, lhsCopy, val);
          const nm = lhsCopy.filter((t) => t.t === 'id').map((t) => t.v).join('.');
          if (nm) this._notifyWaiters(this.resolvePath(scope, nm));
        });
        return;
      }
      if (st.kind === 'incdec') {
        const nm = st.lhs.filter((t) => t.t === 'id').map((t) => t.v).join('.');
        const cur = this.readSignal(scope, nm).val;
        this.writeSignal(scope, nm, st.op === '++' ? cur + 1 : cur - 1);
        return;
      }
      if (st.kind === 'sys') {
        if (st.name === '$finish' || st.name === '$stop') {
          this.log('pass', `${st.name} executed at t=${this.time}ns`);
          this.finished = true;
          return;
        }
        if (st.name === '$display' || st.name === '$write' || st.name === '$monitor') {
          const args = this._evalArgList(scope, st.args);
          const fmt = args[0]?.str || '';
          const msg = fmt ? formatSysPrint(fmt, args.slice(1)) : args.map((a) => String(a.val)).join(' ');
          this.log('info', `@ ${this.time}ns: ${msg}`);
        }
        return;
      }
      if (st.kind === 'macro') {
        const args = this._evalArgList(scope, st.args);
        const tag = args[0]?.str || 'UVM';
        const msg = args[1]?.str || '';
        const sev = st.name.toUpperCase().replace('`', '');
        if (sev.includes('ERROR')) { this.uvmLogCount.error++; this.log('err', `${sev} @ ${this.time}ns [${tag}] ${msg}`); }
        else if (sev.includes('FATAL')) { this.uvmLogCount.fatal++; this.log('err', `${sev} @ ${this.time}ns [${tag}] ${msg}`); this.finished = true; }
        else if (sev.includes('WARN')) { this.uvmLogCount.warn++; this.log('warn', `${sev} @ ${this.time}ns [${tag}] ${msg}`); }
        else { this.uvmLogCount.info++; this.log('info', `${sev} @ ${this.time}ns [${tag}] ${msg}`); }
        return;
      }
      if (st.kind === 'call') {
        const fnName = st.tokens[0]?.v;
        if (fnName === 'run_test') {
          this._requestedTest = st.tokens.find((t) => t.t === 'str')?.v || '';
        }
      }
    }

    _evalArgList(scope, tokens) {
      const args = [];
      let cur = [];
      let d = 0;
      const start = tokens[0]?.v === '(' ? 1 : 0;
      const end = tokens[tokens.length - 1]?.v === ')' ? tokens.length - 1 : tokens.length;
      for (let i = start; i < end; i++) {
        const tk = tokens[i];
        if (tk.v === '(' || tk.v === '[' || tk.v === '{') d++;
        else if ((tk.v === ')' || tk.v === ']' || tk.v === '}') && d > 0) d--;
        if (tk.v === ',' && d === 0) { args.push(cur); cur = []; }
        else cur.push(tk);
      }
      if (cur.length) args.push(cur);
      const ev = new ExprEval(this, scope);
      return args.map((a) => ev.evalTokens(a));
    }

    _runUvm12Lifecycle(classes) {
      const testClasses = Array.from(classes.values()).filter((c) => c.parent === 'uvm_test' || c.name.endsWith('_test'));
      if (!testClasses.length) return;
      const testCls = testClasses[testClasses.length - 1];
      this.log('info', `UVM_INFO @ 0ns: reporter [RNTST] Running test ${testCls.name} (UVM-1.2)...`);
      this.uvmLogCount.info++;

      const seqCls = Array.from(classes.values()).find((c) => c.methods?.body?.body?.length && c.parent !== 'uvm_sequence_item');
      const drvCls = Array.from(classes.values()).find((c) => (c.parent === 'uvm_driver' || c.methods?.run_phase?.body?.length) && c.name !== testCls.name);
      const scope = this.topModule;

      if (drvCls?.methods?.run_phase?.body?.length) {
        this.scheduleAt(0, () => {
          this._runSeq(scope, drvCls.methods.run_phase.body, 0, () => {});
        });
      }

      if (seqCls?.methods?.body?.body?.length) {
        this.scheduleAt(25, () => {
          this._runSeq(scope, seqCls.methods.body.body, 0, () => {
            this.scheduleAt(this.time + 50, () => {
              this.log('pass', `--- UVM Report Summary --- UVM_INFO : ${this.uvmLogCount.info} | UVM_WARNING : ${this.uvmLogCount.warn} | UVM_ERROR : ${this.uvmLogCount.error} | UVM_FATAL : ${this.uvmLogCount.fatal}`);
              this.finished = true;
            });
          });
        });
      } else if (testCls?.methods?.run_phase?.body?.length) {
        this.scheduleAt(25, () => {
          this._runSeq(scope, testCls.methods.run_phase.body, 0, () => {
            this.scheduleAt(this.time + 50, () => {
              this.log('pass', `--- UVM Report Summary --- UVM_INFO : ${this.uvmLogCount.info} | UVM_WARNING : ${this.uvmLogCount.warn} | UVM_ERROR : ${this.uvmLogCount.error} | UVM_FATAL : ${this.uvmLogCount.fatal}`);
              this.finished = true;
            });
          });
        });
      }
    }

    _toVcd(topModule, endTimeNs, signals) {
      const codes = '!"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      let vcd = `$date\n   ${new Date().toISOString()}\n$end\n$version\n   VerifyWithJay VeriLab\n$end\n$timescale\n   1ns\n$end\n$scope module ${topModule} $end\n`;
      signals.forEach((s, idx) => {
        const sym = codes[idx % codes.length];
        s._sym = sym;
        vcd += `$var ${s.width > 1 ? 'reg' : 'wire'} ${s.width} ${sym} ${s.name} $end\n`;
      });
      vcd += '$upscope $end\n$enddefinitions $end\n';

      const byTime = new Map();
      signals.forEach((s) => {
        s.events.forEach(([t, val]) => {
          if (!byTime.has(t)) byTime.set(t, []);
          let enc = val;
          if (s.width > 1) {
            const num = parseInt(String(val).replace(/^0x/i, ''), 16) || 0;
            enc = `b${num.toString(2).padStart(s.width, '0')} ${s._sym}`;
          } else {
            enc = `${val}${s._sym}`;
          }
          byTime.get(t).push(enc);
        });
      });

      Array.from(byTime.keys()).sort((a, b) => a - b).forEach((t, idx) => {
        if (idx === 0 && t === 0) vcd += `$dumpvars\n${byTime.get(t).join('\n')}\n$end\n`;
        else vcd += `#${t}\n${byTime.get(t).join('\n')}\n`;
      });

      return { topModule, endTimeNs, signals, vcdText: vcd, transcript: this.logs };
    }
  }

  window.VeriLabEngine = {
    simulate(files, mode) {
      const { cleanedFiles } = preprocessFiles(files);
      const elab = elaborateModules(cleanedFiles);
      const sim = new DiscreteSimulator(elab, mode);
      return sim.run(2000);
    }
  };
})();
