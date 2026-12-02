/**
 * VerifyWithJay - Interactive VLSI Silicon Floorplan & Clock-Tree Background
 * Renders an authentic ASIC floorplan with metal routing layers,
 * H-tree clock distribution, and mouse-reactive signal propagation.
 */

class VLSICanvasBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.mouse = { x: -1000, y: -1000, radius: 180, active: false };
    this.particles = [];
    this.clockPulses = [];
    this.lastTime = 0;
    this.clockTickTimer = 0;
    this.clockCycle = 0;

    // Macro blocks representing real SoC modules
    this.macros = [];
    this.gridSize = 48; // Manhattan routing pitch

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    // Populate initial routing pulses
    this.spawnSignalParticles(12);

    requestAnimationFrame((t) => this.render(t));
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.generateFloorplan();
  }

  generateFloorplan() {
    // Generate realistic ASIC floorplan macro blocks scaled to viewport
    const w = this.width;
    const h = this.height;

    this.macros = [
      { name: "ASIC_EXEC_ENGINE_0", x: w * 0.08, y: h * 0.12, w: w * 0.22, h: h * 0.24, type: "core" },
      { name: "ASIC_EXEC_ENGINE_1", x: w * 0.08, y: h * 0.40, w: w * 0.22, h: h * 0.24, type: "core" },
      { name: "L2_CACHE_SRAM_BANK0", x: w * 0.34, y: h * 0.12, w: w * 0.14, h: h * 0.52, type: "sram" },
      { name: "AXI4_INTERCONNECT_CROSSBAR", x: w * 0.52, y: h * 0.18, w: w * 0.18, h: h * 0.40, type: "fabric" },
      { name: "PCIE_GEN5_CONTROLLER_x16", x: w * 0.74, y: h * 0.12, w: w * 0.20, h: h * 0.26, type: "pcie" },
      { name: "DDR5_MC_PHY_TOP", x: w * 0.74, y: h * 0.42, w: w * 0.20, h: h * 0.24, type: "phy" },
      { name: "PLL_ROOT_CLK_GEN", x: w * 0.46, y: h * 0.68, w: w * 0.10, h: h * 0.16, type: "pll" },
      { name: "SVA_RUNTIME_ASSERTION_MON", x: w * 0.15, y: h * 0.70, w: w * 0.25, h: h * 0.18, type: "sva" },
      { name: "DMA_ENGINE_DESCRIPTOR_RING", x: w * 0.62, y: h * 0.70, w: w * 0.26, h: h * 0.18, type: "dma" }
    ];
  }

  spawnSignalParticles(count) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.floor(Math.random() * (this.width / this.gridSize)) * this.gridSize,
        y: Math.floor(Math.random() * (this.height / this.gridSize)) * this.gridSize,
        vx: (Math.random() > 0.5 ? 1 : -1) * (Math.random() > 0.5 ? 2 : 0),
        vy: 0,
        length: 24 + Math.random() * 32,
        color: Math.random() > 0.6 ? '#E09F3E' : '#38BDF8',
        alpha: 0.2 + Math.random() * 0.5,
        turnTimer: Math.floor(Math.random() * 60) + 30
      });
      // if vx is 0, give vy
      const p = this.particles[i];
      if (p.vx === 0) {
        p.vy = (Math.random() > 0.5 ? 1 : -1) * 2;
      }
    }
  }

  render(timestamp) {
    if (!this.lastTime) this.lastTime = timestamp;
    const dt = timestamp - this.lastTime;
    this.lastTime = timestamp;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw Global Floorplan Grid (Silicon substrate & metal tracks)
    this.drawSubstrateGrid(ctx);

    // 2. Draw Macro Floorplan Modules (ASIC Blocks)
    this.drawMacroBlocks(ctx);

    // 3. Draw H-Tree Clock Distribution Network
    this.drawClockTree(ctx, timestamp);

    // 4. Update & Draw Dynamic Logic Signal Pulses
    this.drawSignalPulses(ctx);

    // 5. Draw Interactive Mouse Probe Glow
    this.drawMouseProbe(ctx);

    requestAnimationFrame((t) => this.render(t));
  }

  drawSubstrateGrid(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.022)';
    ctx.lineWidth = 1;

    // Manhattan grid lines
    ctx.beginPath();
    for (let x = 0; x < this.width; x += this.gridSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
    }
    for (let y = 0; y < this.height; y += this.gridSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
    }
    ctx.stroke();

    // Subtle track via intersections (metal vias)
    ctx.fillStyle = 'rgba(212, 175, 55, 0.05)';
    for (let x = this.gridSize; x < this.width; x += this.gridSize * 3) {
      for (let y = this.gridSize; y < this.height; y += this.gridSize * 3) {
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      }
    }
    ctx.restore();
  }

  drawMacroBlocks(ctx) {
    ctx.save();
    this.macros.forEach((m) => {
      // Check distance to mouse for interactive highlight
      const cx = m.x + m.w / 2;
      const cy = m.y + m.h / 2;
      const dist = Math.hypot(this.mouse.x - cx, this.mouse.y - cy);
      const isNearby = dist < 240;

      // Card border & background
      ctx.fillStyle = isNearby ? 'rgba(18, 23, 33, 0.45)' : 'rgba(12, 16, 23, 0.25)';
      ctx.strokeStyle = isNearby ? 'rgba(224, 159, 62, 0.35)' : 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;

      ctx.fillRect(m.x, m.y, m.w, m.h);
      ctx.strokeRect(m.x, m.y, m.w, m.h);

      // Corner fiducials (+)
      this.drawFiducial(ctx, m.x, m.y);
      this.drawFiducial(ctx, m.x + m.w, m.y);
      this.drawFiducial(ctx, m.x, m.y + m.h);
      this.drawFiducial(ctx, m.x + m.w, m.y + m.h);

      // Inner pin routing lanes
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.035)';
      ctx.beginPath();
      const internalPitch = 16;
      for (let ix = m.x + internalPitch; ix < m.x + m.w; ix += internalPitch * 2) {
        ctx.moveTo(ix, m.y);
        ctx.lineTo(ix, m.y + Math.min(24, m.h));
      }
      ctx.stroke();

      // Technical label in JetBrains Mono style
      ctx.fillStyle = isNearby ? 'rgba(224, 159, 62, 0.7)' : 'rgba(148, 163, 184, 0.16)';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(m.name, m.x + 10, m.y + 18);

      // Sub-label coordinates
      ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillText(`LOC: [${Math.round(m.x)}, ${Math.round(m.y)}]`, m.x + 10, m.y + 30);
    });
    ctx.restore();
  }

  drawFiducial(ctx, x, y) {
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
    ctx.beginPath();
    ctx.moveTo(x - 4, y);
    ctx.lineTo(x + 4, y);
    ctx.moveTo(x, y - 4);
    ctx.lineTo(x, y + 4);
    ctx.stroke();
  }

  drawClockTree(ctx, timestamp) {
    // H-Tree clock distribution network starting from center PLL
    ctx.save();
    const cx = this.width * 0.5;
    const cy = this.height * 0.45;
    const pulseOffset = (timestamp * 0.002) % 1; // 0 to 1 cycle

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1.5;

    // Level 1: Horizontal backbone
    const spanX1 = this.width * 0.35;
    ctx.beginPath();
    ctx.moveTo(cx - spanX1, cy);
    ctx.lineTo(cx + spanX1, cy);

    // Level 2: Vertical branches
    const spanY1 = this.height * 0.28;
    ctx.moveTo(cx - spanX1, cy - spanY1);
    ctx.lineTo(cx - spanX1, cy + spanY1);
    ctx.moveTo(cx + spanX1, cy - spanY1);
    ctx.lineTo(cx + spanX1, cy + spanY1);

    // Level 3: Terminal horizontal feeds
    const spanX2 = this.width * 0.12;
    const points = [
      { x: cx - spanX1, y: cy - spanY1 },
      { x: cx - spanX1, y: cy + spanY1 },
      { x: cx + spanX1, y: cy - spanY1 },
      { x: cx + spanX1, y: cy + spanY1 }
    ];

    points.forEach((pt) => {
      ctx.moveTo(pt.x - spanX2, pt.y);
      ctx.lineTo(pt.x + spanX2, pt.y);

      // Clock repeater buffer icon (triangle buffer symbol)
      this.drawClockBuffer(ctx, pt.x, pt.y);
    });
    ctx.stroke();

    // Animated clock wavefront pulse propagating outwards
    ctx.strokeStyle = `rgba(56, 189, 248, ${0.35 * (1 - pulseOffset)})`;
    ctx.lineWidth = 2;
    const waveRadius = pulseOffset * (this.width * 0.4);
    ctx.beginPath();
    ctx.arc(cx, cy, waveRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  drawClockBuffer(ctx, x, y) {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
    ctx.beginPath();
    ctx.moveTo(x - 5, y - 5);
    ctx.lineTo(x + 5, y);
    ctx.lineTo(x - 5, y + 5);
    ctx.closePath();
    ctx.fill();
  }

  drawSignalPulses(ctx) {
    ctx.save();
    this.particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.turnTimer--;

      // Manhattan orthogonal turning at grid junctions
      if (p.turnTimer <= 0) {
        p.turnTimer = Math.floor(Math.random() * 80) + 40;
        if (p.vx !== 0) {
          p.vx = 0;
          p.vy = (Math.random() > 0.5 ? 1 : -1) * 2;
        } else {
          p.vy = 0;
          p.vx = (Math.random() > 0.5 ? 1 : -1) * 2;
        }
      }

      // Wrap around bounds
      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      // Draw trace head and tail
      const gradient = ctx.createLinearGradient(
        p.x - p.vx * p.length,
        p.y - p.vy * p.length,
        p.x,
        p.y
      );
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradient.addColorStop(1, p.color);

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(p.x - p.vx * p.length, p.y - p.vy * p.length);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      // Glowing pulse head
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  drawMouseProbe(ctx) {
    if (!this.mouse.active) return;
    const mx = this.mouse.x;
    const my = this.mouse.y;

    ctx.save();
    // Radial silicon active glow around cursor
    const glow = ctx.createRadialGradient(mx, my, 0, mx, my, this.mouse.radius);
    glow.addColorStop(0, 'rgba(224, 159, 62, 0.12)');
    glow.addColorStop(0.5, 'rgba(56, 189, 248, 0.04)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(mx, my, this.mouse.radius, 0, Math.PI * 2);
    ctx.fill();

    // Snap to nearest Manhattan routing track
    const snappedX = Math.round(mx / this.gridSize) * this.gridSize;
    const snappedY = Math.round(my / this.gridSize) * this.gridSize;

    // Oscilloscope probe reticle indicator
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(snappedX - 20, snappedY);
    ctx.lineTo(snappedX + 20, snappedY);
    ctx.moveTo(snappedX, snappedY - 20);
    ctx.lineTo(snappedX, snappedY + 20);
    ctx.stroke();
    ctx.setLineDash([]);

    // Probe readout coordinates
    ctx.fillStyle = '#38BDF8';
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillText(`PROBE: [${snappedX}, ${snappedY}]`, snappedX + 8, snappedY - 8);

    ctx.restore();
  }
}

// Auto-initialize when DOM is ready
window.VLSICanvasBackground = VLSICanvasBackground;
