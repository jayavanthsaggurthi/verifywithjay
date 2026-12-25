# VerifyWithJay VeriLab Runner — Full Verilog, SystemVerilog, UVM 1.2 & SVUnit Toolchain
FROM ubuntu:24.04 AS builder

ENV DEBIAN_FRONTEND=noninteractive

# 1. Build dependencies for compiling Verilator v5.x from source & fetching HDL libraries
RUN apt-get update && apt-get install -y --no-install-recommends \
    g++ \
    make \
    cmake \
    autoconf \
    automake \
    flex \
    bison \
    libfl-dev \
    zlib1g-dev \
    python3 \
    perl \
    help2man \
    git \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# 2. Build & install latest stable Verilator v5.x from official source (--binary, --timing, --trace, C++20)
WORKDIR /tmp/build
RUN git clone --depth 1 --branch stable https://github.com/verilator/verilator.git \
    && cd verilator \
    && autoconf \
    && ./configure --prefix=/usr/local \
    && make -j"$(nproc)" \
    && make install \
    && strip /usr/local/bin/verilator_bin* || true \
    && rm -rf /tmp/build

# 3. Pre-install HDL & Verification Libraries into /opt/eda_libs/
RUN mkdir -p /opt/eda_libs \
    && git clone --depth 1 https://github.com/chipsalliance/uvm-verilator.git /opt/eda_libs/uvm \
    && git clone --depth 1 https://github.com/svunit/svunit.git /opt/eda_libs/svunit \
    && rm -rf /opt/eda_libs/uvm/.git /opt/eda_libs/svunit/.git

# ─────────────────────────────────────────────────────────────────────────────
# Final Runtime Stage
# ─────────────────────────────────────────────────────────────────────────────
FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

# Install Icarus Verilog, GHDL, Node.js, and C++20/build toolchain required by Verilator at runtime
RUN apt-get update && apt-get install -y --no-install-recommends \
    iverilog \
    ghdl \
    z3 \
    ccache \
    g++ \
    make \
    cmake \
    autoconf \
    flex \
    bison \
    libfl-dev \
    libfl2 \
    zlib1g-dev \
    python3 \
    git \
    nodejs \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/* \
    && useradd -m -u 10001 verilab

# Copy compiled Verilator v5.x and pre-installed verification libraries
COPY --from=builder /usr/local /usr/local
COPY --from=builder /opt/eda_libs /opt/eda_libs

ENV EDA_LIBS_DIR=/opt/eda_libs
ENV UVM_HOME=/opt/eda_libs/uvm
ENV SVUNIT_HOME=/opt/eda_libs/svunit
ENV SVUNIT_INSTALL=/opt/eda_libs/svunit
ENV VERILATOR_ROOT=/usr/local/share/verilator
ENV CCACHE_DIR=/opt/eda_libs/.ccache
ENV CCACHE_MAXSIZE=400M
ENV CCACHE_NOHASHDIR=1
ENV CCACHE_SLOPPINESS=time_macros,include_file_mtime,include_file_ctime
ENV CC="ccache gcc"
ENV CXX="ccache g++"
ENV PATH="/usr/local/bin:${PATH}"
ENV PORT=8787
ENV VERILAB_HOST=0.0.0.0

WORKDIR /app
COPY . /app/runner

RUN mkdir -p /opt/eda_libs/.ccache \
    && sed -i 's/\r$//' /app/runner/test_toolchains.sh \
    && chmod +x /app/runner/test_toolchains.sh \
    && chown -R verilab:verilab /app /opt/eda_libs

USER verilab

# Verify Verilog (iverilog), SystemVerilog (verilator), and UVM 1.2 (verilator + /opt/eda_libs/uvm)
RUN /app/runner/test_toolchains.sh

EXPOSE 8787

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||8787)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "/app/runner/verilator-server.mjs"]
