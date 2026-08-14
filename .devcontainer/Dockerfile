FROM mcr.microsoft.com/devcontainers/javascript-node:1-20-bookworm

# Install additional useful packages
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
    && apt-get -y install --no-install-recommends git curl procps \
    && apt-get clean -y && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace

EXPOSE 3000 4000
