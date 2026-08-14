#!/usr/bin/env bash

# CS:LEGENDS Start Script
# Starts both Backend API (Port 4000) and Vite UI (Port 3000) in background

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"

mkdir -p "$PROJECT_DIR/.logs"
PID_FILE="$PROJECT_DIR/.logs/server.pids"

# Check if already running
if [ -f "$PID_FILE" ]; then
  echo "⚠️  Services may already be running. Running stop.sh first..."
  bash "$PROJECT_DIR/scripts/stop.sh"
fi

echo "🚀 [1/2] Starting CS:LEGENDS Backend API on port 4000..."
node server/index.js > "$PROJECT_DIR/.logs/api.log" 2>&1 &
API_PID=$!

echo "🚀 [2/2] Starting CS:LEGENDS Frontend UI on port 3000..."
npx vite --port 3000 --host > "$PROJECT_DIR/.logs/ui.log" 2>&1 &
UI_PID=$!

echo "$API_PID" > "$PID_FILE"
echo "$UI_PID" >> "$PID_FILE"

sleep 1

echo "=========================================================="
echo "✅ CS:LEGENDS Services Started Successfully!"
echo "   🌐 Frontend UI:  http://localhost:3000"
echo "   🔌 Backend API:  http://localhost:4000/api/exhibits"
echo "   📜 Logs:         tail -f .logs/ui.log .logs/api.log"
echo "   🛑 To Stop:      npm run stop:all (or bash scripts/stop.sh)"
echo "=========================================================="
