FROM node:24-bookworm-slim

ARG TASK_VERSION=v3.45.4
ARG PNPM_VERSION=12.4.2
ENV TZ=Asia/Tokyo \
    NPM_CONFIG_PREFIX=/home/dev/.local \
    PATH=/home/dev/.local/bin:${PATH}

RUN apt-get update && apt-get install -y --no-install-recommends bash ca-certificates curl git gh ripgrep tar tzdata \
    && rm -rf /var/lib/apt/lists/* \
    && arch="$(dpkg --print-architecture)" \
    && case "$arch" in amd64|arm64) ;; *) exit 1 ;; esac \
    && curl -fsSL "https://github.com/go-task/task/releases/download/${TASK_VERSION}/task_linux_${arch}.tar.gz" | tar -xz -C /usr/local/bin task \
    && usermod -l dev -d /home/dev -m node \
    && groupmod -n dev node \
    && mkdir -p /workspace/pitch-training /home/dev/.local /home/dev/.config/gh /home/dev/.codex /home/dev/.claude \
    && chown -R dev:dev /workspace /home/dev

COPY --chown=dev:dev .devcontainer/.bashrc /home/dev/.bashrc
COPY scripts/gh-wrappers.bash /usr/local/share/gh-wrappers.bash
USER dev
WORKDIR /workspace/pitch-training
RUN npm install --global @openai/codex@latest pnpm@${PNPM_VERSION} \
    && curl -fsSL https://claude.ai/install.sh -o /tmp/install-claude.sh \
    && bash /tmp/install-claude.sh \
    && rm /tmp/install-claude.sh \
    && node --version && npm --version && pnpm --version && task --version && gh --version && codex --version && claude --version
