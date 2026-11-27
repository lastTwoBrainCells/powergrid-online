# ⚡ Power Grid Online

A digital adaptation of the award-winning [Power Grid](https://boardgamegeek.com/boardgame/2651/power-grid) board game by Friedhelm Frieze. Play with friends in real-time, right from your browser.

## About the Game

Power Grid is a strategy board game where 2–6 players compete to supply the most cities with power. Buy power plants at auction, purchase resources to fuel them, and expand your network across the map. The player who powers the most cities at the end of the game wins.

### Game Phases (each round)

1. **Determine Turn Order** — based on cities connected
2. **Auction Power Plants** — bid against other players
3. **Buy Resources** — coal, oil, garbage, uranium from the market
4. **Build Cities** — expand your network across the map
5. **Power Cities** — fuel your plants and earn Elektro

## Status

🚧 **Under active development** — building incrementally, one feature at a time.

- [x] Project foundation
- [ ] Create and join game lobby
- [ ] Waiting room with real-time player join
- [ ] Game engine — full Power Grid rules
- [ ] Interactive map, player dashboard, resource market

## Tech Stack

TypeScript monorepo — React frontend, NestJS backend, Socket.io for real-time multiplayer.

## Getting Started

```bash
npm install --legacy-peer-deps
npm run build -w shared
npm run dev          # coming soon
```

Requires Node.js >= 26.