FROM ubuntu:24.04

RUN apt-get update && apt-get install -y --no-install-recommends \
    verilator iverilog ghdl g++ make python3 nodejs ca-certificates \
    && rm -rf /var/lib/apt/lists/* \
    && useradd -m -u 10001 verilab

WORKDIR /app
COPY . /app/runner
RUN chown -R verilab:verilab /app

USER verilab
ENV PORT=8787
ENV VERILAB_HOST=0.0.0.0
ENV UVM_HOME=/app/runner/uvm12_pkg
EXPOSE 8787

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||8787)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "/app/runner/verilator-server.mjs"]
