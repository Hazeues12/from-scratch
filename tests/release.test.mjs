import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const at = p => new URL('../' + p, import.meta.url), read = p => fs.readFileSync(at(p), 'utf8');

test('the full game is here and switched on', () => { assert.deepEqual(JSON.parse(read('game/release.json')), { ready: true, kind: 'full-3d-game' }); assert.match(read('index.html'), /href="\.\/game\/index\.html"/); });
test('every file the game loads, or keeps for offline play, exists', () => {
  const html = read('game/index.html'), list = read('game/sw.js').match(/FILES = \[(.*?)\]/s)[1].match(/'[^']+'/g).map(x => x.slice(1, -1)).filter(x => x !== './');
  const used = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => m[1]); assert.ok(used.length > 30); for (const f of [...used, ...list]) assert.ok(fs.existsSync(at('game/' + f)), f); for (const f of used.filter(f => f.endsWith('.js'))) assert.ok(list.includes(f), f + ' is not kept for offline play');
});
