FROM ubuntu:24.04

RUN apt-get update && apt-get install -y --no-install-recommends \
    verilator g++ make python3 nodejs ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY runner /app/runner

ENV VERILAB_PORT=8787
EXPOSE 8787
CMD ["node", "/app/runner/verilator-server.mjs"]
