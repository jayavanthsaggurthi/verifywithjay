// VerifyWithJay VeriLab - Internal UVM 1.2 Reference Library Package
`timescale 1ns/1ps
package uvm_pkg;

  typedef enum {
    UVM_NONE   = 0,
    UVM_LOW    = 100,
    UVM_MEDIUM = 200,
    UVM_HIGH   = 300,
    UVM_FULL   = 400,
    UVM_DEBUG  = 500
  } uvm_verbosity;

  typedef enum {
    UVM_PASSIVE = 0,
    UVM_ACTIVE  = 1
  } uvm_active_passive_enum;

  typedef enum {
    UVM_NO_COVERAGE = 0,
    UVM_CVR_ALL     = 1
  } uvm_coverage_model_e;

  typedef enum {
    UVM_LITTLE_ENDIAN = 0,
    UVM_BIG_ENDIAN    = 1
  } uvm_endianness_e;

  parameter int UVM_ALL_ON  = 1;
  parameter int UVM_DEFAULT = 1;
  parameter int UVM_HEX     = 2;
  parameter int UVM_DEC     = 4;
  parameter int UVM_BIN     = 8;

  class uvm_report_counts;
    static int infos = 0;
    static int warnings = 0;
    static int errors = 0;
    static int fatals = 0;
  endclass

  class uvm_object;
    string name;
    function new(string name = "uvm_object");
      this.name = name;
    endfunction
    virtual function string get_name(); return name; endfunction
    virtual function string get_full_name(); return name; endfunction
    virtual function string get_type_name(); return "uvm_object"; endfunction
    virtual function string convert2string(); return name; endfunction
  endclass

  typedef class uvm_component;

  class uvm_object_wrapper;
    virtual function uvm_component create_component(string name, uvm_component parent);
      return null;
    endfunction
    virtual function uvm_object create_object(string name);
      return null;
    endfunction
    virtual function string get_type_name();
      return "";
    endfunction
  endclass

  class uvm_factory;
    static uvm_object_wrapper comp_registry[string];
    static function void register_type(string tname, uvm_object_wrapper w);
      if (tname != "") comp_registry[tname] = w;
    endfunction
    static function uvm_component create_component_by_name(string requested_type_name, string name = "", uvm_component parent = null);
      if (comp_registry.exists(requested_type_name))
        return comp_registry[requested_type_name].create_component(name, parent);
      return null;
    endfunction
  endclass

  class uvm_transaction extends uvm_object;
    function new(string name = "uvm_transaction"); super.new(name); endfunction
  endclass

  class uvm_sequence_item extends uvm_transaction;
    function new(string name = "uvm_sequence_item"); super.new(name); endfunction
  endclass

  class uvm_phase;
    int objections = 0;
    time drain_time = 0;
    uvm_phase phase_done;

    function new();
      phase_done = this;
    endfunction

    function void raise_objection(uvm_object obj = null, string description = "", int count = 1);
      objections += count;
    endfunction

    function void drop_objection(uvm_object obj = null, string description = "", int count = 1);
      objections -= count;
    endfunction

    function void set_drain_time(uvm_object obj = null, time drain = 0);
      drain_time = drain;
    endfunction
  endclass

  virtual class uvm_component extends uvm_object;
    uvm_component parent;
    static uvm_component all_comps[$];

    function new(string name = "uvm_component", uvm_component parent = null);
      super.new(name);
      this.parent = parent;
      all_comps.push_back(this);
    endfunction

    virtual function string get_full_name();
      if (parent == null) return name;
      return {parent.get_full_name(), ".", name};
    endfunction

    virtual function void build_phase(uvm_phase phase); endfunction
    virtual function void connect_phase(uvm_phase phase); endfunction
    virtual function void end_of_elaboration_phase(uvm_phase phase); endfunction
    virtual task run_phase(uvm_phase phase); endtask
    virtual function void extract_phase(uvm_phase phase); endfunction
    virtual function void check_phase(uvm_phase phase); endfunction
    virtual function void report_phase(uvm_phase phase); endfunction
    virtual function void final_phase(uvm_phase phase); endfunction
  endclass

  class uvm_root extends uvm_component;
    static uvm_root inst;
    function new(); super.new("uvm_top", null); endfunction
    static function uvm_root get();
      if (inst == null) inst = new();
      return inst;
    endfunction
    function void print_topology();
      $display("UVM_INFO @ %0t: reporter [TOPOLOGY] Registered %0d components", $time, uvm_component::all_comps.size());
    endfunction
  endclass

  class uvm_object_registry #(type T = uvm_object, string Tname = "");
    static function T create(string name = "", uvm_component parent = null);
      T obj = new(name);
      return obj;
    endfunction
  endclass

  class uvm_component_registry #(type T = uvm_component, string Tname = "") extends uvm_object_wrapper;
    static uvm_component_registry #(T, Tname) me = get();

    static function uvm_component_registry #(T, Tname) get();
      if (me == null) begin
        me = new();
        uvm_factory::register_type(Tname, me);
      end
      return me;
    endfunction

    virtual function uvm_component create_component(string name, uvm_component parent);
      T obj = new(name, parent);
      return obj;
    endfunction

    virtual function string get_type_name();
      return Tname;
    endfunction

    static function T create(string name = "", uvm_component parent = null);
      T obj = new(name, parent);
      return obj;
    endfunction
  endclass

  class uvm_config_db #(type T = int);
    static T db_map[string];
    static function void set(uvm_component cntxt, string inst_name, string field_name, T value);
      db_map[field_name] = value;
    endfunction
    static function bit get(uvm_component cntxt, string inst_name, string field_name, inout T value);
      if (db_map.exists(field_name)) begin
        value = db_map[field_name];
        return 1'b1;
      end
      return 1'b0;
    endfunction
  endclass

  virtual class uvm_analysis_port_base #(type T = uvm_sequence_item);
    virtual function void write(T t); endfunction
  endclass

  class uvm_analysis_port #(type T = uvm_sequence_item);
    string name;
    uvm_analysis_port_base #(T) imps[$];
    function new(string name = "ap", uvm_component parent = null); this.name = name; endfunction
    function void connect(uvm_analysis_port_base #(T) imp);
      if (imp != null) imps.push_back(imp);
    endfunction
    virtual function void write(T t);
      foreach (imps[i]) imps[i].write(t);
    endfunction
  endclass

  class uvm_analysis_imp #(type T = uvm_sequence_item, type IMP = uvm_component) extends uvm_analysis_port_base #(T);
    string name;
    IMP m_imp;
    function new(string name = "ap_imp", IMP imp = null); this.name = name; this.m_imp = imp; endfunction
    virtual function void write(T t); if (m_imp != null) m_imp.write(t); endfunction
  endclass

  class uvm_seq_item_pull_export #(type REQ = uvm_sequence_item, type RSP = REQ);
    REQ req_q[$];
    bit item_done_flag = 0;
  endclass

  class uvm_seq_item_pull_port #(type REQ = uvm_sequence_item, type RSP = REQ);
    uvm_seq_item_pull_export #(REQ, RSP) m_export;
    function new(string name = "seq_item_port", uvm_component parent = null); endfunction
    function void connect(uvm_seq_item_pull_export #(REQ, RSP) exp); m_export = exp; endfunction
    task get_next_item(output REQ req);
      while (m_export == null || m_export.req_q.size() == 0) #1;
      req = m_export.req_q.pop_front();
    endtask
    function void item_done();
      if (m_export != null) m_export.item_done_flag = 1'b1;
    endfunction
  endclass

  class uvm_sequencer #(type REQ = uvm_sequence_item, type RSP = REQ) extends uvm_component;
    typedef uvm_component_registry #(uvm_sequencer #(REQ, RSP), "uvm_sequencer") type_id;
    uvm_seq_item_pull_export #(REQ, RSP) seq_item_export;
    function new(string name = "sqr", uvm_component parent = null);
      super.new(name, parent);
      seq_item_export = new();
    endfunction
  endclass

  class uvm_sequence_base extends uvm_object;
    function new(string name = "uvm_sequence_base"); super.new(name); endfunction
    virtual task body(); endtask
  endclass

  class uvm_sequence #(type REQ = uvm_sequence_item, type RSP = REQ) extends uvm_sequence_base;
    REQ req;
    uvm_sequencer #(REQ, RSP) m_sqr;
    function new(string name = "uvm_sequence"); super.new(name); endfunction
    task start(uvm_sequencer #(REQ, RSP) sqr);
      m_sqr = sqr;
      body();
    endtask
    task start_item(REQ item);
      while (m_sqr == null) #1;
      m_sqr.seq_item_export.item_done_flag = 1'b0;
      m_sqr.seq_item_export.req_q.push_back(item);
    endtask
    task finish_item(REQ item);
      while (m_sqr == null || m_sqr.seq_item_export.item_done_flag != 1'b1) #1;
    endtask
  endclass

  class uvm_driver #(type REQ = uvm_sequence_item, type RSP = REQ) extends uvm_component;
    typedef uvm_component_registry #(uvm_driver #(REQ, RSP), "uvm_driver") type_id;
    uvm_seq_item_pull_port #(REQ, RSP) seq_item_port;
    function new(string name = "drv", uvm_component parent = null);
      super.new(name, parent);
      seq_item_port = new("seq_item_port", this);
    endfunction
  endclass

  class uvm_monitor extends uvm_component;
    typedef uvm_component_registry #(uvm_monitor, "uvm_monitor") type_id;
    function new(string name = "mon", uvm_component parent = null); super.new(name, parent); endfunction
  endclass

  class uvm_scoreboard extends uvm_component;
    typedef uvm_component_registry #(uvm_scoreboard, "uvm_scoreboard") type_id;
    function new(string name = "scb", uvm_component parent = null); super.new(name, parent); endfunction
  endclass

  class uvm_subscriber #(type T = uvm_sequence_item) extends uvm_component;
    uvm_analysis_imp #(T, uvm_subscriber #(T)) analysis_export;
    function new(string name = "sub", uvm_component parent = null);
      super.new(name, parent);
      analysis_export = new("analysis_export", this);
    endfunction
    virtual function void write(T t); endfunction
  endclass

  class uvm_agent extends uvm_component;
    typedef uvm_component_registry #(uvm_agent, "uvm_agent") type_id;
    uvm_active_passive_enum is_active = UVM_ACTIVE;
    function new(string name = "agent", uvm_component parent = null); super.new(name, parent); endfunction
    virtual function uvm_active_passive_enum get_is_active(); return is_active; endfunction
  endclass

  class uvm_env extends uvm_component;
    typedef uvm_component_registry #(uvm_env, "uvm_env") type_id;
    function new(string name = "env", uvm_component parent = null); super.new(name, parent); endfunction
  endclass

  class uvm_test extends uvm_component;
    static uvm_test active_test;
    function new(string name = "uvm_test_top", uvm_component parent = null);
      super.new(name, parent);
      active_test = this;
    endfunction
  endclass

  function automatic string get_full_name();
    return "reporter";
  endfunction

  task automatic run_test(string test_name = "");
    uvm_phase phase = new();
    uvm_component root_test = null;
    if (test_name != "") begin
      root_test = uvm_factory::create_component_by_name(test_name, "uvm_test_top", null);
      if (root_test == null) begin
        $display("UVM_FATAL @ %0t: reporter [BDTST] Unknown test '%s' (not registered via `uvm_component_utils)", $time, test_name);
        $finish;
      end
    end
    $display("UVM_INFO @ %0t: reporter [RNTST] Running test %s (UVM-1.2 Verilator)", $time, test_name);
    for (int i = 0; i < uvm_component::all_comps.size(); i++)
      uvm_component::all_comps[i].build_phase(phase);
    // UVM connect_phase executes bottom-up so child port bindings exist before parent connects
    for (int i = uvm_component::all_comps.size() - 1; i >= 0; i--)
      uvm_component::all_comps[i].connect_phase(phase);
    for (int i = 0; i < uvm_component::all_comps.size(); i++)
      uvm_component::all_comps[i].end_of_elaboration_phase(phase);
    for (int i = 0; i < uvm_component::all_comps.size(); i++) begin
      automatic int idx = i;
      fork
        uvm_component::all_comps[idx].run_phase(phase);
      join_none
    end
    #1;
    while (phase.objections > 0) #1;
    /* verilator lint_off ZERODLY */
    if (phase.drain_time > 0) #(phase.drain_time);
    /* verilator lint_on ZERODLY */
    for (int i = 0; i < uvm_component::all_comps.size(); i++)
      uvm_component::all_comps[i].extract_phase(phase);
    for (int i = 0; i < uvm_component::all_comps.size(); i++)
      uvm_component::all_comps[i].check_phase(phase);
    for (int i = 0; i < uvm_component::all_comps.size(); i++)
      uvm_component::all_comps[i].report_phase(phase);
    for (int i = 0; i < uvm_component::all_comps.size(); i++)
      uvm_component::all_comps[i].final_phase(phase);
    $display("--- UVM Report Summary --- UVM_WARNING : %0d | UVM_ERROR : %0d | UVM_FATAL : %0d",
             uvm_report_counts::warnings, uvm_report_counts::errors, uvm_report_counts::fatals);
    $finish;
  endtask

endpackage
