/**
 * VerifyWithJay - 4-Stage Learning Roadmap Syllabus Data
 */

window.ROADMAP_DATA = [
  {
    id: "stage-1",
    number: "01",
    title: "Digital Design & Verilog Foundations",
    subtitle: "FSM Architecture, Timing Closure & Synthesizable RTL",
    duration: "Weeks 1–4",
    badge: "Foundation",
    description: "Build rock-solid fundamentals in digital hardware description, clock domain crossing (CDC), setup/hold constraints, and race-free Verilog modeling.",
    highlights: [
      "Blocking (=) vs Non-blocking (<=) assignment execution semantics",
      "Mealy vs. Moore FSM design & glitch-free state encoding",
      "Setup (Tsu) and Hold (Th) timing margin calculations",
      "2-FF synchronizers, handshake CDC & async FIFO pointers",
      "Simulation delta cycles & IEEE 1800 event queue regions"
    ],
    modules: [
      {
        title: "Module 1.1: RTL Modeling & Synthesizable Semantics",
        detail: "Master combinational vs sequential always blocks, latches vs registers prevention, priority encoders, and arithmetic datapath description."
      },
      {
        title: "Module 1.2: Finite State Machine (FSM) Engineering",
        detail: "Two-process vs three-process FSM coding styles, safe recovery from illegal states, One-Hot vs Gray-coded state machines."
      },
      {
        title: "Module 1.3: Static Timing Analysis & Metastability Basics",
        detail: "Calculate max operating frequency from gate delays, clock skew, jitter, and design MTBF-optimized synchronizers."
      },
      {
        title: "Module 1.4: Asynchronous FIFO Design & Gray Code CDC",
        detail: "Dual-clock domain pointer synchronization, empty/full generation, and full-throughput FIFO architectures."
      }
    ],
    codeSnippet: `// 2-Flop Synchronizer with SystemVerilog CDC Check
module cdc_2ff_sync #(
  parameter int WIDTH = 1
)(
  input  logic             dst_clk,
  input  logic             dst_rst_n,
  input  logic [WIDTH-1:0] async_in,
  output logic [WIDTH-1:0] sync_out
);
  logic [WIDTH-1:0] stage1_q;

  always_ff @(posedge dst_clk or negedge dst_rst_n) begin
    if (!dst_rst_n) begin
      stage1_q <= '0;
      sync_out <= '0;
    end else begin
      stage1_q <= async_in;
      sync_out <= stage1_q;
    end
  end
endmodule`,
    interviewQuestion: {
      q: "Why must sequential always_ff blocks strictly use non-blocking (<=) assignments?",
      a: "Non-blocking assignments evaluate their RHS expressions in the Active region but schedule the variable updates for the Non-Blocking Assignment (NBA) region of the simulator's event queue. This mirrors real physical registers where all flip-flops sample their inputs simultaneously on the clock edge, preventing simulation order-of-execution race conditions."
    },
    project: "Design & Verification of a Parametric Dual-Clock Asynchronous FIFO with Gray Pointers"
  },
  {
    id: "stage-2",
    number: "02",
    title: "SystemVerilog & UVM Architecture",
    subtitle: "OOP Verification, CRV, Coverage & Factory Hierarchy",
    duration: "Weeks 5–10",
    badge: "Core Methodology",
    description: "Transition from basic directed testbenches to enterprise-grade Universal Verification Methodology (UVM) environments with constrained-random verification.",
    highlights: [
      "Object-Oriented Programming (OOP) in SV: Polymorphism, Virtual Classes, $cast",
      "UVM Component Hierarchy: Driver, Monitor, Sequencer, Scoreboard, Agent, Env",
      "Transaction-Level Modeling: TLM 1.0/2.0 analysis ports & fifos",
      "Constrained-Random Verification (CRV): solve...before, dist, soft constraints",
      "Functional Coverage: covergroup, bins, cross-coverage & 100% closure"
    ],
    modules: [
      {
        title: "Module 2.1: SystemVerilog for Verification (SV-OOP)",
        detail: "Virtual interfaces, clocking blocks, memory management, shallow vs deep copy, parameterized transactions."
      },
      {
        title: "Module 2.2: UVM Core Architecture & Phases",
        detail: "Build, connect, run, and extract/check phases; phase jumping, domain synchronization, and proper objection handling."
      },
      {
        title: "Module 2.3: Constrained Random Verification & Stimulus Generation",
        detail: "Crafting multi-layered sequences, virtual sequencers, reactive slave sequences, and weighted distribution constraints."
      },
      {
        title: "Module 2.4: Scoreboarding & Functional Coverage Closure",
        detail: "In-order vs out-of-order scoreboard matching, reference predictor models, and cross-coverage metric extraction."
      }
    ],
    codeSnippet: `// UVM In-Order Scoreboard with Analysis Implementation
class axi_scoreboard extends uvm_scoreboard;
  \`uvm_component_utils(axi_scoreboard)

  \`uvm_analysis_imp_decl(_exp)
  \`uvm_analysis_imp_decl(_act)

  uvm_analysis_imp_exp #(axi_seq_item, axi_scoreboard) exp_imp;
  uvm_analysis_imp_act #(axi_seq_item, axi_scoreboard) act_imp;
  axi_seq_item exp_queue[$];

  function new(string name = "axi_scoreboard", uvm_component parent = null);
    super.new(name, parent);
    exp_imp = new("exp_imp", this);
    act_imp = new("act_imp", this);
  endfunction

  virtual function void write_exp(axi_seq_item item);
    exp_queue.push_back(item);
  endfunction

  virtual function void write_act(axi_seq_item act_item);
    if (exp_queue.size() == 0) begin
      \`uvm_error("SCB_UNEXP", "Unexpected transaction received!")
      return;
    end
    axi_seq_item exp_item = exp_queue.pop_front();
    if (!act_item.compare(exp_item)) begin
      \`uvm_error("SCB_MISMATCH", $sformatf("Data mismatch: Exp=%s Act=%s", exp_item.sprint(), act_item.sprint()))
    end else begin
      \`uvm_info("SCB_MATCH", "Packet successfully matched!", UVM_MEDIUM)
    end
  endfunction
endclass`,
    interviewQuestion: {
      q: "What is the difference between a uvm_object and a uvm_component?",
      a: "A uvm_component is quasi-static; it is created during the build_phase, has a fixed hierarchical location (parent/child), and executes simulation phases (run_phase). A uvm_object is dynamic, transient (e.g., sequence items, configurations), allocated on the heap during run time, garbage-collected when references expire, and does not participate in UVM phases."
    },
    project: "Industrial APB-to-I2C Subsystem UVM Testbench with Register Abstraction Layer (RAL)"
  },
  {
    id: "stage-3",
    number: "03",
    title: "Bus & High-Speed Protocols",
    subtitle: "AMBA AXI4, PCIe Gen3/4/5 Architecture & Modern Fabrics",
    duration: "Weeks 11–16",
    badge: "Industry Standard",
    description: "Deep-dive into industry-standard interconnect protocols governing cloud processors, AI accelerators, and mobile chipsets.",
    highlights: [
      "AMBA AXI4 5-Channel Architecture (AW, W, B, AR, R) & handshake rules",
      "AXI Outstanding transactions, out-of-order IDs & burst calculation",
      "PCIe Layered Architecture: Physical, Data Link (DLLP), Transaction (TLP)",
      "PCIe Split Transactions: Memory Read Requests (MRd) & Completions (CplD)",
      "Flow control credits, buffer starvation & deadlock avoidance"
    ],
    modules: [
      {
        title: "Module 3.1: AMBA AXI4 Interconnect Specification",
        detail: "Detailed channel timing, INCR vs WRAP bursts, strobe alignment, narrow transfers, and interlocking response handshakes."
      },
      {
        title: "Module 3.2: AXI Protocol Violation Detection & Assertion IP",
        detail: "Encoding ARM specification rules into formal assertions: write address before data, response ordering, and ID tag tracking."
      },
      {
        title: "Module 3.3: PCIe Architecture & Packet Triage",
        detail: "TLP header formats, 32-bit vs 64-bit addressing, requester ID, tag assignment, byte enables, and credit flow accounting."
      },
      {
        title: "Module 3.4: SoC Fabric Verification & Performance Profiling",
        detail: "Measuring latency histograms, bus utilization, crossbar contention, QoS bandwidth guarantees, and arbitration starvation."
      }
    ],
    codeSnippet: `// AXI4 Handshake Stability Assertion Checker
module axi4_protocol_checker (
  input logic        aclk,
  input logic        aresetn,
  input logic        awvalid,
  input logic        awready,
  input logic [31:0] awaddr,
  input logic [7:0]  awlen
);
  // SVA Rule A3.2.1: Once AWVALID is asserted, it MUST remain high until AWREADY is high
  property p_awvalid_stable;
    @(posedge aclk) disable iff (!aresetn)
    awvalid && !awready |=> awvalid;
  endproperty
  assert_awvalid_stable: assert property (p_awvalid_stable)
    else $error("[AXI_ERR_01] AWVALID dropped before AWREADY handshake!");

  // SVA Rule: Payload stability while awaiting handshake
  property p_awaddr_stable;
    @(posedge aclk) disable iff (!aresetn)
    awvalid && !awready |=> $stable(awaddr) && $stable(awlen);
  endproperty
  assert_awaddr_stable: assert property (p_awaddr_stable)
    else $error("[AXI_ERR_02] AWADDR or AWLEN changed while AWVALID was active!");
endmodule`,
    interviewQuestion: {
      q: "Can AXI VALID depend on READY? Can READY depend on VALID?",
      a: "In AMBA AXI, a source is NEVER permitted to wait for READY before asserting VALID. Doing so can cause deadlocks if the destination simultaneously waits for VALID before asserting READY. However, the destination IS permitted to wait for VALID before asserting READY, or assert READY independently."
    },
    project: "Multi-Master AXI4 Crossbar Interconnect Verification IP (VIP) with Scoreboard"
  },
  {
    id: "stage-4",
    number: "04",
    title: "Waveform Triage & Assertion Debugging",
    subtitle: "Concurrent SVA, Root-Cause Analysis & Regression Automation",
    duration: "Weeks 17–20",
    badge: "Elite Mastery",
    description: "Hone elite debugging instincts. Master SystemVerilog Assertions (SVA) for cycle-accurate formal and simulation checks, and automate multi-seed regression triage.",
    highlights: [
      "Immediate vs Concurrent Assertions & IEEE 1800 simulation regions",
      "SVA Sequences, Properties & Implication Operators (|-> vs |=>)",
      "Temporal operators: $past(), $rose(), $fell(), $stable(), [*n], [->n]",
      "Verdi & GTKWave active driver tracing & delta cycle expansion",
      "Python-driven regression log parsing & automated failure signature clustering"
    ],
    modules: [
      {
        title: "Module 4.1: SystemVerilog Assertions (SVA) Foundations",
        detail: "Sampling in the Preponed region, evaluation in Observed region, action blocks in Reactive region; formal readiness."
      },
      {
        title: "Module 4.2: Complex Temporal Logic Sequences",
        detail: "Non-consecutive repetitions, bounded delay windows, sequence conjunction (and, intersect, within), local variables in SVA."
      },
      {
        title: "Module 4.3: Industrial Waveform Debug Methodologies",
        detail: "Pinpointing root cause vs symptom, tracing X-propagation backwards through combinatorial gates, clock glitch identification."
      },
      {
        title: "Module 4.4: Regression Automation & CI/CD for Silicon Verification",
        detail: "Automating seed runs, collecting functional code coverage with VCS/Verdi/Questa, and building regression triage dashboards."
      }
    ],
    codeSnippet: `// Complex Multi-Cycle Handshake Protocol Assertion with Timeout
property p_req_ack_timeout;
  int cycle_cnt;
  @(posedge clk) disable iff (!rst_n)
  ($rose(req), cycle_cnt = 0) |-> 
    (##[1:16] ack) or 
    (##16 !ack, $error("[TIMEOUT] ACK not received within 16 cycles of REQ!"));
endproperty

assert_req_ack_window: assert property (p_req_ack_timeout);
cover_req_ack_latency: cover property (
  @(posedge clk) req |-> ##[1:4] ack
);`,
    interviewQuestion: {
      q: "Explain the difference between overlapping (|->) and non-overlapping (|=>) implication in SVA.",
      a: "Overlapping implication (|->) evaluates the consequent sequence in the exact same clock cycle where the antecedent matches. Non-overlapping implication (|=>) is equivalent to '|-> ##1'; it shifts evaluation of the consequent to the next clock cycle following the antecedent match."
    },
    project: "Formal & Simulation SVA Suite for a High-Bandwidth Dual-Clock Ring Buffer"
  }
];
