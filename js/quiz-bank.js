/**
 * verifywithjay — Comprehensive Quiz Bank with Score Calculation
 * 20+ Questions per topic across all subjects.
 * Each correct answer awards 1 Mark. Tracks total score and displays final result.
 */

window.QUIZ_BANK = {
  "digital": {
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
  "verilog": {
    "title": "Verilog HDL (IEEE 1364)",
    "topics": [
      {
        "id": "verilog_all",
        "title": "All Verilog HDL Questions (128 Progressive Bank)",
        "questions": [
          {
            "q": "What are the four logic value levels in Verilog HDL?",
            "opts": [
              "0, 1, -1, and undefined",
              "true, false, null, and float",
              "0, 1, x (unknown), and z (high impedance)",
              "0, 1, L (weak low), and H (weak high)"
            ],
            "ans": 2,
            "exp": "Verilog models 4-state hardware logic: 0 (logic low), 1 (logic high), x (unknown/uninitialized/contention), and z (high-impedance/floating).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the fundamental difference between wire and reg in Verilog?",
            "opts": [
              "wire always synthesizes to combinational gates; reg always synthesizes to a flip-flop",
              "wire represents a physical connection driven by continuous assignments or gates; reg holds a value assigned inside procedural blocks",
              "wire is only for single-bit signals; reg is required for multi-bit vectors",
              "wire retains its last assigned value without drivers; reg clears to 0 on every delta cycle"
            ],
            "ans": 1,
            "exp": "A wire does not store state and must be continuously driven. A reg is a variable assigned inside always or initial blocks—it does NOT necessarily synthesize to a hardware flip-flop (it can synthesize to combinational logic too).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What are the default initial values of an undriven wire and an uninitialized reg at simulation time 0?",
            "opts": [
              "z for wire; x for reg",
              "0 for wire; 0 for reg",
              "x for wire; z for reg",
              "x for wire; 0 for reg"
            ],
            "ans": 0,
            "exp": "An undriven wire floats at high impedance ( z ), while an uninitialized reg starts as unknown ( x ).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = 4'b1011;\n  $display(\"%b\", a);\nend",
            "opts": [
              "10110000",
              "11111011",
              "xxxx1011",
              "00001011"
            ],
            "ans": 3,
            "exp": "When a smaller unsigned literal ( 4'b1011 ) is assigned to a wider 8-bit vector, Verilog zero-extends the left (MSB) bits.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [7:0] a, b;\ninitial begin\n  a = 8'bx1;\n  b = 8'bz1;\n  $display(\"%b %b\", a, b);\nend",
            "opts": [
              "000000x1 000000z1",
              "00000011 00000001",
              "xxxxxxx1 zzzzzzz1",
              "111111x1 111111z1"
            ],
            "ans": 2,
            "exp": "In sized literals, if the leftmost explicitly written bit is x or z , Verilog left-pads the remaining MSBs with x or z respectively (not 0 ).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 8'hA5;\n  $display(\"%h\", a);\nend",
            "opts": [
              "a",
              "5",
              "a5",
              "x"
            ],
            "ans": 1,
            "exp": "When assigning a wider value ( 8'hA5 = 8'b1010_0101 ) to a narrower 4-bit target, Verilog truncates the upper MSBs and keeps the lower 4 bits ( 4'h5 ).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "How many bits does each x or z digit represent in binary, octal, and hexadecimal literals respectively?",
            "opts": [
              "1 bit in binary, 3 bits in octal, and 4 bits in hexadecimal",
              "1 bit in binary, 2 bits in octal, and 3 bits in hexadecimal",
              "2 bits in binary, 4 bits in octal, and 8 bits in hexadecimal",
              "1 bit in binary, 4 bits in octal, and 8 bits in hexadecimal"
            ],
            "ans": 0,
            "exp": "For example, 12'hx sets all 12 bits to x , whereas 12'h0x sets the lower 4 bits to x and upper 8 bits to 0 .",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the default bit width and signedness of an unsized plain decimal literal like 42 in Verilog?",
            "opts": [
              "8 bits, unsigned",
              "32 bits, unsigned",
              "Minimum bits needed to hold 42 (6 bits), unsigned",
              "At least 32 bits, signed"
            ],
            "ans": 3,
            "exp": "Unsized decimal literals without a base specifier are treated as signed integers of at least 32 bits, whereas based literals without s (like 'd42 or 'h2A ) are unsigned.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\ninteger i;\nreg [31:0] r;\ninitial begin\n  i = -1;\n  r = -1;\n  $display(\"%0d %0d\", i, r);\nend",
            "opts": [
              "-1 -1",
              "4294967295 4294967295",
              "-1 4294967295",
              "255 255"
            ],
            "ans": 2,
            "exp": "integer is a 32-bit signed variable, so -1 prints as -1 . reg [31:0] is unsigned by default, so two's complement 32'hFFFF_FFFF prints as 4294967295 .",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between time and realtime variables in Verilog?",
            "opts": [
              "time is signed 32-bit; realtime is unsigned 32-bit",
              "time is a 64-bit unsigned integer; realtime is a double-precision floating-point number",
              "time stores delays in nanoseconds only; realtime dynamically changes `timescale",
              "time is an integer number of seconds; realtime is a synthesizable register type"
            ],
            "ans": 1,
            "exp": "time truncates/rounds fractional delays to integers, whereas realtime preserves fractional simulation time values.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Which of the following is an ILLEGAL Verilog identifier?\n\n// A) _data_bus\n// B) bus$1\n// C) 1_bus\n// D) \\1_bus ",
            "opts": [
              "_data_bus",
              "1_bus",
              "bus$1",
              "\\1_bus"
            ],
            "ans": 1,
            "exp": "Simple Verilog identifiers must start with a letter or underscore ( _ ), never a digit or $ . Escaped identifiers starting with \\ and ending with whitespace (like \\1_bus ) can start with a digit.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "How is a 256-word by 8-bit memory array declared in Verilog?\n\nreg [7:0] mem [0:255];",
            "opts": [
              "reg [7:0] mem [0:255];",
              "reg mem [0:255][7:0];",
              "reg [0:255] mem [7:0];",
              "memory [7:0][0:255] mem;"
            ],
            "ans": 0,
            "exp": "The vector width ( [7:0] ) goes before the identifier, and the array depth ( [0:255] ) goes after the identifier.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between wire , wand , and wor when two equal-strength drivers drive 0 and 1 simultaneously?",
            "opts": [
              "wire resolves to 1; wand resolves to x; wor resolves to 0",
              "All three resolve to x whenever two drivers disagree",
              "wire resolves to z; wand resolves to 1; wor resolves to 0",
              "wire resolves to x; wand resolves to 0; wor resolves to 1"
            ],
            "ans": 3,
            "exp": "wire produces contention ( x ), wand models wired-AND (0 dominates), and wor models wired-OR (1 dominates).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the purpose of tri0 , tri1 , and trireg net types?",
            "opts": [
              "tri0 and tri1 create synchronous flip-flops; trireg forces x on every clock edge",
              "tri0 is an active-low input port; tri1 is an active-high output port; trireg is a shift register",
              "tri0 pulls undriven nets to 0; tri1 pulls undriven nets to 1; trireg retains the last driven value capacitively",
              "All three are synthesizable multi-bit register arrays used only inside always blocks"
            ],
            "ans": 2,
            "exp": "tri0 and tri1 model resistive pulldown/pullup nets (pull strength when drivers are z ), while trireg models charge storage on capacitive nodes.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 4'b1101;\n  $display(\"%b %b\", a[3:2], a[0]);\nend",
            "opts": [
              "10 1",
              "11 1",
              "11 0",
              "01 1"
            ],
            "ans": 1,
            "exp": "Bit 3 is the MSB ( 1 ), bit 2 is 1 , bit 1 is 0 , and bit 0 is the LSB ( 1 ).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Why is bus[i+3 : i] illegal when i is a non-constant variable, and how does Verilog-2001 fix it?",
            "opts": [
              "Standard part-selects require constant bounds; Verilog-2001 indexed part-selects (+: and -:) allow a variable base with a constant width",
              "Standard part-selects only work on reg; Verilog-2001 added +: and -: strictly for wire nets",
              "The MSB must be smaller than the LSB; Verilog-2001 reverses the bit order automatically",
              "Variables cannot index vectors in Verilog; Verilog-2001 only allows integer variables in testbenches"
            ],
            "ans": 0,
            "exp": "Replacing bus[i+3 : i] with bus[i +: 4] guarantees a fixed hardware bus width of 4 bits at synthesis time.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What happens if you assign a string literal \"Hi\" (16 bits) to reg [7:0] c; ?",
            "opts": [
              "It causes a fatal compile-time width mismatch error",
              "It is left-justified and truncated on the right, storing only 'H' (8'h48)",
              "The reg automatically widens to 16 bits at elaboration time",
              "It is right-justified and truncated on the left, storing only 'i' (8'h69)"
            ],
            "ans": 3,
            "exp": "In Verilog, string literals are unsigned ASCII bit vectors. Assigning to a narrower vector keeps the rightmost characters (LSBs) and truncates the leftmost characters.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Which real literal is INVALID in Verilog?\n\n// A) 0.5\n// B) 1.2e-3\n// C) .5\n// D) 23E4",
            "opts": [
              "0.5",
              "1.2e-3",
              ".5",
              "23E4"
            ],
            "ans": 2,
            "exp": "Verilog requires at least one digit on BOTH sides of a decimal point in fixed-point/real literals (so 0.5 is valid, but .5 and 5. are illegal).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What does `default_nettype none do when placed at the top of a Verilog file?",
            "opts": [
              "Initializes all declared nets and registers to 0 instead of z/x at time 0",
              "Disables implicit 1-bit wire creation for undeclared signals, turning typos into compile errors",
              "Converts all reg declarations in the file into wire nets automatically",
              "Forbids any wire declarations inside the module, forcing only reg types"
            ],
            "ans": 1,
            "exp": "By default, Verilog silently creates a 1-bit implicit wire for any undeclared identifier in a port connection or continuous assignment. Setting `default_nettype none catches misspelled signal names immediately.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b %b\", &a, |a, ^a);\nend",
            "opts": [
              "0 1 0",
              "1 1 1",
              "0 1 1",
              "0 0 0"
            ],
            "ans": 0,
            "exp": "Unary reduction operators reduce a vector to 1 bit: &a (AND all bits) = 0 , |a (OR all bits) = 1 , ^a (XOR / even parity) = 0 .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b10x0;\nreg [3:0] b = 4'b10x0;\ninitial begin\n  $display(\"%b %b\", (a == b), (a === b));\nend",
            "opts": [
              "x 1",
              "1 1",
              "x x",
              "0 1"
            ],
            "ans": 0,
            "exp": "Logical equality ( == ) returns x if any compared bit is x or z . Case equality ( === ) compares all 4 states literally, returning 1 .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Why should === and !== NEVER be used in synthesizable RTL code?",
            "opts": [
              "They take double the LUT area compared to == and != in an FPGA",
              "They only work on signed operands and invert the MSB sign bit",
              "They consume 1 simulation cycle of delta delay inside combinational logic",
              "Real hardware only has 0 and 1 states, so synthesis tools cannot synthesize 4-state x/z comparisons (and typically treat === as ==)"
            ],
            "ans": 3,
            "exp": "=== and !== are meant for testbench checking (e.g., detecting x or z on DUT outputs), not synthesizable RTL.",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b\", ~a, !a);\nend",
            "opts": [
              "0101 1",
              "1 0101",
              "0101 0",
              "1010 0"
            ],
            "ans": 2,
            "exp": "~ is bitwise NOT (inverts every bit: 0101 ). ! is logical NOT (treats non-zero a as true and returns 1-bit 0 ).",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = {2{2'b10}, 4'hF};\n  $display(\"%b\", a);\nend",
            "opts": [
              "11111010",
              "10101111",
              "01011111",
              "10100000"
            ],
            "ans": 1,
            "exp": "{2{2'b10}} replicates 2'b10 twice to produce 4'b1010 , which is concatenated with 4'b1111 to yield 8'b10101111 .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b0110;\nreg [3:0] b = 4'b0011;\ninitial begin\n  $display(\"%b %b\", (a & b), (a && b));\nend",
            "opts": [
              "0010 1",
              "0010 0",
              "1 0010",
              "0111 1"
            ],
            "ans": 0,
            "exp": "Bitwise AND ( & ) operates bit-by-bit ( 0010 ). Logical AND ( && ) evaluates truthiness of both non-zero operands and returns 1-bit 1 .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Which operator has HIGHER precedence in Verilog: bitwise AND ( & ) or equality ( == )?",
            "opts": [
              "Bitwise AND (&) has higher precedence than equality (==)",
              "They have identical precedence and evaluate strictly left-to-right",
              "Bitwise AND (&) binds tighter inside always blocks, while equality (==) binds tighter in assign",
              "Equality (==) has higher precedence than bitwise AND (&)"
            ],
            "ans": 3,
            "exp": "A classic Verilog bug: if (a & b == 1) parses as if (a & (b == 1)) ! Always parenthesize bitwise expressions like if ((a & b) == 1) .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "What is the bit width of the expression {a, b} where a is 3 bits and b is 5 bits?",
            "opts": [
              "5 bits (max of the two widths)",
              "32 bits (default integer width)",
              "8 bits",
              "15 bits (product of the two widths)"
            ],
            "ans": 2,
            "exp": "Concatenation width is always the sum of the widths of its operands. Unsized constants like {a, 1} are illegal in concatenations because their width is ambiguous.",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Which type of target is legal on the left-hand side of a continuous assignment ( assign ) in Verilog?",
            "opts": [
              "Only a reg variable (never wire)",
              "Only a net type (such as wire)",
              "Either wire or reg interchangeably",
              "Only integer or parameter constants"
            ],
            "ans": 1,
            "exp": "In IEEE 1364 Verilog, continuous assignments can only drive nets ( wire , etc.), never reg variables.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "In Verilog gate-level primitive instantiation (e.g., nand g1 (out, a, b); ), which port comes first?",
            "opts": [
              "The output port comes first, followed by the input ports",
              "Input ports come first, and the output port must always be last",
              "Ports can appear in any order as long as named dot connections are used",
              "Clock and enable ports come first, followed by output, then data inputs"
            ],
            "ans": 0,
            "exp": "For multi-input gates ( and , or , nand , nor , xor , xnor ), the first terminal is always the output. For buf / not , multiple outputs come first and the single input is last.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the output of a 2-input Verilog and gate primitive when its inputs are 0 and x ?",
            "opts": [
              "x",
              "z",
              "1",
              "0"
            ],
            "ans": 3,
            "exp": "0 is the controlling value of an AND gate: regardless of whether the other input is 0 , 1 , x , or z , the output is definitively 0 .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the output of a 2-input Verilog or gate primitive when its inputs are 1 and z ?",
            "opts": [
              "z",
              "x",
              "0",
              "1"
            ],
            "ans": 3,
            "exp": "1 is the controlling value of an OR gate, so 1 | z evaluates to 1 .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the output of a 2-input Verilog xor gate primitive when its inputs are 0 and x ?",
            "opts": [
              "0",
              "z",
              "x",
              "1"
            ],
            "ans": 2,
            "exp": "XOR has no controlling value; if either input is x or z , the output is always x .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "How do you model a tri-state buffer in Verilog using a continuous assignment?\n\nassign bus = en ? data : 1'bz;",
            "opts": [
              "assign bus = en & data;",
              "assign bus = en ? data : 1'bz;",
              "assign bus = en ? 1'b0 : data;",
              "reg bus = (en) ? data : 1'bz;"
            ],
            "ans": 1,
            "exp": "When en is 1, bus is driven with data ; when en is 0, the driver outputs high-impedance 1'bz so another driver can use the bus.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between bufif1 (out, in, ctrl) and bufif0 (out, in, ctrl) ?",
            "opts": [
              "bufif1 passes in when ctrl == 1 (else z); bufif0 passes in when ctrl == 0 (else z)",
              "bufif1 buffers 1 bit; bufif0 buffers 0 bits (compile-time no-op)",
              "bufif1 outputs 1 when ctrl == 1; bufif0 outputs 0 when ctrl == 0",
              "bufif1 has 1-unit inertial delay; bufif0 has 0-unit transport delay"
            ],
            "ans": 0,
            "exp": "bufif1 is an active-high tri-state buffer and bufif0 is an active-low tri-state buffer.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "Write a 1-line dataflow Verilog expression for a 4-bit Full Adder producing {cout, sum} from a , b , and cin .\n\nassign {cout, sum} = a + b + cin;",
            "opts": [
              "assign sum = a + b + cin; assign cout = sum[3];",
              "assign {sum, cout} = a + b + cin;",
              "assign cout = a ^ b ^ cin; assign sum = a & b;",
              "assign {cout, sum} = a + b + cin;"
            ],
            "ans": 3,
            "exp": "Concatenating cout (1-bit) and sum (4-bit) makes the LHS 5 bits wide, automatically capturing the carry-out in cout .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between an initial block and an always block?",
            "opts": [
              "initial runs only inside modules; always runs only inside testbenches",
              "initial uses blocking (=) only; always permits non-blocking (<=) only",
              "initial executes once starting at time 0; always repeats continuously throughout simulation",
              "initial executes at the end of simulation; always executes only on clock posedge"
            ],
            "ans": 2,
            "exp": "initial is used primarily for testbench stimulus and initialization (not generally synthesizable for ASICs), while always models combinational and sequential hardware.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "What is the golden rule for using blocking ( = ) vs. non-blocking ( <= ) assignments in synthesizable Verilog?",
            "opts": [
              "Use non-blocking (<=) for combinational logic and blocking (=) for sequential logic",
              "Use blocking (=) for combinational logic and non-blocking (<=) for sequential (clocked) logic",
              "Always use blocking (=) everywhere for faster simulation speed",
              "Always use non-blocking (<=) in every always block regardless of clock or logic"
            ],
            "ans": 1,
            "exp": "Using <= in clocked always @(posedge clk) blocks prevents read/write race conditions between flip-flops on the same clock edge, while = in combinational blocks ensures intermediate results propagate immediately.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Find the values of a and b after ONE rising clock edge:\n\nreg a = 1'b0, b = 1'b1;\nalways @(posedge clk) begin\n  a <= b;\n  b <= a;\nend",
            "opts": [
              "a = 1, b = 0 (values swap cleanly)",
              "a = 1, b = 1 (both take b)",
              "a = 0, b = 0 (both take a)",
              "a = x, b = x (race condition)"
            ],
            "ans": 0,
            "exp": "Non-blocking assignments evaluate ALL right-hand sides first ( b=1, a=0 ) in the Active region, then update ALL left-hand sides simultaneously in the NBA region.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Find the values of a and b after ONE rising clock edge:\n\nreg a = 1'b0, b = 1'b1;\nalways @(posedge clk) begin\n  a = b;\n  b = a;\nend",
            "opts": [
              "a = 1, b = 0 (values swap cleanly)",
              "a = 0, b = 1 (unchanged)",
              "a = 0, b = 0 (both cleared)",
              "a = 1, b = 1 (swap fails!)"
            ],
            "ans": 3,
            "exp": "Blocking assignments execute sequentially: a = b immediately overwrites a with 1 , so b = a then assigns 1 to b .",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Why is always @(*) (Verilog-2001) strongly preferred over manually listing signals like always @(a or b) ?",
            "opts": [
              "always @(*) makes all signals inside the block synthesize into edge-triggered registers",
              "always @(*) disables x/z propagation for faster simulation",
              "It automatically includes all signals read inside the block, preventing incomplete sensitivity lists and sim-vs-synth mismatches",
              "always @(*) automatically inserts a #1 delay after every blocking assignment"
            ],
            "ans": 2,
            "exp": "Forgetting a signal in a manual sensitivity list causes simulation to miss updates, while synthesis ignores the sensitivity list and builds the full combinational gate—creating a dangerous mismatch.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Write a synthesizable D flip-flop with an asynchronous active-low reset ( rst_n ).\n\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
            "opts": [
              "always @(posedge clk) with if (!rst_n) q <= 1'b0; else q <= d;",
              "always @(posedge clk or posedge rst_n) with if (!rst_n) q = 1'b0; else q = d;",
              "always @(posedge clk or negedge rst_n) with if (!rst_n) q <= 1'b0; else q <= d;",
              "always @(clk or rst_n) with if (!rst_n) q <= 1'b0; else q <= d;"
            ],
            "ans": 2,
            "exp": "Asynchronous resets must appear in the sensitivity list with their active edge ( negedge rst_n for active-low) and be checked first in the if statement.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "How does a synchronous reset D flip-flop differ in Verilog syntax from an asynchronous reset D flip-flop?\n\nalways @(posedge clk) begin\n  if (!rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
            "opts": [
              "Non-blocking (<=) is replaced with blocking (=) for synchronous reset",
              "rst_n is omitted from the sensitivity list so reset is only sampled on posedge clk",
              "negedge rst_n stays in the sensitivity list, but q = 0 uses blocking assignment",
              "The reset check moves into an initial block instead of the always block"
            ],
            "ans": 1,
            "exp": "Putting ONLY posedge clk in the sensitivity list makes rst_n synchronous to the clock.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] cnt;\ninitial begin\n  cnt = 4'd0;\n  repeat (3) begin\n    cnt = cnt + 4'd2;\n  end\n  $display(\"%0d\", cnt);\nend",
            "opts": [
              "6",
              "4",
              "8",
              "2"
            ],
            "ans": 0,
            "exp": "repeat (3) executes the loop body exactly 3 times: 0 -> 2 -> 4 -> 6.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "What does always #5 clk = ~clk; do if clk is NOT initialized first?",
            "opts": [
              "clk automatically initializes to 0 at time 0 and toggles every 5 time units",
              "clk toggles cleanly between 0 and 1, causing no issue",
              "Simulation hangs in an infinite zero-delay loop at time 0",
              "clk remains x forever because ~x is x"
            ],
            "ans": 3,
            "exp": "An uninitialized reg clk; starts at x , and inverting x yields x . You must initialize clk = 0; in an initial block.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "What hardware is accidentally inferred by the combinational block below?\n\nalways @(*) begin\n  if (en)\n    y = d;\nend",
            "opts": [
              "An edge-triggered D flip-flop",
              "A pure combinational AND gate",
              "A level-sensitive D latch",
              "A synchronous reset multiplexer with no storage"
            ],
            "ans": 2,
            "exp": "Because y is not assigned when en == 0 , the hardware must remember its previous value, inferring an unintended transparent latch.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "What are the two standard ways to prevent accidental latch inference in a combinational always @(*) block?",
            "opts": [
              "Replace blocking (=) with non-blocking (<=) in always @(*)",
              "Assign default values to all outputs at the top of the always block, OR cover every branch (complete if-else and default in case)",
              "Add @(posedge clk) to the sensitivity list of every combinational block",
              "Wrap every if statement inside an initial block"
            ],
            "ans": 1,
            "exp": "Putting default assignments (e.g., y = 1'b0; ) at the very top of always @(*) is the cleanest, most bug-proof pattern—especially in complex FSM next-state logic.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "What hardware structure does a nested if / else if / else chain synthesize to compared to a parallel case statement?",
            "opts": [
              "if-else-if synthesizes to a priority encoder (chained muxes); a parallel case synthesizes to a balanced multiplexer",
              "if-else-if always becomes a ROM lookup table; case always infers sequential latches",
              "Both synthesize to identical minimal two-level SOP gates in every case",
              "case synthesizes to a priority chain; if-else-if synthesizes to a balanced multiplexer"
            ],
            "ans": 0,
            "exp": "if-else-if evaluates conditions in strict priority order (giving earlier branches shorter delay), whereas a mutually exclusive case maps directly to a parallel MUX.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "What is required for a for loop inside an always block to be synthesizable?",
            "opts": [
              "The loop index must be declared as a reg [1:0] unsigned counter",
              "The loop body must use non-blocking assignments (<=) on every variable",
              "A #1 delay must be placed inside the loop to advance each iteration",
              "Its iteration bounds must be statically determinable constants at elaboration/synthesis time"
            ],
            "ans": 3,
            "exp": "Synthesis tools unroll for loops into parallel hardware; variable-bound for or while loops cannot be statically unrolled.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "How do you exit a loop early in IEEE 1364 Verilog (which does NOT have a break keyword)?\n\nbegin : search_loop\n  for (i = 0; i < 8; i = i + 1) begin\n    if (mem[i] == target)\n      disable search_loop;\n  end\nend",
            "opts": [
              "Use the break; keyword directly as in C",
              "Use return; to exit the enclosing loop",
              "Use disable <block_name>; on a named begin...end block",
              "Set the loop index to 0 and call $stop;"
            ],
            "ans": 2,
            "exp": "Pure Verilog lacks break and continue ; naming the enclosing block and calling disable block_name; jumps out of the block.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "Are initial blocks synthesizable in standard ASIC synthesis flows?",
            "opts": [
              "Yes — ASIC synthesis builds hardware state machines to execute initial blocks on power-up",
              "No — ASIC synthesis ignores initial blocks; hardware must be initialized using an explicit reset signal",
              "Yes, as long as initial only uses non-blocking (<=) assignments",
              "Only if the module also uses `default_nettype none"
            ],
            "ans": 1,
            "exp": "While some FPGA tools allow initial values for bitstream initialization, ASIC flows require synchronous or asynchronous reset logic.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between connecting module ports by position vs. connecting by name?\n\n// By position:\nadder u1 (a, b, cin, sum, cout);\n\n// By name:\nadder u2 (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));",
            "opts": [
              "By position gives faster Fmax in synthesis; by name adds extra routing muxes",
              "By position is required for parameterized modules; by name only works in testbenches",
              "By name allows driving wire outputs with reg ports inside the parent",
              "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change"
            ],
            "ans": 3,
            "exp": "Named port connections are strongly recommended in industry RTL because they are self-documenting and immune to port-order changes.",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What are the legal data types for an input , output , and inout port inside a Verilog module?",
            "opts": [
              "input and inout must be nets (wire) internally; output can be either wire or reg",
              "input must be reg; output must be wire; inout can be either wire or reg",
              "All three ports must be declared as reg internally when inside a module",
              "input can be wire or reg; output must always be wire; inout must be reg"
            ],
            "ans": 0,
            "exp": "Externally (from the instantiating parent module), an output or inout port must connect to a wire , while an input port can be driven by a wire or reg .",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between parameter and localparam in Verilog-2001?",
            "opts": [
              "parameter is immutable at compile time; localparam can be overridden via #(.P(val))",
              "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside",
              "parameter is global across all files; localparam is syntactically identical to `define",
              "parameter is 32 bits wide; localparam is always 1 bit wide"
            ],
            "ans": 1,
            "exp": "Use localparam for internal derived constants (like FSM state encodings or ADDR_W = $clog2(DEPTH) ) so external instantiations cannot accidentally break them.",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What is the purpose of a generate ... endgenerate block in Verilog-2001?",
            "opts": [
              "To create dynamic software objects at simulation runtime",
              "To pause simulation while generating waveform dump files",
              "To conditionally or iteratively instantiate modules, nets, or always blocks at elaboration time based on parameters",
              "To execute sequential FSM transitions without a clock signal"
            ],
            "ans": 2,
            "exp": "generate for creates parameterized arrays of hardware instances (e.g., N-bit ripple-carry adders), while generate if / case selects alternative architectures.",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What happens if you leave an output port unconnected in a module instantiation (e.g., .cout() )?",
            "opts": [
              "It is a mandatory compile error in IEEE 1364 Verilog",
              "It silently shorts the output port to ground (1'b0)",
              "It converts the output port into an input floating at 1'bz",
              "It is legal; the output simply drives nothing (no-connect)"
            ],
            "ans": 3,
            "exp": "Leaving an output port open with .port() is standard practice when that output is unused. Leaving an input port unconnected leaves it floating at z .",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between ANSI-style (Verilog-2001) and non-ANSI-style (Verilog-1995) module headers?",
            "opts": [
              "ANSI-style declares port directions, types, and widths directly inside the module port list without repeating port names",
              "ANSI-style forbids parameter declarations; non-ANSI allows parameters inside the port parentheses",
              "ANSI-style only supports single-bit ports; non-ANSI is needed for vectors",
              "ANSI-style executes ports in reverse order compared to non-ANSI"
            ],
            "ans": 0,
            "exp": "Verilog-2001 ANSI headers ( module m (input wire a, output reg y); ) eliminate duplicate declarations and reduce typos.",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What are the three main differences between a task and a function in Verilog?",
            "opts": [
              "A function can consume time with #delays; a task must finish in zero simulation time",
              "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
              "A task returns a typed single value; a function cannot return any value",
              "Functions may call tasks freely, whereas tasks are forbidden from calling functions"
            ],
            "ans": 1,
            "exp": "Functions cannot contain # delays, @ event controls, or wait statements, and cannot call tasks. Tasks can call both tasks and functions.",
            "topic": "Tasks & Functions",
            "diff": "Basic"
          },
          {
            "q": "How does a Verilog function return its result?",
            "opts": [
              "Using the return keyword just like in C",
              "Via an output port listed in the function header",
              "By assigning the result to an implicit internal variable with the exact same name as the function",
              "Through a special built-in $result system variable"
            ],
            "ans": 2,
            "exp": "Pure Verilog has no return keyword; inside function [7:0] add; , you assign add = a + b; .",
            "topic": "Tasks & Functions",
            "diff": "Basic"
          },
          {
            "q": "Can a Verilog function contain a non-blocking assignment ( <= )?",
            "opts": [
              "Yes, if the function writes to a wire instead of a reg",
              "Yes, non-blocking assignments are required inside functions to avoid races",
              "Yes, whenever the function is called from an always @(posedge clk) block",
              "No — non-blocking assignments are illegal inside Verilog functions"
            ],
            "ans": 3,
            "exp": "Functions must execute purely in zero simulation time using blocking assignments only.",
            "topic": "Tasks & Functions",
            "diff": "Basic"
          },
          {
            "q": "If a Verilog function has multiple statements, what must enclose its body?",
            "opts": [
              "A begin ... end block",
              "Curly braces { ... }",
              "Parentheses ( ... )",
              "fork ... join"
            ],
            "ans": 0,
            "exp": "In IEEE 1364 Verilog, both task and function bodies accept only a single statement, so multiple statements must be wrapped in begin ... end .",
            "topic": "Tasks & Functions",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between a Moore FSM and a Mealy FSM in Verilog?",
            "opts": [
              "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs",
              "Moore machines cannot have synchronous resets; Mealy machines require async resets",
              "Moore outputs depend on inputs + state; Mealy outputs depend only on state",
              "Moore FSMs can only be one-hot encoded; Mealy FSMs must use binary encoding"
            ],
            "ans": 0,
            "exp": "Moore machines are glitch-free on input transitions (one cycle latency), while Mealy machines respond in the same cycle but can propagate input glitches to outputs.",
            "topic": "FSM & RTL Architecture",
            "diff": "Basic"
          },
          {
            "q": "In `timescale 1ns / 10ps , what do 1ns and 10ps mean, and what is #2.346 rounded to?",
            "opts": [
              "1ns is the simulation stop time, 10ps is the clock period; #2.346 rounds to 2.30ns",
              "1ns is precision, 10ps is unit; #2.346 executes after 23.46ps",
              "1ns is the time unit, 10ps is precision; #2.346 truncates to 2.34ns",
              "1ns is the time unit, 10ps (0.01ns) is the time precision; #2.346 rounds to 2.35ns"
            ],
            "ans": 3,
            "exp": "Time precision determines rounding resolution: 10ps = 0.01ns means delays are rounded to 2 decimal places.",
            "topic": "Timing & Scheduling",
            "diff": "Basic"
          },
          {
            "q": "Compare $display , $write , $strobe , and $monitor .",
            "opts": [
              "$display prints at the end of simulation; $strobe prints immediately; $monitor disables printing",
              "All four print identically in the Active region except for trailing whitespace",
              "$display prints immediately with newline; $write prints immediately without newline; $strobe prints at end of current time step; $monitor prints automatically whenever any argument changes",
              "$write pauses simulation; $strobe runs only once at t=0; $monitor writes a VCD file"
            ],
            "ans": 2,
            "exp": "Only one $monitor can be active at a time (a new call replaces the previous one). $strobe and $monitor both execute in the Monitor/Postponed region.",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between $stop and $finish in a Verilog testbench?",
            "opts": [
              "$stop clears all registers to 0; $finish saves memory to disk",
              "$stop pauses simulation and enters interactive debug mode; $finish terminates the simulator and exits",
              "$stop exits the simulator immediately; $finish restarts time to 0",
              "$stop is synthesizable for FPGA debug; $finish synthesizes to power-gating logic"
            ],
            "ans": 1,
            "exp": "Use $finish in automated regression tests so the simulator exits cleanly instead of hanging at an interactive prompt.",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "What do $readmemh and $readmemb do?\n\nreg [7:0] rom [0:15];\ninitial begin\n  $readmemh(\"prog.hex\", rom);\nend",
            "opts": [
              "Load hexadecimal ($readmemh) or binary ($readmemb) data from a text file into a Verilog memory array",
              "Write simulator console logs out to hex or binary files on disk",
              "Verify parity checksums on ROM memory arrays during synthesis",
              "Convert binary numbers into hexadecimal ASCII strings inside $display"
            ],
            "ans": 0,
            "exp": "They are widely used in testbenches to preload instruction/data memories at time 0.",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between `define and parameter ?",
            "opts": [
              "`define can only hold numeric values; parameter can only hold strings",
              "`define is overridden per module instance via #(...); parameter is global across all files",
              "parameter is stripped by the preprocessor before parsing; `define survives into netlists",
              "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance"
            ],
            "ans": 3,
            "exp": "Because `define has global compilation-unit scope, it can cause name collisions across files; prefer parameter / localparam for module constants.",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "How do you use conditional compilation directives ( `ifdef ) in Verilog?\n\n`ifdef DEBUG\n  $display(\"Debug mode enabled\");\n`else\n  $display(\"Normal mode\");\n`endif",
            "opts": [
              "To perform runtime dynamic branching inside always @(posedge clk) blocks",
              "To instruct synthesis tools which clock domain to use for flip-flops",
              "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined",
              "To delay a block until a macro changes value during simulation"
            ],
            "ans": 2,
            "exp": "Macros can be defined in source with `define DEBUG or passed from the simulator command line (e.g., +define+DEBUG ).",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog-2001 indexed part-select code:\n\nreg [15:0] bus = 16'hABCD;\ninteger idx = 4;\ninitial begin\n  $display(\"%h %h\", bus[idx +: 4], bus[idx + 3 -: 4]);\nend",
            "opts": [
              "b c",
              "d a",
              "c c",
              "a b"
            ],
            "ans": 2,
            "exp": "bus[4 +: 4] selects 4 bits starting at bit 4 going up: bus[7:4] = 4'hC . bus[7 -: 4] selects 4 bits starting at bit 7 going down: bus[7:4] = 4'hC .",
            "topic": "Data Types & Literals",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -8'd16; // 8'b1111_0000\ninitial begin\n  $display(\"%b %b\", (a >> 2), (a >>> 2));\nend",
            "opts": [
              "11111100 00111100",
              "00111100 00111100",
              "11111100 11111100",
              "00111100 11111100"
            ],
            "ans": 3,
            "exp": "Logical right shift ( >> ) always shifts in 0 s. Arithmetic right shift ( >>> ) sign-extends the MSB ( 1 ) when the operand is declared signed .",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [7:0] a = 8'b1111_0000; // unsigned!\ninitial begin\n  $display(\"%b\", (a >>> 2));\nend",
            "opts": [
              "00111100",
              "11111100",
              "xx111100",
              "11110000"
            ],
            "ans": 0,
            "exp": "Arithmetic right shift ( >>> ) ONLY sign-extends if the left operand is signed . For an unsigned operand, >>> behaves identically to logical shift >> .",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg signed [3:0] a = -4'sd2; // 4'b1110\nreg        [3:0] b =  4'd1;  // 4'b0001\ninitial begin\n  if (a < b)\n    $display(\"LESS\");\n  else\n    $display(\"GREATER_OR_EQ\");\nend",
            "opts": [
              "LESS",
              "GREATER_OR_EQ",
              "Compile error due to mixing signed and unsigned operands",
              "Evaluates to x and takes the default branch"
            ],
            "ans": 1,
            "exp": "In Verilog, if ANY operand in a relational or arithmetic expression is unsigned ( b ), the ENTIRE expression is evaluated as unsigned! Thus 4'b1110 (14) is NOT less than 4'b0001 (1).",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg signed [3:0] a = -4'sd1; // 4'b1111\nreg signed [7:0] b;\ninitial begin\n  b = {a};\n  $display(\"%0d\", b);\nend",
            "opts": [
              "-1",
              "255",
              "15",
              "-15"
            ],
            "ans": 2,
            "exp": "A concatenation {...} is ALWAYS unsigned in Verilog, regardless of whether its operands are signed! So {a} is unsigned 4'b1111 , which zero-extends to 8'd15 .",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'd15;\nreg [3:0] b = 4'd1;\nreg [4:0] sum1, sum2;\ninitial begin\n  sum1 = a + b;\n  sum2 = (a + b) >> 1;\n  $display(\"%0d %0d\", sum1, sum2);\nend",
            "opts": [
              "0 0",
              "16 0",
              "0 8",
              "16 8"
            ],
            "ans": 3,
            "exp": "In both assignments, the 5-bit LHS widens the context of a + b to 5 bits before addition ( 15 + 1 = 16 = 5'b10000 ). Then sum2 = 5'b10000 >> 1 = 8 .",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg sel = 1'bx;\nreg [3:0] y;\ninitial begin\n  y = sel ? 4'b1010 : 4'b1100;\n  $display(\"%b\", y);\nend",
            "opts": [
              "1xx0",
              "xxxx",
              "1010",
              "1100"
            ],
            "ans": 0,
            "exp": "When the condition of the ternary operator ( ?: ) is x or z , Verilog combines both branches bit-by-bit: matching bits pass through (bits 3 and 0), while differing bits become x (bits 2 and 1).",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -7;\nreg signed [7:0] b =  2;\ninitial begin\n  $display(\"%0d %0d\", a / b, a % b);\nend",
            "opts": [
              "-4 1",
              "-3 -1",
              "-3 1",
              "-4 -1"
            ],
            "ans": 1,
            "exp": "Integer division in Verilog truncates toward zero ( -7 / 2 = -3 ), and the modulus operator ( % ) takes the sign of the first operand ( -7 % 2 = -1 ).",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\nreg [3:0] b = 4'b1000;\ninitial begin\n  if (a & b == 4'b1000)\n    $display(\"TRUE\");\n  else\n    $display(\"FALSE\");\nend",
            "opts": [
              "TRUE",
              "Compile error: bitwise AND cannot precede comparison",
              "FALSE",
              "Evaluates to x, so neither branch executes"
            ],
            "ans": 2,
            "exp": "Because == binds tighter than & , this evaluates as a & (b == 4'b1000) = 4'b1010 & 1'b1 = 4'b0000 (false)!",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "What does $signed(u) do to an unsigned vector reg [7:0] u; ?",
            "opts": [
              "Negates the value of u using two's complement arithmetic",
              "Sign-extends u from 8 bits to 32 bits automatically",
              "Converts all x and z bits in u into 0 before returning",
              "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits"
            ],
            "ans": 3,
            "exp": "$signed() and $unsigned() change the signedness interpretation of an expression without altering its underlying bits.",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "In assign #5 y = a & b; , what happens if a pulses from 0 -> 1 -> 0 for only 3 time units (while b = 1 )?",
            "opts": [
              "y pulses 0 -> 1 -> 0 for 3 units starting at time +5 (transport delay)",
              "y permanently latches at 1 and never returns to 0",
              "y immediately transitions to 1'bx due to setup violation",
              "y remains 0 (the 3-unit pulse is filtered out by inertial delay)"
            ],
            "ans": 3,
            "exp": "Continuous assignment delays use inertial delay semantics: any input pulse shorter than the propagation delay ( #5 ) is suppressed and does not appear at the output.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Intermediate"
          },
          {
            "q": "What do the three delay numbers in buf #(2, 3, 4) b1 (y, a); represent?",
            "opts": [
              "Rise delay = 2, Fall delay = 3, Turn-off (to z) delay = 4",
              "Minimum = 2, Typical = 3, Maximum = 4",
              "Setup = 2, Hold = 3, Clock-to-Q = 4",
              "Input A delay = 2, Input B delay = 3, Output Y delay = 4"
            ],
            "ans": 0,
            "exp": "In 3-delay format #(t_rise, t_fall, t_turnoff) , the three values specify transitions to 1 , to 0 , and to z respectively.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when a single wire is driven by two assign statements: assign w = 1'b1; and assign w = 1'b0; ?",
            "opts": [
              "The last assign statement in source order wins, so w equals 1'b0",
              "Compile error because a wire can only be driven by one assign",
              "w retains 1'b1 because logic 1 always dominates logic 0 on a wire",
              "w resolves to 1'bx due to equal-strength (strong1 vs strong0) contention"
            ],
            "ans": 3,
            "exp": "Both continuous assignments default to strong drive strength; opposing equal strengths on a wire resolve to x .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Intermediate"
          },
          {
            "q": "In wire #5 y = a & b; vs wire y; assign #5 y = a & b; , is there any difference in delay behavior?",
            "opts": [
              "No — they have identical simulation behavior in every case",
              "wire #5 only applies at time 0; assign #5 delays continuously",
              "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment",
              "wire #5 uses transport delay; assign #5 uses inertial delay"
            ],
            "ans": 2,
            "exp": "Net declaration delays apply to the net itself whenever any driver updates it; continuous assignment delays apply only to that specific assign statement.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Intermediate"
          },
          {
            "q": "How many flip-flops are inferred by the two always blocks below (Block 1 vs Block 2)?\n\n// Block 1 (Non-blocking)\nalways @(posedge clk) begin\n  q1 <= d;\n  q2 <= q1;\nend\n\n// Block 2 (Blocking)\nalways @(posedge clk) begin\n  q1 = d;\n  q2 = q1;\nend",
            "opts": [
              "Block 1 infers 1 FF; Block 2 infers a 2-stage shift register (2 FFs)",
              "Block 1 infers a 2-stage shift register (2 FFs); Block 2 infers 1 FF (q1 and q2 both capture d on the same edge)",
              "Both blocks synthesize identically to a 2-stage shift register (2 FFs)",
              "Block 1 infers 2 latches; Block 2 infers 2 edge-triggered FFs"
            ],
            "ans": 1,
            "exp": "In Block 2, q1 gets d immediately and q2 gets that same new d , collapsing the pipeline stage into parallel FFs (or a single shared FF).",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you use non-blocking assignments ( <= ) in a combinational always @(*) block?\n\nalways @(*) begin\n  tmp <= a & b;\n  y   <= tmp | c;\nend",
            "opts": [
              "Simulation bug: y uses the OLD value of tmp until a second delta-cycle pass (or stays stale if tmp is missing from sensitivity)",
              "It safely infers a clean 1-cycle synchronous pipeline stage without a clock",
              "Compile error because <= is forbidden inside always @(*)",
              "Both assignments execute simultaneously, forcing y equal to tmp"
            ],
            "ans": 0,
            "exp": "In combinational logic, = updates tmp immediately so y computes using the fresh value of tmp in one pass.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is a known limitation of Verilog-2001 always @(*) regarding function calls?",
            "opts": [
              "always @(*) triggers only on clock edges whenever a function is called",
              "always @(*) refuses to compile if any function call appears in the block",
              "always @(*) doubles the width of return values from called functions",
              "Signals read inside a called function (but not passed as arguments) are NOT automatically added to the sensitivity list"
            ],
            "ans": 3,
            "exp": "always @(*) only inspects identifiers lexically inside the block (including function arguments), not module-level variables hidden inside a function body.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is wrong with the following asynchronous reset sensitivity list?\n\nalways @(posedge clk or negedge rst_n) begin\n  if (rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
            "opts": [
              "q <= 1'b0 must use blocking (=) inside an async reset branch",
              "posedge clk must appear after negedge rst_n in the sensitivity list",
              "Polarity mismatch: sensitivity triggers on negedge rst_n (active-low) but if (rst_n) checks active-high",
              "rst_n cannot be checked inside an if statement unless declared wire"
            ],
            "ans": 2,
            "exp": "The edge in the sensitivity list must match the polarity tested in the if condition ( negedge rst_n requires if (!rst_n) ).",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg a, b;\ninitial begin\n  a = 0;\n  b = 0;\n  #5 a = 1;\n  #5 b = a;\n  $display(\"@%0t: a=%b b=%b\", $time, a, b);\nend",
            "opts": [
              "@5: a=1 b=0",
              "@5: a=1 b=1",
              "@10: a=1 b=0",
              "@10: a=1 b=1"
            ],
            "ans": 3,
            "exp": "Regular delays ( #5 before the statement) delay execution sequentially: a = 1 occurs at t=5, and b = a occurs 5 units later at t=10.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you drive the SAME reg variable from two different always blocks?",
            "opts": [
              "Multi-driver error in synthesis and race condition / x-conflict in simulation",
              "Synthesis merges them into a wired-AND gate without warning",
              "The second always block cleanly overrides the first by line order",
              "Verilog automatically infers a multiplexer selecting between the two drivers"
            ],
            "ans": 0,
            "exp": "A signal must only be assigned inside a single always block; driving it from multiple always blocks violates single-driver synthesis rules.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between @(posedge sig) and wait (sig == 1'b1) ?",
            "opts": [
              "@(posedge sig) is edge-sensitive (waits for a transition to 1); wait(sig == 1'b1) is level-sensitive (proceeds immediately if sig is already 1)",
              "Both pause identically until sig changes from 0 to 1",
              "@() is level-sensitive; wait() triggers only on rising edges",
              "wait() is synthesizable inside ASIC RTL; @() is testbench-only"
            ],
            "ans": 0,
            "exp": "If sig is already 1 when the statement is reached, wait(sig) continues without blocking, whereas @(posedge sig) blocks until the next rising edge.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when you mix blocking and non-blocking assignments to the SAME variable inside one always block?",
            "opts": [
              "Nothing — synthesis automatically picks <= over =",
              "Synthesis errors and unpredictable simulation behavior",
              "It forces the block to synthesize into combinational logic",
              "Simulators convert all = into <= automatically on clocked edges"
            ],
            "ans": 1,
            "exp": "Verilog coding guidelines forbid mixing = and <= on the same variable because blocking updates happen immediately in Active while non-blocking updates are deferred to NBA.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between procedural assign / deassign and force / release ?",
            "opts": [
              "assign/deassign are used in continuous dataflow; force/release are for parameters only",
              "assign/deassign have higher priority and override force/release",
              "assign/deassign only apply to regs and are overridden by force/release; force/release apply to both nets and regs and have highest priority",
              "Both are recommended in synthesizable RTL for reset initialization"
            ],
            "ans": 2,
            "exp": "force/release is commonly used in testbenches to inject faults onto internal nets or registers, overriding normal continuous and procedural assignments until release is called.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is the critical difference between case , casez , and casex in Verilog?",
            "opts": [
              "casez ignores x; casex ignores z; case ignores both x and z",
              "case is for integers only; casez is for 0/z only; casex is strictly for testbench strings",
              "casez treats only ? in the selector as don't-care; casex treats only ? in items as don't-care",
              "case matches 0/1/x/z literally; casez treats z and ? as don't-cares; casex treats x, z, and ? as don't-cares"
            ],
            "ans": 3,
            "exp": "In casez and casex , don't-care bits match ANY value in BOTH the case expression AND the case item!",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Why is casex strongly discouraged in synthesizable RTL compared to casez ?",
            "opts": [
              "casex treats an unknown 'x' on the selector expression as a don't-care, silently matching the first branch and hiding X-propagation bugs",
              "casex cannot synthesize into multiplexers and always creates latches",
              "casex uses 4× more simulation memory than casez",
              "casex treats z as an illegal fatal runtime error at time 0"
            ],
            "ans": 0,
            "exp": "If a selector bus is uninitialized ( 4'bxxxx ), casex matches the first case item instead of propagating x to default , masking real reset bugs during simulation.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [2:0] sel = 3'b10x;\ninitial begin\n  casez (sel)\n    3'b1??: $display(\"BRANCH_1\");\n    3'b01?: $display(\"BRANCH_2\");\n    default: $display(\"DEFAULT\");\n  endcase\nend",
            "opts": [
              "BRANCH_2",
              "BRANCH_1",
              "DEFAULT",
              "Compile error because sel contains x"
            ],
            "ans": 1,
            "exp": "In casez , ? in the case item acts as a don't-care wildcard matching any bit (including x in sel[0] ). Since sel[2] == 1 , 3'b1?? matches.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "What is a 'reverse case statement' ( case (1'b1) ) used for in RTL design?\n\nalways @(*) begin\n  case (1'b1)\n    req[0]: gnt = 3'b001;\n    req[1]: gnt = 3'b010;\n    req[2]: gnt = 3'b100;\n    default: gnt = 3'b000;\n  endcase\nend",
            "opts": [
              "Reversing the MSB-to-LSB bit order of a vector without a loop",
              "Synthesizing an asynchronous active-low reset network",
              "Modeling one-hot FSMs or priority encoders cleanly and compactly",
              "Checking whether any bit in a bus equals x or z at runtime"
            ],
            "ans": 2,
            "exp": "case (1'b1) evaluates each branch expression in order and selects the first one that equals 1'b1 —making one-hot state decoding and priority arbitration very readable.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Why are // synopsys full_case parallel_case pragmas considered dangerous ('evil twins') in Verilog?",
            "opts": [
              "They slow down simulation runtime by disabling compiler optimizations",
              "They force the synthesizer to insert tri-state buffers on every output",
              "Simulators obey them while synthesis tools ignore them completely",
              "Synthesis tools obey the pragmas while simulators ignore them, creating simulation-vs-synthesis mismatches"
            ],
            "ans": 3,
            "exp": "Forcing full_case hides latches in synthesis that still exist in simulation; forcing parallel_case removes priority logic in synthesis that simulation still executes.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code (classic unsigned loop bug):\n\nreg [1:0] i;\ninteger count = 0;\ninitial begin\n  for (i = 0; i <= 3; i = i + 1) begin\n    count = count + 1;\n    if (count == 10) disable main_loop;\n  end\nend",
            "opts": [
              "Infinite loop without the guard (i wraps 0->1->2->3->0 and is ALWAYS <= 3)",
              "Executes 4 iterations and exits cleanly with count = 4",
              "Fails to compile because i is a 2-bit reg instead of an integer",
              "Executes 3 iterations (0, 1, 2) and stops before i reaches 3"
            ],
            "ans": 0,
            "exp": "A 2-bit unsigned reg [1:0] i can only hold values 0..3, so i <= 3 is ALWAYS true! Always use an integer or a wider loop counter.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "What is wrong with using #5 delays inside synthesizable RTL always blocks?",
            "opts": [
              "Synthesis tools convert #5 into 5 flip-flop delay stages",
              "Synthesis tools ignore # delays completely, which can cause pre-synthesis simulation to mask race conditions or differ from post-synthesis netlists",
              "It causes a fatal syntax error in IEEE 1364 simulators",
              "Post-synthesis timing runs #5 faster than RTL clock periods"
            ],
            "ans": 1,
            "exp": "Except for optional #1 debug delays in non-blocking assignments (which are still stripped by synthesis), functional RTL must never rely on # delays for correctness.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "What does if (a == 4'bxxxx) evaluate to when a actually IS 4'bxxxx ?",
            "opts": [
              "Evaluates to 1 (TRUE) and enters the if branch",
              "Triggers a fatal simulation halt due to unknown comparison",
              "Evaluates to 0 only when all bits of a are z instead of x",
              "Evaluates to x, which is treated as FALSE by the if statement!"
            ],
            "ans": 3,
            "exp": "Because == with any x returns x , and if (x) takes the else branch, this check NEVER succeeds! You must use === in testbenches.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Why is defparam deprecated in favor of inline #(.PARAM(val)) parameter overrides?",
            "opts": [
              "defparam can only override integer parameters, not bit widths",
              "defparam consumes FPGA routing resources at runtime",
              "defparam overrides parameters hierarchically from anywhere, creating elaboration-order ambiguities and unreadable dependencies",
              "Inline #(.PARAM(val)) overrides cannot change bit widths inside ports"
            ],
            "ans": 2,
            "exp": "Named inline parameter assignment ( fifo #(.DEPTH(16), .WIDTH(8)) u_fifo (...); ) is clean, local, and unambiguous.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "What is required for a generate for loop in Verilog-2001?\n\ngenvar i;\ngenerate\n  for (i = 0; i < N; i = i + 1) begin : gen_fa\n    full_adder u_fa (\n      .a(a[i]), .b(b[i]), .cin(c[i]),\n      .sum(sum[i]), .cout(c[i+1])\n    );\n  end\nendgenerate",
            "opts": [
              "The loop index must be an integer declared inside the always block",
              "The loop index must be declared as a genvar, and the begin...end block must have a label (e.g., gen_fa)",
              "Non-blocking assignments must be used to instantiate modules",
              "generate for blocks must be wrapped inside an initial block"
            ],
            "ans": 1,
            "exp": "The label creates unique hierarchical instance names ( gen_fa[0].u_fa , gen_fa[1].u_fa , etc.) during elaboration.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "How does an array of module instances work in Verilog?\n\ndff u_dff [7:0] (\n  .clk (clk),\n  .d   (d_bus),\n  .q   (q_bus)\n);",
            "opts": [
              "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance",
              "Compile error: Verilog requires separate named instantiations for every DFF",
              "Creates 1 shared DFF with an 8-bit wide clock input",
              "All 8 DFFs connect to bit 0 of d_bus and short q_bus together"
            ],
            "ans": 0,
            "exp": "Instance arrays automatically slice vector ports whose width equals N × port_width and broadcast scalar/matching-width ports to every instance.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "How do you compute the minimum address bit width for a parameterized memory of depth DEPTH in Verilog-2005?\n\nlocalparam ADDR_W = $clog2(DEPTH);",
            "opts": [
              "Using the $width(DEPTH) macro directive",
              "Assigning ADDR_W = DEPTH / 2 inside an initial block",
              "Using $bits(DEPTH) inside an assign statement",
              "Using the built-in constant system function $clog2(DEPTH)"
            ],
            "ans": 3,
            "exp": "$clog2() returns the ceiling of $\\log_2(N)$ at elaboration time (e.g., $clog2(256) = 8 , $clog2(10) = 4 ).",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when a 4-bit signal is connected to an 8-bit input port of a submodule?",
            "opts": [
              "It connects to the upper 4 bits [7:4] and leaves [3:0] floating at z",
              "Verilog always throws a fatal compile error for any port width mismatch",
              "The 4-bit signal connects to the lower 4 bits [3:0] and the upper 4 bits [7:4] are zero-extended (or sign-extended if signed)",
              "The submodule automatically shrinks its input port to 4 bits during elaboration"
            ],
            "ans": 2,
            "exp": "Simulators usually emit a port-width mismatch warning, and synthesis connects the LSBs while padding MSBs—always match port widths explicitly.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "What is a hierarchical name in Verilog (e.g., top.u_dut.u_ctrl.state ), and where is it legal?",
            "opts": [
              "A special port type used to flatten hierarchy during ASIC synthesis",
              "A dot-separated path traversing module instances; legal in testbenches/simulation, NOT synthesizable in RTL",
              "A dotted constant string required by `timescale directives",
              "A synthesizable global wire visible to every module without ports"
            ],
            "ans": 1,
            "exp": "Hierarchical references allow testbenches to probe internal DUT registers or perform backdoor memory loads, but RTL must communicate strictly through ports.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if two concurrent processes call the same Verilog-1995 (static) task at the same time?",
            "opts": [
              "They share the same static local variables and arguments, causing them to overwrite and corrupt each other's data",
              "Verilog automatically clones separate stack frames for every task call",
              "The second caller is stalled until the first task returns cleanly",
              "Static tasks are forbidden from executing in parallel initial blocks"
            ],
            "ans": 0,
            "exp": "By default, Verilog tasks and functions have static storage. Adding the Verilog-2001 automatic keyword allocates fresh stack storage per invocation.",
            "topic": "Tasks & Functions",
            "diff": "Intermediate"
          },
          {
            "q": "Why is the automatic keyword mandatory for a recursive function in Verilog-2001?\n\nfunction automatic integer fact(input integer n);\n  if (n <= 1)\n    fact = 1;\n  else\n    fact = n * fact(n - 1);\nendfunction",
            "opts": [
              "automatic is required so the function can contain #1 delays for recursion",
              "Without automatic, Verilog only allows 2 levels of recursion",
              "automatic makes the recursive function directly synthesizable to ROM",
              "Without automatic, recursive calls overwrite the single static copy of argument n and the return variable"
            ],
            "ans": 3,
            "exp": "function automatic creates a separate stack frame for each recursive call.",
            "topic": "Tasks & Functions",
            "diff": "Intermediate"
          },
          {
            "q": "What is a constant function in Verilog-2001, and where can it be used?",
            "opts": [
              "A function that always returns the literal integer constant 0",
              "A function marked with `define so it runs in the Preponed queue",
              "A function whose inputs are constants and that has no side effects or hierarchical references; used at elaboration time to compute parameter/width values",
              "A function allowed to modify global nets and call # delays at time 0"
            ],
            "ans": 2,
            "exp": "Before $clog2 was standardized in Verilog-2005, designers wrote a constant clogb2() function to compute bus widths inside localparam declarations.",
            "topic": "Tasks & Functions",
            "diff": "Intermediate"
          },
          {
            "q": "Are Verilog function s synthesizable?",
            "opts": [
              "No — Verilog functions are strictly testbench-only constructs like initial",
              "Only if the function uses non-blocking (<=) assignments",
              "Yes — a synthesizable function synthesizes into combinational logic",
              "They synthesize directly into edge-triggered sequential flip-flops"
            ],
            "ans": 2,
            "exp": "Each call to a synthesizable function is expanded into a separate copy of combinational gates.",
            "topic": "Tasks & Functions",
            "diff": "Intermediate"
          },
          {
            "q": "In the standard 3-always-block FSM coding style, what does each always block implement?",
            "opts": [
              "Block 1: clock divider; Block 2: async reset sync; Block 3: tri-state output",
              "All three always blocks trigger on posedge clk to form a 3-stage pipeline",
              "Block 1: testbench stimulus; Block 2: assertions; Block 3: functional coverage",
              "Block 1: sequential state register; Block 2: combinational next-state logic; Block 3: combinational or registered output logic"
            ],
            "ans": 3,
            "exp": "Separating state storage, next-state transitions, and output decoding makes FSMs clean, maintainable, and easy to optimize for timing.",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "Why is one-hot encoding often preferred over binary encoding for FSMs in FPGAs?",
            "opts": [
              "FPGAs are flip-flop rich and LUT-limited; one-hot uses more FFs but dramatically simplifies next-state and output decoding logic (higher Fmax)",
              "One-hot uses far fewer flip-flops than binary encoding for large FSMs",
              "FPGAs cannot synthesize binary state encodings in block RAM or LUTs",
              "One-hot FSMs never need reset logic or a default branch"
            ],
            "ans": 0,
            "exp": "In one-hot encoding, each state is represented by a single bit (e.g., 4'b0001, 4'b0010, 4'b0100, 4'b1000 ), reducing wide comparators to 1-bit checks.",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What is the best practice for the default branch of an FSM's next-state case (state) statement?\n\nalways @(*) begin\n  next_state = IDLE;\n  case (state)\n    IDLE: if (start) next_state = RUN;\n    RUN:  if (done)  next_state = IDLE;\n    default:         next_state = IDLE;\n  endcase\nend",
            "opts": [
              "Leave out default so synthesis treats remaining states as don't-care",
              "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
              "Set next_state = state to preserve whatever illegal state occurred",
              "Call $finish inside default so ASIC synthesis inserts a halt pin"
            ],
            "ans": 1,
            "exp": "Setting a default next_state prevents latch inference and ensures the FSM cannot lock up if a glitch puts it into an unused state encoding.",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "How do you detect a rising edge of a synchronized 1-bit signal sig in Verilog?\n\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n)\n    sig_d <= 1'b0;\n  else\n    sig_d <= sig;\nend\n\nassign sig_rise = sig & ~sig_d;",
            "opts": [
              "Compute assign sig_rise = sig ^ sig_d;",
              "Compute assign sig_rise = ~sig & sig_d;",
              "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
              "Trigger always @(posedge sig) directly without a clock"
            ],
            "ans": 2,
            "exp": "sig & ~sig_d pulses high for exactly one clock cycle when sig transitions from 0 to 1 . Falling edge is ~sig & sig_d .",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between a registered output Moore FSM and a standard combinational-output Moore FSM?",
            "opts": [
              "A registered-output Moore FSM responds zero cycles earlier than a Mealy FSM",
              "A registered-output Moore FSM uses combinational latches on its outputs",
              "A standard combinational-output Moore FSM is glitch-free even before clock-to-Q",
              "A registered output FSM computes outputs from next_state and registers them on posedge clk, eliminating output combinational delay and glitches"
            ],
            "ans": 3,
            "exp": "Registering outputs improves external setup timing (clock-to-Q only) and guarantees completely glitch-free outputs.",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What are the 4 primary event queue regions in the IEEE 1364 Verilog stratified event queue?",
            "opts": [
              "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)",
              "Preponed -> Combinational -> Sequential -> Postponed",
              "Monitor -> NBA -> Inactive -> Active",
              "Blocking -> Non-blocking -> Gate -> Testbench"
            ],
            "ans": 0,
            "exp": "Within each simulation time step, Active events run first, then #0 Inactive events, then NBA updates, and finally read-only Monitor/Strobe events.",
            "topic": "Timing & Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg a;\ninitial begin\n  a = 1'b0;\n  a <= 1'b1;\n  $display(\"1: %b\", a);\n  #0 $display(\"2: %b\", a);\n  $strobe (\"3: %b\", a);\nend",
            "opts": [
              "1: 0, 2: 1, 3: 1",
              "1: 0, 2: 0, 3: 1",
              "1: 1, 2: 1, 3: 1",
              "1: 0, 2: 0, 3: 0"
            ],
            "ans": 1,
            "exp": "$display(\"1\") runs in Active ( a=0 ); #0 $display(\"2\") runs in Inactive BEFORE NBA updates (still a=0 ); $strobe(\"3\") runs in Monitor AFTER NBA updates ( a=1 ).",
            "topic": "Timing & Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "Why is using #0 delays to 'fix' simulation race conditions considered bad practice?",
            "opts": [
              "#0 doubles the minimum simulation time precision cleanly",
              "Synthesis tools convert #0 into physical buffer cells on silicon",
              "When multiple blocks use #0, their execution order in the Inactive queue is still non-deterministic and simulator-dependent",
              "#0 moves statements into the Postponed monitor region safely"
            ],
            "ans": 2,
            "exp": "Proper use of non-blocking assignments ( <= ) in sequential logic eliminates races deterministically without #0 hacks.",
            "topic": "Timing & Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "Why does the code below have a Verilog simulation race condition?\n\nalways @(posedge clk) a = b;\nalways @(posedge clk) b = a;",
            "opts": [
              "Using always @(posedge clk) instead of level-sensitive latches causes a race",
              "Blocking (=) inside two separate always blocks swaps a and b cleanly every time",
              "Non-blocking assignments (<=) would make the race worse across blocks",
              "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order"
            ],
            "ans": 3,
            "exp": "Depending on which always block runs first, both a and b end up holding either the old value of a or the old value of b . Changing = to <= fixes the race.",
            "topic": "Timing & Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between $test$plusargs and $value$plusargs in Verilog testbenches?\n\ninitial begin\n  if ($test$plusargs(\"VERBOSE\"))\n    $display(\"Verbose logging ON\");\n  if ($value$plusargs(\"SEED=%d\", seed))\n    $display(\"Using seed = %0d\", seed);\nend",
            "opts": [
              "$test$plusargs parses numeric values; $value$plusargs prints formatted logs to console",
              "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable",
              "Both are synthesizable system tasks for reading configuration pins",
              "$test$plusargs reads from a file; $value$plusargs reads from environment variables"
            ],
            "ans": 1,
            "exp": "Plusargs let you change testbench behavior (like test name, seed, or verbosity) from the simulation command line without recompiling the RTL or testbench.",
            "topic": "Testbenches & Directives",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'd15;\nreg [3:0] b = 4'd1;\ninitial begin\n  $display(\"%0d\", (a + b));\n  $display(\"%0d\", (a + b) + 5'd0);\nend",
            "opts": [
              "16 then 16",
              "0 then 0",
              "16 then 0",
              "0 then 16"
            ],
            "ans": 3,
            "exp": "Inside $display , (a + b) is self-determined with max operand width = 4 bits, so 15 + 1 wraps to 0 . Adding 5'd0 forces 5-bit evaluation, producing 16 .",
            "topic": "Operators & Expressions",
            "diff": "Advanced"
          },
          {
            "q": "Find the output of the following Verilog code (intra-assignment delay vs regular delay):\n\nreg a, b;\ninitial begin\n  a = 1;\n  b = 0;\n  a <= #5 0;\n  b <= #5 a;\n  #10 $display(\"a=%b b=%b\", a, b);\nend",
            "opts": [
              "a=0 b=0",
              "a=1 b=0",
              "a=0 b=1",
              "a=x b=x"
            ],
            "ans": 2,
            "exp": "With intra-assignment non-blocking delays, both RHS expressions are evaluated at t=0 ( 0 and a=1 ), and both updates are scheduled for t=5. Thus b receives 1 .",
            "topic": "Behavioral Modeling",
            "diff": "Advanced"
          },
          {
            "q": "Find the output of the following Verilog code (intra-assignment blocking delay):\n\nreg a, b;\ninitial begin\n  a = 1;\n  b = 0;\n  a = #5 0;\n  b = #5 a;\n  $display(\"@%0t: a=%b b=%b\", $time, a, b);\nend",
            "opts": [
              "@5: a=0 b=1",
              "@10: a=0 b=0",
              "@10: a=0 b=1",
              "@0: a=1 b=0"
            ],
            "ans": 1,
            "exp": "Blocking intra-assignment delay evaluates the RHS at t=0, suspends the process for 5 units, updates a = 0 at t=5, and ONLY THEN executes b = #5 a (reading a = 0 at t=5 and updating b at t=10).",
            "topic": "Behavioral Modeling",
            "diff": "Advanced"
          },
          {
            "q": "What is a reset synchronizer (asynchronous assert, synchronous de-assert), and why is it used?\n\nalways @(posedge clk or negedge async_rst_n) begin\n  if (!async_rst_n) begin\n    rst_sync1 <= 1'b0;\n    rst_sync2 <= 1'b0;\n  end else begin\n    rst_sync1 <= 1'b1;\n    rst_sync2 <= rst_sync1;\n  end\nend",
            "opts": [
              "It asserts reset immediately without needing a clock, but synchronizes reset release to posedge clk to prevent recovery/removal metastability",
              "It removes the need for any clock signal inside sequential flip-flops",
              "It asserts reset synchronously on posedge clk and releases it asynchronously",
              "It divides the input clock frequency by 2 before driving async_rst_n"
            ],
            "ans": 0,
            "exp": "If an asynchronous reset de-asserts right near a clock edge, different flip-flops can exit reset on different cycles or go metastable. Synchronizing the release fixes this.",
            "topic": "FSM & RTL Architecture",
            "diff": "Advanced"
          },
          {
            "q": "How do you safely transfer a single-bit control signal from clock domain clk_a to an asynchronous clock domain clk_b ?\n\nalways @(posedge clk_b or negedge rst_n) begin\n  if (!rst_n) begin\n    sync_ff1 <= 1'b0;\n    sync_ff2 <= 1'b0;\n  end else begin\n    sync_ff1 <= sig_a;\n    sync_ff2 <= sync_ff1;\n  end\nend",
            "opts": [
              "Connect sig_a directly to clk_b logic using an inverter chain",
              "Use a single negative-edge flip-flop clocked by clk_a",
              "Sample sig_a inside an always @(*) latch enabled by clk_a & clk_b",
              "Pass the registered signal through a 2-flip-flop synchronizer clocked by clk_b"
            ],
            "ans": 3,
            "exp": "The first FF resolves potential metastability over one full clk_b period before the second FF samples a clean logic level. The source signal sig_a must be registered (glitch-free) and held long enough to be captured.",
            "topic": "FSM & RTL Architecture",
            "diff": "Advanced"
          },
          {
            "q": "Why can you NOT use a simple 2-FF synchronizer on each bit of a multi-bit binary counter crossing clock domains?",
            "opts": [
              "2-FF synchronizers only operate on 1-bit wire signals, never reg buses",
              "Binary counters must be serialized into UART frames before crossing domains",
              "Multiple bits can change simultaneously (e.g., 0111 -> 1000), and routing skew can cause the destination clock to sample a mix of old and new bits (corrupted value)",
              "A 2-FF synchronizer automatically multiplies a binary bus by 2"
            ],
            "ans": 2,
            "exp": "For multi-bit counters/pointers (like async FIFO pointers), convert binary to Gray code first so only 1 bit changes per step, then synchronize and convert back.",
            "topic": "FSM & RTL Architecture",
            "diff": "Advanced"
          },
          {
            "q": "In an asynchronous FIFO of depth $2^N$, why are read and write pointers made $(N+1)$ bits wide?",
            "opts": [
              "The extra bit stores parity for error detection in block RAM",
              "The extra MSB distinguishes full from empty when the lower N address bits are equal",
              "Because Gray code always doubles the total number of address lines needed",
              "The extra bit acts as a valid flag inside each individual FIFO entry"
            ],
            "ans": 1,
            "exp": "When wr_ptr == rd_ptr (all bits match), the FIFO is empty. When the MSB differs (or top 2 bits differ in Gray code) and lower bits match, the FIFO is full.",
            "topic": "FSM & RTL Architecture",
            "diff": "Advanced"
          },
          {
            "q": "What is the purpose of a specify ... endspecify block in Verilog?\n\nspecify\n  (a => y) = 2.5;\n  $setup(d, posedge clk, 1.2);\n  $hold(posedge clk, d, 0.5);\nendspecify",
            "opts": [
              "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
              "To specify multi-cycle functional reset sequences for RTL synthesis",
              "To map hierarchical testbench names to external C/DPI libraries",
              "To constrain random values generated inside ASIC power-up blocks"
            ],
            "ans": 0,
            "exp": "Standard cell libraries use specify blocks for gate-level timing simulation with back-annotated SDF delays.",
            "topic": "Timing & Scheduling",
            "diff": "Advanced"
          },
          {
            "q": "In a specify block, what is the difference between a parallel connection ( => ) and a full connection ( *> )?",
            "opts": [
              "=> specifies hold time; *> specifies setup time",
              "=> is for combinational cells; *> is strictly for sequential latches",
              "=> connects every input to every output; *> connects matching bits 1-to-1",
              "=> connects matching bit-to-bit paths (same width vectors); *> connects every input bit to every output bit"
            ],
            "ans": 3,
            "exp": "(a => y) creates 1-to-1 parallel paths ( a[0]->y[0] , etc.), whereas (a *> y) creates all-to-all paths even when widths differ.",
            "topic": "Timing & Scheduling",
            "diff": "Advanced"
          },
          {
            "q": "What is a User-Defined Primitive (UDP) in Verilog, and what is its main output restriction?",
            "opts": [
              "A high-level OOP testbench class introduced in Verilog-2001; it cannot model latches",
              "A preprocessor macro block; it can drive up to 32-bit vector outputs",
              "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output",
              "A synthesis constraint directive; it forbids combinational truth tables"
            ],
            "ans": 2,
            "exp": "UDPs ( primitive ... endprimitive ) model custom gate-level cells using compact state tables, with a single 1-bit output listed first.",
            "topic": "Timing & Scheduling",
            "diff": "Advanced"
          }
        ]
      },
      {
        "id": "verilog_basic",
        "title": "Set 1: Verilog HDL Basic Foundations (67)",
        "questions": [
          {
            "q": "What are the four logic value levels in Verilog HDL?",
            "opts": [
              "0, 1, -1, and undefined",
              "true, false, null, and float",
              "0, 1, x (unknown), and z (high impedance)",
              "0, 1, L (weak low), and H (weak high)"
            ],
            "ans": 2,
            "exp": "Verilog models 4-state hardware logic: 0 (logic low), 1 (logic high), x (unknown/uninitialized/contention), and z (high-impedance/floating).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the fundamental difference between wire and reg in Verilog?",
            "opts": [
              "wire always synthesizes to combinational gates; reg always synthesizes to a flip-flop",
              "wire represents a physical connection driven by continuous assignments or gates; reg holds a value assigned inside procedural blocks",
              "wire is only for single-bit signals; reg is required for multi-bit vectors",
              "wire retains its last assigned value without drivers; reg clears to 0 on every delta cycle"
            ],
            "ans": 1,
            "exp": "A wire does not store state and must be continuously driven. A reg is a variable assigned inside always or initial blocks—it does NOT necessarily synthesize to a hardware flip-flop (it can synthesize to combinational logic too).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What are the default initial values of an undriven wire and an uninitialized reg at simulation time 0?",
            "opts": [
              "z for wire; x for reg",
              "0 for wire; 0 for reg",
              "x for wire; z for reg",
              "x for wire; 0 for reg"
            ],
            "ans": 0,
            "exp": "An undriven wire floats at high impedance ( z ), while an uninitialized reg starts as unknown ( x ).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = 4'b1011;\n  $display(\"%b\", a);\nend",
            "opts": [
              "10110000",
              "11111011",
              "xxxx1011",
              "00001011"
            ],
            "ans": 3,
            "exp": "When a smaller unsigned literal ( 4'b1011 ) is assigned to a wider 8-bit vector, Verilog zero-extends the left (MSB) bits.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [7:0] a, b;\ninitial begin\n  a = 8'bx1;\n  b = 8'bz1;\n  $display(\"%b %b\", a, b);\nend",
            "opts": [
              "000000x1 000000z1",
              "00000011 00000001",
              "xxxxxxx1 zzzzzzz1",
              "111111x1 111111z1"
            ],
            "ans": 2,
            "exp": "In sized literals, if the leftmost explicitly written bit is x or z , Verilog left-pads the remaining MSBs with x or z respectively (not 0 ).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 8'hA5;\n  $display(\"%h\", a);\nend",
            "opts": [
              "a",
              "5",
              "a5",
              "x"
            ],
            "ans": 1,
            "exp": "When assigning a wider value ( 8'hA5 = 8'b1010_0101 ) to a narrower 4-bit target, Verilog truncates the upper MSBs and keeps the lower 4 bits ( 4'h5 ).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "How many bits does each x or z digit represent in binary, octal, and hexadecimal literals respectively?",
            "opts": [
              "1 bit in binary, 3 bits in octal, and 4 bits in hexadecimal",
              "1 bit in binary, 2 bits in octal, and 3 bits in hexadecimal",
              "2 bits in binary, 4 bits in octal, and 8 bits in hexadecimal",
              "1 bit in binary, 4 bits in octal, and 8 bits in hexadecimal"
            ],
            "ans": 0,
            "exp": "For example, 12'hx sets all 12 bits to x , whereas 12'h0x sets the lower 4 bits to x and upper 8 bits to 0 .",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the default bit width and signedness of an unsized plain decimal literal like 42 in Verilog?",
            "opts": [
              "8 bits, unsigned",
              "32 bits, unsigned",
              "Minimum bits needed to hold 42 (6 bits), unsigned",
              "At least 32 bits, signed"
            ],
            "ans": 3,
            "exp": "Unsized decimal literals without a base specifier are treated as signed integers of at least 32 bits, whereas based literals without s (like 'd42 or 'h2A ) are unsigned.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\ninteger i;\nreg [31:0] r;\ninitial begin\n  i = -1;\n  r = -1;\n  $display(\"%0d %0d\", i, r);\nend",
            "opts": [
              "-1 -1",
              "4294967295 4294967295",
              "-1 4294967295",
              "255 255"
            ],
            "ans": 2,
            "exp": "integer is a 32-bit signed variable, so -1 prints as -1 . reg [31:0] is unsigned by default, so two's complement 32'hFFFF_FFFF prints as 4294967295 .",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between time and realtime variables in Verilog?",
            "opts": [
              "time is signed 32-bit; realtime is unsigned 32-bit",
              "time is a 64-bit unsigned integer; realtime is a double-precision floating-point number",
              "time stores delays in nanoseconds only; realtime dynamically changes `timescale",
              "time is an integer number of seconds; realtime is a synthesizable register type"
            ],
            "ans": 1,
            "exp": "time truncates/rounds fractional delays to integers, whereas realtime preserves fractional simulation time values.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Which of the following is an ILLEGAL Verilog identifier?\n\n// A) _data_bus\n// B) bus$1\n// C) 1_bus\n// D) \\1_bus ",
            "opts": [
              "_data_bus",
              "1_bus",
              "bus$1",
              "\\1_bus"
            ],
            "ans": 1,
            "exp": "Simple Verilog identifiers must start with a letter or underscore ( _ ), never a digit or $ . Escaped identifiers starting with \\ and ending with whitespace (like \\1_bus ) can start with a digit.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "How is a 256-word by 8-bit memory array declared in Verilog?\n\nreg [7:0] mem [0:255];",
            "opts": [
              "reg [7:0] mem [0:255];",
              "reg mem [0:255][7:0];",
              "reg [0:255] mem [7:0];",
              "memory [7:0][0:255] mem;"
            ],
            "ans": 0,
            "exp": "The vector width ( [7:0] ) goes before the identifier, and the array depth ( [0:255] ) goes after the identifier.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between wire , wand , and wor when two equal-strength drivers drive 0 and 1 simultaneously?",
            "opts": [
              "wire resolves to 1; wand resolves to x; wor resolves to 0",
              "All three resolve to x whenever two drivers disagree",
              "wire resolves to z; wand resolves to 1; wor resolves to 0",
              "wire resolves to x; wand resolves to 0; wor resolves to 1"
            ],
            "ans": 3,
            "exp": "wire produces contention ( x ), wand models wired-AND (0 dominates), and wor models wired-OR (1 dominates).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What is the purpose of tri0 , tri1 , and trireg net types?",
            "opts": [
              "tri0 and tri1 create synchronous flip-flops; trireg forces x on every clock edge",
              "tri0 is an active-low input port; tri1 is an active-high output port; trireg is a shift register",
              "tri0 pulls undriven nets to 0; tri1 pulls undriven nets to 1; trireg retains the last driven value capacitively",
              "All three are synthesizable multi-bit register arrays used only inside always blocks"
            ],
            "ans": 2,
            "exp": "tri0 and tri1 model resistive pulldown/pullup nets (pull strength when drivers are z ), while trireg models charge storage on capacitive nodes.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 4'b1101;\n  $display(\"%b %b\", a[3:2], a[0]);\nend",
            "opts": [
              "10 1",
              "11 1",
              "11 0",
              "01 1"
            ],
            "ans": 1,
            "exp": "Bit 3 is the MSB ( 1 ), bit 2 is 1 , bit 1 is 0 , and bit 0 is the LSB ( 1 ).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Why is bus[i+3 : i] illegal when i is a non-constant variable, and how does Verilog-2001 fix it?",
            "opts": [
              "Standard part-selects require constant bounds; Verilog-2001 indexed part-selects (+: and -:) allow a variable base with a constant width",
              "Standard part-selects only work on reg; Verilog-2001 added +: and -: strictly for wire nets",
              "The MSB must be smaller than the LSB; Verilog-2001 reverses the bit order automatically",
              "Variables cannot index vectors in Verilog; Verilog-2001 only allows integer variables in testbenches"
            ],
            "ans": 0,
            "exp": "Replacing bus[i+3 : i] with bus[i +: 4] guarantees a fixed hardware bus width of 4 bits at synthesis time.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What happens if you assign a string literal \"Hi\" (16 bits) to reg [7:0] c; ?",
            "opts": [
              "It causes a fatal compile-time width mismatch error",
              "It is left-justified and truncated on the right, storing only 'H' (8'h48)",
              "The reg automatically widens to 16 bits at elaboration time",
              "It is right-justified and truncated on the left, storing only 'i' (8'h69)"
            ],
            "ans": 3,
            "exp": "In Verilog, string literals are unsigned ASCII bit vectors. Assigning to a narrower vector keeps the rightmost characters (LSBs) and truncates the leftmost characters.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Which real literal is INVALID in Verilog?\n\n// A) 0.5\n// B) 1.2e-3\n// C) .5\n// D) 23E4",
            "opts": [
              "0.5",
              "1.2e-3",
              ".5",
              "23E4"
            ],
            "ans": 2,
            "exp": "Verilog requires at least one digit on BOTH sides of a decimal point in fixed-point/real literals (so 0.5 is valid, but .5 and 5. are illegal).",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "What does `default_nettype none do when placed at the top of a Verilog file?",
            "opts": [
              "Initializes all declared nets and registers to 0 instead of z/x at time 0",
              "Disables implicit 1-bit wire creation for undeclared signals, turning typos into compile errors",
              "Converts all reg declarations in the file into wire nets automatically",
              "Forbids any wire declarations inside the module, forcing only reg types"
            ],
            "ans": 1,
            "exp": "By default, Verilog silently creates a 1-bit implicit wire for any undeclared identifier in a port connection or continuous assignment. Setting `default_nettype none catches misspelled signal names immediately.",
            "topic": "Data Types & Literals",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b %b\", &a, |a, ^a);\nend",
            "opts": [
              "0 1 0",
              "1 1 1",
              "0 1 1",
              "0 0 0"
            ],
            "ans": 0,
            "exp": "Unary reduction operators reduce a vector to 1 bit: &a (AND all bits) = 0 , |a (OR all bits) = 1 , ^a (XOR / even parity) = 0 .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b10x0;\nreg [3:0] b = 4'b10x0;\ninitial begin\n  $display(\"%b %b\", (a == b), (a === b));\nend",
            "opts": [
              "x 1",
              "1 1",
              "x x",
              "0 1"
            ],
            "ans": 0,
            "exp": "Logical equality ( == ) returns x if any compared bit is x or z . Case equality ( === ) compares all 4 states literally, returning 1 .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Why should === and !== NEVER be used in synthesizable RTL code?",
            "opts": [
              "They take double the LUT area compared to == and != in an FPGA",
              "They only work on signed operands and invert the MSB sign bit",
              "They consume 1 simulation cycle of delta delay inside combinational logic",
              "Real hardware only has 0 and 1 states, so synthesis tools cannot synthesize 4-state x/z comparisons (and typically treat === as ==)"
            ],
            "ans": 3,
            "exp": "=== and !== are meant for testbench checking (e.g., detecting x or z on DUT outputs), not synthesizable RTL.",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b\", ~a, !a);\nend",
            "opts": [
              "0101 1",
              "1 0101",
              "0101 0",
              "1010 0"
            ],
            "ans": 2,
            "exp": "~ is bitwise NOT (inverts every bit: 0101 ). ! is logical NOT (treats non-zero a as true and returns 1-bit 0 ).",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = {2{2'b10}, 4'hF};\n  $display(\"%b\", a);\nend",
            "opts": [
              "11111010",
              "10101111",
              "01011111",
              "10100000"
            ],
            "ans": 1,
            "exp": "{2{2'b10}} replicates 2'b10 twice to produce 4'b1010 , which is concatenated with 4'b1111 to yield 8'b10101111 .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b0110;\nreg [3:0] b = 4'b0011;\ninitial begin\n  $display(\"%b %b\", (a & b), (a && b));\nend",
            "opts": [
              "0010 1",
              "0010 0",
              "1 0010",
              "0111 1"
            ],
            "ans": 0,
            "exp": "Bitwise AND ( & ) operates bit-by-bit ( 0010 ). Logical AND ( && ) evaluates truthiness of both non-zero operands and returns 1-bit 1 .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Which operator has HIGHER precedence in Verilog: bitwise AND ( & ) or equality ( == )?",
            "opts": [
              "Bitwise AND (&) has higher precedence than equality (==)",
              "They have identical precedence and evaluate strictly left-to-right",
              "Bitwise AND (&) binds tighter inside always blocks, while equality (==) binds tighter in assign",
              "Equality (==) has higher precedence than bitwise AND (&)"
            ],
            "ans": 3,
            "exp": "A classic Verilog bug: if (a & b == 1) parses as if (a & (b == 1)) ! Always parenthesize bitwise expressions like if ((a & b) == 1) .",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "What is the bit width of the expression {a, b} where a is 3 bits and b is 5 bits?",
            "opts": [
              "5 bits (max of the two widths)",
              "32 bits (default integer width)",
              "8 bits",
              "15 bits (product of the two widths)"
            ],
            "ans": 2,
            "exp": "Concatenation width is always the sum of the widths of its operands. Unsized constants like {a, 1} are illegal in concatenations because their width is ambiguous.",
            "topic": "Operators & Expressions",
            "diff": "Basic"
          },
          {
            "q": "Which type of target is legal on the left-hand side of a continuous assignment ( assign ) in Verilog?",
            "opts": [
              "Only a reg variable (never wire)",
              "Only a net type (such as wire)",
              "Either wire or reg interchangeably",
              "Only integer or parameter constants"
            ],
            "ans": 1,
            "exp": "In IEEE 1364 Verilog, continuous assignments can only drive nets ( wire , etc.), never reg variables.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "In Verilog gate-level primitive instantiation (e.g., nand g1 (out, a, b); ), which port comes first?",
            "opts": [
              "The output port comes first, followed by the input ports",
              "Input ports come first, and the output port must always be last",
              "Ports can appear in any order as long as named dot connections are used",
              "Clock and enable ports come first, followed by output, then data inputs"
            ],
            "ans": 0,
            "exp": "For multi-input gates ( and , or , nand , nor , xor , xnor ), the first terminal is always the output. For buf / not , multiple outputs come first and the single input is last.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the output of a 2-input Verilog and gate primitive when its inputs are 0 and x ?",
            "opts": [
              "x",
              "z",
              "1",
              "0"
            ],
            "ans": 3,
            "exp": "0 is the controlling value of an AND gate: regardless of whether the other input is 0 , 1 , x , or z , the output is definitively 0 .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the output of a 2-input Verilog or gate primitive when its inputs are 1 and z ?",
            "opts": [
              "z",
              "x",
              "0",
              "1"
            ],
            "ans": 3,
            "exp": "1 is the controlling value of an OR gate, so 1 | z evaluates to 1 .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the output of a 2-input Verilog xor gate primitive when its inputs are 0 and x ?",
            "opts": [
              "0",
              "z",
              "x",
              "1"
            ],
            "ans": 2,
            "exp": "XOR has no controlling value; if either input is x or z , the output is always x .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "How do you model a tri-state buffer in Verilog using a continuous assignment?\n\nassign bus = en ? data : 1'bz;",
            "opts": [
              "assign bus = en & data;",
              "assign bus = en ? data : 1'bz;",
              "assign bus = en ? 1'b0 : data;",
              "reg bus = (en) ? data : 1'bz;"
            ],
            "ans": 1,
            "exp": "When en is 1, bus is driven with data ; when en is 0, the driver outputs high-impedance 1'bz so another driver can use the bus.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between bufif1 (out, in, ctrl) and bufif0 (out, in, ctrl) ?",
            "opts": [
              "bufif1 passes in when ctrl == 1 (else z); bufif0 passes in when ctrl == 0 (else z)",
              "bufif1 buffers 1 bit; bufif0 buffers 0 bits (compile-time no-op)",
              "bufif1 outputs 1 when ctrl == 1; bufif0 outputs 0 when ctrl == 0",
              "bufif1 has 1-unit inertial delay; bufif0 has 0-unit transport delay"
            ],
            "ans": 0,
            "exp": "bufif1 is an active-high tri-state buffer and bufif0 is an active-low tri-state buffer.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "Write a 1-line dataflow Verilog expression for a 4-bit Full Adder producing {cout, sum} from a , b , and cin .\n\nassign {cout, sum} = a + b + cin;",
            "opts": [
              "assign sum = a + b + cin; assign cout = sum[3];",
              "assign {sum, cout} = a + b + cin;",
              "assign cout = a ^ b ^ cin; assign sum = a & b;",
              "assign {cout, sum} = a + b + cin;"
            ],
            "ans": 3,
            "exp": "Concatenating cout (1-bit) and sum (4-bit) makes the LHS 5 bits wide, automatically capturing the carry-out in cout .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between an initial block and an always block?",
            "opts": [
              "initial runs only inside modules; always runs only inside testbenches",
              "initial uses blocking (=) only; always permits non-blocking (<=) only",
              "initial executes once starting at time 0; always repeats continuously throughout simulation",
              "initial executes at the end of simulation; always executes only on clock posedge"
            ],
            "ans": 2,
            "exp": "initial is used primarily for testbench stimulus and initialization (not generally synthesizable for ASICs), while always models combinational and sequential hardware.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "What is the golden rule for using blocking ( = ) vs. non-blocking ( <= ) assignments in synthesizable Verilog?",
            "opts": [
              "Use non-blocking (<=) for combinational logic and blocking (=) for sequential logic",
              "Use blocking (=) for combinational logic and non-blocking (<=) for sequential (clocked) logic",
              "Always use blocking (=) everywhere for faster simulation speed",
              "Always use non-blocking (<=) in every always block regardless of clock or logic"
            ],
            "ans": 1,
            "exp": "Using <= in clocked always @(posedge clk) blocks prevents read/write race conditions between flip-flops on the same clock edge, while = in combinational blocks ensures intermediate results propagate immediately.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Find the values of a and b after ONE rising clock edge:\n\nreg a = 1'b0, b = 1'b1;\nalways @(posedge clk) begin\n  a <= b;\n  b <= a;\nend",
            "opts": [
              "a = 1, b = 0 (values swap cleanly)",
              "a = 1, b = 1 (both take b)",
              "a = 0, b = 0 (both take a)",
              "a = x, b = x (race condition)"
            ],
            "ans": 0,
            "exp": "Non-blocking assignments evaluate ALL right-hand sides first ( b=1, a=0 ) in the Active region, then update ALL left-hand sides simultaneously in the NBA region.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Find the values of a and b after ONE rising clock edge:\n\nreg a = 1'b0, b = 1'b1;\nalways @(posedge clk) begin\n  a = b;\n  b = a;\nend",
            "opts": [
              "a = 1, b = 0 (values swap cleanly)",
              "a = 0, b = 1 (unchanged)",
              "a = 0, b = 0 (both cleared)",
              "a = 1, b = 1 (swap fails!)"
            ],
            "ans": 3,
            "exp": "Blocking assignments execute sequentially: a = b immediately overwrites a with 1 , so b = a then assigns 1 to b .",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Why is always @(*) (Verilog-2001) strongly preferred over manually listing signals like always @(a or b) ?",
            "opts": [
              "always @(*) makes all signals inside the block synthesize into edge-triggered registers",
              "always @(*) disables x/z propagation for faster simulation",
              "It automatically includes all signals read inside the block, preventing incomplete sensitivity lists and sim-vs-synth mismatches",
              "always @(*) automatically inserts a #1 delay after every blocking assignment"
            ],
            "ans": 2,
            "exp": "Forgetting a signal in a manual sensitivity list causes simulation to miss updates, while synthesis ignores the sensitivity list and builds the full combinational gate—creating a dangerous mismatch.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Write a synthesizable D flip-flop with an asynchronous active-low reset ( rst_n ).\n\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
            "opts": [
              "always @(posedge clk) with if (!rst_n) q <= 1'b0; else q <= d;",
              "always @(posedge clk or posedge rst_n) with if (!rst_n) q = 1'b0; else q = d;",
              "always @(posedge clk or negedge rst_n) with if (!rst_n) q <= 1'b0; else q <= d;",
              "always @(clk or rst_n) with if (!rst_n) q <= 1'b0; else q <= d;"
            ],
            "ans": 2,
            "exp": "Asynchronous resets must appear in the sensitivity list with their active edge ( negedge rst_n for active-low) and be checked first in the if statement.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "How does a synchronous reset D flip-flop differ in Verilog syntax from an asynchronous reset D flip-flop?\n\nalways @(posedge clk) begin\n  if (!rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
            "opts": [
              "Non-blocking (<=) is replaced with blocking (=) for synchronous reset",
              "rst_n is omitted from the sensitivity list so reset is only sampled on posedge clk",
              "negedge rst_n stays in the sensitivity list, but q = 0 uses blocking assignment",
              "The reset check moves into an initial block instead of the always block"
            ],
            "ans": 1,
            "exp": "Putting ONLY posedge clk in the sensitivity list makes rst_n synchronous to the clock.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] cnt;\ninitial begin\n  cnt = 4'd0;\n  repeat (3) begin\n    cnt = cnt + 4'd2;\n  end\n  $display(\"%0d\", cnt);\nend",
            "opts": [
              "6",
              "4",
              "8",
              "2"
            ],
            "ans": 0,
            "exp": "repeat (3) executes the loop body exactly 3 times: 0 -> 2 -> 4 -> 6.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "What does always #5 clk = ~clk; do if clk is NOT initialized first?",
            "opts": [
              "clk automatically initializes to 0 at time 0 and toggles every 5 time units",
              "clk toggles cleanly between 0 and 1, causing no issue",
              "Simulation hangs in an infinite zero-delay loop at time 0",
              "clk remains x forever because ~x is x"
            ],
            "ans": 3,
            "exp": "An uninitialized reg clk; starts at x , and inverting x yields x . You must initialize clk = 0; in an initial block.",
            "topic": "Behavioral Modeling",
            "diff": "Basic"
          },
          {
            "q": "What hardware is accidentally inferred by the combinational block below?\n\nalways @(*) begin\n  if (en)\n    y = d;\nend",
            "opts": [
              "An edge-triggered D flip-flop",
              "A pure combinational AND gate",
              "A level-sensitive D latch",
              "A synchronous reset multiplexer with no storage"
            ],
            "ans": 2,
            "exp": "Because y is not assigned when en == 0 , the hardware must remember its previous value, inferring an unintended transparent latch.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "What are the two standard ways to prevent accidental latch inference in a combinational always @(*) block?",
            "opts": [
              "Replace blocking (=) with non-blocking (<=) in always @(*)",
              "Assign default values to all outputs at the top of the always block, OR cover every branch (complete if-else and default in case)",
              "Add @(posedge clk) to the sensitivity list of every combinational block",
              "Wrap every if statement inside an initial block"
            ],
            "ans": 1,
            "exp": "Putting default assignments (e.g., y = 1'b0; ) at the very top of always @(*) is the cleanest, most bug-proof pattern—especially in complex FSM next-state logic.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "What hardware structure does a nested if / else if / else chain synthesize to compared to a parallel case statement?",
            "opts": [
              "if-else-if synthesizes to a priority encoder (chained muxes); a parallel case synthesizes to a balanced multiplexer",
              "if-else-if always becomes a ROM lookup table; case always infers sequential latches",
              "Both synthesize to identical minimal two-level SOP gates in every case",
              "case synthesizes to a priority chain; if-else-if synthesizes to a balanced multiplexer"
            ],
            "ans": 0,
            "exp": "if-else-if evaluates conditions in strict priority order (giving earlier branches shorter delay), whereas a mutually exclusive case maps directly to a parallel MUX.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "What is required for a for loop inside an always block to be synthesizable?",
            "opts": [
              "The loop index must be declared as a reg [1:0] unsigned counter",
              "The loop body must use non-blocking assignments (<=) on every variable",
              "A #1 delay must be placed inside the loop to advance each iteration",
              "Its iteration bounds must be statically determinable constants at elaboration/synthesis time"
            ],
            "ans": 3,
            "exp": "Synthesis tools unroll for loops into parallel hardware; variable-bound for or while loops cannot be statically unrolled.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "How do you exit a loop early in IEEE 1364 Verilog (which does NOT have a break keyword)?\n\nbegin : search_loop\n  for (i = 0; i < 8; i = i + 1) begin\n    if (mem[i] == target)\n      disable search_loop;\n  end\nend",
            "opts": [
              "Use the break; keyword directly as in C",
              "Use return; to exit the enclosing loop",
              "Use disable <block_name>; on a named begin...end block",
              "Set the loop index to 0 and call $stop;"
            ],
            "ans": 2,
            "exp": "Pure Verilog lacks break and continue ; naming the enclosing block and calling disable block_name; jumps out of the block.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "Are initial blocks synthesizable in standard ASIC synthesis flows?",
            "opts": [
              "Yes — ASIC synthesis builds hardware state machines to execute initial blocks on power-up",
              "No — ASIC synthesis ignores initial blocks; hardware must be initialized using an explicit reset signal",
              "Yes, as long as initial only uses non-blocking (<=) assignments",
              "Only if the module also uses `default_nettype none"
            ],
            "ans": 1,
            "exp": "While some FPGA tools allow initial values for bitstream initialization, ASIC flows require synchronous or asynchronous reset logic.",
            "topic": "Control Flow & Synthesis",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between connecting module ports by position vs. connecting by name?\n\n// By position:\nadder u1 (a, b, cin, sum, cout);\n\n// By name:\nadder u2 (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));",
            "opts": [
              "By position gives faster Fmax in synthesis; by name adds extra routing muxes",
              "By position is required for parameterized modules; by name only works in testbenches",
              "By name allows driving wire outputs with reg ports inside the parent",
              "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change"
            ],
            "ans": 3,
            "exp": "Named port connections are strongly recommended in industry RTL because they are self-documenting and immune to port-order changes.",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What are the legal data types for an input , output , and inout port inside a Verilog module?",
            "opts": [
              "input and inout must be nets (wire) internally; output can be either wire or reg",
              "input must be reg; output must be wire; inout can be either wire or reg",
              "All three ports must be declared as reg internally when inside a module",
              "input can be wire or reg; output must always be wire; inout must be reg"
            ],
            "ans": 0,
            "exp": "Externally (from the instantiating parent module), an output or inout port must connect to a wire , while an input port can be driven by a wire or reg .",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between parameter and localparam in Verilog-2001?",
            "opts": [
              "parameter is immutable at compile time; localparam can be overridden via #(.P(val))",
              "parameter can be overridden during module instantiation; localparam is a local constant that cannot be overridden from outside",
              "parameter is global across all files; localparam is syntactically identical to `define",
              "parameter is 32 bits wide; localparam is always 1 bit wide"
            ],
            "ans": 1,
            "exp": "Use localparam for internal derived constants (like FSM state encodings or ADDR_W = $clog2(DEPTH) ) so external instantiations cannot accidentally break them.",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What is the purpose of a generate ... endgenerate block in Verilog-2001?",
            "opts": [
              "To create dynamic software objects at simulation runtime",
              "To pause simulation while generating waveform dump files",
              "To conditionally or iteratively instantiate modules, nets, or always blocks at elaboration time based on parameters",
              "To execute sequential FSM transitions without a clock signal"
            ],
            "ans": 2,
            "exp": "generate for creates parameterized arrays of hardware instances (e.g., N-bit ripple-carry adders), while generate if / case selects alternative architectures.",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What happens if you leave an output port unconnected in a module instantiation (e.g., .cout() )?",
            "opts": [
              "It is a mandatory compile error in IEEE 1364 Verilog",
              "It silently shorts the output port to ground (1'b0)",
              "It converts the output port into an input floating at 1'bz",
              "It is legal; the output simply drives nothing (no-connect)"
            ],
            "ans": 3,
            "exp": "Leaving an output port open with .port() is standard practice when that output is unused. Leaving an input port unconnected leaves it floating at z .",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between ANSI-style (Verilog-2001) and non-ANSI-style (Verilog-1995) module headers?",
            "opts": [
              "ANSI-style declares port directions, types, and widths directly inside the module port list without repeating port names",
              "ANSI-style forbids parameter declarations; non-ANSI allows parameters inside the port parentheses",
              "ANSI-style only supports single-bit ports; non-ANSI is needed for vectors",
              "ANSI-style executes ports in reverse order compared to non-ANSI"
            ],
            "ans": 0,
            "exp": "Verilog-2001 ANSI headers ( module m (input wire a, output reg y); ) eliminate duplicate declarations and reduce typos.",
            "topic": "Modules & Generate",
            "diff": "Basic"
          },
          {
            "q": "What are the three main differences between a task and a function in Verilog?",
            "opts": [
              "A function can consume time with #delays; a task must finish in zero simulation time",
              "A function executes in zero simulation time, must have at least one input, and returns a single value; a task can consume time, have 0+ input/output/inout args, and does not return a value",
              "A task returns a typed single value; a function cannot return any value",
              "Functions may call tasks freely, whereas tasks are forbidden from calling functions"
            ],
            "ans": 1,
            "exp": "Functions cannot contain # delays, @ event controls, or wait statements, and cannot call tasks. Tasks can call both tasks and functions.",
            "topic": "Tasks & Functions",
            "diff": "Basic"
          },
          {
            "q": "How does a Verilog function return its result?",
            "opts": [
              "Using the return keyword just like in C",
              "Via an output port listed in the function header",
              "By assigning the result to an implicit internal variable with the exact same name as the function",
              "Through a special built-in $result system variable"
            ],
            "ans": 2,
            "exp": "Pure Verilog has no return keyword; inside function [7:0] add; , you assign add = a + b; .",
            "topic": "Tasks & Functions",
            "diff": "Basic"
          },
          {
            "q": "Can a Verilog function contain a non-blocking assignment ( <= )?",
            "opts": [
              "Yes, if the function writes to a wire instead of a reg",
              "Yes, non-blocking assignments are required inside functions to avoid races",
              "Yes, whenever the function is called from an always @(posedge clk) block",
              "No — non-blocking assignments are illegal inside Verilog functions"
            ],
            "ans": 3,
            "exp": "Functions must execute purely in zero simulation time using blocking assignments only.",
            "topic": "Tasks & Functions",
            "diff": "Basic"
          },
          {
            "q": "If a Verilog function has multiple statements, what must enclose its body?",
            "opts": [
              "A begin ... end block",
              "Curly braces { ... }",
              "Parentheses ( ... )",
              "fork ... join"
            ],
            "ans": 0,
            "exp": "In IEEE 1364 Verilog, both task and function bodies accept only a single statement, so multiple statements must be wrapped in begin ... end .",
            "topic": "Tasks & Functions",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between a Moore FSM and a Mealy FSM in Verilog?",
            "opts": [
              "Moore outputs depend only on current state; Mealy outputs depend on both current state and current inputs",
              "Moore machines cannot have synchronous resets; Mealy machines require async resets",
              "Moore outputs depend on inputs + state; Mealy outputs depend only on state",
              "Moore FSMs can only be one-hot encoded; Mealy FSMs must use binary encoding"
            ],
            "ans": 0,
            "exp": "Moore machines are glitch-free on input transitions (one cycle latency), while Mealy machines respond in the same cycle but can propagate input glitches to outputs.",
            "topic": "FSM & RTL Architecture",
            "diff": "Basic"
          },
          {
            "q": "In `timescale 1ns / 10ps , what do 1ns and 10ps mean, and what is #2.346 rounded to?",
            "opts": [
              "1ns is the simulation stop time, 10ps is the clock period; #2.346 rounds to 2.30ns",
              "1ns is precision, 10ps is unit; #2.346 executes after 23.46ps",
              "1ns is the time unit, 10ps is precision; #2.346 truncates to 2.34ns",
              "1ns is the time unit, 10ps (0.01ns) is the time precision; #2.346 rounds to 2.35ns"
            ],
            "ans": 3,
            "exp": "Time precision determines rounding resolution: 10ps = 0.01ns means delays are rounded to 2 decimal places.",
            "topic": "Timing & Scheduling",
            "diff": "Basic"
          },
          {
            "q": "Compare $display , $write , $strobe , and $monitor .",
            "opts": [
              "$display prints at the end of simulation; $strobe prints immediately; $monitor disables printing",
              "All four print identically in the Active region except for trailing whitespace",
              "$display prints immediately with newline; $write prints immediately without newline; $strobe prints at end of current time step; $monitor prints automatically whenever any argument changes",
              "$write pauses simulation; $strobe runs only once at t=0; $monitor writes a VCD file"
            ],
            "ans": 2,
            "exp": "Only one $monitor can be active at a time (a new call replaces the previous one). $strobe and $monitor both execute in the Monitor/Postponed region.",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between $stop and $finish in a Verilog testbench?",
            "opts": [
              "$stop clears all registers to 0; $finish saves memory to disk",
              "$stop pauses simulation and enters interactive debug mode; $finish terminates the simulator and exits",
              "$stop exits the simulator immediately; $finish restarts time to 0",
              "$stop is synthesizable for FPGA debug; $finish synthesizes to power-gating logic"
            ],
            "ans": 1,
            "exp": "Use $finish in automated regression tests so the simulator exits cleanly instead of hanging at an interactive prompt.",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "What do $readmemh and $readmemb do?\n\nreg [7:0] rom [0:15];\ninitial begin\n  $readmemh(\"prog.hex\", rom);\nend",
            "opts": [
              "Load hexadecimal ($readmemh) or binary ($readmemb) data from a text file into a Verilog memory array",
              "Write simulator console logs out to hex or binary files on disk",
              "Verify parity checksums on ROM memory arrays during synthesis",
              "Convert binary numbers into hexadecimal ASCII strings inside $display"
            ],
            "ans": 0,
            "exp": "They are widely used in testbenches to preload instruction/data memories at time 0.",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between `define and parameter ?",
            "opts": [
              "`define can only hold numeric values; parameter can only hold strings",
              "`define is overridden per module instance via #(...); parameter is global across all files",
              "parameter is stripped by the preprocessor before parsing; `define survives into netlists",
              "`define is a global preprocessor text-substitution macro; parameter is a scoped, elaboration-time constant that can be overridden per module instance"
            ],
            "ans": 3,
            "exp": "Because `define has global compilation-unit scope, it can cause name collisions across files; prefer parameter / localparam for module constants.",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          },
          {
            "q": "How do you use conditional compilation directives ( `ifdef ) in Verilog?\n\n`ifdef DEBUG\n  $display(\"Debug mode enabled\");\n`else\n  $display(\"Normal mode\");\n`endif",
            "opts": [
              "To perform runtime dynamic branching inside always @(posedge clk) blocks",
              "To instruct synthesis tools which clock domain to use for flip-flops",
              "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined",
              "To delay a block until a macro changes value during simulation"
            ],
            "ans": 2,
            "exp": "Macros can be defined in source with `define DEBUG or passed from the simulator command line (e.g., +define+DEBUG ).",
            "topic": "Testbenches & Directives",
            "diff": "Basic"
          }
        ]
      },
      {
        "id": "verilog_inter",
        "title": "Set 2: Verilog HDL Intermediate Practice (51)",
        "questions": [
          {
            "q": "Find the output of the following Verilog-2001 indexed part-select code:\n\nreg [15:0] bus = 16'hABCD;\ninteger idx = 4;\ninitial begin\n  $display(\"%h %h\", bus[idx +: 4], bus[idx + 3 -: 4]);\nend",
            "opts": [
              "b c",
              "d a",
              "c c",
              "a b"
            ],
            "ans": 2,
            "exp": "bus[4 +: 4] selects 4 bits starting at bit 4 going up: bus[7:4] = 4'hC . bus[7 -: 4] selects 4 bits starting at bit 7 going down: bus[7:4] = 4'hC .",
            "topic": "Data Types & Literals",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -8'd16; // 8'b1111_0000\ninitial begin\n  $display(\"%b %b\", (a >> 2), (a >>> 2));\nend",
            "opts": [
              "11111100 00111100",
              "00111100 00111100",
              "11111100 11111100",
              "00111100 11111100"
            ],
            "ans": 3,
            "exp": "Logical right shift ( >> ) always shifts in 0 s. Arithmetic right shift ( >>> ) sign-extends the MSB ( 1 ) when the operand is declared signed .",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [7:0] a = 8'b1111_0000; // unsigned!\ninitial begin\n  $display(\"%b\", (a >>> 2));\nend",
            "opts": [
              "00111100",
              "11111100",
              "xx111100",
              "11110000"
            ],
            "ans": 0,
            "exp": "Arithmetic right shift ( >>> ) ONLY sign-extends if the left operand is signed . For an unsigned operand, >>> behaves identically to logical shift >> .",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg signed [3:0] a = -4'sd2; // 4'b1110\nreg        [3:0] b =  4'd1;  // 4'b0001\ninitial begin\n  if (a < b)\n    $display(\"LESS\");\n  else\n    $display(\"GREATER_OR_EQ\");\nend",
            "opts": [
              "LESS",
              "GREATER_OR_EQ",
              "Compile error due to mixing signed and unsigned operands",
              "Evaluates to x and takes the default branch"
            ],
            "ans": 1,
            "exp": "In Verilog, if ANY operand in a relational or arithmetic expression is unsigned ( b ), the ENTIRE expression is evaluated as unsigned! Thus 4'b1110 (14) is NOT less than 4'b0001 (1).",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg signed [3:0] a = -4'sd1; // 4'b1111\nreg signed [7:0] b;\ninitial begin\n  b = {a};\n  $display(\"%0d\", b);\nend",
            "opts": [
              "-1",
              "255",
              "15",
              "-15"
            ],
            "ans": 2,
            "exp": "A concatenation {...} is ALWAYS unsigned in Verilog, regardless of whether its operands are signed! So {a} is unsigned 4'b1111 , which zero-extends to 8'd15 .",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'd15;\nreg [3:0] b = 4'd1;\nreg [4:0] sum1, sum2;\ninitial begin\n  sum1 = a + b;\n  sum2 = (a + b) >> 1;\n  $display(\"%0d %0d\", sum1, sum2);\nend",
            "opts": [
              "0 0",
              "16 0",
              "0 8",
              "16 8"
            ],
            "ans": 3,
            "exp": "In both assignments, the 5-bit LHS widens the context of a + b to 5 bits before addition ( 15 + 1 = 16 = 5'b10000 ). Then sum2 = 5'b10000 >> 1 = 8 .",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg sel = 1'bx;\nreg [3:0] y;\ninitial begin\n  y = sel ? 4'b1010 : 4'b1100;\n  $display(\"%b\", y);\nend",
            "opts": [
              "1xx0",
              "xxxx",
              "1010",
              "1100"
            ],
            "ans": 0,
            "exp": "When the condition of the ternary operator ( ?: ) is x or z , Verilog combines both branches bit-by-bit: matching bits pass through (bits 3 and 0), while differing bits become x (bits 2 and 1).",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -7;\nreg signed [7:0] b =  2;\ninitial begin\n  $display(\"%0d %0d\", a / b, a % b);\nend",
            "opts": [
              "-4 1",
              "-3 -1",
              "-3 1",
              "-4 -1"
            ],
            "ans": 1,
            "exp": "Integer division in Verilog truncates toward zero ( -7 / 2 = -3 ), and the modulus operator ( % ) takes the sign of the first operand ( -7 % 2 = -1 ).",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\nreg [3:0] b = 4'b1000;\ninitial begin\n  if (a & b == 4'b1000)\n    $display(\"TRUE\");\n  else\n    $display(\"FALSE\");\nend",
            "opts": [
              "TRUE",
              "Compile error: bitwise AND cannot precede comparison",
              "FALSE",
              "Evaluates to x, so neither branch executes"
            ],
            "ans": 2,
            "exp": "Because == binds tighter than & , this evaluates as a & (b == 4'b1000) = 4'b1010 & 1'b1 = 4'b0000 (false)!",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "What does $signed(u) do to an unsigned vector reg [7:0] u; ?",
            "opts": [
              "Negates the value of u using two's complement arithmetic",
              "Sign-extends u from 8 bits to 32 bits automatically",
              "Converts all x and z bits in u into 0 before returning",
              "Reinterprets the exact bit pattern of u as a signed 8-bit value without changing any bits"
            ],
            "ans": 3,
            "exp": "$signed() and $unsigned() change the signedness interpretation of an expression without altering its underlying bits.",
            "topic": "Operators & Expressions",
            "diff": "Intermediate"
          },
          {
            "q": "In assign #5 y = a & b; , what happens if a pulses from 0 -> 1 -> 0 for only 3 time units (while b = 1 )?",
            "opts": [
              "y pulses 0 -> 1 -> 0 for 3 units starting at time +5 (transport delay)",
              "y permanently latches at 1 and never returns to 0",
              "y immediately transitions to 1'bx due to setup violation",
              "y remains 0 (the 3-unit pulse is filtered out by inertial delay)"
            ],
            "ans": 3,
            "exp": "Continuous assignment delays use inertial delay semantics: any input pulse shorter than the propagation delay ( #5 ) is suppressed and does not appear at the output.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Intermediate"
          },
          {
            "q": "What do the three delay numbers in buf #(2, 3, 4) b1 (y, a); represent?",
            "opts": [
              "Rise delay = 2, Fall delay = 3, Turn-off (to z) delay = 4",
              "Minimum = 2, Typical = 3, Maximum = 4",
              "Setup = 2, Hold = 3, Clock-to-Q = 4",
              "Input A delay = 2, Input B delay = 3, Output Y delay = 4"
            ],
            "ans": 0,
            "exp": "In 3-delay format #(t_rise, t_fall, t_turnoff) , the three values specify transitions to 1 , to 0 , and to z respectively.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when a single wire is driven by two assign statements: assign w = 1'b1; and assign w = 1'b0; ?",
            "opts": [
              "The last assign statement in source order wins, so w equals 1'b0",
              "Compile error because a wire can only be driven by one assign",
              "w retains 1'b1 because logic 1 always dominates logic 0 on a wire",
              "w resolves to 1'bx due to equal-strength (strong1 vs strong0) contention"
            ],
            "ans": 3,
            "exp": "Both continuous assignments default to strong drive strength; opposing equal strengths on a wire resolve to x .",
            "topic": "Dataflow & Gate-Level",
            "diff": "Intermediate"
          },
          {
            "q": "In wire #5 y = a & b; vs wire y; assign #5 y = a & b; , is there any difference in delay behavior?",
            "opts": [
              "No — they have identical simulation behavior in every case",
              "wire #5 only applies at time 0; assign #5 delays continuously",
              "Yes: in wire #5 y = a & b;, the #5 is a net delay on y (affecting ALL drivers), whereas assign #5 only delays that assignment",
              "wire #5 uses transport delay; assign #5 uses inertial delay"
            ],
            "ans": 2,
            "exp": "Net declaration delays apply to the net itself whenever any driver updates it; continuous assignment delays apply only to that specific assign statement.",
            "topic": "Dataflow & Gate-Level",
            "diff": "Intermediate"
          },
          {
            "q": "How many flip-flops are inferred by the two always blocks below (Block 1 vs Block 2)?\n\n// Block 1 (Non-blocking)\nalways @(posedge clk) begin\n  q1 <= d;\n  q2 <= q1;\nend\n\n// Block 2 (Blocking)\nalways @(posedge clk) begin\n  q1 = d;\n  q2 = q1;\nend",
            "opts": [
              "Block 1 infers 1 FF; Block 2 infers a 2-stage shift register (2 FFs)",
              "Block 1 infers a 2-stage shift register (2 FFs); Block 2 infers 1 FF (q1 and q2 both capture d on the same edge)",
              "Both blocks synthesize identically to a 2-stage shift register (2 FFs)",
              "Block 1 infers 2 latches; Block 2 infers 2 edge-triggered FFs"
            ],
            "ans": 1,
            "exp": "In Block 2, q1 gets d immediately and q2 gets that same new d , collapsing the pipeline stage into parallel FFs (or a single shared FF).",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you use non-blocking assignments ( <= ) in a combinational always @(*) block?\n\nalways @(*) begin\n  tmp <= a & b;\n  y   <= tmp | c;\nend",
            "opts": [
              "Simulation bug: y uses the OLD value of tmp until a second delta-cycle pass (or stays stale if tmp is missing from sensitivity)",
              "It safely infers a clean 1-cycle synchronous pipeline stage without a clock",
              "Compile error because <= is forbidden inside always @(*)",
              "Both assignments execute simultaneously, forcing y equal to tmp"
            ],
            "ans": 0,
            "exp": "In combinational logic, = updates tmp immediately so y computes using the fresh value of tmp in one pass.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is a known limitation of Verilog-2001 always @(*) regarding function calls?",
            "opts": [
              "always @(*) triggers only on clock edges whenever a function is called",
              "always @(*) refuses to compile if any function call appears in the block",
              "always @(*) doubles the width of return values from called functions",
              "Signals read inside a called function (but not passed as arguments) are NOT automatically added to the sensitivity list"
            ],
            "ans": 3,
            "exp": "always @(*) only inspects identifiers lexically inside the block (including function arguments), not module-level variables hidden inside a function body.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is wrong with the following asynchronous reset sensitivity list?\n\nalways @(posedge clk or negedge rst_n) begin\n  if (rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
            "opts": [
              "q <= 1'b0 must use blocking (=) inside an async reset branch",
              "posedge clk must appear after negedge rst_n in the sensitivity list",
              "Polarity mismatch: sensitivity triggers on negedge rst_n (active-low) but if (rst_n) checks active-high",
              "rst_n cannot be checked inside an if statement unless declared wire"
            ],
            "ans": 2,
            "exp": "The edge in the sensitivity list must match the polarity tested in the if condition ( negedge rst_n requires if (!rst_n) ).",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg a, b;\ninitial begin\n  a = 0;\n  b = 0;\n  #5 a = 1;\n  #5 b = a;\n  $display(\"@%0t: a=%b b=%b\", $time, a, b);\nend",
            "opts": [
              "@5: a=1 b=0",
              "@5: a=1 b=1",
              "@10: a=1 b=0",
              "@10: a=1 b=1"
            ],
            "ans": 3,
            "exp": "Regular delays ( #5 before the statement) delay execution sequentially: a = 1 occurs at t=5, and b = a occurs 5 units later at t=10.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you drive the SAME reg variable from two different always blocks?",
            "opts": [
              "Multi-driver error in synthesis and race condition / x-conflict in simulation",
              "Synthesis merges them into a wired-AND gate without warning",
              "The second always block cleanly overrides the first by line order",
              "Verilog automatically infers a multiplexer selecting between the two drivers"
            ],
            "ans": 0,
            "exp": "A signal must only be assigned inside a single always block; driving it from multiple always blocks violates single-driver synthesis rules.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between @(posedge sig) and wait (sig == 1'b1) ?",
            "opts": [
              "@(posedge sig) is edge-sensitive (waits for a transition to 1); wait(sig == 1'b1) is level-sensitive (proceeds immediately if sig is already 1)",
              "Both pause identically until sig changes from 0 to 1",
              "@() is level-sensitive; wait() triggers only on rising edges",
              "wait() is synthesizable inside ASIC RTL; @() is testbench-only"
            ],
            "ans": 0,
            "exp": "If sig is already 1 when the statement is reached, wait(sig) continues without blocking, whereas @(posedge sig) blocks until the next rising edge.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when you mix blocking and non-blocking assignments to the SAME variable inside one always block?",
            "opts": [
              "Nothing — synthesis automatically picks <= over =",
              "Synthesis errors and unpredictable simulation behavior",
              "It forces the block to synthesize into combinational logic",
              "Simulators convert all = into <= automatically on clocked edges"
            ],
            "ans": 1,
            "exp": "Verilog coding guidelines forbid mixing = and <= on the same variable because blocking updates happen immediately in Active while non-blocking updates are deferred to NBA.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between procedural assign / deassign and force / release ?",
            "opts": [
              "assign/deassign are used in continuous dataflow; force/release are for parameters only",
              "assign/deassign have higher priority and override force/release",
              "assign/deassign only apply to regs and are overridden by force/release; force/release apply to both nets and regs and have highest priority",
              "Both are recommended in synthesizable RTL for reset initialization"
            ],
            "ans": 2,
            "exp": "force/release is commonly used in testbenches to inject faults onto internal nets or registers, overriding normal continuous and procedural assignments until release is called.",
            "topic": "Behavioral Modeling",
            "diff": "Intermediate"
          },
          {
            "q": "What is the critical difference between case , casez , and casex in Verilog?",
            "opts": [
              "casez ignores x; casex ignores z; case ignores both x and z",
              "case is for integers only; casez is for 0/z only; casex is strictly for testbench strings",
              "casez treats only ? in the selector as don't-care; casex treats only ? in items as don't-care",
              "case matches 0/1/x/z literally; casez treats z and ? as don't-cares; casex treats x, z, and ? as don't-cares"
            ],
            "ans": 3,
            "exp": "In casez and casex , don't-care bits match ANY value in BOTH the case expression AND the case item!",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Why is casex strongly discouraged in synthesizable RTL compared to casez ?",
            "opts": [
              "casex treats an unknown 'x' on the selector expression as a don't-care, silently matching the first branch and hiding X-propagation bugs",
              "casex cannot synthesize into multiplexers and always creates latches",
              "casex uses 4× more simulation memory than casez",
              "casex treats z as an illegal fatal runtime error at time 0"
            ],
            "ans": 0,
            "exp": "If a selector bus is uninitialized ( 4'bxxxx ), casex matches the first case item instead of propagating x to default , masking real reset bugs during simulation.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg [2:0] sel = 3'b10x;\ninitial begin\n  casez (sel)\n    3'b1??: $display(\"BRANCH_1\");\n    3'b01?: $display(\"BRANCH_2\");\n    default: $display(\"DEFAULT\");\n  endcase\nend",
            "opts": [
              "BRANCH_2",
              "BRANCH_1",
              "DEFAULT",
              "Compile error because sel contains x"
            ],
            "ans": 1,
            "exp": "In casez , ? in the case item acts as a don't-care wildcard matching any bit (including x in sel[0] ). Since sel[2] == 1 , 3'b1?? matches.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "What is a 'reverse case statement' ( case (1'b1) ) used for in RTL design?\n\nalways @(*) begin\n  case (1'b1)\n    req[0]: gnt = 3'b001;\n    req[1]: gnt = 3'b010;\n    req[2]: gnt = 3'b100;\n    default: gnt = 3'b000;\n  endcase\nend",
            "opts": [
              "Reversing the MSB-to-LSB bit order of a vector without a loop",
              "Synthesizing an asynchronous active-low reset network",
              "Modeling one-hot FSMs or priority encoders cleanly and compactly",
              "Checking whether any bit in a bus equals x or z at runtime"
            ],
            "ans": 2,
            "exp": "case (1'b1) evaluates each branch expression in order and selects the first one that equals 1'b1 —making one-hot state decoding and priority arbitration very readable.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Why are // synopsys full_case parallel_case pragmas considered dangerous ('evil twins') in Verilog?",
            "opts": [
              "They slow down simulation runtime by disabling compiler optimizations",
              "They force the synthesizer to insert tri-state buffers on every output",
              "Simulators obey them while synthesis tools ignore them completely",
              "Synthesis tools obey the pragmas while simulators ignore them, creating simulation-vs-synthesis mismatches"
            ],
            "ans": 3,
            "exp": "Forcing full_case hides latches in synthesis that still exist in simulation; forcing parallel_case removes priority logic in synthesis that simulation still executes.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code (classic unsigned loop bug):\n\nreg [1:0] i;\ninteger count = 0;\ninitial begin\n  for (i = 0; i <= 3; i = i + 1) begin\n    count = count + 1;\n    if (count == 10) disable main_loop;\n  end\nend",
            "opts": [
              "Infinite loop without the guard (i wraps 0->1->2->3->0 and is ALWAYS <= 3)",
              "Executes 4 iterations and exits cleanly with count = 4",
              "Fails to compile because i is a 2-bit reg instead of an integer",
              "Executes 3 iterations (0, 1, 2) and stops before i reaches 3"
            ],
            "ans": 0,
            "exp": "A 2-bit unsigned reg [1:0] i can only hold values 0..3, so i <= 3 is ALWAYS true! Always use an integer or a wider loop counter.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "What is wrong with using #5 delays inside synthesizable RTL always blocks?",
            "opts": [
              "Synthesis tools convert #5 into 5 flip-flop delay stages",
              "Synthesis tools ignore # delays completely, which can cause pre-synthesis simulation to mask race conditions or differ from post-synthesis netlists",
              "It causes a fatal syntax error in IEEE 1364 simulators",
              "Post-synthesis timing runs #5 faster than RTL clock periods"
            ],
            "ans": 1,
            "exp": "Except for optional #1 debug delays in non-blocking assignments (which are still stripped by synthesis), functional RTL must never rely on # delays for correctness.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "What does if (a == 4'bxxxx) evaluate to when a actually IS 4'bxxxx ?",
            "opts": [
              "Evaluates to 1 (TRUE) and enters the if branch",
              "Triggers a fatal simulation halt due to unknown comparison",
              "Evaluates to 0 only when all bits of a are z instead of x",
              "Evaluates to x, which is treated as FALSE by the if statement!"
            ],
            "ans": 3,
            "exp": "Because == with any x returns x , and if (x) takes the else branch, this check NEVER succeeds! You must use === in testbenches.",
            "topic": "Control Flow & Synthesis",
            "diff": "Intermediate"
          },
          {
            "q": "Why is defparam deprecated in favor of inline #(.PARAM(val)) parameter overrides?",
            "opts": [
              "defparam can only override integer parameters, not bit widths",
              "defparam consumes FPGA routing resources at runtime",
              "defparam overrides parameters hierarchically from anywhere, creating elaboration-order ambiguities and unreadable dependencies",
              "Inline #(.PARAM(val)) overrides cannot change bit widths inside ports"
            ],
            "ans": 2,
            "exp": "Named inline parameter assignment ( fifo #(.DEPTH(16), .WIDTH(8)) u_fifo (...); ) is clean, local, and unambiguous.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "What is required for a generate for loop in Verilog-2001?\n\ngenvar i;\ngenerate\n  for (i = 0; i < N; i = i + 1) begin : gen_fa\n    full_adder u_fa (\n      .a(a[i]), .b(b[i]), .cin(c[i]),\n      .sum(sum[i]), .cout(c[i+1])\n    );\n  end\nendgenerate",
            "opts": [
              "The loop index must be an integer declared inside the always block",
              "The loop index must be declared as a genvar, and the begin...end block must have a label (e.g., gen_fa)",
              "Non-blocking assignments must be used to instantiate modules",
              "generate for blocks must be wrapped inside an initial block"
            ],
            "ans": 1,
            "exp": "The label creates unique hierarchical instance names ( gen_fa[0].u_fa , gen_fa[1].u_fa , etc.) during elaboration.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "How does an array of module instances work in Verilog?\n\ndff u_dff [7:0] (\n  .clk (clk),\n  .d   (d_bus),\n  .q   (q_bus)\n);",
            "opts": [
              "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance",
              "Compile error: Verilog requires separate named instantiations for every DFF",
              "Creates 1 shared DFF with an 8-bit wide clock input",
              "All 8 DFFs connect to bit 0 of d_bus and short q_bus together"
            ],
            "ans": 0,
            "exp": "Instance arrays automatically slice vector ports whose width equals N × port_width and broadcast scalar/matching-width ports to every instance.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "How do you compute the minimum address bit width for a parameterized memory of depth DEPTH in Verilog-2005?\n\nlocalparam ADDR_W = $clog2(DEPTH);",
            "opts": [
              "Using the $width(DEPTH) macro directive",
              "Assigning ADDR_W = DEPTH / 2 inside an initial block",
              "Using $bits(DEPTH) inside an assign statement",
              "Using the built-in constant system function $clog2(DEPTH)"
            ],
            "ans": 3,
            "exp": "$clog2() returns the ceiling of $\\log_2(N)$ at elaboration time (e.g., $clog2(256) = 8 , $clog2(10) = 4 ).",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when a 4-bit signal is connected to an 8-bit input port of a submodule?",
            "opts": [
              "It connects to the upper 4 bits [7:4] and leaves [3:0] floating at z",
              "Verilog always throws a fatal compile error for any port width mismatch",
              "The 4-bit signal connects to the lower 4 bits [3:0] and the upper 4 bits [7:4] are zero-extended (or sign-extended if signed)",
              "The submodule automatically shrinks its input port to 4 bits during elaboration"
            ],
            "ans": 2,
            "exp": "Simulators usually emit a port-width mismatch warning, and synthesis connects the LSBs while padding MSBs—always match port widths explicitly.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "What is a hierarchical name in Verilog (e.g., top.u_dut.u_ctrl.state ), and where is it legal?",
            "opts": [
              "A special port type used to flatten hierarchy during ASIC synthesis",
              "A dot-separated path traversing module instances; legal in testbenches/simulation, NOT synthesizable in RTL",
              "A dotted constant string required by `timescale directives",
              "A synthesizable global wire visible to every module without ports"
            ],
            "ans": 1,
            "exp": "Hierarchical references allow testbenches to probe internal DUT registers or perform backdoor memory loads, but RTL must communicate strictly through ports.",
            "topic": "Modules & Generate",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if two concurrent processes call the same Verilog-1995 (static) task at the same time?",
            "opts": [
              "They share the same static local variables and arguments, causing them to overwrite and corrupt each other's data",
              "Verilog automatically clones separate stack frames for every task call",
              "The second caller is stalled until the first task returns cleanly",
              "Static tasks are forbidden from executing in parallel initial blocks"
            ],
            "ans": 0,
            "exp": "By default, Verilog tasks and functions have static storage. Adding the Verilog-2001 automatic keyword allocates fresh stack storage per invocation.",
            "topic": "Tasks & Functions",
            "diff": "Intermediate"
          },
          {
            "q": "Why is the automatic keyword mandatory for a recursive function in Verilog-2001?\n\nfunction automatic integer fact(input integer n);\n  if (n <= 1)\n    fact = 1;\n  else\n    fact = n * fact(n - 1);\nendfunction",
            "opts": [
              "automatic is required so the function can contain #1 delays for recursion",
              "Without automatic, Verilog only allows 2 levels of recursion",
              "automatic makes the recursive function directly synthesizable to ROM",
              "Without automatic, recursive calls overwrite the single static copy of argument n and the return variable"
            ],
            "ans": 3,
            "exp": "function automatic creates a separate stack frame for each recursive call.",
            "topic": "Tasks & Functions",
            "diff": "Intermediate"
          },
          {
            "q": "What is a constant function in Verilog-2001, and where can it be used?",
            "opts": [
              "A function that always returns the literal integer constant 0",
              "A function marked with `define so it runs in the Preponed queue",
              "A function whose inputs are constants and that has no side effects or hierarchical references; used at elaboration time to compute parameter/width values",
              "A function allowed to modify global nets and call # delays at time 0"
            ],
            "ans": 2,
            "exp": "Before $clog2 was standardized in Verilog-2005, designers wrote a constant clogb2() function to compute bus widths inside localparam declarations.",
            "topic": "Tasks & Functions",
            "diff": "Intermediate"
          },
          {
            "q": "Are Verilog function s synthesizable?",
            "opts": [
              "No — Verilog functions are strictly testbench-only constructs like initial",
              "Only if the function uses non-blocking (<=) assignments",
              "Yes — a synthesizable function synthesizes into combinational logic",
              "They synthesize directly into edge-triggered sequential flip-flops"
            ],
            "ans": 2,
            "exp": "Each call to a synthesizable function is expanded into a separate copy of combinational gates.",
            "topic": "Tasks & Functions",
            "diff": "Intermediate"
          },
          {
            "q": "In the standard 3-always-block FSM coding style, what does each always block implement?",
            "opts": [
              "Block 1: clock divider; Block 2: async reset sync; Block 3: tri-state output",
              "All three always blocks trigger on posedge clk to form a 3-stage pipeline",
              "Block 1: testbench stimulus; Block 2: assertions; Block 3: functional coverage",
              "Block 1: sequential state register; Block 2: combinational next-state logic; Block 3: combinational or registered output logic"
            ],
            "ans": 3,
            "exp": "Separating state storage, next-state transitions, and output decoding makes FSMs clean, maintainable, and easy to optimize for timing.",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "Why is one-hot encoding often preferred over binary encoding for FSMs in FPGAs?",
            "opts": [
              "FPGAs are flip-flop rich and LUT-limited; one-hot uses more FFs but dramatically simplifies next-state and output decoding logic (higher Fmax)",
              "One-hot uses far fewer flip-flops than binary encoding for large FSMs",
              "FPGAs cannot synthesize binary state encodings in block RAM or LUTs",
              "One-hot FSMs never need reset logic or a default branch"
            ],
            "ans": 0,
            "exp": "In one-hot encoding, each state is represented by a single bit (e.g., 4'b0001, 4'b0010, 4'b0100, 4'b1000 ), reducing wide comparators to 1-bit checks.",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What is the best practice for the default branch of an FSM's next-state case (state) statement?\n\nalways @(*) begin\n  next_state = IDLE;\n  case (state)\n    IDLE: if (start) next_state = RUN;\n    RUN:  if (done)  next_state = IDLE;\n    default:         next_state = IDLE;\n  endcase\nend",
            "opts": [
              "Leave out default so synthesis treats remaining states as don't-care",
              "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
              "Set next_state = state to preserve whatever illegal state occurred",
              "Call $finish inside default so ASIC synthesis inserts a halt pin"
            ],
            "ans": 1,
            "exp": "Setting a default next_state prevents latch inference and ensures the FSM cannot lock up if a glitch puts it into an unused state encoding.",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "How do you detect a rising edge of a synchronized 1-bit signal sig in Verilog?\n\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n)\n    sig_d <= 1'b0;\n  else\n    sig_d <= sig;\nend\n\nassign sig_rise = sig & ~sig_d;",
            "opts": [
              "Compute assign sig_rise = sig ^ sig_d;",
              "Compute assign sig_rise = ~sig & sig_d;",
              "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
              "Trigger always @(posedge sig) directly without a clock"
            ],
            "ans": 2,
            "exp": "sig & ~sig_d pulses high for exactly one clock cycle when sig transitions from 0 to 1 . Falling edge is ~sig & sig_d .",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between a registered output Moore FSM and a standard combinational-output Moore FSM?",
            "opts": [
              "A registered-output Moore FSM responds zero cycles earlier than a Mealy FSM",
              "A registered-output Moore FSM uses combinational latches on its outputs",
              "A standard combinational-output Moore FSM is glitch-free even before clock-to-Q",
              "A registered output FSM computes outputs from next_state and registers them on posedge clk, eliminating output combinational delay and glitches"
            ],
            "ans": 3,
            "exp": "Registering outputs improves external setup timing (clock-to-Q only) and guarantees completely glitch-free outputs.",
            "topic": "FSM & RTL Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What are the 4 primary event queue regions in the IEEE 1364 Verilog stratified event queue?",
            "opts": [
              "Active -> Inactive (#0) -> Non-Blocking Assign (NBA) -> Monitor ($monitor/$strobe)",
              "Preponed -> Combinational -> Sequential -> Postponed",
              "Monitor -> NBA -> Inactive -> Active",
              "Blocking -> Non-blocking -> Gate -> Testbench"
            ],
            "ans": 0,
            "exp": "Within each simulation time step, Active events run first, then #0 Inactive events, then NBA updates, and finally read-only Monitor/Strobe events.",
            "topic": "Timing & Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following Verilog code:\n\nreg a;\ninitial begin\n  a = 1'b0;\n  a <= 1'b1;\n  $display(\"1: %b\", a);\n  #0 $display(\"2: %b\", a);\n  $strobe (\"3: %b\", a);\nend",
            "opts": [
              "1: 0, 2: 1, 3: 1",
              "1: 0, 2: 0, 3: 1",
              "1: 1, 2: 1, 3: 1",
              "1: 0, 2: 0, 3: 0"
            ],
            "ans": 1,
            "exp": "$display(\"1\") runs in Active ( a=0 ); #0 $display(\"2\") runs in Inactive BEFORE NBA updates (still a=0 ); $strobe(\"3\") runs in Monitor AFTER NBA updates ( a=1 ).",
            "topic": "Timing & Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "Why is using #0 delays to 'fix' simulation race conditions considered bad practice?",
            "opts": [
              "#0 doubles the minimum simulation time precision cleanly",
              "Synthesis tools convert #0 into physical buffer cells on silicon",
              "When multiple blocks use #0, their execution order in the Inactive queue is still non-deterministic and simulator-dependent",
              "#0 moves statements into the Postponed monitor region safely"
            ],
            "ans": 2,
            "exp": "Proper use of non-blocking assignments ( <= ) in sequential logic eliminates races deterministically without #0 hacks.",
            "topic": "Timing & Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "Why does the code below have a Verilog simulation race condition?\n\nalways @(posedge clk) a = b;\nalways @(posedge clk) b = a;",
            "opts": [
              "Using always @(posedge clk) instead of level-sensitive latches causes a race",
              "Blocking (=) inside two separate always blocks swaps a and b cleanly every time",
              "Non-blocking assignments (<=) would make the race worse across blocks",
              "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order"
            ],
            "ans": 3,
            "exp": "Depending on which always block runs first, both a and b end up holding either the old value of a or the old value of b . Changing = to <= fixes the race.",
            "topic": "Timing & Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between $test$plusargs and $value$plusargs in Verilog testbenches?\n\ninitial begin\n  if ($test$plusargs(\"VERBOSE\"))\n    $display(\"Verbose logging ON\");\n  if ($value$plusargs(\"SEED=%d\", seed))\n    $display(\"Using seed = %0d\", seed);\nend",
            "opts": [
              "$test$plusargs parses numeric values; $value$plusargs prints formatted logs to console",
              "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable",
              "Both are synthesizable system tasks for reading configuration pins",
              "$test$plusargs reads from a file; $value$plusargs reads from environment variables"
            ],
            "ans": 1,
            "exp": "Plusargs let you change testbench behavior (like test name, seed, or verbosity) from the simulation command line without recompiling the RTL or testbench.",
            "topic": "Testbenches & Directives",
            "diff": "Intermediate"
          }
        ]
      },
      {
        "id": "verilog_adv",
        "title": "Set 3: Verilog HDL Advanced Concepts (10)",
        "questions": [
          {
            "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'd15;\nreg [3:0] b = 4'd1;\ninitial begin\n  $display(\"%0d\", (a + b));\n  $display(\"%0d\", (a + b) + 5'd0);\nend",
            "opts": [
              "16 then 16",
              "0 then 0",
              "16 then 0",
              "0 then 16"
            ],
            "ans": 3,
            "exp": "Inside $display , (a + b) is self-determined with max operand width = 4 bits, so 15 + 1 wraps to 0 . Adding 5'd0 forces 5-bit evaluation, producing 16 .",
            "topic": "Operators & Expressions",
            "diff": "Advanced"
          },
          {
            "q": "Find the output of the following Verilog code (intra-assignment delay vs regular delay):\n\nreg a, b;\ninitial begin\n  a = 1;\n  b = 0;\n  a <= #5 0;\n  b <= #5 a;\n  #10 $display(\"a=%b b=%b\", a, b);\nend",
            "opts": [
              "a=0 b=0",
              "a=1 b=0",
              "a=0 b=1",
              "a=x b=x"
            ],
            "ans": 2,
            "exp": "With intra-assignment non-blocking delays, both RHS expressions are evaluated at t=0 ( 0 and a=1 ), and both updates are scheduled for t=5. Thus b receives 1 .",
            "topic": "Behavioral Modeling",
            "diff": "Advanced"
          },
          {
            "q": "Find the output of the following Verilog code (intra-assignment blocking delay):\n\nreg a, b;\ninitial begin\n  a = 1;\n  b = 0;\n  a = #5 0;\n  b = #5 a;\n  $display(\"@%0t: a=%b b=%b\", $time, a, b);\nend",
            "opts": [
              "@5: a=0 b=1",
              "@10: a=0 b=0",
              "@10: a=0 b=1",
              "@0: a=1 b=0"
            ],
            "ans": 1,
            "exp": "Blocking intra-assignment delay evaluates the RHS at t=0, suspends the process for 5 units, updates a = 0 at t=5, and ONLY THEN executes b = #5 a (reading a = 0 at t=5 and updating b at t=10).",
            "topic": "Behavioral Modeling",
            "diff": "Advanced"
          },
          {
            "q": "What is a reset synchronizer (asynchronous assert, synchronous de-assert), and why is it used?\n\nalways @(posedge clk or negedge async_rst_n) begin\n  if (!async_rst_n) begin\n    rst_sync1 <= 1'b0;\n    rst_sync2 <= 1'b0;\n  end else begin\n    rst_sync1 <= 1'b1;\n    rst_sync2 <= rst_sync1;\n  end\nend",
            "opts": [
              "It asserts reset immediately without needing a clock, but synchronizes reset release to posedge clk to prevent recovery/removal metastability",
              "It removes the need for any clock signal inside sequential flip-flops",
              "It asserts reset synchronously on posedge clk and releases it asynchronously",
              "It divides the input clock frequency by 2 before driving async_rst_n"
            ],
            "ans": 0,
            "exp": "If an asynchronous reset de-asserts right near a clock edge, different flip-flops can exit reset on different cycles or go metastable. Synchronizing the release fixes this.",
            "topic": "FSM & RTL Architecture",
            "diff": "Advanced"
          },
          {
            "q": "How do you safely transfer a single-bit control signal from clock domain clk_a to an asynchronous clock domain clk_b ?\n\nalways @(posedge clk_b or negedge rst_n) begin\n  if (!rst_n) begin\n    sync_ff1 <= 1'b0;\n    sync_ff2 <= 1'b0;\n  end else begin\n    sync_ff1 <= sig_a;\n    sync_ff2 <= sync_ff1;\n  end\nend",
            "opts": [
              "Connect sig_a directly to clk_b logic using an inverter chain",
              "Use a single negative-edge flip-flop clocked by clk_a",
              "Sample sig_a inside an always @(*) latch enabled by clk_a & clk_b",
              "Pass the registered signal through a 2-flip-flop synchronizer clocked by clk_b"
            ],
            "ans": 3,
            "exp": "The first FF resolves potential metastability over one full clk_b period before the second FF samples a clean logic level. The source signal sig_a must be registered (glitch-free) and held long enough to be captured.",
            "topic": "FSM & RTL Architecture",
            "diff": "Advanced"
          },
          {
            "q": "Why can you NOT use a simple 2-FF synchronizer on each bit of a multi-bit binary counter crossing clock domains?",
            "opts": [
              "2-FF synchronizers only operate on 1-bit wire signals, never reg buses",
              "Binary counters must be serialized into UART frames before crossing domains",
              "Multiple bits can change simultaneously (e.g., 0111 -> 1000), and routing skew can cause the destination clock to sample a mix of old and new bits (corrupted value)",
              "A 2-FF synchronizer automatically multiplies a binary bus by 2"
            ],
            "ans": 2,
            "exp": "For multi-bit counters/pointers (like async FIFO pointers), convert binary to Gray code first so only 1 bit changes per step, then synchronize and convert back.",
            "topic": "FSM & RTL Architecture",
            "diff": "Advanced"
          },
          {
            "q": "In an asynchronous FIFO of depth $2^N$, why are read and write pointers made $(N+1)$ bits wide?",
            "opts": [
              "The extra bit stores parity for error detection in block RAM",
              "The extra MSB distinguishes full from empty when the lower N address bits are equal",
              "Because Gray code always doubles the total number of address lines needed",
              "The extra bit acts as a valid flag inside each individual FIFO entry"
            ],
            "ans": 1,
            "exp": "When wr_ptr == rd_ptr (all bits match), the FIFO is empty. When the MSB differs (or top 2 bits differ in Gray code) and lower bits match, the FIFO is full.",
            "topic": "FSM & RTL Architecture",
            "diff": "Advanced"
          },
          {
            "q": "What is the purpose of a specify ... endspecify block in Verilog?\n\nspecify\n  (a => y) = 2.5;\n  $setup(d, posedge clk, 1.2);\n  $hold(posedge clk, d, 0.5);\nendspecify",
            "opts": [
              "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
              "To specify multi-cycle functional reset sequences for RTL synthesis",
              "To map hierarchical testbench names to external C/DPI libraries",
              "To constrain random values generated inside ASIC power-up blocks"
            ],
            "ans": 0,
            "exp": "Standard cell libraries use specify blocks for gate-level timing simulation with back-annotated SDF delays.",
            "topic": "Timing & Scheduling",
            "diff": "Advanced"
          },
          {
            "q": "In a specify block, what is the difference between a parallel connection ( => ) and a full connection ( *> )?",
            "opts": [
              "=> specifies hold time; *> specifies setup time",
              "=> is for combinational cells; *> is strictly for sequential latches",
              "=> connects every input to every output; *> connects matching bits 1-to-1",
              "=> connects matching bit-to-bit paths (same width vectors); *> connects every input bit to every output bit"
            ],
            "ans": 3,
            "exp": "(a => y) creates 1-to-1 parallel paths ( a[0]->y[0] , etc.), whereas (a *> y) creates all-to-all paths even when widths differ.",
            "topic": "Timing & Scheduling",
            "diff": "Advanced"
          },
          {
            "q": "What is a User-Defined Primitive (UDP) in Verilog, and what is its main output restriction?",
            "opts": [
              "A high-level OOP testbench class introduced in Verilog-2001; it cannot model latches",
              "A preprocessor macro block; it can drive up to 32-bit vector outputs",
              "A truth-table-based custom combinational or sequential primitive; it can have ONLY ONE scalar (1-bit) output",
              "A synthesis constraint directive; it forbids combinational truth tables"
            ],
            "ans": 2,
            "exp": "UDPs ( primitive ... endprimitive ) model custom gate-level cells using compact state tables, with a single 1-bit output listed first.",
            "topic": "Timing & Scheduling",
            "diff": "Advanced"
          }
        ]
      }
    ]
  },
  "systemverilog": {
    "title": "SystemVerilog (IEEE 1800)",
    "topics": [
      {
        "id": "sv_all",
        "title": "All SystemVerilog Questions (125 Progressive Bank)",
        "questions": [
          {
            "q": "Which statement best explains when you must use wire instead of logic in SystemVerilog?",
            "opts": [
              "When a signal needs 4-state x/z values instead of 2-state 0/1",
              "Whenever a signal is assigned inside an always_ff block",
              "When declaring a multi-dimensional packed bus in an interface",
              "When a signal is driven by multiple structural drivers"
            ],
            "ans": 3,
            "exp": "logic is a 4-state variable type that allows only a single driver (procedural or continuous). When a net has multiple structural drivers (such as a bidirectional tristate bus), a net type like wire or tri is required for driver resolution.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbyte b = 127;\ninitial begin\n  b = b + 1;\n  $display(\"%0d\", b);\nend",
            "opts": [
              "-128",
              "128",
              "0",
              "255"
            ],
            "ans": 0,
            "exp": "byte is an 8-bit signed 2-state integer with range -128 to +127. Adding 1 to 127 ( 8'h7F ) wraps around in two's complement to 8'h80 , which is -128.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "What are the default initial values for uninitialized variables of types logic , bit , string , and a class handle respectively?",
            "opts": [
              "0, 0, \"0\", void",
              "x, 0, \"\", null",
              "z, x, null, 0",
              "x, x, null, null"
            ],
            "ans": 1,
            "exp": "4-state integral types default to 'x , 2-state integral types default to '0 , string defaults to the empty string \"\" , and class handles default to null .",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nlogic [3:0] a = 4'b10xz;\nbit   [3:0] b;\ninitial begin\n  b = a;\n  $display(\"%b\", b);\nend",
            "opts": [
              "10xz",
              "1011",
              "1000",
              "0000"
            ],
            "ans": 2,
            "exp": "When converting a 4-state value to a 2-state type ( bit ), every x and z bit is automatically converted to 0 .",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nlogic [15:0] a;\ninitial begin\n  a = '1;\n  $display(\"%h\", a);\nend",
            "opts": [
              "0001",
              "000f",
              "xxxx",
              "ffff"
            ],
            "ans": 3,
            "exp": "The unbased unsized fill literal '1 fills all bits of the target vector with 1 , yielding 16'hffff .",
            "topic": "Literals & Operators",
            "diff": "Basic"
          },
          {
            "q": "What is the key difference between int and integer in SystemVerilog?",
            "opts": [
              "int is 2-state and integer is 4-state",
              "int is 64-bit unsigned; integer is 32-bit unsigned",
              "int is only allowed in testbenches; integer is strictly 2-state",
              "int defaults to x at time 0; integer defaults to 0"
            ],
            "ans": 0,
            "exp": "Both are 32-bit signed types, but int is 2-state (0/1, defaults to 0) whereas integer is 4-state (0/1/x/z, defaults to x).",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint a, b;\ninitial begin\n  a = 3.5;\n  b = -1.5;\n  $display(\"%0d %0d\", a, b);\nend",
            "opts": [
              "3 -1",
              "4 -2",
              "3 -2",
              "4 -1"
            ],
            "ans": 1,
            "exp": "Converting real to an integer rounds to the nearest integer rather than truncating, with ties ( .5 ) rounded away from zero.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbit [0:0] a = 1;\nbit [7:0] b;\ninitial begin\n  $display(\"%0d\", a + a);\n  b = a + a;\n  $display(\"%0d\", b);\nend",
            "opts": [
              "2 then 2",
              "0 then 0",
              "0 then 2",
              "2 then 0"
            ],
            "ans": 2,
            "exp": "In $display(\"%0d\", a + a) , a + a is self-determined and evaluated at 1-bit width, overflowing 1 + 1 to 0 . In b = a + a , the 8-bit LHS expands the context width to 8 bits, producing 2 .",
            "topic": "Literals & Operators",
            "diff": "Basic"
          },
          {
            "q": "Which system function returns 1 if any bit of an expression is X or Z ?",
            "opts": [
              "$onehot()",
              "$isx()",
              "$countones()",
              "$isunknown()"
            ],
            "ans": 3,
            "exp": "$isunknown(expr) returns 1'b1 if any bit in expr is x or z , and 1'b0 otherwise.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "What is the key difference between wire w = a & b; and logic v = a & b; ?",
            "opts": [
              "wire w = a & b is a continuous assignment; logic v = a & b is a one-time initialization",
              "wire initializes only at time 0; logic continuously tracks a & b",
              "Both behave identically as continuous assignments",
              "logic v = a & b creates a compile error in SystemVerilog"
            ],
            "ans": 0,
            "exp": "An assignment in a net declaration creates an implicit continuous assignment that updates whenever a or b changes. An assignment in a variable declaration only initializes v once before time-0 procedures start.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "In the declaration below, how are the packed and unpacked dimensions organized?\n\nbit [3:0][7:0] arr [5];",
            "opts": [
              "An unpacked array of 5 elements, each being 4 packed 8-bit bytes",
              "A 5-bit packed vector of 4 × 8 unpacked matrices",
              "5 unpacked integers, each zero-padded to 32 bits",
              "4 unpacked elements of 5 × 8 bit slices"
            ],
            "ans": 0,
            "exp": "Dimensions before the identifier ( [3:0][7:0] ) are packed (contiguous 32-bit vector of four 8-bit bytes); dimensions after the identifier ( [5] ) are unpacked (5 elements indexed 0 to 4 ).",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbit [3:0][7:0] pkt = 32'hCAFE_BEEF;\ninitial begin\n  $display(\"%h %b\", pkt[2], pkt[0][0]);\nend",
            "opts": [
              "be 0",
              "fe 1",
              "ca 1",
              "ef 0"
            ],
            "ans": 1,
            "exp": "Byte 3 is CA , byte 2 is FE , byte 1 is BE , and byte 0 is EF ( 8'b1110_1111 ). Thus pkt[2] is fe and pkt[0][0] (LSB of EF ) is 1 .",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "What happens when you read an out-of-bounds element from an unpacked int array versus an unpacked logic [7:0] array?",
            "opts": [
              "Both throw a fatal out-of-bounds runtime exception",
              "Returns -1 for int and 8'hzz for logic [7:0]",
              "Returns 0 for int and 8'hxx for logic [7:0]",
              "Wraps modulo the array size and reads index 0"
            ],
            "ans": 2,
            "exp": "Reading an invalid or out-of-bounds index from any unpacked array returns the default initial value of the element's data type ( '0 for 2-state, 'x for 4-state).",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint d[];\ninitial begin\n  d = new[3]('{10, 20, 30});\n  d = new[5](d);\n  $display(\"%0d %0d %0d\", d.size(), d[2], d[4]);\nend",
            "opts": [
              "5 0 0",
              "3 30 0",
              "5 30 x",
              "5 30 0"
            ],
            "ans": 3,
            "exp": "new[5](d) resizes the dynamic array to 5 elements, preserves the first 3 existing elements (10, 20, 30), and pads the new elements (indices 3 and 4) with the default value 0 .",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint q[$] = {1, 2, 3};\ninitial begin\n  q.push_front(0);\n  q.push_back(4);\n  void'(q.pop_front());\n  $display(\"%0d %0d\", q[0], q[$]);\nend",
            "opts": [
              "1 4",
              "0 4",
              "1 3",
              "0 3"
            ],
            "ans": 0,
            "exp": "After push_front(0) : {0,1,2,3} . After push_back(4) : {0,1,2,3,4} . After pop_front() : {1,2,3,4} , so q[0] == 1 and q[$] == 4 .",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Why is an associative array preferred over a dynamic array when modeling a 32-bit addressable sparse memory?",
            "opts": [
              "Associative arrays support hardware synthesis while dynamic arrays do not",
              "Associative arrays allocate memory only for indices that are actually written",
              "Associative arrays have faster random arithmetic indexing than static packed buses",
              "Dynamic arrays cannot store integer values wider than 8 bits"
            ],
            "ans": 1,
            "exp": "A dynamic array allocates contiguous storage for the entire range, whereas an associative array uses a sparse structure (hash/tree) and allocates memory only for accessed addresses.",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint aa[int] = '{10:1, 20:2};\ninitial begin\n  $display(\"%0d %0d\", aa.exists(10), aa.exists(15));\nend",
            "opts": [
              "1 x",
              "10 0",
              "1 0",
              "1 1"
            ],
            "ans": 2,
            "exp": "exists(key) returns 1 if an entry exists for that key and 0 otherwise, without allocating a new entry.",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "What is the correct foreach syntax to iterate over both dimensions of int md[2][3]; in a single loop?",
            "opts": [
              "foreach (md[i][j])",
              "for (i, j : md)",
              "foreach (md; i; j)",
              "foreach (md[i, j])"
            ],
            "ans": 3,
            "exp": "In SystemVerilog, multi-dimensional foreach loop variables are comma-separated inside a single pair of brackets: foreach (md[i, j]) .",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "What return type do array locator methods like find() , find_index() , min() , and unique() always return?",
            "opts": [
              "A queue",
              "A fixed-size unpacked array",
              "A single scalar boolean bit (1 or 0)",
              "An associative array keyed by string"
            ],
            "ans": 0,
            "exp": "Array locator methods always return a queue (of elements or int indices) so they can cleanly return an empty queue {} when no elements match.",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nstring s = \"hello\\0world\";\ninitial begin\n  $display(\"%s %0d\", s, s.len());\nend",
            "opts": [
              "hello 5",
              "helloworld 10",
              "hello\\0world 11",
              "world 5"
            ],
            "ans": 1,
            "exp": "Unlike C, SystemVerilog string variables cannot contain the null character \\0 ; all \\0 characters in a string literal are stripped when assigned to a string .",
            "topic": "Strings & Enums",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nstring s1 = \"abc\", s2 = \"abc\";\ninitial begin\n  $display(\"%0d %0d\", (s1 == s2), s1.compare(s2));\nend",
            "opts": [
              "1 1",
              "0 0",
              "0 1",
              "1 0"
            ],
            "ans": 3,
            "exp": "== returns 1 for equal strings, whereas compare() follows C's strcmp() convention and returns 0 when strings are equal.",
            "topic": "Strings & Enums",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\ntypedef enum {A, B, C} abc_e;\nabc_e e = C;\ninitial begin\n  e = e.next();\n  $display(\"%s %0d\", e.name(), e);\nend",
            "opts": [
              "A 0",
              "C 2",
              "B 1",
              "Runtime error: cannot advance past last enum member"
            ],
            "ans": 0,
            "exp": "next() wraps around from the last enumeration member ( C ) back to the first member ( A , value 0 ).",
            "topic": "Strings & Enums",
            "diff": "Basic"
          },
          {
            "q": "Given the declarations below, which assignment is ILLEGAL?\n\ntypedef enum {RED, GREEN, BLUE} color_e;\ncolor_e c;\nint i = 5;\n\n// Options:\n// A) i = c;\n// B) c = c + 1;\n// C) c = color_e'(i);\n// D) void'($cast(c, 2));",
            "opts": [
              "i = c;",
              "c = c + 1;",
              "c = color_e'(i);",
              "void'($cast(c, 2));"
            ],
            "ans": 1,
            "exp": "Enumerated types are strongly typed: an enum auto-casts to an integral type in expressions, but assigning an integral expression back to an enum requires an explicit static cast or $cast .",
            "topic": "Strings & Enums",
            "diff": "Basic"
          },
          {
            "q": "Why is always_comb preferred over always @(*) for combinational RTL modeling?",
            "opts": [
              "always_comb infers sequential flip-flops when an else branch is omitted",
              "always_comb suppresses x-propagation and converts all variables to 2-state",
              "always_comb executes once at time 0 and includes signals read inside called functions",
              "always_comb allows multiple procedural blocks to drive the same variable safely"
            ],
            "ans": 2,
            "exp": "always_comb automatically executes at time 0 after initializations, adds signals read inside called functions to its sensitivity list, and enforces single-driver checks.",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "What does the unique case modifier check at simulation time?",
            "opts": [
              "That the case selector is strictly 1-bit wide",
              "That every branch uses non-blocking (<=) assignments",
              "That all case items share identical hardware delay",
              "That exactly one case item matches (no overlap and no missing match)"
            ],
            "ans": 3,
            "exp": "unique case issues a runtime warning if more than one case item matches or if no case item matches (when no default is present).",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "Why should you prefer const ref when passing a large read-only array into a function?",
            "opts": [
              "It avoids copying the entire array onto the stack while preventing accidental modification",
              "const ref automatically makes the array directly synthesizable to dual-port RAM",
              "const ref clones a 2-state local copy of the array in C memory",
              "const ref requires the subroutine to consume at least 1 clock cycle"
            ],
            "ans": 0,
            "exp": "ref passes a reference instead of copying the array by value, and const makes the compiler flag any accidental write to the array inside the function.",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "Find the output when cnt() is called three times in a row:\n\nfunction int cnt();\n  static int x = 0;\n  x++;\n  return x;\nendfunction\n\ninitial begin\n  $display(\"%0d %0d %0d\", cnt(), cnt(), cnt());\nend",
            "opts": [
              "1 1 1",
              "1 2 3",
              "0 1 2",
              "Compile error: static variables are illegal inside functions"
            ],
            "ans": 1,
            "exp": "Because x is static , it is initialized once before time 0 and retains its value across successive calls to cnt() .",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "Why is a void function preferred over a task for a debug print routine that consumes zero time?",
            "opts": [
              "A task cannot accept class handles or string arguments",
              "A void function automatically synthesizes into edge-triggered logic",
              "A void function can be called from both functions and tasks",
              "A void function executes concurrently in a separate Reactive thread"
            ],
            "ans": 2,
            "exp": "Tasks cannot be called directly from functions (such as pre_randomize or post_randomize ), whereas a void function can be called anywhere.",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "What is the role of a modport inside a SystemVerilog interface ?",
            "opts": [
              "To allocate dynamic queues of transactions across clock cycles",
              "To serialize parallel bus wires into a single differential pair",
              "To override module parameters at runtime during simulation",
              "To group a subset of interface signals and define their directions for a connected block"
            ],
            "ans": 3,
            "exp": "Modports provide directional views (e.g., DUT , TB , MONITOR ) of an interface so the compiler can enforce input/output direction checks.",
            "topic": "Interfaces & Clocking",
            "diff": "Basic"
          },
          {
            "q": "Which restriction applies to a final block in SystemVerilog?",
            "opts": [
              "It cannot consume simulation time or schedule events",
              "It executes only at time 0 before any initial block begins",
              "It can only appear inside SystemVerilog program blocks, never modules",
              "It runs automatically on every negative clock edge throughout simulation"
            ],
            "ans": 0,
            "exp": "final blocks execute like functions in zero time right before simulation exits; delays, event controls, and nonblocking assignments are illegal inside them.",
            "topic": "Interfaces & Clocking",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\npackage P;\n  int x = 10;\nendpackage\n\nmodule M;\n  import P::*;\n  int x = 20;\n  initial begin\n    $display(\"%0d %0d\", x, P::x);\n  end\nendmodule",
            "opts": [
              "10 10",
              "Compile error: name collision between P::x and M.x",
              "20 10",
              "20 20"
            ],
            "ans": 2,
            "exp": "A wildcard import ( import P::*; ) only imports symbols that are not locally declared. The local x (20) shadows P::x , while explicit P::x accesses 10.",
            "topic": "Packages & Scope",
            "diff": "Basic"
          },
          {
            "q": "In the SystemVerilog stratified event scheduler, what is the correct execution order of the main simulation regions within one time slot?",
            "opts": [
              "Active -> Observed -> NBA -> Reactive -> Postponed -> Preponed",
              "Preponed -> Active -> Inactive -> NBA -> Observed -> Reactive -> Postponed",
              "Preponed -> Reactive -> NBA -> Active -> Inactive -> Postponed",
              "Observed -> Active -> Inactive -> Preponed -> NBA -> Postponed"
            ],
            "ans": 1,
            "exp": "Design code runs in Active/Inactive/NBA, concurrent assertions evaluate in Observed, testbench/program code runs in Reactive, and read-only monitors run in Postponed.",
            "topic": "Event Scheduling",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint a = 1;\ninitial begin\n  a <= 2;\n  $display(\"D:%0d\", a);\n  $strobe (\"S:%0d\", a);\nend",
            "opts": [
              "D:1 S:2",
              "D:2 S:2",
              "D:1 S:1",
              "D:2 S:1"
            ],
            "ans": 0,
            "exp": "$display executes immediately in the Active region before the nonblocking update ( a <= 2 ) occurs in the NBA region, whereas $strobe executes in the Postponed region after all updates settle.",
            "topic": "Event Scheduling",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nlogic a;\ninitial begin\n  a <= 0;\n  a <= 1;\n  #1 $display(\"%0b\", a);\nend",
            "opts": [
              "0",
              "x",
              "Non-deterministic simulator race between 0 and 1",
              "1"
            ],
            "ans": 3,
            "exp": "Nonblocking assignments in the same begin...end block are guaranteed to update in FIFO execution order in the NBA region, so a becomes 0 then 1 .",
            "topic": "Event Scheduling",
            "diff": "Basic"
          },
          {
            "q": "What happens when you run the following SystemVerilog code?\n\nclass Pkt;\n  int id;\nendclass\n\ninitial begin\n  Pkt p;\n  p.id = 5;\n  $display(\"%0d\", p.id);\nend",
            "opts": [
              "Prints 5",
              "Prints 0 (auto-allocated)",
              "Null handle dereference runtime error",
              "Prints x"
            ],
            "ans": 2,
            "exp": "Class handle p is initialized to null . Accessing p.id before constructing an object with p = new(); causes a null-object dereference runtime error.",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nclass C;\n  static int cnt = 0;\n  int id;\n  function new();\n    id = cnt++;\n  endfunction\nendclass\n\ninitial begin\n  C a = new(), b = new();\n  $display(\"%0d %0d %0d\", a.id, b.id, C::cnt);\nend",
            "opts": [
              "0 0 0",
              "0 1 2",
              "0 0 2",
              "1 2 2"
            ],
            "ans": 1,
            "exp": "cnt is shared across all instances of C . First new() sets a.id = 0 ( cnt becomes 1); second sets b.id = 1 ( cnt becomes 2).",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the default storage lifetime of local variables declared inside a class method, and what is the default visibility of class members?",
            "opts": [
              "automatic lifetime; public visibility",
              "static lifetime; private visibility",
              "static lifetime; protected visibility",
              "automatic lifetime; local visibility"
            ],
            "ans": 0,
            "exp": "Class methods always default to automatic lifetime, and all class properties/methods are public unless explicitly marked local or protected .",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between local and protected class members?",
            "opts": [
              "local is only for static methods; protected is only for constraints",
              "protected hides members even from subclasses; local exposes them to subclasses",
              "local makes a property constant; protected allows external module ports to write it",
              "local is accessible only inside the same class; protected is accessible in the same class and derived subclasses"
            ],
            "ans": 3,
            "exp": "Both restrict external access, but protected allows derived (extended) classes to access the member while local hides it even from subclasses.",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "How do you resolve a forward reference when class A contains a handle to class B , and class B is defined after class A ?",
            "opts": [
              "extern class B;",
              "virtual class B;",
              "Use typedef class B; before class A",
              "import class B;"
            ],
            "ans": 2,
            "exp": "A forward class declaration ( typedef class B; ) informs the compiler that B is a class type whose full definition appears later in the same scope.",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "What happens when a class method is declared extern inside the class body?",
            "opts": [
              "The method is compiled as a C function via DPI-C",
              "Its prototype is inside the class and its implementation is written outside using ClassName::method_name",
              "The method cannot be overridden in any child subclass",
              "The method must execute in a separate simulation file without access to class fields"
            ],
            "ans": 1,
            "exp": "Out-of-block declarations keep class definitions compact and readable while keeping the method in the class's scope via :: .",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between sem.get(1) and sem.try_get(1) on a semaphore with 0 available keys?",
            "opts": [
              "Both block until another thread calls put(1)",
              "get(1) returns -1 immediately; try_get(1) blocks until available",
              "try_get(1) throws a fatal assertion failure when keys equal 0",
              "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking"
            ],
            "ans": 3,
            "exp": "get() is a blocking task, whereas try_get() is a non-blocking function returning 1 on success and 0 if insufficient keys are available.",
            "topic": "Threads & IPC",
            "diff": "Basic"
          },
          {
            "q": "What happens when a producer calls mbx.put(tr) on a bounded mailbox mailbox #(Transaction) mbx = new(1); that already holds 1 item?",
            "opts": [
              "The oldest item in the mailbox is silently overwritten",
              "put() returns 0 immediately without blocking or inserting",
              "The producer blocks until a consumer removes an item with get()",
              "The mailbox dynamically doubles its bound to hold 2 items"
            ],
            "ans": 2,
            "exp": "Bounded mailboxes provide natural back-pressure: put() suspends the calling thread when the mailbox is full.",
            "topic": "Threads & IPC",
            "diff": "Basic"
          },
          {
            "q": "How does mbx.peek(tr) differ from mbx.get(tr) on a mailbox?",
            "opts": [
              "peek() removes the item while get() leaves a copy in the mailbox",
              "peek() copies the front item without removing it from the mailbox",
              "peek() is non-blocking even when the mailbox is empty, unlike try_get()",
              "peek() inspects the newest (tail) item instead of the oldest (head) item"
            ],
            "ans": 1,
            "exp": "Both block if the mailbox is empty, but peek() leaves the item at the head of the mailbox while get() removes it.",
            "topic": "Threads & IPC",
            "diff": "Basic"
          },
          {
            "q": "How does a randc variable differ from a rand variable?",
            "opts": [
              "randc cycles through all possible values in random order without repeating until every value is generated",
              "randc always increments values sequentially (0, 1, 2, 3...) without randomness",
              "randc variables ignore all constraint blocks declared inside the class",
              "randc can only be used on real numbers and strings, never bit vectors"
            ],
            "ans": 0,
            "exp": "rand samples with replacement (like rolling dice), whereas randc (random-cyclic) samples without replacement until a full permutation cycle completes.",
            "topic": "Constrained Randomization",
            "diff": "Basic"
          },
          {
            "q": "Why should you NEVER put an expression with side effects inside an immediate assertion?\n\nassert (pkt.randomize());  // Bad practice!\nassert (++cnt < 10);       // Bad practice!",
            "opts": [
              "Immediate assertions execute in the Observed region, delaying the side effect by 1 delta",
              "Side effects inside assert() trigger synthesis latch inference",
              "SystemVerilog always throws a compile error for function calls inside assert()",
              "If assertions are disabled for simulation performance, the side effect stops executing"
            ],
            "ans": 3,
            "exp": "Disabling assertions via $assertoff or simulator flags skips evaluating the assertion expression entirely, breaking functional testbench logic.",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "What is the exact difference between overlapping implication ( |-> ) and non-overlapping implication ( |=> ) in SVA?",
            "opts": [
              "|-> checks in the previous cycle; |=> checks 2 cycles later",
              "|-> is only for sequences; |=> is only for immediate assertions",
              "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle",
              "|-> triggers a non-vacuous failure if antecedent is 0; |=> ignores antecedents"
            ],
            "ans": 2,
            "exp": "a |=> b is semantically identical to a |-> ##1 b .",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "In SVA, what is a vacuous pass for the assertion below?\n\nassert property (@(posedge clk) req |-> ##2 gnt);",
            "opts": [
              "When req is 1 and gnt rises cleanly 2 cycles later",
              "When req is 0 at a clock edge, so the implication succeeds without ever checking gnt",
              "When req is 1 and gnt fails to rise after 2 cycles",
              "When req and gnt remain 1 together for 10 consecutive cycles"
            ],
            "ans": 1,
            "exp": "Whenever the antecedent ( req ) is false, the implication passes vacuously. This is why coverage should never use implication.",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "When is $rose(sig) true in a concurrent assertion?",
            "opts": [
              "When the LSB of sig changed from 0, x, or z in the previous clock cycle to 1 in the current cycle",
              "When every bit of a multi-bit bus toggles to 1 simultaneously",
              "Only when sig changed specifically from 1'b0 (never x/z) to 1'b1",
              "At the exact Active-region delta cycle before the clock edge arrives"
            ],
            "ans": 0,
            "exp": "Sampled value functions inspect only the LSB of their expression; $rose checks that the previous sampled LSB was not 1 and the current sampled LSB is 1.",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between $onehot(v) and $onehot0(v) when v == 4'b0000 ?",
            "opts": [
              "$onehot returns 1; $onehot0 returns 0",
              "Both return 1",
              "Both return 0",
              "$onehot returns 0; $onehot0 returns 1"
            ],
            "ans": 3,
            "exp": "$onehot requires exactly one bit to be 1; $onehot0 allows at most one bit to be 1 (so all-zeros is valid).",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "What does $past(sig, 2) return in an SVA property clocked by @(posedge clk) ?",
            "opts": [
              "The future value of sig 2 cycles ahead",
              "A bitwise shift right by 2 on sig",
              "The sampled value of sig 2 clocking events ago",
              "Whether sig stayed high for at least 2 cycles"
            ],
            "ans": 2,
            "exp": "$past(expr, num_ticks) retrieves the sampled value of expr from num_ticks clock ticks earlier (default is 1).",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "What is the fundamental difference between Code Coverage and Functional Coverage?",
            "opts": [
              "Code coverage is automatically extracted from RTL structure; functional coverage is user-written to track verification plan features",
              "Code coverage checks assertions; functional coverage counts simulator CPU cycles",
              "Functional coverage is generated automatically from RTL; code coverage is hand-written",
              "100% code coverage guarantees 100% of specification requirements are verified"
            ],
            "ans": 0,
            "exp": "Code coverage measures how thoroughly the RTL lines/branches/FSMs were exercised; functional coverage measures whether all specification features and corner cases were tested.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "If you declare a coverpoint on an 8-bit variable with NO explicit bins and default options, how many automatic bins are created?\n\nbit [7:0] addr;\ncovergroup cg;\n  cp_addr: coverpoint addr;\nendgroup",
            "opts": [
              "256 bins (one per value)",
              "64 bins (each covering 4 values)",
              "16 bins (each covering 16 values)",
              "Compile error: explicit bins are mandatory for 8-bit vectors"
            ],
            "ans": 1,
            "exp": "option.auto_bin_max defaults to 64. Because addr has 256 possible values, SystemVerilog evenly distributes them across 64 auto-bins (4 values per bin).",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "In a coverpoint, what is the difference between these two bin declarations?\n\nbins low   = {[0:3]};\nbins low[] = {[0:3]};",
            "opts": [
              "low covers values 0 and 3 only; low[] covers values 1 and 2 only",
              "low[] creates a dynamic queue that only triggers on out-of-range errors",
              "low creates 1 single bin for values 0..3; low[] creates 4 separate bins (one each for 0, 1, 2, 3)",
              "Both create 4 separate bins with identical coverage goals"
            ],
            "ans": 2,
            "exp": "Adding empty brackets [] creates an array of individual bins—one per value in the range—requiring all 4 values to be hit for 100% coverage.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "How do ignore_bins and illegal_bins behave differently when a matching value is sampled?",
            "opts": [
              "Both exclude the bin and terminate simulation on hit",
              "ignore_bins reports a warning; illegal_bins merges hits into auto bins",
              "illegal_bins is only valid inside cross blocks; ignore_bins works everywhere",
              "ignore_bins silently excludes the value from coverage; illegal_bins excludes it AND reports a runtime error"
            ],
            "ans": 3,
            "exp": "Use ignore_bins for valid-but-untracked values and illegal_bins to catch values that should never occur.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "How do you disable sampling of a specific coverpoint during reset ( rst == 1 )?\n\ncp_op: coverpoint op iff (!rst);",
            "opts": [
              "Add iff (!rst) to the coverpoint declaration",
              "Place disable iff (!rst); inside the coverpoint braces",
              "Set option.rst_mask = 1; inside the covergroup",
              "Wrap the coverpoint inside an always @(negedge rst) block"
            ],
            "ans": 0,
            "exp": "The iff guard condition prevents the coverpoint (or bin) from sampling whenever the condition evaluates to false.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "Given two coverpoints cp_a (4 bins) and cp_b (3 bins), how many cross bins does cross cp_a, cp_b; generate by default?",
            "opts": [
              "7 (sum of bins: 4 + 3)",
              "12",
              "4 (max bin count)",
              "64 (auto_bin_max default)"
            ],
            "ans": 1,
            "exp": "Cross coverage computes the Cartesian product of the bins of its constituent coverpoints: 4 × 3 = 12 cross bins.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "In a layered SystemVerilog testbench, what is the primary responsibility of the Driver versus the Monitor?",
            "opts": [
              "Driver checks RTL outputs against a reference model; Monitor injects clock jitter",
              "Driver passively reads pins; Monitor actively drives stimulus vectors onto the interface",
              "Driver converts transactions into pin-level DUT stimulus; Monitor passively observes DUT pins and reconstructs transactions",
              "Both drive and sample the same DUT signals to implement bidirectional protocols"
            ],
            "ans": 2,
            "exp": "Drivers actively stimulate DUT inputs at the signal layer, while Monitors passively sample pins without ever driving them, sending observed transactions to the scoreboard and coverage collector.",
            "topic": "Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the chandle data type used for in SystemVerilog?",
            "opts": [
              "Representing 128-bit IEEE floating-point numbers in RTL",
              "Declaring bidirectional virtual interfaces between modules and classes",
              "Implementing constant parameter handles in generate loops",
              "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)"
            ],
            "ans": 3,
            "exp": "A chandle defaults to null , cannot be used in arithmetic or ports, and safely holds foreign-language pointers across DPI calls.",
            "topic": "DPI & C Interfacing",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbit one[6] = '{0, 1, 0, 1, 0, 1};\nint a, b;\ninitial begin\n  a = one.sum();\n  b = one.sum() with (int'(item));\n  $display(\"%0d %0d\", a, b);\nend",
            "opts": [
              "3 3",
              "1 3",
              "1 1",
              "6 6"
            ],
            "ans": 1,
            "exp": "Without a with clause, one.sum() evaluates using the element's 1-bit width: (0+1+0+1+0+1) & 1 = 1 . Casting each element with int'(item) performs 32-bit addition, yielding 3 .",
            "topic": "Arrays & Queues",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint d[] = '{9, 1, 8, 3, 4, 4};\nint c;\ninitial begin\n  c = d.sum(x) with (x > 7);\n  $display(\"%0d\", c);\nend",
            "opts": [
              "2",
              "17 (9 + 8)",
              "9",
              "29 (sum of all elements)"
            ],
            "ans": 0,
            "exp": "With a boolean with expression, sum() adds the 1/0 boolean results ( {1, 0, 1, 0, 0, 0} ), effectively counting how many elements satisfy x > 7 (9 and 8, so 2).",
            "topic": "Arrays & Queues",
            "diff": "Intermediate"
          },
          {
            "q": "Given the declaration below, what is the initial value of st at time 0?\n\ntypedef enum {IDLE = 1, RUN, DONE} state_e;\nstate_e st;",
            "opts": [
              "IDLE (1)",
              "x (unknown)",
              "DONE (3)",
              "0 (an out-of-range value not in state_e)"
            ],
            "ans": 3,
            "exp": "An enum's default base type is int (2-state), which initializes to 0 . Because 0 is not assigned to any enum member, st starts with an invalid value.",
            "topic": "Strings & Enums",
            "diff": "Intermediate"
          },
          {
            "q": "In the packed structure below, what is the state-type (2-state vs 4-state) and which field occupies the MSBs?\n\nstruct packed {\n  bit   [3:0] a;\n  logic [3:0] b;\n} s;",
            "opts": [
              "2-state; b is the MSB",
              "4-state; b is the MSB",
              "4-state; a is the MSB",
              "2-state; a is the MSB"
            ],
            "ans": 2,
            "exp": "If any member of a packed struct is 4-state, the entire packed struct is treated as a 4-state vector. The first declared member ( a ) occupies the most significant bits.",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the main difference between a union packed and a union soft packed ?",
            "opts": [
              "union packed is synthesizable; union soft packed is forbidden in modules",
              "union packed requires all members to have the exact same bit width; union soft packed allows different widths",
              "union soft packed enforces runtime type-tag checks like union tagged",
              "union packed allows arbitrary differing widths; union soft packed forces 32-bit alignment"
            ],
            "ans": 1,
            "exp": "Hard packed unions require equal-sized members; soft packed unions size the union to the largest member and right-justify smaller members toward the LSBs.",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the primary purpose of a union tagged in SystemVerilog?",
            "opts": [
              "To enforce type safety so a value written as one member cannot be read as another member",
              "To dynamically resize union arrays at simulation runtime",
              "To convert 4-state logic fields into 2-state fields automatically",
              "To enable bidirectional cross-coverage across union members"
            ],
            "ans": 0,
            "exp": "A tagged union stores a hidden tag identifying the currently active member, preventing unsafe reinterpretation of bit patterns across different member types.",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "How does $cast(dest, src) behave when called as a function versus as a task upon an invalid cast?",
            "opts": [
              "As a task it returns 0; as a function it halts simulation immediately",
              "Both forms return 0 without any runtime error or warning",
              "Both forms trigger a fatal compile error before simulation starts",
              "As a function it returns 0 with no error; as a task it triggers a runtime error"
            ],
            "ans": 3,
            "exp": "When called as a function, $cast returns 1 on success and 0 on failure without erroring. When called as a task, a failed cast issues a runtime error and leaves dest unchanged.",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbit [7:0] b;\ninitial begin\n  b = {<<4{8'b0011_0101}};\n  $display(\"%b\", b);\nend",
            "opts": [
              "10101100",
              "00110101",
              "01010011",
              "11001010"
            ],
            "ans": 2,
            "exp": "The left-shift streaming operator {<<4{...}} reverses the order of 4-bit slices (nibbles) without reversing the bits inside each nibble: 0011_0101 becomes 0101_0011 .",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint h;\nbit [7:0] j[4] = '{8'h0a, 8'h0b, 8'h0c, 8'h0d};\ninitial begin\n  h = {<< byte {j}};\n  $display(\"%h\", h);\nend",
            "opts": [
              "0a0b0c0d",
              "0d0c0b0a",
              "d0c0b0a0",
              "5030b0a0"
            ],
            "ans": 1,
            "exp": "{<< byte {j}} streams the 4 bytes right-to-left in byte-sized chunks, reversing byte order (endian swap) into 32'h0d0c0b0a .",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "What are the argument directions of a and b in the task header below?\n\ntask automatic my_t(ref int arr[4], int a, b);\n  // ...\nendtask",
            "opts": [
              "ref and ref",
              "input and input",
              "ref and input",
              "output and inout"
            ],
            "ans": 0,
            "exp": "Argument directions are sticky in SystemVerilog subroutine headers. Because ref was specified for arr and no new direction was given before a , both a and b inherit ref .",
            "topic": "Procedural & Subroutines",
            "diff": "Intermediate"
          },
          {
            "q": "What is required in order to pass an argument by ref to a SystemVerilog task or function?",
            "opts": [
              "The subroutine must have automatic lifetime",
              "The argument must be declared as a 4-state reg or wire",
              "The subroutine must be declared static",
              "The subroutine must consume at least #1 of simulation delay"
            ],
            "ans": 0,
            "exp": "The IEEE 1800 LRM mandates that ref arguments can only be used in subroutines with automatic lifetime (such as task automatic , class methods, or routines inside program automatic ).",
            "topic": "Procedural & Subroutines",
            "diff": "Intermediate"
          },
          {
            "q": "Can a SystemVerilog function call a task ?",
            "opts": [
              "Yes, directly as long as the task is declared automatic",
              "Yes, if the task is spawned inside a fork...join_none block",
              "No — any reference to a task inside a function is a fatal syntax error",
              "Yes, provided the function returns void and uses blocking assignments"
            ],
            "ans": 1,
            "exp": "A function cannot block simulation time directly, but it may spawn a time-consuming task in a background thread using fork ... join_none .",
            "topic": "Procedural & Subroutines",
            "diff": "Intermediate"
          },
          {
            "q": "What are the default input and output skews of a SystemVerilog clocking block if no default skew is specified?",
            "opts": [
              "input #0, output #1step",
              "input #1, output #1",
              "input #1step, output #0",
              "input posedge, output negedge"
            ],
            "ans": 2,
            "exp": "By default, clocking blocks sample inputs at #1step (Preponed region, just before the clock edge) and drive outputs at #0 (in the current time slot after the edge).",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "Inside a testbench synchronized to clocking block cb , what is the difference between these two statements executed right on an active clock edge?\n\ncb.req <= ##0 1'b1;\ncb.req <= ##1 1'b1;",
            "opts": [
              "Both wait for the next clock edge and produce identical timing",
              "##0 is a compile error inside clocking block drives",
              "##0 samples inputs instead of driving outputs",
              "##0 drives in the current cycle; ##1 waits for the next active clock edge"
            ],
            "ans": 3,
            "exp": "If the clocking event has already occurred in the current time slot, ##0 drives immediately in that cycle, whereas ##1 always advances to the next active clock edge.",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "Why does a SystemVerilog program block forbid always blocks?",
            "opts": [
              "Programs represent finite tests that implicitly end when all initial blocks finish",
              "always blocks cannot execute in the Active region inside interfaces",
              "Programs automatically synthesize to combinational logic only",
              "Because program blocks forbid variables and only allow net types"
            ],
            "ans": 0,
            "exp": "A program block models a test entry point and terminates simulation when all its initial blocks complete. An always block runs forever and would prevent implicit completion.",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "Why should a clock generator be placed in a module rather than inside a program block?",
            "opts": [
              "Clock generators inside modules consume zero simulation time, unlike programs",
              "A clock in a program executes in the Reactive region, creating races with testbench drives",
              "program blocks forbid initial blocks, making clock toggles impossible",
              "Clocks in modules automatically run in the Postponed region"
            ],
            "ans": 1,
            "exp": "Design clocks belong in a module (Active region) so RTL updates settle in Active/NBA before the testbench reacts in the Reactive region.",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "How does a ref module port differ from an inout module port?",
            "opts": [
              "inout is strictly 2-state; ref is always 4-state",
              "ref ports synthesize into muxed bidirectional pads; inout ports do not",
              "ref shares a single variable by reference; inout connects nets with driver resolution",
              "ref supports multi-driver contention resolution; inout raises an error on multiple drivers"
            ],
            "ans": 2,
            "exp": "ref ports alias a single variable across hierarchy without driver resolution (not synthesizable), whereas inout ports connect bidirectional nets with strength resolution.",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "Why is declaring shared types and classes in a package preferred over placing them in $unit (compilation-unit scope)?",
            "opts": [
              "Declarations in $unit cannot be used inside classes or interfaces",
              "$unit compiles 10× slower and consumes extra waveform disk space",
              "$unit variables automatically synthesize into global chip reset pins",
              "$unit visibility depends on how files are grouped on the compiler command line"
            ],
            "ans": 3,
            "exp": "Compiling files together vs. separately changes what is inside $unit , making it non-portable. Packages provide explicit, portable namespaces imported anywhere.",
            "topic": "Packages & Scope",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you access a clocking block signal in a testbench with modport TEST as arbif.request instead of arbif.cb.request ?",
            "opts": [
              "It is a compile error if request is only exposed via clocking cb in the TEST modport",
              "Both forms behave identically and sample in the Preponed region",
              "It bypasses compile checks and samples directly in the Postponed region",
              "It forces the signal to drop all skews and convert to 2-state"
            ],
            "ans": 0,
            "exp": "When a modport lists clocking cb instead of raw signals, synchronous signals must be accessed through the clocking block prefix ( arbif.cb.request ).",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "In which region is #1step sampling performed, and why is it race-free?",
            "opts": [
              "NBA region, immediately after sequential flip-flops update",
              "Active region, concurrently with module continuous assignments",
              "Reactive region, after program block drives settle",
              "Preponed region, before any net or variable changes in the current time slot"
            ],
            "ans": 3,
            "exp": "Sampling in the Preponed region captures the stable values from the end of the previous time slot before any clock-edge RTL updates begin.",
            "topic": "Event Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "What is strictly illegal to do inside the Postponed region?",
            "opts": [
              "Calling $display() or $strobe() to print settled values",
              "Writing to any net or variable or scheduling events in earlier regions of the current time slot",
              "Reading module signal values for debug monitoring",
              "Comparing sampled assertion outputs against expected masks"
            ],
            "ans": 1,
            "exp": "The Postponed region is strictly read-only to guarantee that $strobe , $monitor , and read-only PLI callbacks observe settled time-slot values.",
            "topic": "Event Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "Why is a static method inside a class forbidden from accessing non-static class properties?",
            "opts": [
              "Static methods can be called via ClassName::method() when no object instance exists",
              "Static methods run in zero time and cannot read automatic variables",
              "Static methods are private by default and invisible to instance properties",
              "Non-static properties are always constant parameters"
            ],
            "ans": 0,
            "exp": "Because static methods have no implicit this handle, they cannot refer to per-instance (non-static) properties.",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nclass Sub;\n  int x = 1;\nendclass\n\nclass Top;\n  Sub s = new();\nendclass\n\ninitial begin\n  Top t1 = new(), t2;\n  t2 = new t1;\n  t2.s.x = 9;\n  $display(\"%0d\", t1.s.x);\nend",
            "opts": [
              "1",
              "0",
              "Compile error: new t1 syntax is invalid for classes containing handles",
              "9"
            ],
            "ans": 3,
            "exp": "t2 = new t1 performs a shallow copy : it copies the handle s rather than cloning the Sub object, so both t1.s and t2.s point to the same Sub instance.",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nclass Base;\n  function void show();         $write(\"B \");  endfunction\n  virtual function void vshow(); $write(\"VB\"); endfunction\nendclass\n\nclass Child extends Base;\n  function void show();         $write(\"C \");  endfunction\n  virtual function void vshow(); $write(\"VC\"); endfunction\nendclass\n\ninitial begin\n  Base  b;\n  Child c = new();\n  b = c;\n  b.show();\n  b.vshow();\nend",
            "opts": [
              "C VC",
              "B VB",
              "B VC",
              "C VB"
            ],
            "ans": 2,
            "exp": "Non-virtual show() binds statically to the handle type ( Base -> B ). Virtual vshow() binds dynamically to the actual object type ( Child -> VC ).",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Which statement about an abstract class ( virtual class ) and pure virtual methods is TRUE?",
            "opts": [
              "An abstract class can be instantiated directly via new() for unit testing",
              "A pure virtual method has no body in the abstract class and must be implemented by concrete subclasses",
              "Pure virtual methods must contain a default fallback body inside the abstract class",
              "Only constraints can be pure virtual; tasks and functions cannot"
            ],
            "ans": 1,
            "exp": "An abstract class cannot be instantiated directly, and any non-abstract subclass must override all of its pure virtual methods.",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nclass Pkt;\n  int a = 1;\nendclass\n\ntask automatic mod(Pkt p);\n  p.a = 2;\n  p   = new();\n  p.a = 3;\nendtask\n\ninitial begin\n  Pkt t = new();\n  mod(t);\n  $display(\"%0d\", t.a);\nend",
            "opts": [
              "2",
              "3",
              "1",
              "Compile error: cannot reassign input class handle inside task"
            ],
            "ans": 0,
            "exp": "Handle p is passed by value (default input ). Modifying p.a = 2 mutates the original object, but reassigning p = new() only changes the local copy of the handle; t still points to the object where a == 2 .",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "When is $cast(child_h, base_h) required in OOP?",
            "opts": [
              "When assigning a child handle up to a base handle (upcasting)",
              "Whenever calling new() on a parameterized class",
              "Only when converting a string to an integer inside constraints",
              "When assigning a base handle to a child handle (downcasting)"
            ],
            "ans": 3,
            "exp": "Upcasting ( base_h = child_h ) is always legal implicitly, whereas downcasting requires runtime type verification via $cast .",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Why must super.new(...) be the first statement in a subclass constructor if the base class constructor requires arguments?",
            "opts": [
              "To delete any dangling base-class handles before creating the child",
              "To disable all inherited constraint blocks in the parent class",
              "To initialize the base class properties before the subclass constructor executes",
              "SystemVerilog forbids calling super.new() if arguments exist"
            ],
            "ans": 2,
            "exp": "SystemVerilog guarantees base-before-derived construction; if the base new() has required arguments, super.new(...) must be called first in the child's new() .",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\ninitial begin\n  fork\n    #10 $write(\"A \");\n    #5  $write(\"B \");\n  join_any\n  $write(\"C \");\nend",
            "opts": [
              "A B C",
              "C B A",
              "B A C",
              "B C A"
            ],
            "ans": 3,
            "exp": "join_any unblocks as soon as the fastest thread finishes ( B at t=5), immediately executing C at t=5, while the remaining thread continues in the background and prints A at t=10.",
            "topic": "Threads & IPC",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\ninitial begin\n  for (int i = 0; i < 3; i++)\n    fork\n      $write(\"%0d \", i);\n    join_none\n  #1;\nend",
            "opts": [
              "3 3 3",
              "0 1 2",
              "2 1 0",
              "0 0 0"
            ],
            "ans": 0,
            "exp": "fork...join_none spawns threads that do not start until the parent process blocks (at #1 ). By then, the loop has finished and the single loop variable i equals 3 for all three threads.",
            "topic": "Threads & IPC",
            "diff": "Intermediate"
          },
          {
            "q": "How do you fix the loop-variable capture bug in the previous for ... fork ... join_none loop so it prints 0 1 2 ?\n\nfor (int i = 0; i < 3; i++) begin\n  automatic int j = i;\n  fork\n    $write(\"%0d \", j);\n  join_none\nend",
            "opts": [
              "Replace join_none with join_any while keeping i directly inside fork",
              "Declare static int j = i; outside the for loop",
              "Wrap the fork in a begin-end block with automatic int j = i; and print j",
              "Replace $write with $strobe inside the same loop"
            ],
            "ans": 2,
            "exp": "Declaring automatic int j = i; inside the loop body creates a fresh stack copy of j for every iteration before spawning each thread.",
            "topic": "Threads & IPC",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nevent e;\ninitial begin\n  ->e;\nend\ninitial begin\n  wait(e.triggered);\n  $display(\"OK\");\nend",
            "opts": [
              "Always deadlocks because ->e fires before wait() starts",
              "Prints OK only 50% of the time due to simulator thread ordering",
              "Compile error: .triggered can only be used inside SVA properties",
              "Always prints OK"
            ],
            "ans": 3,
            "exp": "Unlike @(e) which misses a trigger if ->e happens earlier in the same time slot, e.triggered remains true for the entire time step, eliminating the time-0 race.",
            "topic": "Threads & IPC",
            "diff": "Intermediate"
          },
          {
            "q": "Why does the constraint below fail to enforce lo < med AND med < hi ?\n\nconstraint bad {\n  lo < med < hi;\n}",
            "opts": [
              "It evaluates left-to-right as ((lo < med) < hi), comparing a 1-bit boolean (0 or 1) to hi",
              "Constraint blocks require && instead of semicolons for comparisons",
              "The constraint solver forbids using < on rand variables",
              "Chained inequalities reverse precedence and solve hi first"
            ],
            "ans": 0,
            "exp": "SystemVerilog does not chain relational operators like Python. You must split it into two constraints: lo < med; med < hi; .",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "Given the two dist constraints below, what is the probability of picking 2 for src and dst respectively?\n\nconstraint c_dist {\n  src dist { 0 := 40, [1:3] := 60 };\n  dst dist { 0 :/ 40, [1:3] :/ 60 };\n}",
            "opts": [
              "60/100 and 20/220",
              "60/220 and 20/100",
              "20/100 and 20/100",
              "60/220 and 60/220"
            ],
            "ans": 1,
            "exp": "With := , each value in [1:3] gets weight 60 (total = 40+60+60+60 = 220). With :/ , weight 60 is divided equally across 1, 2, 3 (20 each; total = 40+60 = 100).",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "Why is the constraint block below guaranteed to set a = 0 ?\n\nconstraint c {\n  (a == 1) -> (b == 1);\n  b == 0;\n}",
            "opts": [
              "a remains unconstrained (50% 0, 50% 1) because implication only runs forward",
              "Randomization fails because b == 0 conflicts with (a == 1) -> (b == 1)",
              "Because SystemVerilog constraints are solved bidirectionally and (a==1)->(b==1) equals (!(a==1) || (b==1))",
              "The solver throws a circular-dependency error at runtime"
            ],
            "ans": 2,
            "exp": "Constraints are declarative and solved simultaneously. If b == 0 , the only way (a == 1) -> (b == 1) can hold true is for a == 0 .",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "What is the purpose of a soft constraint?\n\nconstraint c_def {\n  soft addr < 100;\n}",
            "opts": [
              "It forces randomization to succeed by truncating variables to 1 bit",
              "It slows down solving and locks the variable permanently across calls",
              "It overrides any inline randomize() with {} constraint automatically",
              "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it"
            ],
            "ans": 3,
            "exp": "soft constraints act as overridable defaults, preventing randomization failures when a test adds conflicting inline or extended-class constraints.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "In the inline randomization call below, what does local::addr refer to?\n\nint addr = 50;\nvoid'(t.randomize() with {\n  addr == local::addr;\n});",
            "opts": [
              "The variable 'addr' (50) in the calling scope outside the class",
              "The local property declared inside class T itself",
              "The global package parameter named addr",
              "A compile error: local:: is illegal inside inline constraints"
            ],
            "ans": 0,
            "exp": "Inside randomize() with {} , unqualified names search the randomized object's scope first. local:: explicitly targets the calling scope.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "What does calling pkt.randomize(null) do?",
            "opts": [
              "Resets all rand variables back to 0 or x",
              "Treats all variables as non-random state variables and checks whether all active constraints are currently satisfied",
              "Disables all constraints temporarily and picks pure uniform random values",
              "Deletes the object handle after freeing solver memory"
            ],
            "ans": 1,
            "exp": "Passing null turns randomize() into a constraint checker, returning 1 if current values satisfy all active constraints and 0 otherwise.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between pkt.c_valid.constraint_mode(0) and pkt.len.rand_mode(0) ?",
            "opts": [
              "constraint_mode(0) deletes the constraint permanently; rand_mode(0) disables assertions",
              "rand_mode(0) ignores all constraints mentioning len during future checks",
              "constraint_mode(0) disables a constraint block; rand_mode(0) freezes a variable as non-random while still checking it in active constraints",
              "Both methods do the exact same thing and disable constraint checking on len"
            ],
            "ans": 2,
            "exp": "rand_mode(0) stops the solver from modifying len , but any active constraint mentioning len must still be satisfied by its current value.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "Why can the constraint below produce unexpected values like a = -63, b = 127 or overflow wrap-around?\n\nclass P;\n  rand int a, b;\n  constraint c { a + b == 64; }\nendclass",
            "opts": [
              "Constraints on more than one variable always produce negative numbers",
              "int variables automatically synthesize to unsigned 16-bit buses in classes",
              "Addition (+) is forbidden inside SystemVerilog constraint blocks",
              "int is a 32-bit signed type, allowing negative values and 32-bit modular wrap-around"
            ],
            "ans": 3,
            "exp": "Signed 32-bit variables allow negative pairs and wrap-around sums (e.g., 32'h8000_0040 + 32'h8000_0000 == 64 ). Use appropriately sized unsigned bit vectors instead.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "In an extended class class Child extends Parent; , what happens if you define a constraint block with the EXACT same name as a constraint block in Parent ?",
            "opts": [
              "Both Parent and Child constraints are ANDed together",
              "The Child's constraint completely overrides (replaces) the Parent's constraint",
              "A fatal compile error occurs for duplicate constraint names",
              "The Parent's constraint takes priority and suppresses Child's constraint"
            ],
            "ans": 1,
            "exp": "Just like overriding a method, reusing a constraint block's name in a subclass replaces the base constraint; using a new name adds an additional constraint.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "What problem do deferred immediate assertions ( assert #0 or assert final ) solve compared to simple immediate assertions?",
            "opts": [
              "They allow temporal sequence operators like ##1 and |-> inside always_comb",
              "They automatically pause the simulation clock whenever an expression is false",
              "They eliminate false failures caused by combinational glitches within the same time slot",
              "They sample values in the Preponed region like concurrent assertions"
            ],
            "ans": 2,
            "exp": "Deferred assertions flush any pending failure reports if the enclosing process re-evaluates in the same time slot, reporting only once signals settle.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "Compare the three SVA repetition operators: a[*2] , a[->2] , and a[=2] . Which statement is TRUE?",
            "opts": [
              "[->2] requires 2 consecutive cycles; [*2] allows gaps; [=2] fails on 2nd match",
              "All three operators match identical cycle traces in every property",
              "[*2] allows non-consecutive matches; [=2] only matches consecutive cycles",
              "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match"
            ],
            "ans": 3,
            "exp": "[*N] is consecutive repetition, [->N] is goto (non-consecutive) repetition ending right on the Nth match, and [=N] is non-consecutive repetition allowing trailing zeros.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "For the SVA sequence a ##1 b[->2] ##1 c (starting with a=1 on Cycle 1), which trace of b matches if c=1 on Cycle 5?\n\nsequence s_goto;\n  a ##1 b[->2] ##1 c;\nendsequence",
            "opts": [
              "Cycle 2: b=1, Cycle 3: b=0, Cycle 4: b=1 (c=1 on Cycle 5)",
              "Cycle 2: b=1, Cycle 3: b=1, Cycle 4: b=0 (c=1 on Cycle 5)",
              "Cycle 2: b=0, Cycle 3: b=0, Cycle 4: b=0 (c=1 on Cycle 5)",
              "Cycle 2: b=1, Cycle 3: b=1, Cycle 4: b=1 (c=1 on Cycle 5)"
            ],
            "ans": 0,
            "exp": "Because b[->2] ends immediately on the 2nd occurrence of b=1 and is followed by ##1 c , the 2nd b=1 must occur on Cycle 4 so c=1 matches on Cycle 5.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "In SVA, how does seq1 intersect seq2 differ from seq1 and seq2 ?",
            "opts": [
              "and requires identical length; intersect only requires seq1 and seq2 to start together",
              "intersect requires both sequences to start AND end on the exact same cycle; and only requires them to start on the same cycle",
              "intersect requires seq1 and seq2 to be mutually exclusive (disjoint)",
              "There is no difference; intersect is just a deprecated alias for and"
            ],
            "ans": 1,
            "exp": "intersect enforces identical start and end times (equal length), whereas and succeeds as soon as the longer of the two sequences finishes.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "What does the SVA expression below check?\n\nen throughout (req ##[1:3] ack)",
            "opts": [
              "That en toggles on every cycle while req..ack are active",
              "That en is true only on the single cycle when ack asserts",
              "That en remains true on every clock cycle from req through ack inclusive",
              "That req and ack both stay 0 whenever en == 1"
            ],
            "ans": 2,
            "exp": "expr throughout seq requires the boolean condition en to hold on every cycle during the match of seq .",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "How is disable iff (rst) evaluated in a concurrent assertion?",
            "opts": [
              "Synchronously using the Preponed sampled value of rst at the next clock edge",
              "Only at the end of simulation in the Postponed region",
              "Once at time 0, remaining fixed for the duration of the run",
              "Asynchronously using the current value of rst, aborting any active evaluation immediately"
            ],
            "ans": 3,
            "exp": "Unlike the clocked property body (which uses Preponed sampled values), disable iff is asynchronous and uses the live current value of rst .",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "Why should you use cover property (a ##1 b); instead of cover property (a |-> ##1 b); when measuring assertion coverage?",
            "opts": [
              "Implication |-> can pass vacuously when a is 0, whereas sequence (a ##1 b) only hits when both a and b actually occur",
              "cover property cannot parse implication operators and throws a syntax error",
              "Sequence concatenation reports higher coverage percentages faster",
              "|-> forces the simulator to check the property in the Reactive region"
            ],
            "ans": 0,
            "exp": "Using sequence concatenation ensures a coverage hit is only recorded when the actual scenario takes place.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "What does the transition bin below match?\n\nbins burst = (1 => 2[*3] => 0);",
            "opts": [
              "Value 1, followed by value 6, followed by value 0",
              "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
              "Value 1 or 2 repeated 3 times, ending on any non-zero value",
              "1 -> 2 -> 0 repeated 3 separate times in any order"
            ],
            "ans": 1,
            "exp": "2[*3] expands to 2 => 2 => 2 , so the full transition sequence is 1 => 2 => 2 => 2 => 0 .",
            "topic": "Functional Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "What does the wildcard bin below match in a 4-bit coverpoint?\n\nwildcard bins even = {4'b???0};",
            "opts": [
              "Only the exact values 0 and 15",
              "Only 4-state patterns containing actual x or z bits in the vector",
              "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)",
              "Any odd 4-bit number ending in 1"
            ],
            "ans": 2,
            "exp": "In wildcard bins , ? , x , and z act as don't-care wildcards matching both 0 and 1.",
            "topic": "Functional Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "When you only want cross cp_a, cp_b; to contribute to a covergroup's total coverage score (and NOT cp_a and cp_b individually), what should you set?\n\ncp_a: coverpoint a { option.weight = 0; }\ncp_b: coverpoint b { option.weight = 0; }\ncx_ab: cross cp_a, cp_b;",
            "opts": [
              "Set option.weight = 0; inside cp_a and cp_b",
              "Set option.goal = 0; on cp_a and cp_b",
              "Mark cp_a and cp_b with ignore_bins all = default;",
              "Declare cross cp_a, cp_b; outside the covergroup"
            ],
            "ans": 0,
            "exp": "Setting option.weight = 0 removes individual coverpoints from the weighted total while still allowing them to form the cross.",
            "topic": "Functional Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "If you instantiate the same covergroup in 4 separate port monitors, what must you set to track each instance's coverage separately in reports?",
            "opts": [
              "option.cross_num_print_missing = 1;",
              "option.per_instance = 1;",
              "type_option.merge_instances = 1;",
              "option.at_least = 4;"
            ],
            "ans": 1,
            "exp": "By default, SystemVerilog merges all instances of a covergroup type into a single type-level metric unless option.per_instance = 1 is enabled.",
            "topic": "Functional Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "What bug occurs in the generator loop below?\n\ntask run();\n  Transaction tr = new();\n  repeat (10) begin\n    void'(tr.randomize());\n    gen2drv.put(tr);\n  end\nendtask",
            "opts": [
              "The mailbox overflows at runtime after 1 iteration even when unbounded",
              "randomize() freezes all fields after the first call unless randc is used",
              "The mailbox fills with 10 handles pointing to the exact same object, so each randomize() overwrites in-flight transactions",
              "Compile error: Transaction cannot be constructed before a repeat loop"
            ],
            "ans": 2,
            "exp": "Because tr = new() is outside the loop, every put(tr) pushes the same handle. Constructing a new object (or cloning a blueprint) inside the loop fixes this.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "Why do OOP testbench classes (like Driver and Monitor) use a virtual interface instead of directly instantiating a physical interface ?",
            "opts": [
              "Virtual interfaces execute 5× faster in synthesis than physical interfaces",
              "Physical interfaces cannot declare logic signals or clocking blocks",
              "Classes are forbidden from accessing interface modports through virtual handles",
              "Interfaces are static hierarchy objects elaborated at compile time, whereas classes are dynamic objects created at run time"
            ],
            "ans": 3,
            "exp": "A virtual interface is a handle that bridges dynamic OOP testbench components to static hardware interface instances.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "In a layered testbench, what is the purpose of the Blueprint Pattern inside a Generator?\n\nclass Generator;\n  Transaction blueprint;\n  mailbox #(Transaction) gen2drv;\n\n  task run();\n    Transaction tr;\n    repeat (10) begin\n      void'(blueprint.randomize());\n      tr = blueprint.copy();\n      gen2drv.put(tr);\n    end\n  endtask\nendclass",
            "opts": [
              "It lets a test swap in a derived transaction subclass (with custom constraints or errors) without modifying the Generator code",
              "To prevent constraints from compiling until simulation reaches the final block",
              "To serialize transactions directly into a C binary file over DPI",
              "To bypass UVM factory type overrides completely"
            ],
            "ans": 0,
            "exp": "By randomizing and cloning a replaceable blueprint handle via a virtual copy() method, tests can inject extended transactions cleanly.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "In a self-checking testbench, what is the difference between a Reference Model (Predictor) and a Scoreboard / Checker ?",
            "opts": [
              "The predictor drives DUT pins; the scoreboard samples the RTL clock",
              "The predictor computes expected outputs from input transactions; the scoreboard/checker compares actual DUT outputs from the monitor against those expected outputs",
              "Both names refer identically to the Driver class generating pin-level stimulus",
              "The scoreboard synthesizes reference RTL; the predictor counts code coverage lines"
            ],
            "ans": 1,
            "exp": "Separating prediction from comparison keeps checking modular and allows out-of-order or latency-tolerant verification.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "Why should functional coverage data be discarded if a simulation run fails with errors?",
            "opts": [
              "SystemVerilog simulators automatically delete .ucdb files on the first $error",
              "Functional coverpoints raise syntax warnings during failing simulations",
              "A failing DUT may reach invalid states or corrupt transactions, producing misleading coverage metrics",
              "Failing tests artificially reduce code coverage percentages to zero"
            ],
            "ans": 2,
            "exp": "Coverage closure is only meaningful when gathered from passing simulations where the DUT behaved according to specification.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you use a typedef for a parameterized virtual interface?\n\ninterface bus_if #(parameter int W = 8) (input logic clk);\n  logic [W-1:0] data;\nendinterface\n\ntypedef virtual bus_if #(16) vbus16_t;",
            "opts": [
              "It dynamically changes parameter W on an already-elaborated interface at runtime",
              "It converts all packed signals inside bus_if into virtual 2-state integers",
              "It removes the need to connect clock signals in the top testbench module",
              "It ensures the virtual interface handle matches the exact parameter specialization (W = 16) of the physical interface"
            ],
            "ans": 3,
            "exp": "Virtual interface handles must match the exact parameter values of the physical interface instance they bind to; a typedef avoids mismatch errors.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "In the parameterized class below, how many copies of count exist if you specialize Stack#(int) and Stack#(byte) ?\n\nclass Stack #(type T = int);\n  static int count;\nendclass",
            "opts": [
              "Two separate copies: one for Stack#(int) and one for Stack#(byte)",
              "One single shared copy of count across all Stack specializations",
              "Zero copies — static properties are illegal inside parameterized classes",
              "One copy per constructed object instance created with new()"
            ],
            "ans": 0,
            "exp": "Each unique specialization of a parameterized class creates its own distinct class type with its own independent static properties.",
            "topic": "OOP & Classes",
            "diff": "Advanced"
          },
          {
            "q": "What is the key advantage of an interface class ( implements ) over standard single inheritance ( extends )?",
            "opts": [
              "Interface classes allow a single base class to inherit module wires directly",
              "A class can implement multiple interface classes, achieving multiple-inheritance polymorphism",
              "Interface classes support non-virtual static variables and protected constructors",
              "Interface classes are directly synthesizable into Verilog RTL modules"
            ],
            "ans": 1,
            "exp": "SystemVerilog supports single class inheritance via extends , but a class can implements any number of interface class contracts containing pure virtual methods.",
            "topic": "OOP & Classes",
            "diff": "Advanced"
          },
          {
            "q": "What is the danger of calling disable fork; directly inside a task that already has other background threads running?",
            "opts": [
              "It only kills threads inside other modules while leaving local threads alive",
              "It permanently blocks until all child threads finish cleanly",
              "It kills ALL child threads spawned by the current process, not just the most recent fork block",
              "It converts fork...join_none blocks into sequential begin...end blocks"
            ],
            "ans": 2,
            "exp": "To restrict disable fork; to a specific group of threads, isolate the inner fork...join_any inside a protective outer fork begin ... end join guard block.",
            "topic": "Threads & IPC",
            "diff": "Advanced"
          },
          {
            "q": "What is the probability of (x == 0, y == 0) WITHOUT solve...before , and what does adding solve x before y; change it to?\n\nclass Imp;\n  rand bit       x;\n  rand bit [1:0] y;\n  constraint c {\n    (x == 0) -> (y == 0);\n  }\nendclass",
            "opts": [
              "1/8 without solve...before; 1/5 with solve x before y",
              "1/2 without solve...before; 1/5 with solve x before y",
              "1/4 without solve...before; 1/4 with solve x before y",
              "1/5 without solve...before; 1/2 with solve x before y"
            ],
            "ans": 3,
            "exp": "There are 5 legal (x, y) pairs: (0,0), (1,0), (1,1), (1,2), (1,3) , so uniform solving gives 1/5 each. Adding solve x before y chooses x=0 with probability 1/2 first, forcing (0,0) to 1/2.",
            "topic": "Constrained Randomization",
            "diff": "Advanced"
          },
          {
            "q": "Why can the array-sum constraint below fail or behave unexpectedly without a cast?\n\nclass Strobe;\n  rand bit strobe[10];\n  constraint c { strobe.sum() == 4; }\nendclass",
            "opts": [
              "strobe.sum() is 1-bit wide unless widened by a cast like with (int'(item)) or a sized context",
              "Dynamic reduction methods like sum() cannot be used inside constraint blocks at all",
              "Array elements default to 32-bit signed integers, causing overflow above 2^31",
              "Unpacked arrays must use associative indices before calling sum()"
            ],
            "ans": 0,
            "exp": "The sum() reduction method uses the element's width (1 bit for bit ), so strobe.sum() wraps modulo 2 unless widened via strobe.sum() with (int'(item)) == 4 .",
            "topic": "Constrained Randomization",
            "diff": "Advanced"
          },
          {
            "q": "Why are local variables used inside the SVA property below?\n\nproperty p_pipe;\n  logic [7:0] d;\n  @(posedge clk) (wr, d = wdata) |-> ##4 (rdata == d);\nendproperty",
            "opts": [
              "To share a single global value across all modules in $unit",
              "To capture a signal value at the start of each overlapping pipeline thread independently",
              "To make the concurrent assertion directly synthesizable to FPGA LUTs",
              "To asynchronously abort the property whenever rdata changes"
            ],
            "ans": 1,
            "exp": "Each assertion attempt gets its own private copy of d , allowing multiple back-to-back pipelined writes to be checked concurrently without overwriting each other.",
            "topic": "Assertions (SVA)",
            "diff": "Advanced"
          },
          {
            "q": "In a cross block, what does the statement below do?\n\nignore_bins no_wr_zero = binsof(cp_op) intersect {WRITE} &&\n                         binsof(cp_len) intersect {0};",
            "opts": [
              "Ignores every single bin where cp_op is WRITE regardless of cp_len",
              "Excludes all combinations except WRITE with length 0",
              "Excludes only the cross bin(s) where cp_op is WRITE AND cp_len is 0",
              "Reports a runtime fatal error whenever cp_op == WRITE && cp_len == 0 occurs"
            ],
            "ans": 2,
            "exp": "binsof() intersect {} selects specific coverpoint bins, and && narrows the exclusion to the exact invalid cross combination.",
            "topic": "Functional Coverage",
            "diff": "Advanced"
          },
          {
            "q": "Why are Callbacks used in reusable testbench components such as Drivers and Monitors?",
            "opts": [
              "To synthesize configurable hardware hooks into ASIC standard cells",
              "To replace virtual interfaces inside clocking blocks",
              "To disable all SystemVerilog assertions without recompiling",
              "To provide extension hooks for error injection, coverage sampling, or scoreboard notification without editing the base component"
            ],
            "ans": 3,
            "exp": "Callbacks let individual tests register custom pre/post hooks (e.g., pre_tx , post_rx ) while keeping the environment code untouched.",
            "topic": "Testbench Architecture",
            "diff": "Advanced"
          },
          {
            "q": "What is the difference between a pure and a context imported DPI-C function?",
            "opts": [
              "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
              "pure functions can run in zero time; context functions must always consume #1 delay",
              "pure functions are written in SystemVerilog; context functions can only be written in Python",
              "context functions forbid calling SV tasks; pure functions allow exporting SV tasks"
            ],
            "ans": 0,
            "exp": "Declaring a C function pure allows aggressive compiler optimizations, while context is mandatory if the C code calls back into SystemVerilog or uses VPI/scope functions.",
            "topic": "DPI & C Interfacing",
            "diff": "Advanced"
          }
        ]
      },
      {
        "id": "sv_basic",
        "title": "Set 1: SystemVerilog Basic Foundations (58)",
        "questions": [
          {
            "q": "Which statement best explains when you must use wire instead of logic in SystemVerilog?",
            "opts": [
              "When a signal needs 4-state x/z values instead of 2-state 0/1",
              "Whenever a signal is assigned inside an always_ff block",
              "When declaring a multi-dimensional packed bus in an interface",
              "When a signal is driven by multiple structural drivers"
            ],
            "ans": 3,
            "exp": "logic is a 4-state variable type that allows only a single driver (procedural or continuous). When a net has multiple structural drivers (such as a bidirectional tristate bus), a net type like wire or tri is required for driver resolution.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbyte b = 127;\ninitial begin\n  b = b + 1;\n  $display(\"%0d\", b);\nend",
            "opts": [
              "-128",
              "128",
              "0",
              "255"
            ],
            "ans": 0,
            "exp": "byte is an 8-bit signed 2-state integer with range -128 to +127. Adding 1 to 127 ( 8'h7F ) wraps around in two's complement to 8'h80 , which is -128.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "What are the default initial values for uninitialized variables of types logic , bit , string , and a class handle respectively?",
            "opts": [
              "0, 0, \"0\", void",
              "x, 0, \"\", null",
              "z, x, null, 0",
              "x, x, null, null"
            ],
            "ans": 1,
            "exp": "4-state integral types default to 'x , 2-state integral types default to '0 , string defaults to the empty string \"\" , and class handles default to null .",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nlogic [3:0] a = 4'b10xz;\nbit   [3:0] b;\ninitial begin\n  b = a;\n  $display(\"%b\", b);\nend",
            "opts": [
              "10xz",
              "1011",
              "1000",
              "0000"
            ],
            "ans": 2,
            "exp": "When converting a 4-state value to a 2-state type ( bit ), every x and z bit is automatically converted to 0 .",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nlogic [15:0] a;\ninitial begin\n  a = '1;\n  $display(\"%h\", a);\nend",
            "opts": [
              "0001",
              "000f",
              "xxxx",
              "ffff"
            ],
            "ans": 3,
            "exp": "The unbased unsized fill literal '1 fills all bits of the target vector with 1 , yielding 16'hffff .",
            "topic": "Literals & Operators",
            "diff": "Basic"
          },
          {
            "q": "What is the key difference between int and integer in SystemVerilog?",
            "opts": [
              "int is 2-state and integer is 4-state",
              "int is 64-bit unsigned; integer is 32-bit unsigned",
              "int is only allowed in testbenches; integer is strictly 2-state",
              "int defaults to x at time 0; integer defaults to 0"
            ],
            "ans": 0,
            "exp": "Both are 32-bit signed types, but int is 2-state (0/1, defaults to 0) whereas integer is 4-state (0/1/x/z, defaults to x).",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint a, b;\ninitial begin\n  a = 3.5;\n  b = -1.5;\n  $display(\"%0d %0d\", a, b);\nend",
            "opts": [
              "3 -1",
              "4 -2",
              "3 -2",
              "4 -1"
            ],
            "ans": 1,
            "exp": "Converting real to an integer rounds to the nearest integer rather than truncating, with ties ( .5 ) rounded away from zero.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbit [0:0] a = 1;\nbit [7:0] b;\ninitial begin\n  $display(\"%0d\", a + a);\n  b = a + a;\n  $display(\"%0d\", b);\nend",
            "opts": [
              "2 then 2",
              "0 then 0",
              "0 then 2",
              "2 then 0"
            ],
            "ans": 2,
            "exp": "In $display(\"%0d\", a + a) , a + a is self-determined and evaluated at 1-bit width, overflowing 1 + 1 to 0 . In b = a + a , the 8-bit LHS expands the context width to 8 bits, producing 2 .",
            "topic": "Literals & Operators",
            "diff": "Basic"
          },
          {
            "q": "Which system function returns 1 if any bit of an expression is X or Z ?",
            "opts": [
              "$onehot()",
              "$isx()",
              "$countones()",
              "$isunknown()"
            ],
            "ans": 3,
            "exp": "$isunknown(expr) returns 1'b1 if any bit in expr is x or z , and 1'b0 otherwise.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "What is the key difference between wire w = a & b; and logic v = a & b; ?",
            "opts": [
              "wire w = a & b is a continuous assignment; logic v = a & b is a one-time initialization",
              "wire initializes only at time 0; logic continuously tracks a & b",
              "Both behave identically as continuous assignments",
              "logic v = a & b creates a compile error in SystemVerilog"
            ],
            "ans": 0,
            "exp": "An assignment in a net declaration creates an implicit continuous assignment that updates whenever a or b changes. An assignment in a variable declaration only initializes v once before time-0 procedures start.",
            "topic": "Data Types",
            "diff": "Basic"
          },
          {
            "q": "In the declaration below, how are the packed and unpacked dimensions organized?\n\nbit [3:0][7:0] arr [5];",
            "opts": [
              "An unpacked array of 5 elements, each being 4 packed 8-bit bytes",
              "A 5-bit packed vector of 4 × 8 unpacked matrices",
              "5 unpacked integers, each zero-padded to 32 bits",
              "4 unpacked elements of 5 × 8 bit slices"
            ],
            "ans": 0,
            "exp": "Dimensions before the identifier ( [3:0][7:0] ) are packed (contiguous 32-bit vector of four 8-bit bytes); dimensions after the identifier ( [5] ) are unpacked (5 elements indexed 0 to 4 ).",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbit [3:0][7:0] pkt = 32'hCAFE_BEEF;\ninitial begin\n  $display(\"%h %b\", pkt[2], pkt[0][0]);\nend",
            "opts": [
              "be 0",
              "fe 1",
              "ca 1",
              "ef 0"
            ],
            "ans": 1,
            "exp": "Byte 3 is CA , byte 2 is FE , byte 1 is BE , and byte 0 is EF ( 8'b1110_1111 ). Thus pkt[2] is fe and pkt[0][0] (LSB of EF ) is 1 .",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "What happens when you read an out-of-bounds element from an unpacked int array versus an unpacked logic [7:0] array?",
            "opts": [
              "Both throw a fatal out-of-bounds runtime exception",
              "Returns -1 for int and 8'hzz for logic [7:0]",
              "Returns 0 for int and 8'hxx for logic [7:0]",
              "Wraps modulo the array size and reads index 0"
            ],
            "ans": 2,
            "exp": "Reading an invalid or out-of-bounds index from any unpacked array returns the default initial value of the element's data type ( '0 for 2-state, 'x for 4-state).",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint d[];\ninitial begin\n  d = new[3]('{10, 20, 30});\n  d = new[5](d);\n  $display(\"%0d %0d %0d\", d.size(), d[2], d[4]);\nend",
            "opts": [
              "5 0 0",
              "3 30 0",
              "5 30 x",
              "5 30 0"
            ],
            "ans": 3,
            "exp": "new[5](d) resizes the dynamic array to 5 elements, preserves the first 3 existing elements (10, 20, 30), and pads the new elements (indices 3 and 4) with the default value 0 .",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint q[$] = {1, 2, 3};\ninitial begin\n  q.push_front(0);\n  q.push_back(4);\n  void'(q.pop_front());\n  $display(\"%0d %0d\", q[0], q[$]);\nend",
            "opts": [
              "1 4",
              "0 4",
              "1 3",
              "0 3"
            ],
            "ans": 0,
            "exp": "After push_front(0) : {0,1,2,3} . After push_back(4) : {0,1,2,3,4} . After pop_front() : {1,2,3,4} , so q[0] == 1 and q[$] == 4 .",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Why is an associative array preferred over a dynamic array when modeling a 32-bit addressable sparse memory?",
            "opts": [
              "Associative arrays support hardware synthesis while dynamic arrays do not",
              "Associative arrays allocate memory only for indices that are actually written",
              "Associative arrays have faster random arithmetic indexing than static packed buses",
              "Dynamic arrays cannot store integer values wider than 8 bits"
            ],
            "ans": 1,
            "exp": "A dynamic array allocates contiguous storage for the entire range, whereas an associative array uses a sparse structure (hash/tree) and allocates memory only for accessed addresses.",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint aa[int] = '{10:1, 20:2};\ninitial begin\n  $display(\"%0d %0d\", aa.exists(10), aa.exists(15));\nend",
            "opts": [
              "1 x",
              "10 0",
              "1 0",
              "1 1"
            ],
            "ans": 2,
            "exp": "exists(key) returns 1 if an entry exists for that key and 0 otherwise, without allocating a new entry.",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "What is the correct foreach syntax to iterate over both dimensions of int md[2][3]; in a single loop?",
            "opts": [
              "foreach (md[i][j])",
              "for (i, j : md)",
              "foreach (md; i; j)",
              "foreach (md[i, j])"
            ],
            "ans": 3,
            "exp": "In SystemVerilog, multi-dimensional foreach loop variables are comma-separated inside a single pair of brackets: foreach (md[i, j]) .",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "What return type do array locator methods like find() , find_index() , min() , and unique() always return?",
            "opts": [
              "A queue",
              "A fixed-size unpacked array",
              "A single scalar boolean bit (1 or 0)",
              "An associative array keyed by string"
            ],
            "ans": 0,
            "exp": "Array locator methods always return a queue (of elements or int indices) so they can cleanly return an empty queue {} when no elements match.",
            "topic": "Arrays & Queues",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nstring s = \"hello\\0world\";\ninitial begin\n  $display(\"%s %0d\", s, s.len());\nend",
            "opts": [
              "hello 5",
              "helloworld 10",
              "hello\\0world 11",
              "world 5"
            ],
            "ans": 1,
            "exp": "Unlike C, SystemVerilog string variables cannot contain the null character \\0 ; all \\0 characters in a string literal are stripped when assigned to a string .",
            "topic": "Strings & Enums",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nstring s1 = \"abc\", s2 = \"abc\";\ninitial begin\n  $display(\"%0d %0d\", (s1 == s2), s1.compare(s2));\nend",
            "opts": [
              "1 1",
              "0 0",
              "0 1",
              "1 0"
            ],
            "ans": 3,
            "exp": "== returns 1 for equal strings, whereas compare() follows C's strcmp() convention and returns 0 when strings are equal.",
            "topic": "Strings & Enums",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\ntypedef enum {A, B, C} abc_e;\nabc_e e = C;\ninitial begin\n  e = e.next();\n  $display(\"%s %0d\", e.name(), e);\nend",
            "opts": [
              "A 0",
              "C 2",
              "B 1",
              "Runtime error: cannot advance past last enum member"
            ],
            "ans": 0,
            "exp": "next() wraps around from the last enumeration member ( C ) back to the first member ( A , value 0 ).",
            "topic": "Strings & Enums",
            "diff": "Basic"
          },
          {
            "q": "Given the declarations below, which assignment is ILLEGAL?\n\ntypedef enum {RED, GREEN, BLUE} color_e;\ncolor_e c;\nint i = 5;\n\n// Options:\n// A) i = c;\n// B) c = c + 1;\n// C) c = color_e'(i);\n// D) void'($cast(c, 2));",
            "opts": [
              "i = c;",
              "c = c + 1;",
              "c = color_e'(i);",
              "void'($cast(c, 2));"
            ],
            "ans": 1,
            "exp": "Enumerated types are strongly typed: an enum auto-casts to an integral type in expressions, but assigning an integral expression back to an enum requires an explicit static cast or $cast .",
            "topic": "Strings & Enums",
            "diff": "Basic"
          },
          {
            "q": "Why is always_comb preferred over always @(*) for combinational RTL modeling?",
            "opts": [
              "always_comb infers sequential flip-flops when an else branch is omitted",
              "always_comb suppresses x-propagation and converts all variables to 2-state",
              "always_comb executes once at time 0 and includes signals read inside called functions",
              "always_comb allows multiple procedural blocks to drive the same variable safely"
            ],
            "ans": 2,
            "exp": "always_comb automatically executes at time 0 after initializations, adds signals read inside called functions to its sensitivity list, and enforces single-driver checks.",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "What does the unique case modifier check at simulation time?",
            "opts": [
              "That the case selector is strictly 1-bit wide",
              "That every branch uses non-blocking (<=) assignments",
              "That all case items share identical hardware delay",
              "That exactly one case item matches (no overlap and no missing match)"
            ],
            "ans": 3,
            "exp": "unique case issues a runtime warning if more than one case item matches or if no case item matches (when no default is present).",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "Why should you prefer const ref when passing a large read-only array into a function?",
            "opts": [
              "It avoids copying the entire array onto the stack while preventing accidental modification",
              "const ref automatically makes the array directly synthesizable to dual-port RAM",
              "const ref clones a 2-state local copy of the array in C memory",
              "const ref requires the subroutine to consume at least 1 clock cycle"
            ],
            "ans": 0,
            "exp": "ref passes a reference instead of copying the array by value, and const makes the compiler flag any accidental write to the array inside the function.",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "Find the output when cnt() is called three times in a row:\n\nfunction int cnt();\n  static int x = 0;\n  x++;\n  return x;\nendfunction\n\ninitial begin\n  $display(\"%0d %0d %0d\", cnt(), cnt(), cnt());\nend",
            "opts": [
              "1 1 1",
              "1 2 3",
              "0 1 2",
              "Compile error: static variables are illegal inside functions"
            ],
            "ans": 1,
            "exp": "Because x is static , it is initialized once before time 0 and retains its value across successive calls to cnt() .",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "Why is a void function preferred over a task for a debug print routine that consumes zero time?",
            "opts": [
              "A task cannot accept class handles or string arguments",
              "A void function automatically synthesizes into edge-triggered logic",
              "A void function can be called from both functions and tasks",
              "A void function executes concurrently in a separate Reactive thread"
            ],
            "ans": 2,
            "exp": "Tasks cannot be called directly from functions (such as pre_randomize or post_randomize ), whereas a void function can be called anywhere.",
            "topic": "Procedural & Subroutines",
            "diff": "Basic"
          },
          {
            "q": "What is the role of a modport inside a SystemVerilog interface ?",
            "opts": [
              "To allocate dynamic queues of transactions across clock cycles",
              "To serialize parallel bus wires into a single differential pair",
              "To override module parameters at runtime during simulation",
              "To group a subset of interface signals and define their directions for a connected block"
            ],
            "ans": 3,
            "exp": "Modports provide directional views (e.g., DUT , TB , MONITOR ) of an interface so the compiler can enforce input/output direction checks.",
            "topic": "Interfaces & Clocking",
            "diff": "Basic"
          },
          {
            "q": "Which restriction applies to a final block in SystemVerilog?",
            "opts": [
              "It cannot consume simulation time or schedule events",
              "It executes only at time 0 before any initial block begins",
              "It can only appear inside SystemVerilog program blocks, never modules",
              "It runs automatically on every negative clock edge throughout simulation"
            ],
            "ans": 0,
            "exp": "final blocks execute like functions in zero time right before simulation exits; delays, event controls, and nonblocking assignments are illegal inside them.",
            "topic": "Interfaces & Clocking",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\npackage P;\n  int x = 10;\nendpackage\n\nmodule M;\n  import P::*;\n  int x = 20;\n  initial begin\n    $display(\"%0d %0d\", x, P::x);\n  end\nendmodule",
            "opts": [
              "10 10",
              "Compile error: name collision between P::x and M.x",
              "20 10",
              "20 20"
            ],
            "ans": 2,
            "exp": "A wildcard import ( import P::*; ) only imports symbols that are not locally declared. The local x (20) shadows P::x , while explicit P::x accesses 10.",
            "topic": "Packages & Scope",
            "diff": "Basic"
          },
          {
            "q": "In the SystemVerilog stratified event scheduler, what is the correct execution order of the main simulation regions within one time slot?",
            "opts": [
              "Active -> Observed -> NBA -> Reactive -> Postponed -> Preponed",
              "Preponed -> Active -> Inactive -> NBA -> Observed -> Reactive -> Postponed",
              "Preponed -> Reactive -> NBA -> Active -> Inactive -> Postponed",
              "Observed -> Active -> Inactive -> Preponed -> NBA -> Postponed"
            ],
            "ans": 1,
            "exp": "Design code runs in Active/Inactive/NBA, concurrent assertions evaluate in Observed, testbench/program code runs in Reactive, and read-only monitors run in Postponed.",
            "topic": "Event Scheduling",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint a = 1;\ninitial begin\n  a <= 2;\n  $display(\"D:%0d\", a);\n  $strobe (\"S:%0d\", a);\nend",
            "opts": [
              "D:1 S:2",
              "D:2 S:2",
              "D:1 S:1",
              "D:2 S:1"
            ],
            "ans": 0,
            "exp": "$display executes immediately in the Active region before the nonblocking update ( a <= 2 ) occurs in the NBA region, whereas $strobe executes in the Postponed region after all updates settle.",
            "topic": "Event Scheduling",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nlogic a;\ninitial begin\n  a <= 0;\n  a <= 1;\n  #1 $display(\"%0b\", a);\nend",
            "opts": [
              "0",
              "x",
              "Non-deterministic simulator race between 0 and 1",
              "1"
            ],
            "ans": 3,
            "exp": "Nonblocking assignments in the same begin...end block are guaranteed to update in FIFO execution order in the NBA region, so a becomes 0 then 1 .",
            "topic": "Event Scheduling",
            "diff": "Basic"
          },
          {
            "q": "What happens when you run the following SystemVerilog code?\n\nclass Pkt;\n  int id;\nendclass\n\ninitial begin\n  Pkt p;\n  p.id = 5;\n  $display(\"%0d\", p.id);\nend",
            "opts": [
              "Prints 5",
              "Prints 0 (auto-allocated)",
              "Null handle dereference runtime error",
              "Prints x"
            ],
            "ans": 2,
            "exp": "Class handle p is initialized to null . Accessing p.id before constructing an object with p = new(); causes a null-object dereference runtime error.",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nclass C;\n  static int cnt = 0;\n  int id;\n  function new();\n    id = cnt++;\n  endfunction\nendclass\n\ninitial begin\n  C a = new(), b = new();\n  $display(\"%0d %0d %0d\", a.id, b.id, C::cnt);\nend",
            "opts": [
              "0 0 0",
              "0 1 2",
              "0 0 2",
              "1 2 2"
            ],
            "ans": 1,
            "exp": "cnt is shared across all instances of C . First new() sets a.id = 0 ( cnt becomes 1); second sets b.id = 1 ( cnt becomes 2).",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the default storage lifetime of local variables declared inside a class method, and what is the default visibility of class members?",
            "opts": [
              "automatic lifetime; public visibility",
              "static lifetime; private visibility",
              "static lifetime; protected visibility",
              "automatic lifetime; local visibility"
            ],
            "ans": 0,
            "exp": "Class methods always default to automatic lifetime, and all class properties/methods are public unless explicitly marked local or protected .",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between local and protected class members?",
            "opts": [
              "local is only for static methods; protected is only for constraints",
              "protected hides members even from subclasses; local exposes them to subclasses",
              "local makes a property constant; protected allows external module ports to write it",
              "local is accessible only inside the same class; protected is accessible in the same class and derived subclasses"
            ],
            "ans": 3,
            "exp": "Both restrict external access, but protected allows derived (extended) classes to access the member while local hides it even from subclasses.",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "How do you resolve a forward reference when class A contains a handle to class B , and class B is defined after class A ?",
            "opts": [
              "extern class B;",
              "virtual class B;",
              "Use typedef class B; before class A",
              "import class B;"
            ],
            "ans": 2,
            "exp": "A forward class declaration ( typedef class B; ) informs the compiler that B is a class type whose full definition appears later in the same scope.",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "What happens when a class method is declared extern inside the class body?",
            "opts": [
              "The method is compiled as a C function via DPI-C",
              "Its prototype is inside the class and its implementation is written outside using ClassName::method_name",
              "The method cannot be overridden in any child subclass",
              "The method must execute in a separate simulation file without access to class fields"
            ],
            "ans": 1,
            "exp": "Out-of-block declarations keep class definitions compact and readable while keeping the method in the class's scope via :: .",
            "topic": "OOP & Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between sem.get(1) and sem.try_get(1) on a semaphore with 0 available keys?",
            "opts": [
              "Both block until another thread calls put(1)",
              "get(1) returns -1 immediately; try_get(1) blocks until available",
              "try_get(1) throws a fatal assertion failure when keys equal 0",
              "get(1) blocks until a key is available; try_get(1) returns 0 immediately without blocking"
            ],
            "ans": 3,
            "exp": "get() is a blocking task, whereas try_get() is a non-blocking function returning 1 on success and 0 if insufficient keys are available.",
            "topic": "Threads & IPC",
            "diff": "Basic"
          },
          {
            "q": "What happens when a producer calls mbx.put(tr) on a bounded mailbox mailbox #(Transaction) mbx = new(1); that already holds 1 item?",
            "opts": [
              "The oldest item in the mailbox is silently overwritten",
              "put() returns 0 immediately without blocking or inserting",
              "The producer blocks until a consumer removes an item with get()",
              "The mailbox dynamically doubles its bound to hold 2 items"
            ],
            "ans": 2,
            "exp": "Bounded mailboxes provide natural back-pressure: put() suspends the calling thread when the mailbox is full.",
            "topic": "Threads & IPC",
            "diff": "Basic"
          },
          {
            "q": "How does mbx.peek(tr) differ from mbx.get(tr) on a mailbox?",
            "opts": [
              "peek() removes the item while get() leaves a copy in the mailbox",
              "peek() copies the front item without removing it from the mailbox",
              "peek() is non-blocking even when the mailbox is empty, unlike try_get()",
              "peek() inspects the newest (tail) item instead of the oldest (head) item"
            ],
            "ans": 1,
            "exp": "Both block if the mailbox is empty, but peek() leaves the item at the head of the mailbox while get() removes it.",
            "topic": "Threads & IPC",
            "diff": "Basic"
          },
          {
            "q": "How does a randc variable differ from a rand variable?",
            "opts": [
              "randc cycles through all possible values in random order without repeating until every value is generated",
              "randc always increments values sequentially (0, 1, 2, 3...) without randomness",
              "randc variables ignore all constraint blocks declared inside the class",
              "randc can only be used on real numbers and strings, never bit vectors"
            ],
            "ans": 0,
            "exp": "rand samples with replacement (like rolling dice), whereas randc (random-cyclic) samples without replacement until a full permutation cycle completes.",
            "topic": "Constrained Randomization",
            "diff": "Basic"
          },
          {
            "q": "Why should you NEVER put an expression with side effects inside an immediate assertion?\n\nassert (pkt.randomize());  // Bad practice!\nassert (++cnt < 10);       // Bad practice!",
            "opts": [
              "Immediate assertions execute in the Observed region, delaying the side effect by 1 delta",
              "Side effects inside assert() trigger synthesis latch inference",
              "SystemVerilog always throws a compile error for function calls inside assert()",
              "If assertions are disabled for simulation performance, the side effect stops executing"
            ],
            "ans": 3,
            "exp": "Disabling assertions via $assertoff or simulator flags skips evaluating the assertion expression entirely, breaking functional testbench logic.",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "What is the exact difference between overlapping implication ( |-> ) and non-overlapping implication ( |=> ) in SVA?",
            "opts": [
              "|-> checks in the previous cycle; |=> checks 2 cycles later",
              "|-> is only for sequences; |=> is only for immediate assertions",
              "|-> checks the consequent starting in the SAME clock cycle as the antecedent match; |=> starts on the NEXT clock cycle",
              "|-> triggers a non-vacuous failure if antecedent is 0; |=> ignores antecedents"
            ],
            "ans": 2,
            "exp": "a |=> b is semantically identical to a |-> ##1 b .",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "In SVA, what is a vacuous pass for the assertion below?\n\nassert property (@(posedge clk) req |-> ##2 gnt);",
            "opts": [
              "When req is 1 and gnt rises cleanly 2 cycles later",
              "When req is 0 at a clock edge, so the implication succeeds without ever checking gnt",
              "When req is 1 and gnt fails to rise after 2 cycles",
              "When req and gnt remain 1 together for 10 consecutive cycles"
            ],
            "ans": 1,
            "exp": "Whenever the antecedent ( req ) is false, the implication passes vacuously. This is why coverage should never use implication.",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "When is $rose(sig) true in a concurrent assertion?",
            "opts": [
              "When the LSB of sig changed from 0, x, or z in the previous clock cycle to 1 in the current cycle",
              "When every bit of a multi-bit bus toggles to 1 simultaneously",
              "Only when sig changed specifically from 1'b0 (never x/z) to 1'b1",
              "At the exact Active-region delta cycle before the clock edge arrives"
            ],
            "ans": 0,
            "exp": "Sampled value functions inspect only the LSB of their expression; $rose checks that the previous sampled LSB was not 1 and the current sampled LSB is 1.",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "What is the difference between $onehot(v) and $onehot0(v) when v == 4'b0000 ?",
            "opts": [
              "$onehot returns 1; $onehot0 returns 0",
              "Both return 1",
              "Both return 0",
              "$onehot returns 0; $onehot0 returns 1"
            ],
            "ans": 3,
            "exp": "$onehot requires exactly one bit to be 1; $onehot0 allows at most one bit to be 1 (so all-zeros is valid).",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "What does $past(sig, 2) return in an SVA property clocked by @(posedge clk) ?",
            "opts": [
              "The future value of sig 2 cycles ahead",
              "A bitwise shift right by 2 on sig",
              "The sampled value of sig 2 clocking events ago",
              "Whether sig stayed high for at least 2 cycles"
            ],
            "ans": 2,
            "exp": "$past(expr, num_ticks) retrieves the sampled value of expr from num_ticks clock ticks earlier (default is 1).",
            "topic": "Assertions (SVA)",
            "diff": "Basic"
          },
          {
            "q": "What is the fundamental difference between Code Coverage and Functional Coverage?",
            "opts": [
              "Code coverage is automatically extracted from RTL structure; functional coverage is user-written to track verification plan features",
              "Code coverage checks assertions; functional coverage counts simulator CPU cycles",
              "Functional coverage is generated automatically from RTL; code coverage is hand-written",
              "100% code coverage guarantees 100% of specification requirements are verified"
            ],
            "ans": 0,
            "exp": "Code coverage measures how thoroughly the RTL lines/branches/FSMs were exercised; functional coverage measures whether all specification features and corner cases were tested.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "If you declare a coverpoint on an 8-bit variable with NO explicit bins and default options, how many automatic bins are created?\n\nbit [7:0] addr;\ncovergroup cg;\n  cp_addr: coverpoint addr;\nendgroup",
            "opts": [
              "256 bins (one per value)",
              "64 bins (each covering 4 values)",
              "16 bins (each covering 16 values)",
              "Compile error: explicit bins are mandatory for 8-bit vectors"
            ],
            "ans": 1,
            "exp": "option.auto_bin_max defaults to 64. Because addr has 256 possible values, SystemVerilog evenly distributes them across 64 auto-bins (4 values per bin).",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "In a coverpoint, what is the difference between these two bin declarations?\n\nbins low   = {[0:3]};\nbins low[] = {[0:3]};",
            "opts": [
              "low covers values 0 and 3 only; low[] covers values 1 and 2 only",
              "low[] creates a dynamic queue that only triggers on out-of-range errors",
              "low creates 1 single bin for values 0..3; low[] creates 4 separate bins (one each for 0, 1, 2, 3)",
              "Both create 4 separate bins with identical coverage goals"
            ],
            "ans": 2,
            "exp": "Adding empty brackets [] creates an array of individual bins—one per value in the range—requiring all 4 values to be hit for 100% coverage.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "How do ignore_bins and illegal_bins behave differently when a matching value is sampled?",
            "opts": [
              "Both exclude the bin and terminate simulation on hit",
              "ignore_bins reports a warning; illegal_bins merges hits into auto bins",
              "illegal_bins is only valid inside cross blocks; ignore_bins works everywhere",
              "ignore_bins silently excludes the value from coverage; illegal_bins excludes it AND reports a runtime error"
            ],
            "ans": 3,
            "exp": "Use ignore_bins for valid-but-untracked values and illegal_bins to catch values that should never occur.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "How do you disable sampling of a specific coverpoint during reset ( rst == 1 )?\n\ncp_op: coverpoint op iff (!rst);",
            "opts": [
              "Add iff (!rst) to the coverpoint declaration",
              "Place disable iff (!rst); inside the coverpoint braces",
              "Set option.rst_mask = 1; inside the covergroup",
              "Wrap the coverpoint inside an always @(negedge rst) block"
            ],
            "ans": 0,
            "exp": "The iff guard condition prevents the coverpoint (or bin) from sampling whenever the condition evaluates to false.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "Given two coverpoints cp_a (4 bins) and cp_b (3 bins), how many cross bins does cross cp_a, cp_b; generate by default?",
            "opts": [
              "7 (sum of bins: 4 + 3)",
              "12",
              "4 (max bin count)",
              "64 (auto_bin_max default)"
            ],
            "ans": 1,
            "exp": "Cross coverage computes the Cartesian product of the bins of its constituent coverpoints: 4 × 3 = 12 cross bins.",
            "topic": "Functional Coverage",
            "diff": "Basic"
          },
          {
            "q": "In a layered SystemVerilog testbench, what is the primary responsibility of the Driver versus the Monitor?",
            "opts": [
              "Driver checks RTL outputs against a reference model; Monitor injects clock jitter",
              "Driver passively reads pins; Monitor actively drives stimulus vectors onto the interface",
              "Driver converts transactions into pin-level DUT stimulus; Monitor passively observes DUT pins and reconstructs transactions",
              "Both drive and sample the same DUT signals to implement bidirectional protocols"
            ],
            "ans": 2,
            "exp": "Drivers actively stimulate DUT inputs at the signal layer, while Monitors passively sample pins without ever driving them, sending observed transactions to the scoreboard and coverage collector.",
            "topic": "Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the chandle data type used for in SystemVerilog?",
            "opts": [
              "Representing 128-bit IEEE floating-point numbers in RTL",
              "Declaring bidirectional virtual interfaces between modules and classes",
              "Implementing constant parameter handles in generate loops",
              "Storing opaque C/C++ pointers passed across the Direct Programming Interface (DPI)"
            ],
            "ans": 3,
            "exp": "A chandle defaults to null , cannot be used in arithmetic or ports, and safely holds foreign-language pointers across DPI calls.",
            "topic": "DPI & C Interfacing",
            "diff": "Basic"
          }
        ]
      },
      {
        "id": "sv_inter",
        "title": "Set 2: SystemVerilog Intermediate Practice (58)",
        "questions": [
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbit one[6] = '{0, 1, 0, 1, 0, 1};\nint a, b;\ninitial begin\n  a = one.sum();\n  b = one.sum() with (int'(item));\n  $display(\"%0d %0d\", a, b);\nend",
            "opts": [
              "3 3",
              "1 3",
              "1 1",
              "6 6"
            ],
            "ans": 1,
            "exp": "Without a with clause, one.sum() evaluates using the element's 1-bit width: (0+1+0+1+0+1) & 1 = 1 . Casting each element with int'(item) performs 32-bit addition, yielding 3 .",
            "topic": "Arrays & Queues",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint d[] = '{9, 1, 8, 3, 4, 4};\nint c;\ninitial begin\n  c = d.sum(x) with (x > 7);\n  $display(\"%0d\", c);\nend",
            "opts": [
              "2",
              "17 (9 + 8)",
              "9",
              "29 (sum of all elements)"
            ],
            "ans": 0,
            "exp": "With a boolean with expression, sum() adds the 1/0 boolean results ( {1, 0, 1, 0, 0, 0} ), effectively counting how many elements satisfy x > 7 (9 and 8, so 2).",
            "topic": "Arrays & Queues",
            "diff": "Intermediate"
          },
          {
            "q": "Given the declaration below, what is the initial value of st at time 0?\n\ntypedef enum {IDLE = 1, RUN, DONE} state_e;\nstate_e st;",
            "opts": [
              "IDLE (1)",
              "x (unknown)",
              "DONE (3)",
              "0 (an out-of-range value not in state_e)"
            ],
            "ans": 3,
            "exp": "An enum's default base type is int (2-state), which initializes to 0 . Because 0 is not assigned to any enum member, st starts with an invalid value.",
            "topic": "Strings & Enums",
            "diff": "Intermediate"
          },
          {
            "q": "In the packed structure below, what is the state-type (2-state vs 4-state) and which field occupies the MSBs?\n\nstruct packed {\n  bit   [3:0] a;\n  logic [3:0] b;\n} s;",
            "opts": [
              "2-state; b is the MSB",
              "4-state; b is the MSB",
              "4-state; a is the MSB",
              "2-state; a is the MSB"
            ],
            "ans": 2,
            "exp": "If any member of a packed struct is 4-state, the entire packed struct is treated as a 4-state vector. The first declared member ( a ) occupies the most significant bits.",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the main difference between a union packed and a union soft packed ?",
            "opts": [
              "union packed is synthesizable; union soft packed is forbidden in modules",
              "union packed requires all members to have the exact same bit width; union soft packed allows different widths",
              "union soft packed enforces runtime type-tag checks like union tagged",
              "union packed allows arbitrary differing widths; union soft packed forces 32-bit alignment"
            ],
            "ans": 1,
            "exp": "Hard packed unions require equal-sized members; soft packed unions size the union to the largest member and right-justify smaller members toward the LSBs.",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the primary purpose of a union tagged in SystemVerilog?",
            "opts": [
              "To enforce type safety so a value written as one member cannot be read as another member",
              "To dynamically resize union arrays at simulation runtime",
              "To convert 4-state logic fields into 2-state fields automatically",
              "To enable bidirectional cross-coverage across union members"
            ],
            "ans": 0,
            "exp": "A tagged union stores a hidden tag identifying the currently active member, preventing unsafe reinterpretation of bit patterns across different member types.",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "How does $cast(dest, src) behave when called as a function versus as a task upon an invalid cast?",
            "opts": [
              "As a task it returns 0; as a function it halts simulation immediately",
              "Both forms return 0 without any runtime error or warning",
              "Both forms trigger a fatal compile error before simulation starts",
              "As a function it returns 0 with no error; as a task it triggers a runtime error"
            ],
            "ans": 3,
            "exp": "When called as a function, $cast returns 1 on success and 0 on failure without erroring. When called as a task, a failed cast issues a runtime error and leaves dest unchanged.",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nbit [7:0] b;\ninitial begin\n  b = {<<4{8'b0011_0101}};\n  $display(\"%b\", b);\nend",
            "opts": [
              "10101100",
              "00110101",
              "01010011",
              "11001010"
            ],
            "ans": 2,
            "exp": "The left-shift streaming operator {<<4{...}} reverses the order of 4-bit slices (nibbles) without reversing the bits inside each nibble: 0011_0101 becomes 0101_0011 .",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nint h;\nbit [7:0] j[4] = '{8'h0a, 8'h0b, 8'h0c, 8'h0d};\ninitial begin\n  h = {<< byte {j}};\n  $display(\"%h\", h);\nend",
            "opts": [
              "0a0b0c0d",
              "0d0c0b0a",
              "d0c0b0a0",
              "5030b0a0"
            ],
            "ans": 1,
            "exp": "{<< byte {j}} streams the 4 bytes right-to-left in byte-sized chunks, reversing byte order (endian swap) into 32'h0d0c0b0a .",
            "topic": "Structs, Unions & Casting",
            "diff": "Intermediate"
          },
          {
            "q": "What are the argument directions of a and b in the task header below?\n\ntask automatic my_t(ref int arr[4], int a, b);\n  // ...\nendtask",
            "opts": [
              "ref and ref",
              "input and input",
              "ref and input",
              "output and inout"
            ],
            "ans": 0,
            "exp": "Argument directions are sticky in SystemVerilog subroutine headers. Because ref was specified for arr and no new direction was given before a , both a and b inherit ref .",
            "topic": "Procedural & Subroutines",
            "diff": "Intermediate"
          },
          {
            "q": "What is required in order to pass an argument by ref to a SystemVerilog task or function?",
            "opts": [
              "The subroutine must have automatic lifetime",
              "The argument must be declared as a 4-state reg or wire",
              "The subroutine must be declared static",
              "The subroutine must consume at least #1 of simulation delay"
            ],
            "ans": 0,
            "exp": "The IEEE 1800 LRM mandates that ref arguments can only be used in subroutines with automatic lifetime (such as task automatic , class methods, or routines inside program automatic ).",
            "topic": "Procedural & Subroutines",
            "diff": "Intermediate"
          },
          {
            "q": "Can a SystemVerilog function call a task ?",
            "opts": [
              "Yes, directly as long as the task is declared automatic",
              "Yes, if the task is spawned inside a fork...join_none block",
              "No — any reference to a task inside a function is a fatal syntax error",
              "Yes, provided the function returns void and uses blocking assignments"
            ],
            "ans": 1,
            "exp": "A function cannot block simulation time directly, but it may spawn a time-consuming task in a background thread using fork ... join_none .",
            "topic": "Procedural & Subroutines",
            "diff": "Intermediate"
          },
          {
            "q": "What are the default input and output skews of a SystemVerilog clocking block if no default skew is specified?",
            "opts": [
              "input #0, output #1step",
              "input #1, output #1",
              "input #1step, output #0",
              "input posedge, output negedge"
            ],
            "ans": 2,
            "exp": "By default, clocking blocks sample inputs at #1step (Preponed region, just before the clock edge) and drive outputs at #0 (in the current time slot after the edge).",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "Inside a testbench synchronized to clocking block cb , what is the difference between these two statements executed right on an active clock edge?\n\ncb.req <= ##0 1'b1;\ncb.req <= ##1 1'b1;",
            "opts": [
              "Both wait for the next clock edge and produce identical timing",
              "##0 is a compile error inside clocking block drives",
              "##0 samples inputs instead of driving outputs",
              "##0 drives in the current cycle; ##1 waits for the next active clock edge"
            ],
            "ans": 3,
            "exp": "If the clocking event has already occurred in the current time slot, ##0 drives immediately in that cycle, whereas ##1 always advances to the next active clock edge.",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "Why does a SystemVerilog program block forbid always blocks?",
            "opts": [
              "Programs represent finite tests that implicitly end when all initial blocks finish",
              "always blocks cannot execute in the Active region inside interfaces",
              "Programs automatically synthesize to combinational logic only",
              "Because program blocks forbid variables and only allow net types"
            ],
            "ans": 0,
            "exp": "A program block models a test entry point and terminates simulation when all its initial blocks complete. An always block runs forever and would prevent implicit completion.",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "Why should a clock generator be placed in a module rather than inside a program block?",
            "opts": [
              "Clock generators inside modules consume zero simulation time, unlike programs",
              "A clock in a program executes in the Reactive region, creating races with testbench drives",
              "program blocks forbid initial blocks, making clock toggles impossible",
              "Clocks in modules automatically run in the Postponed region"
            ],
            "ans": 1,
            "exp": "Design clocks belong in a module (Active region) so RTL updates settle in Active/NBA before the testbench reacts in the Reactive region.",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "How does a ref module port differ from an inout module port?",
            "opts": [
              "inout is strictly 2-state; ref is always 4-state",
              "ref ports synthesize into muxed bidirectional pads; inout ports do not",
              "ref shares a single variable by reference; inout connects nets with driver resolution",
              "ref supports multi-driver contention resolution; inout raises an error on multiple drivers"
            ],
            "ans": 2,
            "exp": "ref ports alias a single variable across hierarchy without driver resolution (not synthesizable), whereas inout ports connect bidirectional nets with strength resolution.",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "Why is declaring shared types and classes in a package preferred over placing them in $unit (compilation-unit scope)?",
            "opts": [
              "Declarations in $unit cannot be used inside classes or interfaces",
              "$unit compiles 10× slower and consumes extra waveform disk space",
              "$unit variables automatically synthesize into global chip reset pins",
              "$unit visibility depends on how files are grouped on the compiler command line"
            ],
            "ans": 3,
            "exp": "Compiling files together vs. separately changes what is inside $unit , making it non-portable. Packages provide explicit, portable namespaces imported anywhere.",
            "topic": "Packages & Scope",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you access a clocking block signal in a testbench with modport TEST as arbif.request instead of arbif.cb.request ?",
            "opts": [
              "It is a compile error if request is only exposed via clocking cb in the TEST modport",
              "Both forms behave identically and sample in the Preponed region",
              "It bypasses compile checks and samples directly in the Postponed region",
              "It forces the signal to drop all skews and convert to 2-state"
            ],
            "ans": 0,
            "exp": "When a modport lists clocking cb instead of raw signals, synchronous signals must be accessed through the clocking block prefix ( arbif.cb.request ).",
            "topic": "Interfaces & Clocking",
            "diff": "Intermediate"
          },
          {
            "q": "In which region is #1step sampling performed, and why is it race-free?",
            "opts": [
              "NBA region, immediately after sequential flip-flops update",
              "Active region, concurrently with module continuous assignments",
              "Reactive region, after program block drives settle",
              "Preponed region, before any net or variable changes in the current time slot"
            ],
            "ans": 3,
            "exp": "Sampling in the Preponed region captures the stable values from the end of the previous time slot before any clock-edge RTL updates begin.",
            "topic": "Event Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "What is strictly illegal to do inside the Postponed region?",
            "opts": [
              "Calling $display() or $strobe() to print settled values",
              "Writing to any net or variable or scheduling events in earlier regions of the current time slot",
              "Reading module signal values for debug monitoring",
              "Comparing sampled assertion outputs against expected masks"
            ],
            "ans": 1,
            "exp": "The Postponed region is strictly read-only to guarantee that $strobe , $monitor , and read-only PLI callbacks observe settled time-slot values.",
            "topic": "Event Scheduling",
            "diff": "Intermediate"
          },
          {
            "q": "Why is a static method inside a class forbidden from accessing non-static class properties?",
            "opts": [
              "Static methods can be called via ClassName::method() when no object instance exists",
              "Static methods run in zero time and cannot read automatic variables",
              "Static methods are private by default and invisible to instance properties",
              "Non-static properties are always constant parameters"
            ],
            "ans": 0,
            "exp": "Because static methods have no implicit this handle, they cannot refer to per-instance (non-static) properties.",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nclass Sub;\n  int x = 1;\nendclass\n\nclass Top;\n  Sub s = new();\nendclass\n\ninitial begin\n  Top t1 = new(), t2;\n  t2 = new t1;\n  t2.s.x = 9;\n  $display(\"%0d\", t1.s.x);\nend",
            "opts": [
              "1",
              "0",
              "Compile error: new t1 syntax is invalid for classes containing handles",
              "9"
            ],
            "ans": 3,
            "exp": "t2 = new t1 performs a shallow copy : it copies the handle s rather than cloning the Sub object, so both t1.s and t2.s point to the same Sub instance.",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nclass Base;\n  function void show();         $write(\"B \");  endfunction\n  virtual function void vshow(); $write(\"VB\"); endfunction\nendclass\n\nclass Child extends Base;\n  function void show();         $write(\"C \");  endfunction\n  virtual function void vshow(); $write(\"VC\"); endfunction\nendclass\n\ninitial begin\n  Base  b;\n  Child c = new();\n  b = c;\n  b.show();\n  b.vshow();\nend",
            "opts": [
              "C VC",
              "B VB",
              "B VC",
              "C VB"
            ],
            "ans": 2,
            "exp": "Non-virtual show() binds statically to the handle type ( Base -> B ). Virtual vshow() binds dynamically to the actual object type ( Child -> VC ).",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Which statement about an abstract class ( virtual class ) and pure virtual methods is TRUE?",
            "opts": [
              "An abstract class can be instantiated directly via new() for unit testing",
              "A pure virtual method has no body in the abstract class and must be implemented by concrete subclasses",
              "Pure virtual methods must contain a default fallback body inside the abstract class",
              "Only constraints can be pure virtual; tasks and functions cannot"
            ],
            "ans": 1,
            "exp": "An abstract class cannot be instantiated directly, and any non-abstract subclass must override all of its pure virtual methods.",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nclass Pkt;\n  int a = 1;\nendclass\n\ntask automatic mod(Pkt p);\n  p.a = 2;\n  p   = new();\n  p.a = 3;\nendtask\n\ninitial begin\n  Pkt t = new();\n  mod(t);\n  $display(\"%0d\", t.a);\nend",
            "opts": [
              "2",
              "3",
              "1",
              "Compile error: cannot reassign input class handle inside task"
            ],
            "ans": 0,
            "exp": "Handle p is passed by value (default input ). Modifying p.a = 2 mutates the original object, but reassigning p = new() only changes the local copy of the handle; t still points to the object where a == 2 .",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "When is $cast(child_h, base_h) required in OOP?",
            "opts": [
              "When assigning a child handle up to a base handle (upcasting)",
              "Whenever calling new() on a parameterized class",
              "Only when converting a string to an integer inside constraints",
              "When assigning a base handle to a child handle (downcasting)"
            ],
            "ans": 3,
            "exp": "Upcasting ( base_h = child_h ) is always legal implicitly, whereas downcasting requires runtime type verification via $cast .",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Why must super.new(...) be the first statement in a subclass constructor if the base class constructor requires arguments?",
            "opts": [
              "To delete any dangling base-class handles before creating the child",
              "To disable all inherited constraint blocks in the parent class",
              "To initialize the base class properties before the subclass constructor executes",
              "SystemVerilog forbids calling super.new() if arguments exist"
            ],
            "ans": 2,
            "exp": "SystemVerilog guarantees base-before-derived construction; if the base new() has required arguments, super.new(...) must be called first in the child's new() .",
            "topic": "OOP & Classes",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\ninitial begin\n  fork\n    #10 $write(\"A \");\n    #5  $write(\"B \");\n  join_any\n  $write(\"C \");\nend",
            "opts": [
              "A B C",
              "C B A",
              "B A C",
              "B C A"
            ],
            "ans": 3,
            "exp": "join_any unblocks as soon as the fastest thread finishes ( B at t=5), immediately executing C at t=5, while the remaining thread continues in the background and prints A at t=10.",
            "topic": "Threads & IPC",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\ninitial begin\n  for (int i = 0; i < 3; i++)\n    fork\n      $write(\"%0d \", i);\n    join_none\n  #1;\nend",
            "opts": [
              "3 3 3",
              "0 1 2",
              "2 1 0",
              "0 0 0"
            ],
            "ans": 0,
            "exp": "fork...join_none spawns threads that do not start until the parent process blocks (at #1 ). By then, the loop has finished and the single loop variable i equals 3 for all three threads.",
            "topic": "Threads & IPC",
            "diff": "Intermediate"
          },
          {
            "q": "How do you fix the loop-variable capture bug in the previous for ... fork ... join_none loop so it prints 0 1 2 ?\n\nfor (int i = 0; i < 3; i++) begin\n  automatic int j = i;\n  fork\n    $write(\"%0d \", j);\n  join_none\nend",
            "opts": [
              "Replace join_none with join_any while keeping i directly inside fork",
              "Declare static int j = i; outside the for loop",
              "Wrap the fork in a begin-end block with automatic int j = i; and print j",
              "Replace $write with $strobe inside the same loop"
            ],
            "ans": 2,
            "exp": "Declaring automatic int j = i; inside the loop body creates a fresh stack copy of j for every iteration before spawning each thread.",
            "topic": "Threads & IPC",
            "diff": "Intermediate"
          },
          {
            "q": "Find the output of the following SystemVerilog code:\n\nevent e;\ninitial begin\n  ->e;\nend\ninitial begin\n  wait(e.triggered);\n  $display(\"OK\");\nend",
            "opts": [
              "Always deadlocks because ->e fires before wait() starts",
              "Prints OK only 50% of the time due to simulator thread ordering",
              "Compile error: .triggered can only be used inside SVA properties",
              "Always prints OK"
            ],
            "ans": 3,
            "exp": "Unlike @(e) which misses a trigger if ->e happens earlier in the same time slot, e.triggered remains true for the entire time step, eliminating the time-0 race.",
            "topic": "Threads & IPC",
            "diff": "Intermediate"
          },
          {
            "q": "Why does the constraint below fail to enforce lo < med AND med < hi ?\n\nconstraint bad {\n  lo < med < hi;\n}",
            "opts": [
              "It evaluates left-to-right as ((lo < med) < hi), comparing a 1-bit boolean (0 or 1) to hi",
              "Constraint blocks require && instead of semicolons for comparisons",
              "The constraint solver forbids using < on rand variables",
              "Chained inequalities reverse precedence and solve hi first"
            ],
            "ans": 0,
            "exp": "SystemVerilog does not chain relational operators like Python. You must split it into two constraints: lo < med; med < hi; .",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "Given the two dist constraints below, what is the probability of picking 2 for src and dst respectively?\n\nconstraint c_dist {\n  src dist { 0 := 40, [1:3] := 60 };\n  dst dist { 0 :/ 40, [1:3] :/ 60 };\n}",
            "opts": [
              "60/100 and 20/220",
              "60/220 and 20/100",
              "20/100 and 20/100",
              "60/220 and 60/220"
            ],
            "ans": 1,
            "exp": "With := , each value in [1:3] gets weight 60 (total = 40+60+60+60 = 220). With :/ , weight 60 is divided equally across 1, 2, 3 (20 each; total = 40+60 = 100).",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "Why is the constraint block below guaranteed to set a = 0 ?\n\nconstraint c {\n  (a == 1) -> (b == 1);\n  b == 0;\n}",
            "opts": [
              "a remains unconstrained (50% 0, 50% 1) because implication only runs forward",
              "Randomization fails because b == 0 conflicts with (a == 1) -> (b == 1)",
              "Because SystemVerilog constraints are solved bidirectionally and (a==1)->(b==1) equals (!(a==1) || (b==1))",
              "The solver throws a circular-dependency error at runtime"
            ],
            "ans": 2,
            "exp": "Constraints are declarative and solved simultaneously. If b == 0 , the only way (a == 1) -> (b == 1) can hold true is for a == 0 .",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "What is the purpose of a soft constraint?\n\nconstraint c_def {\n  soft addr < 100;\n}",
            "opts": [
              "It forces randomization to succeed by truncating variables to 1 bit",
              "It slows down solving and locks the variable permanently across calls",
              "It overrides any inline randomize() with {} constraint automatically",
              "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it"
            ],
            "ans": 3,
            "exp": "soft constraints act as overridable defaults, preventing randomization failures when a test adds conflicting inline or extended-class constraints.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "In the inline randomization call below, what does local::addr refer to?\n\nint addr = 50;\nvoid'(t.randomize() with {\n  addr == local::addr;\n});",
            "opts": [
              "The variable 'addr' (50) in the calling scope outside the class",
              "The local property declared inside class T itself",
              "The global package parameter named addr",
              "A compile error: local:: is illegal inside inline constraints"
            ],
            "ans": 0,
            "exp": "Inside randomize() with {} , unqualified names search the randomized object's scope first. local:: explicitly targets the calling scope.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "What does calling pkt.randomize(null) do?",
            "opts": [
              "Resets all rand variables back to 0 or x",
              "Treats all variables as non-random state variables and checks whether all active constraints are currently satisfied",
              "Disables all constraints temporarily and picks pure uniform random values",
              "Deletes the object handle after freeing solver memory"
            ],
            "ans": 1,
            "exp": "Passing null turns randomize() into a constraint checker, returning 1 if current values satisfy all active constraints and 0 otherwise.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between pkt.c_valid.constraint_mode(0) and pkt.len.rand_mode(0) ?",
            "opts": [
              "constraint_mode(0) deletes the constraint permanently; rand_mode(0) disables assertions",
              "rand_mode(0) ignores all constraints mentioning len during future checks",
              "constraint_mode(0) disables a constraint block; rand_mode(0) freezes a variable as non-random while still checking it in active constraints",
              "Both methods do the exact same thing and disable constraint checking on len"
            ],
            "ans": 2,
            "exp": "rand_mode(0) stops the solver from modifying len , but any active constraint mentioning len must still be satisfied by its current value.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "Why can the constraint below produce unexpected values like a = -63, b = 127 or overflow wrap-around?\n\nclass P;\n  rand int a, b;\n  constraint c { a + b == 64; }\nendclass",
            "opts": [
              "Constraints on more than one variable always produce negative numbers",
              "int variables automatically synthesize to unsigned 16-bit buses in classes",
              "Addition (+) is forbidden inside SystemVerilog constraint blocks",
              "int is a 32-bit signed type, allowing negative values and 32-bit modular wrap-around"
            ],
            "ans": 3,
            "exp": "Signed 32-bit variables allow negative pairs and wrap-around sums (e.g., 32'h8000_0040 + 32'h8000_0000 == 64 ). Use appropriately sized unsigned bit vectors instead.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "In an extended class class Child extends Parent; , what happens if you define a constraint block with the EXACT same name as a constraint block in Parent ?",
            "opts": [
              "Both Parent and Child constraints are ANDed together",
              "The Child's constraint completely overrides (replaces) the Parent's constraint",
              "A fatal compile error occurs for duplicate constraint names",
              "The Parent's constraint takes priority and suppresses Child's constraint"
            ],
            "ans": 1,
            "exp": "Just like overriding a method, reusing a constraint block's name in a subclass replaces the base constraint; using a new name adds an additional constraint.",
            "topic": "Constrained Randomization",
            "diff": "Intermediate"
          },
          {
            "q": "What problem do deferred immediate assertions ( assert #0 or assert final ) solve compared to simple immediate assertions?",
            "opts": [
              "They allow temporal sequence operators like ##1 and |-> inside always_comb",
              "They automatically pause the simulation clock whenever an expression is false",
              "They eliminate false failures caused by combinational glitches within the same time slot",
              "They sample values in the Preponed region like concurrent assertions"
            ],
            "ans": 2,
            "exp": "Deferred assertions flush any pending failure reports if the enclosing process re-evaluates in the same time slot, reporting only once signals settle.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "Compare the three SVA repetition operators: a[*2] , a[->2] , and a[=2] . Which statement is TRUE?",
            "opts": [
              "[->2] requires 2 consecutive cycles; [*2] allows gaps; [=2] fails on 2nd match",
              "All three operators match identical cycle traces in every property",
              "[*2] allows non-consecutive matches; [=2] only matches consecutive cycles",
              "[*2] requires 2 consecutive cycles; [->2] ends immediately on the 2nd match; [=2] allows extra non-matching cycles after the 2nd match"
            ],
            "ans": 3,
            "exp": "[*N] is consecutive repetition, [->N] is goto (non-consecutive) repetition ending right on the Nth match, and [=N] is non-consecutive repetition allowing trailing zeros.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "For the SVA sequence a ##1 b[->2] ##1 c (starting with a=1 on Cycle 1), which trace of b matches if c=1 on Cycle 5?\n\nsequence s_goto;\n  a ##1 b[->2] ##1 c;\nendsequence",
            "opts": [
              "Cycle 2: b=1, Cycle 3: b=0, Cycle 4: b=1 (c=1 on Cycle 5)",
              "Cycle 2: b=1, Cycle 3: b=1, Cycle 4: b=0 (c=1 on Cycle 5)",
              "Cycle 2: b=0, Cycle 3: b=0, Cycle 4: b=0 (c=1 on Cycle 5)",
              "Cycle 2: b=1, Cycle 3: b=1, Cycle 4: b=1 (c=1 on Cycle 5)"
            ],
            "ans": 0,
            "exp": "Because b[->2] ends immediately on the 2nd occurrence of b=1 and is followed by ##1 c , the 2nd b=1 must occur on Cycle 4 so c=1 matches on Cycle 5.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "In SVA, how does seq1 intersect seq2 differ from seq1 and seq2 ?",
            "opts": [
              "and requires identical length; intersect only requires seq1 and seq2 to start together",
              "intersect requires both sequences to start AND end on the exact same cycle; and only requires them to start on the same cycle",
              "intersect requires seq1 and seq2 to be mutually exclusive (disjoint)",
              "There is no difference; intersect is just a deprecated alias for and"
            ],
            "ans": 1,
            "exp": "intersect enforces identical start and end times (equal length), whereas and succeeds as soon as the longer of the two sequences finishes.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "What does the SVA expression below check?\n\nen throughout (req ##[1:3] ack)",
            "opts": [
              "That en toggles on every cycle while req..ack are active",
              "That en is true only on the single cycle when ack asserts",
              "That en remains true on every clock cycle from req through ack inclusive",
              "That req and ack both stay 0 whenever en == 1"
            ],
            "ans": 2,
            "exp": "expr throughout seq requires the boolean condition en to hold on every cycle during the match of seq .",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "How is disable iff (rst) evaluated in a concurrent assertion?",
            "opts": [
              "Synchronously using the Preponed sampled value of rst at the next clock edge",
              "Only at the end of simulation in the Postponed region",
              "Once at time 0, remaining fixed for the duration of the run",
              "Asynchronously using the current value of rst, aborting any active evaluation immediately"
            ],
            "ans": 3,
            "exp": "Unlike the clocked property body (which uses Preponed sampled values), disable iff is asynchronous and uses the live current value of rst .",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "Why should you use cover property (a ##1 b); instead of cover property (a |-> ##1 b); when measuring assertion coverage?",
            "opts": [
              "Implication |-> can pass vacuously when a is 0, whereas sequence (a ##1 b) only hits when both a and b actually occur",
              "cover property cannot parse implication operators and throws a syntax error",
              "Sequence concatenation reports higher coverage percentages faster",
              "|-> forces the simulator to check the property in the Reactive region"
            ],
            "ans": 0,
            "exp": "Using sequence concatenation ensures a coverage hit is only recorded when the actual scenario takes place.",
            "topic": "Assertions (SVA)",
            "diff": "Intermediate"
          },
          {
            "q": "What does the transition bin below match?\n\nbins burst = (1 => 2[*3] => 0);",
            "opts": [
              "Value 1, followed by value 6, followed by value 0",
              "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
              "Value 1 or 2 repeated 3 times, ending on any non-zero value",
              "1 -> 2 -> 0 repeated 3 separate times in any order"
            ],
            "ans": 1,
            "exp": "2[*3] expands to 2 => 2 => 2 , so the full transition sequence is 1 => 2 => 2 => 2 => 0 .",
            "topic": "Functional Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "What does the wildcard bin below match in a 4-bit coverpoint?\n\nwildcard bins even = {4'b???0};",
            "opts": [
              "Only the exact values 0 and 15",
              "Only 4-state patterns containing actual x or z bits in the vector",
              "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)",
              "Any odd 4-bit number ending in 1"
            ],
            "ans": 2,
            "exp": "In wildcard bins , ? , x , and z act as don't-care wildcards matching both 0 and 1.",
            "topic": "Functional Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "When you only want cross cp_a, cp_b; to contribute to a covergroup's total coverage score (and NOT cp_a and cp_b individually), what should you set?\n\ncp_a: coverpoint a { option.weight = 0; }\ncp_b: coverpoint b { option.weight = 0; }\ncx_ab: cross cp_a, cp_b;",
            "opts": [
              "Set option.weight = 0; inside cp_a and cp_b",
              "Set option.goal = 0; on cp_a and cp_b",
              "Mark cp_a and cp_b with ignore_bins all = default;",
              "Declare cross cp_a, cp_b; outside the covergroup"
            ],
            "ans": 0,
            "exp": "Setting option.weight = 0 removes individual coverpoints from the weighted total while still allowing them to form the cross.",
            "topic": "Functional Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "If you instantiate the same covergroup in 4 separate port monitors, what must you set to track each instance's coverage separately in reports?",
            "opts": [
              "option.cross_num_print_missing = 1;",
              "option.per_instance = 1;",
              "type_option.merge_instances = 1;",
              "option.at_least = 4;"
            ],
            "ans": 1,
            "exp": "By default, SystemVerilog merges all instances of a covergroup type into a single type-level metric unless option.per_instance = 1 is enabled.",
            "topic": "Functional Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "What bug occurs in the generator loop below?\n\ntask run();\n  Transaction tr = new();\n  repeat (10) begin\n    void'(tr.randomize());\n    gen2drv.put(tr);\n  end\nendtask",
            "opts": [
              "The mailbox overflows at runtime after 1 iteration even when unbounded",
              "randomize() freezes all fields after the first call unless randc is used",
              "The mailbox fills with 10 handles pointing to the exact same object, so each randomize() overwrites in-flight transactions",
              "Compile error: Transaction cannot be constructed before a repeat loop"
            ],
            "ans": 2,
            "exp": "Because tr = new() is outside the loop, every put(tr) pushes the same handle. Constructing a new object (or cloning a blueprint) inside the loop fixes this.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "Why do OOP testbench classes (like Driver and Monitor) use a virtual interface instead of directly instantiating a physical interface ?",
            "opts": [
              "Virtual interfaces execute 5× faster in synthesis than physical interfaces",
              "Physical interfaces cannot declare logic signals or clocking blocks",
              "Classes are forbidden from accessing interface modports through virtual handles",
              "Interfaces are static hierarchy objects elaborated at compile time, whereas classes are dynamic objects created at run time"
            ],
            "ans": 3,
            "exp": "A virtual interface is a handle that bridges dynamic OOP testbench components to static hardware interface instances.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "In a layered testbench, what is the purpose of the Blueprint Pattern inside a Generator?\n\nclass Generator;\n  Transaction blueprint;\n  mailbox #(Transaction) gen2drv;\n\n  task run();\n    Transaction tr;\n    repeat (10) begin\n      void'(blueprint.randomize());\n      tr = blueprint.copy();\n      gen2drv.put(tr);\n    end\n  endtask\nendclass",
            "opts": [
              "It lets a test swap in a derived transaction subclass (with custom constraints or errors) without modifying the Generator code",
              "To prevent constraints from compiling until simulation reaches the final block",
              "To serialize transactions directly into a C binary file over DPI",
              "To bypass UVM factory type overrides completely"
            ],
            "ans": 0,
            "exp": "By randomizing and cloning a replaceable blueprint handle via a virtual copy() method, tests can inject extended transactions cleanly.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "In a self-checking testbench, what is the difference between a Reference Model (Predictor) and a Scoreboard / Checker ?",
            "opts": [
              "The predictor drives DUT pins; the scoreboard samples the RTL clock",
              "The predictor computes expected outputs from input transactions; the scoreboard/checker compares actual DUT outputs from the monitor against those expected outputs",
              "Both names refer identically to the Driver class generating pin-level stimulus",
              "The scoreboard synthesizes reference RTL; the predictor counts code coverage lines"
            ],
            "ans": 1,
            "exp": "Separating prediction from comparison keeps checking modular and allows out-of-order or latency-tolerant verification.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "Why should functional coverage data be discarded if a simulation run fails with errors?",
            "opts": [
              "SystemVerilog simulators automatically delete .ucdb files on the first $error",
              "Functional coverpoints raise syntax warnings during failing simulations",
              "A failing DUT may reach invalid states or corrupt transactions, producing misleading coverage metrics",
              "Failing tests artificially reduce code coverage percentages to zero"
            ],
            "ans": 2,
            "exp": "Coverage closure is only meaningful when gathered from passing simulations where the DUT behaved according to specification.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you use a typedef for a parameterized virtual interface?\n\ninterface bus_if #(parameter int W = 8) (input logic clk);\n  logic [W-1:0] data;\nendinterface\n\ntypedef virtual bus_if #(16) vbus16_t;",
            "opts": [
              "It dynamically changes parameter W on an already-elaborated interface at runtime",
              "It converts all packed signals inside bus_if into virtual 2-state integers",
              "It removes the need to connect clock signals in the top testbench module",
              "It ensures the virtual interface handle matches the exact parameter specialization (W = 16) of the physical interface"
            ],
            "ans": 3,
            "exp": "Virtual interface handles must match the exact parameter values of the physical interface instance they bind to; a typedef avoids mismatch errors.",
            "topic": "Testbench Architecture",
            "diff": "Intermediate"
          }
        ]
      },
      {
        "id": "sv_adv",
        "title": "Set 3: SystemVerilog Advanced Concepts (9)",
        "questions": [
          {
            "q": "In the parameterized class below, how many copies of count exist if you specialize Stack#(int) and Stack#(byte) ?\n\nclass Stack #(type T = int);\n  static int count;\nendclass",
            "opts": [
              "Two separate copies: one for Stack#(int) and one for Stack#(byte)",
              "One single shared copy of count across all Stack specializations",
              "Zero copies — static properties are illegal inside parameterized classes",
              "One copy per constructed object instance created with new()"
            ],
            "ans": 0,
            "exp": "Each unique specialization of a parameterized class creates its own distinct class type with its own independent static properties.",
            "topic": "OOP & Classes",
            "diff": "Advanced"
          },
          {
            "q": "What is the key advantage of an interface class ( implements ) over standard single inheritance ( extends )?",
            "opts": [
              "Interface classes allow a single base class to inherit module wires directly",
              "A class can implement multiple interface classes, achieving multiple-inheritance polymorphism",
              "Interface classes support non-virtual static variables and protected constructors",
              "Interface classes are directly synthesizable into Verilog RTL modules"
            ],
            "ans": 1,
            "exp": "SystemVerilog supports single class inheritance via extends , but a class can implements any number of interface class contracts containing pure virtual methods.",
            "topic": "OOP & Classes",
            "diff": "Advanced"
          },
          {
            "q": "What is the danger of calling disable fork; directly inside a task that already has other background threads running?",
            "opts": [
              "It only kills threads inside other modules while leaving local threads alive",
              "It permanently blocks until all child threads finish cleanly",
              "It kills ALL child threads spawned by the current process, not just the most recent fork block",
              "It converts fork...join_none blocks into sequential begin...end blocks"
            ],
            "ans": 2,
            "exp": "To restrict disable fork; to a specific group of threads, isolate the inner fork...join_any inside a protective outer fork begin ... end join guard block.",
            "topic": "Threads & IPC",
            "diff": "Advanced"
          },
          {
            "q": "What is the probability of (x == 0, y == 0) WITHOUT solve...before , and what does adding solve x before y; change it to?\n\nclass Imp;\n  rand bit       x;\n  rand bit [1:0] y;\n  constraint c {\n    (x == 0) -> (y == 0);\n  }\nendclass",
            "opts": [
              "1/8 without solve...before; 1/5 with solve x before y",
              "1/2 without solve...before; 1/5 with solve x before y",
              "1/4 without solve...before; 1/4 with solve x before y",
              "1/5 without solve...before; 1/2 with solve x before y"
            ],
            "ans": 3,
            "exp": "There are 5 legal (x, y) pairs: (0,0), (1,0), (1,1), (1,2), (1,3) , so uniform solving gives 1/5 each. Adding solve x before y chooses x=0 with probability 1/2 first, forcing (0,0) to 1/2.",
            "topic": "Constrained Randomization",
            "diff": "Advanced"
          },
          {
            "q": "Why can the array-sum constraint below fail or behave unexpectedly without a cast?\n\nclass Strobe;\n  rand bit strobe[10];\n  constraint c { strobe.sum() == 4; }\nendclass",
            "opts": [
              "strobe.sum() is 1-bit wide unless widened by a cast like with (int'(item)) or a sized context",
              "Dynamic reduction methods like sum() cannot be used inside constraint blocks at all",
              "Array elements default to 32-bit signed integers, causing overflow above 2^31",
              "Unpacked arrays must use associative indices before calling sum()"
            ],
            "ans": 0,
            "exp": "The sum() reduction method uses the element's width (1 bit for bit ), so strobe.sum() wraps modulo 2 unless widened via strobe.sum() with (int'(item)) == 4 .",
            "topic": "Constrained Randomization",
            "diff": "Advanced"
          },
          {
            "q": "Why are local variables used inside the SVA property below?\n\nproperty p_pipe;\n  logic [7:0] d;\n  @(posedge clk) (wr, d = wdata) |-> ##4 (rdata == d);\nendproperty",
            "opts": [
              "To share a single global value across all modules in $unit",
              "To capture a signal value at the start of each overlapping pipeline thread independently",
              "To make the concurrent assertion directly synthesizable to FPGA LUTs",
              "To asynchronously abort the property whenever rdata changes"
            ],
            "ans": 1,
            "exp": "Each assertion attempt gets its own private copy of d , allowing multiple back-to-back pipelined writes to be checked concurrently without overwriting each other.",
            "topic": "Assertions (SVA)",
            "diff": "Advanced"
          },
          {
            "q": "In a cross block, what does the statement below do?\n\nignore_bins no_wr_zero = binsof(cp_op) intersect {WRITE} &&\n                         binsof(cp_len) intersect {0};",
            "opts": [
              "Ignores every single bin where cp_op is WRITE regardless of cp_len",
              "Excludes all combinations except WRITE with length 0",
              "Excludes only the cross bin(s) where cp_op is WRITE AND cp_len is 0",
              "Reports a runtime fatal error whenever cp_op == WRITE && cp_len == 0 occurs"
            ],
            "ans": 2,
            "exp": "binsof() intersect {} selects specific coverpoint bins, and && narrows the exclusion to the exact invalid cross combination.",
            "topic": "Functional Coverage",
            "diff": "Advanced"
          },
          {
            "q": "Why are Callbacks used in reusable testbench components such as Drivers and Monitors?",
            "opts": [
              "To synthesize configurable hardware hooks into ASIC standard cells",
              "To replace virtual interfaces inside clocking blocks",
              "To disable all SystemVerilog assertions without recompiling",
              "To provide extension hooks for error injection, coverage sampling, or scoreboard notification without editing the base component"
            ],
            "ans": 3,
            "exp": "Callbacks let individual tests register custom pre/post hooks (e.g., pre_tx , post_rx ) while keeping the environment code untouched.",
            "topic": "Testbench Architecture",
            "diff": "Advanced"
          },
          {
            "q": "What is the difference between a pure and a context imported DPI-C function?",
            "opts": [
              "pure functions depend only on their input arguments with no side effects; context functions can call exported SystemVerilog routines and access SV scope",
              "pure functions can run in zero time; context functions must always consume #1 delay",
              "pure functions are written in SystemVerilog; context functions can only be written in Python",
              "context functions forbid calling SV tasks; pure functions allow exporting SV tasks"
            ],
            "ans": 0,
            "exp": "Declaring a C function pure allows aggressive compiler optimizations, while context is mandatory if the C code calls back into SystemVerilog or uses VPI/scope functions.",
            "topic": "DPI & C Interfacing",
            "diff": "Advanced"
          }
        ]
      }
    ]
  },
  "uvm": {
    "title": "UVM Architecture (IEEE 1800.2)",
    "topics": [
      {
        "id": "uvm_all",
        "title": "All UVM 1.2 Questions (200 Progressive Bank)",
        "questions": [
          {
            "q": "Which base class sits at the very root of the entire UVM class hierarchy?",
            "opts": [
              "uvm_component",
              "uvm_object",
              "uvm_void",
              "uvm_root"
            ],
            "ans": 2,
            "exp": "uvm_void is the abstract root base class from which uvm_object and all other UVM classes inherit.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Which two classes inherit directly from uvm_object in the core UVM hierarchy?",
            "opts": [
              "uvm_env and uvm_test",
              "uvm_driver and uvm_monitor",
              "uvm_report_object (leading to uvm_component) and uvm_transaction",
              "uvm_reg and uvm_mem"
            ],
            "ans": 2,
            "exp": "uvm_object splits into structural hierarchy via uvm_report_object -> uvm_component, and dynamic data via uvm_transaction -> uvm_sequence_item.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the key architectural difference between uvm_object and uvm_component?",
            "opts": [
              "uvm_component cannot be registered with the factory",
              "uvm_object requires a parent handle in new()",
              "uvm_object has build_phase and run_phase; uvm_component does not",
              "uvm_component has hierarchy, phases, and persists through simulation; uvm_object is dynamic transient data"
            ],
            "ans": 3,
            "exp": "Components form the static testbench topology created in build_phase with parent handles and execute phases; objects represent transient data/sequences.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What are the constructor arguments required for a class extending uvm_component?",
            "opts": [
              "function new(uvm_phase phase)",
              "function new(string name, uvm_component parent)",
              "function new() with zero arguments",
              "function new(string name = \"obj\")"
            ],
            "ans": 1,
            "exp": "Every uvm_component takes (string name, uvm_component parent) so it can attach to the hierarchical tree.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What are the constructor arguments for a class extending uvm_object or uvm_sequence_item?",
            "opts": [
              "function new(uvm_object parent, string name)",
              "function new(string name = \"...\")",
              "function new(bit is_active)",
              "function new(string name, uvm_component parent)"
            ],
            "ans": 1,
            "exp": "Objects do not sit in the static component hierarchy, so new() takes only a single string name with a default value.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Which component instantiates and connects the driver, monitor, and sequencer for a single interface?",
            "opts": [
              "uvm_scoreboard",
              "uvm_agent",
              "uvm_env",
              "uvm_subscriber"
            ],
            "ans": 1,
            "exp": "A uvm_agent encapsulates the driver, monitor, and sequencer for one bus interface.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "When a uvm_agent is configured as UVM_PASSIVE, which subcomponents does it instantiate?",
            "opts": [
              "Driver and monitor only",
              "Driver, sequencer, and monitor",
              "Scoreboard and sequencer",
              "Only the monitor"
            ],
            "ans": 3,
            "exp": "A passive agent only observes bus activity via its monitor and never drives stimulus (no driver or sequencer).",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "When a uvm_agent is configured as UVM_ACTIVE, which components are instantiated inside it?",
            "opts": [
              "Virtual sequencer and predictor",
              "Monitor only",
              "Driver, sequencer, and monitor",
              "Driver and scoreboard"
            ],
            "ans": 2,
            "exp": "An active agent generates and drives stimulus, instantiating driver, sequencer, and monitor.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Which top-level UVM class serves as the parent for tests and the singleton root node of the testbench hierarchy?",
            "opts": [
              "uvm_env",
              "uvm_coreservice_t",
              "uvm_root (uvm_top)",
              "uvm_test"
            ],
            "ans": 2,
            "exp": "uvm_root (accessed via uvm_top or uvm_root::get()) is the top-level singleton parent of uvm_test_top.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the default instance name of the test instantiated by run_test()?",
            "opts": [
              "\"uvm_test_top\"",
              "\"test_inst\"",
              "\"uvm_env_top\"",
              "\"top_test\""
            ],
            "ans": 0,
            "exp": "run_test() always instantiates the selected uvm_test subclass with the instance name \"uvm_test_top\".",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Which UVM component is responsible for checking DUT correctness by comparing actual output transactions against expected results?",
            "opts": [
              "uvm_scoreboard",
              "uvm_agent",
              "uvm_driver",
              "uvm_sequencer"
            ],
            "ans": 0,
            "exp": "The uvm_scoreboard receives observed transactions (typically via analysis ports) and verifies functional correctness.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What does the driver do inside a UVM testbench?",
            "opts": [
              "Samples DUT pins without driving them",
              "Generates constraints across multiple environments",
              "Translates transaction-level sequence items into pin-level DUT interface signals",
              "Mirrors register bit fields automatically"
            ],
            "ans": 2,
            "exp": "The driver pulls uvm_sequence_item transactions from the sequencer and drives the DUT pins using a virtual interface.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the primary role of a UVM monitor?",
            "opts": [
              "Passively sample pin-level bus signals, reconstruct transactions, and broadcast them via an analysis port",
              "Arbitrate among concurrent sequences",
              "Drive reset and clock signals onto the DUT",
              "Override component types in the factory"
            ],
            "ans": 0,
            "exp": "A monitor passively observes interface pins and publishes reconstructed transactions on its uvm_analysis_port.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Which macro must be used to register a uvm_component subclass with the UVM factory?",
            "opts": [
              "`uvm_component_utils",
              "`uvm_register_cb",
              "`uvm_field_int",
              "`uvm_object_utils"
            ],
            "ans": 0,
            "exp": "`uvm_component_utils(T) registers non-parameterized uvm_component subclasses with the factory.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "Which macro registers a non-parameterized uvm_object or uvm_sequence_item subclass with the factory?",
            "opts": [
              "`uvm_declare_p_sequencer",
              "`uvm_object_utils",
              "`uvm_component_utils",
              "`uvm_component_param_utils"
            ],
            "ans": 1,
            "exp": "`uvm_object_utils(T) registers objects, sequence items, and sequences with the factory.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "Which macro registers a parameterized class such as `class my_tx #(int W=8) extends uvm_sequence_item`?",
            "opts": [
              "`uvm_object_utils(my_tx)",
              "`uvm_object_param_utils(my_tx#(W))",
              "`uvm_param_utils(my_tx)",
              "`uvm_component_utils(my_tx)"
            ],
            "ans": 1,
            "exp": "Parameterized classes must use `uvm_object_param_utils or `uvm_component_param_utils.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "Why should you call `type_id::create(...)` instead of `new(...)` when instantiating UVM objects and components?",
            "opts": [
              "create() enables factory type and instance overrides without editing source code",
              "new() causes a compilation error in SystemVerilog",
              "create() automatically raises an objection",
              "new() cannot allocate memory inside build_phase"
            ],
            "ans": 0,
            "exp": "Calling create() consults the UVM factory table so tests can substitute derived classes non-intrusively.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "What are the four UVM report severity levels?",
            "opts": [
              "UVM_DEBUG, UVM_LOG, UVM_ALERT, UVM_PANIC",
              "UVM_DISPLAY, UVM_COUNT, UVM_EXIT, UVM_STOP",
              "UVM_INFO, UVM_WARNING, UVM_ERROR, UVM_FATAL",
              "UVM_NONE, UVM_LOW, UVM_MEDIUM, UVM_HIGH"
            ],
            "ans": 2,
            "exp": "UVM defines four severities: UVM_INFO, UVM_WARNING, UVM_ERROR, and UVM_FATAL.",
            "topic": "UVM Reporting",
            "diff": "Basic"
          },
          {
            "q": "What is the default verbosity setting in UVM if +UVM_VERBOSITY is not specified?",
            "opts": [
              "UVM_NONE (0)",
              "UVM_HIGH (300)",
              "UVM_MEDIUM (200)",
              "UVM_LOW (100)"
            ],
            "ans": 2,
            "exp": "By default, UVM enables messages up to UVM_MEDIUM (value 200).",
            "topic": "UVM Reporting",
            "diff": "Basic"
          },
          {
            "q": "What is the output when running with +UVM_VERBOSITY=UVM_LOW for this code?\n\n`uvm_info(\"MON\", \"Cycle 1\", UVM_NONE)\n`uvm_info(\"MON\", \"Cycle 2\", UVM_LOW)\n`uvm_info(\"MON\", \"Cycle 3\", UVM_MEDIUM)",
            "opts": [
              "Prints Cycle 1 and Cycle 2 only",
              "Prints Cycle 1, Cycle 2, and Cycle 3",
              "Prints nothing",
              "Prints Cycle 2 only"
            ],
            "ans": 0,
            "exp": "Messages print if msg_verbosity <= threshold. UVM_NONE (0) and UVM_LOW (100) <= UVM_LOW (100), while UVM_MEDIUM (200) is filtered.",
            "topic": "UVM Reporting",
            "diff": "Basic"
          },
          {
            "q": "Which severity level causes UVM to immediately terminate simulation by default (`UVM_EXIT`)?",
            "opts": [
              "UVM_WARNING",
              "UVM_FATAL",
              "UVM_ERROR",
              "UVM_INFO"
            ],
            "ans": 1,
            "exp": "UVM_FATAL triggers UVM_DISPLAY | UVM_EXIT by default, terminating simulation immediately.",
            "topic": "UVM Reporting",
            "diff": "Basic"
          },
          {
            "q": "Which method returns a brand-new deep copy of a uvm_object without calling new() separately?",
            "opts": [
              "clone()",
              "copy()",
              "sprint()",
              "compare()"
            ],
            "ans": 0,
            "exp": "clone() allocates a new instance via create() and invokes copy() on it, returning a uvm_object handle.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the return type of `tx.clone()` in SystemVerilog UVM, requiring a `$cast` to your derived packet type?",
            "opts": [
              "uvm_void",
              "bit",
              "uvm_transaction",
              "uvm_object"
            ],
            "ans": 3,
            "exp": "uvm_object::clone() is declared to return a base uvm_object handle, so $cast(dst, src.clone()) is required.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the output of this code?\n\nmy_tx a = my_tx::type_id::create(\"a\");\nmy_tx b;\na.addr = 32'hCAFE;\nb = a;\nb.addr = 32'hBEEF;\n$display(\"%0h\", a.addr);",
            "opts": [
              "beef",
              "Compilation error",
              "cafe",
              "0"
            ],
            "ans": 0,
            "exp": "b = a copies the class handle (shallow reference), so both a and b point to the same object. Modifying b.addr updates a.addr to beef.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What does `get_full_name()` return on a uvm_component inside `uvm_test_top.env.agent.drv`?",
            "opts": [
              "\"uvm_top.drv\"",
              "\"agent.drv\"",
              "\"drv\"",
              "\"uvm_test_top.env.agent.drv\""
            ],
            "ans": 3,
            "exp": "get_full_name() returns the complete hierarchical dot-separated path from uvm_test_top.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the order of the three standard printer styles available in UVM?",
            "opts": [
              "uvm_fast_printer, uvm_deep_printer, uvm_flat_printer",
              "uvm_table_printer, uvm_tree_printer, uvm_line_printer",
              "uvm_hex_printer, uvm_bin_printer, uvm_dec_printer",
              "uvm_csv_printer, uvm_json_printer, uvm_xml_printer"
            ],
            "ans": 1,
            "exp": "UVM provides uvm_table_printer (default), uvm_tree_printer, and uvm_line_printer.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Which method prints an object to a string rather than stdout?",
            "opts": [
              "convert2string()",
              "print()",
              "do_print()",
              "sprint()"
            ],
            "ans": 3,
            "exp": "sprint() formats the object into a string so you can embed it cleanly inside `uvm_info calls.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What does `do_compare(uvm_object rhs, uvm_comparer comparer)` need first to access derived fields in `rhs`?",
            "opts": [
              "rhs = this.clone()",
              "comparer.check_null()",
              "super.build_phase()",
              "$cast(rhs_typed, rhs)"
            ],
            "ans": 3,
            "exp": "do_compare receives a uvm_object rhs handle, so $cast must downcast rhs to the user transaction class.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Which simulator command-line plusarg selects the UVM test class at run time without recompiling?",
            "opts": [
              "+TEST_CLASS=<test_class_name>",
              "+UVM_SELECT=<test_class_name>",
              "+UVM_TESTNAME=<test_class_name>",
              "+UVM_RUN_TEST=<test_class_name>"
            ],
            "ans": 2,
            "exp": "run_test() checks +UVM_TESTNAME to override any default test name passed to run_test().",
            "topic": "UVM CLI & Utilities",
            "diff": "Basic"
          },
          {
            "q": "Which simulator plusarg sets the maximum UVM_ERROR count before simulation automatically quits?",
            "opts": [
              "+UVM_QUIT_ERRORS=N",
              "+UVM_ERR_LIMIT=N",
              "+UVM_MAX_QUIT_COUNT=N",
              "+UVM_STOP_ON_ERR=N"
            ],
            "ans": 2,
            "exp": "+UVM_MAX_QUIT_COUNT sets the quit count threshold on uvm_report_server.",
            "topic": "UVM CLI & Utilities",
            "diff": "Basic"
          },
          {
            "q": "In `top_tb`, where should `run_test()` be called?",
            "opts": [
              "Inside a sequence body() task",
              "Inside the driver's run_phase",
              "Inside an initial block in the top testbench module",
              "Inside the environment's build_phase"
            ],
            "ans": 2,
            "exp": "run_test() starts UVM phasing and is invoked inside an initial block in the top-level SystemVerilog module.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Why should `run_test()` not be called inside a `program` block when DUT runs in a `module`?",
            "opts": [
              "Module-based clocking and standard UVM testbench wrappers avoid Reactive-region races",
              "run_test() is a function, not a task",
              "program blocks do not support initial blocks",
              "program blocks forbid class creation"
            ],
            "ans": 0,
            "exp": "Modern IEEE 1800 / UVM guidelines instantiate top testbenches in modules with clocking blocks rather than program blocks.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the execution direction of `build_phase(uvm_phase phase)` across the component tree?",
            "opts": [
              "Top-down (parent before child)",
              "Parallel across all components",
              "Bottom-up (child before parent)",
              "Random order"
            ],
            "ans": 0,
            "exp": "build_phase executes top-down so parent components can configure children via uvm_config_db before child components build.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What is the execution direction of `connect_phase(uvm_phase phase)`?",
            "opts": [
              "Top-down (parent before child)",
              "Sorted alphabetically",
              "Concurrent/forked",
              "Bottom-up (child before parent)"
            ],
            "ans": 3,
            "exp": "connect_phase executes bottom-up so child exports/imps exist before parents wire TLM connections.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "Which standard UVM phase consumes simulation time (is a `task` rather than a `function`)?",
            "opts": [
              "run_phase",
              "check_phase",
              "build_phase",
              "connect_phase"
            ],
            "ans": 0,
            "exp": "Common phases (build, connect, end_of_elaboration, start_of_simulation, extract, check, report, final) are zero-time functions; run_phase (and its 12 sub-phases) are time-consuming tasks.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What happens if NO component or sequence calls `phase.raise_objection(this)` in `run_phase`?",
            "opts": [
              "UVM issues a UVM_FATAL error immediately",
              "Simulation runs forever until watchdog timeout",
              "uvm_root automatically raises an objection",
              "run_phase ends immediately at 0ns without running stimulus"
            ],
            "ans": 3,
            "exp": "UVM ends run_phase as soon as the objection count reaches zero; without any raised objection it exits at 0ns.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "Which two methods work together to prevent premature termination of `run_phase`?",
            "opts": [
              "lock and unlock",
              "uvm_config_db::set and get",
              "start_item and finish_item",
              "phase.raise_objection(this) and phase.drop_objection(this)"
            ],
            "ans": 3,
            "exp": "Components or sequences raise an objection before stimulus and drop it once all stimulus/drain completes.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "What is the execution order of the post-run UVM cleanup phases?",
            "opts": [
              "check_phase -> extract_phase -> final_phase -> report_phase",
              "extract_phase -> check_phase -> report_phase -> final_phase",
              "report_phase -> check_phase -> extract_phase -> final_phase",
              "final_phase -> report_phase -> check_phase -> extract_phase"
            ],
            "ans": 1,
            "exp": "After run_phase finishes, UVM executes extract, check, report, and final phases sequentially bottom-up/top-down per spec.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "Which method lets you wait extra clock cycles after the last objection is dropped before ending the phase?",
            "opts": [
              "phase.raise_objection(this, 100ns)",
              "uvm_top.set_timeout(100ns)",
              "phase.jump(uvm_extract_phase::get())",
              "phase.phase_done.set_drain_time(this, 100ns)"
            ],
            "ans": 3,
            "exp": "set_drain_time() delays phase completion after all objections drop so in-flight DUT responses can drain cleanly.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "In which UVM phase should TLM port-to-export connections (`drv.seq_item_port.connect(...)`) be made?",
            "opts": [
              "build_phase",
              "run_phase",
              "end_of_elaboration_phase",
              "connect_phase"
            ],
            "ans": 3,
            "exp": "Components are created in build_phase and their TLM ports/exports are wired together in connect_phase.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "In UVM RAL hierarchy, what is the correct containment order from largest to smallest?",
            "opts": [
              "uvm_mem -> uvm_reg_block -> uvm_reg",
              "uvm_reg -> uvm_reg_block -> uvm_reg_field",
              "uvm_reg_block -> uvm_reg -> uvm_reg_field",
              "uvm_reg_map -> uvm_reg_field -> uvm_reg"
            ],
            "ans": 2,
            "exp": "A register block contains uvm_reg registers (and uvm_mem/sub-blocks), and each register contains bit-level uvm_reg_fields.",
            "topic": "UVM RAL",
            "diff": "Basic"
          },
          {
            "q": "In a `uvm_driver`, what is the difference between `seq_item_port` and `seq_item_export`?",
            "opts": [
              "Both components own seq_item_port",
              "Driver connects to monitor via seq_item_port",
              "Sequencer owns seq_item_port; Driver owns seq_item_export",
              "Driver owns seq_item_port (pull port); Sequencer owns seq_item_export (imp)"
            ],
            "ans": 3,
            "exp": "Driver pulls items via its seq_item_port connected to the sequencer's seq_item_export.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Basic"
          },
          {
            "q": "What is the output of this `connect_phase` line inside `uvm_agent`?\n\nif (get_is_active() == UVM_ACTIVE)\n  driver.seq_item_port.connect(sequencer.seq_item_export);",
            "opts": [
              "Disconnects monitor analysis port",
              "Causes null-pointer error in UVM_ACTIVE mode",
              "Wires driver to sequencer cleanly only when agent is active",
              "Throws compile error because export must connect to port"
            ],
            "ans": 2,
            "exp": "Guarding driver/sequencer build and connect with get_is_active() == UVM_ACTIVE makes passive/active switching seamless.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What does `get_is_active()` return by default on a fresh `uvm_agent` if not overridden?",
            "opts": [
              "UVM_PASSIVE",
              "UVM_NONE",
              "0 (null)",
              "UVM_ACTIVE"
            ],
            "ans": 3,
            "exp": "uvm_agent initializes its `is_active` property to UVM_ACTIVE by default.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Which method prints the entire built UVM component hierarchy topology in `end_of_elaboration_phase`?",
            "opts": [
              "this.check_phase()",
              "uvm_factory::get().print()",
              "uvm_top.print_topology()",
              "uvm_config_db#(int)::dump()"
            ],
            "ans": 2,
            "exp": "uvm_top.print_topology() outputs the complete component tree once build_phase and connect_phase are finished.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the output order of `build_phase` for `test` -> `env` -> `agent`?",
            "opts": [
              "Simultaneously in random order",
              "test -> env -> agent",
              "env -> test -> agent",
              "agent -> env -> test"
            ],
            "ans": 1,
            "exp": "build_phase executes top-down: parent test runs build_phase before creating/building env, which builds before agent.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What is the output order of `connect_phase` for `test` -> `env` -> `agent` -> `drv`?",
            "opts": [
              "env -> agent -> drv -> test",
              "Alphabetical order",
              "drv -> agent -> env -> test",
              "test -> env -> agent -> drv"
            ],
            "ans": 2,
            "exp": "connect_phase executes bottom-up: leaf components connect first up toward test.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What happens if two components BOTH call `phase.raise_objection(this)` and only ONE calls `phase.drop_objection(this)`?",
            "opts": [
              "The phase exits as soon as the first drops",
              "UVM drops all objections after drain time",
              "The second component emits UVM_WARNING",
              "The objection count stays at 1 and run_phase hangs until timeout"
            ],
            "ans": 3,
            "exp": "The phase objection counter must reach 0 (every raise matched by a drop) before run_phase can exit.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "What does `peek(t)` do compared to `get(t)` on a `uvm_tlm_fifo`?",
            "opts": [
              "They are identical",
              "peek returns 0 if FIFO is empty",
              "peek copies the oldest item WITHOUT removing it from the FIFO; get removes it",
              "peek removes the newest item"
            ],
            "ans": 2,
            "exp": "peek() reads the front element non-destructively while leaving it inside the FIFO.",
            "topic": "UVM TLM",
            "diff": "Basic"
          },
          {
            "q": "What is the output when `set_type_override_by_name(\"pkt\", \"bad_pkt\")` is executed BEFORE `pkt::type_id::create(\"p\")`?",
            "opts": [
              "Fails at compile time",
              "Creates pkt and prints a warning",
              "Returns null",
              "Creates an instance of bad_pkt instead of pkt"
            ],
            "ans": 3,
            "exp": "Both bad_pkt and pkt must be registered with the factory; set_type_override_by_name substitutes bad_pkt dynamically.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "Which method prints all registered factory classes and active type/instance overrides?",
            "opts": [
              "uvm_factory::get().print()",
              "uvm_config_db#(int)::dump()",
              "this.sprint()",
              "uvm_top.print_topology()"
            ],
            "ans": 0,
            "exp": "Calling factory.print() (often in end_of_elaboration_phase) displays registered types and active overrides.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "What is the output when running this UVM snippet?\n\nclass tx extends uvm_sequence_item;\n  rand bit [3:0] len;\n  `uvm_object_utils(tx)\n  function new(string n=\"tx\"); super.new(n); endfunction\nendclass\n// Inside sequence body():\n// `uvm_do_with(req, { len == 4'd12; })\n// $display(\"len=%0d\", req.len);",
            "opts": [
              "len=12",
              "Compile error",
              "Random value 0..15 ignoring 12",
              "len=0"
            ],
            "ans": 0,
            "exp": "`uvm_do_with creates req, calls start_item, applies the inline constraint { len == 12; }, and sends via finish_item.",
            "topic": "UVM Sequences",
            "diff": "Basic"
          },
          {
            "q": "Which method inside `uvm_component` checks if a child component named `\"agent\"` exists?",
            "opts": [
              "find(\"agent\")",
              "get_child(\"agent\") != null (or has_child)",
              "lookup(\"agent\")",
              "uvm_top.search()"
            ],
            "ans": 1,
            "exp": "get_child(name) returns the child uvm_component handle or null if absent; get_children populates a queue of children.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the output of this code inside `build_phase` of `my_env`?\n\nmy_tx t = my_tx::type_id::create(\"t\");\n$display(\"%s\", t.get_name());",
            "opts": [
              "empty string",
              "uvm_test_top.env.t",
              "t",
              "my_tx"
            ],
            "ans": 2,
            "exp": "get_name() returns the leaf string name passed to create(\"t\").",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Why should `run_phase` in a UVM monitor NEVER raise and hold a permanent objection?",
            "opts": [
              "Monitors run in build_phase",
              "Monitors lack a uvm_phase argument",
              "Monitors are passive forever loops; raising a permanent objection prevents simulation from ever ending",
              "Monitors cannot access virtual interfaces"
            ],
            "ans": 2,
            "exp": "Only active stimulus owners (tests, top/virtual sequences) should hold objections; passive monitors run until phases end.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "Which phase executes RIGHT AFTER `connect_phase` and BEFORE `start_of_simulation_phase`?",
            "opts": [
              "build_phase",
              "extract_phase",
              "run_phase",
              "end_of_elaboration_phase"
            ],
            "ans": 3,
            "exp": "The elaboration sequence is: build_phase -> connect_phase -> end_of_elaboration_phase -> start_of_simulation_phase.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "In which phase is printing topology (`uvm_top.print_topology()`) or checking factory overrides most appropriate?",
            "opts": [
              "end_of_elaboration_phase",
              "build_phase",
              "extract_phase",
              "final_phase"
            ],
            "ans": 0,
            "exp": "In end_of_elaboration_phase, all components are built and all TLM bindings are resolved cleanly.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What is the purpose of `final_phase` in UVM?",
            "opts": [
              "Comparing scoreboard queues",
              "Registering factory overrides",
              "Final housekeeping after report_phase (closing files, external tool cleanup) before $finish",
              "Driving final reset pulses onto DUT"
            ],
            "ans": 2,
            "exp": "final_phase runs last after extract, check, and report phases to complete final cleanup.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What is the direction of control vs data for a `uvm_blocking_put_port`?",
            "opts": [
              "Consumer initiates put() and pulls data from producer",
              "Producer initiates put() call and sends transaction data to consumer",
              "Multiple consumers pull simultaneously",
              "Data flows backward while call flows forward"
            ],
            "ans": 1,
            "exp": "In put(), the producer calls put_port.put(tx) to push a transaction to the consumer's put_imp.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "How many type parameters does `uvm_blocking_put_imp #(T, IMP)` take compared to `uvm_blocking_put_port #(T)`?",
            "opts": [
              "Port takes 2 parameters; Imp takes 1",
              "Both take 1 parameter",
              "Imp takes 3 parameters",
              "Imp takes 2 parameters (transaction type and implementing component class); Port takes 1 (transaction type)"
            ],
            "ans": 3,
            "exp": "Every *_imp class takes (REQ_TYPE, COMPONENT_TYPE) so it can invoke the callback method on the owning component.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if a `uvm_analysis_port` has ZERO connected subscribers when `ap.write(tx)` is called?",
            "opts": [
              "UVM_FATAL is issued for unconnected port",
              "Simulation blocks until a subscriber connects",
              "tx is queued in uvm_top",
              "Nothing happens; execution continues cleanly with zero errors"
            ],
            "ans": 3,
            "exp": "Unlike standard TLM ports (which default to min_size=1), uvm_analysis_port has min_size=0 and supports 0 to N subscribers.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "Why must the `write(T t)` method connected to a `uvm_analysis_port` be a `function` rather than a `task`?",
            "opts": [
              "SystemVerilog forbids tasks inside uvm_scoreboard",
              "Analysis ports only pass 1-bit flags",
              "Analysis broadcasts must complete in zero simulation time without blocking the monitor",
              "Ports cannot call tasks across class boundaries"
            ],
            "ans": 2,
            "exp": "A monitor broadcasting via ap.write() must never be stalled by any subscriber, so write() is a zero-time void function.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "Which macro allows a single scoreboard to have two separate `write` methods (e.g., `write_exp` and `write_act`)?",
            "opts": [
              "`uvm_declare_p_sequencer",
              "`uvm_analysis_imp_decl(_suffix)",
              "`uvm_field_object",
              "`uvm_component_utils_begin"
            ],
            "ans": 1,
            "exp": "`uvm_analysis_imp_decl(_exp) generates uvm_analysis_imp_exp which invokes write_exp() instead of write().",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What is the main advantage of using `uvm_tlm_analysis_fifo` inside a scoreboard?",
            "opts": [
              "It replaces uvm_config_db for interfaces",
              "It converts TLM-1 to SystemVerilog arrays",
              "It exposes analysis_export (non-blocking write()) on the input side and blocking/non-blocking get_export on the scoreboard side",
              "It drives DUT pins automatically"
            ],
            "ans": 2,
            "exp": "Monitors call fifo.analysis_export.write(tx) in zero time, while the scoreboard's run_phase waits via fifo.get(tx).",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of `fifo.try_get(tx)` when `uvm_tlm_fifo` is empty?",
            "opts": [
              "Blocks until a transaction is put into the FIFO",
              "Throws UVM_ERROR",
              "Returns 0 immediately and leaves tx unchanged",
              "Returns -1 and sets tx to null"
            ],
            "ans": 2,
            "exp": "try_get() is non-blocking; it returns 1 on success and 0 if the FIFO is empty.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "In hierarchical TLM wiring from a child producer port up to a parent agent/env port, which call is correct?",
            "opts": [
              "child.export.connect(this.ap);",
              "child.ap.connect(this.imp);",
              "this.ap.connect(child.ap); // parent port to child port",
              "child.ap.connect(this.ap); // port to parent port"
            ],
            "ans": 3,
            "exp": "Initiator ports always connect outward toward target ports/exports: child_port.connect(parent_port), while parent_export.connect(child_export).",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "In hierarchical TLM export wiring from a parent export down to a child imp, which direction is correct?",
            "opts": [
              "child.in_imp.connect(parent.in_export)",
              "parent.in_export.connect(child.in_imp)",
              "parent.in_export.connect(child.ap)",
              "child.in_imp.connect(parent.out_port)"
            ],
            "ans": 1,
            "exp": "Exports connect inward down the hierarchy toward the actual *_imp implementation.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "Which base class already contains a built-in `analysis_export` and pure virtual `write(T t)` method?",
            "opts": [
              "uvm_subscriber #(T)",
              "uvm_scoreboard",
              "uvm_monitor",
              "uvm_env"
            ],
            "ans": 0,
            "exp": "uvm_subscriber #(T) provides analysis_export connected to its write(T t) callback, ideal for coverage collectors.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "In UVM TLM-2.0, which transaction class provides standardized fields like address, command, data, byte_enable, and response status?",
            "opts": [
              "uvm_tlm_fifo_item",
              "uvm_sequence_item",
              "uvm_reg_bus_op",
              "uvm_tlm_generic_payload"
            ],
            "ans": 3,
            "exp": "uvm_tlm_generic_payload is the standard memory-mapped transaction class in TLM-2.0.",
            "topic": "UVM TLM-2.0",
            "diff": "Intermediate"
          },
          {
            "q": "In UVM TLM-2.0, which two socket types communicate using `b_transport(payload, delay)`?",
            "opts": [
              "uvm_analysis_port and uvm_analysis_imp",
              "uvm_blocking_put_port and uvm_blocking_put_imp",
              "uvm_tlm_b_initiator_socket and uvm_tlm_b_target_socket",
              "uvm_seq_item_pull_port and uvm_seq_item_pull_export"
            ],
            "ans": 2,
            "exp": "TLM-2.0 blocking transport connects b_initiator_socket to b_target_socket.",
            "topic": "UVM TLM-2.0",
            "diff": "Intermediate"
          },
          {
            "q": "What does `b_transport(uvm_tlm_generic_payload trans, uvm_tlm_time delay)` enable in Loosely Timed (LT) modeling?",
            "opts": [
              "Cycle-accurate pin toggling on every edge",
              "Broadcast analysis to multiple monitors",
              "Backdoor HDL register peeking",
              "Quantum-based temporal decoupling where delay accumulates before synchronization"
            ],
            "ans": 3,
            "exp": "Loosely Timed TLM-2.0 models pass uvm_tlm_time delay to achieve high simulation speed via temporal decoupling.",
            "topic": "UVM TLM-2.0",
            "diff": "Intermediate"
          },
          {
            "q": "Which TLM-2.0 method implements Approximately Timed (AT) multi-phase forward and backward handshakes?",
            "opts": [
              "put and try_peek",
              "get_next_item and item_done",
              "nb_transport_fw and nb_transport_bw",
              "b_transport only"
            ],
            "ans": 2,
            "exp": "Approximately Timed (AT) TLM-2.0 uses nb_transport_fw/nb_transport_bw with phases (BEGIN_REQ, END_REQ, BEGIN_RESP, END_RESP).",
            "topic": "UVM TLM-2.0",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output/behavior of `uvm_config_db#(virtual apb_if)::get(this, \"\", \"vif\", vif)` if NO matching `set()` was called?",
            "opts": [
              "Throws a SystemVerilog runtime exception",
              "Allocates a new virtual interface",
              "Returns 0 (false) silently and leaves vif null unless checked with if (!...) `uvm_fatal",
              "Automatically raises UVM_FATAL"
            ],
            "ans": 2,
            "exp": "uvm_config_db::get() returns 1 on success and 0 on miss without automatically throwing a fatal error, so callers should always check its return value.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "What arguments are passed to `uvm_config_db#(T)::set(cntxt, inst_name, field_name, value)` from `top_tb` (a module, not a component)?",
            "opts": [
              "uvm_config_db#(virtual my_if)::set(this, \"*\", \"vif\", dut_if);",
              "uvm_config_db#(my_if)::get(null, \"*\", \"vif\", dut_if);",
              "uvm_config_db#(virtual my_if)::set(null, \"uvm_test_top*\", \"vif\", dut_if);",
              "uvm_config_db#(virtual my_if)::set(uvm_test_top, \"vif\", dut_if);"
            ],
            "ans": 2,
            "exp": "Inside a static module there is no `this` uvm_component handle, so cntxt must be `null` (which maps to uvm_root::get()).",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "If BOTH `uvm_test` and `uvm_env` call `uvm_config_db#(int)::set(...)` on `env.agent.is_active` during `build_phase`, which value wins?",
            "opts": [
              "Random winner",
              "uvm_env's setting wins because it runs later",
              "UVM_ERROR is issued for duplicate set",
              "uvm_test's setting wins because it is higher in the component hierarchy"
            ],
            "ans": 3,
            "exp": "During build_phase, higher-level components (closer to uvm_root) take precedence over lower-level components.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "How do `uvm_config_db` and `uvm_resource_db` differ?",
            "opts": [
              "uvm_config_db only stores integers while uvm_resource_db stores objects",
              "uvm_config_db builds on uvm_resource_db with hierarchical scope/precedence relative to a component context",
              "They are unrelated classes with separate storage pools",
              "uvm_resource_db is faster and replaces TLM ports"
            ],
            "ans": 1,
            "exp": "uvm_config_db is a convenience wrapper over uvm_resource_db designed specifically around uvm_component hierarchy and build_phase precedence.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if `super.build_phase(phase)` is omitted in a `uvm_component` that uses `` `uvm_field_int `` for auto-configuration?",
            "opts": [
              "child components fail to execute connect_phase",
              "Simulation fails to compile",
              "Automatic apply_config_settings() is skipped and config_db fields keep defaults",
              "All TLM ports disconnect"
            ],
            "ans": 2,
            "exp": "uvm_component::build_phase invokes apply_config_settings(), which automatically pulls config_db entries for registered fields.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "Which method prints all active config_db resources and their scopes for debugging?",
            "opts": [
              "this.sprint()",
              "uvm_factory::get().print()",
              "uvm_config_db#(int)::dump() or print_config(1)",
              "phase.get_objection().display_objections()"
            ],
            "ans": 2,
            "exp": "check_config_usage() and print_config() / uvm_resource_db::dump() reveal set/get matches and unused config entries.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "Which command-line option overrides an integer configuration field directly from simulation arguments?",
            "opts": [
              "+uvm_config_set=<comp>,<field>,<value>",
              "+uvm_override_cfg=<field>,<value>",
              "+uvm_set_config_int=<comp>,<field>,<value>",
              "+UVM_SET_VAR=<field>,<value>"
            ],
            "ans": 2,
            "exp": "+uvm_set_config_int and +uvm_set_config_string configure uvm_config_db fields directly from the simulator command line.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "How do `run_phase` and the 12 run-time sub-phases (`pre_reset`..`post_shutdown`) execute relative to each other?",
            "opts": [
              "run_phase executes strictly before reset_phase",
              "reset_phase runs inside connect_phase",
              "post_shutdown_phase runs before run_phase",
              "They execute in parallel starting together after start_of_simulation_phase"
            ],
            "ans": 3,
            "exp": "run_phase runs concurrently alongside the sequential run-time sub-phase chain (pre_reset -> reset -> ... -> post_shutdown).",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "What is the exact sequential order of the four main run-time phases (ignoring pre/post variants)?",
            "opts": [
              "main_phase -> reset_phase -> configure_phase -> shutdown_phase",
              "reset_phase -> configure_phase -> main_phase -> shutdown_phase",
              "configure_phase -> reset_phase -> main_phase -> shutdown_phase",
              "reset_phase -> main_phase -> configure_phase -> shutdown_phase"
            ],
            "ans": 1,
            "exp": "The run-time phases progress sequentially: reset -> configure -> main -> shutdown.",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "Why should a single component avoid mixing tasks across both `run_phase` and `main_phase` unless synchronized deliberately?",
            "opts": [
              "run_phase overwrites main_phase at runtime",
              "SystemVerilog forbids defining both methods in one class",
              "main_phase runs only during build_phase",
              "Mixing them can cause confusing objection lifecycles and unexpected phase transitions"
            ],
            "ans": 3,
            "exp": "Standard methodology recommends picking either run_phase or the run-time sub-phases consistently within VIPs.",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "Which class enables independent clock/reset IP blocks to run their own run-time phases without affecting other blocks?",
            "opts": [
              "uvm_event",
              "uvm_barrier",
              "uvm_domain",
              "uvm_phase_cb"
            ],
            "ans": 2,
            "exp": "Assigning a sub-hierarchy to a custom uvm_domain via set_domain() decouples its phase schedule and phase jumping.",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "What does `phase.jump(uvm_reset_phase::get())` accomplish during simulation?",
            "opts": [
              "Skips extract_phase and terminates simulation",
              "Kills active threads in the current phase domain and restarts execution at reset_phase",
              "Raises a UVM_WARNING and ignores the jump",
              "Restarts build_phase and rebuilds the testbench"
            ],
            "ans": 1,
            "exp": "Phase jumping handles mid-test warm resets cleanly by transitioning a domain back to reset_phase (never back to function phases like build_phase).",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when `seq.start(sqr)` is called with `sqr == null`?",
            "opts": [
              "Silently drops all sequence items",
              "Automatically finds the first sequencer in uvm_test_top",
              "Valid for a virtual sequence that starts child sequences on valid sub-sequencers, but fatal if it sends an item directly",
              "Always causes an immediate compilation error"
            ],
            "ans": 2,
            "exp": "Virtual sequences commonly run with seq.start(null) because they only invoke child sequences on sub-sequencer handles.",
            "topic": "UVM Virtual Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code inside a scoreboard `check_phase`?\n\nint exp_q[$] = {10, 20};\n// only 1 item popped during run_phase\nif (exp_q.size() > 0) `uvm_error(\"SCB\", $sformatf(\"%0d unmatched items\", exp_q.size()))",
            "opts": [
              "Passes silently because check_phase ignores errors",
              "Throws compile error",
              "Logs a UVM_ERROR reporting 1 unmatched item",
              "Prints 0 unmatched items"
            ],
            "ans": 2,
            "exp": "1 item was popped leaving 1 item in exp_q, so check_phase catches the stranded item with a UVM_ERROR.",
            "topic": "UVM Scoreboards",
            "diff": "Intermediate"
          },
          {
            "q": "What does `uvm_event::wait_trigger()` do if the event was already triggered earlier in the exact same time step?",
            "opts": [
              "Raises UVM_FATAL",
              "Returns immediately in the same time step",
              "Clears the trigger automatically",
              "Blocks until the NEXT trigger (unlike wait_ptrigger())"
            ],
            "ans": 3,
            "exp": "wait_trigger() waits for a future trigger edge; wait_ptrigger() detects whether the event is already persistent/triggered.",
            "topic": "UVM Synchronization",
            "diff": "Intermediate"
          },
          {
            "q": "What is the purpose of `uvm_barrier` in UVM synchronization?",
            "opts": [
              "Stores virtual interfaces for drivers",
              "Protects a shared memory address like a semaphore",
              "Broadcasts transactions from monitor to coverage",
              "Blocks a configured threshold number of threads until all reach wait_for()"
            ],
            "ans": 3,
            "exp": "uvm_barrier::set_threshold(N) synchronizes N parallel processes so they all pause at wait_for() until the N-th arrives.",
            "topic": "UVM Synchronization",
            "diff": "Intermediate"
          },
          {
            "q": "Which method stops a UVM driver from hanging the sequencer after receiving a transaction via `get_next_item(req)`?",
            "opts": [
              "seq_item_port.put_response()",
              "seq_item_port.try_next_item()",
              "seq_item_port.finish_item()",
              "seq_item_port.item_done()"
            ],
            "ans": 3,
            "exp": "The sequencer's finish_item() remains blocked until the driver calls seq_item_port.item_done().",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `get_next_item(req)` and `try_next_item(req)` in `uvm_driver`?",
            "opts": [
              "try_next_item calls item_done automatically",
              "get_next_item blocks until a sequence item arrives; try_next_item returns immediately with req=null if none is ready",
              "Both are non-blocking functions",
              "try_next_item blocks forever; get_next_item is non-blocking"
            ],
            "ans": 1,
            "exp": "Idle-cycle drivers (e.g., driving NOPs when no item is waiting) poll try_next_item(req) cleanly without blocking.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if a driver calls `get(req)` instead of `get_next_item(req)`?",
            "opts": [
              "get(req) freezes the sequencer forever",
              "get(req) calls item_done() implicitly so pipelined drivers can pull the next item immediately",
              "get(req) is non-blocking",
              "get(req) cannot be used with sequences"
            ],
            "ans": 1,
            "exp": "get(req) equals get_next_item(req) + item_done(), enabling pipelined drivers to fetch multiple outstanding requests.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "What is the execution sequence for sending a single request item manually in a sequence's `body()` task?",
            "opts": [
              "req = my_item::type_id::create(...); start_item(req); assert(req.randomize()); finish_item(req);",
              "req.randomize(); get_next_item(req); item_done();",
              "finish_item(req); start_item(req); req.randomize();",
              "start_item(req); item_done(); finish_item(req);"
            ],
            "ans": 0,
            "exp": "Late randomization works via create -> start_item(req) -> randomize() -> finish_item(req).",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Why does UVM randomize `req` AFTER `start_item(req)` rather than before `start_item(req)`?",
            "opts": [
              "So randomization reflects the exact DUT/bus state at the moment the sequencer grants arbitration",
              "Because finish_item overwrites random fields",
              "Because SystemVerilog forbids randomizing objects before start_item",
              "Because start_item allocates memory for req"
            ],
            "ans": 0,
            "exp": "Just-in-time randomization happens after sequencer arbitration grants access, ensuring constraints see current bus state.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What happens inside a single `uvm_do(req)` macro expansion?",
            "opts": [
              "Raises and drops an objection automatically",
              "start_item(req) + get_response(rsp) only",
              "Only req.randomize()",
              "`uvm_create(req) + start_item(req) + randomize() + finish_item(req)"
            ],
            "ans": 3,
            "exp": "`uvm_do creates the item/subsequence via the factory, calls start_item, randomizes, and calls finish_item.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `` `uvm_create `` + `` `uvm_send `` versus `` `uvm_do ``?",
            "opts": [
              "`uvm_create skips the UVM factory",
              "`uvm_send skips randomization so you can set fields manually before sending",
              "`uvm_do cannot pass inline constraints",
              "`uvm_send bypasses the sequencer completely"
            ],
            "ans": 1,
            "exp": "`uvm_send runs start_item and finish_item without randomizing, useful for directed values.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "How does a driver return a read-data response back to the originating sequence in UVM?",
            "opts": [
              "rsp.set_id_info(req); seq_item_port.item_done(rsp); (or put_response(rsp))",
              "uvm_config_db::set(rsp);",
              "seq_item_port.write(rsp);",
              "rsp.clone() inside check_phase"
            ],
            "ans": 0,
            "exp": "Copying transaction/sequence IDs via set_id_info(req) allows the sequencer to route rsp back to get_response(rsp).",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if a driver calls `item_done(rsp)` repeatedly while the sequence NEVER calls `get_response(rsp)`?",
            "opts": [
              "The sequencer's response FIFO overflows and emits a response-queue overflow error",
              "Driver hangs on item_done",
              "Sequence automatically exits",
              "Responses are silently discarded with zero overhead"
            ],
            "ans": 0,
            "exp": "Unread responses accumulate in the sequencer's 8-deep response FIFO until overflow unless drained via get_response() or response_handler.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "Which sequencer macro gives a sequence a typed `p_sequencer` handle to access sequencer properties/sub-sequencers?",
            "opts": [
              "`uvm_field_object(p_sequencer)",
              "`uvm_declare_p_sequencer(SEQUENCER_TYPE)",
              "`uvm_set_super_type(SEQUENCER_TYPE)",
              "`uvm_component_utils(SEQUENCER_TYPE)"
            ],
            "ans": 1,
            "exp": "`uvm_declare_p_sequencer declares p_sequencer and casts m_sequencer automatically in m_set_p_sequencer().",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `sqr.lock(this)` and `sqr.grab(this)` inside a UVM sequence?",
            "opts": [
              "Both release automatically after one item",
              "lock() waits in the normal arbitration queue for exclusive access; grab() jumps to the front of the arbitration queue immediately",
              "grab() locks all virtual sequencers globally",
              "grab() waits behind lock(); lock() jumps to the front"
            ],
            "ans": 1,
            "exp": "grab() is higher-priority (e.g., interrupt handler) and pre-empts queued requests; lock() queues fairly. Both require unlock()/ungrab().",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Name two built-in sequencer arbitration modes besides the default `UVM_SEQ_ARB_FIFO`.",
            "opts": [
              "UVM_ARB_LIFO, UVM_ARB_TIME",
              "UVM_SEQ_ARB_WEIGHTED, UVM_SEQ_ARB_RANDOM, UVM_SEQ_ARB_STRICT_FIFO, UVM_SEQ_ARB_USER",
              "UVM_PRIO_LOW, UVM_PRIO_FATAL",
              "UVM_ROUND_ROBIN_ONLY"
            ],
            "ans": 1,
            "exp": "uvm_sequencer supports FIFO, WEIGHTED, RANDOM, STRICT_FIFO, STRICT_RANDOM, and USER arbitration policies.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the purpose of `set_type_override_by_type(base_t::get_type(), ext_t::get_type())`?",
            "opts": [
              "Modifies an existing object already allocated in memory",
              "Replaces ALL factory-created instances of base_t globally with ext_t",
              "Replaces only one specific instance path",
              "Overrides a virtual interface in config_db"
            ],
            "ans": 1,
            "exp": "Type overrides substitute every factory create() request for base_t across the entire testbench.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `set_type_override` and `set_inst_override` in the UVM factory?",
            "opts": [
              "There is no difference",
              "set_inst_override targets a specific hierarchical instance path and takes precedence over global set_type_override",
              "set_inst_override only works on uvm_object, not components",
              "set_type_override targets only one instance"
            ],
            "ans": 1,
            "exp": "Instance overrides match a specific full-name pattern (e.g. \"env.agent[0].drv\") and win priority over type overrides.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output when BOTH overrides exist for `env.agent0.drv`?\n\nfactory.set_type_override_by_type(drv::get_type(), err_drv::get_type());\nfactory.set_inst_override_by_type(\"env.agent0.drv\", drv::get_type(), fast_drv::get_type());",
            "opts": [
              "Both get base drv",
              "Factory throws duplicate override error",
              "env.agent0.drv gets fast_drv; other drv instances get err_drv",
              "env.agent0.drv gets err_drv"
            ],
            "ans": 2,
            "exp": "Instance overrides take precedence over type overrides at the matching path.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "Why must factory overrides be configured BEFORE instantiating the target component (`super.build_phase` or before `::create()`)?",
            "opts": [
              "Factory clears itself after connect_phase",
              "Simulator freezes overrides at time 0",
              "Factory lookup happens at the exact moment create() is called",
              "Objects cannot be overwritten in run_phase unless set in new()"
            ],
            "ans": 2,
            "exp": "The factory swaps the class only when create() executes; components already created earlier cannot change class type.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "How do UVM Callbacks (`uvm_callback` / `uvm_callbacks`) differ from Factory Overrides?",
            "opts": [
              "Factory overrides cannot swap sequence items",
              "Callbacks replace the entire component class",
              "Callbacks only work during build_phase",
              "Callbacks inject custom pre/post behavior hooks cleanly into an existing class without replacing or subclassing the component"
            ],
            "ans": 3,
            "exp": "Callbacks let multiple orthogonal tests add error-injection or coverage hooks into a driver/monitor without conflicting subclasses.",
            "topic": "UVM Callbacks",
            "diff": "Intermediate"
          },
          {
            "q": "Which two macros register and invoke a callback inside a UVM component?",
            "opts": [
              "`uvm_field_cb and `uvm_run_cb",
              "`uvm_register_cb(COMP, CB) and `uvm_do_callbacks(COMP, CB, method_call)",
              "`uvm_analysis_imp_decl and `uvm_info",
              "`uvm_component_utils and `uvm_do"
            ],
            "ans": 1,
            "exp": "`uvm_register_cb enables callbacks on COMP and `uvm_do_callbacks iterates over all attached callback instances.",
            "topic": "UVM Callbacks",
            "diff": "Intermediate"
          },
          {
            "q": "What is the role of `uvm_reg_block` in the UVM Register Abstraction Layer (RAL)?",
            "opts": [
              "The bus protocol driver translating pin timing",
              "Top-level or nested hierarchical container holding registers, memories, sub-blocks, and address maps",
              "A scoreboard comparing PCIe packets",
              "A single bit field inside a control register"
            ],
            "ans": 1,
            "exp": "uvm_reg_block mirrors a design block's registers, memories, and address maps (`uvm_reg_map`).",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which RAL field access policy represents 'Write 1 to Clear' (common for interrupt status bits)?",
            "opts": [
              "\"RW\"",
              "\"RC\"",
              "\"RO\"",
              "\"W1C\""
            ],
            "ans": 3,
            "exp": "W1C clears bits to 0 when 1 is written to them and leaves them unchanged when 0 is written.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does the RAL field access policy `\"RC\"` mean?",
            "opts": [
              "Read-Only Constant",
              "Reset Complete",
              "Read to Clear (reading the register clears the field to 0)",
              "Randomize and Compare"
            ],
            "ans": 2,
            "exp": "RC (Read to Clear) clears all bits in the field upon a read operation.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which RAL access methods use the bus interface (`reg_adapter` + driver), consuming simulation clock cycles?",
            "opts": [
              "set() and get()",
              "randomize() and build()",
              "peek() and poke() (Backdoor access)",
              "read() and write() (Frontdoor access)"
            ],
            "ans": 3,
            "exp": "Frontdoor read()/write() generate bus transactions through uvm_reg_adapter onto the bus sequencer/driver.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which RAL access methods bypass the bus and access DUT signals directly via HDL paths in zero simulation time?",
            "opts": [
              "read(UVM_FRONTDOOR) and write(UVM_FRONTDOOR)",
              "peek() and poke() (or read/write with UVM_BACKDOOR)",
              "mirror(UVM_NO_CHECK)",
              "predict() and update()"
            ],
            "ans": 1,
            "exp": "peek() and poke() perform direct backdoor HDL reads/writes in 0ns without toggling bus pins.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "In UVM RAL, what is the difference between the `desired` value and the `mirrored` value of a register field?",
            "opts": [
              "desired is inside the DUT; mirrored is uninitialized",
              "Both always remain identical",
              "mirrored cannot be updated by reads",
              "mirrored tracks what RAL thinks is currently inside the DUT; desired holds the target value queued to be written on update()"
            ],
            "ans": 3,
            "exp": "set() modifies the desired value without touching the DUT; update() writes any dirty registers where desired != mirrored.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does `reg_model.CTRL_REG.mirror(status, UVM_CHECK)` do?",
            "opts": [
              "Resets CTRL_REG to its power-on reset value",
              "Reads CTRL_REG from the DUT, compares the read data against the current mirrored value, and updates the mirror",
              "Deletes the register from uvm_reg_map",
              "Writes the mirrored value to the DUT without reading"
            ],
            "ans": 1,
            "exp": "mirror(..., UVM_CHECK) reads the DUT (frontdoor or backdoor) and raises an error if it differs from the expected mirror.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What are the two mandatory pure virtual conversion methods you must implement in a `uvm_reg_adapter` subclass?",
            "opts": [
              "reg2bus() and bus2reg()",
              "read() and write()",
              "build() and lock_model()",
              "pack() and unpack()"
            ],
            "ans": 0,
            "exp": "reg2bus converts generic uvm_reg_bus_op into a protocol sequence_item; bus2reg extracts uvm_reg_bus_op from the bus item.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does calling `lock_model()` at the end of `reg_block::build()` accomplish?",
            "opts": [
              "Locks the DUT bus against writes",
              "Finalizes address map layouts, checks overlaps, and forbids structural modifications",
              "Freezes simulation time",
              "Starts the hw_reset_seq automatically"
            ],
            "ans": 1,
            "exp": "Every top-level uvm_reg_block must call lock_model() once construction and address mapping finish.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which predefined UVM RAL sequence verifies that all registers power up to their documented reset values?",
            "opts": [
              "uvm_reg_bit_bash_seq",
              "uvm_mem_walk_seq",
              "uvm_reg_shared_access_seq",
              "uvm_reg_hw_reset_seq"
            ],
            "ans": 3,
            "exp": "uvm_reg_hw_reset_seq reads every mapped register after reset and checks against configured reset values.",
            "topic": "UVM RAL Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Which predefined UVM RAL sequence tests every bit of every register by writing 1s and 0s according to field access policies?",
            "opts": [
              "uvm_reg_bit_bash_seq",
              "uvm_mem_access_seq",
              "uvm_reg_access_seq",
              "uvm_reg_hw_reset_seq"
            ],
            "ans": 0,
            "exp": "uvm_reg_bit_bash_seq walks 1s and 0s through every field bit and checks policy compliance (RW, RO, W1C, etc.).",
            "topic": "UVM RAL Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Which predefined RAL sequence verifies frontdoor-write -> backdoor-read and backdoor-write -> frontdoor-read consistency?",
            "opts": [
              "uvm_reg_bit_bash_seq",
              "uvm_reg_hw_reset_seq",
              "uvm_reg_access_seq",
              "uvm_mem_walk_seq"
            ],
            "ans": 2,
            "exp": "uvm_reg_access_seq cross-checks frontdoor bus paths against HDL backdoor paths for every register.",
            "topic": "UVM RAL Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Which predefined RAL sequence executes a walking-ones/zeros test across memories (`uvm_mem`)?",
            "opts": [
              "uvm_reg_bit_bash_seq",
              "uvm_reg_hw_reset_seq",
              "uvm_reg_shared_access_seq",
              "uvm_mem_walk_seq"
            ],
            "ans": 3,
            "exp": "uvm_mem_walk_seq tests memory locations with walking data patterns to detect address aliasing and stuck bits.",
            "topic": "UVM RAL Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "In the UVM 1.2 UBus example, how are read/write timing transfers verified?",
            "opts": [
              "RAL backdoor replaces the master driver",
              "Transfers are checked only in final_phase",
              "Each driver includes its own scoreboard",
              "ubus_master_agent & ubus_slave_agent connect to the bus interface while ubus_bus_monitor broadcasts to scoreboards"
            ],
            "ans": 3,
            "exp": "The UBus reference architecture demonstrates multi-agent master/slave reuse, bus monitoring, and virtual interfacing.",
            "topic": "UVM UBus Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output when `check_config_usage()` runs during `check_phase` in a test where a typo was made in `uvm_config_db::set()`?",
            "opts": [
              "Terminates simulation in build_phase",
              "Fixes the typo automatically",
              "Prints nothing",
              "Reports the unused/unread configuration entry so typos in path or field names are caught"
            ],
            "ans": 3,
            "exp": "check_config_usage() scans the resource pool for entries that were set() but never accessed via get().",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code?\n\nclass base_comp extends uvm_component;\n  `uvm_component_utils(base_comp)\n  function new(string n, uvm_component p); super.new(n,p); endfunction\n  virtual function void hello(); $display(\"BASE\"); endfunction\nendclass\nclass ext_comp extends base_comp;\n  `uvm_component_utils(ext_comp)\n  function new(string n, uvm_component p); super.new(n,p); endfunction\n  virtual function void hello(); $display(\"EXT\"); endfunction\nendclass\n// After set_type_override_by_type(base_comp::get_type(), ext_comp::get_type()):\nbase_comp c = base_comp::type_id::create(\"c\", null);\nc.hello();",
            "opts": [
              "BASE",
              "Compilation error",
              "EXT",
              "null reference error"
            ],
            "ans": 2,
            "exp": "Factory create() returns an ext_comp object assigned to base_comp handle c, and virtual dispatch prints EXT.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "Why is raising/dropping objections inside every single transaction in `driver::run_phase` discouraged?",
            "opts": [
              "It is illegal in UVM 1.2",
              "It corrupts seq_item_port IDs",
              "High performance overhead; objections should wrap the overall test/sequence rather than every packet",
              "Drivers cannot access uvm_phase"
            ],
            "ans": 2,
            "exp": "Per-transaction raise/drop propagates up the hierarchy repeatedly; raising once at the test or top sequence is much faster.",
            "topic": "UVM Objections",
            "diff": "Intermediate"
          },
          {
            "q": "What does `starting_phase` represent inside a `uvm_sequence`?",
            "opts": [
              "Always points to build_phase",
              "The uvm_phase handle (if assigned via default_sequence or manually) used by the sequence to raise/drop objections",
              "The next phase after shutdown_phase",
              "Automatically initialized inside new()"
            ],
            "ans": 1,
            "exp": "When started as a phase's default_sequence or via set_starting_phase(phase), starting_phase is populated (note: null if started manually without setting it!).",
            "topic": "UVM Objections",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if a sequence executes `starting_phase.raise_objection(this)` when started via `seq.start(sqr)` WITHOUT setting `starting_phase`?",
            "opts": [
              "Simulation raises an objection on main_phase",
              "Ignored silently",
              "UVM sets starting_phase to run_phase automatically",
              "Null pointer / bad handle access at runtime because starting_phase is null"
            ],
            "ans": 3,
            "exp": "Always check `if (starting_phase != null)` (or use `get_starting_phase()` in UVM 1.2) before raising objections inside a sequence.",
            "topic": "UVM Objections",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code?\n\nuvm_tlm_fifo #(int) f = new(\"f\", null, 2);\nvoid'(f.try_put(10));\nvoid'(f.try_put(20));\n$display(\"%0d\", f.try_put(30));",
            "opts": [
              "2",
              "30",
              "0",
              "1"
            ],
            "ans": 2,
            "exp": "The FIFO size is 2; after putting 10 and 20 it is full, so the 3rd try_put(30) fails and returns 0.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of `uvm_tlm_fifo::size()` when `new(\"f\", null)` is called with NO explicit size argument?",
            "opts": [
              "16",
              "1",
              "8",
              "0"
            ],
            "ans": 1,
            "exp": "The default depth parameter of uvm_tlm_fifo::new() is size = 1.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of `uvm_is_match(\"env.agent*.drv\", \"env.agent_rx.drv\")`?",
            "opts": [
              "1 (match)",
              "Compilation error",
              "\"env.agent_rx.drv\"",
              "0 (no match)"
            ],
            "ans": 0,
            "exp": "uvm_is_match supports glob wildcards (* and ?); \"env.agent*.drv\" matches \"env.agent_rx.drv\" and returns 1.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "Which method splits a delimited string like `\"a,b,c\"` into a string queue in UVM?",
            "opts": [
              "uvm_split_string(str, \",\", q)",
              "str.split(\",\")",
              "uvm_explode(str, q)",
              "uvm_tokenize(str, q)"
            ],
            "ans": 0,
            "exp": "UVM provides global utility function uvm_split_string(string, sep, ref values[$]).",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "What does `uvm_cmdline_processor::get_inst()` allow a test to do?",
            "opts": [
              "Dump FSDB waveforms",
              "Query simulator command-line plusargs and arguments programmatically at runtime",
              "Override Verilog timescale",
              "Compile SystemVerilog files dynamically"
            ],
            "ans": 1,
            "exp": "uvm_cmdline_processor inspects +plusargs and CLI flags from anywhere in the UVM testbench.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "Why should a UVM monitor clone or allocate a fresh transaction object before calling `ap.write(tx)`?",
            "opts": [
              "Because analysis_port calls delete() on tx",
              "Because ap.write() passes a handle; reusing and mutating the same handle corrupts transactions queued in scoreboards",
              "Because uvm_subscriber only accepts cloned handles",
              "Because SystemVerilog forbids reusing class objects"
            ],
            "ans": 1,
            "exp": "If the monitor reuses one handle across clock cycles, downstream FIFOs/scoreboards holding handles will see overwritten fields.",
            "topic": "UVM Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What does `uvm_top.set_timeout(10ms, 1)` configure?",
            "opts": [
              "A global simulation timeout of 10ms where 1 enables factory/CLI override via +UVM_TIMEOUT",
              "Reset duration of 10ms",
              "Clock period of 10ms",
              "A drain time of 10ms"
            ],
            "ans": 0,
            "exp": "set_timeout sets the maximum simulation runtime before UVM triggers a timeout UVM_FATAL.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when `pack_bytes(arr)` is called on a `uvm_object` whose fields are registered with `` `uvm_field_int ``?",
            "opts": [
              "Serializes the fields cleanly into a byte array arr[] in order",
              "Randomizes all fields",
              "Prints fields as hex to console",
              "Compares arr against another object"
            ],
            "ans": 0,
            "exp": "pack/pack_bytes/pack_ints serializes object fields into bit/byte/int arrays using uvm_packer.",
            "topic": "UVM Base Classes",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code?\n\nbit [7:0] a = 8'hA5, b = 8'hA5;\nuvm_comparer cmp = new();\n$display(\"%0d\", cmp.compare_field_int(\"f\", a, b, 8));",
            "opts": [
              "-1",
              "1 (fields match)",
              "0 (mismatch)",
              "8"
            ],
            "ans": 1,
            "exp": "uvm_comparer::compare_field_int returns 1 when the compared bit vectors are equal and 0 on mismatch.",
            "topic": "UVM Base Classes",
            "diff": "Intermediate"
          },
          {
            "q": "In `uvm_reg_map::add_reg(reg, offset, rights)`, what does `rights = \"RO\"` do?",
            "opts": [
              "Configures the register as Read-Only within that address map",
              "Disables backdoor access",
              "Doubles the address stride",
              "Clears the register on read"
            ],
            "ans": 0,
            "exp": "add_reg maps a register at a base offset inside uvm_reg_map with access rights (e.g., \"RW\", \"RO\", \"WO\").",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What is the role of `n_bytes` and `endian` arguments in `create_map(name, base_addr, n_bytes, endian)`?",
            "opts": [
              "Sets total number of registers in the block",
              "Controls simulation verbosity",
              "Specifies FIFO depth",
              "Defines the bus data width in bytes and UVM_LITTLE_ENDIAN / UVM_BIG_ENDIAN byte ordering"
            ],
            "ans": 3,
            "exp": "create_map establishes the physical bus byte-lane width (n_bytes) and endianness for address-offset calculation.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Why does an unconnected `uvm_seq_item_pull_port` on an active driver cause an error after `connect_phase`?",
            "opts": [
              "Because sequencer requires 2 connections",
              "Its default min_size is 1, so resolve_bindings() reports an unconnected TLM port error",
              "Because it runs in pre_reset_phase",
              "Because driver.new() throws UVM_FATAL"
            ],
            "ans": 1,
            "exp": "uvm_seq_item_pull_port has min_size=1; failing to connect it in connect_phase causes a TLM binding error.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What does `set_report_id_action(ID, UVM_NO_ACTION)` do for a specific message ID?",
            "opts": [
              "Prints that ID to a file only",
              "Turns that ID into UVM_FATAL",
              "Silences and ignores all messages with that ID on the component",
              "Demotes UVM_INFO to debug"
            ],
            "ans": 2,
            "exp": "UVM_NO_ACTION suppresses display, log, count, and exit for matching messages.",
            "topic": "UVM Reporting",
            "diff": "Intermediate"
          },
          {
            "q": "Which component stores the global severity counters used at the end of simulation to print the UVM Report Summary?",
            "opts": [
              "uvm_root",
              "uvm_report_server",
              "uvm_report_catcher",
              "uvm_scoreboard"
            ],
            "ans": 1,
            "exp": "uvm_report_server tallies counts per severity/ID and prints the final Report Summary table.",
            "topic": "UVM Reporting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `m_sequencer` and `p_sequencer` inside a UVM sequence?",
            "opts": [
              "m_sequencer is the generic uvm_sequencer_base handle; p_sequencer is the user-typed handle created by `uvm_declare_p_sequencer",
              "m_sequencer is only for virtual sequences",
              "They have the same class type always",
              "p_sequencer is global; m_sequencer is local to driver"
            ],
            "ans": 0,
            "exp": "m_sequencer has base type uvm_sequencer_base; p_sequencer downcasts it so you can access custom handles on your sequencer.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the role of `uvm_in_order_built_in_comparator #(T)`?",
            "opts": [
              "Compares two incoming analysis streams (before and after) FIFO-style using transaction compare()",
              "Arbitrates between two sequencers",
              "Compares RTL waveforms cycle-by-cycle",
              "Verifies register reset values"
            ],
            "ans": 0,
            "exp": "UVM provides built-in in-order comparators (`uvm_in_order_class_comparator` / `uvm_algorithmic_comparator`) for rapid scoreboard construction.",
            "topic": "UVM Scoreboards",
            "diff": "Intermediate"
          },
          {
            "q": "How do you run two sequences concurrently on the SAME sequencer?",
            "opts": [
              "fork seq1.start(sqr); seq2.start(sqr); join (the sequencer arbitrates items per item)",
              "It is impossible in UVM",
              "sqr.run_parallel(seq1, seq2);",
              "Call seq1.start(sqr) twice without fork"
            ],
            "ans": 0,
            "exp": "Starting multiple sequences in a fork..join on one sequencer allows item-by-item interleaving per the sequencer's arbitration mode.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you try to override `pkt` with `unrelated_class` (which does NOT extend `pkt`) using the UVM factory?",
            "opts": [
              "SystemVerilog converts fields automatically",
              "Factory silently falls back to pkt",
              "`create()` returns null / triggers a fatal type-casting error because unrelated_class is not assignment-compatible with pkt",
              "It succeeds dynamically"
            ],
            "ans": 2,
            "exp": "A factory override subclass MUST derive from the original class so create() can cast the returned handle safely.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code?\n\nuvm_factory f = uvm_factory::get();\n// Assume comp_a is created twice with create() in build_phase\n// One is overridden via set_inst_override_by_type(\"uvm_test_top.env.a1\", comp_a::get_type(), comp_b::get_type())\n$display(\"%s %s\", env.a1.get_type_name(), env.a2.get_type_name());",
            "opts": [
              "comp_a comp_a",
              "comp_b comp_a",
              "comp_b comp_b",
              "null comp_a"
            ],
            "ans": 1,
            "exp": "Only instance uvm_test_top.env.a1 matches the instance override, getting comp_b, while a2 remains comp_a.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "What is the purpose of `uvm_top.finish_on_completion` (default = 1)?",
            "opts": [
              "Automatically calls $finish once all UVM phases complete",
              "Forces an objection drop at 0ns",
              "Closes waveform dump files",
              "Runs final_phase before report_phase"
            ],
            "ans": 0,
            "exp": "By default finish_on_completion=1 so run_test() calls $finish at the end of final_phase.",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when `disable_recording()` is called or `recording_detail == UVM_NONE`?",
            "opts": [
              "Simulation aborts with UVM_ERROR",
              "Transaction recording calls become lightweight no-ops",
              "Coverage bins stop sampling",
              "Analysis ports stop broadcasting"
            ],
            "ans": 1,
            "exp": "Recording can be enabled/disabled per component without changing driver or monitor code.",
            "topic": "UVM Reporting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `begin_tr(tr)` and `end_tr(tr)` inside a driver or monitor?",
            "opts": [
              "Raises and drops objections",
              "Allocates and frees memory manually",
              "Starts and finishes sequencer arbitration",
              "Marks transaction start and completion timestamps on its recording stream"
            ],
            "ans": 3,
            "exp": "begin_tr/end_tr bracket transaction duration on the waveform/transaction database timeline.",
            "topic": "UVM Reporting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this `uvm_reg` call sequence?\n\nreg_a.set(32'h1234);\n// Before update() is called:\n$display(\"mir=%0h des=%0h\", reg_a.get_mirrored_value(), reg_a.get());",
            "opts": [
              "mir=1234 des=1234",
              "mir=1234 des=0",
              "mir=0 des=1234",
              "mir=0 des=0"
            ],
            "ans": 2,
            "exp": "set() modifies only the desired value (`get()` returns 1234) while mirrored stays 0 until update() writes to DUT.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "After `reg_a.set(32'h1234); reg_a.update(status);` completes successfully on a RW register, what are mirrored and desired?",
            "opts": [
              "update() performs a read instead of a write",
              "desired resets to 0",
              "mirrored stays 0",
              "Both mirrored and desired become 32'h1234"
            ],
            "ans": 3,
            "exp": "update() sees desired != mirrored, issues a write(32'h1234) to the DUT, and synchronizes mirrored to 32'h1234.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "When calling `uvm_reg::read(status, value, UVM_FRONTDOOR)`, what happens to the mirrored value when `status == UVM_IS_OK`?",
            "opts": [
              "Mirrored and desired values update to the returned `value`",
              "Mirrored stays unchanged unless mirror() is called",
              "Desired is set to 0",
              "status becomes UVM_NOT_OK"
            ],
            "ans": 0,
            "exp": "A successful RAL read updates both mirrored and desired values (under auto-predict or via explicit predictor).",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does `reg_block.reset(\"HARD\")` do to the register model?",
            "opts": [
              "Resets mirrored and desired values inside the software register model back to configured reset values (does NOT toggle DUT reset pin)",
              "Rebuilds the register block",
              "Clears all address maps",
              "Asserts the RTL reset pin automatically"
            ],
            "ans": 0,
            "exp": "model.reset() synchronizes the RAL shadow model whenever the testbench detects or drives a hardware reset.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does `needs_update()` return on a `uvm_reg`?",
            "opts": [
              "1 if the DUT failed reset",
              "Number of bytes in the register",
              "1 if frontdoor is busy",
              "1 if any field's desired value differs from its mirrored value; 0 otherwise"
            ],
            "ans": 3,
            "exp": "needs_update() detects dirty registers queued via set()/randomize() awaiting update().",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does `uvm_reg::randomize()` randomize inside a register?",
            "opts": [
              "Bus adapter endianness",
              "Address map offsets",
              "The mirrored value directly",
              "Only fields configured with is_rand = 1, respecting field constraints and desired value"
            ],
            "ans": 3,
            "exp": "Register randomization updates the desired field values for rand-enabled fields prior to reg.update(status).",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which method associates a string HDL hierarchical signal path with a `uvm_reg` for zero-time backdoor access?",
            "opts": [
              "uvm_config_db::set()",
              "set_inst_override()",
              "create_map()",
              "add_hdl_path_slice(\"reg_q\", lsb, size)"
            ],
            "ans": 3,
            "exp": "add_hdl_path on the block and add_hdl_path_slice on registers stitch together the full RTL hierarchy path for VPI peek/poke.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if `req.constraint_mode(0)` is needed cleanly inside a sequence?",
            "opts": [
              "Disable constraints inside driver::run_phase",
              "`uvm_do automatically disables all constraints",
              "Use start_item(req); req.c_name.constraint_mode(0); assert(req.randomize()); finish_item(req); instead of `uvm_do",
              "Call req.constraint_mode(0) after finish_item"
            ],
            "ans": 2,
            "exp": "Explicit start_item -> configure constraints -> randomize -> finish_item gives full control over constraints before solving.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the effect of calling `sqr.stop_sequences()`?",
            "opts": [
              "Terminates simulation immediately",
              "Drops all component objections globally",
              "Aborts all sequences currently executing on that sequencer and resets its arbitration queues",
              "Stops only the lowest-priority sequence"
            ],
            "ans": 2,
            "exp": "stop_sequences() is typically used during a mid-simulation reset to cleanly kill active stimulus threads on a sequencer.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `uvm_pool` and `uvm_queue` in UVM container utilities?",
            "opts": [
              "They replace SystemVerilog dynamic arrays",
              "uvm_pool wraps an associative array by key; uvm_queue wraps a dynamic queue indexed by int",
              "Both only store integers",
              "uvm_pool is a FIFO; uvm_queue is a hash table"
            ],
            "ans": 1,
            "exp": "uvm_pool#(KEY, T) provides associative map semantics (`uvm_event_pool`, `uvm_barrier_pool`), while uvm_queue#(T) wraps a queue.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if two components call `uvm_event_pool::get_global(\"sync_evt\")`?",
            "opts": [
              "Returns null unless created via new()",
              "UVM raises a name-collision error",
              "Each component gets an isolated copy",
              "Both retrieve the exact same shared global uvm_event object"
            ],
            "ans": 3,
            "exp": "uvm_event_pool::get_global_pool() returns the singleton pool, enabling named events across disconnected hierarchy branches.",
            "topic": "UVM Synchronization",
            "diff": "Intermediate"
          },
          {
            "q": "In UVM field automation macros, what does passing `UVM_NOCOPY | UVM_NOCOMPARE` do for a field?",
            "opts": [
              "Prevents randomization of the field",
              "Makes the field read-only in RAL",
              "Excludes that field (e.g., timestamp or debug ID) from copy(), clone(), and compare() operations",
              "Deletes the field at compile time"
            ],
            "ans": 2,
            "exp": "Field flags (UVM_ALL_ON, UVM_NOCOPY, UVM_NOCOMPARE, UVM_NOPRINT, UVM_NOPACK) customize each service selectively.",
            "topic": "UVM Base Classes",
            "diff": "Intermediate"
          },
          {
            "q": "What is the primary benefit of connecting a `uvm_subscriber` coverage collector to a monitor's `analysis_port` rather than putting covergroups directly inside the monitor?",
            "opts": [
              "Monitors cannot hold covergroup instances in SystemVerilog",
              "Subscribers run faster than monitors",
              "Covergroups only sample in check_phase",
              "Keeps the protocol monitor clean/reusable while allowing multiple independent functional coverage models to plug in or disable cleanly"
            ],
            "ans": 3,
            "exp": "Decoupling coverage into uvm_subscriber components promotes clean separation of concerns and project reuse.",
            "topic": "UVM Coverage",
            "diff": "Intermediate"
          },
          {
            "q": "What is a `uvm_sequence_library` used for?",
            "opts": [
              "Archiving simulation log files",
              "Maintaining a registered pool of sequences for randomized/cyclic selection and execution",
              "Storing compiled SystemVerilog packages",
              "Mapping hardware registers to bus adapters"
            ],
            "ans": 1,
            "exp": "uvm_sequence_library lets tests register multiple sequences and pick them via UVM_SEQ_LIB_RAND, RANDC, ITEM, or USER modes.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What are the three RAL mirror prediction modes?",
            "opts": [
              "Static, Dynamic, and Virtual prediction",
              "Auto (implicit) prediction, Explicit prediction (via uvm_reg_predictor + monitor), and Passive prediction",
              "Frontdoor, Backdoor, and Sideband prediction",
              "Blocking, Non-blocking, and Pipelined prediction"
            ],
            "ans": 1,
            "exp": "Auto-predict updates mirrors from read/write calls; Explicit prediction uses uvm_reg_predictor attached to the bus monitor's analysis port.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "Why is Explicit Prediction (`uvm_reg_predictor`) preferred over `set_auto_predict(1)` in realistic SoC verification?",
            "opts": [
              "uvm_reg_predictor works without a monitor",
              "It updates the mirror based on actual observed bus traffic, even from non-RAL DMA masters or concurrent bus accesses",
              "Auto-predict cannot handle write operations",
              "Auto-predict only works in passive agents"
            ],
            "ans": 1,
            "exp": "Explicit prediction observes all transactions on the physical bus via the monitor so mirrors stay synchronized regardless of who initiated the access.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "Which adapter property must be set to `1` if your bus driver explicitly sends back a response item via `item_done(rsp)` (distinct from `req`)?",
            "opts": [
              "is_pipelined = 1",
              "auto_predict = 1",
              "provides_responses = 1",
              "supports_byte_enable = 1"
            ],
            "ans": 2,
            "exp": "Setting provides_responses = 1 tells the RAL sequence layer to call get_response() and pass rsp to bus2reg() instead of inspecting req.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "How do you prevent a volatile/status register (or a special control bit like soft-reset) from failing `uvm_reg_bit_bash_seq`?",
            "opts": [
              "Use UVM_BACKDOOR on the adapter",
              "Set verbosity to UVM_NONE",
              "Set NO_REG_BIT_BASH_TEST via uvm_resource_db#(bit)::set(...) on the register's scope",
              "Delete the register from uvm_reg_block"
            ],
            "ans": 2,
            "exp": "Built-in RAL sequences check NO_REG_TESTS / NO_REG_BIT_BASH_TEST / NO_REG_HW_RESET_TEST resource flags to skip side-effect registers.",
            "topic": "UVM RAL Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What is the role of `uvm_reg_cbs` in the register layer?",
            "opts": [
              "Adding custom pre/post read, write, or predict hooks (such as side-effects on register writes) onto registers or fields",
              "Storing register reset values",
              "Compiling register XML into SystemVerilog",
              "Translating register addresses to AXI bursts"
            ],
            "ans": 0,
            "exp": "uvm_reg_cbs lets engineers model hardware side-effects (e.g. writing CTRL clears STAT) in pre_write/post_predict callbacks.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "In UVM RAL, what is a virtual register (`uvm_vreg`)?",
            "opts": [
              "A register that cannot be accessed via frontdoor",
              "A logical register array overlaid on top of a physical `uvm_mem` region (like descriptor tables in SRAM)",
              "An alias of uvm_reg_map",
              "A register inside a virtual sequence"
            ],
            "ans": 1,
            "exp": "uvm_vreg maps structured register fields onto consecutive words inside a uvm_mem.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What does `set_auto_predict(0)` imply when you already wired a `uvm_reg_predictor`?",
            "opts": [
              "Mirrored values update ONLY from the predictor receiving actual bus monitor transactions",
              "Backdoor peek() stops working",
              "Frontdoor write() raises UVM_ERROR",
              "RAL stops updating mirrors altogether"
            ],
            "ans": 0,
            "exp": "Disabling auto-predict avoids double-prediction when a uvm_reg_predictor is actively predicting from monitor traffic.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What happens in a `uvm_env` if a sequence item's `` `uvm_field_* `` automation macros are replaced with manual `do_copy` / `do_compare` / `do_print`?",
            "opts": [
              "Simulation runs significantly faster and compiles cleaner while preserving full object services",
              "uvm_config_db fails to match paths",
              "Factory overrides stop working",
              "Sequence arbitration breaks"
            ],
            "ans": 0,
            "exp": "Writing lean do_copy/do_compare/do_print hooks avoids the large macro expansion overhead in high-throughput verification.",
            "topic": "UVM Base Classes",
            "diff": "Advanced"
          },
          {
            "q": "What is the output of calling `uvm_report_catcher::cb` returning `CAUGHT` instead of `THROW`?",
            "opts": [
              "Promotes UVM_ERROR to UVM_FATAL",
              "Prints the message twice",
              "Re-throws the message to uvm_root",
              "Suppresses the message from further catchers and prevents it from being logged/counted"
            ],
            "ans": 3,
            "exp": "Returning CAUGHT stops the catcher chain and suppresses the message; returning THROW forwards it (possibly modified).",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "Which method overrides the severity of one specific message ID across a component hierarchy without a report catcher?",
            "opts": [
              "comp.set_report_verbosity_level(0)",
              "comp.sprint()",
              "comp.set_report_severity_id_override(UVM_ERROR, \"ID\", UVM_WARNING)",
              "uvm_config_db::set(comp, \"*\", \"err\", 0)"
            ],
            "ans": 2,
            "exp": "uvm_report_object provides set_report_severity_override and set_report_severity_id_override.",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "Why does `uvm_sequence_item` store `m_sequence_id` and `transaction_id`?",
            "opts": [
              "To specify register address width",
              "To route responses back to the exact sequence/request in pipelined or concurrent sequences",
              "To control waveform zoom level",
              "To set factory override priority"
            ],
            "ans": 1,
            "exp": "set_id_info(req) copies m_sequence_id and transaction_id so the sequencer matches rsp back to the sender.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What is a 'protocol layering' architecture in UVM?",
            "opts": [
              "Translating upper-layer protocol sequences (e.g., TCP) onto lower-layer packet/link sequences (e.g., IP/MAC) via intermediate sequencers/translating sequences",
              "Using multiple address maps in RAL",
              "Compiling RTL in separate files",
              "Stacking multiple monitors on the same pins"
            ],
            "ans": 0,
            "exp": "Layered UVM stacks decouple high-level packet generation from lower-layer framing and transport protocols.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What happens if `base_comp::type_id::create(...)` returns an overridden `ext_comp`, and you declare `ext_comp c = base_comp::type_id::create(...)` without `$cast`?",
            "opts": [
              "Runs fine and prints EXT",
              "Returns null at runtime",
              "Compilation error because base_comp::type_id::create has static return type base_comp",
              "Ignores the override"
            ],
            "ans": 2,
            "exp": "SystemVerilog type-checking inspects the static return type of base_comp::type_id::create() (which is base_comp), requiring base handle or $cast.",
            "topic": "UVM Factory & Macros",
            "diff": "Advanced"
          },
          {
            "q": "In UVM 1.2, which method replaced direct access to `seq.starting_phase`?",
            "opts": [
              "get_current_phase()",
              "uvm_phase::get()",
              "get_starting_phase() / set_starting_phase(phase)",
              "phase_handle()"
            ],
            "ans": 2,
            "exp": "UVM 1.2 introduced getter/setter encapsulation `get_starting_phase()` and `set_starting_phase()`.",
            "topic": "UVM Objections",
            "diff": "Advanced"
          },
          {
            "q": "Which method in UVM 1.2 enables automatic objection raise/drop for a sequence when `starting_phase` is set?",
            "opts": [
              "enable_objections(1)",
              "uvm_top.set_auto_end(1)",
              "set_automatic_phase_objection(1)",
              "phase.auto_drop(1)"
            ],
            "ans": 2,
            "exp": "Calling set_automatic_phase_objection(1) in new() makes the sequence raise before body() and drop after body() automatically.",
            "topic": "UVM Objections",
            "diff": "Advanced"
          },
          {
            "q": "What happens if `new(\"f\", null, 0)` is passed as the size argument to `uvm_tlm_fifo`?",
            "opts": [
              "Raises UVM_FATAL",
              "Creates a 0-capacity FIFO that drops all writes",
              "Fails to compile",
              "Creates an UNBOUNDED FIFO with unlimited capacity"
            ],
            "ans": 3,
            "exp": "Size = 0 specifies an unbounded uvm_tlm_fifo (default size when omitted is 1).",
            "topic": "UVM TLM",
            "diff": "Advanced"
          },
          {
            "q": "What happens when a sequence defines BOTH `pre_body()` and `body()` and is executed as a child sequence via `` `uvm_do ``?",
            "opts": [
              "pre_body() runs twice",
              "pre_body() and post_body() are SKIPPED for child sub-sequences unless call_pre_post=1",
              "UVM_FATAL is issued",
              "body() is skipped"
            ],
            "ans": 1,
            "exp": "In UVM 1.2, call_pre_post defaults to 1 only for root seq.start(sqr) calls and 0 for child sequences started from another sequence.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What is the exact sequence execution callback order when `seq.start(sqr)` runs?",
            "opts": [
              "build -> connect -> body",
              "pre_start -> pre_body -> body -> post_body -> post_start",
              "pre_body -> pre_start -> body -> post_start -> post_body",
              "body -> pre_body -> post_body"
            ],
            "ans": 1,
            "exp": "UVM invokes pre_start -> (pre_body if call_pre_post) -> body -> (post_body if call_pre_post) -> post_start.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "Inside a sequence, what are `pre_do(bit is_item)`, `mid_do(uvm_sequence_item this_item)`, and `post_do(uvm_sequence_item this_item)`?",
            "opts": [
              "Item/subsequence execution hooks triggered around start_item -> randomize -> finish_item",
              "RAL prediction hooks",
              "Component phase callbacks",
              "TLM FIFO hooks"
            ],
            "ans": 0,
            "exp": "start_item triggers pre_do; after randomize before send triggers mid_do; after item_done triggers post_do.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "How do you enable transaction recording (`record()`) in UVM?",
            "opts": [
              "Call seq.pack()",
              "Set +UVM_RECORD_ALL=1",
              "Set recording_detail via uvm_config_db#(int)::set(..., \"recording_detail\", UVM_FULL)",
              "Call drv.print()"
            ],
            "ans": 2,
            "exp": "Setting recording_detail to UVM_FULL (or > UVM_NONE) enables automatic transaction stream recording in components/sequencers.",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "What is the purpose of `uvm_heartbeat`?",
            "opts": [
              "Count scoreboard matches",
              "Detect hung tests early by requiring monitored components to raise/drop objections within a configured heartbeat window",
              "Generate a periodic clock signal",
              "Synchronize reset phases across domains"
            ],
            "ans": 1,
            "exp": "uvm_heartbeat monitors an objection and triggers UVM_FATAL if no activity occurs within the watchdog window.",
            "topic": "UVM Objections",
            "diff": "Advanced"
          },
          {
            "q": "If a 64-bit `uvm_reg` is mapped into a 32-bit (`n_bytes = 4`) `uvm_reg_map`, how many bus transactions does `reg.write()` generate?",
            "opts": [
              "1 transfer, truncating the upper 32 bits",
              "2 sequential 32-bit bus transfers handled automatically by the map",
              "UVM_FATAL width mismatch",
              "8 byte-wide transfers"
            ],
            "ans": 1,
            "exp": "uvm_reg_map automatically splits wide registers into multiple n_bytes-sized bus accesses via the adapter.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What does `reg_field.configure(parent, size, lsb_pos, access, volatile, reset, has_reset, is_rand, individually_accessible)` set with `has_reset = 0`?",
            "opts": [
              "Field cannot be randomized",
              "Field has no defined hardware reset value (ignored during reset checks)",
              "Field resets to 0",
              "Field is permanently Read-Only"
            ],
            "ans": 1,
            "exp": "has_reset = 0 marks a field (e.g., uninitialized status/SRAM-backed bit) as having no deterministic hardware reset.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "In UVM, what does `uvm_component::resolve_bindings()` do?",
            "opts": [
              "Validates all TLM port/export/imp min/max connection counts right before end_of_elaboration_phase",
              "Solves sequence item random constraints",
              "Links C DPI functions",
              "Resolves factory type overrides"
            ],
            "ans": 0,
            "exp": "resolve_bindings() checks that every TLM port meets its min_size/max_size connectivity rules after connect_phase.",
            "topic": "UVM TLM",
            "diff": "Advanced"
          },
          {
            "q": "If `UVM_COUNT` is removed from `UVM_ERROR`'s action mask, what happens to `uvm_report_server`'s error tally?",
            "opts": [
              "They cannot be displayed",
              "Simulation hangs",
              "Those errors are NOT counted toward +UVM_MAX_QUIT_COUNT or the final error summary count",
              "They automatically trigger UVM_FATAL"
            ],
            "ans": 2,
            "exp": "UVM_COUNT controls whether a message increments the report server's severity/quit counter.",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "What is a common danger of hard-coding `p_sequencer` inside a reusable leaf sequence?",
            "opts": [
              "Breaks randomization constraints",
              "Prevents factory overrides",
              "Ties the sequence tightly to one specific sequencer class, reducing reusability across environments",
              "Causes objection deadlocks"
            ],
            "ans": 2,
            "exp": "Leaf sequences should prefer config_db or local item fields rather than tight p_sequencer coupling when portability matters.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "Which CLI plusarg applies an instance override directly from the simulation command line?",
            "opts": [
              "+UVM_INST=<path>",
              "+uvm_swap=<a,b>",
              "+UVM_OVERRIDE=<type>",
              "+uvm_set_inst_override=<req_type>,<override_type>,<full_inst_path>"
            ],
            "ans": 3,
            "exp": "Both +uvm_set_type_override and +uvm_set_inst_override exist in UVM's built-in CLI processor.",
            "topic": "UVM CLI & Utilities",
            "diff": "Advanced"
          },
          {
            "q": "In IEEE 1800.2, what is `uvm_coreservice_t` used for?",
            "opts": [
              "Compiling C DPI models",
              "Driving AXI slave responses",
              "Centralized service locator providing access to factory, report_server, and root without static globals",
              "Generating covergroup bins"
            ],
            "ans": 2,
            "exp": "IEEE 1800.2 introduced uvm_coreservice_t (`uvm_coreservice_t::get()`) to replace direct global singletons cleanly.",
            "topic": "UVM Base Classes",
            "diff": "Advanced"
          },
          {
            "q": "In `uvm_tr_database` / `uvm_tr_stream`, what does `open_recorder()` create?",
            "opts": [
              "A text file logger for `uvm_info",
              "A `uvm_recorder` handle tracking begin_time, end_time, and attributes for a transaction",
              "A TLM-2.0 payload socket",
              "A register map adapter"
            ],
            "ans": 1,
            "exp": "uvm_tr_stream::open_recorder returns a uvm_recorder used by begin_tr() and end_tr() to log transaction lifetimes.",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "How do you attach functional coverage inside a UVM register model cleanly?",
            "opts": [
              "Put covergroups inside uvm_reg_adapter",
              "Pass UVM_CVR_ALL (or UVM_CVR_REG_BITS / FIELD_VALS) to include_coverage() and implement sample()/sample_values()",
              "Override uvm_driver::run_phase",
              "Call uvm_config_db::dump()"
            ],
            "ans": 1,
            "exp": "RAL supports built-in address-map and bit/field-value coverage enabled via uvm_reg::include_coverage() and set_coverage().",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What happens if `supports_byte_enable = 0` on a `uvm_reg_adapter` when accessing a 1-byte field inside a 4-byte register?",
            "opts": [
              "Simulation fails immediately",
              "Bytes are dropped",
              "Adapter sets byte_en = 4'b1111 silently",
              "RAL performs a full 4-byte read-modify-write if necessary or accesses full bus width"
            ],
            "ans": 3,
            "exp": "supports_byte_enable tells RAL whether the underlying bus protocol supports partial-word byte-enable strobes.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What is the purpose of `uvm_reg_frontdoor` user-defined sequence?",
            "opts": [
              "Logs register accesses to CSV",
              "Replaces uvm_scoreboard",
              "Allows custom multi-step or indirect bus protocols (like I2C/SPI/indirect-indexed) to execute register reads/writes",
              "Bypasses the bus via HDL path"
            ],
            "ans": 2,
            "exp": "Custom uvm_reg_frontdoor classes override normal adapter translation for indirect/burst register access schemes.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What happens to a `uvm_driver` if `sqr.stop_sequences()` kills a sequence BETWEEN `get_next_item(req)` and `item_done()`?",
            "opts": [
              "The driver may still hold the in-flight item; reset handling must ensure driver clears state cleanly",
              "The monitor disconnects",
              "Scoreboard crashes",
              "item_done() becomes illegal"
            ],
            "ans": 0,
            "exp": "Drivers must guard reset sequences so item_done() isn't lost or duplicated across reset recovery.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Advanced"
          },
          {
            "q": "Which method in `uvm_sequence_base` returns 1 while the sequence is actively executing `body()`?",
            "opts": [
              "check_phase()",
              "has_lock()",
              "get_sequence_state() == UVM_BODY (or UVM_POST_BODY)",
              "is_active()"
            ],
            "ans": 2,
            "exp": "get_sequence_state() tracks CREATED, PRE_START, PRE_BODY, BODY, POST_BODY, POST_START, STOPPED, FINISHED.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "In a `uvm_driver` with pipelined protocols (e.g., AHB/AXI), why is spawning forked driver threads or using `get(req)` preferred over blocking `get_next_item -> wait_done -> item_done`?",
            "opts": [
              "It allows pulling the address-phase item for transfer N+1 while the data-phase for transfer N is still in progress",
              "Virtual interfaces forbid blocking tasks",
              "Blocking get_next_item cannot drive clocks",
              "Pipelines cannot use sequences"
            ],
            "ans": 0,
            "exp": "Calling get_next_item + item_done right after address acceptance (or get(req)) lets the sequencer supply pipelined back-to-back items.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Advanced"
          },
          {
            "q": "What is the role of `response_handler(uvm_sequence_item response)` when `use_response_handler(1)` is enabled in a sequence?",
            "opts": [
              "Forwards responses to scoreboard",
              "Handles returned responses asynchronously via a callback function instead of blocking on get_response()",
              "Deletes responses automatically",
              "Converts responses into RAL writes"
            ],
            "ans": 1,
            "exp": "Pipelined sequences enable use_response_handler(1) so incoming responses trigger response_handler() without stalling request generation.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What is the difference between `set_inst_override_by_type` called on a `uvm_component` (`this.set_inst_override_by_type(...)`) vs on `uvm_factory`?",
            "opts": [
              "Factory method cannot use wildcards",
              "They are unrelated",
              "Component method affects global type",
              "Component method prepends `this.get_full_name()` automatically as relative path; factory method expects full path from root"
            ],
            "ans": 3,
            "exp": "Calling set_inst_override_by_type on a component uses a relative child path, keeping environments relocatable.",
            "topic": "UVM Factory & Macros",
            "diff": "Advanced"
          },
          {
            "q": "What does `wait_for_state(UVM_PHASE_STARTED)` on a `uvm_phase` object allow a component or testbench module to do?",
            "opts": [
              "Synchronize an external thread to wait until a specific UVM phase reaches STARTED or ENDED state",
              "Pause objections indefinitely",
              "Jump backward to build_phase",
              "Freeze the simulation clock"
            ],
            "ans": 0,
            "exp": "wait_for_state() lets non-phase tasks synchronize with phase state transitions (STARTED, EXECUTING, ENDED, DONE).",
            "topic": "UVM Phases",
            "diff": "Advanced"
          },
          {
            "q": "What is the purpose of `uvm_algorithmic_comparator #(BEFORE, AFTER, TRANSFORMER)`?",
            "opts": [
              "Compresses VCD waveform logs",
              "Generates constrained random payloads",
              "Transforms input transactions through a reference model before comparing against actual output transactions",
              "Runs sorting algorithms on coverage bins"
            ],
            "ans": 2,
            "exp": "uvm_algorithmic_comparator applies a transformer class to BEFORE transactions to produce expected AFTER transactions automatically.",
            "topic": "UVM Scoreboards",
            "diff": "Advanced"
          }
        ]
      },
      {
        "id": "uvm_basic",
        "title": "Set 1: UVM 1.2 Basic Foundations (58)",
        "questions": [
          {
            "q": "Which base class sits at the very root of the entire UVM class hierarchy?",
            "opts": [
              "uvm_component",
              "uvm_object",
              "uvm_void",
              "uvm_root"
            ],
            "ans": 2,
            "exp": "uvm_void is the abstract root base class from which uvm_object and all other UVM classes inherit.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Which two classes inherit directly from uvm_object in the core UVM hierarchy?",
            "opts": [
              "uvm_env and uvm_test",
              "uvm_driver and uvm_monitor",
              "uvm_report_object (leading to uvm_component) and uvm_transaction",
              "uvm_reg and uvm_mem"
            ],
            "ans": 2,
            "exp": "uvm_object splits into structural hierarchy via uvm_report_object -> uvm_component, and dynamic data via uvm_transaction -> uvm_sequence_item.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the key architectural difference between uvm_object and uvm_component?",
            "opts": [
              "uvm_component cannot be registered with the factory",
              "uvm_object requires a parent handle in new()",
              "uvm_object has build_phase and run_phase; uvm_component does not",
              "uvm_component has hierarchy, phases, and persists through simulation; uvm_object is dynamic transient data"
            ],
            "ans": 3,
            "exp": "Components form the static testbench topology created in build_phase with parent handles and execute phases; objects represent transient data/sequences.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What are the constructor arguments required for a class extending uvm_component?",
            "opts": [
              "function new(uvm_phase phase)",
              "function new(string name, uvm_component parent)",
              "function new() with zero arguments",
              "function new(string name = \"obj\")"
            ],
            "ans": 1,
            "exp": "Every uvm_component takes (string name, uvm_component parent) so it can attach to the hierarchical tree.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What are the constructor arguments for a class extending uvm_object or uvm_sequence_item?",
            "opts": [
              "function new(uvm_object parent, string name)",
              "function new(string name = \"...\")",
              "function new(bit is_active)",
              "function new(string name, uvm_component parent)"
            ],
            "ans": 1,
            "exp": "Objects do not sit in the static component hierarchy, so new() takes only a single string name with a default value.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Which component instantiates and connects the driver, monitor, and sequencer for a single interface?",
            "opts": [
              "uvm_scoreboard",
              "uvm_agent",
              "uvm_env",
              "uvm_subscriber"
            ],
            "ans": 1,
            "exp": "A uvm_agent encapsulates the driver, monitor, and sequencer for one bus interface.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "When a uvm_agent is configured as UVM_PASSIVE, which subcomponents does it instantiate?",
            "opts": [
              "Driver and monitor only",
              "Driver, sequencer, and monitor",
              "Scoreboard and sequencer",
              "Only the monitor"
            ],
            "ans": 3,
            "exp": "A passive agent only observes bus activity via its monitor and never drives stimulus (no driver or sequencer).",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "When a uvm_agent is configured as UVM_ACTIVE, which components are instantiated inside it?",
            "opts": [
              "Virtual sequencer and predictor",
              "Monitor only",
              "Driver, sequencer, and monitor",
              "Driver and scoreboard"
            ],
            "ans": 2,
            "exp": "An active agent generates and drives stimulus, instantiating driver, sequencer, and monitor.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Which top-level UVM class serves as the parent for tests and the singleton root node of the testbench hierarchy?",
            "opts": [
              "uvm_env",
              "uvm_coreservice_t",
              "uvm_root (uvm_top)",
              "uvm_test"
            ],
            "ans": 2,
            "exp": "uvm_root (accessed via uvm_top or uvm_root::get()) is the top-level singleton parent of uvm_test_top.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the default instance name of the test instantiated by run_test()?",
            "opts": [
              "\"uvm_test_top\"",
              "\"test_inst\"",
              "\"uvm_env_top\"",
              "\"top_test\""
            ],
            "ans": 0,
            "exp": "run_test() always instantiates the selected uvm_test subclass with the instance name \"uvm_test_top\".",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Which UVM component is responsible for checking DUT correctness by comparing actual output transactions against expected results?",
            "opts": [
              "uvm_scoreboard",
              "uvm_agent",
              "uvm_driver",
              "uvm_sequencer"
            ],
            "ans": 0,
            "exp": "The uvm_scoreboard receives observed transactions (typically via analysis ports) and verifies functional correctness.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What does the driver do inside a UVM testbench?",
            "opts": [
              "Samples DUT pins without driving them",
              "Generates constraints across multiple environments",
              "Translates transaction-level sequence items into pin-level DUT interface signals",
              "Mirrors register bit fields automatically"
            ],
            "ans": 2,
            "exp": "The driver pulls uvm_sequence_item transactions from the sequencer and drives the DUT pins using a virtual interface.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the primary role of a UVM monitor?",
            "opts": [
              "Passively sample pin-level bus signals, reconstruct transactions, and broadcast them via an analysis port",
              "Arbitrate among concurrent sequences",
              "Drive reset and clock signals onto the DUT",
              "Override component types in the factory"
            ],
            "ans": 0,
            "exp": "A monitor passively observes interface pins and publishes reconstructed transactions on its uvm_analysis_port.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Which macro must be used to register a uvm_component subclass with the UVM factory?",
            "opts": [
              "`uvm_component_utils",
              "`uvm_register_cb",
              "`uvm_field_int",
              "`uvm_object_utils"
            ],
            "ans": 0,
            "exp": "`uvm_component_utils(T) registers non-parameterized uvm_component subclasses with the factory.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "Which macro registers a non-parameterized uvm_object or uvm_sequence_item subclass with the factory?",
            "opts": [
              "`uvm_declare_p_sequencer",
              "`uvm_object_utils",
              "`uvm_component_utils",
              "`uvm_component_param_utils"
            ],
            "ans": 1,
            "exp": "`uvm_object_utils(T) registers objects, sequence items, and sequences with the factory.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "Which macro registers a parameterized class such as `class my_tx #(int W=8) extends uvm_sequence_item`?",
            "opts": [
              "`uvm_object_utils(my_tx)",
              "`uvm_object_param_utils(my_tx#(W))",
              "`uvm_param_utils(my_tx)",
              "`uvm_component_utils(my_tx)"
            ],
            "ans": 1,
            "exp": "Parameterized classes must use `uvm_object_param_utils or `uvm_component_param_utils.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "Why should you call `type_id::create(...)` instead of `new(...)` when instantiating UVM objects and components?",
            "opts": [
              "create() enables factory type and instance overrides without editing source code",
              "new() causes a compilation error in SystemVerilog",
              "create() automatically raises an objection",
              "new() cannot allocate memory inside build_phase"
            ],
            "ans": 0,
            "exp": "Calling create() consults the UVM factory table so tests can substitute derived classes non-intrusively.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "What are the four UVM report severity levels?",
            "opts": [
              "UVM_DEBUG, UVM_LOG, UVM_ALERT, UVM_PANIC",
              "UVM_DISPLAY, UVM_COUNT, UVM_EXIT, UVM_STOP",
              "UVM_INFO, UVM_WARNING, UVM_ERROR, UVM_FATAL",
              "UVM_NONE, UVM_LOW, UVM_MEDIUM, UVM_HIGH"
            ],
            "ans": 2,
            "exp": "UVM defines four severities: UVM_INFO, UVM_WARNING, UVM_ERROR, and UVM_FATAL.",
            "topic": "UVM Reporting",
            "diff": "Basic"
          },
          {
            "q": "What is the default verbosity setting in UVM if +UVM_VERBOSITY is not specified?",
            "opts": [
              "UVM_NONE (0)",
              "UVM_HIGH (300)",
              "UVM_MEDIUM (200)",
              "UVM_LOW (100)"
            ],
            "ans": 2,
            "exp": "By default, UVM enables messages up to UVM_MEDIUM (value 200).",
            "topic": "UVM Reporting",
            "diff": "Basic"
          },
          {
            "q": "What is the output when running with +UVM_VERBOSITY=UVM_LOW for this code?\n\n`uvm_info(\"MON\", \"Cycle 1\", UVM_NONE)\n`uvm_info(\"MON\", \"Cycle 2\", UVM_LOW)\n`uvm_info(\"MON\", \"Cycle 3\", UVM_MEDIUM)",
            "opts": [
              "Prints Cycle 1 and Cycle 2 only",
              "Prints Cycle 1, Cycle 2, and Cycle 3",
              "Prints nothing",
              "Prints Cycle 2 only"
            ],
            "ans": 0,
            "exp": "Messages print if msg_verbosity <= threshold. UVM_NONE (0) and UVM_LOW (100) <= UVM_LOW (100), while UVM_MEDIUM (200) is filtered.",
            "topic": "UVM Reporting",
            "diff": "Basic"
          },
          {
            "q": "Which severity level causes UVM to immediately terminate simulation by default (`UVM_EXIT`)?",
            "opts": [
              "UVM_WARNING",
              "UVM_FATAL",
              "UVM_ERROR",
              "UVM_INFO"
            ],
            "ans": 1,
            "exp": "UVM_FATAL triggers UVM_DISPLAY | UVM_EXIT by default, terminating simulation immediately.",
            "topic": "UVM Reporting",
            "diff": "Basic"
          },
          {
            "q": "Which method returns a brand-new deep copy of a uvm_object without calling new() separately?",
            "opts": [
              "clone()",
              "copy()",
              "sprint()",
              "compare()"
            ],
            "ans": 0,
            "exp": "clone() allocates a new instance via create() and invokes copy() on it, returning a uvm_object handle.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the return type of `tx.clone()` in SystemVerilog UVM, requiring a `$cast` to your derived packet type?",
            "opts": [
              "uvm_void",
              "bit",
              "uvm_transaction",
              "uvm_object"
            ],
            "ans": 3,
            "exp": "uvm_object::clone() is declared to return a base uvm_object handle, so $cast(dst, src.clone()) is required.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the output of this code?\n\nmy_tx a = my_tx::type_id::create(\"a\");\nmy_tx b;\na.addr = 32'hCAFE;\nb = a;\nb.addr = 32'hBEEF;\n$display(\"%0h\", a.addr);",
            "opts": [
              "beef",
              "Compilation error",
              "cafe",
              "0"
            ],
            "ans": 0,
            "exp": "b = a copies the class handle (shallow reference), so both a and b point to the same object. Modifying b.addr updates a.addr to beef.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What does `get_full_name()` return on a uvm_component inside `uvm_test_top.env.agent.drv`?",
            "opts": [
              "\"uvm_top.drv\"",
              "\"agent.drv\"",
              "\"drv\"",
              "\"uvm_test_top.env.agent.drv\""
            ],
            "ans": 3,
            "exp": "get_full_name() returns the complete hierarchical dot-separated path from uvm_test_top.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the order of the three standard printer styles available in UVM?",
            "opts": [
              "uvm_fast_printer, uvm_deep_printer, uvm_flat_printer",
              "uvm_table_printer, uvm_tree_printer, uvm_line_printer",
              "uvm_hex_printer, uvm_bin_printer, uvm_dec_printer",
              "uvm_csv_printer, uvm_json_printer, uvm_xml_printer"
            ],
            "ans": 1,
            "exp": "UVM provides uvm_table_printer (default), uvm_tree_printer, and uvm_line_printer.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Which method prints an object to a string rather than stdout?",
            "opts": [
              "convert2string()",
              "print()",
              "do_print()",
              "sprint()"
            ],
            "ans": 3,
            "exp": "sprint() formats the object into a string so you can embed it cleanly inside `uvm_info calls.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What does `do_compare(uvm_object rhs, uvm_comparer comparer)` need first to access derived fields in `rhs`?",
            "opts": [
              "rhs = this.clone()",
              "comparer.check_null()",
              "super.build_phase()",
              "$cast(rhs_typed, rhs)"
            ],
            "ans": 3,
            "exp": "do_compare receives a uvm_object rhs handle, so $cast must downcast rhs to the user transaction class.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Which simulator command-line plusarg selects the UVM test class at run time without recompiling?",
            "opts": [
              "+TEST_CLASS=<test_class_name>",
              "+UVM_SELECT=<test_class_name>",
              "+UVM_TESTNAME=<test_class_name>",
              "+UVM_RUN_TEST=<test_class_name>"
            ],
            "ans": 2,
            "exp": "run_test() checks +UVM_TESTNAME to override any default test name passed to run_test().",
            "topic": "UVM CLI & Utilities",
            "diff": "Basic"
          },
          {
            "q": "Which simulator plusarg sets the maximum UVM_ERROR count before simulation automatically quits?",
            "opts": [
              "+UVM_QUIT_ERRORS=N",
              "+UVM_ERR_LIMIT=N",
              "+UVM_MAX_QUIT_COUNT=N",
              "+UVM_STOP_ON_ERR=N"
            ],
            "ans": 2,
            "exp": "+UVM_MAX_QUIT_COUNT sets the quit count threshold on uvm_report_server.",
            "topic": "UVM CLI & Utilities",
            "diff": "Basic"
          },
          {
            "q": "In `top_tb`, where should `run_test()` be called?",
            "opts": [
              "Inside a sequence body() task",
              "Inside the driver's run_phase",
              "Inside an initial block in the top testbench module",
              "Inside the environment's build_phase"
            ],
            "ans": 2,
            "exp": "run_test() starts UVM phasing and is invoked inside an initial block in the top-level SystemVerilog module.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Why should `run_test()` not be called inside a `program` block when DUT runs in a `module`?",
            "opts": [
              "Module-based clocking and standard UVM testbench wrappers avoid Reactive-region races",
              "run_test() is a function, not a task",
              "program blocks do not support initial blocks",
              "program blocks forbid class creation"
            ],
            "ans": 0,
            "exp": "Modern IEEE 1800 / UVM guidelines instantiate top testbenches in modules with clocking blocks rather than program blocks.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the execution direction of `build_phase(uvm_phase phase)` across the component tree?",
            "opts": [
              "Top-down (parent before child)",
              "Parallel across all components",
              "Bottom-up (child before parent)",
              "Random order"
            ],
            "ans": 0,
            "exp": "build_phase executes top-down so parent components can configure children via uvm_config_db before child components build.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What is the execution direction of `connect_phase(uvm_phase phase)`?",
            "opts": [
              "Top-down (parent before child)",
              "Sorted alphabetically",
              "Concurrent/forked",
              "Bottom-up (child before parent)"
            ],
            "ans": 3,
            "exp": "connect_phase executes bottom-up so child exports/imps exist before parents wire TLM connections.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "Which standard UVM phase consumes simulation time (is a `task` rather than a `function`)?",
            "opts": [
              "run_phase",
              "check_phase",
              "build_phase",
              "connect_phase"
            ],
            "ans": 0,
            "exp": "Common phases (build, connect, end_of_elaboration, start_of_simulation, extract, check, report, final) are zero-time functions; run_phase (and its 12 sub-phases) are time-consuming tasks.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What happens if NO component or sequence calls `phase.raise_objection(this)` in `run_phase`?",
            "opts": [
              "UVM issues a UVM_FATAL error immediately",
              "Simulation runs forever until watchdog timeout",
              "uvm_root automatically raises an objection",
              "run_phase ends immediately at 0ns without running stimulus"
            ],
            "ans": 3,
            "exp": "UVM ends run_phase as soon as the objection count reaches zero; without any raised objection it exits at 0ns.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "Which two methods work together to prevent premature termination of `run_phase`?",
            "opts": [
              "lock and unlock",
              "uvm_config_db::set and get",
              "start_item and finish_item",
              "phase.raise_objection(this) and phase.drop_objection(this)"
            ],
            "ans": 3,
            "exp": "Components or sequences raise an objection before stimulus and drop it once all stimulus/drain completes.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "What is the execution order of the post-run UVM cleanup phases?",
            "opts": [
              "check_phase -> extract_phase -> final_phase -> report_phase",
              "extract_phase -> check_phase -> report_phase -> final_phase",
              "report_phase -> check_phase -> extract_phase -> final_phase",
              "final_phase -> report_phase -> check_phase -> extract_phase"
            ],
            "ans": 1,
            "exp": "After run_phase finishes, UVM executes extract, check, report, and final phases sequentially bottom-up/top-down per spec.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "Which method lets you wait extra clock cycles after the last objection is dropped before ending the phase?",
            "opts": [
              "phase.raise_objection(this, 100ns)",
              "uvm_top.set_timeout(100ns)",
              "phase.jump(uvm_extract_phase::get())",
              "phase.phase_done.set_drain_time(this, 100ns)"
            ],
            "ans": 3,
            "exp": "set_drain_time() delays phase completion after all objections drop so in-flight DUT responses can drain cleanly.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "In which UVM phase should TLM port-to-export connections (`drv.seq_item_port.connect(...)`) be made?",
            "opts": [
              "build_phase",
              "run_phase",
              "end_of_elaboration_phase",
              "connect_phase"
            ],
            "ans": 3,
            "exp": "Components are created in build_phase and their TLM ports/exports are wired together in connect_phase.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "In UVM RAL hierarchy, what is the correct containment order from largest to smallest?",
            "opts": [
              "uvm_mem -> uvm_reg_block -> uvm_reg",
              "uvm_reg -> uvm_reg_block -> uvm_reg_field",
              "uvm_reg_block -> uvm_reg -> uvm_reg_field",
              "uvm_reg_map -> uvm_reg_field -> uvm_reg"
            ],
            "ans": 2,
            "exp": "A register block contains uvm_reg registers (and uvm_mem/sub-blocks), and each register contains bit-level uvm_reg_fields.",
            "topic": "UVM RAL",
            "diff": "Basic"
          },
          {
            "q": "In a `uvm_driver`, what is the difference between `seq_item_port` and `seq_item_export`?",
            "opts": [
              "Both components own seq_item_port",
              "Driver connects to monitor via seq_item_port",
              "Sequencer owns seq_item_port; Driver owns seq_item_export",
              "Driver owns seq_item_port (pull port); Sequencer owns seq_item_export (imp)"
            ],
            "ans": 3,
            "exp": "Driver pulls items via its seq_item_port connected to the sequencer's seq_item_export.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Basic"
          },
          {
            "q": "What is the output of this `connect_phase` line inside `uvm_agent`?\n\nif (get_is_active() == UVM_ACTIVE)\n  driver.seq_item_port.connect(sequencer.seq_item_export);",
            "opts": [
              "Disconnects monitor analysis port",
              "Causes null-pointer error in UVM_ACTIVE mode",
              "Wires driver to sequencer cleanly only when agent is active",
              "Throws compile error because export must connect to port"
            ],
            "ans": 2,
            "exp": "Guarding driver/sequencer build and connect with get_is_active() == UVM_ACTIVE makes passive/active switching seamless.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What does `get_is_active()` return by default on a fresh `uvm_agent` if not overridden?",
            "opts": [
              "UVM_PASSIVE",
              "UVM_NONE",
              "0 (null)",
              "UVM_ACTIVE"
            ],
            "ans": 3,
            "exp": "uvm_agent initializes its `is_active` property to UVM_ACTIVE by default.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "Which method prints the entire built UVM component hierarchy topology in `end_of_elaboration_phase`?",
            "opts": [
              "this.check_phase()",
              "uvm_factory::get().print()",
              "uvm_top.print_topology()",
              "uvm_config_db#(int)::dump()"
            ],
            "ans": 2,
            "exp": "uvm_top.print_topology() outputs the complete component tree once build_phase and connect_phase are finished.",
            "topic": "UVM Testbench Architecture",
            "diff": "Basic"
          },
          {
            "q": "What is the output order of `build_phase` for `test` -> `env` -> `agent`?",
            "opts": [
              "Simultaneously in random order",
              "test -> env -> agent",
              "env -> test -> agent",
              "agent -> env -> test"
            ],
            "ans": 1,
            "exp": "build_phase executes top-down: parent test runs build_phase before creating/building env, which builds before agent.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What is the output order of `connect_phase` for `test` -> `env` -> `agent` -> `drv`?",
            "opts": [
              "env -> agent -> drv -> test",
              "Alphabetical order",
              "drv -> agent -> env -> test",
              "test -> env -> agent -> drv"
            ],
            "ans": 2,
            "exp": "connect_phase executes bottom-up: leaf components connect first up toward test.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What happens if two components BOTH call `phase.raise_objection(this)` and only ONE calls `phase.drop_objection(this)`?",
            "opts": [
              "The phase exits as soon as the first drops",
              "UVM drops all objections after drain time",
              "The second component emits UVM_WARNING",
              "The objection count stays at 1 and run_phase hangs until timeout"
            ],
            "ans": 3,
            "exp": "The phase objection counter must reach 0 (every raise matched by a drop) before run_phase can exit.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "What does `peek(t)` do compared to `get(t)` on a `uvm_tlm_fifo`?",
            "opts": [
              "They are identical",
              "peek returns 0 if FIFO is empty",
              "peek copies the oldest item WITHOUT removing it from the FIFO; get removes it",
              "peek removes the newest item"
            ],
            "ans": 2,
            "exp": "peek() reads the front element non-destructively while leaving it inside the FIFO.",
            "topic": "UVM TLM",
            "diff": "Basic"
          },
          {
            "q": "What is the output when `set_type_override_by_name(\"pkt\", \"bad_pkt\")` is executed BEFORE `pkt::type_id::create(\"p\")`?",
            "opts": [
              "Fails at compile time",
              "Creates pkt and prints a warning",
              "Returns null",
              "Creates an instance of bad_pkt instead of pkt"
            ],
            "ans": 3,
            "exp": "Both bad_pkt and pkt must be registered with the factory; set_type_override_by_name substitutes bad_pkt dynamically.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "Which method prints all registered factory classes and active type/instance overrides?",
            "opts": [
              "uvm_factory::get().print()",
              "uvm_config_db#(int)::dump()",
              "this.sprint()",
              "uvm_top.print_topology()"
            ],
            "ans": 0,
            "exp": "Calling factory.print() (often in end_of_elaboration_phase) displays registered types and active overrides.",
            "topic": "UVM Factory & Macros",
            "diff": "Basic"
          },
          {
            "q": "What is the output when running this UVM snippet?\n\nclass tx extends uvm_sequence_item;\n  rand bit [3:0] len;\n  `uvm_object_utils(tx)\n  function new(string n=\"tx\"); super.new(n); endfunction\nendclass\n// Inside sequence body():\n// `uvm_do_with(req, { len == 4'd12; })\n// $display(\"len=%0d\", req.len);",
            "opts": [
              "len=12",
              "Compile error",
              "Random value 0..15 ignoring 12",
              "len=0"
            ],
            "ans": 0,
            "exp": "`uvm_do_with creates req, calls start_item, applies the inline constraint { len == 12; }, and sends via finish_item.",
            "topic": "UVM Sequences",
            "diff": "Basic"
          },
          {
            "q": "Which method inside `uvm_component` checks if a child component named `\"agent\"` exists?",
            "opts": [
              "find(\"agent\")",
              "get_child(\"agent\") != null (or has_child)",
              "lookup(\"agent\")",
              "uvm_top.search()"
            ],
            "ans": 1,
            "exp": "get_child(name) returns the child uvm_component handle or null if absent; get_children populates a queue of children.",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "What is the output of this code inside `build_phase` of `my_env`?\n\nmy_tx t = my_tx::type_id::create(\"t\");\n$display(\"%s\", t.get_name());",
            "opts": [
              "empty string",
              "uvm_test_top.env.t",
              "t",
              "my_tx"
            ],
            "ans": 2,
            "exp": "get_name() returns the leaf string name passed to create(\"t\").",
            "topic": "UVM Base Classes",
            "diff": "Basic"
          },
          {
            "q": "Why should `run_phase` in a UVM monitor NEVER raise and hold a permanent objection?",
            "opts": [
              "Monitors run in build_phase",
              "Monitors lack a uvm_phase argument",
              "Monitors are passive forever loops; raising a permanent objection prevents simulation from ever ending",
              "Monitors cannot access virtual interfaces"
            ],
            "ans": 2,
            "exp": "Only active stimulus owners (tests, top/virtual sequences) should hold objections; passive monitors run until phases end.",
            "topic": "UVM Objections",
            "diff": "Basic"
          },
          {
            "q": "Which phase executes RIGHT AFTER `connect_phase` and BEFORE `start_of_simulation_phase`?",
            "opts": [
              "build_phase",
              "extract_phase",
              "run_phase",
              "end_of_elaboration_phase"
            ],
            "ans": 3,
            "exp": "The elaboration sequence is: build_phase -> connect_phase -> end_of_elaboration_phase -> start_of_simulation_phase.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "In which phase is printing topology (`uvm_top.print_topology()`) or checking factory overrides most appropriate?",
            "opts": [
              "end_of_elaboration_phase",
              "build_phase",
              "extract_phase",
              "final_phase"
            ],
            "ans": 0,
            "exp": "In end_of_elaboration_phase, all components are built and all TLM bindings are resolved cleanly.",
            "topic": "UVM Phases",
            "diff": "Basic"
          },
          {
            "q": "What is the purpose of `final_phase` in UVM?",
            "opts": [
              "Comparing scoreboard queues",
              "Registering factory overrides",
              "Final housekeeping after report_phase (closing files, external tool cleanup) before $finish",
              "Driving final reset pulses onto DUT"
            ],
            "ans": 2,
            "exp": "final_phase runs last after extract, check, and report phases to complete final cleanup.",
            "topic": "UVM Phases",
            "diff": "Basic"
          }
        ]
      },
      {
        "id": "uvm_inter",
        "title": "Set 2: UVM 1.2 Intermediate Practice (102)",
        "questions": [
          {
            "q": "What is the direction of control vs data for a `uvm_blocking_put_port`?",
            "opts": [
              "Consumer initiates put() and pulls data from producer",
              "Producer initiates put() call and sends transaction data to consumer",
              "Multiple consumers pull simultaneously",
              "Data flows backward while call flows forward"
            ],
            "ans": 1,
            "exp": "In put(), the producer calls put_port.put(tx) to push a transaction to the consumer's put_imp.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "How many type parameters does `uvm_blocking_put_imp #(T, IMP)` take compared to `uvm_blocking_put_port #(T)`?",
            "opts": [
              "Port takes 2 parameters; Imp takes 1",
              "Both take 1 parameter",
              "Imp takes 3 parameters",
              "Imp takes 2 parameters (transaction type and implementing component class); Port takes 1 (transaction type)"
            ],
            "ans": 3,
            "exp": "Every *_imp class takes (REQ_TYPE, COMPONENT_TYPE) so it can invoke the callback method on the owning component.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if a `uvm_analysis_port` has ZERO connected subscribers when `ap.write(tx)` is called?",
            "opts": [
              "UVM_FATAL is issued for unconnected port",
              "Simulation blocks until a subscriber connects",
              "tx is queued in uvm_top",
              "Nothing happens; execution continues cleanly with zero errors"
            ],
            "ans": 3,
            "exp": "Unlike standard TLM ports (which default to min_size=1), uvm_analysis_port has min_size=0 and supports 0 to N subscribers.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "Why must the `write(T t)` method connected to a `uvm_analysis_port` be a `function` rather than a `task`?",
            "opts": [
              "SystemVerilog forbids tasks inside uvm_scoreboard",
              "Analysis ports only pass 1-bit flags",
              "Analysis broadcasts must complete in zero simulation time without blocking the monitor",
              "Ports cannot call tasks across class boundaries"
            ],
            "ans": 2,
            "exp": "A monitor broadcasting via ap.write() must never be stalled by any subscriber, so write() is a zero-time void function.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "Which macro allows a single scoreboard to have two separate `write` methods (e.g., `write_exp` and `write_act`)?",
            "opts": [
              "`uvm_declare_p_sequencer",
              "`uvm_analysis_imp_decl(_suffix)",
              "`uvm_field_object",
              "`uvm_component_utils_begin"
            ],
            "ans": 1,
            "exp": "`uvm_analysis_imp_decl(_exp) generates uvm_analysis_imp_exp which invokes write_exp() instead of write().",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What is the main advantage of using `uvm_tlm_analysis_fifo` inside a scoreboard?",
            "opts": [
              "It replaces uvm_config_db for interfaces",
              "It converts TLM-1 to SystemVerilog arrays",
              "It exposes analysis_export (non-blocking write()) on the input side and blocking/non-blocking get_export on the scoreboard side",
              "It drives DUT pins automatically"
            ],
            "ans": 2,
            "exp": "Monitors call fifo.analysis_export.write(tx) in zero time, while the scoreboard's run_phase waits via fifo.get(tx).",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of `fifo.try_get(tx)` when `uvm_tlm_fifo` is empty?",
            "opts": [
              "Blocks until a transaction is put into the FIFO",
              "Throws UVM_ERROR",
              "Returns 0 immediately and leaves tx unchanged",
              "Returns -1 and sets tx to null"
            ],
            "ans": 2,
            "exp": "try_get() is non-blocking; it returns 1 on success and 0 if the FIFO is empty.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "In hierarchical TLM wiring from a child producer port up to a parent agent/env port, which call is correct?",
            "opts": [
              "child.export.connect(this.ap);",
              "child.ap.connect(this.imp);",
              "this.ap.connect(child.ap); // parent port to child port",
              "child.ap.connect(this.ap); // port to parent port"
            ],
            "ans": 3,
            "exp": "Initiator ports always connect outward toward target ports/exports: child_port.connect(parent_port), while parent_export.connect(child_export).",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "In hierarchical TLM export wiring from a parent export down to a child imp, which direction is correct?",
            "opts": [
              "child.in_imp.connect(parent.in_export)",
              "parent.in_export.connect(child.in_imp)",
              "parent.in_export.connect(child.ap)",
              "child.in_imp.connect(parent.out_port)"
            ],
            "ans": 1,
            "exp": "Exports connect inward down the hierarchy toward the actual *_imp implementation.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "Which base class already contains a built-in `analysis_export` and pure virtual `write(T t)` method?",
            "opts": [
              "uvm_subscriber #(T)",
              "uvm_scoreboard",
              "uvm_monitor",
              "uvm_env"
            ],
            "ans": 0,
            "exp": "uvm_subscriber #(T) provides analysis_export connected to its write(T t) callback, ideal for coverage collectors.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "In UVM TLM-2.0, which transaction class provides standardized fields like address, command, data, byte_enable, and response status?",
            "opts": [
              "uvm_tlm_fifo_item",
              "uvm_sequence_item",
              "uvm_reg_bus_op",
              "uvm_tlm_generic_payload"
            ],
            "ans": 3,
            "exp": "uvm_tlm_generic_payload is the standard memory-mapped transaction class in TLM-2.0.",
            "topic": "UVM TLM-2.0",
            "diff": "Intermediate"
          },
          {
            "q": "In UVM TLM-2.0, which two socket types communicate using `b_transport(payload, delay)`?",
            "opts": [
              "uvm_analysis_port and uvm_analysis_imp",
              "uvm_blocking_put_port and uvm_blocking_put_imp",
              "uvm_tlm_b_initiator_socket and uvm_tlm_b_target_socket",
              "uvm_seq_item_pull_port and uvm_seq_item_pull_export"
            ],
            "ans": 2,
            "exp": "TLM-2.0 blocking transport connects b_initiator_socket to b_target_socket.",
            "topic": "UVM TLM-2.0",
            "diff": "Intermediate"
          },
          {
            "q": "What does `b_transport(uvm_tlm_generic_payload trans, uvm_tlm_time delay)` enable in Loosely Timed (LT) modeling?",
            "opts": [
              "Cycle-accurate pin toggling on every edge",
              "Broadcast analysis to multiple monitors",
              "Backdoor HDL register peeking",
              "Quantum-based temporal decoupling where delay accumulates before synchronization"
            ],
            "ans": 3,
            "exp": "Loosely Timed TLM-2.0 models pass uvm_tlm_time delay to achieve high simulation speed via temporal decoupling.",
            "topic": "UVM TLM-2.0",
            "diff": "Intermediate"
          },
          {
            "q": "Which TLM-2.0 method implements Approximately Timed (AT) multi-phase forward and backward handshakes?",
            "opts": [
              "put and try_peek",
              "get_next_item and item_done",
              "nb_transport_fw and nb_transport_bw",
              "b_transport only"
            ],
            "ans": 2,
            "exp": "Approximately Timed (AT) TLM-2.0 uses nb_transport_fw/nb_transport_bw with phases (BEGIN_REQ, END_REQ, BEGIN_RESP, END_RESP).",
            "topic": "UVM TLM-2.0",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output/behavior of `uvm_config_db#(virtual apb_if)::get(this, \"\", \"vif\", vif)` if NO matching `set()` was called?",
            "opts": [
              "Throws a SystemVerilog runtime exception",
              "Allocates a new virtual interface",
              "Returns 0 (false) silently and leaves vif null unless checked with if (!...) `uvm_fatal",
              "Automatically raises UVM_FATAL"
            ],
            "ans": 2,
            "exp": "uvm_config_db::get() returns 1 on success and 0 on miss without automatically throwing a fatal error, so callers should always check its return value.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "What arguments are passed to `uvm_config_db#(T)::set(cntxt, inst_name, field_name, value)` from `top_tb` (a module, not a component)?",
            "opts": [
              "uvm_config_db#(virtual my_if)::set(this, \"*\", \"vif\", dut_if);",
              "uvm_config_db#(my_if)::get(null, \"*\", \"vif\", dut_if);",
              "uvm_config_db#(virtual my_if)::set(null, \"uvm_test_top*\", \"vif\", dut_if);",
              "uvm_config_db#(virtual my_if)::set(uvm_test_top, \"vif\", dut_if);"
            ],
            "ans": 2,
            "exp": "Inside a static module there is no `this` uvm_component handle, so cntxt must be `null` (which maps to uvm_root::get()).",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "If BOTH `uvm_test` and `uvm_env` call `uvm_config_db#(int)::set(...)` on `env.agent.is_active` during `build_phase`, which value wins?",
            "opts": [
              "Random winner",
              "uvm_env's setting wins because it runs later",
              "UVM_ERROR is issued for duplicate set",
              "uvm_test's setting wins because it is higher in the component hierarchy"
            ],
            "ans": 3,
            "exp": "During build_phase, higher-level components (closer to uvm_root) take precedence over lower-level components.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "How do `uvm_config_db` and `uvm_resource_db` differ?",
            "opts": [
              "uvm_config_db only stores integers while uvm_resource_db stores objects",
              "uvm_config_db builds on uvm_resource_db with hierarchical scope/precedence relative to a component context",
              "They are unrelated classes with separate storage pools",
              "uvm_resource_db is faster and replaces TLM ports"
            ],
            "ans": 1,
            "exp": "uvm_config_db is a convenience wrapper over uvm_resource_db designed specifically around uvm_component hierarchy and build_phase precedence.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if `super.build_phase(phase)` is omitted in a `uvm_component` that uses `` `uvm_field_int `` for auto-configuration?",
            "opts": [
              "child components fail to execute connect_phase",
              "Simulation fails to compile",
              "Automatic apply_config_settings() is skipped and config_db fields keep defaults",
              "All TLM ports disconnect"
            ],
            "ans": 2,
            "exp": "uvm_component::build_phase invokes apply_config_settings(), which automatically pulls config_db entries for registered fields.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "Which method prints all active config_db resources and their scopes for debugging?",
            "opts": [
              "this.sprint()",
              "uvm_factory::get().print()",
              "uvm_config_db#(int)::dump() or print_config(1)",
              "phase.get_objection().display_objections()"
            ],
            "ans": 2,
            "exp": "check_config_usage() and print_config() / uvm_resource_db::dump() reveal set/get matches and unused config entries.",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "Which command-line option overrides an integer configuration field directly from simulation arguments?",
            "opts": [
              "+uvm_config_set=<comp>,<field>,<value>",
              "+uvm_override_cfg=<field>,<value>",
              "+uvm_set_config_int=<comp>,<field>,<value>",
              "+UVM_SET_VAR=<field>,<value>"
            ],
            "ans": 2,
            "exp": "+uvm_set_config_int and +uvm_set_config_string configure uvm_config_db fields directly from the simulator command line.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "How do `run_phase` and the 12 run-time sub-phases (`pre_reset`..`post_shutdown`) execute relative to each other?",
            "opts": [
              "run_phase executes strictly before reset_phase",
              "reset_phase runs inside connect_phase",
              "post_shutdown_phase runs before run_phase",
              "They execute in parallel starting together after start_of_simulation_phase"
            ],
            "ans": 3,
            "exp": "run_phase runs concurrently alongside the sequential run-time sub-phase chain (pre_reset -> reset -> ... -> post_shutdown).",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "What is the exact sequential order of the four main run-time phases (ignoring pre/post variants)?",
            "opts": [
              "main_phase -> reset_phase -> configure_phase -> shutdown_phase",
              "reset_phase -> configure_phase -> main_phase -> shutdown_phase",
              "configure_phase -> reset_phase -> main_phase -> shutdown_phase",
              "reset_phase -> main_phase -> configure_phase -> shutdown_phase"
            ],
            "ans": 1,
            "exp": "The run-time phases progress sequentially: reset -> configure -> main -> shutdown.",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "Why should a single component avoid mixing tasks across both `run_phase` and `main_phase` unless synchronized deliberately?",
            "opts": [
              "run_phase overwrites main_phase at runtime",
              "SystemVerilog forbids defining both methods in one class",
              "main_phase runs only during build_phase",
              "Mixing them can cause confusing objection lifecycles and unexpected phase transitions"
            ],
            "ans": 3,
            "exp": "Standard methodology recommends picking either run_phase or the run-time sub-phases consistently within VIPs.",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "Which class enables independent clock/reset IP blocks to run their own run-time phases without affecting other blocks?",
            "opts": [
              "uvm_event",
              "uvm_barrier",
              "uvm_domain",
              "uvm_phase_cb"
            ],
            "ans": 2,
            "exp": "Assigning a sub-hierarchy to a custom uvm_domain via set_domain() decouples its phase schedule and phase jumping.",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "What does `phase.jump(uvm_reset_phase::get())` accomplish during simulation?",
            "opts": [
              "Skips extract_phase and terminates simulation",
              "Kills active threads in the current phase domain and restarts execution at reset_phase",
              "Raises a UVM_WARNING and ignores the jump",
              "Restarts build_phase and rebuilds the testbench"
            ],
            "ans": 1,
            "exp": "Phase jumping handles mid-test warm resets cleanly by transitioning a domain back to reset_phase (never back to function phases like build_phase).",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when `seq.start(sqr)` is called with `sqr == null`?",
            "opts": [
              "Silently drops all sequence items",
              "Automatically finds the first sequencer in uvm_test_top",
              "Valid for a virtual sequence that starts child sequences on valid sub-sequencers, but fatal if it sends an item directly",
              "Always causes an immediate compilation error"
            ],
            "ans": 2,
            "exp": "Virtual sequences commonly run with seq.start(null) because they only invoke child sequences on sub-sequencer handles.",
            "topic": "UVM Virtual Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code inside a scoreboard `check_phase`?\n\nint exp_q[$] = {10, 20};\n// only 1 item popped during run_phase\nif (exp_q.size() > 0) `uvm_error(\"SCB\", $sformatf(\"%0d unmatched items\", exp_q.size()))",
            "opts": [
              "Passes silently because check_phase ignores errors",
              "Throws compile error",
              "Logs a UVM_ERROR reporting 1 unmatched item",
              "Prints 0 unmatched items"
            ],
            "ans": 2,
            "exp": "1 item was popped leaving 1 item in exp_q, so check_phase catches the stranded item with a UVM_ERROR.",
            "topic": "UVM Scoreboards",
            "diff": "Intermediate"
          },
          {
            "q": "What does `uvm_event::wait_trigger()` do if the event was already triggered earlier in the exact same time step?",
            "opts": [
              "Raises UVM_FATAL",
              "Returns immediately in the same time step",
              "Clears the trigger automatically",
              "Blocks until the NEXT trigger (unlike wait_ptrigger())"
            ],
            "ans": 3,
            "exp": "wait_trigger() waits for a future trigger edge; wait_ptrigger() detects whether the event is already persistent/triggered.",
            "topic": "UVM Synchronization",
            "diff": "Intermediate"
          },
          {
            "q": "What is the purpose of `uvm_barrier` in UVM synchronization?",
            "opts": [
              "Stores virtual interfaces for drivers",
              "Protects a shared memory address like a semaphore",
              "Broadcasts transactions from monitor to coverage",
              "Blocks a configured threshold number of threads until all reach wait_for()"
            ],
            "ans": 3,
            "exp": "uvm_barrier::set_threshold(N) synchronizes N parallel processes so they all pause at wait_for() until the N-th arrives.",
            "topic": "UVM Synchronization",
            "diff": "Intermediate"
          },
          {
            "q": "Which method stops a UVM driver from hanging the sequencer after receiving a transaction via `get_next_item(req)`?",
            "opts": [
              "seq_item_port.put_response()",
              "seq_item_port.try_next_item()",
              "seq_item_port.finish_item()",
              "seq_item_port.item_done()"
            ],
            "ans": 3,
            "exp": "The sequencer's finish_item() remains blocked until the driver calls seq_item_port.item_done().",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `get_next_item(req)` and `try_next_item(req)` in `uvm_driver`?",
            "opts": [
              "try_next_item calls item_done automatically",
              "get_next_item blocks until a sequence item arrives; try_next_item returns immediately with req=null if none is ready",
              "Both are non-blocking functions",
              "try_next_item blocks forever; get_next_item is non-blocking"
            ],
            "ans": 1,
            "exp": "Idle-cycle drivers (e.g., driving NOPs when no item is waiting) poll try_next_item(req) cleanly without blocking.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if a driver calls `get(req)` instead of `get_next_item(req)`?",
            "opts": [
              "get(req) freezes the sequencer forever",
              "get(req) calls item_done() implicitly so pipelined drivers can pull the next item immediately",
              "get(req) is non-blocking",
              "get(req) cannot be used with sequences"
            ],
            "ans": 1,
            "exp": "get(req) equals get_next_item(req) + item_done(), enabling pipelined drivers to fetch multiple outstanding requests.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "What is the execution sequence for sending a single request item manually in a sequence's `body()` task?",
            "opts": [
              "req = my_item::type_id::create(...); start_item(req); assert(req.randomize()); finish_item(req);",
              "req.randomize(); get_next_item(req); item_done();",
              "finish_item(req); start_item(req); req.randomize();",
              "start_item(req); item_done(); finish_item(req);"
            ],
            "ans": 0,
            "exp": "Late randomization works via create -> start_item(req) -> randomize() -> finish_item(req).",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Why does UVM randomize `req` AFTER `start_item(req)` rather than before `start_item(req)`?",
            "opts": [
              "So randomization reflects the exact DUT/bus state at the moment the sequencer grants arbitration",
              "Because finish_item overwrites random fields",
              "Because SystemVerilog forbids randomizing objects before start_item",
              "Because start_item allocates memory for req"
            ],
            "ans": 0,
            "exp": "Just-in-time randomization happens after sequencer arbitration grants access, ensuring constraints see current bus state.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What happens inside a single `uvm_do(req)` macro expansion?",
            "opts": [
              "Raises and drops an objection automatically",
              "start_item(req) + get_response(rsp) only",
              "Only req.randomize()",
              "`uvm_create(req) + start_item(req) + randomize() + finish_item(req)"
            ],
            "ans": 3,
            "exp": "`uvm_do creates the item/subsequence via the factory, calls start_item, randomizes, and calls finish_item.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `` `uvm_create `` + `` `uvm_send `` versus `` `uvm_do ``?",
            "opts": [
              "`uvm_create skips the UVM factory",
              "`uvm_send skips randomization so you can set fields manually before sending",
              "`uvm_do cannot pass inline constraints",
              "`uvm_send bypasses the sequencer completely"
            ],
            "ans": 1,
            "exp": "`uvm_send runs start_item and finish_item without randomizing, useful for directed values.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "How does a driver return a read-data response back to the originating sequence in UVM?",
            "opts": [
              "rsp.set_id_info(req); seq_item_port.item_done(rsp); (or put_response(rsp))",
              "uvm_config_db::set(rsp);",
              "seq_item_port.write(rsp);",
              "rsp.clone() inside check_phase"
            ],
            "ans": 0,
            "exp": "Copying transaction/sequence IDs via set_id_info(req) allows the sequencer to route rsp back to get_response(rsp).",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if a driver calls `item_done(rsp)` repeatedly while the sequence NEVER calls `get_response(rsp)`?",
            "opts": [
              "The sequencer's response FIFO overflows and emits a response-queue overflow error",
              "Driver hangs on item_done",
              "Sequence automatically exits",
              "Responses are silently discarded with zero overhead"
            ],
            "ans": 0,
            "exp": "Unread responses accumulate in the sequencer's 8-deep response FIFO until overflow unless drained via get_response() or response_handler.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Intermediate"
          },
          {
            "q": "Which sequencer macro gives a sequence a typed `p_sequencer` handle to access sequencer properties/sub-sequencers?",
            "opts": [
              "`uvm_field_object(p_sequencer)",
              "`uvm_declare_p_sequencer(SEQUENCER_TYPE)",
              "`uvm_set_super_type(SEQUENCER_TYPE)",
              "`uvm_component_utils(SEQUENCER_TYPE)"
            ],
            "ans": 1,
            "exp": "`uvm_declare_p_sequencer declares p_sequencer and casts m_sequencer automatically in m_set_p_sequencer().",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `sqr.lock(this)` and `sqr.grab(this)` inside a UVM sequence?",
            "opts": [
              "Both release automatically after one item",
              "lock() waits in the normal arbitration queue for exclusive access; grab() jumps to the front of the arbitration queue immediately",
              "grab() locks all virtual sequencers globally",
              "grab() waits behind lock(); lock() jumps to the front"
            ],
            "ans": 1,
            "exp": "grab() is higher-priority (e.g., interrupt handler) and pre-empts queued requests; lock() queues fairly. Both require unlock()/ungrab().",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Name two built-in sequencer arbitration modes besides the default `UVM_SEQ_ARB_FIFO`.",
            "opts": [
              "UVM_ARB_LIFO, UVM_ARB_TIME",
              "UVM_SEQ_ARB_WEIGHTED, UVM_SEQ_ARB_RANDOM, UVM_SEQ_ARB_STRICT_FIFO, UVM_SEQ_ARB_USER",
              "UVM_PRIO_LOW, UVM_PRIO_FATAL",
              "UVM_ROUND_ROBIN_ONLY"
            ],
            "ans": 1,
            "exp": "uvm_sequencer supports FIFO, WEIGHTED, RANDOM, STRICT_FIFO, STRICT_RANDOM, and USER arbitration policies.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the purpose of `set_type_override_by_type(base_t::get_type(), ext_t::get_type())`?",
            "opts": [
              "Modifies an existing object already allocated in memory",
              "Replaces ALL factory-created instances of base_t globally with ext_t",
              "Replaces only one specific instance path",
              "Overrides a virtual interface in config_db"
            ],
            "ans": 1,
            "exp": "Type overrides substitute every factory create() request for base_t across the entire testbench.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `set_type_override` and `set_inst_override` in the UVM factory?",
            "opts": [
              "There is no difference",
              "set_inst_override targets a specific hierarchical instance path and takes precedence over global set_type_override",
              "set_inst_override only works on uvm_object, not components",
              "set_type_override targets only one instance"
            ],
            "ans": 1,
            "exp": "Instance overrides match a specific full-name pattern (e.g. \"env.agent[0].drv\") and win priority over type overrides.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output when BOTH overrides exist for `env.agent0.drv`?\n\nfactory.set_type_override_by_type(drv::get_type(), err_drv::get_type());\nfactory.set_inst_override_by_type(\"env.agent0.drv\", drv::get_type(), fast_drv::get_type());",
            "opts": [
              "Both get base drv",
              "Factory throws duplicate override error",
              "env.agent0.drv gets fast_drv; other drv instances get err_drv",
              "env.agent0.drv gets err_drv"
            ],
            "ans": 2,
            "exp": "Instance overrides take precedence over type overrides at the matching path.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "Why must factory overrides be configured BEFORE instantiating the target component (`super.build_phase` or before `::create()`)?",
            "opts": [
              "Factory clears itself after connect_phase",
              "Simulator freezes overrides at time 0",
              "Factory lookup happens at the exact moment create() is called",
              "Objects cannot be overwritten in run_phase unless set in new()"
            ],
            "ans": 2,
            "exp": "The factory swaps the class only when create() executes; components already created earlier cannot change class type.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "How do UVM Callbacks (`uvm_callback` / `uvm_callbacks`) differ from Factory Overrides?",
            "opts": [
              "Factory overrides cannot swap sequence items",
              "Callbacks replace the entire component class",
              "Callbacks only work during build_phase",
              "Callbacks inject custom pre/post behavior hooks cleanly into an existing class without replacing or subclassing the component"
            ],
            "ans": 3,
            "exp": "Callbacks let multiple orthogonal tests add error-injection or coverage hooks into a driver/monitor without conflicting subclasses.",
            "topic": "UVM Callbacks",
            "diff": "Intermediate"
          },
          {
            "q": "Which two macros register and invoke a callback inside a UVM component?",
            "opts": [
              "`uvm_field_cb and `uvm_run_cb",
              "`uvm_register_cb(COMP, CB) and `uvm_do_callbacks(COMP, CB, method_call)",
              "`uvm_analysis_imp_decl and `uvm_info",
              "`uvm_component_utils and `uvm_do"
            ],
            "ans": 1,
            "exp": "`uvm_register_cb enables callbacks on COMP and `uvm_do_callbacks iterates over all attached callback instances.",
            "topic": "UVM Callbacks",
            "diff": "Intermediate"
          },
          {
            "q": "What is the role of `uvm_reg_block` in the UVM Register Abstraction Layer (RAL)?",
            "opts": [
              "The bus protocol driver translating pin timing",
              "Top-level or nested hierarchical container holding registers, memories, sub-blocks, and address maps",
              "A scoreboard comparing PCIe packets",
              "A single bit field inside a control register"
            ],
            "ans": 1,
            "exp": "uvm_reg_block mirrors a design block's registers, memories, and address maps (`uvm_reg_map`).",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which RAL field access policy represents 'Write 1 to Clear' (common for interrupt status bits)?",
            "opts": [
              "\"RW\"",
              "\"RC\"",
              "\"RO\"",
              "\"W1C\""
            ],
            "ans": 3,
            "exp": "W1C clears bits to 0 when 1 is written to them and leaves them unchanged when 0 is written.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does the RAL field access policy `\"RC\"` mean?",
            "opts": [
              "Read-Only Constant",
              "Reset Complete",
              "Read to Clear (reading the register clears the field to 0)",
              "Randomize and Compare"
            ],
            "ans": 2,
            "exp": "RC (Read to Clear) clears all bits in the field upon a read operation.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which RAL access methods use the bus interface (`reg_adapter` + driver), consuming simulation clock cycles?",
            "opts": [
              "set() and get()",
              "randomize() and build()",
              "peek() and poke() (Backdoor access)",
              "read() and write() (Frontdoor access)"
            ],
            "ans": 3,
            "exp": "Frontdoor read()/write() generate bus transactions through uvm_reg_adapter onto the bus sequencer/driver.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which RAL access methods bypass the bus and access DUT signals directly via HDL paths in zero simulation time?",
            "opts": [
              "read(UVM_FRONTDOOR) and write(UVM_FRONTDOOR)",
              "peek() and poke() (or read/write with UVM_BACKDOOR)",
              "mirror(UVM_NO_CHECK)",
              "predict() and update()"
            ],
            "ans": 1,
            "exp": "peek() and poke() perform direct backdoor HDL reads/writes in 0ns without toggling bus pins.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "In UVM RAL, what is the difference between the `desired` value and the `mirrored` value of a register field?",
            "opts": [
              "desired is inside the DUT; mirrored is uninitialized",
              "Both always remain identical",
              "mirrored cannot be updated by reads",
              "mirrored tracks what RAL thinks is currently inside the DUT; desired holds the target value queued to be written on update()"
            ],
            "ans": 3,
            "exp": "set() modifies the desired value without touching the DUT; update() writes any dirty registers where desired != mirrored.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does `reg_model.CTRL_REG.mirror(status, UVM_CHECK)` do?",
            "opts": [
              "Resets CTRL_REG to its power-on reset value",
              "Reads CTRL_REG from the DUT, compares the read data against the current mirrored value, and updates the mirror",
              "Deletes the register from uvm_reg_map",
              "Writes the mirrored value to the DUT without reading"
            ],
            "ans": 1,
            "exp": "mirror(..., UVM_CHECK) reads the DUT (frontdoor or backdoor) and raises an error if it differs from the expected mirror.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What are the two mandatory pure virtual conversion methods you must implement in a `uvm_reg_adapter` subclass?",
            "opts": [
              "reg2bus() and bus2reg()",
              "read() and write()",
              "build() and lock_model()",
              "pack() and unpack()"
            ],
            "ans": 0,
            "exp": "reg2bus converts generic uvm_reg_bus_op into a protocol sequence_item; bus2reg extracts uvm_reg_bus_op from the bus item.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does calling `lock_model()` at the end of `reg_block::build()` accomplish?",
            "opts": [
              "Locks the DUT bus against writes",
              "Finalizes address map layouts, checks overlaps, and forbids structural modifications",
              "Freezes simulation time",
              "Starts the hw_reset_seq automatically"
            ],
            "ans": 1,
            "exp": "Every top-level uvm_reg_block must call lock_model() once construction and address mapping finish.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which predefined UVM RAL sequence verifies that all registers power up to their documented reset values?",
            "opts": [
              "uvm_reg_bit_bash_seq",
              "uvm_mem_walk_seq",
              "uvm_reg_shared_access_seq",
              "uvm_reg_hw_reset_seq"
            ],
            "ans": 3,
            "exp": "uvm_reg_hw_reset_seq reads every mapped register after reset and checks against configured reset values.",
            "topic": "UVM RAL Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Which predefined UVM RAL sequence tests every bit of every register by writing 1s and 0s according to field access policies?",
            "opts": [
              "uvm_reg_bit_bash_seq",
              "uvm_mem_access_seq",
              "uvm_reg_access_seq",
              "uvm_reg_hw_reset_seq"
            ],
            "ans": 0,
            "exp": "uvm_reg_bit_bash_seq walks 1s and 0s through every field bit and checks policy compliance (RW, RO, W1C, etc.).",
            "topic": "UVM RAL Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Which predefined RAL sequence verifies frontdoor-write -> backdoor-read and backdoor-write -> frontdoor-read consistency?",
            "opts": [
              "uvm_reg_bit_bash_seq",
              "uvm_reg_hw_reset_seq",
              "uvm_reg_access_seq",
              "uvm_mem_walk_seq"
            ],
            "ans": 2,
            "exp": "uvm_reg_access_seq cross-checks frontdoor bus paths against HDL backdoor paths for every register.",
            "topic": "UVM RAL Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "Which predefined RAL sequence executes a walking-ones/zeros test across memories (`uvm_mem`)?",
            "opts": [
              "uvm_reg_bit_bash_seq",
              "uvm_reg_hw_reset_seq",
              "uvm_reg_shared_access_seq",
              "uvm_mem_walk_seq"
            ],
            "ans": 3,
            "exp": "uvm_mem_walk_seq tests memory locations with walking data patterns to detect address aliasing and stuck bits.",
            "topic": "UVM RAL Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "In the UVM 1.2 UBus example, how are read/write timing transfers verified?",
            "opts": [
              "RAL backdoor replaces the master driver",
              "Transfers are checked only in final_phase",
              "Each driver includes its own scoreboard",
              "ubus_master_agent & ubus_slave_agent connect to the bus interface while ubus_bus_monitor broadcasts to scoreboards"
            ],
            "ans": 3,
            "exp": "The UBus reference architecture demonstrates multi-agent master/slave reuse, bus monitoring, and virtual interfacing.",
            "topic": "UVM UBus Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output when `check_config_usage()` runs during `check_phase` in a test where a typo was made in `uvm_config_db::set()`?",
            "opts": [
              "Terminates simulation in build_phase",
              "Fixes the typo automatically",
              "Prints nothing",
              "Reports the unused/unread configuration entry so typos in path or field names are caught"
            ],
            "ans": 3,
            "exp": "check_config_usage() scans the resource pool for entries that were set() but never accessed via get().",
            "topic": "UVM Config DB",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code?\n\nclass base_comp extends uvm_component;\n  `uvm_component_utils(base_comp)\n  function new(string n, uvm_component p); super.new(n,p); endfunction\n  virtual function void hello(); $display(\"BASE\"); endfunction\nendclass\nclass ext_comp extends base_comp;\n  `uvm_component_utils(ext_comp)\n  function new(string n, uvm_component p); super.new(n,p); endfunction\n  virtual function void hello(); $display(\"EXT\"); endfunction\nendclass\n// After set_type_override_by_type(base_comp::get_type(), ext_comp::get_type()):\nbase_comp c = base_comp::type_id::create(\"c\", null);\nc.hello();",
            "opts": [
              "BASE",
              "Compilation error",
              "EXT",
              "null reference error"
            ],
            "ans": 2,
            "exp": "Factory create() returns an ext_comp object assigned to base_comp handle c, and virtual dispatch prints EXT.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "Why is raising/dropping objections inside every single transaction in `driver::run_phase` discouraged?",
            "opts": [
              "It is illegal in UVM 1.2",
              "It corrupts seq_item_port IDs",
              "High performance overhead; objections should wrap the overall test/sequence rather than every packet",
              "Drivers cannot access uvm_phase"
            ],
            "ans": 2,
            "exp": "Per-transaction raise/drop propagates up the hierarchy repeatedly; raising once at the test or top sequence is much faster.",
            "topic": "UVM Objections",
            "diff": "Intermediate"
          },
          {
            "q": "What does `starting_phase` represent inside a `uvm_sequence`?",
            "opts": [
              "Always points to build_phase",
              "The uvm_phase handle (if assigned via default_sequence or manually) used by the sequence to raise/drop objections",
              "The next phase after shutdown_phase",
              "Automatically initialized inside new()"
            ],
            "ans": 1,
            "exp": "When started as a phase's default_sequence or via set_starting_phase(phase), starting_phase is populated (note: null if started manually without setting it!).",
            "topic": "UVM Objections",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if a sequence executes `starting_phase.raise_objection(this)` when started via `seq.start(sqr)` WITHOUT setting `starting_phase`?",
            "opts": [
              "Simulation raises an objection on main_phase",
              "Ignored silently",
              "UVM sets starting_phase to run_phase automatically",
              "Null pointer / bad handle access at runtime because starting_phase is null"
            ],
            "ans": 3,
            "exp": "Always check `if (starting_phase != null)` (or use `get_starting_phase()` in UVM 1.2) before raising objections inside a sequence.",
            "topic": "UVM Objections",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code?\n\nuvm_tlm_fifo #(int) f = new(\"f\", null, 2);\nvoid'(f.try_put(10));\nvoid'(f.try_put(20));\n$display(\"%0d\", f.try_put(30));",
            "opts": [
              "2",
              "30",
              "0",
              "1"
            ],
            "ans": 2,
            "exp": "The FIFO size is 2; after putting 10 and 20 it is full, so the 3rd try_put(30) fails and returns 0.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of `uvm_tlm_fifo::size()` when `new(\"f\", null)` is called with NO explicit size argument?",
            "opts": [
              "16",
              "1",
              "8",
              "0"
            ],
            "ans": 1,
            "exp": "The default depth parameter of uvm_tlm_fifo::new() is size = 1.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of `uvm_is_match(\"env.agent*.drv\", \"env.agent_rx.drv\")`?",
            "opts": [
              "1 (match)",
              "Compilation error",
              "\"env.agent_rx.drv\"",
              "0 (no match)"
            ],
            "ans": 0,
            "exp": "uvm_is_match supports glob wildcards (* and ?); \"env.agent*.drv\" matches \"env.agent_rx.drv\" and returns 1.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "Which method splits a delimited string like `\"a,b,c\"` into a string queue in UVM?",
            "opts": [
              "uvm_split_string(str, \",\", q)",
              "str.split(\",\")",
              "uvm_explode(str, q)",
              "uvm_tokenize(str, q)"
            ],
            "ans": 0,
            "exp": "UVM provides global utility function uvm_split_string(string, sep, ref values[$]).",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "What does `uvm_cmdline_processor::get_inst()` allow a test to do?",
            "opts": [
              "Dump FSDB waveforms",
              "Query simulator command-line plusargs and arguments programmatically at runtime",
              "Override Verilog timescale",
              "Compile SystemVerilog files dynamically"
            ],
            "ans": 1,
            "exp": "uvm_cmdline_processor inspects +plusargs and CLI flags from anywhere in the UVM testbench.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "Why should a UVM monitor clone or allocate a fresh transaction object before calling `ap.write(tx)`?",
            "opts": [
              "Because analysis_port calls delete() on tx",
              "Because ap.write() passes a handle; reusing and mutating the same handle corrupts transactions queued in scoreboards",
              "Because uvm_subscriber only accepts cloned handles",
              "Because SystemVerilog forbids reusing class objects"
            ],
            "ans": 1,
            "exp": "If the monitor reuses one handle across clock cycles, downstream FIFOs/scoreboards holding handles will see overwritten fields.",
            "topic": "UVM Testbench Architecture",
            "diff": "Intermediate"
          },
          {
            "q": "What does `uvm_top.set_timeout(10ms, 1)` configure?",
            "opts": [
              "A global simulation timeout of 10ms where 1 enables factory/CLI override via +UVM_TIMEOUT",
              "Reset duration of 10ms",
              "Clock period of 10ms",
              "A drain time of 10ms"
            ],
            "ans": 0,
            "exp": "set_timeout sets the maximum simulation runtime before UVM triggers a timeout UVM_FATAL.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when `pack_bytes(arr)` is called on a `uvm_object` whose fields are registered with `` `uvm_field_int ``?",
            "opts": [
              "Serializes the fields cleanly into a byte array arr[] in order",
              "Randomizes all fields",
              "Prints fields as hex to console",
              "Compares arr against another object"
            ],
            "ans": 0,
            "exp": "pack/pack_bytes/pack_ints serializes object fields into bit/byte/int arrays using uvm_packer.",
            "topic": "UVM Base Classes",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code?\n\nbit [7:0] a = 8'hA5, b = 8'hA5;\nuvm_comparer cmp = new();\n$display(\"%0d\", cmp.compare_field_int(\"f\", a, b, 8));",
            "opts": [
              "-1",
              "1 (fields match)",
              "0 (mismatch)",
              "8"
            ],
            "ans": 1,
            "exp": "uvm_comparer::compare_field_int returns 1 when the compared bit vectors are equal and 0 on mismatch.",
            "topic": "UVM Base Classes",
            "diff": "Intermediate"
          },
          {
            "q": "In `uvm_reg_map::add_reg(reg, offset, rights)`, what does `rights = \"RO\"` do?",
            "opts": [
              "Configures the register as Read-Only within that address map",
              "Disables backdoor access",
              "Doubles the address stride",
              "Clears the register on read"
            ],
            "ans": 0,
            "exp": "add_reg maps a register at a base offset inside uvm_reg_map with access rights (e.g., \"RW\", \"RO\", \"WO\").",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What is the role of `n_bytes` and `endian` arguments in `create_map(name, base_addr, n_bytes, endian)`?",
            "opts": [
              "Sets total number of registers in the block",
              "Controls simulation verbosity",
              "Specifies FIFO depth",
              "Defines the bus data width in bytes and UVM_LITTLE_ENDIAN / UVM_BIG_ENDIAN byte ordering"
            ],
            "ans": 3,
            "exp": "create_map establishes the physical bus byte-lane width (n_bytes) and endianness for address-offset calculation.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Why does an unconnected `uvm_seq_item_pull_port` on an active driver cause an error after `connect_phase`?",
            "opts": [
              "Because sequencer requires 2 connections",
              "Its default min_size is 1, so resolve_bindings() reports an unconnected TLM port error",
              "Because it runs in pre_reset_phase",
              "Because driver.new() throws UVM_FATAL"
            ],
            "ans": 1,
            "exp": "uvm_seq_item_pull_port has min_size=1; failing to connect it in connect_phase causes a TLM binding error.",
            "topic": "UVM TLM",
            "diff": "Intermediate"
          },
          {
            "q": "What does `set_report_id_action(ID, UVM_NO_ACTION)` do for a specific message ID?",
            "opts": [
              "Prints that ID to a file only",
              "Turns that ID into UVM_FATAL",
              "Silences and ignores all messages with that ID on the component",
              "Demotes UVM_INFO to debug"
            ],
            "ans": 2,
            "exp": "UVM_NO_ACTION suppresses display, log, count, and exit for matching messages.",
            "topic": "UVM Reporting",
            "diff": "Intermediate"
          },
          {
            "q": "Which component stores the global severity counters used at the end of simulation to print the UVM Report Summary?",
            "opts": [
              "uvm_root",
              "uvm_report_server",
              "uvm_report_catcher",
              "uvm_scoreboard"
            ],
            "ans": 1,
            "exp": "uvm_report_server tallies counts per severity/ID and prints the final Report Summary table.",
            "topic": "UVM Reporting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `m_sequencer` and `p_sequencer` inside a UVM sequence?",
            "opts": [
              "m_sequencer is the generic uvm_sequencer_base handle; p_sequencer is the user-typed handle created by `uvm_declare_p_sequencer",
              "m_sequencer is only for virtual sequences",
              "They have the same class type always",
              "p_sequencer is global; m_sequencer is local to driver"
            ],
            "ans": 0,
            "exp": "m_sequencer has base type uvm_sequencer_base; p_sequencer downcasts it so you can access custom handles on your sequencer.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the role of `uvm_in_order_built_in_comparator #(T)`?",
            "opts": [
              "Compares two incoming analysis streams (before and after) FIFO-style using transaction compare()",
              "Arbitrates between two sequencers",
              "Compares RTL waveforms cycle-by-cycle",
              "Verifies register reset values"
            ],
            "ans": 0,
            "exp": "UVM provides built-in in-order comparators (`uvm_in_order_class_comparator` / `uvm_algorithmic_comparator`) for rapid scoreboard construction.",
            "topic": "UVM Scoreboards",
            "diff": "Intermediate"
          },
          {
            "q": "How do you run two sequences concurrently on the SAME sequencer?",
            "opts": [
              "fork seq1.start(sqr); seq2.start(sqr); join (the sequencer arbitrates items per item)",
              "It is impossible in UVM",
              "sqr.run_parallel(seq1, seq2);",
              "Call seq1.start(sqr) twice without fork"
            ],
            "ans": 0,
            "exp": "Starting multiple sequences in a fork..join on one sequencer allows item-by-item interleaving per the sequencer's arbitration mode.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if you try to override `pkt` with `unrelated_class` (which does NOT extend `pkt`) using the UVM factory?",
            "opts": [
              "SystemVerilog converts fields automatically",
              "Factory silently falls back to pkt",
              "`create()` returns null / triggers a fatal type-casting error because unrelated_class is not assignment-compatible with pkt",
              "It succeeds dynamically"
            ],
            "ans": 2,
            "exp": "A factory override subclass MUST derive from the original class so create() can cast the returned handle safely.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this code?\n\nuvm_factory f = uvm_factory::get();\n// Assume comp_a is created twice with create() in build_phase\n// One is overridden via set_inst_override_by_type(\"uvm_test_top.env.a1\", comp_a::get_type(), comp_b::get_type())\n$display(\"%s %s\", env.a1.get_type_name(), env.a2.get_type_name());",
            "opts": [
              "comp_a comp_a",
              "comp_b comp_a",
              "comp_b comp_b",
              "null comp_a"
            ],
            "ans": 1,
            "exp": "Only instance uvm_test_top.env.a1 matches the instance override, getting comp_b, while a2 remains comp_a.",
            "topic": "UVM Factory & Macros",
            "diff": "Intermediate"
          },
          {
            "q": "What is the purpose of `uvm_top.finish_on_completion` (default = 1)?",
            "opts": [
              "Automatically calls $finish once all UVM phases complete",
              "Forces an objection drop at 0ns",
              "Closes waveform dump files",
              "Runs final_phase before report_phase"
            ],
            "ans": 0,
            "exp": "By default finish_on_completion=1 so run_test() calls $finish at the end of final_phase.",
            "topic": "UVM Phases",
            "diff": "Intermediate"
          },
          {
            "q": "What happens when `disable_recording()` is called or `recording_detail == UVM_NONE`?",
            "opts": [
              "Simulation aborts with UVM_ERROR",
              "Transaction recording calls become lightweight no-ops",
              "Coverage bins stop sampling",
              "Analysis ports stop broadcasting"
            ],
            "ans": 1,
            "exp": "Recording can be enabled/disabled per component without changing driver or monitor code.",
            "topic": "UVM Reporting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `begin_tr(tr)` and `end_tr(tr)` inside a driver or monitor?",
            "opts": [
              "Raises and drops objections",
              "Allocates and frees memory manually",
              "Starts and finishes sequencer arbitration",
              "Marks transaction start and completion timestamps on its recording stream"
            ],
            "ans": 3,
            "exp": "begin_tr/end_tr bracket transaction duration on the waveform/transaction database timeline.",
            "topic": "UVM Reporting",
            "diff": "Intermediate"
          },
          {
            "q": "What is the output of this `uvm_reg` call sequence?\n\nreg_a.set(32'h1234);\n// Before update() is called:\n$display(\"mir=%0h des=%0h\", reg_a.get_mirrored_value(), reg_a.get());",
            "opts": [
              "mir=1234 des=1234",
              "mir=1234 des=0",
              "mir=0 des=1234",
              "mir=0 des=0"
            ],
            "ans": 2,
            "exp": "set() modifies only the desired value (`get()` returns 1234) while mirrored stays 0 until update() writes to DUT.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "After `reg_a.set(32'h1234); reg_a.update(status);` completes successfully on a RW register, what are mirrored and desired?",
            "opts": [
              "update() performs a read instead of a write",
              "desired resets to 0",
              "mirrored stays 0",
              "Both mirrored and desired become 32'h1234"
            ],
            "ans": 3,
            "exp": "update() sees desired != mirrored, issues a write(32'h1234) to the DUT, and synchronizes mirrored to 32'h1234.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "When calling `uvm_reg::read(status, value, UVM_FRONTDOOR)`, what happens to the mirrored value when `status == UVM_IS_OK`?",
            "opts": [
              "Mirrored and desired values update to the returned `value`",
              "Mirrored stays unchanged unless mirror() is called",
              "Desired is set to 0",
              "status becomes UVM_NOT_OK"
            ],
            "ans": 0,
            "exp": "A successful RAL read updates both mirrored and desired values (under auto-predict or via explicit predictor).",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does `reg_block.reset(\"HARD\")` do to the register model?",
            "opts": [
              "Resets mirrored and desired values inside the software register model back to configured reset values (does NOT toggle DUT reset pin)",
              "Rebuilds the register block",
              "Clears all address maps",
              "Asserts the RTL reset pin automatically"
            ],
            "ans": 0,
            "exp": "model.reset() synchronizes the RAL shadow model whenever the testbench detects or drives a hardware reset.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does `needs_update()` return on a `uvm_reg`?",
            "opts": [
              "1 if the DUT failed reset",
              "Number of bytes in the register",
              "1 if frontdoor is busy",
              "1 if any field's desired value differs from its mirrored value; 0 otherwise"
            ],
            "ans": 3,
            "exp": "needs_update() detects dirty registers queued via set()/randomize() awaiting update().",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What does `uvm_reg::randomize()` randomize inside a register?",
            "opts": [
              "Bus adapter endianness",
              "Address map offsets",
              "The mirrored value directly",
              "Only fields configured with is_rand = 1, respecting field constraints and desired value"
            ],
            "ans": 3,
            "exp": "Register randomization updates the desired field values for rand-enabled fields prior to reg.update(status).",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "Which method associates a string HDL hierarchical signal path with a `uvm_reg` for zero-time backdoor access?",
            "opts": [
              "uvm_config_db::set()",
              "set_inst_override()",
              "create_map()",
              "add_hdl_path_slice(\"reg_q\", lsb, size)"
            ],
            "ans": 3,
            "exp": "add_hdl_path on the block and add_hdl_path_slice on registers stitch together the full RTL hierarchy path for VPI peek/poke.",
            "topic": "UVM RAL",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if `req.constraint_mode(0)` is needed cleanly inside a sequence?",
            "opts": [
              "Disable constraints inside driver::run_phase",
              "`uvm_do automatically disables all constraints",
              "Use start_item(req); req.c_name.constraint_mode(0); assert(req.randomize()); finish_item(req); instead of `uvm_do",
              "Call req.constraint_mode(0) after finish_item"
            ],
            "ans": 2,
            "exp": "Explicit start_item -> configure constraints -> randomize -> finish_item gives full control over constraints before solving.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the effect of calling `sqr.stop_sequences()`?",
            "opts": [
              "Terminates simulation immediately",
              "Drops all component objections globally",
              "Aborts all sequences currently executing on that sequencer and resets its arbitration queues",
              "Stops only the lowest-priority sequence"
            ],
            "ans": 2,
            "exp": "stop_sequences() is typically used during a mid-simulation reset to cleanly kill active stimulus threads on a sequencer.",
            "topic": "UVM Sequences",
            "diff": "Intermediate"
          },
          {
            "q": "What is the difference between `uvm_pool` and `uvm_queue` in UVM container utilities?",
            "opts": [
              "They replace SystemVerilog dynamic arrays",
              "uvm_pool wraps an associative array by key; uvm_queue wraps a dynamic queue indexed by int",
              "Both only store integers",
              "uvm_pool is a FIFO; uvm_queue is a hash table"
            ],
            "ans": 1,
            "exp": "uvm_pool#(KEY, T) provides associative map semantics (`uvm_event_pool`, `uvm_barrier_pool`), while uvm_queue#(T) wraps a queue.",
            "topic": "UVM CLI & Utilities",
            "diff": "Intermediate"
          },
          {
            "q": "What happens if two components call `uvm_event_pool::get_global(\"sync_evt\")`?",
            "opts": [
              "Returns null unless created via new()",
              "UVM raises a name-collision error",
              "Each component gets an isolated copy",
              "Both retrieve the exact same shared global uvm_event object"
            ],
            "ans": 3,
            "exp": "uvm_event_pool::get_global_pool() returns the singleton pool, enabling named events across disconnected hierarchy branches.",
            "topic": "UVM Synchronization",
            "diff": "Intermediate"
          },
          {
            "q": "In UVM field automation macros, what does passing `UVM_NOCOPY | UVM_NOCOMPARE` do for a field?",
            "opts": [
              "Prevents randomization of the field",
              "Makes the field read-only in RAL",
              "Excludes that field (e.g., timestamp or debug ID) from copy(), clone(), and compare() operations",
              "Deletes the field at compile time"
            ],
            "ans": 2,
            "exp": "Field flags (UVM_ALL_ON, UVM_NOCOPY, UVM_NOCOMPARE, UVM_NOPRINT, UVM_NOPACK) customize each service selectively.",
            "topic": "UVM Base Classes",
            "diff": "Intermediate"
          },
          {
            "q": "What is the primary benefit of connecting a `uvm_subscriber` coverage collector to a monitor's `analysis_port` rather than putting covergroups directly inside the monitor?",
            "opts": [
              "Monitors cannot hold covergroup instances in SystemVerilog",
              "Subscribers run faster than monitors",
              "Covergroups only sample in check_phase",
              "Keeps the protocol monitor clean/reusable while allowing multiple independent functional coverage models to plug in or disable cleanly"
            ],
            "ans": 3,
            "exp": "Decoupling coverage into uvm_subscriber components promotes clean separation of concerns and project reuse.",
            "topic": "UVM Coverage",
            "diff": "Intermediate"
          }
        ]
      },
      {
        "id": "uvm_adv",
        "title": "Set 3: UVM 1.2 Advanced Concepts (40)",
        "questions": [
          {
            "q": "What is a `uvm_sequence_library` used for?",
            "opts": [
              "Archiving simulation log files",
              "Maintaining a registered pool of sequences for randomized/cyclic selection and execution",
              "Storing compiled SystemVerilog packages",
              "Mapping hardware registers to bus adapters"
            ],
            "ans": 1,
            "exp": "uvm_sequence_library lets tests register multiple sequences and pick them via UVM_SEQ_LIB_RAND, RANDC, ITEM, or USER modes.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What are the three RAL mirror prediction modes?",
            "opts": [
              "Static, Dynamic, and Virtual prediction",
              "Auto (implicit) prediction, Explicit prediction (via uvm_reg_predictor + monitor), and Passive prediction",
              "Frontdoor, Backdoor, and Sideband prediction",
              "Blocking, Non-blocking, and Pipelined prediction"
            ],
            "ans": 1,
            "exp": "Auto-predict updates mirrors from read/write calls; Explicit prediction uses uvm_reg_predictor attached to the bus monitor's analysis port.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "Why is Explicit Prediction (`uvm_reg_predictor`) preferred over `set_auto_predict(1)` in realistic SoC verification?",
            "opts": [
              "uvm_reg_predictor works without a monitor",
              "It updates the mirror based on actual observed bus traffic, even from non-RAL DMA masters or concurrent bus accesses",
              "Auto-predict cannot handle write operations",
              "Auto-predict only works in passive agents"
            ],
            "ans": 1,
            "exp": "Explicit prediction observes all transactions on the physical bus via the monitor so mirrors stay synchronized regardless of who initiated the access.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "Which adapter property must be set to `1` if your bus driver explicitly sends back a response item via `item_done(rsp)` (distinct from `req`)?",
            "opts": [
              "is_pipelined = 1",
              "auto_predict = 1",
              "provides_responses = 1",
              "supports_byte_enable = 1"
            ],
            "ans": 2,
            "exp": "Setting provides_responses = 1 tells the RAL sequence layer to call get_response() and pass rsp to bus2reg() instead of inspecting req.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "How do you prevent a volatile/status register (or a special control bit like soft-reset) from failing `uvm_reg_bit_bash_seq`?",
            "opts": [
              "Use UVM_BACKDOOR on the adapter",
              "Set verbosity to UVM_NONE",
              "Set NO_REG_BIT_BASH_TEST via uvm_resource_db#(bit)::set(...) on the register's scope",
              "Delete the register from uvm_reg_block"
            ],
            "ans": 2,
            "exp": "Built-in RAL sequences check NO_REG_TESTS / NO_REG_BIT_BASH_TEST / NO_REG_HW_RESET_TEST resource flags to skip side-effect registers.",
            "topic": "UVM RAL Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What is the role of `uvm_reg_cbs` in the register layer?",
            "opts": [
              "Adding custom pre/post read, write, or predict hooks (such as side-effects on register writes) onto registers or fields",
              "Storing register reset values",
              "Compiling register XML into SystemVerilog",
              "Translating register addresses to AXI bursts"
            ],
            "ans": 0,
            "exp": "uvm_reg_cbs lets engineers model hardware side-effects (e.g. writing CTRL clears STAT) in pre_write/post_predict callbacks.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "In UVM RAL, what is a virtual register (`uvm_vreg`)?",
            "opts": [
              "A register that cannot be accessed via frontdoor",
              "A logical register array overlaid on top of a physical `uvm_mem` region (like descriptor tables in SRAM)",
              "An alias of uvm_reg_map",
              "A register inside a virtual sequence"
            ],
            "ans": 1,
            "exp": "uvm_vreg maps structured register fields onto consecutive words inside a uvm_mem.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What does `set_auto_predict(0)` imply when you already wired a `uvm_reg_predictor`?",
            "opts": [
              "Mirrored values update ONLY from the predictor receiving actual bus monitor transactions",
              "Backdoor peek() stops working",
              "Frontdoor write() raises UVM_ERROR",
              "RAL stops updating mirrors altogether"
            ],
            "ans": 0,
            "exp": "Disabling auto-predict avoids double-prediction when a uvm_reg_predictor is actively predicting from monitor traffic.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What happens in a `uvm_env` if a sequence item's `` `uvm_field_* `` automation macros are replaced with manual `do_copy` / `do_compare` / `do_print`?",
            "opts": [
              "Simulation runs significantly faster and compiles cleaner while preserving full object services",
              "uvm_config_db fails to match paths",
              "Factory overrides stop working",
              "Sequence arbitration breaks"
            ],
            "ans": 0,
            "exp": "Writing lean do_copy/do_compare/do_print hooks avoids the large macro expansion overhead in high-throughput verification.",
            "topic": "UVM Base Classes",
            "diff": "Advanced"
          },
          {
            "q": "What is the output of calling `uvm_report_catcher::cb` returning `CAUGHT` instead of `THROW`?",
            "opts": [
              "Promotes UVM_ERROR to UVM_FATAL",
              "Prints the message twice",
              "Re-throws the message to uvm_root",
              "Suppresses the message from further catchers and prevents it from being logged/counted"
            ],
            "ans": 3,
            "exp": "Returning CAUGHT stops the catcher chain and suppresses the message; returning THROW forwards it (possibly modified).",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "Which method overrides the severity of one specific message ID across a component hierarchy without a report catcher?",
            "opts": [
              "comp.set_report_verbosity_level(0)",
              "comp.sprint()",
              "comp.set_report_severity_id_override(UVM_ERROR, \"ID\", UVM_WARNING)",
              "uvm_config_db::set(comp, \"*\", \"err\", 0)"
            ],
            "ans": 2,
            "exp": "uvm_report_object provides set_report_severity_override and set_report_severity_id_override.",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "Why does `uvm_sequence_item` store `m_sequence_id` and `transaction_id`?",
            "opts": [
              "To specify register address width",
              "To route responses back to the exact sequence/request in pipelined or concurrent sequences",
              "To control waveform zoom level",
              "To set factory override priority"
            ],
            "ans": 1,
            "exp": "set_id_info(req) copies m_sequence_id and transaction_id so the sequencer matches rsp back to the sender.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What is a 'protocol layering' architecture in UVM?",
            "opts": [
              "Translating upper-layer protocol sequences (e.g., TCP) onto lower-layer packet/link sequences (e.g., IP/MAC) via intermediate sequencers/translating sequences",
              "Using multiple address maps in RAL",
              "Compiling RTL in separate files",
              "Stacking multiple monitors on the same pins"
            ],
            "ans": 0,
            "exp": "Layered UVM stacks decouple high-level packet generation from lower-layer framing and transport protocols.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What happens if `base_comp::type_id::create(...)` returns an overridden `ext_comp`, and you declare `ext_comp c = base_comp::type_id::create(...)` without `$cast`?",
            "opts": [
              "Runs fine and prints EXT",
              "Returns null at runtime",
              "Compilation error because base_comp::type_id::create has static return type base_comp",
              "Ignores the override"
            ],
            "ans": 2,
            "exp": "SystemVerilog type-checking inspects the static return type of base_comp::type_id::create() (which is base_comp), requiring base handle or $cast.",
            "topic": "UVM Factory & Macros",
            "diff": "Advanced"
          },
          {
            "q": "In UVM 1.2, which method replaced direct access to `seq.starting_phase`?",
            "opts": [
              "get_current_phase()",
              "uvm_phase::get()",
              "get_starting_phase() / set_starting_phase(phase)",
              "phase_handle()"
            ],
            "ans": 2,
            "exp": "UVM 1.2 introduced getter/setter encapsulation `get_starting_phase()` and `set_starting_phase()`.",
            "topic": "UVM Objections",
            "diff": "Advanced"
          },
          {
            "q": "Which method in UVM 1.2 enables automatic objection raise/drop for a sequence when `starting_phase` is set?",
            "opts": [
              "enable_objections(1)",
              "uvm_top.set_auto_end(1)",
              "set_automatic_phase_objection(1)",
              "phase.auto_drop(1)"
            ],
            "ans": 2,
            "exp": "Calling set_automatic_phase_objection(1) in new() makes the sequence raise before body() and drop after body() automatically.",
            "topic": "UVM Objections",
            "diff": "Advanced"
          },
          {
            "q": "What happens if `new(\"f\", null, 0)` is passed as the size argument to `uvm_tlm_fifo`?",
            "opts": [
              "Raises UVM_FATAL",
              "Creates a 0-capacity FIFO that drops all writes",
              "Fails to compile",
              "Creates an UNBOUNDED FIFO with unlimited capacity"
            ],
            "ans": 3,
            "exp": "Size = 0 specifies an unbounded uvm_tlm_fifo (default size when omitted is 1).",
            "topic": "UVM TLM",
            "diff": "Advanced"
          },
          {
            "q": "What happens when a sequence defines BOTH `pre_body()` and `body()` and is executed as a child sequence via `` `uvm_do ``?",
            "opts": [
              "pre_body() runs twice",
              "pre_body() and post_body() are SKIPPED for child sub-sequences unless call_pre_post=1",
              "UVM_FATAL is issued",
              "body() is skipped"
            ],
            "ans": 1,
            "exp": "In UVM 1.2, call_pre_post defaults to 1 only for root seq.start(sqr) calls and 0 for child sequences started from another sequence.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What is the exact sequence execution callback order when `seq.start(sqr)` runs?",
            "opts": [
              "build -> connect -> body",
              "pre_start -> pre_body -> body -> post_body -> post_start",
              "pre_body -> pre_start -> body -> post_start -> post_body",
              "body -> pre_body -> post_body"
            ],
            "ans": 1,
            "exp": "UVM invokes pre_start -> (pre_body if call_pre_post) -> body -> (post_body if call_pre_post) -> post_start.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "Inside a sequence, what are `pre_do(bit is_item)`, `mid_do(uvm_sequence_item this_item)`, and `post_do(uvm_sequence_item this_item)`?",
            "opts": [
              "Item/subsequence execution hooks triggered around start_item -> randomize -> finish_item",
              "RAL prediction hooks",
              "Component phase callbacks",
              "TLM FIFO hooks"
            ],
            "ans": 0,
            "exp": "start_item triggers pre_do; after randomize before send triggers mid_do; after item_done triggers post_do.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "How do you enable transaction recording (`record()`) in UVM?",
            "opts": [
              "Call seq.pack()",
              "Set +UVM_RECORD_ALL=1",
              "Set recording_detail via uvm_config_db#(int)::set(..., \"recording_detail\", UVM_FULL)",
              "Call drv.print()"
            ],
            "ans": 2,
            "exp": "Setting recording_detail to UVM_FULL (or > UVM_NONE) enables automatic transaction stream recording in components/sequencers.",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "What is the purpose of `uvm_heartbeat`?",
            "opts": [
              "Count scoreboard matches",
              "Detect hung tests early by requiring monitored components to raise/drop objections within a configured heartbeat window",
              "Generate a periodic clock signal",
              "Synchronize reset phases across domains"
            ],
            "ans": 1,
            "exp": "uvm_heartbeat monitors an objection and triggers UVM_FATAL if no activity occurs within the watchdog window.",
            "topic": "UVM Objections",
            "diff": "Advanced"
          },
          {
            "q": "If a 64-bit `uvm_reg` is mapped into a 32-bit (`n_bytes = 4`) `uvm_reg_map`, how many bus transactions does `reg.write()` generate?",
            "opts": [
              "1 transfer, truncating the upper 32 bits",
              "2 sequential 32-bit bus transfers handled automatically by the map",
              "UVM_FATAL width mismatch",
              "8 byte-wide transfers"
            ],
            "ans": 1,
            "exp": "uvm_reg_map automatically splits wide registers into multiple n_bytes-sized bus accesses via the adapter.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What does `reg_field.configure(parent, size, lsb_pos, access, volatile, reset, has_reset, is_rand, individually_accessible)` set with `has_reset = 0`?",
            "opts": [
              "Field cannot be randomized",
              "Field has no defined hardware reset value (ignored during reset checks)",
              "Field resets to 0",
              "Field is permanently Read-Only"
            ],
            "ans": 1,
            "exp": "has_reset = 0 marks a field (e.g., uninitialized status/SRAM-backed bit) as having no deterministic hardware reset.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "In UVM, what does `uvm_component::resolve_bindings()` do?",
            "opts": [
              "Validates all TLM port/export/imp min/max connection counts right before end_of_elaboration_phase",
              "Solves sequence item random constraints",
              "Links C DPI functions",
              "Resolves factory type overrides"
            ],
            "ans": 0,
            "exp": "resolve_bindings() checks that every TLM port meets its min_size/max_size connectivity rules after connect_phase.",
            "topic": "UVM TLM",
            "diff": "Advanced"
          },
          {
            "q": "If `UVM_COUNT` is removed from `UVM_ERROR`'s action mask, what happens to `uvm_report_server`'s error tally?",
            "opts": [
              "They cannot be displayed",
              "Simulation hangs",
              "Those errors are NOT counted toward +UVM_MAX_QUIT_COUNT or the final error summary count",
              "They automatically trigger UVM_FATAL"
            ],
            "ans": 2,
            "exp": "UVM_COUNT controls whether a message increments the report server's severity/quit counter.",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "What is a common danger of hard-coding `p_sequencer` inside a reusable leaf sequence?",
            "opts": [
              "Breaks randomization constraints",
              "Prevents factory overrides",
              "Ties the sequence tightly to one specific sequencer class, reducing reusability across environments",
              "Causes objection deadlocks"
            ],
            "ans": 2,
            "exp": "Leaf sequences should prefer config_db or local item fields rather than tight p_sequencer coupling when portability matters.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "Which CLI plusarg applies an instance override directly from the simulation command line?",
            "opts": [
              "+UVM_INST=<path>",
              "+uvm_swap=<a,b>",
              "+UVM_OVERRIDE=<type>",
              "+uvm_set_inst_override=<req_type>,<override_type>,<full_inst_path>"
            ],
            "ans": 3,
            "exp": "Both +uvm_set_type_override and +uvm_set_inst_override exist in UVM's built-in CLI processor.",
            "topic": "UVM CLI & Utilities",
            "diff": "Advanced"
          },
          {
            "q": "In IEEE 1800.2, what is `uvm_coreservice_t` used for?",
            "opts": [
              "Compiling C DPI models",
              "Driving AXI slave responses",
              "Centralized service locator providing access to factory, report_server, and root without static globals",
              "Generating covergroup bins"
            ],
            "ans": 2,
            "exp": "IEEE 1800.2 introduced uvm_coreservice_t (`uvm_coreservice_t::get()`) to replace direct global singletons cleanly.",
            "topic": "UVM Base Classes",
            "diff": "Advanced"
          },
          {
            "q": "In `uvm_tr_database` / `uvm_tr_stream`, what does `open_recorder()` create?",
            "opts": [
              "A text file logger for `uvm_info",
              "A `uvm_recorder` handle tracking begin_time, end_time, and attributes for a transaction",
              "A TLM-2.0 payload socket",
              "A register map adapter"
            ],
            "ans": 1,
            "exp": "uvm_tr_stream::open_recorder returns a uvm_recorder used by begin_tr() and end_tr() to log transaction lifetimes.",
            "topic": "UVM Reporting",
            "diff": "Advanced"
          },
          {
            "q": "How do you attach functional coverage inside a UVM register model cleanly?",
            "opts": [
              "Put covergroups inside uvm_reg_adapter",
              "Pass UVM_CVR_ALL (or UVM_CVR_REG_BITS / FIELD_VALS) to include_coverage() and implement sample()/sample_values()",
              "Override uvm_driver::run_phase",
              "Call uvm_config_db::dump()"
            ],
            "ans": 1,
            "exp": "RAL supports built-in address-map and bit/field-value coverage enabled via uvm_reg::include_coverage() and set_coverage().",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What happens if `supports_byte_enable = 0` on a `uvm_reg_adapter` when accessing a 1-byte field inside a 4-byte register?",
            "opts": [
              "Simulation fails immediately",
              "Bytes are dropped",
              "Adapter sets byte_en = 4'b1111 silently",
              "RAL performs a full 4-byte read-modify-write if necessary or accesses full bus width"
            ],
            "ans": 3,
            "exp": "supports_byte_enable tells RAL whether the underlying bus protocol supports partial-word byte-enable strobes.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What is the purpose of `uvm_reg_frontdoor` user-defined sequence?",
            "opts": [
              "Logs register accesses to CSV",
              "Replaces uvm_scoreboard",
              "Allows custom multi-step or indirect bus protocols (like I2C/SPI/indirect-indexed) to execute register reads/writes",
              "Bypasses the bus via HDL path"
            ],
            "ans": 2,
            "exp": "Custom uvm_reg_frontdoor classes override normal adapter translation for indirect/burst register access schemes.",
            "topic": "UVM RAL",
            "diff": "Advanced"
          },
          {
            "q": "What happens to a `uvm_driver` if `sqr.stop_sequences()` kills a sequence BETWEEN `get_next_item(req)` and `item_done()`?",
            "opts": [
              "The driver may still hold the in-flight item; reset handling must ensure driver clears state cleanly",
              "The monitor disconnects",
              "Scoreboard crashes",
              "item_done() becomes illegal"
            ],
            "ans": 0,
            "exp": "Drivers must guard reset sequences so item_done() isn't lost or duplicated across reset recovery.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Advanced"
          },
          {
            "q": "Which method in `uvm_sequence_base` returns 1 while the sequence is actively executing `body()`?",
            "opts": [
              "check_phase()",
              "has_lock()",
              "get_sequence_state() == UVM_BODY (or UVM_POST_BODY)",
              "is_active()"
            ],
            "ans": 2,
            "exp": "get_sequence_state() tracks CREATED, PRE_START, PRE_BODY, BODY, POST_BODY, POST_START, STOPPED, FINISHED.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "In a `uvm_driver` with pipelined protocols (e.g., AHB/AXI), why is spawning forked driver threads or using `get(req)` preferred over blocking `get_next_item -> wait_done -> item_done`?",
            "opts": [
              "It allows pulling the address-phase item for transfer N+1 while the data-phase for transfer N is still in progress",
              "Virtual interfaces forbid blocking tasks",
              "Blocking get_next_item cannot drive clocks",
              "Pipelines cannot use sequences"
            ],
            "ans": 0,
            "exp": "Calling get_next_item + item_done right after address acceptance (or get(req)) lets the sequencer supply pipelined back-to-back items.",
            "topic": "UVM Driver & Sequencer",
            "diff": "Advanced"
          },
          {
            "q": "What is the role of `response_handler(uvm_sequence_item response)` when `use_response_handler(1)` is enabled in a sequence?",
            "opts": [
              "Forwards responses to scoreboard",
              "Handles returned responses asynchronously via a callback function instead of blocking on get_response()",
              "Deletes responses automatically",
              "Converts responses into RAL writes"
            ],
            "ans": 1,
            "exp": "Pipelined sequences enable use_response_handler(1) so incoming responses trigger response_handler() without stalling request generation.",
            "topic": "UVM Sequences",
            "diff": "Advanced"
          },
          {
            "q": "What is the difference between `set_inst_override_by_type` called on a `uvm_component` (`this.set_inst_override_by_type(...)`) vs on `uvm_factory`?",
            "opts": [
              "Factory method cannot use wildcards",
              "They are unrelated",
              "Component method affects global type",
              "Component method prepends `this.get_full_name()` automatically as relative path; factory method expects full path from root"
            ],
            "ans": 3,
            "exp": "Calling set_inst_override_by_type on a component uses a relative child path, keeping environments relocatable.",
            "topic": "UVM Factory & Macros",
            "diff": "Advanced"
          },
          {
            "q": "What does `wait_for_state(UVM_PHASE_STARTED)` on a `uvm_phase` object allow a component or testbench module to do?",
            "opts": [
              "Synchronize an external thread to wait until a specific UVM phase reaches STARTED or ENDED state",
              "Pause objections indefinitely",
              "Jump backward to build_phase",
              "Freeze the simulation clock"
            ],
            "ans": 0,
            "exp": "wait_for_state() lets non-phase tasks synchronize with phase state transitions (STARTED, EXECUTING, ENDED, DONE).",
            "topic": "UVM Phases",
            "diff": "Advanced"
          },
          {
            "q": "What is the purpose of `uvm_algorithmic_comparator #(BEFORE, AFTER, TRANSFORMER)`?",
            "opts": [
              "Compresses VCD waveform logs",
              "Generates constrained random payloads",
              "Transforms input transactions through a reference model before comparing against actual output transactions",
              "Runs sorting algorithms on coverage bins"
            ],
            "ans": 2,
            "exp": "uvm_algorithmic_comparator applies a transformer class to BEFORE transactions to produce expected AFTER transactions automatically.",
            "topic": "UVM Scoreboards",
            "diff": "Advanced"
          }
        ]
      }
    ]
  },
  "git-gvim": {
    "title": "Workflow & Tools (GVim, Linux, Git)",
    "topics": [
      {
        "id": "tools_core",
        "title": "GVim, Linux CLI & Git Workflows",
        "questions": [
          {
            "q": "Which command applies a single specific commit from another branch onto your current active branch?",
            "opts": [
              "git rebase -i",
              "git cherry-pick <commit-hash>",
              "git stash pop",
              "git merge --single"
            ],
            "ans": 1,
            "exp": "git cherry-pick applies changes introduced by a specific commit onto the current branch."
          },
          {
            "q": "What command temporarily shelves uncommitted working directory edits to pull urgent upstream RTL changes?",
            "opts": [
              "git stash",
              "git reset --hard",
              "git checkout .",
              "git clean -fd"
            ],
            "ans": 0,
            "exp": "git stash saves dirty working directory state onto a stash stack."
          },
          {
            "q": "In GVim Normal mode, what command splits the active window horizontally?",
            "opts": [
              ":split (or :sp)",
              "Ctrl+w v",
              ":vsplit (or :vsp)",
              ":tabnew"
            ],
            "ans": 0,
            "exp": ":sp or :split creates a horizontal window split."
          },
          {
            "q": "In GVim, which command globally substitutes all occurrences of 'old_sig' with 'new_sig' across an entire file?",
            "opts": [
              "/old_sig/new_sig",
              ":g/old_sig/new_sig",
              ":%s/old_sig/new_sig/g",
              ":s/old_sig/new_sig/g"
            ],
            "ans": 2,
            "exp": ":%s/old/new/g searches the entire file (%) and replaces globally (g)."
          },
          {
            "q": "What is the difference between 'git merge' and 'git rebase'?",
            "opts": [
              "There is no difference",
              "git rebase is non-reversible",
              "git rebase replays local commits on top of upstream for a linear history; git merge creates a merge commit",
              "git merge deletes old commits"
            ],
            "ans": 2,
            "exp": "rebase rewrites commit base for a linear history; merge preserves branched history."
          },
          {
            "q": "In GVim, what key switches from Insert mode back to Normal mode?",
            "opts": [
              "Enter",
              "Tab",
              "Esc (or Ctrl+[)",
              "Space"
            ],
            "ans": 2,
            "exp": "Escape or Ctrl+[ exits Insert mode to Normal command mode."
          },
          {
            "q": "What command creates and immediately switches to a new Git branch named 'dv_feature'?",
            "opts": [
              "git branch dv_feature",
              "git checkout -b dv_feature",
              "git switch dv_feature",
              "git new dv_feature"
            ],
            "ans": 1,
            "exp": "git checkout -b <name> creates and checks out the new branch in one step."
          },
          {
            "q": "In GVim, how do you delete an entire line and place it in the paste register?",
            "opts": [
              "dw",
              "yy",
              "cc",
              "dd"
            ],
            "ans": 3,
            "exp": "dd deletes the current line and saves it into the default register."
          },
          {
            "q": "In GVim, how do you undo the last change?",
            "opts": [
              "d",
              "Ctrl+z",
              "u",
              "Ctrl+r"
            ],
            "ans": 2,
            "exp": "Pressing 'u' in Normal mode undoes the last modification."
          },
          {
            "q": "In GVim, what command moves the cursor to the end of the file?",
            "opts": [
              "$",
              "G",
              "0",
              "gg"
            ],
            "ans": 1,
            "exp": "'G' moves cursor to the last line; 'gg' moves to the first line."
          },
          {
            "q": "What does 'git diff --staged' display?",
            "opts": [
              "Commit log history",
              "Differences between staged changes in the index and the latest commit",
              "Differences between remote and local",
              "Differences between working tree and index"
            ],
            "ans": 1,
            "exp": "Compares the staging area (index) with HEAD."
          },
          {
            "q": "In GVim, how do you split the window vertically?",
            "opts": [
              ":split",
              "Ctrl+w s",
              ":sp",
              ":vsplit (or :vsp)"
            ],
            "ans": 3,
            "exp": ":vsplit or :vsp creates a vertical split."
          },
          {
            "q": "What command discards all uncommitted local modifications and resets the working tree completely to HEAD?",
            "opts": [
              "git checkout",
              "git reset --soft HEAD",
              "git reset --hard HEAD",
              "git stash"
            ],
            "ans": 2,
            "exp": "git reset --hard HEAD wipes uncommitted modifications."
          },
          {
            "q": "In GVim, how do you switch focus between split windows?",
            "opts": [
              "Ctrl+w w",
              "Alt+Tab",
              ":next",
              "Tab"
            ],
            "ans": 0,
            "exp": "Ctrl+w w cycles cursor focus across split windows."
          },
          {
            "q": "In GVim, which setting in ~/.vimrc enables syntax highlighting for SystemVerilog?",
            "opts": [
              "syntax on",
              "set number",
              "set hlsearch",
              "set syntax=ON"
            ],
            "ans": 0,
            "exp": "'syntax on' enables color syntax parsing."
          },
          {
            "q": "What command shows a compact, one-line graphical commit history in Git?",
            "opts": [
              "git branch -a",
              "git log --oneline --graph",
              "git status",
              "git reflog"
            ],
            "ans": 1,
            "exp": "git log --oneline --graph provides a clean ASCII commit tree."
          },
          {
            "q": "In GVim, what key moves the cursor to the end of the current line?",
            "opts": [
              "^",
              "w",
              "0",
              "$"
            ],
            "ans": 3,
            "exp": "'$' moves to the end of the line; '0' moves to column 0."
          },
          {
            "q": "What is 'git cherry-pick' typically used for in semiconductor verification?",
            "opts": [
              "Deleting branches",
              "Squashing 10 commits into 1",
              "Reverting the entire repo",
              "Pulling a critical RTL bugfix commit from a development branch into a testbench regression branch"
            ],
            "ans": 3,
            "exp": "Applies an isolated commit cleanly across branches without merging unverified changes."
          },
          {
            "q": "In GVim, how do you save a file and quit in one command?",
            "opts": [
              ":exit!",
              ":q!",
              ":wq (or :x or ZZ)",
              ":w"
            ],
            "ans": 2,
            "exp": ":wq or :x writes changes and exits GVim."
          },
          {
            "q": "What is the purpose of .gitignore in an ASIC repository?",
            "opts": [
              "Prevents merge conflicts",
              "Speeds up compilation",
              "Encrypts Verilog source code",
              "Prevents simulation wave dumps (.vcd, .fsdb), log files, and compiled binary caches from polluting the repo"
            ],
            "ans": 3,
            "exp": "Excludes heavy, ephemeral simulation artifacts from version control tracking."
          },
          {
            "q": "Which Linux command recursively searches all '.sv' files under a directory for 'UVM_ERROR' with line numbers?",
            "opts": [
              "grep -rn \"UVM_ERROR\" --include=\"*.sv\" .",
              "find . -exec cat {} | grep UVM_ERROR",
              "ls -laR | grep UVM_ERROR",
              "tail -rn UVM_ERROR *.sv"
            ],
            "ans": 0,
            "exp": "grep -rn searches recursively (-r) and prints exact line numbers (-n) filtered by --include."
          },
          {
            "q": "In a Linux regression terminal, which command follows a live running simulation log file in real time?",
            "opts": [
              "head -n 50 sim.log",
              "tail -f sim.log",
              "cat sim.log | sort",
              "wc -l sim.log"
            ],
            "ans": 1,
            "exp": "tail -f continuously streams newly appended lines as the simulator writes them."
          },
          {
            "q": "What Linux command grants owner read/write/execute and group/others read/execute (rwxr-xr-x) permissions to 'run_sim.sh'?",
            "opts": [
              "chmod 644 run_sim.sh",
              "chown 755 run_sim.sh",
              "chmod 755 run_sim.sh",
              "umask 755 run_sim.sh"
            ],
            "ans": 2,
            "exp": "Octal 755 corresponds to rwx (7) for user and r-x (5) for group and others."
          },
          {
            "q": "Which Linux command creates a symbolic link named 'latest_log' pointing to 'reg_day12/sim.log'?",
            "opts": [
              "cp -s reg_day12/sim.log latest_log",
              "ln -s reg_day12/sim.log latest_log",
              "mv -l reg_day12/sim.log latest_log",
              "link -h reg_day12/sim.log latest_log"
            ],
            "ans": 1,
            "exp": "ln -s <target> <link_name> creates a soft (symbolic) link cleanly across directories."
          },
          {
            "q": "How do you print only the 2nd whitespace-delimited column of matching error lines using awk?",
            "opts": [
              "awk '/UVM_ERROR/ {print $2}' sim.log",
              "awk -col 2 sim.log",
              "sed -n '2p' sim.log",
              "cut -c 2 sim.log"
            ],
            "ans": 0,
            "exp": "awk filters lines matching /UVM_ERROR/ and prints the second field ($2)."
          },
          {
            "q": "Which command compresses the entire 'sim_logs/' directory into 'logs_backup.tar.gz'?",
            "opts": [
              "tar -xzvf logs_backup.tar.gz sim_logs/",
              "gzip -d sim_logs/ logs_backup.tar.gz",
              "tar -czvf logs_backup.tar.gz sim_logs/",
              "zip -u sim_logs/ logs_backup.tar.gz"
            ],
            "ans": 2,
            "exp": "tar -czvf creates (-c), gzip-compresses (-z), prints files (-v), and writes the archive file (-f)."
          },
          {
            "q": "In EDA verification environments, which command locates all files modified within the last 24 hours under 'regressions/'?",
            "opts": [
              "find regressions/ -type f -mtime -1",
              "locate -t 24h regressions/",
              "grep -mtime 1 regressions/",
              "du -sh regressions/"
            ],
            "ans": 0,
            "exp": "find <dir> -type f -mtime -1 returns regular files modified less than 1 day ago."
          },
          {
            "q": "Which Linux command performs an in-place string replacement of 'CLK_100M' with 'CLK_200M' inside 'tb_top.sv'?",
            "opts": [
              "awk -i 's/CLK_100M/CLK_200M/' tb_top.sv",
              "sed -i 's/CLK_100M/CLK_200M/g' tb_top.sv",
              "tr CLK_100M CLK_200M tb_top.sv",
              "diff -i CLK_100M CLK_200M tb_top.sv"
            ],
            "ans": 1,
            "exp": "sed -i 's/old/new/g' edits the file in place across every match on every line."
          },
          {
            "q": "Which command shows real-time CPU/memory utilization of running EDA simulator processes interactively?",
            "opts": [
              "df -h",
              "top (or htop)",
              "uname -a",
              "pwd"
            ],
            "ans": 1,
            "exp": "top and htop display live process CPU/RAM consumption; df -h reports disk filesystem usage."
          },
          {
            "q": "What does piping a command to 'tee sim_out.log' achieve in verification regression scripts?",
            "opts": [
              "Deletes existing logs before running",
              "Runs the command in the background without output",
              "Displays stdout in the terminal while simultaneously saving a copy to sim_out.log",
              "Compresses standard error only"
            ],
            "ans": 2,
            "exp": "tee splits stdout so engineers monitor output live while archiving the exact log file."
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
      "10110000",
      "11111011",
      "xxxx1011",
      "00001011"
    ],
    "ans": 3,
    "exp": "When a smaller unsigned literal ( 4'b1011 ) is assigned to a wider 8-bit vector, Verilog zero-extends the left (MSB) bits.",
    "topic": "Data Types & Literals",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [7:0] a, b;\ninitial begin\n  a = 8'bx1;\n  b = 8'bz1;\n  $display(\"%b %b\", a, b);\nend",
    "opts": [
      "000000x1 000000z1",
      "00000011 00000001",
      "xxxxxxx1 zzzzzzz1",
      "111111x1 111111z1"
    ],
    "ans": 2,
    "exp": "In sized literals, if the leftmost explicitly written bit is x or z , Verilog left-pads the remaining MSBs with x or z respectively (not 0 ).",
    "topic": "Data Types & Literals",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 8'hA5;\n  $display(\"%h\", a);\nend",
    "opts": [
      "a",
      "5",
      "a5",
      "x"
    ],
    "ans": 1,
    "exp": "When assigning a wider value ( 8'hA5 = 8'b1010_0101 ) to a narrower 4-bit target, Verilog truncates the upper MSBs and keeps the lower 4 bits ( 4'h5 ).",
    "topic": "Data Types & Literals",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\ninteger i;\nreg [31:0] r;\ninitial begin\n  i = -1;\n  r = -1;\n  $display(\"%0d %0d\", i, r);\nend",
    "opts": [
      "-1 -1",
      "4294967295 4294967295",
      "-1 4294967295",
      "255 255"
    ],
    "ans": 2,
    "exp": "integer is a 32-bit signed variable, so -1 prints as -1 . reg [31:0] is unsigned by default, so two's complement 32'hFFFF_FFFF prints as 4294967295 .",
    "topic": "Data Types & Literals",
    "diff": "Basic"
  },
  {
    "q": "Which of the following is an ILLEGAL Verilog identifier?\n\n// A) _data_bus\n// B) bus$1\n// C) 1_bus\n// D) \\1_bus ",
    "opts": [
      "_data_bus",
      "1_bus",
      "bus$1",
      "\\1_bus"
    ],
    "ans": 1,
    "exp": "Simple Verilog identifiers must start with a letter or underscore ( _ ), never a digit or $ . Escaped identifiers starting with \\ and ending with whitespace (like \\1_bus ) can start with a digit.",
    "topic": "Data Types & Literals",
    "diff": "Basic"
  },
  {
    "q": "How is a 256-word by 8-bit memory array declared in Verilog?\n\nreg [7:0] mem [0:255];",
    "opts": [
      "reg [7:0] mem [0:255];",
      "reg mem [0:255][7:0];",
      "reg [0:255] mem [7:0];",
      "memory [7:0][0:255] mem;"
    ],
    "ans": 0,
    "exp": "The vector width ( [7:0] ) goes before the identifier, and the array depth ( [0:255] ) goes after the identifier.",
    "topic": "Data Types & Literals",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a;\ninitial begin\n  a = 4'b1101;\n  $display(\"%b %b\", a[3:2], a[0]);\nend",
    "opts": [
      "10 1",
      "11 1",
      "11 0",
      "01 1"
    ],
    "ans": 1,
    "exp": "Bit 3 is the MSB ( 1 ), bit 2 is 1 , bit 1 is 0 , and bit 0 is the LSB ( 1 ).",
    "topic": "Data Types & Literals",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog-2001 indexed part-select code:\n\nreg [15:0] bus = 16'hABCD;\ninteger idx = 4;\ninitial begin\n  $display(\"%h %h\", bus[idx +: 4], bus[idx + 3 -: 4]);\nend",
    "opts": [
      "b c",
      "d a",
      "c c",
      "a b"
    ],
    "ans": 2,
    "exp": "bus[4 +: 4] selects 4 bits starting at bit 4 going up: bus[7:4] = 4'hC . bus[7 -: 4] selects 4 bits starting at bit 7 going down: bus[7:4] = 4'hC .",
    "topic": "Data Types & Literals",
    "diff": "Intermediate"
  },
  {
    "q": "Which real literal is INVALID in Verilog?\n\n// A) 0.5\n// B) 1.2e-3\n// C) .5\n// D) 23E4",
    "opts": [
      "0.5",
      "1.2e-3",
      ".5",
      "23E4"
    ],
    "ans": 2,
    "exp": "Verilog requires at least one digit on BOTH sides of a decimal point in fixed-point/real literals (so 0.5 is valid, but .5 and 5. are illegal).",
    "topic": "Data Types & Literals",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b %b\", &a, |a, ^a);\nend",
    "opts": [
      "0 1 0",
      "1 1 1",
      "0 1 1",
      "0 0 0"
    ],
    "ans": 0,
    "exp": "Unary reduction operators reduce a vector to 1 bit: &a (AND all bits) = 0 , |a (OR all bits) = 1 , ^a (XOR / even parity) = 0 .",
    "topic": "Operators & Expressions",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b10x0;\nreg [3:0] b = 4'b10x0;\ninitial begin\n  $display(\"%b %b\", (a == b), (a === b));\nend",
    "opts": [
      "x 1",
      "1 1",
      "x x",
      "0 1"
    ],
    "ans": 0,
    "exp": "Logical equality ( == ) returns x if any compared bit is x or z . Case equality ( === ) compares all 4 states literally, returning 1 .",
    "topic": "Operators & Expressions",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\ninitial begin\n  $display(\"%b %b\", ~a, !a);\nend",
    "opts": [
      "0101 1",
      "1 0101",
      "0101 0",
      "1010 0"
    ],
    "ans": 2,
    "exp": "~ is bitwise NOT (inverts every bit: 0101 ). ! is logical NOT (treats non-zero a as true and returns 1-bit 0 ).",
    "topic": "Operators & Expressions",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [7:0] a;\ninitial begin\n  a = {2{2'b10}, 4'hF};\n  $display(\"%b\", a);\nend",
    "opts": [
      "11111010",
      "10101111",
      "01011111",
      "10100000"
    ],
    "ans": 1,
    "exp": "{2{2'b10}} replicates 2'b10 twice to produce 4'b1010 , which is concatenated with 4'b1111 to yield 8'b10101111 .",
    "topic": "Operators & Expressions",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -8'd16; // 8'b1111_0000\ninitial begin\n  $display(\"%b %b\", (a >> 2), (a >>> 2));\nend",
    "opts": [
      "11111100 00111100",
      "00111100 00111100",
      "11111100 11111100",
      "00111100 11111100"
    ],
    "ans": 3,
    "exp": "Logical right shift ( >> ) always shifts in 0 s. Arithmetic right shift ( >>> ) sign-extends the MSB ( 1 ) when the operand is declared signed .",
    "topic": "Operators & Expressions",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [7:0] a = 8'b1111_0000; // unsigned!\ninitial begin\n  $display(\"%b\", (a >>> 2));\nend",
    "opts": [
      "00111100",
      "11111100",
      "xx111100",
      "11110000"
    ],
    "ans": 0,
    "exp": "Arithmetic right shift ( >>> ) ONLY sign-extends if the left operand is signed . For an unsigned operand, >>> behaves identically to logical shift >> .",
    "topic": "Operators & Expressions",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg signed [3:0] a = -4'sd2; // 4'b1110\nreg        [3:0] b =  4'd1;  // 4'b0001\ninitial begin\n  if (a < b)\n    $display(\"LESS\");\n  else\n    $display(\"GREATER_OR_EQ\");\nend",
    "opts": [
      "LESS",
      "GREATER_OR_EQ",
      "Compile error due to mixing signed and unsigned operands",
      "Evaluates to x and takes the default branch"
    ],
    "ans": 1,
    "exp": "In Verilog, if ANY operand in a relational or arithmetic expression is unsigned ( b ), the ENTIRE expression is evaluated as unsigned! Thus 4'b1110 (14) is NOT less than 4'b0001 (1).",
    "topic": "Operators & Expressions",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg signed [3:0] a = -4'sd1; // 4'b1111\nreg signed [7:0] b;\ninitial begin\n  b = {a};\n  $display(\"%0d\", b);\nend",
    "opts": [
      "-1",
      "255",
      "15",
      "-15"
    ],
    "ans": 2,
    "exp": "A concatenation {...} is ALWAYS unsigned in Verilog, regardless of whether its operands are signed! So {a} is unsigned 4'b1111 , which zero-extends to 8'd15 .",
    "topic": "Operators & Expressions",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'd15;\nreg [3:0] b = 4'd1;\nreg [4:0] sum1, sum2;\ninitial begin\n  sum1 = a + b;\n  sum2 = (a + b) >> 1;\n  $display(\"%0d %0d\", sum1, sum2);\nend",
    "opts": [
      "0 0",
      "16 0",
      "0 8",
      "16 8"
    ],
    "ans": 3,
    "exp": "In both assignments, the 5-bit LHS widens the context of a + b to 5 bits before addition ( 15 + 1 = 16 = 5'b10000 ). Then sum2 = 5'b10000 >> 1 = 8 .",
    "topic": "Operators & Expressions",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'd15;\nreg [3:0] b = 4'd1;\ninitial begin\n  $display(\"%0d\", (a + b));\n  $display(\"%0d\", (a + b) + 5'd0);\nend",
    "opts": [
      "16 then 16",
      "0 then 0",
      "16 then 0",
      "0 then 16"
    ],
    "ans": 3,
    "exp": "Inside $display , (a + b) is self-determined with max operand width = 4 bits, so 15 + 1 wraps to 0 . Adding 5'd0 forces 5-bit evaluation, producing 16 .",
    "topic": "Operators & Expressions",
    "diff": "Advanced"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg sel = 1'bx;\nreg [3:0] y;\ninitial begin\n  y = sel ? 4'b1010 : 4'b1100;\n  $display(\"%b\", y);\nend",
    "opts": [
      "1xx0",
      "xxxx",
      "1010",
      "1100"
    ],
    "ans": 0,
    "exp": "When the condition of the ternary operator ( ?: ) is x or z , Verilog combines both branches bit-by-bit: matching bits pass through (bits 3 and 0), while differing bits become x (bits 2 and 1).",
    "topic": "Operators & Expressions",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b0110;\nreg [3:0] b = 4'b0011;\ninitial begin\n  $display(\"%b %b\", (a & b), (a && b));\nend",
    "opts": [
      "0010 1",
      "0010 0",
      "1 0010",
      "0111 1"
    ],
    "ans": 0,
    "exp": "Bitwise AND ( & ) operates bit-by-bit ( 0010 ). Logical AND ( && ) evaluates truthiness of both non-zero operands and returns 1-bit 1 .",
    "topic": "Operators & Expressions",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg signed [7:0] a = -7;\nreg signed [7:0] b =  2;\ninitial begin\n  $display(\"%0d %0d\", a / b, a % b);\nend",
    "opts": [
      "-4 1",
      "-3 -1",
      "-3 1",
      "-4 -1"
    ],
    "ans": 1,
    "exp": "Integer division in Verilog truncates toward zero ( -7 / 2 = -3 ), and the modulus operator ( % ) takes the sign of the first operand ( -7 % 2 = -1 ).",
    "topic": "Operators & Expressions",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] a = 4'b1010;\nreg [3:0] b = 4'b1000;\ninitial begin\n  if (a & b == 4'b1000)\n    $display(\"TRUE\");\n  else\n    $display(\"FALSE\");\nend",
    "opts": [
      "TRUE",
      "Compile error: bitwise AND cannot precede comparison",
      "FALSE",
      "Evaluates to x, so neither branch executes"
    ],
    "ans": 2,
    "exp": "Because == binds tighter than & , this evaluates as a & (b == 4'b1000) = 4'b1010 & 1'b1 = 4'b0000 (false)!",
    "topic": "Operators & Expressions",
    "diff": "Intermediate"
  },
  {
    "q": "How do you model a tri-state buffer in Verilog using a continuous assignment?\n\nassign bus = en ? data : 1'bz;",
    "opts": [
      "assign bus = en & data;",
      "assign bus = en ? data : 1'bz;",
      "assign bus = en ? 1'b0 : data;",
      "reg bus = (en) ? data : 1'bz;"
    ],
    "ans": 1,
    "exp": "When en is 1, bus is driven with data ; when en is 0, the driver outputs high-impedance 1'bz so another driver can use the bus.",
    "topic": "Dataflow & Gate-Level",
    "diff": "Basic"
  },
  {
    "q": "Write a 1-line dataflow Verilog expression for a 4-bit Full Adder producing {cout, sum} from a , b , and cin .\n\nassign {cout, sum} = a + b + cin;",
    "opts": [
      "assign sum = a + b + cin; assign cout = sum[3];",
      "assign {sum, cout} = a + b + cin;",
      "assign cout = a ^ b ^ cin; assign sum = a & b;",
      "assign {cout, sum} = a + b + cin;"
    ],
    "ans": 3,
    "exp": "Concatenating cout (1-bit) and sum (4-bit) makes the LHS 5 bits wide, automatically capturing the carry-out in cout .",
    "topic": "Dataflow & Gate-Level",
    "diff": "Basic"
  },
  {
    "q": "Find the values of a and b after ONE rising clock edge:\n\nreg a = 1'b0, b = 1'b1;\nalways @(posedge clk) begin\n  a <= b;\n  b <= a;\nend",
    "opts": [
      "a = 1, b = 0 (values swap cleanly)",
      "a = 1, b = 1 (both take b)",
      "a = 0, b = 0 (both take a)",
      "a = x, b = x (race condition)"
    ],
    "ans": 0,
    "exp": "Non-blocking assignments evaluate ALL right-hand sides first ( b=1, a=0 ) in the Active region, then update ALL left-hand sides simultaneously in the NBA region.",
    "topic": "Behavioral Modeling",
    "diff": "Basic"
  },
  {
    "q": "Find the values of a and b after ONE rising clock edge:\n\nreg a = 1'b0, b = 1'b1;\nalways @(posedge clk) begin\n  a = b;\n  b = a;\nend",
    "opts": [
      "a = 1, b = 0 (values swap cleanly)",
      "a = 0, b = 1 (unchanged)",
      "a = 0, b = 0 (both cleared)",
      "a = 1, b = 1 (swap fails!)"
    ],
    "ans": 3,
    "exp": "Blocking assignments execute sequentially: a = b immediately overwrites a with 1 , so b = a then assigns 1 to b .",
    "topic": "Behavioral Modeling",
    "diff": "Basic"
  },
  {
    "q": "How many flip-flops are inferred by the two always blocks below (Block 1 vs Block 2)?\n\n// Block 1 (Non-blocking)\nalways @(posedge clk) begin\n  q1 <= d;\n  q2 <= q1;\nend\n\n// Block 2 (Blocking)\nalways @(posedge clk) begin\n  q1 = d;\n  q2 = q1;\nend",
    "opts": [
      "Block 1 infers 1 FF; Block 2 infers a 2-stage shift register (2 FFs)",
      "Block 1 infers a 2-stage shift register (2 FFs); Block 2 infers 1 FF (q1 and q2 both capture d on the same edge)",
      "Both blocks synthesize identically to a 2-stage shift register (2 FFs)",
      "Block 1 infers 2 latches; Block 2 infers 2 edge-triggered FFs"
    ],
    "ans": 1,
    "exp": "In Block 2, q1 gets d immediately and q2 gets that same new d , collapsing the pipeline stage into parallel FFs (or a single shared FF).",
    "topic": "Behavioral Modeling",
    "diff": "Intermediate"
  },
  {
    "q": "What happens if you use non-blocking assignments ( <= ) in a combinational always @(*) block?\n\nalways @(*) begin\n  tmp <= a & b;\n  y   <= tmp | c;\nend",
    "opts": [
      "Simulation bug: y uses the OLD value of tmp until a second delta-cycle pass (or stays stale if tmp is missing from sensitivity)",
      "It safely infers a clean 1-cycle synchronous pipeline stage without a clock",
      "Compile error because <= is forbidden inside always @(*)",
      "Both assignments execute simultaneously, forcing y equal to tmp"
    ],
    "ans": 0,
    "exp": "In combinational logic, = updates tmp immediately so y computes using the fresh value of tmp in one pass.",
    "topic": "Behavioral Modeling",
    "diff": "Intermediate"
  },
  {
    "q": "Write a synthesizable D flip-flop with an asynchronous active-low reset ( rst_n ).\n\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
    "opts": [
      "always @(posedge clk) with if (!rst_n) q <= 1'b0; else q <= d;",
      "always @(posedge clk or posedge rst_n) with if (!rst_n) q = 1'b0; else q = d;",
      "always @(posedge clk or negedge rst_n) with if (!rst_n) q <= 1'b0; else q <= d;",
      "always @(clk or rst_n) with if (!rst_n) q <= 1'b0; else q <= d;"
    ],
    "ans": 2,
    "exp": "Asynchronous resets must appear in the sensitivity list with their active edge ( negedge rst_n for active-low) and be checked first in the if statement.",
    "topic": "Behavioral Modeling",
    "diff": "Basic"
  },
  {
    "q": "How does a synchronous reset D flip-flop differ in Verilog syntax from an asynchronous reset D flip-flop?\n\nalways @(posedge clk) begin\n  if (!rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
    "opts": [
      "Non-blocking (<=) is replaced with blocking (=) for synchronous reset",
      "rst_n is omitted from the sensitivity list so reset is only sampled on posedge clk",
      "negedge rst_n stays in the sensitivity list, but q = 0 uses blocking assignment",
      "The reset check moves into an initial block instead of the always block"
    ],
    "ans": 1,
    "exp": "Putting ONLY posedge clk in the sensitivity list makes rst_n synchronous to the clock.",
    "topic": "Behavioral Modeling",
    "diff": "Basic"
  },
  {
    "q": "What is wrong with the following asynchronous reset sensitivity list?\n\nalways @(posedge clk or negedge rst_n) begin\n  if (rst_n)\n    q <= 1'b0;\n  else\n    q <= d;\nend",
    "opts": [
      "q <= 1'b0 must use blocking (=) inside an async reset branch",
      "posedge clk must appear after negedge rst_n in the sensitivity list",
      "Polarity mismatch: sensitivity triggers on negedge rst_n (active-low) but if (rst_n) checks active-high",
      "rst_n cannot be checked inside an if statement unless declared wire"
    ],
    "ans": 2,
    "exp": "The edge in the sensitivity list must match the polarity tested in the if condition ( negedge rst_n requires if (!rst_n) ).",
    "topic": "Behavioral Modeling",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg a, b;\ninitial begin\n  a = 0;\n  b = 0;\n  #5 a = 1;\n  #5 b = a;\n  $display(\"@%0t: a=%b b=%b\", $time, a, b);\nend",
    "opts": [
      "@5: a=1 b=0",
      "@5: a=1 b=1",
      "@10: a=1 b=0",
      "@10: a=1 b=1"
    ],
    "ans": 3,
    "exp": "Regular delays ( #5 before the statement) delay execution sequentially: a = 1 occurs at t=5, and b = a occurs 5 units later at t=10.",
    "topic": "Behavioral Modeling",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code (intra-assignment delay vs regular delay):\n\nreg a, b;\ninitial begin\n  a = 1;\n  b = 0;\n  a <= #5 0;\n  b <= #5 a;\n  #10 $display(\"a=%b b=%b\", a, b);\nend",
    "opts": [
      "a=0 b=0",
      "a=1 b=0",
      "a=0 b=1",
      "a=x b=x"
    ],
    "ans": 2,
    "exp": "With intra-assignment non-blocking delays, both RHS expressions are evaluated at t=0 ( 0 and a=1 ), and both updates are scheduled for t=5. Thus b receives 1 .",
    "topic": "Behavioral Modeling",
    "diff": "Advanced"
  },
  {
    "q": "Find the output of the following Verilog code (intra-assignment blocking delay):\n\nreg a, b;\ninitial begin\n  a = 1;\n  b = 0;\n  a = #5 0;\n  b = #5 a;\n  $display(\"@%0t: a=%b b=%b\", $time, a, b);\nend",
    "opts": [
      "@5: a=0 b=1",
      "@10: a=0 b=0",
      "@10: a=0 b=1",
      "@0: a=1 b=0"
    ],
    "ans": 1,
    "exp": "Blocking intra-assignment delay evaluates the RHS at t=0, suspends the process for 5 units, updates a = 0 at t=5, and ONLY THEN executes b = #5 a (reading a = 0 at t=5 and updating b at t=10).",
    "topic": "Behavioral Modeling",
    "diff": "Advanced"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [3:0] cnt;\ninitial begin\n  cnt = 4'd0;\n  repeat (3) begin\n    cnt = cnt + 4'd2;\n  end\n  $display(\"%0d\", cnt);\nend",
    "opts": [
      "6",
      "4",
      "8",
      "2"
    ],
    "ans": 0,
    "exp": "repeat (3) executes the loop body exactly 3 times: 0 -> 2 -> 4 -> 6.",
    "topic": "Behavioral Modeling",
    "diff": "Basic"
  },
  {
    "q": "What hardware is accidentally inferred by the combinational block below?\n\nalways @(*) begin\n  if (en)\n    y = d;\nend",
    "opts": [
      "An edge-triggered D flip-flop",
      "A pure combinational AND gate",
      "A level-sensitive D latch",
      "A synchronous reset multiplexer with no storage"
    ],
    "ans": 2,
    "exp": "Because y is not assigned when en == 0 , the hardware must remember its previous value, inferring an unintended transparent latch.",
    "topic": "Control Flow & Synthesis",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg [2:0] sel = 3'b10x;\ninitial begin\n  casez (sel)\n    3'b1??: $display(\"BRANCH_1\");\n    3'b01?: $display(\"BRANCH_2\");\n    default: $display(\"DEFAULT\");\n  endcase\nend",
    "opts": [
      "BRANCH_2",
      "BRANCH_1",
      "DEFAULT",
      "Compile error because sel contains x"
    ],
    "ans": 1,
    "exp": "In casez , ? in the case item acts as a don't-care wildcard matching any bit (including x in sel[0] ). Since sel[2] == 1 , 3'b1?? matches.",
    "topic": "Control Flow & Synthesis",
    "diff": "Intermediate"
  },
  {
    "q": "What is a 'reverse case statement' ( case (1'b1) ) used for in RTL design?\n\nalways @(*) begin\n  case (1'b1)\n    req[0]: gnt = 3'b001;\n    req[1]: gnt = 3'b010;\n    req[2]: gnt = 3'b100;\n    default: gnt = 3'b000;\n  endcase\nend",
    "opts": [
      "Reversing the MSB-to-LSB bit order of a vector without a loop",
      "Synthesizing an asynchronous active-low reset network",
      "Modeling one-hot FSMs or priority encoders cleanly and compactly",
      "Checking whether any bit in a bus equals x or z at runtime"
    ],
    "ans": 2,
    "exp": "case (1'b1) evaluates each branch expression in order and selects the first one that equals 1'b1 —making one-hot state decoding and priority arbitration very readable.",
    "topic": "Control Flow & Synthesis",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code (classic unsigned loop bug):\n\nreg [1:0] i;\ninteger count = 0;\ninitial begin\n  for (i = 0; i <= 3; i = i + 1) begin\n    count = count + 1;\n    if (count == 10) disable main_loop;\n  end\nend",
    "opts": [
      "Infinite loop without the guard (i wraps 0->1->2->3->0 and is ALWAYS <= 3)",
      "Executes 4 iterations and exits cleanly with count = 4",
      "Fails to compile because i is a 2-bit reg instead of an integer",
      "Executes 3 iterations (0, 1, 2) and stops before i reaches 3"
    ],
    "ans": 0,
    "exp": "A 2-bit unsigned reg [1:0] i can only hold values 0..3, so i <= 3 is ALWAYS true! Always use an integer or a wider loop counter.",
    "topic": "Control Flow & Synthesis",
    "diff": "Intermediate"
  },
  {
    "q": "How do you exit a loop early in IEEE 1364 Verilog (which does NOT have a break keyword)?\n\nbegin : search_loop\n  for (i = 0; i < 8; i = i + 1) begin\n    if (mem[i] == target)\n      disable search_loop;\n  end\nend",
    "opts": [
      "Use the break; keyword directly as in C",
      "Use return; to exit the enclosing loop",
      "Use disable <block_name>; on a named begin...end block",
      "Set the loop index to 0 and call $stop;"
    ],
    "ans": 2,
    "exp": "Pure Verilog lacks break and continue ; naming the enclosing block and calling disable block_name; jumps out of the block.",
    "topic": "Control Flow & Synthesis",
    "diff": "Basic"
  },
  {
    "q": "What is the difference between connecting module ports by position vs. connecting by name?\n\n// By position:\nadder u1 (a, b, cin, sum, cout);\n\n// By name:\nadder u2 (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));",
    "opts": [
      "By position gives faster Fmax in synthesis; by name adds extra routing muxes",
      "By position is required for parameterized modules; by name only works in testbenches",
      "By name allows driving wire outputs with reg ports inside the parent",
      "By name explicitly maps each port regardless of order, preventing subtle wiring bugs if port lists change"
    ],
    "ans": 3,
    "exp": "Named port connections are strongly recommended in industry RTL because they are self-documenting and immune to port-order changes.",
    "topic": "Modules & Generate",
    "diff": "Basic"
  },
  {
    "q": "What is required for a generate for loop in Verilog-2001?\n\ngenvar i;\ngenerate\n  for (i = 0; i < N; i = i + 1) begin : gen_fa\n    full_adder u_fa (\n      .a(a[i]), .b(b[i]), .cin(c[i]),\n      .sum(sum[i]), .cout(c[i+1])\n    );\n  end\nendgenerate",
    "opts": [
      "The loop index must be an integer declared inside the always block",
      "The loop index must be declared as a genvar, and the begin...end block must have a label (e.g., gen_fa)",
      "Non-blocking assignments must be used to instantiate modules",
      "generate for blocks must be wrapped inside an initial block"
    ],
    "ans": 1,
    "exp": "The label creates unique hierarchical instance names ( gen_fa[0].u_fa , gen_fa[1].u_fa , etc.) during elaboration.",
    "topic": "Modules & Generate",
    "diff": "Intermediate"
  },
  {
    "q": "How does an array of module instances work in Verilog?\n\ndff u_dff [7:0] (\n  .clk (clk),\n  .d   (d_bus),\n  .q   (q_bus)\n);",
    "opts": [
      "Instantiates 8 DFFs: 1-bit clk broadcasts to all 8 instances, while 8-bit d_bus and q_bus split 1 bit per instance",
      "Compile error: Verilog requires separate named instantiations for every DFF",
      "Creates 1 shared DFF with an 8-bit wide clock input",
      "All 8 DFFs connect to bit 0 of d_bus and short q_bus together"
    ],
    "ans": 0,
    "exp": "Instance arrays automatically slice vector ports whose width equals N × port_width and broadcast scalar/matching-width ports to every instance.",
    "topic": "Modules & Generate",
    "diff": "Intermediate"
  },
  {
    "q": "How do you compute the minimum address bit width for a parameterized memory of depth DEPTH in Verilog-2005?\n\nlocalparam ADDR_W = $clog2(DEPTH);",
    "opts": [
      "Using the $width(DEPTH) macro directive",
      "Assigning ADDR_W = DEPTH / 2 inside an initial block",
      "Using $bits(DEPTH) inside an assign statement",
      "Using the built-in constant system function $clog2(DEPTH)"
    ],
    "ans": 3,
    "exp": "$clog2() returns the ceiling of $\\log_2(N)$ at elaboration time (e.g., $clog2(256) = 8 , $clog2(10) = 4 ).",
    "topic": "Modules & Generate",
    "diff": "Intermediate"
  },
  {
    "q": "Why is the automatic keyword mandatory for a recursive function in Verilog-2001?\n\nfunction automatic integer fact(input integer n);\n  if (n <= 1)\n    fact = 1;\n  else\n    fact = n * fact(n - 1);\nendfunction",
    "opts": [
      "automatic is required so the function can contain #1 delays for recursion",
      "Without automatic, Verilog only allows 2 levels of recursion",
      "automatic makes the recursive function directly synthesizable to ROM",
      "Without automatic, recursive calls overwrite the single static copy of argument n and the return variable"
    ],
    "ans": 3,
    "exp": "function automatic creates a separate stack frame for each recursive call.",
    "topic": "Tasks & Functions",
    "diff": "Intermediate"
  },
  {
    "q": "What is the best practice for the default branch of an FSM's next-state case (state) statement?\n\nalways @(*) begin\n  next_state = IDLE;\n  case (state)\n    IDLE: if (start) next_state = RUN;\n    RUN:  if (done)  next_state = IDLE;\n    default:         next_state = IDLE;\n  endcase\nend",
    "opts": [
      "Leave out default so synthesis treats remaining states as don't-care",
      "Transition to a safe recovery state (like IDLE) to prevent latches and allow recovery from illegal states",
      "Set next_state = state to preserve whatever illegal state occurred",
      "Call $finish inside default so ASIC synthesis inserts a halt pin"
    ],
    "ans": 1,
    "exp": "Setting a default next_state prevents latch inference and ensures the FSM cannot lock up if a glitch puts it into an unused state encoding.",
    "topic": "FSM & RTL Architecture",
    "diff": "Intermediate"
  },
  {
    "q": "What is a reset synchronizer (asynchronous assert, synchronous de-assert), and why is it used?\n\nalways @(posedge clk or negedge async_rst_n) begin\n  if (!async_rst_n) begin\n    rst_sync1 <= 1'b0;\n    rst_sync2 <= 1'b0;\n  end else begin\n    rst_sync1 <= 1'b1;\n    rst_sync2 <= rst_sync1;\n  end\nend",
    "opts": [
      "It asserts reset immediately without needing a clock, but synchronizes reset release to posedge clk to prevent recovery/removal metastability",
      "It removes the need for any clock signal inside sequential flip-flops",
      "It asserts reset synchronously on posedge clk and releases it asynchronously",
      "It divides the input clock frequency by 2 before driving async_rst_n"
    ],
    "ans": 0,
    "exp": "If an asynchronous reset de-asserts right near a clock edge, different flip-flops can exit reset on different cycles or go metastable. Synchronizing the release fixes this.",
    "topic": "FSM & RTL Architecture",
    "diff": "Advanced"
  },
  {
    "q": "How do you safely transfer a single-bit control signal from clock domain clk_a to an asynchronous clock domain clk_b ?\n\nalways @(posedge clk_b or negedge rst_n) begin\n  if (!rst_n) begin\n    sync_ff1 <= 1'b0;\n    sync_ff2 <= 1'b0;\n  end else begin\n    sync_ff1 <= sig_a;\n    sync_ff2 <= sync_ff1;\n  end\nend",
    "opts": [
      "Connect sig_a directly to clk_b logic using an inverter chain",
      "Use a single negative-edge flip-flop clocked by clk_a",
      "Sample sig_a inside an always @(*) latch enabled by clk_a & clk_b",
      "Pass the registered signal through a 2-flip-flop synchronizer clocked by clk_b"
    ],
    "ans": 3,
    "exp": "The first FF resolves potential metastability over one full clk_b period before the second FF samples a clean logic level. The source signal sig_a must be registered (glitch-free) and held long enough to be captured.",
    "topic": "FSM & RTL Architecture",
    "diff": "Advanced"
  },
  {
    "q": "How do you detect a rising edge of a synchronized 1-bit signal sig in Verilog?\n\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n)\n    sig_d <= 1'b0;\n  else\n    sig_d <= sig;\nend\n\nassign sig_rise = sig & ~sig_d;",
    "opts": [
      "Compute assign sig_rise = sig ^ sig_d;",
      "Compute assign sig_rise = ~sig & sig_d;",
      "Register sig by 1 clock cycle (sig_d) and compute sig & ~sig_d",
      "Trigger always @(posedge sig) directly without a clock"
    ],
    "ans": 2,
    "exp": "sig & ~sig_d pulses high for exactly one clock cycle when sig transitions from 0 to 1 . Falling edge is ~sig & sig_d .",
    "topic": "FSM & RTL Architecture",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following Verilog code:\n\nreg a;\ninitial begin\n  a = 1'b0;\n  a <= 1'b1;\n  $display(\"1: %b\", a);\n  #0 $display(\"2: %b\", a);\n  $strobe (\"3: %b\", a);\nend",
    "opts": [
      "1: 0, 2: 1, 3: 1",
      "1: 0, 2: 0, 3: 1",
      "1: 1, 2: 1, 3: 1",
      "1: 0, 2: 0, 3: 0"
    ],
    "ans": 1,
    "exp": "$display(\"1\") runs in Active ( a=0 ); #0 $display(\"2\") runs in Inactive BEFORE NBA updates (still a=0 ); $strobe(\"3\") runs in Monitor AFTER NBA updates ( a=1 ).",
    "topic": "Timing & Scheduling",
    "diff": "Intermediate"
  },
  {
    "q": "Why does the code below have a Verilog simulation race condition?\n\nalways @(posedge clk) a = b;\nalways @(posedge clk) b = a;",
    "opts": [
      "Using always @(posedge clk) instead of level-sensitive latches causes a race",
      "Blocking (=) inside two separate always blocks swaps a and b cleanly every time",
      "Non-blocking assignments (<=) would make the race worse across blocks",
      "Both blocks trigger on posedge clk in the Active region in an arbitrary simulator-chosen order"
    ],
    "ans": 3,
    "exp": "Depending on which always block runs first, both a and b end up holding either the old value of a or the old value of b . Changing = to <= fixes the race.",
    "topic": "Timing & Scheduling",
    "diff": "Intermediate"
  },
  {
    "q": "What is the purpose of a specify ... endspecify block in Verilog?\n\nspecify\n  (a => y) = 2.5;\n  $setup(d, posedge clk, 1.2);\n  $hold(posedge clk, d, 0.5);\nendspecify",
    "opts": [
      "To define pin-to-pin module path delays (for SDF back-annotation) and timing checks ($setup, $hold, $width, $recovery)",
      "To specify multi-cycle functional reset sequences for RTL synthesis",
      "To map hierarchical testbench names to external C/DPI libraries",
      "To constrain random values generated inside ASIC power-up blocks"
    ],
    "ans": 0,
    "exp": "Standard cell libraries use specify blocks for gate-level timing simulation with back-annotated SDF delays.",
    "topic": "Timing & Scheduling",
    "diff": "Advanced"
  },
  {
    "q": "What do $readmemh and $readmemb do?\n\nreg [7:0] rom [0:15];\ninitial begin\n  $readmemh(\"prog.hex\", rom);\nend",
    "opts": [
      "Load hexadecimal ($readmemh) or binary ($readmemb) data from a text file into a Verilog memory array",
      "Write simulator console logs out to hex or binary files on disk",
      "Verify parity checksums on ROM memory arrays during synthesis",
      "Convert binary numbers into hexadecimal ASCII strings inside $display"
    ],
    "ans": 0,
    "exp": "They are widely used in testbenches to preload instruction/data memories at time 0.",
    "topic": "Testbenches & Directives",
    "diff": "Basic"
  },
  {
    "q": "How do you use conditional compilation directives ( `ifdef ) in Verilog?\n\n`ifdef DEBUG\n  $display(\"Debug mode enabled\");\n`else\n  $display(\"Normal mode\");\n`endif",
    "opts": [
      "To perform runtime dynamic branching inside always @(posedge clk) blocks",
      "To instruct synthesis tools which clock domain to use for flip-flops",
      "To include or exclude blocks of Verilog code at compile time based on whether a macro is defined",
      "To delay a block until a macro changes value during simulation"
    ],
    "ans": 2,
    "exp": "Macros can be defined in source with `define DEBUG or passed from the simulator command line (e.g., +define+DEBUG ).",
    "topic": "Testbenches & Directives",
    "diff": "Basic"
  },
  {
    "q": "What is the difference between $test$plusargs and $value$plusargs in Verilog testbenches?\n\ninitial begin\n  if ($test$plusargs(\"VERBOSE\"))\n    $display(\"Verbose logging ON\");\n  if ($value$plusargs(\"SEED=%d\", seed))\n    $display(\"Using seed = %0d\", seed);\nend",
    "opts": [
      "$test$plusargs parses numeric values; $value$plusargs prints formatted logs to console",
      "$test$plusargs checks if a command-line flag exists (returns 1/0); $value$plusargs also parses and extracts a value into a variable",
      "Both are synthesizable system tasks for reading configuration pins",
      "$test$plusargs reads from a file; $value$plusargs reads from environment variables"
    ],
    "ans": 1,
    "exp": "Plusargs let you change testbench behavior (like test name, seed, or verbosity) from the simulation command line without recompiling the RTL or testbench.",
    "topic": "Testbenches & Directives",
    "diff": "Intermediate"
  }
],
  systemverilog: [
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbyte b = 127;\ninitial begin\n  b = b + 1;\n  $display(\"%0d\", b);\nend",
    "opts": [
      "-128",
      "128",
      "0",
      "255"
    ],
    "ans": 0,
    "exp": "byte is an 8-bit signed 2-state integer with range -128 to +127. Adding 1 to 127 ( 8'h7F ) wraps around in two's complement to 8'h80 , which is -128.",
    "topic": "Data Types",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nlogic [3:0] a = 4'b10xz;\nbit   [3:0] b;\ninitial begin\n  b = a;\n  $display(\"%b\", b);\nend",
    "opts": [
      "10xz",
      "1011",
      "1000",
      "0000"
    ],
    "ans": 2,
    "exp": "When converting a 4-state value to a 2-state type ( bit ), every x and z bit is automatically converted to 0 .",
    "topic": "Data Types",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nlogic [15:0] a;\ninitial begin\n  a = '1;\n  $display(\"%h\", a);\nend",
    "opts": [
      "0001",
      "000f",
      "xxxx",
      "ffff"
    ],
    "ans": 3,
    "exp": "The unbased unsized fill literal '1 fills all bits of the target vector with 1 , yielding 16'hffff .",
    "topic": "Literals & Operators",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint a, b;\ninitial begin\n  a = 3.5;\n  b = -1.5;\n  $display(\"%0d %0d\", a, b);\nend",
    "opts": [
      "3 -1",
      "4 -2",
      "3 -2",
      "4 -1"
    ],
    "ans": 1,
    "exp": "Converting real to an integer rounds to the nearest integer rather than truncating, with ties ( .5 ) rounded away from zero.",
    "topic": "Data Types",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbit [0:0] a = 1;\nbit [7:0] b;\ninitial begin\n  $display(\"%0d\", a + a);\n  b = a + a;\n  $display(\"%0d\", b);\nend",
    "opts": [
      "2 then 2",
      "0 then 0",
      "0 then 2",
      "2 then 0"
    ],
    "ans": 2,
    "exp": "In $display(\"%0d\", a + a) , a + a is self-determined and evaluated at 1-bit width, overflowing 1 + 1 to 0 . In b = a + a , the 8-bit LHS expands the context width to 8 bits, producing 2 .",
    "topic": "Literals & Operators",
    "diff": "Basic"
  },
  {
    "q": "In the declaration below, how are the packed and unpacked dimensions organized?\n\nbit [3:0][7:0] arr [5];",
    "opts": [
      "An unpacked array of 5 elements, each being 4 packed 8-bit bytes",
      "A 5-bit packed vector of 4 × 8 unpacked matrices",
      "5 unpacked integers, each zero-padded to 32 bits",
      "4 unpacked elements of 5 × 8 bit slices"
    ],
    "ans": 0,
    "exp": "Dimensions before the identifier ( [3:0][7:0] ) are packed (contiguous 32-bit vector of four 8-bit bytes); dimensions after the identifier ( [5] ) are unpacked (5 elements indexed 0 to 4 ).",
    "topic": "Arrays & Queues",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbit [3:0][7:0] pkt = 32'hCAFE_BEEF;\ninitial begin\n  $display(\"%h %b\", pkt[2], pkt[0][0]);\nend",
    "opts": [
      "be 0",
      "fe 1",
      "ca 1",
      "ef 0"
    ],
    "ans": 1,
    "exp": "Byte 3 is CA , byte 2 is FE , byte 1 is BE , and byte 0 is EF ( 8'b1110_1111 ). Thus pkt[2] is fe and pkt[0][0] (LSB of EF ) is 1 .",
    "topic": "Arrays & Queues",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint d[];\ninitial begin\n  d = new[3]('{10, 20, 30});\n  d = new[5](d);\n  $display(\"%0d %0d %0d\", d.size(), d[2], d[4]);\nend",
    "opts": [
      "5 0 0",
      "3 30 0",
      "5 30 x",
      "5 30 0"
    ],
    "ans": 3,
    "exp": "new[5](d) resizes the dynamic array to 5 elements, preserves the first 3 existing elements (10, 20, 30), and pads the new elements (indices 3 and 4) with the default value 0 .",
    "topic": "Arrays & Queues",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint q[$] = {1, 2, 3};\ninitial begin\n  q.push_front(0);\n  q.push_back(4);\n  void'(q.pop_front());\n  $display(\"%0d %0d\", q[0], q[$]);\nend",
    "opts": [
      "1 4",
      "0 4",
      "1 3",
      "0 3"
    ],
    "ans": 0,
    "exp": "After push_front(0) : {0,1,2,3} . After push_back(4) : {0,1,2,3,4} . After pop_front() : {1,2,3,4} , so q[0] == 1 and q[$] == 4 .",
    "topic": "Arrays & Queues",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint aa[int] = '{10:1, 20:2};\ninitial begin\n  $display(\"%0d %0d\", aa.exists(10), aa.exists(15));\nend",
    "opts": [
      "1 x",
      "10 0",
      "1 0",
      "1 1"
    ],
    "ans": 2,
    "exp": "exists(key) returns 1 if an entry exists for that key and 0 otherwise, without allocating a new entry.",
    "topic": "Arrays & Queues",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbit one[6] = '{0, 1, 0, 1, 0, 1};\nint a, b;\ninitial begin\n  a = one.sum();\n  b = one.sum() with (int'(item));\n  $display(\"%0d %0d\", a, b);\nend",
    "opts": [
      "3 3",
      "1 3",
      "1 1",
      "6 6"
    ],
    "ans": 1,
    "exp": "Without a with clause, one.sum() evaluates using the element's 1-bit width: (0+1+0+1+0+1) & 1 = 1 . Casting each element with int'(item) performs 32-bit addition, yielding 3 .",
    "topic": "Arrays & Queues",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint d[] = '{9, 1, 8, 3, 4, 4};\nint c;\ninitial begin\n  c = d.sum(x) with (x > 7);\n  $display(\"%0d\", c);\nend",
    "opts": [
      "2",
      "17 (9 + 8)",
      "9",
      "29 (sum of all elements)"
    ],
    "ans": 0,
    "exp": "With a boolean with expression, sum() adds the 1/0 boolean results ( {1, 0, 1, 0, 0, 0} ), effectively counting how many elements satisfy x > 7 (9 and 8, so 2).",
    "topic": "Arrays & Queues",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nstring s = \"hello\\0world\";\ninitial begin\n  $display(\"%s %0d\", s, s.len());\nend",
    "opts": [
      "hello 5",
      "helloworld 10",
      "hello\\0world 11",
      "world 5"
    ],
    "ans": 1,
    "exp": "Unlike C, SystemVerilog string variables cannot contain the null character \\0 ; all \\0 characters in a string literal are stripped when assigned to a string .",
    "topic": "Strings & Enums",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nstring s1 = \"abc\", s2 = \"abc\";\ninitial begin\n  $display(\"%0d %0d\", (s1 == s2), s1.compare(s2));\nend",
    "opts": [
      "1 1",
      "0 0",
      "0 1",
      "1 0"
    ],
    "ans": 3,
    "exp": "== returns 1 for equal strings, whereas compare() follows C's strcmp() convention and returns 0 when strings are equal.",
    "topic": "Strings & Enums",
    "diff": "Basic"
  },
  {
    "q": "Given the declaration below, what is the initial value of st at time 0?\n\ntypedef enum {IDLE = 1, RUN, DONE} state_e;\nstate_e st;",
    "opts": [
      "IDLE (1)",
      "x (unknown)",
      "DONE (3)",
      "0 (an out-of-range value not in state_e)"
    ],
    "ans": 3,
    "exp": "An enum's default base type is int (2-state), which initializes to 0 . Because 0 is not assigned to any enum member, st starts with an invalid value.",
    "topic": "Strings & Enums",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\ntypedef enum {A, B, C} abc_e;\nabc_e e = C;\ninitial begin\n  e = e.next();\n  $display(\"%s %0d\", e.name(), e);\nend",
    "opts": [
      "A 0",
      "C 2",
      "B 1",
      "Runtime error: cannot advance past last enum member"
    ],
    "ans": 0,
    "exp": "next() wraps around from the last enumeration member ( C ) back to the first member ( A , value 0 ).",
    "topic": "Strings & Enums",
    "diff": "Basic"
  },
  {
    "q": "Given the declarations below, which assignment is ILLEGAL?\n\ntypedef enum {RED, GREEN, BLUE} color_e;\ncolor_e c;\nint i = 5;\n\n// Options:\n// A) i = c;\n// B) c = c + 1;\n// C) c = color_e'(i);\n// D) void'($cast(c, 2));",
    "opts": [
      "i = c;",
      "c = c + 1;",
      "c = color_e'(i);",
      "void'($cast(c, 2));"
    ],
    "ans": 1,
    "exp": "Enumerated types are strongly typed: an enum auto-casts to an integral type in expressions, but assigning an integral expression back to an enum requires an explicit static cast or $cast .",
    "topic": "Strings & Enums",
    "diff": "Basic"
  },
  {
    "q": "In the packed structure below, what is the state-type (2-state vs 4-state) and which field occupies the MSBs?\n\nstruct packed {\n  bit   [3:0] a;\n  logic [3:0] b;\n} s;",
    "opts": [
      "2-state; b is the MSB",
      "4-state; b is the MSB",
      "4-state; a is the MSB",
      "2-state; a is the MSB"
    ],
    "ans": 2,
    "exp": "If any member of a packed struct is 4-state, the entire packed struct is treated as a 4-state vector. The first declared member ( a ) occupies the most significant bits.",
    "topic": "Structs, Unions & Casting",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nbit [7:0] b;\ninitial begin\n  b = {<<4{8'b0011_0101}};\n  $display(\"%b\", b);\nend",
    "opts": [
      "10101100",
      "00110101",
      "01010011",
      "11001010"
    ],
    "ans": 2,
    "exp": "The left-shift streaming operator {<<4{...}} reverses the order of 4-bit slices (nibbles) without reversing the bits inside each nibble: 0011_0101 becomes 0101_0011 .",
    "topic": "Structs, Unions & Casting",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint h;\nbit [7:0] j[4] = '{8'h0a, 8'h0b, 8'h0c, 8'h0d};\ninitial begin\n  h = {<< byte {j}};\n  $display(\"%h\", h);\nend",
    "opts": [
      "0a0b0c0d",
      "0d0c0b0a",
      "d0c0b0a0",
      "5030b0a0"
    ],
    "ans": 1,
    "exp": "{<< byte {j}} streams the 4 bytes right-to-left in byte-sized chunks, reversing byte order (endian swap) into 32'h0d0c0b0a .",
    "topic": "Structs, Unions & Casting",
    "diff": "Intermediate"
  },
  {
    "q": "What are the argument directions of a and b in the task header below?\n\ntask automatic my_t(ref int arr[4], int a, b);\n  // ...\nendtask",
    "opts": [
      "ref and ref",
      "input and input",
      "ref and input",
      "output and inout"
    ],
    "ans": 0,
    "exp": "Argument directions are sticky in SystemVerilog subroutine headers. Because ref was specified for arr and no new direction was given before a , both a and b inherit ref .",
    "topic": "Procedural & Subroutines",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output when cnt() is called three times in a row:\n\nfunction int cnt();\n  static int x = 0;\n  x++;\n  return x;\nendfunction\n\ninitial begin\n  $display(\"%0d %0d %0d\", cnt(), cnt(), cnt());\nend",
    "opts": [
      "1 1 1",
      "1 2 3",
      "0 1 2",
      "Compile error: static variables are illegal inside functions"
    ],
    "ans": 1,
    "exp": "Because x is static , it is initialized once before time 0 and retains its value across successive calls to cnt() .",
    "topic": "Procedural & Subroutines",
    "diff": "Basic"
  },
  {
    "q": "Inside a testbench synchronized to clocking block cb , what is the difference between these two statements executed right on an active clock edge?\n\ncb.req <= ##0 1'b1;\ncb.req <= ##1 1'b1;",
    "opts": [
      "Both wait for the next clock edge and produce identical timing",
      "##0 is a compile error inside clocking block drives",
      "##0 samples inputs instead of driving outputs",
      "##0 drives in the current cycle; ##1 waits for the next active clock edge"
    ],
    "ans": 3,
    "exp": "If the clocking event has already occurred in the current time slot, ##0 drives immediately in that cycle, whereas ##1 always advances to the next active clock edge.",
    "topic": "Interfaces & Clocking",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\npackage P;\n  int x = 10;\nendpackage\n\nmodule M;\n  import P::*;\n  int x = 20;\n  initial begin\n    $display(\"%0d %0d\", x, P::x);\n  end\nendmodule",
    "opts": [
      "10 10",
      "Compile error: name collision between P::x and M.x",
      "20 10",
      "20 20"
    ],
    "ans": 2,
    "exp": "A wildcard import ( import P::*; ) only imports symbols that are not locally declared. The local x (20) shadows P::x , while explicit P::x accesses 10.",
    "topic": "Packages & Scope",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nint a = 1;\ninitial begin\n  a <= 2;\n  $display(\"D:%0d\", a);\n  $strobe (\"S:%0d\", a);\nend",
    "opts": [
      "D:1 S:2",
      "D:2 S:2",
      "D:1 S:1",
      "D:2 S:1"
    ],
    "ans": 0,
    "exp": "$display executes immediately in the Active region before the nonblocking update ( a <= 2 ) occurs in the NBA region, whereas $strobe executes in the Postponed region after all updates settle.",
    "topic": "Event Scheduling",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nlogic a;\ninitial begin\n  a <= 0;\n  a <= 1;\n  #1 $display(\"%0b\", a);\nend",
    "opts": [
      "0",
      "x",
      "Non-deterministic simulator race between 0 and 1",
      "1"
    ],
    "ans": 3,
    "exp": "Nonblocking assignments in the same begin...end block are guaranteed to update in FIFO execution order in the NBA region, so a becomes 0 then 1 .",
    "topic": "Event Scheduling",
    "diff": "Basic"
  },
  {
    "q": "What happens when you run the following SystemVerilog code?\n\nclass Pkt;\n  int id;\nendclass\n\ninitial begin\n  Pkt p;\n  p.id = 5;\n  $display(\"%0d\", p.id);\nend",
    "opts": [
      "Prints 5",
      "Prints 0 (auto-allocated)",
      "Null handle dereference runtime error",
      "Prints x"
    ],
    "ans": 2,
    "exp": "Class handle p is initialized to null . Accessing p.id before constructing an object with p = new(); causes a null-object dereference runtime error.",
    "topic": "OOP & Classes",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nclass C;\n  static int cnt = 0;\n  int id;\n  function new();\n    id = cnt++;\n  endfunction\nendclass\n\ninitial begin\n  C a = new(), b = new();\n  $display(\"%0d %0d %0d\", a.id, b.id, C::cnt);\nend",
    "opts": [
      "0 0 0",
      "0 1 2",
      "0 0 2",
      "1 2 2"
    ],
    "ans": 1,
    "exp": "cnt is shared across all instances of C . First new() sets a.id = 0 ( cnt becomes 1); second sets b.id = 1 ( cnt becomes 2).",
    "topic": "OOP & Classes",
    "diff": "Basic"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nclass Sub;\n  int x = 1;\nendclass\n\nclass Top;\n  Sub s = new();\nendclass\n\ninitial begin\n  Top t1 = new(), t2;\n  t2 = new t1;\n  t2.s.x = 9;\n  $display(\"%0d\", t1.s.x);\nend",
    "opts": [
      "1",
      "0",
      "Compile error: new t1 syntax is invalid for classes containing handles",
      "9"
    ],
    "ans": 3,
    "exp": "t2 = new t1 performs a shallow copy : it copies the handle s rather than cloning the Sub object, so both t1.s and t2.s point to the same Sub instance.",
    "topic": "OOP & Classes",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nclass Base;\n  function void show();         $write(\"B \");  endfunction\n  virtual function void vshow(); $write(\"VB\"); endfunction\nendclass\n\nclass Child extends Base;\n  function void show();         $write(\"C \");  endfunction\n  virtual function void vshow(); $write(\"VC\"); endfunction\nendclass\n\ninitial begin\n  Base  b;\n  Child c = new();\n  b = c;\n  b.show();\n  b.vshow();\nend",
    "opts": [
      "C VC",
      "B VB",
      "B VC",
      "C VB"
    ],
    "ans": 2,
    "exp": "Non-virtual show() binds statically to the handle type ( Base -> B ). Virtual vshow() binds dynamically to the actual object type ( Child -> VC ).",
    "topic": "OOP & Classes",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nclass Pkt;\n  int a = 1;\nendclass\n\ntask automatic mod(Pkt p);\n  p.a = 2;\n  p   = new();\n  p.a = 3;\nendtask\n\ninitial begin\n  Pkt t = new();\n  mod(t);\n  $display(\"%0d\", t.a);\nend",
    "opts": [
      "2",
      "3",
      "1",
      "Compile error: cannot reassign input class handle inside task"
    ],
    "ans": 0,
    "exp": "Handle p is passed by value (default input ). Modifying p.a = 2 mutates the original object, but reassigning p = new() only changes the local copy of the handle; t still points to the object where a == 2 .",
    "topic": "OOP & Classes",
    "diff": "Intermediate"
  },
  {
    "q": "In the parameterized class below, how many copies of count exist if you specialize Stack#(int) and Stack#(byte) ?\n\nclass Stack #(type T = int);\n  static int count;\nendclass",
    "opts": [
      "Two separate copies: one for Stack#(int) and one for Stack#(byte)",
      "One single shared copy of count across all Stack specializations",
      "Zero copies — static properties are illegal inside parameterized classes",
      "One copy per constructed object instance created with new()"
    ],
    "ans": 0,
    "exp": "Each unique specialization of a parameterized class creates its own distinct class type with its own independent static properties.",
    "topic": "OOP & Classes",
    "diff": "Advanced"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\ninitial begin\n  fork\n    #10 $write(\"A \");\n    #5  $write(\"B \");\n  join_any\n  $write(\"C \");\nend",
    "opts": [
      "A B C",
      "C B A",
      "B A C",
      "B C A"
    ],
    "ans": 3,
    "exp": "join_any unblocks as soon as the fastest thread finishes ( B at t=5), immediately executing C at t=5, while the remaining thread continues in the background and prints A at t=10.",
    "topic": "Threads & IPC",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\ninitial begin\n  for (int i = 0; i < 3; i++)\n    fork\n      $write(\"%0d \", i);\n    join_none\n  #1;\nend",
    "opts": [
      "3 3 3",
      "0 1 2",
      "2 1 0",
      "0 0 0"
    ],
    "ans": 0,
    "exp": "fork...join_none spawns threads that do not start until the parent process blocks (at #1 ). By then, the loop has finished and the single loop variable i equals 3 for all three threads.",
    "topic": "Threads & IPC",
    "diff": "Intermediate"
  },
  {
    "q": "How do you fix the loop-variable capture bug in the previous for ... fork ... join_none loop so it prints 0 1 2 ?\n\nfor (int i = 0; i < 3; i++) begin\n  automatic int j = i;\n  fork\n    $write(\"%0d \", j);\n  join_none\nend",
    "opts": [
      "Replace join_none with join_any while keeping i directly inside fork",
      "Declare static int j = i; outside the for loop",
      "Wrap the fork in a begin-end block with automatic int j = i; and print j",
      "Replace $write with $strobe inside the same loop"
    ],
    "ans": 2,
    "exp": "Declaring automatic int j = i; inside the loop body creates a fresh stack copy of j for every iteration before spawning each thread.",
    "topic": "Threads & IPC",
    "diff": "Intermediate"
  },
  {
    "q": "Find the output of the following SystemVerilog code:\n\nevent e;\ninitial begin\n  ->e;\nend\ninitial begin\n  wait(e.triggered);\n  $display(\"OK\");\nend",
    "opts": [
      "Always deadlocks because ->e fires before wait() starts",
      "Prints OK only 50% of the time due to simulator thread ordering",
      "Compile error: .triggered can only be used inside SVA properties",
      "Always prints OK"
    ],
    "ans": 3,
    "exp": "Unlike @(e) which misses a trigger if ->e happens earlier in the same time slot, e.triggered remains true for the entire time step, eliminating the time-0 race.",
    "topic": "Threads & IPC",
    "diff": "Intermediate"
  },
  {
    "q": "Why does the constraint below fail to enforce lo < med AND med < hi ?\n\nconstraint bad {\n  lo < med < hi;\n}",
    "opts": [
      "It evaluates left-to-right as ((lo < med) < hi), comparing a 1-bit boolean (0 or 1) to hi",
      "Constraint blocks require && instead of semicolons for comparisons",
      "The constraint solver forbids using < on rand variables",
      "Chained inequalities reverse precedence and solve hi first"
    ],
    "ans": 0,
    "exp": "SystemVerilog does not chain relational operators like Python. You must split it into two constraints: lo < med; med < hi; .",
    "topic": "Constrained Randomization",
    "diff": "Intermediate"
  },
  {
    "q": "Given the two dist constraints below, what is the probability of picking 2 for src and dst respectively?\n\nconstraint c_dist {\n  src dist { 0 := 40, [1:3] := 60 };\n  dst dist { 0 :/ 40, [1:3] :/ 60 };\n}",
    "opts": [
      "60/100 and 20/220",
      "60/220 and 20/100",
      "20/100 and 20/100",
      "60/220 and 60/220"
    ],
    "ans": 1,
    "exp": "With := , each value in [1:3] gets weight 60 (total = 40+60+60+60 = 220). With :/ , weight 60 is divided equally across 1, 2, 3 (20 each; total = 40+60 = 100).",
    "topic": "Constrained Randomization",
    "diff": "Intermediate"
  },
  {
    "q": "What is the probability of (x == 0, y == 0) WITHOUT solve...before , and what does adding solve x before y; change it to?\n\nclass Imp;\n  rand bit       x;\n  rand bit [1:0] y;\n  constraint c {\n    (x == 0) -> (y == 0);\n  }\nendclass",
    "opts": [
      "1/8 without solve...before; 1/5 with solve x before y",
      "1/2 without solve...before; 1/5 with solve x before y",
      "1/4 without solve...before; 1/4 with solve x before y",
      "1/5 without solve...before; 1/2 with solve x before y"
    ],
    "ans": 3,
    "exp": "There are 5 legal (x, y) pairs: (0,0), (1,0), (1,1), (1,2), (1,3) , so uniform solving gives 1/5 each. Adding solve x before y chooses x=0 with probability 1/2 first, forcing (0,0) to 1/2.",
    "topic": "Constrained Randomization",
    "diff": "Advanced"
  },
  {
    "q": "Why is the constraint block below guaranteed to set a = 0 ?\n\nconstraint c {\n  (a == 1) -> (b == 1);\n  b == 0;\n}",
    "opts": [
      "a remains unconstrained (50% 0, 50% 1) because implication only runs forward",
      "Randomization fails because b == 0 conflicts with (a == 1) -> (b == 1)",
      "Because SystemVerilog constraints are solved bidirectionally and (a==1)->(b==1) equals (!(a==1) || (b==1))",
      "The solver throws a circular-dependency error at runtime"
    ],
    "ans": 2,
    "exp": "Constraints are declarative and solved simultaneously. If b == 0 , the only way (a == 1) -> (b == 1) can hold true is for a == 0 .",
    "topic": "Constrained Randomization",
    "diff": "Intermediate"
  },
  {
    "q": "What is the purpose of a soft constraint?\n\nconstraint c_def {\n  soft addr < 100;\n}",
    "opts": [
      "It forces randomization to succeed by truncating variables to 1 bit",
      "It slows down solving and locks the variable permanently across calls",
      "It overrides any inline randomize() with {} constraint automatically",
      "It is applied unless a higher-priority hard constraint (such as an inline or subclass constraint) contradicts it"
    ],
    "ans": 3,
    "exp": "soft constraints act as overridable defaults, preventing randomization failures when a test adds conflicting inline or extended-class constraints.",
    "topic": "Constrained Randomization",
    "diff": "Intermediate"
  },
  {
    "q": "In the inline randomization call below, what does local::addr refer to?\n\nint addr = 50;\nvoid'(t.randomize() with {\n  addr == local::addr;\n});",
    "opts": [
      "The variable 'addr' (50) in the calling scope outside the class",
      "The local property declared inside class T itself",
      "The global package parameter named addr",
      "A compile error: local:: is illegal inside inline constraints"
    ],
    "ans": 0,
    "exp": "Inside randomize() with {} , unqualified names search the randomized object's scope first. local:: explicitly targets the calling scope.",
    "topic": "Constrained Randomization",
    "diff": "Intermediate"
  },
  {
    "q": "Why can the constraint below produce unexpected values like a = -63, b = 127 or overflow wrap-around?\n\nclass P;\n  rand int a, b;\n  constraint c { a + b == 64; }\nendclass",
    "opts": [
      "Constraints on more than one variable always produce negative numbers",
      "int variables automatically synthesize to unsigned 16-bit buses in classes",
      "Addition (+) is forbidden inside SystemVerilog constraint blocks",
      "int is a 32-bit signed type, allowing negative values and 32-bit modular wrap-around"
    ],
    "ans": 3,
    "exp": "Signed 32-bit variables allow negative pairs and wrap-around sums (e.g., 32'h8000_0040 + 32'h8000_0000 == 64 ). Use appropriately sized unsigned bit vectors instead.",
    "topic": "Constrained Randomization",
    "diff": "Intermediate"
  },
  {
    "q": "Why can the array-sum constraint below fail or behave unexpectedly without a cast?\n\nclass Strobe;\n  rand bit strobe[10];\n  constraint c { strobe.sum() == 4; }\nendclass",
    "opts": [
      "strobe.sum() is 1-bit wide unless widened by a cast like with (int'(item)) or a sized context",
      "Dynamic reduction methods like sum() cannot be used inside constraint blocks at all",
      "Array elements default to 32-bit signed integers, causing overflow above 2^31",
      "Unpacked arrays must use associative indices before calling sum()"
    ],
    "ans": 0,
    "exp": "The sum() reduction method uses the element's width (1 bit for bit ), so strobe.sum() wraps modulo 2 unless widened via strobe.sum() with (int'(item)) == 4 .",
    "topic": "Constrained Randomization",
    "diff": "Advanced"
  },
  {
    "q": "Why should you NEVER put an expression with side effects inside an immediate assertion?\n\nassert (pkt.randomize());  // Bad practice!\nassert (++cnt < 10);       // Bad practice!",
    "opts": [
      "Immediate assertions execute in the Observed region, delaying the side effect by 1 delta",
      "Side effects inside assert() trigger synthesis latch inference",
      "SystemVerilog always throws a compile error for function calls inside assert()",
      "If assertions are disabled for simulation performance, the side effect stops executing"
    ],
    "ans": 3,
    "exp": "Disabling assertions via $assertoff or simulator flags skips evaluating the assertion expression entirely, breaking functional testbench logic.",
    "topic": "Assertions (SVA)",
    "diff": "Basic"
  },
  {
    "q": "In SVA, what is a vacuous pass for the assertion below?\n\nassert property (@(posedge clk) req |-> ##2 gnt);",
    "opts": [
      "When req is 1 and gnt rises cleanly 2 cycles later",
      "When req is 0 at a clock edge, so the implication succeeds without ever checking gnt",
      "When req is 1 and gnt fails to rise after 2 cycles",
      "When req and gnt remain 1 together for 10 consecutive cycles"
    ],
    "ans": 1,
    "exp": "Whenever the antecedent ( req ) is false, the implication passes vacuously. This is why coverage should never use implication.",
    "topic": "Assertions (SVA)",
    "diff": "Basic"
  },
  {
    "q": "For the SVA sequence a ##1 b[->2] ##1 c (starting with a=1 on Cycle 1), which trace of b matches if c=1 on Cycle 5?\n\nsequence s_goto;\n  a ##1 b[->2] ##1 c;\nendsequence",
    "opts": [
      "Cycle 2: b=1, Cycle 3: b=0, Cycle 4: b=1 (c=1 on Cycle 5)",
      "Cycle 2: b=1, Cycle 3: b=1, Cycle 4: b=0 (c=1 on Cycle 5)",
      "Cycle 2: b=0, Cycle 3: b=0, Cycle 4: b=0 (c=1 on Cycle 5)",
      "Cycle 2: b=1, Cycle 3: b=1, Cycle 4: b=1 (c=1 on Cycle 5)"
    ],
    "ans": 0,
    "exp": "Because b[->2] ends immediately on the 2nd occurrence of b=1 and is followed by ##1 c , the 2nd b=1 must occur on Cycle 4 so c=1 matches on Cycle 5.",
    "topic": "Assertions (SVA)",
    "diff": "Intermediate"
  },
  {
    "q": "What does the SVA expression below check?\n\nen throughout (req ##[1:3] ack)",
    "opts": [
      "That en toggles on every cycle while req..ack are active",
      "That en is true only on the single cycle when ack asserts",
      "That en remains true on every clock cycle from req through ack inclusive",
      "That req and ack both stay 0 whenever en == 1"
    ],
    "ans": 2,
    "exp": "expr throughout seq requires the boolean condition en to hold on every cycle during the match of seq .",
    "topic": "Assertions (SVA)",
    "diff": "Intermediate"
  },
  {
    "q": "Why are local variables used inside the SVA property below?\n\nproperty p_pipe;\n  logic [7:0] d;\n  @(posedge clk) (wr, d = wdata) |-> ##4 (rdata == d);\nendproperty",
    "opts": [
      "To share a single global value across all modules in $unit",
      "To capture a signal value at the start of each overlapping pipeline thread independently",
      "To make the concurrent assertion directly synthesizable to FPGA LUTs",
      "To asynchronously abort the property whenever rdata changes"
    ],
    "ans": 1,
    "exp": "Each assertion attempt gets its own private copy of d , allowing multiple back-to-back pipelined writes to be checked concurrently without overwriting each other.",
    "topic": "Assertions (SVA)",
    "diff": "Advanced"
  },
  {
    "q": "If you declare a coverpoint on an 8-bit variable with NO explicit bins and default options, how many automatic bins are created?\n\nbit [7:0] addr;\ncovergroup cg;\n  cp_addr: coverpoint addr;\nendgroup",
    "opts": [
      "256 bins (one per value)",
      "64 bins (each covering 4 values)",
      "16 bins (each covering 16 values)",
      "Compile error: explicit bins are mandatory for 8-bit vectors"
    ],
    "ans": 1,
    "exp": "option.auto_bin_max defaults to 64. Because addr has 256 possible values, SystemVerilog evenly distributes them across 64 auto-bins (4 values per bin).",
    "topic": "Functional Coverage",
    "diff": "Basic"
  },
  {
    "q": "In a coverpoint, what is the difference between these two bin declarations?\n\nbins low   = {[0:3]};\nbins low[] = {[0:3]};",
    "opts": [
      "low covers values 0 and 3 only; low[] covers values 1 and 2 only",
      "low[] creates a dynamic queue that only triggers on out-of-range errors",
      "low creates 1 single bin for values 0..3; low[] creates 4 separate bins (one each for 0, 1, 2, 3)",
      "Both create 4 separate bins with identical coverage goals"
    ],
    "ans": 2,
    "exp": "Adding empty brackets [] creates an array of individual bins—one per value in the range—requiring all 4 values to be hit for 100% coverage.",
    "topic": "Functional Coverage",
    "diff": "Basic"
  },
  {
    "q": "What does the transition bin below match?\n\nbins burst = (1 => 2[*3] => 0);",
    "opts": [
      "Value 1, followed by value 6, followed by value 0",
      "1 followed by three consecutive 2s followed by 0 across 5 consecutive samples",
      "Value 1 or 2 repeated 3 times, ending on any non-zero value",
      "1 -> 2 -> 0 repeated 3 separate times in any order"
    ],
    "ans": 1,
    "exp": "2[*3] expands to 2 => 2 => 2 , so the full transition sequence is 1 => 2 => 2 => 2 => 0 .",
    "topic": "Functional Coverage",
    "diff": "Intermediate"
  },
  {
    "q": "What does the wildcard bin below match in a 4-bit coverpoint?\n\nwildcard bins even = {4'b???0};",
    "opts": [
      "Only the exact values 0 and 15",
      "Only 4-state patterns containing actual x or z bits in the vector",
      "Any 4-bit value whose LSB is 0 (0, 2, 4, 6, 8, 10, 12, 14)",
      "Any odd 4-bit number ending in 1"
    ],
    "ans": 2,
    "exp": "In wildcard bins , ? , x , and z act as don't-care wildcards matching both 0 and 1.",
    "topic": "Functional Coverage",
    "diff": "Intermediate"
  },
  {
    "q": "How do you disable sampling of a specific coverpoint during reset ( rst == 1 )?\n\ncp_op: coverpoint op iff (!rst);",
    "opts": [
      "Add iff (!rst) to the coverpoint declaration",
      "Place disable iff (!rst); inside the coverpoint braces",
      "Set option.rst_mask = 1; inside the covergroup",
      "Wrap the coverpoint inside an always @(negedge rst) block"
    ],
    "ans": 0,
    "exp": "The iff guard condition prevents the coverpoint (or bin) from sampling whenever the condition evaluates to false.",
    "topic": "Functional Coverage",
    "diff": "Basic"
  },
  {
    "q": "When you only want cross cp_a, cp_b; to contribute to a covergroup's total coverage score (and NOT cp_a and cp_b individually), what should you set?\n\ncp_a: coverpoint a { option.weight = 0; }\ncp_b: coverpoint b { option.weight = 0; }\ncx_ab: cross cp_a, cp_b;",
    "opts": [
      "Set option.weight = 0; inside cp_a and cp_b",
      "Set option.goal = 0; on cp_a and cp_b",
      "Mark cp_a and cp_b with ignore_bins all = default;",
      "Declare cross cp_a, cp_b; outside the covergroup"
    ],
    "ans": 0,
    "exp": "Setting option.weight = 0 removes individual coverpoints from the weighted total while still allowing them to form the cross.",
    "topic": "Functional Coverage",
    "diff": "Intermediate"
  },
  {
    "q": "In a cross block, what does the statement below do?\n\nignore_bins no_wr_zero = binsof(cp_op) intersect {WRITE} &&\n                         binsof(cp_len) intersect {0};",
    "opts": [
      "Ignores every single bin where cp_op is WRITE regardless of cp_len",
      "Excludes all combinations except WRITE with length 0",
      "Excludes only the cross bin(s) where cp_op is WRITE AND cp_len is 0",
      "Reports a runtime fatal error whenever cp_op == WRITE && cp_len == 0 occurs"
    ],
    "ans": 2,
    "exp": "binsof() intersect {} selects specific coverpoint bins, and && narrows the exclusion to the exact invalid cross combination.",
    "topic": "Functional Coverage",
    "diff": "Advanced"
  },
  {
    "q": "What bug occurs in the generator loop below?\n\ntask run();\n  Transaction tr = new();\n  repeat (10) begin\n    void'(tr.randomize());\n    gen2drv.put(tr);\n  end\nendtask",
    "opts": [
      "The mailbox overflows at runtime after 1 iteration even when unbounded",
      "randomize() freezes all fields after the first call unless randc is used",
      "The mailbox fills with 10 handles pointing to the exact same object, so each randomize() overwrites in-flight transactions",
      "Compile error: Transaction cannot be constructed before a repeat loop"
    ],
    "ans": 2,
    "exp": "Because tr = new() is outside the loop, every put(tr) pushes the same handle. Constructing a new object (or cloning a blueprint) inside the loop fixes this.",
    "topic": "Testbench Architecture",
    "diff": "Intermediate"
  },
  {
    "q": "In a layered testbench, what is the purpose of the Blueprint Pattern inside a Generator?\n\nclass Generator;\n  Transaction blueprint;\n  mailbox #(Transaction) gen2drv;\n\n  task run();\n    Transaction tr;\n    repeat (10) begin\n      void'(blueprint.randomize());\n      tr = blueprint.copy();\n      gen2drv.put(tr);\n    end\n  endtask\nendclass",
    "opts": [
      "It lets a test swap in a derived transaction subclass (with custom constraints or errors) without modifying the Generator code",
      "To prevent constraints from compiling until simulation reaches the final block",
      "To serialize transactions directly into a C binary file over DPI",
      "To bypass UVM factory type overrides completely"
    ],
    "ans": 0,
    "exp": "By randomizing and cloning a replaceable blueprint handle via a virtual copy() method, tests can inject extended transactions cleanly.",
    "topic": "Testbench Architecture",
    "diff": "Intermediate"
  },
  {
    "q": "What happens if you use a typedef for a parameterized virtual interface?\n\ninterface bus_if #(parameter int W = 8) (input logic clk);\n  logic [W-1:0] data;\nendinterface\n\ntypedef virtual bus_if #(16) vbus16_t;",
    "opts": [
      "It dynamically changes parameter W on an already-elaborated interface at runtime",
      "It converts all packed signals inside bus_if into virtual 2-state integers",
      "It removes the need to connect clock signals in the top testbench module",
      "It ensures the virtual interface handle matches the exact parameter specialization (W = 16) of the physical interface"
    ],
    "ans": 3,
    "exp": "Virtual interface handles must match the exact parameter values of the physical interface instance they bind to; a typedef avoids mismatch errors.",
    "topic": "Testbench Architecture",
    "diff": "Intermediate"
  }
],
  uvm: [
  {
    "q": "Which UVM component is responsible for checking DUT correctness by comparing actual output transactions against expected results?",
    "opts": [
      "uvm_scoreboard",
      "uvm_agent",
      "uvm_driver",
      "uvm_sequencer"
    ],
    "ans": 0,
    "exp": "The uvm_scoreboard receives observed transactions (typically via analysis ports) and verifies functional correctness.",
    "topic": "UVM Testbench Architecture",
    "diff": "Basic"
  },
  {
    "q": "What is the output when running with +UVM_VERBOSITY=UVM_LOW for this code?\n\n`uvm_info(\"MON\", \"Cycle 1\", UVM_NONE)\n`uvm_info(\"MON\", \"Cycle 2\", UVM_LOW)\n`uvm_info(\"MON\", \"Cycle 3\", UVM_MEDIUM)",
    "opts": [
      "Prints Cycle 1 and Cycle 2 only",
      "Prints Cycle 1, Cycle 2, and Cycle 3",
      "Prints nothing",
      "Prints Cycle 2 only"
    ],
    "ans": 0,
    "exp": "Messages print if msg_verbosity <= threshold. UVM_NONE (0) and UVM_LOW (100) <= UVM_LOW (100), while UVM_MEDIUM (200) is filtered.",
    "topic": "UVM Reporting",
    "diff": "Basic"
  },
  {
    "q": "What is the output of this code?\n\nmy_tx a = my_tx::type_id::create(\"a\");\nmy_tx b;\na.addr = 32'hCAFE;\nb = a;\nb.addr = 32'hBEEF;\n$display(\"%0h\", a.addr);",
    "opts": [
      "beef",
      "Compilation error",
      "cafe",
      "0"
    ],
    "ans": 0,
    "exp": "b = a copies the class handle (shallow reference), so both a and b point to the same object. Modifying b.addr updates a.addr to beef.",
    "topic": "UVM Base Classes",
    "diff": "Basic"
  },
  {
    "q": "What happens if NO component or sequence calls `phase.raise_objection(this)` in `run_phase`?",
    "opts": [
      "UVM issues a UVM_FATAL error immediately",
      "Simulation runs forever until watchdog timeout",
      "uvm_root automatically raises an objection",
      "run_phase ends immediately at 0ns without running stimulus"
    ],
    "ans": 3,
    "exp": "UVM ends run_phase as soon as the objection count reaches zero; without any raised objection it exits at 0ns.",
    "topic": "UVM Objections",
    "diff": "Basic"
  },
  {
    "q": "What happens if a `uvm_analysis_port` has ZERO connected subscribers when `ap.write(tx)` is called?",
    "opts": [
      "UVM_FATAL is issued for unconnected port",
      "Simulation blocks until a subscriber connects",
      "tx is queued in uvm_top",
      "Nothing happens; execution continues cleanly with zero errors"
    ],
    "ans": 3,
    "exp": "Unlike standard TLM ports (which default to min_size=1), uvm_analysis_port has min_size=0 and supports 0 to N subscribers.",
    "topic": "UVM TLM",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of `fifo.try_get(tx)` when `uvm_tlm_fifo` is empty?",
    "opts": [
      "Blocks until a transaction is put into the FIFO",
      "Throws UVM_ERROR",
      "Returns 0 immediately and leaves tx unchanged",
      "Returns -1 and sets tx to null"
    ],
    "ans": 2,
    "exp": "try_get() is non-blocking; it returns 1 on success and 0 if the FIFO is empty.",
    "topic": "UVM TLM",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output/behavior of `uvm_config_db#(virtual apb_if)::get(this, \"\", \"vif\", vif)` if NO matching `set()` was called?",
    "opts": [
      "Throws a SystemVerilog runtime exception",
      "Allocates a new virtual interface",
      "Returns 0 (false) silently and leaves vif null unless checked with if (!...) `uvm_fatal",
      "Automatically raises UVM_FATAL"
    ],
    "ans": 2,
    "exp": "uvm_config_db::get() returns 1 on success and 0 on miss without automatically throwing a fatal error, so callers should always check its return value.",
    "topic": "UVM Config DB",
    "diff": "Intermediate"
  },
  {
    "q": "What happens if `super.build_phase(phase)` is omitted in a `uvm_component` that uses `` `uvm_field_int `` for auto-configuration?",
    "opts": [
      "child components fail to execute connect_phase",
      "Simulation fails to compile",
      "Automatic apply_config_settings() is skipped and config_db fields keep defaults",
      "All TLM ports disconnect"
    ],
    "ans": 2,
    "exp": "uvm_component::build_phase invokes apply_config_settings(), which automatically pulls config_db entries for registered fields.",
    "topic": "UVM Config DB",
    "diff": "Intermediate"
  },
  {
    "q": "What happens when `seq.start(sqr)` is called with `sqr == null`?",
    "opts": [
      "Silently drops all sequence items",
      "Automatically finds the first sequencer in uvm_test_top",
      "Valid for a virtual sequence that starts child sequences on valid sub-sequencers, but fatal if it sends an item directly",
      "Always causes an immediate compilation error"
    ],
    "ans": 2,
    "exp": "Virtual sequences commonly run with seq.start(null) because they only invoke child sequences on sub-sequencer handles.",
    "topic": "UVM Virtual Sequences",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of this code inside a scoreboard `check_phase`?\n\nint exp_q[$] = {10, 20};\n// only 1 item popped during run_phase\nif (exp_q.size() > 0) `uvm_error(\"SCB\", $sformatf(\"%0d unmatched items\", exp_q.size()))",
    "opts": [
      "Passes silently because check_phase ignores errors",
      "Throws compile error",
      "Logs a UVM_ERROR reporting 1 unmatched item",
      "Prints 0 unmatched items"
    ],
    "ans": 2,
    "exp": "1 item was popped leaving 1 item in exp_q, so check_phase catches the stranded item with a UVM_ERROR.",
    "topic": "UVM Scoreboards",
    "diff": "Intermediate"
  },
  {
    "q": "What happens if a driver calls `get(req)` instead of `get_next_item(req)`?",
    "opts": [
      "get(req) freezes the sequencer forever",
      "get(req) calls item_done() implicitly so pipelined drivers can pull the next item immediately",
      "get(req) is non-blocking",
      "get(req) cannot be used with sequences"
    ],
    "ans": 1,
    "exp": "get(req) equals get_next_item(req) + item_done(), enabling pipelined drivers to fetch multiple outstanding requests.",
    "topic": "UVM Driver & Sequencer",
    "diff": "Intermediate"
  },
  {
    "q": "What happens inside a single `uvm_do(req)` macro expansion?",
    "opts": [
      "Raises and drops an objection automatically",
      "start_item(req) + get_response(rsp) only",
      "Only req.randomize()",
      "`uvm_create(req) + start_item(req) + randomize() + finish_item(req)"
    ],
    "ans": 3,
    "exp": "`uvm_do creates the item/subsequence via the factory, calls start_item, randomizes, and calls finish_item.",
    "topic": "UVM Sequences",
    "diff": "Intermediate"
  },
  {
    "q": "What happens if a driver calls `item_done(rsp)` repeatedly while the sequence NEVER calls `get_response(rsp)`?",
    "opts": [
      "The sequencer's response FIFO overflows and emits a response-queue overflow error",
      "Driver hangs on item_done",
      "Sequence automatically exits",
      "Responses are silently discarded with zero overhead"
    ],
    "ans": 0,
    "exp": "Unread responses accumulate in the sequencer's 8-deep response FIFO until overflow unless drained via get_response() or response_handler.",
    "topic": "UVM Driver & Sequencer",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output when BOTH overrides exist for `env.agent0.drv`?\n\nfactory.set_type_override_by_type(drv::get_type(), err_drv::get_type());\nfactory.set_inst_override_by_type(\"env.agent0.drv\", drv::get_type(), fast_drv::get_type());",
    "opts": [
      "Both get base drv",
      "Factory throws duplicate override error",
      "env.agent0.drv gets fast_drv; other drv instances get err_drv",
      "env.agent0.drv gets err_drv"
    ],
    "ans": 2,
    "exp": "Instance overrides take precedence over type overrides at the matching path.",
    "topic": "UVM Factory & Macros",
    "diff": "Intermediate"
  },
  {
    "q": "What happens in a `uvm_env` if a sequence item's `` `uvm_field_* `` automation macros are replaced with manual `do_copy` / `do_compare` / `do_print`?",
    "opts": [
      "Simulation runs significantly faster and compiles cleaner while preserving full object services",
      "uvm_config_db fails to match paths",
      "Factory overrides stop working",
      "Sequence arbitration breaks"
    ],
    "ans": 0,
    "exp": "Writing lean do_copy/do_compare/do_print hooks avoids the large macro expansion overhead in high-throughput verification.",
    "topic": "UVM Base Classes",
    "diff": "Advanced"
  },
  {
    "q": "What is the output of calling `uvm_report_catcher::cb` returning `CAUGHT` instead of `THROW`?",
    "opts": [
      "Promotes UVM_ERROR to UVM_FATAL",
      "Prints the message twice",
      "Re-throws the message to uvm_root",
      "Suppresses the message from further catchers and prevents it from being logged/counted"
    ],
    "ans": 3,
    "exp": "Returning CAUGHT stops the catcher chain and suppresses the message; returning THROW forwards it (possibly modified).",
    "topic": "UVM Reporting",
    "diff": "Advanced"
  },
  {
    "q": "What is the output of this `connect_phase` line inside `uvm_agent`?\n\nif (get_is_active() == UVM_ACTIVE)\n  driver.seq_item_port.connect(sequencer.seq_item_export);",
    "opts": [
      "Disconnects monitor analysis port",
      "Causes null-pointer error in UVM_ACTIVE mode",
      "Wires driver to sequencer cleanly only when agent is active",
      "Throws compile error because export must connect to port"
    ],
    "ans": 2,
    "exp": "Guarding driver/sequencer build and connect with get_is_active() == UVM_ACTIVE makes passive/active switching seamless.",
    "topic": "UVM Testbench Architecture",
    "diff": "Basic"
  },
  {
    "q": "What is the output when `check_config_usage()` runs during `check_phase` in a test where a typo was made in `uvm_config_db::set()`?",
    "opts": [
      "Terminates simulation in build_phase",
      "Fixes the typo automatically",
      "Prints nothing",
      "Reports the unused/unread configuration entry so typos in path or field names are caught"
    ],
    "ans": 3,
    "exp": "check_config_usage() scans the resource pool for entries that were set() but never accessed via get().",
    "topic": "UVM Config DB",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of this code?\n\nclass base_comp extends uvm_component;\n  `uvm_component_utils(base_comp)\n  function new(string n, uvm_component p); super.new(n,p); endfunction\n  virtual function void hello(); $display(\"BASE\"); endfunction\nendclass\nclass ext_comp extends base_comp;\n  `uvm_component_utils(ext_comp)\n  function new(string n, uvm_component p); super.new(n,p); endfunction\n  virtual function void hello(); $display(\"EXT\"); endfunction\nendclass\n// After set_type_override_by_type(base_comp::get_type(), ext_comp::get_type()):\nbase_comp c = base_comp::type_id::create(\"c\", null);\nc.hello();",
    "opts": [
      "BASE",
      "Compilation error",
      "EXT",
      "null reference error"
    ],
    "ans": 2,
    "exp": "Factory create() returns an ext_comp object assigned to base_comp handle c, and virtual dispatch prints EXT.",
    "topic": "UVM Factory & Macros",
    "diff": "Intermediate"
  },
  {
    "q": "What happens if `base_comp::type_id::create(...)` returns an overridden `ext_comp`, and you declare `ext_comp c = base_comp::type_id::create(...)` without `$cast`?",
    "opts": [
      "Runs fine and prints EXT",
      "Returns null at runtime",
      "Compilation error because base_comp::type_id::create has static return type base_comp",
      "Ignores the override"
    ],
    "ans": 2,
    "exp": "SystemVerilog type-checking inspects the static return type of base_comp::type_id::create() (which is base_comp), requiring base handle or $cast.",
    "topic": "UVM Factory & Macros",
    "diff": "Advanced"
  },
  {
    "q": "What is the output order of `build_phase` for `test` -> `env` -> `agent`?",
    "opts": [
      "Simultaneously in random order",
      "test -> env -> agent",
      "env -> test -> agent",
      "agent -> env -> test"
    ],
    "ans": 1,
    "exp": "build_phase executes top-down: parent test runs build_phase before creating/building env, which builds before agent.",
    "topic": "UVM Phases",
    "diff": "Basic"
  },
  {
    "q": "What is the output order of `connect_phase` for `test` -> `env` -> `agent` -> `drv`?",
    "opts": [
      "env -> agent -> drv -> test",
      "Alphabetical order",
      "drv -> agent -> env -> test",
      "test -> env -> agent -> drv"
    ],
    "ans": 2,
    "exp": "connect_phase executes bottom-up: leaf components connect first up toward test.",
    "topic": "UVM Phases",
    "diff": "Basic"
  },
  {
    "q": "What happens if two components BOTH call `phase.raise_objection(this)` and only ONE calls `phase.drop_objection(this)`?",
    "opts": [
      "The phase exits as soon as the first drops",
      "UVM drops all objections after drain time",
      "The second component emits UVM_WARNING",
      "The objection count stays at 1 and run_phase hangs until timeout"
    ],
    "ans": 3,
    "exp": "The phase objection counter must reach 0 (every raise matched by a drop) before run_phase can exit.",
    "topic": "UVM Objections",
    "diff": "Basic"
  },
  {
    "q": "What happens if a sequence executes `starting_phase.raise_objection(this)` when started via `seq.start(sqr)` WITHOUT setting `starting_phase`?",
    "opts": [
      "Simulation raises an objection on main_phase",
      "Ignored silently",
      "UVM sets starting_phase to run_phase automatically",
      "Null pointer / bad handle access at runtime because starting_phase is null"
    ],
    "ans": 3,
    "exp": "Always check `if (starting_phase != null)` (or use `get_starting_phase()` in UVM 1.2) before raising objections inside a sequence.",
    "topic": "UVM Objections",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of this code?\n\nuvm_tlm_fifo #(int) f = new(\"f\", null, 2);\nvoid'(f.try_put(10));\nvoid'(f.try_put(20));\n$display(\"%0d\", f.try_put(30));",
    "opts": [
      "2",
      "30",
      "0",
      "1"
    ],
    "ans": 2,
    "exp": "The FIFO size is 2; after putting 10 and 20 it is full, so the 3rd try_put(30) fails and returns 0.",
    "topic": "UVM TLM",
    "diff": "Intermediate"
  },
  {
    "q": "What happens if `new(\"f\", null, 0)` is passed as the size argument to `uvm_tlm_fifo`?",
    "opts": [
      "Raises UVM_FATAL",
      "Creates a 0-capacity FIFO that drops all writes",
      "Fails to compile",
      "Creates an UNBOUNDED FIFO with unlimited capacity"
    ],
    "ans": 3,
    "exp": "Size = 0 specifies an unbounded uvm_tlm_fifo (default size when omitted is 1).",
    "topic": "UVM TLM",
    "diff": "Advanced"
  },
  {
    "q": "What is the output of `uvm_tlm_fifo::size()` when `new(\"f\", null)` is called with NO explicit size argument?",
    "opts": [
      "16",
      "1",
      "8",
      "0"
    ],
    "ans": 1,
    "exp": "The default depth parameter of uvm_tlm_fifo::new() is size = 1.",
    "topic": "UVM TLM",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of `uvm_is_match(\"env.agent*.drv\", \"env.agent_rx.drv\")`?",
    "opts": [
      "1 (match)",
      "Compilation error",
      "\"env.agent_rx.drv\"",
      "0 (no match)"
    ],
    "ans": 0,
    "exp": "uvm_is_match supports glob wildcards (* and ?); \"env.agent*.drv\" matches \"env.agent_rx.drv\" and returns 1.",
    "topic": "UVM CLI & Utilities",
    "diff": "Intermediate"
  },
  {
    "q": "What happens when a sequence defines BOTH `pre_body()` and `body()` and is executed as a child sequence via `` `uvm_do ``?",
    "opts": [
      "pre_body() runs twice",
      "pre_body() and post_body() are SKIPPED for child sub-sequences unless call_pre_post=1",
      "UVM_FATAL is issued",
      "body() is skipped"
    ],
    "ans": 1,
    "exp": "In UVM 1.2, call_pre_post defaults to 1 only for root seq.start(sqr) calls and 0 for child sequences started from another sequence.",
    "topic": "UVM Sequences",
    "diff": "Advanced"
  },
  {
    "q": "What happens when `pack_bytes(arr)` is called on a `uvm_object` whose fields are registered with `` `uvm_field_int ``?",
    "opts": [
      "Serializes the fields cleanly into a byte array arr[] in order",
      "Randomizes all fields",
      "Prints fields as hex to console",
      "Compares arr against another object"
    ],
    "ans": 0,
    "exp": "pack/pack_bytes/pack_ints serializes object fields into bit/byte/int arrays using uvm_packer.",
    "topic": "UVM Base Classes",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of this code?\n\nbit [7:0] a = 8'hA5, b = 8'hA5;\nuvm_comparer cmp = new();\n$display(\"%0d\", cmp.compare_field_int(\"f\", a, b, 8));",
    "opts": [
      "-1",
      "1 (fields match)",
      "0 (mismatch)",
      "8"
    ],
    "ans": 1,
    "exp": "uvm_comparer::compare_field_int returns 1 when the compared bit vectors are equal and 0 on mismatch.",
    "topic": "UVM Base Classes",
    "diff": "Intermediate"
  },
  {
    "q": "If `UVM_COUNT` is removed from `UVM_ERROR`'s action mask, what happens to `uvm_report_server`'s error tally?",
    "opts": [
      "They cannot be displayed",
      "Simulation hangs",
      "Those errors are NOT counted toward +UVM_MAX_QUIT_COUNT or the final error summary count",
      "They automatically trigger UVM_FATAL"
    ],
    "ans": 2,
    "exp": "UVM_COUNT controls whether a message increments the report server's severity/quit counter.",
    "topic": "UVM Reporting",
    "diff": "Advanced"
  },
  {
    "q": "What is the output when `set_type_override_by_name(\"pkt\", \"bad_pkt\")` is executed BEFORE `pkt::type_id::create(\"p\")`?",
    "opts": [
      "Fails at compile time",
      "Creates pkt and prints a warning",
      "Returns null",
      "Creates an instance of bad_pkt instead of pkt"
    ],
    "ans": 3,
    "exp": "Both bad_pkt and pkt must be registered with the factory; set_type_override_by_name substitutes bad_pkt dynamically.",
    "topic": "UVM Factory & Macros",
    "diff": "Basic"
  },
  {
    "q": "What happens if you try to override `pkt` with `unrelated_class` (which does NOT extend `pkt`) using the UVM factory?",
    "opts": [
      "SystemVerilog converts fields automatically",
      "Factory silently falls back to pkt",
      "`create()` returns null / triggers a fatal type-casting error because unrelated_class is not assignment-compatible with pkt",
      "It succeeds dynamically"
    ],
    "ans": 2,
    "exp": "A factory override subclass MUST derive from the original class so create() can cast the returned handle safely.",
    "topic": "UVM Factory & Macros",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of this code?\n\nuvm_factory f = uvm_factory::get();\n// Assume comp_a is created twice with create() in build_phase\n// One is overridden via set_inst_override_by_type(\"uvm_test_top.env.a1\", comp_a::get_type(), comp_b::get_type())\n$display(\"%s %s\", env.a1.get_type_name(), env.a2.get_type_name());",
    "opts": [
      "comp_a comp_a",
      "comp_b comp_a",
      "comp_b comp_b",
      "null comp_a"
    ],
    "ans": 1,
    "exp": "Only instance uvm_test_top.env.a1 matches the instance override, getting comp_b, while a2 remains comp_a.",
    "topic": "UVM Factory & Macros",
    "diff": "Intermediate"
  },
  {
    "q": "What happens when `disable_recording()` is called or `recording_detail == UVM_NONE`?",
    "opts": [
      "Simulation aborts with UVM_ERROR",
      "Transaction recording calls become lightweight no-ops",
      "Coverage bins stop sampling",
      "Analysis ports stop broadcasting"
    ],
    "ans": 1,
    "exp": "Recording can be enabled/disabled per component without changing driver or monitor code.",
    "topic": "UVM Reporting",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of this `uvm_reg` call sequence?\n\nreg_a.set(32'h1234);\n// Before update() is called:\n$display(\"mir=%0h des=%0h\", reg_a.get_mirrored_value(), reg_a.get());",
    "opts": [
      "mir=1234 des=1234",
      "mir=1234 des=0",
      "mir=0 des=1234",
      "mir=0 des=0"
    ],
    "ans": 2,
    "exp": "set() modifies only the desired value (`get()` returns 1234) while mirrored stays 0 until update() writes to DUT.",
    "topic": "UVM RAL",
    "diff": "Intermediate"
  },
  {
    "q": "When calling `uvm_reg::read(status, value, UVM_FRONTDOOR)`, what happens to the mirrored value when `status == UVM_IS_OK`?",
    "opts": [
      "Mirrored and desired values update to the returned `value`",
      "Mirrored stays unchanged unless mirror() is called",
      "Desired is set to 0",
      "status becomes UVM_NOT_OK"
    ],
    "ans": 0,
    "exp": "A successful RAL read updates both mirrored and desired values (under auto-predict or via explicit predictor).",
    "topic": "UVM RAL",
    "diff": "Intermediate"
  },
  {
    "q": "What happens if `supports_byte_enable = 0` on a `uvm_reg_adapter` when accessing a 1-byte field inside a 4-byte register?",
    "opts": [
      "Simulation fails immediately",
      "Bytes are dropped",
      "Adapter sets byte_en = 4'b1111 silently",
      "RAL performs a full 4-byte read-modify-write if necessary or accesses full bus width"
    ],
    "ans": 3,
    "exp": "supports_byte_enable tells RAL whether the underlying bus protocol supports partial-word byte-enable strobes.",
    "topic": "UVM RAL",
    "diff": "Advanced"
  },
  {
    "q": "What is the output when running this UVM snippet?\n\nclass tx extends uvm_sequence_item;\n  rand bit [3:0] len;\n  `uvm_object_utils(tx)\n  function new(string n=\"tx\"); super.new(n); endfunction\nendclass\n// Inside sequence body():\n// `uvm_do_with(req, { len == 4'd12; })\n// $display(\"len=%0d\", req.len);",
    "opts": [
      "len=12",
      "Compile error",
      "Random value 0..15 ignoring 12",
      "len=0"
    ],
    "ans": 0,
    "exp": "`uvm_do_with creates req, calls start_item, applies the inline constraint { len == 12; }, and sends via finish_item.",
    "topic": "UVM Sequences",
    "diff": "Basic"
  },
  {
    "q": "What happens if `req.constraint_mode(0)` is needed cleanly inside a sequence?",
    "opts": [
      "Disable constraints inside driver::run_phase",
      "`uvm_do automatically disables all constraints",
      "Use start_item(req); req.c_name.constraint_mode(0); assert(req.randomize()); finish_item(req); instead of `uvm_do",
      "Call req.constraint_mode(0) after finish_item"
    ],
    "ans": 2,
    "exp": "Explicit start_item -> configure constraints -> randomize -> finish_item gives full control over constraints before solving.",
    "topic": "UVM Sequences",
    "diff": "Intermediate"
  },
  {
    "q": "What happens to a `uvm_driver` if `sqr.stop_sequences()` kills a sequence BETWEEN `get_next_item(req)` and `item_done()`?",
    "opts": [
      "The driver may still hold the in-flight item; reset handling must ensure driver clears state cleanly",
      "The monitor disconnects",
      "Scoreboard crashes",
      "item_done() becomes illegal"
    ],
    "ans": 0,
    "exp": "Drivers must guard reset sequences so item_done() isn't lost or duplicated across reset recovery.",
    "topic": "UVM Driver & Sequencer",
    "diff": "Advanced"
  },
  {
    "q": "What happens if two components call `uvm_event_pool::get_global(\"sync_evt\")`?",
    "opts": [
      "Returns null unless created via new()",
      "UVM raises a name-collision error",
      "Each component gets an isolated copy",
      "Both retrieve the exact same shared global uvm_event object"
    ],
    "ans": 3,
    "exp": "uvm_event_pool::get_global_pool() returns the singleton pool, enabling named events across disconnected hierarchy branches.",
    "topic": "UVM Synchronization",
    "diff": "Intermediate"
  },
  {
    "q": "What is the output of this code inside `build_phase` of `my_env`?\n\nmy_tx t = my_tx::type_id::create(\"t\");\n$display(\"%s\", t.get_name());",
    "opts": [
      "empty string",
      "uvm_test_top.env.t",
      "t",
      "my_tx"
    ],
    "ans": 2,
    "exp": "get_name() returns the leaf string name passed to create(\"t\").",
    "topic": "UVM Base Classes",
    "diff": "Basic"
  }
],
  digital: (window.QUIZ_BANK.digital && window.QUIZ_BANK.digital.topics && window.QUIZ_BANK.digital.topics[0] ? window.QUIZ_BANK.digital.topics[0].questions.map(function(q) { return Object.assign({}, q, { topic: q.topic || 'Digital Electronics' }); }) : []),
  'git-gvim': (window.QUIZ_BANK['git-gvim'] && window.QUIZ_BANK['git-gvim'].topics && window.QUIZ_BANK['git-gvim'].topics[0] ? window.QUIZ_BANK['git-gvim'].topics[0].questions.map(function(q) { return Object.assign({}, q, { topic: q.topic || 'Workflow & Tools' }); }) : [])
};
