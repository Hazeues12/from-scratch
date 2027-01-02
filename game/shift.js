// An ordinary working day, from the first key in the lock to the sign going round: real opening hours, real breaks, and the
// chores nobody writes on the menu. Where the numbers come from is in docs/2027-01-02-work-day.md. The first part draws nothing.
(() => {
const PI = Math.PI, R = Math.random, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), pick = L => L[Math.floor(R() * L.length)];
// when the doors open and close, on a 24 hour clock. 26 is two in the morning
const HOURS = { restaurant: [11, 22], diner: [6, 21], bar: [16, 26], cafe: [6, 18], bakery: [6.5, 15.5], donut: [5, 13], tea: [10, 20], juice: [8, 18], icecream: [12, 22], sweets: [9, 19], noodle: [11, 22], pizza: [11, 23], steak: [16, 23], seafood: [12, 22], deli: [7, 18], bbq: [11, 20], fine: [17, 23], sushi: [12, 22], taqueria: [10, 23], truck: [11, 20], buffet: [11, 21], brewery: [12, 23], catering: [8, 18],
  grocer: [7, 22], market: [7, 22], corner: [6, 24], butcher: [8, 18], florist: [9, 18], books: [10, 20], music: [11, 20], clothes: [10, 20], toys: [10, 20], candy: [10, 20] };
const hours = type => HOURS[type] || HOURS.restaurant, at = (type, f) => { const [a, b] = hours(type); return a + (b - a) * clamp(f || 0, 0, 1); };
// break rules for adults, by city. [meal minutes, after this many hours, paid rest minutes in every four hours]. Nothing means the state leaves it to the boss
const LAW = { newyork: [30, 6, 0], boston: [30, 6, 0], memphis: [30, 6, 0], chicago: [20, 7.5, 0], minneapolis: [30, 6, 15], denver: [30, 5, 10], losangeles: [30, 5, 10], oakland: [30, 5, 10], portland: [30, 6, 10], seattle: [30, 5, 10] };
const law = city => { const L = LAW[city]; return L ? `The law here gives everybody ${L[0]} minutes to eat on a shift of ${L[1] === 7.5 ? 'seven and a half' : ['five', 'six'][L[1] - 5]} hours or more${L[2] ? `, and a paid ${L[2]} minute rest in every four hours` : ''}.` : 'No law here says a worker gets a break. Good owners give one anyway. A short one, up to 20 minutes, is paid time everywhere in the country.'; };
// what the work really pays: the middle hourly wage in America, May 2025
const PAY = { manager: 33.36, cook: 17.87, prep: 16.98, season: 17.87, plate: 16.98, server: 16.94, cleaner: 16.73, clerk: 17.95, promoter: 16.94 };
// the chores. who: best person first. every: shop hours between rounds. say: how the panel puts it
const C = (say, who, every = 0) => ({ say, who: who.split(' '), every });
const CHORES = {
  trash: C('taking out the trash', 'cleaner server prep clerk plate season cook'), bin: C('emptying the front bin', 'cleaner clerk server prep plate season cook'), boxes: C('flattening boxes for recycling', 'clerk prep cleaner season plate server cook'),
  rest: C('cleaning the restroom', 'cleaner server clerk prep plate', 2.5), temps: C('logging the fridge temperatures', 'manager prep cook clerk season plate', 4), sanit: C('washing and sanitizing the boards', 'prep season plate cook clerk', 4),
  recv: C('checking in the delivery', 'manager clerk prep season cook plate'), errand: C('running to the store', 'promoter server clerk cleaner prep plate season'), drawer: C('counting the till', 'manager clerk server'), set: C('setting up for the day', 'server clerk prep cleaner plate'),
  sweepall: C('sweeping the whole floor', 'cleaner server clerk prep promoter'), mopall: C('mopping the floor', 'cleaner server clerk plate season promoter'), mopkit: C('mopping the back', 'cleaner prep season plate cook clerk'), scrub: C('scrubbing down the stove', 'cook season prep plate'), sign: C('locking up', 'manager server clerk cleaner'),
};
const SHORT = { serve: 'carrying out a plate', clear: 'clearing a table', wipe: 'wiping down', wash: 'washing, rinsing and sanitizing', dry: 'putting clean plates away', mop: 'mopping up a spill', sweep: 'sweeping up', window: 'cleaning the window' };
const CLOSING = (shop, food) => ['sanit', 'sweepall', 'trash', 'bin', 'rest', 'mopall', 'mopkit', 'temps', 'drawer', ...(shop || !food ? [] : ['scrub'])];
// may this person take it? The best one here goes first. Somebody else steps in when it waits
function fits(job, kind, jobs, age) { const L = CHORES[kind].who, r = L.indexOf(job), best = Math.min(...jobs.map(j => L.indexOf(j)).filter(k => k >= 0), 99); if (r < 0) return age > (best < 99 ? 40 : job === 'you' ? 5 : 2); return r === best || age > 9 * (r - best); }
// what the day did to the place: done on time, or left
const score = (done, left) => clamp(Math.round(done * .6 - left * 1.5), -7, 8);
// things people say with their hands full
const LINES = { trash: ['Bag is leaking. Nobody look.', 'Get the door, would you?', 'Who threw out a whole lemon?'], bin: ['How is this full again?', 'Coming through with the bag.'], boxes: ['I am winning against this box.', 'Flat. Then flatter.'], rest: ['I am not telling you what I found.', 'Somebody left a nice note in there.'], temps: ['Thirty-eight degrees. Good.', 'Write it down or it did not happen.'], sanit: ['Wash, rinse, sanitize, air dry.', 'Nobody towels this. Let it air dry.'], recv: ['Count it before you sign it.', 'We ordered eight. This is seven.'], errand: ['Back in ten. Need anything?', 'They never have the good kind.'], drawer: ['Forty, sixty, eighty. Start over.', 'To the penny. Look at that.'], set: ['Chairs, salt, napkins, lights.', 'Ready before the first knock.'], sweepall: ['Lift your feet.', 'Under the tables too.'], mopall: ['Wet floor! I mean it!', 'Walk on the dry part.'], mopkit: ['Mats up, everybody.', 'Back to front, toward the drain.'], scrub: ['This burner has seen things.', 'Hot water and patience.'], sign: ['That is the day. Lights.', 'Good work, all of you.'], wash: ['Scrape, wash, rinse, dip, rack.', 'More plates? More plates.'], dry: ['Clean stack coming through.'], trays: ['Bins and trays. Always bins and trays.', 'Wash, rinse, sanitize, air dry.'], crates: ['Ten minutes. I am timing it.', 'Listen. No printer.'] };

// ---------- the live part. w is what world.js lends rounds.js. k is what rounds.js adds: S, out, till, pantry, fridge, fix, busy ----------
function live(w, k) {
  const { T } = w, { S } = k, mid = () => GALLEY.mid(w.hw), L = () => mid() - GALLEY.WIDE / 2, deck = () => w.state.owned?.includes('deck'), binAt = () => [L() + .34, deck() ? -1.45 : -.4], stand = () => deck() ? [L() + .5, -1.95] : [L() + .86, -.42], sink = () => { const [x, z] = GALLEY.sinkAt(w.hw); return { go: [x, z - .52], face: 0 }; }, DUMP = () => ({ go: [L() - 3.3, -2.95], face: PI }), FLAT = () => ({ go: [L() - 1.5, -2.95], face: PI });
  let P = null, g = null, heap = null, front = null, leaf = null, wet = null, restAt = null, van = null, key = '';
  const fresh = () => ({ open: 0, close: 0, kitchen: .3, floor: .25, boxes: 0, list: [], done: 0, late: 0, last: {}, sent: 0, got: [], truck: 0, huddle: 0, shelf: 0 });
  P = fresh();
  const type = () => PLACES.typeId(w.state), shop = () => !!PLACES.floorShop(w.state), has = kind => P.list.some(t => t.k === kind), add = (kind, x) => { if (!has(kind)) P.list.push({ k: kind, age: 0, by: null, ...x }); };
  const finish = t => { P.list = P.list.filter(x => x !== t); P.done++; P.last[t.k] = w.hour; };
  // the things that move: a bag filling up in each bin, the back door, the restroom door and a wet floor sign
  function build() {
    if (w.state.isHome) return clear(); const q = [w.hw, w.F, w.side, deck(), k.fix().length, w.state.room.sign].join(); if (q === key && g?.parent) return; clear(); key = q; g = new T.Group(); w.shop.add(g); const one = (f, o) => { const M = w.builder(); f(M); const m = M.done({ roughness: .7, ...o }); g.add(m); return m; };
    heap = one(M => M.s('#2a2630', .19, .16, .15, 0, .03, 0).s('#3a3542', .09, .09, .08, .02, .15, .01).b('#c99a62', .1, .07, .05, -.08, .12, .05, 0, .6, .4)); heap.position.set(binAt()[0], .5, binAt()[1]);
    const [bx, bz] = PLACES.nudge(k.fix(), -w.hw + .42, -1.5, w.hw); front = one(M => M.f('#5a5660', .2, .17, .62, 0, .31, 0).c('#2a1a2a', .205, .05, 0, .63, 0).b('#ffffff', .12, .12, .01, 0, .38, .185).s('#2a2630', .15, .09, .15, 0, .68, 0)); front.position.set(bx, 0, bz); P.bin = [bx, bz];
    leaf = new T.Group(); const M = w.builder(); M.b('#5f7f8a', .05, 2.05, .78, 0, 1.03, .39).b('#8fb0ba', .06, .5, .42, 0, 1.55, .39).b('#d9b45a', .09, .05, .12, 0, 1, .68).b('#cfd6da', .06, .22, .74, 0, .16, .39); leaf.add(M.done({ roughness: .5 })); leaf.position.set(L(), 0, GALLEY.BACKDOOR[0]); g.add(leaf);
    // the restroom door goes wherever there is a clear bit of wall
    restAt = [-3.15, -3.75, -2.5].find(z => !PLACES.inside(k.fix(), -w.hw + .55, z, .42)) ?? null; if (restAt != null) { const d = new T.Group(), D = w.builder(); D.b('#fff6e2', .05, 2.1, .9, 0, 1.05, 0).b('#8a5a34', .07, 2, .76, 0, 1, 0).b('#a87246', .08, .7, .5, 0, 1.45, 0).b('#a87246', .08, .6, .5, 0, .55, 0).q('#d9b45a', .045, .045, .045, .06, 1, .29).b('#2d62b8', .085, .2, .2, 0, 1.55, 0).q('#ffffff', .03, .03, .03, .05, 1.61, 0).b('#ffffff', .1, .08, .05, 0, 1.53, 0); d.add(D.done({ roughness: .6 })); d.position.set(-w.hw + .04, 0, restAt); g.add(d); }
    wet = one(M => { for (const s of [-1, 1]) M.b('#ffc52e', .26, .5, .02, 0, .25, s * .09, s * -.18); M.b('#2a1a2a', .14, .03, .025, 0, .33, .075, -.18).b('#2a1a2a', .03, .1, .025, 0, .25, .09, -.18); }); wet.visible = false; show();
  }
  const show = () => { if (!g) return; heap.scale.setScalar(.35 + Math.min(1.25, P.kitchen)); heap.visible = P.kitchen > .12; front.scale.y = 1; front.rotation.z = 0; front.userData.k = P.floor; };
  function clear() { w.free(g); g = heap = front = leaf = wet = null; key = ''; w.free(van?.g); w.free(van?.o); van = null; }

  // ---------- what comes up as the day goes on ----------
  const due = kind => { const [a] = hours(type()), last = P.last[kind] ?? a - (kind === 'temps' ? 99 : 0); return w.hour - last >= CHORES[kind].every; };
  function step(dt) {
    if (!g || !w.state) return; for (const t of P.list) { if (t.by && !w.crew.includes(t.by)) t.by = null; if (!t.by) t.age += dt; }
    const near = [...w.crew, ...(van?.o ? [van.o] : [])].some(o => Math.abs(o.position.x - L()) < 1.1 && Math.abs(o.position.z - GALLEY.EXIT) < 1); leaf.rotation.y += ((near ? -1.9 : 0) - leaf.rotation.y) * Math.min(1, dt * 7);
    if (!P.open) return; const food = !shop();
    if (!P.close) { P.kitchen += dt * (food ? .0028 : .0018) * (1 + k.busy()); P.floor += dt * .0035; if (P.kitchen >= 1) add('trash'); if (P.floor >= 1) add('bin'); if (P.boxes >= 3) add('boxes'); for (const q of ['temps', 'rest', 'sanit']) if ((q !== 'rest' || restAt != null) && !has(q) && due(q)) add(q);
      if (!P.truck && w.hour > hours(type())[0] + (food ? 3 : 2)) truck(); need(); }
    if (P.kitchen > 1.5 || P.floor > 1.5) P.late += dt; if (w.calm || !w.crew.length) for (const t of [...P.list]) if (t.age > 4) { if (t.k === 'trash') P.kitchen = 0; if (t.k === 'bin') P.floor = 0; if (t.k === 'boxes') P.boxes = 0; if (t.k === 'errand') bring(t); finish(t); }
    if (van) vanStep(dt); show();
  }
  // out of something on the menu: somebody walks to a shop on your street and pays shelf price for it
  const sells = { meat: ['butcher', 'deli'], dairy: ['deli'] }, ALL = ['grocer', 'market', 'corner'];
  function near2buy(food) { const s = w.state, lots = s.towns?.[TOWN.areaOf(s.place)]?.lots || [], open = lots.filter(b => b.s === 'open'), L = open.filter(b => ALL.includes(b.t) || sells[food]?.includes(b.t)); return L[0]?.n || 'the corner store'; }
  function need() {
    const s = w.state; if (P.sent > 2 || has('errand') || w.crew.filter(o => !o.userData.on).length < 2) return; if (!shop()) { const want = new Map(); for (const r of ENGINE.menuRecipes(s)) for (const c of r.comps) if ((s.pantry[c.ing] || 0) < 2) want.set(c.ing, (want.get(c.ing) || 0) + 1); const id = [...want].sort((a, b) => b[1] - a[1]).map(x => x[0]).find(id => !P.got.some(x => x.id === id)), i = id && ENGINE.ing(id, s.custom); if (i) { const each = TOWN.priceOf(s, i), n = Math.min(4, Math.floor(s.cash / each)); if (n > 0) { P.sent++; return add('errand', { id, n, pay: Math.round(each * n * 100) / 100, name: i.name, from: near2buy(i.kind) }); } } }
    const [a, b] = hours(type()); if (!P.sent && w.hour > a + (b - a) * .55) { P.sent++; add('errand', { name: pick(['change for the till', 'receipt paper', 'light bulbs', 'paper towels']), from: near2buy() }); }
  }
  function bring(t) { if (t.id) { const s = w.state; if (s.cash < t.pay) return; s.cash = Math.round((s.cash - t.pay) * 100) / 100; s.pantry[t.id] = (s.pantry[t.id] || 0) + t.n; s.spent = Math.round(((s.spent || 0) + t.pay) * 100) / 100; P.got.push({ id: t.id, n: t.n, pay: t.pay, name: t.name, from: t.from }); } }
  // the delivery van: in by the alley, three loads through the back door, and off to the next street
  function truck() {
    P.truck = 1; if (w.calm) { P.boxes += 3; return; } const M = w.builder(), c = pick(['#2d62b8', '#dc3a24', '#2aa39a']); M.b('#fffaf2', 2.1, 1.5, 1.3, -.2, 1.12, 0).b(c, 2.11, .3, 1.31, -.2, .95, 0).b(c, .8, 1, 1.24, 1.2, .85, 0).b('#8fd0e0', .3, .45, 1.1, 1.48, 1.12, 0).b('#2a1a2a', 3, .16, 1.2, .1, .34, 0); for (const x of [-.85, 1.15]) for (const z of [-.6, .6]) M.c('#2a1a2a', .27, .2, x, .27, z, PI / 2).c('#cfd6da', .12, .21, x, .27, z, PI / 2); M.q('#ffe27a', .05, .09, .09, 1.61, .62, .42).q('#ffe27a', .05, .09, .09, 1.61, .62, -.42);
    van = { g: M.done({ roughness: .45 }), s: 'in', x: L() - 12, n: 0, t: 0, o: null }; van.g.position.set(van.x, 0, 1.3); w.shop.add(van.g);
  }
  function vanStep(dt) {
    const v = van, stop = L() - 3.1; if (v.s === 'in') { v.x += Math.min(dt * 5, (stop - v.x) * dt * 2.4 + .004); if (stop - v.x < .05) { v.s = 'drop'; v.o = w.person(w.look(R), '#2f3e5c', w.level > 1); v.o.position.set(stop + 1.2, 0, .3); w.shop.add(v.o); } }
    else if (v.s === 'drop') { const o = v.o, IN = [L() + .75, GALLEY.EXIT], OUT = [stop + .9, .3]; if (!v.full) { LABOR.hold(o, 'crate', w.free); v.full = 1; } const go = v.full === 1 ? IN : OUT; if (w.walk(o, ...go, dt, 1.9)) { o.userData.pose = v.full === 1 ? 'load' : 'arrange'; v.t += dt; if (v.t > .7) { v.t = 0; if (v.full === 1) { LABOR.hold(o, null, w.free); v.full = 2; if (++v.n === 1) add('recv'); } else if (v.n >= 3) { v.s = 'out'; w.free(o); v.o = null; } else v.full = 0; } } if (v.o) w.animate(o, v.clock = (v.clock || 0) + dt, dt, w.calm); }
    else { v.x -= dt * Math.min(5, .6 + (stop - v.x) * 2.5); if (v.x < L() - 12) { w.free(v.g); van = null; return; } } v.g.position.x = v.x;
  }

  // ---------- the chores themselves, as walks and poses ----------
  const wash = () => S(sink(), null, 'lather', 1.7), flo = n => { const L = []; for (let j = 0; j < n; j++) { const x = -w.hw + 1.1 + (w.hw * 2 - 2.2) * (j + .5) / n, z = [-.5, -2.9, -1.6, -3.6][j % 4], [a, b] = PLACES.nudge(k.fix(), x, z, w.hw); L.push([a, b]); } return L; }, back = () => [[mid() - .4, -.35], [mid() + 1.5, -.35], [mid() + 1, -2.15], [mid() - 1.4, -2.15]];
  const signOn = (x, z) => { if (wet) { wet.position.set(x, 0, z); wet.visible = true; } }, signOff = () => { if (wet) wet.visible = false; };
  const DO = {
    trash: () => [S({ go: stand(), face: -PI / 2 }, null, 'tie', 1.7, { end: () => { P.kitchen = 0; } }), S(DUMP(), 'trash', 'toss', .9), S({ go: stand(), face: -PI / 2 }, 'liner', 'tie', 1.1), wash()],
    bin: () => { const [x, z] = P.bin, b = { go: PLACES.nudge(k.fix(), x + .5, z, w.hw), face: -PI / 2 }; return [S(b, null, 'tie', 1.5, { end: () => { P.floor = 0; } }), S(DUMP(), 'trash', 'toss', .9), S(b, 'liner', 'tie', 1), wash()]; },
    boxes: () => [S({ go: k.pantry(), face: PI }, null, 'tie', 2), S(FLAT(), 'flat', 'toss', .8, { end: () => { P.boxes = 0; } }), wash()],
    rest: () => { if (restAt == null) return null; const go = [-w.hw + .5, restAt], X = -w.hw + .95; return [S({ go, face: -PI / 2 }, 'mop', 'mop', .4, { tick: () => signOn(X, restAt + .5) }), { hold: 'mop', move: () => true, face: -PI / 2, pose: 'mop', secs: 5, hide: 1 }, S({ go, face: PI / 2 }, 'mop', 'idle', .5, { end: signOff }), wash()]; },
    temps: () => [S({ go: k.fridge(), face: PI }, 'board', 'check', 2.8), S({ go: k.pantry(), face: PI }, 'board', 'check', 2)],
    sanit: () => [S({ go: [mid() + .05, .48], face: 0 }, 'cloth', 'wipe', 2.4), S({ go: [mid() + 1.6, .48], face: 0 }, 'cloth', 'wipe', 2.2), S(sink(), 'scrub', 'rinse', 1.6)],
    recv: () => [S({ go: [L() + 1.35, GALLEY.EXIT + .1], face: -PI / 2 }, 'board', 'check', 2.8), ...[0, 1, 2].flatMap(() => [S({ go: [L() + 1.2, GALLEY.EXIT], face: -PI / 2 }, null, 'tie', .4), S({ go: k.pantry(), face: PI }, 'box', 'stock', 1.7, { end: () => { P.boxes++; } })])],
    errand: t => { const far = -w.F * (w.hw + 1.6), L = k.out(far, 0, null, 'idle', .1); return [L[0], { hold: null, move: () => true, face: 0, pose: 'idle', secs: 11, away: t.from, hide: 1 }, { ...L[2], hold: 'sack' }, S({ go: k.pantry(), face: PI }, 'sack', 'stock', 1.2, { end: () => bring(t) })]; },
    drawer: (t, o) => [S(k.till(o), 'board', 'check', 3.4)], set: (t, o) => { const [a, b] = flo(4); return [S({ go: a, face: 0 }, 'cloth', 'wipe', 2), S({ go: b, face: 0 }, null, 'arrange', 1.8), S(k.till(o), 'board', 'check', 2)]; },
    sweepall: () => flo(4).map(p => S({ go: p, face: 0 }, 'broom', 'sweep', 2)), mopall: () => flo(4).map((p, j) => S({ go: p, face: 0 }, 'mop', 'mop', 2.1, { tick: () => signOn(p[0] + .6, p[1]), ...(j === 3 ? { end: signOff } : {}) })), mopkit: () => back().map(p => S({ go: p, face: 0 }, 'mop', 'mop', 1.9)),
    scrub: () => [0, 1].map(j => S({ go: [mid() - .2 + j * .8, GALLEY.BACK + 1.2], face: PI }, 'scrub', 'wipe', 2.4)), sign: () => [S({ go: w.door(), face: PI }, null, 'window', 1.3)],
  };
  // the next thing for this person, or null. jobs: everybody at work right now
  function next(o, jobs) {
    if (!P.open || w.calm) return null; const u = o.userData; if (P.huddle > 0 && !u.met) { u.met = 1; P.huddle--; const a = w.crew.indexOf(o) / Math.max(1, w.crew.length) * PI * 2, [x, z] = PLACES.nudge(k.fix(), Math.cos(a) * 1.05, -1.9 + Math.sin(a) * .8, w.hw), lead = u.job === 'manager' || u.job === 'you' && !jobs.includes('manager'); return tag([S({ go: [x, z], face: Math.atan2(-x, -1.9 - z) }, lead ? 'board' : null, lead ? 'check' : 'heed', 4)], 'set', 'at the morning meeting'); }
    let t = null; for (const q of P.list) if (!q.by && (!t || q.age > t.age) && (q.k !== 'sign' || P.list.length === 1) && (q.k !== 'mopall' || !has('sweepall')) && (q.k !== 'errand' || jobs.length > 1) && fits(u.job, q.k, jobs, q.age)) t = q; if (!t) return null;
    const L = DO[t.k](t, o); if (!L) { finish(t); return null; } t.by = o; const e = L.at(-1).end; L.at(-1).end = () => { e?.(); finish(t); }; return tag(L, t.k, t.k === 'errand' ? `off to ${t.from} for ${t.name.toLowerCase()}` : CHORES[t.k].say);
  }
  const tag = (L, kind, say) => { L.key = kind; L.doing = say; return L; };
  return { build, step, next, clear, tag, get P() { return P; }, get van() { return !!van; },
    open() { if (P.open) return; P = { ...fresh(), open: 1, bin: P.bin, huddle: !w.calm && w.crew.length > 2 ? w.crew.length : 0 }; add('set'); add('drawer'); }, stop() { P.open = 0; P.close = 0; P.list = []; signOff(); w.free(van?.g); w.free(van?.o); van = null; for (const o of w.crew) o.visible = true; },
    close() { if (P.close) return; P.close = 1; for (const q of CLOSING(shop(), true)) if (q !== 'rest' || restAt != null) add(q); if (P.boxes) add('boxes'); add('sign'); P.all = P.list.length; }, get closing() { return P.close ? [P.all - P.list.length, P.all, P.list.find(t => t.by)?.k] : null; },
    result() { return { done: P.done, left: P.list.length, got: P.got, clean: score(P.done, P.list.length + Math.floor(P.late / 20)) }; }, use(x = .1) { P.kitchen += x; }, guest(x = .06) { P.floor += x; } };
}
globalThis.SHIFT = { HOURS, LAW, PAY, CHORES, SHORT, LINES, CLOSING, hours, at, law, fits, score, live };
})();
