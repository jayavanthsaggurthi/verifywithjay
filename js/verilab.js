/**
 * VerifyWithJay — VeriLab Interactive HDL / SystemVerilog / UVM 1.2 Lab & VCD Waveform Viewer
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'vwj_verilab_workspace_v1';

  class VeriLabApp {
    constructor() {
      this.hostId = 'view-verilab';
      this.mode = 'uvm12'; // 'verilog' | 'sv' | 'uvm12'
      this.presetId = 'uvm12_apb';
      this.tbFiles = [];
      this.dutFiles = [];
      this.activeTbIdx = 0;
      this.activeDutIdx = 0;
      this.lastFocusedSide = 'tb';
      this.tbWidthPct = 50;
      this.logHeightPx = 210;
      this.running = false;
      this._runTimers = [];
      this._runAbort = null;
      this.logs = [];
      this.lastWaveData = null;
      this.waveZoom = 1;
      this.waveRadix = 'hex'; // 'hex' | 'bin' | 'dec'
      this.waveCursorNs = 25;

      this._loadWorkspace();
    }

    _esc(s) {
      return window.escapeHTML
        ? window.escapeHTML(String(s == null ? '' : s))
        : String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    _getPresets() {
      return (window.VWJ_UVM12_DB && window.VWJ_UVM12_DB.presets) || {};
    }

    _loadWorkspace() {
      const presets = this._getPresets();
      const def = presets.uvm12_apb || Object.values(presets)[0] || {
        mode: 'verilog',
        id: 'default',
        tbFiles: [{ name: 'tb_top.v', content: 'module tb_top;\nendmodule' }],
        dutFiles: [{ name: 'dut.v', content: 'module dut;\nendmodule' }]
      };
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.tbFiles) && parsed.tbFiles.length && Array.isArray(parsed.dutFiles) && parsed.dutFiles.length) {
            this.mode = parsed.mode || def.mode;
            this.presetId = parsed.presetId || def.id;
            this.tbFiles = parsed.tbFiles;
            this.dutFiles = parsed.dutFiles;
            this.tbWidthPct = Math.min(75, Math.max(25, Number(parsed.tbWidthPct) || 50));
            this.logHeightPx = Math.min(460, Math.max(130, Number(parsed.logHeightPx) || 210));
            return;
          }
        }
      } catch {}
      this.applyPreset(def.id, false);
    }

    applyPreset(presetId, reRender = true) {
      const presets = this._getPresets();
      const p = presets[presetId];
      if (!p) return;
      this.presetId = p.id;
      this.mode = p.mode;
      this.tbFiles = p.tbFiles.map((f) => ({ name: f.name, content: f.content }));
      this.dutFiles = p.dutFiles.map((f) => ({ name: f.name, content: f.content }));
      this.activeTbIdx = 0;
      this.activeDutIdx = 0;
      if (reRender) {
        this.logs = [
          { type: 'info', text: `Loaded: ${p.label}` }
        ];
        this.render();
      }
    }

    _modeLabel(m) {
      if (m === 'verilog') return 'Verilog';
      if (m === 'sv') return 'SystemVerilog';
      return 'UVM 1.2';
    }

    mount(containerEl) {
      this._container = containerEl || document.getElementById(this.hostId);
      if (!this._container) return;
      if (!this.logs.length) {
        this.logs = [
          { type: 'info', text: `VeriLab ready (${this._modeLabel(this.mode)}).` }
        ];
      }
      this.render();
    }

    render() {
      const root = this._container || document.getElementById(this.hostId);
      if (!root) return;
      this._container = root;

      const presets = this._getPresets();
      const activeTb = this.tbFiles[this.activeTbIdx] || this.tbFiles[0] || { name: 'tb.sv', content: '' };
      const activeDut = this.dutFiles[this.activeDutIdx] || this.dutFiles[0] || { name: 'dut.sv', content: '' };

      root.innerHTML = `
      <div class="verilab-shell fade-in">
        <!-- Top Control Bar -->
        <div class="verilab-toolbar">
          <div class="verilab-title-group">
            <span class="verilab-logo-badge">VeriLab</span>
            <select id="verilab-mode-select" class="verilab-select" aria-label="HDL Standard">
              <option value="verilog" ${this.mode === 'verilog' ? 'selected' : ''}>Verilog</option>
              <option value="sv" ${this.mode === 'sv' ? 'selected' : ''}>SystemVerilog</option>
              <option value="uvm12" ${this.mode === 'uvm12' ? 'selected' : ''}>UVM 1.2</option>
            </select>
            <select id="verilab-preset-select" class="verilab-select" aria-label="Examples">
              ${Object.values(presets).map((p) => `<option value="${this._esc(p.id)}" ${this.presetId === p.id ? 'selected' : ''}>${this._esc(p.label)}</option>`).join('')}
            </select>
          </div>

          <div class="verilab-controls-row">
            <button type="button" class="verilab-btn run" id="verilab-run-btn" ${this.running ? 'disabled' : ''}>▶ Run</button>
            <button type="button" class="verilab-btn stop" id="verilab-stop-btn" ${!this.running ? 'disabled' : ''}>■ Stop</button>
            <button type="button" class="verilab-btn" id="verilab-save-btn">Save</button>
            <button type="button" class="verilab-btn" id="verilab-copy-btn">Copy</button>
            <button type="button" class="verilab-btn accent" id="verilab-uvm-btn">UVM 1.2 Lib</button>
          </div>
        </div>

        <!-- Split Editors: Left Testbench | Right Design -->
        <div class="verilab-split-wrap" id="verilab-split-wrap">
          <div class="verilab-editors-row" id="verilab-editors-row">
            <section class="verilab-pane verilab-tb-pane" id="verilab-tb-pane" style="width:${this.tbWidthPct}%">
              <div class="verilab-pane-header">
                <div class="verilab-pane-title">
                  <span class="verilab-pane-tag tb">Testbench</span>
                </div>
                <div class="verilab-pane-actions">
                  <button type="button" class="verilab-mini-btn" id="tb-add-btn" title="Add file">+</button>
                  <label class="verilab-mini-btn" title="Upload .v / .sv / .svh" style="cursor:pointer">
                    Upload
                    <input type="file" id="tb-upload-input" multiple accept=".v,.vh,.sv,.svh,.pkg" style="display:none">
                  </label>
                  <button type="button" class="verilab-mini-btn" id="tb-copy-btn">Copy</button>
                </div>
              </div>
              <div class="verilab-tabs-bar" id="tb-tabs-bar">
                ${this.tbFiles.map((f, i) => `
                  <button type="button" class="verilab-file-tab ${i === this.activeTbIdx ? 'active' : ''}" data-side="tb" data-idx="${i}">
                    <span>${this._esc(f.name)}</span>
                    ${this.tbFiles.length > 1 ? `<span class="verilab-tab-close" data-del-side="tb" data-del-idx="${i}">&times;</span>` : ''}
                  </button>`).join('')}
              </div>
              <div class="verilab-editor-wrap">
                <div class="verilab-gutter" id="tb-gutter"></div>
                <textarea class="verilab-textarea" id="tb-editor" spellcheck="false" aria-label="Testbench">${this._esc(activeTb.content)}</textarea>
              </div>
            </section>

            <div class="verilab-h-splitter" id="verilab-h-splitter"></div>

            <section class="verilab-pane verilab-dut-pane" id="verilab-dut-pane">
              <div class="verilab-pane-header">
                <div class="verilab-pane-title">
                  <span class="verilab-pane-tag dut">Design</span>
                </div>
                <div class="verilab-pane-actions">
                  <button type="button" class="verilab-mini-btn" id="dut-add-btn" title="Add file">+</button>
                  <label class="verilab-mini-btn" title="Upload .v / .sv" style="cursor:pointer">
                    Upload
                    <input type="file" id="dut-upload-input" multiple accept=".v,.vh,.sv,.svh" style="display:none">
                  </label>
                  <button type="button" class="verilab-mini-btn" id="dut-copy-btn">Copy</button>
                </div>
              </div>
              <div class="verilab-tabs-bar" id="dut-tabs-bar">
                ${this.dutFiles.map((f, i) => `
                  <button type="button" class="verilab-file-tab ${i === this.activeDutIdx ? 'active' : ''}" data-side="dut" data-idx="${i}">
                    <span>${this._esc(f.name)}</span>
                    ${this.dutFiles.length > 1 ? `<span class="verilab-tab-close" data-del-side="dut" data-del-idx="${i}">&times;</span>` : ''}
                  </button>`).join('')}
              </div>
              <div class="verilab-editor-wrap">
                <div class="verilab-gutter" id="dut-gutter"></div>
                <textarea class="verilab-textarea" id="dut-editor" spellcheck="false" aria-label="Design">${this._esc(activeDut.content)}</textarea>
              </div>
            </section>
          </div>

          <div class="verilab-v-splitter" id="verilab-v-splitter"></div>

          <!-- Bottom Adjustable Log -->
          <section class="verilab-log-pane" id="verilab-log-pane" style="height:${this.logHeightPx}px">
            <div class="verilab-pane-header">
              <div class="verilab-pane-title">
                <span>Log</span>
                <span style="font-size:0.68rem;color:var(--text-muted);font-weight:600" id="verilab-status-pill">${this.running ? 'RUNNING' : ''}</span>
              </div>
              <div class="verilab-pane-actions">
                <button type="button" class="verilab-mini-btn" id="verilab-open-wave-btn" ${this.lastWaveData ? '' : 'disabled'}>Waveform</button>
                <button type="button" class="verilab-mini-btn" id="verilab-dl-vcd-btn" ${this.lastWaveData ? '' : 'disabled'}>.VCD</button>
                <button type="button" class="verilab-mini-btn" id="verilab-clear-log-btn">Clear</button>
              </div>
            </div>
            <div class="verilab-log-body" id="verilab-log-body">
              ${this.logs.map((l) => `<div class="verilab-log-line ${this._esc(l.type)}">${this._esc(l.text)}</div>`).join('')}
            </div>
          </section>
        </div>
      </div>

      <!-- Waveform Popup -->
      <div class="verilab-modal-backdrop" id="verilab-wave-backdrop" role="dialog" aria-modal="true" aria-label="Waveform Viewer">
        <div class="verilab-wave-modal" onclick="event.stopPropagation()">
          <div class="verilab-wave-head">
            <div class="verilab-title-group">
              <span class="verilab-logo-badge">Waveform</span>
              <span id="verilab-wave-cursor-readout" style="font-family:'JetBrains Mono',monospace;font-size:0.78rem;font-weight:700;color:var(--text-secondary)">0 ns</span>
            </div>
            <div class="verilab-wave-tools">
              <select id="verilab-wave-radix" class="verilab-select" aria-label="Radix">
                <option value="hex" ${this.waveRadix === 'hex' ? 'selected' : ''}>Hex</option>
                <option value="bin" ${this.waveRadix === 'bin' ? 'selected' : ''}>Bin</option>
                <option value="dec" ${this.waveRadix === 'dec' ? 'selected' : ''}>Dec</option>
              </select>
              <button type="button" class="verilab-mini-btn" id="wave-zoom-in-btn">+</button>
              <button type="button" class="verilab-mini-btn" id="wave-zoom-out-btn">-</button>
              <button type="button" class="verilab-mini-btn" id="wave-zoom-fit-btn">Fit</button>
              <button type="button" class="verilab-mini-btn" id="wave-dl-btn">.vcd</button>
              <button type="button" class="verilab-close-x" id="verilab-wave-close-btn" aria-label="Close">&times; Close</button>
            </div>
          </div>
          <div class="verilab-wave-body">
            <div class="verilab-sig-list" id="verilab-sig-list"></div>
            <div class="verilab-canvas-scroll" id="verilab-canvas-scroll">
              <canvas id="verilab-wave-canvas"></canvas>
            </div>
          </div>
        </div>
      </div>

      <!-- INTERNAL UVM 1.2 DATABASE EXPLORER MODAL -->
      <div class="verilab-modal-backdrop" id="verilab-uvm-backdrop" role="dialog" aria-modal="true" aria-label="UVM 1.2 Library Database">
        <div class="verilab-uvm-modal" onclick="event.stopPropagation()">
          <div class="verilab-wave-head">
            <div class="verilab-title-group">
              <span class="verilab-logo-badge">📚 Internal UVM 1.2 Database</span>
              <input type="search" id="verilab-uvm-search" class="verilab-select" placeholder="Search UVM 1.2 classes or macros..." style="min-width:230px;cursor:text">
            </div>
            <button type="button" class="verilab-close-x" id="verilab-uvm-close-btn">&times; Close</button>
          </div>
          <div class="verilab-uvm-grid" id="verilab-uvm-grid"></div>
        </div>
      </div>
      `;

      this._bindDomEvents();
      this._syncGutter('tb-editor', 'tb-gutter');
      this._syncGutter('dut-editor', 'dut-gutter');
      this._scrollLogToBottom();
    }

    _syncGutter(editorId, gutterId) {
      const ed = document.getElementById(editorId);
      const gu = document.getElementById(gutterId);
      if (!ed || !gu) return;
      const lines = (ed.value || '').split('\n').length;
      let out = '';
      for (let i = 1; i <= lines; i++) out += i + '\n';
      gu.textContent = out;
      gu.scrollTop = ed.scrollTop;
    }

    _scrollLogToBottom() {
      const el = document.getElementById('verilab-log-body');
      if (el) el.scrollTop = el.scrollHeight;
    }

    _appendLog(type, text) {
      this.logs.push({ type, text });
      const body = document.getElementById('verilab-log-body');
      if (body) {
        const div = document.createElement('div');
        div.className = `verilab-log-line ${type}`;
        div.textContent = text;
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
      }
    }

    _bindDomEvents() {
      const modeSel = document.getElementById('verilab-mode-select');
      if (modeSel) {
        modeSel.addEventListener('change', () => {
          this.mode = modeSel.value;
          this._appendLog('info', `[VERILAB] Switched language standard to: ${this._modeLabel(this.mode)}`);
        });
      }

      const presetSel = document.getElementById('verilab-preset-select');
      if (presetSel) {
        presetSel.addEventListener('change', () => {
          this.applyPreset(presetSel.value, true);
        });
      }

      const tbEd = document.getElementById('tb-editor');
      const dutEd = document.getElementById('dut-editor');
      if (tbEd) {
        tbEd.addEventListener('focus', () => { this.lastFocusedSide = 'tb'; });
        tbEd.addEventListener('input', () => {
          if (this.tbFiles[this.activeTbIdx]) this.tbFiles[this.activeTbIdx].content = tbEd.value;
          this._syncGutter('tb-editor', 'tb-gutter');
        });
        tbEd.addEventListener('scroll', () => {
          const g = document.getElementById('tb-gutter');
          if (g) g.scrollTop = tbEd.scrollTop;
        });
      }
      if (dutEd) {
        dutEd.addEventListener('focus', () => { this.lastFocusedSide = 'dut'; });
        dutEd.addEventListener('input', () => {
          if (this.dutFiles[this.activeDutIdx]) this.dutFiles[this.activeDutIdx].content = dutEd.value;
          this._syncGutter('dut-editor', 'dut-gutter');
        });
        dutEd.addEventListener('scroll', () => {
          const g = document.getElementById('dut-gutter');
          if (g) g.scrollTop = dutEd.scrollTop;
        });
      }

      // Tabs click & close
      this._container.querySelectorAll('.verilab-file-tab').forEach((tab) => {
        tab.addEventListener('click', (e) => {
          const closeEl = e.target.closest && e.target.closest('.verilab-tab-close');
          if (closeEl) {
            e.stopPropagation();
            const side = closeEl.getAttribute('data-del-side');
            const idx = parseInt(closeEl.getAttribute('data-del-idx'), 10);
            this._removeFile(side, idx);
            return;
          }
          const side = tab.getAttribute('data-side');
          const idx = parseInt(tab.getAttribute('data-idx'), 10);
          if (side === 'tb') {
            this.activeTbIdx = idx;
            this.lastFocusedSide = 'tb';
          } else {
            this.activeDutIdx = idx;
            this.lastFocusedSide = 'dut';
          }
          this.render();
        });
      });

      // Add (+) file buttons
      document.getElementById('tb-add-btn')?.addEventListener('click', () => this._addNewFile('tb'));
      document.getElementById('dut-add-btn')?.addEventListener('click', () => this._addNewFile('dut'));

      // Upload file inputs
      document.getElementById('tb-upload-input')?.addEventListener('change', (e) => this._handleUpload('tb', e.target.files));
      document.getElementById('dut-upload-input')?.addEventListener('change', (e) => this._handleUpload('dut', e.target.files));

      // Copy buttons
      document.getElementById('tb-copy-btn')?.addEventListener('click', () => this._copySide('tb'));
      document.getElementById('dut-copy-btn')?.addEventListener('click', () => this._copySide('dut'));
      document.getElementById('verilab-copy-btn')?.addEventListener('click', () => this._copySide(this.lastFocusedSide));

      // Save, Run, Stop, Clear
      document.getElementById('verilab-save-btn')?.addEventListener('click', () => this._saveWorkspace(true));
      document.getElementById('verilab-run-btn')?.addEventListener('click', () => this.runSimulation());
      document.getElementById('verilab-stop-btn')?.addEventListener('click', () => this.stopSimulation());
      document.getElementById('verilab-clear-log-btn')?.addEventListener('click', () => {
        this.logs = [];
        const b = document.getElementById('verilab-log-body');
        if (b) b.innerHTML = '';
      });

      // Waveform controls
      document.getElementById('verilab-open-wave-btn')?.addEventListener('click', () => this.openWaveformModal());
      document.getElementById('verilab-dl-vcd-btn')?.addEventListener('click', () => this._downloadVcd());
      document.getElementById('verilab-wave-close-btn')?.addEventListener('click', () => this.closeWaveformModal());
      document.getElementById('verilab-wave-backdrop')?.addEventListener('click', () => this.closeWaveformModal());
      document.getElementById('wave-zoom-in-btn')?.addEventListener('click', () => { this.waveZoom = Math.min(6, this.waveZoom * 1.4); this._renderWaveformCanvas(); });
      document.getElementById('wave-zoom-out-btn')?.addEventListener('click', () => { this.waveZoom = Math.max(0.4, this.waveZoom / 1.4); this._renderWaveformCanvas(); });
      document.getElementById('wave-zoom-fit-btn')?.addEventListener('click', () => { this.waveZoom = 1; this._renderWaveformCanvas(); });
      document.getElementById('wave-dl-btn')?.addEventListener('click', () => this._downloadVcd());
      document.getElementById('verilab-wave-radix')?.addEventListener('change', (e) => {
        this.waveRadix = e.target.value;
        this._renderWaveformCanvas();
      });

      // UVM 1.2 Library Modal
      document.getElementById('verilab-uvm-btn')?.addEventListener('click', () => this.openUvmModal());
      document.getElementById('verilab-uvm-close-btn')?.addEventListener('click', () => this.closeUvmModal());
      document.getElementById('verilab-uvm-backdrop')?.addEventListener('click', () => this.closeUvmModal());
      document.getElementById('verilab-uvm-search')?.addEventListener('input', (e) => this._renderUvmModalList(e.target.value));

      // Draggable Splitters
      this._bindSplitters();

      // Esc closes waveform or UVM 1.2 modal
      if (!this._escBound) {
        this._escBound = true;
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            this.closeWaveformModal();
            this.closeUvmModal();
          }
        });
      }
    }

    _bindSplitters() {
      const hSplit = document.getElementById('verilab-h-splitter');
      const vSplit = document.getElementById('verilab-v-splitter');
      const row = document.getElementById('verilab-editors-row');
      const tbPane = document.getElementById('verilab-tb-pane');
      const logPane = document.getElementById('verilab-log-pane');

      if (hSplit && row && tbPane) {
        let dragging = false;
        hSplit.addEventListener('pointerdown', (e) => {
          dragging = true;
          hSplit.classList.add('dragging');
          hSplit.setPointerCapture && hSplit.setPointerCapture(e.pointerId);
        });
        window.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const rect = row.getBoundingClientRect();
          if (!rect.width) return;
          const pct = Math.min(75, Math.max(25, ((e.clientX - rect.left) / rect.width) * 100));
          this.tbWidthPct = Math.round(pct * 10) / 10;
          tbPane.style.width = `${this.tbWidthPct}%`;
        });
        window.addEventListener('pointerup', () => {
          if (dragging) {
            dragging = false;
            hSplit.classList.remove('dragging');
          }
        });
      }

      if (vSplit && logPane) {
        let draggingV = false;
        let startY = 0;
        let startH = 0;
        vSplit.addEventListener('pointerdown', (e) => {
          draggingV = true;
          startY = e.clientY;
          startH = logPane.getBoundingClientRect().height;
          vSplit.classList.add('dragging');
          vSplit.setPointerCapture && vSplit.setPointerCapture(e.pointerId);
        });
        window.addEventListener('pointermove', (e) => {
          if (!draggingV) return;
          const nextH = Math.min(480, Math.max(120, startH - (e.clientY - startY)));
          this.logHeightPx = Math.round(nextH);
          logPane.style.height = `${this.logHeightPx}px`;
        });
        window.addEventListener('pointerup', () => {
          if (draggingV) {
            draggingV = false;
            vSplit.classList.remove('dragging');
          }
        });
      }
    }

    _addNewFile(side) {
      const ext = this.mode === 'verilog' ? '.v' : '.sv';
      const defaultName = side === 'tb' ? `tb_extra_${this.tbFiles.length + 1}${ext}` : `rtl_extra_${this.dutFiles.length + 1}${ext}`;
      const rawName = window.prompt(`Enter ${side === 'tb' ? 'Testbench' : 'Design (DUT)'} filename (.v / .sv / .svh):`, defaultName);
      if (!rawName) return;
      const cleanName = rawName.trim().replace(/[^a-zA-Z0-9_.-]/g, '');
      if (!/\.(v|vh|sv|svh|pkg)$/i.test(cleanName)) {
        window.dash?.showToast?.('Only .v, .vh, .sv, .svh, or .pkg files are permitted.', 'error');
        return;
      }
      const skeleton = side === 'tb'
        ? `// ${cleanName}\nmodule ${cleanName.replace(/\.[^.]+$/, '')};\nendmodule\n`
        : `// ${cleanName}\nmodule ${cleanName.replace(/\.[^.]+$/, '')} (\n  input wire clk\n);\nendmodule\n`;
      if (side === 'tb') {
        this.tbFiles.push({ name: cleanName, content: skeleton });
        this.activeTbIdx = this.tbFiles.length - 1;
      } else {
        this.dutFiles.push({ name: cleanName, content: skeleton });
        this.activeDutIdx = this.dutFiles.length - 1;
      }
      this.render();
    }

    _removeFile(side, idx) {
      const arr = side === 'tb' ? this.tbFiles : this.dutFiles;
      if (arr.length <= 1) return;
      arr.splice(idx, 1);
      if (side === 'tb') this.activeTbIdx = Math.max(0, Math.min(this.activeTbIdx, arr.length - 1));
      else this.activeDutIdx = Math.max(0, Math.min(this.activeDutIdx, arr.length - 1));
      this.render();
    }

    async _handleUpload(side, fileList) {
      if (!fileList || !fileList.length) return;
      let added = 0;
      for (const file of Array.from(fileList)) {
        if (!/\.(v|vh|sv|svh|pkg)$/i.test(file.name)) {
          this._appendLog('err', `[UPLOAD REJECTED] "${file.name}" is not a valid Verilog/SV/UVM source file.`);
          continue;
        }
        if (file.size > 512 * 1024) {
          this._appendLog('err', `[UPLOAD REJECTED] "${file.name}" exceeds 512 KB limit.`);
          continue;
        }
        const text = await file.text();
        const target = side === 'tb' ? this.tbFiles : this.dutFiles;
        const existing = target.findIndex((f) => f.name === file.name);
        if (existing >= 0) target[existing].content = text;
        else target.push({ name: file.name, content: text });
        if (side === 'tb') this.activeTbIdx = existing >= 0 ? existing : target.length - 1;
        else this.activeDutIdx = existing >= 0 ? existing : target.length - 1;
        added++;
      }
      if (added) {
        this._appendLog('info', `[UPLOAD] Loaded ${added} file(s) into ${side === 'tb' ? 'Testbench (Left)' : 'Design (Right)'}.`);
        this.render();
      }
    }

    _copySide(side) {
      const file = side === 'dut' ? this.dutFiles[this.activeDutIdx] : this.tbFiles[this.activeTbIdx];
      if (!file) return;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(file.content || '');
        window.dash?.showToast?.(`Copied ${file.name} to clipboard!`, 'success');
      }
    }

    _saveWorkspace(notify) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          mode: this.mode,
          presetId: this.presetId,
          tbFiles: this.tbFiles,
          dutFiles: this.dutFiles,
          tbWidthPct: this.tbWidthPct,
          logHeightPx: this.logHeightPx
        }));
        if (notify) {
          window.dash?.showToast?.('VeriLab workspace saved locally!', 'success');
          this._appendLog('pass', `[SAVE] Saved ${this.tbFiles.length} TB + ${this.dutFiles.length} DUT files to workspace.`);
        }
      } catch {
        window.dash?.showToast?.('Could not save workspace to browser storage.', 'error');
      }
    }

    // Strict Syntax Validator Permitted Only for Verilog (IEEE 1364), SV (IEEE 1800), and UVM 1.2
    _validateSyntax(allFiles) {
      const errors = [];
      const warnings = [];

      const nonHdlPatterns = [
        { re: /^\s*def\s+[a-zA-Z_]\w*\s*\(/m, msg: 'Python function syntax (`def ...():`) is not permitted in IEEE HDL.' },
        { re: /\bconsole\.log\s*\(|\bdocument\.getElementById\b/m, msg: 'JavaScript syntax is not permitted in VeriLab.' },
        { re: /#include\s*<stdio\.h>|\bint\s+main\s*\(/m, msg: 'C/C++ source syntax is not permitted directly; write Verilog/SV/UVM.' },
        { re: /<\/?(html|body|div|script)\b/i, msg: 'HTML tags are not permitted in HDL source files.' }
      ];

      const svOnlyRe = /\b(logic|bit|byte|shortint|int|longint|interface|endinterface|package|endpackage|class|endclass|always_ff|always_comb|always_latch|rand|randc|constraint|covergroup|property|assert\s+property)\b/;
      const uvmTokenRe = /\buvm_[a-zA-Z0-9_]+\b/g;
      const uvm18002Only = new Set(['uvm_compat_proxy_sequence', 'uvm_field_op', 'uvm_compat_packer']);

      const pairs = [
        ['module', 'endmodule'],
        ['interface', 'endinterface'],
        ['package', 'endpackage'],
        ['class', 'endclass'],
        ['function', 'endfunction'],
        ['task', 'endtask'],
        ['program', 'endprogram'],
        ['clocking', 'endclocking'],
        ['property', 'endproperty'],
        ['covergroup', 'endgroup'],
        ['generate', 'endgenerate'],
        ['begin', 'end']
      ];

      let moduleCount = 0;

      for (const file of allFiles) {
        const raw = file.content || '';
        if (!raw.trim()) {
          errors.push(`${file.name}: File is empty.`);
          continue;
        }
        if (this.mode === 'verilog' && /\.(sv|svh|pkg)$/i.test(file.name)) {
          warnings.push(`${file.name}: Extension looks like SystemVerilog while standard is set to Verilog IEEE 1364.`);
        }
        for (const p of nonHdlPatterns) {
          if (p.re.test(raw)) errors.push(`${file.name}: ${p.msg}`);
        }

        // Strip comments and double-quoted strings safely
        const stripped = raw
          .replace(/\/\*[\s\S]*?\*\//g, ' ')
          .replace(/\/\/.*$/gm, ' ')
          .replace(/"([^"\\]|\\.)*"/g, '""');

        // Bracket balance check
        const stack = [];
        const closeMap = { ')': '(', ']': '[', '}': '{' };
        for (let i = 0; i < stripped.length; i++) {
          const ch = stripped[i];
          if (ch === '(' || ch === '[' || ch === '{') stack.push(ch);
          else if (closeMap[ch]) {
            if (!stack.length || stack.pop() !== closeMap[ch]) {
              errors.push(`${file.name}: Unbalanced delimiter '${ch}'.`);
              break;
            }
          }
        }
        if (stack.length) errors.push(`${file.name}: Unclosed delimiter '${stack[stack.length - 1]}'.`);

        // Mode-specific keyword permit check
        if (this.mode === 'verilog' && svOnlyRe.test(stripped)) {
          const m = stripped.match(svOnlyRe);
          errors.push(`${file.name}: '${m[0]}' requires SystemVerilog (IEEE 1800) or UVM 1.2 mode (not permitted in IEEE 1364 Verilog).`);
        }

        const uvmMatches = stripped.match(uvmTokenRe) || [];
        if (this.mode !== 'uvm12' && uvmMatches.length) {
          errors.push(`${file.name}: UVM construct '${uvmMatches[0]}' requires UVM 1.2 mode.`);
        }
        if (this.mode === 'uvm12') {
          for (const tok of uvmMatches) {
            if (uvm18002Only.has(tok)) {
              errors.push(`${file.name}: '${tok}' is IEEE 1800.2-only and not permitted under VeriLab's UVM 1.2 standard library.`);
            }
          }
          if (/\bset_automatic_phase_objection\b|\bset_starting_phase\b/.test(stripped)) {
            errors.push(`${file.name}: 'set_automatic_phase_objection'/'set_starting_phase' are IEEE 1800.2 additions; use UVM 1.2 phase.raise_objection()/starting_phase.`);
          }
        }

        // Remove pure virtual & typedef forward class declarations before counting open/close keyword pairs
        const cleanForBlocks = stripped
          .replace(/\btypedef\s+class\b/g, '')
          .replace(/\bpure\s+virtual\s+(function|task)\b/g, '')
          .replace(/\bimport\s+"DPI[^"]*"\s+(function|task)\b/g, '')
          .replace(/\bmacromodule\b/g, 'module');

        const modMatches = cleanForBlocks.match(/\bmodule\b/g) || [];
        moduleCount += modMatches.length;

        for (const [openKw, closeKw] of pairs) {
          const openCount = (cleanForBlocks.match(new RegExp(`\\b${openKw}\\b`, 'g')) || []).length;
          const closeCount = (cleanForBlocks.match(new RegExp(`\\b${closeKw}\\b`, 'g')) || []).length;
          if (openCount !== closeCount) {
            errors.push(`${file.name}: Unbalanced block keywords '${openKw}' (${openCount}) vs '${closeKw}' (${closeCount}).`);
          }
        }

        const caseCount = (cleanForBlocks.match(/\b(case|casex|casez)\b/g) || []).length;
        const endcaseCount = (cleanForBlocks.match(/\bendcase\b/g) || []).length;
        if (caseCount !== endcaseCount) {
          errors.push(`${file.name}: Unbalanced 'case' (${caseCount}) vs 'endcase' (${endcaseCount}).`);
        }
      }

      if (moduleCount === 0) {
        errors.push('Elaboration error: No top-level `module` declaration found across TB + DUT files.');
      }

      return { ok: errors.length === 0, errors, warnings };
    }

    _getSimApiUrl() {
      const cfg = window.VWJ_CONFIG || {};
      if (cfg.SIM_API_URL) return cfg.SIM_API_URL;
      if (typeof window !== 'undefined' && window.location && (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')) {
        return 'http://127.0.0.1:8787/api/simulate';
      }
      return '';
    }

    _parseVcdText(vcdText, topModuleFallback) {
      const lines = String(vcdText || '').split(/\r?\n/);
      let timescaleDiv = 1; // divide timestamp to get ns (e.g. 1ps -> divide by 1000)
      const scopes = [];
      const symMap = new Map();
      const orderedSigs = [];
      let inDefs = true;
      let curRawTime = 0;
      let maxRawTime = 0;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        if (inDefs) {
          if (line.includes('$timescale')) {
            const combined = line + ' ' + (lines[i + 1] || '');
            if (/1\s*ps/i.test(combined)) timescaleDiv = 1000;
            else if (/10\s*ps/i.test(combined)) timescaleDiv = 100;
            else if (/100\s*ps/i.test(combined)) timescaleDiv = 10;
            else if (/1\s*ns/i.test(combined)) timescaleDiv = 1;
          } else if (line.startsWith('$scope')) {
            const parts = line.split(/\s+/);
            if (parts[2]) scopes.push(parts[2]);
          } else if (line.startsWith('$upscope')) {
            scopes.pop();
          } else if (line.startsWith('$var')) {
            const parts = line.split(/\s+/);
            // $var type width sym name ... $end
            const width = parseInt(parts[2], 10) || 1;
            const sym = parts[3];
            const rawName = parts[4] || 'sig';
            if (scopes[0] === 'uvm_pkg') continue;
            const fullName = scopes.length ? `${scopes.join('.')}.${rawName}` : rawName;
            if (sym && !symMap.has(sym)) {
              const sig = { name: fullName, width, events: [] };
              symMap.set(sym, sig);
              orderedSigs.push(sig);
            } else if (sym && symMap.has(sym)) {
              // Ignore alias symbols cleanly
            }
          } else if (line.includes('$enddefinitions')) {
            inDefs = false;
          }
          continue;
        }

        if (line.startsWith('$')) continue;
        if (line.startsWith('#')) {
          curRawTime = parseInt(line.slice(1), 10) || 0;
          if (curRawTime > maxRawTime) maxRawTime = curRawTime;
          continue;
        }

        if (line[0] === 'b' || line[0] === 'B') {
          const sp = line.slice(1).split(/\s+/);
          const binStr = sp[0] || '0';
          const sym = sp[1];
          const sig = symMap.get(sym);
          if (sig) {
            const cleanBin = binStr.replace(/[^01]/g, '0') || '0';
            const num = parseInt(cleanBin, 2) || 0;
            const hex = `0x${num.toString(16).toUpperCase().padStart(Math.ceil(sig.width / 4), '0')}`;
            const last = sig.events[sig.events.length - 1];
            if (last && last[0] === curRawTime) last[1] = hex;
            else sig.events.push([curRawTime, hex]);
          }
        } else {
          const val = line[0];
          const sym = line.slice(1).trim();
          const sig = symMap.get(sym);
          if (sig) {
            const sv = val === '1' ? '1' : '0';
            const last = sig.events[sig.events.length - 1];
            if (last && last[0] === curRawTime) last[1] = sv;
            else sig.events.push([curRawTime, sv]);
          }
        }
      }

      const effectiveDiv = (maxRawTime > 0 && maxRawTime < timescaleDiv) ? 1 : timescaleDiv;
      orderedSigs.forEach((sig) => {
        sig.events = sig.events.map(([rt, v]) => [Math.round((rt / effectiveDiv) * 100) / 100, v]);
      });
      const maxTimeNs = Math.round((maxRawTime / effectiveDiv) * 100) / 100;

      const finalSigs = orderedSigs.filter((s) => s.events.length).slice(0, 32);
      return {
        topModule: topModuleFallback || 'tb_top',
        endTimeNs: Math.max(maxTimeNs, 10),
        signals: finalSigs,
        vcdText
      };
    }

    async runSimulation() {
      if (this.running) return;
      this.stopSimulation(false);
      this._saveWorkspace(false);

      const allFiles = [
        ...this.tbFiles.map((f) => ({ side: 'TB', ...f })),
        ...this.dutFiles.map((f) => ({ side: 'DUT', ...f }))
      ];

      this.logs = [];
      this._appendLog('info', `Compiling (${this._modeLabel(this.mode)})...`);

      const check = this._validateSyntax(allFiles);
      check.warnings.forEach((w) => this._appendLog('warn', `WARN: ${w}`));
      if (!check.ok) {
        check.errors.forEach((e) => this._appendLog('err', `ERROR: ${e}`));
        window.dash?.showToast?.('Syntax error — see Log.', 'error');
        return;
      }

      this.running = true;
      this._updateRunButtons();

      const simApiUrl = this._getSimApiUrl();
      if (simApiUrl && typeof fetch === 'function') {
        try {
          this._runAbort = new AbortController();
          const res = await fetch(simApiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: this._runAbort.signal,
            body: JSON.stringify({
              mode: this.mode,
              tbFiles: this.tbFiles,
              dutFiles: this.dutFiles
            })
          });
          if (res.ok) {
            const data = await res.json();
            if (!this.running) return;
            this.running = false;
            this._runAbort = null;
            if (!data.ok) {
              (data.logs || [{ type: 'err', text: data.error || 'Verilator compilation failed' }]).forEach((l) => this._appendLog(l.type || 'err', l.text || String(l)));
              this._updateRunButtons();
              window.dash?.showToast?.('Verilator reported errors — see Log.', 'error');
              return;
            }
            (data.logs || []).forEach((l) => this._appendLog(l.type || 'info', l.text));
            const waveData = data.vcdText ? this._parseVcdText(data.vcdText, data.topModule) : null;
            if (waveData && waveData.signals.length) {
              this.lastWaveData = waveData;
              this.waveCursorNs = Math.min(25, waveData.endTimeNs || 0);
            }
            this._updateRunButtons();
            this._appendLog('pass', `[Verilator] Done (${waveData ? waveData.endTimeNs : 0}ns).`);
            if (this.lastWaveData) this.openWaveformModal();
            return;
          }
        } catch (err) {
          if (err && err.name === 'AbortError') return;
          // Runner offline -> fall through seamlessly to in-browser VeriLabEngine
        } finally {
          this._runAbort = null;
        }
      }

      let simResult;
      try {
        simResult = window.VeriLabEngine
          ? window.VeriLabEngine.simulate(allFiles, this.mode)
          : { topModule: 'tb', endTimeNs: 0, signals: [], vcdText: '', transcript: [] };
      } catch (err) {
        this.running = false;
        this._updateRunButtons();
        this._appendLog('err', `SIM ERROR: ${err && err.message ? err.message : String(err)}`);
        return;
      }

      const step1 = setTimeout(() => {
        if (!this.running) return;
        this._appendLog('pass', `Compiled '${simResult.topModule}' (${simResult.signals.length} signals).`);
      }, 150);

      const step2 = setTimeout(() => {
        if (!this.running) return;
        (simResult.transcript || []).forEach((entry) => this._appendLog(entry.type, entry.text));
      }, 320);

      const step3 = setTimeout(() => {
        if (!this.running) return;
        this.running = false;
        this.lastWaveData = simResult;
        this.waveCursorNs = Math.min(25, simResult.endTimeNs || 0);
        this._updateRunButtons();
        this._appendLog('pass', `Done (${simResult.endTimeNs}ns).`);
        this.openWaveformModal();
      }, 520);

      this._runTimers.push(step1, step2, step3);
    }

    stopSimulation(logStop = true) {
      if (this._runAbort) {
        try { this._runAbort.abort(); } catch {}
        this._runAbort = null;
      }
      this._runTimers.forEach((id) => clearTimeout(id));
      this._runTimers = [];
      if (this.running) {
        this.running = false;
        this._updateRunButtons();
        if (logStop) this._appendLog('warn', 'Stopped.');
      }
    }

    _updateRunButtons() {
      const runBtn = document.getElementById('verilab-run-btn');
      const stopBtn = document.getElementById('verilab-stop-btn');
      const waveBtn = document.getElementById('verilab-open-wave-btn');
      const vcdBtn = document.getElementById('verilab-dl-vcd-btn');
      const pill = document.getElementById('verilab-status-pill');
      if (runBtn) runBtn.disabled = this.running;
      if (stopBtn) stopBtn.disabled = !this.running;
      if (waveBtn) waveBtn.disabled = !this.lastWaveData;
      if (vcdBtn) vcdBtn.disabled = !this.lastWaveData;
      if (pill) pill.textContent = this.running ? 'RUNNING' : '';
    }

    _downloadVcd() {
      if (!this.lastWaveData) return;
      const blob = new Blob([this.lastWaveData.vcdText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.lastWaveData.topModule || 'dump'}.vcd`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    openWaveformModal() {
      if (!this.lastWaveData) return;
      const bd = document.getElementById('verilab-wave-backdrop');
      if (bd) bd.classList.add('open');
      this._renderWaveformCanvas();
    }

    closeWaveformModal() {
      const bd = document.getElementById('verilab-wave-backdrop');
      if (bd) bd.classList.remove('open');
    }

    _valAt(sig, tNs) {
      let cur = sig.events[0] ? sig.events[0][1] : '0';
      for (let i = 0; i < sig.events.length; i++) {
        if (sig.events[i][0] <= tNs) cur = sig.events[i][1];
        else break;
      }
      return cur;
    }

    _formatVal(raw, width) {
      if (width === 1) return raw;
      const num = parseInt(String(raw).replace(/^0x/i, ''), 16);
      if (isNaN(num)) return raw;
      if (this.waveRadix === 'bin') return '0b' + num.toString(2);
      if (this.waveRadix === 'dec') return String(num);
      return '0x' + num.toString(16).toUpperCase().padStart(Math.ceil(width / 4), '0');
    }

    _renderWaveformCanvas() {
      const data = this.lastWaveData;
      const canvas = document.getElementById('verilab-wave-canvas');
      const sigList = document.getElementById('verilab-sig-list');
      const readout = document.getElementById('verilab-wave-cursor-readout');
      const scrollEl = document.getElementById('verilab-canvas-scroll');
      if (!data || !canvas || !sigList || !scrollEl) return;

      const rowH = 38;
      const headerH = 28;
      const sigs = data.signals;
      const pxPerNs = 8 * this.waveZoom;
      const width = Math.max(scrollEl.clientWidth || 720, Math.round(data.endTimeNs * pxPerNs) + 80);
      const height = headerH + sigs.length * rowH;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.style.display = 'block';

      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#0B0F17';
      ctx.fillRect(0, 0, width, height);

      // Header timeline ticks
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, width, headerH);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.fillStyle = '#94A3B8';
      ctx.font = '10px "JetBrains Mono", monospace';
      const stepNs = this.waveZoom >= 2 ? 5 : 10;
      for (let t = 0; t <= data.endTimeNs; t += stepNs) {
        const x = 16 + t * pxPerNs;
        ctx.beginPath();
        ctx.moveTo(x, headerH);
        ctx.lineTo(x, height);
        ctx.stroke();
        ctx.fillText(`${t}ns`, x + 3, 18);
      }

      // Signals
      sigs.forEach((sig, rowIdx) => {
        const top = headerH + rowIdx * rowH;
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.beginPath();
        ctx.moveTo(0, top + rowH);
        ctx.lineTo(width, top + rowH);
        ctx.stroke();

        const highY = top + 8;
        const lowY = top + rowH - 8;
        const midY = (highY + lowY) / 2;

        if (sig.width === 1) {
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 2;
          ctx.beginPath();
          let prevVal = sig.events[0] ? sig.events[0][1] : '0';
          let prevY = prevVal === '1' ? highY : lowY;
          ctx.moveTo(16, prevY);
          for (let i = 1; i < sig.events.length; i++) {
            const [t, v] = sig.events[i];
            const x = 16 + t * pxPerNs;
            const ny = v === '1' ? highY : lowY;
            ctx.lineTo(x, prevY);
            ctx.lineTo(x, ny);
            prevY = ny;
          }
          ctx.lineTo(16 + data.endTimeNs * pxPerNs, prevY);
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#38BDF8';
          ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
          ctx.lineWidth = 1.6;
          for (let i = 0; i < sig.events.length; i++) {
            const [t, val] = sig.events[i];
            const nextT = (i + 1 < sig.events.length) ? sig.events[i + 1][0] : data.endTimeNs;
            const x1 = 16 + t * pxPerNs;
            const x2 = 16 + nextT * pxPerNs;
            const slope = Math.min(5, Math.max(2, (x2 - x1) * 0.15));
            ctx.beginPath();
            ctx.moveTo(x1, midY);
            ctx.lineTo(x1 + slope, highY);
            ctx.lineTo(Math.max(x1 + slope, x2 - slope), highY);
            ctx.lineTo(x2, midY);
            ctx.lineTo(Math.max(x1 + slope, x2 - slope), lowY);
            ctx.lineTo(x1 + slope, lowY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            if (x2 - x1 > 44) {
              ctx.fillStyle = '#E0F2FE';
              ctx.font = 'bold 10px "JetBrains Mono", monospace';
              ctx.fillText(this._formatVal(val, sig.width), x1 + slope + 4, midY + 3.5);
              ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
            }
          }
        }
      });

      // Cursor vertical marker
      const cx = 16 + this.waveCursorNs * pxPerNs;
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
      ctx.stroke();

      if (readout) readout.textContent = `Cursor: ${this.waveCursorNs} ns`;

      sigList.textContent = '';
      const hdrRow = document.createElement('div');
      hdrRow.className = 'verilab-sig-row';
      hdrRow.style.height = `${headerH}px`;
      hdrRow.style.minHeight = `${headerH}px`;
      hdrRow.style.maxHeight = `${headerH}px`;
      hdrRow.style.fontWeight = '800';
      hdrRow.style.color = 'var(--text-muted)';
      const hLeft = document.createElement('span');
      hLeft.className = 'verilab-sig-name';
      hLeft.textContent = 'Signal';
      const hRight = document.createElement('span');
      hRight.textContent = `@ ${this.waveCursorNs}ns`;
      hdrRow.append(hLeft, hRight);
      sigList.appendChild(hdrRow);

      sigs.forEach((sig) => {
        const row = document.createElement('div');
        row.className = 'verilab-sig-row';
        const nameEl = document.createElement('span');
        nameEl.className = 'verilab-sig-name';
        nameEl.title = sig.name;
        nameEl.textContent = sig.name;
        const valEl = document.createElement('span');
        valEl.className = 'verilab-sig-val';
        valEl.textContent = this._formatVal(this._valAt(sig, this.waveCursorNs), sig.width);
        row.append(nameEl, valEl);
        sigList.appendChild(row);
      });

      if (!canvas._cursorBound) {
        canvas._cursorBound = true;
        const moveCursor = (e) => {
          const rect = canvas.getBoundingClientRect();
          const pxPer = 8 * this.waveZoom;
          const tNs = Math.max(0, Math.min(this.lastWaveData.endTimeNs, Math.round((e.clientX - rect.left - 16) / pxPer)));
          this.waveCursorNs = tNs;
          this._renderWaveformCanvas();
        };
        let drag = false;
        canvas.addEventListener('pointerdown', (e) => { drag = true; moveCursor(e); });
        window.addEventListener('pointermove', (e) => { if (drag) moveCursor(e); });
        window.addEventListener('pointerup', () => { drag = false; });
      }
    }

    openUvmModal() {
      const bd = document.getElementById('verilab-uvm-backdrop');
      if (bd) bd.classList.add('open');
      this._renderUvmModalList('');
    }

    closeUvmModal() {
      const bd = document.getElementById('verilab-uvm-backdrop');
      if (bd) bd.classList.remove('open');
    }

    _renderUvmModalList(query) {
      const grid = document.getElementById('verilab-uvm-grid');
      if (!grid) return;
      const entries = (window.VWJ_UVM12_DB && window.VWJ_UVM12_DB.entries) || [];
      const q = (query || '').trim().toLowerCase();
      const filtered = entries.filter((e) =>
        !q || e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q)
      );
      grid.innerHTML = filtered.map((e, idx) => `
        <div class="verilab-uvm-item">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <strong style="font-family:'JetBrains Mono',monospace;font-size:0.86rem;color:#2563EB">${this._esc(e.name)}</strong>
            <span class="verilab-uvm-badge">${this._esc(e.category)}</span>
          </div>
          <div style="font-size:0.75rem;color:var(--text-muted)">${this._esc(e.base)}</div>
          <p style="font-size:0.8rem;line-height:1.45;margin:0;color:var(--text-secondary)">${this._esc(e.summary)}</p>
          <pre style="margin:0;padding:8px 10px;border-radius:8px;background:#0B0F17;color:#E2E8F0;font-size:0.71rem;overflow-x:auto"><code>${this._esc(e.syntax)}</code></pre>
          <div style="display:flex;gap:8px;margin-top:auto">
            <button type="button" class="verilab-mini-btn" data-uvm-copy="${idx}">Copy Snippet</button>
            <button type="button" class="verilab-mini-btn" data-uvm-insert="${idx}" style="border-color:#2563EB;color:#2563EB">+ Insert to TB</button>
          </div>
        </div>
      `).join('');

      grid.querySelectorAll('[data-uvm-copy]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = filtered[parseInt(btn.getAttribute('data-uvm-copy'), 10)];
          if (item && navigator.clipboard) {
            navigator.clipboard.writeText(item.snippet || item.syntax);
            window.dash?.showToast?.(`Copied UVM 1.2 '${item.name}' snippet!`, 'success');
          }
        });
      });
      grid.querySelectorAll('[data-uvm-insert]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = filtered[parseInt(btn.getAttribute('data-uvm-insert'), 10)];
          if (item && this.tbFiles[this.activeTbIdx]) {
            this.tbFiles[this.activeTbIdx].content += `\n${item.snippet || item.syntax}\n`;
            this.closeUvmModal();
            this.render();
            window.dash?.showToast?.(`Inserted UVM 1.2 '${item.name}' into ${this.tbFiles[this.activeTbIdx].name}!`, 'success');
          }
        });
      });
    }
  }

  window.VeriLabApp = VeriLabApp;
  window.verilab = new VeriLabApp();
})();
