/**
 * VerifyWithJay - Technical Deep-Dives Article Data
 */

window.DEEP_DIVES = [
  {
    id: "axi4-deadlock-prevention",
    tag: "AXI4",
    tagColor: "#38BDF8",
    title: "AXI4 Handshake Deadlock Prevention & Outstanding Bursts",
    readTime: "8 min read",
    summary: "Why naive interconnect bridges freeze under heavy traffic, how ARM specification rules guarantee deadlock-free fabrics, and how to verify multiple outstanding transaction queues.",
    author: "Saggurthi Jayavanth",
    date: "Design Verification Guide",
    content: `
### The Genesis of AXI Handshake Deadlocks

In AMBA AXI4, communication across all 5 independent channels (Write Address \`AW\`, Write Data \`W\`, Write Response \`B\`, Read Address \`AR\`, and Read Data \`R\`) is governed by the two-way \`VALID\` and \`READY\` handshake.

A widespread bug in multi-layer interconnects is introducing a circular dependency between channels or across master/slave boundaries:

\`\`\`verilog
// ❌ CRITICAL BUG: Master waiting for READY before asserting VALID
always_comb begin
  awvalid = 1'b0;
  if (awready) begin // ILLEGAL PER AXI SPEC!
    awvalid = 1'b1;
  end
end
\`\`\`

If the slave device implements default-low \`AWREADY\` (waiting for \`AWVALID\` before asserting \`AWREADY\` to conserve dynamic power), both devices wait for each other indefinitely. **The bus deadlocks permanently.**

---

### ARM Specification Rules (Section A3.2)

1. **VALID before READY:** The master **must never** wait for \`READY\` to be asserted before asserting \`VALID\`.
2. **READY can wait for VALID:** The slave is permitted to wait for \`VALID\` before asserting \`READY\`.
3. **Payload Stability:** Once \`VALID\` is asserted, the payload lines (\`ADDR\`, \`DATA\`, \`LEN\`, \`SIZE\`, \`BURST\`) must remain perfectly stable until the handshake is consumed (\`VALID && READY\`).

---

### Verification IP: SystemVerilog Assertion Implementation

Here is the exact SVA block to catch this error at cycle-zero in your simulation regressions:

\`\`\`systemverilog
module axi4_deadlock_guard (
  input logic aclk,
  input logic aresetn,
  input logic awvalid,
  input logic awready,
  input logic [31:0] awaddr
);

  // Assertion: VALID must not drop without READY
  property p_no_early_valid_drop;
    @(posedge aclk) disable iff (!aresetn)
    awvalid && !awready |=> awvalid;
  endproperty
  assert_no_valid_drop: assert property(p_no_early_valid_drop)
    else $fatal(1, "[FATAL] AXI AWVALID dropped prematurely!");

  // Assertion: AWADDR must stay locked
  property p_awaddr_stable;
    @(posedge aclk) disable iff (!aresetn)
    awvalid && !awready |=> $stable(awaddr);
  endproperty
  assert_awaddr_stable: assert property(p_awaddr_stable)
    else $error("[ERROR] AWADDR changed while AWVALID was active!");

endmodule
\`\`\`
`,
    codeToCopy: `// AXI4 Handshake Stability Assertion Block
property p_axi_handshake_stability(clk, rst_n, valid, ready, payload);
  @(posedge clk) disable iff (!rst_n)
  valid && !ready |=> valid && $stable(payload);
endproperty

assert_aw_stability: assert property (
  p_axi_handshake_stability(aclk, aresetn, awvalid, awready, {awaddr, awlen, awsize})
) else $error("[PROTOCOL] AXI4 Handshake stability violation on AW channel!");`
  },

  {
    id: "scalable-uvm-scoreboard",
    tag: "UVM",
    tagColor: "#E09F3E",
    title: "Building Scalable In-Order & Out-of-Order UVM Scoreboards",
    readTime: "12 min read",
    summary: "Architecting a robust verification scoreboard capable of handling multi-threaded transaction streams, out-of-order IDs, end-of-test drain checks, and zero false-positive mismatches.",
    author: "Saggurthi Jayavanth",
    date: "Advanced Testbench Architecture",
    content: `
### Why Standard Scoreboards Fail at Scale

In simple directed testbenches, engineers frequently write scoreboards with a single FIFO queue (\`item_q[$]\`). When an item arrives from the monitor, they pop the front and compare.

However, real-world SoC fabrics feature:
- Multiple transaction IDs (e.g. AXI \`ARID\` / \`RID\`)
- Split transaction completions with variable pipeline latencies
- Out-of-order responses

A single FIFO will trigger false-positive mismatches immediately when response packets return in a different order than requests were dispatched.

---

### Solution: Associative Multi-Queue ID-Indexed Matching

Instead of a single queue, we parameterize queues indexed by transaction ID:

\`\`\`systemverilog
class advanced_axi_scoreboard extends uvm_scoreboard;
  \`uvm_component_utils(advanced_axi_scoreboard)

  // Declare custom analysis implementations
  \`uvm_analysis_imp_decl(_req)
  \`uvm_analysis_imp_decl(_rsp)

  uvm_analysis_imp_req #(axi_tx, advanced_axi_scoreboard) req_imp;
  uvm_analysis_imp_rsp #(axi_tx, advanced_axi_scoreboard) rsp_imp;

  // Queues indexed by Transaction ID (int)
  axi_tx expected_queues[int][$];
  int total_matches = 0;
  int total_mismatches = 0;

  function new(string name, uvm_component parent);
    super.new(name, parent);
    req_imp = new("req_imp", this);
    rsp_imp = new("rsp_imp", this);
  endfunction

  virtual function void write_req(axi_tx tx);
    expected_queues[tx.id].push_back(tx);
    \`uvm_info("SCB_REQ", $sformatf("Enqueued TX ID=0x%0h ADDR=0x%08h", tx.id, tx.addr), UVM_HIGH)
  endfunction

  virtual function void write_rsp(axi_tx actual_tx);
    if (!expected_queues.exists(actual_tx.id) || expected_queues[actual_tx.id].size() == 0) begin
      \`uvm_error("SCB_UNEXP", $sformatf("Unexpected response for ID=0x%0h received!", actual_tx.id))
      total_mismatches++;
      return;
    end

    axi_tx exp_tx = expected_queues[actual_tx.id].pop_front();
    if (!actual_tx.compare(exp_tx)) begin
      \`uvm_error("SCB_MISMATCH", $sformatf("Payload mismatch on ID 0x%0h!", actual_tx.id))
      total_mismatches++;
    end else begin
      total_matches++;
      \`uvm_info("SCB_MATCH", $sformatf("Matched ID=0x%0h (Total matches: %0d)", actual_tx.id, total_matches), UVM_MEDIUM)
    end
  endfunction

  // Phase check: Ensure no stranded transactions left behind at end of simulation!
  virtual function void check_phase(uvm_phase phase);
    super.check_phase(phase);
    foreach (expected_queues[id]) begin
      if (expected_queues[id].size() > 0) begin
        \`uvm_error("SCB_STRANDED", $sformatf("End of test: %0d transactions stranded in ID 0x%0h queue!", 
                   expected_queues[id].size(), id))
      end
    end
  endfunction
endclass
\`\`\`
`,
    codeToCopy: `// Advanced UVM ID-Indexed Scoreboard Template
class soc_fabric_scoreboard extends uvm_scoreboard;
  \`uvm_component_utils(soc_fabric_scoreboard)

  axi_item exp_table[bit [7:0]][$];
  int match_count = 0;

  function void write_mon(axi_item item);
    if (item.is_request) begin
      exp_table[item.id].push_back(item);
    end else begin
      if (exp_table[item.id].size() > 0) begin
        axi_item exp = exp_table[item.id].pop_front();
        if (item.data == exp.data) match_count++;
        else \`uvm_error("DATA_ERR", "Payload mismatch!");
      end else begin
        \`uvm_error("UNEXP_ERR", "Response without matching request!");
      end
    end
  endfunction
endclass`
  },

  {
    id: "pcie-tlp-credit-debug",
    tag: "PCIe",
    tagColor: "#F472B6",
    title: "PCIe TLP Completion Timeout & Credit Flow Control Debug",
    readTime: "10 min read",
    summary: "Deconstructing Transaction Layer Packets (TLP), diagnosing mysterious completion timeouts, and verifying credit-based flow control (Header & Data Credits) in PCIe Root Complex to Endpoint topologies.",
    author: "Saggurthi Jayavanth",
    date: "High-Speed Interconnects",
    content: `
### The PCIe Split-Transaction Mechanism

Unlike classical synchronous buses where a master stalls the bus until a slave responds, PCI Express is a packet-switched serial point-to-point interconnect.

When an Endpoint initiates a **Memory Read Request (MRd)**:
1. The Requester transmits an \`MRd\` TLP containing: Requester ID, Tag, Address, and Length in Dwords.
2. The Completer decodes the packet, executes the memory fetch internally.
3. The Completer returns one or more **Completion with Data (CplD)** TLPs containing the original Tag.

\`\`\`
Requester (Root Complex)               Completer (Endpoint)
        |                                       |
        | -------- MRd [Tag=0x04] ------------> | (Starts memory fetch)
        |                                       |
        | <------- CplD [Tag=0x04, Data] ------ | (Completion returned)
\`\`\`

---

### Diagnosing Completion Timeouts (CTO)

If the Completer drops the packet, encounters an internal deadlock, or misroutes the Tag, the Requester's hardware timer triggers a **Completion Timeout (CTO)**.

In simulation waveforms, CTO debug follows this 3-step checklist:
1. **Did the MRd reach the Endpoint Rx?** Check the physical/data-link layer ACK/NAK.
2. **Was credit available in the Completer's internal buffer?** (Check Flow Control Credits \`HdrFC\` and \`DataFC\`).
3. **Did the Endpoint attempt to transmit CplD, but was throttled by link partner credits?**

---

### Credit Flow Control SVA Monitor

In PCIe, a transmitter must never send a TLP unless it has confirmed sufficient credit from the receiver:

\`\`\`systemverilog
property p_check_tlp_credit_leak;
  @(posedge pclk) disable iff (!rst_n)
  (tlp_valid && tlp_ready) |-> (available_header_credits >= tlp_hdr_cost) &&
                               (available_data_credits >= tlp_data_cost);
endproperty

assert_flow_control: assert property (p_check_tlp_credit_leak)
  else $error("[PCIE_FC_01] Transmitter initiated TLP without sufficient flow control credits!");
\`\`\`
`,
    codeToCopy: `// PCIe Completion Timeout Tracker Assertion
property p_pcie_completion_timeout(clk, rst_n, mrd_valid, mrd_ready, mrd_tag, cpld_valid, cpld_tag);
  int start_time;
  @(posedge clk) disable iff (!rst_n)
  (mrd_valid && mrd_ready, start_time = $time) |-> 
    ##[1:1000] (cpld_valid && (cpld_tag == mrd_tag))
    else $error("[PCIE_CTO] Completion Timeout: No CplD returned for Tag 0x%0h within 1000 cycles!", mrd_tag);
endproperty`
  },

  {
    id: "mastering-sva-implication",
    tag: "SVA",
    tagColor: "#A78BFA",
    title: "Mastering SVA: Non-Overlapping Implication & Preponed Region Sampling",
    readTime: "7 min read",
    summary: "Demystifying why assertions intermittently report false positives due to sampling race conditions, and how to write rock-solid concurrent assertions for formal and dynamic simulation.",
    author: "Saggurthi Jayavanth",
    date: "Formal & Dynamic Verification",
    content: `
### Preponed Sampling: Why SVA Doesn't Glitch

One of the most profound concepts in the IEEE 1800 SystemVerilog standard is the **Event Execution Queue**.

A common source of confusion for engineers learning SVA:
> *"If both the clock edge and the data change at 10.0ns, which value does the assertion see?"*

In concurrent assertions, **all variables are sampled in the Preponed region** of the current simulation time step.

\`\`\`
Time Slot:
--------------------------------------------------------------------------
| Preponed | Active | Inactive | NBA | Observed | Reactive | Postponed |
--------------------------------------------------------------------------
      ^                                  ^           ^
   Variables                         Assertion    Action
    Sampled                          Evaluated    Blocks ($error)
\`\`\`

The Preponed region captures values **immediately before any design events occur in that time step**. This eliminates race conditions between the RTL driving signals on posedge and the assertion checking them.

---

### Overlapping (|->) vs Non-Overlapping (|=>) Implication

- **Overlapping (\`|->\`):** Evaluates the consequent sequence in the **same cycle** as the antecedent match.
- **Non-Overlapping (\`|=>\`):** Evaluates the consequent sequence in the **next clock cycle** (\`|-> ##1\`).

\`\`\`systemverilog
// If req is high, ack must arrive 2 to 5 cycles later
property p_req_to_ack;
  @(posedge clk) disable iff (!rst_n)
  req |=> ##[1:4] ack;
endproperty

assert_handshake: assert property (p_req_to_ack)
  else $error("[SVA] ACK did not arrive within 1-4 cycles following REQ!");
\`\`\`
`,
    codeToCopy: `// Generic Bounded Latency Protocol Checker
property p_bounded_latency(clk, rst_n, trigger, response, min_lat, max_lat);
  @(posedge clk) disable iff (!rst_n)
  $rose(trigger) |-> ##[min_lat:max_lat] response;
endproperty

// Instantiate for ready-valid latency
assert_ready_resp: assert property (
  p_bounded_latency(aclk, aresetn, valid, ready, 1, 8)
) else $error("[SVA] READY took more than 8 cycles to respond to VALID!");`
  }
];
