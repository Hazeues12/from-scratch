// Playing with other people, without a server (online.js is the part that has one): pass the phone around, or send a short code.
// A code can come from anybody, so nothing in one is trusted. Everything is rebuilt piece by piece from things the game knows.
(() => {
const D = globalThis.DATA, E = globalThis.ENGINE, N = globalThis.TOWN, has = Object.hasOwn, HEAD = 'FS1-', MAX = 9000;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), obj = v => v && typeof v === 'object' && !Array.isArray(v), int = (v, a, b, d = a) => Number.isFinite(v) ? clamp(Math.round(v), a, b) : d, hex = (c, d) => /^#[0-9a-f]{6}$/i.test(c) ? c : d, word = (v, n, d) => E.text(typeof v === 'string' ? v.replace(/[<>"`]/g, '') : '', n) || d;
const sum = t => (N.hash('from scratch ' + t) >>> 0).toString(36);
const wrap = (kind, v) => { const b = new TextEncoder().encode(JSON.stringify(v)); let t = ''; for (const x of b) t += String.fromCharCode(x); t = kind + btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); return `${HEAD}${t}.${sum(t)}`; };
// finds a code anywhere in what was pasted: on its own, in a message, or at the end of a link
function unwrap(text) {
  if (typeof text !== 'string' || text.length > MAX * 2) return null; const m = text.replace(/\s+/g, ' ').match(/FS1-([crla])([A-Za-z0-9_-]{8,})\.([0-9a-z]{1,7})/); if (!m || m[2].length > MAX || sum(m[1] + m[2]) !== m[3]) return null;
  try { const b = Uint8Array.from(atob(m[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), v = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(b)); return obj(v) ? { kind: m[1], v } : null; } catch { return null; }
}
// ---------- a dish in a code: only foods every copy of the game has ----------
const plain = r => !!r && r.comps.length > 1 && r.comps.length < 10 && r.comps.every(c => has(D.ING, c.ing));
const dishOut = r => ({ n: r.name, v: r.vessel, c: r.comps.map(c => [c.ing, c.m]), ...(r.style ? { s: r.style } : {}), ...(r.look ? { l: r.look } : {}) });
function dishIn(d) {
  if (!obj(d) || !Array.isArray(d.c) || d.c.length < 2 || d.c.length > 9) return null; const seen = new Set(), comps = []; for (const x of d.c) { if (!Array.isArray(x) || typeof x[0] !== 'string' || !has(D.ING, x[0]) || !has(D.METHODS, String(x[1])) || seen.has(x[0])) return null; seen.add(x[0]); comps.push({ ing: x[0], m: x[1] }); }
  const r = E.fixLook({ id: 'friend', name: word(d.n, 32, 'A friend’s dish'), vessel: has(D.VESSELS, String(d.v)) ? d.v : 'plate', comps, own: true, ...(typeof d.s === 'string' ? { style: d.s } : {}), ...(obj(d.l) ? { look: d.l } : {}) }); r.price = E.analyse(r).fair; return r;
}
// ---------- the cook-off ----------
// Nothing from your own restaurant counts: no crew, no equipment, no practice. Only the plate.
const SAY = { light: ['I am careful with salt. Go easy.', 'Lightly salted, please.'], normal: ['Season it the way you would for yourself.', 'Regular salt.'], heavy: ['Do not be shy with the salt.', 'Heavy on the salt.'] };
const brief = seed => { const r = E.rng(seed >>> 0), salt = ['light', 'normal', 'heavy'][Math.floor(r() * 3)]; return { salt, look: Math.floor(r() * 1e6), line: SAY[salt][0], plain: SAY[salt][1] }; };
const PARTS = { recipe: 'The recipe', prep: 'Knife work', cook: 'Cooking', season: 'Seasoning', plate: 'Plating', time: 'Speed' }, MOST = { recipe: 200, prep: 150, cook: 300, season: 150, plate: 150, time: 50 };
function score(recipe, custom, made, salt) {
  const a = E.analyse(recipe, custom, E.touchTaste(made.touch || [])), left = made.used.length / recipe.comps.length, v = { recipe: a.quality * left, prep: made.prep, cook: made.cook, season: E.saltScore(made.salt, salt), plate: made.plate, time: clamp((made.patience ?? 1) * 125, 0, 100) };
  const parts = Object.fromEntries(Object.keys(MOST).map(k => [k, Math.round(clamp(Number.isFinite(v[k]) ? v[k] : 0, 0, 100) / 100 * MOST[k])])); return { parts, total: Object.values(parts).reduce((a, b) => a + b, 0) };
}
// more points first; if two are level, whoever cooked it better
const rank = L => [...L].map((p, k) => ({ ...p, k })).sort((a, b) => b.total - a.total || (b.parts?.cook || 0) - (a.parts?.cook || 0) || (b.parts?.plate || 0) - (a.parts?.plate || 0) || a.k - b.k);
const cleanNames = L => { const used = new Set(); return L.slice(0, 4).map((n, k) => { let v = word(n, 14, `Cook ${k + 1}`); while (used.has(v.toLowerCase())) v = `${v.slice(0, 12)} ${k + 1}`; used.add(v.toLowerCase()); return v; }); };
const challengeOut = (name, total, seed, r) => plain(r) ? wrap('c', { n: word(name, 14, 'A friend'), t: int(total, 0, 1000), q: seed >>> 0, d: dishOut(r) }) : null;
function challengeIn(v) { const recipe = dishIn(v.d); return recipe && Number.isFinite(v.t) && Number.isFinite(v.q) ? { kind: 'c', name: word(v.n, 14, 'A friend'), total: int(v.t, 0, 1000), seed: v.q >>> 0, recipe } : null; }

// ---------- a restaurant to visit ----------
const ROOM = ['wall', 'wall2', 'floorColor', 'sign', 'counter', 'uniform'], r2 = v => Math.round(v * 100) / 100, MANY = 60;
const decor = () => new Map(D.DECOR.map(d => [d.id, d]));
function placeData(s, menu) {
  const r = s.room; return { n: s.name, c: E.spot(s).city ? s.place.split('~')[0] === 'home' ? s.home : s.place.split('~')[0] : s.home, t: s.biz.type, z: s.biz.size, d: s.day, p: Math.round(s.rep), o: s.owned.filter(id => D.UPGRADES.some(u => u.id === id)), k: ROOM.map(k => r[k] || ''), x: [r.pattern, r.floor, r.music],
    i: r.items.slice(0, MANY).map(i => [i.type, r2(i.x), r2(i.y), r2(i.size || 1), i.turn || 0, i.color, ...(i.art ? [i.art] : [])]), ...(WALLS.of(r).length ? { w: WALLS.of(r).map(w => [w.kind, r2(w.x), r2(w.y), r2(w.x2), r2(w.y2), w.color]) } : {}), ...(s.biz.front?.side ? { f: s.biz.front.side } : {}), m: menu.map(dishOut) };
}
const placeOut = s => wrap('r', placeData(s, E.menuRecipes(s).filter(plain).slice(0, 6)));
function placeIn(v) {
  const L = decor(), home = has(D.CITIES, String(v.c)) ? v.c : 'newyork', base = E.newGame({ name: word(v.n, 28, 'A friend’s place'), cuisines: ['italian'], home, type: has(N.TYPES, String(v.t)) ? v.t : 'restaurant', seed: 7 }); if (!Array.isArray(v.i) || !Array.isArray(v.k)) return null;
  const items = []; for (const x of v.i.slice(0, MANY)) { if (!Array.isArray(x) || !L.has(x[0]) || ![x[1], x[2]].every(Number.isFinite)) continue; items.push({ type: x[0], x: clamp(x[1], -9, 9), y: clamp(x[2], -5, 5), size: Number.isFinite(x[3]) ? clamp(x[3], .45, 2.4) : 1, turn: int(x[4], 0, 23, 0), color: hex(x[5], L.get(x[0]).color), ...(x[6] ? { art: int(x[6], 0, 99, 0) } : {}) }); }
  ROOM.forEach((k, j) => base.room[k] = hex(v.k[j], base.room[k])); const x = Array.isArray(v.x) ? v.x : []; if (has(D.PATTERNS, String(x[0]))) base.room.pattern = x[0]; if (has(D.FLOORS, String(x[1]))) base.room.floor = x[1]; if (has(D.MUSIC, String(x[2]))) base.room.music = x[2]; base.room.items = items; base.room.walls = WALLS.of({ walls: (Array.isArray(v.w) ? v.w : []).slice(0, WALLS.MOST).map(w => Array.isArray(w) ? { kind: w[0], x: w[1], y: w[2], x2: w[3], y2: w[4], color: w[5] } : null) }); if (['left', 'wall'].includes(v.f)) base.biz.front.side = v.f;
  base.biz.size = int(v.z, 0, N.SIZES.length - 1, 0); base.biz.clean = 100; base.day = int(v.d, 1, 9999, 1); base.rep = int(v.p, 0, 100, 10); base.owned = [...new Set(Array.isArray(v.o) ? v.o : [])].filter(id => D.UPGRADES.some(u => u.id === id)); base.menu = []; base.recipes = (Array.isArray(v.m) ? v.m : []).slice(0, 6).map(dishIn).filter(Boolean).map((r, k) => ({ ...r, id: 'friend' + k })); base.menu = base.recipes.map(r => r.id); return { kind: 'r', state: base, name: base.name, day: base.day, city: D.CITIES[home].name, dishes: base.recipes };
}
const read = text => { const c = unwrap(text); if (!c) return null; try { return c.kind === 'c' ? challengeIn(c.v) : placeIn(c.v); } catch { return null; } };
// a good evening out, once a day, and you may take one recipe home
function visit(s) { if (s.me.friend === s.day) return false; s.me.friend = s.day; s.me.stress = clamp(s.me.stress - 6, 0, 100); return true; }
const sameDish = (a, b) => a.comps.length === b.comps.length && a.comps.every(c => b.comps.some(x => x.ing === c.ing && x.m === c.m));
function borrow(s, r, from, id) { if (!plain(r) || s.recipes.some(x => sameDish(x, r))) return null; const x = { ...r, comps: r.comps.map(c => ({ ...c })), id, own: true, from: word(from, 28, 'a friend'), price: E.analyse(r).fair }; s.recipes.push(x); return x; }
globalThis.FRIENDS = { wrap, unwrap, read, plain, dishOut, dishIn, brief, PARTS, MOST, score, rank, cleanNames, challengeOut, placeOut, placeData, placeIn, visit, borrow, HEAD };
})();
