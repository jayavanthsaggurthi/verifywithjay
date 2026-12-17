`ifndef UVM_MACROS_SVH
`define UVM_MACROS_SVH

`define uvm_info(ID, MSG, VERBOSITY) \
  $display("UVM_INFO @ %0t: %s [%s] %s", $time, get_full_name(), ID, MSG);

`define uvm_warning(ID, MSG) \
  begin uvm_report_counts::warnings++; $display("UVM_WARNING @ %0t: %s [%s] %s", $time, get_full_name(), ID, MSG); end

`define uvm_error(ID, MSG) \
  begin uvm_report_counts::errors++; $display("UVM_ERROR @ %0t: %s [%s] %s", $time, get_full_name(), ID, MSG); end

`define uvm_fatal(ID, MSG) \
  begin uvm_report_counts::fatals++; $display("UVM_FATAL @ %0t: %s [%s] %s", $time, get_full_name(), ID, MSG); $finish; end

`define uvm_object_utils(T) \
  typedef uvm_object_registry#(T, `"T`") type_id; \
  virtual function string get_type_name(); return `"T`"; endfunction

`define uvm_object_utils_begin(T) \
  `uvm_object_utils(T)

`define uvm_object_utils_end

`define uvm_component_utils(T) \
  typedef uvm_component_registry#(T, `"T`") type_id; \
  virtual function string get_type_name(); return `"T`"; endfunction

`define uvm_component_utils_begin(T) \
  `uvm_component_utils(T)

`define uvm_component_utils_end

`define uvm_field_int(ARG, FLAG)
`define uvm_field_enum(T, ARG, FLAG)
`define uvm_field_string(ARG, FLAG)
`define uvm_field_object(ARG, FLAG)

`endif
