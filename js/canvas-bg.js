/**
 * VerifyWithJay - Interactive Cursor-Reactive VLSI Silicon Background
 * Theme-aware floorplan traces, magnetic cursor constellation nodes,
 * glowing pointer comet trail, click pulse ripples, and witty ASIC labels.
 */

class VLSICanvasBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.mouse = { x: -1000, y: -1000, vx: 0, vy: 0, radius: 190, active: false };
    this.particles = [];
    this.constellationNodes = [];
    this.trail = [];
    this.clickPulses = [];
    this.macros = [];
    this.gridSize = 52;
    this._seed = 133742;
    this._pulseWords = ['POSEDGE!', 'PREADY=1!', 'ZERO X ✓', 'ASSERT OK!', 'PASS ✓', 'NO LATCH!'];
    this._pulseWordIdx = 0;
    this._reducedMotion = typeof window !== 'undefined'
      && window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.init();
  }

  _rand() {
    this._seed = (this._seed * 1664525 + 1013904223) >>> 0;
    return this._seed / 4294967296;
  }

  _isDark() {
    return typeof document !== 'undefined' && document.body && document.body.classList.contains('dark-theme');
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('pointermove', (e) => {
      const prevX = this.mouse.active ? this.mouse.x : e.clientX;
      const prevY = this.mouse.active ? this.mouse.y : e.clientY;
      this.mouse.vx = e.clientX - prevX;
      this.mouse.vy = e.clientY - prevY;
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;

      if (!this._reducedMotion) {
        this.trail.push({
          x: e.clientX,
          y: e.clientY,
          vx: (this._rand() - 0.5) * 0.9,
          vy: (this._rand() - 0.5) * 0.9,
          life: 1.0,
          r: 2.2 + this._rand() * 2.2,
          bit: this._rand() > 0.5 ? '1' : '0'
        });
        if (this.trail.length > 26) this.trail.shift();
      }
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      if (this._reducedMotion) return;
      const label = this._pulseWords[this._pulseWordIdx % this._pulseWords.length];
      this._pulseWordIdx++;
      this.clickPulses.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 120,
        alpha: 0.72,
        label
      });
      if (this.clickPulses.length > 6) this.clickPulses.shift();
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    this.spawnSignalParticles(14);
    this.spawnConstellationNodes(28);
    requestAnimationFrame((t) => this.render(t));
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    this.generateFloorplan();
    if (this.constellationNodes.length) {
      this.constellationNodes.forEach((n) => {
        if (n.x > this.width) n.x = this._rand() * this.width;
        if (n.y > this.height) n.y = this._rand() * this.height;
      });
    }
  }

  generateFloorplan() {
    const w = this.width;
    const h = this.height;
    this.macros = [
      { name: 'COFFEE_TO_RTL_ALU', x: w * 0.06, y: h * 0.12, w: w * 0.22, h: h * 0.22 },
      { name: 'ZERO_BUG_WISHFUL_CORE', x: w * 0.34, y: h * 0.12, w: w * 0.18, h: h * 0.38 },
      { name: 'AXI_TRAFFIC_TAMER', x: w * 0.56, y: h * 0.16, w: w * 0.18, h: h * 0.34 },
      { name: 'APB_SANITY_CHECKER', x: w * 0.77, y: h * 0.14, w: w * 0.18, h: h * 0.24 },
      { name: 'METASTABILITY_SHELTER', x: w * 0.10, y: h * 0.66, w: w * 0.24, h: h * 0.20 },
      { name: 'UVM_OBJECTION_DROPPER', x: w * 0.44, y: h * 0.66, w: w * 0.16, h: h * 0.18 },
      { name: 'COVERAGE_99_9_LATCH', x: w * 0.66, y: h * 0.66, w: w * 0.24, h: h * 0.20 }
    ];
  }

  spawnSignalParticles(count) {
    this.particles = [];
    for (let i = 0; i < count; i++) {
      const horiz = this._rand() > 0.45;
      const dir = this._rand() > 0.5 ? 1 : -1;
      this.particles.push({
        x: Math.floor(this._rand() * Math.max(1, this.width / this.gridSize)) * this.gridSize,
        y: Math.floor(this._rand() * Math.max(1, this.height / this.gridSize)) * this.gridSize,
        vx: horiz ? dir * 1.8 : 0,
        vy: horiz ? 0 : dir * 1.8,
        length: 22 + this._rand() * 28,
        colorIdx: i % 3,
        turnTimer: Math.floor(this._rand() * 70) + 35
      });
    }
  }

  spawnConstellationNodes(count) {
    this.constellationNodes = [];
    for (let i = 0; i < count; i++) {
      this.constellationNodes.push({
        x: this._rand() * Math.max(800, this.width),
        y: this._rand() * Math.max(600, this.height),
        vx: (this._rand() - 0.5) * 0.55,
        vy: (this._rand() - 0.5) * 0.55,
        r: 1.8 + this._rand() * 1.8
      });
    }
  }

  render(timestamp) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    const dark = this._isDark();

    this.drawSubstrateGrid(ctx, dark);
    this.drawMacroBlocks(ctx, dark);
    this.drawClockTree(ctx, timestamp, dark);
    if (!this._reducedMotion) {
      this.drawConstellation(ctx, dark);
      this.drawSignalPulses(ctx, dark);
      this.drawCursorTrail(ctx, dark);
      this.drawClickPulses(ctx, dark);
    }
    this.drawMouseProbe(ctx, dark);

    requestAnimationFrame((t) => this.render(t));
  }

  drawSubstrateGrid(ctx, dark) {
    ctx.save();
    ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.055)' : 'rgba(37, 99, 235, 0.055)';
    ctx.lineWidth = 1;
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

    ctx.fillStyle = dark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(79, 70, 229, 0.10)';
    for (let x = this.gridSize; x < this.width; x += this.gridSize * 3) {
      for (let y = this.gridSize; y < this.height; y += this.gridSize * 3) {
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      }
    }
    ctx.restore();
  }

  drawMacroBlocks(ctx, dark) {
    ctx.save();
    this.macros.forEach((m) => {
      const cx = m.x + m.w / 2;
      const cy = m.y + m.h / 2;
      const dist = Math.hypot(this.mouse.x - cx, this.mouse.y - cy);
      const isNearby = this.mouse.active && dist < 240;

      ctx.fillStyle = isNearby
        ? (dark ? 'rgba(30, 41, 59, 0.45)' : 'rgba(219, 234, 254, 0.42)')
        : (dark ? 'rgba(15, 23, 42, 0.20)' : 'rgba(241, 245, 249, 0.35)');
      ctx.strokeStyle = isNearby
        ? (dark ? 'rgba(56, 189, 248, 0.38)' : 'rgba(37, 99, 235, 0.28)')
        : (dark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(148, 163, 184, 0.14)');
      ctx.lineWidth = 1;
      ctx.fillRect(m.x, m.y, m.w, m.h);
      ctx.strokeRect(m.x, m.y, m.w, m.h);

      ctx.fillStyle = isNearby
        ? (dark ? 'rgba(56, 189, 248, 0.72)' : 'rgba(37, 99, 235, 0.62)')
        : (dark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(100, 116, 139, 0.20)');
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(m.name, m.x + 10, m.y + 18);
    });
    ctx.restore();
  }

  drawClockTree(ctx, timestamp, dark) {
    ctx.save();
    const cx = this.width * 0.5;
    const cy = this.height * 0.48;
    const pulseOffset = (timestamp * 0.0014) % 1;

    ctx.strokeStyle = dark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(37, 99, 235, 0.06)';
    ctx.lineWidth = 1.2;
    const spanX1 = this.width * 0.34;
    const spanY1 = this.height * 0.26;
    ctx.beginPath();
    ctx.moveTo(cx - spanX1, cy);
    ctx.lineTo(cx + spanX1, cy);
    ctx.moveTo(cx - spanX1, cy - spanY1);
    ctx.lineTo(cx - spanX1, cy + spanY1);
    ctx.moveTo(cx + spanX1, cy - spanY1);
    ctx.lineTo(cx + spanX1, cy + spanY1);
    ctx.stroke();

    ctx.strokeStyle = dark
      ? `rgba(56, 189, 248, ${0.22 * (1 - pulseOffset)})`
      : `rgba(79, 70, 229, ${0.14 * (1 - pulseOffset)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, pulseOffset * (this.width * 0.36), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  drawConstellation(ctx, dark) {
    ctx.save();
    const nodes = this.constellationNodes;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > this.width) n.vx *= -1;
      if (n.y < 0 || n.y > this.height) n.vy *= -1;

      // Magnetic cursor interaction: gently push & energize nodes around mouse
      if (this.mouse.active) {
        const dx = n.x - this.mouse.x;
        const dy = n.y - this.mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < this.mouse.radius && dist > 1) {
          const force = (1 - dist / this.mouse.radius) * 0.45;
          n.x += (dx / dist) * force + this.mouse.vx * 0.025;
          n.y += (dy / dist) * force + this.mouse.vy * 0.025;

          ctx.strokeStyle = dark
            ? `rgba(56, 189, 248, ${(1 - dist / this.mouse.radius) * 0.42})`
            : `rgba(79, 70, 229, ${(1 - dist / this.mouse.radius) * 0.32})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(this.mouse.x, this.mouse.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = dark ? 'rgba(56, 189, 248, 0.36)' : 'rgba(37, 99, 235, 0.28)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawSignalPulses(ctx, dark) {
    ctx.save();
    const palette = dark
      ? ['#38BDF8', '#F59E0B', '#34D399']
      : ['#2563EB', '#7C3AED', '#059669'];

    this.particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.turnTimer--;

      if (p.turnTimer <= 0) {
        p.turnTimer = Math.floor(this._rand() * 75) + 35;
        if (p.vx !== 0) {
          p.vx = 0;
          p.vy = (this._rand() > 0.5 ? 1 : -1) * 1.8;
        } else {
          p.vy = 0;
          p.vx = (this._rand() > 0.5 ? 1 : -1) * 1.8;
        }
      }

      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;

      const color = palette[p.colorIdx % palette.length];
      const grad = ctx.createLinearGradient(
        p.x - p.vx * p.length,
        p.y - p.vy * p.length,
        p.x,
        p.y
      );
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, color);

      ctx.globalAlpha = dark ? 0.55 : 0.38;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.x - p.vx * p.length, p.y - p.vy * p.length);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.fillStyle = dark ? '#FFFFFF' : color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  drawCursorTrail(ctx, dark) {
    if (!this.trail.length) return;
    ctx.save();
    for (let i = this.trail.length - 1; i >= 0; i--) {
      const pt = this.trail[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.life -= 0.04;
      if (pt.life <= 0) {
        this.trail.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = pt.life * (dark ? 0.55 : 0.38);
      ctx.fillStyle = i % 2 === 0
        ? (dark ? '#38BDF8' : '#2563EB')
        : (dark ? '#F59E0B' : '#7C3AED');
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.fillText(pt.bit, pt.x - 3, pt.y + 3);
    }
    ctx.restore();
  }

  drawClickPulses(ctx, dark) {
    if (!this.clickPulses.length) return;
    ctx.save();
    for (let i = this.clickPulses.length - 1; i >= 0; i--) {
      const cp = this.clickPulses[i];
      cp.radius += 3.2;
      cp.alpha *= 0.94;
      if (cp.radius >= cp.maxRadius || cp.alpha < 0.03) {
        this.clickPulses.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = dark
        ? `rgba(52, 211, 153, ${cp.alpha})`
        : `rgba(79, 70, 229, ${cp.alpha})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, cp.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = dark
        ? `rgba(252, 211, 77, ${cp.alpha})`
        : `rgba(37, 99, 235, ${cp.alpha})`;
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.fillText(cp.label, cp.x + cp.radius * 0.45, cp.y - cp.radius * 0.45);
    }
    ctx.restore();
  }

  drawMouseProbe(ctx, dark) {
    if (!this.mouse.active) return;
    const mx = this.mouse.x;
    const my = this.mouse.y;

    ctx.save();
    const glow = ctx.createRadialGradient(mx, my, 0, mx, my, this.mouse.radius);
    glow.addColorStop(0, dark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(79, 70, 229, 0.12)');
    glow.addColorStop(0.55, dark ? 'rgba(245, 158, 11, 0.07)' : 'rgba(56, 189, 248, 0.06)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(mx, my, this.mouse.radius, 0, Math.PI * 2);
    ctx.fill();

    const snappedX = Math.round(mx / this.gridSize) * this.gridSize;
    const snappedY = Math.round(my / this.gridSize) * this.gridSize;

    ctx.strokeStyle = dark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(37, 99, 235, 0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(snappedX - 18, snappedY);
    ctx.lineTo(snappedX + 18, snappedY);
    ctx.moveTo(snappedX, snappedY - 18);
    ctx.lineTo(snappedX, snappedY + 18);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = dark ? 'rgba(56, 189, 248, 0.85)' : 'rgba(37, 99, 235, 0.72)';
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillText(`PROBE [${snappedX}, ${snappedY}]`, snappedX + 8, snappedY - 8);
    ctx.restore();
  }
}

window.VLSICanvasBackground = VLSICanvasBackground;
