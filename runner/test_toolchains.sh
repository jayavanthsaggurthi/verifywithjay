#!/usr/bin/env bash
set -euo pipefail

# VerifyWithJay VeriLab Toolchain Smoke Tests
# Validates:
#   1. Pure Verilog (4-bit counter + $dumpvars on Icarus Verilog)
#   2. SystemVerilog (class, interface, randomization, assertions on Verilator 5.x)
#   3. Full UVM 1.2 (uvm_test + uvm_env + uvm_config_db + run_test() on Verilator + /opt/eda_libs/uvm)

EDA_LIBS_DIR="${EDA_LIBS_DIR:-/opt/eda_libs}"
UVM_HOME="${UVM_HOME:-${EDA_LIBS_DIR}/uvm}"
UVM_SRC_DIR="${UVM_HOME}/src"
if [ ! -f "${UVM_SRC_DIR}/uvm_pkg.sv" ] && [ -f "${UVM_HOME}/uvm_pkg.sv" ]; then
  UVM_SRC_DIR="${UVM_HOME}"
fi

TMP_ROOT="$(mktemp -d /tmp/vwj-smoke-XXXXXX)"
trap 'rm -rf "${TMP_ROOT}"' EXIT

echo "=== Toolchain Versions ==="
iverilog -V | head -n 1
verilator --version
g++ --version | head -n 1
echo "UVM_SRC_DIR=${UVM_SRC_DIR}"

# ------------------------------------------------------------------------------
# 1. Pure Verilog Smoke Test (Icarus Verilog + VCD Waveform)
# ------------------------------------------------------------------------------
echo ""
echo "=== [1/3] Pure Verilog (iverilog + vvp) ==="
V_DIR="${TMP_ROOT}/verilog"
mkdir -p "${V_DIR}"

