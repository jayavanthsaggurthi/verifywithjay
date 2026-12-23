/**
 * VerifyWithJay — Motion Engine (GSAP + ScrollTrigger + Lenis + Anime.js)
 * 1. Smooth inertial scrolling via Lenis synced with GSAP ticker
 * 2. Hero Water-Filling & Liquid Wave Wordmark ("verifywithjay") -> docks smoothly to top-left on scroll or topic click
 * 3. Smooth scroll-triggered Dashboard section & card entrance animations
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
      this._scrollInit = false;
      this._reduced = typeof window !== 'undefined'
        && window.matchMedia
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    init() {
      this._markLenisPrevent();
      this._initLenis();
      this._initHeroWater();
      this._initScrollReveals();
      this._bindDockTriggers();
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

    _initLenis() {
      if (this._reduced || typeof window.Lenis !== 'function') return;
      try {
        const scroller = document.querySelector('.main-content');
        const opts = {
          duration: 1.08,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.2
        };
        if (scroller) {
          opts.wrapper = scroller;
          opts.content = scroller;
          opts.eventsTarget = scroller;
        }
        this.lenis = new window.Lenis(opts);

        this.lenis.on('scroll', (e) => {
          if (window.ScrollTrigger) window.ScrollTrigger.update();
          const scrollerTop = scroller ? scroller.scrollTop : 0;
          const y = Math.max(scrollerTop, (e && typeof e.scroll === 'number') ? e.scroll : 0, window.scrollY || 0);
          if (!this.docked && y > 24) {
            this.dockBrand();
          }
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

      // Skip Hero splash if deep-linking directly into a sub-view
      const h = window.location.hash || '';
      const q = window.location.search || '';
      const hasDeepView = Boolean(q.includes('code=') || (h && h !== '#overview' && h !== '#'));
      if (hasDeepView || this._reduced) {
        stage.style.display = 'none';
        if (topBrand) topBrand.style.opacity = '1';
        this.docked = true;
        return;
      }

      if (topBrand) topBrand.style.opacity = '0';

      // Anime.js v5 liquid wave surface undulation + rising water fill
      const animeApi = window.anime && typeof window.anime.animate === 'function' ? window.anime : null;
      if (animeApi && waveFront && waveBack && waveGroup) {
        // Horizontal continuous wave motion (back & front wave crests)
        this._waveAnim = animeApi.animate(waveFront, {
          translateX: [0, -140],
          duration: 2100,
          loop: true,
          ease: 'linear'
        });
        animeApi.animate(waveBack, {
          translateX: [-140, 0],
          duration: 2900,
          loop: true,
          ease: 'linear'
        });

        // Water fills bottom-up inside SVG text mask (y=96 -> y=10)
        this._fillAnim = animeApi.animate(waveGroup, {
          translateY: [78, -6],
          duration: 2600,
          ease: 'inOut(2)',
          onComplete: () => {
            // Subtle breathing bob at top edge once filled
            if (!this.docked) {
              animeApi.animate(waveGroup, {
                translateY: [-6, -1, -6],
                duration: 2400,
                loop: true,
                ease: 'inOut(2)'
              });
            }
          }
        });
      } else if (waveGroup) {
        waveGroup.setAttribute('transform', 'translate(0, -6)');
      }

      // Gentle entrance of hero subtitle/hint via GSAP
      if (window.gsap && document.querySelector('.vwj-hero-sub')) {
        window.gsap.fromTo('.vwj-hero-sub',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.75, delay: 0.25, ease: 'power2.out' }
        );
      }
    }

    _bindDockTriggers() {
      const scroller = document.querySelector('.main-content');
      const checkScrollDock = () => {
        if (this.docked) return;
        const y = Math.max(scroller ? scroller.scrollTop : 0, window.scrollY || 0);
        if (y > 24) this.dockBrand();
      };

      window.addEventListener('scroll', checkScrollDock, { passive: true });
      if (scroller) {
        scroller.addEventListener('scroll', checkScrollDock, { passive: true });
        scroller.addEventListener('wheel', (e) => {
          if (!this.docked && e && e.deltaY > 8) {
            this.dockBrand();
          }
        }, { passive: true });
      }

      // Clicking any topic card, roadmap card, practice card, or sidebar item docks smoothly
      document.addEventListener('click', (e) => {
        if (this.docked) return;
        const target = e.target.closest && e.target.closest(
          '.track-card, .vwj-roadmap-step, .vwj-practice-card, .workflow-tool-card, .sidebar-nav-item, .sidebar-subject-btn, .sidebar-topic-btn, .sidebar-subtopic-link, .vwj-fun-btn.primary'
        );
        if (target) {
          this.dockBrand();
        }
      }, true);
    }

    dockBrand() {
      if (this.docked || this.docking) return;
      this.docked = true;
      this.docking = true;

      const stage = document.getElementById('vwj-hero-stage');
      const heroLogo = document.getElementById('vwj-hero-wordmark');
      const topBrand = document.getElementById('topbar-brand-anchor');

      if (!stage || !heroLogo || !topBrand || stage.style.display === 'none' || this._reduced || !window.gsap) {
        if (stage) stage.style.display = 'none';
        if (topBrand) topBrand.style.opacity = '1';
        this.docking = false;
        return;
      }

      const heroRect = heroLogo.getBoundingClientRect();
      const topRect = topBrand.getBoundingClientRect();
      if (!heroRect.width || !topRect.width) {
        stage.style.display = 'none';
        topBrand.style.opacity = '1';
        this.docking = false;
        return;
      }

      const dx = (topRect.left + topRect.width / 2) - (heroRect.left + heroRect.width / 2);
      const dy = (topRect.top + topRect.height / 2) - (heroRect.top + heroRect.height / 2);
      const scale = Math.max(0.32, Math.min(0.65, topRect.width / heroRect.width));

      const gsap = window.gsap;
      const tl = gsap.timeline({
        onComplete: () => {
          topBrand.style.opacity = '1';
          stage.style.display = 'none';
          this.docking = false;
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        }
      });

      tl.to('.vwj-hero-sub', { opacity: 0, y: -8, duration: 0.22, ease: 'power2.in' }, 0)
        .to(heroLogo, {
          x: dx,
          y: dy,
          scale,
          duration: 0.65,
          ease: 'power3.inOut'
        }, 0.04)
        .to(topBrand, { opacity: 1, duration: 0.22, ease: 'power1.out' }, 0.48)
        .to(heroLogo, { opacity: 0, duration: 0.18 }, 0.52)
        .to(stage, { height: 0, paddingTop: 0, paddingBottom: 0, marginBottom: 0, duration: 0.42, ease: 'power2.inOut' }, 0.28);
    }

    _initScrollReveals() {
      if (this._reduced || !window.gsap || this._scrollInit) return;
      this._scrollInit = true;
      const gsap = window.gsap;
      if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

      const animeApi = window.anime && typeof window.anime.animate === 'function' ? window.anime : null;
      if (animeApi) {
        animeApi.animate('.vwj-fun-card, .vwj-roadmap-step', {
          opacity: [0, 1],
          translateY: [16, 0],
          delay: animeApi.stagger ? animeApi.stagger(55) : 0,
          duration: 550,
          ease: 'out(3)'
        });
      }

      if (window.ScrollTrigger) {
        const scroller = document.querySelector('.main-content');
        document.querySelectorAll('#tracks-grid, .vwj-practice-bento, .workflow-tools-grid').forEach((grid) => {
          const cards = grid.children;
          if (!cards || !cards.length) return;
          const stCfg = {
            trigger: grid,
            start: 'top 92%',
            once: true
          };
          if (scroller) stCfg.scroller = scroller;
          gsap.fromTo(cards,
            { y: 18, opacity: 0.92 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: stCfg
            }
          );
        });
      }
    }

    scrollToTop() {
      const scroller = document.querySelector('.main-content');
      if (this.lenis) this.lenis.scrollTo(0, { immediate: false });
      else if (scroller && typeof scroller.scrollTo === 'function') scroller.scrollTo({ top: 0, behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  window.vwjMotion = new VWJMotionController();
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => window.vwjMotion.init(), 60);
  });
})();
