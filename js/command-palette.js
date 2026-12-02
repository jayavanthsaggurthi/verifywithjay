/**
 * VerifyWithJay - Keyboard Command Palette (Ctrl+K / Cmd+K)
 * Fast fuzzy search for curriculum stages, deep dives, waveform triggers, and shortcuts.
 */

class CommandPalette {
  constructor() {
    this.modal = document.getElementById('command-palette-modal');
    this.input = document.getElementById('command-palette-input');
    this.resultsList = document.getElementById('command-palette-results');
    this.isOpen = false;
    this.selectedIndex = 0;
    this.currentItems = [];

    this.commands = [
      // Roadmap Stages
      {
        id: 'stage-1',
        category: 'Roadmap',
        title: 'Stage 01: Digital Design & Verilog Foundations',
        subtitle: 'FSMs, Blocking vs Non-Blocking, Timing Margin, CDC Synchronizers',
        action: () => this.jumpToRoadmap('stage-1')
      },
      {
        id: 'stage-2',
        category: 'Roadmap',
        title: 'Stage 02: SystemVerilog & UVM Architecture',
        subtitle: 'OOP, Interfaces, TLM Ports, Factory Overrides, Scoreboarding',
        action: () => this.jumpToRoadmap('stage-2')
      },
      {
        id: 'stage-3',
        category: 'Roadmap',
        title: 'Stage 03: Bus & High-Speed Protocols',
        subtitle: 'AMBA AXI4, PCIe Gen3/4/5 TLPs, DLLP Replay, Flow Control Credits',
        action: () => this.jumpToRoadmap('stage-3')
      },
      {
        id: 'stage-4',
        category: 'Roadmap',
        title: 'Stage 04: Waveform Triage & Assertion-Based Verification',
        subtitle: 'Concurrent SVA, Preponed Sampling, Implication Operators, Verdi Triage',
        action: () => this.jumpToRoadmap('stage-4')
      },

      // Deep Dives
      {
        id: 'deep-dive-axi',
        category: 'Deep-Dives',
        title: 'AXI4 Handshake Deadlock Prevention',
        subtitle: 'ARM Spec A3.2.1, circular dependencies, stability assertions',
        action: () => window.app.openDeepDive('axi4-deadlock-prevention')
      },
      {
        id: 'deep-dive-uvm',
        category: 'Deep-Dives',
        title: 'Building Scalable UVM In-Order & Out-of-Order Scoreboards',
        subtitle: 'Multi-threaded queues, ID tracking, check_phase drain auditing',
        action: () => window.app.openDeepDive('scalable-uvm-scoreboard')
      },
      {
        id: 'deep-dive-pcie',
        category: 'Deep-Dives',
        title: 'PCIe TLP Completion Timeout & Credit Flow Control Debug',
        subtitle: 'Split transactions, MRd/CplD tags, credit leaks',
        action: () => window.app.openDeepDive('pcie-tlp-credit-debug')
      },
      {
        id: 'deep-dive-sva',
        category: 'Deep-Dives',
        title: 'Mastering SVA: Non-Overlapping Implication & Preponed Sampling',
        subtitle: 'Event queue regions, avoid false positives, temporal repetition',
        action: () => window.app.openDeepDive('mastering-sva-implication')
      },

      // Interactive Tools
      {
        id: 'tool-trigger-tx',
        category: 'Interactive Tools',
        title: 'Waveform: Trigger AXI Transaction Handshake',
        subtitle: 'Fires an animated burst on VALID/READY with payload in live scope',
        action: () => {
          this.close();
          window.app.scrollToSection('hero-waveform');
          if (window.waveformViz) window.waveformViz.triggerTransaction();
        }
      },
      {
        id: 'tool-inject-bug',
        category: 'Interactive Tools',
        title: 'Waveform: Inject Protocol Violation',
        subtitle: 'Mutates DATA while VALID is active, triggering SVA assertion failure',
        action: () => {
          this.close();
          window.app.scrollToSection('hero-waveform');
          if (window.waveformViz) window.waveformViz.injectProtocolViolation();
        }
      },
      {
        id: 'tool-spot-bug',
        category: 'Interactive Tools',
        title: 'Spot the Bug: Verification Reflex Challenge',
        subtitle: 'Inspect RTL snippets and click the buggy line to test your reflexes',
        action: () => {
          this.close();
          window.app.scrollToSection('spot-the-bug');
        }
      },

      // Navigation
      {
        id: 'nav-about',
        category: 'About & Community',
        title: 'About Saggurthi Jayavanth',
        subtitle: 'ASIC/SoC Verification Engineer background & platform mission',
        action: () => {
          this.close();
          window.app.scrollToSection('about-jay');
        }
      }
    ];

    this.init();
  }

