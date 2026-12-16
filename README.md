# Diorama Twins

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gonewiththesakura-creator/sakura-diorama-twins/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gonewiththesakura-creator/sakura-diorama-twins/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An original sunlit 2.5D isometric miniature spot-the-difference game built for [make.fun's Best Spot the Difference Game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) ([competition leaderboard](https://make.fun/c/best-spot-the-difference-game-20261216-0400)).

## Overview

Inspect twin **ORIGINAL** and **TWIN** 2.5D sunlit isometric architectural dioramas side by side across **12 bespoke miniature worlds** and **84 handcrafted differences** spanning four escalating tiers (*Tier I* through *Tier IV*).

### Worlds & Tiers
- **Tier I — Coastal & Timber Surveyor (6 differences each)**
  1. *Coastal Windmill Pier*
  2. *Kyoto Canal Bridge*
  3. *Alpine Viaduct Station*
- **Tier II — Civic & Courtyard Cartographer (7 differences each)**
  4. *Sunken Courtyard Fountain*
  5. *Rooftop Glass Conservatory*
  6. *Clockwork Belltower Plaza*
- **Tier III — Sunlit Horizon Inspector (7 differences each)**
  7. *Mediterranean Harbor Market*
  8. *Desert Oasis Observatory*
  9. *Autumn Pagoda Garden*
- **Tier IV — Master Guild Architect (8 differences each)**
  10. *Venetian Book Quay*
  11. *Winter Mountain Chalet*
  12. *Skyship Drydock Atelier*

### Controls & Features
- **Click Either Panel**: Stamp synchronized inked emerald-gold numbered rings on both panels simultaneously, with celebratory sparkles and floating streak popups.
- **`[Z]` or Right-Click Hold — `2.2x` Magnifying Loupe**: Inspect miniature shingles, clock hands, lanterns, rigging, and masonry through a synchronized dual-panel optical lens.
- **`[H]` — Golden Radar Hint (3 charges/world)**: Pulses a soft golden radar ring over an unfound difference on both canvases.
- **`[G]` — World Gallery**: Jump between all 12 diorama worlds and track completion stars and best scores.
- **`[N]` / `[P]` — Next / Previous World**, **`[R]` — Restart**, **`[M]` — Toggle Web Audio SFX**.
- **Sandglass Pressure**: Below `25s`, the frame glows warm amber-crimson; wrong clicks cost `-5s` and trigger a brief crimson tremor.
- **100% Offline Static Bundle**: Pure HTML5 Canvas, CSS, Web Audio API, and modular ES2022 JavaScript with zero external network requests.

## Running Locally

```bash
node serve.ts
```

Open `http://localhost:8080` in desktop Chrome or any modern browser.
