# VerifyWithJay ⚡

> **Master ASIC & SoC Design Verification from Scratch**  
> A classy, ultra-professional, minimalist educational platform created by **Saggurthi Jayavanth** to teach semiconductor design verification (SystemVerilog, UVM, AMBA AXI4, PCIe, and SVA waveform triage) with foundry-grade precision.

---

## 💎 Visual Aesthetic & Design Philosophy

- **Theme:** Deep Silicon Dark Mode with architectural precision.
- **Palette:**
  - **Primary Background:** Deep Obsidian (`#0A0D12`)
  - **Secondary Surface / Cards:** Matte Slate (`#121721` & `#151B27`) with subtle `1px solid rgba(255, 255, 255, 0.08)` borders
  - **Primary Accent:** Copper / Gold Trace (`#E09F3E` / `#D4AF37`) — modeled after silicon die metal interconnect layers and PCB routing
  - **Secondary Accent:** Cyan Logic Pulse (`#38BDF8`) for active signal propagation and highlights
  - **Typography:** `Inter` & `Plus Jakarta Sans` for clean geometric headings/body; `JetBrains Mono` for cycle-accurate code, signals, and timing parameters.
- **Aesthetic:** High-end engineering publication meets modern semiconductor foundry precision. Zero cluttered neon gradients, pure architectural clarity.

---

## 🚀 Key Interactive Features

### 1. Interactive VLSI Silicon Background & Clock-Tree Engine (`js/canvas-bg.js`)
- Authentically models ASIC macro floorplans (`RISC-V Core`, `L2 SRAM Cache`, `AXI4 Interconnect Crossbar`, `PCIe Gen5 Controller`, `DDR5 PHY`, `PLL Root Clock`).
- Simulates an **H-Tree Clock Distribution Network** with propagating clock wavefronts and repeater buffers.
- Interactive mouse probe snaps to Manhattan routing tracks, illuminating nearby interconnect lines like active electrical signal propagation.

### 2. Interactive Live Waveform & Handshake Scope (`js/waveform-visualizer.js`)
- GTKWave / Verdi inspired dark scope interface with cycle-accurate time ruler (`0ns`, `10ns`, `20ns`...).
- Real-time signals: `CLK` (posedge markers), `VALID`, `READY`, `DATA[31:0]` (multi-bit diamond bus with hex values), and `SVA: data_stable`.
- Interactive Controls:
  - **Trigger Transaction:** Generates synchronized valid/ready handshake bursts.
  - **Inject Protocol Violation:** Mutates data payload before ready is sampled, triggering a live red SVA assertion error banner (`SVA: FAIL`).
  - **Toggle VALID / READY:** Manual bit-level manipulation.
  - **Verdi Cursor Tracker:** Hovering anywhere on the waveform canvas reveals the exact simulation timestamp `@ <time> ns`.

### 3. Interactive 4-Stage Learning Roadmap (`js/roadmap-data.js`)
- **Stage 01:** Digital Design & Verilog Foundations (FSMs, Blocking `=` vs Non-Blocking `<=`, Delta Cycles, 2-FF CDC Synchronizers).
- **Stage 02:** SystemVerilog & UVM Architecture (OOP, Interfaces, TLM 1.0/2.0, Constrained-Random Stimulus, Coverage Closure).
- **Stage 03:** Bus & High-Speed Protocols (AMBA AXI4 5-Channel Architecture, Deadlock Avoidance, PCIe Gen3/4/5 TLP routing, Credit Flow Control).
- **Stage 04:** Waveform Triage & Assertion Debugging (Concurrent SVA, Preponed Region Sampling, Implication Operators `|->` vs `|=>`, Verdi Debug Workflows).
- Each stage features expandable modules, capstone lab projects, foundry interview insights, and copyable SystemVerilog snippets.

### 4. Featured Technical Deep-Dives (`js/deep-dives.js`)
- In-depth architectural guides with full preview modals and one-click code copy:
  1. *AXI4 Handshake Deadlock Prevention & Outstanding Bursts*
  2. *Building Scalable In-Order & Out-of-Order UVM Scoreboards*
  3. *PCIe TLP Completion Timeout & Credit Flow Control Debug*
  4. *Mastering SVA: Non-Overlapping Implication & Preponed Sampling*

### 5. Interactive "Spot the Bug" Reflex Widget (`js/bug-hunter.js`)
- Interactive code verification test: inspect real 5-to-7 line SystemVerilog / UVM snippets and click directly on the buggy line.
- Instant feedback with IEEE 1800 and ARM specification citations, score counter, and multiple scenarios (AXI stability, sequential blocking assignment race, UVM objection deadlock).

### 6. Command Palette (`Ctrl+K` / `Cmd+K`) (`js/command-palette.js`)
- Keyboard-first command launcher with fuzzy search across roadmap tracks, protocol deep-dives, and quick waveform triggers.

### 7. Synthesized Web Audio Micro-Haptics (`js/audio.js`)
- Zero-dependency sound effects generated via Web Audio API (relay clicks, handshake chords, assertion error buzzes) with instant mute/unmute toggle.

---

## 💻 How to Run Locally

Because **VerifyWithJay** is crafted with modern, dependency-free vanilla web technologies (Tailwind CSS CDN, Web Audio API, Canvas 2D), no heavy npm builds are required to preview:

### Option 1: Direct File Preview
Simply double-click `index.html` to open it directly in Google Chrome, Microsoft Edge, Firefox, or Safari.

### Option 2: Python Local Server
Run in your terminal:
```bash
# In the project directory
python -m http.server 3000
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
VerifywithJay/
├── index.html                # Master single-page application structure
├── css/
│   └── style.css             # Precision semiconductor styles, scanlines & typography
├── js/
│   ├── app.js                 # Central application coordinator & modal manager
│   ├── audio.js               # Web Audio API micro-haptic sound synthesizer
│   ├── bug-hunter.js          # Interactive "Spot the Bug" reflex game
│   ├── canvas-bg.js           # Interactive VLSI floorplan & clock-tree canvas
│   ├── command-palette.js     # Ctrl+K keyboard command launcher
│   ├── deep-dives.js          # Technical protocol articles and production SV code
│   ├── roadmap-data.js        # 4-Stage syllabus, interview Q&As, and lab projects
│   └── waveform-visualizer.js # GTKWave/Verdi interactive waveform engine
├── scripts/
│   └── verify.py              # File verification script
└── README.md                  # Project documentation
```

---

## 👨‍💻 About Saggurthi Jayavanth

**Saggurthi Jayavanth** is an ASIC & SoC Design Verification Engineer specializing in high-throughput interconnect fabrics, cache-coherent memory subsystems, UVM VIP architecture, and open-source silicon verification.

- **Philosophy:** *"Verification is not about demonstrating that a design works under golden test vectors. It is about proving that no sequence of legal or illegal inputs can ever drive the system into an irrecoverable state."*
- **Connect:** [GitHub](https://github.com) &bull; [LinkedIn](https://linkedin.com) &bull; [YouTube](https://youtube.com)

---

&copy; VerifyWithJay by Saggurthi Jayavanth. All rights reserved.
