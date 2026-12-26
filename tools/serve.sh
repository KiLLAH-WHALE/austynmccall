#!/usr/bin/env bash
# Start a dev server for a worktree on a port, tracking its PID in .run/.
# Usage: tools/serve.sh <port> [worktree-dir]
set -euo pipefail
PORT="${1:?usage: serve.sh <port> [dir]}"
DIR="${2:-$(cd "$(dirname "$0")/.." && pwd)}"
mkdir -p "$DIR/.run"
if [ -f "$DIR/.run/$PORT.pid" ] && kill -0 "$(cat "$DIR/.run/$PORT.pid")" 2>/dev/null; then
  echo "port $PORT already serving (pid $(cat "$DIR/.run/$PORT.pid"))"
  exit 0
fi
nohup python3 "$DIR/dev-server.py" "$PORT" >"$DIR/.run/$PORT.log" 2>&1 &
echo $! > "$DIR/.run/$PORT.pid"
echo "serving $DIR on port $PORT (pid $!)"