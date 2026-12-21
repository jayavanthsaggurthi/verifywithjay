/**
 * VerifyWithJay — Internal UVM 1.2 Library Database, IEEE 1364/1800/UVM 1.2 Syntax Rules & VeriLab Presets
 */
(function () {
  'use strict';

  const UVM12_ENTRIES = [
    {
      name: 'uvm_macros.svh',
      category: 'Macros & Reporting',
      base: 'Preprocessor Include',
      summary: 'Core UVM 1.2 factory registration, field automation, sequence dispatch, and reporting macros.',
      syntax: '`include "uvm_macros.svh"\nimport uvm_pkg::*;\n\n`uvm_info("TAG", $sformatf("val=%0d", val), UVM_MEDIUM)\n`uvm_warning("WARN_ID", "Non-fatal check")\n`uvm_error("ERR_ID", "Scoreboard mismatch")\n`uvm_fatal("FATAL_ID", "Virtual interface missing")',
      snippet: '`include "uvm_macros.svh"\nimport uvm_pkg::*;\n'
    },
    {
      name: 'uvm_sequence_item',
      category: 'Transactions & Objects',
      base: 'extends uvm_transaction -> uvm_object',
      summary: 'Dynamic transaction payload carrying randomized stimulus, response fields, constraints, and field macros.',
      syntax: 'class my_item extends uvm_sequence_item;\n  rand bit [31:0] addr;\n  rand bit [31:0] wdata;\n  `uvm_object_utils_begin(my_item)\n    `uvm_field_int(addr, UVM_ALL_ON | UVM_HEX)\n    `uvm_field_int(wdata, UVM_ALL_ON | UVM_HEX)\n  `uvm_object_utils_end\n  function new(string name = "my_item");\n    super.new(name);\n  endfunction\nendclass',
      snippet: 'class my_seq_item extends uvm_sequence_item;\n  rand bit        write;\n  rand bit [31:0] addr;\n  rand bit [31:0] wdata;\n       bit [31:0] rdata;\n\n  constraint c_align { addr[1:0] == 2\'b00; }\n\n  `uvm_object_utils_begin(my_seq_item)\n    `uvm_field_int(write, UVM_ALL_ON)\n    `uvm_field_int(addr,  UVM_ALL_ON | UVM_HEX)\n    `uvm_field_int(wdata, UVM_ALL_ON | UVM_HEX)\n  `uvm_object_utils_end\n\n  function new(string name = "my_seq_item");\n    super.new(name);\n  endfunction\nendclass\n'
    },
    {
      name: 'uvm_sequence #(REQ, RSP)',
      category: 'Sequences',
      base: 'extends uvm_sequence_base -> uvm_object',
      summary: 'Generates stimulus transactions and sends them to a driver via start_item() / finish_item() or `uvm_do macros.',
      syntax: 'class my_seq extends uvm_sequence #(my_item);\n  `uvm_object_utils(my_seq)\n  task body();\n    req = my_item::type_id::create("req");\n    start_item(req);\n    assert(req.randomize());\n    finish_item(req);\n  endtask\nendclass',
      snippet: 'class my_sanity_seq extends uvm_sequence #(my_seq_item);\n  `uvm_object_utils(my_sanity_seq)\n\n  function new(string name = "my_sanity_seq");\n    super.new(name);\n  endfunction\n\n  virtual task body();\n    my_seq_item req;\n    repeat (4) begin\n      req = my_seq_item::type_id::create("req");\n      start_item(req);\n      if (!req.randomize()) `uvm_fatal("RAND", "Randomization failed")\n      finish_item(req);\n    end\n  endtask\nendclass\n'
    },
    {
      name: 'uvm_driver #(REQ, RSP)',
      category: 'Components',
      base: 'extends uvm_component',
      summary: 'Pulls sequence items via seq_item_port and drives pin-level protocol timing across virtual interfaces.',
      syntax: 'class my_driver extends uvm_driver #(my_item);\n  `uvm_component_utils(my_driver)\n  virtual my_if vif;\n  task run_phase(uvm_phase phase);\n    forever begin\n      seq_item_port.get_next_item(req);\n      // drive vif pins\n      seq_item_port.item_done();\n    end\n  endtask\nendclass',
      snippet: 'class my_driver extends uvm_driver #(my_seq_item);\n  `uvm_component_utils(my_driver)\n  virtual apb_if vif;\n\n  function new(string name = "my_driver", uvm_component parent = null);\n    super.new(name, parent);\n  endfunction\n\n  virtual function void build_phase(uvm_phase phase);\n    super.build_phase(phase);\n    if (!uvm_config_db#(virtual apb_if)::get(this, "", "vif", vif))\n      `uvm_fatal("NOVIF", "Missing virtual interface vif")\n  endfunction\n\n  virtual task run_phase(uvm_phase phase);\n    forever begin\n      seq_item_port.get_next_item(req);\n      @(vif.drv_cb);\n      seq_item_port.item_done();\n    end\n  endtask\nendclass\n'
    },
    {
      name: 'uvm_monitor',
      category: 'Components',
      base: 'extends uvm_component',
      summary: 'Passively samples DUT bus activity and broadcasts reconstructed transactions through uvm_analysis_port.',
      syntax: 'class my_monitor extends uvm_monitor;\n  `uvm_component_utils(my_monitor)\n  uvm_analysis_port #(my_item) ap;\n  virtual my_if vif;\nendclass',
      snippet: 'class my_monitor extends uvm_monitor;\n  `uvm_component_utils(my_monitor)\n  uvm_analysis_port #(my_seq_item) ap;\n\n  function new(string name = "my_monitor", uvm_component parent = null);\n    super.new(name, parent);\n    ap = new("ap", this);\n  endfunction\nendclass\n'
    },
    {
      name: 'uvm_agent',
      category: 'Components',
      base: 'extends uvm_component',
      summary: 'Encapsulates sequencer, driver, and monitor; uses get_is_active() == UVM_ACTIVE for active vs passive reuse.',
      syntax: 'if (get_is_active() == UVM_ACTIVE) begin\n  drv = my_driver::type_id::create("drv", this);\n  sqr = my_sequencer::type_id::create("sqr", this);\nend',
      snippet: 'class my_agent extends uvm_agent;\n  `uvm_component_utils(my_agent)\n  my_driver drv;\n  uvm_sequencer #(my_seq_item) sqr;\n  my_monitor mon;\n\n  function new(string name = "my_agent", uvm_component parent = null);\n    super.new(name, parent);\n  endfunction\nendclass\n'
    },
    {
      name: 'uvm_scoreboard',
      category: 'Checking & TLM',
      base: 'extends uvm_component',
      summary: 'Receives observed transactions via uvm_analysis_imp or uvm_tlm_analysis_fifo and validates DUT correctness.',
      syntax: 'class my_scb extends uvm_scoreboard;\n  `uvm_component_utils(my_scb)\n  uvm_analysis_imp #(my_item, my_scb) ap_imp;\n  function void write(my_item t); ... endfunction\nendclass',
      snippet: 'class my_scoreboard extends uvm_scoreboard;\n  `uvm_component_utils(my_scoreboard)\n  uvm_analysis_imp #(my_seq_item, my_scoreboard) ap_imp;\n\n  function new(string name = "my_scoreboard", uvm_component parent = null);\n    super.new(name, parent);\n    ap_imp = new("ap_imp", this);\n  endfunction\n\n  virtual function void write(my_seq_item tr);\n    `uvm_info("SCB", $sformatf("Checked addr=0x%08h", tr.addr), UVM_MEDIUM)\n  endfunction\nendclass\n'
    },
    {
      name: 'uvm_subscriber #(T)',
      category: 'Checking & TLM',
      base: 'extends uvm_component',
      summary: 'Built-in analysis listener providing analysis_export and pure virtual write(T t) hook for functional coverage.',
      syntax: 'class my_cov extends uvm_subscriber #(my_item);\n  `uvm_component_utils(my_cov)\n  virtual function void write(my_item t);\n    cg.sample();\n  endfunction\nendclass',
      snippet: 'class my_coverage extends uvm_subscriber #(my_seq_item);\n  `uvm_component_utils(my_coverage)\n  my_seq_item cov_tr;\n\n  covergroup cg;\n    cp_wr: coverpoint cov_tr.write;\n  endgroup\n\n  function new(string name = "my_coverage", uvm_component parent = null);\n    super.new(name, parent);\n    cg = new();\n  endfunction\n\n  virtual function void write(my_seq_item t);\n    cov_tr = t;\n    cg.sample();\n  endfunction\nendclass\n'
    },
    {
      name: 'uvm_env & uvm_test',
      category: 'Hierarchy & Phasing',
      base: 'extends uvm_component',
      summary: 'Top-level container (uvm_env) and test entry point (uvm_test) controlling configuration, factory overrides, and objections.',
      syntax: 'class my_test extends uvm_test;\n  `uvm_component_utils(my_test)\n  task run_phase(uvm_phase phase);\n    phase.raise_objection(this);\n    phase.phase_done.set_drain_time(this, 50ns);\n    seq.start(env.agent.sqr);\n    phase.drop_objection(this);\n  endtask\nendclass',
      snippet: 'class my_test extends uvm_test;\n  `uvm_component_utils(my_test)\n  my_env env;\n\n  function new(string name = "my_test", uvm_component parent = null);\n    super.new(name, parent);\n  endfunction\n\n  virtual task run_phase(uvm_phase phase);\n    phase.raise_objection(this);\n    `uvm_info("TEST", "UVM 1.2 Sanity Test Running", UVM_LOW)\n    #50ns;\n    phase.drop_objection(this);\n  endtask\nendclass\n'
    },
    {
      name: 'uvm_config_db #(T) & Factory',
      category: 'Configuration & Factory',
      base: 'UVM 1.2 Static Utility',
      summary: 'Type-safe hierarchical resource configuration (vif, active/passive mode, config objects) and factory type overrides.',
      syntax: 'uvm_config_db #(virtual apb_if)::set(null, "uvm_test_top.env.agent*", "vif", u_apb_if);\nuvm_config_db #(uvm_active_passive_enum)::set(this, "agent", "is_active", UVM_ACTIVE);\nset_type_override_by_type(base_item::get_type(), err_item::get_type());',
      snippet: 'uvm_config_db #(virtual apb_if)::set(null, "uvm_test_top.env.agent*", "vif", u_apb_if);\n'
    },
    {
      name: 'uvm_reg_block (RAL UVM 1.2)',
      category: 'Register Layer',
      base: 'extends uvm_object',
      summary: 'UVM 1.2 Register Abstraction Layer base classes (uvm_reg_block, uvm_reg, uvm_reg_field, uvm_reg_adapter).',
      syntax: 'class my_reg_block extends uvm_reg_block;\n  `uvm_object_utils(my_reg_block)\n  uvm_reg_map default_map;\n  virtual function void build();\n    default_map = create_map("default_map", 0, 4, UVM_LITTLE_ENDIAN);\n  endfunction\nendclass',
      snippet: 'class ctrl_reg extends uvm_reg;\n  `uvm_object_utils(ctrl_reg)\n  rand uvm_reg_field enable;\n  function new(string name = "ctrl_reg");\n    super.new(name, 32, UVM_NO_COVERAGE);\n  endfunction\nendclass\n'
    }
  ];

  const UVM12_KNOWN_IDENTIFIERS = new Set([
    'uvm_pkg', 'uvm_object', 'uvm_component', 'uvm_root', 'uvm_top', 'uvm_test', 'uvm_env',
    'uvm_agent', 'uvm_driver', 'uvm_monitor', 'uvm_sequencer', 'uvm_sequencer_base',
    'uvm_sequence', 'uvm_sequence_base', 'uvm_sequence_item', 'uvm_transaction',
    'uvm_scoreboard', 'uvm_subscriber', 'uvm_phase', 'uvm_objection', 'uvm_domain',
    'uvm_config_db', 'uvm_resource_db', 'uvm_factory', 'uvm_coreservice_t',
    'uvm_analysis_port', 'uvm_analysis_imp', 'uvm_analysis_export', 'uvm_tlm_analysis_fifo',
    'uvm_tlm_fifo', 'uvm_seq_item_pull_port', 'uvm_seq_item_pull_imp',
    'uvm_reg_block', 'uvm_reg', 'uvm_reg_field', 'uvm_reg_map', 'uvm_reg_adapter',
    'uvm_reg_predictor', 'uvm_reg_sequence', 'uvm_callback', 'uvm_callbacks', 'uvm_event',
    'uvm_printer', 'uvm_table_printer', 'uvm_packer', 'uvm_comparer', 'uvm_recorder',
    'uvm_report_object', 'uvm_report_handler', 'uvm_report_server',
    'uvm_active_passive_enum', 'UVM_ACTIVE', 'UVM_PASSIVE',
    'UVM_NONE', 'UVM_LOW', 'UVM_MEDIUM', 'UVM_HIGH', 'UVM_FULL', 'UVM_DEBUG',
    'UVM_ALL_ON', 'UVM_DEFAULT', 'UVM_HEX', 'UVM_DEC', 'UVM_BIN', 'UVM_BIN_OR_HEX',
    'UVM_NO_COVERAGE', 'UVM_CVR_ALL', 'UVM_LITTLE_ENDIAN', 'UVM_BIG_ENDIAN',
    'run_test', 'type_id', 'seq_item_port', 'seq_item_export', 'analysis_export',
    'build_phase', 'connect_phase', 'end_of_elaboration_phase', 'start_of_simulation_phase',
    'run_phase', 'extract_phase', 'check_phase', 'report_phase', 'final_phase',
    'uvm_info', 'uvm_warning', 'uvm_error', 'uvm_fatal',
    'uvm_component_utils', 'uvm_component_utils_begin', 'uvm_component_utils_end',
    'uvm_object_utils', 'uvm_object_utils_begin', 'uvm_object_utils_end',
    'uvm_field_int', 'uvm_field_enum', 'uvm_field_string', 'uvm_field_object',
    'uvm_do', 'uvm_do_with', 'uvm_do_on', 'uvm_create', 'uvm_send'
  ]);

  const PRESETS = {
    custom_blank: {
      id: 'custom_blank',
      mode: 'sv',
      label: 'Blank (design.sv + testbench.sv)',
      tbFiles: [
        {
          name: 'testbench.sv',
          content: `\`timescale 1ns/1ps
module testbench;
  logic a, b;
  logic y;

  design_dut dut (.a(a), .b(b), .y(y));

  initial begin
    $dumpfile("dump.vcd");
    $dumpvars(0, testbench);
    a = 0; b = 0;
    #10 a = 1; b = 0;
    #10 a = 0; b = 1;
    #10 a = 1; b = 1;
    #10 $display("a=%b b=%b y=%b", a, b, y);
    $finish;
  end
endmodule`
        }
      ],
      dutFiles: [
        {
          name: 'design.sv',
          content: `\`timescale 1ns/1ps
module design_dut (
  input  logic a,
  input  logic b,
  output logic y
);
  assign y = a ^ b;
endmodule`
        }
      ]
    },

    verilog_counter: {
      id: 'verilog_counter',
      mode: 'verilog',
      label: 'Verilog: Sync Counter',
      tbFiles: [
        {
          name: 'tb_counter.v',
          content: `\`timescale 1ns/1ps
module tb_counter;
  reg        clk;
  reg        rst_n;
  reg        en;
  wire [3:0] count;

  sync_counter dut (
    .clk   (clk),
    .rst_n (rst_n),
    .en    (en),
    .count (count)
  );

  initial clk = 1'b0;
  always #5 clk = ~clk;

  initial begin
    $dumpfile("dump.vcd");
    $dumpvars(0, tb_counter);
    rst_n = 1'b0;
    en    = 1'b0;
    #12 rst_n = 1'b1;
    #8  en    = 1'b1;
    #80 en    = 1'b0;
    #20 $display("FINAL COUNT=%0d at t=%0t", count, $time);
    $finish;
  end
endmodule`
        }
      ],
      dutFiles: [
        {
          name: 'sync_counter.v',
          content: `\`timescale 1ns/1ps
module sync_counter (
  input  wire       clk,
  input  wire       rst_n,
  input  wire       en,
  output reg  [3:0] count
);
  always @(posedge clk or negedge rst_n) begin
    if (!rst_n)
      count <= 4'd0;
    else if (en)
      count <= count + 4'd1;
  end
endmodule`
        }
      ]
    },

    sv_apb_basic: {
      id: 'sv_apb_basic',
      mode: 'sv',
      label: 'SV: APB Write/Read',
      tbFiles: [
        {
          name: 'tb_sv_apb.sv',
          content: `\`timescale 1ns/1ps
module tb_sv_apb;
  logic        pclk = 1'b0;
  logic        preset_n;
  logic [31:0] paddr;
  logic        psel;
  logic        penable;
  logic        pwrite;
  logic [31:0] pwdata;
  logic [31:0] prdata;
  logic        pready;
  logic        pslverr;

  always #5 pclk = ~pclk;

  apb_slave_rtl dut (
    .pclk(pclk), .preset_n(preset_n), .paddr(paddr),
    .psel(psel), .penable(penable), .pwrite(pwrite),
    .pwdata(pwdata), .prdata(prdata), .pready(pready), .pslverr(pslverr)
  );

  task automatic apb_write(input logic [31:0] addr, input logic [31:0] data);
    @(posedge pclk);
    psel <= 1'b1; penable <= 1'b0; pwrite <= 1'b1; paddr <= addr; pwdata <= data;
    @(posedge pclk);
    penable <= 1'b1;
    @(posedge pclk);
    psel <= 1'b0; penable <= 1'b0;
    $display("SV WRITE addr=0x%08h data=0x%08h", addr, data);
  endtask

  task automatic apb_read(input logic [31:0] addr);
    @(posedge pclk);
    psel <= 1'b1; penable <= 1'b0; pwrite <= 1'b0; paddr <= addr;
    @(posedge pclk);
    penable <= 1'b1;
    @(posedge pclk);
    #1;
    $display("SV READ  addr=0x%08h prdata=0x%08h", addr, prdata);
    psel <= 1'b0; penable <= 1'b0;
  endtask

  initial begin
    $dumpfile("dump.vcd");
    $dumpvars(0, tb_sv_apb);
    preset_n = 1'b0; psel = 0; penable = 0; pwrite = 0; paddr = 0; pwdata = 0;
    #20 preset_n = 1'b1;
    apb_write(32'h0000_0004, 32'hCAFE_BABE);
    apb_read(32'h0000_0004);
    apb_write(32'h0000_0008, 32'hDEAD_BEEF);
    apb_read(32'h0000_0008);
    #20 $finish;
  end
endmodule`
        }
      ],
      dutFiles: [
        {
          name: 'apb_slave_rtl.sv',
          content: `\`timescale 1ns/1ps
module apb_slave_rtl (
  input  logic        pclk,
  input  logic        preset_n,
  input  logic [31:0] paddr,
  input  logic        psel,
  input  logic        penable,
  input  logic        pwrite,
  input  logic [31:0] pwdata,
  output logic [31:0] prdata,
  output logic        pready,
  output logic        pslverr
);
  logic [31:0] regs [0:15];
  assign pready  = 1'b1;
  assign pslverr = (paddr[31:6] != '0);

  always_ff @(posedge pclk or negedge preset_n) begin
    if (!preset_n) begin
      prdata <= 32'h0;
    end else if (psel && penable && pready && !pslverr) begin
      if (pwrite) regs[paddr[5:2]] <= pwdata;
      else        prdata <= regs[paddr[5:2]];
    end
  end
endmodule`
        }
      ]
    },

    uvm12_apb: {
      id: 'uvm12_apb',
      mode: 'uvm12',
      label: 'UVM 1.2: AMBA APB',
      tbFiles: [
        {
          name: 'tb_top.sv',
          content: `\`timescale 1ns/1ps
// UVM 1.2 Top Testbench (Internal uvm_pkg v1.2 loaded automatically)
\`include "uvm_macros.svh"

module tb_top;
  import uvm_pkg::*;
  import apb_tb_pkg::*;

  logic pclk = 1'b0;
  logic preset_n;

  always #5 pclk = ~pclk;

  apb_if u_apb_if (.pclk(pclk), .preset_n(preset_n));

  apb_reg_slave dut (
    .pclk     (pclk),
    .preset_n (preset_n),
    .paddr    (u_apb_if.paddr),
    .psel     (u_apb_if.psel),
    .penable  (u_apb_if.penable),
    .pwrite   (u_apb_if.pwrite),
    .pwdata   (u_apb_if.pwdata),
    .prdata   (u_apb_if.prdata),
    .pready   (u_apb_if.pready),
    .pslverr  (u_apb_if.pslverr)
  );

  initial begin
    $dumpfile("dump.vcd");
    $dumpvars(0, tb_top);
    preset_n = 1'b0;
    #22 preset_n = 1'b1;
  end

  initial begin
    uvm_config_db #(virtual apb_if)::set(null, "uvm_test_top.env.agent*", "vif", u_apb_if);
    run_test("apb_sanity_rw_test");
  end
endmodule`
        },
        {
          name: 'apb_if.sv',
          content: `\`timescale 1ns/1ps
interface apb_if (input logic pclk, input logic preset_n);
  logic [31:0] paddr;
  logic        psel;
  logic        penable;
  logic        pwrite;
  logic [31:0] pwdata;
  logic [31:0] prdata;
  logic        pready;
  logic        pslverr;

  clocking drv_cb @(posedge pclk);
    default input #1step output #1ns;
    output paddr, psel, penable, pwrite, pwdata;
    input  prdata, pready, pslverr;
  endclocking

  clocking mon_cb @(posedge pclk);
    default input #1step output #1ns;
    input paddr, psel, penable, pwrite, pwdata, prdata, pready, pslverr;
  endclocking
endinterface`
        },
        {
          name: 'apb_tb_pkg.sv',
          content: `\`timescale 1ns/1ps
package apb_tb_pkg;
  import uvm_pkg::*;
  \`include "uvm_macros.svh"

  class apb_seq_item extends uvm_sequence_item;
    rand bit        write;
    rand bit [31:0] addr;
    rand bit [31:0] wdata;
         bit [31:0] rdata;
         bit        slverr;

    constraint c_aligned { addr[1:0] == 2'b00; addr < 32'h40; }

    \`uvm_object_utils_begin(apb_seq_item)
      \`uvm_field_int(write, UVM_ALL_ON)
      \`uvm_field_int(addr,  UVM_ALL_ON | UVM_HEX)
      \`uvm_field_int(wdata, UVM_ALL_ON | UVM_HEX)
    \`uvm_object_utils_end

    function new(string name = "apb_seq_item");
      super.new(name);
    endfunction
  endclass

  class apb_driver extends uvm_driver #(apb_seq_item);
    \`uvm_component_utils(apb_driver)
    virtual apb_if vif;

    function new(string name = "apb_driver", uvm_component parent = null);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      if (!uvm_config_db #(virtual apb_if)::get(this, "", "vif", vif))
        \`uvm_fatal("NOVIF", "Missing vif")
    endfunction

    virtual task run_phase(uvm_phase phase);
      apb_seq_item req;
      vif.psel    <= 1'b0;
      vif.penable <= 1'b0;
      vif.pwrite  <= 1'b0;
      vif.paddr   <= 32'h0;
      vif.pwdata  <= 32'h0;
      while (vif.preset_n !== 1'b1) @(posedge vif.pclk);
      forever begin
        seq_item_port.get_next_item(req);
        @(posedge vif.pclk);
        vif.psel    <= 1'b1;
        vif.penable <= 1'b0;
        vif.paddr   <= req.addr;
        vif.pwrite  <= req.write;
        vif.pwdata  <= req.wdata;
        @(posedge vif.pclk);
        vif.penable <= 1'b1;
        @(posedge vif.pclk);
        while (vif.pready !== 1'b1) @(posedge vif.pclk);
        #1;
        req.rdata  = vif.prdata;
        req.slverr = vif.pslverr;
        vif.psel    <= 1'b0;
        vif.penable <= 1'b0;
        \`uvm_info("APB_DRV", $sformatf("%s addr=0x%08h data=0x%08h", req.write ? "WR" : "RD", req.addr, req.write ? req.wdata : req.rdata), UVM_MEDIUM)
        seq_item_port.item_done();
      end
    endtask
  endclass

  class apb_monitor extends uvm_monitor;
    \`uvm_component_utils(apb_monitor)
    virtual apb_if vif;
    uvm_analysis_port #(apb_seq_item) ap;

    function new(string name = "apb_monitor", uvm_component parent = null);
      super.new(name, parent);
      ap = new("ap", this);
    endfunction
  endclass

  class apb_scoreboard extends uvm_scoreboard;
    \`uvm_component_utils(apb_scoreboard)
    uvm_analysis_imp #(apb_seq_item, apb_scoreboard) ap_imp;
    bit [31:0] ref_mem[bit[31:0]];

    function new(string name = "apb_scoreboard", uvm_component parent = null);
      super.new(name, parent);
      ap_imp = new("ap_imp", this);
    endfunction

    virtual function void write(apb_seq_item tr);
      if (tr.write) ref_mem[tr.addr] = tr.wdata;
      else if (tr.rdata !== ref_mem[tr.addr])
        \`uvm_error("APB_SCB", $sformatf("Mismatch @0x%08h", tr.addr))
    endfunction
  endclass

  class apb_agent extends uvm_agent;
    \`uvm_component_utils(apb_agent)
    apb_driver drv;
    uvm_sequencer #(apb_seq_item) sqr;
    apb_monitor mon;
    uvm_analysis_port #(apb_seq_item) ap;

    function new(string name = "apb_agent", uvm_component parent = null);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      mon = apb_monitor::type_id::create("mon", this);
      if (get_is_active() == UVM_ACTIVE) begin
        drv = apb_driver::type_id::create("drv", this);
        sqr = uvm_sequencer#(apb_seq_item)::type_id::create("sqr", this);
      end
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      ap = mon.ap;
      if (get_is_active() == UVM_ACTIVE)
        drv.seq_item_port.connect(sqr.seq_item_export);
    endfunction
  endclass

  class apb_env extends uvm_env;
    \`uvm_component_utils(apb_env)
    apb_agent      agent;
    apb_scoreboard scb;

    function new(string name = "apb_env", uvm_component parent = null);
      super.new(name, parent);
    endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      agent = apb_agent::type_id::create("agent", this);
      scb   = apb_scoreboard::type_id::create("scb", this);
    endfunction

    virtual function void connect_phase(uvm_phase phase);
      super.connect_phase(phase);
      agent.ap.connect(scb.ap_imp);
    endfunction
  endclass

  class apb_sanity_seq extends uvm_sequence #(apb_seq_item);
    \`uvm_object_utils(apb_sanity_seq)
    function new(string name = "apb_sanity_seq"); super.new(name); endfunction

    virtual task body();
      apb_seq_item req;
      \`uvm_info("APB_SEQ", "Executing basic APB write-readback sanity sequence", UVM_LOW)
      // Write 0xCAFE_BABE to addr 0x04
      req = apb_seq_item::type_id::create("req");
      req.write = 1'b1; req.addr = 32'h0000_0004; req.wdata = 32'hCAFE_BABE;
      start_item(req); finish_item(req);
      // Read back from addr 0x04
      req = apb_seq_item::type_id::create("req");
      req.write = 1'b0; req.addr = 32'h0000_0004;
      start_item(req); finish_item(req);
      \`uvm_info("APB_SEQ", $sformatf("Read back addr=0x%08h rdata=0x%08h", req.addr, req.rdata), UVM_LOW)
    endtask
  endclass

  class apb_sanity_rw_test extends uvm_test;
    \`uvm_component_utils(apb_sanity_rw_test)
    apb_env env;
    function new(string name = "apb_sanity_rw_test", uvm_component parent = null); super.new(name, parent); endfunction

    virtual function void build_phase(uvm_phase phase);
      super.build_phase(phase);
      env = apb_env::type_id::create("env", this);
    endfunction

    virtual task run_phase(uvm_phase phase);
      apb_sanity_seq seq;
      phase.raise_objection(this);
      phase.phase_done.set_drain_time(this, 50ns);
      seq = apb_sanity_seq::type_id::create("seq");
      seq.start(env.agent.sqr);
      phase.drop_objection(this);
    endtask
  endclass
endpackage`
        }
      ],
      dutFiles: [
        {
          name: 'apb_reg_slave.sv',
          content: `\`timescale 1ns/1ps
// Standard AMBA APB3/4 Register Slave Design Under Test (DUT)
module apb_reg_slave (
  input  logic        pclk,
  input  logic        preset_n,
  input  logic [31:0] paddr,
  input  logic        psel,
  input  logic        penable,
  input  logic        pwrite,
  input  logic [31:0] pwdata,
  output logic [31:0] prdata,
  output logic        pready,
  output logic        pslverr
);
  logic [31:0] reg_file [0:15];

  assign pready  = 1'b1;
  assign pslverr = (paddr >= 32'h0000_0040);

  always_ff @(posedge pclk or negedge preset_n) begin
    if (!preset_n) begin
      prdata <= 32'h0000_0000;
    end else if (psel && penable && pready) begin
      if (pslverr) begin
        prdata <= 32'hDEAD_FA11;
      end else if (pwrite) begin
        reg_file[paddr[5:2]] <= pwdata;
      end else begin
        prdata <= reg_file[paddr[5:2]];
      end
    end
  end
endmodule`
        }
      ]
    },

    vhdl_counter: {
      id: 'vhdl_counter',
      mode: 'vhdl',
      label: 'VHDL: 4-Bit Counter (GHDL)',
      tbFiles: [
        {
          name: 'testbench.vhd',
          content: `library ieee;
use ieee.std_logic_1164.all;

entity testbench is
end entity;

architecture sim of testbench is
  signal clk   : std_logic := '0';
  signal rst_n : std_logic := '0';
  signal count : std_logic_vector(3 downto 0);
begin
  clk <= not clk after 5 ns;

  dut: entity work.design_cnt
    port map (clk => clk, rst_n => rst_n, count => count);

  process
  begin
    rst_n <= '0';
    wait for 12 ns;
    rst_n <= '1';
    wait for 50 ns;
    report "VHDL Counter simulation completed";
    std.env.finish;
  end process;
end architecture;`
        }
      ],
      dutFiles: [
        {
          name: 'design.vhd',
          content: `library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity design_cnt is
  port (
    clk   : in  std_logic;
    rst_n : in  std_logic;
    count : out std_logic_vector(3 downto 0)
  );
end entity;

architecture rtl of design_cnt is
  signal r_cnt : unsigned(3 downto 0) := (others => '0');
begin
  process(clk, rst_n)
  begin
    if rst_n = '0' then
      r_cnt <= (others => '0');
    elsif rising_edge(clk) then
      r_cnt <= r_cnt + 1;
    end if;
  end process;
  count <= std_logic_vector(r_cnt);
end architecture;`
        }
      ]
    }
  };

  window.VWJ_UVM12_DB = {
    version: 'UVM 1.2 (Accellera Reference)',
    entries: UVM12_ENTRIES,
    knownIdentifiers: UVM12_KNOWN_IDENTIFIERS,
    presets: PRESETS
  };
})();
