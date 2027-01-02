// What a plate tastes like, from the first smell to the finish: worked out from what is in it and how each part was cooked.
// Two dishes with one different ingredient taste different here, because they would.
(() => {
const D = DATA, { AROMA, TYPE, FEEL, FOOD } = FLAVORDATA, { POUR, GLASS, SHELF, PLACE } = LOREDATA;
const low = s => s[0].toLowerCase() + s.slice(1), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), list = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0] || '', has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), five = v => Math.round(v / 5) * 5;
// an ingredient somebody invented still has a type, a smell and a number on the back of the jar
const KIND = { meat: ['redmeat', 25, 0, 14, 0, 'beef', 'tender'], sea: ['whitefish', 22, 0, 4, 0, 'fish', 'flaky'], egg: ['egg', 13, 1, 11, 0, 'egg', 'creamy'], dairy: ['freshcheese', 14, 4, 20, 0, 'milk', 'creamy'], starch: ['grain', 5, 28, 1, 2, 'grain', 'fluffy'], legume: ['bean', 9, 21, 2, 7, 'bean', 'creamy'], veg: ['fruitveg', 1, 7, 0, 2, 'grass', 'crisp'], fruit: ['tropical', 1, 14, 0, 2, 'tropic', 'juicy'], nut: ['nut', 17, 20, 50, 8, 'nut', 'crunchy'], sauce: ['saltsauce', 3, 10, 6, 1, 'soy', 'saucy'], spice: ['blend', 12, 50, 12, 25, 'pepper', 'dusty'], sweet: ['confection', 3, 70, 8, 1, 'caramel', 'soft'] };
const SHARP = ['', 'honey', 'lemon', 'bitter', 'mushroom', 'chile', 'butter'], KCAL = { redwine: 85, whitewine: 82, sake: 134, mirin: 240, vanilla: 288, vinegar: 18, ricevinegar: 18, applecidervinegar: 21, cocoapowder: 230, nutmeg: 525 };
function food(i) {
  let f = has(FOOD, i.id) && FOOD[i.id]; if (!f) { const k = KIND[i.kind] || KIND.veg, top = (i.taste || []).map((v, n) => [v, n]).filter(x => SHARP[x[1]] && x[0] >= 1).sort((a, b) => b[0] - a[0])[0]; f = { type: k[0], p: k[1], c: k[2], f: k[3], b: k[4], aroma: [...new Set([top ? SHARP[top[1]] : k[5], k[5]])], feel: k[6] }; }
  return { ...f, id: i.id, kcal: KCAL[i.id] ?? Math.round(4 * f.p + 4 * Math.max(0, f.c - f.b) + 2 * f.b + 9 * f.f), T: TYPE[f.type] };
}
// ---------- one ingredient ----------
const AXES = ['salt', 'sweetness', 'sourness', 'bitterness', 'savoriness', 'heat', 'richness'], WORDS = ['salty', 'sweet', 'sour', 'bitter', 'savory', 'hot', 'rich'];
const LOUD = { herb: 1.5, pickle: 1.5, saltsauce: 1.5, chilisauce: 1.6, currypaste: 1.7, blend: 1.6, warmspice: 1.6, earthspice: 1.5, hotspice: 1.5, peppery: 1.3, dryherb: 1.4, aromatic: 1.5, citrus: 1.5, cured: 1.4, driedsea: 1.5, hardcheese: 1.4, perfume: 1.7, chocolate: 1.5, allium: 1.2, mushroom: 1.2, game: 1.3, stock: 1.1, oil: .7, rice: .55, noodle: .6, porridge: .6, grain: .8, bread: .8, flatbread: .8, sugar: .8, root: .7, milk: .7, greens: .8 };
// heat changes smells as much as it changes color
const COOK = { G: [['char', .55], ['smoke', .3]], P: [['toast', .32]], D: [['toast', .45]], B: [['caramel', .3], ['toast', .2]], S: [], T: [], R: [] }, LIGHT = new Set(['herb', 'citrus', 'greens', 'berry', 'melon', 'perfume']), SOFTER = { crunchy: 'tender', crisp: 'tender', leafy: 'silky', firm: 'tender', chewy: 'tender', popping: 'soft', juicy: 'soft' };
function feelOf(f, m) { if (m === 'D') return ['saucy', 'silky'].includes(f.feel) ? f.feel : ['creamy', 'fluffy', 'soft', 'melting'].includes(f.feel) ? 'crisp' : 'crunchy'; if ((m === 'G' || m === 'B' || m === 'P') && ['bread', 'flatbread', 'pastry', 'cookie'].includes(f.type)) return 'crisp'; if (m === 'S' || m === 'T') return ['shellfish', 'squid', 'whitefish', 'noodle', 'rice', 'nut'].includes(f.type) ? f.feel : SOFTER[f.feel] || f.feel; return f.feel; }
const OILED = new Set(['sauce', 'spice', 'sweet', 'nut']);
// ---------- a whole dish ----------
const memo = new WeakMap();
function parts(r, custom) { return r.comps.map(c => { const i = has(D.ING, c.ing) ? D.ING[c.ing] : custom && has(custom, c.ing) ? custom[c.ing] : null; return i && { i, m: c.m, f: food(i) }; }).filter(Boolean); }
function dish(r, custom) {
  const key = r.comps.map(c => c.ing + c.m).join(), was = memo.get(r); if (was && was.key === key && was.custom === custom) return was.out;
  const P = parts(r, custom), out = { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, g: 0, smell: [], first: null, middle: null, last: null, feels: [], parts: P }; if (!P.length) return out;
  const all = P.reduce((a, x) => a + x.f.T.g, 0), size = all > 560 ? 560 / all : 1, A = {}, cooked = {}, lead = [...P].filter(x => ['meat', 'sea', 'egg', 'legume'].includes(x.i.kind)).sort((a, b) => b.f.T.g - a.f.T.g)[0];
  for (const x of P) {
    x.g = x.f.T.g * size; const q = x.g / 100, oil = OILED.has(x.i.kind) ? 0 : x.m === 'D' ? 8 * q : x.m === 'P' ? 3.5 * q : 0; out.g += x.g; out.kcal += x.f.kcal * q + oil * 9; out.protein += x.f.p * q; out.carbs += x.f.c * q; out.fat += x.f.f * q + oil; out.fiber += x.f.b * q;
    const loud = LOUD[x.f.type] || 1, fade = x.m !== 'R' && LIGHT.has(x.f.type) ? .55 : 1; x.feel = feelOf(x.f, x.m); x.smell = {}; const big = clamp(Math.sqrt(x.g / 60), .75, 1.35) * (x === lead ? 1.25 : 1), smells = x.m === 'R' ? x.f.aroma.filter(a => !['caramel', 'toast'].includes(a) || x.f.type !== 'allium') : x.f.aroma;
    smells.forEach((a, k) => { const w = (loud > 1 ? loud : loud * big) * [1, .6, .4][k] * (x.m !== 'R' && AROMA[a].at === 0 ? .75 : 1) * fade; x.smell[a] = (x.smell[a] || 0) + w; }); if (!OILED.has(x.i.kind)) for (const [a, w] of COOK[x.m] || []) { const more = Math.max(0, w - (cooked[a] || 0)); cooked[a] = Math.max(cooked[a] || 0, w); x.smell[a] = (x.smell[a] || 0) + more; } for (const a in x.smell) A[a] = (A[a] || 0) + x.smell[a];
  }
  out.smell = Object.entries(A).map(([id, w]) => ({ ...AROMA[id], w })).sort((a, b) => b.w - a.w || (a.id < b.id ? -1 : 1)); const at = n => out.smell.filter(a => a.at === n);
  out.first = at(0)[0] || at(1)[1] || at(2)[1] || out.smell[0]; out.middle = at(1).find(a => a !== out.first) || at(2)[1] || at(0)[1] || out.smell[0]; out.last = at(2)[0] || at(1).find(a => a !== out.first && a !== out.middle) || at(0).find(a => a !== out.first && a !== out.middle) || out.smell.at(-1); out.second = out.smell.find(a => ![out.first, out.middle, out.last].includes(a));
  const F = {}; P.forEach(x => { F[x.feel] = (F[x.feel] || 0) + Math.sqrt(x.g); }); out.feels = Object.entries(F).filter(x => !['dusty', 'saucy', 'grainy'].includes(x[0])).sort((a, b) => b[1] - a[1]).map(x => x[0]); if (!out.feels.length) out.feels = [Object.keys(F)[0]];
  const loud = out.feels.find(f => ['crunchy', 'crisp', 'flaky'].includes(f)); out.bite = loud && loud !== out.feels[0] ? [out.feels[0], loud] : out.feels.slice(0, 2);
  for (const k of ['protein', 'carbs', 'fat', 'fiber']) out[k] = Math.round(out[k]); out.kcal = five(out.kcal); out.g = Math.round(out.g); memo.set(r, { key, custom, out }); return out;
}
// the whole story in two sentences
function tale(r, custom) { const d = dish(r, custom); if (!d.first) return ''; const s = d.second, a = d.middle === d.first ? '' : `, then ${d.middle.name}`, end = d.last === d.middle || d.last === d.first ? '' : `, and ${d.last.name} at the end`; return `First ${d.first.name}${a}${end}.${s ? ` Underneath, ${s.name}.` : ''} ${list(d.bite.map((b, k) => k ? FEEL[b] : FEEL[b][0].toUpperCase() + FEEL[b].slice(1)))} to bite.`; }
const built = (r, custom) => { const P = dish(r, custom).parts, L = [...P].sort((a, b) => b.g - a.g).slice(0, 2).map(x => low(x.i.name)); return L.length ? `Built on ${list(L)}.` : ''; };
// light, filling or creamy: things guests can ask for, and now it is true when a dish says so
function traits(r, custom, t) { const d = dish(r, custom), out = []; if (!d.g) return out; if (d.kcal <= 460 && d.fat <= 18) out.push('light'); if (d.kcal >= 820 || d.protein >= 52) out.push('filling'); const soft = d.parts.filter(x => ['creamy', 'silky', 'melting'].includes(x.feel)); if (t[6] >= 1.5 && (soft.length >= 2 || soft.some(x => ['cream', 'cultured', 'creamsauce', 'creamsweet', 'freshcheese', 'meltcheese'].includes(x.f.type)))) out.push('creamy'); return out; }
// how filling, in words a guest would use
const size = d => d.kcal < 330 ? 'A snack' : d.kcal <= 460 ? 'A light plate' : d.kcal < 820 ? 'A proper meal' : 'You will want to sit down after';

