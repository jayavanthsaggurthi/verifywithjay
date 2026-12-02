/**
 * verifywithjay — Comprehensive Quiz Bank with Score Calculation
 * 20+ Questions per topic across all subjects.
 * Each correct answer awards 1 Mark. Tracks total score and displays final result.
 */

window.QUIZ_BANK = {
  /* ══════════════════════════════════════════════════════
     SUBJECT 1: DIGITAL ELECTRONICS (125 Questions: 20 Core + 105 Bank)
  ══════════════════════════════════════════════════════ */
  digital: {
      "title": "Digital Electronics",
      "topics": [
          {
              "id": "de_all",
              "title": "All Digital Electronics Questions (Core 20 + 105 Practice Bank)",
              "questions": [
                  {
                      "q": "What is the hexadecimal representation of the binary vector 1111_0101_1010_0011?",
                      "opts": [
                          "0xF5B3",
                          "0xE5A3",
                          "0xA3F5",
                          "0xF5A3"
                      ],
                      "ans": 3,
                      "exp": "1111 = F, 0101 = 5, 1010 = A, 0011 = 3. Combined in MSB to LSB order yields 0xF5A3.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "In an 8-bit signed 2's complement representation, what is the valid numerical integer range?",
                      "opts": [
                          "-256 to +255",
                          "0 to 255",
                          "-128 to +127",
                          "-127 to +128"
                      ],
                      "ans": 2,
                      "exp": "Range is -2^(N-1) to +2^(N-1) - 1. For 8 bits: -128 to +127.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the 4-bit Gray code equivalent for the binary value 1011?",
                      "opts": [
                          "1101",
                          "1111",
                          "1001",
                          "1110"
                      ],
                      "ans": 3,
                      "exp": "MSB is 1. Next bits: 1^0=1, 0^1=1, 1^1=0. Gray code is 1110.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "Why are Gray codes strictly required for write/read pointers in Asynchronous FIFO designs?",
                      "opts": [
                          "Gray codes run faster than binary adders",
                          "Gray codes consume 50% less static leakage power",
                          "Only one bit transitions between consecutive counts, preventing multi-bit CDC bus skew metastability",
                          "Binary counters cannot be synthesized"
                      ],
                      "ans": 2,
                      "exp": "Unit-distance code guarantees single-bit change at each step, preventing invalid intermediate states.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the decimal equivalent of the 2's complement 8-bit binary number 1111_1000?",
                      "opts": [
                          "-7",
                          "-120",
                          "+248",
                          "-8"
                      ],
                      "ans": 3,
                      "exp": "Since MSB is 1, invert bits (0000_0111) and add 1 -> 0000_1000 = 8. Hence value is -8.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "How is a static-1 hazard permanently prevented in combinational logic circuits?",
                      "opts": [
                          "By inserting an edge-triggered flip-flop",
                          "By using dynamic clock gating",
                          "By converting all NAND gates into NOR gates",
                          "By including redundant consensus prime implicants bridging adjacent K-map groupings"
                      ],
                      "ans": 3,
                      "exp": "Redundant consensus terms maintain continuous output coverage during input transitions.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "An 8:1 Multiplexer has how many selection control input lines?",
                      "opts": [
                          "8 select lines",
                          "4 select lines",
                          "3 select lines",
                          "2 select lines"
                      ],
                      "ans": 2,
                      "exp": "2^N to 1 multiplexer requires N select lines. 2^3 = 8, so 3 select lines.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "Can an ASIC hold time violation in fabricated silicon be resolved by decreasing clock frequency?",
                      "opts": [
                          "Yes, lowering frequency increases hold margin",
                          "No, hold time only applies to combinational gates",
                          "No, hold time checks depend purely on data path delay and clock skew, independent of clock period",
                          "Yes, because clock period T is in the hold equation"
                      ],
                      "ans": 2,
                      "exp": "Clock period T does not appear in the hold check equation.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the primary function of a 2-stage Flip-Flop synchronizer in CDC?",
                      "opts": [
                          "Allows sufficient settling time for metastable states to resolve to valid logic rails before driving downstream logic",
                          "Multiplies destination clock frequency",
                          "Converts parallel buses into serial streams",
                          "Filters power supply ripple"
                      ],
                      "ans": 0,
                      "exp": "Provides settling time for metastable voltages to resolve safely.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "How many state flip-flops are required to implement a 16-state FSM using One-Hot encoding versus Binary encoding?",
                      "opts": [
                          "8 flip-flops for One-Hot, 4 flip-flops for Binary",
                          "16 flip-flops for One-Hot, 8 flip-flops for Binary",
                          "16 flip-flops for One-Hot, 4 flip-flops for Binary",
                          "4 flip-flops for One-Hot, 16 flip-flops for Binary"
                      ],
                      "ans": 2,
                      "exp": "One-Hot requires 1 FF per state (16). Binary uses ceil(log2(16)) = 4 FFs.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "In an Integrated Clock Gating (ICG) cell, which element controls the clock enable to prevent runt pulses?",
                      "opts": [
                          "A non-inverting delay buffer",
                          "A positive-edge D flip-flop",
                          "A Schmitt trigger",
                          "A negative-edge sensitive latch"
                      ],
                      "ans": 3,
                      "exp": "Negative latch holds enable stable while clock is high.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the boolean absorption law: A + AB?",
                      "opts": [
                          "AB",
                          "A + B",
                          "B",
                          "A"
                      ],
                      "ans": 3,
                      "exp": "A + AB = A(1 + B) = A(1) = A.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "In CMOS logic, how many transistors are required to build a 2-input NAND gate?",
                      "opts": [
                          "8 transistors",
                          "2 transistors",
                          "4 transistors (2 PMOS parallel, 2 NMOS series)",
                          "6 transistors"
                      ],
                      "ans": 2,
                      "exp": "2 PMOS pull-up in parallel and 2 NMOS pull-down in series = 4 transistors.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the duty cycle of a clock that is high for 4ns and low for 6ns?",
                      "opts": [
                          "60%",
                          "66%",
                          "50%",
                          "40%"
                      ],
                      "ans": 3,
                      "exp": "Duty Cycle = (T_high / T_total) * 100 = (4 / 10) * 100 = 40%.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is positive clock skew between launch and capture flip-flops?",
                      "opts": [
                          "Capture clock arrives later than launch clock",
                          "Launch clock arrives later than capture clock",
                          "Both clocks arrive simultaneously",
                          "Clock period increases"
                      ],
                      "ans": 0,
                      "exp": "Positive skew means capture clock edge is delayed relative to launch clock.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the maximum frequency of a circuit if total propagation delay is 5ns, setup time is 1ns, and clock-to-Q is 2ns (zero skew)?",
                      "opts": [
                          "250 MHz",
                          "125 MHz (T_min = 8ns)",
                          "100 MHz",
                          "200 MHz"
                      ],
                      "ans": 1,
                      "exp": "T_min = T_cq + T_comb + T_setup = 2 + 5 + 1 = 8ns. f_max = 1 / 8ns = 125 MHz.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "Which flip-flop toggles its output when its single control input is high on clock edge?",
                      "opts": [
                          "D Flip-Flop",
                          "Master-Slave JK with J=0, K=0",
                          "SR Flip-Flop",
                          "T Flip-Flop"
                      ],
                      "ans": 3,
                      "exp": "T (Toggle) flip-flop inverts its output state on every clock edge when T=1.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "How many selection lines are required for a 1-to-16 Demultiplexer?",
                      "opts": [
                          "8 select lines",
                          "2 select lines",
                          "4 select lines",
                          "16 select lines"
                      ],
                      "ans": 2,
                      "exp": "1-to-2^N demux requires N select lines. 2^4 = 16 -> 4 select lines.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "In static timing analysis, what is setup slack?",
                      "opts": [
                          "Hold Margin minus Skew",
                          "Clock Period minus Clock Jitter",
                          "Data Arrival Time minus Data Required Time",
                          "Data Required Time minus Data Arrival Time"
                      ],
                      "ans": 3,
                      "exp": "Setup Slack = Required Time - Arrival Time. Positive slack indicates timing meets target.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the condition for arithmetic overflow in signed 2's complement addition?",
                      "opts": [
                          "Carry-in to MSB does not equal Carry-out from MSB",
                          "Carry-out is 1",
                          "Both operands are positive",
                          "Result is zero"
                      ],
                      "ans": 0,
                      "exp": "Overflow = C_in(MSB) ^ C_out(MSB).",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "[Q001] What is the decimal equivalent of the base-5 number $(4021.2)_5$?",
                      "tag": "Number Systems & Base Conversions",
                      "opts": [
                          "$521.4$",
                          "$411.4$",
                          "$511.4$",
                          "$511.2$"
                      ],
                      "ans": 2,
                      "exp": "$4\\times 5^3 + 0\\times 5^2 + 2\\times 5^1 + 1\\times 5^0 + 2\\times 5^{-1} = 500 + 0 + 10 + 1 + 0.4 = 511.4$."
                  },
                  {
                      "q": "[Q002] How many distinct Boolean functions of $n$ binary variables exist?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "$2^{2^n}$",
                          "$2^n$",
                          "$2^{n+1}$",
                          "$n^2$"
                      ],
                      "ans": 0,
                      "exp": "A truth table of $n$ variables has $2^n$ rows, and each row can independently output $0$ or $1$, giving $2^{2^n}$ distinct functions."
                  },
                  {
                      "q": "[Q003] What is the 10's complement of the 5-digit decimal number $03250$?",
                      "tag": "Number Systems & Complements",
                      "opts": [
                          "$96749$",
                          "$96740$",
                          "$96750$",
                          "$06750$"
                      ],
                      "ans": 2,
                      "exp": "$10^5 - 03250 = 100000 - 03250 = 96750$ (or 9's complement $96749 + 1$)."
                  },
                  {
                      "q": "[Q004] In signed 2's-complement representation using $n$ bits, what is the decimal range of representable numbers?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "$-2^{n-1}+1$ to $+2^{n-1}$",
                          "$-2^{n-1}$ to $+2^{n-1}-1$",
                          "$-(2^{n-1}-1)$ to $+(2^{n-1}-1)$",
                          "$-2^n$ to $+2^n-1$"
                      ],
                      "ans": 1,
                      "exp": "With $n$ bits in 2's complement, the MSB weight is $-2^{n-1}$, yielding $-2^{n-1}$ through $+(2^{n-1}-1)$ with a single zero."
                  },
                  {
                      "q": "[Q005] When subtracting two unsigned numbers $M - N$ in base $r$ using the $r$'s complement of $N$, what does the absence of an end carry indicate?",
                      "tag": "Number Systems & Complements",
                      "opts": [
                          "$M \\ge N$, and the result is taken directly as the sum",
                          "$M \\lt  N$, and $1$ must be added as an end-around carry",
                          "$M = N$, causing unsigned underflow to zero",
                          "$M \\lt  N$, and the result equals $-(r$'s complement of the sum$)$"
                      ],
                      "ans": 3,
                      "exp": "In $r$'s-complement subtraction $M + (r^n - N)$, no end carry occurs iff $M \\lt  N$; negating back via $-(r^n - S)$ recovers the negative difference."
                  },
                  {
                      "q": "[Q006] Using 8-bit signed 2's-complement arithmetic, what happens when adding $+70$ (<code class=\"de-code-chip\">01000110</code>) and $+80$ (<code class=\"de-code-chip\">01010000</code>)?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "The result wraps to $+150$ correctly in 8-bit 2's complement",
                          "Signed overflow occurs ($V=1$) because the carry into and out of the sign bit differ",
                          "No overflow occurs because $70 + 80 = 150 \\lt  255$",
                          "Signed overflow occurs only if carry-out $C_{out} = 1$"
                      ],
                      "ans": 1,
                      "exp": "$01000110 + 01010000 = 10010110_2$ ($-106$). $C_{n-1}=1$ into the sign bit while $C_n=0$ out of it, so $V = C_{n-1}\\oplus C_n = 1$."
                  },
                  {
                      "q": "[Q007] How is the decimal fraction $(0.6875)_{10}$ represented in binary?",
                      "tag": "Number Systems & Base Conversions",
                      "opts": [
                          "$(0.1101)_2$",
                          "$(0.1011)_2$",
                          "$(0.1110)_2$",
                          "$(0.1001)_2$"
                      ],
                      "ans": 1,
                      "exp": "$0.6875\\times 2 = 1.375$ (1), $0.375\\times 2 = 0.75$ (0), $0.75\\times 2 = 1.5$ (1), $0.5\\times 2 = 1.0$ (1) $\\Rightarrow (0.1011)_2$."
                  },
                  {
                      "q": "[Q008] Convert the hexadecimal number $(B65F)_{16}$ to its decimal value.",
                      "tag": "Number Systems & Base Conversions",
                      "opts": [
                          "$46,847$",
                          "$42,591$",
                          "$45,687$",
                          "$46,687$"
                      ],
                      "ans": 3,
                      "exp": "$11\\times 16^3 + 6\\times 16^2 + 5\\times 16^1 + 15 = 45056 + 1536 + 80 + 15 = 46,687$."
                  },
                  {
                      "q": "[Q009] What is the 1's complement of the binary number $1011000$?",
                      "tag": "Number Systems & Complements",
                      "opts": [
                          "$0100110$",
                          "$0101000$",
                          "$1011001$",
                          "$0100111$"
                      ],
                      "ans": 3,
                      "exp": "The 1's complement bitwise inverts every bit ($0\\leftrightarrow 1$): $1011000 \\rightarrow 0100111$."
                  },
                  {
                      "q": "[Q010] In unsigned 2's-complement subtraction $X - Y$ with $X = 1010100$ and $Y = 1000011$, what is the result?",
                      "tag": "Number Systems & Complements",
                      "opts": [
                          "$0010000$ after discarding the end carry",
                          "$0010001$ after discarding the end carry",
                          "$0010010$ after adding an end-around carry",
                          "$1101111$ (negative 2's complement)"
                      ],
                      "ans": 1,
                      "exp": "2's complement of $Y=1000011$ is $0111101$. $1010100 + 0111101 = 1\\,0010001$. Discarding end carry gives $0010001$ ($84 - 67 = 17$)."
                  },
                  {
                      "q": "[Q011] Which statement accurately compares signed-magnitude, signed 1's-complement, and signed 2's-complement representations?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "1's complement has a single zero, whereas 2's complement has two zeros",
                          "Signed-magnitude has one zero, while 1's and 2's complement both have $+0$ and $-0$",
                          "Signed-magnitude allows subtraction without comparing magnitudes first",
                          "Only signed 2's complement has a single representation for zero and allows direct addition without separate sign/magnitude logic"
                      ],
                      "ans": 3,
                      "exp": "Signed-magnitude and 1's complement both suffer from two zeros (<code class=\"de-code-chip\">+0</code>, <code class=\"de-code-chip\">-0</code>); 2's complement has one unique zero (<code class=\"de-code-chip\">00...0</code>)."
                  },
                  {
                      "q": "[Q012] Why does signed arithmetic in digital computers predominantly use 2's-complement representation?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "Both addition and subtraction of signed and unsigned numbers can be performed by a single common adder circuit",
                          "It allows higher maximum clock frequency by removing the carry chain",
                          "It eliminates the possibility of arithmetic overflow for all operand pairs",
                          "Negation requires zero gate delay"
                      ],
                      "ans": 0,
                      "exp": "2's complement requires no sign-comparison or end-around-carry correction, enabling one adder datapath for signed and unsigned math."
                  },
                  {
                      "q": "[Q013] What base $r$ satisfies the equation $14 / 2 = 5$?",
                      "tag": "Number Systems & Base Conversions",
                      "opts": [
                          "Base $5$",
                          "Base $6$",
                          "Base $8$",
                          "Base $10$"
                      ],
                      "ans": 1,
                      "exp": "Converting $(14)_r / (2)_r = (5)_r$ to decimal gives $(r + 4) / 2 = 5 \\Rightarrow r + 4 = 10 \\Rightarrow r = 6$."
                  },
                  {
                      "q": "[Q014] What is the exact value of $1M$ (one mega) in digital memory capacity terms?",
                      "tag": "Digital Systems & Memory Units",
                      "opts": [
                          "$2^{24} = 16,777,216$",
                          "$10^6 = 1,000,000$",
                          "$2^{16} = 65,536$",
                          "$2^{20} = 1,048,576$"
                      ],
                      "ans": 3,
                      "exp": "In binary-addressed memory terminology, $1K = 2^{10}$ and $1M = 2^{20} = 1,048,576$."
                  },
                  {
                      "q": "[Q015] In signed 2's-complement addition, when does an arithmetic overflow occur?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "Only during unsigned subtraction when $M \\lt  N$",
                          "Whenever the carry-out $C_{out} = 1$",
                          "Whenever adding a positive number and a negative number yields zero",
                          "When adding two positive numbers yields a negative sum or two negative numbers yields a positive sum"
                      ],
                      "ans": 3,
                      "exp": "Overflow cannot happen when operands have opposite signs; it occurs strictly when same-sign addition flips the MSB sign bit."
                  },
                  {
                      "q": "[Q016] How is the decimal number $185$ represented in 4-bit-per-digit Binary-Coded Decimal (BCD)?",
                      "tag": "Binary Codes",
                      "opts": [
                          "$0001\\ 1000\\ 0101$",
                          "$1011\\ 1001$",
                          "$0001\\ 1001\\ 0101$",
                          "$0100\\ 1011\\ 1000$"
                      ],
                      "ans": 0,
                      "exp": "Each decimal digit encodes independently in 8421 BCD: $1 \\rightarrow 0001$, $8 \\rightarrow 1000$, $5 \\rightarrow 0101$."
                  },
                  {
                      "q": "[Q017] When adding two BCD digits in binary produces a sum greater than $1001$ (or a carry $K=1$), what correction must be added to get a valid BCD digit?",
                      "tag": "Binary Codes",
                      "opts": [
                          "Add $1010$ (decimal $10$)",
                          "Subtract $0110$ (decimal $6$)",
                          "Add $0110$ (decimal $6$)",
                          "Add $0011$ (decimal $3$)"
                      ],
                      "ans": 2,
                      "exp": "Binary 4-bit wrap is modulo 16 while BCD is modulo 10; adding $16 - 10 = 6$ (<code class=\"de-code-chip\">0110</code>) skips the 6 invalid states (<code class=\"de-code-chip\">1010</code>–<code class=\"de-code-chip\">1111</code>)."
                  },
                  {
                      "q": "[Q018] Why is the Gray code advantageous over straight binary in applications such as shaft position encoders?",
                      "tag": "Binary Codes",
                      "opts": [
                          "Gray codes use fewer bits than binary to represent $2^n$ positions",
                          "Only one bit changes between any two adjacent numbers, preventing transitional read errors",
                          "Gray codes are directly weighted in powers of $2$ for fast ALU addition",
                          "Each Gray word is always self-complementing for 9's complement math"
                      ],
                      "ans": 1,
                      "exp": "Unit-distance transition guarantees at most a single-bit uncertainty across sensor boundaries, avoiding multi-bit skew errors."
                  },
                  {
                      "q": "[Q019] What does it mean for a decimal code such as Excess-3 or 2421 to be self-complementing?",
                      "tag": "Binary Codes",
                      "opts": [
                          "The 9's complement of any decimal digit is obtained simply by inverting each bit (1's complement of the code)",
                          "Every valid code word contains an equal number of $1$s and $0$s",
                          "Adjacent digits always differ by a single bit",
                          "No invalid bit patterns exist among all $16$ four-bit combinations"
                      ],
                      "ans": 0,
                      "exp": "In a self-complementing code, $\\text{Code}(9 - d) = \\overline{\\text{Code}(d)}$, simplifying 9's complement decimal subtraction."
                  },
                  {
                      "q": "[Q020] How is each character in the Excess-3 code related to its corresponding 4-bit binary value?",
                      "tag": "Binary Codes",
                      "opts": [
                          "Each Excess-3 word equals the BCD digit minus $3$",
                          "Each Excess-3 word XORs the BCD bits with $0011_2$",
                          "Each Excess-3 word adds $6$ ($0110_2$) to 8421 BCD",
                          "Each Excess-3 code word is the 4-bit binary value of the decimal digit plus $3$ ($0011_2$)"
                      ],
                      "ans": 3,
                      "exp": "Excess-3 shifts decimal $d \\in [0,9]$ into $d + 3 \\in [3,12]$ (<code class=\"de-code-chip\">0011</code> through <code class=\"de-code-chip\">1100</code>)."
                  },
                  {
                      "q": "[Q021] How many bits are in the standard ASCII character code, and how many characters does it define?",
                      "tag": "Binary Codes",
                      "opts": [
                          "$7$ bits defining $128$ characters",
                          "$5$ bits defining $32$ characters",
                          "$8$ bits defining $256$ characters",
                          "$6$ bits defining $64$ characters"
                      ],
                      "ans": 0,
                      "exp": "Standard ASCII (American Standard Code for Information Interchange) uses 7 bits ($2^7 = 128$ characters: 94 printable + 34 control)."
                  },
                  {
                      "q": "[Q022] In the 8, 4, -2, -1 weighted decimal code, what decimal digit is represented by the bit pattern $0110$?",
                      "tag": "Binary Codes",
                      "opts": [
                          "$4$",
                          "$6$",
                          "$3$",
                          "$2$"
                      ],
                      "ans": 3,
                      "exp": "$0\\times 8 + 1\\times 4 + 1\\times(-2) + 0\\times(-1) = 4 - 2 = 2$."
                  },
                  {
                      "q": "[Q023] Which error condition can a single parity bit detect in a transmitted code word?",
                      "tag": "Binary Codes & Error Detection",
                      "opts": [
                          "All single- and double-bit errors",
                          "Only single-bit errors, leaving triple-bit errors undetected",
                          "Any odd number of bit errors ($1, 3, 5, \\dots$), while any even number of bit errors goes undetected",
                          "Any even number of bit errors, while odd counts go undetected"
                      ],
                      "ans": 2,
                      "exp": "A single parity bit flips overall parity on any odd count of flipped bits; an even number of flips leaves total parity unchanged."
                  },
                  {
                      "q": "[Q024] What is the BCD representation of the decimal sum $184 + 576$?",
                      "tag": "Binary Codes",
                      "opts": [
                          "$0110\\ 0101\\ 1010$",
                          "$0111\\ 0110\\ 0000$",
                          "$0111\\ 0101\\ 0000$",
                          "$1000\\ 0110\\ 0000$"
                      ],
                      "ans": 1,
                      "exp": "$184 + 576 = 760_{10}$. In 4-bit BCD per digit: $7=0111$, $6=0110$, $0=0000$."
                  },
                  {
                      "q": "[Q025] In a digital register holding <code class=\"de-code-chip\">1100001111001001</code>, why can the same stored bit pattern have different meanings?",
                      "tag": "Digital Storage & Registers",
                      "opts": [
                          "The meaning of a bit pattern depends on the coding convention or data type assigned to interpret the register",
                          "Digital registers physically flip stored bits depending on clock polarity",
                          "Registers store voltage levels that drift monotonically over time",
                          "Only signed integers can occupy 16-bit hardware registers"
                      ],
                      "ans": 0,
                      "exp": "Hardware registers store raw bit strings; whether <code class=\"de-code-chip\">1100001111001001</code> is unsigned binary, signed 2's complement, BCD, or two ASCII bytes depends on interpretation."
                  },
                  {
                      "q": "[Q026] Which distributive law holds in Boolean algebra but is NOT valid in ordinary real-number algebra?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "$x + 0 = x$",
                          "$x + yz = (x + y)(x + z)$",
                          "$(x + y) + z = x + (y + z)$",
                          "$x(y + z) = xy + xz$"
                      ],
                      "ans": 1,
                      "exp": "In Boolean algebra OR distributes over AND: $(x+y)(x+z) = x + xy + xz + yz = x(1+y+z) + yz = x + yz$, unlike ordinary arithmetic."
                  },
                  {
                      "q": "[Q027] How do you form the dual of a Boolean expression using the duality principle?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "Interchange AND and OR AND complement every literal (De Morgan's law)",
                          "Interchange AND and OR operators and replace $1$'s with $0$'s and $0$'s with $1$'s, leaving literals unchanged",
                          "Replace every variable $x$ with $x'$ and keep constants $0,1$ identical",
                          "Complement every literal while keeping AND and OR unchanged"
                      ],
                      "ans": 1,
                      "exp": "Duality swaps $(\\cdot \\leftrightarrow +)$ and $(1 \\leftrightarrow 0)$ only; complementing literals computes the algebraic inverse $F'$, not the dual."
                  },
                  {
                      "q": "[Q028] Which identity represents the Consensus theorem in Boolean algebra?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "$(x + y)' = x'y'$",
                          "$x + xy = x$",
                          "$x + x'y = x + y$",
                          "$xy + x'z + yz = xy + x'z$"
                      ],
                      "ans": 3,
                      "exp": "In $xy + x'z + yz$, the third product $yz = yz(x+x')$ is fully covered by $xy$ and $x'z$ for steady-state logic."
                  },
                  {
                      "q": "[Q029] What is the operator precedence order in Boolean algebra from highest to lowest?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "NOT ($'$), Parentheses, OR ($+$), AND ($\\cdot$)",
                          "Parentheses, NOT ($'$), AND ($\\cdot$), OR ($+$)",
                          "Parentheses, AND ($\\cdot$), OR ($+$), NOT ($'$)",
                          "OR ($+$), AND ($\\cdot$), NOT ($'$), Parentheses"
                      ],
                      "ans": 1,
                      "exp": "Standard Boolean evaluation evaluates parenthesized subexpressions first, then complements (NOT), then products (AND), then sums (OR)."
                  },
                  {
                      "q": "[Q030] What is the complement $F_1'$ of the Boolean function $F_1 = x'yz' + x'y'z$?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "$(x + y' + z)(x + y + z')$",
                          "$(x' + y + z')(x' + y' + z)$",
                          "$xy'z + xyz'$",
                          "$(x + y' + z') + (x + y + z)$"
                      ],
                      "ans": 0,
                      "exp": "Applying De Morgan's law flips AND/OR and complements every literal: $(x'yz' + x'y'z)' = (x + y' + z)(x + y + z')$."
                  },
                  {
                      "q": "[Q031] In a truth table for three variables $x, y, z$, which minterm corresponds to the binary assignment $x=1, y=0, z=1$?",
                      "tag": "Canonical & Standard Forms",
                      "opts": [
                          "$m_5 = xy'z$",
                          "$m_2 = x'yz'$",
                          "$m_5 = x'yz'$",
                          "$m_5 = x' + y + z'$"
                      ],
                      "ans": 0,
                      "exp": "$101_2 = 5$, and a minterm ANDs variables directly where $1 \\rightarrow$ unprimed and $0 \\rightarrow$ primed: $m_5 = xy'z$."
                  },
                  {
                      "q": "[Q032] In a truth table for three variables $x, y, z$, which maxterm corresponds to the binary assignment $x=1, y=0, z=1$?",
                      "tag": "Canonical & Standard Forms",
                      "opts": [
                          "$M_2 = x + y' + z$",
                          "$M_5 = x' + y + z'$",
                          "$M_5 = x + y' + z$",
                          "$M_5 = xy'z$"
                      ],
                      "ans": 1,
                      "exp": "In a maxterm $M_5$ (<code class=\"de-code-chip\">101</code>), literals that are $1$ are primed and $0$ are unprimed inside an OR sum so $M_5 = 0$ at $101$: $x' + y + z'$."
                  },
                  {
                      "q": "[Q033] If a three-variable Boolean function is $F(A,B,C) = \\Sigma(1, 4, 5, 6, 7)$, what is its product-of-maxterms canonical form?",
                      "tag": "Canonical & Standard Forms",
                      "opts": [
                          "$\\Pi(0, 1, 2, 3)$",
                          "$\\Sigma(0, 2, 3)$",
                          "$\\Pi(1, 4, 5, 6, 7)$",
                          "$\\Pi(0, 2, 3)$"
                      ],
                      "ans": 3,
                      "exp": "Maxterm indices are the missing minterm indices from $\\{0\\dots 7\\}$: $F = \\Sigma(1,4,5,6,7) = \\Pi(0,2,3)$."
                  },
                  {
                      "q": "[Q034] Simplify the Boolean expression $F_2 = x'y'z + x'yz + xy'$ to a minimum number of literals.",
                      "tag": "Boolean Simplification",
                      "opts": [
                          "$x'y' + xz$",
                          "$x'z + y'$",
                          "$x'z + xy'$",
                          "$z + xy'$"
                      ],
                      "ans": 2,
                      "exp": "Factoring $x'z$ from the first two terms: $x'z(y' + y) + xy' = x'z + xy'$."
                  },
                  {
                      "q": "[Q035] Which of the following Boolean expressions is in standard sum-of-products (SOP) form?",
                      "tag": "Canonical & Standard Forms",
                      "opts": [
                          "$(y' + x)(x' + y + z')$",
                          "$y' + x(y + y'z')$",
                          "$y' + xy + x'yz'$",
                          "$x(y' + z) + x'yz'$"
                      ],
                      "ans": 2,
                      "exp": "Standard SOP is an OR sum of product (AND) terms where terms need not contain every variable: $y' + xy + x'yz'$."
                  },
                  {
                      "q": "[Q036] Which of the following is a valid real number literal in Verilog HDL according to standard syntax rules?",
                      "tag": "Verilog HDL Basics",
                      "opts": [
                          "$12.$ (trailing decimal point with no fractional digit)",
                          "$.5\\text{e}2$ (missing leading digit before decimal point)",
                          "$29\\text{E}$ (missing exponent digits)",
                          "$236.123\\_763\\text{e-}12$"
                      ],
                      "ans": 3,
                      "exp": "IEEE 1364 real literals allow underscores within digits (<code class=\"de-code-chip\">123_763</code>), require digits around <code class=\"de-code-chip\">.</code>, and support scientific exponent <code class=\"de-code-chip\">e-12</code>."
                  },
                  {
                      "q": "[Q037] How does a continuous assignment (<code class=\"de-code-chip\">assign</code>) behave in a hardware description model?",
                      "tag": "Verilog HDL Basics",
                      "opts": [
                          "It drives a net continuously and re-evaluates whenever any right-hand-side operand changes",
                          "It drives a <code class=\"de-code-chip\">reg</code> variable procedurally in sequential order",
                          "It evaluates only on a positive clock edge inside a netlist",
                          "It executes strictly once at simulation time $t = 0$"
                      ],
                      "ans": 0,
                      "exp": "In Verilog, <code class=\"de-code-chip\">assign</code> models combinational dataflow onto a <code class=\"de-code-chip\">wire</code>/net whenever any RHS signal changes."
                  },
                  {
                      "q": "[Q038] What are the four logic value levels in Verilog and digital simulation?",
                      "tag": "Digital Logic Levels",
                      "opts": [
                          "$0$, $1$, $L$ (weak low), and $H$ (weak high)",
                          "$0$, $1$, Don't-Care ($-$), and Clock ($\\uparrow$)",
                          "$0$, $1$, $x$ (unknown), and $z$ (high impedance)",
                          "$0$, $1$, $+V_{DD}$, and $-V_{SS}$"
                      ],
                      "ans": 2,
                      "exp": "IEEE 1364 defines the 4-state value set: logic <code class=\"de-code-chip\">0</code>, logic <code class=\"de-code-chip\">1</code>, unknown <code class=\"de-code-chip\">x</code>, and high-impedance/floating <code class=\"de-code-chip\">z</code>."
                  },
                  {
                      "q": "[Q039] In a gate-level primitive instantiation in Verilog, where must the output terminal be placed in the port list?",
                      "tag": "Verilog HDL Basics",
                      "opts": [
                          "Inside a separate <code class=\"de-code-chip\">assign</code> statement outside the primitive",
                          "First in the terminal list for logic gates (<code class=\"de-code-chip\">and</code>, <code class=\"de-code-chip\">or</code>, <code class=\"de-code-chip\">nand</code>, <code class=\"de-code-chip\">nor</code>, <code class=\"de-code-chip\">xor</code>, <code class=\"de-code-chip\">xnor</code>, <code class=\"de-code-chip\">buf</code>, <code class=\"de-code-chip\">not</code>)",
                          "Last in the terminal list after all scalar inputs",
                          "Either first or last using named port mapping <code class=\"de-code-chip\">.out()</code>"
                      ],
                      "ans": 1,
                      "exp": "Built-in multi-input Verilog gate primitives always take the output terminal first followed by all input terminals by positional order."
                  },
                  {
                      "q": "[Q040] Why are NAND and NOR gates widely preferred over AND and OR gates in integrated circuit design?",
                      "tag": "Logic Gates",
                      "opts": [
                          "Standard CMOS logic cannot implement an AND function even by cascading stages",
                          "AND and OR gates cannot drive capacitive loads above 1 pF in CMOS",
                          "NAND and NOR gates consume zero dynamic switching power",
                          "They are easier to construct with transistor circuits and are universal gates capable of implementing any Boolean function"
                      ],
                      "ans": 3,
                      "exp": "In CMOS, inverting gates (NAND/NOR) require only 4 transistors instead of 6 (for non-inverting AND/OR), making them faster, smaller, and universal."
                  },
                  {
                      "q": "[Q041] In a Karnaugh map, why are adjacent rows and columns ordered in a Gray-code sequence (<code class=\"de-code-chip\">00, 01, 11, 10</code>) instead of straight binary (<code class=\"de-code-chip\">00, 01, 10, 11</code>)?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "To convert every sum-of-products term directly into a parity bit",
                          "So that decimal minterm numbers run sequentially top-to-bottom",
                          "So that physically adjacent cells differ by only one variable, allowing single-variable cancellation when grouped",
                          "To double the total number of cells needed per variable"
                      ],
                      "ans": 2,
                      "exp": "Gray ordering gives a Hamming distance of 1 between geometrically adjacent cells, applying $X + X' = 1$ visually."
                  },
                  {
                      "q": "[Q042] How many adjacent squares can legally be combined into a single rectangular group in a K-map?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "Strictly squares aligned along main diagonals",
                          "Any multiple of $3$ or $4$",
                          "Any even number of squares ($2, 4, 6, 8, \\dots$)",
                          "Any power of $2$ ($1, 2, 4, 8,$ or $16$)"
                      ],
                      "ans": 3,
                      "exp": "Combining $2^k$ adjacent cells eliminates $k$ variables simultaneously; non-power-of-2 groups do not factor into single product terms."
                  },
                  {
                      "q": "[Q043] In a 4-variable K-map, which squares are adjacent to minterm $m_0$ (<code class=\"de-code-chip\">0000</code>)?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "$m_1$ (<code class=\"de-code-chip\">0001</code>), $m_2$ (<code class=\"de-code-chip\">0010</code>), $m_4$ (<code class=\"de-code-chip\">0100</code>), and $m_8$ (<code class=\"de-code-chip\">1000</code>)",
                          "$m_0$ (<code class=\"de-code-chip\">0000</code>) has only two adjacent cells in a flat grid",
                          "$m_1$ (<code class=\"de-code-chip\">0001</code>), $m_3$ (<code class=\"de-code-chip\">0011</code>), $m_4$ (<code class=\"de-code-chip\">0100</code>), and $m_{12}$ (<code class=\"de-code-chip\">1100</code>)",
                          "$m_1$ (<code class=\"de-code-chip\">0001</code>), $m_2$ (<code class=\"de-code-chip\">0010</code>), $m_5$ (<code class=\"de-code-chip\">0101</code>), and $m_8$ (<code class=\"de-code-chip\">1000</code>)"
                      ],
                      "ans": 0,
                      "exp": "Flipping 1 bit at a time from <code class=\"de-code-chip\">0000</code> gives <code class=\"de-code-chip\">0001</code> ($m_1$), <code class=\"de-code-chip\">0010</code> ($m_2$), <code class=\"de-code-chip\">0100</code> ($m_4$), and <code class=\"de-code-chip\">1000</code> ($m_8$) via K-map wrap-around."
                  },
                  {
                      "q": "[Q044] What is an essential prime implicant in K-map simplification?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "Any 1-cell minterm isolated with no neighbors",
                          "The largest rectangular group present anywhere on the K-map",
                          "A prime implicant that covers at least one minterm (<code class=\"de-code-chip\">1</code>) not covered by any other prime implicant",
                          "A prime implicant composed exclusively of don't-care (<code class=\"de-code-chip\">X</code>) cells"
                      ],
                      "ans": 2,
                      "exp": "Essential Prime Implicants (EPIs) must be included in every minimal SOP expression because at least one <code class=\"de-code-chip\">1</code> relies on them uniquely."
                  },
                  {
                      "q": "[Q045] How are don't-care (<code class=\"de-code-chip\">X</code>) conditions used during K-map minimization?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "<code class=\"de-code-chip\">X</code> cells can only be grouped with other <code class=\"de-code-chip\">X</code> cells, never with <code class=\"de-code-chip\">1</code>s",
                          "<code class=\"de-code-chip\">X</code> cells are strictly treated as <code class=\"de-code-chip\">1</code> for SOP and strictly as <code class=\"de-code-chip\">1</code> for POS",
                          "Treated as <code class=\"de-code-chip\">1</code> if they help form a larger valid group, or as <code class=\"de-code-chip\">0</code> if left ungrouped; they need not be covered on their own",
                          "Every <code class=\"de-code-chip\">X</code> cell must always be covered inside at least one prime implicant"
                      ],
                      "ans": 2,
                      "exp": "<code class=\"de-code-chip\">X</code> entries represent invalid/unused input combinations; absorbing them selectively enlarges valid groupings without adding extra terms."
                  },
                  {
                      "q": "[Q046] How do you obtain a simplified product-of-sums (POS) expression from a K-map?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "Group only the <code class=\"de-code-chip\">1</code>s and replace AND with OR directly without complementing literals",
                          "Invert every cell of the K-map and take the minimum SOP without applying De Morgan",
                          "Group diagonal pairs of <code class=\"de-code-chip\">0</code>s and sum them directly",
                          "Group the <code class=\"de-code-chip\">0</code>s to find the simplified SOP of $F'$, then complement the result using De Morgan's theorem"
                      ],
                      "ans": 3,
                      "exp": "Grouping <code class=\"de-code-chip\">0</code>s yields minimal SOP for $F'$; complementing $F'$ via De Morgan converts $(F')'$ directly into minimal POS for $F$."
                  },
                  {
                      "q": "[Q047] How many 2-input NAND gates are required to implement a 2-input XOR gate ($x \\oplus y = xy' + x'y$)?",
                      "tag": "Universal Gates",
                      "opts": [
                          "$4$",
                          "$2$",
                          "$5$",
                          "$3$"
                      ],
                      "ans": 0,
                      "exp": "The classic minimal 4-NAND XOR computes $g_1=\\overline{xy}$, $g_2=\\overline{x g_1}$, $g_3=\\overline{y g_1}$, and $Y=\\overline{g_2 g_3} = x\\oplus y$."
                  },
                  {
                      "q": "[Q048] How can a 2:1 multiplexer with data inputs $I_0, I_1$, select line $S$, and output $Y$ implement a 2-input AND gate $A \\cdot B$?",
                      "tag": "Multiplexers",
                      "opts": [
                          "Connect $S = A$, $I_0 = 1$, and $I_1 = B$",
                          "Connect $S = A$, $I_0 = B$, and $I_1 = 0$",
                          "Connect $S = B$, $I_0 = 1$, and $I_1 = A$",
                          "Connect $S = A$, $I_0 = 0$, and $I_1 = B$"
                      ],
                      "ans": 3,
                      "exp": "$Y = S' I_0 + S I_1 = A'\\cdot 0 + A \\cdot B = A\\cdot B$."
                  },
                  {
                      "q": "[Q049] How can a 2:1 multiplexer with data inputs $I_0, I_1$, select line $S$, and output $Y$ implement an inverter (NOT gate) for input $A$?",
                      "tag": "Multiplexers",
                      "opts": [
                          "Set $S = A$, $I_0 = 1$, and $I_1 = 0$",
                          "Set $S = 1$, $I_0 = A$, and $I_1 = 0$",
                          "Set $S = A$, $I_0 = 0$, and $I_1 = 1$",
                          "Set $S = A$, $I_0 = 0$, and $I_1 = A$"
                      ],
                      "ans": 0,
                      "exp": "$Y = A'\\cdot 1 + A\\cdot 0 = A'$."
                  },
                  {
                      "q": "[Q050] In a Half Adder with inputs $x$ and $y$, what are the Boolean expressions for Sum ($S$) and Carry ($C$)?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "$S = xy$ and $C = x \\oplus y$",
                          "$S = x \\oplus y$ and $C = xy$",
                          "$S = x \\odot y$ and $C = x + y$",
                          "$S = x \\oplus y$ and $C = x'y$"
                      ],
                      "ans": 1,
                      "exp": "Half Adder outputs modulo-2 sum $S = x \\oplus y$ and unsigned carry $C = x \\cdot y$."
                  },
                  {
                      "q": "[Q051] In a Full Adder with inputs $x, y, z$ (carry-in), what are the Boolean expressions for Sum ($S$) and Carry-out ($C$)?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "$S = x \\oplus y \\oplus z$ and $C = xy + xz + yz$",
                          "$S = x \\oplus y \\oplus z$ and $C = x'y + xz + yz$",
                          "$S = (x \\oplus y)z$ and $C = xyz$",
                          "$S = xy + xz + yz$ and $C = x \\oplus y \\oplus z$"
                      ],
                      "ans": 0,
                      "exp": "Full Adder computes odd parity $S = x \\oplus y \\oplus z$ and majority-of-3 carry $C = xy + xz + yz$."
                  },
                  {
                      "q": "[Q052] How is a Full Adder constructed from two Half Adders?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "Cascade two half adders and OR their two carry outputs together",
                          "Cascade two half adders and XOR their two sum outputs together",
                          "Connect two half adders in parallel with their sum bits shorted",
                          "Cascade two half adders and AND their two carry outputs together"
                      ],
                      "ans": 0,
                      "exp": "HA1 forms $S_1=x\\oplus y, C_1=xy$; HA2 adds $z$ giving $S=S_1\\oplus z$ and $C_2=S_1 z$; an OR gate gives $C_{out} = C_1 + C_2$."
                  },
                  {
                      "q": "[Q053] In a Half Subtractor computing $x - y$ (minuend $x$, subtrahend $y$), what are the expressions for Difference ($D$) and Borrow ($B$)?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "$D = x \\oplus y$ and $B = x'y$",
                          "$D = x \\odot y$ and $B = xy$",
                          "$D = x + y$ and $B = x'y$",
                          "$D = x \\oplus y$ and $B = xy'$"
                      ],
                      "ans": 0,
                      "exp": "Borrow occurs only when $x = 0$ and $y = 1$ ($B = x'y$), while difference is $D = x \\oplus y$."
                  },
                  {
                      "q": "[Q054] In a Full Subtractor with minuend $x$, subtrahend $y$, and borrow-in $z$, what is the Boolean expression for Borrow-out ($B_{out}$)?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "$B_{out} = xy + xz + yz$",
                          "$B_{out} = xy' + xz' + yz$",
                          "$B_{out} = x'y + x'z + yz$",
                          "$B_{out} = x'y' + x'z' + y'z'$"
                      ],
                      "ans": 2,
                      "exp": "Borrow-out is $1$ when $x - y - z \\lt  0$, i.e. $m(1,2,3,7)$, minimizing to $x'y + x'z + yz$."
                  },
                  {
                      "q": "[Q055] What is the main speed bottleneck of an $n$-bit Ripple Carry Adder?",
                      "tag": "Adders",
                      "opts": [
                          "XOR sum gates have higher leakage than AND carry gates",
                          "Overflow flag $V$ blocks lower bit propagation",
                          "Carries must ripple sequentially through $2n$ gate levels from LSB to MSB before upper sum bits settle",
                          "Each full adder requires a clock edge between stages"
                      ],
                      "ans": 2,
                      "exp": "Each stage requires $2$ gate delays ($G/P$ to $C_{out}$), yielding $O(n)$ critical path delay ($2n$ gate levels)."
                  },
                  {
                      "q": "[Q056] In a Carry Look-Ahead (CLA) adder, what are the definitions of Carry Generate ($G_i$) and Carry Propagate ($P_i$) for stage $i$?",
                      "tag": "Adders",
                      "opts": [
                          "$G_i = A_i + B_i$ and $P_i = A_i B_i$",
                          "$G_i = A_i \\oplus B_i$ and $P_i = A_i B_i$",
                          "$G_i = A_i' B_i$ and $P_i = A_i \\odot B_i$",
                          "$G_i = A_i B_i$ and $P_i = A_i \\oplus B_i$"
                      ],
                      "ans": 3,
                      "exp": "$G_i = A_i B_i$ generates a new carry unconditionally (<code class=\"de-code-chip\">1+1</code>); $P_i = A_i \\oplus B_i$ (or $A_i + B_i$) passes $C_i$ forward while also directly feeding $S_i = P_i \\oplus C_i$."
                  },
                  {
                      "q": "[Q057] In a 4-bit Binary Adder-Subtractor with mode input $M$ ($M=0$ for add, $M=1$ for subtract $A - B$), how is $B_i$ conditioned before entering the full adder?",
                      "tag": "Adder-Subtractor",
                      "opts": [
                          "Through an XNOR gate computing $B_i \\odot M$, with $C_0 = 0$",
                          "Through an XOR gate computing $B_i \\oplus M$, with initial carry-in $C_0 = M$",
                          "Through a 2:1 MUX selecting $B_i$ or $0$, with $C_0 = 1$",
                          "Through an AND gate computing $B_i \\cdot M$, with $C_0 = M'$"
                      ],
                      "ans": 1,
                      "exp": "When $M=1$, $B_i \\oplus 1 = B_i'$ forms the 1's complement and $C_0 = 1$ completes the 2's complement ($A + \\overline{B} + 1$)."
                  },
                  {
                      "q": "[Q058] In a 4-bit adder-subtractor, how is signed overflow ($V$) detected?",
                      "tag": "Adder-Subtractor",
                      "opts": [
                          "$V = C_0 \\oplus C_4$",
                          "$V = C_4$ (the final carry-out alone)",
                          "$V = C_3 \\oplus C_4$ (XOR of carry into and carry out of the MSB sign position)",
                          "$V = C_3 \\cdot C_4$"
                      ],
                      "ans": 2,
                      "exp": "Signed 2's-complement overflow is true iff the carry entering the MSB ($C_3$) differs from the carry leaving the MSB ($C_4$)."
                  },
                  {
                      "q": "[Q059] In a 2-bit magnitude comparator comparing $A = A_1 A_0$ and $B = B_1 B_0$, when is the equality output $(A = B)$ equal to $1$?",
                      "tag": "Comparators",
                      "opts": [
                          "$(A_1 \\odot B_1)(A_0 \\odot B_0)$, where $x_i = A_i' B_i' + A_i B_i$ is the XNOR of bit $i$",
                          "$(A_1 \\oplus B_1)(A_0 \\oplus B_0)$",
                          "$A_1 B_1 + A_0 B_0$",
                          "$(A_1 \\odot B_1) + (A_0 \\odot B_0)$"
                      ],
                      "ans": 0,
                      "exp": "$A = B$ holds only when every bit pair agrees simultaneously: bit 1 XNOR bit 1 AND bit 0 XNOR bit 0."
                  },
                  {
                      "q": "[Q060] How many AND gates and how many $K$-bit adders are required for a combinational binary multiplier of $J$ multiplier bits and $K$ multiplicand bits?",
                      "tag": "Multipliers",
                      "opts": [
                          "$J \\times K$ XOR gates and $(J + 1)$ adders",
                          "$2^{J+K}$ AND gates and $K$ 1-bit adders",
                          "$J + K$ AND gates and $J$ $K$-bit adders",
                          "$J \\times K$ AND gates and $(J - 1)$ $K$-bit adders"
                      ],
                      "ans": 3,
                      "exp": "Each of the $J$ partial products computes $K$ ANDs ($J \\times K$ total), and summing $J$ partial-product rows uses $J - 1$ $K$-bit adders."
                  },
                  {
                      "q": "[Q061] How many data inputs, select lines, and outputs does a 4:1 multiplexer have?",
                      "tag": "Multiplexers",
                      "opts": [
                          "$2$ data inputs, $4$ select lines, and $2$ outputs",
                          "$4$ data inputs, $1$ select line, and $2$ outputs",
                          "$4$ data inputs, $4$ select lines, and $1$ output",
                          "$4$ data inputs, $2$ select lines, and $1$ output"
                      ],
                      "ans": 3,
                      "exp": "A $2^n:1$ MUX takes $2^n = 4$ data inputs, $n = 2$ binary select lines, and routes to $1$ output."
                  },
                  {
                      "q": "[Q062] What is the Boolean output equation of a 4:1 multiplexer with inputs $I_0, I_1, I_2, I_3$ and select lines $S_1, S_0$ ($S_1$ MSB)?",
                      "tag": "Multiplexers",
                      "opts": [
                          "$Y = (S_1 + S_0 + I_0)(S_1 + S_0' + I_1)$",
                          "$Y = S_1 S_0 I_0 + S_1 S_0' I_1 + S_1' S_0 I_2 + S_1' S_0' I_3$",
                          "$Y = I_0 I_1 I_2 I_3 + S_1 S_0$",
                          "$Y = S_1' S_0' I_0 + S_1' S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3$"
                      ],
                      "ans": 3,
                      "exp": "Each data line $I_k$ is gated by the minterm of $(S_1, S_0)$ matching binary index $k$ (<code class=\"de-code-chip\">00</code>, <code class=\"de-code-chip\">01</code>, <code class=\"de-code-chip\">10</code>, <code class=\"de-code-chip\">11</code>)."
                  },
                  {
                      "q": "[Q063] How can an 8:1 multiplexer be constructed using two 4:1 multiplexers?",
                      "tag": "Multiplexers",
                      "opts": [
                          "Connect $S_0$ to the enables and short both outputs directly",
                          "Feed the same two lower select bits to both 4:1 MUXes, use the MSB select bit to drive a final 2:1 MUX (or enable control)",
                          "Drive both 4:1 MUXes with $S_2, S_1$ and OR the outputs without an enable pin",
                          "Chain the output of MUX 1 into data input $I_0$ of MUX 2 with no 2:1 MUX"
                      ],
                      "ans": 1,
                      "exp": "Two 4:1 MUXes decode lower select bits ($S_1 S_0$) for inputs $0\\dots 3$ and $4\\dots 7$, while $S_2$ selects between their two outputs via a 2:1 MUX (or active-high/low enables + OR)."
                  },
                  {
                      "q": "[Q064] How does a 1:4 demultiplexer differ functionally from a 4:1 multiplexer?",
                      "tag": "Demultiplexers",
                      "opts": [
                          "A 1:4 demultiplexer always converts serial bits into binary Gray code",
                          "A 1:4 demultiplexer sums 4 data lines onto 1 shared bus",
                          "They have identical pin directions; only the enable polarity differs",
                          "A 1:4 demultiplexer routes a single data input to one of $4$ selected output lines, whereas a 4:1 MUX selects one of $4$ inputs for $1$ output"
                      ],
                      "ans": 3,
                      "exp": "MUX is many-to-one data selection; DMUX is the dual one-to-many data distribution."
                  },
                  {
                      "q": "[Q065] In a 1:4 demultiplexer with data input $D$ and select lines $S_1, S_0$, what is the expression for output $Y_2$ (selected when $S_1 S_0 = 10_2$)?",
                      "tag": "Demultiplexers",
                      "opts": [
                          "$Y_2 = S_1' S_0' D$",
                          "$Y_2 = S_1 S_0' D$",
                          "$Y_2 = S_1 S_0 D$",
                          "$Y_2 = S_1' S_0 D$"
                      ],
                      "ans": 1,
                      "exp": "Index $2 = 10_2$, so $S_1=1, S_0=0 \\Rightarrow Y_2 = S_1 S_0' D$."
                  },
                  {
                      "q": "[Q066] What is the primary limitation of a standard (non-priority) binary encoder such as a 4:2 or 8:3 encoder?",
                      "tag": "Encoders",
                      "opts": [
                          "It assumes only one input line is active (<code class=\"de-code-chip\">1</code>) at a time; multiple simultaneous <code class=\"de-code-chip\">1</code>s produce an ambiguous/corrupted output",
                          "It requires an extra Valid output bit even when only one input changes",
                          "It can decode only 3 variables even with 8 inputs",
                          "It requires external flip-flops to latch one-hot input vectors"
                      ],
                      "ans": 0,
                      "exp": "In a plain OR-gate encoder, e.g. $D_2=1, D_4=1$ produces $110_2=6$ instead of either $2$ or $4$, making it undefined for multi-bit assertions."
                  },
                  {
                      "q": "[Q067] In a 4-input priority encoder with inputs $D_3, D_2, D_1, D_0$ where $D_3$ has the highest priority, what is the output when $D_3=0, D_2=1, D_1=1, D_0=1$?",
                      "tag": "Encoders",
                      "opts": [
                          "$Y_1 Y_0 = 10_2$ and Valid $V = 0$",
                          "$Y_1 Y_0 = 00_2$ and Valid $V = 1$",
                          "$Y_1 Y_0 = 11_2$ and Valid $V = 1$",
                          "$Y_1 Y_0 = 10_2$ and Valid $V = 1$"
                      ],
                      "ans": 3,
                      "exp": "The highest asserted bit below $D_3=0$ is $D_2=1$, so the output encodes index $2 = 10_2$ with $V = 1$."
                  },
                  {
                      "q": "[Q068] Why does a priority encoder include a Valid output bit ($V$) in addition to the encoded output bits?",
                      "tag": "Encoders",
                      "opts": [
                          "Because all-<code class=\"de-code-chip\">0</code>s on the encoded outputs can mean either input $D_0$ is active or no input is active at all",
                          "To indicate signed 2's-complement overflow during addition",
                          "To drive the clock enable of downstream shift registers",
                          "To enable active-low tristate outputs when $D_3 = 1$"
                      ],
                      "ans": 0,
                      "exp": "$V = D_3 + D_2 + D_1 + D_0$ distinguishes active input $D_0=1$ (<code class=\"de-code-chip\">Y=00, V=1</code>) from idle all-zeros (<code class=\"de-code-chip\">Y=XX, V=0</code>)."
                  },
                  {
                      "q": "[Q069] In a 3-to-8 line decoder with active-high outputs $D_0$–$D_7$ and inputs $A_2, A_1, A_0$ ($A_2$ MSB), what are the states of the outputs when $A_2 A_1 A_0 = 101_2$?",
                      "tag": "Decoders",
                      "opts": [
                          "$D_5 = 1$ and all other outputs ($D_0$–$D_4, D_6, D_7$) equal $0$",
                          "$D_0$–$D_5 = 1$ (thermometer code)",
                          "$D_5 = 0$ and all other outputs equal $1$",
                          "$D_2 = 1$ and all other outputs equal $0$"
                      ],
                      "ans": 0,
                      "exp": "$101_2 = 5$, so the 3:8 active-high decoder raises only the minterm output $D_5 = 1$."
                  },
                  {
                      "q": "[Q070] How can two 3-to-8 decoders with enable inputs be combined to build a 4-to-16 decoder?",
                      "tag": "Decoders",
                      "opts": [
                          "Use a 4-bit adder ahead of two 2:4 decoders",
                          "Connect the 3 MSB inputs to both decoders and OR all 8 outputs pairwise",
                          "Cascade the outputs $D_0\\dots D_7$ of decoder 1 directly into the enable pins of decoder 2",
                          "Connect the 3 LSB inputs to both 3:8 decoders and use the MSB input (and its complement) to enable one decoder at a time"
                      ],
                      "ans": 3,
                      "exp": "The MSB ($A_3$) acts as chip-select ($A_3=0$ enables lower 0–7 decoder; $A_3=1$ enables upper 8–15 decoder)."
                  },
                  {
                      "q": "[Q071] How can any combinational Boolean function of $n$ variables be implemented using an $n$-to-$2^n$ decoder and external gates?",
                      "tag": "Decoders",
                      "opts": [
                          "Connect all $n$ variables solely to the enable input without external gates",
                          "Express the function in SOP form and XOR all decoder outputs",
                          "Express the function in sum-of-minterms form and OR together the decoder outputs corresponding to its minterms",
                          "AND together the decoder outputs corresponding to minterms"
                      ],
                      "ans": 2,
                      "exp": "An $n$-to-$2^n$ active-high decoder directly generates all $2^n$ minterms $m_i$; OR-gating the active minterms realizes any function."
                  },
                  {
                      "q": "[Q072] In a BCD-to-7-segment decoder with 4-bit BCD input $w, x, y, z$, how many input combinations are treated as don't-cares ($X$) on the K-maps?",
                      "tag": "Decoders",
                      "opts": [
                          "$4$ combinations (binary <code class=\"de-code-chip\">1100</code> through <code class=\"de-code-chip\">1111</code>)",
                          "$2$ combinations (binary <code class=\"de-code-chip\">1110</code> and <code class=\"de-code-chip\">1111</code>)",
                          "$10$ combinations (decimal $0$ through $9$)",
                          "$6$ combinations (binary <code class=\"de-code-chip\">1010</code> through <code class=\"de-code-chip\">1111</code>, decimal $10$–$15$)"
                      ],
                      "ans": 3,
                      "exp": "A 4-bit vector has $16$ states (<code class=\"de-code-chip\">0</code>–<code class=\"de-code-chip\">15</code>), whereas valid BCD spans $0$–$9$, leaving $16 - 10 = 6$ invalid don't-care states (<code class=\"de-code-chip\">1010</code>–<code class=\"de-code-chip\">1111</code>)."
                  },
                  {
                      "q": "[Q073] For a 3-bit message $(x, y, z)$, what Boolean function generates an even-parity bit $P$ (making total $1$s in $x, y, z, P$ even)?",
                      "tag": "Parity Circuits",
                      "opts": [
                          "$P = x + y + z$",
                          "$P = x \\oplus y \\oplus z$",
                          "$P = x y z$",
                          "$P = (x \\oplus y \\oplus z)'$"
                      ],
                      "ans": 1,
                      "exp": "If the message has an odd count of <code class=\"de-code-chip\">1</code>s, $x \\oplus y \\oplus z = 1$ sets $P=1$, making the 4-bit total even."
                  },
                  {
                      "q": "[Q074] In a 4-bit even-parity checker receiving $(x, y, z, P)$ with error output $C$ ($C=1$ indicates a parity error), what is $C$?",
                      "tag": "Parity Circuits",
                      "opts": [
                          "$C = (x \\oplus y \\oplus z \\oplus P)'$",
                          "$C = x y z P$",
                          "$C = (x \\oplus y) + (z \\oplus P)$",
                          "$C = x \\oplus y \\oplus z \\oplus P$"
                      ],
                      "ans": 3,
                      "exp": "For even-parity transmission without error, total <code class=\"de-code-chip\">1</code>s among $(x, y, z, P)$ is even ($\\text{XOR}=0$); an odd number of bit errors sets $C = 1$."
                  },
                  {
                      "q": "[Q075] Given a 4-bit binary number $B_3 B_2 B_1 B_0$ ($B_3$ MSB), how is each Gray code bit $G_3 G_2 G_1 G_0$ computed?",
                      "tag": "Code Converters",
                      "opts": [
                          "$G_0 = B_0$, $G_1 = B_1 \\oplus B_0$, $G_2 = B_2 \\oplus B_1$, $G_3 = B_3 \\oplus B_2$",
                          "$G_i = B_i \\odot B_{i+1}$ for all bits",
                          "$G_3 = B_3$, $G_2 = G_3 \\oplus B_2$, $G_1 = G_2 \\oplus B_1$, $G_0 = G_1 \\oplus B_0$",
                          "$G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$"
                      ],
                      "ans": 3,
                      "exp": "Binary-to-Gray retains the MSB ($G_3 = B_3$) and XORs each binary bit with the next higher binary bit in parallel ($O(1)$ gate depth)."
                  },
                  {
                      "q": "[Q076] Given a 4-bit Gray code $G_3 G_2 G_1 G_0$ ($G_3$ MSB), how is each binary bit $B_3 B_2 B_1 B_0$ computed?",
                      "tag": "Code Converters",
                      "opts": [
                          "$B_i = G_i'$ for all bits",
                          "$B_3 = G_3$, $B_2 = G_3 \\oplus G_2$, $B_1 = G_2 \\oplus G_1$, $B_0 = G_1 \\oplus G_0$",
                          "$B_3 = G_3$, $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$",
                          "$B_0 = G_0$, $B_1 = G_1 \\oplus B_0$, $B_2 = G_2 \\oplus B_1$, $B_3 = G_3 \\oplus B_2$"
                      ],
                      "ans": 2,
                      "exp": "Gray-to-Binary retains the MSB ($B_3 = G_3$) and XORs each already-decoded binary bit $B_{i+1}$ sequentially with $G_i$."
                  },
                  {
                      "q": "[Q077] Convert the 4-bit binary number $1011_2$ ($11_{10}$) to its 4-bit Gray code equivalent.",
                      "tag": "Code Converters",
                      "opts": [
                          "$1111$",
                          "$1101$",
                          "$1110$",
                          "$1001$"
                      ],
                      "ans": 2,
                      "exp": "$G_3=1$, $G_2=1\\oplus 0=1$, $G_1=0\\oplus 1=1$, $G_0=1\\oplus 1=0 \\Rightarrow 1110$."
                  },
                  {
                      "q": "[Q078] Convert the 4-bit Gray code $1101$ to its 4-bit binary equivalent.",
                      "tag": "Code Converters",
                      "opts": [
                          "$1110$",
                          "$1001$",
                          "$1000$",
                          "$1011$"
                      ],
                      "ans": 1,
                      "exp": "$B_3=1$, $B_2=1\\oplus 1=0$, $B_1=0\\oplus 0=0$, $B_0=0\\oplus 1=1 \\Rightarrow 1001$ ($9_{10}$)."
                  },
                  {
                      "q": "[Q079] In a BCD-to-Excess-3 code converter with BCD inputs $A, B, C, D$ ($A$ MSB) and Excess-3 outputs $w, x, y, z$ ($w$ MSB), what is the simplified equation for $z$?",
                      "tag": "Code Converters",
                      "opts": [
                          "$z = C' D'$",
                          "$z = D'$",
                          "$z = D$",
                          "$z = C \\oplus D$"
                      ],
                      "ans": 1,
                      "exp": "Excess-3 adds $3$ (odd, LSB $= 1$), so adding $+1$ to LSB $D$ simply inverts the LSB: $z = D'$."
                  },
                  {
                      "q": "[Q080] What is the fundamental structural difference between a combinational circuit and a sequential circuit?",
                      "tag": "Sequential Logic Basics",
                      "opts": [
                          "Combinational circuits always consume more clock power than sequential circuits",
                          "Sequential circuits cannot contain basic AND, OR, or NOT gates",
                          "A sequential circuit has storage elements and feedback so outputs depend on both present inputs and past state, whereas a combinational circuit depends only on present inputs",
                          "Combinational outputs depend on past clock edges via memory feedback"
                      ],
                      "ans": 2,
                      "exp": "Sequential circuits feed stored state $Q(t)$ back into next-state combinational logic, introducing time history."
                  },
                  {
                      "q": "[Q081] In a NOR-gate SR latch with inputs $S$ and $R$, what is the invalid/forbidden input condition?",
                      "tag": "Latches",
                      "opts": [
                          "$S = 1$ and $R = 0$, which resets the latch",
                          "$S = 0$ and $R = 0$, which forces $Q = Q' = 1$",
                          "$S = 1$ and $R = 1$, which forces both $Q = 0$ and $Q' = 0$",
                          "$S = 0$ and $R = 1$, which sets both outputs to $1$"
                      ],
                      "ans": 2,
                      "exp": "In cross-coupled NOR gates, $S=R=1$ forces both NOR outputs to <code class=\"de-code-chip\">0</code>, destroying complementarity ($Q = Q' = 0$) and causing a race if dropped simultaneously."
                  },
                  {
                      "q": "[Q082] In a NAND-gate $\\overline{S}\\overline{R}$ latch (active-low set/reset), what input combination holds the previous state?",
                      "tag": "Latches",
                      "opts": [
                          "$\\overline{S} = 0$ and $\\overline{R} = 1$",
                          "$\\overline{S} = 0$ and $\\overline{R} = 0$",
                          "$\\overline{S} = 1$ and $\\overline{R} = 1$",
                          "$\\overline{S} = 1$ and $\\overline{R} = 0$"
                      ],
                      "ans": 2,
                      "exp": "An active-low $\\overline{S}\\overline{R}$ NAND latch rests idle (Hold) at <code class=\"de-code-chip\">11</code>, sets on <code class=\"de-code-chip\">01</code>, resets on <code class=\"de-code-chip\">10</code>, and forbids <code class=\"de-code-chip\">00</code>."
                  },
                  {
                      "q": "[Q083] How does a gated D latch behave when its enable input $E$ is asserted ($E=1$) versus deasserted ($E=0$)?",
                      "tag": "Latches",
                      "opts": [
                          "When $E=1$, $Q$ toggles continuously at half the frequency",
                          "When $E=1$, $Q$ is transparent and tracks $D$; when $E=0$, $Q$ holds its last latched value regardless of $D$",
                          "When $E=0$, $Q$ is reset asynchronously to <code class=\"de-code-chip\">0</code>",
                          "It captures $D$ strictly on the rising edge of $E$ and ignores $D$ while $E=1$"
                      ],
                      "ans": 1,
                      "exp": "A D latch is level-sensitive: transparent across the entire active level ($E=1$) and frozen when disabled ($E=0$)."
                  },
                  {
                      "q": "[Q084] What is the characteristic equation ($Q(t+1)$) of a D flip-flop?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$Q(t+1) = D'$",
                          "$Q(t+1) = D$",
                          "$Q(t+1) = D + Q(t)$",
                          "$Q(t+1) = D \\oplus Q(t)$"
                      ],
                      "ans": 1,
                      "exp": "On every active clock edge, a D (Data/Delay) flip-flop loads the sampled input $D$ directly to $Q$: $Q(t+1) = D$."
                  },
                  {
                      "q": "[Q085] What is the characteristic equation ($Q(t+1)$) of a JK flip-flop?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$Q(t+1) = J' Q + K Q'$",
                          "$Q(t+1) = J Q' + K' Q$",
                          "$Q(t+1) = J Q + K' Q'$",
                          "$Q(t+1) = J + K' Q$"
                      ],
                      "ans": 1,
                      "exp": "K-map reduction of JK transitions gives $Q(t+1) = JQ' + K'Q$ ($J$ sets from $Q=0$; $K'=0 \\Rightarrow K=1$ resets from $Q=1$)."
                  },
                  {
                      "q": "[Q086] What is the characteristic equation ($Q(t+1)$) of a T (Toggle) flip-flop?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$Q(t+1) = T \\cdot Q'$",
                          "$Q(t+1) = T \\odot Q = TQ + T'Q'$",
                          "$Q(t+1) = T \\oplus Q = T'Q + TQ'$",
                          "$Q(t+1) = T + Q$"
                      ],
                      "ans": 2,
                      "exp": "When $T=0$, output holds $Q$; when $T=1$, output complements to $Q'$: $Q(t+1) = T \\oplus Q$."
                  },
                  {
                      "q": "[Q087] In the excitation table for a JK flip-flop, what values of $(J, K)$ cause a state transition from $Q(t) = 0$ to $Q(t+1) = 1$?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$J = 0$ and $K = X$",
                          "$J = 1$ and $K = X$ (don't care)",
                          "$J = X$ and $K = 1$",
                          "$J = 1$ and $K = 0$ only"
                      ],
                      "ans": 1,
                      "exp": "From $Q=0$, both Set ($J=1, K=0$) and Toggle ($J=1, K=1$) reach $Q(t+1)=1$, so $J=1, K=X$."
                  },
                  {
                      "q": "[Q088] In the excitation table for an SR flip-flop, what values of $(S, R)$ cause a transition from $Q(t) = 1$ to $Q(t+1) = 0$?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$S = 0$ and $R = X$",
                          "$S = 1$ and $R = 0$",
                          "$S = X$ and $R = 1$",
                          "$S = 0$ and $R = 1$"
                      ],
                      "ans": 3,
                      "exp": "Unlike JK (which can toggle on <code class=\"de-code-chip\">11</code>), $S=R=1$ is forbidden in SR, so resetting $1 \\rightarrow 0$ strictly requires $S=0, R=1$."
                  },
                  {
                      "q": "[Q089] What causes the race-around condition in a level-triggered JK flip-flop?",
                      "tag": "Race-Around Condition",
                      "opts": [
                          "$J = 1$ and $K = 1$ while the clock pulse remains at logic $1$ for a duration longer than the flip-flop propagation delay",
                          "Clock pulse width being shorter than propagation delay ($t_p \\lt  t_{pd}$)",
                          "$J$ and $K$ arriving synchronously with zero skew on a negative-edge FF",
                          "$J = 0$ and $K = 0$ while $CLK = 0$"
                      ],
                      "ans": 0,
                      "exp": "With $J=K=1$ and $t_{pw} \\gt  t_{pd}$, the inverted output feeds back before the clock drops, causing uncontrolled multiple toggles."
                  },
                  {
                      "q": "[Q090] How does a Master-Slave JK flip-flop prevent the race-around condition?",
                      "tag": "Race-Around Condition",
                      "opts": [
                          "It adds a $RC$ delay larger than $10\\times$ the clock period to slow down $Q$",
                          "It eliminates feedback between $Q$ and input gates altogether",
                          "It disables $J=K=1$ internally by treating <code class=\"de-code-chip\">11</code> as Hold",
                          "It uses two latches (master and slave) clocked with opposite polarity so the slave isolates the output while the master samples inputs"
                      ],
                      "ans": 3,
                      "exp": "Because master is transparent on $CLK=1$ while slave holds isolated (and updates $Q$ on $CLK=0$), feedback changes never circle back while master is open."
                  },
                  {
                      "q": "[Q091] When converting a JK flip-flop into a D flip-flop, what input equations are used for $J$ and $K$ in terms of $D$?",
                      "tag": "Flip-Flop Conversions",
                      "opts": [
                          "$J = D$ and $K = D$",
                          "$J = D'$ and $K = D$",
                          "$J = D$ and $K = D'$",
                          "$J = D \\oplus Q$ and $K = D$"
                      ],
                      "ans": 2,
                      "exp": "When $D=1$, $(J,K)=(1,0)$ sets $Q=1$; when $D=0$, $(J,K)=(0,1)$ resets $Q=0$. Thus $J=D, K=D'$."
                  },
                  {
                      "q": "[Q092] When converting a JK flip-flop into a T flip-flop, how are $J$ and $K$ connected to input $T$?",
                      "tag": "Flip-Flop Conversions",
                      "opts": [
                          "$J = 1$ and $K = T$",
                          "$J = T \\oplus Q$ and $K = T$",
                          "$J = T$ and $K = T$ (tied together to $T$)",
                          "$J = T$ and $K = T'$"
                      ],
                      "ans": 2,
                      "exp": "$T=0 \\Rightarrow J=K=0$ (Hold); $T=1 \\Rightarrow J=K=1$ (Toggle)."
                  },
                  {
                      "q": "[Q093] When converting a D flip-flop into a T flip-flop, what Boolean expression drives the $D$ input?",
                      "tag": "Flip-Flop Conversions",
                      "opts": [
                          "$D = T + Q'$",
                          "$D = T \\odot Q$",
                          "$D = T'$",
                          "$D = T \\oplus Q = T'Q + TQ'$"
                      ],
                      "ans": 3,
                      "exp": "Desired next state $Q(t+1) = T \\oplus Q$, and $D = Q(t+1)$ directly gives $D = T \\oplus Q$."
                  },
                  {
                      "q": "[Q094] When converting a T flip-flop into a D flip-flop, what Boolean expression drives the $T$ input?",
                      "tag": "Flip-Flop Conversions",
                      "opts": [
                          "$T = D \\oplus Q = D'Q + DQ'$",
                          "$T = D \\cdot Q'$",
                          "$T = D$",
                          "$T = D \\odot Q$"
                      ],
                      "ans": 0,
                      "exp": "A T flip-flop must toggle iff desired next state $D$ differs from present state $Q$: $T = D \\oplus Q$."
                  },
                  {
                      "q": "[Q095] What is the primary architectural difference between a Moore state machine and a Mealy state machine?",
                      "tag": "Finite State Machines",
                      "opts": [
                          "Moore machines always require fewer states than Mealy machines",
                          "Moore outputs depend only on the current state, whereas Mealy outputs depend on both the current state and present inputs",
                          "Moore outputs change asynchronously inside the clock cycle whenever inputs change",
                          "Mealy machines have no state flip-flops and are purely combinational"
                      ],
                      "ans": 1,
                      "exp": "Moore: $Z = g(Q)$ (synchronous outputs). Mealy: $Z = g(Q, X)$ (reacts immediately in the same cycle, often with fewer states)."
                  },
                  {
                      "q": "[Q096] Why are Mealy machine outputs sometimes more prone to glitches/timing issues than Moore machine outputs?",
                      "tag": "Finite State Machines",
                      "opts": [
                          "Because Mealy outputs depend only on $Q$, hiding input changes for 1 cycle",
                          "Because Mealy machines double the setup time of state flip-flops",
                          "Because Mealy machines cannot support one-hot state encoding",
                          "Because Mealy outputs are a combinational function of external inputs as well as state, so input transitions mid-cycle can pass directly to the output"
                      ],
                      "ans": 3,
                      "exp": "Direct combinational input-to-output paths in Mealy FSMs expose asynchronous/skewed input glitches straight to downstream interfaces."
                  },
                  {
                      "q": "[Q097] In a 4-bit Serial-In Serial-Out (SISO) shift register, how many clock pulses are required to shift a 4-bit word completely into the register and then shift all 4 bits out serially?",
                      "tag": "Shift Registers",
                      "opts": [
                          "$4$ clock pulses total to both load and empty all 4 bits",
                          "$4$ clock pulses to load the 4 bits and $4$ additional clock pulses to shift all $4$ bits out",
                          "$2$ clock pulses to load and $2$ to shift out",
                          "$1$ clock pulse to load and $4$ clock pulses to shift out"
                      ],
                      "ans": 1,
                      "exp": "First $4$ cycles populate the 4 flip-flops (with $b_0$ appearing at the serial output on edge 4, or $n$ load + $n$ unload cycles in full frame transfer)."
                  },
                  {
                      "q": "[Q098] How many distinct states does an $n$-bit Johnson (twisted-ring) counter cycle through?",
                      "tag": "Counters",
                      "opts": [
                          "$2^n - 1$ states",
                          "$n$ states",
                          "$2^n$ states",
                          "$2n$ states"
                      ],
                      "ans": 3,
                      "exp": "Feeding $\\overline{Q}_{n-1}$ back into $D_0$ walks $n$ ones through (<code class=\"de-code-chip\">0000</code> $\\rightarrow$ <code class=\"de-code-chip\">1111</code>) then $n$ zeros (<code class=\"de-code-chip\">1111</code> $\\rightarrow$ <code class=\"de-code-chip\">0000</code>), spanning $2n$ states."
                  },
                  {
                      "q": "[Q099] How many distinct states does an $n$-bit Ring counter have in its intended cycle?",
                      "tag": "Counters",
                      "opts": [
                          "$n - 1$ states",
                          "$n$ states",
                          "$2^n$ states",
                          "$2n$ states"
                      ],
                      "ans": 1,
                      "exp": "A single rotating <code class=\"de-code-chip\">1</code> (one-hot shift ring) visits exactly $n$ unique states before repeating."
                  },
                  {
                      "q": "[Q100] In a 4-bit asynchronous (ripple) up counter built from negative-edge-triggered flip-flops, what drives the clock input of flip-flop $i$ ($i \\gt  0$)?",
                      "tag": "Counters",
                      "opts": [
                          "An external Gray-code look-ahead decoder",
                          "An $i$-input combinational AND of all previous stages clocked by $CLK$",
                          "The global system clock wired equally to all flip-flops",
                          "The $Q$ (or $Q'$) output of the preceding flip-flop stage, causing carries/toggles to ripple stage by stage"
                      ],
                      "ans": 3,
                      "exp": "In a ripple counter, each bit transitions on the toggling output edge ($1\\rightarrow 0$ of $Q_{i-1}$ on negative-edge FFs) of the prior flip-flop."
                  },
                  {
                      "q": "[Q101] How many flip-flops are required to construct a decade (BCD) counter that counts from $0$ ($0000$) through $9$ ($1001$) and recycles to $0$?",
                      "tag": "Counters",
                      "opts": [
                          "$5$ flip-flops",
                          "$4$ flip-flops",
                          "$3$ flip-flops",
                          "$10$ flip-flops"
                      ],
                      "ans": 1,
                      "exp": "Representing $10$ states ($0\\dots 9$) requires $\\lceil \\log_2 10 \\rceil = 4$ flip-flops ($2^3 = 8 \\lt  10 \\le 16 = 2^4$)."
                  },
                  {
                      "q": "[Q102] How does a 2D coincident decoding scheme reduce decoder complexity in a memory array of $2^{10} = 1024$ words?",
                      "tag": "Memory & PLDs",
                      "opts": [
                          "It splits the 10-bit address into two 5-bit row and column decoders (32 rows × 32 columns) instead of one 10-to-1024 decoder",
                          "It eliminates row decoders and uses a single 1-to-1024 ring counter",
                          "It stores two bits per wire without any wordline drivers",
                          "It requires ten 1-to-2 decoders driving $1024$ 10-input AND gates"
                      ],
                      "ans": 0,
                      "exp": "Two $5\\text{-to-}32$ decoders use $2 \\times 32 = 64$ 5-input gates instead of $1024$ 10-input gates—dramatically saving area and fan-in."
                  },
                  {
                      "q": "[Q103] What error detection and correction capability does a Single-Error Correction, Double-Error Detection (SEC-DED) Hamming code provide?",
                      "tag": "Memory & PLDs",
                      "opts": [
                          "It corrects both single-bit and double-bit errors automatically",
                          "It detects single-bit errors only and cannot locate them",
                          "It corrects any burst error up to 8 bits using a single parity bit",
                          "It corrects any single-bit error and detects (without correcting) any double-bit error"
                      ],
                      "ans": 3,
                      "exp": "Adding an overall parity bit $P$ to Hamming SEC creates SEC-DED: $C\\neq 0, P=1$ fixes 1-bit errors; $C\\neq 0, P=0$ flags uncorrectable 2-bit errors."
                  },
                  {
                      "q": "[Q104] How do Programmable Logic Arrays (PLAs) differ from Programmable Array Logics (PALs)?",
                      "tag": "Memory & PLDs",
                      "opts": [
                          "A PAL has both programmable AND and OR arrays, whereas a PLA fixes the OR plane",
                          "A PLA has a programmable AND array and a programmable OR array, whereas a PAL has a programmable AND array and a fixed OR array",
                          "A PLA has fixed AND and programmable OR arrays (same as a ROM)",
                          "Neither a PLA nor a PAL supports shared product terms across outputs"
                      ],
                      "ans": 1,
                      "exp": "ROM = fixed AND + programmable OR; PAL = programmable AND + fixed OR; PLA = both AND and OR planes programmable."
                  },
                  {
                      "q": "[Q105] In a Read-Only Memory (ROM) with $k$ address inputs and $n$ data outputs, how many minterms (decoders/AND terms) are generated internally and what is the bit capacity of the ROM?",
                      "tag": "Memory & PLDs",
                      "opts": [
                          "It decodes $2^k$ words and stores $k \\times 2^n$ bits",
                          "It decodes $2^k$ words and stores $2^k \\times n$ bits",
                          "It decodes $2n$ words and stores $2^n \\times k$ bits",
                          "It decodes $k$ words and stores $k \\times n$ bits"
                      ],
                      "ans": 1,
                      "exp": "A $k$-input decoder inside a $2^k \\times n$ ROM generates all $2^k$ minterms (wordlines), each storing an $n$-bit word."
                  }
              ]
          },
          {
              "id": "de_core",
              "title": "Digital Electronics & Timing Analysis (Core 20)",
              "questions": [
                  {
                      "q": "What is the hexadecimal representation of the binary vector 1111_0101_1010_0011?",
                      "opts": [
                          "0xF5B3",
                          "0xE5A3",
                          "0xA3F5",
                          "0xF5A3"
                      ],
                      "ans": 3,
                      "exp": "1111 = F, 0101 = 5, 1010 = A, 0011 = 3. Combined in MSB to LSB order yields 0xF5A3.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "In an 8-bit signed 2's complement representation, what is the valid numerical integer range?",
                      "opts": [
                          "-256 to +255",
                          "0 to 255",
                          "-128 to +127",
                          "-127 to +128"
                      ],
                      "ans": 2,
                      "exp": "Range is -2^(N-1) to +2^(N-1) - 1. For 8 bits: -128 to +127.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the 4-bit Gray code equivalent for the binary value 1011?",
                      "opts": [
                          "1101",
                          "1111",
                          "1001",
                          "1110"
                      ],
                      "ans": 3,
                      "exp": "MSB is 1. Next bits: 1^0=1, 0^1=1, 1^1=0. Gray code is 1110.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "Why are Gray codes strictly required for write/read pointers in Asynchronous FIFO designs?",
                      "opts": [
                          "Gray codes run faster than binary adders",
                          "Gray codes consume 50% less static leakage power",
                          "Only one bit transitions between consecutive counts, preventing multi-bit CDC bus skew metastability",
                          "Binary counters cannot be synthesized"
                      ],
                      "ans": 2,
                      "exp": "Unit-distance code guarantees single-bit change at each step, preventing invalid intermediate states.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the decimal equivalent of the 2's complement 8-bit binary number 1111_1000?",
                      "opts": [
                          "-7",
                          "-120",
                          "+248",
                          "-8"
                      ],
                      "ans": 3,
                      "exp": "Since MSB is 1, invert bits (0000_0111) and add 1 -> 0000_1000 = 8. Hence value is -8.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "How is a static-1 hazard permanently prevented in combinational logic circuits?",
                      "opts": [
                          "By inserting an edge-triggered flip-flop",
                          "By using dynamic clock gating",
                          "By converting all NAND gates into NOR gates",
                          "By including redundant consensus prime implicants bridging adjacent K-map groupings"
                      ],
                      "ans": 3,
                      "exp": "Redundant consensus terms maintain continuous output coverage during input transitions.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "An 8:1 Multiplexer has how many selection control input lines?",
                      "opts": [
                          "8 select lines",
                          "4 select lines",
                          "3 select lines",
                          "2 select lines"
                      ],
                      "ans": 2,
                      "exp": "2^N to 1 multiplexer requires N select lines. 2^3 = 8, so 3 select lines.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "Can an ASIC hold time violation in fabricated silicon be resolved by decreasing clock frequency?",
                      "opts": [
                          "Yes, lowering frequency increases hold margin",
                          "No, hold time only applies to combinational gates",
                          "No, hold time checks depend purely on data path delay and clock skew, independent of clock period",
                          "Yes, because clock period T is in the hold equation"
                      ],
                      "ans": 2,
                      "exp": "Clock period T does not appear in the hold check equation.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the primary function of a 2-stage Flip-Flop synchronizer in CDC?",
                      "opts": [
                          "Allows sufficient settling time for metastable states to resolve to valid logic rails before driving downstream logic",
                          "Multiplies destination clock frequency",
                          "Converts parallel buses into serial streams",
                          "Filters power supply ripple"
                      ],
                      "ans": 0,
                      "exp": "Provides settling time for metastable voltages to resolve safely.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "How many state flip-flops are required to implement a 16-state FSM using One-Hot encoding versus Binary encoding?",
                      "opts": [
                          "8 flip-flops for One-Hot, 4 flip-flops for Binary",
                          "16 flip-flops for One-Hot, 8 flip-flops for Binary",
                          "16 flip-flops for One-Hot, 4 flip-flops for Binary",
                          "4 flip-flops for One-Hot, 16 flip-flops for Binary"
                      ],
                      "ans": 2,
                      "exp": "One-Hot requires 1 FF per state (16). Binary uses ceil(log2(16)) = 4 FFs.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "In an Integrated Clock Gating (ICG) cell, which element controls the clock enable to prevent runt pulses?",
                      "opts": [
                          "A non-inverting delay buffer",
                          "A positive-edge D flip-flop",
                          "A Schmitt trigger",
                          "A negative-edge sensitive latch"
                      ],
                      "ans": 3,
                      "exp": "Negative latch holds enable stable while clock is high.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the boolean absorption law: A + AB?",
                      "opts": [
                          "AB",
                          "A + B",
                          "B",
                          "A"
                      ],
                      "ans": 3,
                      "exp": "A + AB = A(1 + B) = A(1) = A.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "In CMOS logic, how many transistors are required to build a 2-input NAND gate?",
                      "opts": [
                          "8 transistors",
                          "2 transistors",
                          "4 transistors (2 PMOS parallel, 2 NMOS series)",
                          "6 transistors"
                      ],
                      "ans": 2,
                      "exp": "2 PMOS pull-up in parallel and 2 NMOS pull-down in series = 4 transistors.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the duty cycle of a clock that is high for 4ns and low for 6ns?",
                      "opts": [
                          "60%",
                          "66%",
                          "50%",
                          "40%"
                      ],
                      "ans": 3,
                      "exp": "Duty Cycle = (T_high / T_total) * 100 = (4 / 10) * 100 = 40%.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is positive clock skew between launch and capture flip-flops?",
                      "opts": [
                          "Capture clock arrives later than launch clock",
                          "Launch clock arrives later than capture clock",
                          "Both clocks arrive simultaneously",
                          "Clock period increases"
                      ],
                      "ans": 0,
                      "exp": "Positive skew means capture clock edge is delayed relative to launch clock.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the maximum frequency of a circuit if total propagation delay is 5ns, setup time is 1ns, and clock-to-Q is 2ns (zero skew)?",
                      "opts": [
                          "250 MHz",
                          "125 MHz (T_min = 8ns)",
                          "100 MHz",
                          "200 MHz"
                      ],
                      "ans": 1,
                      "exp": "T_min = T_cq + T_comb + T_setup = 2 + 5 + 1 = 8ns. f_max = 1 / 8ns = 125 MHz.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "Which flip-flop toggles its output when its single control input is high on clock edge?",
                      "opts": [
                          "D Flip-Flop",
                          "Master-Slave JK with J=0, K=0",
                          "SR Flip-Flop",
                          "T Flip-Flop"
                      ],
                      "ans": 3,
                      "exp": "T (Toggle) flip-flop inverts its output state on every clock edge when T=1.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "How many selection lines are required for a 1-to-16 Demultiplexer?",
                      "opts": [
                          "8 select lines",
                          "2 select lines",
                          "4 select lines",
                          "16 select lines"
                      ],
                      "ans": 2,
                      "exp": "1-to-2^N demux requires N select lines. 2^4 = 16 -> 4 select lines.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "In static timing analysis, what is setup slack?",
                      "opts": [
                          "Hold Margin minus Skew",
                          "Clock Period minus Clock Jitter",
                          "Data Arrival Time minus Data Required Time",
                          "Data Required Time minus Data Arrival Time"
                      ],
                      "ans": 3,
                      "exp": "Setup Slack = Required Time - Arrival Time. Positive slack indicates timing meets target.",
                      "tag": "Core Verification & Timing"
                  },
                  {
                      "q": "What is the condition for arithmetic overflow in signed 2's complement addition?",
                      "opts": [
                          "Carry-in to MSB does not equal Carry-out from MSB",
                          "Carry-out is 1",
                          "Both operands are positive",
                          "Result is zero"
                      ],
                      "ans": 0,
                      "exp": "Overflow = C_in(MSB) ^ C_out(MSB).",
                      "tag": "Core Verification & Timing"
                  }
              ]
          },
          {
              "id": "de_105",
              "title": "Digital Electronics 105 Practice Bank (Q001–Q105)",
              "questions": [
                  {
                      "q": "[Q001] What is the decimal equivalent of the base-5 number $(4021.2)_5$?",
                      "tag": "Number Systems & Base Conversions",
                      "opts": [
                          "$521.4$",
                          "$411.4$",
                          "$511.4$",
                          "$511.2$"
                      ],
                      "ans": 2,
                      "exp": "$4\\times 5^3 + 0\\times 5^2 + 2\\times 5^1 + 1\\times 5^0 + 2\\times 5^{-1} = 500 + 0 + 10 + 1 + 0.4 = 511.4$."
                  },
                  {
                      "q": "[Q002] How many distinct Boolean functions of $n$ binary variables exist?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "$2^{2^n}$",
                          "$2^n$",
                          "$2^{n+1}$",
                          "$n^2$"
                      ],
                      "ans": 0,
                      "exp": "A truth table of $n$ variables has $2^n$ rows, and each row can independently output $0$ or $1$, giving $2^{2^n}$ distinct functions."
                  },
                  {
                      "q": "[Q003] What is the 10's complement of the 5-digit decimal number $03250$?",
                      "tag": "Number Systems & Complements",
                      "opts": [
                          "$96749$",
                          "$96740$",
                          "$96750$",
                          "$06750$"
                      ],
                      "ans": 2,
                      "exp": "$10^5 - 03250 = 100000 - 03250 = 96750$ (or 9's complement $96749 + 1$)."
                  },
                  {
                      "q": "[Q004] In signed 2's-complement representation using $n$ bits, what is the decimal range of representable numbers?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "$-2^{n-1}+1$ to $+2^{n-1}$",
                          "$-2^{n-1}$ to $+2^{n-1}-1$",
                          "$-(2^{n-1}-1)$ to $+(2^{n-1}-1)$",
                          "$-2^n$ to $+2^n-1$"
                      ],
                      "ans": 1,
                      "exp": "With $n$ bits in 2's complement, the MSB weight is $-2^{n-1}$, yielding $-2^{n-1}$ through $+(2^{n-1}-1)$ with a single zero."
                  },
                  {
                      "q": "[Q005] When subtracting two unsigned numbers $M - N$ in base $r$ using the $r$'s complement of $N$, what does the absence of an end carry indicate?",
                      "tag": "Number Systems & Complements",
                      "opts": [
                          "$M \\ge N$, and the result is taken directly as the sum",
                          "$M \\lt  N$, and $1$ must be added as an end-around carry",
                          "$M = N$, causing unsigned underflow to zero",
                          "$M \\lt  N$, and the result equals $-(r$'s complement of the sum$)$"
                      ],
                      "ans": 3,
                      "exp": "In $r$'s-complement subtraction $M + (r^n - N)$, no end carry occurs iff $M \\lt  N$; negating back via $-(r^n - S)$ recovers the negative difference."
                  },
                  {
                      "q": "[Q006] Using 8-bit signed 2's-complement arithmetic, what happens when adding $+70$ (<code class=\"de-code-chip\">01000110</code>) and $+80$ (<code class=\"de-code-chip\">01010000</code>)?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "The result wraps to $+150$ correctly in 8-bit 2's complement",
                          "Signed overflow occurs ($V=1$) because the carry into and out of the sign bit differ",
                          "No overflow occurs because $70 + 80 = 150 \\lt  255$",
                          "Signed overflow occurs only if carry-out $C_{out} = 1$"
                      ],
                      "ans": 1,
                      "exp": "$01000110 + 01010000 = 10010110_2$ ($-106$). $C_{n-1}=1$ into the sign bit while $C_n=0$ out of it, so $V = C_{n-1}\\oplus C_n = 1$."
                  },
                  {
                      "q": "[Q007] How is the decimal fraction $(0.6875)_{10}$ represented in binary?",
                      "tag": "Number Systems & Base Conversions",
                      "opts": [
                          "$(0.1101)_2$",
                          "$(0.1011)_2$",
                          "$(0.1110)_2$",
                          "$(0.1001)_2$"
                      ],
                      "ans": 1,
                      "exp": "$0.6875\\times 2 = 1.375$ (1), $0.375\\times 2 = 0.75$ (0), $0.75\\times 2 = 1.5$ (1), $0.5\\times 2 = 1.0$ (1) $\\Rightarrow (0.1011)_2$."
                  },
                  {
                      "q": "[Q008] Convert the hexadecimal number $(B65F)_{16}$ to its decimal value.",
                      "tag": "Number Systems & Base Conversions",
                      "opts": [
                          "$46,847$",
                          "$42,591$",
                          "$45,687$",
                          "$46,687$"
                      ],
                      "ans": 3,
                      "exp": "$11\\times 16^3 + 6\\times 16^2 + 5\\times 16^1 + 15 = 45056 + 1536 + 80 + 15 = 46,687$."
                  },
                  {
                      "q": "[Q009] What is the 1's complement of the binary number $1011000$?",
                      "tag": "Number Systems & Complements",
                      "opts": [
                          "$0100110$",
                          "$0101000$",
                          "$1011001$",
                          "$0100111$"
                      ],
                      "ans": 3,
                      "exp": "The 1's complement bitwise inverts every bit ($0\\leftrightarrow 1$): $1011000 \\rightarrow 0100111$."
                  },
                  {
                      "q": "[Q010] In unsigned 2's-complement subtraction $X - Y$ with $X = 1010100$ and $Y = 1000011$, what is the result?",
                      "tag": "Number Systems & Complements",
                      "opts": [
                          "$0010000$ after discarding the end carry",
                          "$0010001$ after discarding the end carry",
                          "$0010010$ after adding an end-around carry",
                          "$1101111$ (negative 2's complement)"
                      ],
                      "ans": 1,
                      "exp": "2's complement of $Y=1000011$ is $0111101$. $1010100 + 0111101 = 1\\,0010001$. Discarding end carry gives $0010001$ ($84 - 67 = 17$)."
                  },
                  {
                      "q": "[Q011] Which statement accurately compares signed-magnitude, signed 1's-complement, and signed 2's-complement representations?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "1's complement has a single zero, whereas 2's complement has two zeros",
                          "Signed-magnitude has one zero, while 1's and 2's complement both have $+0$ and $-0$",
                          "Signed-magnitude allows subtraction without comparing magnitudes first",
                          "Only signed 2's complement has a single representation for zero and allows direct addition without separate sign/magnitude logic"
                      ],
                      "ans": 3,
                      "exp": "Signed-magnitude and 1's complement both suffer from two zeros (<code class=\"de-code-chip\">+0</code>, <code class=\"de-code-chip\">-0</code>); 2's complement has one unique zero (<code class=\"de-code-chip\">00...0</code>)."
                  },
                  {
                      "q": "[Q012] Why does signed arithmetic in digital computers predominantly use 2's-complement representation?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "Both addition and subtraction of signed and unsigned numbers can be performed by a single common adder circuit",
                          "It allows higher maximum clock frequency by removing the carry chain",
                          "It eliminates the possibility of arithmetic overflow for all operand pairs",
                          "Negation requires zero gate delay"
                      ],
                      "ans": 0,
                      "exp": "2's complement requires no sign-comparison or end-around-carry correction, enabling one adder datapath for signed and unsigned math."
                  },
                  {
                      "q": "[Q013] What base $r$ satisfies the equation $14 / 2 = 5$?",
                      "tag": "Number Systems & Base Conversions",
                      "opts": [
                          "Base $5$",
                          "Base $6$",
                          "Base $8$",
                          "Base $10$"
                      ],
                      "ans": 1,
                      "exp": "Converting $(14)_r / (2)_r = (5)_r$ to decimal gives $(r + 4) / 2 = 5 \\Rightarrow r + 4 = 10 \\Rightarrow r = 6$."
                  },
                  {
                      "q": "[Q014] What is the exact value of $1M$ (one mega) in digital memory capacity terms?",
                      "tag": "Digital Systems & Memory Units",
                      "opts": [
                          "$2^{24} = 16,777,216$",
                          "$10^6 = 1,000,000$",
                          "$2^{16} = 65,536$",
                          "$2^{20} = 1,048,576$"
                      ],
                      "ans": 3,
                      "exp": "In binary-addressed memory terminology, $1K = 2^{10}$ and $1M = 2^{20} = 1,048,576$."
                  },
                  {
                      "q": "[Q015] In signed 2's-complement addition, when does an arithmetic overflow occur?",
                      "tag": "Signed Binary Numbers",
                      "opts": [
                          "Only during unsigned subtraction when $M \\lt  N$",
                          "Whenever the carry-out $C_{out} = 1$",
                          "Whenever adding a positive number and a negative number yields zero",
                          "When adding two positive numbers yields a negative sum or two negative numbers yields a positive sum"
                      ],
                      "ans": 3,
                      "exp": "Overflow cannot happen when operands have opposite signs; it occurs strictly when same-sign addition flips the MSB sign bit."
                  },
                  {
                      "q": "[Q016] How is the decimal number $185$ represented in 4-bit-per-digit Binary-Coded Decimal (BCD)?",
                      "tag": "Binary Codes",
                      "opts": [
                          "$0001\\ 1000\\ 0101$",
                          "$1011\\ 1001$",
                          "$0001\\ 1001\\ 0101$",
                          "$0100\\ 1011\\ 1000$"
                      ],
                      "ans": 0,
                      "exp": "Each decimal digit encodes independently in 8421 BCD: $1 \\rightarrow 0001$, $8 \\rightarrow 1000$, $5 \\rightarrow 0101$."
                  },
                  {
                      "q": "[Q017] When adding two BCD digits in binary produces a sum greater than $1001$ (or a carry $K=1$), what correction must be added to get a valid BCD digit?",
                      "tag": "Binary Codes",
                      "opts": [
                          "Add $1010$ (decimal $10$)",
                          "Subtract $0110$ (decimal $6$)",
                          "Add $0110$ (decimal $6$)",
                          "Add $0011$ (decimal $3$)"
                      ],
                      "ans": 2,
                      "exp": "Binary 4-bit wrap is modulo 16 while BCD is modulo 10; adding $16 - 10 = 6$ (<code class=\"de-code-chip\">0110</code>) skips the 6 invalid states (<code class=\"de-code-chip\">1010</code>–<code class=\"de-code-chip\">1111</code>)."
                  },
                  {
                      "q": "[Q018] Why is the Gray code advantageous over straight binary in applications such as shaft position encoders?",
                      "tag": "Binary Codes",
                      "opts": [
                          "Gray codes use fewer bits than binary to represent $2^n$ positions",
                          "Only one bit changes between any two adjacent numbers, preventing transitional read errors",
                          "Gray codes are directly weighted in powers of $2$ for fast ALU addition",
                          "Each Gray word is always self-complementing for 9's complement math"
                      ],
                      "ans": 1,
                      "exp": "Unit-distance transition guarantees at most a single-bit uncertainty across sensor boundaries, avoiding multi-bit skew errors."
                  },
                  {
                      "q": "[Q019] What does it mean for a decimal code such as Excess-3 or 2421 to be self-complementing?",
                      "tag": "Binary Codes",
                      "opts": [
                          "The 9's complement of any decimal digit is obtained simply by inverting each bit (1's complement of the code)",
                          "Every valid code word contains an equal number of $1$s and $0$s",
                          "Adjacent digits always differ by a single bit",
                          "No invalid bit patterns exist among all $16$ four-bit combinations"
                      ],
                      "ans": 0,
                      "exp": "In a self-complementing code, $\\text{Code}(9 - d) = \\overline{\\text{Code}(d)}$, simplifying 9's complement decimal subtraction."
                  },
                  {
                      "q": "[Q020] How is each character in the Excess-3 code related to its corresponding 4-bit binary value?",
                      "tag": "Binary Codes",
                      "opts": [
                          "Each Excess-3 word equals the BCD digit minus $3$",
                          "Each Excess-3 word XORs the BCD bits with $0011_2$",
                          "Each Excess-3 word adds $6$ ($0110_2$) to 8421 BCD",
                          "Each Excess-3 code word is the 4-bit binary value of the decimal digit plus $3$ ($0011_2$)"
                      ],
                      "ans": 3,
                      "exp": "Excess-3 shifts decimal $d \\in [0,9]$ into $d + 3 \\in [3,12]$ (<code class=\"de-code-chip\">0011</code> through <code class=\"de-code-chip\">1100</code>)."
                  },
                  {
                      "q": "[Q021] How many bits are in the standard ASCII character code, and how many characters does it define?",
                      "tag": "Binary Codes",
                      "opts": [
                          "$7$ bits defining $128$ characters",
                          "$5$ bits defining $32$ characters",
                          "$8$ bits defining $256$ characters",
                          "$6$ bits defining $64$ characters"
                      ],
                      "ans": 0,
                      "exp": "Standard ASCII (American Standard Code for Information Interchange) uses 7 bits ($2^7 = 128$ characters: 94 printable + 34 control)."
                  },
                  {
                      "q": "[Q022] In the 8, 4, -2, -1 weighted decimal code, what decimal digit is represented by the bit pattern $0110$?",
                      "tag": "Binary Codes",
                      "opts": [
                          "$4$",
                          "$6$",
                          "$3$",
                          "$2$"
                      ],
                      "ans": 3,
                      "exp": "$0\\times 8 + 1\\times 4 + 1\\times(-2) + 0\\times(-1) = 4 - 2 = 2$."
                  },
                  {
                      "q": "[Q023] Which error condition can a single parity bit detect in a transmitted code word?",
                      "tag": "Binary Codes & Error Detection",
                      "opts": [
                          "All single- and double-bit errors",
                          "Only single-bit errors, leaving triple-bit errors undetected",
                          "Any odd number of bit errors ($1, 3, 5, \\dots$), while any even number of bit errors goes undetected",
                          "Any even number of bit errors, while odd counts go undetected"
                      ],
                      "ans": 2,
                      "exp": "A single parity bit flips overall parity on any odd count of flipped bits; an even number of flips leaves total parity unchanged."
                  },
                  {
                      "q": "[Q024] What is the BCD representation of the decimal sum $184 + 576$?",
                      "tag": "Binary Codes",
                      "opts": [
                          "$0110\\ 0101\\ 1010$",
                          "$0111\\ 0110\\ 0000$",
                          "$0111\\ 0101\\ 0000$",
                          "$1000\\ 0110\\ 0000$"
                      ],
                      "ans": 1,
                      "exp": "$184 + 576 = 760_{10}$. In 4-bit BCD per digit: $7=0111$, $6=0110$, $0=0000$."
                  },
                  {
                      "q": "[Q025] In a digital register holding <code class=\"de-code-chip\">1100001111001001</code>, why can the same stored bit pattern have different meanings?",
                      "tag": "Digital Storage & Registers",
                      "opts": [
                          "The meaning of a bit pattern depends on the coding convention or data type assigned to interpret the register",
                          "Digital registers physically flip stored bits depending on clock polarity",
                          "Registers store voltage levels that drift monotonically over time",
                          "Only signed integers can occupy 16-bit hardware registers"
                      ],
                      "ans": 0,
                      "exp": "Hardware registers store raw bit strings; whether <code class=\"de-code-chip\">1100001111001001</code> is unsigned binary, signed 2's complement, BCD, or two ASCII bytes depends on interpretation."
                  },
                  {
                      "q": "[Q026] Which distributive law holds in Boolean algebra but is NOT valid in ordinary real-number algebra?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "$x + 0 = x$",
                          "$x + yz = (x + y)(x + z)$",
                          "$(x + y) + z = x + (y + z)$",
                          "$x(y + z) = xy + xz$"
                      ],
                      "ans": 1,
                      "exp": "In Boolean algebra OR distributes over AND: $(x+y)(x+z) = x + xy + xz + yz = x(1+y+z) + yz = x + yz$, unlike ordinary arithmetic."
                  },
                  {
                      "q": "[Q027] How do you form the dual of a Boolean expression using the duality principle?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "Interchange AND and OR AND complement every literal (De Morgan's law)",
                          "Interchange AND and OR operators and replace $1$'s with $0$'s and $0$'s with $1$'s, leaving literals unchanged",
                          "Replace every variable $x$ with $x'$ and keep constants $0,1$ identical",
                          "Complement every literal while keeping AND and OR unchanged"
                      ],
                      "ans": 1,
                      "exp": "Duality swaps $(\\cdot \\leftrightarrow +)$ and $(1 \\leftrightarrow 0)$ only; complementing literals computes the algebraic inverse $F'$, not the dual."
                  },
                  {
                      "q": "[Q028] Which identity represents the Consensus theorem in Boolean algebra?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "$(x + y)' = x'y'$",
                          "$x + xy = x$",
                          "$x + x'y = x + y$",
                          "$xy + x'z + yz = xy + x'z$"
                      ],
                      "ans": 3,
                      "exp": "In $xy + x'z + yz$, the third product $yz = yz(x+x')$ is fully covered by $xy$ and $x'z$ for steady-state logic."
                  },
                  {
                      "q": "[Q029] What is the operator precedence order in Boolean algebra from highest to lowest?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "NOT ($'$), Parentheses, OR ($+$), AND ($\\cdot$)",
                          "Parentheses, NOT ($'$), AND ($\\cdot$), OR ($+$)",
                          "Parentheses, AND ($\\cdot$), OR ($+$), NOT ($'$)",
                          "OR ($+$), AND ($\\cdot$), NOT ($'$), Parentheses"
                      ],
                      "ans": 1,
                      "exp": "Standard Boolean evaluation evaluates parenthesized subexpressions first, then complements (NOT), then products (AND), then sums (OR)."
                  },
                  {
                      "q": "[Q030] What is the complement $F_1'$ of the Boolean function $F_1 = x'yz' + x'y'z$?",
                      "tag": "Boolean Algebra",
                      "opts": [
                          "$(x + y' + z)(x + y + z')$",
                          "$(x' + y + z')(x' + y' + z)$",
                          "$xy'z + xyz'$",
                          "$(x + y' + z') + (x + y + z)$"
                      ],
                      "ans": 0,
                      "exp": "Applying De Morgan's law flips AND/OR and complements every literal: $(x'yz' + x'y'z)' = (x + y' + z)(x + y + z')$."
                  },
                  {
                      "q": "[Q031] In a truth table for three variables $x, y, z$, which minterm corresponds to the binary assignment $x=1, y=0, z=1$?",
                      "tag": "Canonical & Standard Forms",
                      "opts": [
                          "$m_5 = xy'z$",
                          "$m_2 = x'yz'$",
                          "$m_5 = x'yz'$",
                          "$m_5 = x' + y + z'$"
                      ],
                      "ans": 0,
                      "exp": "$101_2 = 5$, and a minterm ANDs variables directly where $1 \\rightarrow$ unprimed and $0 \\rightarrow$ primed: $m_5 = xy'z$."
                  },
                  {
                      "q": "[Q032] In a truth table for three variables $x, y, z$, which maxterm corresponds to the binary assignment $x=1, y=0, z=1$?",
                      "tag": "Canonical & Standard Forms",
                      "opts": [
                          "$M_2 = x + y' + z$",
                          "$M_5 = x' + y + z'$",
                          "$M_5 = x + y' + z$",
                          "$M_5 = xy'z$"
                      ],
                      "ans": 1,
                      "exp": "In a maxterm $M_5$ (<code class=\"de-code-chip\">101</code>), literals that are $1$ are primed and $0$ are unprimed inside an OR sum so $M_5 = 0$ at $101$: $x' + y + z'$."
                  },
                  {
                      "q": "[Q033] If a three-variable Boolean function is $F(A,B,C) = \\Sigma(1, 4, 5, 6, 7)$, what is its product-of-maxterms canonical form?",
                      "tag": "Canonical & Standard Forms",
                      "opts": [
                          "$\\Pi(0, 1, 2, 3)$",
                          "$\\Sigma(0, 2, 3)$",
                          "$\\Pi(1, 4, 5, 6, 7)$",
                          "$\\Pi(0, 2, 3)$"
                      ],
                      "ans": 3,
                      "exp": "Maxterm indices are the missing minterm indices from $\\{0\\dots 7\\}$: $F = \\Sigma(1,4,5,6,7) = \\Pi(0,2,3)$."
                  },
                  {
                      "q": "[Q034] Simplify the Boolean expression $F_2 = x'y'z + x'yz + xy'$ to a minimum number of literals.",
                      "tag": "Boolean Simplification",
                      "opts": [
                          "$x'y' + xz$",
                          "$x'z + y'$",
                          "$x'z + xy'$",
                          "$z + xy'$"
                      ],
                      "ans": 2,
                      "exp": "Factoring $x'z$ from the first two terms: $x'z(y' + y) + xy' = x'z + xy'$."
                  },
                  {
                      "q": "[Q035] Which of the following Boolean expressions is in standard sum-of-products (SOP) form?",
                      "tag": "Canonical & Standard Forms",
                      "opts": [
                          "$(y' + x)(x' + y + z')$",
                          "$y' + x(y + y'z')$",
                          "$y' + xy + x'yz'$",
                          "$x(y' + z) + x'yz'$"
                      ],
                      "ans": 2,
                      "exp": "Standard SOP is an OR sum of product (AND) terms where terms need not contain every variable: $y' + xy + x'yz'$."
                  },
                  {
                      "q": "[Q036] Which of the following is a valid real number literal in Verilog HDL according to standard syntax rules?",
                      "tag": "Verilog HDL Basics",
                      "opts": [
                          "$12.$ (trailing decimal point with no fractional digit)",
                          "$.5\\text{e}2$ (missing leading digit before decimal point)",
                          "$29\\text{E}$ (missing exponent digits)",
                          "$236.123\\_763\\text{e-}12$"
                      ],
                      "ans": 3,
                      "exp": "IEEE 1364 real literals allow underscores within digits (<code class=\"de-code-chip\">123_763</code>), require digits around <code class=\"de-code-chip\">.</code>, and support scientific exponent <code class=\"de-code-chip\">e-12</code>."
                  },
                  {
                      "q": "[Q037] How does a continuous assignment (<code class=\"de-code-chip\">assign</code>) behave in a hardware description model?",
                      "tag": "Verilog HDL Basics",
                      "opts": [
                          "It drives a net continuously and re-evaluates whenever any right-hand-side operand changes",
                          "It drives a <code class=\"de-code-chip\">reg</code> variable procedurally in sequential order",
                          "It evaluates only on a positive clock edge inside a netlist",
                          "It executes strictly once at simulation time $t = 0$"
                      ],
                      "ans": 0,
                      "exp": "In Verilog, <code class=\"de-code-chip\">assign</code> models combinational dataflow onto a <code class=\"de-code-chip\">wire</code>/net whenever any RHS signal changes."
                  },
                  {
                      "q": "[Q038] What are the four logic value levels in Verilog and digital simulation?",
                      "tag": "Digital Logic Levels",
                      "opts": [
                          "$0$, $1$, $L$ (weak low), and $H$ (weak high)",
                          "$0$, $1$, Don't-Care ($-$), and Clock ($\\uparrow$)",
                          "$0$, $1$, $x$ (unknown), and $z$ (high impedance)",
                          "$0$, $1$, $+V_{DD}$, and $-V_{SS}$"
                      ],
                      "ans": 2,
                      "exp": "IEEE 1364 defines the 4-state value set: logic <code class=\"de-code-chip\">0</code>, logic <code class=\"de-code-chip\">1</code>, unknown <code class=\"de-code-chip\">x</code>, and high-impedance/floating <code class=\"de-code-chip\">z</code>."
                  },
                  {
                      "q": "[Q039] In a gate-level primitive instantiation in Verilog, where must the output terminal be placed in the port list?",
                      "tag": "Verilog HDL Basics",
                      "opts": [
                          "Inside a separate <code class=\"de-code-chip\">assign</code> statement outside the primitive",
                          "First in the terminal list for logic gates (<code class=\"de-code-chip\">and</code>, <code class=\"de-code-chip\">or</code>, <code class=\"de-code-chip\">nand</code>, <code class=\"de-code-chip\">nor</code>, <code class=\"de-code-chip\">xor</code>, <code class=\"de-code-chip\">xnor</code>, <code class=\"de-code-chip\">buf</code>, <code class=\"de-code-chip\">not</code>)",
                          "Last in the terminal list after all scalar inputs",
                          "Either first or last using named port mapping <code class=\"de-code-chip\">.out()</code>"
                      ],
                      "ans": 1,
                      "exp": "Built-in multi-input Verilog gate primitives always take the output terminal first followed by all input terminals by positional order."
                  },
                  {
                      "q": "[Q040] Why are NAND and NOR gates widely preferred over AND and OR gates in integrated circuit design?",
                      "tag": "Logic Gates",
                      "opts": [
                          "Standard CMOS logic cannot implement an AND function even by cascading stages",
                          "AND and OR gates cannot drive capacitive loads above 1 pF in CMOS",
                          "NAND and NOR gates consume zero dynamic switching power",
                          "They are easier to construct with transistor circuits and are universal gates capable of implementing any Boolean function"
                      ],
                      "ans": 3,
                      "exp": "In CMOS, inverting gates (NAND/NOR) require only 4 transistors instead of 6 (for non-inverting AND/OR), making them faster, smaller, and universal."
                  },
                  {
                      "q": "[Q041] In a Karnaugh map, why are adjacent rows and columns ordered in a Gray-code sequence (<code class=\"de-code-chip\">00, 01, 11, 10</code>) instead of straight binary (<code class=\"de-code-chip\">00, 01, 10, 11</code>)?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "To convert every sum-of-products term directly into a parity bit",
                          "So that decimal minterm numbers run sequentially top-to-bottom",
                          "So that physically adjacent cells differ by only one variable, allowing single-variable cancellation when grouped",
                          "To double the total number of cells needed per variable"
                      ],
                      "ans": 2,
                      "exp": "Gray ordering gives a Hamming distance of 1 between geometrically adjacent cells, applying $X + X' = 1$ visually."
                  },
                  {
                      "q": "[Q042] How many adjacent squares can legally be combined into a single rectangular group in a K-map?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "Strictly squares aligned along main diagonals",
                          "Any multiple of $3$ or $4$",
                          "Any even number of squares ($2, 4, 6, 8, \\dots$)",
                          "Any power of $2$ ($1, 2, 4, 8,$ or $16$)"
                      ],
                      "ans": 3,
                      "exp": "Combining $2^k$ adjacent cells eliminates $k$ variables simultaneously; non-power-of-2 groups do not factor into single product terms."
                  },
                  {
                      "q": "[Q043] In a 4-variable K-map, which squares are adjacent to minterm $m_0$ (<code class=\"de-code-chip\">0000</code>)?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "$m_1$ (<code class=\"de-code-chip\">0001</code>), $m_2$ (<code class=\"de-code-chip\">0010</code>), $m_4$ (<code class=\"de-code-chip\">0100</code>), and $m_8$ (<code class=\"de-code-chip\">1000</code>)",
                          "$m_0$ (<code class=\"de-code-chip\">0000</code>) has only two adjacent cells in a flat grid",
                          "$m_1$ (<code class=\"de-code-chip\">0001</code>), $m_3$ (<code class=\"de-code-chip\">0011</code>), $m_4$ (<code class=\"de-code-chip\">0100</code>), and $m_{12}$ (<code class=\"de-code-chip\">1100</code>)",
                          "$m_1$ (<code class=\"de-code-chip\">0001</code>), $m_2$ (<code class=\"de-code-chip\">0010</code>), $m_5$ (<code class=\"de-code-chip\">0101</code>), and $m_8$ (<code class=\"de-code-chip\">1000</code>)"
                      ],
                      "ans": 0,
                      "exp": "Flipping 1 bit at a time from <code class=\"de-code-chip\">0000</code> gives <code class=\"de-code-chip\">0001</code> ($m_1$), <code class=\"de-code-chip\">0010</code> ($m_2$), <code class=\"de-code-chip\">0100</code> ($m_4$), and <code class=\"de-code-chip\">1000</code> ($m_8$) via K-map wrap-around."
                  },
                  {
                      "q": "[Q044] What is an essential prime implicant in K-map simplification?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "Any 1-cell minterm isolated with no neighbors",
                          "The largest rectangular group present anywhere on the K-map",
                          "A prime implicant that covers at least one minterm (<code class=\"de-code-chip\">1</code>) not covered by any other prime implicant",
                          "A prime implicant composed exclusively of don't-care (<code class=\"de-code-chip\">X</code>) cells"
                      ],
                      "ans": 2,
                      "exp": "Essential Prime Implicants (EPIs) must be included in every minimal SOP expression because at least one <code class=\"de-code-chip\">1</code> relies on them uniquely."
                  },
                  {
                      "q": "[Q045] How are don't-care (<code class=\"de-code-chip\">X</code>) conditions used during K-map minimization?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "<code class=\"de-code-chip\">X</code> cells can only be grouped with other <code class=\"de-code-chip\">X</code> cells, never with <code class=\"de-code-chip\">1</code>s",
                          "<code class=\"de-code-chip\">X</code> cells are strictly treated as <code class=\"de-code-chip\">1</code> for SOP and strictly as <code class=\"de-code-chip\">1</code> for POS",
                          "Treated as <code class=\"de-code-chip\">1</code> if they help form a larger valid group, or as <code class=\"de-code-chip\">0</code> if left ungrouped; they need not be covered on their own",
                          "Every <code class=\"de-code-chip\">X</code> cell must always be covered inside at least one prime implicant"
                      ],
                      "ans": 2,
                      "exp": "<code class=\"de-code-chip\">X</code> entries represent invalid/unused input combinations; absorbing them selectively enlarges valid groupings without adding extra terms."
                  },
                  {
                      "q": "[Q046] How do you obtain a simplified product-of-sums (POS) expression from a K-map?",
                      "tag": "Karnaugh Maps",
                      "opts": [
                          "Group only the <code class=\"de-code-chip\">1</code>s and replace AND with OR directly without complementing literals",
                          "Invert every cell of the K-map and take the minimum SOP without applying De Morgan",
                          "Group diagonal pairs of <code class=\"de-code-chip\">0</code>s and sum them directly",
                          "Group the <code class=\"de-code-chip\">0</code>s to find the simplified SOP of $F'$, then complement the result using De Morgan's theorem"
                      ],
                      "ans": 3,
                      "exp": "Grouping <code class=\"de-code-chip\">0</code>s yields minimal SOP for $F'$; complementing $F'$ via De Morgan converts $(F')'$ directly into minimal POS for $F$."
                  },
                  {
                      "q": "[Q047] How many 2-input NAND gates are required to implement a 2-input XOR gate ($x \\oplus y = xy' + x'y$)?",
                      "tag": "Universal Gates",
                      "opts": [
                          "$4$",
                          "$2$",
                          "$5$",
                          "$3$"
                      ],
                      "ans": 0,
                      "exp": "The classic minimal 4-NAND XOR computes $g_1=\\overline{xy}$, $g_2=\\overline{x g_1}$, $g_3=\\overline{y g_1}$, and $Y=\\overline{g_2 g_3} = x\\oplus y$."
                  },
                  {
                      "q": "[Q048] How can a 2:1 multiplexer with data inputs $I_0, I_1$, select line $S$, and output $Y$ implement a 2-input AND gate $A \\cdot B$?",
                      "tag": "Multiplexers",
                      "opts": [
                          "Connect $S = A$, $I_0 = 1$, and $I_1 = B$",
                          "Connect $S = A$, $I_0 = B$, and $I_1 = 0$",
                          "Connect $S = B$, $I_0 = 1$, and $I_1 = A$",
                          "Connect $S = A$, $I_0 = 0$, and $I_1 = B$"
                      ],
                      "ans": 3,
                      "exp": "$Y = S' I_0 + S I_1 = A'\\cdot 0 + A \\cdot B = A\\cdot B$."
                  },
                  {
                      "q": "[Q049] How can a 2:1 multiplexer with data inputs $I_0, I_1$, select line $S$, and output $Y$ implement an inverter (NOT gate) for input $A$?",
                      "tag": "Multiplexers",
                      "opts": [
                          "Set $S = A$, $I_0 = 1$, and $I_1 = 0$",
                          "Set $S = 1$, $I_0 = A$, and $I_1 = 0$",
                          "Set $S = A$, $I_0 = 0$, and $I_1 = 1$",
                          "Set $S = A$, $I_0 = 0$, and $I_1 = A$"
                      ],
                      "ans": 0,
                      "exp": "$Y = A'\\cdot 1 + A\\cdot 0 = A'$."
                  },
                  {
                      "q": "[Q050] In a Half Adder with inputs $x$ and $y$, what are the Boolean expressions for Sum ($S$) and Carry ($C$)?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "$S = xy$ and $C = x \\oplus y$",
                          "$S = x \\oplus y$ and $C = xy$",
                          "$S = x \\odot y$ and $C = x + y$",
                          "$S = x \\oplus y$ and $C = x'y$"
                      ],
                      "ans": 1,
                      "exp": "Half Adder outputs modulo-2 sum $S = x \\oplus y$ and unsigned carry $C = x \\cdot y$."
                  },
                  {
                      "q": "[Q051] In a Full Adder with inputs $x, y, z$ (carry-in), what are the Boolean expressions for Sum ($S$) and Carry-out ($C$)?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "$S = x \\oplus y \\oplus z$ and $C = xy + xz + yz$",
                          "$S = x \\oplus y \\oplus z$ and $C = x'y + xz + yz$",
                          "$S = (x \\oplus y)z$ and $C = xyz$",
                          "$S = xy + xz + yz$ and $C = x \\oplus y \\oplus z$"
                      ],
                      "ans": 0,
                      "exp": "Full Adder computes odd parity $S = x \\oplus y \\oplus z$ and majority-of-3 carry $C = xy + xz + yz$."
                  },
                  {
                      "q": "[Q052] How is a Full Adder constructed from two Half Adders?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "Cascade two half adders and OR their two carry outputs together",
                          "Cascade two half adders and XOR their two sum outputs together",
                          "Connect two half adders in parallel with their sum bits shorted",
                          "Cascade two half adders and AND their two carry outputs together"
                      ],
                      "ans": 0,
                      "exp": "HA1 forms $S_1=x\\oplus y, C_1=xy$; HA2 adds $z$ giving $S=S_1\\oplus z$ and $C_2=S_1 z$; an OR gate gives $C_{out} = C_1 + C_2$."
                  },
                  {
                      "q": "[Q053] In a Half Subtractor computing $x - y$ (minuend $x$, subtrahend $y$), what are the expressions for Difference ($D$) and Borrow ($B$)?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "$D = x \\oplus y$ and $B = x'y$",
                          "$D = x \\odot y$ and $B = xy$",
                          "$D = x + y$ and $B = x'y$",
                          "$D = x \\oplus y$ and $B = xy'$"
                      ],
                      "ans": 0,
                      "exp": "Borrow occurs only when $x = 0$ and $y = 1$ ($B = x'y$), while difference is $D = x \\oplus y$."
                  },
                  {
                      "q": "[Q054] In a Full Subtractor with minuend $x$, subtrahend $y$, and borrow-in $z$, what is the Boolean expression for Borrow-out ($B_{out}$)?",
                      "tag": "Arithmetic Circuits",
                      "opts": [
                          "$B_{out} = xy + xz + yz$",
                          "$B_{out} = xy' + xz' + yz$",
                          "$B_{out} = x'y + x'z + yz$",
                          "$B_{out} = x'y' + x'z' + y'z'$"
                      ],
                      "ans": 2,
                      "exp": "Borrow-out is $1$ when $x - y - z \\lt  0$, i.e. $m(1,2,3,7)$, minimizing to $x'y + x'z + yz$."
                  },
                  {
                      "q": "[Q055] What is the main speed bottleneck of an $n$-bit Ripple Carry Adder?",
                      "tag": "Adders",
                      "opts": [
                          "XOR sum gates have higher leakage than AND carry gates",
                          "Overflow flag $V$ blocks lower bit propagation",
                          "Carries must ripple sequentially through $2n$ gate levels from LSB to MSB before upper sum bits settle",
                          "Each full adder requires a clock edge between stages"
                      ],
                      "ans": 2,
                      "exp": "Each stage requires $2$ gate delays ($G/P$ to $C_{out}$), yielding $O(n)$ critical path delay ($2n$ gate levels)."
                  },
                  {
                      "q": "[Q056] In a Carry Look-Ahead (CLA) adder, what are the definitions of Carry Generate ($G_i$) and Carry Propagate ($P_i$) for stage $i$?",
                      "tag": "Adders",
                      "opts": [
                          "$G_i = A_i + B_i$ and $P_i = A_i B_i$",
                          "$G_i = A_i \\oplus B_i$ and $P_i = A_i B_i$",
                          "$G_i = A_i' B_i$ and $P_i = A_i \\odot B_i$",
                          "$G_i = A_i B_i$ and $P_i = A_i \\oplus B_i$"
                      ],
                      "ans": 3,
                      "exp": "$G_i = A_i B_i$ generates a new carry unconditionally (<code class=\"de-code-chip\">1+1</code>); $P_i = A_i \\oplus B_i$ (or $A_i + B_i$) passes $C_i$ forward while also directly feeding $S_i = P_i \\oplus C_i$."
                  },
                  {
                      "q": "[Q057] In a 4-bit Binary Adder-Subtractor with mode input $M$ ($M=0$ for add, $M=1$ for subtract $A - B$), how is $B_i$ conditioned before entering the full adder?",
                      "tag": "Adder-Subtractor",
                      "opts": [
                          "Through an XNOR gate computing $B_i \\odot M$, with $C_0 = 0$",
                          "Through an XOR gate computing $B_i \\oplus M$, with initial carry-in $C_0 = M$",
                          "Through a 2:1 MUX selecting $B_i$ or $0$, with $C_0 = 1$",
                          "Through an AND gate computing $B_i \\cdot M$, with $C_0 = M'$"
                      ],
                      "ans": 1,
                      "exp": "When $M=1$, $B_i \\oplus 1 = B_i'$ forms the 1's complement and $C_0 = 1$ completes the 2's complement ($A + \\overline{B} + 1$)."
                  },
                  {
                      "q": "[Q058] In a 4-bit adder-subtractor, how is signed overflow ($V$) detected?",
                      "tag": "Adder-Subtractor",
                      "opts": [
                          "$V = C_0 \\oplus C_4$",
                          "$V = C_4$ (the final carry-out alone)",
                          "$V = C_3 \\oplus C_4$ (XOR of carry into and carry out of the MSB sign position)",
                          "$V = C_3 \\cdot C_4$"
                      ],
                      "ans": 2,
                      "exp": "Signed 2's-complement overflow is true iff the carry entering the MSB ($C_3$) differs from the carry leaving the MSB ($C_4$)."
                  },
                  {
                      "q": "[Q059] In a 2-bit magnitude comparator comparing $A = A_1 A_0$ and $B = B_1 B_0$, when is the equality output $(A = B)$ equal to $1$?",
                      "tag": "Comparators",
                      "opts": [
                          "$(A_1 \\odot B_1)(A_0 \\odot B_0)$, where $x_i = A_i' B_i' + A_i B_i$ is the XNOR of bit $i$",
                          "$(A_1 \\oplus B_1)(A_0 \\oplus B_0)$",
                          "$A_1 B_1 + A_0 B_0$",
                          "$(A_1 \\odot B_1) + (A_0 \\odot B_0)$"
                      ],
                      "ans": 0,
                      "exp": "$A = B$ holds only when every bit pair agrees simultaneously: bit 1 XNOR bit 1 AND bit 0 XNOR bit 0."
                  },
                  {
                      "q": "[Q060] How many AND gates and how many $K$-bit adders are required for a combinational binary multiplier of $J$ multiplier bits and $K$ multiplicand bits?",
                      "tag": "Multipliers",
                      "opts": [
                          "$J \\times K$ XOR gates and $(J + 1)$ adders",
                          "$2^{J+K}$ AND gates and $K$ 1-bit adders",
                          "$J + K$ AND gates and $J$ $K$-bit adders",
                          "$J \\times K$ AND gates and $(J - 1)$ $K$-bit adders"
                      ],
                      "ans": 3,
                      "exp": "Each of the $J$ partial products computes $K$ ANDs ($J \\times K$ total), and summing $J$ partial-product rows uses $J - 1$ $K$-bit adders."
                  },
                  {
                      "q": "[Q061] How many data inputs, select lines, and outputs does a 4:1 multiplexer have?",
                      "tag": "Multiplexers",
                      "opts": [
                          "$2$ data inputs, $4$ select lines, and $2$ outputs",
                          "$4$ data inputs, $1$ select line, and $2$ outputs",
                          "$4$ data inputs, $4$ select lines, and $1$ output",
                          "$4$ data inputs, $2$ select lines, and $1$ output"
                      ],
                      "ans": 3,
                      "exp": "A $2^n:1$ MUX takes $2^n = 4$ data inputs, $n = 2$ binary select lines, and routes to $1$ output."
                  },
                  {
                      "q": "[Q062] What is the Boolean output equation of a 4:1 multiplexer with inputs $I_0, I_1, I_2, I_3$ and select lines $S_1, S_0$ ($S_1$ MSB)?",
                      "tag": "Multiplexers",
                      "opts": [
                          "$Y = (S_1 + S_0 + I_0)(S_1 + S_0' + I_1)$",
                          "$Y = S_1 S_0 I_0 + S_1 S_0' I_1 + S_1' S_0 I_2 + S_1' S_0' I_3$",
                          "$Y = I_0 I_1 I_2 I_3 + S_1 S_0$",
                          "$Y = S_1' S_0' I_0 + S_1' S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3$"
                      ],
                      "ans": 3,
                      "exp": "Each data line $I_k$ is gated by the minterm of $(S_1, S_0)$ matching binary index $k$ (<code class=\"de-code-chip\">00</code>, <code class=\"de-code-chip\">01</code>, <code class=\"de-code-chip\">10</code>, <code class=\"de-code-chip\">11</code>)."
                  },
                  {
                      "q": "[Q063] How can an 8:1 multiplexer be constructed using two 4:1 multiplexers?",
                      "tag": "Multiplexers",
                      "opts": [
                          "Connect $S_0$ to the enables and short both outputs directly",
                          "Feed the same two lower select bits to both 4:1 MUXes, use the MSB select bit to drive a final 2:1 MUX (or enable control)",
                          "Drive both 4:1 MUXes with $S_2, S_1$ and OR the outputs without an enable pin",
                          "Chain the output of MUX 1 into data input $I_0$ of MUX 2 with no 2:1 MUX"
                      ],
                      "ans": 1,
                      "exp": "Two 4:1 MUXes decode lower select bits ($S_1 S_0$) for inputs $0\\dots 3$ and $4\\dots 7$, while $S_2$ selects between their two outputs via a 2:1 MUX (or active-high/low enables + OR)."
                  },
                  {
                      "q": "[Q064] How does a 1:4 demultiplexer differ functionally from a 4:1 multiplexer?",
                      "tag": "Demultiplexers",
                      "opts": [
                          "A 1:4 demultiplexer always converts serial bits into binary Gray code",
                          "A 1:4 demultiplexer sums 4 data lines onto 1 shared bus",
                          "They have identical pin directions; only the enable polarity differs",
                          "A 1:4 demultiplexer routes a single data input to one of $4$ selected output lines, whereas a 4:1 MUX selects one of $4$ inputs for $1$ output"
                      ],
                      "ans": 3,
                      "exp": "MUX is many-to-one data selection; DMUX is the dual one-to-many data distribution."
                  },
                  {
                      "q": "[Q065] In a 1:4 demultiplexer with data input $D$ and select lines $S_1, S_0$, what is the expression for output $Y_2$ (selected when $S_1 S_0 = 10_2$)?",
                      "tag": "Demultiplexers",
                      "opts": [
                          "$Y_2 = S_1' S_0' D$",
                          "$Y_2 = S_1 S_0' D$",
                          "$Y_2 = S_1 S_0 D$",
                          "$Y_2 = S_1' S_0 D$"
                      ],
                      "ans": 1,
                      "exp": "Index $2 = 10_2$, so $S_1=1, S_0=0 \\Rightarrow Y_2 = S_1 S_0' D$."
                  },
                  {
                      "q": "[Q066] What is the primary limitation of a standard (non-priority) binary encoder such as a 4:2 or 8:3 encoder?",
                      "tag": "Encoders",
                      "opts": [
                          "It assumes only one input line is active (<code class=\"de-code-chip\">1</code>) at a time; multiple simultaneous <code class=\"de-code-chip\">1</code>s produce an ambiguous/corrupted output",
                          "It requires an extra Valid output bit even when only one input changes",
                          "It can decode only 3 variables even with 8 inputs",
                          "It requires external flip-flops to latch one-hot input vectors"
                      ],
                      "ans": 0,
                      "exp": "In a plain OR-gate encoder, e.g. $D_2=1, D_4=1$ produces $110_2=6$ instead of either $2$ or $4$, making it undefined for multi-bit assertions."
                  },
                  {
                      "q": "[Q067] In a 4-input priority encoder with inputs $D_3, D_2, D_1, D_0$ where $D_3$ has the highest priority, what is the output when $D_3=0, D_2=1, D_1=1, D_0=1$?",
                      "tag": "Encoders",
                      "opts": [
                          "$Y_1 Y_0 = 10_2$ and Valid $V = 0$",
                          "$Y_1 Y_0 = 00_2$ and Valid $V = 1$",
                          "$Y_1 Y_0 = 11_2$ and Valid $V = 1$",
                          "$Y_1 Y_0 = 10_2$ and Valid $V = 1$"
                      ],
                      "ans": 3,
                      "exp": "The highest asserted bit below $D_3=0$ is $D_2=1$, so the output encodes index $2 = 10_2$ with $V = 1$."
                  },
                  {
                      "q": "[Q068] Why does a priority encoder include a Valid output bit ($V$) in addition to the encoded output bits?",
                      "tag": "Encoders",
                      "opts": [
                          "Because all-<code class=\"de-code-chip\">0</code>s on the encoded outputs can mean either input $D_0$ is active or no input is active at all",
                          "To indicate signed 2's-complement overflow during addition",
                          "To drive the clock enable of downstream shift registers",
                          "To enable active-low tristate outputs when $D_3 = 1$"
                      ],
                      "ans": 0,
                      "exp": "$V = D_3 + D_2 + D_1 + D_0$ distinguishes active input $D_0=1$ (<code class=\"de-code-chip\">Y=00, V=1</code>) from idle all-zeros (<code class=\"de-code-chip\">Y=XX, V=0</code>)."
                  },
                  {
                      "q": "[Q069] In a 3-to-8 line decoder with active-high outputs $D_0$–$D_7$ and inputs $A_2, A_1, A_0$ ($A_2$ MSB), what are the states of the outputs when $A_2 A_1 A_0 = 101_2$?",
                      "tag": "Decoders",
                      "opts": [
                          "$D_5 = 1$ and all other outputs ($D_0$–$D_4, D_6, D_7$) equal $0$",
                          "$D_0$–$D_5 = 1$ (thermometer code)",
                          "$D_5 = 0$ and all other outputs equal $1$",
                          "$D_2 = 1$ and all other outputs equal $0$"
                      ],
                      "ans": 0,
                      "exp": "$101_2 = 5$, so the 3:8 active-high decoder raises only the minterm output $D_5 = 1$."
                  },
                  {
                      "q": "[Q070] How can two 3-to-8 decoders with enable inputs be combined to build a 4-to-16 decoder?",
                      "tag": "Decoders",
                      "opts": [
                          "Use a 4-bit adder ahead of two 2:4 decoders",
                          "Connect the 3 MSB inputs to both decoders and OR all 8 outputs pairwise",
                          "Cascade the outputs $D_0\\dots D_7$ of decoder 1 directly into the enable pins of decoder 2",
                          "Connect the 3 LSB inputs to both 3:8 decoders and use the MSB input (and its complement) to enable one decoder at a time"
                      ],
                      "ans": 3,
                      "exp": "The MSB ($A_3$) acts as chip-select ($A_3=0$ enables lower 0–7 decoder; $A_3=1$ enables upper 8–15 decoder)."
                  },
                  {
                      "q": "[Q071] How can any combinational Boolean function of $n$ variables be implemented using an $n$-to-$2^n$ decoder and external gates?",
                      "tag": "Decoders",
                      "opts": [
                          "Connect all $n$ variables solely to the enable input without external gates",
                          "Express the function in SOP form and XOR all decoder outputs",
                          "Express the function in sum-of-minterms form and OR together the decoder outputs corresponding to its minterms",
                          "AND together the decoder outputs corresponding to minterms"
                      ],
                      "ans": 2,
                      "exp": "An $n$-to-$2^n$ active-high decoder directly generates all $2^n$ minterms $m_i$; OR-gating the active minterms realizes any function."
                  },
                  {
                      "q": "[Q072] In a BCD-to-7-segment decoder with 4-bit BCD input $w, x, y, z$, how many input combinations are treated as don't-cares ($X$) on the K-maps?",
                      "tag": "Decoders",
                      "opts": [
                          "$4$ combinations (binary <code class=\"de-code-chip\">1100</code> through <code class=\"de-code-chip\">1111</code>)",
                          "$2$ combinations (binary <code class=\"de-code-chip\">1110</code> and <code class=\"de-code-chip\">1111</code>)",
                          "$10$ combinations (decimal $0$ through $9$)",
                          "$6$ combinations (binary <code class=\"de-code-chip\">1010</code> through <code class=\"de-code-chip\">1111</code>, decimal $10$–$15$)"
                      ],
                      "ans": 3,
                      "exp": "A 4-bit vector has $16$ states (<code class=\"de-code-chip\">0</code>–<code class=\"de-code-chip\">15</code>), whereas valid BCD spans $0$–$9$, leaving $16 - 10 = 6$ invalid don't-care states (<code class=\"de-code-chip\">1010</code>–<code class=\"de-code-chip\">1111</code>)."
                  },
                  {
                      "q": "[Q073] For a 3-bit message $(x, y, z)$, what Boolean function generates an even-parity bit $P$ (making total $1$s in $x, y, z, P$ even)?",
                      "tag": "Parity Circuits",
                      "opts": [
                          "$P = x + y + z$",
                          "$P = x \\oplus y \\oplus z$",
                          "$P = x y z$",
                          "$P = (x \\oplus y \\oplus z)'$"
                      ],
                      "ans": 1,
                      "exp": "If the message has an odd count of <code class=\"de-code-chip\">1</code>s, $x \\oplus y \\oplus z = 1$ sets $P=1$, making the 4-bit total even."
                  },
                  {
                      "q": "[Q074] In a 4-bit even-parity checker receiving $(x, y, z, P)$ with error output $C$ ($C=1$ indicates a parity error), what is $C$?",
                      "tag": "Parity Circuits",
                      "opts": [
                          "$C = (x \\oplus y \\oplus z \\oplus P)'$",
                          "$C = x y z P$",
                          "$C = (x \\oplus y) + (z \\oplus P)$",
                          "$C = x \\oplus y \\oplus z \\oplus P$"
                      ],
                      "ans": 3,
                      "exp": "For even-parity transmission without error, total <code class=\"de-code-chip\">1</code>s among $(x, y, z, P)$ is even ($\\text{XOR}=0$); an odd number of bit errors sets $C = 1$."
                  },
                  {
                      "q": "[Q075] Given a 4-bit binary number $B_3 B_2 B_1 B_0$ ($B_3$ MSB), how is each Gray code bit $G_3 G_2 G_1 G_0$ computed?",
                      "tag": "Code Converters",
                      "opts": [
                          "$G_0 = B_0$, $G_1 = B_1 \\oplus B_0$, $G_2 = B_2 \\oplus B_1$, $G_3 = B_3 \\oplus B_2$",
                          "$G_i = B_i \\odot B_{i+1}$ for all bits",
                          "$G_3 = B_3$, $G_2 = G_3 \\oplus B_2$, $G_1 = G_2 \\oplus B_1$, $G_0 = G_1 \\oplus B_0$",
                          "$G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$"
                      ],
                      "ans": 3,
                      "exp": "Binary-to-Gray retains the MSB ($G_3 = B_3$) and XORs each binary bit with the next higher binary bit in parallel ($O(1)$ gate depth)."
                  },
                  {
                      "q": "[Q076] Given a 4-bit Gray code $G_3 G_2 G_1 G_0$ ($G_3$ MSB), how is each binary bit $B_3 B_2 B_1 B_0$ computed?",
                      "tag": "Code Converters",
                      "opts": [
                          "$B_i = G_i'$ for all bits",
                          "$B_3 = G_3$, $B_2 = G_3 \\oplus G_2$, $B_1 = G_2 \\oplus G_1$, $B_0 = G_1 \\oplus G_0$",
                          "$B_3 = G_3$, $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$",
                          "$B_0 = G_0$, $B_1 = G_1 \\oplus B_0$, $B_2 = G_2 \\oplus B_1$, $B_3 = G_3 \\oplus B_2$"
                      ],
                      "ans": 2,
                      "exp": "Gray-to-Binary retains the MSB ($B_3 = G_3$) and XORs each already-decoded binary bit $B_{i+1}$ sequentially with $G_i$."
                  },
                  {
                      "q": "[Q077] Convert the 4-bit binary number $1011_2$ ($11_{10}$) to its 4-bit Gray code equivalent.",
                      "tag": "Code Converters",
                      "opts": [
                          "$1111$",
                          "$1101$",
                          "$1110$",
                          "$1001$"
                      ],
                      "ans": 2,
                      "exp": "$G_3=1$, $G_2=1\\oplus 0=1$, $G_1=0\\oplus 1=1$, $G_0=1\\oplus 1=0 \\Rightarrow 1110$."
                  },
                  {
                      "q": "[Q078] Convert the 4-bit Gray code $1101$ to its 4-bit binary equivalent.",
                      "tag": "Code Converters",
                      "opts": [
                          "$1110$",
                          "$1001$",
                          "$1000$",
                          "$1011$"
                      ],
                      "ans": 1,
                      "exp": "$B_3=1$, $B_2=1\\oplus 1=0$, $B_1=0\\oplus 0=0$, $B_0=0\\oplus 1=1 \\Rightarrow 1001$ ($9_{10}$)."
                  },
                  {
                      "q": "[Q079] In a BCD-to-Excess-3 code converter with BCD inputs $A, B, C, D$ ($A$ MSB) and Excess-3 outputs $w, x, y, z$ ($w$ MSB), what is the simplified equation for $z$?",
                      "tag": "Code Converters",
                      "opts": [
                          "$z = C' D'$",
                          "$z = D'$",
                          "$z = D$",
                          "$z = C \\oplus D$"
                      ],
                      "ans": 1,
                      "exp": "Excess-3 adds $3$ (odd, LSB $= 1$), so adding $+1$ to LSB $D$ simply inverts the LSB: $z = D'$."
                  },
                  {
                      "q": "[Q080] What is the fundamental structural difference between a combinational circuit and a sequential circuit?",
                      "tag": "Sequential Logic Basics",
                      "opts": [
                          "Combinational circuits always consume more clock power than sequential circuits",
                          "Sequential circuits cannot contain basic AND, OR, or NOT gates",
                          "A sequential circuit has storage elements and feedback so outputs depend on both present inputs and past state, whereas a combinational circuit depends only on present inputs",
                          "Combinational outputs depend on past clock edges via memory feedback"
                      ],
                      "ans": 2,
                      "exp": "Sequential circuits feed stored state $Q(t)$ back into next-state combinational logic, introducing time history."
                  },
                  {
                      "q": "[Q081] In a NOR-gate SR latch with inputs $S$ and $R$, what is the invalid/forbidden input condition?",
                      "tag": "Latches",
                      "opts": [
                          "$S = 1$ and $R = 0$, which resets the latch",
                          "$S = 0$ and $R = 0$, which forces $Q = Q' = 1$",
                          "$S = 1$ and $R = 1$, which forces both $Q = 0$ and $Q' = 0$",
                          "$S = 0$ and $R = 1$, which sets both outputs to $1$"
                      ],
                      "ans": 2,
                      "exp": "In cross-coupled NOR gates, $S=R=1$ forces both NOR outputs to <code class=\"de-code-chip\">0</code>, destroying complementarity ($Q = Q' = 0$) and causing a race if dropped simultaneously."
                  },
                  {
                      "q": "[Q082] In a NAND-gate $\\overline{S}\\overline{R}$ latch (active-low set/reset), what input combination holds the previous state?",
                      "tag": "Latches",
                      "opts": [
                          "$\\overline{S} = 0$ and $\\overline{R} = 1$",
                          "$\\overline{S} = 0$ and $\\overline{R} = 0$",
                          "$\\overline{S} = 1$ and $\\overline{R} = 1$",
                          "$\\overline{S} = 1$ and $\\overline{R} = 0$"
                      ],
                      "ans": 2,
                      "exp": "An active-low $\\overline{S}\\overline{R}$ NAND latch rests idle (Hold) at <code class=\"de-code-chip\">11</code>, sets on <code class=\"de-code-chip\">01</code>, resets on <code class=\"de-code-chip\">10</code>, and forbids <code class=\"de-code-chip\">00</code>."
                  },
                  {
                      "q": "[Q083] How does a gated D latch behave when its enable input $E$ is asserted ($E=1$) versus deasserted ($E=0$)?",
                      "tag": "Latches",
                      "opts": [
                          "When $E=1$, $Q$ toggles continuously at half the frequency",
                          "When $E=1$, $Q$ is transparent and tracks $D$; when $E=0$, $Q$ holds its last latched value regardless of $D$",
                          "When $E=0$, $Q$ is reset asynchronously to <code class=\"de-code-chip\">0</code>",
                          "It captures $D$ strictly on the rising edge of $E$ and ignores $D$ while $E=1$"
                      ],
                      "ans": 1,
                      "exp": "A D latch is level-sensitive: transparent across the entire active level ($E=1$) and frozen when disabled ($E=0$)."
                  },
                  {
                      "q": "[Q084] What is the characteristic equation ($Q(t+1)$) of a D flip-flop?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$Q(t+1) = D'$",
                          "$Q(t+1) = D$",
                          "$Q(t+1) = D + Q(t)$",
                          "$Q(t+1) = D \\oplus Q(t)$"
                      ],
                      "ans": 1,
                      "exp": "On every active clock edge, a D (Data/Delay) flip-flop loads the sampled input $D$ directly to $Q$: $Q(t+1) = D$."
                  },
                  {
                      "q": "[Q085] What is the characteristic equation ($Q(t+1)$) of a JK flip-flop?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$Q(t+1) = J' Q + K Q'$",
                          "$Q(t+1) = J Q' + K' Q$",
                          "$Q(t+1) = J Q + K' Q'$",
                          "$Q(t+1) = J + K' Q$"
                      ],
                      "ans": 1,
                      "exp": "K-map reduction of JK transitions gives $Q(t+1) = JQ' + K'Q$ ($J$ sets from $Q=0$; $K'=0 \\Rightarrow K=1$ resets from $Q=1$)."
                  },
                  {
                      "q": "[Q086] What is the characteristic equation ($Q(t+1)$) of a T (Toggle) flip-flop?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$Q(t+1) = T \\cdot Q'$",
                          "$Q(t+1) = T \\odot Q = TQ + T'Q'$",
                          "$Q(t+1) = T \\oplus Q = T'Q + TQ'$",
                          "$Q(t+1) = T + Q$"
                      ],
                      "ans": 2,
                      "exp": "When $T=0$, output holds $Q$; when $T=1$, output complements to $Q'$: $Q(t+1) = T \\oplus Q$."
                  },
                  {
                      "q": "[Q087] In the excitation table for a JK flip-flop, what values of $(J, K)$ cause a state transition from $Q(t) = 0$ to $Q(t+1) = 1$?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$J = 0$ and $K = X$",
                          "$J = 1$ and $K = X$ (don't care)",
                          "$J = X$ and $K = 1$",
                          "$J = 1$ and $K = 0$ only"
                      ],
                      "ans": 1,
                      "exp": "From $Q=0$, both Set ($J=1, K=0$) and Toggle ($J=1, K=1$) reach $Q(t+1)=1$, so $J=1, K=X$."
                  },
                  {
                      "q": "[Q088] In the excitation table for an SR flip-flop, what values of $(S, R)$ cause a transition from $Q(t) = 1$ to $Q(t+1) = 0$?",
                      "tag": "Flip-Flops",
                      "opts": [
                          "$S = 0$ and $R = X$",
                          "$S = 1$ and $R = 0$",
                          "$S = X$ and $R = 1$",
                          "$S = 0$ and $R = 1$"
                      ],
                      "ans": 3,
                      "exp": "Unlike JK (which can toggle on <code class=\"de-code-chip\">11</code>), $S=R=1$ is forbidden in SR, so resetting $1 \\rightarrow 0$ strictly requires $S=0, R=1$."
                  },
                  {
                      "q": "[Q089] What causes the race-around condition in a level-triggered JK flip-flop?",
                      "tag": "Race-Around Condition",
                      "opts": [
                          "$J = 1$ and $K = 1$ while the clock pulse remains at logic $1$ for a duration longer than the flip-flop propagation delay",
                          "Clock pulse width being shorter than propagation delay ($t_p \\lt  t_{pd}$)",
                          "$J$ and $K$ arriving synchronously with zero skew on a negative-edge FF",
                          "$J = 0$ and $K = 0$ while $CLK = 0$"
                      ],
                      "ans": 0,
                      "exp": "With $J=K=1$ and $t_{pw} \\gt  t_{pd}$, the inverted output feeds back before the clock drops, causing uncontrolled multiple toggles."
                  },
                  {
                      "q": "[Q090] How does a Master-Slave JK flip-flop prevent the race-around condition?",
                      "tag": "Race-Around Condition",
                      "opts": [
                          "It adds a $RC$ delay larger than $10\\times$ the clock period to slow down $Q$",
                          "It eliminates feedback between $Q$ and input gates altogether",
                          "It disables $J=K=1$ internally by treating <code class=\"de-code-chip\">11</code> as Hold",
                          "It uses two latches (master and slave) clocked with opposite polarity so the slave isolates the output while the master samples inputs"
                      ],
                      "ans": 3,
                      "exp": "Because master is transparent on $CLK=1$ while slave holds isolated (and updates $Q$ on $CLK=0$), feedback changes never circle back while master is open."
                  },
                  {
                      "q": "[Q091] When converting a JK flip-flop into a D flip-flop, what input equations are used for $J$ and $K$ in terms of $D$?",
                      "tag": "Flip-Flop Conversions",
                      "opts": [
                          "$J = D$ and $K = D$",
                          "$J = D'$ and $K = D$",
                          "$J = D$ and $K = D'$",
                          "$J = D \\oplus Q$ and $K = D$"
                      ],
                      "ans": 2,
                      "exp": "When $D=1$, $(J,K)=(1,0)$ sets $Q=1$; when $D=0$, $(J,K)=(0,1)$ resets $Q=0$. Thus $J=D, K=D'$."
                  },
                  {
                      "q": "[Q092] When converting a JK flip-flop into a T flip-flop, how are $J$ and $K$ connected to input $T$?",
                      "tag": "Flip-Flop Conversions",
                      "opts": [
                          "$J = 1$ and $K = T$",
                          "$J = T \\oplus Q$ and $K = T$",
                          "$J = T$ and $K = T$ (tied together to $T$)",
                          "$J = T$ and $K = T'$"
                      ],
                      "ans": 2,
                      "exp": "$T=0 \\Rightarrow J=K=0$ (Hold); $T=1 \\Rightarrow J=K=1$ (Toggle)."
                  },
                  {
                      "q": "[Q093] When converting a D flip-flop into a T flip-flop, what Boolean expression drives the $D$ input?",
                      "tag": "Flip-Flop Conversions",
                      "opts": [
                          "$D = T + Q'$",
                          "$D = T \\odot Q$",
                          "$D = T'$",
                          "$D = T \\oplus Q = T'Q + TQ'$"
                      ],
                      "ans": 3,
                      "exp": "Desired next state $Q(t+1) = T \\oplus Q$, and $D = Q(t+1)$ directly gives $D = T \\oplus Q$."
                  },
                  {
                      "q": "[Q094] When converting a T flip-flop into a D flip-flop, what Boolean expression drives the $T$ input?",
                      "tag": "Flip-Flop Conversions",
                      "opts": [
                          "$T = D \\oplus Q = D'Q + DQ'$",
                          "$T = D \\cdot Q'$",
                          "$T = D$",
                          "$T = D \\odot Q$"
                      ],
                      "ans": 0,
                      "exp": "A T flip-flop must toggle iff desired next state $D$ differs from present state $Q$: $T = D \\oplus Q$."
                  },
                  {
                      "q": "[Q095] What is the primary architectural difference between a Moore state machine and a Mealy state machine?",
                      "tag": "Finite State Machines",
                      "opts": [
                          "Moore machines always require fewer states than Mealy machines",
                          "Moore outputs depend only on the current state, whereas Mealy outputs depend on both the current state and present inputs",
                          "Moore outputs change asynchronously inside the clock cycle whenever inputs change",
                          "Mealy machines have no state flip-flops and are purely combinational"
                      ],
                      "ans": 1,
                      "exp": "Moore: $Z = g(Q)$ (synchronous outputs). Mealy: $Z = g(Q, X)$ (reacts immediately in the same cycle, often with fewer states)."
                  },
                  {
                      "q": "[Q096] Why are Mealy machine outputs sometimes more prone to glitches/timing issues than Moore machine outputs?",
                      "tag": "Finite State Machines",
                      "opts": [
                          "Because Mealy outputs depend only on $Q$, hiding input changes for 1 cycle",
                          "Because Mealy machines double the setup time of state flip-flops",
                          "Because Mealy machines cannot support one-hot state encoding",
                          "Because Mealy outputs are a combinational function of external inputs as well as state, so input transitions mid-cycle can pass directly to the output"
                      ],
                      "ans": 3,
                      "exp": "Direct combinational input-to-output paths in Mealy FSMs expose asynchronous/skewed input glitches straight to downstream interfaces."
                  },
                  {
                      "q": "[Q097] In a 4-bit Serial-In Serial-Out (SISO) shift register, how many clock pulses are required to shift a 4-bit word completely into the register and then shift all 4 bits out serially?",
                      "tag": "Shift Registers",
                      "opts": [
                          "$4$ clock pulses total to both load and empty all 4 bits",
                          "$4$ clock pulses to load the 4 bits and $4$ additional clock pulses to shift all $4$ bits out",
                          "$2$ clock pulses to load and $2$ to shift out",
                          "$1$ clock pulse to load and $4$ clock pulses to shift out"
                      ],
                      "ans": 1,
                      "exp": "First $4$ cycles populate the 4 flip-flops (with $b_0$ appearing at the serial output on edge 4, or $n$ load + $n$ unload cycles in full frame transfer)."
                  },
                  {
                      "q": "[Q098] How many distinct states does an $n$-bit Johnson (twisted-ring) counter cycle through?",
                      "tag": "Counters",
                      "opts": [
                          "$2^n - 1$ states",
                          "$n$ states",
                          "$2^n$ states",
                          "$2n$ states"
                      ],
                      "ans": 3,
                      "exp": "Feeding $\\overline{Q}_{n-1}$ back into $D_0$ walks $n$ ones through (<code class=\"de-code-chip\">0000</code> $\\rightarrow$ <code class=\"de-code-chip\">1111</code>) then $n$ zeros (<code class=\"de-code-chip\">1111</code> $\\rightarrow$ <code class=\"de-code-chip\">0000</code>), spanning $2n$ states."
                  },
                  {
                      "q": "[Q099] How many distinct states does an $n$-bit Ring counter have in its intended cycle?",
                      "tag": "Counters",
                      "opts": [
                          "$n - 1$ states",
                          "$n$ states",
                          "$2^n$ states",
                          "$2n$ states"
                      ],
                      "ans": 1,
                      "exp": "A single rotating <code class=\"de-code-chip\">1</code> (one-hot shift ring) visits exactly $n$ unique states before repeating."
                  },
                  {
                      "q": "[Q100] In a 4-bit asynchronous (ripple) up counter built from negative-edge-triggered flip-flops, what drives the clock input of flip-flop $i$ ($i \\gt  0$)?",
                      "tag": "Counters",
                      "opts": [
                          "An external Gray-code look-ahead decoder",
                          "An $i$-input combinational AND of all previous stages clocked by $CLK$",
                          "The global system clock wired equally to all flip-flops",
                          "The $Q$ (or $Q'$) output of the preceding flip-flop stage, causing carries/toggles to ripple stage by stage"
                      ],
                      "ans": 3,
                      "exp": "In a ripple counter, each bit transitions on the toggling output edge ($1\\rightarrow 0$ of $Q_{i-1}$ on negative-edge FFs) of the prior flip-flop."
                  },
                  {
                      "q": "[Q101] How many flip-flops are required to construct a decade (BCD) counter that counts from $0$ ($0000$) through $9$ ($1001$) and recycles to $0$?",
                      "tag": "Counters",
                      "opts": [
                          "$5$ flip-flops",
                          "$4$ flip-flops",
                          "$3$ flip-flops",
                          "$10$ flip-flops"
                      ],
                      "ans": 1,
                      "exp": "Representing $10$ states ($0\\dots 9$) requires $\\lceil \\log_2 10 \\rceil = 4$ flip-flops ($2^3 = 8 \\lt  10 \\le 16 = 2^4$)."
                  },
                  {
                      "q": "[Q102] How does a 2D coincident decoding scheme reduce decoder complexity in a memory array of $2^{10} = 1024$ words?",
                      "tag": "Memory & PLDs",
                      "opts": [
                          "It splits the 10-bit address into two 5-bit row and column decoders (32 rows × 32 columns) instead of one 10-to-1024 decoder",
                          "It eliminates row decoders and uses a single 1-to-1024 ring counter",
                          "It stores two bits per wire without any wordline drivers",
                          "It requires ten 1-to-2 decoders driving $1024$ 10-input AND gates"
                      ],
                      "ans": 0,
                      "exp": "Two $5\\text{-to-}32$ decoders use $2 \\times 32 = 64$ 5-input gates instead of $1024$ 10-input gates—dramatically saving area and fan-in."
                  },
                  {
                      "q": "[Q103] What error detection and correction capability does a Single-Error Correction, Double-Error Detection (SEC-DED) Hamming code provide?",
                      "tag": "Memory & PLDs",
                      "opts": [
                          "It corrects both single-bit and double-bit errors automatically",
                          "It detects single-bit errors only and cannot locate them",
                          "It corrects any burst error up to 8 bits using a single parity bit",
                          "It corrects any single-bit error and detects (without correcting) any double-bit error"
                      ],
                      "ans": 3,
                      "exp": "Adding an overall parity bit $P$ to Hamming SEC creates SEC-DED: $C\\neq 0, P=1$ fixes 1-bit errors; $C\\neq 0, P=0$ flags uncorrectable 2-bit errors."
                  },
                  {
                      "q": "[Q104] How do Programmable Logic Arrays (PLAs) differ from Programmable Array Logics (PALs)?",
                      "tag": "Memory & PLDs",
                      "opts": [
                          "A PAL has both programmable AND and OR arrays, whereas a PLA fixes the OR plane",
                          "A PLA has a programmable AND array and a programmable OR array, whereas a PAL has a programmable AND array and a fixed OR array",
                          "A PLA has fixed AND and programmable OR arrays (same as a ROM)",
                          "Neither a PLA nor a PAL supports shared product terms across outputs"
                      ],
                      "ans": 1,
                      "exp": "ROM = fixed AND + programmable OR; PAL = programmable AND + fixed OR; PLA = both AND and OR planes programmable."
                  },
                  {
                      "q": "[Q105] In a Read-Only Memory (ROM) with $k$ address inputs and $n$ data outputs, how many minterms (decoders/AND terms) are generated internally and what is the bit capacity of the ROM?",
                      "tag": "Memory & PLDs",
                      "opts": [
                          "It decodes $2^k$ words and stores $k \\times 2^n$ bits",
                          "It decodes $2^k$ words and stores $2^k \\times n$ bits",
                          "It decodes $2n$ words and stores $2^n \\times k$ bits",
                          "It decodes $k$ words and stores $k \\times n$ bits"
                      ],
                      "ans": 1,
                      "exp": "A $k$-input decoder inside a $2^k \\times n$ ROM generates all $2^k$ minterms (wordlines), each storing an $n$-bit word."
                  }
              ]
          }
      ]
  },

  /* ══════════════════════════════════════════════════════
     SUBJECT 2: VERILOG HDL (IEEE 1364) (20 Questions)
  ══════════════════════════════════════════════════════ */
  verilog: {
    title: "Verilog HDL (IEEE 1364)",
    topics: [
    {
        "id": "verilog_all",
        "title": "All Verilog HDL Questions (128 Practice Bank)",
        "questions": [
            {
                "q": "What are the four logic value levels in Verilog HDL?",
                "opts": [
                    "Evaluates to x, which is treated as FALSE by the if statement!",
                    "xxxxxxx1 zzzzzzz1",
                    "0, 1, x (unknown), and z (high impedance)",
                    "c c"
                ],
                "ans": 2,
                "exp": "Verilog models 4-state hardware logic: 0 (logic low), 1 (logic high), x (unknown/uninitialized/contention), and z (high-impedance/floating).",
                "topic": "Data Types & Literals"
            },
            {
                "q": "What is the fundamental difference between wire and reg in Verilog?",
                "opts": [
                    "11 1",
                    ".5",
                    "A dot-separated path traversing module instances; legal in testbenches/simulation, NOT synthesizable in RTL",
                    "wire represents a physical connection driven by continuous assignments or gates; reg holds a value assigned inside procedural blocks"
                ],
                "ans": 3,
                "exp": "A wire does not store state and must be continuously driven. A reg is a variable assigned inside always or initial blocks—it does NOT necessarily synthesize to a hardware flip-flop (it can synthesize to combinational logic too).",
                "topic": "Data Types & Literals"
            },
            {
                "q": "What are the default initial values of an undriven wire and an uninitialized reg at simulation time 0?",
                "opts": [
                    "wire resolves to x; wand resolves to 0; wor resolves to 1",
                    "xxxxxxx1 zzzzzzz1",
                    "z for wire; x for reg",
                    "5"
                ],
                "ans": 2,
                "exp": "An undriven wire floats at high impedance ( z ), while an uninitialized reg starts as unknown ( x ).",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = 4'b1011;\n  $display(\"%b\", a);\nend",
                "opts": [
                    "00111100",
                    "if-else-if synthesizes to a priority encoder (chained muxes); a parallel case synthesizes to a balanced multiplexer",
                    "00001011",
                    "ANSI-style declares port directions, types, and widths directly inside the module port list without repeating port names"
                ],
                "ans": 2,
                "exp": "When a smaller unsigned literal ( 4'b1011 ) is assigned to a wider 8-bit vector, Verilog zero-extends the left (MSB) bits.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [7:0] a, b;\ninitial begin\n  a = 8'bx1;\n  b = 8'bz1;\n  $display(\"%b %b\", a, b);\nend",
                "opts": [
                    "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits",
                    "Modeling one-hot FSMs or priority encoders cleanly and compactly",
                    "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs",
                    "xxxxxxx1 zzzzzzz1"
                ],
                "ans": 3,
                "exp": "In sized literals, if the leftmost explicitly written bit is x or z , Verilog left-pads the remaining MSBs with x or z respectively (not 0 ).",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 8'hA5;\n  $display(\"%h\", a);\nend",
                "opts": [
                    "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits",
                    "5",
                    "0 1 0",
                    "y remains 0 (the 3-unit pulse is filtered out by inertial delay)"
                ],
                "ans": 1,
                "exp": "When assigning a wider value ( 8'hA5 = 8'b1010_0101 ) to a narrower 4-bit target, Verilog truncates the upper MSBs and keeps the lower 4 bits ( 4'h5 ).",
                "topic": "Data Types & Literals"
            },
            {
                "q": "How many bits does each x or z digit represent in binary, octal, and hexadecimal literals respectively?",
                "opts": [
                    "1 bit in binary, 3 bits in octal, and 4 bits in hexadecimal",
                    "tri0 pulls undriven nets to 0; tri1 pulls undriven nets to 1; trireg retains the last driven value capacitively",
                    "wire resolves to x; wand resolves to 0; wor resolves to 1",
                    "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment"
                ],
                "ans": 0,
                "exp": "For example, 12'hx sets all 12 bits to x , whereas 12'h0x sets the lower 4 bits to x and upper 8 bits to 0 .",
                "topic": "Data Types & Literals"
            },
            {
                "q": "What is the default bit width and signedness of an unsized plain decimal literal like 42 in Verilog?",
                "opts": [
                    "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs",
                    "At least 32 bits, signed",
                    "5",
                    "The 4-bit signal connects to the lower 4 bits [3:0] and the upper 4 bits [7:4] are zero-extended (or sign-extended if signed)"
                ],
                "ans": 1,
                "exp": "Unsized decimal literals without a base specifier are treated as signed integers of at least 32 bits, whereas based literals without s (like 'd42 or 'h2A ) are unsigned.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Find the output of the following Verilog code:\n\ninteger i;\nreg [31:0] r;\ninitial begin\n  i = -1;\n  r = -1;\n  $display(\"%0d %0d\", i, r);\nend",
                "opts": [
                    "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment",
                    "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance",
                    "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
                    "-1 4294967295"
                ],
                "ans": 3,
                "exp": "integer is a 32-bit signed variable, so -1 prints as -1 . reg [31:0] is unsigned by default, so two's complement 32'hFFFF_FFFF prints as 4294967295 .",
                "topic": "Data Types & Literals"
            },
            {
                "q": "What is the difference between time and realtime variables in Verilog?",
                "opts": [
                    "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
                    "time is a 64-bit unsigned integer; realtime is a double-precision floating-point number",
                    "Use disable <block_name>; on a named begin...end block",
                    "Synthesis tools ignore # delays completely, which can cause pre-synthesis simulation to mask race conditions or differ from post-synthesis netlists"
                ],
                "ans": 1,
                "exp": "time truncates/rounds fractional delays to integers, whereas realtime preserves fractional simulation time values.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Which of the following is an ILLEGAL Verilog identifier?\n\n// A) _data_bus\n// B) bus$1\n// C) 1_bus\n// D) \\1_bus ",
                "opts": [
                    "-1 4294967295",
                    "1_bus",
                    "5",
                    "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance"
                ],
                "ans": 1,
                "exp": "Simple Verilog identifiers must start with a letter or underscore ( _ ), never a digit or $ . Escaped identifiers starting with \\ and ending with whitespace (like \\1_bus ) can start with a digit.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "How is a 256-word by 8-bit memory array declared in Verilog?\n\nreg [7:0] mem [0:255];",
                "opts": [
                    "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
                    "0 then 16",
                    "Multiple bits can change simultaneously (e.g., 0111 -> 1000), and routing skew can cause the destination clock to sample a mix of old and new bits (corrupted value)",
                    "reg [7:0] mem [0:255];"
                ],
                "ans": 3,
                "exp": "The vector width ( [7:0] ) goes before the identifier, and the array depth ( [0:255] ) goes after the identifier.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "What is the difference between wire , wand , and wor when two equal-strength drivers drive 0 and 1 simultaneously?",
                "opts": [
                    "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
                    "rst_n is omitted from the sensitivity list so reset is only sampled on posedge clk",
                    "wire resolves to x; wand resolves to 0; wor resolves to 1",
                    "Evaluates to x, which is treated as FALSE by the if statement!"
                ],
                "ans": 2,
                "exp": "wire produces contention ( x ), wand models wired-AND (0 dominates), and wor models wired-OR (1 dominates).",
                "topic": "Data Types & Literals"
            },
            {
                "q": "What is the purpose of tri0 , tri1 , and trireg net types?",
                "opts": [
                    "bufif1 passes in when ctrl == 1 (else z); bufif0 passes in when ctrl == 0 (else z)",
                    "tri0 pulls undriven nets to 0; tri1 pulls undriven nets to 1; trireg retains the last driven value capacitively",
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside",
                    "GREATER_OR_EQ"
                ],
                "ans": 1,
                "exp": "tri0 and tri1 model resistive pulldown/pullup nets (pull strength when drivers are z ), while trireg models charge storage on capacitive nodes.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 4'b1101;\n  $display(\"%b %b\", a[3:2], a[0]);\nend",
                "opts": [
                    "Evaluates to x, which is treated as FALSE by the if statement!",
                    "Real hardware only has 0 and 1 states, so synthesis tools cannot synthesize 4-state x/z comparisons (and typically treat === as ==)",
                    "11 1",
                    "Its iteration bounds must be statically determinable constants at elaboration/synthesis time"
                ],
                "ans": 2,
                "exp": "Bit 3 is the MSB ( 1 ), bit 2 is 1 , bit 1 is 0 , and bit 0 is the LSB ( 1 ).",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Find the output of the following Verilog-2001 indexed part-select code:\n\nreg [15:0] bus = 16'hABCD;\ninteger idx = 4;\ninitial begin\n  $display(\"%h %h\", bus[idx +: 4], bus[idx + 3 -: 4]);\nend",
                "opts": [
                    "c c",
                    "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable",
                    "FALSE",
                    "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment"
                ],
                "ans": 0,
                "exp": "bus[4 +: 4] selects 4 bits starting at bit 4 going up: bus[7:4] = 4'hC . bus[7 -: 4] selects 4 bits starting at bit 7 going down: bus[7:4] = 4'hC .",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Why is bus[i+3 : i] illegal when i is a non-constant variable, and how does Verilog-2001 fix it?",
                "opts": [
                    "It asserts reset immediately without needing a clock, but synchronizes reset release to posedge clk to prevent recovery/removal metastability",
                    "By assigning the result to an implicit internal variable with the exact same name as the function",
                    "A function whose inputs are constants and that has no side effects or hierarchical references; used at elaboration time to compute parameter/width values",
                    "Standard part-selects require constant bounds; Verilog-2001 indexed part-selects (+: and -:) allow a variable base with a constant width"
                ],
                "ans": 3,
                "exp": "Replacing bus[i+3 : i] with bus[i +: 4] guarantees a fixed hardware bus width of 4 bits at synthesis time.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "What happens if you assign a string literal \"Hi\" (16 bits) to reg [7:0] c; ?",
                "opts": [
                    "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs",
                    "a = 1, b = 0 (values swap cleanly)",
                    "It is right-justified and truncated on the left, storing only 'i' (8'h69)",
                    "1"
                ],
                "ans": 2,
                "exp": "In Verilog, string literals are unsigned ASCII bit vectors. Assigning to a narrower vector keeps the rightmost characters (LSBs) and truncates the leftmost characters.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Which real literal is INVALID in Verilog?\n\n// A) 0.5\n// B) 1.2e-3\n// C) .5\n// D) 23E4",
                "opts": [
                    "case matches 0/1/x/z literally; casez treats z and ? as don't-cares; casex treats x, z, and ? as don't-cares",
                    "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order",
                    ".5",
                    "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output"
                ],
                "ans": 2,
                "exp": "Verilog requires at least one digit on BOTH sides of a decimal point in fixed-point/real literals (so 0.5 is valid, but .5 and 5. are illegal).",
                "topic": "Data Types & Literals"
            },
            {
                "q": "What does `default_nettype none do when placed at the top of a Verilog file?",
                "opts": [
                    "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)",
                    "Use blocking (=) for combinational logic and non-blocking (<=) for sequential (clocked) logic",
                    "Disables implicit 1-bit wire creation for undeclared signals, turning typos into compile errors",
                    "1ns is the time unit, 10ps (0.01ns) is the time precision; #2.346 rounds to 2.35ns"
                ],
                "ans": 2,
                "exp": "By default, Verilog silently creates a 1-bit implicit wire for any undeclared identifier in a port connection or continuous assignment. Setting `default_nettype none catches misspelled signal names immediately.",
                "topic": "Data Types & Literals"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b %b\", &a, |a, ^a);\nend",
                "opts": [
                    "0 1 0",
                    "It is right-justified and truncated on the left, storing only 'i' (8'h69)",
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
                    "0010 1"
                ],
                "ans": 0,
                "exp": "Unary reduction operators reduce a vector to 1 bit: &a (AND all bits) = 0 , |a (OR all bits) = 1 , ^a (XOR / even parity) = 0 .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b10x0;\nreg [3:0] b = 4'b10x0;\ninitial begin\n  $display(\"%b %b\", (a == b), (a === b));\nend",
                "opts": [
                    "1: 0, 2: 0, 3: 1",
                    "a = 1, b = 0 (values swap cleanly)",
                    "x 1",
                    "BRANCH_1"
                ],
                "ans": 2,
                "exp": "Logical equality ( == ) returns x if any compared bit is x or z . Case equality ( === ) compares all 4 states literally, returning 1 .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Why should === and !== NEVER be used in synthesizable RTL code?",
                "opts": [
                    "@(posedge sig) is edge-sensitive (waits for a transition to 1); wait(sig == 1'b1) is level-sensitive (proceeds immediately if sig is already 1)",
                    "Multi-driver error in synthesis and race condition / x-conflict in simulation",
                    "reg [7:0] mem [0:255];",
                    "Real hardware only has 0 and 1 states, so synthesis tools cannot synthesize 4-state x/z comparisons (and typically treat === as ==)"
                ],
                "ans": 3,
                "exp": "=== and !== are meant for testbench checking (e.g., detecting x or z on DUT outputs), not synthesizable RTL.",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b\", ~a, !a);\nend",
                "opts": [
                    "Synthesis tools ignore # delays completely, which can cause pre-synthesis simulation to mask race conditions or differ from post-synthesis netlists",
                    "0101 0",
                    "0 1 0",
                    "A begin ... end block"
                ],
                "ans": 1,
                "exp": "~ is bitwise NOT (inverts every bit: 0101 ). ! is logical NOT (treats non-zero a as true and returns 1-bit 0 ).",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = {2{2'b10}, 4'hF};\n  $display(\"%b\", a);\nend",
                "opts": [
                    "10101111",
                    "initial executes once starting at time 0; always repeats continuously throughout simulation",
                    "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment",
                    "Synthesis tools obey the pragmas while simulators ignore them, creating simulation-vs-synthesis mismatches"
                ],
                "ans": 0,
                "exp": "{2{2'b10}} replicates 2'b10 twice to produce 4'b1010 , which is concatenated with 4'b1111 to yield 8'b10101111 .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -8'd16; // 8'b1111_0000\ninitial begin\n  $display(\"%b %b\", (a >> 2), (a >>> 2));\nend",
                "opts": [
                    "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance",
                    "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
                    "Assign default values to all outputs at the top of the always block, OR cover every branch (complete if-else and default in case)",
                    "00111100 11111100"
                ],
                "ans": 3,
                "exp": "Logical right shift ( >> ) always shifts in 0 s. Arithmetic right shift ( >>> ) sign-extends the MSB ( 1 ) when the operand is declared signed .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [7:0] a = 8'b1111_0000; // unsigned!\ninitial begin\n  $display(\"%b\", (a >>> 2));\nend",
                "opts": [
                    "00111100",
                    "To conditionally or iteratively instantiate modules, nets, or always blocks at elaboration time based on parameters",
                    "assign/deassign only apply to regs and are overridden by force/release; force/release apply to both nets and regs and have highest priority",
                    "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)"
                ],
                "ans": 0,
                "exp": "Arithmetic right shift ( >>> ) ONLY sign-extends if the left operand is signed . For an unsigned operand, >>> behaves identically to logical shift >> .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg signed [3:0] a = -4'sd2; // 4'b1110\nreg        [3:0] b =  4'd1;  // 4'b0001\ninitial begin\n  if (a < b)\n    $display(\"LESS\");\n  else\n    $display(\"GREATER_OR_EQ\");\nend",
                "opts": [
                    "Only a net type (such as wire)",
                    "GREATER_OR_EQ",
                    "It automatically includes all signals read inside the block, preventing incomplete sensitivity lists and sim-vs-synth mismatches",
                    "11 1"
                ],
                "ans": 1,
                "exp": "In Verilog, if ANY operand in a relational or arithmetic expression is unsigned ( b ), the ENTIRE expression is evaluated as unsigned! Thus 4'b1110 (14) is NOT less than 4'b0001 (1).",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg signed [3:0] a = -4'sd1; // 4'b1111\nreg signed [7:0] b;\ninitial begin\n  b = {a};\n  $display(\"%0d\", b);\nend",
                "opts": [
                    "$stop pauses simulation and enters interactive debug mode; $finish terminates the simulator and exits",
                    "15",
                    "A registered output FSM computes outputs from next_state and registers them on posedge clk, eliminating output combinational delay and glitches",
                    "Using the built-in constant system function $clog2(DEPTH)"
                ],
                "ans": 1,
                "exp": "A concatenation {...} is ALWAYS unsigned in Verilog, regardless of whether its operands are signed! So {a} is unsigned 4'b1111 , which zero-extends to 8'd15 .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'd15;\nreg [3:0] b = 4'd1;\nreg [4:0] sum1, sum2;\ninitial begin\n  sum1 = a + b;\n  sum2 = (a + b) >> 1;\n  $display(\"%0d %0d\", sum1, sum2);\nend",
                "opts": [
                    "6",
                    "16 8",
                    "tri0 pulls undriven nets to 0; tri1 pulls undriven nets to 1; trireg retains the last driven value capacitively",
                    "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order"
                ],
                "ans": 1,
                "exp": "In both assignments, the 5-bit LHS widens the context of a + b to 5 bits before addition ( 15 + 1 = 16 = 5'b10000 ). Then sum2 = 5'b10000 >> 1 = 8 .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'd15;\nreg [3:0] b = 4'd1;\ninitial begin\n  $display(\"%0d\", (a + b));\n  $display(\"%0d\", (a + b) + 5'd0);\nend",
                "opts": [
                    "Without automatic, recursive calls overwrite the single static copy of argument n and the return variable",
                    "0 then 16",
                    "assign {cout, sum} = a + b + cin;",
                    "Disables implicit 1-bit wire creation for undeclared signals, turning typos into compile errors"
                ],
                "ans": 1,
                "exp": "Inside $display , (a + b) is self-determined with max operand width = 4 bits, so 15 + 1 wraps to 0 . Adding 5'd0 forces 5-bit evaluation, producing 16 .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg sel = 1'bx;\nreg [3:0] y;\ninitial begin\n  y = sel ? 4'b1010 : 4'b1100;\n  $display(\"%b\", y);\nend",
                "opts": [
                    "x",
                    "Synthesis tools obey the pragmas while simulators ignore them, creating simulation-vs-synthesis mismatches",
                    "@10: a=0 b=0",
                    "1xx0"
                ],
                "ans": 3,
                "exp": "When the condition of the ternary operator ( ?: ) is x or z , Verilog combines both branches bit-by-bit: matching bits pass through (bits 3 and 0), while differing bits become x (bits 2 and 1).",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b0110;\nreg [3:0] b = 4'b0011;\ninitial begin\n  $display(\"%b %b\", (a & b), (a && b));\nend",
                "opts": [
                    "A registered output FSM computes outputs from next_state and registers them on posedge clk, eliminating output combinational delay and glitches",
                    "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
                    "0010 1",
                    "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable"
                ],
                "ans": 2,
                "exp": "Bitwise AND ( & ) operates bit-by-bit ( 0010 ). Logical AND ( && ) evaluates truthiness of both non-zero operands and returns 1-bit 1 .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -7;\nreg signed [7:0] b =  2;\ninitial begin\n  $display(\"%0d %0d\", a / b, a % b);\nend",
                "opts": [
                    "A registered output FSM computes outputs from next_state and registers them on posedge clk, eliminating output combinational delay and glitches",
                    "0 then 16",
                    "case matches 0/1/x/z literally; casez treats z and ? as don't-cares; casex treats x, z, and ? as don't-cares",
                    "-3 -1"
                ],
                "ans": 3,
                "exp": "Integer division in Verilog truncates toward zero ( -7 / 2 = -3 ), and the modulus operator ( % ) takes the sign of the first operand ( -7 % 2 = -1 ).",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Which operator has HIGHER precedence in Verilog: bitwise AND ( & ) or equality ( == )?",
                "opts": [
                    "-1 4294967295",
                    "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined",
                    "Equality (==) has higher precedence than bitwise AND (&)",
                    "Block 1: sequential state register; Block 2: combinational next-state logic; Block 3: combinational or registered output logic"
                ],
                "ans": 2,
                "exp": "A classic Verilog bug: if (a & b == 1) parses as if (a & (b == 1)) ! Always parenthesize bitwise expressions like if ((a & b) == 1) .",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\nreg [3:0] b = 4'b1000;\ninitial begin\n  if (a & b == 4'b1000)\n    $display(\"TRUE\");\n  else\n    $display(\"FALSE\");\nend",
                "opts": [
                    "FALSE",
                    "$display prints immediately with newline; $write prints immediately without newline; $strobe prints at end of current time step; $monitor prints automatically whenever any argument changes",
                    "x 1",
                    "Assign default values to all outputs at the top of the always block, OR cover every branch (complete if-else and default in case)"
                ],
                "ans": 0,
                "exp": "Because == binds tighter than & , this evaluates as a & (b == 4'b1000) = 4'b1010 & 1'b1 = 4'b0000 (false)!",
                "topic": "Operators & Expressions"
            },
            {
                "q": "What does $signed(u) do to an unsigned vector reg [7:0] u; ?",
                "opts": [
                    "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits",
                    "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
                    "GREATER_OR_EQ",
                    "Load hexadecimal ($readmemh) or binary ($readmemb) data from a text file into a Verilog memory array"
                ],
                "ans": 0,
                "exp": "$signed() and $unsigned() change the signedness interpretation of an expression without altering its underlying bits.",
                "topic": "Operators & Expressions"
            },
            {
                "q": "What is the bit width of the expression {a, b} where a is 3 bits and b is 5 bits?",
                "opts": [
                    "8 bits",
                    "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change",
                    "a = 1, b = 0 (values swap cleanly)",
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside"
                ],
                "ans": 0,
                "exp": "Concatenation width is always the sum of the widths of its operands. Unsized constants like {a, 1} are illegal in concatenations because their width is ambiguous.",
                "topic": "Operators & Expressions"
            },
            {
                "q": "Which type of target is legal on the left-hand side of a continuous assignment ( assign ) in Verilog?",
                "opts": [
                    "1xx0",
                    "15",
                    "c c",
                    "Only a net type (such as wire)"
                ],
                "ans": 3,
                "exp": "In IEEE 1364 Verilog, continuous assignments can only drive nets ( wire , etc.), never reg variables.",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "In Verilog gate-level primitive instantiation (e.g., nand g1 (out, a, b); ), which port comes first?",
                "opts": [
                    "16 8",
                    "Assign default values to all outputs at the top of the always block, OR cover every branch (complete if-else and default in case)",
                    "The output port comes first, followed by the input ports",
                    "Modeling one-hot FSMs or priority encoders cleanly and compactly"
                ],
                "ans": 2,
                "exp": "For multi-input gates ( and , or , nand , nor , xor , xnor ), the first terminal is always the output. For buf / not , multiple outputs come first and the single input is last.",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "What is the output of a 2-input Verilog and gate primitive when its inputs are 0 and x ?",
                "opts": [
                    "At least 32 bits, signed",
                    "Synthesis tools ignore # delays completely, which can cause pre-synthesis simulation to mask race conditions or differ from post-synthesis netlists",
                    "0",
                    "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance"
                ],
                "ans": 2,
                "exp": "0 is the controlling value of an AND gate: regardless of whether the other input is 0 , 1 , x , or z , the output is definitively 0 .",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "What is the output of a 2-input Verilog or gate primitive when its inputs are 1 and z ?",
                "opts": [
                    "1",
                    "assign bus = en ? data : 1'bz;",
                    "time is a 64-bit unsigned integer; realtime is a double-precision floating-point number",
                    "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d"
                ],
                "ans": 0,
                "exp": "1 is the controlling value of an OR gate, so 1 | z evaluates to 1 .",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "What is the output of a 2-input Verilog xor gate primitive when its inputs are 0 and x ?",
                "opts": [
                    "A level-sensitive D latch",
                    "GREATER_OR_EQ",
                    "x",
                    "Standard part-selects require constant bounds; Verilog-2001 indexed part-selects (+: and -:) allow a variable base with a constant width"
                ],
                "ans": 2,
                "exp": "XOR has no controlling value; if either input is x or z , the output is always x .",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "How do you model a tri-state buffer in Verilog using a continuous assignment?\n\nassign bus = en ? data : 1'bz;",
                "opts": [
                    "a = 1, b = 1 (swap fails!)",
                    "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs",
                    "10101111",
                    "assign bus = en ? data : 1'bz;"
                ],
                "ans": 3,
                "exp": "When en is 1, bus is driven with data ; when en is 0, the driver outputs high-impedance 1'bz so another driver can use the bus.",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "In assign #5 y = a & b; , what happens if a pulses from 0 -> 1 -> 0 for only 3 time units (while b = 1 )?",
                "opts": [
                    "bufif1 passes in when ctrl == 1 (else z); bufif0 passes in when ctrl == 0 (else z)",
                    "y remains 0 (the 3-unit pulse is filtered out by inertial delay)",
                    "Simulation bug: y uses the OLD value of tmp until a second delta-cycle pass (or stays stale if tmp is missing from sensitivity)",
                    "a = 1, b = 1 (swap fails!)"
                ],
                "ans": 1,
                "exp": "Continuous assignment delays use inertial delay semantics: any input pulse shorter than the propagation delay ( #5 ) is suppressed and does not appear at the output.",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "What do the three delay numbers in buf #(2, 3, 4) b1 (y, a); represent?",
                "opts": [
                    "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change",
                    "defparam overrides parameters hierarchically from anywhere, creating elaboration-order ambiguities and unreadable dependencies",
                    "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined",
                    "Rise delay = 2, Fall delay = 3, Turn-off (to z) delay = 4"
                ],
                "ans": 3,
                "exp": "In 3-delay format #(t_rise, t_fall, t_turnoff) , the three values specify transitions to 1 , to 0 , and to z respectively.",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "What is the difference between bufif1 (out, in, ctrl) and bufif0 (out, in, ctrl) ?",
                "opts": [
                    "The 4-bit signal connects to the lower 4 bits [3:0] and the upper 4 bits [7:4] are zero-extended (or sign-extended if signed)",
                    "assign bus = en ? data : 1'bz;",
                    "Yes — a synthesizable function synthesizes into combinational logic",
                    "bufif1 passes in when ctrl == 1 (else z); bufif0 passes in when ctrl == 0 (else z)"
                ],
                "ans": 3,
                "exp": "bufif1 is an active-high tri-state buffer and bufif0 is an active-low tri-state buffer.",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "What happens when a single wire is driven by two assign statements: assign w = 1'b1; and assign w = 1'b0; ?",
                "opts": [
                    "assign/deassign only apply to regs and are overridden by force/release; force/release apply to both nets and regs and have highest priority",
                    "w resolves to 1'bx due to equal-strength (strong1 vs strong0) contention",
                    "always @(posedge clk or negedge rst_n) with if (!rst_n) q <= 1'b0; else q <= d;",
                    "10101111"
                ],
                "ans": 1,
                "exp": "Both continuous assignments default to strong drive strength; opposing equal strengths on a wire resolve to x .",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "Write a 1-line dataflow Verilog expression for a 4-bit Full Adder producing {cout, sum} from a , b , and cin .\n\nassign {cout, sum} = a + b + cin;",
                "opts": [
                    "Polarity mismatch: sensitivity triggers on negedge rst_n (active-low) but if (rst_n) checks active-high",
                    "1xx0",
                    "FALSE",
                    "assign {cout, sum} = a + b + cin;"
                ],
                "ans": 3,
                "exp": "Concatenating cout (1-bit) and sum (4-bit) makes the LHS 5 bits wide, automatically capturing the carry-out in cout .",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "In wire #5 y = a & b; vs wire y; assign #5 y = a & b; , is there any difference in delay behavior?",
                "opts": [
                    "1 bit in binary, 3 bits in octal, and 4 bits in hexadecimal",
                    "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change",
                    "A level-sensitive D latch",
                    "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment"
                ],
                "ans": 3,
                "exp": "Net declaration delays apply to the net itself whenever any driver updates it; continuous assignment delays apply only to that specific assign statement.",
                "topic": "Dataflow & Gate-Level"
            },
            {
                "q": "What is the difference between an initial block and an always block?",
                "opts": [
                    "a = 1, b = 1 (swap fails!)",
                    "x 1",
                    "initial executes once starting at time 0; always repeats continuously throughout simulation",
                    "@10: a=0 b=0"
                ],
                "ans": 2,
                "exp": "initial is used primarily for testbench stimulus and initialization (not generally synthesizable for ASICs), while always models combinational and sequential hardware.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What is the golden rule for using blocking ( = ) vs. non-blocking ( <= ) assignments in synthesizable Verilog?",
                "opts": [
                    "At least 32 bits, signed",
                    "When multiple blocks use #0, their execution order in the Inactive queue is still non-deterministic and simulator-dependent",
                    "Use blocking (=) for combinational logic and non-blocking (<=) for sequential (clocked) logic",
                    "x 1"
                ],
                "ans": 2,
                "exp": "Using <= in clocked always @(posedge clk) blocks prevents read/write race conditions between flip-flops on the same clock edge, while = in combinational blocks ensures intermediate results propagate immediately.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "Find the values of a and b after ONE rising clock edge:\n\nreg a = 1'b0, b = 1'b1;\nalways @(posedge clk) begin\n  a <= b;\n  b <= a;\nend",
                "opts": [
                    "a = 1, b = 0 (values swap cleanly)",
                    "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
                    "-3 -1",
                    "No — non-blocking assignments are illegal inside Verilog functions"
                ],
                "ans": 0,
                "exp": "Non-blocking assignments evaluate ALL right-hand sides first ( b=1, a=0 ) in the Active region, then update ALL left-hand sides simultaneously in the NBA region.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "Find the values of a and b after ONE rising clock edge:\n\nreg a = 1'b0, b = 1'b1;\nalways @(posedge clk) begin\n  a = b;\n  b = a;\nend",
                "opts": [
                    "It is legal; the output simply drives nothing (no-connect)",
                    "$stop pauses simulation and enters interactive debug mode; $finish terminates the simulator and exits",
                    "a = 1, b = 1 (swap fails!)",
                    "The 4-bit signal connects to the lower 4 bits [3:0] and the upper 4 bits [7:4] are zero-extended (or sign-extended if signed)"
                ],
                "ans": 2,
                "exp": "Blocking assignments execute sequentially: a = b immediately overwrites a with 1 , so b = a then assigns 1 to b .",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "How many flip-flops are inferred by the two always blocks below (Block 1 vs Block 2)?\n\n// Block 1 (Non-blocking)\nalways @(posedge clk) begin\n  q1 <= d;\n  q2 <= q1;\nend\n\n// Block 2 (Blocking)\nalways @(posedge clk) begin\n  q1 = d;\n  q2 = q1;\nend",
                "opts": [
                    "8 bits",
                    "Load hexadecimal ($readmemh) or binary ($readmemb) data from a text file into a Verilog memory array",
                    "GREATER_OR_EQ",
                    "Block 1 infers a 2-stage shift register (2 FFs); Block 2 infers 1 FF (q1 and q2 both capture d on the same edge)"
                ],
                "ans": 3,
                "exp": "In Block 2, q1 gets d immediately and q2 gets that same new d , collapsing the pipeline stage into parallel FFs (or a single shared FF).",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What happens if you use non-blocking assignments ( <= ) in a combinational always @(*) block?\n\nalways @(*) begin\n  tmp <= a & b;\n  y   <= tmp | c;\nend",
                "opts": [
                    "At least 32 bits, signed",
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
                    "0",
                    "Simulation bug: y uses the OLD value of tmp until a second delta-cycle pass (or stays stale if tmp is missing from sensitivity)"
                ],
                "ans": 3,
                "exp": "In combinational logic, = updates tmp immediately so y computes using the fresh value of tmp in one pass.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "Why is always @(*) (Verilog-2001) strongly preferred over manually listing signals like always @(a or b) ?",
                "opts": [
                    "Multiple bits can change simultaneously (e.g., 0111 -> 1000), and routing skew can cause the destination clock to sample a mix of old and new bits (corrupted value)",
                    "1ns is the time unit, 10ps (0.01ns) is the time precision; #2.346 rounds to 2.35ns",
                    "It automatically includes all signals read inside the block, preventing incomplete sensitivity lists and sim-vs-synth mismatches",
                    "6"
                ],
                "ans": 2,
                "exp": "Forgetting a signal in a manual sensitivity list causes simulation to miss updates, while synthesis ignores the sensitivity list and builds the full combinational gate—creating a dangerous mismatch.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What is a known limitation of Verilog-2001 always @(*) regarding function calls?",
                "opts": [
                    "Pass the registered signal through a 2-flip-flop synchronizer clocked by clk_b",
                    "-1 4294967295",
                    "0101 0",
                    "Signals read inside a called function (but not passed as arguments) are NOT automatically added to the sensitivity list"
                ],
                "ans": 3,
                "exp": "always @(*) only inspects identifiers lexically inside the block (including function arguments), not module-level variables hidden inside a function body.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "Write a synthesizable D flip-flop with an asynchronous active-low reset ( rst_n ).\n\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
                "opts": [
                    "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output",
                    "always @(posedge clk or negedge rst_n) with if (!rst_n) q <= 1'b0; else q <= d;",
                    "c c",
                    "Use blocking (=) for combinational logic and non-blocking (<=) for sequential (clocked) logic"
                ],
                "ans": 1,
                "exp": "Asynchronous resets must appear in the sensitivity list with their active edge ( negedge rst_n for active-low) and be checked first in the if statement.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "How does a synchronous reset D flip-flop differ in Verilog syntax from an asynchronous reset D flip-flop?\n\nalways @(posedge clk) begin\n  if (!rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
                "opts": [
                    "a = 1, b = 1 (swap fails!)",
                    "rst_n is omitted from the sensitivity list so reset is only sampled on posedge clk",
                    "Use disable <block_name>; on a named begin...end block",
                    "1_bus"
                ],
                "ans": 1,
                "exp": "Putting ONLY posedge clk in the sensitivity list makes rst_n synchronous to the clock.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What is wrong with the following asynchronous reset sensitivity list?\n\nalways @(posedge clk or negedge rst_n) begin\n  if (rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
                "opts": [
                    "Polarity mismatch: sensitivity triggers on negedge rst_n (active-low) but if (rst_n) checks active-high",
                    "ANSI-style declares port directions, types, and widths directly inside the module port list without repeating port names",
                    "0",
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside"
                ],
                "ans": 0,
                "exp": "The edge in the sensitivity list must match the polarity tested in the if condition ( negedge rst_n requires if (!rst_n) ).",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg a, b;\ninitial begin\n  a = 0;\n  b = 0;\n  #5 a = 1;\n  #5 b = a;\n  $display(\"@%0t: a=%b b=%b\", $time, a, b);\nend",
                "opts": [
                    "@10: a=1 b=1",
                    "No — ASIC synthesis ignores initial blocks; hardware must be initialized using an explicit reset signal",
                    "Standard part-selects require constant bounds; Verilog-2001 indexed part-selects (+: and -:) allow a variable base with a constant width",
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside"
                ],
                "ans": 0,
                "exp": "Regular delays ( #5 before the statement) delay execution sequentially: a = 1 occurs at t=5, and b = a occurs 5 units later at t=10.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "Find the output of the following Verilog code (intra-assignment delay vs regular delay):\n\nreg a, b;\ninitial begin\n  a = 1;\n  b = 0;\n  a <= #5 0;\n  b <= #5 a;\n  #10 $display(\"a=%b b=%b\", a, b);\nend",
                "opts": [
                    "They share the same static local variables and arguments, causing them to overwrite and corrupt each other's data",
                    "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
                    "=> connects matching bit-to-bit paths (same width vectors); *> connects every input bit to every output bit",
                    "a=0 b=1"
                ],
                "ans": 3,
                "exp": "With intra-assignment non-blocking delays, both RHS expressions are evaluated at t=0 ( 0 and a=1 ), and both updates are scheduled for t=5. Thus b receives 1 .",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "Find the output of the following Verilog code (intra-assignment blocking delay):\n\nreg a, b;\ninitial begin\n  a = 1;\n  b = 0;\n  a = #5 0;\n  b = #5 a;\n  $display(\"@%0t: a=%b b=%b\", $time, a, b);\nend",
                "opts": [
                    "Use disable <block_name>; on a named begin...end block",
                    "wire resolves to x; wand resolves to 0; wor resolves to 1",
                    "case matches 0/1/x/z literally; casez treats z and ? as don't-cares; casex treats x, z, and ? as don't-cares",
                    "@10: a=0 b=0"
                ],
                "ans": 3,
                "exp": "Blocking intra-assignment delay evaluates the RHS at t=0, suspends the process for 5 units, updates a = 0 at t=5, and ONLY THEN executes b = #5 a (reading a = 0 at t=5 and updating b at t=10).",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What happens if you drive the SAME reg variable from two different always blocks?",
                "opts": [
                    "6",
                    "Standard part-selects require constant bounds; Verilog-2001 indexed part-selects (+: and -:) allow a variable base with a constant width",
                    "Multi-driver error in synthesis and race condition / x-conflict in simulation",
                    "-3 -1"
                ],
                "ans": 2,
                "exp": "A signal must only be assigned inside a single always block; driving it from multiple always blocks violates single-driver synthesis rules.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [3:0] cnt;\ninitial begin\n  cnt = 4'd0;\n  repeat (3) begin\n    cnt = cnt + 4'd2;\n  end\n  $display(\"%0d\", cnt);\nend",
                "opts": [
                    "6",
                    "w resolves to 1'bx due to equal-strength (strong1 vs strong0) contention",
                    "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits",
                    "0 1 0"
                ],
                "ans": 0,
                "exp": "repeat (3) executes the loop body exactly 3 times: 0 -> 2 -> 4 -> 6.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What is the difference between @(posedge sig) and wait (sig == 1'b1) ?",
                "opts": [
                    "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable",
                    "Infinite loop without the guard (i wraps 0->1->2->3->0 and is ALWAYS <= 3)",
                    "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined",
                    "@(posedge sig) is edge-sensitive (waits for a transition to 1); wait(sig == 1'b1) is level-sensitive (proceeds immediately if sig is already 1)"
                ],
                "ans": 3,
                "exp": "If sig is already 1 when the statement is reached, wait(sig) continues without blocking, whereas @(posedge sig) blocks until the next rising edge.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What happens when you mix blocking and non-blocking assignments to the SAME variable inside one always block?",
                "opts": [
                    "input and inout must be nets (wire) internally; output can be either wire or reg",
                    "Synthesis errors and unpredictable simulation behavior",
                    "tri0 pulls undriven nets to 0; tri1 pulls undriven nets to 1; trireg retains the last driven value capacitively",
                    "=> connects matching bit-to-bit paths (same width vectors); *> connects every input bit to every output bit"
                ],
                "ans": 1,
                "exp": "Verilog coding guidelines forbid mixing = and <= on the same variable because blocking updates happen immediately in Active while non-blocking updates are deferred to NBA.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What does always #5 clk = ~clk; do if clk is NOT initialized first?",
                "opts": [
                    "clk remains x forever because ~x is x",
                    "tri0 pulls undriven nets to 0; tri1 pulls undriven nets to 1; trireg retains the last driven value capacitively",
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
                    "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)"
                ],
                "ans": 0,
                "exp": "An uninitialized reg clk; starts at x , and inverting x yields x . You must initialize clk = 0; in an initial block.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What is the difference between procedural assign / deassign and force / release ?",
                "opts": [
                    "ANSI-style declares port directions, types, and widths directly inside the module port list without repeating port names",
                    "Its iteration bounds must be statically determinable constants at elaboration/synthesis time",
                    "assign/deassign only apply to regs and are overridden by force/release; force/release apply to both nets and regs and have highest priority",
                    "00111100"
                ],
                "ans": 2,
                "exp": "force/release is commonly used in testbenches to inject faults onto internal nets or registers, overriding normal continuous and procedural assignments until release is called.",
                "topic": "Behavioral Modeling"
            },
            {
                "q": "What hardware is accidentally inferred by the combinational block below?\n\nalways @(*) begin\n  if (en)\n    y = d;\nend",
                "opts": [
                    "a=0 b=1",
                    "Multi-driver error in synthesis and race condition / x-conflict in simulation",
                    "0010 1",
                    "A level-sensitive D latch"
                ],
                "ans": 3,
                "exp": "Because y is not assigned when en == 0 , the hardware must remember its previous value, inferring an unintended transparent latch.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "What are the two standard ways to prevent accidental latch inference in a combinational always @(*) block?",
                "opts": [
                    "FALSE",
                    "5",
                    "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
                    "Assign default values to all outputs at the top of the always block, OR cover every branch (complete if-else and default in case)"
                ],
                "ans": 3,
                "exp": "Putting default assignments (e.g., y = 1'b0; ) at the very top of always @(*) is the cleanest, most bug-proof pattern—especially in complex FSM next-state logic.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "What hardware structure does a nested if / else if / else chain synthesize to compared to a parallel case statement?",
                "opts": [
                    "if-else-if synthesizes to a priority encoder (chained muxes); a parallel case synthesizes to a balanced multiplexer",
                    "-3 -1",
                    "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined",
                    "Evaluates to x, which is treated as FALSE by the if statement!"
                ],
                "ans": 0,
                "exp": "if-else-if evaluates conditions in strict priority order (giving earlier branches shorter delay), whereas a mutually exclusive case maps directly to a parallel MUX.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "What is the critical difference between case , casez , and casex in Verilog?",
                "opts": [
                    "A level-sensitive D latch",
                    "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance",
                    "Block 1 infers a 2-stage shift register (2 FFs); Block 2 infers 1 FF (q1 and q2 both capture d on the same edge)",
                    "case matches 0/1/x/z literally; casez treats z and ? as don't-cares; casex treats x, z, and ? as don't-cares"
                ],
                "ans": 3,
                "exp": "In casez and casex , don't-care bits match ANY value in BOTH the case expression AND the case item!",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "Why is casex strongly discouraged in synthesizable RTL compared to casez ?",
                "opts": [
                    "The loop index must be declared as a genvar, and the begin...end block must have a label (e.g., gen_fa)",
                    "casex treats an unknown 'x' on the selector expression as a don't-care, silently matching the first branch and hiding X-propagation bugs",
                    "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)",
                    "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output"
                ],
                "ans": 1,
                "exp": "If a selector bus is uninitialized ( 4'bxxxx ), casex matches the first case item instead of propagating x to default , masking real reset bugs during simulation.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg [2:0] sel = 3'b10x;\ninitial begin\n  casez (sel)\n    3'b1??: $display(\"BRANCH_1\");\n    3'b01?: $display(\"BRANCH_2\");\n    default: $display(\"DEFAULT\");\n  endcase\nend",
                "opts": [
                    "w resolves to 1'bx due to equal-strength (strong1 vs strong0) contention",
                    "BRANCH_1",
                    "casex treats an unknown 'x' on the selector expression as a don't-care, silently matching the first branch and hiding X-propagation bugs",
                    "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states"
                ],
                "ans": 1,
                "exp": "In casez , ? in the case item acts as a don't-care wildcard matching any bit (including x in sel[0] ). Since sel[2] == 1 , 3'b1?? matches.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "What is a 'reverse case statement' ( case (1'b1) ) used for in RTL design?\n\nalways @(*) begin\n  case (1'b1)\n    req[0]: gnt = 3'b001;\n    req[1]: gnt = 3'b010;\n    req[2]: gnt = 3'b100;\n    default: gnt = 3'b000;\n  endcase\nend",
                "opts": [
                    "The output port comes first, followed by the input ports",
                    "bufif1 passes in when ctrl == 1 (else z); bufif0 passes in when ctrl == 0 (else z)",
                    "5",
                    "Modeling one-hot FSMs or priority encoders cleanly and compactly"
                ],
                "ans": 3,
                "exp": "case (1'b1) evaluates each branch expression in order and selects the first one that equals 1'b1 —making one-hot state decoding and priority arbitration very readable.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "Why are // synopsys full_case parallel_case pragmas considered dangerous ('evil twins') in Verilog?",
                "opts": [
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside",
                    "1xx0",
                    "To conditionally or iteratively instantiate modules, nets, or always blocks at elaboration time based on parameters",
                    "Synthesis tools obey the pragmas while simulators ignore them, creating simulation-vs-synthesis mismatches"
                ],
                "ans": 3,
                "exp": "Forcing full_case hides latches in synthesis that still exist in simulation; forcing parallel_case removes priority logic in synthesis that simulation still executes.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "What is required for a for loop inside an always block to be synthesizable?",
                "opts": [
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
                    "Use disable <block_name>; on a named begin...end block",
                    "Its iteration bounds must be statically determinable constants at elaboration/synthesis time",
                    "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance"
                ],
                "ans": 2,
                "exp": "Synthesis tools unroll for loops into parallel hardware; variable-bound for or while loops cannot be statically unrolled.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "Find the output of the following Verilog code (classic unsigned loop bug):\n\nreg [1:0] i;\ninteger count = 0;\ninitial begin\n  for (i = 0; i <= 3; i = i + 1) begin\n    count = count + 1;\n    if (count == 10) disable main_loop;\n  end\nend",
                "opts": [
                    "Yes — a synthesizable function synthesizes into combinational logic",
                    "Infinite loop without the guard (i wraps 0->1->2->3->0 and is ALWAYS <= 3)",
                    "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs",
                    "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance"
                ],
                "ans": 1,
                "exp": "A 2-bit unsigned reg [1:0] i can only hold values 0..3, so i <= 3 is ALWAYS true! Always use an integer or a wider loop counter.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "How do you exit a loop early in IEEE 1364 Verilog (which does NOT have a break keyword)?\n\nbegin : search_loop\n  for (i = 0; i < 8; i = i + 1) begin\n    if (mem[i] == target)\n      disable search_loop;\n  end\nend",
                "opts": [
                    "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
                    "Use disable <block_name>; on a named begin...end block",
                    "Real hardware only has 0 and 1 states, so synthesis tools cannot synthesize 4-state x/z comparisons (and typically treat === as ==)",
                    "A dot-separated path traversing module instances; legal in testbenches/simulation, NOT synthesizable in RTL"
                ],
                "ans": 1,
                "exp": "Pure Verilog lacks break and continue ; naming the enclosing block and calling disable block_name; jumps out of the block.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "What is wrong with using #5 delays inside synthesizable RTL always blocks?",
                "opts": [
                    "0 1 0",
                    "No — non-blocking assignments are illegal inside Verilog functions",
                    "Equality (==) has higher precedence than bitwise AND (&)",
                    "Synthesis tools ignore # delays completely, which can cause pre-synthesis simulation to mask race conditions or differ from post-synthesis netlists"
                ],
                "ans": 3,
                "exp": "Except for optional #1 debug delays in non-blocking assignments (which are still stripped by synthesis), functional RTL must never rely on # delays for correctness.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "What does if (a == 4'bxxxx) evaluate to when a actually IS 4'bxxxx ?",
                "opts": [
                    "Evaluates to x, which is treated as FALSE by the if statement!",
                    "Polarity mismatch: sensitivity triggers on negedge rst_n (active-low) but if (rst_n) checks active-high",
                    "15",
                    "Multiple bits can change simultaneously (e.g., 0111 -> 1000), and routing skew can cause the destination clock to sample a mix of old and new bits (corrupted value)"
                ],
                "ans": 0,
                "exp": "Because == with any x returns x , and if (x) takes the else branch, this check NEVER succeeds! You must use === in testbenches.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "Are initial blocks synthesizable in standard ASIC synthesis flows?",
                "opts": [
                    "A begin ... end block",
                    "FPGAs are flip-flop rich and LUT-limited; one-hot uses more FFs but dramatically simplifies next-state and output decoding logic (higher Fmax)",
                    "No — ASIC synthesis ignores initial blocks; hardware must be initialized using an explicit reset signal",
                    "The output port comes first, followed by the input ports"
                ],
                "ans": 2,
                "exp": "While some FPGA tools allow initial values for bitstream initialization, ASIC flows require synchronous or asynchronous reset logic.",
                "topic": "Control Flow & Synthesis"
            },
            {
                "q": "What is the difference between connecting module ports by position vs. connecting by name?\n\n// By position:\nadder u1 (a, b, cin, sum, cout);\n\n// By name:\nadder u2 (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));",
                "opts": [
                    "Use blocking (=) for combinational logic and non-blocking (<=) for sequential (clocked) logic",
                    "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change",
                    "input and inout must be nets (wire) internally; output can be either wire or reg",
                    "10101111"
                ],
                "ans": 1,
                "exp": "Named port connections are strongly recommended in industry RTL because they are self-documenting and immune to port-order changes.",
                "topic": "Modules & Generate"
            },
            {
                "q": "What are the legal data types for an input , output , and inout port inside a Verilog module?",
                "opts": [
                    "input and inout must be nets (wire) internally; output can be either wire or reg",
                    "Load hexadecimal ($readmemh) or binary ($readmemb) data from a text file into a Verilog memory array",
                    "FALSE",
                    "By assigning the result to an implicit internal variable with the exact same name as the function"
                ],
                "ans": 0,
                "exp": "Externally (from the instantiating parent module), an output or inout port must connect to a wire , while an input port can be driven by a wire or reg .",
                "topic": "Modules & Generate"
            },
            {
                "q": "What is the difference between parameter and localparam in Verilog-2001?",
                "opts": [
                    "defparam overrides parameters hierarchically from anywhere, creating elaboration-order ambiguities and unreadable dependencies",
                    "It asserts reset immediately without needing a clock, but synchronizes reset release to posedge clk to prevent recovery/removal metastability",
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside",
                    "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined"
                ],
                "ans": 2,
                "exp": "Use localparam for internal derived constants (like FSM state encodings or ADDR_W = $clog2(DEPTH) ) so external instantiations cannot accidentally break them.",
                "topic": "Modules & Generate"
            },
            {
                "q": "Why is defparam deprecated in favor of inline #(.PARAM(val)) parameter overrides?",
                "opts": [
                    "defparam overrides parameters hierarchically from anywhere, creating elaboration-order ambiguities and unreadable dependencies",
                    "-3 -1",
                    "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance",
                    "A registered output FSM computes outputs from next_state and registers them on posedge clk, eliminating output combinational delay and glitches"
                ],
                "ans": 0,
                "exp": "Named inline parameter assignment ( fifo #(.DEPTH(16), .WIDTH(8)) u_fifo (...); ) is clean, local, and unambiguous.",
                "topic": "Modules & Generate"
            },
            {
                "q": "What is the purpose of a generate ... endgenerate block in Verilog-2001?",
                "opts": [
                    "To conditionally or iteratively instantiate modules, nets, or always blocks at elaboration time based on parameters",
                    "tri0 pulls undriven nets to 0; tri1 pulls undriven nets to 1; trireg retains the last driven value capacitively",
                    "xxxxxxx1 zzzzzzz1",
                    "Modeling one-hot FSMs or priority encoders cleanly and compactly"
                ],
                "ans": 0,
                "exp": "generate for creates parameterized arrays of hardware instances (e.g., N-bit ripple-carry adders), while generate if / case selects alternative architectures.",
                "topic": "Modules & Generate"
            },
            {
                "q": "What is required for a generate for loop in Verilog-2001?\n\ngenvar i;\ngenerate\n  for (i = 0; i < N; i = i + 1) begin : gen_fa\n    full_adder u_fa (\n      .a(a[i]), .b(b[i]), .cin(c[i]),\n      .sum(sum[i]), .cout(c[i+1])\n    );\n  end\nendgenerate",
                "opts": [
                    "Synthesis tools obey the pragmas while simulators ignore them, creating simulation-vs-synthesis mismatches",
                    "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined",
                    "Simulation bug: y uses the OLD value of tmp until a second delta-cycle pass (or stays stale if tmp is missing from sensitivity)",
                    "The loop index must be declared as a genvar, and the begin...end block must have a label (e.g., gen_fa)"
                ],
                "ans": 3,
                "exp": "The label creates unique hierarchical instance names ( gen_fa[0].u_fa , gen_fa[1].u_fa , etc.) during elaboration.",
                "topic": "Modules & Generate"
            },
            {
                "q": "What happens if you leave an output port unconnected in a module instantiation (e.g., .cout() )?",
                "opts": [
                    "0010 1",
                    "5",
                    "It is legal; the output simply drives nothing (no-connect)",
                    "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance"
                ],
                "ans": 2,
                "exp": "Leaving an output port open with .port() is standard practice when that output is unused. Leaving an input port unconnected leaves it floating at z .",
                "topic": "Modules & Generate"
            },
            {
                "q": "How does an array of module instances work in Verilog?\n\ndff u_dff [7:0] (\n  .clk (clk),\n  .d   (d_bus),\n  .q   (q_bus)\n);",
                "opts": [
                    "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance",
                    "bufif1 passes in when ctrl == 1 (else z); bufif0 passes in when ctrl == 0 (else z)",
                    "-1 4294967295",
                    "Simulation bug: y uses the OLD value of tmp until a second delta-cycle pass (or stays stale if tmp is missing from sensitivity)"
                ],
                "ans": 0,
                "exp": "Instance arrays automatically slice vector ports whose width equals N × port_width and broadcast scalar/matching-width ports to every instance.",
                "topic": "Modules & Generate"
            },
            {
                "q": "What is the difference between ANSI-style (Verilog-2001) and non-ANSI-style (Verilog-1995) module headers?",
                "opts": [
                    "ANSI-style declares port directions, types, and widths directly inside the module port list without repeating port names",
                    "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change",
                    "c c",
                    "Pass the registered signal through a 2-flip-flop synchronizer clocked by clk_b"
                ],
                "ans": 0,
                "exp": "Verilog-2001 ANSI headers ( module m (input wire a, output reg y); ) eliminate duplicate declarations and reduce typos.",
                "topic": "Modules & Generate"
            },
            {
                "q": "How do you compute the minimum address bit width for a parameterized memory of depth DEPTH in Verilog-2005?\n\nlocalparam ADDR_W = $clog2(DEPTH);",
                "opts": [
                    "Using the built-in constant system function $clog2(DEPTH)",
                    "input and inout must be nets (wire) internally; output can be either wire or reg",
                    "a = 1, b = 0 (values swap cleanly)",
                    "1"
                ],
                "ans": 0,
                "exp": "$clog2() returns the ceiling of $\\log_2(N)$ at elaboration time (e.g., $clog2(256) = 8 , $clog2(10) = 4 ).",
                "topic": "Modules & Generate"
            },
            {
                "q": "What happens when a 4-bit signal is connected to an 8-bit input port of a submodule?",
                "opts": [
                    "The 4-bit signal connects to the lower 4 bits [3:0] and the upper 4 bits [7:4] are zero-extended (or sign-extended if signed)",
                    "A level-sensitive D latch",
                    "Standard part-selects require constant bounds; Verilog-2001 indexed part-selects (+: and -:) allow a variable base with a constant width",
                    "10101111"
                ],
                "ans": 0,
                "exp": "Simulators usually emit a port-width mismatch warning, and synthesis connects the LSBs while padding MSBs—always match port widths explicitly.",
                "topic": "Modules & Generate"
            },
            {
                "q": "What is a hierarchical name in Verilog (e.g., top.u_dut.u_ctrl.state ), and where is it legal?",
                "opts": [
                    "A dot-separated path traversing module instances; legal in testbenches/simulation, NOT synthesizable in RTL",
                    "When multiple blocks use #0, their execution order in the Inactive queue is still non-deterministic and simulator-dependent",
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside"
                ],
                "ans": 0,
                "exp": "Hierarchical references allow testbenches to probe internal DUT registers or perform backdoor memory loads, but RTL must communicate strictly through ports.",
                "topic": "Modules & Generate"
            },
            {
                "q": "What are the three main differences between a task and a function in Verilog?",
                "opts": [
                    "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
                    "A level-sensitive D latch",
                    "Use blocking (=) for combinational logic and non-blocking (<=) for sequential (clocked) logic",
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value"
                ],
                "ans": 3,
                "exp": "Functions cannot contain # delays, @ event controls, or wait statements, and cannot call tasks. Tasks can call both tasks and functions.",
                "topic": "Tasks & Functions"
            },
            {
                "q": "What happens if two concurrent processes call the same Verilog-1995 (static) task at the same time?",
                "opts": [
                    "They share the same static local variables and arguments, causing them to overwrite and corrupt each other's data",
                    "No — non-blocking assignments are illegal inside Verilog functions",
                    "00111100",
                    "Simulation bug: y uses the OLD value of tmp until a second delta-cycle pass (or stays stale if tmp is missing from sensitivity)"
                ],
                "ans": 0,
                "exp": "By default, Verilog tasks and functions have static storage. Adding the Verilog-2001 automatic keyword allocates fresh stack storage per invocation.",
                "topic": "Tasks & Functions"
            },
            {
                "q": "Why is the automatic keyword mandatory for a recursive function in Verilog-2001?\n\nfunction automatic integer fact(input integer n);\n  if (n <= 1)\n    fact = 1;\n  else\n    fact = n * fact(n - 1);\nendfunction",
                "opts": [
                    "It automatically includes all signals read inside the block, preventing incomplete sensitivity lists and sim-vs-synth mismatches",
                    "Without automatic, recursive calls overwrite the single static copy of argument n and the return variable",
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside",
                    "GREATER_OR_EQ"
                ],
                "ans": 1,
                "exp": "function automatic creates a separate stack frame for each recursive call.",
                "topic": "Tasks & Functions"
            },
            {
                "q": "How does a Verilog function return its result?",
                "opts": [
                    "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change",
                    "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits",
                    "By assigning the result to an implicit internal variable with the exact same name as the function",
                    "1_bus"
                ],
                "ans": 2,
                "exp": "Pure Verilog has no return keyword; inside function [7:0] add; , you assign add = a + b; .",
                "topic": "Tasks & Functions"
            },
            {
                "q": "What is a constant function in Verilog-2001, and where can it be used?",
                "opts": [
                    "15",
                    "The output port comes first, followed by the input ports",
                    "A function whose inputs are constants and that has no side effects or hierarchical references; used at elaboration time to compute parameter/width values",
                    "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside"
                ],
                "ans": 2,
                "exp": "Before $clog2 was standardized in Verilog-2005, designers wrote a constant clogb2() function to compute bus widths inside localparam declarations.",
                "topic": "Tasks & Functions"
            },
            {
                "q": "Can a Verilog function contain a non-blocking assignment ( <= )?",
                "opts": [
                    "5",
                    "No — non-blocking assignments are illegal inside Verilog functions",
                    "1xx0",
                    "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined"
                ],
                "ans": 1,
                "exp": "Functions must execute purely in zero simulation time using blocking assignments only.",
                "topic": "Tasks & Functions"
            },
            {
                "q": "If a Verilog function has multiple statements, what must enclose its body?",
                "opts": [
                    "A begin ... end block",
                    "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)",
                    "a = 1, b = 1 (swap fails!)",
                    "always @(posedge clk or negedge rst_n) with if (!rst_n) q <= 1'b0; else q <= d;"
                ],
                "ans": 0,
                "exp": "In IEEE 1364 Verilog, both task and function bodies accept only a single statement, so multiple statements must be wrapped in begin ... end .",
                "topic": "Tasks & Functions"
            },
            {
                "q": "Are Verilog function s synthesizable?",
                "opts": [
                    "1xx0",
                    "Yes — a synthesizable function synthesizes into combinational logic",
                    "Use blocking (=) for combinational logic and non-blocking (<=) for sequential (clocked) logic",
                    "@10: a=0 b=0"
                ],
                "ans": 1,
                "exp": "Each call to a synthesizable function is expanded into a separate copy of combinational gates.",
                "topic": "Tasks & Functions"
            },
            {
                "q": "What is the difference between a Moore FSM and a Mealy FSM in Verilog?",
                "opts": [
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
                    "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
                    "1: 0, 2: 0, 3: 1",
                    "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs"
                ],
                "ans": 3,
                "exp": "Moore machines are glitch-free on input transitions (one cycle latency), while Mealy machines respond in the same cycle but can propagate input glitches to outputs.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "In the standard 3-always-block FSM coding style, what does each always block implement?",
                "opts": [
                    "Real hardware only has 0 and 1 states, so synthesis tools cannot synthesize 4-state x/z comparisons (and typically treat === as ==)",
                    "A begin ... end block",
                    "Block 1: sequential state register; Block 2: combinational next-state logic; Block 3: combinational or registered output logic",
                    "$stop pauses simulation and enters interactive debug mode; $finish terminates the simulator and exits"
                ],
                "ans": 2,
                "exp": "Separating state storage, next-state transitions, and output decoding makes FSMs clean, maintainable, and easy to optimize for timing.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "Why is one-hot encoding often preferred over binary encoding for FSMs in FPGAs?",
                "opts": [
                    "Pass the registered signal through a 2-flip-flop synchronizer clocked by clk_b",
                    "1ns is the time unit, 10ps (0.01ns) is the time precision; #2.346 rounds to 2.35ns",
                    "FPGAs are flip-flop rich and LUT-limited; one-hot uses more FFs but dramatically simplifies next-state and output decoding logic (higher Fmax)",
                    "c c"
                ],
                "ans": 2,
                "exp": "In one-hot encoding, each state is represented by a single bit (e.g., 4'b0001, 4'b0010, 4'b0100, 4'b1000 ), reducing wide comparators to 1-bit checks.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "What is the best practice for the default branch of an FSM's next-state case (state) statement?\n\nalways @(*) begin\n  next_state = IDLE;\n  case (state)\n    IDLE: if (start) next_state = RUN;\n    RUN:  if (done)  next_state = IDLE;\n    default:         next_state = IDLE;\n  endcase\nend",
                "opts": [
                    "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
                    "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable",
                    "input and inout must be nets (wire) internally; output can be either wire or reg",
                    "Synthesis errors and unpredictable simulation behavior"
                ],
                "ans": 0,
                "exp": "Setting a default next_state prevents latch inference and ensures the FSM cannot lock up if a glitch puts it into an unused state encoding.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "What is a reset synchronizer (asynchronous assert, synchronous de-assert), and why is it used?\n\nalways @(posedge clk or negedge async_rst_n) begin\n  if (!async_rst_n) begin\n    rst_sync1 <= 1'b0;\n    rst_sync2 <= 1'b0;\n  end else begin\n    rst_sync1 <= 1'b1;\n    rst_sync2 <= rst_sync1;\n  end\nend",
                "opts": [
                    "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order",
                    "FPGAs are flip-flop rich and LUT-limited; one-hot uses more FFs but dramatically simplifies next-state and output decoding logic (higher Fmax)",
                    "It asserts reset immediately without needing a clock, but synchronizes reset release to posedge clk to prevent recovery/removal metastability",
                    "A level-sensitive D latch"
                ],
                "ans": 2,
                "exp": "If an asynchronous reset de-asserts right near a clock edge, different flip-flops can exit reset on different cycles or go metastable. Synchronizing the release fixes this.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "How do you safely transfer a single-bit control signal from clock domain clk_a to an asynchronous clock domain clk_b ?\n\nalways @(posedge clk_b or negedge rst_n) begin\n  if (!rst_n) begin\n    sync_ff1 <= 1'b0;\n    sync_ff2 <= 1'b0;\n  end else begin\n    sync_ff1 <= sig_a;\n    sync_ff2 <= sync_ff1;\n  end\nend",
                "opts": [
                    "Pass the registered signal through a 2-flip-flop synchronizer clocked by clk_b",
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
                    "-3 -1",
                    "Signals read inside a called function (but not passed as arguments) are NOT automatically added to the sensitivity list"
                ],
                "ans": 0,
                "exp": "The first FF resolves potential metastability over one full clk_b period before the second FF samples a clean logic level. The source signal sig_a must be registered (glitch-free) and held long enough to be captured.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "Why can you NOT use a simple 2-FF synchronizer on each bit of a multi-bit binary counter crossing clock domains?",
                "opts": [
                    "Without automatic, recursive calls overwrite the single static copy of argument n and the return variable",
                    "Multiple bits can change simultaneously (e.g., 0111 -> 1000), and routing skew can cause the destination clock to sample a mix of old and new bits (corrupted value)",
                    "By assigning the result to an implicit internal variable with the exact same name as the function",
                    "@(posedge sig) is edge-sensitive (waits for a transition to 1); wait(sig == 1'b1) is level-sensitive (proceeds immediately if sig is already 1)"
                ],
                "ans": 1,
                "exp": "For multi-bit counters/pointers (like async FIFO pointers), convert binary to Gray code first so only 1 bit changes per step, then synchronize and convert back.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "How do you detect a rising edge of a synchronized 1-bit signal sig in Verilog?\n\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n)\n    sig_d <= 1'b0;\n  else\n    sig_d <= sig;\nend\n\nassign sig_rise = sig & ~sig_d;",
                "opts": [
                    "time is a 64-bit unsigned integer; realtime is a double-precision floating-point number",
                    "FALSE",
                    "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
                    "It automatically includes all signals read inside the block, preventing incomplete sensitivity lists and sim-vs-synth mismatches"
                ],
                "ans": 2,
                "exp": "sig & ~sig_d pulses high for exactly one clock cycle when sig transitions from 0 to 1 . Falling edge is ~sig & sig_d .",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "In an asynchronous FIFO of depth $2^N$, why are read and write pointers made $(N+1)$ bits wide?",
                "opts": [
                    "x",
                    "0",
                    "1: 0, 2: 0, 3: 1",
                    "The extra MSB distinguishes full from empty when the lower N address bits are equal"
                ],
                "ans": 3,
                "exp": "When wr_ptr == rd_ptr (all bits match), the FIFO is empty. When the MSB differs (or top 2 bits differ in Gray code) and lower bits match, the FIFO is full.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "What is the difference between a registered output Moore FSM and a standard combinational-output Moore FSM?",
                "opts": [
                    "To conditionally or iteratively instantiate modules, nets, or always blocks at elaboration time based on parameters",
                    "A registered output FSM computes outputs from next_state and registers them on posedge clk, eliminating output combinational delay and glitches",
                    "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment",
                    "16 8"
                ],
                "ans": 1,
                "exp": "Registering outputs improves external setup timing (clock-to-Q only) and guarantees completely glitch-free outputs.",
                "topic": "FSM & RTL Architecture"
            },
            {
                "q": "What are the 4 primary event queue regions in the IEEE 1364 Verilog stratified event queue?",
                "opts": [
                    "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)",
                    "-1 4294967295",
                    "a = 1, b = 0 (values swap cleanly)",
                    "a = 1, b = 1 (swap fails!)"
                ],
                "ans": 0,
                "exp": "Within each simulation time step, Active events run first, then #0 Inactive events, then NBA updates, and finally read-only Monitor/Strobe events.",
                "topic": "Timing & Scheduling"
            },
            {
                "q": "Find the output of the following Verilog code:\n\nreg a;\ninitial begin\n  a = 1'b0;\n  a <= 1'b1;\n  $display(\"1: %b\", a);\n  #0 $display(\"2: %b\", a);\n  $strobe (\"3: %b\", a);\nend",
                "opts": [
                    "At least 32 bits, signed",
                    "1: 0, 2: 0, 3: 1",
                    "a = 1, b = 1 (swap fails!)",
                    "00111100"
                ],
                "ans": 1,
                "exp": "$display(\"1\") runs in Active ( a=0 ); #0 $display(\"2\") runs in Inactive BEFORE NBA updates (still a=0 ); $strobe(\"3\") runs in Monitor AFTER NBA updates ( a=1 ).",
                "topic": "Timing & Scheduling"
            },
            {
                "q": "Why is using #0 delays to 'fix' simulation race conditions considered bad practice?",
                "opts": [
                    "The extra MSB distinguishes full from empty when the lower N address bits are equal",
                    "When multiple blocks use #0, their execution order in the Inactive queue is still non-deterministic and simulator-dependent",
                    "Pass the registered signal through a 2-flip-flop synchronizer clocked by clk_b",
                    "They share the same static local variables and arguments, causing them to overwrite and corrupt each other's data"
                ],
                "ans": 1,
                "exp": "Proper use of non-blocking assignments ( <= ) in sequential logic eliminates races deterministically without #0 hacks.",
                "topic": "Timing & Scheduling"
            },
            {
                "q": "Why does the code below have a Verilog simulation race condition?\n\nalways @(posedge clk) a = b;\nalways @(posedge clk) b = a;",
                "opts": [
                    "Rise delay = 2, Fall delay = 3, Turn-off (to z) delay = 4",
                    "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order",
                    "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output",
                    "Only a net type (such as wire)"
                ],
                "ans": 1,
                "exp": "Depending on which always block runs first, both a and b end up holding either the old value of a or the old value of b . Changing = to <= fixes the race.",
                "topic": "Timing & Scheduling"
            },
            {
                "q": "In `timescale 1ns / 10ps , what do 1ns and 10ps mean, and what is #2.346 rounded to?",
                "opts": [
                    "15",
                    "1ns is the time unit, 10ps (0.01ns) is the time precision; #2.346 rounds to 2.35ns",
                    "a=0 b=1",
                    "Equality (==) has higher precedence than bitwise AND (&)"
                ],
                "ans": 1,
                "exp": "Time precision determines rounding resolution: 10ps = 0.01ns means delays are rounded to 2 decimal places.",
                "topic": "Timing & Scheduling"
            },
            {
                "q": "What is the purpose of a specify ... endspecify block in Verilog?\n\nspecify\n  (a => y) = 2.5;\n  $setup(d, posedge clk, 1.2);\n  $hold(posedge clk, d, 0.5);\nendspecify",
                "opts": [
                    "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment",
                    "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
                    "assign bus = en ? data : 1'bz;",
                    "input and inout must be nets (wire) internally; output can be either wire or reg"
                ],
                "ans": 1,
                "exp": "Standard cell libraries use specify blocks for gate-level timing simulation with back-annotated SDF delays.",
                "topic": "Timing & Scheduling"
            },
            {
                "q": "In a specify block, what is the difference between a parallel connection ( => ) and a full connection ( *> )?",
                "opts": [
                    "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order",
                    "=> connects matching bit-to-bit paths (same width vectors); *> connects every input bit to every output bit",
                    "rst_n is omitted from the sensitivity list so reset is only sampled on posedge clk",
                    "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states"
                ],
                "ans": 1,
                "exp": "(a => y) creates 1-to-1 parallel paths ( a[0]->y[0] , etc.), whereas (a *> y) creates all-to-all paths even when widths differ.",
                "topic": "Timing & Scheduling"
            },
            {
                "q": "What is a User-Defined Primitive (UDP) in Verilog, and what is its main output restriction?",
                "opts": [
                    "initial executes once starting at time 0; always repeats continuously throughout simulation",
                    "When multiple blocks use #0, their execution order in the Inactive queue is still non-deterministic and simulator-dependent",
                    "BRANCH_1",
                    "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output"
                ],
                "ans": 3,
                "exp": "UDPs ( primitive ... endprimitive ) model custom gate-level cells using compact state tables, with a single 1-bit output listed first.",
                "topic": "Timing & Scheduling"
            },
            {
                "q": "Compare $display , $write , $strobe , and $monitor .",
                "opts": [
                    "Multiple bits can change simultaneously (e.g., 0111 -> 1000), and routing skew can cause the destination clock to sample a mix of old and new bits (corrupted value)",
                    "rst_n is omitted from the sensitivity list so reset is only sampled on posedge clk",
                    "$display prints immediately with newline; $write prints immediately without newline; $strobe prints at end of current time step; $monitor prints automatically whenever any argument changes",
                    "It is right-justified and truncated on the left, storing only 'i' (8'h69)"
                ],
                "ans": 2,
                "exp": "Only one $monitor can be active at a time (a new call replaces the previous one). $strobe and $monitor both execute in the Monitor/Postponed region.",
                "topic": "Testbenches & Directives"
            },
            {
                "q": "What is the difference between $stop and $finish in a Verilog testbench?",
                "opts": [
                    "$stop pauses simulation and enters interactive debug mode; $finish terminates the simulator and exits",
                    "1",
                    "assign {cout, sum} = a + b + cin;",
                    "GREATER_OR_EQ"
                ],
                "ans": 0,
                "exp": "Use $finish in automated regression tests so the simulator exits cleanly instead of hanging at an interactive prompt.",
                "topic": "Testbenches & Directives"
            },
            {
                "q": "What do $readmemh and $readmemb do?\n\nreg [7:0] rom [0:15];\ninitial begin\n  $readmemh(\"prog.hex\", rom);\nend",
                "opts": [
                    "Load hexadecimal ($readmemh) or binary ($readmemb) data from a text file into a Verilog memory array",
                    "assign {cout, sum} = a + b + cin;",
                    "They share the same static local variables and arguments, causing them to overwrite and corrupt each other's data",
                    "The extra MSB distinguishes full from empty when the lower N address bits are equal"
                ],
                "ans": 0,
                "exp": "They are widely used in testbenches to preload instruction/data memories at time 0.",
                "topic": "Testbenches & Directives"
            },
            {
                "q": "What is the difference between `define and parameter ?",
                "opts": [
                    "FPGAs are flip-flop rich and LUT-limited; one-hot uses more FFs but dramatically simplifies next-state and output decoding logic (higher Fmax)",
                    "Polarity mismatch: sensitivity triggers on negedge rst_n (active-low) but if (rst_n) checks active-high",
                    "1_bus",
                    "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance"
                ],
                "ans": 3,
                "exp": "Because `define has global compilation-unit scope, it can cause name collisions across files; prefer parameter / localparam for module constants.",
                "topic": "Testbenches & Directives"
            },
            {
                "q": "How do you use conditional compilation directives ( `ifdef ) in Verilog?\n\n`ifdef DEBUG\n  $display(\"Debug mode enabled\");\n`else\n  $display(\"Normal mode\");\n`endif",
                "opts": [
                    "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output",
                    "15",
                    "y remains 0 (the 3-unit pulse is filtered out by inertial delay)",
                    "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined"
                ],
                "ans": 3,
                "exp": "Macros can be defined in source with `define DEBUG or passed from the simulator command line (e.g., +define+DEBUG ).",
                "topic": "Testbenches & Directives"
            },
            {
                "q": "What is the difference between $test$plusargs and $value$plusargs in Verilog testbenches?\n\ninitial begin\n  if ($test$plusargs(\"VERBOSE\"))\n    $display(\"Verbose logging ON\");\n  if ($value$plusargs(\"SEED=%d\", seed))\n    $display(\"Using seed = %0d\", seed);\nend",
                "opts": [
                    "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output",
                    "00001011",
                    "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable",
                    "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value"
                ],
                "ans": 2,
                "exp": "Plusargs let you change testbench behavior (like test name, seed, or verbosity) from the simulation command line without recompiling the RTL or testbench.",
                "topic": "Testbenches & Directives"
            }
        ]
    }
]
  },

  /* ══════════════════════════════════════════════════════
     SUBJECT 3: SYSTEMVERILOG (IEEE 1800) (20 Questions)
  ══════════════════════════════════════════════════════ */
  systemverilog: {
    title: "SystemVerilog (IEEE 1800)",
    topics: [
    {
        "id": "sv_all",
        "title": "All SystemVerilog Questions (125 Practice Bank)",
        "questions": [
            {
                "q": "Which statement best explains when you must use wire instead of logic in SystemVerilog?",
                "opts": [
                    "A queue",
                    "When a signal is driven by multiple structural drivers",
                    "always_comb executes once at time 0 and includes signals read inside called functions",
                    "Because SystemVerilog constraints are solved bidirectionally and (a==1)->(b==1) equals (!(a==1) || (b==1))"
                ],
                "ans": 1,
                "exp": "logic is a 4-state variable type that allows only a single driver (procedural or continuous). When a net has multiple structural drivers (such as a bidirectional tristate bus), a net type like wire or tri is required for driver resolution.",
                "topic": "Data Types"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nbyte b = 127;\ninitial begin\n  b = b + 1;\n  $display(\"%0d\", b);\nend",
                "opts": [
                    "-128",
                    "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking",
                    "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
                    "As a function it returns 0 with no error; as a task it triggers a runtime error"
                ],
                "ans": 0,
                "exp": "byte is an 8-bit signed 2-state integer with range -128 to +127. Adding 1 to 127 ( 8'h7F ) wraps around in two's complement to 8'h80 , which is -128.",
                "topic": "Data Types"
            },
            {
                "q": "What are the default initial values for uninitialized variables of types logic , bit , string , and a class handle respectively?",
                "opts": [
                    "It is a compile error if request is only exposed via clocking cb in the TEST modport",
                    "To capture a signal value at the start of each overlapping pipeline thread independently",
                    "0 (an out-of-range value not in state_e)",
                    "x, 0, \"\", null"
                ],
                "ans": 3,
                "exp": "4-state integral types default to 'x , 2-state integral types default to '0 , string defaults to the empty string \"\" , and class handles default to null .",
                "topic": "Data Types"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nlogic [3:0] a = 4'b10xz;\nbit   [3:0] b;\ninitial begin\n  b = a;\n  $display(\"%b\", b);\nend",
                "opts": [
                    "1000",
                    "1 4",
                    "ffff",
                    "peek() copies the front item without removing it from the mailbox"
                ],
                "ans": 0,
                "exp": "When converting a 4-state value to a 2-state type ( bit ), every x and z bit is automatically converted to 0 .",
                "topic": "Data Types"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nlogic [15:0] a;\ninitial begin\n  a = '1;\n  $display(\"%h\", a);\nend",
                "opts": [
                    "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match",
                    "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
                    "ffff",
                    "1"
                ],
                "ans": 2,
                "exp": "The unbased unsized fill literal '1 fills all bits of the target vector with 1 , yielding 16'hffff .",
                "topic": "Literals & Operators"
            },
            {
                "q": "What is the key difference between int and integer in SystemVerilog?",
                "opts": [
                    "1 4",
                    "int is 2-state and integer is 4-state",
                    "To capture a signal value at the start of each overlapping pipeline thread independently",
                    "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle"
                ],
                "ans": 1,
                "exp": "Both are 32-bit signed types, but int is 2-state (0/1, defaults to 0) whereas integer is 4-state (0/1/x/z, defaults to x).",
                "topic": "Data Types"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nint a, b;\ninitial begin\n  a = 3.5;\n  b = -1.5;\n  $display(\"%0d %0d\", a, b);\nend",
                "opts": [
                    "The sampled value of sig 2 clocking events ago",
                    "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking",
                    "Code coverage is automatically extracted from RTL structure; functional coverage is user-written to track verification plan features",
                    "4 -2"
                ],
                "ans": 3,
                "exp": "Converting real to an integer rounds to the nearest integer rather than truncating, with ties ( .5 ) rounded away from zero.",
                "topic": "Data Types"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nbit [0:0] a = 1;\nbit [7:0] b;\ninitial begin\n  $display(\"%0d\", a + a);\n  b = a + a;\n  $display(\"%0d\", b);\nend",
                "opts": [
                    "wire w = a & b is a continuous assignment; logic v = a & b is a one-time initialization",
                    "int is a 32-bit signed type, allowing negative values and 32-bit modular wrap-around",
                    "0 then 2",
                    "It is a compile error if request is only exposed via clocking cb in the TEST modport"
                ],
                "ans": 2,
                "exp": "In $display(\"%0d\", a + a) , a + a is self-determined and evaluated at 1-bit width, overflowing 1 + 1 to 0 . In b = a + a , the 8-bit LHS expands the context width to 8 bits, producing 2 .",
                "topic": "Literals & Operators"
            },
            {
                "q": "Which system function returns 1 if any bit of an expression is X or Z ?",
                "opts": [
                    "$isunknown()",
                    "To initialize the base class properties before the subclass constructor executes",
                    "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
                    "1 4"
                ],
                "ans": 0,
                "exp": "$isunknown(expr) returns 1'b1 if any bit in expr is x or z , and 1'b0 otherwise.",
                "topic": "Data Types"
            },
            {
                "q": "What is the key difference between wire w = a & b; and logic v = a & b; ?",
                "opts": [
                    "wire w = a & b is a continuous assignment; logic v = a & b is a one-time initialization",
                    "Static methods can be called via ClassName::method() when no object instance exists",
                    "A queue",
                    "When req is 0 at a clock edge, so the implication succeeds without ever checking gnt"
                ],
                "ans": 0,
                "exp": "An assignment in a net declaration creates an implicit continuous assignment that updates whenever a or b changes. An assignment in a variable declaration only initializes v once before time-0 procedures start.",
                "topic": "Data Types"
            },
            {
                "q": "In the declaration below, how are the packed and unpacked dimensions organized?\n\nbit [3:0][7:0] arr [5];",
                "opts": [
                    "An unpacked array of 5 elements, each being 4 packed 8-bit bytes",
                    "low creates 1 single bin for values 0..3; low[] creates 4 separate bins (one each for 0, 1, 2, 3)",
                    "1/5 without solve...before; 1/2 with solve x before y",
                    "The predictor computes expected outputs from input transactions; the scoreboard/checker compares actual DUT outputs from the monitor against those expected outputs"
                ],
                "ans": 0,
                "exp": "Dimensions before the identifier ( [3:0][7:0] ) are packed (contiguous 32-bit vector of four 8-bit bytes); dimensions after the identifier ( [5] ) are unpacked (5 elements indexed 0 to 4 ).",
                "topic": "Arrays & Queues"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nbit [3:0][7:0] pkt = 32'hCAFE_BEEF;\ninitial begin\n  $display(\"%h %b\", pkt[2], pkt[0][0]);\nend",
                "opts": [
                    "randc cycles through all possible values in random order without repeating until every value is generated",
                    "fe 1",
                    "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
                    "intersect requires both sequences to start AND end on the exact same cycle; and only requires them to start on the same cycle"
                ],
                "ans": 1,
                "exp": "Byte 3 is CA , byte 2 is FE , byte 1 is BE , and byte 0 is EF ( 8'b1110_1111 ). Thus pkt[2] is fe and pkt[0][0] (LSB of EF ) is 1 .",
                "topic": "Arrays & Queues"
            },
            {
                "q": "What happens when you read an out-of-bounds element from an unpacked int array versus an unpacked logic [7:0] array?",
                "opts": [
                    "fe 1",
                    "Returns 0 for int and 8'hxx for logic [7:0]",
                    "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)",
                    "It ensures the virtual interface handle matches the exact parameter specialization (W = 16) of the physical interface"
                ],
                "ans": 1,
                "exp": "Reading an invalid or out-of-bounds index from any unpacked array returns the default initial value of the element's data type ( '0 for 2-state, 'x for 4-state).",
                "topic": "Arrays & Queues"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nint d[];\ninitial begin\n  d = new[3]('{10, 20, 30});\n  d = new[5](d);\n  $display(\"%0d %0d %0d\", d.size(), d[2], d[4]);\nend",
                "opts": [
                    "local is accessible only inside the same class; protected is accessible in the same class and derived subclasses",
                    "5 30 0",
                    "$onehot returns 0; $onehot0 returns 1",
                    "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking"
                ],
                "ans": 1,
                "exp": "new[5](d) resizes the dynamic array to 5 elements, preserves the first 3 existing elements (10, 20, 30), and pads the new elements (indices 3 and 4) with the default value 0 .",
                "topic": "Arrays & Queues"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nint q[$] = {1, 2, 3};\ninitial begin\n  q.push_front(0);\n  q.push_back(4);\n  void'(q.pop_front());\n  $display(\"%0d %0d\", q[0], q[$]);\nend",
                "opts": [
                    "12",
                    "1 4",
                    "Programs represent finite tests that implicitly end when all initial blocks finish",
                    "Two separate copies: one for Stack#(int) and one for Stack#(byte)"
                ],
                "ans": 1,
                "exp": "After push_front(0) : {0,1,2,3} . After push_back(4) : {0,1,2,3,4} . After pop_front() : {1,2,3,4} , so q[0] == 1 and q[$] == 4 .",
                "topic": "Arrays & Queues"
            },
            {
                "q": "Why is an associative array preferred over a dynamic array when modeling a 32-bit addressable sparse memory?",
                "opts": [
                    "Associative arrays allocate memory only for indices that are actually written",
                    "The subroutine must have automatic lifetime",
                    "20 10",
                    "64 bins (each covering 4 values)"
                ],
                "ans": 0,
                "exp": "A dynamic array allocates contiguous storage for the entire range, whereas an associative array uses a sparse structure (hash/tree) and allocates memory only for accessed addresses.",
                "topic": "Arrays & Queues"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nint aa[int] = '{10:1, 20:2};\ninitial begin\n  $display(\"%0d %0d\", aa.exists(10), aa.exists(15));\nend",
                "opts": [
                    "A class can implement multiple interface classes, achieving multiple-inheritance polymorphism",
                    "-128",
                    "1 0",
                    "Always prints OK"
                ],
                "ans": 2,
                "exp": "exists(key) returns 1 if an entry exists for that key and 0 otherwise, without allocating a new entry.",
                "topic": "Arrays & Queues"
            },
            {
                "q": "What is the correct foreach syntax to iterate over both dimensions of int md[2][3]; in a single loop?",
                "opts": [
                    "foreach (md[i, j])",
                    "To initialize the base class properties before the subclass constructor executes",
                    "Writing to any net or variable or scheduling events in earlier regions of the current time slot",
                    "Cycle 2: b=1, Cycle 3: b=0, Cycle 4: b=1 (c=1 on Cycle 5)"
                ],
                "ans": 0,
                "exp": "In SystemVerilog, multi-dimensional foreach loop variables are comma-separated inside a single pair of brackets: foreach (md[i, j]) .",
                "topic": "Arrays & Queues"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nbit one[6] = '{0, 1, 0, 1, 0, 1};\nint a, b;\ninitial begin\n  a = one.sum();\n  b = one.sum() with (int'(item));\n  $display(\"%0d %0d\", a, b);\nend",
                "opts": [
                    "Treats all variables as non-random state variables and checks whether all active constraints are currently satisfied",
                    "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match",
                    "1 3",
                    "To initialize the base class properties before the subclass constructor executes"
                ],
                "ans": 2,
                "exp": "Without a with clause, one.sum() evaluates using the element's 1-bit width: (0+1+0+1+0+1) & 1 = 1 . Casting each element with int'(item) performs 32-bit addition, yielding 3 .",
                "topic": "Arrays & Queues"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nint d[] = '{9, 1, 8, 3, 4, 4};\nint c;\ninitial begin\n  c = d.sum(x) with (x > 7);\n  $display(\"%0d\", c);\nend",
                "opts": [
                    "2",
                    "01010011",
                    "Preponed region, before any net or variable changes in the current time slot",
                    "A void function can be called from both functions and tasks"
                ],
                "ans": 0,
                "exp": "With a boolean with expression, sum() adds the 1/0 boolean results ( {1, 0, 1, 0, 0, 0} ), effectively counting how many elements satisfy x > 7 (9 and 8, so 2).",
                "topic": "Arrays & Queues"
            },
            {
                "q": "What return type do array locator methods like find() , find_index() , min() , and unique() always return?",
                "opts": [
                    "A queue",
                    "B C A",
                    "A pure virtual method has no body in the abstract class and must be implemented by concrete subclasses",
                    "It kills ALL child threads spawned by the current process, not just the most recent fork block"
                ],
                "ans": 0,
                "exp": "Array locator methods always return a queue (of elements or int indices) so they can cleanly return an empty queue {} when no elements match.",
                "topic": "Arrays & Queues"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nstring s = \"hello\\0world\";\ninitial begin\n  $display(\"%s %0d\", s, s.len());\nend",
                "opts": [
                    "helloworld 10",
                    "B VC",
                    "20 10",
                    "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle"
                ],
                "ans": 0,
                "exp": "Unlike C, SystemVerilog string variables cannot contain the null character \\0 ; all \\0 characters in a string literal are stripped when assigned to a string .",
                "topic": "Strings & Enums"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nstring s1 = \"abc\", s2 = \"abc\";\ninitial begin\n  $display(\"%0d %0d\", (s1 == s2), s1.compare(s2));\nend",
                "opts": [
                    "Associative arrays allocate memory only for indices that are actually written",
                    "1 0",
                    "Cycle 2: b=1, Cycle 3: b=0, Cycle 4: b=1 (c=1 on Cycle 5)",
                    "0d0c0b0a"
                ],
                "ans": 1,
                "exp": "== returns 1 for equal strings, whereas compare() follows C's strcmp() convention and returns 0 when strings are equal.",
                "topic": "Strings & Enums"
            },
            {
                "q": "Given the declaration below, what is the initial value of st at time 0?\n\ntypedef enum {IDLE = 1, RUN, DONE} state_e;\nstate_e st;",
                "opts": [
                    "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
                    "3 3 3",
                    "0 (an out-of-range value not in state_e)",
                    "When the LSB of sig changed from 0, x, or z in the previous clock cycle to 1 in the current cycle"
                ],
                "ans": 2,
                "exp": "An enum's default base type is int (2-state), which initializes to 0 . Because 0 is not assigned to any enum member, st starts with an invalid value.",
                "topic": "Strings & Enums"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\ntypedef enum {A, B, C} abc_e;\nabc_e e = C;\ninitial begin\n  e = e.next();\n  $display(\"%s %0d\", e.name(), e);\nend",
                "opts": [
                    "That en remains true on every clock cycle from req through ack inclusive",
                    "1 2 3",
                    "A 0",
                    "When assigning a base handle to a child handle (downcasting)"
                ],
                "ans": 2,
                "exp": "next() wraps around from the last enumeration member ( C ) back to the first member ( A , value 0 ).",
                "topic": "Strings & Enums"
            },
            {
                "q": "Given the declarations below, which assignment is ILLEGAL?\n\ntypedef enum {RED, GREEN, BLUE} color_e;\ncolor_e c;\nint i = 5;\n\n// Options:\n// A) i = c;\n// B) c = c + 1;\n// C) c = color_e'(i);\n// D) void'($cast(c, 2));",
                "opts": [
                    "0d0c0b0a",
                    "c = c + 1;",
                    "$unit visibility depends on how files are grouped on the compiler command line",
                    "A void function can be called from both functions and tasks"
                ],
                "ans": 1,
                "exp": "Enumerated types are strongly typed: an enum auto-casts to an integral type in expressions, but assigning an integral expression back to an enum requires an explicit static cast or $cast .",
                "topic": "Strings & Enums"
            },
            {
                "q": "In the packed structure below, what is the state-type (2-state vs 4-state) and which field occupies the MSBs?\n\nstruct packed {\n  bit   [3:0] a;\n  logic [3:0] b;\n} s;",
                "opts": [
                    "When req is 0 at a clock edge, so the implication succeeds without ever checking gnt",
                    "1 0",
                    "4-state; a is the MSB",
                    "3 3 3"
                ],
                "ans": 2,
                "exp": "If any member of a packed struct is 4-state, the entire packed struct is treated as a 4-state vector. The first declared member ( a ) occupies the most significant bits.",
                "topic": "Structs, Unions & Casting"
            },
            {
                "q": "What is the main difference between a union packed and a union soft packed ?",
                "opts": [
                    "union packed requires all members to have the exact same bit width; union soft packed allows different widths",
                    "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle",
                    "A void function can be called from both functions and tasks",
                    "It kills ALL child threads spawned by the current process, not just the most recent fork block"
                ],
                "ans": 0,
                "exp": "Hard packed unions require equal-sized members; soft packed unions size the union to the largest member and right-justify smaller members toward the LSBs.",
                "topic": "Structs, Unions & Casting"
            },
            {
                "q": "What is the primary purpose of a union tagged in SystemVerilog?",
                "opts": [
                    "To enforce type safety so a value written as one member cannot be read as another member",
                    "-128",
                    "5 30 0",
                    "Excludes only the cross bin(s) where cp_op is WRITE AND cp_len is 0"
                ],
                "ans": 0,
                "exp": "A tagged union stores a hidden tag identifying the currently active member, preventing unsafe reinterpretation of bit patterns across different member types.",
                "topic": "Structs, Unions & Casting"
            },
            {
                "q": "How does $cast(dest, src) behave when called as a function versus as a task upon an invalid cast?",
                "opts": [
                    "A 0",
                    "It cannot consume simulation time or schedule events",
                    "9",
                    "As a function it returns 0 with no error; as a task it triggers a runtime error"
                ],
                "ans": 3,
                "exp": "When called as a function, $cast returns 1 on success and 0 on failure without erroring. When called as a task, a failed cast issues a runtime error and leaves dest unchanged.",
                "topic": "Structs, Unions & Casting"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nbit [7:0] b;\ninitial begin\n  b = {<<4{8'b0011_0101}};\n  $display(\"%b\", b);\nend",
                "opts": [
                    "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
                    "01010011",
                    "1 4",
                    "$isunknown()"
                ],
                "ans": 1,
                "exp": "The left-shift streaming operator {<<4{...}} reverses the order of 4-bit slices (nibbles) without reversing the bits inside each nibble: 0011_0101 becomes 0101_0011 .",
                "topic": "Structs, Unions & Casting"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nint h;\nbit [7:0] j[4] = '{8'h0a, 8'h0b, 8'h0c, 8'h0d};\ninitial begin\n  h = {<< byte {j}};\n  $display(\"%h\", h);\nend",
                "opts": [
                    "The producer blocks until a consumer removes an item with get()",
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it",
                    "If assertions are disabled for simulation performance, the side effect stops executing",
                    "0d0c0b0a"
                ],
                "ans": 3,
                "exp": "{<< byte {j}} streams the 4 bytes right-to-left in byte-sized chunks, reversing byte order (endian swap) into 32'h0d0c0b0a .",
                "topic": "Structs, Unions & Casting"
            },
            {
                "q": "Why is always_comb preferred over always @(*) for combinational RTL modeling?",
                "opts": [
                    "low creates 1 single bin for values 0..3; low[] creates 4 separate bins (one each for 0, 1, 2, 3)",
                    "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
                    "always_comb executes once at time 0 and includes signals read inside called functions",
                    "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking"
                ],
                "ans": 2,
                "exp": "always_comb automatically executes at time 0 after initializations, adds signals read inside called functions to its sensitivity list, and enforces single-driver checks.",
                "topic": "Procedural & Subroutines"
            },
            {
                "q": "What does the unique case modifier check at simulation time?",
                "opts": [
                    "Associative arrays allocate memory only for indices that are actually written",
                    "That exactly one case item matches (no overlap and no missing match)",
                    "Always prints OK",
                    "Asynchronously using the current value of rst, aborting any active evaluation immediately"
                ],
                "ans": 1,
                "exp": "unique case issues a runtime warning if more than one case item matches or if no case item matches (when no default is present).",
                "topic": "Procedural & Subroutines"
            },
            {
                "q": "What are the argument directions of a and b in the task header below?\n\ntask automatic my_t(ref int arr[4], int a, b);\n  // ...\nendtask",
                "opts": [
                    "ref and ref",
                    "A class can implement multiple interface classes, achieving multiple-inheritance polymorphism",
                    "Implication |-> can pass vacuously when a is 0, whereas sequence (a ##1 b) only hits when both a and b actually occur",
                    "Preponed -> Active -> Inactive -> NBA -> Observed -> Reactive -> Postponed"
                ],
                "ans": 0,
                "exp": "Argument directions are sticky in SystemVerilog subroutine headers. Because ref was specified for arr and no new direction was given before a , both a and b inherit ref .",
                "topic": "Procedural & Subroutines"
            },
            {
                "q": "What is required in order to pass an argument by ref to a SystemVerilog task or function?",
                "opts": [
                    "option.per_instance = 1;",
                    "The subroutine must have automatic lifetime",
                    "0 1 2",
                    "randc cycles through all possible values in random order without repeating until every value is generated"
                ],
                "ans": 1,
                "exp": "The IEEE 1800 LRM mandates that ref arguments can only be used in subroutines with automatic lifetime (such as task automatic , class methods, or routines inside program automatic ).",
                "topic": "Procedural & Subroutines"
            },
            {
                "q": "Why should you prefer const ref when passing a large read-only array into a function?",
                "opts": [
                    "Returns 0 for int and 8'hxx for logic [7:0]",
                    "It avoids copying the entire array onto the stack while preventing accidental modification",
                    "That en remains true on every clock cycle from req through ack inclusive",
                    "1/5 without solve...before; 1/2 with solve x before y"
                ],
                "ans": 1,
                "exp": "ref passes a reference instead of copying the array by value, and const makes the compiler flag any accidental write to the array inside the function.",
                "topic": "Procedural & Subroutines"
            },
            {
                "q": "Find the output when cnt() is called three times in a row:\n\nfunction int cnt();\n  static int x = 0;\n  x++;\n  return x;\nendfunction\n\ninitial begin\n  $display(\"%0d %0d %0d\", cnt(), cnt(), cnt());\nend",
                "opts": [
                    "An unpacked array of 5 elements, each being 4 packed 8-bit bytes",
                    "int is a 32-bit signed type, allowing negative values and 32-bit modular wrap-around",
                    "1 2 3",
                    "ref and ref"
                ],
                "ans": 2,
                "exp": "Because x is static , it is initialized once before time 0 and retains its value across successive calls to cnt() .",
                "topic": "Procedural & Subroutines"
            },
            {
                "q": "Can a SystemVerilog function call a task ?",
                "opts": [
                    "A queue",
                    "wire w = a & b is a continuous assignment; logic v = a & b is a one-time initialization",
                    "It kills ALL child threads spawned by the current process, not just the most recent fork block",
                    "Yes, if the task is spawned inside a fork...join_none block"
                ],
                "ans": 3,
                "exp": "A function cannot block simulation time directly, but it may spawn a time-consuming task in a background thread using fork ... join_none .",
                "topic": "Procedural & Subroutines"
            },
            {
                "q": "Why is a void function preferred over a task for a debug print routine that consumes zero time?",
                "opts": [
                    "They eliminate false failures caused by combinational glitches within the same time slot",
                    "A pure virtual method has no body in the abstract class and must be implemented by concrete subclasses",
                    "A void function can be called from both functions and tasks",
                    "It evaluates left-to-right as ((lo < med) < hi), comparing a 1-bit boolean (0 or 1) to hi"
                ],
                "ans": 2,
                "exp": "Tasks cannot be called directly from functions (such as pre_randomize or post_randomize ), whereas a void function can be called anywhere.",
                "topic": "Procedural & Subroutines"
            },
            {
                "q": "What is the role of a modport inside a SystemVerilog interface ?",
                "opts": [
                    "1 2 3",
                    "When req is 0 at a clock edge, so the implication succeeds without ever checking gnt",
                    "To group a subset of interface signals and define their directions for a connected block",
                    "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle"
                ],
                "ans": 2,
                "exp": "Modports provide directional views (e.g., DUT , TB , MONITOR ) of an interface so the compiler can enforce input/output direction checks.",
                "topic": "Interfaces & Clocking"
            },
            {
                "q": "What are the default input and output skews of a SystemVerilog clocking block if no default skew is specified?",
                "opts": [
                    "ref and ref",
                    "input #1step, output #0",
                    "The sampled value of sig 2 clocking events ago",
                    "A failing DUT may reach invalid states or corrupt transactions, producing misleading coverage metrics"
                ],
                "ans": 1,
                "exp": "By default, clocking blocks sample inputs at #1step (Preponed region, just before the clock edge) and drive outputs at #0 (in the current time slot after the edge).",
                "topic": "Interfaces & Clocking"
            },
            {
                "q": "Inside a testbench synchronized to clocking block cb , what is the difference between these two statements executed right on an active clock edge?\n\ncb.req <= ##0 1'b1;\ncb.req <= ##1 1'b1;",
                "opts": [
                    "As a function it returns 0 with no error; as a task it triggers a runtime error",
                    "##0 drives in the current cycle; ##1 waits for the next active clock edge",
                    "Treats all variables as non-random state variables and checks whether all active constraints are currently satisfied",
                    "Wrap the fork in a begin-end block with automatic int j = i; and print j"
                ],
                "ans": 1,
                "exp": "If the clocking event has already occurred in the current time slot, ##0 drives immediately in that cycle, whereas ##1 always advances to the next active clock edge.",
                "topic": "Interfaces & Clocking"
            },
            {
                "q": "Why does a SystemVerilog program block forbid always blocks?",
                "opts": [
                    "Programs represent finite tests that implicitly end when all initial blocks finish",
                    "wire w = a & b is a continuous assignment; logic v = a & b is a one-time initialization",
                    "helloworld 10",
                    "0 then 2"
                ],
                "ans": 0,
                "exp": "A program block models a test entry point and terminates simulation when all its initial blocks complete. An always block runs forever and would prevent implicit completion.",
                "topic": "Interfaces & Clocking"
            },
            {
                "q": "Why should a clock generator be placed in a module rather than inside a program block?",
                "opts": [
                    "A clock in a program executes in the Reactive region, creating races with testbench drives",
                    "9",
                    "local is accessible only inside the same class; protected is accessible in the same class and derived subclasses",
                    "Associative arrays allocate memory only for indices that are actually written"
                ],
                "ans": 0,
                "exp": "Design clocks belong in a module (Active region) so RTL updates settle in Active/NBA before the testbench reacts in the Reactive region.",
                "topic": "Interfaces & Clocking"
            },
            {
                "q": "Which restriction applies to a final block in SystemVerilog?",
                "opts": [
                    "The subroutine must have automatic lifetime",
                    "It cannot consume simulation time or schedule events",
                    "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
                    "Use typedef class B; before class A"
                ],
                "ans": 1,
                "exp": "final blocks execute like functions in zero time right before simulation exits; delays, event controls, and nonblocking assignments are illegal inside them.",
                "topic": "Interfaces & Clocking"
            },
            {
                "q": "How does a ref module port differ from an inout module port?",
                "opts": [
                    "ref shares a single variable by reference; inout connects nets with driver resolution",
                    "It evaluates left-to-right as ((lo < med) < hi), comparing a 1-bit boolean (0 or 1) to hi",
                    "int is 2-state and integer is 4-state",
                    "The mailbox fills with 10 handles pointing to the exact same object, so each randomize() overwrites in-flight transactions"
                ],
                "ans": 0,
                "exp": "ref ports alias a single variable across hierarchy without driver resolution (not synthesizable), whereas inout ports connect bidirectional nets with strength resolution.",
                "topic": "Interfaces & Clocking"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\npackage P;\n  int x = 10;\nendpackage\n\nmodule M;\n  import P::*;\n  int x = 20;\n  initial begin\n    $display(\"%0d %0d\", x, P::x);\n  end\nendmodule",
                "opts": [
                    "60/220 and 20/100",
                    "That exactly one case item matches (no overlap and no missing match)",
                    "1000",
                    "20 10"
                ],
                "ans": 3,
                "exp": "A wildcard import ( import P::*; ) only imports symbols that are not locally declared. The local x (20) shadows P::x , while explicit P::x accesses 10.",
                "topic": "Packages & Scope"
            },
            {
                "q": "Why is declaring shared types and classes in a package preferred over placing them in $unit (compilation-unit scope)?",
                "opts": [
                    "Asynchronously using the current value of rst, aborting any active evaluation immediately",
                    "$unit visibility depends on how files are grouped on the compiler command line",
                    "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
                    "The Child's constraint completely overrides (replaces) the Parent's constraint"
                ],
                "ans": 1,
                "exp": "Compiling files together vs. separately changes what is inside $unit , making it non-portable. Packages provide explicit, portable namespaces imported anywhere.",
                "topic": "Packages & Scope"
            },
            {
                "q": "What happens if you access a clocking block signal in a testbench with modport TEST as arbif.request instead of arbif.cb.request ?",
                "opts": [
                    "It is a compile error if request is only exposed via clocking cb in the TEST modport",
                    "Asynchronously using the current value of rst, aborting any active evaluation immediately",
                    "$onehot returns 0; $onehot0 returns 1",
                    "0 (an out-of-range value not in state_e)"
                ],
                "ans": 0,
                "exp": "When a modport lists clocking cb instead of raw signals, synchronous signals must be accessed through the clocking block prefix ( arbif.cb.request ).",
                "topic": "Interfaces & Clocking"
            },
            {
                "q": "In the SystemVerilog stratified event scheduler, what is the correct execution order of the main simulation regions within one time slot?",
                "opts": [
                    "Preponed -> Active -> Inactive -> NBA -> Observed -> Reactive -> Postponed",
                    "The predictor computes expected outputs from input transactions; the scoreboard/checker compares actual DUT outputs from the monitor against those expected outputs",
                    "It avoids copying the entire array onto the stack while preventing accidental modification",
                    "A 0"
                ],
                "ans": 0,
                "exp": "Design code runs in Active/Inactive/NBA, concurrent assertions evaluate in Observed, testbench/program code runs in Reactive, and read-only monitors run in Postponed.",
                "topic": "Event Scheduling"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nint a = 1;\ninitial begin\n  a <= 2;\n  $display(\"D:%0d\", a);\n  $strobe (\"S:%0d\", a);\nend",
                "opts": [
                    "D:1 S:2",
                    "A pure virtual method has no body in the abstract class and must be implemented by concrete subclasses",
                    "fe 1",
                    "It cannot consume simulation time or schedule events"
                ],
                "ans": 0,
                "exp": "$display executes immediately in the Active region before the nonblocking update ( a <= 2 ) occurs in the NBA region, whereas $strobe executes in the Postponed region after all updates settle.",
                "topic": "Event Scheduling"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nlogic a;\ninitial begin\n  a <= 0;\n  a <= 1;\n  #1 $display(\"%0b\", a);\nend",
                "opts": [
                    "1",
                    "5 30 0",
                    "Set option.weight = 0; inside cp_a and cp_b",
                    "strobe.sum() is 1-bit wide unless widened by a cast like with (int'(item)) or a sized context"
                ],
                "ans": 0,
                "exp": "Nonblocking assignments in the same begin...end block are guaranteed to update in FIFO execution order in the NBA region, so a becomes 0 then 1 .",
                "topic": "Event Scheduling"
            },
            {
                "q": "In which region is #1step sampling performed, and why is it race-free?",
                "opts": [
                    "They eliminate false failures caused by combinational glitches within the same time slot",
                    "Preponed region, before any net or variable changes in the current time slot",
                    "Two separate copies: one for Stack#(int) and one for Stack#(byte)",
                    "1 2 3"
                ],
                "ans": 1,
                "exp": "Sampling in the Preponed region captures the stable values from the end of the previous time slot before any clock-edge RTL updates begin.",
                "topic": "Event Scheduling"
            },
            {
                "q": "What is strictly illegal to do inside the Postponed region?",
                "opts": [
                    "input #1step, output #0",
                    "Writing to any net or variable or scheduling events in earlier regions of the current time slot",
                    "B VC",
                    "fe 1"
                ],
                "ans": 1,
                "exp": "The Postponed region is strictly read-only to guarantee that $strobe , $monitor , and read-only PLI callbacks observe settled time-slot values.",
                "topic": "Event Scheduling"
            },
            {
                "q": "What happens when you run the following SystemVerilog code?\n\nclass Pkt;\n  int id;\nendclass\n\ninitial begin\n  Pkt p;\n  p.id = 5;\n  $display(\"%0d\", p.id);\nend",
                "opts": [
                    "option.per_instance = 1;",
                    "To capture a signal value at the start of each overlapping pipeline thread independently",
                    "1",
                    "Null handle dereference runtime error"
                ],
                "ans": 3,
                "exp": "Class handle p is initialized to null . Accessing p.id before constructing an object with p = new(); causes a null-object dereference runtime error.",
                "topic": "OOP & Classes"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nclass C;\n  static int cnt = 0;\n  int id;\n  function new();\n    id = cnt++;\n  endfunction\nendclass\n\ninitial begin\n  C a = new(), b = new();\n  $display(\"%0d %0d %0d\", a.id, b.id, C::cnt);\nend",
                "opts": [
                    "0 1 2",
                    "Preponed region, before any net or variable changes in the current time slot",
                    "c = c + 1;",
                    "4 -2"
                ],
                "ans": 0,
                "exp": "cnt is shared across all instances of C . First new() sets a.id = 0 ( cnt becomes 1); second sets b.id = 1 ( cnt becomes 2).",
                "topic": "OOP & Classes"
            },
            {
                "q": "Why is a static method inside a class forbidden from accessing non-static class properties?",
                "opts": [
                    "9",
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it",
                    "Asynchronously using the current value of rst, aborting any active evaluation immediately",
                    "Static methods can be called via ClassName::method() when no object instance exists"
                ],
                "ans": 3,
                "exp": "Because static methods have no implicit this handle, they cannot refer to per-instance (non-static) properties.",
                "topic": "OOP & Classes"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nclass Sub;\n  int x = 1;\nendclass\n\nclass Top;\n  Sub s = new();\nendclass\n\ninitial begin\n  Top t1 = new(), t2;\n  t2 = new t1;\n  t2.s.x = 9;\n  $display(\"%0d\", t1.s.x);\nend",
                "opts": [
                    "9",
                    "A failing DUT may reach invalid states or corrupt transactions, producing misleading coverage metrics",
                    "It kills ALL child threads spawned by the current process, not just the most recent fork block",
                    "1 0"
                ],
                "ans": 0,
                "exp": "t2 = new t1 performs a shallow copy : it copies the handle s rather than cloning the Sub object, so both t1.s and t2.s point to the same Sub instance.",
                "topic": "OOP & Classes"
            },
            {
                "q": "What is the default storage lifetime of local variables declared inside a class method, and what is the default visibility of class members?",
                "opts": [
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it",
                    "automatic lifetime; public visibility",
                    "1000",
                    "Associative arrays allocate memory only for indices that are actually written"
                ],
                "ans": 1,
                "exp": "Class methods always default to automatic lifetime, and all class properties/methods are public unless explicitly marked local or protected .",
                "topic": "OOP & Classes"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nclass Base;\n  function void show();         $write(\"B \");  endfunction\n  virtual function void vshow(); $write(\"VB\"); endfunction\nendclass\n\nclass Child extends Base;\n  function void show();         $write(\"C \");  endfunction\n  virtual function void vshow(); $write(\"VC\"); endfunction\nendclass\n\ninitial begin\n  Base  b;\n  Child c = new();\n  b = c;\n  b.show();\n  b.vshow();\nend",
                "opts": [
                    "To group a subset of interface signals and define their directions for a connected block",
                    "It kills ALL child threads spawned by the current process, not just the most recent fork block",
                    "B VC",
                    "-128"
                ],
                "ans": 2,
                "exp": "Non-virtual show() binds statically to the handle type ( Base -> B ). Virtual vshow() binds dynamically to the actual object type ( Child -> VC ).",
                "topic": "OOP & Classes"
            },
            {
                "q": "What is the difference between local and protected class members?",
                "opts": [
                    "Add iff (!rst) to the coverpoint declaration",
                    "To provide extension hooks for error injection, coverage sampling, or scoreboard notification without editing the base component",
                    "local is accessible only inside the same class; protected is accessible in the same class and derived subclasses",
                    "1 4"
                ],
                "ans": 2,
                "exp": "Both restrict external access, but protected allows derived (extended) classes to access the member while local hides it even from subclasses.",
                "topic": "OOP & Classes"
            },
            {
                "q": "Which statement about an abstract class ( virtual class ) and pure virtual methods is TRUE?",
                "opts": [
                    "A pure virtual method has no body in the abstract class and must be implemented by concrete subclasses",
                    "Two separate copies: one for Stack#(int) and one for Stack#(byte)",
                    "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match",
                    "It ensures the virtual interface handle matches the exact parameter specialization (W = 16) of the physical interface"
                ],
                "ans": 0,
                "exp": "An abstract class cannot be instantiated directly, and any non-abstract subclass must override all of its pure virtual methods.",
                "topic": "OOP & Classes"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nclass Pkt;\n  int a = 1;\nendclass\n\ntask automatic mod(Pkt p);\n  p.a = 2;\n  p   = new();\n  p.a = 3;\nendtask\n\ninitial begin\n  Pkt t = new();\n  mod(t);\n  $display(\"%0d\", t.a);\nend",
                "opts": [
                    "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)",
                    "Null handle dereference runtime error",
                    "2",
                    "When assigning a base handle to a child handle (downcasting)"
                ],
                "ans": 2,
                "exp": "Handle p is passed by value (default input ). Modifying p.a = 2 mutates the original object, but reassigning p = new() only changes the local copy of the handle; t still points to the object where a == 2 .",
                "topic": "OOP & Classes"
            },
            {
                "q": "When is $cast(child_h, base_h) required in OOP?",
                "opts": [
                    "Preponed -> Active -> Inactive -> NBA -> Observed -> Reactive -> Postponed",
                    "When assigning a base handle to a child handle (downcasting)",
                    "1 3",
                    "It kills ALL child threads spawned by the current process, not just the most recent fork block"
                ],
                "ans": 1,
                "exp": "Upcasting ( base_h = child_h ) is always legal implicitly, whereas downcasting requires runtime type verification via $cast .",
                "topic": "OOP & Classes"
            },
            {
                "q": "Why must super.new(...) be the first statement in a subclass constructor if the base class constructor requires arguments?",
                "opts": [
                    "To initialize the base class properties before the subclass constructor executes",
                    "$isunknown()",
                    "option.per_instance = 1;",
                    "It avoids copying the entire array onto the stack while preventing accidental modification"
                ],
                "ans": 0,
                "exp": "SystemVerilog guarantees base-before-derived construction; if the base new() has required arguments, super.new(...) must be called first in the child's new() .",
                "topic": "OOP & Classes"
            },
            {
                "q": "In the parameterized class below, how many copies of count exist if you specialize Stack#(int) and Stack#(byte) ?\n\nclass Stack #(type T = int);\n  static int count;\nendclass",
                "opts": [
                    "Two separate copies: one for Stack#(int) and one for Stack#(byte)",
                    "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
                    "1 2 3",
                    "When a signal is driven by multiple structural drivers"
                ],
                "ans": 0,
                "exp": "Each unique specialization of a parameterized class creates its own distinct class type with its own independent static properties.",
                "topic": "OOP & Classes"
            },
            {
                "q": "How do you resolve a forward reference when class A contains a handle to class B , and class B is defined after class A ?",
                "opts": [
                    "Use typedef class B; before class A",
                    "2",
                    "option.per_instance = 1;",
                    "9"
                ],
                "ans": 0,
                "exp": "A forward class declaration ( typedef class B; ) informs the compiler that B is a class type whose full definition appears later in the same scope.",
                "topic": "OOP & Classes"
            },
            {
                "q": "What happens when a class method is declared extern inside the class body?",
                "opts": [
                    "Its prototype is inside the class and its implementation is written outside using ClassName::method_name",
                    "Asynchronously using the current value of rst, aborting any active evaluation immediately",
                    "It kills ALL child threads spawned by the current process, not just the most recent fork block",
                    "Wrap the fork in a begin-end block with automatic int j = i; and print j"
                ],
                "ans": 0,
                "exp": "Out-of-block declarations keep class definitions compact and readable while keeping the method in the class's scope via :: .",
                "topic": "OOP & Classes"
            },
            {
                "q": "What is the key advantage of an interface class ( implements ) over standard single inheritance ( extends )?",
                "opts": [
                    "A class can implement multiple interface classes, achieving multiple-inheritance polymorphism",
                    "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle",
                    "c = c + 1;",
                    "Excludes only the cross bin(s) where cp_op is WRITE AND cp_len is 0"
                ],
                "ans": 0,
                "exp": "SystemVerilog supports single class inheritance via extends , but a class can implements any number of interface class contracts containing pure virtual methods.",
                "topic": "OOP & Classes"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\ninitial begin\n  fork\n    #10 $write(\"A \");\n    #5  $write(\"B \");\n  join_any\n  $write(\"C \");\nend",
                "opts": [
                    "Set option.weight = 0; inside cp_a and cp_b",
                    "01010011",
                    "B C A",
                    "Implication |-> can pass vacuously when a is 0, whereas sequence (a ##1 b) only hits when both a and b actually occur"
                ],
                "ans": 2,
                "exp": "join_any unblocks as soon as the fastest thread finishes ( B at t=5), immediately executing C at t=5, while the remaining thread continues in the background and prints A at t=10.",
                "topic": "Threads & IPC"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\ninitial begin\n  for (int i = 0; i < 3; i++)\n    fork\n      $write(\"%0d \", i);\n    join_none\n  #1;\nend",
                "opts": [
                    "local is accessible only inside the same class; protected is accessible in the same class and derived subclasses",
                    "3 3 3",
                    "When the LSB of sig changed from 0, x, or z in the previous clock cycle to 1 in the current cycle",
                    "When req is 0 at a clock edge, so the implication succeeds without ever checking gnt"
                ],
                "ans": 1,
                "exp": "fork...join_none spawns threads that do not start until the parent process blocks (at #1 ). By then, the loop has finished and the single loop variable i equals 3 for all three threads.",
                "topic": "Threads & IPC"
            },
            {
                "q": "How do you fix the loop-variable capture bug in the previous for ... fork ... join_none loop so it prints 0 1 2 ?\n\nfor (int i = 0; i < 3; i++) begin\n  automatic int j = i;\n  fork\n    $write(\"%0d \", j);\n  join_none\nend",
                "opts": [
                    "1 0",
                    "To initialize the base class properties before the subclass constructor executes",
                    "Wrap the fork in a begin-end block with automatic int j = i; and print j",
                    "ffff"
                ],
                "ans": 2,
                "exp": "Declaring automatic int j = i; inside the loop body creates a fresh stack copy of j for every iteration before spawning each thread.",
                "topic": "Threads & IPC"
            },
            {
                "q": "What is the danger of calling disable fork; directly inside a task that already has other background threads running?",
                "opts": [
                    "Returns 0 for int and 8'hxx for logic [7:0]",
                    "A class can implement multiple interface classes, achieving multiple-inheritance polymorphism",
                    "It kills ALL child threads spawned by the current process, not just the most recent fork block",
                    "To provide extension hooks for error injection, coverage sampling, or scoreboard notification without editing the base component"
                ],
                "ans": 2,
                "exp": "To restrict disable fork; to a specific group of threads, isolate the inner fork...join_any inside a protective outer fork begin ... end join guard block.",
                "topic": "Threads & IPC"
            },
            {
                "q": "Find the output of the following SystemVerilog code:\n\nevent e;\ninitial begin\n  ->e;\nend\ninitial begin\n  wait(e.triggered);\n  $display(\"OK\");\nend",
                "opts": [
                    "Excludes only the cross bin(s) where cp_op is WRITE AND cp_len is 0",
                    "constraint_mode(0) disables a constraint block; rand_mode(0) freezes a variable as non-random while still checking it in active constraints",
                    "Always prints OK",
                    "Preponed region, before any net or variable changes in the current time slot"
                ],
                "ans": 2,
                "exp": "Unlike @(e) which misses a trigger if ->e happens earlier in the same time slot, e.triggered remains true for the entire time step, eliminating the time-0 race.",
                "topic": "Threads & IPC"
            },
            {
                "q": "What is the difference between sem.get(1) and sem.try_get(1) on a semaphore with 0 available keys?",
                "opts": [
                    "The sampled value of sig 2 clocking events ago",
                    "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking",
                    "ref and ref",
                    "A clock in a program executes in the Reactive region, creating races with testbench drives"
                ],
                "ans": 1,
                "exp": "get() is a blocking task, whereas try_get() is a non-blocking function returning 1 on success and 0 if insufficient keys are available.",
                "topic": "Threads & IPC"
            },
            {
                "q": "What happens when a producer calls mbx.put(tr) on a bounded mailbox mailbox #(Transaction) mbx = new(1); that already holds 1 item?",
                "opts": [
                    "The producer blocks until a consumer removes an item with get()",
                    "Programs represent finite tests that implicitly end when all initial blocks finish",
                    "Set option.weight = 0; inside cp_a and cp_b",
                    "The Child's constraint completely overrides (replaces) the Parent's constraint"
                ],
                "ans": 0,
                "exp": "Bounded mailboxes provide natural back-pressure: put() suspends the calling thread when the mailbox is full.",
                "topic": "Threads & IPC"
            },
            {
                "q": "How does mbx.peek(tr) differ from mbx.get(tr) on a mailbox?",
                "opts": [
                    "3 3 3",
                    "Excludes only the cross bin(s) where cp_op is WRITE AND cp_len is 0",
                    "ffff",
                    "peek() copies the front item without removing it from the mailbox"
                ],
                "ans": 3,
                "exp": "Both block if the mailbox is empty, but peek() leaves the item at the head of the mailbox while get() removes it.",
                "topic": "Threads & IPC"
            },
            {
                "q": "How does a randc variable differ from a rand variable?",
                "opts": [
                    "01010011",
                    "When the LSB of sig changed from 0, x, or z in the previous clock cycle to 1 in the current cycle",
                    "randc cycles through all possible values in random order without repeating until every value is generated",
                    "fe 1"
                ],
                "ans": 2,
                "exp": "rand samples with replacement (like rolling dice), whereas randc (random-cyclic) samples without replacement until a full permutation cycle completes.",
                "topic": "Constrained Randomization"
            },
            {
                "q": "Why does the constraint below fail to enforce lo < med AND med < hi ?\n\nconstraint bad {\n  lo < med < hi;\n}",
                "opts": [
                    "Static methods can be called via ClassName::method() when no object instance exists",
                    "They eliminate false failures caused by combinational glitches within the same time slot",
                    "It evaluates left-to-right as ((lo < med) < hi), comparing a 1-bit boolean (0 or 1) to hi",
                    "helloworld 10"
                ],
                "ans": 2,
                "exp": "SystemVerilog does not chain relational operators like Python. You must split it into two constraints: lo < med; med < hi; .",
                "topic": "Constrained Randomization"
            },
            {
                "q": "Given the two dist constraints below, what is the probability of picking 2 for src and dst respectively?\n\nconstraint c_dist {\n  src dist { 0 := 40, [1:3] := 60 };\n  dst dist { 0 :/ 40, [1:3] :/ 60 };\n}",
                "opts": [
                    "60/220 and 20/100",
                    "0 then 2",
                    "##0 drives in the current cycle; ##1 waits for the next active clock edge",
                    "Code coverage is automatically extracted from RTL structure; functional coverage is user-written to track verification plan features"
                ],
                "ans": 0,
                "exp": "With := , each value in [1:3] gets weight 60 (total = 40+60+60+60 = 220). With :/ , weight 60 is divided equally across 1, 2, 3 (20 each; total = 40+60 = 100).",
                "topic": "Constrained Randomization"
            },
            {
                "q": "What is the probability of (x == 0, y == 0) WITHOUT solve...before , and what does adding solve x before y; change it to?\n\nclass Imp;\n  rand bit       x;\n  rand bit [1:0] y;\n  constraint c {\n    (x == 0) -> (y == 0);\n  }\nendclass",
                "opts": [
                    "0 1 2",
                    "1/5 without solve...before; 1/2 with solve x before y",
                    "1 3",
                    "always_comb executes once at time 0 and includes signals read inside called functions"
                ],
                "ans": 1,
                "exp": "There are 5 legal (x, y) pairs: (0,0), (1,0), (1,1), (1,2), (1,3) , so uniform solving gives 1/5 each. Adding solve x before y chooses x=0 with probability 1/2 first, forcing (0,0) to 1/2.",
                "topic": "Constrained Randomization"
            },
            {
                "q": "Why is the constraint block below guaranteed to set a = 0 ?\n\nconstraint c {\n  (a == 1) -> (b == 1);\n  b == 0;\n}",
                "opts": [
                    "helloworld 10",
                    "Because SystemVerilog constraints are solved bidirectionally and (a==1)->(b==1) equals (!(a==1) || (b==1))",
                    "0 (an out-of-range value not in state_e)",
                    "An unpacked array of 5 elements, each being 4 packed 8-bit bytes"
                ],
                "ans": 1,
                "exp": "Constraints are declarative and solved simultaneously. If b == 0 , the only way (a == 1) -> (b == 1) can hold true is for a == 0 .",
                "topic": "Constrained Randomization"
            },
            {
                "q": "What is the purpose of a soft constraint?\n\nconstraint c_def {\n  soft addr < 100;\n}",
                "opts": [
                    "To provide extension hooks for error injection, coverage sampling, or scoreboard notification without editing the base component",
                    "The producer blocks until a consumer removes an item with get()",
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it",
                    "To initialize the base class properties before the subclass constructor executes"
                ],
                "ans": 2,
                "exp": "soft constraints act as overridable defaults, preventing randomization failures when a test adds conflicting inline or extended-class constraints.",
                "topic": "Constrained Randomization"
            },
            {
                "q": "In the inline randomization call below, what does local::addr refer to?\n\nint addr = 50;\nvoid'(t.randomize() with {\n  addr == local::addr;\n});",
                "opts": [
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it",
                    "The variable 'addr' (50) in the calling scope outside the class",
                    "automatic lifetime; public visibility",
                    "That exactly one case item matches (no overlap and no missing match)"
                ],
                "ans": 1,
                "exp": "Inside randomize() with {} , unqualified names search the randomized object's scope first. local:: explicitly targets the calling scope.",
                "topic": "Constrained Randomization"
            },
            {
                "q": "What does calling pkt.randomize(null) do?",
                "opts": [
                    "It lets a test swap in a derived transaction subclass (with custom constraints or errors) without modifying the Generator code",
                    "Treats all variables as non-random state variables and checks whether all active constraints are currently satisfied",
                    "B VC",
                    "64 bins (each covering 4 values)"
                ],
                "ans": 1,
                "exp": "Passing null turns randomize() into a constraint checker, returning 1 if current values satisfy all active constraints and 0 otherwise.",
                "topic": "Constrained Randomization"
            },
            {
                "q": "What is the difference between pkt.c_valid.constraint_mode(0) and pkt.len.rand_mode(0) ?",
                "opts": [
                    "constraint_mode(0) disables a constraint block; rand_mode(0) freezes a variable as non-random while still checking it in active constraints",
                    "wire w = a & b is a continuous assignment; logic v = a & b is a one-time initialization",
                    "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
                    "Static methods can be called via ClassName::method() when no object instance exists"
                ],
                "ans": 0,
                "exp": "rand_mode(0) stops the solver from modifying len , but any active constraint mentioning len must still be satisfied by its current value.",
                "topic": "Constrained Randomization"
            },
            {
                "q": "Why can the constraint below produce unexpected values like a = -63, b = 127 or overflow wrap-around?\n\nclass P;\n  rand int a, b;\n  constraint c { a + b == 64; }\nendclass",
                "opts": [
                    "int is a 32-bit signed type, allowing negative values and 32-bit modular wrap-around",
                    "They eliminate false failures caused by combinational glitches within the same time slot",
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it",
                    "Null handle dereference runtime error"
                ],
                "ans": 0,
                "exp": "Signed 32-bit variables allow negative pairs and wrap-around sums (e.g., 32'h8000_0040 + 32'h8000_0000 == 64 ). Use appropriately sized unsigned bit vectors instead.",
                "topic": "Constrained Randomization"
            },
            {
                "q": "Why can the array-sum constraint below fail or behave unexpectedly without a cast?\n\nclass Strobe;\n  rand bit strobe[10];\n  constraint c { strobe.sum() == 4; }\nendclass",
                "opts": [
                    "4-state; a is the MSB",
                    "Preponed -> Active -> Inactive -> NBA -> Observed -> Reactive -> Postponed",
                    "strobe.sum() is 1-bit wide unless widened by a cast like with (int'(item)) or a sized context",
                    "Set option.weight = 0; inside cp_a and cp_b"
                ],
                "ans": 2,
                "exp": "The sum() reduction method uses the element's width (1 bit for bit ), so strobe.sum() wraps modulo 2 unless widened via strobe.sum() with (int'(item)) == 4 .",
                "topic": "Constrained Randomization"
            },
            {
                "q": "In an extended class class Child extends Parent; , what happens if you define a constraint block with the EXACT same name as a constraint block in Parent ?",
                "opts": [
                    "The Child's constraint completely overrides (replaces) the Parent's constraint",
                    "It is a compile error if request is only exposed via clocking cb in the TEST modport",
                    "ref shares a single variable by reference; inout connects nets with driver resolution",
                    "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking"
                ],
                "ans": 0,
                "exp": "Just like overriding a method, reusing a constraint block's name in a subclass replaces the base constraint; using a new name adds an additional constraint.",
                "topic": "Constrained Randomization"
            },
            {
                "q": "Why should you NEVER put an expression with side effects inside an immediate assertion?\n\nassert (pkt.randomize());  // Bad practice!\nassert (++cnt < 10);       // Bad practice!",
                "opts": [
                    "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)",
                    "If assertions are disabled for simulation performance, the side effect stops executing",
                    "x, 0, \"\", null",
                    "constraint_mode(0) disables a constraint block; rand_mode(0) freezes a variable as non-random while still checking it in active constraints"
                ],
                "ans": 1,
                "exp": "Disabling assertions via $assertoff or simulator flags skips evaluating the assertion expression entirely, breaking functional testbench logic.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "What problem do deferred immediate assertions ( assert #0 or assert final ) solve compared to simple immediate assertions?",
                "opts": [
                    "The Child's constraint completely overrides (replaces) the Parent's constraint",
                    "Always prints OK",
                    "option.per_instance = 1;",
                    "They eliminate false failures caused by combinational glitches within the same time slot"
                ],
                "ans": 3,
                "exp": "Deferred assertions flush any pending failure reports if the enclosing process re-evaluates in the same time slot, reporting only once signals settle.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "What is the exact difference between overlapping implication ( |-> ) and non-overlapping implication ( |=> ) in SVA?",
                "opts": [
                    "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle",
                    "1 2 3",
                    "It lets a test swap in a derived transaction subclass (with custom constraints or errors) without modifying the Generator code",
                    "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)"
                ],
                "ans": 0,
                "exp": "a |=> b is semantically identical to a |-> ##1 b .",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "In SVA, what is a vacuous pass for the assertion below?\n\nassert property (@(posedge clk) req |-> ##2 gnt);",
                "opts": [
                    "As a function it returns 0 with no error; as a task it triggers a runtime error",
                    "When req is 0 at a clock edge, so the implication succeeds without ever checking gnt",
                    "c = c + 1;",
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it"
                ],
                "ans": 1,
                "exp": "Whenever the antecedent ( req ) is false, the implication passes vacuously. This is why coverage should never use implication.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "Compare the three SVA repetition operators: a[*2] , a[->2] , and a[=2] . Which statement is TRUE?",
                "opts": [
                    "It lets a test swap in a derived transaction subclass (with custom constraints or errors) without modifying the Generator code",
                    "Returns 0 for int and 8'hxx for logic [7:0]",
                    "Because SystemVerilog constraints are solved bidirectionally and (a==1)->(b==1) equals (!(a==1) || (b==1))",
                    "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match"
                ],
                "ans": 3,
                "exp": "[*N] is consecutive repetition, [->N] is goto (non-consecutive) repetition ending right on the Nth match, and [=N] is non-consecutive repetition allowing trailing zeros.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "For the SVA sequence a ##1 b[->2] ##1 c (starting with a=1 on Cycle 1), which trace of b matches if c=1 on Cycle 5?\n\nsequence s_goto;\n  a ##1 b[->2] ##1 c;\nendsequence",
                "opts": [
                    "The producer blocks until a consumer removes an item with get()",
                    "20 10",
                    "Cycle 2: b=1, Cycle 3: b=0, Cycle 4: b=1 (c=1 on Cycle 5)",
                    "ffff"
                ],
                "ans": 2,
                "exp": "Because b[->2] ends immediately on the 2nd occurrence of b=1 and is followed by ##1 c , the 2nd b=1 must occur on Cycle 4 so c=1 matches on Cycle 5.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "In SVA, how does seq1 intersect seq2 differ from seq1 and seq2 ?",
                "opts": [
                    "Writing to any net or variable or scheduling events in earlier regions of the current time slot",
                    "When the LSB of sig changed from 0, x, or z in the previous clock cycle to 1 in the current cycle",
                    "intersect requires both sequences to start AND end on the exact same cycle; and only requires them to start on the same cycle",
                    "##0 drives in the current cycle; ##1 waits for the next active clock edge"
                ],
                "ans": 2,
                "exp": "intersect enforces identical start and end times (equal length), whereas and succeeds as soon as the longer of the two sequences finishes.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "What does the SVA expression below check?\n\nen throughout (req ##[1:3] ack)",
                "opts": [
                    "That en remains true on every clock cycle from req through ack inclusive",
                    "The sampled value of sig 2 clocking events ago",
                    "Driver converts transactions into pin-level DUT stimulus; Monitor passively observes DUT pins and reconstructs transactions",
                    "3 3 3"
                ],
                "ans": 0,
                "exp": "expr throughout seq requires the boolean condition en to hold on every cycle during the match of seq .",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "When is $rose(sig) true in a concurrent assertion?",
                "opts": [
                    "When the LSB of sig changed from 0, x, or z in the previous clock cycle to 1 in the current cycle",
                    "helloworld 10",
                    "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)",
                    "That exactly one case item matches (no overlap and no missing match)"
                ],
                "ans": 0,
                "exp": "Sampled value functions inspect only the LSB of their expression; $rose checks that the previous sampled LSB was not 1 and the current sampled LSB is 1.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "What is the difference between $onehot(v) and $onehot0(v) when v == 4'b0000 ?",
                "opts": [
                    "64 bins (each covering 4 values)",
                    "1 4",
                    "B VC",
                    "$onehot returns 0; $onehot0 returns 1"
                ],
                "ans": 3,
                "exp": "$onehot requires exactly one bit to be 1; $onehot0 allows at most one bit to be 1 (so all-zeros is valid).",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "How is disable iff (rst) evaluated in a concurrent assertion?",
                "opts": [
                    "Asynchronously using the current value of rst, aborting any active evaluation immediately",
                    "option.per_instance = 1;",
                    "strobe.sum() is 1-bit wide unless widened by a cast like with (int'(item)) or a sized context",
                    "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match"
                ],
                "ans": 0,
                "exp": "Unlike the clocked property body (which uses Preponed sampled values), disable iff is asynchronous and uses the live current value of rst .",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "Why are local variables used inside the SVA property below?\n\nproperty p_pipe;\n  logic [7:0] d;\n  @(posedge clk) (wr, d = wdata) |-> ##4 (rdata == d);\nendproperty",
                "opts": [
                    "Code coverage is automatically extracted from RTL structure; functional coverage is user-written to track verification plan features",
                    "D:1 S:2",
                    "fe 1",
                    "To capture a signal value at the start of each overlapping pipeline thread independently"
                ],
                "ans": 3,
                "exp": "Each assertion attempt gets its own private copy of d , allowing multiple back-to-back pipelined writes to be checked concurrently without overwriting each other.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "Why should you use cover property (a ##1 b); instead of cover property (a |-> ##1 b); when measuring assertion coverage?",
                "opts": [
                    "Implication |-> can pass vacuously when a is 0, whereas sequence (a ##1 b) only hits when both a and b actually occur",
                    "automatic lifetime; public visibility",
                    "strobe.sum() is 1-bit wide unless widened by a cast like with (int'(item)) or a sized context",
                    "$unit visibility depends on how files are grouped on the compiler command line"
                ],
                "ans": 0,
                "exp": "Using sequence concatenation ensures a coverage hit is only recorded when the actual scenario takes place.",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "What does $past(sig, 2) return in an SVA property clocked by @(posedge clk) ?",
                "opts": [
                    "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
                    "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
                    "The sampled value of sig 2 clocking events ago",
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it"
                ],
                "ans": 2,
                "exp": "$past(expr, num_ticks) retrieves the sampled value of expr from num_ticks clock ticks earlier (default is 1).",
                "topic": "Assertions (SVA)"
            },
            {
                "q": "What is the fundamental difference between Code Coverage and Functional Coverage?",
                "opts": [
                    "local is accessible only inside the same class; protected is accessible in the same class and derived subclasses",
                    "Code coverage is automatically extracted from RTL structure; functional coverage is user-written to track verification plan features",
                    "1/5 without solve...before; 1/2 with solve x before y",
                    "1000"
                ],
                "ans": 1,
                "exp": "Code coverage measures how thoroughly the RTL lines/branches/FSMs were exercised; functional coverage measures whether all specification features and corner cases were tested.",
                "topic": "Functional Coverage"
            },
            {
                "q": "If you declare a coverpoint on an 8-bit variable with NO explicit bins and default options, how many automatic bins are created?\n\nbit [7:0] addr;\ncovergroup cg;\n  cp_addr: coverpoint addr;\nendgroup",
                "opts": [
                    "64 bins (each covering 4 values)",
                    "The variable 'addr' (50) in the calling scope outside the class",
                    "$isunknown()",
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it"
                ],
                "ans": 0,
                "exp": "option.auto_bin_max defaults to 64. Because addr has 256 possible values, SystemVerilog evenly distributes them across 64 auto-bins (4 values per bin).",
                "topic": "Functional Coverage"
            },
            {
                "q": "In a coverpoint, what is the difference between these two bin declarations?\n\nbins low   = {[0:3]};\nbins low[] = {[0:3]};",
                "opts": [
                    "1 4",
                    "Preponed region, before any net or variable changes in the current time slot",
                    "low creates 1 single bin for values 0..3; low[] creates 4 separate bins (one each for 0, 1, 2, 3)",
                    "Treats all variables as non-random state variables and checks whether all active constraints are currently satisfied"
                ],
                "ans": 2,
                "exp": "Adding empty brackets [] creates an array of individual bins—one per value in the range—requiring all 4 values to be hit for 100% coverage.",
                "topic": "Functional Coverage"
            },
            {
                "q": "How do ignore_bins and illegal_bins behave differently when a matching value is sampled?",
                "opts": [
                    "A void function can be called from both functions and tasks",
                    "To initialize the base class properties before the subclass constructor executes",
                    "1 4",
                    "ignore_bins silently excludes the value from coverage; illegal_bins excludes it AND reports a runtime error"
                ],
                "ans": 3,
                "exp": "Use ignore_bins for valid-but-untracked values and illegal_bins to catch values that should never occur.",
                "topic": "Functional Coverage"
            },
            {
                "q": "What does the transition bin below match?\n\nbins burst = (1 => 2[*3] => 0);",
                "opts": [
                    "Preponed -> Active -> Inactive -> NBA -> Observed -> Reactive -> Postponed",
                    "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
                    "automatic lifetime; public visibility",
                    "$unit visibility depends on how files are grouped on the compiler command line"
                ],
                "ans": 1,
                "exp": "2[*3] expands to 2 => 2 => 2 , so the full transition sequence is 1 => 2 => 2 => 2 => 0 .",
                "topic": "Functional Coverage"
            },
            {
                "q": "What does the wildcard bin below match in a 4-bit coverpoint?\n\nwildcard bins even = {4'b???0};",
                "opts": [
                    "Treats all variables as non-random state variables and checks whether all active constraints are currently satisfied",
                    "Writing to any net or variable or scheduling events in earlier regions of the current time slot",
                    "The mailbox fills with 10 handles pointing to the exact same object, so each randomize() overwrites in-flight transactions",
                    "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)"
                ],
                "ans": 3,
                "exp": "In wildcard bins , ? , x , and z act as don't-care wildcards matching both 0 and 1.",
                "topic": "Functional Coverage"
            },
            {
                "q": "How do you disable sampling of a specific coverpoint during reset ( rst == 1 )?\n\ncp_op: coverpoint op iff (!rst);",
                "opts": [
                    "It avoids copying the entire array onto the stack while preventing accidental modification",
                    "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
                    "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
                    "Add iff (!rst) to the coverpoint declaration"
                ],
                "ans": 3,
                "exp": "The iff guard condition prevents the coverpoint (or bin) from sampling whenever the condition evaluates to false.",
                "topic": "Functional Coverage"
            },
            {
                "q": "Given two coverpoints cp_a (4 bins) and cp_b (3 bins), how many cross bins does cross cp_a, cp_b; generate by default?",
                "opts": [
                    "Static methods can be called via ClassName::method() when no object instance exists",
                    "12",
                    "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
                    "To enforce type safety so a value written as one member cannot be read as another member"
                ],
                "ans": 1,
                "exp": "Cross coverage computes the Cartesian product of the bins of its constituent coverpoints: 4 × 3 = 12 cross bins.",
                "topic": "Functional Coverage"
            },
            {
                "q": "When you only want cross cp_a, cp_b; to contribute to a covergroup's total coverage score (and NOT cp_a and cp_b individually), what should you set?\n\ncp_a: coverpoint a { option.weight = 0; }\ncp_b: coverpoint b { option.weight = 0; }\ncx_ab: cross cp_a, cp_b;",
                "opts": [
                    "3 3 3",
                    "The Child's constraint completely overrides (replaces) the Parent's constraint",
                    "Set option.weight = 0; inside cp_a and cp_b",
                    "$unit visibility depends on how files are grouped on the compiler command line"
                ],
                "ans": 2,
                "exp": "Setting option.weight = 0 removes individual coverpoints from the weighted total while still allowing them to form the cross.",
                "topic": "Functional Coverage"
            },
            {
                "q": "If you instantiate the same covergroup in 4 separate port monitors, what must you set to track each instance's coverage separately in reports?",
                "opts": [
                    "It avoids copying the entire array onto the stack while preventing accidental modification",
                    "c = c + 1;",
                    "option.per_instance = 1;",
                    "Associative arrays allocate memory only for indices that are actually written"
                ],
                "ans": 2,
                "exp": "By default, SystemVerilog merges all instances of a covergroup type into a single type-level metric unless option.per_instance = 1 is enabled.",
                "topic": "Functional Coverage"
            },
            {
                "q": "In a cross block, what does the statement below do?\n\nignore_bins no_wr_zero = binsof(cp_op) intersect {WRITE} &&\n                         binsof(cp_len) intersect {0};",
                "opts": [
                    "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it",
                    "The variable 'addr' (50) in the calling scope outside the class",
                    "randc cycles through all possible values in random order without repeating until every value is generated",
                    "Excludes only the cross bin(s) where cp_op is WRITE AND cp_len is 0"
                ],
                "ans": 3,
                "exp": "binsof() intersect {} selects specific coverpoint bins, and && narrows the exclusion to the exact invalid cross combination.",
                "topic": "Functional Coverage"
            },
            {
                "q": "In a layered SystemVerilog testbench, what is the primary responsibility of the Driver versus the Monitor?",
                "opts": [
                    "Implication |-> can pass vacuously when a is 0, whereas sequence (a ##1 b) only hits when both a and b actually occur",
                    "1 0",
                    "Driver converts transactions into pin-level DUT stimulus; Monitor passively observes DUT pins and reconstructs transactions",
                    "always_comb executes once at time 0 and includes signals read inside called functions"
                ],
                "ans": 2,
                "exp": "Drivers actively stimulate DUT inputs at the signal layer, while Monitors passively sample pins without ever driving them, sending observed transactions to the scoreboard and coverage collector.",
                "topic": "Testbench Architecture"
            },
            {
                "q": "What bug occurs in the generator loop below?\n\ntask run();\n  Transaction tr = new();\n  repeat (10) begin\n    void'(tr.randomize());\n    gen2drv.put(tr);\n  end\nendtask",
                "opts": [
                    "To enforce type safety so a value written as one member cannot be read as another member",
                    "The mailbox fills with 10 handles pointing to the exact same object, so each randomize() overwrites in-flight transactions",
                    "low creates 1 single bin for values 0..3; low[] creates 4 separate bins (one each for 0, 1, 2, 3)",
                    "peek() copies the front item without removing it from the mailbox"
                ],
                "ans": 1,
                "exp": "Because tr = new() is outside the loop, every put(tr) pushes the same handle. Constructing a new object (or cloning a blueprint) inside the loop fixes this.",
                "topic": "Testbench Architecture"
            },
            {
                "q": "Why do OOP testbench classes (like Driver and Monitor) use a virtual interface instead of directly instantiating a physical interface ?",
                "opts": [
                    "It lets a test swap in a derived transaction subclass (with custom constraints or errors) without modifying the Generator code",
                    "randc cycles through all possible values in random order without repeating until every value is generated",
                    "Implication |-> can pass vacuously when a is 0, whereas sequence (a ##1 b) only hits when both a and b actually occur",
                    "Interfaces are static hierarchy objects elaborated at compile time, whereas classes are dynamic objects created at run time"
                ],
                "ans": 3,
                "exp": "A virtual interface is a handle that bridges dynamic OOP testbench components to static hardware interface instances.",
                "topic": "Testbench Architecture"
            },
            {
                "q": "In a layered testbench, what is the purpose of the Blueprint Pattern inside a Generator?\n\nclass Generator;\n  Transaction blueprint;\n  mailbox #(Transaction) gen2drv;\n\n  task run();\n    Transaction tr;\n    repeat (10) begin\n      void'(blueprint.randomize());\n      tr = blueprint.copy();\n      gen2drv.put(tr);\n    end\n  endtask\nendclass",
                "opts": [
                    "That exactly one case item matches (no overlap and no missing match)",
                    "3 3 3",
                    "It lets a test swap in a derived transaction subclass (with custom constraints or errors) without modifying the Generator code",
                    "1 0"
                ],
                "ans": 2,
                "exp": "By randomizing and cloning a replaceable blueprint handle via a virtual copy() method, tests can inject extended transactions cleanly.",
                "topic": "Testbench Architecture"
            },
            {
                "q": "Why are Callbacks used in reusable testbench components such as Drivers and Monitors?",
                "opts": [
                    "To provide extension hooks for error injection, coverage sampling, or scoreboard notification without editing the base component",
                    "ref shares a single variable by reference; inout connects nets with driver resolution",
                    "-128",
                    "1 0"
                ],
                "ans": 0,
                "exp": "Callbacks let individual tests register custom pre/post hooks (e.g., pre_tx , post_rx ) while keeping the environment code untouched.",
                "topic": "Testbench Architecture"
            },
            {
                "q": "In a self-checking testbench, what is the difference between a Reference Model (Predictor) and a Scoreboard / Checker ?",
                "opts": [
                    "0 (an out-of-range value not in state_e)",
                    "x, 0, \"\", null",
                    "ref and ref",
                    "The predictor computes expected outputs from input transactions; the scoreboard/checker compares actual DUT outputs from the monitor against those expected outputs"
                ],
                "ans": 3,
                "exp": "Separating prediction from comparison keeps checking modular and allows out-of-order or latency-tolerant verification.",
                "topic": "Testbench Architecture"
            },
            {
                "q": "Why should functional coverage data be discarded if a simulation run fails with errors?",
                "opts": [
                    "That en remains true on every clock cycle from req through ack inclusive",
                    "1 4",
                    "A class can implement multiple interface classes, achieving multiple-inheritance polymorphism",
                    "A failing DUT may reach invalid states or corrupt transactions, producing misleading coverage metrics"
                ],
                "ans": 3,
                "exp": "Coverage closure is only meaningful when gathered from passing simulations where the DUT behaved according to specification.",
                "topic": "Testbench Architecture"
            },
            {
                "q": "What happens if you use a typedef for a parameterized virtual interface?\n\ninterface bus_if #(parameter int W = 8) (input logic clk);\n  logic [W-1:0] data;\nendinterface\n\ntypedef virtual bus_if #(16) vbus16_t;",
                "opts": [
                    "20 10",
                    "Use typedef class B; before class A",
                    "To capture a signal value at the start of each overlapping pipeline thread independently",
                    "It ensures the virtual interface handle matches the exact parameter specialization (W = 16) of the physical interface"
                ],
                "ans": 3,
                "exp": "Virtual interface handles must match the exact parameter values of the physical interface instance they bind to; a typedef avoids mismatch errors.",
                "topic": "Testbench Architecture"
            },
            {
                "q": "What is the difference between a pure and a context imported DPI-C function?",
                "opts": [
                    "int is 2-state and integer is 4-state",
                    "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
                    "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
                    "60/220 and 20/100"
                ],
                "ans": 1,
                "exp": "Declaring a C function pure allows aggressive compiler optimizations, while context is mandatory if the C code calls back into SystemVerilog or uses VPI/scope functions.",
                "topic": "DPI & C Interfacing"
            },
            {
                "q": "What is the chandle data type used for in SystemVerilog?",
                "opts": [
                    "A pure virtual method has no body in the abstract class and must be implemented by concrete subclasses",
                    "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
                    "0 then 2",
                    "Add iff (!rst) to the coverpoint declaration"
                ],
                "ans": 1,
                "exp": "A chandle defaults to null , cannot be used in arithmetic or ports, and safely holds foreign-language pointers across DPI calls.",
                "topic": "DPI & C Interfacing"
            }
        ]
    }
]
  },

  /* ══════════════════════════════════════════════════════
     SUBJECT 4: UVM ARCHITECTURE (IEEE 1800.2) (20 Questions)
  ══════════════════════════════════════════════════════ */
  uvm: {
    title: "UVM Architecture (IEEE 1800.2)",
    topics: [
      {
        id: "uvm_core",
        title: "UVM Architecture, TLM & Phasing",
        questions: [
          {
      q: "Which component is instantiated in an agent configured in UVM_PASSIVE mode?",
      opts: [
        "Driver and Sequencer only",
        "Driver, Sequencer, and Monitor",
        "Scoreboard and Environment",
        "Only the Monitor"
      ],
      ans: 3,
      exp: "Passive agents do not drive stimulus; only the monitor is instantiated for observation."
    },
          {
      q: "In what hierarchical order do uvm_components execute their build_phase and connect_phase?",
      opts: [
        "Both execute Bottom-Up",
        "Both execute Top-Down",
        "build_phase is Top-Down; connect_phase is Bottom-Up",
        "build_phase is Bottom-Up; connect_phase is Top-Down"
      ],
      ans: 2,
      exp: "build_phase is Top-Down so parents configure child components; connect_phase is Bottom-Up so leaf ports are ready."
    },
          {
      q: "What happens in a UVM simulation if a test starts run_phase without calling phase.raise_objection()?",
      opts: [
        "Simulation hangs indefinitely",
        "Objection is raised automatically",
        "The run_phase terminates immediately at simulation time 0 and simulation ends",
        "Compile error"
      ],
      ans: 2,
      exp: "Zero active objections cause immediate phase completion at time 0."
    },
          {
      q: "What is the fundamental difference between uvm_component and uvm_object?",
      opts: [
        "uvm_components are static hierarchical entities with phases; uvm_objects are transient data items",
        "uvm_objects participate in phasing; components do not",
        "uvm_objects are created at time 0 only",
        "uvm_components cannot be factory overridden"
      ],
      ans: 0,
      exp: "uvm_components form the permanent structural testbench hierarchy; uvm_objects are transient transactions."
    },
          {
      q: "What does the driver method seq_item_port.item_done() do?",
      opts: [
        "Resets DUT interface",
        "Signals to the sequencer that the transaction has been processed, unblocking sequence's finish_item()",
        "Terminates run_phase",
        "Deletes the sequence item from memory"
      ],
      ans: 1,
      exp: "Completes the driver-sequencer handshake, unblocking finish_item()."
    },
          {
      q: "What is the role of an Analysis Port (uvm_analysis_port)?",
      opts: [
        "Acts as a bounded FIFO",
        "Drives physical pins on DUT",
        "Enables non-blocking zero-time 1-to-many broadcast of observed packets via the write() method",
        "Randomizes sequence items"
      ],
      ans: 2,
      exp: "Analysis ports broadcast transactions to scoreboards and coverage collectors simultaneously."
    },
          {
      q: "What does set_type_override_by_type do in the UVM factory?",
      opts: [
        "Changes parameter widths",
        "Overrides a single component instance",
        "Replaces all instantiations of a target class type with a derived class type across the entire testbench",
        "Deletes old class definition"
      ],
      ans: 2,
      exp: "Type overrides substitute requested class types globally."
    },
          {
      q: "What is Frontdoor vs Backdoor access in the UVM Register Abstraction Layer (RAL)?",
      opts: [
        "There is no difference in simulation speed",
        "Frontdoor is zero-time; Backdoor consumes clocks",
        "Backdoor access requires a physical driver",
        "Frontdoor executes physical bus pin transactions; Backdoor accesses design registers directly via zero-time simulator HDL paths"
      ],
      ans: 3,
      exp: "Frontdoor consumes bus clocks; Backdoor uses simulator VPI/HDL peek/poke in 0 time."
    },
          {
      q: "What is the purpose of the uvm_reg_adapter in RAL?",
      opts: [
        "Translates abstract register operations (uvm_reg_bus_op) into physical bus sequence items and vice versa",
        "Monitors reset pins",
        "Implements clock domain crossing",
        "Generates random address maps"
      ],
      ans: 0,
      exp: "Converts register read/write commands to bus transactions (e.g. AXI/APB sequence items)."
    },
          {
      q: "What does uvm_config_db#(T)::get() return if the configuration field is not found?",
      opts: [
        "1 (returns true)",
        "0 (returns false without throwing fatal error)",
        "Fatal compile error",
        "Default factory instance"
      ],
      ans: 1,
      exp: "Returns 0 (false), allowing testbenches to verify whether configuration settings were applied."
    },
          {
      q: "What is a Virtual Sequencer in UVM?",
      opts: [
        "A synthesizable sequencer",
        "A sequencer with no sequence items",
        "A software driver",
        "A sequencer containing handles to sub-sequencers to coordinate multi-interface system transactions"
      ],
      ans: 3,
      exp: "Coordinates multi-interface stimulus across physical protocol sequencers."
    },
          {
      q: "Which phase in UVM is a task that consumes simulation time?",
      opts: [
        "build_phase",
        "extract_phase",
        "run_phase",
        "connect_phase"
      ],
      ans: 2,
      exp: "run_phase is the only time-consuming task phase; all others are functions."
    },
          {
      q: "What does the macro \`uvm_component_utils(my_driver) accomplish?",
      opts: [
        "Creates physical clock pins",
        "Generates sequence items",
        "Registers the class with the UVM factory and defines type identification wrappers",
        "Instantiates the driver automatically"
      ],
      ans: 2,
      exp: "Registers the component type with the factory for override and dynamic creation."
    },
          {
      q: "What is the function of uvm_heartbeat?",
      opts: [
        "Measures power dissipation",
        "Monitors testbench objection activity to detect simulation hangs and deadlocks",
        "Synchronizes resets",
        "Generates system clock"
      ],
      ans: 1,
      exp: "Tracks periodic progress to diagnose testbench hangs."
    },
          {
      q: "What does phase.set_drain_time(this, 100ns) do?",
      opts: [
        "Drains FIFO contents to disk",
        "Delays phase termination by 100ns after all objections drop, allowing in-flight pipeline transfers to complete",
        "Forces simulation to stop at 100ns",
        "Sets clock period to 100ns"
      ],
      ans: 1,
      exp: "Provides settling margin for in-flight DUT pipeline cycles before exiting phase."
    },
          {
      q: "What is the difference between uvm_create and uvm_do macros?",
      opts: [
        "\`uvm_do cannot randomize",
        "They are aliases",
        "\`uvm_create sends the item",
        "\`uvm_create only allocates the object; \`uvm_do creates, randomizes, and sends it through the driver handshake"
      ],
      ans: 3,
      exp: "\`uvm_do encapsulates create, pre_do, randomize, and send_request/item_done."
    },
          {
      q: "In UVM TLM, what is an 'imp' port?",
      opts: [
        "An initiating port",
        "A socket",
        "A pass-through export",
        "The termination endpoint providing the actual implementation of the interface methods (e.g. write)"
      ],
      ans: 3,
      exp: "imp (implementation) is the final leaf port containing the concrete method code."
    },
          {
      q: "What is a uvm_subscriber?",
      opts: [
        "A stimulus generator",
        "A virtual interface wrapper",
        "A simulator process",
        "A specialized uvm_component with an analysis export providing an abstract write() method (used for scoreboards/coverage)"
      ],
      ans: 3,
      exp: "uvm_subscriber extends uvm_component, pre-declaring an analysis export."
    },
          {
      q: "What does run_test('test_name') do?",
      opts: [
        "Instantiates the specified test from the factory and starts the UVM phasing graph from time 0",
        "Checks assertions only",
        "Compiles Verilog files",
        "Generates coverage report"
      ],
      ans: 0,
      exp: "The top-level bootstrap creating uvm_root and launching test phases."
    },
          {
      q: "Why should uvm_sequence_item never be registered with \`uvm_component_utils?",
      opts: [
        "It causes syntax error",
        "Because sequence items are uvm_objects, not components, and must use \`uvm_object_utils",
        "It breaks randomize()",
        "Because components cannot have transactions"
      ],
      ans: 1,
      exp: "Objects must use \`uvm_object_utils because they lack parent-child hierarchy and phasing."
    }
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════════
     SUBJECT 5: GIT & GVIM (20 Questions)
  ══════════════════════════════════════════════════════ */
  "git-gvim": {
    title: "Git & GVim",
    topics: [
      {
        id: "tools_core",
        title: "Git Workflows & GVim Productivity",
        questions: [
          {
      q: "Which command applies a single specific commit from another branch onto your current active branch?",
      opts: [
        "git rebase -i",
        "git cherry-pick <commit-hash>",
        "git stash pop",
        "git merge --single"
      ],
      ans: 1,
      exp: "git cherry-pick applies changes introduced by a specific commit onto the current branch."
    },
          {
      q: "What command temporarily shelves uncommitted working directory edits to pull urgent upstream RTL changes?",
      opts: [
        "git stash",
        "git reset --hard",
        "git checkout .",
        "git clean -fd"
      ],
      ans: 0,
      exp: "git stash saves dirty working directory state onto a stash stack."
    },
          {
      q: "In GVim Normal mode, what command splits the active window horizontally?",
      opts: [
        ":split (or :sp)",
        "Ctrl+w v",
        ":vsplit (or :vsp)",
        ":tabnew"
      ],
      ans: 0,
      exp: ":sp or :split creates a horizontal window split."
    },
          {
      q: "In GVim, which command globally substitutes all occurrences of 'old_sig' with 'new_sig' across an entire file?",
      opts: [
        "/old_sig/new_sig",
        ":g/old_sig/new_sig",
        ":%s/old_sig/new_sig/g",
        ":s/old_sig/new_sig/g"
      ],
      ans: 2,
      exp: ":%s/old/new/g searches the entire file (%) and replaces globally (g)."
    },
          {
      q: "What is the difference between 'git merge' and 'git rebase'?",
      opts: [
        "There is no difference",
        "git rebase is non-reversible",
        "git rebase replays local commits on top of upstream for a linear history; git merge creates a merge commit",
        "git merge deletes old commits"
      ],
      ans: 2,
      exp: "rebase rewrites commit base for a linear history; merge preserves branched history."
    },
          {
      q: "In GVim, what key switches from Insert mode back to Normal mode?",
      opts: [
        "Enter",
        "Tab",
        "Esc (or Ctrl+[)",
        "Space"
      ],
      ans: 2,
      exp: "Escape or Ctrl+[ exits Insert mode to Normal command mode."
    },
          {
      q: "What command creates and immediately switches to a new Git branch named 'dv_feature'?",
      opts: [
        "git branch dv_feature",
        "git checkout -b dv_feature",
        "git switch dv_feature",
        "git new dv_feature"
      ],
      ans: 1,
      exp: "git checkout -b <name> creates and checks out the new branch in one step."
    },
          {
      q: "In GVim, how do you delete an entire line and place it in the paste register?",
      opts: [
        "dw",
        "yy",
        "cc",
        "dd"
      ],
      ans: 3,
      exp: "dd deletes the current line and saves it into the default register."
    },
          {
      q: "In GVim, how do you undo the last change?",
      opts: [
        "d",
        "Ctrl+z",
        "u",
        "Ctrl+r"
      ],
      ans: 2,
      exp: "Pressing 'u' in Normal mode undoes the last modification."
    },
          {
      q: "In GVim, what command moves the cursor to the end of the file?",
      opts: [
        "$",
        "G",
        "0",
        "gg"
      ],
      ans: 1,
      exp: "'G' moves cursor to the last line; 'gg' moves to the first line."
    },
          {
      q: "What does 'git diff --staged' display?",
      opts: [
        "Commit log history",
        "Differences between staged changes in the index and the latest commit",
        "Differences between remote and local",
        "Differences between working tree and index"
      ],
      ans: 1,
      exp: "Compares the staging area (index) with HEAD."
    },
          {
      q: "In GVim, how do you split the window vertically?",
      opts: [
        ":split",
        "Ctrl+w s",
        ":sp",
        ":vsplit (or :vsp)"
      ],
      ans: 3,
      exp: ":vsplit or :vsp creates a vertical split."
    },
          {
      q: "What command discards all uncommitted local modifications and resets the working tree completely to HEAD?",
      opts: [
        "git checkout",
        "git reset --soft HEAD",
        "git reset --hard HEAD",
        "git stash"
      ],
      ans: 2,
      exp: "git reset --hard HEAD wipes uncommitted modifications."
    },
          {
      q: "In GVim, how do you switch focus between split windows?",
      opts: [
        "Ctrl+w w",
        "Alt+Tab",
        ":next",
        "Tab"
      ],
      ans: 0,
      exp: "Ctrl+w w cycles cursor focus across split windows."
    },
          {
      q: "In GVim, which setting in ~/.vimrc enables syntax highlighting for SystemVerilog?",
      opts: [
        "syntax on",
        "set number",
        "set hlsearch",
        "set syntax=ON"
      ],
      ans: 0,
      exp: "'syntax on' enables color syntax parsing."
    },
          {
      q: "What command shows a compact, one-line graphical commit history in Git?",
      opts: [
        "git branch -a",
        "git log --oneline --graph",
        "git status",
        "git reflog"
      ],
      ans: 1,
      exp: "git log --oneline --graph provides a clean ASCII commit tree."
    },
          {
      q: "In GVim, what key moves the cursor to the end of the current line?",
      opts: [
        "^",
        "w",
        "0",
        "$"
      ],
      ans: 3,
      exp: "'$' moves to the end of the line; '0' moves to column 0."
    },
          {
      q: "What is 'git cherry-pick' typically used for in semiconductor verification?",
      opts: [
        "Deleting branches",
        "Squashing 10 commits into 1",
        "Reverting the entire repo",
        "Pulling a critical RTL bugfix commit from a development branch into a testbench regression branch"
      ],
      ans: 3,
      exp: "Applies an isolated commit cleanly across branches without merging unverified changes."
    },
          {
      q: "In GVim, how do you save a file and quit in one command?",
      opts: [
        ":exit!",
        ":q!",
        ":wq (or :x or ZZ)",
        ":w"
      ],
      ans: 2,
      exp: ":wq or :x writes changes and exits GVim."
    },
          {
      q: "What is the purpose of .gitignore in an ASIC repository?",
      opts: [
        "Prevents merge conflicts",
        "Speeds up compilation",
        "Encrypts Verilog source code",
        "Prevents simulation wave dumps (.vcd, .fsdb), log files, and compiled binary caches from polluting the repo"
      ],
      ans: 3,
      exp: "Excludes heavy, ephemeral simulation artifacts from version control tracking."
    }
        ]
      }
    ]
  }
};

window.RAPID_ROUND_BANK = {
  verilog: [
  {
    "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = 4'b1011;\n  $display(\"%b\", a);\nend",
    "opts": [
      "00111100",
      "if-else-if synthesizes to a priority encoder (chained muxes); a parallel case synthesizes to a balanced multiplexer",
      "00001011",
      "ANSI-style declares port directions, types, and widths directly inside the module port list without repeating port names"
    ],
    "ans": 2,
    "exp": "When a smaller unsigned literal ( 4'b1011 ) is assigned to a wider 8-bit vector, Verilog zero-extends the left (MSB) bits.",
    "topic": "Data Types & Literals"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [7:0] a, b;\ninitial begin\n  a = 8'bx1;\n  b = 8'bz1;\n  $display(\"%b %b\", a, b);\nend",
    "opts": [
      "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits",
      "Modeling one-hot FSMs or priority encoders cleanly and compactly",
      "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs",
      "xxxxxxx1 zzzzzzz1"
    ],
    "ans": 3,
    "exp": "In sized literals, if the leftmost explicitly written bit is x or z , Verilog left-pads the remaining MSBs with x or z respectively (not 0 ).",
    "topic": "Data Types & Literals"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 8'hA5;\n  $display(\"%h\", a);\nend",
    "opts": [
      "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits",
      "5",
      "0 1 0",
      "y remains 0 (the 3-unit pulse is filtered out by inertial delay)"
    ],
    "ans": 1,
    "exp": "When assigning a wider value ( 8'hA5 = 8'b1010_0101 ) to a narrower 4-bit target, Verilog truncates the upper MSBs and keeps the lower 4 bits ( 4'h5 ).",
    "topic": "Data Types & Literals"
  },
  {
    "q": "Find the output of the following Verilog code:\n\ninteger i;\nreg [31:0] r;\ninitial begin\n  i = -1;\n  r = -1;\n  $display(\"%0d %0d\", i, r);\nend",
    "opts": [
      "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment",
      "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance",
      "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
      "-1 4294967295"
    ],
    "ans": 3,
    "exp": "integer is a 32-bit signed variable, so -1 prints as -1 . reg [31:0] is unsigned by default, so two's complement 32'hFFFF_FFFF prints as 4294967295 .",
    "topic": "Data Types & Literals"
  },
  {
    "q": "Which of the following is an ILLEGAL Verilog identifier?\n\n// A) _data_bus\n// B) bus$1\n// C) 1_bus\n// D) \\1_bus ",
    "opts": [
      "-1 4294967295",
      "1_bus",
      "5",
      "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance"
    ],
    "ans": 1,
    "exp": "Simple Verilog identifiers must start with a letter or underscore ( _ ), never a digit or $ . Escaped identifiers starting with \\ and ending with whitespace (like \\1_bus ) can start with a digit.",
    "topic": "Data Types & Literals"
  },
  {
    "q": "How is a 256-word by 8-bit memory array declared in Verilog?\n\nreg [7:0] mem [0:255];",
    "opts": [
      "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
      "0 then 16",
      "Multiple bits can change simultaneously (e.g., 0111 -> 1000), and routing skew can cause the destination clock to sample a mix of old and new bits (corrupted value)",
      "reg [7:0] mem [0:255];"
    ],
    "ans": 3,
    "exp": "The vector width ( [7:0] ) goes before the identifier, and the array depth ( [0:255] ) goes after the identifier.",
    "topic": "Data Types & Literals"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 4'b1101;\n  $display(\"%b %b\", a[3:2], a[0]);\nend",
    "opts": [
      "Evaluates to x, which is treated as FALSE by the if statement!",
      "Real hardware only has 0 and 1 states, so synthesis tools cannot synthesize 4-state x/z comparisons (and typically treat === as ==)",
      "11 1",
      "Its iteration bounds must be statically determinable constants at elaboration/synthesis time"
    ],
    "ans": 2,
    "exp": "Bit 3 is the MSB ( 1 ), bit 2 is 1 , bit 1 is 0 , and bit 0 is the LSB ( 1 ).",
    "topic": "Data Types & Literals"
  },
  {
    "q": "Find the output of the following Verilog-2001 indexed part-select code:\n\nreg [15:0] bus = 16'hABCD;\ninteger idx = 4;\ninitial begin\n  $display(\"%h %h\", bus[idx +: 4], bus[idx + 3 -: 4]);\nend",
    "opts": [
      "c c",
      "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable",
      "FALSE",
      "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment"
    ],
    "ans": 0,
    "exp": "bus[4 +: 4] selects 4 bits starting at bit 4 going up: bus[7:4] = 4'hC . bus[7 -: 4] selects 4 bits starting at bit 7 going down: bus[7:4] = 4'hC .",
    "topic": "Data Types & Literals"
  },
  {
    "q": "Which real literal is INVALID in Verilog?\n\n// A) 0.5\n// B) 1.2e-3\n// C) .5\n// D) 23E4",
    "opts": [
      "case matches 0/1/x/z literally; casez treats z and ? as don't-cares; casex treats x, z, and ? as don't-cares",
      "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order",
      ".5",
      "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output"
    ],
    "ans": 2,
    "exp": "Verilog requires at least one digit on BOTH sides of a decimal point in fixed-point/real literals (so 0.5 is valid, but .5 and 5. are illegal).",
    "topic": "Data Types & Literals"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b %b\", &a, |a, ^a);\nend",
    "opts": [
      "0 1 0",
      "It is right-justified and truncated on the left, storing only 'i' (8'h69)",
      "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
      "0010 1"
    ],
    "ans": 0,
    "exp": "Unary reduction operators reduce a vector to 1 bit: &a (AND all bits) = 0 , |a (OR all bits) = 1 , ^a (XOR / even parity) = 0 .",
    "topic": "Operators & Expressions"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b10x0;\nreg [3:0] b = 4'b10x0;\ninitial begin\n  $display(\"%b %b\", (a == b), (a === b));\nend",
    "opts": [
      "1: 0, 2: 0, 3: 1",
      "a = 1, b = 0 (values swap cleanly)",
      "x 1",
      "BRANCH_1"
    ],
    "ans": 2,
    "exp": "Logical equality ( == ) returns x if any compared bit is x or z . Case equality ( === ) compares all 4 states literally, returning 1 .",
    "topic": "Operators & Expressions"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b\", ~a, !a);\nend",
    "opts": [
      "Synthesis tools ignore # delays completely, which can cause pre-synthesis simulation to mask race conditions or differ from post-synthesis netlists",
      "0101 0",
      "0 1 0",
      "A begin ... end block"
    ],
    "ans": 1,
    "exp": "~ is bitwise NOT (inverts every bit: 0101 ). ! is logical NOT (treats non-zero a as true and returns 1-bit 0 ).",
    "topic": "Operators & Expressions"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = {2{2'b10}, 4'hF};\n  $display(\"%b\", a);\nend",
    "opts": [
      "10101111",
      "initial executes once starting at time 0; always repeats continuously throughout simulation",
      "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment",
      "Synthesis tools obey the pragmas while simulators ignore them, creating simulation-vs-synthesis mismatches"
    ],
    "ans": 0,
    "exp": "{2{2'b10}} replicates 2'b10 twice to produce 4'b1010 , which is concatenated with 4'b1111 to yield 8'b10101111 .",
    "topic": "Operators & Expressions"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -8'd16; // 8'b1111_0000\ninitial begin\n  $display(\"%b %b\", (a >> 2), (a >>> 2));\nend",
    "opts": [
      "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance",
      "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
      "Assign default values to all outputs at the top of the always block, OR cover every branch (complete if-else and default in case)",
      "00111100 11111100"
    ],
    "ans": 3,
    "exp": "Logical right shift ( >> ) always shifts in 0 s. Arithmetic right shift ( >>> ) sign-extends the MSB ( 1 ) when the operand is declared signed .",
    "topic": "Operators & Expressions"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [7:0] a = 8'b1111_0000; // unsigned!\ninitial begin\n  $display(\"%b\", (a >>> 2));\nend",
    "opts": [
      "00111100",
      "To conditionally or iteratively instantiate modules, nets, or always blocks at elaboration time based on parameters",
      "assign/deassign only apply to regs and are overridden by force/release; force/release apply to both nets and regs and have highest priority",
      "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)"
    ],
    "ans": 0,
    "exp": "Arithmetic right shift ( >>> ) ONLY sign-extends if the left operand is signed . For an unsigned operand, >>> behaves identically to logical shift >> .",
    "topic": "Operators & Expressions"
  }
],
  systemverilog: [
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbyte b = 127;\ninitial begin\n  b = b + 1;\n  $display(\"%0d\", b);\nend",
    "opts": [
      "-128",
      "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking",
      "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
      "As a function it returns 0 with no error; as a task it triggers a runtime error"
    ],
    "ans": 0,
    "exp": "byte is an 8-bit signed 2-state integer with range -128 to +127. Adding 1 to 127 ( 8'h7F ) wraps around in two's complement to 8'h80 , which is -128.",
    "topic": "Data Types"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nlogic [3:0] a = 4'b10xz;\nbit   [3:0] b;\ninitial begin\n  b = a;\n  $display(\"%b\", b);\nend",
    "opts": [
      "1000",
      "1 4",
      "ffff",
      "peek() copies the front item without removing it from the mailbox"
    ],
    "ans": 0,
    "exp": "When converting a 4-state value to a 2-state type ( bit ), every x and z bit is automatically converted to 0 .",
    "topic": "Data Types"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nlogic [15:0] a;\ninitial begin\n  a = '1;\n  $display(\"%h\", a);\nend",
    "opts": [
      "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match",
      "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
      "ffff",
      "1"
    ],
    "ans": 2,
    "exp": "The unbased unsized fill literal '1 fills all bits of the target vector with 1 , yielding 16'hffff .",
    "topic": "Literals & Operators"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint a, b;\ninitial begin\n  a = 3.5;\n  b = -1.5;\n  $display(\"%0d %0d\", a, b);\nend",
    "opts": [
      "The sampled value of sig 2 clocking events ago",
      "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking",
      "Code coverage is automatically extracted from RTL structure; functional coverage is user-written to track verification plan features",
      "4 -2"
    ],
    "ans": 3,
    "exp": "Converting real to an integer rounds to the nearest integer rather than truncating, with ties ( .5 ) rounded away from zero.",
    "topic": "Data Types"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbit [0:0] a = 1;\nbit [7:0] b;\ninitial begin\n  $display(\"%0d\", a + a);\n  b = a + a;\n  $display(\"%0d\", b);\nend",
    "opts": [
      "wire w = a & b is a continuous assignment; logic v = a & b is a one-time initialization",
      "int is a 32-bit signed type, allowing negative values and 32-bit modular wrap-around",
      "0 then 2",
      "It is a compile error if request is only exposed via clocking cb in the TEST modport"
    ],
    "ans": 2,
    "exp": "In $display(\"%0d\", a + a) , a + a is self-determined and evaluated at 1-bit width, overflowing 1 + 1 to 0 . In b = a + a , the 8-bit LHS expands the context width to 8 bits, producing 2 .",
    "topic": "Literals & Operators"
  },
  {
    "q": "In the declaration below, how are the packed and unpacked dimensions organized?\n\nbit [3:0][7:0] arr [5];",
    "opts": [
      "An unpacked array of 5 elements, each being 4 packed 8-bit bytes",
      "low creates 1 single bin for values 0..3; low[] creates 4 separate bins (one each for 0, 1, 2, 3)",
      "1/5 without solve...before; 1/2 with solve x before y",
      "The predictor computes expected outputs from input transactions; the scoreboard/checker compares actual DUT outputs from the monitor against those expected outputs"
    ],
    "ans": 0,
    "exp": "Dimensions before the identifier ( [3:0][7:0] ) are packed (contiguous 32-bit vector of four 8-bit bytes); dimensions after the identifier ( [5] ) are unpacked (5 elements indexed 0 to 4 ).",
    "topic": "Arrays & Queues"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbit [3:0][7:0] pkt = 32'hCAFE_BEEF;\ninitial begin\n  $display(\"%h %b\", pkt[2], pkt[0][0]);\nend",
    "opts": [
      "randc cycles through all possible values in random order without repeating until every value is generated",
      "fe 1",
      "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
      "intersect requires both sequences to start AND end on the exact same cycle; and only requires them to start on the same cycle"
    ],
    "ans": 1,
    "exp": "Byte 3 is CA , byte 2 is FE , byte 1 is BE , and byte 0 is EF ( 8'b1110_1111 ). Thus pkt[2] is fe and pkt[0][0] (LSB of EF ) is 1 .",
    "topic": "Arrays & Queues"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint d[];\ninitial begin\n  d = new[3]('{10, 20, 30});\n  d = new[5](d);\n  $display(\"%0d %0d %0d\", d.size(), d[2], d[4]);\nend",
    "opts": [
      "local is accessible only inside the same class; protected is accessible in the same class and derived subclasses",
      "5 30 0",
      "$onehot returns 0; $onehot0 returns 1",
      "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking"
    ],
    "ans": 1,
    "exp": "new[5](d) resizes the dynamic array to 5 elements, preserves the first 3 existing elements (10, 20, 30), and pads the new elements (indices 3 and 4) with the default value 0 .",
    "topic": "Arrays & Queues"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint q[$] = {1, 2, 3};\ninitial begin\n  q.push_front(0);\n  q.push_back(4);\n  void'(q.pop_front());\n  $display(\"%0d %0d\", q[0], q[$]);\nend",
    "opts": [
      "12",
      "1 4",
      "Programs represent finite tests that implicitly end when all initial blocks finish",
      "Two separate copies: one for Stack#(int) and one for Stack#(byte)"
    ],
    "ans": 1,
    "exp": "After push_front(0) : {0,1,2,3} . After push_back(4) : {0,1,2,3,4} . After pop_front() : {1,2,3,4} , so q[0] == 1 and q[$] == 4 .",
    "topic": "Arrays & Queues"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint aa[int] = '{10:1, 20:2};\ninitial begin\n  $display(\"%0d %0d\", aa.exists(10), aa.exists(15));\nend",
    "opts": [
      "A class can implement multiple interface classes, achieving multiple-inheritance polymorphism",
      "-128",
      "1 0",
      "Always prints OK"
    ],
    "ans": 2,
    "exp": "exists(key) returns 1 if an entry exists for that key and 0 otherwise, without allocating a new entry.",
    "topic": "Arrays & Queues"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbit one[6] = '{0, 1, 0, 1, 0, 1};\nint a, b;\ninitial begin\n  a = one.sum();\n  b = one.sum() with (int'(item));\n  $display(\"%0d %0d\", a, b);\nend",
    "opts": [
      "Treats all variables as non-random state variables and checks whether all active constraints are currently satisfied",
      "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match",
      "1 3",
      "To initialize the base class properties before the subclass constructor executes"
    ],
    "ans": 2,
    "exp": "Without a with clause, one.sum() evaluates using the element's 1-bit width: (0+1+0+1+0+1) & 1 = 1 . Casting each element with int'(item) performs 32-bit addition, yielding 3 .",
    "topic": "Arrays & Queues"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint d[] = '{9, 1, 8, 3, 4, 4};\nint c;\ninitial begin\n  c = d.sum(x) with (x > 7);\n  $display(\"%0d\", c);\nend",
    "opts": [
      "2",
      "01010011",
      "Preponed region, before any net or variable changes in the current time slot",
      "A void function can be called from both functions and tasks"
    ],
    "ans": 0,
    "exp": "With a boolean with expression, sum() adds the 1/0 boolean results ( {1, 0, 1, 0, 0, 0} ), effectively counting how many elements satisfy x > 7 (9 and 8, so 2).",
    "topic": "Arrays & Queues"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nstring s = \"hello\\0world\";\ninitial begin\n  $display(\"%s %0d\", s, s.len());\nend",
    "opts": [
      "helloworld 10",
      "B VC",
      "20 10",
      "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle"
    ],
    "ans": 0,
    "exp": "Unlike C, SystemVerilog string variables cannot contain the null character \\0 ; all \\0 characters in a string literal are stripped when assigned to a string .",
    "topic": "Strings & Enums"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nstring s1 = \"abc\", s2 = \"abc\";\ninitial begin\n  $display(\"%0d %0d\", (s1 == s2), s1.compare(s2));\nend",
    "opts": [
      "Associative arrays allocate memory only for indices that are actually written",
      "1 0",
      "Cycle 2: b=1, Cycle 3: b=0, Cycle 4: b=1 (c=1 on Cycle 5)",
      "0d0c0b0a"
    ],
    "ans": 1,
    "exp": "== returns 1 for equal strings, whereas compare() follows C's strcmp() convention and returns 0 when strings are equal.",
    "topic": "Strings & Enums"
  },
  {
    "q": "Given the declaration below, what is the initial value of st at time 0?\n\ntypedef enum {IDLE = 1, RUN, DONE} state_e;\nstate_e st;",
    "opts": [
      "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)",
      "3 3 3",
      "0 (an out-of-range value not in state_e)",
      "When the LSB of sig changed from 0, x, or z in the previous clock cycle to 1 in the current cycle"
    ],
    "ans": 2,
    "exp": "An enum's default base type is int (2-state), which initializes to 0 . Because 0 is not assigned to any enum member, st starts with an invalid value.",
    "topic": "Strings & Enums"
  }
],
  uvm: [
  {
    "q": "What is the output of `uvm_info(\"DRV\", \"Packet sent\", UVM_LOW)` when verbosity is set to `UVM_NONE`?",
    "opts": [
      "Nothing is printed",
      "Prints Packet sent",
      "Fatal error",
      "Warning only"
    ],
    "ans": 0,
    "exp": "UVM_LOW (100) > UVM_NONE (0), so it is filtered out.",
    "topic": "UVM Reporting"
  },
  {
    "q": "What is the execution order of `build_phase` in a UVM testbench hierarchy?",
    "opts": [
      "Top-down (parent before child)",
      "Bottom-up (child before parent)",
      "Parallel",
      "Alphabetical"
    ],
    "ans": 0,
    "exp": "build_phase executes top-down so parents can configure children via uvm_config_db.",
    "topic": "UVM Phases"
  },
  {
    "q": "What is the execution order of `connect_phase` in UVM?",
    "opts": [
      "Bottom-up",
      "Top-down",
      "Random",
      "Reverse alphabetical"
    ],
    "ans": 0,
    "exp": "connect_phase executes bottom-up.",
    "topic": "UVM Phases"
  },
  {
    "q": "What happens if `super.build_phase(phase)` is omitted when using `uvm_field_*` macros?",
    "opts": [
      "Automatic config_db retrieval for fields is skipped",
      "Compilation error",
      "Simulation hangs",
      "Nothing changes"
    ],
    "ans": 0,
    "exp": "super.build_phase(phase) triggers apply_config_settings().",
    "topic": "UVM Config DB"
  },
  {
    "q": "What is the output if `uvm_config_db#(int)::get(this, \"\", \"cfg\", val)` fails and is not checked?",
    "opts": [
      "val retains its default/previous value silently",
      "UVM_FATAL is raised automatically",
      "Simulation aborts",
      "val becomes X"
    ],
    "ans": 0,
    "exp": "uvm_config_db::get returns 0 on failure without raising a fatal error.",
    "topic": "UVM Config DB"
  },
  {
    "q": "In a UVM sequence, what is the execution order of `start_item(req)` and `finish_item(req)`?",
    "opts": [
      "start_item -> randomize -> finish_item",
      "finish_item -> start_item",
      "randomize -> finish_item only",
      "body() -> pre_do()"
    ],
    "ans": 0,
    "exp": "start_item waits for sequencer grant, then randomize, then finish_item sends to driver.",
    "topic": "UVM Sequences"
  },
  {
    "q": "What happens when `phase.raise_objection(this)` is never called in `run_phase`?",
    "opts": [
      "run_phase ends immediately at 0ns",
      "Simulation runs forever",
      "UVM_ERROR is issued",
      "Watchdog triggers"
    ],
    "ans": 0,
    "exp": "Without an active objection, UVM drops out of run_phase at 0ns.",
    "topic": "UVM Objections"
  },
  {
    "q": "What is the output of `seq.start(sqr)` when `sqr` is `null`?",
    "opts": [
      "UVM_FATAL null sequencer",
      "Runs as virtual sequence without error if no items sent",
      "Silent no-op",
      "Compilation error"
    ],
    "ans": 1,
    "exp": "Virtual sequences can run on null sequencer if they only start sub-sequences on valid sequencers.",
    "topic": "UVM Virtual Sequences"
  },
  {
    "q": "Which TLM port allows 1-to-many broadcast in UVM?",
    "opts": [
      "uvm_analysis_port",
      "uvm_blocking_put_port",
      "uvm_seq_item_pull_port",
      "uvm_transport_port"
    ],
    "ans": 0,
    "exp": "uvm_analysis_port broadcasts transactions to 0 or more subscribers.",
    "topic": "UVM TLM"
  },
  {
    "q": "What does `create()` do vs `new()` in UVM?",
    "opts": [
      "create() enables factory overrides; new() bypasses factory",
      "Both are identical",
      "new() enables overrides",
      "create() only works for uvm_object"
    ],
    "ans": 0,
    "exp": "Factory create() checks registered type/instance overrides.",
    "topic": "UVM Factory"
  },
  {
    "q": "What is the difference between `get_next_item()` and `try_next_item()` in `uvm_driver`?",
    "opts": [
      "get_next_item blocks until an item is available; try_next_item returns null immediately",
      "try_next_item blocks",
      "Both block",
      "get_next_item returns null"
    ],
    "ans": 0,
    "exp": "get_next_item is blocking; try_next_item is non-blocking.",
    "topic": "UVM Driver"
  },
  {
    "q": "In UVM RAL, what does `reg_model.status_reg.mirror(status, UVM_CHECK)` do?",
    "opts": [
      "Reads DUT register and checks against mirrored value",
      "Writes mirrored value to DUT",
      "Resets register",
      "Reads without checking"
    ],
    "ans": 0,
    "exp": "mirror() with UVM_CHECK reads the DUT and compares with the mirror.",
    "topic": "UVM RAL"
  },
  {
    "q": "What is the output of `uvm_tlm_analysis_fifo::try_get(tx)` when the FIFO is empty?",
    "opts": [
      "Returns 0 and tx is unchanged",
      "Blocks until item arrives",
      "Returns -1",
      "Raises UVM_ERROR"
    ],
    "ans": 0,
    "exp": "try_get() is non-blocking and returns 0 when empty.",
    "topic": "UVM TLM"
  },
  {
    "q": "Which macro registers a `uvm_component` with the UVM factory?",
    "opts": [
      "`uvm_component_utils",
      "`uvm_object_utils",
      "`uvm_field_int",
      "`uvm_declare_p_sequencer"
    ],
    "ans": 0,
    "exp": "`uvm_component_utils registers uvm_component subclasses.",
    "topic": "UVM Factory"
  },
  {
    "q": "What happens if `item_done()` is not called by the driver after `get_next_item(req)`?",
    "opts": [
      "Sequencer hangs waiting for handshake completion",
      "Next item is sent immediately",
      "Simulation finishes",
      "UVM_WARNING only"
    ],
    "ans": 0,
    "exp": "finish_item() in the sequence blocks until the driver calls item_done().",
    "topic": "UVM Driver"
  }
],
  digital: (window.QUIZ_BANK.digital && window.QUIZ_BANK.digital.topics && window.QUIZ_BANK.digital.topics[0] ? window.QUIZ_BANK.digital.topics[0].questions.slice(0, 15).map(function(q) { return Object.assign({}, q, { topic: q.topic || 'Digital Electronics' }); }) : []),
  'git-gvim': (window.QUIZ_BANK['git-gvim'] && window.QUIZ_BANK['git-gvim'].topics && window.QUIZ_BANK['git-gvim'].topics[0] ? window.QUIZ_BANK['git-gvim'].topics[0].questions.slice(0, 15).map(function(q) { return Object.assign({}, q, { topic: q.topic || 'Git & GVim' }); }) : [])
};
