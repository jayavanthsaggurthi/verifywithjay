/**
 * VerifyWithJay - Interactive "Spot the Bug" Verification Reflex Widget
 * Presents authentic hardware description & protocol scenarios where users
 * must click on the buggy line to test their design verification instincts.
 */

class BugHunterWidget {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.challenges = [
      {
        id: "axi-payload-stability",
        title: "Protocol Violation: AXI4 Handshake Stability",
        protocol: "AMBA AXI4 Stream / Channel",
        difficulty: "Intermediate",
        snippet: [
          { line: 1, text: "always_ff @(posedge aclk or negedge aresetn) begin", isBug: false },
          { line: 2, text: "  if (!aresetn) begin valid <= 1'b0; end", isBug: false },
          { line: 3, text: "  else if (start_tx) begin", isBug: false },
          { line: 4, text: "    valid <= 1'b1;", isBug: false },
          { line: 5, text: "    payload <= next_payload; // Overwritten every clock cycle", isBug: true, comment: "Buggy line: overwrites payload without waiting for ready" },
          { line: 6, text: "  end", isBug: false },
          { line: 7, text: "end", isBug: false }
        ],
        bugLine: 5,
        explanation: {
          title: "ARM AMBA AXI4 Specification Rule A3.2.1 Violation",
          detail: "Once VALID is asserted, the master MUST NOT change the payload (DATA, ADDR, or control signals) until the transfer completes with READY asserted (VALID && READY). In line 5, the design unconditionally overwrites `payload <= next_payload` each clock cycle, corrupting in-flight transactions if the slave inserts wait-states!"
        },
        hint: "Review AMBA AXI rules regarding signal stability while VALID is asserted and READY is low."
      },
      {
        id: "blocking-assignment-race",
        title: "Simulation Race: Blocking Assignment in Sequential RTL",
        protocol: "IEEE 1800 SystemVerilog RTL",
        difficulty: "Fundamental",
        snippet: [
          { line: 1, text: "always_ff @(posedge clk or negedge rst_n) begin", isBug: false },
          { line: 2, text: "  if (!rst_n) state_q <= IDLE;", isBug: false },
          { line: 3, text: "  else begin", isBug: false },
          { line: 4, text: "    state_q = next_state; // Note the assignment operator", isBug: true, comment: "Buggy line: blocking assignment in sequential clock block" },
          { line: 5, text: "    valid_q <= (state_q == ACTIVE);", isBug: false },
          { line: 6, text: "  end", isBug: false },
          { line: 7, text: "end", isBug: false }
        ],
        bugLine: 4,
        explanation: {
          title: "IEEE 1800 Delta Cycle Race Condition",
          detail: "Using blocking assignment (=) instead of non-blocking (<=) inside sequential `always_ff` blocks schedules state_q's update in the simulator's Active region instead of the NBA region. Other concurrent sequential blocks sampling `state_q` on the same posedge will experience non-deterministic simulation race conditions depending on simulator execution ordering!"
        },
        hint: "Examine the assignment operator used on sequential state register line 4."
      },
      {
        id: "uvm-objection-deadlock",
        title: "Testbench Hang: Missing UVM Objection Drop",
        protocol: "UVM 1.2 Sequence Phase Execution",
        difficulty: "Advanced",
        snippet: [
          { line: 1, text: "virtual task body();", isBug: false },
          { line: 2, text: "  starting_phase.raise_objection(this);", isBug: false },
          { line: 3, text: "  `uvm_do_with(req, { req.addr == 32'h1000; })", isBug: false },
          { line: 4, text: "  `uvm_info(get_type_name(), \"Packet Sent\", UVM_LOW)", isBug: false },
          { line: 5, text: "  // Task finishes execution here without dropping objection!", isBug: true, comment: "Buggy line: missing drop_objection" },
          { line: 6, text: "endtask : body", isBug: false }
        ],
        bugLine: 5,
        explanation: {
          title: "Permanent Simulation Deadlock (Phase Hang)",
          detail: "UVM phases rely on an objection counter mechanism to determine when all active stimulus has drained. If a sequence raises an objection (`starting_phase.raise_objection`) but terminates without calling `starting_phase.drop_objection(this)`, the objection count never reaches zero. The UVM `run_phase` will hang indefinitely until simulation timeout kills the job!"
        },
        hint: "What happens to the objection count when this task finishes?"
      }
    ];

    this.currentIndex = 0;
    this.score = 0;
    this.attempts = 0;
    this.solved = {};