cat > "${V_DIR}/defs.vh" <<'EOF'
`define CNT_WIDTH 4
EOF

cat > "${V_DIR}/counter.v" <<'EOF'
`timescale 1ns/1ps
`include "defs.vh"
module counter (
  input  wire clk,
  input  wire rst_n,
  input  wire en,
  output reg  [`CNT_WIDTH-1:0] q
);
  always @(posedge clk or negedge rst_n) begin
    if (!rst_n)
      q <= {`CNT_WIDTH{1'b0}};
    else if (en)
      q <= q + 1'b1;
  end
endmodule
EOF

cat > "${V_DIR}/tb_counter.v" <<'EOF'
`timescale 1ns/1ps
module tb_counter;
  reg clk = 0;
  reg rst_n = 0;
  reg en = 0;
  wire [3:0] q;

  counter dut (.clk(clk), .rst_n(rst_n), .en(en), .q(q));

  always #5 clk = ~clk;

  initial begin
    $dumpfile("wave.vcd");
    $dumpvars(0, tb_counter);
    #12 rst_n = 1;
    en = 1;
    repeat (5) @(posedge clk);
    #1;
    if (q !== 4'd5) begin
      $display("FAIL: expected q=5, got %0d", q);
      $fatal(1);
    end
    $display("PASS_VERILOG: counter q=%0d", q);
    $finish;
  end
endmodule
EOF

(
  cd "${V_DIR}"
  iverilog -g2005 -Wall -I "${V_DIR}" -o sim.vvp counter.v tb_counter.v
  vvp sim.vvp | tee run.log
  grep -q "PASS_VERILOG: counter q=5" run.log
  test -s wave.vcd
)

# ------------------------------------------------------------------------------
# 2. SystemVerilog Smoke Test (Verilator 5.x: Interface, Class, Rand, Assertions)
# ------------------------------------------------------------------------------
echo ""
echo "=== [2/3] SystemVerilog (Verilator 5.x --binary --timing --trace) ==="
SV_DIR="${TMP_ROOT}/sv"
mkdir -p "${SV_DIR}"

cat > "${SV_DIR}/bus_if.sv" <<'EOF'
interface bus_if(input logic clk);
  logic       valid;
  logic [7:0] data;
endinterface
EOF

cat > "${SV_DIR}/tb_sv.sv" <<'EOF'
`timescale 1ns/1ps
class Packet;
  rand bit [7:0] payload;
  constraint c_range { payload inside {[8'h10:8'hEF]}; }
endclass

module tb_sv;
  logic clk = 0;
  always #5 clk = ~clk;

  bus_if vif(clk);
  Packet pkt;

  always @(posedge clk) begin
    if (vif.valid) begin
      assert (vif.data >= 8'h10 && vif.data <= 8'hEF)
        else $error("Assertion failed for data=0x%0h", vif.data);
    end
  end

  initial begin
    $dumpfile("wave.vcd");
    $dumpvars(0, tb_sv);
    vif.valid = 0;
    vif.data = 0;
    pkt = new();
    repeat (4) begin
      @(negedge clk);
      if (!pkt.randomize()) $fatal(1, "Randomize failed");
      vif.valid = 1;
      vif.data = pkt.payload;
      @(posedge clk);
    end
    $display("PASS_SV: randomized data=0x%0h", vif.data);
    $finish;
  end
endmodule
EOF

(
  cd "${SV_DIR}"
  verilator --binary --timing --trace --threads 1 -j 0 -CFLAGS "-O0 -g0 -pipe" -Wno-fatal -Wno-WIDTHEXPAND -Wno-WIDTHTRUNC \
    -Wno-DECLFILENAME +incdir+"${SV_DIR}" -Mdir obj_sv -o sim --top-module tb_sv \
    bus_if.sv tb_sv.sv
  ./obj_sv/sim | tee run.log
  grep -q "PASS_SV:" run.log
  test -s wave.vcd
)

# ------------------------------------------------------------------------------
# 3. Full UVM 1.2 Smoke Test (Verilator 5.x + /opt/eda_libs/uvm)
# ------------------------------------------------------------------------------
echo ""
echo "=== [3/3] UVM 1.2 (Verilator 5.x + ${UVM_SRC_DIR}) ==="
UVM_DIR="${TMP_ROOT}/uvm"
mkdir -p "${UVM_DIR}"

cat > "${UVM_DIR}/tb_uvm.sv" <<'EOF'
`timescale 1ns/1ps
`include "uvm_macros.svh"
import uvm_pkg::*;

class smoke_env extends uvm_env;
  `uvm_component_utils(smoke_env)
  int cfg_val = 0;

  function new(string name = "smoke_env", uvm_component parent = null);
    super.new(name, parent);
  endfunction

  virtual function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    void'(uvm_config_db#(int)::get(this, "", "cfg_val", cfg_val));
  endfunction
endclass

class smoke_test extends uvm_test;
  `uvm_component_utils(smoke_test)
  smoke_env env;

  function new(string name = "smoke_test", uvm_component parent = null);
    super.new(name, parent);
  endfunction

  virtual function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    uvm_config_db#(int)::set(this, "env", "cfg_val", 42);
    env = smoke_env::type_id::create("env", this);
  endfunction

  virtual task run_phase(uvm_phase phase);
    phase.raise_objection(this);
    #10;
    `uvm_info("SMOKE_UVM", $sformatf("PASS_UVM: cfg_val=%0d", env.cfg_val), UVM_LOW)
    if (env.cfg_val != 42) begin
      `uvm_error("SMOKE_UVM", "Config DB value mismatch")
    end
    phase.drop_objection(this);
  endtask
endclass

module tb_uvm;
  initial begin
    run_test("smoke_test");
  end
endmodule
EOF

(
  cd "${UVM_DIR}"
  verilator --binary --timing --trace --threads 1 -j 0 -CFLAGS "-O0 -g0 -pipe" -Wno-fatal -Wno-WIDTHEXPAND -Wno-WIDTHTRUNC \
    -Wno-DECLFILENAME +define+UVM_NO_DPI +incdir+"${UVM_SRC_DIR}" +incdir+"${UVM_DIR}" \
    -Mdir obj_uvm -o sim --top-module tb_uvm \
    "${UVM_SRC_DIR}/uvm_pkg.sv" tb_uvm.sv
  ./obj_uvm/sim | tee run.log
  grep -q "UVM_INFO" run.log
  grep -q "PASS_UVM: cfg_val=42" run.log
)

echo ""
echo "ALL TOOLCHAIN SMOKE TESTS PASSED!"
