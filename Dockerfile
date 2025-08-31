FROM alpine:latest

# Installera grundläggande paket (Alpine har ofta nyare versioner)
RUN apk add --no-cache \
    neovim \
    nodejs \
    npm \
    git \
    curl \
    wget \
    ripgrep \
    fd \
    fzf \
    tree \
    htop \
    build-base

# Installera globala Node.js verktyg
RUN npm install -g \
    typescript \
    tsx \
    eslint \
    prettier \
    typescript-language-server

# Konfigurera git
RUN git config --global user.name "Dev User" && \
    git config --global user.email "dev@alpine.local" && \
    git config --global init.defaultBranch main

WORKDIR /workspace

EXPOSE 3000 8000 5000
