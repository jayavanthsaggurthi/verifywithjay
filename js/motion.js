/**
 * VerifyWithJay — Motion Engine (GSAP + ScrollTrigger + Lenis + Anime.js + IntersectionObserver)
 * 1. Smooth inertial scrolling via Lenis synced with GSAP ticker
 * 2. Top-of-Page Interactive Water-Filling Brand Header ("VerifyWithJay") with desktop cursor tracking & mobile gyroscope tilt + iOS permission fallback
 * 3. Bidirectional top brand dock/undock on scroll down vs scroll back to top
 * 4. Vertical Subject Cards IntersectionObserver fade-reveal
 */
(function () {
  'use strict';

  class VWJMotionController {
    constructor() {
      this.lenis = null;
      this.docked = false;
      this.docking = false;
      this._waveAnim = null;
      this._fillAnim = null;
      this._revealObserver = null;
      this._tilt = { targetAngle: 0, angle: 0, targetShiftX: 0, shiftX: 0, targetShiftY: 0, shiftY: 0, gyroActive: false };
      this._reduced = typeof window !== 'undefined'
        && window.matchMedia
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    init() {
      this._markLenisPrevent();
      this._initLenis();
      this._initHeroWater();
      this._initLiquidSensors();
      this._bindDockTriggers();
      this._initSpringOverscroll();
      this.initSubjectReveal();
    }

    _markLenisPrevent() {
      const selectors = [
        '.sidebar',
        '.verilab-textarea',
        '.verilab-log-body',
        '.verilab-wave-body',
        '.verilab-uvm-grid',
        '.profile-drawer',
        '.auth-card'
      ];
      selectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => el.setAttribute('data-lenis-prevent', ''));
      });
    }

    _getScrollTop() {
      return Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, document.body.scrollTop || 0);
    }

    _isOverviewActive() {
      const ov = document.getElementById('view-overview');
      return Boolean(ov && getComputedStyle(ov).display !== 'none');
    }

    _initLenis() {
      if (this._reduced || typeof window.Lenis !== 'function') return;
      try {
        this.lenis = new window.Lenis({
          duration: 1.0,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.1
        });

        this.lenis.on('scroll', () => {
          if (window.ScrollTrigger) window.ScrollTrigger.update();
          this._syncHeaderOnScroll();
        });

        if (window.gsap) {
          window.gsap.ticker.add((time) => {
            if (this.lenis) this.lenis.raf(time * 1000);
          });
          window.gsap.ticker.lagSmoothing(0);
        } else {
          const raf = (t) => {
            if (this.lenis) this.lenis.raf(t);
            requestAnimationFrame(raf);
          };
          requestAnimationFrame(raf);
        }
      } catch {}
    }

    _initHeroWater() {
      const stage = document.getElementById('vwj-hero-stage');
      const topBrand = document.getElementById('topbar-brand-anchor');
      const waveGroup = document.getElementById('vwj-water-wave-group');
      const waveBack = document.getElementById('vwj-water-wave-back');
      const waveFront = document.getElementById('vwj-water-wave-front');
      if (!stage) return;

      const h = window.location.hash || '';
      const q = window.location.search || '';
      const hasDeepView = Boolean(q.includes('code=') || (h && h !== '#overview' && h !== '#'));
      if (hasDeepView || this._reduced) {
        if (hasDeepView) stage.style.display = 'none';
        if (topBrand) topBrand.style.opacity = hasDeepView ? '1' : '0';
        this.docked = hasDeepView;
        if (waveGroup) waveGroup.setAttribute('transform', 'translate(0, -4)');
        return;
      }

      if (topBrand) topBrand.style.opacity = '0';

      const animeApi = window.anime && typeof window.anime.animate === 'function' ? window.anime : null;
      if (animeApi && waveFront && waveBack && waveGroup) {
        this._waveAnim = animeApi.animate(waveFront, {
          translateX: [0, -170],
          duration: 2100,
          loop: true,
          ease: 'linear'
        });
        animeApi.animate(waveBack, {
          translateX: [-170, 0],
          duration: 2900,
          loop: true,
          ease: 'linear'
        });

        this._fillAnim = animeApi.animate(waveGroup, {
          translateY: [80, -4],
          duration: 2400,
          ease: 'inOut(2)',
          onComplete: () => {
            animeApi.animate(waveGroup, {
              translateY: [-4, 2, -4],
              duration: 2400,
              loop: true,
              ease: 'inOut(2)'
            });
          }
        });
      } else if (waveGroup) {
        waveGroup.setAttribute('transform', 'translate(0, -4)');
      }
    }

    _initLiquidSensors() {
      const tiltGroup = document.getElementById('vwj-water-tilt-group');
      const gyroBtn = document.getElementById('vwj-gyro-btn');
      if (!tiltGroup || this._reduced) return;

      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

      // Desktop cursor tracking (mousemove tilt & water level shift)
      window.addEventListener('mousemove', (e) => {
        if (this.docked || this._tilt.gyroActive) return;
        const w = window.innerWidth || 1280;
        const h = window.innerHeight || 800;
        const nx = (e.clientX / w - 0.5) * 2;
        const ny = (e.clientY / h - 0.5) * 2;
        this._tilt.targetAngle = clamp(nx * 9.5, -10, 10);
        this._tilt.targetShiftX = clamp(nx * 18, -20, 20);
        this._tilt.targetShiftY = clamp(ny * 9, -10, 10);
      }, { passive: true });

      const attachGyro = () => {
        window.addEventListener('deviceorientation', (e) => {
          if (e.gamma == null && e.beta == null) return;
          this._tilt.gyroActive = true;
          const gamma = clamp(Number(e.gamma || 0), -45, 45);
          const beta = clamp(Number(e.beta || 35) - 35, -35, 35);
          this._tilt.targetAngle = clamp(gamma * 0.34, -12, 12);
          this._tilt.targetShiftX = clamp(gamma * 0.55, -24, 24);
          this._tilt.targetShiftY = clamp(beta * 0.28, -11, 11);
        }, { passive: true });
      };

      // Mobile gyroscope handling + iOS 13+ Safari explicit permission button
      const isTouchDevice = Boolean(
        (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
        ('ontouchstart' in window && window.innerWidth <= 1024)
      );
      const hasIOSPerm = isTouchDevice
        && typeof window.DeviceOrientationEvent !== 'undefined'
        && typeof window.DeviceOrientationEvent.requestPermission === 'function';

      if (hasIOSPerm && gyroBtn) {
        gyroBtn.style.display = 'inline-flex';
        gyroBtn.addEventListener('click', async () => {
          try {
            const state = await window.DeviceOrientationEvent.requestPermission();
            if (state === 'granted') {
              attachGyro();
              gyroBtn.textContent = 'Motion Tilt Active';
              gyroBtn.disabled = true;
              setTimeout(() => { gyroBtn.style.display = 'none'; }, 1600);
            } else {
              gyroBtn.style.display = 'none';
            }
          } catch {
            gyroBtn.style.display = 'none';
          }
        });
      } else if (typeof window.DeviceOrientationEvent !== 'undefined') {
        attachGyro();
      }

      // Smooth 60fps liquid interpolation loop with graceful idle breathing wave
      let t = 0;
      const tickTilt = () => {
        t += 0.03;
        const idleAngle = Math.sin(t) * 1.4;
        const targetA = this._tilt.targetAngle + idleAngle * 0.35;
        this._tilt.angle += (targetA - this._tilt.angle) * 0.09;
        this._tilt.shiftX += (this._tilt.targetShiftX - this._tilt.shiftX) * 0.09;
        this._tilt.shiftY += (this._tilt.targetShiftY - this._tilt.shiftY) * 0.09;

        tiltGroup.setAttribute(
          'transform',
          `translate(${this._tilt.shiftX.toFixed(2)}, ${this._tilt.shiftY.toFixed(2)}) rotate(${this._tilt.angle.toFixed(2)} 320 56)`
        );
      };

      if (window.gsap && window.gsap.ticker) {
        window.gsap.ticker.add(tickTilt);
      } else {
        const loop = () => { tickTilt(); requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    }

    _syncHeaderOnScroll() {
      if (!this._isOverviewActive()) return;
      const y = this._getScrollTop();
      if (y > 68 && !this.docked) {
        this.dockBrand();
      } else if (y <= 40 && this.docked) {
        this.undockBrand();
      }
    }

    _bindDockTriggers() {
      const onScroll = () => this._syncHeaderOnScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    dockBrand() {
      if (this.docked) return;
      this.docked = true;
      this.docking = false;

      const stage = document.getElementById('vwj-hero-stage');
      const topBrand = document.getElementById('topbar-brand-anchor');
      if (stage) stage.classList.add('is-docked');
      if (topBrand) {
        if (window.gsap && !this._reduced) {
          window.gsap.killTweensOf(topBrand);
          window.gsap.to(topBrand, { opacity: 1, duration: 0.24, ease: 'power2.out' });
        } else {
          topBrand.style.opacity = '1';
        }
      }
    }

    undockBrand() {
      if (!this.docked) return;
      if (!this._isOverviewActive()) return;
      this.docked = false;
      this.docking = false;

      const stage = document.getElementById('vwj-hero-stage');
      const topBrand = document.getElementById('topbar-brand-anchor');
      if (stage) {
        stage.style.display = 'flex';
        stage.classList.remove('is-docked');
      }
      if (topBrand) {
        if (window.gsap && !this._reduced) {
          window.gsap.killTweensOf(topBrand);
          window.gsap.to(topBrand, { opacity: 0, duration: 0.20, ease: 'power1.out' });
        } else {
          topBrand.style.opacity = '0';
        }
      }
    }

    initSubjectReveal() {
      const cards = document.querySelectorAll('#tracks-grid .track-card');
      if (!cards.length) return;

      if (this._revealObserver) {
        this._revealObserver.disconnect();
        this._revealObserver = null;
      }

      if (this._reduced || typeof window.IntersectionObserver !== 'function') {
        cards.forEach((c) => c.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -24px 0px'
      });

      this._revealObserver = observer;
      cards.forEach((card, idx) => {
        card.classList.add('vwj-reveal-card');
        card.style.transitionDelay = `${Math.min(idx * 55, 180)}ms`;
        observer.observe(card);
      });
    }

    resetSpring() {
      const mainEl = document.querySelector('.main-content');
      if (mainEl) {
        mainEl.style.transition = '';
        mainEl.style.transform = '';
      }
    }

    _initSpringOverscroll() {
      if (this._reduced) return;
      const mainEl = document.querySelector('.main-content');
      if (!mainEl) return;

      let pullY = 0;
      let snapTimer = null;
      let touchStartY = 0;
      let touchActive = false;

      const applySpring = (offset) => {
        if (document.body.classList.contains('verilab-active')) return;
        mainEl.style.transition = 'none';
        mainEl.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      };

      const releaseSpring = () => {
        pullY = 0;
        if (snapTimer) { clearTimeout(snapTimer); snapTimer = null; }
        mainEl.style.transition = 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)';
        mainEl.style.transform = 'translate3d(0, 0, 0)';
      };

      const damped = (raw) => {
        const sign = raw >= 0 ? 1 : -1;
        return sign * 48 * (1 - Math.exp(-Math.abs(raw) / 145));
      };

      window.addEventListener('wheel', (e) => {
        if (document.body.classList.contains('verilab-active')) return;
        const target = e.target;
        if (target && target.closest && target.closest('.sidebar, .verilab-modal-backdrop, [data-lenis-prevent]')) return;

        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const y = this._getScrollTop();
        const atTop = y <= 1 && e.deltaY < 0;
        const atBottom = maxScroll > 4 && y >= maxScroll - 2 && e.deltaY > 0;

        if (atTop || atBottom) {
          pullY = Math.max(-160, Math.min(160, pullY - e.deltaY * 0.42));
          applySpring(damped(pullY));
          if (snapTimer) clearTimeout(snapTimer);
          snapTimer = setTimeout(releaseSpring, 120);
        } else if (pullY !== 0) {
          releaseSpring();
        }
      }, { passive: true });

      window.addEventListener('touchstart', (e) => {
        if (document.body.classList.contains('verilab-active')) return;
        if (e.touches && e.touches.length === 1) {
          touchStartY = e.touches[0].clientY;
          touchActive = true;
        }
      }, { passive: true });

      window.addEventListener('touchmove', (e) => {
        if (!touchActive || document.body.classList.contains('verilab-active') || !e.touches || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - touchStartY;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const y = this._getScrollTop();
        const pullingTop = y <= 1 && dy > 0;
        const pullingBottom = maxScroll > 4 && y >= maxScroll - 2 && dy < 0;
        if (pullingTop || pullingBottom) {
          pullY = Math.max(-180, Math.min(180, dy * 0.55));
          applySpring(damped(pullY));
        }
      }, { passive: true });

      window.addEventListener('touchend', () => {
        if (!touchActive) return;
        touchActive = false;
        if (pullY !== 0) releaseSpring();
      }, { passive: true });
    }

    scrollToTop() {
      if (this.lenis) this.lenis.scrollTo(0, { immediate: false });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  window.vwjMotion = new VWJMotionController();
  const bootMotion = () => {
    setTimeout(() => window.vwjMotion.init(), 40);
  };
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootMotion);
  } else {
    bootMotion();
  }
})();
