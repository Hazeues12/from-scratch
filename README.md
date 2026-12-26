# From Scratch

An original restaurant and cooking management game, designed for browser play on phones, desktops and tablets.

**Website:** https://hazeues12.github.io/from-scratch/

This repository holds the website, a small kitchen preview on the home page, and the full 3D game in `game/`. The game runs entirely in the browser with no server, account or outside requests, saves on the device, and keeps working offline after the first visit. The preview is separate and keeps its own progress.

## Website deployment
The GitHub Pages publish directory is the repository root. All site files are static, require no secrets or build tooling, and use relative paths. Source is contained in the root. Open `index.html` using a local static web server. Test the engine with `node --test tests/*.test.mjs`.

## Update the full game
1. Place the **tested** browser export in `game/`, including `game/index.html` and its assets, using relative URLs.
2. Test loading, saves, performance, touch controls and actual gameplay.
3. Set `game/release.json` to `{"ready":true,"kind":"full-3d-game"}`. The page's play buttons link straight to the game.
4. Commit and deploy through GitHub Pages. Keep the website and preview intact unless intentionally changing them.

The prop study is from From Scratch's own project asset development, not gameplay footage. No keys, saves, or credentials are included.
