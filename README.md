# Code Companion — AI Code Review Tool

Paste JavaScript or Python code and get instant AI-powered bug detection,
quality scoring, and improvement suggestions — powered by Claude.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Add your Anthropic API key
cp .env.example .env.local
# Edit .env.local and add your key from https://console.anthropic.com

# 3. Run both servers together
npm run dev:all
```

Open http://localhost:8080

## Manual Start (two terminals)

```bash
# Terminal 1 — API server
npm run server

# Terminal 2 — Frontend
npm run dev
```

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Claude claude-sonnet-4-5 via Anthropic SDK
- Express.js local API proxy
