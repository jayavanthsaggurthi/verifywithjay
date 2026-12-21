FROM ubuntu:24.04

RUN apt-get update && apt-get install -y --no-install-recommends \
    verilator iverilog ghdl g++ make python3 nodejs ca-certificates \
    && rm -rf /var/lib/apt/lists/* \
    && useradd -m -u 10001 verilab

WORKDIR /app
COPY runner /app/runner
RUN chown -R verilab:verilab /app

USER verilab
ENV VERILAB_PORT=8787
ENV VERILAB_HOST=0.0.0.0
EXPOSE 8787
CMD ["node", "/app/runner/verilator-server.mjs"]
