/**
 * VerifyWithJay — VeriLab Full-Stack EDA Simulator & Collaborative Cloud Workspace
 * Supports Verilator 5.x (SV + UVM 1.2), Icarus Verilog, GHDL, Real-Time Compilation,
 * VCD Waveform Viewer, ZIP Export, and Supabase Save/Share/Fork with Access Controls.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'vwj_verilab_workspace_v4';
  const LOCAL_PROJECTS_KEY = 'vwj_verilab_saved_projects_v1';

  const STATUS_META = {
    idle: { label: '', cls: 'idle' },
    compiling: { label: 'Compiling...', cls: 'busy' },
    simulating: { label: 'Simulating...', cls: 'busy' },
    success: { label: 'Passed', cls: 'pass' },
    compile_error: { label: 'Error', cls: 'err' },
    runtime_error: { label: 'Error', cls: 'err' },
    timeout: { label: 'Timeout', cls: 'err' },
    offline: { label: 'Offline', cls: 'warn' }
  };

  const ACCESS_LABELS = {
    private: 'Private',
    unlisted_view: 'Link · View & Run',
    unlisted_edit: 'Link · Can Edit',
    restricted: 'Restricted Emails',
    public_view: 'Public Gallery'
  };

  // Pure-JS CRC32 + STORE ZIP Builder (zero dependencies, runs offline or online)
  const CRC_TABLE = (() => {
    const tbl = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      tbl[n] = c >>> 0;
    }
    return tbl;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildZipBlob(entries) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const item of entries) {
      const nameBytes = enc.encode(item.name);
      const dataBytes = enc.encode(item.content || '');
      const crc = crc32(dataBytes);

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(8, 0, true); // STORE
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, dataBytes);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centralParts.push(ch);

      offset += lh.length + dataBytes.length;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
  }

  function randomShortCode() {
    const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    let out = 'v';
    for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  class VeriLabApp {
    constructor() {
      this.hostId = 'view-verilab';
      this.mode = 'sv'; // 'sv' | 'verilog' | 'uvm12' | 'vhdl'
      this.simulator = 'auto'; // 'auto' | 'verilator' | 'verilator_lint' | 'iverilog' | 'ghdl'
      this.compileOptions = '';
      this.runOptions = '';
      this.enableWaveform = true;
      this.presetId = 'custom_blank';
      this.showConfigPanel = true;

      this.tbFiles = [];
      this.dutFiles = [];
      this.activeTbIdx = 0;
      this.activeDutIdx = 0;
      this.lastFocusedSide = 'tb';
      this.tbWidthPct = 50;
      this.logHeightPx = 215;
      this.bottomTab = 'log'; // 'log' | 'share'
      this.logTab = 'all'; // 'all' | 'compile' | 'sim'
      this.showConfigPanel = true;
      this._accOpen = { lang: true, sim: false, examples: true, notes: false };
      this._keepAliveTimer = null;

      this.running = false;
      this.simStatus = 'idle';
      this._runAbort = null;
      this.compileLogs = [];
      this.simLogs = [];
      this.logs = [];
      this.lastWaveData = null;
      this.waveZoom = 1;
      this.waveRadix = 'hex';
      this.waveCursorNs = 25;

      // Backend toolchain status probed from /api/health
      this.backendHealth = { checked: false, online: false, engines: { verilator: false, iverilog: false, ghdl: false }, versions: {} };

      // Cloud / Project Persistence State
      this.unsavedChanges = false;
      this.projectMeta = this._defaultProjectMeta();
      this.accessBlocked = null; // null | { status: 'access_denied' | 'auth_required' | 'not_found', code, reason }
      this.codeCheckState = { state: 'idle', msg: '' };
      this._codeCheckTimer = null;
      this._projectsCache = { tab: 'mine', loading: false, items: [], error: '' };

      this._loadWorkspace();
    }

    _defaultProjectMeta() {
      return {
        id: null,
        ownerId: null,
        uniqueCode: '',
        title: 'Untitled Playground',
        description: '',
        accessLevel: 'private',
        allowedEmails: [],
        canEdit: true,
        isOwner: true,
        isRemote: false
      };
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

    _getSb() {
      if (window.dash && typeof window.dash._getSupabase === 'function') {
        return window.dash._getSupabase();
      }
      const cfg = window.VWJ_CONFIG || {};
      if (window.supabase && cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY) {
        if (!this._fallbackSb) this._fallbackSb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
        return this._fallbackSb;
      }
      return null;
    }

    async _getAuthUser() {
      const sb = this._getSb();
      if (!sb) return null;
      try {
        const { data: sessData } = await sb.auth.getSession();
        if (sessData && sessData.session && sessData.session.user) {
          return sessData.session.user;
        }
        const { data } = await sb.auth.getUser();
        return (data && data.user) || null;
      } catch {
        return null;
      }
    }

    _getLocalProjects() {
      try {
        const raw = JSON.parse(localStorage.getItem(LOCAL_PROJECTS_KEY) || '[]');
        return Array.isArray(raw) ? raw : [];
      } catch {
        return [];
      }
    }

    _findLocalProjectByCode(code) {
      const clean = String(code || '').trim().toLowerCase();
      if (!clean) return null;
      return this._getLocalProjects().find((p) => String(p.unique_code || '').toLowerCase() === clean) || null;
    }

    _saveLocalProjectRecord(record) {
      const list = this._getLocalProjects();
      const cleanCode = String(record.unique_code || '').trim().toLowerCase();
      const now = new Date().toISOString();
      const idx = list.findIndex((p) =>
        (record.id && p.id === record.id) || (cleanCode && String(p.unique_code || '').toLowerCase() === cleanCode)
      );
      const entry = {
        id: record.id || (idx >= 0 ? list[idx].id : `local_${cleanCode || Date.now()}`),
        unique_code: cleanCode,
        title: record.title || 'Untitled Playground',
        description: record.description || '',
        files: record.files || [],
        config: record.config || {},
        access_level: record.access_level || 'private',
        allowed_emails: record.allowed_emails || [],
        is_local: Boolean(record.is_local),
        updated_at: now,
        created_at: (idx >= 0 && list[idx].created_at) || now,
      };
      if (idx >= 0) list[idx] = entry;
      else list.unshift(entry);
      try {
        localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(list.slice(0, 80)));
      } catch {}
      return entry;
    }

    _deleteLocalProjectRecord(idOrCode) {
      const key = String(idOrCode || '').trim().toLowerCase();
      const next = this._getLocalProjects().filter((p) =>
        String(p.id || '').toLowerCase() !== key && String(p.unique_code || '').toLowerCase() !== key
      );
      try {
        localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(next));
      } catch {}
    }

    _applyLoadedProjectRecord(p, metaFlags = {}) {
      const files = Array.isArray(p.files) ? p.files : [];
      const tbs = files.filter((f) => f.role === 'testbench').map((f) => ({ name: f.name, content: f.content }));
      const duts = files.filter((f) => f.role === 'design').map((f) => ({ name: f.name, content: f.content }));
      this.tbFiles = tbs.length ? tbs : [{ name: 'testbench.sv', content: '' }];
      this.dutFiles = duts.length ? duts : [{ name: 'design.sv', content: '' }];
      this.activeTbIdx = 0;
      this.activeDutIdx = 0;

      const cfg = p.config || {};
      this.mode = cfg.language || 'sv';
      this.simulator = cfg.simulator || 'auto';
      this.compileOptions = cfg.compileOptions || '';
      this.runOptions = cfg.runOptions || '';
      this.enableWaveform = cfg.enableWaveform !== false;
      this.presetId = '';

      this.projectMeta = {
        id: p.id,
        ownerId: p.owner_id || null,
        uniqueCode: p.unique_code,
        title: p.title,
        description: p.description || '',
        accessLevel: p.access_level || 'private',
        allowedEmails: Array.isArray(p.allowed_emails) ? p.allowed_emails : [],
        canEdit: metaFlags.canEdit !== undefined ? Boolean(metaFlags.canEdit) : true,
        isOwner: metaFlags.isOwner !== undefined ? Boolean(metaFlags.isOwner) : true,
        isRemote: Boolean(metaFlags.isRemote),
      };
      this.accessBlocked = null;
      this.unsavedChanges = false;
      this.lastWaveData = null;
      this.simStatus = 'idle';
      this.logs = [{ type: 'info', text: `Loaded project "${p.title}" (${p.unique_code}).` }];
      this.render();
    }

    _getSimBaseUrl() {
      const cfg = window.VWJ_CONFIG || {};
      if (cfg.SIM_API_URL) return cfg.SIM_API_URL.replace(/\/api\/simulate\/?$/, '');
      if (cfg.API_BASE_URL) return cfg.API_BASE_URL.replace(/\/$/, '');
      if (typeof window !== 'undefined' && window.location && (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')) {
        return 'http://127.0.0.1:8787';
      }
      return '';
    }

    _getSimApiUrl() {
      const base = this._getSimBaseUrl();
      return base ? `${base}/api/simulate` : '';
    }

    async checkBackendHealth(reRender = true) {
      const base = this._getSimBaseUrl();
      if (!base) {
        this.backendHealth = { checked: true, online: false, engines: { verilator: false, iverilog: false, ghdl: false }, versions: {} };
        if (reRender && this._container && this._container.style.display !== 'none') this.render();
        return;
      }
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 3000);
        const res = await fetch(`${base}/api/health`, { signal: ctrl.signal });
        clearTimeout(tid);
        if (res.ok) {
          const data = await res.json();
          this.backendHealth = {
            checked: true,
            online: true,
            engines: data.engines || { verilator: true, iverilog: false, ghdl: false },
            versions: data.versions || {}
          };
        } else {
          this.backendHealth = { checked: true, online: false, engines: {}, versions: {} };
        }
      } catch {
        this.backendHealth = { checked: true, online: false, engines: {}, versions: {} };
      }
      if (reRender && this._container && this._container.style.display !== 'none') this._updateConfigStatusBadge();
    }

    _updateConfigStatusBadge() {
      const el = document.getElementById('verilab-backend-badge');
      if (!el) return;
      if (this.backendHealth.online) {
        const list = Object.entries(this.backendHealth.engines || {}).filter(([, v]) => v).map(([k]) => k).join(', ') || 'verilator';
        el.className = 'verilab-health-pill online';
        el.textContent = `Ready (${list})`;
      } else {
        el.className = 'verilab-health-pill offline';
        el.textContent = 'Reconnecting...';
      }
    }

    _loadWorkspace() {
      const presets = this._getPresets();
      const def = presets.custom_blank || {
        mode: 'sv',
        id: 'custom_blank',
        tbFiles: [{ name: 'testbench.sv', content: '// Code your testbench here\n// or browse Examples\n' }],
        dutFiles: [{ name: 'design.sv', content: '// Code your design here\n' }]
      };
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.tbFiles) && parsed.tbFiles.length && Array.isArray(parsed.dutFiles) && parsed.dutFiles.length) {
            this.mode = parsed.mode || def.mode;
            this.simulator = parsed.simulator || 'auto';
            this.compileOptions = parsed.compileOptions || '';
            this.runOptions = parsed.runOptions || '';
            this.enableWaveform = parsed.enableWaveform !== false;
            this.presetId = parsed.presetId || def.id;
            this.tbFiles = parsed.tbFiles;
            this.dutFiles = parsed.dutFiles;
            this.tbWidthPct = Math.min(75, Math.max(25, Number(parsed.tbWidthPct) || 50));
            this.logHeightPx = Math.min(440, Math.max(130, Number(parsed.logHeightPx) || 215));
            if (parsed.projectMeta) this.projectMeta = { ...this._defaultProjectMeta(), ...parsed.projectMeta };
            return;
          }
        }
      } catch {}
      this.applyPreset(def.id, false);
    }

    newProject() {
      if (this.unsavedChanges && !window.confirm('Start a new blank playground? Unsaved edits will be cleared.')) {
        return;
      }
      this.stopSimulation(false);
      this.mode = 'sv';
      this.simulator = 'auto';
      this.compileOptions = '';
      this.runOptions = '';
      this.enableWaveform = true;
      this.presetId = 'custom_blank';
      this.tbFiles = [{ name: 'testbench.sv', content: '// Code your testbench here\n// or browse Examples\n' }];
      this.dutFiles = [{ name: 'design.sv', content: '// Code your design here\n' }];
      this.activeTbIdx = 0;
      this.activeDutIdx = 0;
      this.projectMeta = this._defaultProjectMeta();
      this.unsavedChanges = false;
      this.lastWaveData = null;
      this.simStatus = 'idle';
      this.compileLogs = [];
      this.simLogs = [];
      this.logs = [];
      this.bottomTab = 'log';
      if (window.location.hash && window.location.hash !== '#verilab') window.location.hash = '#verilab';
      this._saveLocalDraft(false);
      this.render();
    }

    applyPreset(presetId, reRender = true) {
      const presets = this._getPresets();
      const p = presets[presetId];
      if (!p) return;
      this.accessBlocked = null;
      this.presetId = p.id;
      this.mode = p.mode || 'sv';
      this.simulator = this.mode === 'vhdl' ? 'ghdl' : 'auto';
      this.tbFiles = p.tbFiles.map((f) => ({ name: f.name, content: f.content }));
      this.dutFiles = p.dutFiles.map((f) => ({ name: f.name, content: f.content }));
      this.activeTbIdx = 0;
      this.activeDutIdx = 0;
      this.projectMeta = {
        ...this._defaultProjectMeta(),
        title: p.label || 'Untitled Playground'
      };
      this.unsavedChanges = false;
      this.lastWaveData = null;
      this.simStatus = 'idle';
      this.compileLogs = [];
      this.simLogs = [];
      if (reRender) {
        this.logs = [{ type: 'info', text: `Loaded template: ${p.label}` }];
        this.render();
      }
    }

    _modeLabel(m) {
      if (m === 'verilog') return 'Verilog IEEE 1364';
      if (m === 'sv') return 'SystemVerilog';
      if (m === 'vhdl') return 'VHDL';
      return 'UVM 1.2 (SV)';
    }

    mount(containerEl) {
      this._container = containerEl || document.getElementById(this.hostId);
      if (!this._container) return;
      this.render();
      this.checkBackendHealth(true);
      this._startKeepAlive();
    }

    _startKeepAlive() {
      if (this._keepAliveTimer) return;
      this._keepAliveTimer = setInterval(() => {
        if (document.body.classList.contains('verilab-active') && !document.hidden) {
          this.checkBackendHealth(false);
        }
      }, 240000);
    }

    onAuthChanged() {
      if (this.accessBlocked && this.accessBlocked.code) {
        this.loadProjectByCode(this.accessBlocked.code);
      } else if (this.projectMeta.isRemote && this.projectMeta.uniqueCode) {
        this.loadProjectByCode(this.projectMeta.uniqueCode);
      }
    }

    async loadProjectByCode(code) {
      const cleanCode = String(code || '').trim().toLowerCase();
      if (!cleanCode) return;
      const sb = this._getSb();
      if (!sb) {
        const localHit = this._findLocalProjectByCode(cleanCode);
        if (localHit) {
          this._applyLoadedProjectRecord(localHit, { canEdit: true, isOwner: true, isRemote: false });
          return;
        }
        this.accessBlocked = { status: 'error', code: cleanCode, reason: 'Supabase client is unavailable to fetch shared projects.' };
        this.render();
        return;
      }
      try {
        const { data, error } = await sb.rpc('get_verilab_project_by_code', { p_code: cleanCode });
        if (error || !data || data.status === 'not_found') {
          const localHit = this._findLocalProjectByCode(cleanCode);
          if (localHit) {
            this._applyLoadedProjectRecord(localHit, { canEdit: true, isOwner: true, isRemote: false });
            return;
          }
          if (error) {
            this.accessBlocked = { status: 'error', code: cleanCode, reason: error.message || 'Could not load project.' };
          } else {
            this.accessBlocked = { status: 'not_found', code: cleanCode, reason: `No VeriLab project found for code "${cleanCode}".` };
          }
          this.render();
          return;
        }
        if (data.status === 'access_denied' || data.status === 'auth_required') {
          this.accessBlocked = { status: data.status, code: cleanCode, reason: data.reason || 'restricted' };
          this.render();
          return;
        }
        const p = data.project;
        this._applyLoadedProjectRecord(p, {
          canEdit: Boolean(data.can_edit),
          isOwner: Boolean(data.is_owner),
          isRemote: true,
        });
      } catch (err) {
        const localHit = this._findLocalProjectByCode(cleanCode);
        if (localHit) {
          this._applyLoadedProjectRecord(localHit, { canEdit: true, isOwner: true, isRemote: false });
          return;
        }
        this.accessBlocked = { status: 'error', code: cleanCode, reason: err.message || 'Network error loading project.' };
        this.render();
      }
    }

    _markDirty() {
      if (!this.unsavedChanges) {
        this.unsavedChanges = true;
        const dot = document.getElementById('verilab-unsaved-dot');
        if (dot) dot.style.display = 'inline-block';
      }
    }

    render() {
      const root = this._container || document.getElementById(this.hostId);
      if (!root) return;
      this._container = root;

      if (this.accessBlocked) {
        root.innerHTML = this._renderAccessBlockedCard();
        this._bindAccessBlockedEvents();
        return;
      }

      const presets = this._getPresets();
      const activeTb = this.tbFiles[this.activeTbIdx] || this.tbFiles[0] || { name: 'testbench.sv', content: '' };
      const activeDut = this.dutFiles[this.activeDutIdx] || this.dutFiles[0] || { name: 'design.sv', content: '' };
      const readOnly = this.projectMeta.isRemote && !this.projectMeta.canEdit;
      const stMeta = STATUS_META[this.simStatus] || STATUS_META.idle;
      const compErrCount = this.compileLogs.filter((l) => l.type === 'err').length;

      const displayedLogs = this.logTab === 'compile'
        ? this.compileLogs
        : (this.logTab === 'sim' ? this.simLogs : this.logs);

      root.innerHTML = `
      <div class="verilab-shell fade-in">
        <!-- Fixed Minimal Top Action Bar (EDAPlayground Reference) -->
        <div class="verilab-toolbar">
          <div class="verilab-controls-row">
            <button type="button" class="verilab-btn" id="verilab-new-btn" title="New blank playground">New</button>
            <button type="button" class="verilab-btn run" id="verilab-run-btn" ${this.running ? 'disabled' : ''}>
              ${this.running ? '<span class="verilab-spin"></span> Running' : '&#9654; Run'}
            </button>
            ${this.running ? `<button type="button" class="verilab-btn stop" id="verilab-stop-btn">&#9632; Stop</button>` : ''}
            ${!readOnly ? `
              <button type="button" class="verilab-btn" id="verilab-save-btn">
                Save<span id="verilab-unsaved-dot" class="verilab-unsaved-dot" style="display:${this.unsavedChanges ? 'inline-block' : 'none'}"></span>
              </button>` : ''}
            ${this.projectMeta.isRemote ? `<button type="button" class="verilab-btn accent" id="verilab-fork-btn">Fork</button>` : ''}
            <button type="button" class="verilab-btn" id="verilab-share-btn">Share</button>
            ${this.projectMeta.uniqueCode ? `<span class="verilab-code-pill">${this._esc(this.projectMeta.uniqueCode)}</span>` : ''}
            ${stMeta.label ? `
              <span class="verilab-status-badge ${stMeta.cls}" id="verilab-status-pill">
                ${stMeta.cls === 'busy' ? '<span class="verilab-spin"></span>' : ''}${this._esc(stMeta.label)}
              </span>` : '<span id="verilab-status-pill" style="display:none"></span>'}
          </div>

          <div class="verilab-controls-row">
            <button type="button" class="verilab-btn" id="verilab-projects-btn">Projects</button>
            <button type="button" class="verilab-btn" id="verilab-zip-btn" title="Download files (.zip)">.ZIP</button>
            <button type="button" class="verilab-btn ${this.showConfigPanel ? 'active-toggle' : ''}" id="verilab-config-toggle" title="Toggle left panel">&#9776;</button>
          </div>
        </div>

        ${readOnly ? `
          <div class="verilab-readonly-banner">
            <span><strong>View &amp; Run Only</strong> — Fork to save your own copy.</span>
            <button type="button" class="verilab-mini-btn" id="verilab-banner-fork-btn" style="border-color:#2563EB;color:#2563EB">Fork / Copy</button>
          </div>
        ` : ''}

        <!-- Main Workspace Body: Single Vertical-Only Left Panel + Split Editors + Bottom Log/Share Drawer -->
        <div class="verilab-workspace-grid ${this.showConfigPanel ? 'with-config' : ''}">
          ${this.showConfigPanel ? `
          <aside class="verilab-config-panel" id="verilab-config-panel" data-lenis-prevent aria-label="Simulation Sidebar">
            <!-- Accordion 1: Languages & Libraries -->
            <div class="verilab-accordion ${this._accOpen.lang ? 'open' : ''}">
              <button type="button" class="verilab-acc-head" data-acc="lang">
                <span>Languages &amp; Libraries</span>
                <span class="verilab-acc-caret">${this._accOpen.lang ? '&#9662;' : '&#9656;'}</span>
              </button>
              <div class="verilab-acc-body">
                <label class="verilab-cfg-label" for="verilab-mode-select">Testbench + Design</label>
                <select id="verilab-mode-select" class="verilab-select full">
                  <option value="sv" ${this.mode === 'sv' ? 'selected' : ''}>SystemVerilog / Verilog</option>
                  <option value="verilog" ${this.mode === 'verilog' ? 'selected' : ''}>Verilog (IEEE 1364)</option>
                  <option value="uvm12" ${this.mode === 'uvm12' ? 'selected' : ''}>UVM 1.2 + SystemVerilog</option>
                  <option value="vhdl" ${this.mode === 'vhdl' ? 'selected' : ''}>VHDL (IEEE 1076)</option>
                </select>
                <button type="button" class="verilab-mini-btn full" id="verilab-uvm-btn" style="margin-top:8px">UVM 1.2 Library</button>
              </div>
            </div>

            <!-- Accordion 2: Tools & Simulators -->
            <div class="verilab-accordion ${this._accOpen.sim ? 'open' : ''}">
              <button type="button" class="verilab-acc-head" data-acc="sim">
                <span>Tools &amp; Simulators</span>
                <span class="verilab-acc-caret">${this._accOpen.sim ? '&#9662;' : '&#9656;'}</span>
              </button>
              <div class="verilab-acc-body">
                <div id="verilab-backend-badge" class="verilab-health-pill ${this.backendHealth.online ? 'online' : 'offline'}">
                  ${this.backendHealth.online
                    ? `Ready (${Object.entries(this.backendHealth.engines || {}).filter(([, v]) => v).map(([k]) => k).join(', ') || 'verilator'})`
                    : 'Reconnecting...'}
                </div>
                <label class="verilab-cfg-label" for="verilab-sim-select" style="margin-top:8px">Simulator</label>
                <select id="verilab-sim-select" class="verilab-select full">
                  <option value="auto" ${this.simulator === 'auto' ? 'selected' : ''}>Auto (Best Available)</option>
                  <option value="verilator" ${this.simulator === 'verilator' ? 'selected' : ''}>Verilator 5.x</option>
                  <option value="verilator_lint" ${this.simulator === 'verilator_lint' ? 'selected' : ''}>Verilator Lint</option>
                  <option value="iverilog" ${this.simulator === 'iverilog' ? 'selected' : ''}>Icarus Verilog</option>
                  <option value="ghdl" ${this.simulator === 'ghdl' ? 'selected' : ''}>GHDL (VHDL)</option>
                </select>
                <label class="verilab-cfg-label" for="verilab-compile-opts" style="margin-top:8px">Compile Options</label>
                <input type="text" id="verilab-compile-opts" class="verilab-input" value="${this._esc(this.compileOptions)}" placeholder="-Wall -Wno-UNUSED">
                <label class="verilab-cfg-label" for="verilab-run-opts" style="margin-top:8px">Run Options</label>
                <input type="text" id="verilab-run-opts" class="verilab-input" value="${this._esc(this.runOptions)}" placeholder="+UVM_VERBOSITY=UVM_MEDIUM">
                <label class="verilab-check-row" style="margin-top:10px">
                  <input type="checkbox" id="verilab-wave-enable" ${this.enableWaveform ? 'checked' : ''}>
                  <span>Open Waveform after run</span>
                </label>
              </div>
            </div>

            <!-- Accordion 3: Examples & Starters -->
            <div class="verilab-accordion ${this._accOpen.examples ? 'open' : ''}">
              <button type="button" class="verilab-acc-head" data-acc="examples">
                <span>Examples &amp; Starters</span>
                <span class="verilab-acc-caret">${this._accOpen.examples ? '&#9662;' : '&#9656;'}</span>
              </button>
              <div class="verilab-acc-body">
                <div class="verilab-example-list">
                  ${Object.values(presets).map((p) => `
                    <button type="button" class="verilab-example-link ${this.presetId === p.id ? 'active' : ''}" data-preset-id="${this._esc(p.id)}">
                      ${this._esc(p.label)}
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Accordion 4: Project Notes -->
            <div class="verilab-accordion ${this._accOpen.notes ? 'open' : ''}">
              <button type="button" class="verilab-acc-head" data-acc="notes">
                <span>Project Notes</span>
                <span class="verilab-acc-caret">${this._accOpen.notes ? '&#9662;' : '&#9656;'}</span>
              </button>
              <div class="verilab-acc-body">
                <label class="verilab-cfg-label" for="verilab-inline-title">Title</label>
                <input type="text" id="verilab-inline-title" class="verilab-input" value="${this._esc(this.projectMeta.title)}" maxlength="120" placeholder="Playground title">
                <label class="verilab-cfg-label" for="verilab-inline-desc" style="margin-top:8px">Notes</label>
                <textarea id="verilab-inline-desc" class="verilab-input" rows="3" style="height:auto;padding:7px 9px;resize:vertical" placeholder="Notes...">${this._esc(this.projectMeta.description)}</textarea>
              </div>
            </div>
          </aside>
          ` : ''}

          <!-- Editors & Bottom Log/Share Drawer -->
          <div class="verilab-split-wrap" id="verilab-split-wrap">
            <div class="verilab-editors-row" id="verilab-editors-row">
              <!-- Left: Testbench -->
              <section class="verilab-pane verilab-tb-pane" id="verilab-tb-pane" style="width:${this.tbWidthPct}%">
                <div class="verilab-tabs-bar" id="tb-tabs-bar">
                  <div class="verilab-tabs-left">
                    ${this.tbFiles.map((f, i) => `
                      <button type="button" class="verilab-file-tab ${i === this.activeTbIdx ? 'active' : ''}" data-side="tb" data-idx="${i}" title="Double-click to rename">
                        <span>${this._esc(f.name)}</span>
                        ${this.tbFiles.length > 1 ? `<span class="verilab-tab-close" data-del-side="tb" data-del-idx="${i}">&times;</span>` : ''}
                      </button>`).join('')}
                    <button type="button" class="verilab-plus-btn" id="tb-add-btn" title="Add Testbench file">+</button>
                  </div>
                  <div class="verilab-pane-actions">
                    <label class="verilab-mini-btn" title="Upload .sv / .v / .svh / .vhd" style="cursor:pointer">
                      Upload
                      <input type="file" id="tb-upload-input" multiple accept=".v,.vh,.sv,.svh,.pkg,.vhd,.vhdl" style="display:none">
                    </label>
                    <button type="button" class="verilab-mini-btn" id="tb-copy-btn">Copy</button>
                  </div>
                </div>
                <div class="verilab-editor-wrap">
                  <div class="verilab-gutter" id="tb-gutter"></div>
                  <textarea class="verilab-textarea" id="tb-editor" data-lenis-prevent spellcheck="false" aria-label="Testbench">${this._esc(activeTb.content)}</textarea>
                </div>
              </section>

              <div class="verilab-h-splitter" id="verilab-h-splitter" title="Drag to resize panes"></div>

              <!-- Right: Design -->
              <section class="verilab-pane verilab-dut-pane" id="verilab-dut-pane">
                <div class="verilab-tabs-bar" id="dut-tabs-bar">
                  <div class="verilab-tabs-left">
                    ${this.dutFiles.map((f, i) => `
                      <button type="button" class="verilab-file-tab ${i === this.activeDutIdx ? 'active' : ''}" data-side="dut" data-idx="${i}" title="Double-click to rename">
                        <span>${this._esc(f.name)}</span>
                        ${this.dutFiles.length > 1 ? `<span class="verilab-tab-close" data-del-side="dut" data-del-idx="${i}">&times;</span>` : ''}
                      </button>`).join('')}
                    <button type="button" class="verilab-plus-btn" id="dut-add-btn" title="Add Design file">+</button>
                  </div>
                  <div class="verilab-pane-actions">
                    <label class="verilab-mini-btn" title="Upload .sv / .v / .vhd" style="cursor:pointer">
                      Upload
                      <input type="file" id="dut-upload-input" multiple accept=".v,.vh,.sv,.svh,.pkg,.vhd,.vhdl" style="display:none">
                    </label>
                    <button type="button" class="verilab-mini-btn" id="dut-copy-btn">Copy</button>
                  </div>
                </div>
                <div class="verilab-editor-wrap">
                  <div class="verilab-gutter" id="dut-gutter"></div>
                  <textarea class="verilab-textarea" id="dut-editor" data-lenis-prevent spellcheck="false" aria-label="Design">${this._esc(activeDut.content)}</textarea>
                </div>
              </section>
            </div>

            <div class="verilab-v-splitter" id="verilab-v-splitter" title="Drag to resize bottom panel"></div>

            <!-- Bottom Drawer: Clean Log & Share Tabs -->
            <section class="verilab-log-pane" id="verilab-log-pane" style="height:${this.logHeightPx}px">
              <div class="verilab-pane-header">
                <div class="verilab-log-tabs">
                  <button type="button" class="verilab-log-tab ${this.bottomTab === 'log' ? 'active' : ''}" data-bottom-tab="log">
                    Log ${compErrCount ? `<span class="verilab-err-count">${compErrCount}</span>` : ''}
                  </button>
                  <button type="button" class="verilab-log-tab ${this.bottomTab === 'share' ? 'active' : ''}" data-bottom-tab="share">Share</button>
                  ${this.bottomTab === 'log' ? `
                    <span class="verilab-tab-sep"></span>
                    <button type="button" class="verilab-mini-btn ${this.logTab === 'all' ? 'active' : ''}" data-log-tab="all">All</button>
                    <button type="button" class="verilab-mini-btn ${this.logTab === 'compile' ? 'active' : ''}" data-log-tab="compile">Compile</button>
                    <button type="button" class="verilab-mini-btn ${this.logTab === 'sim' ? 'active' : ''}" data-log-tab="sim">Sim</button>
                  ` : ''}
                </div>
                <div class="verilab-pane-actions">
                  ${this.bottomTab === 'log' ? `
                    <button type="button" class="verilab-mini-btn" id="verilab-open-wave-btn" ${this.lastWaveData ? '' : 'disabled'}>Waveform</button>
                    <button type="button" class="verilab-mini-btn" id="verilab-dl-vcd-btn" ${this.lastWaveData ? '' : 'disabled'}>.VCD</button>
                    <button type="button" class="verilab-mini-btn" id="verilab-clear-log-btn">Clear</button>
                  ` : ''}
                </div>
              </div>

              ${this.bottomTab === 'log' ? `
                <div class="verilab-log-body" id="verilab-log-body" data-lenis-prevent>
                  ${displayedLogs.length
                    ? displayedLogs.map((l) => `<div class="verilab-log-line ${this._esc(l.type)}">${this._renderLogLineHtml(l.text)}</div>`).join('')
                    : '<div class="verilab-log-line info" style="opacity:0.65">Ready. Write HDL code and click Run.</div>'}
                </div>
              ` : `
                <div class="verilab-share-tab-body" data-lenis-prevent>
                  <div class="verilab-share-inline-row">
                    <input type="text" id="share-title-input" class="verilab-input" style="min-width:220px;flex:1" value="${this._esc(this.projectMeta.title === 'Untitled Playground' ? '' : this.projectMeta.title)}" maxlength="120" placeholder="Add a title to help you find your playground">
                    <select id="share-access-select" class="verilab-select">
                      <option value="public_view" ${this.projectMeta.accessLevel === 'public_view' ? 'selected' : ''}>Public (anyone with link can view)</option>
                      <option value="unlisted_view" ${this.projectMeta.accessLevel === 'unlisted_view' ? 'selected' : ''}>Link · View &amp; Run Only</option>
                      <option value="unlisted_edit" ${this.projectMeta.accessLevel === 'unlisted_edit' ? 'selected' : ''}>Link · Can Edit</option>
                      <option value="restricted" ${this.projectMeta.accessLevel === 'restricted' ? 'selected' : ''}>Specific Emails</option>
                      <option value="private" ${this.projectMeta.accessLevel === 'private' ? 'selected' : ''}>Only Me</option>
                    </select>
                    <div style="display:inline-flex;gap:6px;align-items:center">
                      <input type="text" id="share-code-input" class="verilab-input" style="width:140px;font-family:'JetBrains Mono',monospace" value="${this._esc(this.projectMeta.uniqueCode || '')}" placeholder="url-code">
                      <button type="button" class="verilab-mini-btn" id="share-gen-code-btn">Auto</button>
                    </div>
                    <button type="button" class="verilab-btn accent" id="share-cloud-save-btn">Save</button>
                  </div>
                  <div class="verilab-share-inline-row" id="share-emails-wrap" style="display:${this.projectMeta.accessLevel === 'restricted' ? 'flex' : 'none'}">
                    <input type="text" id="share-emails-input" class="verilab-input" style="width:100%" value="${this._esc((this.projectMeta.allowedEmails || []).join(', '))}" placeholder="Allowed collaborator emails (comma-separated)">
                  </div>
                  <textarea id="share-desc-input" class="verilab-input" rows="2" style="width:100%;height:auto;padding:7px 9px;resize:vertical" placeholder="A short description will be helpful for you to remember your playground's details">${this._esc(this.projectMeta.description)}</textarea>
                  <div class="verilab-share-inline-row" style="justify-content:space-between">
                    <div style="display:${this.projectMeta.uniqueCode ? 'flex' : 'none'};gap:8px;align-items:center;flex:1" id="share-link-box">
                      <input type="text" id="share-url-readonly" class="verilab-input" style="flex:1;max-width:440px" readonly value="${this._esc(this._buildShareUrl(this.projectMeta.uniqueCode))}">
                      <button type="button" class="verilab-mini-btn" id="share-copy-url-btn">Copy Link</button>
                    </div>
                    <div style="display:flex;gap:10px;align-items:center">
                      <span id="share-code-status" class="verilab-code-status"></span>
                      <span id="share-save-feedback" class="verilab-share-feedback"></span>
                    </div>
                  </div>
                </div>
              `}
            </section>
          </div>
        </div>
      </div>

      <!-- Waveform Popup -->
      <div class="verilab-modal-backdrop" id="verilab-wave-backdrop" role="dialog" aria-modal="true" aria-label="Waveform Viewer">
        <div class="verilab-wave-modal" onclick="event.stopPropagation()">
          <div class="verilab-wave-head">
            <div class="verilab-title-group">
              <span class="verilab-logo-badge">Waveform Viewer</span>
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

      <!-- My Projects & Public Gallery Drawer -->
      <div class="verilab-modal-backdrop" id="verilab-projects-backdrop" role="dialog" aria-modal="true" aria-label="My Projects and Gallery">
        <div class="verilab-uvm-modal" onclick="event.stopPropagation()">
          <div class="verilab-wave-head">
            <div class="verilab-title-group">
              <span class="verilab-logo-badge">VeriLab Projects</span>
              <button type="button" class="verilab-mini-btn ${this._projectsCache.tab === 'mine' ? 'active' : ''}" id="proj-tab-mine">My Projects</button>
              <button type="button" class="verilab-mini-btn ${this._projectsCache.tab === 'public' ? 'active' : ''}" id="proj-tab-public">Public Gallery</button>
            </div>
            <button type="button" class="verilab-close-x" id="verilab-projects-close-btn">&times; Close</button>
          </div>
          <div style="padding:14px 16px 6px">
            <input type="search" id="verilab-proj-search" class="verilab-input" placeholder="Search by title or unique code...">
          </div>
          <div class="verilab-uvm-grid" id="verilab-projects-grid"></div>
        </div>
      </div>

      <!-- Internal UVM 1.2 Library Reference Modal -->
      <div class="verilab-modal-backdrop" id="verilab-uvm-backdrop" role="dialog" aria-modal="true" aria-label="UVM 1.2 Library Database">
        <div class="verilab-uvm-modal" onclick="event.stopPropagation()">
          <div class="verilab-wave-head">
            <div class="verilab-title-group">
              <span class="verilab-logo-badge">Internal UVM 1.2 Library Reference</span>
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

    _renderAccessBlockedCard() {
      const b = this.accessBlocked || {};
      const title = b.status === 'auth_required'
        ? 'Sign In Required for Restricted Project'
        : (b.status === 'not_found' ? 'Project Not Found' : 'Access Denied');
      const msg = b.status === 'auth_required'
        ? `Project "${b.code}" is restricted to specific collaborator emails. Sign in with an authorized account to open it.`
        : (b.status === 'not_found'
          ? `No project exists with unique code "${b.code}".`
          : (b.reason === 'private'
            ? `Project "${b.code}" is marked Private by its owner.`
            : (b.reason === 'not_whitelisted'
              ? `Your current email is not in the allowed whitelist for project "${b.code}".`
              : (b.reason || 'Unable to access this project.'))));

      return `
      <div class="verilab-shell fade-in">
        <div class="verilab-access-denied-card">
          <div class="verilab-denied-icon">&#128274;</div>
          <h2>${this._esc(title)}</h2>
          <p>${this._esc(msg)}</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
            <button type="button" class="verilab-btn run" id="verilab-denied-signin">Sign In / Switch Account</button>
            <button type="button" class="verilab-btn" id="verilab-denied-blank">Open Blank Playground</button>
          </div>
        </div>
      </div>`;
    }

    _bindAccessBlockedEvents() {
      document.getElementById('verilab-denied-signin')?.addEventListener('click', () => {
        if (window.dash && typeof window.dash.openAuthModal === 'function') window.dash.openAuthModal('login');
      });
      document.getElementById('verilab-denied-blank')?.addEventListener('click', () => {
        if (window.location.hash !== '#verilab') window.location.hash = '#verilab';
        this.applyPreset('custom_blank', true);
      });
    }

    _buildShareUrl(code) {
      if (!code) return '';
      if (typeof window === 'undefined' || !window.location) return `?code=${encodeURIComponent(code)}#verilab`;
      const base = `${window.location.origin}${window.location.pathname}`;
      return `${base}?code=${encodeURIComponent(code)}#verilab`;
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

    _renderLogLineHtml(line) {
      const text = String(line || '');
      const re = /([a-zA-Z0-9_.-]+\.(?:sv|v|svh|vh|pkg|vhd|vhdl)):(\d+)/g;
      let out = '';
      let last = 0;
      let m;
      while ((m = re.exec(text)) !== null) {
        out += this._esc(text.slice(last, m.index));
        out += `<button type="button" class="verilab-err-jump" data-jump-file="${this._esc(m[1])}" data-jump-line="${this._esc(m[2])}" title="Jump to ${this._esc(m[1])}:${this._esc(m[2])}">${this._esc(m[0])}</button>`;
        last = re.lastIndex;
      }
      out += this._esc(text.slice(last));
      return out;
    }

    jumpToLine(fileName, lineNum) {
      const line = Math.max(1, parseInt(lineNum, 10) || 1);
      let side = null;
      let idx = this.tbFiles.findIndex((f) => f.name.toLowerCase() === String(fileName).toLowerCase());
      if (idx >= 0) {
        side = 'tb';
        this.activeTbIdx = idx;
      } else {
        idx = this.dutFiles.findIndex((f) => f.name.toLowerCase() === String(fileName).toLowerCase());
        if (idx >= 0) {
          side = 'dut';
          this.activeDutIdx = idx;
        }
      }
      if (!side) return;
      this.render();
      const edId = side === 'tb' ? 'tb-editor' : 'dut-editor';
      const guId = side === 'tb' ? 'tb-gutter' : 'dut-gutter';
      const ed = document.getElementById(edId);
      if (!ed) return;
      const lines = (ed.value || '').split('\n');
      const targetIdx = Math.min(lines.length - 1, line - 1);
      let startPos = 0;
      for (let i = 0; i < targetIdx; i++) startPos += lines[i].length + 1;
      const endPos = startPos + (lines[targetIdx] ? lines[targetIdx].length : 0);
      ed.focus();
      ed.setSelectionRange(startPos, endPos);
      ed.scrollTop = Math.max(0, (targetIdx - 3) * 21);
      this._syncGutter(edId, guId);
    }

    _appendLog(type, text, channel = 'all') {
      const entry = { type, text };
      this.logs.push(entry);
      if (channel === 'compile') this.compileLogs.push(entry);
      else if (channel === 'sim') this.simLogs.push(entry);

      const shouldShow =
        this.bottomTab === 'log' && (
          this.logTab === 'all' ||
          (this.logTab === 'compile' && channel === 'compile') ||
          (this.logTab === 'sim' && channel === 'sim')
        );

      const body = document.getElementById('verilab-log-body');
      if (body && shouldShow) {
        const div = document.createElement('div');
        div.className = `verilab-log-line ${type}`;
        div.innerHTML = this._renderLogLineHtml(text);
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
      }
    }

    _bindDomEvents() {
      document.getElementById('verilab-config-toggle')?.addEventListener('click', () => {
        this.showConfigPanel = !this.showConfigPanel;
        this.render();
      });

      this._container.querySelectorAll('.verilab-acc-head').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-acc');
          if (!key) return;
          this._accOpen[key] = !this._accOpen[key];
          this.render();
        });
      });

      this._container.querySelectorAll('.verilab-example-link').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-preset-id');
          if (pid) this.applyPreset(pid, true);
        });
      });

      document.getElementById('verilab-log-body')?.addEventListener('click', (e) => {
        const jmp = e.target && e.target.closest && e.target.closest('.verilab-err-jump');
        if (jmp) {
          this.jumpToLine(jmp.getAttribute('data-jump-file'), jmp.getAttribute('data-jump-line'));
        }
      });

      document.getElementById('verilab-new-btn')?.addEventListener('click', () => this.newProject());

      document.getElementById('verilab-mode-select')?.addEventListener('change', (e) => {
        this.mode = e.target.value;
        if (this.mode === 'vhdl') this.simulator = 'ghdl';
        this._markDirty();
      });

      document.getElementById('verilab-sim-select')?.addEventListener('change', (e) => {
        this.simulator = e.target.value;
        this._markDirty();
      });

      document.getElementById('verilab-compile-opts')?.addEventListener('input', (e) => {
        this.compileOptions = e.target.value;
        this._markDirty();
      });

      document.getElementById('verilab-run-opts')?.addEventListener('input', (e) => {
        this.runOptions = e.target.value;
        this._markDirty();
      });

      document.getElementById('verilab-wave-enable')?.addEventListener('change', (e) => {
        this.enableWaveform = Boolean(e.target.checked);
        this._markDirty();
      });

      document.getElementById('verilab-inline-title')?.addEventListener('input', (e) => {
        this.projectMeta.title = e.target.value;
        this._markDirty();
      });

      document.getElementById('verilab-inline-desc')?.addEventListener('input', (e) => {
        this.projectMeta.description = e.target.value;
        this._markDirty();
      });

      // Editors with Tab key 2-space indent + gutter sync
      const bindEditor = (id, gutterId, side, arr, idx) => {
        const ed = document.getElementById(id);
        if (!ed) return;
        ed.addEventListener('focus', () => { this.lastFocusedSide = side; });
        ed.addEventListener('input', () => {
          if (arr[idx]) arr[idx].content = ed.value;
          this._syncGutter(id, gutterId);
          this._markDirty();
        });
        ed.addEventListener('scroll', () => {
          const g = document.getElementById(gutterId);
          if (g) g.scrollTop = ed.scrollTop;
        });
        ed.addEventListener('keydown', (e) => {
          if (e.key === 'Tab') {
            e.preventDefault();
            const start = ed.selectionStart;
            const end = ed.selectionEnd;
            ed.value = ed.value.substring(0, start) + '  ' + ed.value.substring(end);
            ed.selectionStart = ed.selectionEnd = start + 2;
            if (arr[idx]) arr[idx].content = ed.value;
            this._syncGutter(id, gutterId);
            this._markDirty();
          }
        });
      };
      bindEditor('tb-editor', 'tb-gutter', 'tb', this.tbFiles, this.activeTbIdx);
      bindEditor('dut-editor', 'dut-gutter', 'dut', this.dutFiles, this.activeDutIdx);

      // File tabs: switch, double-click rename, close
      this._container.querySelectorAll('.verilab-file-tab').forEach((tab) => {
        tab.addEventListener('click', (e) => {
          const closeEl = e.target.closest && e.target.closest('.verilab-tab-close');
          if (closeEl) {
            e.stopPropagation();
            this._removeFile(closeEl.getAttribute('data-del-side'), parseInt(closeEl.getAttribute('data-del-idx'), 10));
            return;
          }
          const side = tab.getAttribute('data-side');
          const idx = parseInt(tab.getAttribute('data-idx'), 10);
          if (side === 'tb') { this.activeTbIdx = idx; this.lastFocusedSide = 'tb'; }
          else { this.activeDutIdx = idx; this.lastFocusedSide = 'dut'; }
          this.render();
        });
        tab.addEventListener('dblclick', () => {
          const side = tab.getAttribute('data-side');
          const idx = parseInt(tab.getAttribute('data-idx'), 10);
          this._renameFile(side, idx);
        });
      });

      document.getElementById('tb-add-btn')?.addEventListener('click', () => this._addNewFile('tb'));
      document.getElementById('dut-add-btn')?.addEventListener('click', () => this._addNewFile('dut'));
      document.getElementById('tb-rename-btn')?.addEventListener('click', () => this._renameFile('tb', this.activeTbIdx));
      document.getElementById('dut-rename-btn')?.addEventListener('click', () => this._renameFile('dut', this.activeDutIdx));

      document.getElementById('tb-upload-input')?.addEventListener('change', (e) => {
        this._handleUpload('tb', e.target.files);
        e.target.value = '';
      });
      document.getElementById('dut-upload-input')?.addEventListener('change', (e) => {
        this._handleUpload('dut', e.target.files);
        e.target.value = '';
      });

      document.getElementById('tb-copy-btn')?.addEventListener('click', () => this._copySide('tb'));
      document.getElementById('dut-copy-btn')?.addEventListener('click', () => this._copySide('dut'));

      // Toolbar actions
      document.getElementById('verilab-run-btn')?.addEventListener('click', () => this.runSimulation());
      document.getElementById('verilab-stop-btn')?.addEventListener('click', () => this.stopSimulation());
      document.getElementById('verilab-save-btn')?.addEventListener('click', () => this.handleSaveClick());
      document.getElementById('verilab-share-btn')?.addEventListener('click', () => this.openShareModal());
      document.getElementById('verilab-fork-btn')?.addEventListener('click', () => this.forkProject());
      document.getElementById('verilab-banner-fork-btn')?.addEventListener('click', () => this.forkProject());
      document.getElementById('verilab-projects-btn')?.addEventListener('click', () => this.openProjectsDrawer('mine'));
      document.getElementById('verilab-zip-btn')?.addEventListener('click', () => this.downloadZip());

      // Bottom drawer tabs (Log | Share + Log sub-tabs)
      this._container.querySelectorAll('[data-bottom-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.bottomTab = btn.getAttribute('data-bottom-tab') || 'log';
          this.render();
          if (this.bottomTab === 'share') {
            const codeInp = document.getElementById('share-code-input');
            if (codeInp && !codeInp.value) codeInp.value = randomShortCode();
            if (codeInp && codeInp.value) this._checkCodeAvailability(codeInp.value);
          }
        });
      });

      this._container.querySelectorAll('[data-log-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.bottomTab = 'log';
          this.logTab = btn.getAttribute('data-log-tab') || 'all';
          this.render();
        });
      });

      document.getElementById('verilab-clear-log-btn')?.addEventListener('click', () => {
        this.logs = [];
        this.compileLogs = [];
        this.simLogs = [];
        const b = document.getElementById('verilab-log-body');
        if (b) b.innerHTML = '';
      });

      // Waveform modal
      document.getElementById('verilab-open-wave-btn')?.addEventListener('click', () => this.openWaveformModal());
      document.getElementById('verilab-dl-vcd-btn')?.addEventListener('click', () => this._downloadVcd());
      document.getElementById('verilab-wave-close-btn')?.addEventListener('click', () => this.closeWaveformModal());
      document.getElementById('verilab-wave-backdrop')?.addEventListener('click', () => this.closeWaveformModal());
      document.getElementById('wave-zoom-in-btn')?.addEventListener('click', () => { this.waveZoom = Math.min(6, this.waveZoom * 1.4); this._renderWaveformCanvas(); });
      document.getElementById('wave-zoom-out-btn')?.addEventListener('click', () => { this.waveZoom = Math.max(0.4, this.waveZoom / 1.4); this._renderWaveformCanvas(); });
      document.getElementById('wave-zoom-fit-btn')?.addEventListener('click', () => {
        const scrollEl = document.getElementById('verilab-canvas-scroll');
        const endNs = (this.lastWaveData && this.lastWaveData.endTimeNs) || 40;
        const availW = Math.max(240, (scrollEl ? scrollEl.clientWidth : 720) - 80);
        this.waveZoom = Math.max(0.4, Math.min(6, availW / (Math.max(10, endNs) * 8)));
        this._renderWaveformCanvas();
      });
      document.getElementById('wave-dl-btn')?.addEventListener('click', () => this._downloadVcd());
      document.getElementById('verilab-wave-radix')?.addEventListener('change', (e) => {
        this.waveRadix = e.target.value;
        this._renderWaveformCanvas();
      });

      // Share Modal bindings
      this._bindShareModalEvents();
      this._bindProjectsDrawerEvents();

      // UVM modal
      document.getElementById('verilab-uvm-btn')?.addEventListener('click', () => this.openUvmModal());
      document.getElementById('verilab-uvm-close-btn')?.addEventListener('click', () => this.closeUvmModal());
      document.getElementById('verilab-uvm-backdrop')?.addEventListener('click', () => this.closeUvmModal());
      document.getElementById('verilab-uvm-search')?.addEventListener('input', (e) => this._renderUvmModalList(e.target.value));

      this._bindSplitters();

      if (!this._escBound) {
        this._escBound = true;
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            this.closeWaveformModal();
            this.closeUvmModal();
            this.closeShareModal();
            this.closeProjectsDrawer();
          }
        });
      }
    }

    _bindSplitters() {
      const hSplit = document.getElementById('verilab-h-splitter');
      const vSplit = document.getElementById('verilab-v-splitter');

      if (!this._splitterWindowBound) {
        this._splitterWindowBound = true;
        this._dragState = null;
        window.addEventListener('pointermove', (e) => {
          if (!this._dragState) return;
          if (this._dragState.mode === 'h') {
            const row = document.getElementById('verilab-editors-row');
            const tbPane = document.getElementById('verilab-tb-pane');
            if (!row || !tbPane) return;
            const rect = row.getBoundingClientRect();
            if (!rect.width) return;
            const pct = Math.min(75, Math.max(25, ((e.clientX - rect.left) / rect.width) * 100));
            this.tbWidthPct = Math.round(pct * 10) / 10;
            tbPane.style.width = `${this.tbWidthPct}%`;
          } else if (this._dragState.mode === 'v') {
            const logPane = document.getElementById('verilab-log-pane');
            if (!logPane) return;
            const nextH = Math.min(480, Math.max(120, this._dragState.startH - (e.clientY - this._dragState.startY)));
            this.logHeightPx = Math.round(nextH);
            logPane.style.height = `${this.logHeightPx}px`;
          } else if (this._dragState.mode === 'wave') {
            const canvas = document.getElementById('verilab-wave-canvas');
            if (!canvas || !this.lastWaveData) return;
            const rect = canvas.getBoundingClientRect();
            const pxPer = 8 * this.waveZoom;
            const maxNs = this.lastWaveData.endTimeNs || 10;
            this.waveCursorNs = Math.max(0, Math.min(maxNs, Math.round((e.clientX - rect.left - 16) / pxPer)));
            this._renderWaveformCanvas();
          }
        });
        window.addEventListener('pointerup', () => {
          if (!this._dragState) return;
          document.getElementById('verilab-h-splitter')?.classList.remove('dragging');
          document.getElementById('verilab-v-splitter')?.classList.remove('dragging');
          this._dragState = null;
        });
      }

      if (hSplit) {
        hSplit.addEventListener('pointerdown', (e) => {
          this._dragState = { mode: 'h' };
          hSplit.classList.add('dragging');
          hSplit.setPointerCapture && hSplit.setPointerCapture(e.pointerId);
        });
      }
      if (vSplit) {
        vSplit.addEventListener('pointerdown', (e) => {
          const logPane = document.getElementById('verilab-log-pane');
          if (!logPane) return;
          this._dragState = { mode: 'v', startY: e.clientY, startH: logPane.getBoundingClientRect().height };
          vSplit.classList.add('dragging');
          vSplit.setPointerCapture && vSplit.setPointerCapture(e.pointerId);
        });
      }
    }

    _addNewFile(side) {
      const ext = this.mode === 'vhdl' ? '.vhd' : (this.mode === 'verilog' ? '.v' : '.sv');
      const defaultName = side === 'tb' ? `tb_extra_${this.tbFiles.length + 1}${ext}` : `rtl_extra_${this.dutFiles.length + 1}${ext}`;
      const rawName = window.prompt(`New ${side === 'tb' ? 'Testbench' : 'Design'} file (.sv, .v, .svh, .vh, .vhd):`, defaultName);
      if (!rawName) return;
      const cleanName = rawName.trim().replace(/[^a-zA-Z0-9_.-]/g, '');
      if (!/\.(v|vh|sv|svh|pkg|vhd|vhdl)$/i.test(cleanName)) {
        window.dash?.showToast?.('Allowed extensions: .sv, .v, .svh, .vh, .pkg, .vhd', 'error');
        return;
      }
      if ([...this.tbFiles, ...this.dutFiles].some((f) => f.name.toLowerCase() === cleanName.toLowerCase())) {
        window.dash?.showToast?.(`File "${cleanName}" already exists.`, 'error');
        return;
      }
      const modBase = cleanName.replace(/\.[^.]+$/, '');
      const skeleton = /\.vhdl?$/i.test(cleanName)
        ? `library ieee;\nuse ieee.std_logic_1164.all;\n\nentity ${modBase} is\nend entity;\n`
        : (/\.(svh|vh)$/i.test(cleanName)
          ? `// Header ${cleanName}\n`
          : `module ${modBase};\nendmodule\n`);
      if (side === 'tb') {
        this.tbFiles.push({ name: cleanName, content: skeleton });
        this.activeTbIdx = this.tbFiles.length - 1;
      } else {
        this.dutFiles.push({ name: cleanName, content: skeleton });
        this.activeDutIdx = this.dutFiles.length - 1;
      }
      this._markDirty();
      this.render();
    }

    _renameFile(side, idx) {
      const arr = side === 'tb' ? this.tbFiles : this.dutFiles;
      const f = arr[idx];
      if (!f) return;
      const nextRaw = window.prompt('Rename file (.sv, .v, .svh, .vh, .vhd):', f.name);
      if (!nextRaw) return;
      const clean = nextRaw.trim().replace(/[^a-zA-Z0-9_.-]/g, '');
      if (!/\.(v|vh|sv|svh|pkg|vhd|vhdl)$/i.test(clean)) {
        window.dash?.showToast?.('Invalid HDL file extension.', 'error');
        return;
      }
      if (clean !== f.name && [...this.tbFiles, ...this.dutFiles].some((x) => x.name.toLowerCase() === clean.toLowerCase())) {
        window.dash?.showToast?.(`A file named "${clean}" already exists.`, 'error');
        return;
      }
      f.name = clean;
      this._markDirty();
      this.render();
    }

    _removeFile(side, idx) {
      const arr = side === 'tb' ? this.tbFiles : this.dutFiles;
      if (arr.length <= 1) return;
      arr.splice(idx, 1);
      if (side === 'tb') this.activeTbIdx = Math.max(0, Math.min(this.activeTbIdx, arr.length - 1));
      else this.activeDutIdx = Math.max(0, Math.min(this.activeDutIdx, arr.length - 1));
      this._markDirty();
      this.render();
    }

    async _handleUpload(side, fileList) {
      if (!fileList || !fileList.length) return;
      let added = 0;
      for (const file of Array.from(fileList)) {
        if (!/\.(v|vh|sv|svh|pkg|vhd|vhdl)$/i.test(file.name)) {
          this._appendLog('err', `[Upload Rejected] "${file.name}" is not a valid HDL/header extension.`);
          continue;
        }
        if (file.size > 512 * 1024) {
          this._appendLog('err', `[Upload Rejected] "${file.name}" exceeds 512 KB.`);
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
        this._markDirty();
        this._appendLog('info', `[Upload] Loaded ${added} file(s) into ${side === 'tb' ? 'Testbench' : 'Design'}.`);
        this.render();
      }
    }

    _copySide(side) {
      const file = side === 'dut' ? this.dutFiles[this.activeDutIdx] : this.tbFiles[this.activeTbIdx];
      if (!file) return;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(file.content || '');
        window.dash?.showToast?.(`Copied ${file.name}!`, 'success');
      }
    }

    _saveLocalDraft(notify = false) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          mode: this.mode,
          simulator: this.simulator,
          compileOptions: this.compileOptions,
          runOptions: this.runOptions,
          enableWaveform: this.enableWaveform,
          presetId: this.presetId,
          tbFiles: this.tbFiles,
          dutFiles: this.dutFiles,
          tbWidthPct: this.tbWidthPct,
          logHeightPx: this.logHeightPx,
          projectMeta: this.projectMeta
        }));
        if (notify) {
          window.dash?.showToast?.('Saved draft to local browser storage.', 'success');
        }
      } catch {
        if (notify) window.dash?.showToast?.('Could not write to browser storage.', 'error');
      }
    }

    downloadZip() {
      const entries = [
        ...this.dutFiles.map((f) => ({ name: `design/${f.name}`, content: f.content })),
        ...this.tbFiles.map((f) => ({ name: `testbench/${f.name}`, content: f.content })),
        {
          name: 'verilab.json',
          content: JSON.stringify({
            title: this.projectMeta.title,
            uniqueCode: this.projectMeta.uniqueCode || null,
            language: this.mode,
            simulator: this.simulator,
            compileOptions: this.compileOptions,
            runOptions: this.runOptions
          }, null, 2)
        }
      ];
      const blob = buildZipBlob(entries);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const slug = (this.projectMeta.uniqueCode || this.projectMeta.title || 'verilab-project')
        .toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'verilab-project';
      a.href = url;
      a.download = `${slug}.zip`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      window.dash?.showToast?.(`Downloaded ${slug}.zip`, 'success');
    }

    async handleSaveClick() {
      this._saveLocalDraft(false);
      // If updating an existing owned cloud project OR unlisted_edit collaborator, save immediately; else open Save & Share modal to set name/unique_code/access
      if (this.projectMeta.id && this.projectMeta.uniqueCode) {
        await this._persistToSupabase({
          title: this.projectMeta.title,
          description: this.projectMeta.description,
          uniqueCode: this.projectMeta.uniqueCode,
          accessLevel: this.projectMeta.accessLevel,
          allowedEmails: this.projectMeta.allowedEmails
        }, false);
      } else {
        this.openShareModal();
      }
    }

    forkProject() {
      const oldTitle = this.projectMeta.title || 'Project';
      this.projectMeta = {
        ...this._defaultProjectMeta(),
        title: oldTitle.endsWith('(Fork)') ? oldTitle : `${oldTitle} (Fork)`,
        description: this.projectMeta.description || '',
        uniqueCode: randomShortCode(),
        accessLevel: 'private'
      };
      this.unsavedChanges = true;
      if (window.location.hash !== '#verilab') window.location.hash = '#verilab';
      this.render();
      this.openShareModal();
      window.dash?.showToast?.('Forked into a new editable copy! Choose a code and Save.', 'info');
    }

    openShareModal() {
      this.bottomTab = 'share';
      this.render();
      const titleEl = document.getElementById('share-title-input');
      const codeInput = document.getElementById('share-code-input');
      if (codeInput && !codeInput.value) codeInput.value = randomShortCode();
      if (codeInput && codeInput.value) this._checkCodeAvailability(codeInput.value);
      if (titleEl) titleEl.focus();
    }

    closeShareModal() {
      // Bottom Share tab stays non-modal; switching back to Log closes Share panel
      if (this.bottomTab === 'share') {
        this.bottomTab = 'log';
        this.render();
      }
    }

    _bindShareModalEvents() {
      document.getElementById('verilab-share-close-btn')?.addEventListener('click', () => this.closeShareModal());
      document.getElementById('verilab-share-backdrop')?.addEventListener('click', () => this.closeShareModal());

      document.getElementById('share-access-select')?.addEventListener('change', (e) => {
        const wrap = document.getElementById('share-emails-wrap');
        if (wrap) wrap.style.display = e.target.value === 'restricted' ? 'flex' : 'none';
      });

      document.getElementById('share-gen-code-btn')?.addEventListener('click', () => {
        const codeInput = document.getElementById('share-code-input');
        if (codeInput) {
          codeInput.value = randomShortCode();
          this._checkCodeAvailability(codeInput.value);
        }
      });

      document.getElementById('share-code-input')?.addEventListener('input', (e) => {
        const raw = e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, '');
        e.target.value = raw;
        clearTimeout(this._codeCheckTimer);
        this._codeCheckTimer = setTimeout(() => this._checkCodeAvailability(raw), 320);
      });

      document.getElementById('share-copy-url-btn')?.addEventListener('click', () => {
        const inp = document.getElementById('share-url-readonly');
        if (inp && inp.value && navigator.clipboard) {
          navigator.clipboard.writeText(inp.value);
          window.dash?.showToast?.('Share link copied!', 'success');
        }
      });

      document.getElementById('share-local-save-btn')?.addEventListener('click', () => {
        this._saveLocalDraft(true);
        this.unsavedChanges = false;
        this.render();
      });

      document.getElementById('share-cloud-save-btn')?.addEventListener('click', async () => {
        const title = document.getElementById('share-title-input')?.value?.trim() || 'Untitled Playground';
        const uniqueCode = document.getElementById('share-code-input')?.value?.trim().toLowerCase() || '';
        const accessLevel = document.getElementById('share-access-select')?.value || 'private';
        const emailsRaw = document.getElementById('share-emails-input')?.value || '';
        const allowedEmails = emailsRaw.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
        const description = document.getElementById('share-desc-input')?.value || '';
        await this._persistToSupabase({ title, description, uniqueCode, accessLevel, allowedEmails }, true);
      });
    }

    async _checkCodeAvailability(code) {
      const stEl = document.getElementById('share-code-status');
      const linkBox = document.getElementById('share-link-box');
      const urlReadonly = document.getElementById('share-url-readonly');
      if (!stEl) return;

      const clean = String(code || '').trim().toLowerCase();
      if (!clean || clean.length < 3 || !/^[a-z0-9][a-z0-9_-]{2,47}$/.test(clean)) {
        stEl.className = 'verilab-code-status err';
        stEl.textContent = 'Use 3–48 lowercase letters, digits, hyphens, or underscores.';
        return;
      }
      if (this.projectMeta.uniqueCode && clean === this.projectMeta.uniqueCode.toLowerCase()) {
        stEl.className = 'verilab-code-status ok';
        stEl.textContent = 'Current project code';
        if (linkBox && urlReadonly) {
          linkBox.style.display = 'flex';
          urlReadonly.value = this._buildShareUrl(clean);
        }
        return;
      }
      const localConflict = this._findLocalProjectByCode(clean);
      const sb = this._getSb();
      if (!sb) {
        if (localConflict) {
          stEl.className = 'verilab-code-status err';
          stEl.textContent = `✕ "${clean}" is already used locally, try another`;
        } else {
          stEl.className = 'verilab-code-status ok';
          stEl.textContent = `✓ "${clean}" is available locally`;
        }
        return;
      }
      stEl.className = 'verilab-code-status';
      stEl.textContent = 'Checking code availability...';
      try {
        const { data, error } = await sb.rpc('check_verilab_code_available', { p_code: clean });
        if (error) {
          if (localConflict) {
            stEl.className = 'verilab-code-status err';
            stEl.textContent = `✕ "${clean}" is already used locally, try another`;
          } else {
            stEl.className = 'verilab-code-status ok';
            stEl.textContent = `✓ "${clean}" is available`;
          }
          return;
        }
        if (data === true && !localConflict) {
          stEl.className = 'verilab-code-status ok';
          stEl.textContent = `✓ "${clean}" is available`;
          if (linkBox && urlReadonly) {
            linkBox.style.display = 'flex';
            urlReadonly.value = this._buildShareUrl(clean);
          }
        } else {
          stEl.className = 'verilab-code-status err';
          stEl.textContent = `✕ "${clean}" is already in use, try another`;
        }
      } catch {
        stEl.className = localConflict ? 'verilab-code-status err' : 'verilab-code-status ok';
        stEl.textContent = localConflict ? `✕ "${clean}" is already used locally` : `✓ "${clean}" is available locally`;
      }
    }

    async _persistToSupabase(fields, fromModal) {
      const fb = document.getElementById('share-save-feedback');
      const setFb = (type, msg) => {
        if (fb) { fb.className = `verilab-share-feedback ${type}`; fb.textContent = msg; }
        else if (type === 'err') window.dash?.showToast?.(msg, 'error');
        else window.dash?.showToast?.(msg, 'success');
      };

      const cleanCode = String(fields.uniqueCode || '').trim().toLowerCase();
      if (!/^[a-z0-9][a-z0-9_-]{2,47}$/.test(cleanCode)) {
        setFb('err', 'Unique code must be 3–48 characters ([a-z0-9_-]).');
        return;
      }

      const filesPayload = [
        ...this.tbFiles.map((f) => ({ name: f.name, content: f.content, role: 'testbench' })),
        ...this.dutFiles.map((f) => ({ name: f.name, content: f.content, role: 'design' }))
      ];
      const configPayload = {
        language: this.mode,
        simulator: this.simulator,
        compileOptions: this.compileOptions,
        runOptions: this.runOptions,
        enableWaveform: this.enableWaveform
      };

      const finishLocalSave = (noticeMsg) => {
        const localSaved = this._saveLocalProjectRecord({
          id: (this.projectMeta.id && String(this.projectMeta.id).startsWith('local_')) ? this.projectMeta.id : `local_${cleanCode}`,
          unique_code: cleanCode,
          title: fields.title,
          description: fields.description || '',
          files: filesPayload,
          config: configPayload,
          access_level: fields.accessLevel || 'private',
          allowed_emails: fields.allowedEmails || [],
          is_local: true,
        });
        this.projectMeta = {
          id: localSaved.id,
          ownerId: null,
          uniqueCode: localSaved.unique_code,
          title: localSaved.title,
          description: localSaved.description || '',
          accessLevel: localSaved.access_level,
          allowedEmails: localSaved.allowed_emails || [],
          canEdit: true,
          isOwner: true,
          isRemote: false,
        };
        this.unsavedChanges = false;
        this._saveLocalDraft(false);
        window.location.hash = `#verilab?code=${encodeURIComponent(localSaved.unique_code)}`;
        setFb('ok', noticeMsg || `Saved "${localSaved.title}" (${localSaved.unique_code}) to My Projects!`);
        window.dash?.showToast?.(`Saved "${localSaved.title}" to My Projects!`, 'success');
        if (!fromModal) this.render();
      };

      const sb = this._getSb();
      if (!sb) {
        finishLocalSave(`Saved "${fields.title}" locally in My Projects.`);
        return;
      }

      // Collaborator saving an unlisted_edit link
      if (this.projectMeta.isRemote && !this.projectMeta.isOwner && this.projectMeta.accessLevel === 'unlisted_edit') {
        const { data, error } = await sb.rpc('save_verilab_shared_edit', {
          p_code: this.projectMeta.uniqueCode,
          p_title: fields.title,
          p_description: fields.description,
          p_files: filesPayload,
          p_config: configPayload
        });
        if (error || !data || data.status !== 'ok') {
          setFb('err', (error && error.message) || 'Could not save collaborator edits.');
          return;
        }
        this.projectMeta.title = fields.title;
        this.projectMeta.description = fields.description;
        this.unsavedChanges = false;
        setFb('ok', 'Collaborator updates saved to cloud!');
        if (!fromModal) window.dash?.showToast?.('Saved updates to shared project!', 'success');
        this.render();
        return;
      }

      const user = await this._getAuthUser();
      if (!user) {
        finishLocalSave(`Saved "${fields.title}" locally in My Projects (sign in for cloud sync).`);
        return;
      }

      const row = {
        owner_id: user.id,
        unique_code: cleanCode,
        title: fields.title,
        description: fields.description || '',
        files: filesPayload,
        config: configPayload,
        access_level: fields.accessLevel || 'private',
        allowed_emails: fields.allowedEmails || []
      };

      let saved;
      const isCloudOwned = Boolean(this.projectMeta.id && this.projectMeta.isOwner && !String(this.projectMeta.id).startsWith('local_'));
      if (isCloudOwned) {
        const { data, error } = await sb.from('verilab_projects').update(row).eq('id', this.projectMeta.id).select().single();
        if (error) {
          if (/permission denied|does not exist|row-level security/i.test(error.message || '')) {
            finishLocalSave(`Saved "${fields.title}" locally in My Projects.`);
            return;
          }
          setFb('err', error.message || 'Failed to update project.');
          return;
        }
        saved = data;
      } else {
        const { data, error } = await sb.from('verilab_projects').insert(row).select().single();
        if (error) {
          if (/duplicate/i.test(error.message || '')) {
            setFb('err', `Unique code "${cleanCode}" is already taken.`);
            return;
          }
          if (/permission denied|does not exist|row-level security/i.test(error.message || '')) {
            finishLocalSave(`Saved "${fields.title}" locally in My Projects.`);
            return;
          }
          finishLocalSave(`Saved "${fields.title}" locally in My Projects.`);
          return;
        }
        saved = data;
      }

      this._saveLocalProjectRecord({ ...saved, is_local: false });
      this.projectMeta = {
        id: saved.id,
        ownerId: saved.owner_id,
        uniqueCode: saved.unique_code,
        title: saved.title,
        description: saved.description || '',
        accessLevel: saved.access_level,
        allowedEmails: saved.allowed_emails || [],
        canEdit: true,
        isOwner: true,
        isRemote: false
      };
      this.unsavedChanges = false;
      this._saveLocalDraft(false);
      window.location.hash = `#verilab?code=${encodeURIComponent(saved.unique_code)}`;
      setFb('ok', `Saved! Share link ready for "${saved.unique_code}".`);
      window.dash?.showToast?.(`Project "${saved.title}" saved to cloud!`, 'success');
      if (!fromModal) this.render();
      else {
        const urlEl = document.getElementById('share-url-readonly');
        const boxEl = document.getElementById('share-link-box');
        if (urlEl && boxEl) { urlEl.value = this._buildShareUrl(saved.unique_code); boxEl.style.display = 'flex'; }
      }
    }

    async openProjectsDrawer(tab = 'mine') {
      this._projectsCache.tab = tab;
      document.getElementById('verilab-projects-backdrop')?.classList.add('open');
      await this._fetchProjectsList();
    }

    closeProjectsDrawer() {
      document.getElementById('verilab-projects-backdrop')?.classList.remove('open');
    }

    _bindProjectsDrawerEvents() {
      document.getElementById('verilab-projects-close-btn')?.addEventListener('click', () => this.closeProjectsDrawer());
      document.getElementById('verilab-projects-backdrop')?.addEventListener('click', () => this.closeProjectsDrawer());
      document.getElementById('proj-tab-mine')?.addEventListener('click', () => this.openProjectsDrawer('mine'));
      document.getElementById('proj-tab-public')?.addEventListener('click', () => this.openProjectsDrawer('public'));
      document.getElementById('verilab-proj-search')?.addEventListener('input', () => this._renderProjectsGrid());
    }

    async _fetchProjectsList() {
      const grid = document.getElementById('verilab-projects-grid');
      if (grid) grid.innerHTML = '<div style="padding:20px;color:var(--text-muted);font-size:0.85rem">Loading projects...</div>';

      const sb = this._getSb();
      if (this._projectsCache.tab === 'mine') {
        const localItems = this._getLocalProjects();
        let cloudItems = [];
        let cloudErr = '';
        if (sb) {
          const user = await this._getAuthUser();
          if (user) {
            const { data, error } = await sb.from('verilab_projects').select('*').eq('owner_id', user.id).order('updated_at', { ascending: false });
            cloudItems = data || [];
            cloudErr = error ? error.message : '';
          }
        }
        const merged = new Map();
        for (const p of cloudItems) merged.set(String(p.unique_code || p.id).toLowerCase(), p);
        for (const p of localItems) {
          const k = String(p.unique_code || p.id).toLowerCase();
          if (!merged.has(k)) merged.set(k, p);
        }
        this._projectsCache.items = Array.from(merged.values());
        this._projectsCache.error = this._projectsCache.items.length ? '' : cloudErr;
      } else {
        if (!sb) {
          this._projectsCache.items = [];
          this._projectsCache.error = 'Supabase client not initialized.';
        } else {
          const { data, error } = await sb.from('verilab_projects').select('*').eq('access_level', 'public_view').order('updated_at', { ascending: false }).limit(40);
          this._projectsCache.items = data || [];
          this._projectsCache.error = error ? error.message : '';
        }
      }
      this._renderProjectsGrid();
    }

    _renderProjectsGrid() {
      const grid = document.getElementById('verilab-projects-grid');
      if (!grid) return;
      if (this._projectsCache.error) {
        grid.innerHTML = `<div style="grid-column:1/-1;padding:18px;color:var(--text-muted);font-size:0.85rem">${this._esc(this._projectsCache.error)}</div>`;
        return;
      }
      const q = (document.getElementById('verilab-proj-search')?.value || '').trim().toLowerCase();
      const filtered = (this._projectsCache.items || []).filter((p) =>
        !q || (p.title || '').toLowerCase().includes(q) || (p.unique_code || '').toLowerCase().includes(q)
      );
      if (!filtered.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;padding:18px;color:var(--text-muted);font-size:0.85rem">No matching projects yet.</div>';
        return;
      }

      grid.innerHTML = filtered.map((p) => `
        <div class="verilab-uvm-item">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <strong style="font-size:0.9rem;color:var(--text-primary)">${this._esc(p.title)}</strong>
            <span class="verilab-code-pill">${this._esc(p.unique_code)}</span>
          </div>
          <div style="font-size:0.74rem;color:var(--text-muted)">
            ${this._esc(ACCESS_LABELS[p.access_level] || p.access_level)} · ${this._esc((p.config && p.config.language) || 'sv').toUpperCase()}
          </div>
          ${p.description ? `<p style="font-size:0.78rem;color:var(--text-secondary);margin:0">${this._esc(p.description)}</p>` : ''}
          <div style="display:flex;gap:8px;margin-top:auto">
            <button type="button" class="verilab-mini-btn" data-proj-open="${this._esc(p.unique_code)}" style="border-color:#2563EB;color:#2563EB">Open</button>
            <button type="button" class="verilab-mini-btn" data-proj-link="${this._esc(p.unique_code)}">Copy Link</button>
            ${this._projectsCache.tab === 'mine' ? `<button type="button" class="verilab-mini-btn" data-proj-del="${this._esc(p.id)}" style="color:#DC2626">Delete</button>` : ''}
          </div>
        </div>
      `).join('');

      grid.querySelectorAll('[data-proj-open]').forEach((b) => {
        b.addEventListener('click', () => {
          const code = b.getAttribute('data-proj-open');
          this.closeProjectsDrawer();
          window.location.hash = `#verilab?code=${encodeURIComponent(code)}`;
          this.loadProjectByCode(code);
        });
      });
      grid.querySelectorAll('[data-proj-link]').forEach((b) => {
        b.addEventListener('click', () => {
          const url = this._buildShareUrl(b.getAttribute('data-proj-link'));
          if (navigator.clipboard) {
            navigator.clipboard.writeText(url);
            window.dash?.showToast?.('Link copied!', 'success');
          }
        });
      });
      grid.querySelectorAll('[data-proj-del]').forEach((b) => {
        b.addEventListener('click', async () => {
          const id = b.getAttribute('data-proj-del');
          if (!window.confirm('Delete this saved VeriLab project permanently?')) return;
          this._deleteLocalProjectRecord(id);
          if (!String(id).startsWith('local_')) {
            const sb = this._getSb();
            if (sb) {
              const { error } = await sb.from('verilab_projects').delete().eq('id', id);
              if (error && !/permission denied|does not exist/i.test(error.message || '')) {
                window.dash?.showToast?.(error.message, 'error');
                return;
              }
            }
          }
          window.dash?.showToast?.('Project deleted.', 'info');
          this._fetchProjectsList();
        });
      });
    }

    _parseVcdText(vcdText, topModuleFallback) {
      const lines = String(vcdText || '').split(/\r?\n/);
      let timescaleDiv = 1;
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
            const width = parseInt(parts[2], 10) || 1;
            const sym = parts[3];
            const rawName = parts[4] || 'sig';
            if (scopes[0] === 'uvm_pkg') continue;
            const fullName = scopes.length ? `${scopes.join('.')}.${rawName}` : rawName;
            if (sym && !symMap.has(sym)) {
              const sig = { name: fullName, width, events: [] };
              symMap.set(sym, sig);
              orderedSigs.push(sig);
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
          const sig = symMap.get(sp[1]);
          if (sig) {
            const cleanBin = (sp[0] || '0').replace(/[^01]/g, '0') || '0';
            const num = parseInt(cleanBin, 2) || 0;
            const hex = `0x${num.toString(16).toUpperCase().padStart(Math.ceil(sig.width / 4), '0')}`;
            const last = sig.events[sig.events.length - 1];
            if (last && last[0] === curRawTime) last[1] = hex;
            else sig.events.push([curRawTime, hex]);
          }
        } else {
          const sig = symMap.get(line.slice(1).trim());
          if (sig) {
            const sv = line[0] === '1' ? '1' : '0';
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
        topModule: topModuleFallback || 'testbench',
        endTimeNs: Math.max(maxTimeNs, 10),
        signals: finalSigs,
        vcdText
      };
    }

    async runSimulation() {
      if (this.running) return;
      this.stopSimulation(false);
      this._saveLocalDraft(false);

      const files = [
        ...this.dutFiles.map((f) => ({ name: f.name, content: f.content, role: 'design' })),
        ...this.tbFiles.map((f) => ({ name: f.name, content: f.content, role: 'testbench' }))
      ];

      this.logs = [];
      this.compileLogs = [];
      this.simLogs = [];
      this.lastWaveData = null;
      this.bottomTab = 'log';

      const simApiUrl = this._getSimApiUrl();
      if (!simApiUrl || typeof fetch !== 'function') {
        this.simStatus = 'offline';
        this._appendLog('err', 'Simulation endpoint is not reachable from this host yet. Start local runner ("npm run verilab:server") or configure VWJ_CONFIG.SIM_API_URL.');
        this._updateRunButtons();
        return;
      }

      this.running = true;
      this.simStatus = 'compiling';
      this._appendLog('info', `Compiling ${files.length} file(s) (${this._modeLabel(this.mode)})...`, 'compile');
      this._updateRunButtons();

      try {
        this._runAbort = new AbortController();
        const postJob = () => fetch(simApiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: this._runAbort.signal,
          body: JSON.stringify({
            files,
            language: this.mode,
            simulator: this.simulator,
            compileOptions: this.compileOptions,
            runOptions: this.runOptions,
            enableWaveform: this.enableWaveform
          })
        });

        let res = null;
        try {
          res = await postJob();
        } catch (firstErr) {
          if (firstErr && firstErr.name === 'AbortError') throw firstErr;
          // Silent retry once after 900ms in case of container wake-up or transient hiccup
          await new Promise((r) => setTimeout(r, 900));
          res = await postJob();
        }
        if (res && (res.status === 502 || res.status === 503 || res.status === 504)) {
          await new Promise((r) => setTimeout(r, 900));
          res = await postJob();
        }

        const data = await res.json().catch(() => null);
        if (!this.running) return;
        this.running = false;
        this._runAbort = null;

        if (!res.ok || !data) {
          this.simStatus = 'compile_error';
          const errText = (data && (data.compileLog || data.error)) || `Backend HTTP ${res.status}`;
          this._appendLog('err', errText, 'compile');
          this.logTab = 'compile';
          this.render();
          window.dash?.showToast?.('Compilation / request failed — see Compile Log.', 'error');
          return;
        }

        this.simStatus = data.status || (data.ok ? 'success' : 'compile_error');
        if (data.compileLog) {
          data.compileLog.split(/\r?\n/).filter((l) => l.trim()).forEach((line) => {
            const tp = /^%Error|\berror:/i.test(line) ? 'err' : (/^%Warning|\bwarning:/i.test(line) ? 'warn' : 'info');
            this._appendLog(tp, line, 'compile');
          });
        }
        if (data.simLog) {
          data.simLog.split(/\r?\n/).filter((l) => l.trim()).forEach((line) => {
            const isSummaryZero = /UVM Report Summary/i.test(line) && /UVM_ERROR\s*:\s*0\b.*UVM_FATAL\s*:\s*0\b/.test(line);
            const tp = isSummaryZero
              ? 'pass'
              : (/^%Error|\bUVM_ERROR\b|\bUVM_FATAL\b/i.test(line) ? 'err' : (/^%Warning|\bUVM_WARNING\b/i.test(line) ? 'warn' : 'info'));
            this._appendLog(tp, line, 'sim');
          });
        }

        const vcdStr = data.vcd || data.vcdText || '';
        const waveData = vcdStr ? this._parseVcdText(vcdStr, data.topModule) : null;
        this.lastWaveData = (waveData && waveData.signals.length) ? waveData : null;
        if (this.lastWaveData) this.waveCursorNs = Math.min(25, this.lastWaveData.endTimeNs || 0);

        if (data.status === 'compile_error') {
          this.logTab = 'compile';
          this.render();
          window.dash?.showToast?.('Compile Error — inspect file & line numbers in Log.', 'error');
          return;
        }

        if (data.status === 'timeout') {
          this._appendLog('err', 'Execution terminated by server timeout guard.', 'sim');
          this.render();
          window.dash?.showToast?.('Simulation timed out.', 'error');
          return;
        }

        if (data.status === 'runtime_error') {
          this.render();
          window.dash?.showToast?.('Simulation finished with runtime errors.', 'error');
          return;
        }

        this._appendLog('pass', `[${data.simulatorUsed || 'EDA'}] Simulation passed (${this.lastWaveData ? `${this.lastWaveData.endTimeNs}ns, ${this.lastWaveData.signals.length} signals` : 'no VCD'}).`, 'sim');
        this.render();
        if (this.enableWaveform && this.lastWaveData) this.openWaveformModal();
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        this.running = false;
        this._runAbort = null;
        this.simStatus = 'offline';
        this.backendHealth.online = false;
        this._appendLog('err', `Simulation server temporarily unreachable (${simApiUrl}). Automatic retry failed — please try again.`);
        this.render();
        window.dash?.showToast?.('Could not reach simulation server.', 'error');
      }
    }

    stopSimulation(logStop = true) {
      if (this._runAbort) {
        try { this._runAbort.abort(); } catch {}
        this._runAbort = null;
      }
      if (this.running) {
        this.running = false;
        this.simStatus = 'idle';
        this._updateRunButtons();
        if (logStop) this._appendLog('warn', 'Simulation aborted by user.');
      }
    }

    _updateRunButtons() {
      const runBtn = document.getElementById('verilab-run-btn');
      const stopBtn = document.getElementById('verilab-stop-btn');
      const waveBtn = document.getElementById('verilab-open-wave-btn');
      const vcdBtn = document.getElementById('verilab-dl-vcd-btn');
      const pill = document.getElementById('verilab-status-pill');
      if (runBtn) {
        runBtn.disabled = this.running;
        runBtn.innerHTML = this.running ? '<span class="verilab-spin"></span> Running' : '&#9654; Run';
      }
      if (stopBtn) stopBtn.disabled = !this.running;
      if (waveBtn) waveBtn.disabled = !this.lastWaveData;
      if (vcdBtn) vcdBtn.disabled = !this.lastWaveData;
      if (pill) {
        const meta = STATUS_META[this.simStatus] || STATUS_META.idle;
        if (!meta.label) {
          pill.style.display = 'none';
          pill.textContent = '';
        } else {
          pill.style.display = 'inline-flex';
          pill.className = `verilab-status-badge ${meta.cls}`;
          pill.textContent = '';
          if (meta.cls === 'busy') {
            const sp = document.createElement('span');
            sp.className = 'verilab-spin';
            pill.appendChild(sp);
          }
          pill.appendChild(document.createTextNode(meta.label));
        }
      }
    }

    _downloadVcd() {
      if (!this.lastWaveData) return;
      const blob = new Blob([this.lastWaveData.vcdText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.lastWaveData.topModule || 'wave'}.vcd`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    openWaveformModal() {
      if (!this.lastWaveData) return;
      document.getElementById('verilab-wave-backdrop')?.classList.add('open');
      this._renderWaveformCanvas();
    }

    closeWaveformModal() {
      document.getElementById('verilab-wave-backdrop')?.classList.remove('open');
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
        canvas.addEventListener('pointerdown', (e) => {
          this._dragState = { mode: 'wave' };
          const rect = canvas.getBoundingClientRect();
          const pxPer = 8 * this.waveZoom;
          const maxNs = (this.lastWaveData && this.lastWaveData.endTimeNs) || 10;
          this.waveCursorNs = Math.max(0, Math.min(maxNs, Math.round((e.clientX - rect.left - 16) / pxPer)));
          this._renderWaveformCanvas();
        });
      }
    }

    openUvmModal() {
      document.getElementById('verilab-uvm-backdrop')?.classList.add('open');
      this._renderUvmModalList('');
    }

    closeUvmModal() {
      document.getElementById('verilab-uvm-backdrop')?.classList.remove('open');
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
            this._markDirty();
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
