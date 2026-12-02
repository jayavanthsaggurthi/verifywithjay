/**
 * verifywithjay — Industry Interview Preparation Question Bank
 * Curated from Tier-1 Semiconductor Interview Experiences
 * Format: Individual clean card box for each question, company in brackets, minimal GUI, toggleable answer tagline.
 */

window.INTERVIEW_PREP_DATA = [
  /* ══════════════════════════════════════════════════════
     TOPIC 1: DIGITAL ELECTRONICS, TIMING & CDC (20 Questions)
  ══════════════════════════════════════════════════════ */
  {
    topicId: "de_timing",
    topicTitle: "Digital Electronics, Timing & CDC",
    questions: [
      {
        id: "de_q1",
        companies: "AMD, Qualcomm, Xilinx",
        title: "Explain Setup and Hold time in detail. How do you fix Setup vs Hold violations in an ASIC design?",
        answer: `<h4>1. Physical Definitions</h4>
<p><strong>Setup Time (t_su):</strong> Minimum time data must be stable before the active clock edge.</p>
<p><strong>Hold Time (t_h):</strong> Minimum time data must remain stable after the active clock edge.</p>
<h4>2. Can lowering frequency fix a hold violation?</h4>
<p><strong>NO.</strong> Hold time check is: <code>T_cq + T_data_min >= T_hold + T_skew</code>. Clock period T does not appear in the hold equation! Lowering frequency only fixes setup violations.</p>
<h4>3. Remediation</h4>
<ul>
  <li><strong>Fix Setup:</strong> Reduce logic depth between flops, insert pipeline registers, use Low-Vt fast cells, or lower frequency.</li>
  <li><strong>Fix Hold:</strong> Insert delay buffer cells in the data path, use High-Vt slower cells, or adjust clock skew.</li>
</ul>`
      },
      {
        id: "de_q2",
        companies: "Qualcomm, Cadence, ADI",
        title: "Explain Metastability, MTBF, and why Gray codes are mandatory in Asynchronous FIFOs.",
        answer: `<p>When setup/hold times are violated, flip-flop internal nodes enter an indeterminate voltage state. MTBF (Mean Time Between Failures) models the probability of resolution.</p>
<p><strong>Why Gray Code:</strong> Gray code guarantees that only a single bit changes between consecutive counts (Hamming distance = 1). This prevents multi-bit skew metastability during clock domain crossing (CDC) in Dual-Clock FIFOs.</p>`
      },
      {
        id: "de_q3",
        companies: "TI, NXP, Microchip",
        title: "What is Clock Domain Crossing (CDC)? How does a 2-stage Flip-Flop synchronizer work?",
        answer: `<p>CDC occurs when a signal generated in one clock domain is sampled by a register in an asynchronous clock domain.</p>
<p><strong>2-FF Synchronizer:</strong> Cascades two flip-flops clocked on the destination domain. The first flop absorbs possible metastability, and the second flop samples the settled rail-to-rail logic value, exponentially increasing MTBF for 1-bit control signals.</p>`
      },
      {
        id: "de_q4",
        companies: "AMD, Qualcomm",
        title: "What is Clock Jitter vs Clock Skew? What are positive and negative skews?",
        answer: `<p><strong>Clock Jitter:</strong> Cycle-to-cycle temporal variation of the clock period caused by thermal noise and power supply ripple.</p>
<p><strong>Clock Skew:</strong> Spatial arrival time difference of the same clock edge at two different physical flip-flops due to interconnect routing length.</p>
<ul>
  <li><strong>Positive Skew:</strong> Capture clock arrives later than launch clock (helps setup slack, hurts hold slack).</li>
  <li><strong>Negative Skew:</strong> Capture clock arrives earlier than launch clock (helps hold slack, hurts setup slack).</li>
</ul>`
      },
      {
        id: "de_q5",
        companies: "Cadence, Xilinx",
        title: "How is an Asynchronous FIFO full and empty condition generated using Gray pointers?",
        answer: `<ul>
  <li><strong>Empty Condition:</strong> When read Gray pointer equals synchronized write Gray pointer: <code>assign empty = (r_ptr_gray == w_ptr_gray_sync);</code></li>
  <li><strong>Full Condition:</strong> When write pointer catches read pointer from behind: MSB and second MSB are inverted, while remaining LSBs match: <code>assign full = (w_ptr_gray == {~r_ptr_gray_sync[ADDR_WIDTH:ADDR_WIDTH-1], r_ptr_gray_sync[ADDR_WIDTH-2:0]});</code></li>
</ul>`
      },
      {
        id: "de_q6",
        companies: "Microchip, NXP",
        title: "Explain Static Hazards in combinational logic and how to eliminate them.",
        answer: `<p>A static-1 hazard is a momentary glitch to 0 when the output should stay 1, caused by unequal gate propagation delays.</p>
<p><strong>Fix:</strong> Add redundant consensus prime implicant loops in K-Maps covering adjacent groupings so transitions remain covered by active gate terms.</p>`
      },
      {
        id: "de_q7",
        companies: "Qualcomm, ADI",
        title: "What is the difference between a Latch and a Flip-Flop? Why are latches avoided in synchronous ASIC RTL?",
        answer: `<p>A <strong>Latch</strong> is level-sensitive (transparent while clock is active); a <strong>Flip-Flop</strong> is edge-triggered.</p>
<p>Unintended latches are avoided in RTL because they complicate Static Timing Analysis (STA), make cycle-accurate formal verification difficult, and are prone to combinational glitch propagation during transparent phases.</p>`
      },
      {
        id: "de_q8",
        companies: "TI, AMD",
        title: "How does an Integrated Clock Gating (ICG) cell prevent glitches on gated clock lines?",
        answer: `<p>An ICG cell uses a negative-edge sensitive latch preceding an AND gate: <code>gated_clk = clk & latch_out</code>. The enable signal is captured on the negative edge of clock while clock is low, guaranteeing that the enable signal never transitions while clock is high, completely eliminating clock runt glitches.</p>`
      },
      {
        id: "de_q9",
        companies: "Qualcomm, Intel",
        title: "What is recovery time and removal time in sequential ASIC timing?",
        answer: `<ul>
  <li><strong>Recovery Time:</strong> Minimum time an asynchronous reset must be de-asserted BEFORE the active clock edge.</li>
  <li><strong>Removal Time:</strong> Minimum time an asynchronous reset must remain asserted AFTER the active clock edge before de-assertion.</li>
  <li>Both checks prevent metastability when coming out of hardware reset.</li>
</ul>`
      },
      {
        id: "de_q10",
        companies: "Xilinx, Cadence",
        title: "Explain the differences between Moore and Mealy State Machines.",
        answer: `<ul>
  <li><strong>Moore Machine:</strong> Output depends strictly on present registered state: <code>Y = f(State)</code>. Outputs are glitch-free and synchronous.</li>
  <li><strong>Mealy Machine:</strong> Output depends on present state AND asynchronous primary inputs: <code>Y = f(State, Inputs)</code>. Reacts one cycle faster, but input glitches propagate directly to outputs.</li>
</ul>`
      },
      {
        id: "de_q11",
        companies: "AMD, Microchip",
        title: "What are One-Hot, Gray, and Binary state encodings? When is each preferred?",
        answer: `<ul>
  <li><strong>One-Hot:</strong> 1 flip-flop per state. Decoders require only single OR gates. Preferred in high-frequency ASICs and FPGAs where flip-flops are abundant.</li>
  <li><strong>Binary:</strong> <code>ceil(log2(N))</code> flip-flops. Minimizes register area; increases combinational decoding depth.</li>
  <li><strong>Gray:</strong> Single-bit state transition between sequential states. Minimizes dynamic switching power and cross-talk.</li>
</ul>`
      },
      {
        id: "de_q12",
        companies: "NXP, TI",
        title: "How do you detect overflow in unsigned vs signed binary addition?",
        answer: `<ul>
  <li><strong>Unsigned:</strong> Overflow occurs when there is a carry-out from the most significant bit (<code>C_out == 1</code>).</li>
  <li><strong>Signed (2's complement):</strong> Overflow occurs when carry-in into the sign bit does not equal carry-out: <code>Overflow = C_in(MSB) ^ C_out(MSB)</code>.</li>
</ul>`
      },
      {
        id: "de_q13",
        companies: "Cadence, Qualcomm",
        title: "What is False Path and Multi-Cycle Path in Static Timing Analysis (STA)?",
        answer: `<ul>
  <li><strong>False Path:</strong> A timing path that physically exists in the netlist but can never logically transition or be sampled during normal functional mode (e.g. static configuration registers, test pins).</li>
  <li><strong>Multi-Cycle Path:</strong> A path explicitly designed by architecture to take more than 1 clock cycle for data propagation (e.g. enabled every 2 clock cycles).</li>
</ul>`
      },
      {
        id: "de_q14",
        companies: "AMD, ADI",
        title: "Explain Carry-Lookahead Adder (CLA) architecture and why it is faster than Ripple-Carry.",
        answer: `<p>Ripple-carry adders suffer from O(N) carry propagation latency. CLA computes carries concurrently in O(1) gate delays using Generate (<code>Gᵢ = Aᵢ · Bᵢ</code>) and Propagate (<code>Pᵢ = Aᵢ ^ Bᵢ</code>) signals, computing <code>Cᵢ₊₁ = Gᵢ + Pᵢ · Cᵢ</code> simultaneously for all bits.</p>`
      },
      {
        id: "de_q15",
        companies: "Qualcomm, Xilinx",
        title: "What is Reset Synchronizer with Asynchronous Assertion and Synchronous De-assertion?",
        answer: `<p>It ensures that reset is asserted immediately (asynchronously) upon external trigger, but de-asserted cleanly synchronously with the clock edge via a 2-flop reset bridge. This avoids reset recovery/removal metastability.</p>`
      },
      {
        id: "de_q16",
        companies: "Microchip, NXP",
        title: "What is a Linear Feedback Shift Register (LFSR) and its applications in verification?",
        answer: `<p>An LFSR is a shift register whose input bit is a linear function (XOR) of its previous state. Used in Built-In Self-Test (BIST) pattern generation, CRC error checking, and pseudo-random testbench stimulus generation.</p>`
      },
      {
        id: "de_q17",
        companies: "TI, Intel",
        title: "Explain dynamic power dissipation in CMOS and methods to minimize it.",
        answer: `<p>Equation: <code>P_dyn = α · C_L · V_DD² · f</code>. Minimized by clock gating (reducing switching activity α), voltage scaling (reducing V_DD), and using multi-threshold CMOS (MTCMOS) power gating.</p>`
      },
      {
        id: "de_q18",
        companies: "Cadence, AMD",
        title: "What is a Glitch-Free Clock Multiplexer (Clock Switcher)?",
        answer: `<p>A circuit that safely switches between two asynchronous clock sources without generating narrow runt pulses or glitches by utilizing two negative-edge D-FF synchronizers with cross-coupled feedback feedback locks.</p>`
      },
      {
        id: "de_q19",
        companies: "Qualcomm, ADI",
        title: "What is the difference between Synchronous and Asynchronous Reset?",
        answer: `<ul>
  <li><strong>Synchronous Reset:</strong> Sampled only at clock edge. Clean filter against glitches, but requires active clock to reset.</li>
  <li><strong>Asynchronous Reset:</strong> Resets flops immediately independent of clock. Works when clock is absent, but de-assertion must be synchronized to prevent metastability.</li>
</ul>`
      },
      {
        id: "de_q20",
        companies: "Xilinx, AMD",
        title: "Explain the setup and hold time equation for a shift register where data passes directly between adjacent flops.",
        answer: `<p>Between adjacent flip-flops with zero combinational logic: <code>T_cq_min > T_hold + T_skew</code>. If clock skew exceeds flop clock-to-Q delay, a hold time violation occurs regardless of clock frequency!</p>`
      }
    ]
  },

  /* ══════════════════════════════════════════════════════
     TOPIC 2: VERILOG HDL (IEEE 1364) (20 Questions)
  ══════════════════════════════════════════════════════ */
  {
    topicId: "verilog_semantics",
    topicTitle: "Verilog HDL Modeling & Simulation Semantics",
    questions: [
      {
        id: "v_q1",
        companies: "AMD, NXP, Microchip",
        title: "Explain the Verilog IEEE 1364 Simulation Event Queue. Why do blocking assignments (=) in sequential always blocks cause race conditions?",
        answer: `<p>The stratified event queue orders execution into Active, Inactive, NBA, and Postponed regions.</p>
<p>If two sequential blocks use blocking assignments (<code>=</code>), whichever block executes first updates immediately in the Active region. The second block samples the new value instead of the old value, creating a non-deterministic race condition.</p>
<p>Non-blocking assignments (<code>&lt;=</code>) evaluate in Active and update in NBA, preserving cycle-accurate hardware register behavior.</p>`
      },
      {
        id: "v_q2",
        companies: "Qualcomm, Cadence",
        title: "What is the difference between '==' and '===' in Verilog?",
        answer: `<ul>
  <li><code>==</code> (Logical Equality): If either operand contains 'x' or 'z', the comparison returns unknown ('x').</li>
  <li><code>===</code> (Case Equality): Compares bits for exact 4-state match including 'x' and 'z', returning 1 (true) or 0 (false). Non-synthesizable; used in testbenches.</li>
</ul>`
      },
      {
        id: "v_q3",
        companies: "TI, AMD",
        title: "Why does an incomplete sensitivity list or missing default case infer an unintended latch?",
        answer: `<p>In combinational <code>always @(*)</code> blocks, if a variable is not assigned under every branch, synthesis tools must preserve its previous value when the condition is not met, inferring an unintended level-sensitive latch.</p>`
      },
      {
        id: "v_q4",
        companies: "Microchip, Xilinx",
        title: "What is the difference between 'wire' and 'reg' in Verilog IEEE 1364?",
        answer: `<ul>
  <li><code>wire</code>: Net data type; represents physical electrical connections. Driven continuously by <code>assign</code> or module outputs. Cannot store values.</li>
  <li><code>reg</code>: Variable data type; procedural storage element. Holds value between assignments inside <code>always</code> or <code>initial</code> blocks. (Synthesizes to wire, latch, or FF depending on procedural coding).</li>
</ul>`
      },
      {
        id: "v_q5",
        companies: "Cadence, Qualcomm",
        title: "What is the difference between 'case', 'casez', and 'casex' in Verilog?",
        answer: `<ul>
  <li><code>case</code>: Exact bit-by-bit match including 0, 1, x, z.</li>
  <li><code>casez</code>: Treats 'z' and '?' as don't-cares during comparison.</li>
  <li><code>casex</code>: Treats both 'x' and 'z' as don't-cares. (Dangerous in RTL; can mask silicon X-propagation bugs).</li>
</ul>`
      },
      {
        id: "v_q6",
        companies: "AMD, ADI",
        title: "What is the difference between $display, $strobe, and $monitor?",
        answer: `<ul>
  <li><code>$display</code>: Prints formatted string immediately when executed in the Active region.</li>
  <li><code>$strobe</code>: Prints at the very end of the current simulation timestep (Postponed region) after all NBA updates have settled.</li>
  <li><code>$monitor</code>: Automatically triggers and prints whenever any of its argument variables change value.</li>
</ul>`
      },
      {
        id: "v_q7",
        companies: "Qualcomm, TI",
        title: "Explain the difference between parameter and localparam in Verilog.",
        answer: `<ul>
  <li><code>parameter</code>: Module constant that CAN be overridden from parent instantiations via <code>#(PARAM=val)</code> or <code>defparam</code>.</li>
  <li><code>localparam</code>: Module-local constant that CANNOT be overridden by parent modules; used for internal state encodings.</li>
</ul>`
      },
      {
        id: "v_q8",
        companies: "Xilinx, Microchip",
        title: "What is Indexed Vector Part-Select (+: and -:) in Verilog?",
        answer: `<p>Allows variable slicing of bit vectors: <code>vec[base +: width]</code> selects bits from <code>base</code> up to <code>base + width - 1</code>, where <code>width</code> is an elaboration-time constant and <code>base</code> can be a dynamic variable.</p>`
      },
      {
        id: "v_q9",
        companies: "AMD, Cadence",
        title: "What is the difference between Tasks and Functions in Verilog IEEE 1364?",
        answer: `<ul>
  <li><strong>Function:</strong> Executes in zero simulation time (no <code>#</code>, <code>@</code> delays), returns a single value, cannot call tasks. Synthesizable into combinational logic.</li>
  <li><strong>Task:</strong> Can consume simulation time (delays, clock events), supports multiple <code>input</code>, <code>output</code>, and <code>inout</code> arguments, does not return a direct value.</li>
</ul>`
      },
      {
        id: "v_q10",
        companies: "Qualcomm, NXP",
        title: "Explain User-Defined Primitives (UDPs) in Verilog.",
        answer: `<p>UDPs define custom logic functions using precise truth tables. They can be combinational (mapping input levels to a scalar output) or sequential (using an internal state column to model custom latches or edge-triggered flip-flops).</p>`
      },
      {
        id: "v_q11",
        companies: "TI, ADI",
        title: "What are generate blocks (genvar) in Verilog? Where are they used?",
        answer: `<p><code>generate</code> blocks instantiate parameterized arrays of hardware modules, conditional logic, or iterative continuous assignments at elaboration time using <code>genvar</code> loop variables.</p>`
      },
      {
        id: "v_q12",
        companies: "Microchip, AMD",
        title: "What is \`timescale 1ns/1ps in Verilog?",
        answer: `<p>Defines time units and precision. <code>1ns</code> is the reference unit for delays (e.g. <code>#5</code> = 5ns). <code>1ps</code> is the precision limit to which delays are rounded by the simulation engine.</p>`
      },
      {
        id: "v_q13",
        companies: "Cadence, Qualcomm",
        title: "What is the difference between defparam and module #(...) instantiation parameter passing?",
        answer: `<p><code>#(PARAM=val)</code> is the ANSI standard passing parameters at instantiation boundary. <code>defparam</code> modifies parameters via hierarchical path names (deprecated in modern standards due to elaboration order issues).</p>`
      },
      {
        id: "v_q14",
        companies: "Xilinx, TI",
        title: "Explain the difference between inertial delay and transport delay.",
        answer: `<ul>
  <li><strong>Inertial Delay:</strong> Rejects pulses narrower than the propagation delay (default in gate and assign statements).</li>
  <li><strong>Transport Delay:</strong> Transmits all pulses regardless of width, modeling pure PCB wire or transmission line delay.</li>
</ul>`
      },
      {
        id: "v_q15",
        companies: "AMD, NXP",
        title: "What are procedural continuous assignments: assign/deassign and force/release?",
        answer: `<ul>
  <li><code>assign / deassign</code>: Procedurally forces and releases values onto <code>reg</code> variables.</li>
  <li><code>force / release</code>: Overrides values on both <code>wire</code> nets and <code>reg</code> variables; primarily used in testbenches for fault injection.</li>
</ul>`
      },
      {
        id: "v_q16",
        companies: "Qualcomm, ADI",
        title: "What is the full_case and parallel_case synthesis attribute? Why are they considered dangerous?",
        answer: `<p>They force synthesis tools to assume all cases are covered and mutually exclusive. However, if unhandled conditions occur in simulation, mismatch occurs between pre-synthesis RTL and post-synthesis gate netlist (RTL-to-gate simulation mismatch).</p>`
      },
      {
        id: "v_q17",
        companies: "Cadence, Microchip",
        title: "How do you model high-impedance (tri-state) buses in Verilog?",
        answer: `<pre>assign bus = (en) ? data_out : 1'bz;</pre><p>When <code>en</code> is 0, the driver disconnects from the bus by driving high-impedance <code>1'bz</code>.</p>`
      },
      {
        id: "v_q18",
        companies: "AMD, TI",
        title: "Explain specify blocks and path delays (=> vs *>).",
        answer: `<ul>
  <li><code>(a => y)</code>: Parallel connection where input <code>a[i]</code> drives output <code>y[i]</code> with matching bit widths.</li>
  <li><code>(a *> y)</code>: Full connection where every bit of <code>a</code> connects to every bit of <code>y</code>.</li>
</ul>`
      },
      {
        id: "v_q19",
        companies: "Qualcomm, Xilinx",
        title: "What is $readmemh and $readmemb?",
        answer: `<p>System tasks used to initialize memory arrays from ASCII text files containing hexadecimal (<code>$readmemh</code>) or binary (<code>$readmemb</code>) data.</p>`
      },
      {
        id: "v_q20",
        companies: "NXP, ADI",
        title: "What happens when two continuous assign statements drive the same wire net?",
        answer: `<p>Verilog resolves the net state according to net type resolution rules. For a standard <code>wire</code>, conflicting drives of 0 and 1 resolve to unknown <code>x</code> (bus contention).</p>`
      }
    ]
  },

  /* ══════════════════════════════════════════════════════
     TOPIC 3: SYSTEMVERILOG CONSTRAINTS & CRV (20 Questions from LRM / Guide)
  ══════════════════════════════════════════════════════ */
  {
    topicId: "sv_constraints",
    topicTitle: "SystemVerilog Constraints & Randomization",
    questions: [
      {
        id: "sv_c_q1",
        companies: "AMD, Qualcomm, Cadence",
        title: "Generate an alternating pattern 0101010101... in an array using SystemVerilog constraints.",
        answer: `<pre>class alt_pattern;
  rand bit [31:0] arr[];
  constraint c_size { arr.size() == 10; }
  constraint c_alt  { foreach (arr[i]) arr[i] == i % 2; }
endclass</pre>`
      },
      {
        id: "sv_c_q2",
        companies: "Qualcomm, Xilinx",
        title: "Generate a symmetric mirrored array: 1234554321.",
        answer: `<pre>class mirrored_array;
  rand int arr[];
  constraint c_size { arr.size() == 10; }
  constraint c_vals {
    foreach (arr[i]) {
      if (i < 5) arr[i] == i + 1;
      else       arr[i] == arr[9 - i];
    }
  }
endclass</pre>`
      },
      {
        id: "sv_c_q3",
        companies: "AMD, TI",
        title: "Generate numbers 9, 19, 29, 39, 49, 59, 69, 79 using a linear index formula.",
        answer: `<pre>class linear_seq;
  rand int arr[];
  constraint c_size { arr.size() == 8; }
  constraint c_step { foreach (arr[i]) arr[i] == (i * 10) + 9; }
endclass</pre>`
      },
      {
        id: "sv_c_q4",
        companies: "Microchip, NXP",
        title: "Generate an alternating sign array: 5, -10, 15, -20, 25, -30.",
        answer: `<pre>class alt_sign;
  rand int signed arr[];
  constraint c_size { arr.size() == 6; }
  constraint c_calc {
    foreach (arr[i]) {
      if (i % 2 == 0) arr[i] == (i + 1) * 5;
      else            arr[i] == -((i + 1) * 5);
    }
  }
endclass</pre>`
      },
      {
        id: "sv_c_q5",
        companies: "Cadence, ADI",
        title: "Generate repeated paired values: 1122334455.",
        answer: `<pre>class paired_seq;
  rand int arr[];
  constraint c_size { arr.size() == 10; }
  constraint c_pair { foreach (arr[i]) arr[i] == (i / 2) + 1; }
endclass</pre>`
      },
      {
        id: "sv_c_q6",
        companies: "Qualcomm, AMD",
        title: "Generate random floating-point decimal numbers between 1.35 and 2.57 using scaled integer randomization.",
        answer: `<pre>class random_float;
  rand int scaled_val;
  real result_val;
  constraint c_range { scaled_val inside {[135:257]}; }
  function void post_randomize();
    result_val = scaled_val / 100.0;
  endfunction
endclass</pre>`
      },
      {
        id: "sv_c_q7",
        companies: "AMD, Qualcomm",
        title: "Generate even numbers between 50 and 100 without using the modulo operator.",
        answer: `<pre>class even_range;
  rand bit [6:0] val;
  constraint c_range { val inside {[50:100]}; }
  constraint c_even  { val[0] == 1'b0; } // LSB=0 guarantees even number
endclass</pre>`
      },
      {
        id: "sv_c_q8",
        companies: "Xilinx, TI",
        title: "Constrain a 32-bit variable to have exactly 12 non-consecutive 1s.",
        answer: `<pre>class non_consec_ones;
  rand bit [31:0] data;
  constraint c_count { $countones(data) == 12; }
  constraint c_no_adj { (data & (data >> 1)) == 0; }
endclass</pre>`
      },
      {
        id: "sv_c_q9",
        companies: "Microchip, Cadence",
        title: "Ensure array elements at even locations contain odd numbers, and odd locations contain even numbers.",
        answer: `<pre>class parity_swap;
  rand int unsigned arr[10];
  constraint c_parity {
    foreach (arr[i]) {
      arr[i] inside {[1:100]};
      (i % 2 == 0) -> (arr[i] % 2 != 0);
      (i % 2 != 0) -> (arr[i] % 2 == 0);
    }
  }
endclass</pre>`
      },
      {
        id: "sv_c_q10",
        companies: "AMD, Qualcomm",
        title: "Generate unique array elements without using the 'unique' keyword.",
        answer: `<pre>class unique_no_keyword;
  rand int arr[10];
  constraint c_unique {
    foreach (arr[i]) {
      foreach (arr[j]) {
        if (i != j) arr[i] != arr[j];
      }
    }
  }
endclass</pre>`
      },
      {
        id: "sv_c_q11",
        companies: "Qualcomm, ADI",
        title: "Demonstrate the 'solve before' constraint and explain why it is used.",
        answer: `<pre>class solve_before_demo;
  rand bit a;
  rand bit [3:0] b;
  constraint c_rel { (a == 1) -> (b == 0); }
  constraint c_order { solve a before b; }
endclass</pre>
<p>Without <code>solve a before b</code>, the solver chooses pairs (a,b) uniformly from all legal solutions (16 pairs with a=0, 1 pair with a=1), making P(a=1) = 1/17. With solve-before, a is chosen with 50% probability first.</p>`
      },
      {
        id: "sv_c_q12",
        companies: "TI, NXP",
        title: "What is a soft constraint? Give an example.",
        answer: `<pre>class packet;
  rand bit [7:0] len;
  constraint c_default { soft len inside {[10:20]}; }
endclass
// In test:
pkt.randomize() with { len == 50; }; // Overrides soft constraint cleanly</pre>`
      },
      {
        id: "sv_c_q13",
        companies: "AMD, Cadence",
        title: "Generate an array where the sum of every three consecutive elements is even.",
        answer: `<pre>class sliding_sum;
  rand int arr[10];
  constraint c_sum {
    foreach (arr[i]) {
      if (i <= arr.size() - 3)
        (arr[i] + arr[i+1] + arr[i+2]) % 2 == 0;
    }
  }
endclass</pre>`
      },
      {
        id: "sv_c_q14",
        companies: "Microchip, Xilinx",
        title: "Implement cyclic randomization without using 'randc'.",
        answer: `<pre>class pseudo_randc;
  rand bit [3:0] val;
  bit [3:0] history[$];
  constraint c_not_in_hist { !(val inside {history}); }
  function void post_randomize();
    history.push_back(val);
    if (history.size() == 16) history.delete();
  endfunction
endclass</pre>`
      },
      {
        id: "sv_c_q15",
        companies: "Qualcomm, AMD",
        title: "Generate 10 mobile numbers where the first three digits are strictly '911' and the rest are random.",
        answer: `<pre>class phone_gen;
  rand bit [31:0] rest_digits;
  string phone_num;
  constraint c_range { rest_digits inside {[1000000:9999999]}; }
  function void post_randomize();
    phone_num = $sformatf("911%07d", rest_digits);
  endfunction
endclass</pre>`
      },
      {
        id: "sv_c_q16",
        companies: "TI, ADI",
        title: "Generate Fibonacci sequence using SystemVerilog constraints.",
        answer: `<pre>class fibonacci;
  rand int fib[10];
  constraint c_init { fib[0] == 0; fib[1] == 1; }
  constraint c_seq {
    foreach (fib[i]) {
      if (i >= 2) fib[i] == fib[i-1] + fib[i-2];
    }
  }
endclass</pre>`
      },
      {
        id: "sv_c_q17",
        companies: "Cadence, Qualcomm",
        title: "Generate an array of 25 elements where half are multiples of 3 & 6, and the other half are multiples of 2 & 5.",
        answer: `<pre>class mixed_multiples;
  rand int arr[25];
  constraint c_vals {
    foreach (arr[i]) {
      arr[i] inside {[1:200]};
      if (i < 12) (arr[i] % 6 == 0); // Multiple of 3 & 6
      else        (arr[i] % 10 == 0); // Multiple of 2 & 5
    }
  }
endclass</pre>`
      },
      {
        id: "sv_c_q18",
        companies: "AMD, Microchip",
        title: "What is the difference between ':=' and ':/' distribution operators?",
        answer: `<ul>
  <li><code>val dist { [1:4] := 10 };</code>: Each item in the range receives weight 10 (total weight = 40).</li>
  <li><code>val dist { [1:4] :/ 10 };</code>: The entire range shares weight 10 evenly (each item gets weight 2.5).</li>
</ul>`
      },
      {
        id: "sv_c_q19",
        companies: "Qualcomm, Xilinx",
        title: "Generate a 2D dynamic array where consecutive rows increment by 1.",
        answer: `<pre>class matrix_2d;
  rand int arr[][];
  constraint c_dim { arr.size() == 4; foreach(arr[i]) arr[i].size() == 4; }
  constraint c_inc {
    foreach (arr[i, j]) {
      if (j > 0) arr[i][j] == arr[i][j-1] + 1;
      else if (i > 0 && j == 0) arr[i][0] == arr[i-1][3] + 1;
      else arr[0][0] == 1;
    }
  }
endclass</pre>`
      },
      {
        id: "sv_c_q20",
        companies: "NXP, TI",
        title: "Explain pre_randomize() and post_randomize() built-in callback methods.",
        answer: `<ul>
  <li><code>pre_randomize()</code>: Executed immediately before the solver runs; used to initialize state, set seeds, or toggle constraint_mode().</li>
  <li><code>post_randomize()</code>: Executed immediately after successful randomization; used to compute derived fields, parity, CRC, or format strings.</li>
</ul>`
      }
    ]
  },

  /* ══════════════════════════════════════════════════════
     TOPIC 4: SYSTEMVERILOG IPC & SVA (20 Questions)
  ══════════════════════════════════════════════════════ */
  {
    topicId: "sv_ipc_sva",
    topicTitle: "SystemVerilog IPC & SVA (Assertions)",
    questions: [
      {
        id: "sva_q1",
        companies: "AMD, Qualcomm, Cadence",
        title: "What is the difference between Overlapping (|->) and Non-Overlapping (|=>) implication in SVA?",
        answer: `<ul>
  <li><code>|-></code> (Overlapping): If antecedent holds at cycle N, consequent must hold at the SAME cycle N.</li>
  <li><code>|=></code> (Non-Overlapping): If antecedent holds at cycle N, consequent must hold at NEXT cycle N+1 (equivalent to <code>##1</code>).</li>
</ul>`
      },
      {
        id: "sva_q2",
        companies: "Qualcomm, Intel",
        title: "What is 'disable iff' in SVA and why is it necessary?",
        answer: `<p><code>disable iff (!rst_n)</code> asynchronously suppresses assertion checking while reset is asserted active-low, preventing false assertion failures during system boot or reset.</p>`
      },
      {
        id: "sva_q3",
        companies: "AMD, Microchip",
        title: "What is the difference between a Mailbox and a Queue in SystemVerilog?",
        answer: `<ul>
  <li><strong>Mailbox:</strong> Thread-safe class object supporting blocking <code>put()</code> and <code>get()</code>. Used for IPC between concurrent components.</li>
  <li><strong>Queue (<code>T [$]</code>):</strong> Built-in dynamic data type; non-blocking; not thread-safe without manual mutex locks.</li>
</ul>`
      },
      {
        id: "sva_q4",
        companies: "Cadence, TI",
        title: "Explain the difference between event triggering: '->' vs '->>'.",
        answer: `<ul>
  <li><code>-></code>: Triggers the event immediately in the Active region. If listening thread has not executed <code>@event</code>, the trigger is lost (zero-time race).</li>
  <li><code>->></code>: Non-blocking event trigger; schedules event in the NBA region, avoiding zero-time trigger race conditions.</li>
</ul>`
      },
      {
        id: "sva_q5",
        companies: "Xilinx, Qualcomm",
        title: "Write an SVA property to check that 'req' asserted must lead to 'ack' in 1 to 3 cycles.",
        answer: `<pre>property p_req_ack;
  @(posedge clk) disable iff (!rst_n)
  req |-> ##[1:3] ack;
endproperty
assert_req_ack: assert property (p_req_ack);</pre>`
      },
      {
        id: "sva_q6",
        companies: "AMD, ADI",
        title: "What are SVA consecutive [*n] and non-consecutive [=n] repetition operators?",
        answer: `<ul>
  <li><code>a [*3]</code>: 'a' must match for 3 consecutive clock cycles.</li>
  <li><code>a [=3]</code>: 'a' must match 3 times, not necessarily consecutive, before the next event.</li>
</ul>`
      },
      {
        id: "sva_q7",
        companies: "TI, Microchip",
        title: "What are $rose, $fell, $stable, and $past in SVA?",
        answer: `<ul>
  <li><code>$rose(sig)</code>: Evaluates true if LSB changed from 0 to 1 relative to prior cycle.</li>
  <li><code>$fell(sig)</code>: Evaluates true if LSB changed from 1 to 0.</li>
  <li><code>$stable(sig)</code>: Evaluates true if signal retained its value across clock cycles.</li>
  <li><code>$past(sig, n)</code>: Returns the value of signal n clock cycles in the past.</li>
</ul>`
      },
      {
        id: "sva_q8",
        companies: "Qualcomm, Cadence",
        title: "Explain fork...join, fork...join_any, and fork...join_none.",
        answer: `<ul>
  <li><code>fork...join</code>: Blocks parent until ALL spawned child threads finish.</li>
  <li><code>fork...join_any</code>: Resumes parent when ANY SINGLE child thread finishes.</li>
  <li><code>fork...join_none</code>: Parent resumes immediately without blocking; spawned threads execute concurrently in background.</li>
</ul>`
      },
      {
        id: "sva_q9",
        companies: "AMD, NXP",
        title: "What is 'wait fork' and 'disable fork' in SystemVerilog?",
        answer: `<ul>
  <li><code>wait fork</code>: Blocks until all child threads previously spawned by fork blocks complete.</li>
  <li><code>disable fork</code>: Kills all active descendant child threads spawned by the current process.</li>
</ul>`
      },
      {
        id: "sva_q10",
        companies: "Microchip, TI",
        title: "What is a Semaphore? How does it differ from a mutex?",
        answer: `<p>A semaphore contains a bucket of counting keys. <code>get(k)</code> acquires k keys (blocks if unavailable); <code>put(k)</code> returns keys. A mutex is a special binary semaphore with key count = 1.</p>`
      },
      {
        id: "sva_q11",
        companies: "Cadence, Qualcomm",
        title: "Write an SVA assertion checking that once 'valid' is asserted, 'data' must remain stable until 'ready' asserts.",
        answer: `<pre>property p_data_stable;
  @(posedge clk) disable iff (!rst_n)
  (valid && !ready) |=> (valid && $stable(data));
endproperty
assert_stable: assert property (p_data_stable);</pre>`
      },
      {
        id: "sva_q12",
        companies: "Xilinx, ADI",
        title: "What is the Preponed simulation region in SystemVerilog?",
        answer: `<p>The Preponed region captures stable signal values right before the active clock edge, ensuring SVA assertions evaluate without sampling race conditions.</p>`
      },
      {
        id: "sva_q13",
        companies: "AMD, Qualcomm",
        title: "Explain the difference between Immediate and Concurrent Assertions.",
        answer: `<ul>
  <li><strong>Immediate:</strong> Evaluated procedurally like an if-statement inside initial/always blocks. Can suffer from combinational glitching.</li>
  <li><strong>Concurrent:</strong> Evaluated based on clock ticks in the Observed region using Preponed values; temporal multi-cycle capabilities.</li>
</ul>`
      },
      {
        id: "sva_q14",
        companies: "NXP, TI",
        title: "What is the 'ended' and 'matched' method in SVA sequences?",
        answer: `<p>Used to detect sequence completion: <code>seq_name.ended</code> triggers on the clock cycle where the sequence finishes, enabling hierarchical composition of complex protocols.</p>`
      },
      {
        id: "sva_q15",
        companies: "Microchip, Cadence",
        title: "How do you pass arguments into SVA sequences and properties?",
        answer: `<pre>sequence s_delay(sig, int n);
  ##n sig;
endsequence</pre>`
      },
      {
        id: "sva_q16",
        companies: "AMD, ADI",
        title: "What are local variables in SVA sequences?",
        answer: `<p>Local variables capture dynamic transaction data at sequence start and compare it against arrival data multiple cycles later (e.g. verifying request ID matches response ID).</p>`
      },
      {
        id: "sva_q17",
        companies: "Qualcomm, Xilinx",
        title: "Explain the 'within' and 'intersect' operators in SVA.",
        answer: `<ul>
  <li><code>seq1 within seq2</code>: seq1 must start and finish within the temporal window of seq2.</li>
  <li><code>seq1 intersect seq2</code>: Both sequences must start at the same cycle AND end at the exact same cycle.</li>
</ul>`
      },
      {
        id: "sva_q18",
        companies: "TI, NXP",
        title: "What is vacuous success in SVA assertions?",
        answer: `<p>Occurs when an implication assertion (<code>|-></code>) evaluates to true simply because the antecedent (left-hand side) condition was false.</p>`
      },
      {
        id: "sva_q19",
        companies: "Cadence, AMD",
        title: "How do you avoid race conditions when triggering events between concurrent loops?",
        answer: `<p>Use the non-blocking event trigger <code>->></code> or verify event state via <code>@event_name.triggered</code> instead of <code>@event_name</code>.</p>`
      },
      {
        id: "sva_q20",
        companies: "Qualcomm, ADI",
        title: "What is the difference between cover property and assert property in SVA?",
        answer: `<ul>
  <li><code>assert property</code>: Verifies correct protocol behavior and flags an error upon violation.</li>
  <li><code>cover property</code>: Monitors that a protocol sequence was exercised at least once, contributing to functional coverage metrics.</li>
</ul>`
      }
    ]
  },

  /* ══════════════════════════════════════════════════════
     TOPIC 5: UVM ARCHITECTURE & VIP (20 Questions)
  ══════════════════════════════════════════════════════ */
  {
    topicId: "uvm_vip_arch",
    topicTitle: "UVM Architecture, VIP & Phasing",
    questions: [
      {
        id: "uvm_q1",
        companies: "AMD, Qualcomm, Cadence",
        title: "Explain the Sequence-Sequencer-Driver handshake flow in UVM.",
        answer: `<ol>
  <li>Sequence calls <code>start_item(req)</code> -> blocks until sequencer grants arbitration.</li>
  <li>Sequence randomizes item: <code>req.randomize()</code>.</li>
  <li>Sequence calls <code>finish_item(req)</code> -> sends to driver.</li>
  <li>Driver calls <code>seq_item_port.get_next_item(req)</code>, drives DUT pins, then calls <code>seq_item_port.item_done()</code>.</li>
</ol>`
      },
      {
        id: "uvm_q2",
        companies: "Qualcomm, Intel",
        title: "What is the difference between uvm_component and uvm_object?",
        answer: `<ul>
  <li><strong>uvm_component:</strong> Quasi-static hierarchical testbench blocks (driver, monitor, scoreboard). Persist throughout simulation; participate in phasing.</li>
  <li><strong>uvm_object:</strong> Dynamic transient data items (sequence items, transactions). Created and destroyed at runtime.</li>
</ul>`
      },
      {
        id: "uvm_q3",
        companies: "AMD, Microchip",
        title: "In what hierarchical order do uvm_components execute build_phase and connect_phase?",
        answer: `<ul>
  <li><code>build_phase</code>: <strong>Top-Down</strong> (so parents can configure child components).</li>
  <li><code>connect_phase</code>: <strong>Bottom-Up</strong> (so child TLM ports are resolved before parent bindings).</li>
</ul>`
      },
      {
        id: "uvm_q4",
        companies: "Cadence, TI",
        title: "What are UVM phase objections and what happens if an objection is not raised in run_phase?",
        answer: `<p>Objections coordinate phase completion consensus. If no objection is raised via <code>phase.raise_objection(this)</code>, the <code>run_phase</code> terminates immediately at simulation time 0.</p>`
      },
      {
        id: "uvm_q5",
        companies: "Xilinx, Qualcomm",
        title: "Explain Factory Override by Type vs by Instance in UVM.",
        answer: `<ul>
  <li><code>set_type_override(orig_type, override_type)</code>: Substitutes all instances of a class across the entire testbench.</li>
  <li><code>set_inst_override(orig_type, override_type, "env.agent.*")</code>: Substitutes the class only within matching hierarchical paths.</li>
</ul>`
      },
      {
        id: "uvm_q6",
        companies: "AMD, ADI",
        title: "What is the role of an Analysis Port (uvm_analysis_port) and how does it differ from a put port?",
        answer: `<p>Analysis ports provide a 1-to-many non-blocking broadcast (zero simulation time via <code>write()</code> method). Unlike put ports, an analysis port can have 0, 1, or many subscribers connected.</p>`
      },
      {
        id: "uvm_q7",
        companies: "TI, Microchip",
        title: "What is the difference between UVM_ACTIVE and UVM_PASSIVE agents?",
        answer: `<ul>
  <li><strong>UVM_ACTIVE:</strong> Instantiates Sequencer, Driver, and Monitor; generates and drives stimulus.</li>
  <li><strong>UVM_PASSIVE:</strong> Instantiates ONLY the Monitor; used for passive bus observation and coverage collection.</li>
</ul>`
      },
      {
        id: "uvm_q8",
        companies: "Qualcomm, Cadence",
        title: "Explain the difference between uvm_config_db and uvm_resource_db.",
        answer: `<p><code>uvm_config_db</code> is a typed, hierarchy-aware wrapper built on top of <code>uvm_resource_db</code> that resolves configuration precedence based on component depth.</p>`
      },
      {
        id: "uvm_q9",
        companies: "AMD, NXP",
        title: "What is a Virtual Sequence and Virtual Sequencer in UVM?",
        answer: `<p>A Virtual Sequencer contains handles to physical protocol sequencers (e.g. AXI, PCIe, APB). A Virtual Sequence orchestrates synchronized system-level transactions across these multiple sub-sequencers without driving pins directly.</p>`
      },
      {
        id: "uvm_q10",
        companies: "Microchip, TI",
        title: "Explain Frontdoor vs Backdoor access in the UVM Register Abstraction Layer (RAL).",
        answer: `<ul>
  <li><strong>Frontdoor:</strong> Executes physical bus transactions through protocol drivers (consumes simulation time).</li>
  <li><strong>Backdoor:</strong> Reads/writes design registers directly using simulator hierarchical HDL paths (consumes zero simulation time).</li>
</ul>`
      },
      {
        id: "uvm_q11",
        companies: "Cadence, Qualcomm",
        title: "What is the role of the uvm_reg_adapter in RAL?",
        answer: `<p>Translates abstract register operations (<code>uvm_reg_bus_op</code>) into physical bus transactions (e.g. AXI/APB sequence items) and vice versa.</p>`
      },
      {
        id: "uvm_q12",
        companies: "Xilinx, ADI",
        title: "What is the difference between uvm_create, uvm_send, and uvm_do macros?",
        answer: `<ul>
  <li><code>\`uvm_create(item)</code>: Instantiates item using the factory.</li>
  <li><code>\`uvm_send(item)</code>: Sends a pre-randomized item through the sequencer handshake.</li>
  <li><code>\`uvm_do(item)</code>: Combines create, pre_do, randomize, and send in one call.</li>
</ul>`
      },
      {
        id: "uvm_q13",
        companies: "AMD, Qualcomm",
        title: "How do you handle multiple clocks and reset domains in UVM phasing?",
        answer: `<p>Use <code>uvm_domain</code> to partition sub-environments into independent clock/reset domains that can jump phases independently during reset.</p>`
      },
      {
        id: "uvm_q14",
        companies: "NXP, TI",
        title: "What is a Scoreboard in UVM and how does an in-order vs out-of-order comparator work?",
        answer: `<p>A Scoreboard compares DUT observed output against a reference model. In-order uses a FIFO queue; out-of-order uses an associative array or pool matching transaction tags/IDs.</p>`
      },
      {
        id: "uvm_q15",
        companies: "Microchip, Cadence",
        title: "What is the UVM Heartbeat mechanism (uvm_heartbeat)?",
        answer: `<p>Monitors testbench activity during <code>run_phase</code> to detect hangs by tracking periodic objection activity from registered components.</p>`
      },
      {
        id: "uvm_q16",
        companies: "AMD, ADI",
        title: "Explain the 'copy' and 'clone' methods in uvm_object.",
        answer: `<ul>
  <li><code>copy()</code>: Deep copies data from an existing object into the current object (must already be instantiated).</li>
  <li><code>clone()</code>: Creates a new object via the factory and calls <code>copy()</code> on it, returning a new handle.</li>
</ul>`
      },
      {
        id: "uvm_q17",
        companies: "Qualcomm, Xilinx",
        title: "What is the difference between uvm_tlm_fifo and uvm_tlm_analysis_fifo?",
        answer: `<p><code>uvm_tlm_analysis_fifo</code> includes an unbounded analysis export (<code>write()</code> method) that stores incoming broadcast transactions in an internal queue for pull consumers.</p>`
      },
      {
        id: "uvm_q18",
        companies: "TI, NXP",
        title: "What is uvm_report_server and how can you demote an error to a warning?",
        answer: `<p>The centralized singleton formatting and routing messages. A <code>uvm_report_catcher</code> can intercept messages and demote UVM_ERROR to UVM_WARNING dynamically.</p>`
      },
      {
        id: "uvm_q19",
        companies: "Cadence, AMD",
        title: "What is the set_drain_time() method in UVM?",
        answer: `<p>Specifies extra delay time after all phase objections have dropped before the phase officially transitions, allowing in-flight DUT pipeline cycles to complete.</p>`
      },
      {
        id: "uvm_q20",
        companies: "Qualcomm, ADI",
        title: "Why should you never execute time-consuming code (#delays) inside build_phase or connect_phase?",
        answer: `<p><code>build_phase</code> and <code>connect_phase</code> are functions (zero simulation time). Calling time-consuming tasks causes simulator compile errors and violates UVM lifecycle ordering.</p>`
      }
    ]
  },

  /* ══════════════════════════════════════════════════════
     TOPIC 6: PROTOCOLS: AMBA AXI4 (20 Questions)
  ══════════════════════════════════════════════════════ */
  {
    topicId: "protocols_axi",
    topicTitle: "Protocols: AMBA AXI4 Deep-Dive",
    questions: [
      {
        id: "axi_q1",
        companies: "AMD, Qualcomm, Cadence",
        title: "Why does AXI4 restrict bursts from crossing a 4KB address boundary?",
        answer: `<p>In memory systems, slaves are allocated at 4KB page boundaries. If a burst crossed a 4KB boundary, a single transaction could access two different physical slave devices, which cannot be serviced by a single slave!</p>`
      },
      {
        id: "axi_q2",
        companies: "Qualcomm, Intel",
        title: "Explain the 5 independent channels in AMBA AXI4.",
        answer: `<ul>
  <li>1. <strong>Write Address Channel (AW):</strong> Address and control.</li>
  <li>2. <strong>Write Data Channel (W):</strong> Payload data beats and strobes (WSTRB).</li>
  <li>3. <strong>Write Response Channel (B):</strong> Completion status (BRESP).</li>
  <li>4. <strong>Read Address Channel (AR):</strong> Address and control.</li>
  <li>5. <strong>Read Data Channel (R):</strong> Payload data beats and status (RRESP).</li>
</ul>`
      },
      {
        id: "axi_q3",
        companies: "AMD, Microchip",
        title: "Explain FIXED, INCR, and WRAP burst types in AXI4.",
        answer: `<ul>
  <li><strong>FIXED (2'b00):</strong> Address remains constant on each beat; used for FIFOs.</li>
  <li><strong>INCR (2'b01):</strong> Address increments by transfer size on each beat; standard memory access.</li>
  <li><strong>WRAP (2'b10):</strong> Address increments and wraps around when reaching upper boundary; used for cache line fills.</li>
</ul>`
      },
      {
        id: "axi_q4",
        companies: "Cadence, TI",
        title: "Explain the Handshake rules between VALID and READY signals in AXI4.",
        answer: `<ul>
  <li>A source CANNOT wait for READY to assert VALID.</li>
  <li>Once VALID is asserted, it MUST remain high until READY is asserted.</li>
  <li>Transfer occurs on clock cycle where VALID and READY are both high.</li>
</ul>`
      },
      {
        id: "axi_q5",
        companies: "Xilinx, Qualcomm",
        title: "What are Outstanding Transactions and Out-of-Order Completion in AXI4?",
        answer: `<ul>
  <li><strong>Outstanding:</strong> A master issues new address phases without waiting for prior data phases to finish.</li>
  <li><strong>Out-of-Order:</strong> Transactions with DIFFERENT IDs (ARID/AWID) can complete in arbitrary order to hide memory latency.</li>
</ul>`
      },
      {
        id: "axi_q6",
        companies: "AMD, ADI",
        title: "What are the 4 response types (BRESP / RRESP) in AXI4?",
        answer: `<ul>
  <li><code>2'b00 (OKAY):</code> Normal access success.</li>
  <li><code>2'b01 (EXOKAY):</code> Exclusive access success.</li>
  <li><code>2'b10 (SLVERR):</code> Slave error (unsupported transfer, parity error).</li>
  <li><code>2'b11 (DECERR):</code> Decode error (no slave at target address).</li>
</ul>`
      },
      {
        id: "axi_q7",
        companies: "TI, Microchip",
        title: "Why was Write Data Interleaving removed in AXI4 compared to AXI3?",
        answer: `<p>AXI3 supported interleaving write data using WID. In AXI4, write data interleaving was removed (WID signal eliminated) to simplify interconnect buffering hardware.</p>`
      },
      {
        id: "axi_q8",
        companies: "Qualcomm, Cadence",
        title: "What is Exclusive Access (ARLOCK / AWLOCK) in AXI?",
        answer: `<p>Implements atomic Read-Modify-Write operations for multi-core semaphore locks using exclusive monitor hardware in slaves.</p>`
      },
      {
        id: "axi_q9",
        companies: "AMD, NXP",
        title: "What is WSTRB (Write Strobe) in AXI and how is it calculated?",
        answer: `<p>Indicates which 8-bit byte lanes of the data bus carry valid information: 1 strobe bit per 8 data bits (e.g. 4 strobe bits for a 32-bit data bus).</p>`
      },
      {
        id: "axi_q10",
        companies: "Microchip, TI",
        title: "What is the maximum burst length in AXI3 vs AXI4?",
        answer: `<ul>
  <li><strong>AXI3:</strong> Maximum burst length is 16 beats (AxLEN = 4 bits).</li>
  <li><strong>AXI4:</strong> Maximum burst length is 256 beats for INCR (AxLEN = 8 bits); remains 16 beats for WRAP.</li>
</ul>`
      },
      {
        id: "axi_q11",
        companies: "Cadence, Qualcomm",
        title: "Calculate total transfer size if AxSIZE is 3'b010 and AxLEN is 8'd15 in AXI4.",
        answer: `<p><code>Bytes per beat = 2^AxSIZE = 2^2 = 4 Bytes</code>.</p><p><code>Number of beats = AxLEN + 1 = 16 beats</code>.</p><p><code>Total Size = 4 * 16 = 64 Bytes</code>.</p>`
      },
      {
        id: "axi_q12",
        companies: "Xilinx, ADI",
        title: "What is the difference between AXI4, AXI4-Lite, and AXI4-Stream?",
        answer: `<ul>
  <li><strong>AXI4:</strong> High-performance memory-mapped burst transactions.</li>
  <li><strong>AXI4-Lite:</strong> Single-beat transactions (no bursts); simplified for register programming.</li>
  <li><strong>AXI4-Stream:</strong> Unidirectional master-to-slave streaming with no address channel.</li>
</ul>`
      },
      {
        id: "axi_q13",
        companies: "AMD, Qualcomm",
        title: "Explain the AXI4 handshake dependency rules between AW, W, and B channels.",
        answer: `<p>BVALID depends on both AWVALID/AWREADY and the final WVALID/WREADY (with WLAST). Write response cannot be asserted before write data completes.</p>`
      },
      {
        id: "axi_q14",
        companies: "NXP, TI",
        title: "What is AxCACHE and how does it support bufferable and cacheable transactions?",
        answer: `<p>4-bit signal specifying bufferable, modifiable, and allocate policies for downstream L1/L2 caches and memory controllers.</p>`
      },
      {
        id: "axi_q15",
        companies: "Microchip, Cadence",
        title: "How is an AXI4 WRAP burst boundary calculated?",
        answer: `<pre>Total_Bytes = (AxLEN + 1) * (2 ** AxSIZE);
Lower_Wrap_Boundary = (Start_Address / Total_Bytes) * Total_Bytes;
Upper_Wrap_Boundary = Lower_Wrap_Boundary + Total_Bytes;</pre>`
      },
      {
        id: "axi_q16",
        companies: "AMD, ADI",
        title: "What is WLAST and RLAST in AXI4?",
        answer: `<p>Signals asserted during the final data beat of a burst transaction to mark burst completion.</p>`
      },
      {
        id: "axi_q17",
        companies: "Qualcomm, Xilinx",
        title: "What is AxPROT signal in AXI4?",
        answer: `<p>3-bit protection level indicator: Privilege level (Normal/Privileged), Security (Secure/Non-secure TrustZone), and Access type (Data/Instruction).</p>`
      },
      {
        id: "axi_q18",
        companies: "TI, NXP",
        title: "What happens if a master drives an unaligned start address in an INCR burst?",
        answer: `<p>The first transfer is unaligned with byte strobes active only on valid byte lanes; subsequent beats naturally align to the transfer size boundary.</p>`
      },
      {
        id: "axi_q19",
        companies: "Cadence, AMD",
        title: "What is an AXI Interconnect Crossbar matrix?",
        answer: `<p>Hardware routing fabric connecting M masters to S slaves with arbitration, decode logic, address routing, and clock/width conversion.</p>`
      },
      {
        id: "axi_q20",
        companies: "Qualcomm, ADI",
        title: "Write an SVA assertion checking that RVALID remains asserted until RREADY is asserted.",
        answer: `<pre>property p_rvalid_stable;
  @(posedge ACLK) disable iff (!ARESETn)
  (RVALID && !RREADY) |=> (RVALID && $stable(RDATA) && $stable(RID));
endproperty
assert_rvalid: assert property (p_rvalid_stable);</pre>`
      }
    ]
  },

  /* ══════════════════════════════════════════════════════
     TOPIC 7: GIT & GVIM PRODUCTIVITY (20 Questions)
  ══════════════════════════════════════════════════════ */
  {
    topicId: "git_gvim",
    topicTitle: "Git & GVim for Verification Engineers",
    questions: [
      {
        id: "tool_q1",
        companies: "AMD, Qualcomm",
        title: "What is the difference between 'git merge' and 'git rebase' in DV workflows?",
        answer: `<ul>
  <li><code>git merge</code>: Creates a merge commit preserving parallel branch history.</li>
  <li><code>git rebase</code>: Replays local feature commits on top of latest upstream branch, maintaining a linear commit history.</li>
</ul>`
      },
      {
        id: "tool_q2",
        companies: "Qualcomm, Cadence",
        title: "What does 'git cherry-pick' do and when is it used?",
        answer: `<p>Applies a specific commit from another branch onto the current active branch by commit hash. Used to pull emergency RTL bugfixes into a verification branch.</p>`
      },
      {
        id: "tool_q3",
        companies: "AMD, Microchip",
        title: "Explain 'git stash' and 'git stash pop'.",
        answer: `<p>Temporarily shelves uncommitted working directory edits onto a stash stack, allowing clean branch switching without losing work in progress.</p>`
      },
      {
        id: "tool_q4",
        companies: "Cadence, TI",
        title: "How do you split windows horizontally and vertically in GVim?",
        answer: `<ul>
  <li><code>:sp</code> or <code>:split</code>: Horizontal window split.</li>
  <li><code>:vsp</code> or <code>:vsplit</code>: Vertical window split.</li>
  <li><code>Ctrl+w w</code>: Cycle focus between open windows.</li>
</ul>`
      },
      {
        id: "tool_q5",
        companies: "Xilinx, Qualcomm",
        title: "In GVim, what is the command to substitute 'old_sig' with 'new_sig' across an entire file?",
        answer: `<pre>:%s/old_sig/new_sig/g</pre><p>Add <code>c</code> flag (<code>:%s/old/new/gc</code>) for interactive confirmation on each substitution.</p>`
      },
      {
        id: "tool_q6",
        companies: "TI, ADI",
        title: "In GVim, how do you yank (copy) 10 lines and paste them below the cursor?",
        answer: `<p>Press <code>10yy</code> to yank 10 lines, then move cursor and press <code>p</code> to paste below.</p>`
      },
      {
        id: "tool_q7",
        companies: "AMD, NXP",
        title: "What is 'git diff --staged' (or --cached)?",
        answer: `<p>Shows differences between staged index changes and the latest commit (what will be committed if you run <code>git commit</code>).</p>`
      },
      {
        id: "tool_q8",
        companies: "Microchip, Qualcomm",
        title: "What is 'git reset --soft' vs 'git reset --hard'?",
        answer: `<ul>
  <li><code>--soft</code>: Moves HEAD back, leaving modified changes staged in the index.</li>
  <li><code>--hard</code>: Discards all commits and overwrites working directory changes completely to match target commit.</li>
</ul>`
      },
      {
        id: "tool_q9",
        companies: "Cadence, ADI",
        title: "How do you jump to line number 150 in GVim?",
        answer: `<p>In Normal mode, type <code>150G</code> or <code>:150</code> and press Enter.</p>`
      },
      {
        id: "tool_q10",
        companies: "Qualcomm, AMD",
        title: "How do you delete from the current cursor position to the end of the line in GVim?",
        answer: `<p>Press <code>D</code> or <code>d$</code> in Normal mode.</p>`
      },
      {
        id: "tool_q11",
        companies: "TI, Xilinx",
        title: "How do you resolve a Git merge conflict in an ASIC testbench file?",
        answer: `<p>Inspect conflict markers <code><<<<<<< HEAD</code>, <code>=======</code>, and <code>>>>>>>> branch</code>, manually edit the file to keep desired code, then run <code>git add file.sv</code> and <code>git commit</code>.</p>`
      },
      {
        id: "tool_q12",
        companies: "AMD, Microchip",
        title: "What does 'git log --oneline --graph' do?",
        answer: `<p>Renders a compact visual ASCII tree graph of branch merges and commits.</p>`
      },
      {
        id: "tool_q13",
        companies: "Qualcomm, NXP",
        title: "In GVim, how do you undo and redo changes?",
        answer: `<ul>
  <li><code>u</code>: Undo last change.</li>
  <li><code>Ctrl + r</code>: Redo undone change.</li>
</ul>`
      },
      {
        id: "tool_q14",
        companies: "Cadence, TI",
        title: "What is the purpose of a .gitignore file in semiconductor verification?",
        answer: `<p>Prevents large simulation artifacts (waveforms .vcd/.fsdb, log files, compiled binaries, coverage databases) from being committed to the repo.</p>`
      },
      {
        id: "tool_q15",
        companies: "ADI, AMD",
        title: "In GVim, how do you open a new line below the current line and enter Insert mode?",
        answer: `<p>Press <code>o</code> (lower-case). Press <code>O</code> (upper-case) to open a line above.</p>`
      },
      {
        id: "tool_q16",
        companies: "Microchip, Xilinx",
        title: "What does 'git checkout -b feature' do?",
        answer: `<p>Creates a new branch named <code>feature</code> and immediately switches the working tree to it.</p>`
      },
      {
        id: "tool_q17",
        companies: "Qualcomm, TI",
        title: "In GVim, how do you search forward and backward for a word?",
        answer: `<ul>
  <li><code>/pattern</code>: Searches forward. Press <code>n</code> for next match, <code>N</code> for previous.</li>
  <li><code>?pattern</code>: Searches backward.</li>
</ul>`
      },
      {
        id: "tool_q18",
        companies: "AMD, Cadence",
        title: "What is 'git clean -fd'?",
        answer: `<p>Forcibly removes all untracked files (<code>-f</code>) and untracked directories (<code>-d</code>) from the working tree.</p>`
      },
      {
        id: "tool_q19",
        companies: "NXP, ADI",
        title: "In GVim, what is Visual Block Mode and how is it entered?",
        answer: `<p>Press <code>Ctrl + v</code>. Allows rectangular column-based selection, useful for multi-line column signal alignment in Verilog port lists.</p>`
      },
      {
        id: "tool_q20",
        companies: "Qualcomm, AMD",
        title: "What is 'git reflog' and how does it help recover lost commits?",
        answer: `<p>Tracks every tip update of references in local repository. Even if commits are deleted or lost during an accidental hard reset, their SHA can be identified in reflog and recovered.</p>`
      }
    ]
  }
];
