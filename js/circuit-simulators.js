/**
 * VerifyWithJay — Interactive Digital Electronics Circuit Simulators
 * Enhanced graphics, wave animations, truth tables, and real-time logic simulation
 */

(function () {
  'use strict';

  // ============================================
  // CORE SIMULATOR ENGINE
  // ============================================

  class CircuitSimulator {
    constructor(containerId, options = {}) {
      this.container = document.getElementById(containerId);
      if (!this.container) return;

      this.options = {
        width: options.width || 800,
        height: options.height || 400,
        gridSize: options.gridSize || 24,
        showGrid: options.showGrid !== false,
        theme: options.theme || 'auto',
        ...options
      };

      this.gates = [];
      this.wires = [];
      this.inputs = {};
      this.outputs = {};
      this.selectedGate = null;
      this.dragging = false;
      this.dragOffset = { x: 0, y: 0 };

      this.canvas = null;
      this.ctx = null;
      this.animationId = null;
      this.lastTime = 0;

      this._init();
    }

    _init() {
      this._createCanvas();
      this._setupEventListeners();
      this._createDefaultCircuit();
      this._startAnimationLoop();
    }

    _createCanvas() {
      this.canvas = document.createElement('canvas');
      this.canvas.width = this.options.width;
      this.canvas.height = this.options.height;
      this.canvas.style.width = '100%';
      this.canvas.style.height = 'auto';
      this.canvas.style.display = 'block';
      this.canvas.style.background = '#F8FAFC';
      this.canvas.style.border = '1px solid var(--border)';
      this.canvas.style.borderRadius = 'var(--r-md)';
      this.ctx = this.canvas.getContext('2d');

      // Handle dark theme
      const updateTheme = () => {
        const isDark = document.body.classList.contains('dark-theme');
        this.canvas.style.background = isDark ? '#0F172A' : '#F8FAFC';
        this.options.theme = isDark ? 'dark' : 'light';
      };
      updateTheme();

      // Watch for theme changes
      const observer = new MutationObserver(updateTheme);
      observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

      this.container.innerHTML = '';
      this.container.appendChild(this.canvas);
    }

    _setupEventListeners() {
      this.canvas.addEventListener('mousedown', (e) => this._onMouseDown(e));
      this.canvas.addEventListener('mousemove', (e) => this._onMouseMove(e));
      this.canvas.addEventListener('mouseup', (e) => this._onMouseUp(e));
      this.canvas.addEventListener('click', (e) => this._onClick(e));
      this.canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); this._onRightClick(e); });

      window.addEventListener('resize', () => this._resize());
    }

    _resize() {
      const rect = this.container.getBoundingClientRect();
      this.canvas.width = rect.width;
      this.canvas.height = this.options.height;
    }

    _createDefaultCircuit() {
      // Create a simple half adder by default
      this.addGate('xor', 100, 100, 'XOR1', { inputs: ['A', 'B'], outputs: ['Sum'] });
      this.addGate('and', 100, 200, 'AND1', { inputs: ['A', 'B'], outputs: ['Carry'] });
      this.addInput('A', 20, 100);
      this.addInput('B', 20, 200);
      this.addOutput('Sum', 300, 100);
      this.addOutput('Carry', 300, 200);

      // Connect wires
      this.connectWires('A', 'XOR1', 0);
      this.connectWires('A', 'AND1', 0);
      this.connectWires('B', 'XOR1', 1);
      this.connectWires('B', 'AND1', 1);
      this.connectWires('XOR1', 'Sum', 0);
      this.connectWires('AND1', 'Carry', 0);
    }

    addGate(type, x, y, id, config) {
      const gate = {
        id,
        type,
        x,
        y,
        width: 80,
        height: 60,
        config: {
          inputs: config.inputs || ['A', 'B'],
          outputs: config.outputs || ['Y'],
          ...config
        },
        inputValues: {},
        outputValues: {}
      };
      this.gates.push(gate);
      return gate;
    }

    addInput(id, x, y) {
      this.inputs[id] = {
        id,
        x,
        y,
        value: false,
        width: 40,
        height: 40
      };
      return this.inputs[id];
    }

    addOutput(id, x, y) {
      this.outputs[id] = {
        id,
        x,
        y,
        value: false,
        width: 40,
        height: 40
      };
      return this.outputs[id];
    }

    connectWires(fromId, toId, inputIndex = 0) {
      const from = this.inputs[fromId] || this.gates.find(g => g.id === fromId) || this.outputs[fromId];
      const to = this.gates.find(g => g.id === toId) || this.outputs[toId];

      if (!from || !to) return;

      this.wires.push({
        from: { id: fromId, x: from.x + (from.width || 0), y: from.y + (from.height || 40) / 2 },
        to: { id: toId, x: to.x, y: to.y + (to.config?.inputs ? to.config.inputs[inputIndex] * 20 + 10 : 20) },
        fromId,
        toId,
        inputIndex
      });
    }

    _onMouseDown(e) {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Check if clicking on a gate
      for (const gate of this.gates) {
        if (x >= gate.x && x <= gate.x + gate.width &&
            y >= gate.y && y <= gate.y + gate.height) {
          this.selectedGate = gate;
          this.dragging = true;
          this.dragOffset.x = x - gate.x;
          this.dragOffset.y = y - gate.y;
          return;
        }
      }

      // Check if clicking on an input
      for (const [id, input] of Object.entries(this.inputs)) {
        if (x >= input.x && x <= input.x + input.width &&
            y >= input.y && y <= input.y + input.height) {
          input.value = !input.value;
          this._propagate();
          return;
        }
      }
    }

    _onMouseMove(e) {
      if (!this.dragging || !this.selectedGate) return;

      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      this.selectedGate.x = x - this.dragOffset.x;
      this.selectedGate.y = y - this.dragOffset.y;

      // Update connected wires
      this._updateWiresForGate(this.selectedGate);
    }

    _onMouseUp(e) {
      this.dragging = false;
      this.selectedGate = null;
    }

    _onClick(e) {
      // Click handling for future use
    }

    _onRightClick(e) {
      // Context menu for future use
    }

    _updateWiresForGate(gate) {
      for (const wire of this.wires) {
        if (wire.fromId === gate.id) {
          wire.from.x = gate.x + gate.width;
          wire.from.y = gate.y + gate.height / 2;
        }
        if (wire.toId === gate.id) {
          wire.to.x = gate.x;
          wire.to.y = gate.y + gate.height / 2;
        }
      }
    }

    _propagate() {
      // Simple logic propagation
      for (const gate of this.gates) {
        const inputs = gate.config.inputs.map((_, i) => {
          const wire = this.wires.find(w => w.toId === gate.id && w.inputIndex === i);
          if (wire) {
            const source = this.inputs[wire.fromId] || this.gates.find(g => g.id === wire.fromId);
            return source ? source.value : false;
          }
          return false;
        });

        switch (gate.type) {
          case 'and':
            gate.outputValues = { out: inputs.every(v => v) };
            break;
          case 'or':
            gate.outputValues = { out: inputs.some(v => v) };
            break;
          case 'xor':
            gate.outputValues = { out: inputs[0] !== inputs[1] };
            break;
          case 'not':
            gate.outputValues = { out: !inputs[0] };
            break;
          case 'nand':
            gate.outputValues = { out: !inputs.every(v => v) };
            break;
          case 'nor':
            gate.outputValues = { out: !inputs.some(v => v) };
            break;
        }

        // Update connected outputs
        for (const wire of this.wires) {
          if (wire.fromId === gate.id) {
            const output = this.outputs[wire.toId];
            if (output) {
              output.value = gate.outputValues.out;
            }
          }
        }
      }

      this._render();
    }

    _startAnimationLoop() {
      const animate = (time) => {
        this._render();
        this.animationId = requestAnimationFrame(animate);
      };
      this.animationId = requestAnimationFrame(animate);
    }

    _render() {
      if (!this.ctx) return;

      const { width, height } = this.canvas;
      const isDark = document.body.classList.contains('dark-theme');

      // Clear
      this.ctx.clearRect(0, 0, width, height);

      // Draw grid
      if (this.options.showGrid) {
        this._drawGrid(width, height, isDark);
      }

      // Draw wires
      this._drawWires(isDark);

      // Draw gates
      this._drawGates(isDark);

      // Draw inputs
      this._drawInputs(isDark);

      // Draw outputs
      this._drawOutputs(isDark);
    }

    _drawGrid(width, height, isDark) {
      const gridSize = this.options.gridSize;
      this.ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(37,99,235,0.05)';
      this.ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += gridSize) {
        this.ctx.beginPath();
        this.ctx.moveTo(x, 0);
        this.ctx.lineTo(x, height);
        this.ctx.stroke();
      }
      for (let y = 0; y <= height; y += gridSize) {
        this.ctx.beginPath();
        this.ctx.moveTo(0, y);
        this.ctx.lineTo(width, y);
        this.ctx.stroke();
      }
    }

    _drawWires(isDark) {
      this.ctx.strokeStyle = isDark ? '#60A5FA' : '#2563EB';
      this.ctx.lineWidth = 2;
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';

      for (const wire of this.wires) {
        this.ctx.beginPath();
        this.ctx.moveTo(wire.from.x, wire.from.y);
        // Draw with a nice curve
        const midX = (wire.from.x + wire.to.x) / 2;
        this.ctx.bezierCurveTo(
          midX, wire.from.y,
          midX, wire.to.y,
          wire.to.x, wire.to.y
        );
        this.ctx.stroke();

        // Draw signal flow indicator
        const progress = (Date.now() % 2000) / 2000;
        const indicatorX = wire.from.x + (wire.to.x - wire.from.x) * progress;
        const indicatorY = wire.from.y + (wire.to.y - wire.from.y) * progress;

        this.ctx.fillStyle = isDark ? '#60A5FA' : '#2563EB';
        this.ctx.beginPath();
        this.ctx.arc(indicatorX, indicatorY, 4, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }

    _drawGates(isDark) {
      for (const gate of this.gates) {
        // Gate body
        this.ctx.fillStyle = isDark ? '#1A2230' : '#FFFFFF';
        this.ctx.strokeStyle = isDark ? '#38BDF8' : '#2563EB';
        this.ctx.lineWidth = 2;

        this.ctx.beginPath();
        this._drawGateShape(gate);
        this.ctx.fill();
        this.ctx.stroke();

        // Gate label
        this.ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
        this.ctx.font = '600 11px "JetBrains Mono", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(gate.type.toUpperCase(), gate.x + gate.width / 2, gate.y + gate.height / 2 + 4);

        // Gate ID
        this.ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
        this.ctx.font = '500 9px "JetBrains Mono", monospace';
        this.ctx.fillText(gate.id, gate.x + gate.width / 2, gate.y + gate.height - 6);

        // Input/output indicators
        const inputCount = gate.config.inputs.length;
        for (let i = 0; i < inputCount; i++) {
          const y = gate.y + (i + 1) * gate.height / (inputCount + 1);
          const value = gate.inputValues[gate.config.inputs[i]] || false;

          // Input circle
          this.ctx.fillStyle = value
            ? (isDark ? '#22C55E' : '#059669')
            : (isDark ? '#EF4444' : '#DC2626');
          this.ctx.beginPath();
          this.ctx.arc(gate.x - 6, y, 5, 0, Math.PI * 2);
          this.ctx.fill();

          // Input label
          this.ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
          this.ctx.font = '500 9px "JetBrains Mono", monospace';
          this.ctx.textAlign = 'right';
          this.ctx.fillText(gate.config.inputs[i], gate.x - 12, y + 3);
        }

        // Output indicator
        const outY = gate.y + gate.height / 2;
        const outValue = gate.outputValues.out || false;

        this.ctx.fillStyle = outValue
          ? (isDark ? '#22C55E' : '#059669')
          : (isDark ? '#EF4444' : '#DC2626');
        this.ctx.beginPath();
        this.ctx.arc(gate.x + gate.width + 6, outY, 5, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
        this.ctx.font = '500 9px "JetBrains Mono", monospace';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('OUT', gate.x + gate.width + 14, outY + 3);
      }
    }

    _drawGateShape(gate) {
      const { x, y, width, height } = gate;

      switch (gate.type) {
        case 'and':
          this.ctx.moveTo(x, y);
          this.ctx.lineTo(x + width * 0.6, y);
          this.ctx.bezierCurveTo(x + width, y, x + width, y + height, x + width * 0.6, y + height);
          this.ctx.lineTo(x, y + height);
          break;
        case 'or':
          this.ctx.moveTo(x + width * 0.4, y);
          this.ctx.bezierCurveTo(x + width, y, x + width, y + height / 2, x + width * 0.4, y + height / 2);
          this.ctx.bezierCurveTo(x + width, y + height / 2, x + width, y + height, x + width * 0.4, y + height);
          this.ctx.lineTo(x, y + height);
          this.ctx.bezierCurveTo(x + width * 0.2, y + height, x + width * 0.2, y + height / 2, x + width * 0.4, y + height / 2);
          this.ctx.bezierCurveTo(x + width * 0.2, y, x + width * 0.4, y, x + width * 0.4, y);
          break;
        case 'xor':
          this.ctx.moveTo(x + width * 0.2, y);
          this.ctx.lineTo(x + width * 0.6, y);
          this.ctx.bezierCurveTo(x + width, y, x + width, y + height, x + width * 0.6, y + height);
          this.ctx.lineTo(x + width * 0.2, y + height);
          // Extra arc for XOR
          this.ctx.moveTo(x + width * 0.1, y + height * 0.15);
          this.ctx.lineTo(x + width * 0.5, y + height * 0.15);
          this.ctx.moveTo(x + width * 0.1, y + height * 0.85);
          this.ctx.lineTo(x + width * 0.5, y + height * 0.85);
          break;
        case 'not':
          this.ctx.moveTo(x, y);
          this.ctx.lineTo(x + width * 0.7, y);
          this.ctx.lineTo(x + width * 0.7, y + height);
          this.ctx.lineTo(x, y + height);
          // Inversion bubble
          this.ctx.moveTo(x + width * 0.7, y + height / 2);
          this.ctx.arc(x + width * 0.8, y + height / 2, 6, 0, Math.PI * 2);
          break;
        case 'nand':
          this.ctx.moveTo(x, y);
          this.ctx.lineTo(x + width * 0.6, y);
          this.ctx.bezierCurveTo(x + width, y, x + width, y + height, x + width * 0.6, y + height);
          this.ctx.lineTo(x, y + height);
          // Inversion bubble
          this.ctx.moveTo(x + width * 0.6, y + height / 2);
          this.ctx.arc(x + width * 0.75, y + height / 2, 6, 0, Math.PI * 2);
          break;
        case 'nor':
          this.ctx.moveTo(x + width * 0.4, y);
          this.ctx.bezierCurveTo(x + width, y, x + width, y + height / 2, x + width * 0.4, y + height / 2);
          this.ctx.bezierCurveTo(x + width, y + height / 2, x + width, y + height, x + width * 0.4, y + height);
          this.ctx.lineTo(x, y + height);
          this.ctx.bezierCurveTo(x + width * 0.2, y + height, x + width * 0.2, y + height / 2, x + width * 0.4, y + height / 2);
          this.ctx.bezierCurveTo(x + width * 0.2, y, x + width * 0.4, y, x + width * 0.4, y);
          // Inversion bubble
          this.ctx.moveTo(x + width * 0.4, y + height / 2);
          this.ctx.arc(x + width * 0.55, y + height / 2, 6, 0, Math.PI * 2);
          break;
        default:
          this.ctx.rect(x, y, width, height);
      }
    }

    _drawInputs(isDark) {
      for (const [id, input] of Object.entries(this.inputs)) {
        // Input box
        this.ctx.fillStyle = input.value
          ? (isDark ? 'rgba(34, 197, 94, 0.2)' : 'rgba(5, 150, 105, 0.1)')
          : (isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(220, 38, 38, 0.05)');
        this.ctx.strokeStyle = input.value
          ? (isDark ? '#22C55E' : '#059669')
          : (isDark ? '#EF4444' : '#DC2626');
        this.ctx.lineWidth = 2;

        this.ctx.beginPath();
        this.ctx.roundRect(input.x, input.y, input.width, input.height, 8);
        this.ctx.fill();
        this.ctx.stroke();

        // Label
        this.ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
        this.ctx.font = '700 12px "JetBrains Mono", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(id, input.x + input.width / 2, input.y + 14);

        // Value
        this.ctx.fillStyle = input.value
          ? (isDark ? '#22C55E' : '#059669')
          : (isDark ? '#EF4444' : '#DC2626');
        this.ctx.font = '700 16px "JetBrains Mono", monospace';
        this.ctx.fillText(input.value ? '1' : '0', input.x + input.width / 2, input.y + 34);
      }
    }

    _drawOutputs(isDark) {
      for (const [id, output] of Object.entries(this.outputs)) {
        // Output box
        this.ctx.fillStyle = output.value
          ? (isDark ? 'rgba(34, 197, 94, 0.2)' : 'rgba(5, 150, 105, 0.1)')
          : (isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(220, 38, 38, 0.05)');
        this.ctx.strokeStyle = output.value
          ? (isDark ? '#22C55E' : '#059669')
          : (isDark ? '#EF4444' : '#DC2626');
        this.ctx.lineWidth = 2;

        this.ctx.beginPath();
        this.ctx.roundRect(output.x, output.y, output.width, output.height, 8);
        this.ctx.fill();
        this.ctx.stroke();

        // Label
        this.ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
        this.ctx.font = '700 12px "JetBrains Mono", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(id, output.x + output.width / 2, output.y + 14);

        // Value
        this.ctx.fillStyle = output.value
          ? (isDark ? '#22C55E' : '#059669')
          : (isDark ? '#EF4444' : '#DC2626');
        this.ctx.font = '700 16px "JetBrains Mono", monospace';
        this.ctx.fillText(output.value ? '1' : '0', output.x + output.width / 2, output.y + 34);
      }
    }

    destroy() {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
      }
    }
  }

  // ============================================
  // WAVEFORM SIMULATOR
  // ============================================

  class WaveformSimulator {
    constructor(containerId, options = {}) {
      this.container = document.getElementById(containerId);
      if (!this.container) return;

      this.signals = options.signals || [];
      this.timeScale = options.timeScale || 100; // ns per division
      this.duration = options.duration || 1000; // ns
      this.sampleRate = options.sampleRate || 1; // ns per sample

      this.canvas = null;
      this.ctx = null;
      this.animationId = null;
      this.currentTime = 0;

      this._init();
    }

    _init() {
      this.canvas = document.createElement('canvas');
      this.canvas.width = this.container.clientWidth || 800;
      this.canvas.height = 300;
      this.canvas.style.width = '100%';
      this.canvas.style.height = 'auto';
      this.canvas.style.display = 'block';
      this.ctx = this.canvas.getContext('2d');

      this.container.innerHTML = '';
      this.container.appendChild(this.canvas);

      this._generateSignals();
      this._startAnimation();
    }

    _generateSignals() {
      // Generate realistic digital signals
      const numSamples = this.duration / this.sampleRate;
      this.signalData = this.signals.map((signal, i) => {
        const data = [];
        let value = signal.initial || 0;
        let lastChange = 0;

        for (let t = 0; t < numSamples; t++) {
          const time = t * this.sampleRate;

          // Random transitions based on frequency
          if (signal.frequency && Math.random() < 1 / (signal.frequency * this.sampleRate * 1000)) {
            value = 1 - value;
            lastChange = time;
          }

          // Clock signal
          if (signal.isClock) {
            value = Math.floor(time / (signal.period / 2)) % 2;
          }

          data.push({ time, value });
        }

        return {
          name: signal.name,
          color: signal.color || this._getSignalColor(i),
          data,
          yOffset: i * 50 + 30
        };
      });
    }

    _getSignalColor(index) {
      const colors = ['#2563EB', '#059669', '#7C3AED', '#E11D48', '#D97706', '#0891B2'];
      return colors[index % colors.length];
    }

    _startAnimation() {
      const animate = () => {
        this.currentTime = (this.currentTime + 1) % this.duration;
        this._render();
        this.animationId = requestAnimationFrame(animate);
      };
      this.animationId = requestAnimationFrame(animate);
    }

    _render() {
      if (!this.ctx) return;

      const { width, height } = this.canvas;
      const isDark = document.body.classList.contains('dark-theme');

      this.ctx.clearRect(0, 0, width, height);

      // Draw grid
      this.ctx.strokeStyle = isDark ? 'rgba(96,165,250,0.1)' : 'rgba(37,99,235,0.05)';
      this.ctx.lineWidth = 1;

      const gridSpacing = width / 10;
      for (let x = 0; x <= width; x += gridSpacing) {
        this.ctx.beginPath();
        this.ctx.moveTo(x, 0);
        this.ctx.lineTo(x, height);
        this.ctx.stroke();
      }

      // Draw time markers
      this.ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
      this.ctx.font = '10px "JetBrains Mono", monospace';
      this.ctx.textAlign = 'center';
      for (let i = 0; i <= 10; i++) {
        const x = i * gridSpacing;
        const time = (i * this.duration / 10).toFixed(0);
        this.ctx.fillText(`${time}ns`, x, height - 5);
      }

      // Draw signals
      for (const signal of this.signalData) {
        this._drawSignal(signal, isDark);
      }

      // Draw current time indicator
      const currentX = (this.currentTime / this.duration) * width;
      this.ctx.strokeStyle = '#EF4444';
      this.ctx.lineWidth = 2;
      this.ctx.setLineDash([5, 5]);
      this.ctx.beginPath();
      this.ctx.moveTo(currentX, 0);
      this.ctx.lineTo(currentX, height);
      this.ctx.stroke();
      this.ctx.setLineDash([]);
    }

    _drawSignal(signal, isDark) {
      const { width, height } = this.canvas;
      const y = signal.yOffset;
      const scale = 0.8;

      this.ctx.strokeStyle = signal.color;
      this.ctx.lineWidth = 2;
      this.ctx.lineCap = 'square';
      this.ctx.lineJoin = 'miter';

      this.ctx.beginPath();

      let first = true;
      for (const point of signal.data) {
        const x = (point.time / this.duration) * width;
        const pointY = y - (point.value - 0.5) * 30 * scale;

        if (first) {
          this.ctx.moveTo(x, pointY);
          first = false;
        } else {
          // Draw vertical then horizontal for digital signal
          const prevPoint = signal.data[signal.data.indexOf(point) - 1];
          if (prevPoint && prevPoint.value !== point.value) {
            // Transition - draw vertical line
            this.ctx.lineTo(x, y - (prevPoint.value - 0.5) * 30 * scale);
            this.ctx.lineTo(x, pointY);
          } else {
            this.ctx.lineTo(x, pointY);
          }
        }
      }

      this.ctx.stroke();

      // Draw signal name
      this.ctx.fillStyle = signal.color;
      this.ctx.font = '600 11px "JetBrains Mono", monospace';
      this.ctx.textAlign = 'left';
      this.ctx.fillText(signal.name, 10, y + 4);
    }

    destroy() {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
      }
    }
  }

  // ============================================
  // TRUTH TABLE GENERATOR
  // ============================================

  class TruthTableGenerator {
    static generate(gateType, numInputs = 2) {
      const rows = 1 << numInputs;
      const table = [];

      for (let i = 0; i < rows; i++) {
        const inputs = [];
        for (let j = numInputs - 1; j >= 0; j--) {
          inputs.push((i >> j) & 1);
        }

        let output = 0;
        switch (gateType) {
          case 'and':
            output = inputs.every(v => v) ? 1 : 0;
            break;
          case 'or':
            output = inputs.some(v => v) ? 1 : 0;
            break;
          case 'xor':
            output = inputs.reduce((a, b) => a ^ b, 0);
            break;
          case 'nand':
            output = inputs.every(v => v) ? 0 : 1;
            break;
          case 'nor':
            output = inputs.some(v => v) ? 0 : 1;
            break;
          case 'not':
            output = inputs[0] ? 0 : 1;
            break;
        }

        table.push({ inputs, output });
      }

      return table;
    }

    static renderHTML(gateType, numInputs = 2) {
      const table = this.generate(gateType, numInputs);
      const inputLabels = Array.from({ length: numInputs }, (_, i) => String.fromCharCode(65 + i));

      let html = `<table class="circuit-truth-table"><thead><tr>`;
      for (const label of inputLabels) {
        html += `<th>${label}</th>`;
      }
      html += `<th class="output-col">OUT</th></tr></thead><tbody>`;

      for (const row of table) {
        html += `<tr>`;
        for (const val of row.inputs) {
          html += `<td>${val}</td>`;
        }
        html += `<td class="output-col">${row.output}</td></tr>`;
      }

      html += `</tbody></table>`;
      return html;
    }
  }

  // ============================================
  // INITIALIZATION HELPER
  // ============================================

  function initCircuitSimulator(containerId, type = 'halfAdder') {
    const sim = new CircuitSimulator(containerId);

    // Configure for specific circuit type
    switch (type) {
      case 'halfAdder':
        sim.gates = [];
        sim.inputs = {};
        sim.outputs = {};
        sim.wires = [];

        sim.addInput('A', 20, 100);
        sim.addInput('B', 20, 200);
        sim.addGate('xor', 150, 100, 'XOR1', { inputs: ['A', 'B'], outputs: ['Sum'] });
        sim.addGate('and', 150, 200, 'AND1', { inputs: ['A', 'B'], outputs: ['Carry'] });
        sim.addOutput('Sum', 380, 100);
        sim.addOutput('Carry', 380, 200);

        sim.connectWires('A', 'XOR1', 0);
        sim.connectWires('A', 'AND1', 0);
        sim.connectWires('B', 'XOR1', 1);
        sim.connectWires('B', 'AND1', 1);
        sim.connectWires('XOR1', 'Sum', 0);
        sim.connectWires('AND1', 'Carry', 0);
        break;

      case 'fullAdder':
        sim.gates = [];
        sim.inputs = {};
        sim.outputs = {};
        sim.wires = [];

        sim.addInput('A', 20, 80);
        sim.addInput('B', 20, 160);
        sim.addInput('Cin', 20, 240);
        sim.addGate('xor', 150, 80, 'XOR1', { inputs: ['A', 'B'], outputs: ['S1'] });
        sim.addGate('xor', 150, 160, 'XOR2', { inputs: ['S1', 'Cin'], outputs: ['Sum'] });
        sim.addGate('and', 150, 240, 'AND1', { inputs: ['A', 'B'], outputs: ['C1'] });
        sim.addGate('and', 150, 320, 'AND2', { inputs: ['S1', 'Cin'], outputs: ['C2'] });
        sim.addGate('or', 320, 200, 'OR1', { inputs: ['C1', 'C2'], outputs: ['Cout'] });
        sim.addOutput('Sum', 450, 160);
        sim.addOutput('Cout', 450, 280);

        sim.connectWires('A', 'XOR1', 0);
        sim.connectWires('B', 'XOR1', 1);
        sim.connectWires('XOR1', 'XOR2', 0);
        sim.connectWires('Cin', 'XOR2', 1);
        sim.connectWires('A', 'AND1', 0);
        sim.connectWires('B', 'AND1', 1);
        sim.connectWires('S1', 'AND2', 0);
        sim.connectWires('Cin', 'AND2', 1);
        sim.connectWires('AND1', 'OR1', 0);
        sim.connectWires('AND2', 'OR1', 1);
        sim.connectWires('XOR2', 'Sum', 0);
        sim.connectWires('OR1', 'Cout', 0);
        break;

      case 'mux2to1':
        sim.gates = [];
        sim.inputs = {};
        sim.outputs = {};
        sim.wires = [];

        sim.addInput('A', 20, 80);
        sim.addInput('B', 20, 160);
        sim.addInput('S', 20, 240);
        sim.addGate('not', 150, 240, 'NOT1', { inputs: ['S'], outputs: ['Sbar'] });
        sim.addGate('and', 150, 80, 'AND1', { inputs: ['A', 'Sbar'], outputs: ['T1'] });
        sim.addGate('and', 150, 160, 'AND2', { inputs: ['B', 'S'], outputs: ['T2'] });
        sim.addGate('or', 320, 120, 'OR1', { inputs: ['T1', 'T2'], outputs: ['Y'] });
        sim.addOutput('Y', 450, 120);

        sim.connectWires('S', 'NOT1', 0);
        sim.connectWires('A', 'AND1', 0);
        sim.connectWires('NOT1', 'AND1', 1);
        sim.connectWires('B', 'AND2', 0);
        sim.connectWires('S', 'AND2', 1);
        sim.connectWires('AND1', 'OR1', 0);
        sim.connectWires('AND2', 'OR1', 1);
        sim.connectWires('OR1', 'Y', 0);
        break;
    }

    sim._propagate();
    return sim;
  }

  function initWaveformSimulator(containerId, signals) {
    return new WaveformSimulator(containerId, { signals });
  }

  // Expose globally
  window.CircuitSimulator = CircuitSimulator;
  window.WaveformSimulator = WaveformSimulator;
  window.TruthTableGenerator = TruthTableGenerator;
  window.initCircuitSimulator = initCircuitSimulator;
  window.initWaveformSimulator = initWaveformSimulator;

  // Auto-initialize on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    // Initialize circuit simulators
    document.querySelectorAll('[data-circuit-sim]').forEach(el => {
      const type = el.dataset.circuitSim || 'halfAdder';
      initCircuitSimulator(el.id, type);
    });

    // Initialize waveform simulators
    document.querySelectorAll('[data-waveform-sim]').forEach(el => {
      const signals = JSON.parse(el.dataset.waveformSim || '[]');
      initWaveformSimulator(el.id, signals);
    });

    // Render truth tables
    document.querySelectorAll('[data-truth-table]').forEach(el => {
      const gateType = el.dataset.truthTable;
      const numInputs = parseInt(el.dataset.inputs || '2', 10);
      el.innerHTML = TruthTableGenerator.renderHTML(gateType, numInputs);
    });
  });

})();