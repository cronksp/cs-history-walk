#!/usr/bin/env bash

# CS:LEGENDS Stop Script
# Gracefully terminates running UI and API servers

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"

PID_FILE="$PROJECT_DIR/.logs/server.pids"

echo "🛑 Stopping CS:LEGENDS Services..."

if [ -f "$PID_FILE" ]; then
  while IFS= read -r pid; do
    if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
      echo "   Terminating PID $pid..."
      kill "$pid" 2>/dev/null || true
    fi
  done < "$PID_FILE"
  rm -f "$PID_FILE"
fi

# Cleanup any stray processes holding ports 3000 or 4000
for port in 3000 4000; do
  pids=$(lsof -ti :$port 2>/dev/null || true)
  if [ -n "$pids" ]; then
    echo "   Freeing port $port (PIDs: $pids)..."
    kill -9 $pids 2>/dev/null || true
  fi
done

echo "✅ All CS:LEGENDS API and UI services stopped."
