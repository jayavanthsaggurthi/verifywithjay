/**
 * VerifyWithJay — Interactive Full-Width Horizontal VLSI Carousel
 * Combines 100 VLSI Jokes & Practical Bugs with live Daily Official VLSI News (data/daily-vlsi-news.json).
 * Displays 1 item at a time with seamless right-to-left auto-scroll, mouse drag, touch swipe, and pause-on-interact.
 */
(function (global) {
  'use strict';

  class VLSICarousel {
    constructor(hostId) {
      this.hostId = hostId || 'vwj-vlsi-carousel-section';
      this.items = [];
      this.index = 0;
      this.filter = 'all'; // 'all' | 'news' | 'joke' | 'bug'
      this.intervalMs = 5600;
      this._timer = null;
      this._paused = false;
      this._dragging = false;
      this._dragStartX = 0;
      this._dragDeltaX = 0;
      this._pointerId = null;
      this._newsUpdatedAt = null;
      this._newsCount = 0;
      this._reduced = typeof window !== 'undefined'
        && window.matchMedia
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    _esc(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    _safeUrl(raw) {
      if (!raw || typeof raw !== 'string') return '';
      try {
        const u = new URL(raw);
        return u.protocol === 'https:' ? u.href : '';
      } catch {
        return '';
      }
    }

    _formatDate(iso) {
      if (!iso) return '';
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return '';
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    }

    _buildCombinedFeed(newsItems) {
      const base = Array.isArray(global.VWJ_VLSI_FEED_BASE) ? global.VWJ_VLSI_FEED_BASE.slice() : [];
      const jokes = base.filter((x) => x.category === 'VLSI Joke');
      const bugs = base.filter((x) => x.category === 'Practical Bug');
      const news = Array.isArray(newsItems) ? newsItems.slice() : [];

      // Interleave news near the front and rhythmically across the 100 jokes & bugs
      const combined = [];
      let ni = 0, ji = 0, bi = 0;
      if (news.length > 0) combined.push(news[ni++]);
      while (ji < jokes.length || bi < bugs.length || ni < news.length) {
        if (ji < jokes.length) combined.push(jokes[ji++]);
        if (bi < bugs.length) combined.push(bugs[bi++]);
        if (ni < news.length && (combined.length % 5 === 0 || (ji >= jokes.length && bi >= bugs.length))) {
          combined.push(news[ni++]);
        }
      }
      return combined;
    }

    async mount() {
      const host = document.getElementById(this.hostId);
      if (!host) return;

      // Render immediately with local 100-item dataset, then seamlessly merge official daily news JSON
      this.allItems = this._buildCombinedFeed([]);
      this.items = this.allItems;
      this.index = 0;
      this._renderShell(host);
      this._bindEvents(host);
      this._renderActiveSlide('none');
      this._startAutoScroll();

      try {
        const res = await fetch('data/daily-vlsi-news.json', { cache: 'no-cache' });
        if (res.ok) {
          const data = await res.json();
          const newsList = Array.isArray(data && data.items) ? data.items.filter((x) => x && x.title && x.summary) : [];
          if (newsList.length > 0) {
            this._newsCount = newsList.length;
            this._newsUpdatedAt = data.updatedAt || null;
            this.allItems = this._buildCombinedFeed(newsList);
            this._applyFilter(this.filter, false);
          }
        }
      } catch {
        // Graceful fallback to local 100-item dataset
      }
    }

    _applyFilter(mode, resetIdx = true) {
      this.filter = mode || 'all';
      if (this.filter === 'news') {
        const newsOnly = this.allItems.filter((x) => x.category === 'Latest Tech News');
        this.items = newsOnly.length ? newsOnly : this.allItems;
      } else if (this.filter === 'joke') {
        this.items = this.allItems.filter((x) => x.category === 'VLSI Joke');
      } else if (this.filter === 'bug') {
        this.items = this.allItems.filter((x) => x.category === 'Practical Bug');
      } else {
        this.items = this.allItems;
      }
      if (resetIdx || this.index >= this.items.length) this.index = 0;

      const host = document.getElementById(this.hostId);
      if (host) {
        host.querySelectorAll('.vwj-feed-tab').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.filter === this.filter);
        });
        this._renderActiveSlide('none');
      }
    }

    _renderShell(host) {
      host.innerHTML = `
        <div class="vwj-carousel-card" role="region" aria-roledescription="carousel" aria-label="VLSI Jokes, Practical Bugs, and Official Daily Semiconductor News">
          <div class="vwj-carousel-top">
            <div class="vwj-carousel-tabs" role="tablist" aria-label="Feed categories">
              <button type="button" class="vwj-feed-tab active" data-filter="all">All Feed (${this.allItems.length})</button>
              <button type="button" class="vwj-feed-tab" data-filter="joke">VLSI Jokes (50)</button>
              <button type="button" class="vwj-feed-tab" data-filter="bug">Practical Bugs (50)</button>
              <button type="button" class="vwj-feed-tab" data-filter="news" id="vwj-news-tab-btn">Official News</button>
            </div>
            <div class="vwj-carousel-meta-right">
              <span class="vwj-carousel-counter" id="vwj-carousel-counter">1 / ${this.items.length}</span>
              <div class="vwj-carousel-arrows">
                <button type="button" class="vwj-arrow-btn" id="vwj-prev-btn" aria-label="Previous item" title="Previous">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <button type="button" class="vwj-arrow-btn" id="vwj-next-btn" aria-label="Next item" title="Next">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
                </button>
              </div>
            </div>
          </div>

          <div class="vwj-carousel-viewport" id="vwj-carousel-viewport" tabindex="0">
            <div class="vwj-carousel-stage" id="vwj-carousel-stage"></div>
          </div>

          <div class="vwj-carousel-progress-track" aria-hidden="true">
            <div class="vwj-carousel-progress-fill" id="vwj-carousel-progress-fill"></div>
          </div>
        </div>
      `;
    }

    _renderActiveSlide(direction) {
      const stage = document.getElementById('vwj-carousel-stage');
      const counter = document.getElementById('vwj-carousel-counter');
      const newsBtn = document.getElementById('vwj-news-tab-btn');
      const allBtn = document.querySelector('#vwj-vlsi-carousel-section .vwj-feed-tab[data-filter="all"]');
      if (!stage || !this.items.length) return;

      if (newsBtn) {
        newsBtn.textContent = this._newsCount > 0 ? `Official News (${this._newsCount})` : 'Official News';
      }
      if (allBtn) {
        allBtn.textContent = `All Feed (${this.allItems.length})`;
      }

      const item = this.items[this.index];
      if (counter) counter.textContent = `${this.index + 1} / ${this.items.length}`;

      const badgeCls = item.category === 'Latest Tech News'
        ? 'news'
        : item.category === 'Practical Bug'
        ? 'bug'
        : 'joke';
      const dateStr = this._formatDate(item.publishedAt);
      const safeUrl = this._safeUrl(item.url);

      const slideHtml = `
        <article class="vwj-carousel-slide ${direction === 'next' ? 'slide-from-right' : direction === 'prev' ? 'slide-from-left' : ''}">
          <div class="vwj-slide-head">
            <span class="vwj-slide-badge ${badgeCls}">${this._esc(item.badge || item.category)}</span>
            <span class="vwj-slide-source">${this._esc(item.source || '')}${dateStr ? ` · ${this._esc(dateStr)}` : ''}</span>
          </div>
          <h2 class="vwj-slide-title">${this._esc(item.title)}</h2>
          <p class="vwj-slide-body">${this._esc(item.summary)}</p>
          ${safeUrl ? `
          <div class="vwj-slide-footer">
            <a class="vwj-slide-link" href="${safeUrl}" target="_blank" rel="noopener noreferrer">
              Read Official Source ↗
            </a>
          </div>` : ''}
        </article>
      `;

      stage.style.transform = 'translateX(0)';
      stage.innerHTML = slideHtml;
      this._resetProgressBar();
    }

    _resetProgressBar() {
      const bar = document.getElementById('vwj-carousel-progress-fill');
      if (!bar) return;
      bar.style.transition = 'none';
      bar.style.transform = 'scaleX(0)';
      void bar.offsetWidth;
      if (!this._paused && !this._reduced) {
        bar.style.transition = `transform ${this.intervalMs}ms linear`;
        bar.style.transform = 'scaleX(1)';
      }
    }

    next(manual = false) {
      if (!this.items.length) return;
      this.index = (this.index + 1) % this.items.length;
      this._renderActiveSlide('next');
      if (manual) this._restartAutoScroll();
    }

    prev(manual = false) {
      if (!this.items.length) return;
      this.index = (this.index - 1 + this.items.length) % this.items.length;
      this._renderActiveSlide('prev');
      if (manual) this._restartAutoScroll();
    }

    _pause() {
      this._paused = true;
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
      const bar = document.getElementById('vwj-carousel-progress-fill');
      if (bar) {
        bar.style.transition = 'none';
        bar.style.transform = 'scaleX(0)';
      }
    }

    _resume() {
      if (!this._paused) return;
      this._paused = false;
      this._startAutoScroll();
      this._resetProgressBar();
    }

    _startAutoScroll() {
      if (this._timer) clearInterval(this._timer);
      if (this._paused) return;
      this._timer = setInterval(() => {
        if (!this._paused && !this._dragging && !document.hidden) {
          this.next(false);
        }
      }, this.intervalMs);
    }

    _restartAutoScroll() {
      if (!this._paused) {
        this._startAutoScroll();
      }
    }

    _bindEvents(host) {
      const prevBtn = document.getElementById('vwj-prev-btn');
      const nextBtn = document.getElementById('vwj-next-btn');
      const viewport = document.getElementById('vwj-carousel-viewport');
      const stage = document.getElementById('vwj-carousel-stage');

      if (prevBtn) prevBtn.addEventListener('click', () => this.prev(true));
      if (nextBtn) nextBtn.addEventListener('click', () => this.next(true));

      host.querySelectorAll('.vwj-feed-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          this._applyFilter(btn.dataset.filter, true);
          this._restartAutoScroll();
        });
      });

      host.addEventListener('mouseenter', () => this._pause());
      host.addEventListener('mouseleave', () => {
        if (!this._dragging) this._resume();
      });

      if (viewport && stage) {
        viewport.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); this.next(true); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); this.prev(true); }
        });

        let pointerPending = false;
        let startY = 0;

        const onPointerDown = (e) => {
          if (e.target && e.target.closest && e.target.closest('a, button')) return;
          pointerPending = true;
          this._dragging = false;
          this._dragStartX = e.clientX;
          startY = e.clientY;
          this._dragDeltaX = 0;
          this._pointerId = e.pointerId;
        };

        const onPointerMove = (e) => {
          if (!pointerPending && !this._dragging) return;
          const dx = e.clientX - this._dragStartX;
          const dy = e.clientY - startY;

          if (!this._dragging) {
            if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
              // Vertical scroll gesture: release immediately so page scrolls naturally
              pointerPending = false;
              return;
            }
            if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
              this._dragging = true;
              pointerPending = false;
              this._pause();
              viewport.classList.add('dragging');
              if (viewport.setPointerCapture && this._pointerId != null) {
                try { viewport.setPointerCapture(this._pointerId); } catch {}
              }
            } else {
              return;
            }
          }

          this._dragDeltaX = dx;
          const clamped = Math.max(-120, Math.min(120, this._dragDeltaX));
          stage.style.transition = 'none';
          stage.style.transform = `translateX(${clamped}px)`;
        };

        const onPointerEnd = () => {
          pointerPending = false;
          if (!this._dragging) return;
          this._dragging = false;
          viewport.classList.remove('dragging');
          stage.style.transition = 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)';
          if (this._dragDeltaX <= -48) {
            this.next(true);
          } else if (this._dragDeltaX >= 48) {
            this.prev(true);
          } else {
            stage.style.transform = 'translateX(0)';
          }
          this._dragDeltaX = 0;
          this._resume();
        };

        viewport.addEventListener('pointerdown', onPointerDown, { passive: true });
        viewport.addEventListener('pointermove', onPointerMove, { passive: true });
        viewport.addEventListener('pointerup', onPointerEnd);
        viewport.addEventListener('pointercancel', onPointerEnd);
      }
    }
  }

  global.vwjCarousel = new VLSICarousel('vwj-vlsi-carousel-section');
})(typeof window !== 'undefined' ? window : globalThis);
