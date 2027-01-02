// The shop floor while it is open: shoppers filling baskets, the crew on their rounds, the range with every ring in use,
// lunch in the back, a smoke out front, and orders made by hand from the fridge to the plate. world.js lends it legs.
(() => {
const PI = Math.PI, R = Math.random, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), pick = L => L[Math.floor(R() * L.length)];
// ---------- who does what. No drawing in this part, so Node can test it ----------
const STATION = { prep: 'prep', put: 'cook', take: 'cook', tend: 'cook', season: 'season', plate: 'plate', till: 'clerk', floor: 'server' };
const KITCHEN = new Set(['prep', 'cook', 'season', 'plate']);
// what could be done next on these orders. rings: how many, busy: ring -> food
function open(orders, rings, busy) {
  const out = []; let free = 0; for (let k = 0; k < rings; k++) if (!busy[k]) free++;
  for (const q of orders) { const g = q.stages[q.at]; if (!g) continue; if (g.k === 'cook') { for (const f of g.foods) { if (f.by || f.off) continue; if (f.ring == null) { if (free > 0) { free--; out.push({ k: 'put', q, g, f, age: q.wait }); } } else if (f.t >= f.secs) out.push({ k: 'take', q, g, f, age: q.wait + 30 }); } } else if (!g.by && !g.done) out.push({ k: g.k, q, g, age: q.wait }); } return out;
}
// the best of those for one person. crew: everybody at work right now, as [{ job }]. Somebody with the right job goes first, others step in when it waits
function choose(me, tasks, crew) {
  let best = null, low = 1e9; for (const t of tasks) { const want = STATION[t.k] || 'server', mine = me.job === want, you = me.job === 'you', cover = crew.some(c => c.job === want); if (!mine && !you && cover && t.g.late !== 1 && t.age < (me.job === 'server' || me.job === 'cleaner' ? 14 : 7)) continue; if (!mine && !you && !cover && (me.job === 'manager' || me.job === 'promoter') && crew.some(c => KITCHEN.has(c.job) || c.job === 'you')) continue;
    const v = (mine ? 0 : you ? 6 : 12) - t.age - (t.k === 'take' ? 20 : 0); if (v < low) { low = v; best = t; } } return best;
}
// who should go on a break now: one at a time, two when there are plenty of people. list: [{ id, breaks, on }]
function due(list, hour, taken) { const room = (list.length > 4 ? 2 : 1) - list.filter(p => p.on).length; if (room < 1) return null; for (const p of list) { if (p.on) continue; const k = p.breaks.findIndex((b, j) => !taken.has(p.id + '|' + j) && hour >= b.h); if (k >= 0) return { p, k, b: p.breaks[k] }; } return null; }

// ---------- the floor itself ----------
// w: world.js lends walk, step, turn, person, animate, free, bit, builder, glow, whole, and facts: hw, F, side, state, hour, calm, level, view, crew, seats
function make(w) {
  const { T } = w; let fix = [], marks = [], used = new Set(), key = '', group = null, tops = null, rest = null, range = null, rings = [], people = [], nextIn = 1.5, opened = false, orders = [], busy = {}, taken = new Set(), me = null, seatsOn = [], type = 'restaurant';
  const mid = () => GALLEY.mid(w.hw), shopKind = () => w.state && PLACES.floorShop(w.state);
  // ---------- drawing ----------
  function goodsOf(s) { const own = s.isHome ? null : COUNTER.display(s); return own || Object.entries(s.biz?.shelf || {}).map(([id, n]) => [TOWN.goodOf(s, id), n]).filter(x => x[0]); }
  function build(s) {
    const clear = () => { w.free(group); w.free(tops); w.free(rest); group = tops = rest = null; key = ''; }; if (s.isHome) { clear(); fix = []; marks = []; people.splice(0).forEach(p => w.free(p.o)); w.free(range); range = null; return; }
    type = PLACES.typeId(s); const goods = goodsOf(s), items = s.room.items.filter(i => w.zone(i.type) === 'floor'), c = { sign: s.room.sign, counter: s.room.counter, r: ENGINE.rng(s.day * 0 + 11) }, k = JSON.stringify([type, w.hw, w.F, w.side, items.map(i => [i.x, i.y]), goods.map(g => [g[0].id || g[0].ing?.id, Math.ceil(g[1] / 3)]), c.sign, c.counter, s.owned?.includes('breakroom'), w.level > 1, (s.room.walls || []).length]); if (k === key && group?.parent) return; clear(); key = k;
    fix = PLACES.plan(type, { hw: w.hw, F: w.F, side: w.side, items: [...items, ...wallDots(s)], goods: goods.length }); marks = fix.flatMap(PLACES.stops).map((m, id) => { const [x, z] = PLACES.nudge(fix, m.x, m.z, w.hw); return { ...m, x, z, id }; }); used.clear(); seatsOn = fix.flatMap(PLACES.seats);
    const M = w.builder(), L = w.builder(), N = w.builder(); let all = 0; const spots = fix.map(f => PLACES.slots(f)), total = spots.reduce((a, b) => a + b.length, 0), face = Math.max(1, Math.floor(total / Math.max(1, goods.length))), line = goods.flatMap(([g, n]) => { const q = w.whole(g.ing || g); return Array(Math.min(face, Math.max(1, Math.ceil(n / 1.5)))).fill(q); }), fill = !goods.length && !PLACES.SHOP.has(type), cap = w.level > 1 ? 54 : 120;
    fix.forEach((f, i) => { const A = w.builder(), B = w.builder(), J = w.builder(); PLACES.draw(f, A, B, c); for (const [x, y, z, q, a] of spots[i]) { const n = Math.min(cap, line.length), j = Math.floor(all * n / total); if (n && Math.floor((all + 1) * n / total) > j) J.put(line[Math.floor(j * line.length / n)], x, y, z, a, q); else if (fill) filler(A, type, x, y, z, all); all++; } M.put(A, f.x, 0, f.z, f.a); N.put(J, f.x, 0, f.z, f.a); L.put(B, f.x, 0, f.z, f.a); });
    group = new T.Group(); if (M.parts.length) group.add(M.done({ roughness: .68 })); if (N.parts.length) { const m = N.done({ roughness: .68 }); m.castShadow = false; group.add(m); } if (L.parts.length) group.add(w.glow(L)); w.shop.add(group);
    const P = w.builder(), Q = w.builder(), cw = 6.6 + (w.hw - 4.5) * 1.3; PLACES.topOf(type, P, Q, cw, c); tops = new T.Group(); tops.add(P.done({ roughness: .6 })); if (Q.parts.length) tops.add(w.glow(Q)); tops.position.set(0, 1.05, 2.25); w.shop.add(tops); see(w.view);
    // somewhere to sit down in the back, before you can afford a proper table
    if (!s.owned?.includes('breakroom')) { const C = w.builder(); for (const [x, z, y] of [[2.62, 1.2, .3], [2.72, 2.1, .3]]) { C.b('#c99a5a', .44, .42, .44, mid() + x, .21, z); for (const j of [-.12, .02, .16]) C.b('#a87a42', .46, .05, .46, mid() + x, .21 + j, z); } rest = C.done({ roughness: .9 }); w.shop.add(rest); } lightRange(s);
  }
  // your own walls count as things you cannot put a shelf on
  const wallDots = s => WALLS.of(s.room).flatMap(a => { const n = Math.ceil(Math.hypot(a.x2 - a.x, a.y2 - a.y) / .5); return Array.from({ length: n + 1 }, (_, k) => ({ x: a.x + (a.x2 - a.x) * k / n, y: a.y + (a.y2 - a.y) * k / n })); });
  const BOT = ['#2f4a2f', '#c8862a', '#e8f0f0', '#5a1a2a', '#8a4a1a', '#2d62b8', '#c9d8a0'];
  function filler(M, type, x, y, z, k) { if (type === 'bar' || type === 'brewery') return M.c(BOT[k % 7], .05, .22, x - .08, y + .12, z).c(BOT[k % 7], .02, .1, x - .08, y + .28, z).b('#fff6e2', .075, .07, .01, x - .08, y + .12, z + .05).c(BOT[(k + 3) % 7], .045, .18, x + .08, y + .1, z).c(BOT[(k + 3) % 7], .018, .1, x + .08, y + .24, z); const c = ['#dc3a24', '#ffc52e', '#58a942', '#2aa39a', '#ef5da8', '#fff3dc'][k % 6]; return k % 3 === 0 ? M.c(c, .07, .2, x, y + .11, z).c('#fff3dc', .072, .07, x, y + .11, z) : k % 3 === 1 ? M.b(c, .2, .26, .12, x, y + .14, z).b('#fff3dc', .12, .08, .125, x, y + .16, z) : M.f('#fff6e2', .05, .035, .09, x - .07, y + .05, z).f('#fff6e2', .05, .035, .09, x + .07, y + .05, z).f(c, .05, .035, .09, x - .07, y + .13, z); }
  const HIDE = new Set(['cut', 'cook', 'plate', 'bar', 'cone', 'bake', 'job', 'served']); function see(v) { if (tops) tops.visible = !HIDE.has(v); }

  // ---------- the range. Every ring has a real pan on it while the kitchen works ----------
  const HOUSE = [['pot', '#d9803a'], ['pot', '#f4ead0'], ['pan', '#b83a26'], ['pot', '#8a4a2a'], ['pan', '#58a942'], ['wok', '#e8c878'], ['pot', '#c9503a'], ['pan', '#d9a84a']];
  const ringAt = k => GALLEY.burnerAt(w.hw, rings.length, k);
  function lightRange(s) {
    w.free(range); range = new T.Group(); w.shop.add(range); const n = shopKind() ? 0 : ENGINE.burners(s); rings = Array.from({ length: n }, (_, k) => ({ k, on: null, t: R() * 9, house: 3 + k * 2.5, g: null, fl: null }));
    for (const r of rings) { const [x, z] = ringAt(r.k), M = w.builder(); for (let j = 0; j < 10; j++) M.k(j % 2 ? '#4aa8ff' : '#8fd0ff', .02, .075, Math.cos(j * .628) * .13, 0, Math.sin(j * .628) * .13); r.fl = w.glow(M); r.fl.position.set(x, .93, z); r.fl.visible = false; range.add(r.fl); } busy = {};
  }
  const PANS = { D: 'fryer', T: 'steamer', P: 'pan', G: 'grill', S: 'pot', B: 'pan' };
  function setRing(r, on) { w.free(r.g); r.g = null; r.on = on; r.fl.visible = !!on; if (!on) return; const M = w.builder(), { kind, color, bits } = on, iron = w.state?.owned?.includes('stove') ? '#2f2a33' : '#8d979e', [x, z] = ringAt(r.k);
    if (kind === 'pot') M.c('#a8b0b6', .18, .24, 0, .12, 0).c(color, .16, .02, 0, .235, 0).b(iron, .05, .03, .12, .2, .18, 0).b(iron, .05, .03, .12, -.2, .18, 0).c('#b8743d', .012, .34, .06, .34, 0, .25, 0, -.3); else if (kind === 'steamer') for (let j = 0; j < 3; j++) M.c(j % 2 ? '#e0b070' : '#c8904a', .19, .09, 0, .05 + j * .095, 0); else if (kind === 'fryer') M.b('#a8b0b6', .34, .2, .34, 0, .1, 0).b('#d9a84a', .3, .02, .3, 0, .195, 0).b('#5a5660', .26, .05, .24, 0, .22, 0).c(iron, .012, .4, 0, .3, .26, 1.1); else M.f(iron, .2, kind === 'wok' ? .1 : .17, kind === 'wok' ? .12 : .06, 0, .06, 0).c('#1a1420', .17, .01, 0, kind === 'wok' ? .115 : .085, 0).b(iron, .05, .025, .3, .08, .1, .3, 0, .25);
    if (kind !== 'pot' && kind !== 'steamer') for (let j = 0; j < (bits || 7); j++) { const a = j * 2.4, d = .04 + .1 * Math.sqrt(j / 7); M.s(j % 3 === 2 ? '#58a942' : color, .045, .025, .04, Math.cos(a) * d, kind === 'fryer' ? .25 : kind === 'wok' ? .14 : .11, Math.sin(a) * d, 0, a); } r.g = M.done({ roughness: .45 }); r.g.position.set(x, .9, z); range.add(r.g); }
  function rangeStep(dt) {
    if (!rings.length || !range) return; const cooks = w.crew.some(o => KITCHEN.has(o.userData.job) || o.userData.job === 'you'), live = opened || cooks;
    for (const r of rings) { const f = busy[r.k]; if (f?.src) { if (r.on) setRing(r, null); } else if (f) { f.t += dt; if (!r.on || r.on.f !== f) setRing(r, { f, kind: f.kind || PANS[f.m] || 'pan', color: f.color }); } else if (r.on?.f) setRing(r, null); else if (live) { if ((r.house -= dt) <= 0) { if (r.on) { setRing(r, null); r.house = 2 + R() * 4; } else { const [kind, color] = pick(HOUSE); setRing(r, { kind, color }); r.house = 16 + R() * 22; } } } else if (r.on) setRing(r, null);
      if (!r.on || w.calm) continue; r.t += dt; const q = r.t; r.fl.scale.y = .85 + Math.sin(q * 17 + r.k) * .2; if (r.g) { const [x, z] = ringAt(r.k), kind = r.on.kind, toss = (kind === 'wok' || kind === 'pan') && r.stir > 0 ? Math.max(0, Math.sin(q * 7)) : 0; r.g.position.y = .9 + toss * .09; r.g.rotation.x = -toss * .28; r.g.rotation.z = kind === 'pot' ? Math.sin(q * 9) * .008 : 0; r.stir = Math.max(0, (r.stir || 0) - dt); if (w.view === 'galley' && w.level < 2 && R() < dt * 3.2) w.bit(f && f.t > f.secs + 5 ? 'smoke' : 'steam', x + (R() - .5) * .2, 1.2, z); } }
  }

  // ---------- getting around ----------
  // the corners around the furniture, added to a walk that already goes through the right doors
  const around = (from, via) => { if (!fix.length) return via; const P = [from, ...via], out = [], floor = p => p[0] > -w.hw - .05 && p[1] < 1.35 && p[1] > -4.9; for (let k = 1; k < P.length; k++) { if (floor(P[k - 1]) && floor(P[k])) out.push(...PLACES.path(fix, P[k - 1], P[k], w.hw)); if (k < P.length - 1) out.push(P[k]); } return out; };
  const free1 = kinds => { const L = marks.filter(m => !used.has(m.id) && (!kinds || kinds.includes(m.kind))); return L.length ? pick(L) : null; }, hold = (u, m) => { if (u.mark != null) used.delete(u.mark); u.mark = m ? m.id : null; if (m) used.add(m.id); };
  const pantry = () => [mid() - 2.05 + (R() - .5) * 1.1, GALLEY.BACK + .98], fridge = () => [mid() + 2.35, GALLEY.BACK + 1.15], hatch = () => [-w.hw - .55, 1.55];
  // behind the counter, or the end of it while you are working there yourself
  const tillSide = () => { const e = (6.6 + (w.hw - 4.5) * 1.3) / 2 + .55; return Math.min(e, w.hw - .35); };
  const till = o => { const k = w.crew.indexOf(o), x = w.run ? -1.15 + (k % 3) * 1.5 : -1.9 - (k % 2) * .75; return w.run ? { go: [x, 3.25], face: PI, back: 1 } : { go: [x, 1.18], face: 0 }; };

  // ---------- a day's work, one errand at a time ----------
  const DOES = { stock: 'stocking', face: 'straightening the shelves', fetch: 'fetching', haul: 'bringing stock out', scan: 'at the register', bag: 'bagging', price: 'checking prices', mist: 'misting the greens', dust: 'dusting', cut: 'cutting', trim: 'trimming stems', water: 'watering', read: 'checking the titles', fold: 'folding', steam: 'steaming', play: 'fixing the display', spin: 'sorting records', scoop: 'scooping', draw: 'pouring', shakeup: 'shaking a drink', polish: 'polishing glasses', racks: 'wiping the racks', grind: 'grinding coffee', load: 'loading the oven', knead: 'kneading', glaze: 'glazing', refill: 'refilling', carve: 'carving', pack: 'packing', list: 'going down the list', tune: 'seeing to the machine', stoke: 'feeding the fire', pourtea: 'pouring tea', check: 'checking', chalk: 'chalking the board', greet: 'greeting people' }, MAKES = { prep: 'cutting for an order', put: 'starting a pan', take: 'taking a pan off', season: 'seasoning an order', plate: 'plating an order', till: 'serving a customer' }, ONBREAK = { lunch: 'on lunch', smoke: 'on a smoke break', coffee: 'on a coffee break', phone: 'on a break, on the phone' }, tag = (L, say, key) => { if (L) { L.doing = say; L.key = key; } return L; };
  const S = (where, hold, pose, secs, x) => ({ ...where, hold, pose, secs, ...x }), at = m => ({ go: [m.x, m.z], face: m.a }), slotOf = o => o.userData.post && { go: o.userData.post, face: 0 };
  function errand(o, where, verb) {
    const [pose, tool, secs] = PLACES.VERB[verb] || ['check', 'board', 4], u = o.userData, s = secs * (.8 + R() * .5);
    if (where === 'back') { const m = free1(['gondola', 'wallunit', 'coldwall', 'produce', 'bookrow', 'rail', 'folds', 'tiers', 'flowertable', 'meatwall', 'block', 'crates', 'barrels', 'jars', 'breadtable', 'breadwall', 'packtable', 'rolling', 'hotline', 'tower', 'freezer']) || free1(); if (!m) return null; hold(u, m); return [S({ go: pantry(), face: PI }, null, 'arrange', 2), S(at(m), 'crate', 'idle', .5), S(at(m), 'box', 'stock', 5 + R() * 3, { end: () => hold(u, null) })]; }
    if (where === 'till') return [S(till(o), tool, pose, s)]; const m = free1([where]); if (!m) return null; hold(u, m); return [S(at(m), tool, pose, s, { end: () => hold(u, null) })];
  }
  function kitchen(o) {
    const u = o.userData, job = u.job === 'you' ? pick(['prep', 'cook', 'season']) : u.job, n = u.turn = (u.turn ?? w.crew.indexOf(o)) + 1, b = slotOf(o) || { go: [mid() + .05, .48], face: 0 }, lit = rings.filter(r => r.on && !r.tend);
    if (job === 'cook' && lit.length) { const r = lit[n % lit.length]; r.tend = o; return [tend(r, 2.6 + R() * 1.6), ...(n % 5 === 4 ? [S(b, 'knife', 'chop', 3)] : [])]; }
    if (job === 'prep') return n % 3 === 2 ? [S({ go: n % 2 ? fridge() : pantry(), face: PI }, null, 'arrange', 1.5), S(b, 'box', 'idle', .5), S(b, 'knife', 'chop', 5)] : [S(b, 'knife', 'chop', 5 + R() * 3)];
    if (job === 'season') { const r = pick(rings.filter(r => r.on)); return n % 2 && r ? [S({ go: ringSpot(r.k), face: PI }, 'shaker', 'shake', 2)] : [S(b, 'shaker', 'shake', 4)]; }
    return n % 3 === 1 ? [S(b, 'sprig', 'garnish', 3.6), S({ go: hatch(), face: PI / 2 }, 'plates', 'idle', .6)] : [S(b, 'sprig', 'garnish', 4.5)];
  }
  const ringSpot = k => { const [x, z] = ringAt(k); return [x - .04, z + .76]; }, tend = (r, secs) => S({ go: ringSpot(r.k), face: PI }, 'ladle', 'stir', secs, { tick: () => { r.stir = .2; }, end: () => { r.tend = null; }, drop: () => { r.tend = null; } });
  // outside by the window, where you can see them from inside
  const wx = () => w.F * (-w.hw + 2.45), out = (x, face, hold, pose, secs, tick) => [{ hold: null, move: (o, dt) => { const u = o.userData; if (!u.gone) { const d = w.door(); if (!w.walk(o, ...d, dt, 1.9)) return false; u.gone = 1; o.position.set(d[0], 0, -5.62); } return w.step(o, x, -5.62 - .12, dt, 1.7); }, face, pose: 'idle', secs: .2 }, { hold, move: () => true, face, pose, secs, tick }, { hold: null, move: (o, dt) => { const u = o.userData, d = w.door(); if (u.gone) { if (!w.step(o, w.side ? w.hw + .5 : d[0], -5.62, dt, 1.9)) return false; u.gone = 0; o.position.set(d[0], 0, d[1]); } return true; }, face: 0, pose: 'idle', secs: .15 }];
  function breakFor(o, b, k) {
    const u = o.userData, own = w.state.owned?.includes('breakroom'), others = w.crew.filter(p => p !== o && p.userData.on).length % 2, done = () => { u.on = null; u.mood?.(R() < .7 ? 'happy' : 'ok'); }, X = mid(); u.on = b.kind; taken.add(u.pid + '|' + k);
    if (b.kind === 'lunch') { const seat = own ? { go: [X + 2.68, 1.75 + (others ? .56 : -.56)], face: others ? PI : 0 } : others ? { go: [X + 2.72, 2.1], face: -PI * .8 } : { go: [X + 2.62, 1.2], face: -.35 }; return [S({ go: fridge(), face: PI }, null, 'arrange', 1.4), S(seat, R() < .6 ? 'sandwich' : 'noodles', 'lunch', b.secs, { sit: own ? .49 : .42 }), S(seat, 'mug', 'coffee', 5, { sit: own ? .49 : .42, end: done })]; }
    // ten minutes out back on a milk crate, or out front by the window
    if (['smoke', 'phone', 'coffee'].includes(b.kind) && !w.calm && (b.kind === 'smoke' ? R() < .68 : R() < .4)) { const j = others % 2, [x, z] = GALLEY.SEATS[j], X = -w.hw - GALLEY.WIDE + x, smoke = b.kind === 'smoke'; return [S({ go: [X, z], face: j ? .7 : -.35 }, smoke ? 'cig' : b.kind === 'phone' ? 'cell' : 'mug', b.kind, b.secs, { sit: .31, end: done, tick: () => { if (smoke && w.level < 2 && R() < (u.drag ? .01 : .05)) w.bit('puff', o.position.x + Math.sin(o.rotation.y) * .3, u.drag ? 1.2 : 1.35, o.position.z + Math.cos(o.rotation.y) * .3); } })]; }
    if (b.kind === 'smoke' && GALLEY && !w.calm) { const L = out(wx() + (R() - .5) * 1.5, PI + .9 * (R() < .5 ? 1 : -1), 'cig', 'smoke', b.secs, () => { if (w.level < 2 && R() < (u.drag ? .01 : .05)) w.bit('puff', o.position.x + Math.sin(o.rotation.y) * .3, u.drag ? 1.55 : 1.75, o.position.z + Math.cos(o.rotation.y) * .3); }); L.at(-1).end = done; return L; }
    return [S({ go: [-w.hw - .7, -.3 + others * .5], face: -PI / 2 + .4 }, b.kind === 'phone' ? 'cell' : 'mug', b.kind === 'phone' ? 'phone' : 'coffee', b.secs, { end: done })];
  }
  // what somebody does next. Returns steps for world.js to walk them through, or null
  const day = SHIFT.live(w, { S, out, till, pantry, fridge, fix: () => fix, busy: () => orders.length });
  function next(o) { const L = next1(o); if (o.userData.on && L) { L.doing = ONBREAK[o.userData.on]; L.key = 'crates'; } return L; }
  function next1(o) {
    const u = o.userData, here = w.crew.filter(p => !p.userData.on).map(p => p.userData); if (!w.state || w.state.isHome) return null; if (opened) { const t = choose(u, open(orders, rings.length, busy), here); if (t) return tag(make1(o, t), MAKES[t.k]); }
    if (opened && u.staff) { const list = w.crew.filter(p => p.userData.staff).map(p => { const v = p.userData; v.pid ??= w.state.day + '|' + (v.staff.id ?? v.staff.name); v.plan ??= PLACES.breaks(TOWN.hash(String(v.staff.name || v.pid)) + w.state.day, w.crew.indexOf(p), ...SHIFT.hours(type)); return { id: v.pid, breaks: v.plan, on: v.on, o: p }; }), d = due(list, w.hour, taken); if (d && d.p.o === o && !orders.some(q => q.hands === o)) return breakFor(o, d.b, d.k); }
    const J = day.next(o, here.map(v => v.job)); if (J) return J;
    const jobs = PLACES.work(type), n = u.errand = (u.errand ?? w.crew.indexOf(o) * 2) + 1, cook = KITCHEN.has(u.job) || u.job === 'you', shop = shopKind();
    if (u.job === 'promoter') return tag(n % 3 && !w.calm && opened ? out(w.door()[0] - w.F * (.9 + R()), PI + (R() - .5), 'flyers', 'wave', 7) : [S({ go: [w.F * (w.hw - 2.5), -4.1], face: .2 }, 'flyers', 'wave', 5)], 'handing out flyers');
    if (u.job === 'manager') { const m = free1(); if (m && n % 3) { hold(u, m); return tag([S(at(m), 'board', 'check', 4.5, { end: () => hold(u, null) })], 'walking the room'); } return tag([S({ go: n % 2 ? [mid() + .9, -.3] : [w.hw - 1.1, -1], face: n % 2 ? 0 : -.5 }, 'board', 'check', 5)], n % 2 ? 'checking on the kitchen' : 'checking on the tables'); }
    if (cook && !shop && !(PLACES.LATE[type] || PLACES.CASE.has(type)) || cook && !shop && n % 2) return tag(kitchen(o), u.job === 'cook' ? 'keeping the stove going' : 'getting ahead on prep'); for (let j = 0; j < jobs.length; j++) { const x = jobs[(n + j) % jobs.length], e = errand(o, ...x); if (e) return tag(e, DOES[x[1]]); } return cook ? tag(kitchen(o), 'getting ahead on prep') : tag([S(till(o), 'cloth', 'wipe', 3)], 'wiping the counter');
  }

  // ---------- orders, made for real ----------
  // q: { id, stages: [{ k: 'prep' | 'cook' | 'season' | 'plate' | 'till', foods: [{ m, color, secs }], verbs, secs }], done(q) }
  function order(q) { q.at = 0; q.wait = 0; q.secs = 0; q.hands = null; q.by = {}; for (const g of q.stages) for (const f of g.foods || []) { f.t = 0; f.ring = null; f.off = 0; f.by = null; } orders.push(q); return q; }
  const on = q => { const g = q.stages[q.at]; if (g) { g.done = 1; g.by = null; day.use(g.k === 'prep' ? .09 : .03); } q.at++; q.wait = 0; if (q.at >= q.stages.length) { orders = orders.filter(x => x !== q); q.done?.(q); } };
  function make1(o, { k, q, g, f }) {
    const u = o.userData, b = slotOf(o) || { go: [mid() + (k === 'plate' ? 1.6 : .05), .48], face: 0 }, sign = () => { (q.by[g.k] ||= new Set()).add(u.staff || u.job); }, drop = () => { g.by = null; };
    if (k === 'put') { const ring = rings.find(r => !busy[r.k]); if (!ring) return null; f.by = o; f.ring = ring.k; busy[ring.k] = { ...f, t: -1e9, src: f }; return [S({ go: fridge(), face: PI }, null, 'arrange', .5), S({ go: ringSpot(ring.k), face: PI }, 'pan', 'load', .9, { end: () => { f.by = null; if (f.off) return; busy[ring.k] = f; sign(); }, drop: () => { f.by = null; f.ring = null; delete busy[ring.k]; } }), tend(ring, 1.6)]; }
    if (k === 'take') { f.by = o; const r = rings[f.ring]; return [S({ go: ringSpot(f.ring), face: PI }, 'ladle', 'stir', .6, { tick: () => { if (r) r.stir = .2; }, end: () => { if (f.off) return; f.over = Math.max(0, f.t - f.secs); delete busy[f.ring]; f.off = 1; f.by = null; sign(); if (g.foods.every(x => x.off)) on(q); }, drop: () => { f.by = null; } })]; }
    g.by = o; q.hands = o; const end = () => { if (q.stages[q.at] !== g) return; q.hands = null; sign(); on(q); };
    if (k === 'prep') return [S({ go: R() < .5 ? fridge() : pantry(), face: PI }, null, 'arrange', 1, { drop }), S(b, 'box', 'idle', .3, { drop }), S(b, 'knife', g.pose || 'chop', g.secs || 4, { end, drop })];
    if (k === 'season') return [S(b, 'shaker', 'shake', g.secs || 2, { end, drop })]; if (k === 'plate') return [S(b, 'sprig', 'garnish', g.secs || 2.4, { drop }), S({ go: hatch(), face: PI / 2 }, 'plates', 'idle', .4, { end, drop })];
    const t = till(o), steps = []; if (g.fetch) { const m = free1(g.fetch) || free1(); if (m) { hold(u, m); steps.push(S(at(m), null, 'stock', 1.6, { end: () => hold(u, null), drop })); } } (g.verbs || ['scan', 'bag']).forEach((v, j, L) => { const [pose, tool, secs] = PLACES.VERB[v]; steps.push(S(t, tool, pose, Math.min(3.2, secs), j === L.length - 1 ? { end, drop } : { drop })); }); return steps;
  }
  function orderStep(dt) { for (const q of [...orders]) { q.secs += dt; const g = q.stages[q.at]; if (!g) continue; if (!g.by) q.wait += dt; // with movement turned down, or if everybody is stuck, the work still gets done
      if (w.calm || !w.crew.length || q.secs > 75) { g.auto = (g.auto || 0) + dt; if (g.auto > (q.secs > 75 ? 1 : 2.5)) { for (const f of g.foods || []) if (f.ring != null) { delete busy[f.ring]; f.off = 1; } on(q); } } } }

  // ---------- shoppers ----------
  const most = () => !opened || !shopKind() || w.calm ? 0 : [4, 3, 2, 1][w.level] + (w.hw > 6.4 && w.level < 1 ? 1 : 0);
  function come() { const o = w.person(w.look(R), null, w.level > 1), [x, z] = w.door(); o.position.set(x, 0, z); w.shop.add(o); const u = o.userData; LABOR.hold(o, 'basket', w.free); u.carry = 1; u.mood('ok'); people.push({ o, n: 2 + Math.floor(R() * 3), got: 0, t: 0, s: 'go', v: 1.35 + R() * .6 }); }
  function shopperStep(t, dt) {
    if (people.length < most() && (nextIn -= dt) <= 0) { nextIn = 3 + R() * 9; come(); } for (let j = people.length; j--;) { const p = people[j], o = p.o, u = o.userData; if (!opened && p.s !== 'out') { p.s = 'out'; hold(u, null); }
      if (p.s === 'go') { if (!p.m) { p.m = free1(); if (!p.m || p.n <= 0) { p.m = null; p.s = 'till'; } else hold(u, p.m); } if (p.m && w.walk(o, p.m.x, p.m.z, dt, p.v)) { p.t += dt; u.pose = PLACES.LOOKS[p.m.kind] || (p.t < 1.6 ? 'think' : 'feel'); w.turn(o, p.m.a, dt * 7); if (p.t > (p.long ||= 3 + R() * 4)) { p.n--; p.got++; fillBasket(o, p.got); p.t = p.long = 0; hold(u, null); p.m = null; } } }
      else if (p.s === 'till') { const x = 2.5 + people.filter(q => q !== p && q.s === 'till' && q.slot < (p.slot ??= j)).length * .7; if (w.walk(o, Math.min(x, w.hw - .8), 1.05, dt, p.v)) { p.t += dt; u.pose = 'idle'; w.turn(o, 0, dt * 7); if (p.t > 2.4) { p.s = 'out'; LABOR.hold(o, null, w.free); const b = TOOLS.bag(w.state.room.sign); b.position.set(.06, -.5, .02); u.arms[1].add(b); u.carry = 1; u.mood('happy'); w.bit('coin', o.position.x, 1.3, 1.5); } } }
      else if (w.walk(o, ...w.door(), dt, p.v + .6)) { people.splice(j, 1); day.guest(); if (!w.leave(o)) w.free(o); continue; } w.animate(o, t, dt, w.calm); }
  }
  function fillBasket(o, n) { const M = w.builder(); for (let k = 0; k < n * 2; k++) M[k % 2 ? 's' : 'b'](pick(['#e2452e', '#58a942', '#ffc52e', '#2d62b8', '#ef5da8', '#fff3dc']), .05, .07, .045, -.08 + (k % 4) * .055, -.7 + Math.floor(k / 4) * .04, .02 + (k % 2 ? .04 : -.03)); const m = M.done(); o.userData.tools.push(m); o.userData.arms[0].add(m); }
  // somebody waiting to order has a look around first
  function rove(o, dt, speed) { const u = o.userData; if (!u.rm) { u.rm = free1(); if (!u.rm) return false; hold(u, u.rm); u.rt = 3 + R() * 4; } if (w.walk(o, u.rm.x, u.rm.z, dt, speed)) { u.pose = PLACES.LOOKS[u.rm.kind] || 'think'; w.turn(o, u.rm.a, dt * 7); if ((u.rt -= dt) < 0) { hold(u, null); u.rm = null; } } return true; }
  const unrove = o => { const u = o.userData; if (u.rm) { hold(u, null); u.rm = null; } };

  function setOpen(v) { opened = !!v; v ? day.open() : day.stop(); if (!v) { orders = []; busy = {}; for (const o of w.crew) { const u = o.userData; if (u.on) u.on = null; } } else nextIn = .4; }
  const cancel = q => { orders = orders.filter(x => x !== q); for (const g of q.stages) for (const f of g.foods || []) if (f.ring != null) { delete busy[f.ring]; f.off = 1; } q.at = 99; };
  return { build(s) { build(s); day.build(); }, see, around, next, order, cancel, day, step(t, dt) { orderStep(dt); rangeStep(dt); shopperStep(t, dt); day.step(dt); }, rove, unrove, setOpen, get open() { return opened; }, get orders() { return orders; }, get rings() { return rings; }, get busy() { return busy; }, get people() { return people; }, get fixtures() { return fix; }, get marks() { return marks; }, get seats() { return seatsOn; }, get type() { return type; }, idle() { used.clear(); }, clear() { people.splice(0).forEach(p => w.free(p.o)); used.clear(); orders = []; busy = {}; }, get breaks() { return w.crew.filter(o => o.userData.on).map(o => [o.userData.staff?.name, o.userData.on]); } };
}
globalThis.ROUNDS = { STATION, open, choose, due, make };
})();