// ---------- what every part is there for ----------
const WORTH = [1, 1, 1.25, .8, 1, 1.3, .9];
function roles(r, custom) {
  const d = dish(r, custom), P = d.parts, sum = AXES.map((_, k) => P.reduce((a, x) => a + (x.i.taste[k] || 0), 0)), star = [...P].filter(x => ['meat', 'sea', 'egg', 'legume'].includes(x.i.kind)).sort((a, b) => b.g - a.g)[0] || [...P].sort((a, b) => b.g - a.g)[0], base = P.filter(x => x !== star && x.i.kind === 'starch').sort((a, b) => b.g - a.g)[0], loud = P.filter(x => ['crunchy', 'crisp'].includes(x.feel) && !['allium', 'herb'].includes(x.f.type)), plain = new Set(['herb', 'allium', 'rice', 'greens', 'stock', 'aromatic', 'dryherb', 'warmspice', 'creamsweet']), fatty = sum[6] >= 4, hot = sum[5] >= 2;
  return P.map(x => {
    const bits = [], share = sum.map((s, k) => s > (k === 3 ? 2.4 : 1.7) ? (x.i.taste[k] || 0) / s * WORTH[k] : 0), k = share.indexOf(Math.max(...share)), q = sum[k] ? (x.i.taste[k] || 0) / sum[k] : 0;
    if (x === star) bits.push(x.f.T.job); else if (x === base) bits.push(x.f.T.job); else if (share[k] > 0 && q >= .3 && x.i.kind !== 'starch' && !plain.has(x.f.type)) { const noun = AXES[k]; bits.push(`${q > .85 ? `All of the ${noun} here` : q > .6 ? `Most of the ${noun}` : q > .42 ? `About half of the ${noun}` : `Part of the ${noun}`}${k === 2 && fatty ? ', which keeps the rich parts from sitting heavy' : k === 6 && hot ? ', and it takes the edge off the heat' : k === 6 ? ', and it carries the other flavors' : k === 1 && hot ? ', and it rounds off the heat' : k === 4 ? ', the part that makes you go back for more' : ''}.`); } else bits.push(x.f.T.job);
    if (loud.length === 1 && loud[0] === x) bits.push('The only crunch on the plate.'); const mine = [d.first, d.middle, d.last].find(a => a && (x.smell[a.id] || 0) > .6 * a.w); if (mine && bits.length < 2) bits.push(mine === d.first ? `You smell it first: ${mine.name}.` : mine === d.last ? `It is what stays with you: ${mine.name}.` : `It fills the middle: ${mine.name}.`);
    return { id: x.i.id, name: x.i.name, type: x.f.T.name, text: bits.join(' ') };
  });
}
// two kinds of savory multiply each other, which is why dashi has both kelp and fish in it
const DULL = new Set(['grain', 'milk', 'grass', 'earth', 'honey', 'cucumber']), GLU = new Set(['kombu', 'seaweed', 'wakame', 'parmesan', 'pecorino', 'tomato', 'tomatosauce', 'sundriedtomatoes', 'cherrytomatoes', 'soysauce', 'miso', 'shiitake', 'mushroom', 'porcini', 'doubanjiang', 'gochujang', 'oystersauce', 'vegemite', 'msg', 'kimchi', 'cheddar', 'blackbeansauce', 'fishsauce']), INO = new Set(['meat', 'sea']);
function why(r, custom, t) {
  const d = dish(r, custom), P = d.parts, out = [], top = k => [...P].sort((a, b) => b.i.taste[k] - a.i.taste[k])[0], n = x => low(x.i.name), T = t || P.reduce((a, x) => a.map((v, k) => v + x.i.taste[k] / Math.sqrt(P.length)), [0, 0, 0, 0, 0, 0, 0]);
  if (T[6] >= 1.5 && T[2] >= .9) out.push(`Richness from the ${n(top(6))}, sourness from the ${n(top(2))}. Acid makes your mouth water, and that clears the fat before the next bite.`);
  const g = P.find(x => GLU.has(x.i.id)), m = P.find(x => x !== g && INO.has(x.i.kind)); if (g && m) out.push(`Two kinds of savory: glutamate in the ${n(g)} and inosinate in the ${n(m)}. Together they taste far stronger than either one alone.`);
  if (T[5] >= 1.3 && P.some(x => ['cultured', 'cream', 'milk', 'freshcheese', 'meltcheese', 'creamsweet'].includes(x.f.type))) out.push(`The heat comes from the ${n(top(5))}, and the milk protein in the ${n(P.find(x => ['cultured', 'cream', 'milk', 'freshcheese', 'meltcheese', 'creamsweet'].includes(x.f.type)))} washes it away. Water cannot.`);
  const bean = P.find(x => x.f.type === 'bean'), grain = P.find(x => ['rice', 'grain', 'porridge', 'flatbread', 'bread', 'noodle'].includes(x.f.type)); if (bean && grain) out.push(`${bean.i.name} and ${n(grain)} finish each other’s protein. Each one has the amino acid the other is short of.`);
  const crunch = P.find(x => ['crunchy', 'crisp'].includes(x.feel)), soft = P.find(x => ['creamy', 'silky', 'melting', 'soft', 'fluffy', 'tender'].includes(x.feel)); if (crunch && soft) out.push(`The ${n(crunch)} against the ${n(soft)}. Your mouth pays attention when the texture changes, so each bite feels new.`);
  if (T[1] >= 1 && T[0] >= 1) out.push(`Sweet from the ${n(top(1))} beside salt from the ${n(top(0))}. A little of each makes the other clearer.`);
  for (let a = 0; a < P.length && out.length < 2; a++) for (let b = a + 1; b < P.length; b++) { const s = P[a].f.aroma.find(k => !DULL.has(k) && P[b].f.aroma.includes(k)); if (s) { out.push(`${P[a].i.name} and ${n(P[b])} both smell a little of ${AROMA[s].name}. A shared smell ties a dish together.`); break; } }
  if (!out.length) out.push('It is simple on purpose. With this few parts, how well each one is cooked is most of the taste.'); return out.slice(0, 2);
}
// where else in the world the same thing ends up
function around(id) { const L = D.BOOK.filter(r => r.comps.some(c => c.ing === id)), seen = new Set(); return L.filter(r => !seen.has(r.country) && seen.add(r.country)).map(r => ({ country: r.country, dish: r.name, id: r.id, m: r.comps.find(c => c.ing === id).m })); }
// foods that share a smell with this one, loudest first. Cooks use this to swap and to pair
function friends(i, n = 4) { const f = food(i); return Object.values(D.ING).filter(x => x.id !== i.id && x.kind !== i.kind).map(x => [x, food(x).aroma.reduce((a, s, k) => a + (f.aroma.includes(s) ? (3 - k) * (3 - f.aroma.indexOf(s)) : 0), 0)]).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1] || (a[0].id < b[0].id ? -1 : 1)).slice(0, n).map(x => x[0]); }

