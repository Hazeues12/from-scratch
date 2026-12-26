# From Scratch

An original restaurant and cooking management game, designed for browser play on phones, desktops and tablets.

**Website:** https://hazeues12.github.io/from-scratch/

This repository currently contains a **website and independent playable kitchen preview**, not Claude's full Three.js production game. The preview plays short restaurant shifts with ingredient choices, cooking methods, sales, tips, regulars, costs, rent and device-local progress. It does not contain the full 3D simulation.

## Website deployment
The GitHub Pages publish directory is the repository root. All site files are static, require no secrets or build tooling, and use relative paths. Source is contained in the root. Open `index.html` using a local static web server. Test the engine with `node --test tests/*.test.mjs`.

## Integrate the full game
1. Place the **tested** browser export in `game/`, including `game/index.html` and its assets, using relative URLs.
2. Test loading, saves, performance, touch controls and actual gameplay.
3. Set `game/release.json` to `{"ready":true,"kind":"full-3d-game"}`. The launcher only activates the full game when its release manifest is enabled and entry point returns HTML.
4. Commit and deploy through GitHub Pages. Keep the website and preview intact unless intentionally changing them.

The prop study is from From Scratch's own project asset development, not gameplay footage. No full game source, private production files, keys, saves, or credentials have been included.
