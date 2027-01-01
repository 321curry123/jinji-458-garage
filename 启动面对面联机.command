#!/bin/zsh
# Start the room service on the current Mac's private Wi-Fi interface only.
cd "${0:A:h}" || exit 1
for runtime in "$(command -v node)" /opt/homebrew/bin/node /usr/local/bin/node "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node" '/Applications/ChatGPT.app/Contents/Resources/node'; do
  if [[ -x "$runtime" ]] && "$runtime" -e 'process.exit(parseInt(process.versions.node)<22?1:0)' 2>/dev/null; then
    exec "$runtime" room/mac-host.mjs "$@"
  fi
done
print '需要 Node.js 22 或更高版本。请先安装后再启动。'
exit 1
