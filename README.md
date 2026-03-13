# Moonlander Retro

A retro Lunar Lander arcade game inspired by the 1979 Atari classic, built with Phaser 3 and a pixel art NES aesthetic. All graphics are generated programmatically — no external assets required.

## Play

```bash
npm install
npm run dev
```

Opens at http://localhost:8080

## Controls

| Key | Action |
|-----|--------|
| Up / W | Thrust |
| Left / Right / A / D | Rotate |
| Enter / Space | Start / Continue |

## How to Play

Guide your lunar module to a safe landing on the yellow landing pads. Watch your instruments:

- **VEL** — vertical speed (green = safe, red = too fast)
- **H-V** — horizontal speed
- **FUEL** — remaining fuel (no fuel = no thrust)
- **ANGLE** — tilt from vertical (must be within 15 degrees to land)

Landing pads show a score multiplier (x2, x3, etc.) — smaller pads are worth more points. Your score is base points times the pad multiplier, plus a fuel bonus for remaining fuel.

Each level gets harder: stronger gravity, less fuel, narrower pads, and rougher terrain.

## Build

```bash
npm run build    # Production build → dist/
npm run preview  # Preview the build
```

## Tech Stack

- [Phaser 3](https://phaser.io/) — 2D game framework
- [Vite 6](https://vite.dev/) — bundler & dev server
- Vanilla JavaScript
- Programmatic pixel art via Canvas 2D API
