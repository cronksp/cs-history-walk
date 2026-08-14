# CS:LEGENDS — The Interactive Counter-Strike Walk of Fame & 3D Museum

An interactive, fluid 3D web experience celebrating the storied competitive history of Counter-Strike (from 1.6 to CS:GO and CS2). Walk down the Hollywood Walk of Fame for CS legends, explore spatial exhibition wings, inspect iconic tournament moments, and dive into rosters, stats, and legendary commentary.

## 🌟 Key Features
- **3D Walk of Fame**: First/third-person exploration with embedded brass star plaques for legendary players and iconic moments.
- **Era Wings**: Distinct museum halls across Counter-Strike eras (1999–2024+).
- **Interactive Deep Dive**: High-res tournament clips, HLTV stats, 5-man rosters, caster commentary transcripts, and 3D weapon/trophy inspectors.
- **Dynamic Cinematic Timeline**: Seamless GSAP camera flight across eras and exhibits.

## 🛠️ Tech Stack
- **Frontend**: React + Vite + TypeScript
- **3D Engine**: Three.js / React Three Fiber (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`)
- **Backend API**: Express + Node.js (Port 4000)
- **Database**: Embedded JSON Database (`server/db.json`)
- **Dev Environments**: VS Code Dev Containers (`.devcontainer/devcontainer.json`) & Docker
- **Styling & Motion**: Tailwind CSS + Lucide Icons + GSAP

## 🚀 Quick Start & Scripts

### 1. Interactive Development (API + UI)
```bash
npm run dev:all
# or
bash scripts/dev.sh
```

### 2. Background Start & Stop
```bash
# Start both services in background:
npm run start:all   # (or bash scripts/start.sh)

# Stop all background services:
npm run stop:all    # (or bash scripts/stop.sh)
```

- **Frontend UI**: [http://localhost:3000](http://localhost:3000)
- **Backend REST API**: [http://localhost:4000/api/exhibits](http://localhost:4000/api/exhibits)

## 🐳 Dev Container Support
This repository includes a full `.devcontainer` configuration. In VS Code, open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and select:
`> Dev Containers: Reopen in Container`

Ports `3000` (UI) and `4000` (API) are automatically forwarded.

