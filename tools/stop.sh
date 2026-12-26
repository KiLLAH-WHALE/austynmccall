#!/usr/bin/env bash
# Stop a tracked dev server by PID - never by command pattern, which can
# match the calling shell itself. Usage: tools/stop.sh <port> [worktree-dir]
set -euo pipefail
PORT="${1:?usage: stop.sh <port> [dir]}"
DIR="${2:-$(cd "$(dirname "$0")/.." && pwd)}"
PIDFILE="$DIR/.run/$PORT.pid"
if [ -f "$PIDFILE" ]; then
  PID=$(cat "$PIDFILE")
  if kill "$PID" 2>/dev/null; then
    echo "stopped port $PORT (pid $PID)"
  else
    echo "pid $PID for port $PORT not running"
  fi
  rm -f "$PIDFILE"
else
  echo "no pid file for port $PORT in $DIR/.run"
fi