  init() {
    // Keyboard listeners
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.toggle();
      } else if (e.key === 'Escape' && this.isOpen) {
        this.close();
      } else if (this.isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.moveSelection(1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.moveSelection(-1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.executeSelected();
        }
      }
    });

    if (this.input) {
      this.input.addEventListener('input', () => this.filter(this.input.value));
    }
  }

  open() {
    this.isOpen = true;
    if (this.modal) {
      this.modal.classList.remove('hidden');
      this.modal.classList.add('flex');
    }
    if (this.input) {
      this.input.value = '';
      this.input.focus();
    }
    this.filter('');
    if (window.soundFX) window.soundFX.playClick();
  }

  close() {
    this.isOpen = false;
    if (this.modal) {
      this.modal.classList.add('hidden');
      this.modal.classList.remove('flex');
    }
  }

  toggle() {
    if (this.isOpen) this.close();
    else this.open();
  }

  filter(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      this.currentItems = this.commands;
    } else {
      this.currentItems = this.commands.filter(cmd => 
        cmd.title.toLowerCase().includes(q) ||
        cmd.subtitle.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q)
      );
    }
    this.selectedIndex = 0;
    this.renderResults();
  }

  moveSelection(delta) {
    if (this.currentItems.length === 0) return;
    this.selectedIndex = (this.selectedIndex + delta + this.currentItems.length) % this.currentItems.length;
    this.renderResults();

    const selectedEl = document.getElementById(`cmd-item-${this.selectedIndex}`);
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'nearest' });
    }
  }

  executeSelected() {
    if (this.currentItems[this.selectedIndex]) {
      this.currentItems[this.selectedIndex].action();
      this.close();
    }
  }

  jumpToRoadmap(stageId) {
    this.close();
    window.app.scrollToSection('roadmap');
    window.app.selectRoadmapStage(stageId);
  }

  renderResults() {
    if (!this.resultsList) return;

    if (this.currentItems.length === 0) {
      this.resultsList.innerHTML = `
        <div class="p-8 text-center text-slate-500 font-mono text-xs">
          No matching verification topics found for this query.
        </div>
      `;
      return;
    }

    // Group items by category
    const categories = {};
    this.currentItems.forEach((item, index) => {
      if (!categories[item.category]) categories[item.category] = [];
      categories[item.category].push({ ...item, globalIndex: index });
    });

    let html = '';
    for (const [catName, items] of Object.entries(categories)) {
      html += `
        <div class="px-3 pt-3 pb-1 text-[10px] font-mono font-semibold tracking-wider text-slate-500 uppercase">
          ${catName}
        </div>
      `;
      items.forEach(item => {
        const isSelected = item.globalIndex === this.selectedIndex;
        html += `
          <div id="cmd-item-${item.globalIndex}"
               onclick="window.commandPalette.selectAndExecute(${item.globalIndex})"
               class="px-3 py-2.5 rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                 isSelected 
                   ? 'bg-amber-500/15 border border-amber-500/40 text-amber-200' 
                   : 'hover:bg-slate-800/60 text-slate-300'
               }">
            <div class="min-w-0 pr-3">
              <div class="text-xs font-medium font-sans truncate ${isSelected ? 'text-amber-300' : 'text-slate-200'}">
                ${item.title}
              </div>
              <div class="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                ${item.subtitle}
              </div>
            </div>
            <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 shrink-0">
              ${isSelected ? '↵ Select' : 'Jump'}
            </span>
          </div>
        `;
      });
    }

    this.resultsList.innerHTML = html;
  }

  selectAndExecute(index) {
    this.selectedIndex = index;
    this.executeSelected();
  }
}

window.CommandPalette = CommandPalette;
