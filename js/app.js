/**
 * VerifyWithJay - Main Application Coordinator
 * Handles roadmap interactions, modal viewports, deep-dive expansion,
 * copy-to-clipboard, audio toggle, and responsive layouts.
 */

class App {
  constructor() {
    this.currentStageId = 'stage-1';
    this.activeDeepDiveId = null;
    this.init();
  }

  init() {
    // 1. Initialize Subsystems
    if (window.VLSICanvasBackground) {
      window.vlsiBg = new window.VLSICanvasBackground('vlsi-canvas');
    }

    if (window.WaveformVisualizer) {
      window.waveformViz = new window.WaveformVisualizer('hero-waveform-canvas', 'waveform-container');
    }

    if (window.BugHunterWidget) {
      window.bugHunter = new window.BugHunterWidget('bug-hunter-container');
    }

    if (window.CommandPalette) {
      window.commandPalette = new window.CommandPalette();
    }

    // 2. Render Dynamic Components
    this.renderRoadmapSelector();
    this.renderRoadmapDetail(this.currentStageId);
    this.renderDeepDivesGrid();
    this.setupAudioButton();
    this.setupStickyNav();

    // 3. Setup Global Click Handlers for Modals
    window.addEventListener('click', (e) => {
      const modal = document.getElementById('deep-dive-modal');
      if (e.target === modal) {
        this.closeDeepDive();
      }
    });

    // 4. Keyboard Escape for Modals
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeDeepDive();
      }
    });
  }

  // Roadmap Section Logic
  renderRoadmapSelector() {
    const selectorContainer = document.getElementById('roadmap-timeline-steps');
    if (!selectorContainer || !window.ROADMAP_DATA) return;

    selectorContainer.innerHTML = window.ROADMAP_DATA.map((stage) => {
      const isActive = stage.id === this.currentStageId;
      return `
        <button onclick="window.app.selectRoadmapStage('${stage.id}')"
                class="group text-left p-4 rounded-xl transition-all duration-200 border relative ${
                  isActive
                    ? 'bg-slate-900 border-amber-500/40 shadow-lg shadow-amber-950/20'
                    : 'bg-slate-950/40 border-white/5 hover:border-white/10 hover:bg-slate-900/60'
                }">
          <!-- Active Indicator Light -->
          <div class="flex items-center justify-between mb-2">
            <span class="font-mono text-xs font-bold ${isActive ? 'text-amber-400' : 'text-slate-500 group-hover:text-slate-400'}">
              STAGE ${stage.number}
            </span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded-full ${
              isActive 
                ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30' 
                : 'bg-slate-800/80 text-slate-400'
            }">
              ${stage.duration}
            </span>
          </div>

          <h3 class="text-sm font-semibold font-sans mb-1 ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}">
            ${stage.title}
          </h3>

          <p class="text-xs text-slate-400 line-clamp-2">
            ${stage.subtitle}
          </p>

          ${isActive ? `
            <div class="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
          ` : ''}
        </button>
      `;
    }).join('');
  }

  selectRoadmapStage(stageId) {
    this.currentStageId = stageId;
    this.renderRoadmapSelector();
    this.renderRoadmapDetail(stageId);
    if (window.soundFX) window.soundFX.playClick();
  }

  renderRoadmapDetail(stageId) {
    const detailContainer = document.getElementById('roadmap-stage-detail');
    if (!detailContainer || !window.ROADMAP_DATA) return;

    const stage = window.ROADMAP_DATA.find(s => s.id === stageId);
    if (!stage) return;

    detailContainer.innerHTML = `
      <div class="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-md shadow-2xl animate-fade-in">
        <!-- Stage Header Banner -->
        <div class="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <span class="px-2.5 py-0.5 text-xs font-mono font-bold rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                STAGE ${stage.number}
              </span>
              <span class="px-2.5 py-0.5 text-xs font-mono rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                ${stage.badge}
              </span>
              <span class="text-xs font-mono text-slate-400">${stage.duration}</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-bold text-white tracking-tight">${stage.title}</h3>
            <p class="text-sm text-slate-400 mt-1 max-w-2xl">${stage.description}</p>
          </div>

          <button onclick="window.app.copyCodeSnippet('roadmap-code')" 
                  class="flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 transition-colors shadow-sm">
            <svg class="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
            </svg>
            <span id="copy-btn-text">Copy Sample RTL</span>
          </button>
        </div>

        <!-- 2-Column Grid: Left Modules & Interview, Right Code Snippet -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          <!-- Left Column (Modules & Interview Q&A) -->
          <div class="lg:col-span-7 space-y-6">
            <!-- Key Modules -->
            <div>
              <h4 class="text-xs font-mono font-bold tracking-wider text-amber-400 uppercase mb-3 flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                Core Curriculum Modules
              </h4>
              <div class="space-y-3">
                ${stage.modules.map(mod => `
                  <div class="p-3.5 rounded-lg bg-slate-950/60 border border-white/5 hover:border-white/10 transition-colors">
                    <div class="text-xs font-semibold text-slate-200 font-sans">${mod.title}</div>
                    <div class="text-xs text-slate-400 mt-1 leading-relaxed">${mod.detail}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Capstone Lab Project Box -->
            <div class="p-4 rounded-xl bg-gradient-to-r from-sky-950/30 to-slate-950/60 border border-sky-500/30">
              <div class="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                </svg>
                Stage Capstone Project
              </div>
              <p class="text-xs text-slate-200 font-medium">${stage.project}</p>
            </div>

            <!-- Top Silicon Interview Insight -->
            <div class="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20">
              <div class="text-[11px] font-mono font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Foundry / ASIC Interview Insight
              </div>
              <div class="text-xs font-semibold text-slate-200">${stage.interviewQuestion.q}</div>
              <div class="text-xs text-slate-400 mt-2 leading-relaxed bg-slate-950/40 p-2.5 rounded border border-white/5">
                ${stage.interviewQuestion.a}
              </div>
            </div>
          </div>

          <!-- Right Column (Code Architecture Preview) -->
          <div class="lg:col-span-5 flex flex-col">
            <h4 class="text-xs font-mono font-bold tracking-wider text-sky-400 uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
              Verification Architecture Snippet
            </h4>
            <div class="bg-slate-950 rounded-xl p-4 border border-white/10 font-mono text-xs overflow-x-auto flex-1 shadow-inner text-slate-300">
              <pre id="roadmap-code"><code>${this.escapeHtml(stage.codeSnippet)}</code></pre>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Technical Deep-Dives Grid
  renderDeepDivesGrid() {
    const gridContainer = document.getElementById('deep-dives-grid');
    if (!gridContainer || !window.DEEP_DIVES) return;

    gridContainer.innerHTML = window.DEEP_DIVES.map(article => `
      <div onclick="window.app.openDeepDive('${article.id}')"
           class="group p-6 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-amber-500/40 hover:bg-slate-900/90 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-amber-950/20 flex flex-col justify-between">
        <div>
          <!-- Article Metadata Header -->
          <div class="flex items-center justify-between mb-4">
            <span class="px-2.5 py-0.5 text-xs font-mono font-bold rounded border"
                  style="color: ${article.tagColor}; background-color: ${article.tagColor}15; border-color: ${article.tagColor}35;">
              ${article.tag}
            </span>
            <span class="text-xs font-mono text-slate-400 flex items-center gap-1">
              <svg class="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              ${article.readTime}
            </span>
          </div>

          <h3 class="text-lg font-bold text-slate-100 group-hover:text-amber-300 transition-colors mb-2 font-sans leading-snug">
            ${article.title}
          </h3>

          <p class="text-xs text-slate-400 leading-relaxed line-clamp-3">
            ${article.summary}
          </p>
        </div>

        <div class="pt-5 mt-5 border-t border-white/5 flex items-center justify-between">
          <span class="text-xs font-mono text-slate-500">${article.author}</span>
          <span class="text-xs font-mono text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide →
          </span>
        </div>
      </div>
    `).join('');
  }

  openDeepDive(articleId) {
    const article = window.DEEP_DIVES.find(a => a.id === articleId);
    if (!article) return;

    this.activeDeepDiveId = articleId;
    const modal = document.getElementById('deep-dive-modal');
    const content = document.getElementById('deep-dive-modal-content');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="p-6 sm:p-8">
        <!-- Modal Top Bar -->
        <div class="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 text-xs font-mono font-bold rounded"
                  style="color: ${article.tagColor}; background-color: ${article.tagColor}15; border: 1px solid ${article.tagColor}35;">
              ${article.tag}
            </span>
            <span class="text-xs font-mono text-slate-400">${article.readTime}</span>
          </div>
          <button onclick="window.app.closeDeepDive()" 
                  class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Title & Author -->
        <h2 class="text-xl sm:text-3xl font-bold text-white tracking-tight mb-2">${article.title}</h2>
        <div class="flex items-center gap-3 text-xs font-mono text-slate-400 mb-6 pb-4 border-b border-white/5">
          <span>By ${article.author}</span>
          <span>•</span>
          <span>${article.date}</span>
        </div>

        <!-- Main Formatted Article Content -->
        <div class="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
          ${this.formatMarkdown(article.content)}
        </div>

        <!-- Copyable Production Code Card -->
        ${article.codeToCopy ? `
          <div class="mt-8 p-5 rounded-xl bg-slate-950 border border-white/10">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-mono font-semibold text-amber-400 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                Ready-to-Use SystemVerilog Snippet
              </span>
              <button onclick="window.app.copyText('${this.escapeQuotes(article.codeToCopy)}', this)"
                      class="px-3 py-1 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 transition-colors flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                </svg>
                <span>Copy Code</span>
              </button>
            </div>
            <pre class="font-mono text-xs text-slate-200 overflow-x-auto p-3 rounded bg-slate-900 border border-white/5"><code>${this.escapeHtml(article.codeToCopy)}</code></pre>
          </div>
        ` : ''}

        <!-- Modal Bottom Close -->
        <div class="mt-8 pt-4 border-t border-white/10 flex justify-end">
          <button onclick="window.app.closeDeepDive()" 
                  class="px-4 py-2 text-xs font-mono rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors">
            Close Article (Esc)
          </button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (window.soundFX) window.soundFX.playClick();
  }

  closeDeepDive() {
    const modal = document.getElementById('deep-dive-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
    document.body.style.overflow = '';
  }

  // Copy to clipboard helper
  copyCodeSnippet(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    navigator.clipboard.writeText(el.innerText).then(() => {
      this.showToast("SystemVerilog snippet copied to clipboard!");
      if (window.soundFX) window.soundFX.playClick();
    });
  }

  copyText(text, btnElement) {
    navigator.clipboard.writeText(text).then(() => {
      this.showToast("Code copied to clipboard!");
      if (btnElement) {
        const originalHtml = btnElement.innerHTML;
        btnElement.innerHTML = `
          <svg class="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
          <span class="text-emerald-300">Copied!</span>
        `;
        setTimeout(() => { btnElement.innerHTML = originalHtml; }, 2000);
      }
      if (window.soundFX) window.soundFX.playClick();
    });
  }

  showToast(message) {
    let toast = document.getElementById('global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-slate-900 border border-amber-500/40 text-amber-200 text-xs font-mono shadow-2xl flex items-center gap-2 transition-all transform duration-300 translate-y-12 opacity-0 pointer-events-none';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <svg class="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
      </svg>
      <span>${message}</span>
    `;
    toast.classList.remove('translate-y-12', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.add('translate-y-12', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2800);
  }

  setupAudioButton() {
    const btn = document.getElementById('audio-toggle-btn');
    if (!btn || !window.soundFX) return;

    const updateBtn = () => {
      if (window.soundFX.muted) {
        btn.innerHTML = `
          <svg class="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/>
          </svg>
        `;
        btn.title = "Audio Haptics Muted (Click to Enable)";
      } else {
        btn.innerHTML = `
          <svg class="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
          </svg>
        `;
        btn.title = "Audio Haptics Active (Click to Mute)";
      }
    };

    updateBtn();
    btn.addEventListener('click', () => {
      window.soundFX.toggleMute();
      updateBtn();
      if (!window.soundFX.muted) {
        window.soundFX.playClick();
      }
    });
  }

  setupStickyNav() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        nav.classList.add('bg-slate-950/80', 'backdrop-blur-md', 'border-b', 'border-white/10', 'shadow-2xl');
      } else {
        nav.classList.remove('bg-slate-950/80', 'backdrop-blur-md', 'border-b', 'border-white/10', 'shadow-2xl');
      }
    });
  }

  scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  formatMarkdown(content) {
    if (!content) return '';
    // Format headers
    let html = content
      .replace(/^### (.*$)/gim, '<h4 class="text-base font-bold text-white font-sans mt-4 mb-2">$1</h4>')
      .replace(/^## (.*$)/gim, '<h3 class="text-lg font-bold text-white font-sans mt-6 mb-3">$1</h3>')
      .replace(/^# (.*$)/gim, '<h2 class="text-xl font-bold text-white font-sans mt-8 mb-4">$1</h2>');

    // Format code blocks
    html = html.replace(/```(systemverilog|verilog)?([\s\S]*?)```/g, (match, lang, code) => {
      return `<pre class="bg-slate-950 p-4 rounded-xl border border-white/10 font-mono text-xs overflow-x-auto text-slate-200 my-4"><code>${this.escapeHtml(code.trim())}</code></pre>`;
    });

    // Format inline code
    html = html.replace(/`([^`]+)`/g, '<code class="bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded text-xs font-mono">$1</code>');

    // Format bold text
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-slate-100">$1</strong>');

    // Format bullet points
    html = html.replace(/^\s*-\s+(.*$)/gim, '<li class="ml-4 list-disc text-slate-300 text-xs">$1</li>');

    // Format horizontal rules
    html = html.replace(/---/g, '<hr class="border-white/10 my-6"/>');

    return html;
  }

  escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  escapeQuotes(str) {
    if (!str) return '';
    return str.replace(/'/g, "\\'").replace(/"/g, '&quot;').replace(/\n/g, '\\n');
  }
}

// Auto-instantiate when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
});
