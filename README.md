# Diorama Twins

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gonewiththesakura-creator/sakura-diorama-twins/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gonewiththesakura-creator/sakura-diorama-twins/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An original rotating 2.5D sunlit miniature spot-the-difference game built for [make.fun's Best Spot the Difference Game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) ([competition leaderboard](https://make.fun/c/best-spot-the-difference-game-20261216-0400)).

## Overview

Inspect twin **MASTER** and **TWIN** 2.5D isometric architectural dioramas side by side with a live right-side **Inspector Marking Sheet** on a sunlit drafting-mat workshop tabletop across **24 rotating miniature worlds**, **264 verified differences**, **6 themed sets**, **72 mastery stars**, and **3 play modes** (`Campaign`, `60s Blitz`, and `Zen`). Shingled roof courses, dormers, half-timber facades, 4-pane shuttered windows, arched doors, cobblestone plazas, market stalls, villagers, benches, flowering hedges, canal ducks, festive bunting, and chimney smoke bring every walnut-tray diorama to life identically across both twins.

### Worlds & Sets (24 Worlds · 264 Differences · 72 Stars)
- **Set I — Sunlit Harbors (4 × 8 = 32)**: *Coastal Windmill Pier*, *Kyoto Canal Bridge*, *Alpine Viaduct Station*, *Mediterranean Harbor Market*
- **Set II — Civic Courtyards (4 × 10 = 40)**: *Sunken Courtyard Fountain*, *Rooftop Glass Conservatory*, *Clockwork Belltower Plaza*, *Venetian Book Quay*
- **Set III — Horizons & Sanctuaries (4 × 10 = 40)**: *Desert Oasis Observatory*, *Autumn Pagoda Garden*, *Winter Mountain Chalet*, *Terracotta Cliff Monastery*
- **Set IV — Artisan Hamlets (4 × 12 = 48)**: *Bamboo Watermill Hamlet*, *Starlight Lantern Wharf*, *Royal Botanical Pavilion*, *Timber Shipyard Cove*
- **Set V — High Citadels (4 × 12 = 48)**: *Saffron Spice Bazaar*, *Canal Lock Apothecary*, *Glacier Cableway Lodge*, *Moonlit Lantern Citadel*
- **Set VI — Master Guild Ateliers (4 × 14 = 56)**: *Clockmaker Grand Arcade*, *Floating Lotus Shrine*, *Emerald Railway Terminus*, *Skyship Drydock Atelier*

### Controls & Scoring
- **`[Q]` / `[E]` — Synchronized 4-Angle Isometric Turntable (`NE / SE / SW / NW`)**: Rotate both twin worlds 90° simultaneously with topological painter's depth sorting, transformed hitboxes, and a live `↻ N round back` turnaround cue.
- **`FIRST 10: +100 · PAST 10: ×2` Escalation**: Finds #11+ activate **PAST 10 ×2** double-point scoring across Set IV–VI boards.
- **`[L]` — Day / Lantern Dusk Toggle**: Switch between the sunlit cutting-mat workbench and a starry indigo dusk studio with glowing windows and warm water reflections.
- **`[Z]` or Right-Click Hold — `2.5×` Optical Loupe**, **`[Space]` — Blink Compare**, **`[H]` — Golden Radar Hint**, **`[G]` — 24-World Archive & Mode Select**, **`[M]` — Web Audio SFX**.
- **100% Offline Static Bundle**: Pure HTML5 Canvas, CSS, Web Audio API, and modular ES2022 JavaScript with zero external network requests.

## Running Locally

```bash
node serve.ts
```

Open `http://localhost:8080` in desktop Chrome or any modern browser.
