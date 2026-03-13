# CLAUDE.md

## Project Overview

Moonlander Retro — a retro Lunar Lander arcade game clone with a pixel art NES aesthetic. The player steers a lunar module down to the moon's surface, managing fuel and velocity to land safely on designated pads.

## Tech Stack

- **Phaser 3** (~3.90) — 2D game framework
- **Vite 6** — bundler & dev server
- **Vanilla JS** (no TypeScript)
- **No physics engine** — custom Euler integration in `src/systems/PhysicsSystem.js`
- **Programmatic pixel art** — all textures generated via Canvas 2D API at runtime (no external image assets)

## Commands

```bash
npm run dev      # Start dev server on port 8080
npm run build    # Production build → dist/
npm run preview  # Preview production build
```

## Project Structure

```
src/
├── main.js                    # Entry point
├── game/
│   ├── GameConfig.js          # Phaser config, scene list, StartGame()
│   ├── Constants.js           # All tunable numbers (gravity, thrust, thresholds)
│   └── scenes/                # Phaser scenes (Boot → Preloader → Title → Game+HUD → GameOver)
├── objects/                   # Game objects (Lander, Terrain, LandingPad, Explosion, Thruster)
├── systems/                   # Physics, Collision, LevelManager, ScoreManager
└── utils/                     # TextureGenerator, TerrainGenerator, PaletteColors
```

## Architecture Notes

- **Scene flow**: Boot → Preloader → Title → GameScene (+HUDScene overlay) → GameOver → (retry/next level)
- **HUDScene** runs in parallel with GameScene as a separate overlay. Communication is via `this.game.events` (global event emitter), emitting `'hud-update'`.
- **Viewport**: 480x320 with `pixelArt: true`, `roundPixels: true`, `Phaser.Scale.FIT`. World is 960x640 (scrollable, camera follows lander).
- **Terrain**: Generated via midpoint displacement algorithm in `TerrainGenerator.js`. 128 segments across 960px world width. Landing pad zones are flattened.
- **Collision**: Binary search terrain segments by X, interpolate Y, compare against 4 lander hull points. Landing succeeds if velocity and angle are within thresholds AND touching a pad.
- **Levels**: 10 difficulty tiers in `LevelManager.js`. Gravity increases, fuel decreases, pads get narrower, terrain gets rougher.
- **All constants** live in `src/game/Constants.js` — edit there to tune gameplay.

## Conventions

- Keep files small and focused — one class per file
- ES modules (`import`/`export`), no TypeScript
- Every file that uses `Phaser.Scene`, `Phaser.Math`, `Phaser.Input`, etc. must `import Phaser from 'phaser'`
- Vite configs are in `vite/` directory, referenced via `--config` flag in npm scripts
- Colors are defined as hex numbers (e.g. `0xfcfcfc`) in `PaletteColors.js`
- Tools/systems should never modify UI directly — emit events instead
- Prefer `const` over `let`, no `var`
- Use a MVP approach
- Use well known principles and patterns
- Create a plan.md file with the implementation plan before starting development
- Never add Co-Authored-By or any AI attribution to commit messages
- If you have worked for more than 6 minutes (based on your start time), wrap up and send what you have

## Important Programming Rules

- Minimize code, be DRY
  - Code is liability, logic is an opportunity for bugs
  - We should have as little code as necessary to solve the problem
  - Duplicated logic leads to drift and inconsistency which leads to tech debt, bugs and progress slowdown
  - Important for both source- and test-code
    - Examples:
      - Reusable functions, fixtures, types
      - Prefer table-driven/parameterized tests
      - Create consts and variables for strings/numbers when they are repeated
- Code should be clear and easily readable
- Don't prematurely build abstractions
- Use the right algorithms and datastructures for the problem
- Fix root causes (no band-aid solutions)
- Minimize external dependencies
- Be defensive
  - Examples:
    - Validation for arguments and parameters
    - Bounds and limits for sizes, parallelism etc
- Fail fast/early
- Return errors for user errors, use assertions for critical invariants and programmer errors
- Prefer pure code - easily testable
- Domain models should be free from infrastructure and dependencies
- Parse, dont validate. Prefer representations that prevent invalid states by design
- Be performant
  - Avoid unneeded work and allocations
  - Non-pessimize (don't write slow code for no reason)
  - Examples:
    - Minimize heap allocations (preallocate, reuse allocations, avoid closures, use stack, escape-analysis-friendly code)
    - CPU cache friendly datastructures, algorithms and layout
    - Minimize contention in parallel code
    - Batching operations
- Comments should explain _why_ something is done, never _what_ is being done
  - Avoid obvious comments, we only want comments that explain non-obvious reasoning
  - Should have comments: "magic numbers/strings" and non-obvious configuration values
- Strict linting and static analysis
  - Don't suppress lints or warnings without a very good reason
- Warnings should be treated as errors
  - Suppressions should be documented and well-reasoned

## Important Behavioral Rules

- In all interactions, be extremely concise
- Be direct and straightforward in all responses
- Avoid overly positive or enthusiastic language
- Challenge assumptions and point out potential issues or flaws
- Provide constructive criticism
- Verify assumptions before proceeding
