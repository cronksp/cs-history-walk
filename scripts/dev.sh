#!/usr/bin/env bash

# Interactive single-command developer runner
# Runs both backend API and Vite UI in parallel with formatted console logs

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"

echo "🎮 Starting CS:LEGENDS Interactive Development Environment..."
npm run dev:all