// ---------- drinks ----------
function drink(d) {
  const M = d.mix.filter(([p]) => has(POUR, p)), n = M.reduce((a, m) => a + (m[0] === 'ice' ? 0 : m[1]), 0) || 1, ml = M.length === 1 && M[0][0] === 'espresso' ? 60 : M.every(m => m[0] === 'espresso' || D.PART[m[0]].tastes.includes('creamy')) && M.some(m => m[0] === 'espresso') ? 180 : d.kind === 'mixed' ? 110 : GLASS[d.kind] || 260, o = { ml, kcal: 0, sugar: 0, caf: 0, alc: 0 }, A = {};
  for (const [p, k] of M) { const x = POUR[p], q = p === 'ice' ? 0 : k / n * ml / 100; o.kcal += x.kcal * q; o.sugar += x.sugar * q; o.caf += x.caf * q; o.alc += x.abv * q * .789; x.aroma.forEach((a, j) => { if (p !== 'ice' && p !== 'water' && p !== 'soda' || M.length === 1) A[a] = (A[a] || 0) + [1, .6, .4][j] * (1 + k / n); }); }
  o.smell = Object.entries(A).map(([id, w]) => ({ ...AROMA[id], w })).sort((a, b) => b.w - a.w); o.kcal = five(o.kcal); o.sugar = Math.round(o.sugar); o.caf = five(o.caf); o.standard = Math.round(o.alc / 14 * 10) / 10; o.taste = [...new Set(M.flatMap(([p]) => D.PART[p].tastes))]; o.parts = M.map(([p]) => ({ name: D.PART[p].name, text: POUR[p].job })); return o;
}
// does this glass suit this plate? [1 good, 0 neither, -1 a fight, why]. The rules any server learns in the first week
function pair(d, r, custom, t) {
  if (!d?.mix) return [0, '']; const T = new Set(drink(d).taste), on = (...a) => a.some(x => T.has(x)), [salt, sweet, sour, , umami, heat, fat] = t || ENGINE.analyse(r, custom).taste, dess = sweet > 2.2 && sweet > salt + umami, strong = d.mix.some(([p]) => POUR[p]?.abv >= 11), red = d.mix.some(([p]) => p === 'redwine'), P = parts(r, custom), fish = P.some(x => x.i.kind === 'sea'), meat = P.some(x => ['redmeat', 'game'].includes(x.f.type));
  if (heat >= 1.3) { if (on('creamy')) return [1, 'The milk in it put the chili out.']; if (strong) return [-1, 'Alcohol made the chili burn harder.']; if (on('sweet', 'cold')) return [1, 'Something cold and sweet was right for the heat.']; }
  if (dess) { if (on('bitter')) return [1, 'The bitterness kept the sweet from getting to be too much.']; if (on('creamy')) return [1, 'It was like having dessert twice.']; if (on('sour') && !on('sweet')) return [-1, 'After something that sweet, the drink only tasted sour.']; }
  if (red && fish) return [-1, 'Red wine and fish left a taste of metal.']; if (red && meat) return [1, 'The tannin in the wine held on to the meat, and both tasted softer.'];
  if (fat >= 1.9 && on('fizzy', 'sour')) return [1, `${on('fizzy') ? 'The bubbles' : 'The sourness'} cleared the richness away between bites.`]; if (fat >= 1.9 && on('bitter')) return [1, 'The bitterness cut straight through the fat.'];
  if (fish && on('clean', 'sour')) return [1, 'Clean and bright next to the fish, like a squeeze of lemon.']; if (fish && on('creamy') && on('sweet')) return [-1, 'Sweet cream and fish did not become friends.']; if (salt >= 2.3 && on('sweet')) return [1, 'Sweet next to salty. They finished both.']; return [0, ''];
}
// ---------- your own tongue ----------
// Every smell you serve well is one you will know again. It is counted in s.palate, and the handbook shows it.
const LEVELS = [[10, 'Curious tongue', 15, 'You are starting to name what you taste.'], [25, 'Trained palate', 30, 'Tasting a dish no longer costs you any time.'], [45, 'Sharp palate', 60, 'When you taste a dish, you know exactly what it needs.'], [65, 'Golden palate', 120, 'People send you sauces to ask what is wrong with them.'], [Object.keys(AROMA).length, 'The whole rainbow', 250, 'There is nothing left in this kitchen that you cannot name blindfolded.']];
const known = s => Object.keys(s.palate || {}).length, rank = s => { let n = 0; while (n < LEVELS.length && known(s) >= LEVELS[n][0]) n++; return n; };
function learn(s, r) { const P = s.palate ||= {}, was = rank(s), fresh = []; for (const a of dish(r, s.custom).smell.slice(0, 6)) { if (!has(P, a.id)) fresh.push(a); P[a.id] = Math.min(999, (P[a.id] || 0) + 1); } const now = rank(s), step = now > was ? LEVELS[now - 1] : null; return { fresh, step }; }
function fix(s) { const P = s.palate && typeof s.palate === 'object' && !Array.isArray(s.palate) ? s.palate : {}; s.palate = Object.fromEntries(Object.entries(P).filter(([k, v]) => has(AROMA, k) && Number.isFinite(v) && v > 0)); }
// which touch would help most, for a cook who has learned to hear it
function advise(rec, custom, touch, can) { const now = ENGINE.analyse(rec, custom, ENGINE.touchTaste(touch)).quality; return can.map(k => [k, ENGINE.analyse(rec, custom, ENGINE.touchTaste([...touch, k])).quality - now]).sort((a, b) => b[1] - a[1])[0]; }
const shelf = id => has(SHELF, id) ? SHELF[id] : null, place = c => has(PLACE, c) ? PLACE[c] : '';
globalThis.FLAVOR = { AROMA, TYPE, FEEL, AXES, WORDS, LEVELS, food, dish, tale, built, traits, size, roles, why, around, friends, drink, pair, known, rank, learn, fix, advise, shelf, place };
})();
