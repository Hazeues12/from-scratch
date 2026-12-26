# The full game

The browser build of From Scratch, in plain JavaScript with Three.js. Open `index.html` through any web server. There is nothing to compile.

- Every URL is relative, so it works from any folder.
- `sw.js` lists the files kept for offline play. A new file has to be added there and in `index.html`, and the cache name at the top goes up by one with each release.
- Progress is saved in the browser under `from-scratch-save-1` to `-3`. Older saves must keep loading.
- Three.js is MIT licensed (`vendor/three-LICENSE.txt`). The fonts are under the Open Font License (`fonts/LICENSE.txt`).

Never commit credentials or private saves.
