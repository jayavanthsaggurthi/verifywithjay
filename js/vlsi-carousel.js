/**
 * VerifyWithJay — Interactive Full-Width Horizontal VLSI Carousel
 * Combines VLSI Jokes, Practical Bugs, and Daily Semiconductor News (data/daily-vlsi-news.json).
 * Minimal 3-element dialog box: Heading, #TypeOfContent, and Content.
 */
(function (global) {
  'use strict';

  class VLSICarousel {
    constructor(hostId) {
      this.hostId = hostId || 'vwj-vlsi-carousel-section';
      this.allItems = [];
      this.items = [];
      this.index = 0;
      this.intervalMs = 5600;
      this._timer = null;
      this._paused = false;
      this._dragging = false;
      this._dragStartX = 0;
      this._dragDeltaX = 0;
      this._pointerId = null;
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

    _cleanSummary(rawSummary) {
      const cleaned = String(rawSummary == null ? '' : rawSummary)
        .replace(/\s*The post\b[\s\S]*$/i, '')
        .replace(/\s+/g, ' ')
        .trim();
      return cleaned;
    }

    _getHashtagMeta(category) {
      if (category === 'Latest Tech News') {
        return { tag: '#VLSINews', cls: 'news' };
      }
      if (category === 'Practical Bug') {
        return { tag: '#PracticalBug', cls: 'bug' };
      }
      return { tag: '#VLSIJoke', cls: 'joke' };
    }

    _buildCombinedFeed(newsItems) {
      const base = Array.isArray(global.VWJ_VLSI_FEED_BASE) ? global.VWJ_VLSI_FEED_BASE.slice() : [];
      const jokes = base.filter((x) => x.category === 'VLSI Joke');
      const bugs = base.filter((x) => x.category === 'Practical Bug');
      const news = Array.isArray(newsItems)
        ? newsItems
          .map((x) => ({
            ...x,
            summary: this._cleanSummary(x && x.summary),
          }))
          .filter((x) => x && x.title && x.summary)
        : [];

      const combined = [];
      let ni = 0;
      let ji = 0;
      let bi = 0;
      if (news.length > 0) {
        combined.push(news[ni++]);
      }
      while (ji < jokes.length || bi < bugs.length || ni < news.length) {
        if (ji < jokes.length) {
          combined.push(jokes[ji++]);
        }
        if (bi < bugs.length) {
          combined.push(bugs[bi++]);
        }
        if (ni < news.length && (combined.length % 5 === 0 || (ji >= jokes.length && bi >= bugs.length))) {
          combined.push(news[ni++]);
        }
      }
      return combined;
    }

    async mount() {
      const host = document.getElementById(this.hostId);
      if (!host) {
        return;
      }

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
          const newsList = Array.isArray(data && data.items)
            ? data.items.filter((x) => x && x.title && this._cleanSummary(x.summary))
            : [];
          if (newsList.length > 0) {
            this.allItems = this._buildCombinedFeed(newsList);
            this.items = this.allItems;
            if (this.index >= this.items.length) {
              this.index = 0;
            }
            this._renderActiveSlide('none');
          }
        }
      } catch {
        // Graceful fallback to local 100-item dataset
      }
    }

    _renderShell(host) {
      host.innerHTML = `
        <div class="vwj-carousel-card" role="region" aria-roledescription="carousel" aria-label="VLSI Feed">
          <div class="vwj-carousel-viewport" id="vwj-carousel-viewport" tabindex="0">
            <div class="vwj-carousel-stage" id="vwj-carousel-stage"></div>
          </div>
        </div>
      `;
    }

    _renderActiveSlide(direction) {
      const stage = document.getElementById('vwj-carousel-stage');
      if (!stage || !this.items.length) {
        return;
      }

      const item = this.items[this.index];
      const { tag, cls } = this._getHashtagMeta(item.category);
      const animClass = direction === 'next'
        ? 'slide-from-right'
        : direction === 'prev'
          ? 'slide-from-left'
          : '';

      const slideHtml = `
        <article class="vwj-carousel-slide ${animClass}">
          <h2 class="vwj-slide-title">${this._esc(item.title)}</h2>
          <span class="vwj-slide-badge ${cls}">${this._esc(tag)}</span>
          <p class="vwj-slide-body">${this._esc(item.summary)}</p>
        </article>
      `;

      stage.style.transform = 'translateX(0)';
      stage.innerHTML = slideHtml;
    }

    next(manual = false) {
      if (!this.items.length) {
        return;
      }
      this.index = (this.index + 1) % this.items.length;
      this._renderActiveSlide('next');
      if (manual) {
        this._restartAutoScroll();
      }
    }

    prev(manual = false) {
      if (!this.items.length) {
        return;
      }
      this.index = (this.index - 1 + this.items.length) % this.items.length;
      this._renderActiveSlide('prev');
      if (manual) {
        this._restartAutoScroll();
      }
    }

    _pause() {
      this._paused = true;
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
    }

    _resume() {
      if (!this._paused) {
        return;
      }
      this._paused = false;
      this._startAutoScroll();
    }

    _startAutoScroll() {
      if (this._timer) {
        clearInterval(this._timer);
      }
      if (this._paused) {
        return;
      }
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
      const viewport = document.getElementById('vwj-carousel-viewport');
      const stage = document.getElementById('vwj-carousel-stage');

      host.addEventListener('mouseenter', () => this._pause());
      host.addEventListener('mouseleave', () => {
        if (!this._dragging) {
          this._resume();
        }
      });

      if (viewport && stage) {
        viewport.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.next(true);
          }
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.prev(true);
          }
        });

        let pointerPending = false;
        let startY = 0;

        const onPointerDown = (e) => {
          if (e.target && e.target.closest && e.target.closest('a, button')) {
            return;
          }
          pointerPending = true;
          this._dragging = false;
          this._dragStartX = e.clientX;
          startY = e.clientY;
          this._dragDeltaX = 0;
          this._pointerId = e.pointerId;
        };

        const onPointerMove = (e) => {
          if (!pointerPending && !this._dragging) {
            return;
          }
          const dx = e.clientX - this._dragStartX;
          const dy = e.clientY - startY;

          if (!this._dragging) {
            if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
              pointerPending = false;
              return;
            }
            if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
              this._dragging = true;
              pointerPending = false;
              this._pause();
              viewport.classList.add('dragging');
              if (viewport.setPointerCapture && this._pointerId != null) {
                try {
                  viewport.setPointerCapture(this._pointerId);
                } catch {
                  // Ignore capture failure on detached elements
                }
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
          if (!this._dragging) {
            return;
          }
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
