/**
 * VerifyWithJay - Interactive GTKWave / Verdi Style Waveform Engine
 * Simulates cycle-accurate digital signals: CLK, VALID, READY, DATA[31:0], and SVA Assertions.
 * Supports manual signal toggles, transaction triggering, protocol violation injection,
 * and mouse hover cursor tracking with Verdi-style timestamp annotations.
 */

class WaveformVisualizer {
  constructor(canvasId, containerId) {
    this.canvas = document.getElementById(canvasId);
    this.container = document.getElementById(containerId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Simulation timing state
    this.timeScale = 10; // 10 ns per clock period
    this.currentCycle = 0;
    this.running = true;
    this.stepInterval = null;
    this.clockSpeedMs = 600; // ms per half cycle in run mode

    // Signals configuration
    this.signals = [
      { name: 'CLK', type: 'clk', color: '#E09F3E', height: 28, y: 0 },
      { name: 'VALID', type: 'logic', color: '#38BDF8', height: 28, y: 0 },
      { name: 'READY', type: 'logic', color: '#34D399', height: 28, y: 0 },
      { name: 'DATA[31:0]', type: 'bus', color: '#F472B6', height: 32, y: 0 },
      { name: 'SVA: data_stable', type: 'sva', color: '#A78BFA', height: 24, y: 0 }
    ];

    // Historical cycle buffer
    this.maxCycles = 16;
    this.history = [];

    // Current logical signal values
    this.state = {
      clk: 0,
      valid: 0,
      ready: 0,
      data: 0x00000000,
      svaStatus: 'PASS', // 'PASS' | 'FAIL' | 'IDLE'
      svaMessage: 'property p_data_stable: waiting for transaction'
    };

    // Transaction generator queue
    this.transactionQueue = [];
    this.violationPending = false;

    // Hover cursor tracking
    this.hoverX = null;
    this.hoverTimeNs = null;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Generate initial waveform history
    this.bootstrapHistory();

    // Setup mouse cursor tracking on canvas
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      this.hoverX = (e.clientX - rect.left) * scaleX;
      this.calculateHoverTime();
      this.draw();
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.hoverX = null;
      this.hoverTimeNs = null;
      this.draw();
    });

