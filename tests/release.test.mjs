import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const at = p => new URL('../' + p, import.meta.url), read = p => fs.readFileSync(at(p), 'utf8'), site = read('index.html');

test('the Play buttons open the game', () => {
  const L = [...site.matchAll(/data-play href="([^"]+)"/g)].map(m => m[1]); assert.ok(L.length >= 3); assert.ok(L.every(x => x === 'game/')); assert.ok(fs.existsSync(at('game/index.html')));
});
test('every picture, file and link on the website exists', () => {
  for (const [, f] of site.matchAll(/(?:src|href)="((?!https?:|#)[^"]+)"/g)) assert.ok(fs.existsSync(at(f)), f);
  for (const [, id] of site.matchAll(/href="#(\w+)"/g)) assert.ok(site.includes(`id="${id}"`), id);
  for (const [, id] of read('site.js').matchAll(/^ {2}\["(\w+)"/gm)) assert.ok(fs.existsSync(at(`art/dish-${id}.webp`)), id);
  assert.ok(fs.existsSync(at('art/share.jpg')));
});
test('every file the game loads, or keeps for offline play, exists', () => {
  const html = read('game/index.html'), list = read('game/sw.js').match(/FILES = \[(.*?)\]/s)[1].match(/'[^']+'/g).map(x => x.slice(1, -1)).filter(x => x !== './');
  const used = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => m[1]); assert.ok(used.length > 30);
  for (const f of [...used, ...list]) assert.ok(fs.existsSync(at('game/' + f)), f);
  for (const f of used.filter(f => f.endsWith('.js'))) assert.ok(list.includes(f), f + ' is not kept for offline play');
});
