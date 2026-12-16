# Diorama Twins

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gonewiththesakura-creator/sakura-diorama-twins/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gonewiththesakura-creator/sakura-diorama-twins/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An original rotating 2.5D sunlit miniature spot-the-difference game built for [make.fun's Best Spot the Difference Game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) ([competition leaderboard](https://make.fun/c/best-spot-the-difference-game-20261216-0400)).

## Overview

Inspect twin **ORIGINAL** and **TWIN** 2.5D isometric architectural dioramas side by side across **16 miniature worlds** and **176 handcrafted differences** spanning four escalating sets (*Set I* through *Set IV*).

### Worlds & Sets (16 Worlds · 176 Differences)
- **Set I — Sunlit Harbors (4 worlds × 8 diffs = 32)**: *Coastal Windmill Pier*, *Kyoto Canal Bridge*, *Alpine Viaduct Station*, *Mediterranean Harbor Market*
- **Set II — Courtyards & Squares (4 worlds × 10 diffs = 40)**: *Sunken Courtyard Fountain*, *Rooftop Glass Conservatory*, *Clockwork Belltower Plaza*, *Venetian Book Quay*
- **Set III — Horizons & Citadels (4 worlds × 12 diffs = 48)**: *Desert Oasis Observatory*, *Autumn Pagoda Garden*, *Winter Mountain Chalet*, *Terracotta Cliff Monastery*
- **Set IV — Master Guild Ateliers (4 worlds × 14 diffs = 56)**: *Bamboo Watermill Hamlet*, *Starlight Lantern Wharf*, *Royal Botanical Pavilion*, *Skyship Drydock Atelier*

### Controls & Features
- **`[Q]` / `[E]` — Synchronized 4-Angle Isometric Turntable (`NE / SE / SW / NW`)**: Rotate both twin worlds 90° simultaneously with topological painter's depth sorting and transformed click hitboxes.
- **`[L]` — Day / Lantern Dusk Toggle**: Switch between sunlit daylight and twilight lantern glow with illuminated windows and warm water reflections.
- **`[Z]` or Right-Click Hold — `2.5×` Optical Loupe**: Inspect shingles, clock hands, shutters, and miniature props on both twins.
- **`[Space]` — Blink Compare Reticle**: Briefly alternate Original & Twin views inside your inspection reticle.
- **`[H]` — Golden Radar Hint (3 charges/world)**: Pulses concentric golden radar rings on an unfound difference.
- **`[G]` — World Archive**, **`[N]` / `[P]` — Next/Prev World**, **`[R]` — Restart**, **`[M]` — Web Audio SFX**.
- **Sandglass Pressure**: Below `25s`, the viewport frames pulse amber-crimson; wrong clicks incur a `-5s` penalty.
- **100% Offline Static Bundle**: Pure HTML5 Canvas, CSS, Web Audio API, and modular ES2022 JavaScript with zero external network requests.

## Running Locally

```bash
node serve.ts
```

Open `http://localhost:8080` in desktop Chrome or any modern browser.