    // Start simulation loop
    this.startSimulation();
  }

  resize() {
    if (!this.container) return;
    const rect = this.container.getBoundingClientRect();
    this.width = this.canvas.width = rect.width || 560;
    this.height = this.canvas.height = 240;

    // Position signals along Y axis
    let currentY = 32; // Top header ruler margin
    this.signals.forEach(sig => {
      sig.y = currentY;
      currentY += sig.height + 14;
    });

    this.draw();
  }

  bootstrapHistory() {
    // Generate an initial 12-cycle clean waveform showing a successful handshake
    this.history = [];
    const samplePackets = [
      { v: 0, r: 0, d: '0x0000_0000', sva: 'IDLE' },
      { v: 1, r: 0, d: '0xA001_55AA', sva: 'ACTIVE' },
      { v: 1, r: 0, d: '0xA001_55AA', sva: 'WAIT_READY' },
      { v: 1, r: 1, d: '0xA001_55AA', sva: 'HANDSHAKE' }, // Valid & Ready -> Transfer!
      { v: 0, r: 1, d: '0x0000_0000', sva: 'IDLE' },
      { v: 0, r: 0, d: '0x0000_0000', sva: 'IDLE' },
      { v: 1, r: 1, d: '0xDEAD_BEEF', sva: 'HANDSHAKE' },
      { v: 0, r: 0, d: '0x0000_0000', sva: 'IDLE' }
    ];

    samplePackets.forEach((p, idx) => {
      this.history.push({
        cycle: idx,
        clk: 0,
        valid: p.v,
        ready: p.r,
        data: p.d,
        sva: p.sva,
        handshake: (p.v === 1 && p.r === 1)
      });
    });
    this.currentCycle = samplePackets.length;
  }

  startSimulation() {
    if (this.stepInterval) clearInterval(this.stepInterval);
    this.stepInterval = setInterval(() => {
      if (this.running) {
        this.stepCycle();
      }
    }, this.clockSpeedMs);
  }

  toggleRun() {
    this.running = !this.running;
    return this.running;
  }

  reset() {
    this.bootstrapHistory();
    this.transactionQueue = [];
    this.violationPending = false;
    this.state.valid = 0;
    this.state.ready = 0;
    this.state.data = '0x0000_0000';
    this.state.svaStatus = 'IDLE';
    this.state.svaMessage = 'Waveform reset to cycle 0';
    this.updateStatusUI();
    this.draw();
  }

  stepCycle() {
    this.currentCycle++;

    // Process transaction queue or random realistic bus traffic
    if (this.transactionQueue.length > 0) {
      const nextTx = this.transactionQueue.shift();
      this.state.valid = nextTx.valid;
      this.state.ready = nextTx.ready;
      this.state.data = nextTx.data;
    } else {
      // Normal background simulation
      if (this.violationPending) {
        // INJECT BUG: Mutate DATA while VALID is active and READY is low!
        this.state.valid = 1;
        this.state.ready = 0;
        this.state.data = '0xBAD0_CAFE'; // Mutated without handshake!
        this.violationPending = false;
      }
    }

    // Check SystemVerilog Assertion:
    // "Once VALID is asserted, DATA must remain stable until READY is asserted"
    // property p_valid_data_stable; @(posedge clk) valid && !ready |=> $stable(data);
    let svaOutcome = 'IDLE';
    const prevEntry = this.history[this.history.length - 1];

    if (prevEntry && prevEntry.valid === 1 && prevEntry.ready === 0) {
      if (this.state.valid === 0) {
        // Protocol violation: VALID dropped without READY!
        svaOutcome = 'FAIL_VALID_DROPPED';
        this.state.svaStatus = 'FAIL';
        this.state.svaMessage = `[ERROR @ ${this.currentCycle * 10}ns] SVA VIOLATION: VALID dropped before READY handshake!`;
      } else if (prevEntry.data !== this.state.data && this.state.valid === 1) {
        // Protocol violation: DATA mutated while waiting for READY!
        svaOutcome = 'FAIL_DATA_MUTATED';
        this.state.svaStatus = 'FAIL';
        this.state.svaMessage = `[ERROR @ ${this.currentCycle * 10}ns] SVA VIOLATION: DATA changed from ${prevEntry.data} to ${this.state.data} without READY!`;
      } else {
        svaOutcome = (this.state.ready === 1) ? 'HANDSHAKE' : 'WAIT_READY';
        this.state.svaStatus = (this.state.ready === 1) ? 'PASS' : 'ACTIVE';
        this.state.svaMessage = (this.state.ready === 1)
          ? `[PASS @ ${this.currentCycle * 10}ns] Handshake completed successfully.`
          : `[CHECK @ ${this.currentCycle * 10}ns] DATA stable while awaiting READY.`;
      }
    } else if (this.state.valid === 1 && this.state.ready === 1) {
      svaOutcome = 'HANDSHAKE';
      this.state.svaStatus = 'PASS';
      this.state.svaMessage = `[PASS @ ${this.currentCycle * 10}ns] Zero-wait state handshake consumed.`;
    } else if (this.state.valid === 1) {
      svaOutcome = 'ACTIVE';
      this.state.svaStatus = 'ACTIVE';
      this.state.svaMessage = `[CYCLE ${this.currentCycle * 10}ns] VALID asserted with payload ${this.state.data}`;
    } else {
      this.state.svaStatus = 'IDLE';
      this.state.svaMessage = `[CYCLE ${this.currentCycle * 10}ns] Bus idle (VALID=0, READY=${this.state.ready})`;
    }

    // Push into history ring buffer
    this.history.push({
      cycle: this.currentCycle,
      valid: this.state.valid,
      ready: this.state.ready,
      data: this.state.data,
      sva: svaOutcome,
      handshake: (this.state.valid === 1 && this.state.ready === 1)
    });

    if (this.history.length > this.maxCycles) {
      this.history.shift();
    }

    this.updateStatusUI();
    this.draw();

    // Trigger subtle sound if available
    if (window.soundFX && svaOutcome === 'HANDSHAKE') {
      window.soundFX.playHandshake();
    } else if (window.soundFX && svaOutcome.startsWith('FAIL')) {
      window.soundFX.playAssertionFail();
    }
  }

  triggerTransaction() {
    const payloads = ['0x8000_1234', '0xCAFE_BABE', '0x55AA_FF00', '0xDEAD_C0DE', '0x1000_F00D'];
    const selectedPayload = payloads[Math.floor(Math.random() * payloads.length)];

    // Queue 3 cycles: Cycle 1: VALID=1, READY=0. Cycle 2: VALID=1, READY=1 (handshake). Cycle 3: VALID=0, READY=0
    this.transactionQueue = [
      { valid: 1, ready: 0, data: selectedPayload },
      { valid: 1, ready: 1, data: selectedPayload },
      { valid: 0, ready: 0, data: '0x0000_0000' }
    ];

    if (!this.running) {
      this.stepCycle();
    }
  }

  injectProtocolViolation() {
    // Stage a violation where DATA changes abruptly while VALID is high and READY is low
    const badPayload = '0xILLEGAL_DAT';
    this.transactionQueue = [
      { valid: 1, ready: 0, data: '0x1111_2222' },
      { valid: 1, ready: 0, data: badPayload }, // Violation!
      { valid: 1, ready: 1, data: badPayload },
      { valid: 0, ready: 0, data: '0x0000_0000' }
    ];

    if (!this.running) {
      this.stepCycle();
    }
  }

  toggleValid() {
    this.state.valid = this.state.valid ? 0 : 1;
    if (this.state.valid && this.state.data === '0x0000_0000') {
      this.state.data = '0xBEEF_0001';
    } else if (!this.state.valid) {
      this.state.data = '0x0000_0000';
    }
    this.stepCycle();
  }

  toggleReady() {
    this.state.ready = this.state.ready ? 0 : 1;
    this.stepCycle();
  }

  calculateHoverTime() {
    if (this.hoverX === null) return;
    const labelWidth = 110;
    if (this.hoverX < labelWidth) {
      this.hoverTimeNs = null;
      return;
    }
    const waveAreaWidth = this.width - labelWidth - 20;
    const cycleWidth = waveAreaWidth / this.maxCycles;
    const relX = this.hoverX - labelWidth;
    const cycleFloat = relX / cycleWidth;
    const earliestCycle = this.history.length > 0 ? this.history[0].cycle : 0;
    this.hoverTimeNs = ((earliestCycle + cycleFloat) * 10).toFixed(1);
  }

  updateStatusUI() {
    const badge = document.getElementById('sva-status-badge');
    const msg = document.getElementById('sva-status-msg');
    const cycleCount = document.getElementById('waveform-cycle-counter');

    if (cycleCount) {
      cycleCount.textContent = `${this.currentCycle * 10} ns (Cycle #${this.currentCycle})`;
    }

    if (badge) {
      if (this.state.svaStatus === 'PASS') {
        badge.className = 'px-2 py-0.5 text-xs font-mono rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 shadow-sm shadow-emerald-950/40';
        badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> SVA: PASS';
      } else if (this.state.svaStatus === 'FAIL') {
        badge.className = 'px-2 py-0.5 text-xs font-mono rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center gap-1.5 shadow-sm shadow-rose-950/40 animate-pulse';
        badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span> SVA: FAIL';
      } else if (this.state.svaStatus === 'ACTIVE') {
        badge.className = 'px-2 py-0.5 text-xs font-mono rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1.5';
        badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> SVA: CHECKING';
      } else {
        badge.className = 'px-2 py-0.5 text-xs font-mono rounded bg-slate-800 text-slate-400 border border-slate-700 flex items-center gap-1.5';
        badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span> SVA: IDLE';
      }
    }

    if (msg) {
      msg.textContent = this.state.svaMessage;
      if (this.state.svaStatus === 'FAIL') {
        msg.className = 'text-xs font-mono text-rose-300 font-medium truncate';
      } else if (this.state.svaStatus === 'PASS') {
        msg.className = 'text-xs font-mono text-emerald-300 truncate';
      } else {
        msg.className = 'text-xs font-mono text-slate-400 truncate';
      }
    }
  }

  draw() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    const labelWidth = 110;
    const rightMargin = 16;
    const waveAreaWidth = w - labelWidth - rightMargin;
    const cycleWidth = waveAreaWidth / this.maxCycles;

    // 1. Draw Verdi Scope Grid & Background
    ctx.fillStyle = '#0B0F17';
    ctx.fillRect(0, 0, w, h);

    // Sidebar divider
    ctx.fillStyle = '#0D131E';
    ctx.fillRect(0, 0, labelWidth, h);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.moveTo(labelWidth, 0);
    ctx.lineTo(labelWidth, h);
    ctx.stroke();

    // 2. Draw Top Time Ruler (0ns, 10ns, 20ns, 30ns...)
    this.drawTimeRuler(ctx, labelWidth, cycleWidth);

    // 3. Draw Vertical Clock Edge Grid Lines
    this.drawClockGrid(ctx, labelWidth, cycleWidth, h);

    // 4. Render Signal Waveforms
    this.renderSignals(ctx, labelWidth, cycleWidth);

    // 5. Draw Handshake Highlight markers (vertical green column where valid & ready)
    this.drawHandshakeHighlights(ctx, labelWidth, cycleWidth, h);

    // 6. Draw Hover Cursor Tracker Line & Tooltip
    if (this.hoverX !== null && this.hoverX >= labelWidth) {
      this.drawHoverCursor(ctx, labelWidth, cycleWidth, h);
    }
  }

  drawTimeRuler(ctx, labelWidth, cycleWidth) {
    ctx.save();
    ctx.fillStyle = '#0A0D14';
    ctx.fillRect(labelWidth, 0, this.width - labelWidth, 22);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.moveTo(labelWidth, 22);
    ctx.lineTo(this.width, 22);
    ctx.stroke();

    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
    ctx.textAlign = 'center';

    const startCycle = this.history.length > 0 ? this.history[0].cycle : 0;
    for (let i = 0; i < this.maxCycles; i++) {
      const x = labelWidth + i * cycleWidth;
      const cycleNum = startCycle + i;
      const timeVal = cycleNum * 10;

      // Small tick mark
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.beginPath();
      ctx.moveTo(x, 14);
      ctx.lineTo(x, 22);
      ctx.stroke();

      ctx.fillText(`${timeVal}ns`, x + cycleWidth / 2, 12);
    }
    ctx.restore();
  }

  drawClockGrid(ctx, labelWidth, cycleWidth, h) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.setLineDash([2, 4]);

    for (let i = 0; i <= this.maxCycles; i++) {
      const x = labelWidth + i * cycleWidth;
      ctx.beginPath();
      ctx.moveTo(x, 22);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawHandshakeHighlights(ctx, labelWidth, cycleWidth, h) {
    ctx.save();
    this.history.forEach((entry, idx) => {
      const x = labelWidth + idx * cycleWidth;
      if (entry.handshake) {
        // Glowing vertical emerald banner indicating valid transfer
        ctx.fillStyle = 'rgba(52, 211, 153, 0.08)';
        ctx.fillRect(x, 22, cycleWidth, h - 22);

        // Handshake label
        ctx.fillStyle = '#34D399';
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HANDSHAKE', x + cycleWidth / 2, h - 4);
      } else if (entry.sva && entry.sva.startsWith('FAIL')) {
        // Red violation zone
        ctx.fillStyle = 'rgba(244, 63, 94, 0.12)';
        ctx.fillRect(x, 22, cycleWidth, h - 22);

        ctx.fillStyle = '#F43F5E';
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SVA FAIL', x + cycleWidth / 2, h - 4);
      }
    });
    ctx.restore();
  }

  renderSignals(ctx, labelWidth, cycleWidth) {
    this.signals.forEach(sig => {
      // 1. Draw Signal Name Badge in Sidebar
      ctx.save();
      ctx.fillStyle = sig.color;
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(sig.name, 12, sig.y + 16);

      // Signal baseline indicator
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.beginPath();
      ctx.moveTo(labelWidth, sig.y + sig.height);
      ctx.lineTo(this.width, sig.y + sig.height);
      ctx.stroke();
      ctx.restore();

      // 2. Draw Waveform across cycles
      const baseY = sig.y + sig.height - 4;
      const highY = sig.y + 4;

      if (sig.type === 'clk') {
        this.renderClkWave(ctx, labelWidth, cycleWidth, baseY, highY, sig.color);
      } else if (sig.type === 'logic') {
        this.renderLogicWave(ctx, labelWidth, cycleWidth, baseY, highY, sig.name.toLowerCase(), sig.color);
      } else if (sig.type === 'bus') {
        this.renderBusWave(ctx, labelWidth, cycleWidth, baseY, highY, sig.color);
      } else if (sig.type === 'sva') {
        this.renderSvaTrace(ctx, labelWidth, cycleWidth, baseY, highY, sig.color);
      }
    });
  }

  renderClkWave(ctx, labelWidth, cycleWidth, baseY, highY, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.shadowColor = color;
    ctx.shadowBlur = 4;
    ctx.beginPath();

    for (let i = 0; i < this.maxCycles; i++) {
      const x0 = labelWidth + i * cycleWidth;
      const xMid = x0 + cycleWidth / 2;
      const x1 = x0 + cycleWidth;

      // Posedge at x0
      ctx.moveTo(x0, baseY);
      ctx.lineTo(x0, highY);
      ctx.lineTo(xMid, highY);
      // Negedge at xMid
      ctx.lineTo(xMid, baseY);
      ctx.lineTo(x1, baseY);

      // Draw posedge arrow marker ↑
      ctx.fillStyle = 'rgba(224, 159, 62, 0.5)';
      ctx.beginPath();
      ctx.moveTo(x0 - 2, highY + 6);
      ctx.lineTo(x0, highY);
      ctx.lineTo(x0 + 2, highY + 6);
      ctx.fill();
    }
    ctx.stroke();
    ctx.restore();
  }

  renderLogicWave(ctx, labelWidth, cycleWidth, baseY, highY, signalKey, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.shadowColor = color;
    ctx.shadowBlur = 5;

    ctx.beginPath();
    let currentY = baseY;

    for (let i = 0; i < this.maxCycles; i++) {
      const x0 = labelWidth + i * cycleWidth;
      const x1 = x0 + cycleWidth;
      const entry = this.history[i];
      const val = entry ? entry[signalKey] : 0;
      const targetY = val === 1 ? highY : baseY;

      if (i === 0) {
        ctx.moveTo(x0, targetY);
      } else if (targetY !== currentY) {
        // Transition edge
        ctx.lineTo(x0, targetY);
      }

      ctx.lineTo(x1, targetY);
      currentY = targetY;
    }
    ctx.stroke();
    ctx.restore();
  }

  renderBusWave(ctx, labelWidth, cycleWidth, baseY, highY, color) {
    ctx.save();
    const midY = (baseY + highY) / 2;
    const delta = 4; // Crossover bevel width

    for (let i = 0; i < this.maxCycles; i++) {
      const x0 = labelWidth + i * cycleWidth;
      const x1 = x0 + cycleWidth;
      const entry = this.history[i];
      const dataVal = entry ? entry.data : '0x0000_0000';
      const isIdle = (dataVal === '0x0000_0000');

      if (isIdle) {
        // Inactive / zero state: single line in middle or baseline
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x0, midY);
        ctx.lineTo(x1, midY);
        ctx.stroke();

        ctx.fillStyle = 'rgba(148, 163, 184, 0.3)';
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('0', x0 + cycleWidth / 2, midY - 2);
      } else {
        // Active multi-bit bus: diamond crossover polygon
        ctx.fillStyle = 'rgba(244, 114, 182, 0.08)';
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        ctx.moveTo(x0 + delta, highY);
        ctx.lineTo(x1 - delta, highY);
        ctx.lineTo(x1, midY);
        ctx.lineTo(x1 - delta, baseY);
        ctx.lineTo(x0 + delta, baseY);
        ctx.lineTo(x0, midY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Data payload label inside bus
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        // Shorten hex if narrow
        const displayVal = cycleWidth < 45 ? dataVal.slice(0, 6) : dataVal;
        ctx.fillText(displayVal, x0 + cycleWidth / 2, midY + 3);
      }
    }
    ctx.restore();
  }

  renderSvaTrace(ctx, labelWidth, cycleWidth, baseY, highY, color) {
    ctx.save();
    const midY = (baseY + highY) / 2;

    this.history.forEach((entry, i) => {
      const x0 = labelWidth + i * cycleWidth;
      const cx = x0 + cycleWidth / 2;

      if (entry.sva === 'HANDSHAKE') {
        // Emerald checkmark badge
        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.arc(cx, midY, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#064E3B';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('✓', cx, midY + 3);
      } else if (entry.sva && entry.sva.startsWith('FAIL')) {
        // Red X error badge
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(cx, midY, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('✕', cx, midY + 3);
      } else if (entry.sva === 'ACTIVE' || entry.sva === 'WAIT_READY') {
        // Amber circle
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, midY, 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
    ctx.restore();
  }

  drawHoverCursor(ctx, labelWidth, cycleWidth, h) {
    ctx.save();
    const x = this.hoverX;

    // Vertical dashed marker line (Verdi cursor)
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Hover tooltip flag at top
    if (this.hoverTimeNs !== null) {
      const text = `@ ${this.hoverTimeNs} ns`;
      ctx.font = '9px "JetBrains Mono", monospace';
      const textMetrics = ctx.measureText(text);
      const tipW = textMetrics.width + 12;
      const tipX = Math.min(x + 4, this.width - tipW - 4);

      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 1;
      ctx.fillRect(tipX, 4, tipW, 16);
      ctx.strokeRect(tipX, 4, tipW, 16);

      ctx.fillStyle = '#FBBF24';
      ctx.textAlign = 'left';
      ctx.fillText(text, tipX + 6, 15);
    }
    ctx.restore();
  }
}

window.WaveformVisualizer = WaveformVisualizer;