    this.init();
  }

  init() {
    this.render();
  }

  setChallenge(index) {
    this.currentIndex = index;
    this.render();
  }

  checkLine(lineNumber) {
    const challenge = this.challenges[this.currentIndex];
    const isCorrect = (lineNumber === challenge.bugLine);
    const feedbackEl = document.getElementById('bug-feedback-area');

    this.attempts++;

    if (isCorrect) {
      if (!this.solved[this.currentIndex]) {
        this.solved[this.currentIndex] = true;
        this.score++;
      }

      if (window.soundFX) window.soundFX.playSuccess();

      // Highlight the correct line
      const lineEl = document.getElementById(`bug-line-${lineNumber}`);
      if (lineEl) {
        lineEl.classList.remove('hover:bg-slate-800/60');
        lineEl.classList.add('bg-emerald-500/20', 'border-l-4', 'border-emerald-400', 'text-emerald-300');
      }

      if (feedbackEl) {
        feedbackEl.innerHTML = `
          <div class="p-4 rounded-lg bg-emerald-950/40 border border-emerald-500/40 animate-fade-in">
            <div class="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
              <svg class="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <span>Spot On! ${challenge.explanation.title}</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed mt-2">${challenge.explanation.detail}</p>
            <div class="mt-3 flex items-center justify-between">
              <span class="text-xs font-mono text-emerald-400">Score: ${this.score}/${this.challenges.length} solved</span>
              <button onclick="window.bugHunter.nextChallenge()" class="px-3 py-1 text-xs font-mono rounded bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-colors">
                ${this.currentIndex < this.challenges.length - 1 ? 'Next Challenge →' : 'Replay Challenges ↻'}
              </button>
            </div>
          </div>
        `;
      }
    } else {
      if (window.soundFX) window.soundFX.playAssertionFail();

      // Shake effect on feedback
      const lineEl = document.getElementById(`bug-line-${lineNumber}`);
      if (lineEl) {
        lineEl.classList.add('bg-rose-500/20', 'animate-shake');
        setTimeout(() => lineEl.classList.remove('animate-shake', 'bg-rose-500/20'), 600);
      }

      if (feedbackEl) {
        feedbackEl.innerHTML = `
          <div class="p-3 rounded-lg bg-rose-950/30 border border-rose-500/30 text-rose-300 text-xs animate-fade-in flex items-start gap-2.5">
            <svg class="w-4 h-4 text-rose-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
            <div>
              <span class="font-medium text-rose-400">Not quite on Line ${lineNumber}.</span>
              <p class="mt-1 text-slate-400">${challenge.hint}</p>
            </div>
          </div>
        `;
      }
    }
  }

  nextChallenge() {
    this.currentIndex = (this.currentIndex + 1) % this.challenges.length;
    this.render();
  }

  render() {
    const c = this.challenges[this.currentIndex];

    this.container.innerHTML = `
      <div class="p-5 sm:p-6 rounded-xl bg-slate-900/90 border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <!-- Top Silicon Header -->
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                SCENARIO 0${this.currentIndex + 1}
              </span>
              <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                ${c.protocol}
              </span>
              <span class="text-xs text-slate-400 font-mono">${c.difficulty}</span>
            </div>
            <h4 class="text-base font-semibold text-slate-100 mt-1">${c.title}</h4>
          </div>

          <!-- Scenario Switcher Buttons -->
          <div class="flex items-center gap-1.5 bg-slate-950/60 p-1 rounded-lg border border-white/5">
            ${this.challenges.map((ch, idx) => `
              <button onclick="window.bugHunter.setChallenge(${idx})" 
                      class="px-2.5 py-1 text-xs font-mono rounded transition-all ${idx === this.currentIndex 
                        ? 'bg-amber-500 text-slate-950 font-bold shadow-sm' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}">
                #0${idx + 1}
              </button>
            `).join('')}
          </div>
        </div>

        <p class="text-xs text-slate-400 mt-3 mb-4">
          <strong class="text-amber-400 font-mono">Instruction:</strong> Inspect the SystemVerilog / UVM snippet below and click directly on the buggy line that causes a simulation race, deadlock, or protocol violation.
        </p>

        <!-- Code Block with Clickable Lines -->
        <div class="bg-slate-950 rounded-lg p-3 sm:p-4 border border-white/5 font-mono text-xs overflow-x-auto select-none shadow-inner">
          <div class="space-y-1">
            ${c.snippet.map(item => `
              <div id="bug-line-${item.line}" 
                   onclick="window.bugHunter.checkLine(${item.line})"
                   class="group flex items-center gap-3 px-2 py-1 rounded transition-colors cursor-pointer hover:bg-slate-800/60 border border-transparent">
                <span class="text-slate-600 w-6 text-right select-none group-hover:text-amber-400 font-mono text-[11px]">${item.line}</span>
                <span class="text-slate-200 group-hover:text-amber-200 transition-colors whitespace-pre font-mono">${this.escapeHtml(item.text)}</span>
                <span class="ml-auto opacity-0 group-hover:opacity-100 text-[10px] text-amber-400 font-sans tracking-wide transition-opacity">
                  [Click to debug]
                </span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Dynamic Feedback Area -->
        <div id="bug-feedback-area" class="mt-4 min-h-[48px]">
          <div class="flex items-center justify-between text-xs text-slate-500 font-mono">
            <span>Click any line above to test your hypothesis.</span>
            <span>Reflex Score: <span class="text-amber-400 font-semibold">${this.score}</span> / ${this.challenges.length}</span>
          </div>
        </div>
      </div>
    `;
  }

  escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}

window.BugHunterWidget = BugHunterWidget;
