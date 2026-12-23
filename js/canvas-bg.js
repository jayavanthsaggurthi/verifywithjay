/**
 * VerifyWithJay - Line-Only Cursor-Reactive Background (Vanta.NET + Clean Canvas Traces)
 * Renders ONLY sleek geometric connecting lines and cursor trace lines — zero text or labels.
 */

class VLSICanvasBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.vantaEl = document.getElementById('vanta-bg');
    this.vantaEffect = null;
    this.mouse = { x: -1000, y: -1000, vx: 0, vy: 0, radius: 185, active: false };
    this.constellationNodes = [];
    this.trail = [];
    this.clickPulses = [];
    this.gridSize = 56;
    this._seed = 133742;
    this._reducedMotion = typeof window !== 'undefined'
      && window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this._initVanta();
    if (this.canvas) {
      this.ctx = this.canvas.getContext('2d');
      this.width = 0;
      this.height = 0;
      this.init();
    }
  }

  _rand() {
    this._seed = (this._seed * 1664525 + 1013904223) >>> 0;
    return this._seed / 4294967296;
  }

  _isDark() {
    return typeof document !== 'undefined' && document.body && document.body.classList.contains('dark-theme');
  }

  _vantaOpts(dark) {
    return {
      el: this.vantaEl,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: dark ? 0x38bdf8 : 0x3b82f6,
      backgroundColor: dark ? 0x0a0d12 : 0xf8fafc,
      backgroundAlpha: 0.0,
      points: 9.0,
      maxDistance: 21.0,
      spacing: 19.0,
      showDots: false
    };
  }

  _initVanta() {
    if (!this.vantaEl || this._reducedMotion) return;
    if (typeof window !== 'undefined' && window.VANTA && window.VANTA.NET && window.THREE) {
      try {
        this.vantaEffect = window.VANTA.NET(this._vantaOpts(this._isDark()));
      } catch {
        this.vantaEffect = null;
      }
    }
  }

  refreshTheme() {
    try {
      if (this.vantaEffect && typeof this.vantaEffect.destroy === 'function') {
        this.vantaEffect.destroy();
      }
    } catch {}
    this.vantaEffect = null;
    this._initVanta();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => {
      this.resize();
      if (this.vantaEffect && typeof this.vantaEffect.resize === 'function') {
        this.vantaEffect.resize();
      }
    });

    window.addEventListener('pointermove', (e) => {
      const prevX = this.mouse.active ? this.mouse.x : e.clientX;
      const prevY = this.mouse.active ? this.mouse.y : e.clientY;
      this.mouse.vx = e.clientX - prevX;
      this.mouse.vy = e.clientY - prevY;
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;

      if (!this._reducedMotion) {
        this.trail.push({ x: e.clientX, y: e.clientY, life: 1.0 });
        if (this.trail.length > 22) this.trail.shift();
      }
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      if (this._reducedMotion) return;
      this.clickPulses.push({ x: e.clientX, y: e.clientY, radius: 6, maxRadius: 96, alpha: 0.45 });
      if (this.clickPulses.length > 5) this.clickPulses.shift();
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    this.spawnConstellationNodes(24);
    requestAnimationFrame((t) => this.render(t));
  }

  resize() {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
    if (this.constellationNodes.length) {
      this.constellationNodes.forEach((n) => {
        if (n.x > this.width) n.x = this._rand() * this.width;
        if (n.y > this.height) n.y = this._rand() * this.height;
      });
    }
  }

  spawnConstellationNodes(count) {
    this.constellationNodes = [];
    for (let i = 0; i < count; i++) {
      this.constellationNodes.push({
        x: this._rand() * Math.max(800, this.width),
        y: this._rand() * Math.max(600, this.height),
        vx: (this._rand() - 0.5) * 0.45,
        vy: (this._rand() - 0.5) * 0.45
      });
    }
  }

  render() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    const dark = this._isDark();

    this.drawSubstrateGrid(ctx, dark);
    if (!this._reducedMotion) {
      this.drawConstellationLines(ctx, dark);
      this.drawCursorLineTrail(ctx, dark);
      this.drawClickPulseLines(ctx, dark);
    }
    this.drawMouseCrosshairLines(ctx, dark);

    requestAnimationFrame((t) => this.render(t));
  }

  drawSubstrateGrid(ctx, dark) {
    ctx.save();
    ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.04)' : 'rgba(37, 99, 235, 0.04)';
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
    ctx.restore();
  }

  drawConstellationLines(ctx, dark) {
    ctx.save();
    const nodes = this.constellationNodes;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > this.width) n.vx *= -1;
      if (n.y < 0 || n.y > this.height) n.vy *= -1;

      if (this.mouse.active) {
        const dx = n.x - this.mouse.x;
        const dy = n.y - this.mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < this.mouse.radius && dist > 1) {
          const force = (1 - dist / this.mouse.radius) * 0.35;
          n.x += (dx / dist) * force + this.mouse.vx * 0.02;
          n.y += (dy / dist) * force + this.mouse.vy * 0.02;

          ctx.strokeStyle = dark
            ? `rgba(56, 189, 248, ${(1 - dist / this.mouse.radius) * 0.36})`
            : `rgba(37, 99, 235, ${(1 - dist / this.mouse.radius) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(this.mouse.x, this.mouse.y);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  drawCursorLineTrail(ctx, dark) {
    if (this.trail.length < 2) return;
    ctx.save();
    for (let i = this.trail.length - 1; i >= 0; i--) {
      this.trail[i].life -= 0.045;
      if (this.trail[i].life <= 0) this.trail.splice(i, 1);
    }
    for (let i = 1; i < this.trail.length; i++) {
      const a = this.trail[i - 1];
      const b = this.trail[i];
      ctx.strokeStyle = dark
        ? `rgba(56, 189, 248, ${b.life * 0.34})`
        : `rgba(37, 99, 235, ${b.life * 0.26})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawClickPulseLines(ctx, dark) {
    if (!this.clickPulses.length) return;
    ctx.save();
    for (let i = this.clickPulses.length - 1; i >= 0; i--) {
      const cp = this.clickPulses[i];
      cp.radius += 2.8;
      cp.alpha *= 0.93;
      if (cp.radius >= cp.maxRadius || cp.alpha < 0.03) {
        this.clickPulses.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = dark
        ? `rgba(56, 189, 248, ${cp.alpha})`
        : `rgba(37, 99, 235, ${cp.alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, cp.radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawMouseCrosshairLines(ctx, dark) {
    if (!this.mouse.active) return;
    const mx = this.mouse.x;
    const my = this.mouse.y;
    const snappedX = Math.round(mx / this.gridSize) * this.gridSize;
    const snappedY = Math.round(my / this.gridSize) * this.gridSize;

    ctx.save();
    ctx.strokeStyle = dark ? 'rgba(56, 189, 248, 0.32)' : 'rgba(37, 99, 235, 0.25)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(snappedX - 14, snappedY);
    ctx.lineTo(snappedX + 14, snappedY);
    ctx.moveTo(snappedX, snappedY - 14);
    ctx.lineTo(snappedX, snappedY + 14);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
}

window.VLSICanvasBackground = VLSICanvasBackground;
