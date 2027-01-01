// A shift together: up to three friends work in your restaurant, each on their own phone.
// The restaurant stays on the phone of the person who owns it. The others borrow a copy of the room and the menu, take guests from the line,
// cook them on their own phone and send the plate back. The owner's phone judges every plate, does the books and keeps the save.
// Everything that comes from another phone is checked here. A plate names dishes and foods by their place on your own menu, so nobody can send you new ones.
(() => {
const D = globalThis.DATA, E = globalThis.ENGINE, F = globalThis.FRIENDS, has = Object.hasOwn, obj = v => v && typeof v === 'object' && !Array.isArray(v);
const num = (v, a, b, d = a) => Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d, int = (v, a, b, d) => Math.round(num(v, a, b, d)), r2 = v => Math.round(v * 100) / 100;
const words = (v, n) => E.text(typeof v === 'string' ? v.replace(/[<>`]/g, '') : '', n) || '', KEY = /^g\d{1,5}-\d{1,3}$/, STEP = { order: 'taking an order', walk: 'on their feet', prep: 'at the board', cook: 'at the stove', season: 'tasting', plate: 'plating', side: 'finishing up', wait: 'waiting on a hand', result: 'at the pass', free: 'free' };

// ---------- the menu, as it goes out and as it comes in ----------
function menuOut(s) {
  const menu = E.menuRecipes(s).slice(0, 16), ings = [...new Set(menu.flatMap(r => r.comps.map(c => c.ing)))], own = ings.map((id, k) => [id, k]).filter(([id]) => !has(D.ING, id) && s.custom[id]);
  return { menu, ings, msg: ['m', words(s.name, 28), ings.map((id, k) => has(D.ING, id) ? id : k), Object.fromEntries(own.map(([id, k]) => { const { name, kind, price, shape, color, taste, model } = s.custom[id]; return [k, { name, kind, price, shape, color, taste, ...(model ? { model } : {}) }]; })), menu.map(r => ({ n: r.name, v: r.vessel, p: E.priceAt(s, r), c: r.comps.map(c => [ings.indexOf(c.ing), c.m]), ...(r.style ? { s: r.style } : {}), ...(r.look ? { l: r.look } : {}) }))] };
}
function menuIn(m) {
  const [, name, list, own, dishes] = m; if (!Array.isArray(list) || list.length > 160 || !Array.isArray(dishes) || dishes.length > 16) return null; const custom = {}, ings = [];
  for (let k = 0; k < list.length; k++) { if (typeof list[k] === 'string' && has(D.ING, list[k])) ings.push(list[k]); else { const id = 'their' + k; custom[id] = { ...E.cleanIngredient(obj(own) ? own[k] : null), id }; ings.push(id); } }
  const recipes = []; for (const d of dishes) {
    if (!obj(d) || !Array.isArray(d.c) || !d.c.length || d.c.length > 10) return null; const seen = new Set(), comps = []; for (const c of d.c) { if (!Array.isArray(c) || !Number.isInteger(c[0]) || !ings[c[0]] || !has(D.METHODS, String(c[1])) || seen.has(c[0])) return null; seen.add(c[0]); comps.push({ ing: ings[c[0]], m: c[1] }); }
    recipes.push(E.fixLook({ id: 'shift' + recipes.length, name: words(d.n, 32) || 'The special', vessel: has(D.VESSELS, String(d.v)) ? d.v : 'plate', comps, own: true, price: r2(num(d.p, .5, 500, 5)), ...(typeof d.s === 'string' ? { style: d.s } : {}), ...(obj(d.l) ? { look: d.l } : {}) }));
  }
  return { name: words(name, 28) || 'A friend’s place', ings, custom, recipes };
}
// ---------- the board: who is waiting, who has them, and what is left in the pantry ----------
const ticketOut = (g, by) => [g.key, g.seed || 0, g.reg ? '' : g.who || '', g.party || 1, g.name || '', g.reg?.id || '', g.order.line, g.order.plain, g.order.salt, by, Math.round(g.wait), Math.round(g.max), g.local?.name || '', g.crit || '', g.with ? [g.with.seed, g.with.who, g.with.name, g.with.st] : 0];
function ticketIn(t) {
  if (!Array.isArray(t) || !KEY.test(t[0])) return null; const reg = D.REGULARS.find(r => r.id === t[5]) || null, who = !reg && has(TOWN.WHO, String(t[2])) ? t[2] : ''; if (!reg && !who) return null; const max = num(t[11], 5, 2000, 90);
  return { key: t[0], seed: int(t[1], 0, 1e7, 0), who, party: int(t[3], 1, 4, 1), name: reg ? reg.name : words(t[4], 24), face: words(t[12], 24), crit: has(STORY.CRITICS, String(t[13])) ? t[13] : null, ...(!reg && Array.isArray(t[14]) && has(TOWN.WHO, String(t[14][1])) ? { with: { seed: int(t[14][0], 0, 1e7, 0), who: t[14][1], name: words(t[14][2], 24) || 'A friend', st: int(t[14][3], 0, 4, 1) } } : {}), reg, by: int(t[9], 0, 999, 0), max, wait: num(t[10], 0, max, max), love: 50, order: { kind: 'any', avoid: null, who, line: words(t[6], 300) || 'Your best plate, please.', plain: words(t[7], 300) || 'Your best plate.', salt: has(E.SALT_BAND, String(t[8])) ? t[8] : 'normal' } };
}
const boardOut = (s, v, ings, steps) => ['b', { o: v ? 1 : 0, d: s.day, l: v ? v.coming.length : 0, x: s.relaxed ? 1 : 0, s: ings.map(id => Math.min(99, s.pantry[id] || 0)), t: v ? [...v.queue.filter(g => g !== v.done).map(g => ticketOut(g, g === v.queue[0] ? 1 : 0)), ...v.out.map(o => ticketOut(o.g, o.by))] : [], w: steps, n: v ? [v.log.filter(x => !x.lost).length, v.log.filter(x => x.lost).length] : [0, 0] }];
// people looking for work, as a friend sees them. How good they are stays hidden until somebody has talked to them
const LOOKS = ['low', 'decent', 'high'], jobsOut = s => s.crew.length >= E.crewCap(s) ? [] : (s.candidates ||= E.newFaces(s)).slice(0, 8).map(c => [c.seed, c.name, c.persona, c.wage, c.asked ? c.skill : c.skill > 82 ? 2 : c.skill > 66 ? 1 : 0, c.asked ? c.quirk : '', c.word || '', c.asked ? 1 : 0]);
const jobsIn = L => (Array.isArray(L) ? L : []).slice(0, 8).filter(x => Array.isArray(x) && Number.isInteger(x[0]) && has(D.PERSONAS, String(x[2]))).map(x => ({ seed: x[0], name: words(x[1], 20) || 'Somebody', persona: x[2], wage: int(x[3], 0, 999, 0), skill: int(x[4], 0, 100, 0), quirk: has(TOWN.QUIRKS, String(x[5])) ? x[5] : '', word: words(x[6], 14), asked: x[7] === 1 }));
function boardIn(m, ings) { const b = m[1]; if (!obj(b) || !Array.isArray(b.t) || !Array.isArray(b.s)) return null; return { jobs: jobsIn(b.c), trust: Array.isArray(b.h) ? b.h.filter(Number.isInteger) : [], left$: num(b.m, 0, 999, 0), price: Object.fromEntries(ings.map((id, k) => [id, num(b.p?.[k], 0, 999, 0)])), cut: (Array.isArray(b.a) ? b.a : []).slice(0, 16).map(x => int(x, 0, 9, 0)), open: b.o === 1, day: int(b.d, 1, 99999, 1), left: int(b.l, 0, 99, 0), relaxed: b.x === 1, stock: Object.fromEntries(ings.map((id, k) => [id, int(b.s[k], 0, 99, 0)])), tickets: b.t.slice(0, 9).map(ticketIn).filter(Boolean), steps: new Map((Array.isArray(b.w) ? b.w : []).slice(0, 4).filter(x => Array.isArray(x) && Number.isInteger(x[0]) && has(STEP, String(x[1])))), served: int(b.n?.[0], 0, 999, 0), lost: int(b.n?.[1], 0, 999, 0) }; }
// ---------- a plate: which dish, what went in, how well it was made ----------
const plateOut = (key, dish, ings, pick, made, swap, spots) => ['p', key, dish, made.used, Object.fromEntries(Object.entries(swap).map(([k, id]) => [k, ings.indexOf(id)])), [made.prep, made.cook, r2(made.salt), made.plate], made.touch, pick.comps.map((_, k) => spots[k] ? [r2(spots[k].p[0]), r2(spots[k].p[1]), spots[k].z] : 0)];
// the dish as your own menu knows it, with the swaps, and which parts of it were used. Null if it makes no sense
function dishFrom(menu, ings, m) {
  const pick = Number.isInteger(m[2]) ? menu[m[2]] : null; if (!pick || !Array.isArray(m[3])) return null; const used = [...new Set(m[3])].filter(k => Number.isInteger(k) && pick.comps[k]).sort((a, b) => a - b); if (!used.length) return null; const swap = {};
  if (obj(m[4])) for (const k of used) { const id = Number.isInteger(m[4][k]) ? ings[m[4][k]] : null; if (id && !pick.comps.some(c => c.ing === id) && !Object.values(swap).includes(id)) swap[k] = id; }
  return { pick, used, swaps: Object.keys(swap).length, recipe: { ...pick, comps: pick.comps.map((c, k) => swap[k] ? { ...c, ing: swap[k] } : c) } };
}
function workFrom(m, touches, n) {
  const w = Array.isArray(m[5]) ? m[5] : [], spots = {}; (Array.isArray(m[7]) ? m[7] : []).slice(0, n).forEach((p, k) => { if (Array.isArray(p)) spots[k] = { p: [num(p[0], -1.2, 1.2, 0), num(p[1], -1.2, 1.2, 0)], z: int(p[2], 0, 20, 0) }; });
  return { spots, made: { prep: int(w[0], 0, 100, 0), cook: int(w[1], 0, 100, 0), salt: num(w[2], 0, 1, 0), plate: int(w[3], 0, 100, 0), touch: (Array.isArray(m[6]) ? m[6] : []).filter(t => has(touches, String(t))).slice(0, 3) } };
}
// ---------- one dish, several cooks: the four jobs on a plate can go to different phones ----------
const CHORE = ['prep', 'cook', 'season', 'plate'], DO = { prep: 'Cutting', cook: 'The stove', season: 'Seasoning', plate: 'Plating' };
// what a friend did, as one message, and back again with every number held to what is possible
function jobOut(key, p, v) { const n = v.pick.comps.length, r = [...Array(n).keys()]; return ['jd', key, p, p === 'season' ? [r2(v.made.salt), v.made.touch] : p === 'plate' ? r.map(k => v.spots?.[k] ? [r2(v.spots[k].p[0]), r2(v.spots[k].p[1]), v.spots[k].z] : 0) : v.made[p], p === 'cook' ? r.map(k => { const l = v.look[v.made.recipe.comps[k].ing]; return l ? [r2(l[0]), r2(l[1])] : 0; }) : 0]; }
function jobIn(m, touches, n) {
  const p = m[2], a = Array.isArray(m[3]) ? m[3] : []; if (!CHORE.includes(p)) return null; if (p === 'prep') return { q: int(m[3], 0, 100, 0) };
  if (p === 'cook') return { q: int(m[3], 0, 100, 0), look: (Array.isArray(m[4]) ? m[4] : []).slice(0, n).map(l => Array.isArray(l) ? [num(l[0], 0, 2, 0), num(l[1], 0, 2, 0)] : null) }; const w = workFrom([0, 0, 0, 0, 0, [0, 0, p === 'season' ? a[0] : 0, 0], p === 'season' ? a[1] : [], p === 'plate' ? a : []], touches, n); return p === 'season' ? { salt: w.made.salt, touch: w.made.touch } : { spots: w.spots };
}
const BUDGET = 40, READY = 3; // what trusted friends may spend for you before you open, and how many plates one board of cutting covers
// who did what tonight, best cook first
const team = log => { const t = new Map(); for (const x of log) if (!x.lost && x.by != null) { const e = t.get(x.by) || [0, 0]; e[0]++; e[1] += x.sat; t.set(x.by, e); } return [...t].map(([n, [k, sum]]) => [n, k, Math.round(sum / k)]).sort((a, b) => b[1] * b[2] - a[1] * a[2]); };
const teamIn = L => (Array.isArray(L) ? L : []).slice(0, 8).filter(Array.isArray).map(x => [words(x[0], 14) || 'A friend', int(x[1], 0, 999, 0), int(x[2], 0, 100, 0)]);
// what a night in somebody else's kitchen is worth to your own place
const pay = good => Math.min(40, good * 5);

// ---------- the screens ----------
function ui(ctx) {
const { btn, esc, usd, toast, render, showSheet, closeSheet, X, W } = ctx, wide = 'style="width:100%"', S = () => ctx.S, V = () => ctx.V, O = globalThis.ONLINE, SLOW = 4000;
let T = null; // the shift you are in. host: it is your restaurant
const mine = () => T?.host && V()?.out && !V().contest ? V() : null, up = () => T ? [...T.all].filter(([id, p]) => id !== T.id && !p.gone) : [], nameOf = id => T?.all.get(id)?.n || 'A friend';
const known = id => T.host ? T.steps.get(id) : id === T.id ? null : T.board?.steps.get(id), doing = id => STEP[known(id)] || STEP.free;
// friends stand in the kitchen with your crew
const STAND = ['cook', 'prep', 'plate'], figure = ([, p], k) => ({ mate: 1, name: p.n, station: STAND[k % 3], persona: Object.keys(D.PERSONAS)[0], seed: Math.abs(TOWN.hash('mate|' + p.n)) % 99991, skill: 70, mood: 90 });
const people = () => { if (!T) return; const was = W.mates.map(m => m.name).join('|'); W.mates = up().map(figure); if (T.host) { E.mates = up().length; } if (was !== W.mates.map(m => m.name).join('|') && ctx.inRoom()) W.drawStaff(S()); };
const stop = () => { const was = T; T = null; clearTimeout(was?.timer); O.close(); W.mates = []; E.mates = 0; return was; };

// ---------- the owner's phone ----------
const tell = (m, id) => O.say(id ? ['n', m, id] : ['n', m]);
// the board goes out when something changes, at most about three times a second
function post() { if (!T?.host || T.timer) return; T.timer = setTimeout(() => { if (!T) return; T.timer = 0; if (mine() && V().phase) T.steps.set(T.id, STEP[V().phase] ? V().phase : 'free'); const b = boardOut(S(), mine(), T.ings, [...T.steps]); if (!mine()) Object.assign(b[1], helping()); const t = JSON.stringify(b); if (t !== T.told) { T.told = t; tell(b); } }, 300); }
function welcome(id) { const o = menuOut(S()); T.ings = o.ings; T.menu = o.menu; tell(['r', F.placeData(S(), []), S().seed], id); tell(o.msg, id); T.told = ''; post(); }
// before you open: friends you trust can shop, cut ahead, interview people and move things
const spentNow = () => T.spent?.day === S().day ? T.spent.n : 0, priceAt = id => { const i = E.ing(id, S().custom); return i && TOWN.openNow(S(), 'corner') && TOWN.sells(S(), i, 'corner') ? TOWN.priceOf(S(), i, 'corner') : 0; };
const helping = () => { const h = up().filter(([, p]) => p.trust).map(([id]) => id); return h.length ? { h, m: r2(Math.max(0, BUDGET - spentNow())), p: T.ings.map(id => r2(priceAt(id))), a: T.menu.map(r => S().ahead?.day === S().day ? S().ahead.at[r.id]?.n || 0 : 0), c: jobsOut(S()) } : {}; };
function helped(id, p, m) {
  const s = S(), what = m[1]; if (!p.trust || mine()) return; if (ctx.screen !== 'hub') return tell(['no', `${nameOf(1)} is busy with something else. Try again in a moment.`], id);
  if (what === 'b') { const g = Number.isInteger(m[2]) && T.ings[m[2]], cost = g ? priceAt(g) : 0; if (!cost || spentNow() + cost > BUDGET + .001 || STORY.space(s) < 1 || !E.buy(s, g, 1)) return tell(['no', 'That did not work. The till or the shelf may be the problem.'], id); T.spent = { day: s.day, n: r2(spentNow() + cost) }; (p.did ||= {}).b = (p.did.b || 0) + 1; }
  else if (what === 'c') { const r = Number.isInteger(m[2]) && T.menu[m[2]]; if (!r) return; if (s.ahead?.day !== s.day) s.ahead = { day: s.day, at: {} }; s.ahead.at[r.id] = { q: int(m[3], 0, 100, 0), n: READY, by: p.n }; toast(`${p.n} cut everything for the ${r.name}: ${s.ahead.at[r.id].q} out of 100.`); }
  else if (what === 'm') { const it = Number.isInteger(m[2]) && s.room.items[m[2]]; if (!it || it.type !== m[3] || !Number.isFinite(m[4]) || !Number.isFinite(m[5])) return; Object.assign(it, W.fitItem(it.type, m[4], m[5])); for (const [o] of up()) if (o !== id) tell(['r', F.placeData(s, []), s.seed], o); if (ctx.inRoom()) W.buildRoom(s), W.drawStaff(s); }
  else if (what === 'i' || what === 'y') { const c = (s.candidates || []).find(c => c.seed === m[2]); if (!c) return tell(['no', 'They have gone. Somebody else hired them.'], id); if (what === 'i') { c.asked = true; } else { if (!c.asked) return; c.word = c.word === p.n ? '' : p.n; if (c.word) toast(`${p.n} talked to ${c.name} and thinks you should hire them. That is up to you.`); } }
  else return; ctx.save(); render(); T.told = ''; post();
}
// ---------- splitting the dish in front of you ----------
const idle = () => up().filter(([id]) => (T.steps.get(id) || 'free') === 'free' && !mine()?.out.some(o => o.by === id));
const split = () => { const v = mine(); if (!v || !idle().length) return ''; v.jobs ||= {}; for (const p in v.jobs) if (!idle().some(([id]) => id === v.jobs[p])) delete v.jobs[p]; return `<div class="sheetlike stack"><div><h3>Who does what?</h3><p class="small">Everybody works at the same time. Tap a name to change it.</p></div><div class="two">${CHORE.map(p => btn('coopwho', `${DO[p]}<br><b>${v.jobs[p] ? esc(nameOf(v.jobs[p])) : 'You'}</b>`, v.jobs[p] ? 'dark' : '', `data-p="${p}"`)).join('')}</div></div>`; };
function handOut() { const v = mine(); if (!v) return; v.got = {}; v.crew = new Set(); const at = T.menu.findIndex(r => r.id === v.pick.id), bad = at < 0 || Object.values(v.swap).some(id => !T.ings.includes(id)); for (const p in v.jobs || {}) if (bad || !v.jobs[p] || !idle().some(([id]) => id === v.jobs[p])) delete v.jobs[p]; if (bad && v.plan && Object.keys(v.plan).length) toast('You swapped something in, so this whole plate is yours.'); if (!bad) v.plan = { ...v.jobs }; const by = {}; for (const p of CHORE) if (v.jobs?.[p]) (by[v.jobs[p]] ||= []).push(p); for (const id in by) { v.crew.add(+id); tell(['j', v.queue[0].key, at, v.used, Object.fromEntries(Object.entries(v.swap).map(([k, i]) => [k, T.ings.indexOf(i)])), by[id]], +id); } }
function takeBack(id, why) { const v = mine(); if (!v?.jobs) return; let hit = false; for (const p of CHORE) if (v.jobs[p] === id && !v.got?.[p]) { delete v.jobs[p]; if (v.plan) delete v.plan[p]; hit = true; } if (hit && why) toast(why); if (hit && v.phase === 'wait') ctx.gather(); }
const waiting = () => { const v = V(), id = v.jobs[v.waitFor]; return `<div class="stack"><h2>${esc(nameOf(id))} has the ${DO[v.waitFor].toLowerCase().replace('the ', '')}</h2><p>Your part is done. ${esc(nameOf(id))} is ${esc(doing(id))}.</p>${btn('coopmine', 'I will do it', '', wide)}</div>`; };
const praise = sat => { const v = mine(); for (const id of v?.crew || []) tell(['w', v.queue[0]?.key || '', sat], id); };
// your room and menu may have changed since last night
function opened() { if (!T?.host) return; T.done.clear(); welcome(); }
const find = (key, id) => mine()?.out.find(o => o.g.key === key && (!id || o.by === id));
function reserve(o, m) {
  const s = S(), v = V(), x = dishFrom(T.menu, T.ings, m); if (!x) return false; const used = x.used.filter(k => (s.pantry[x.recipe.comps[k].ing] || 0) > 0); if (!used.length) return false;
  const ids = used.map(k => x.recipe.comps[k].ing), plates = Math.max(1, Math.min(o.g.party || 1, ...ids.map(id => s.pantry[id])));
  o.food = { ...x, used, ids, plates, fresh: E.freshOf(s, ids), hand: ROOTS.use(s, ids, 0) }; for (const id of ids) { s.pantry[id] = Math.max(0, s.pantry[id] - plates); if (v.before) v.before[id] = Math.max(0, (v.before[id] || 0) - plates); } return true;
}
const putBack = o => { if (!o.food) return; const s = S(), v = V(); for (const id of o.food.ids) { s.pantry[id] = (s.pantry[id] || 0) + o.food.plates; if (v.before) v.before[id] = (v.before[id] || 0) + o.food.plates; } o.food = null; };
// a guest nobody is cooking for any more goes back to the line
function release(o) { const v = V(); putBack(o); v.out = v.out.filter(x => x !== o); o.g.wait = Math.min(o.g.max, o.g.wait + 15); v.queue.push(o.g); ctx.returned(); }
function plated(id, m) {
  const o = find(m[1], id), v = mine(); if (T.done.has(m[1] + id)) return tell(T.done.get(m[1] + id), id); if (!o || !o.food && !reserve(o, m)) { if (o) release(o); post(); return tell(['v', String(m[1]).slice(0, 12), 0], id); }
  const f = o.food, w = workFrom(m, LIFE.touches(S()), f.pick.comps.length), used = f.used; for (const k in w.spots) if (!used.includes(+k)) delete w.spots[k]; S().cash = E.round2(S().cash - .15 * w.made.touch.length); S().bills = E.round2((S().bills || 0) + .15 * w.made.touch.length);
  const made = { ...w.made, recipe: f.recipe, used, plates: f.plates, fresh: f.fresh, swaps: f.swaps, hand: f.hand, form: 0, patience: S().relaxed ? .8 : Math.max(0, o.g.wait) / o.g.max }; v.out = v.out.filter(x => x !== o); o.food = null;
  const r = ctx.served(o.g, made, f.pick, w.spots, nameOf(id)), back = ['v', o.g.key, { q: r.sat, w: r.why.map(x => words(x[1], 90)), t: E.round2(r.paid + r.tip), r: r.right ? 1 : 0, s: r.season, l: words(r.line, 160) }]; T.done.set(o.g.key + id, back); tell(back, id); post(); ctx.over();
}
const seen = () => { if (ctx.screen === 'hub') render(); if (T.showing && !ctx.sheet.hidden) sheet(); };
const ours = {
  no(why) { stop(); showSheet(`<h2>Not this time</h2><p>${O.WHY[why] || O.WHY.off}</p>${btn('closesheet', 'Back', 'go')}`); },
  wait() { if (T) T.wait = true; },
  open(m, back) { if (!T) return; const had = T.all; T.wait = false; T.code = m.code; T.id = m.id; T.all = new Map(m.all.map(([id, n]) => [id, { ...had.get(id), n, gone: 0 }])); if (back) for (const [id, p] of had) if (!T.all.has(id)) T.all.set(id, { ...p, gone: p.gone || Date.now() }); people(); if (back) return welcome(); X.fx('ding'); sheet(); render(); },
  say(m) {
    if (!T) return; const p = T.all.get(m.id);
    if (m.k === 'j') { T.all.set(m.id, { ...p, n: m.name, gone: 0 }); people(); welcome(m.id); if (!p) { X.fx('door'); toast(`${m.name} is here to help.`); } seen(); }
    else if (m.k === 'l') { if (p) { p.gone = Date.now(); T.steps.delete(m.id); if (!mine()) T.all.delete(m.id); people(); seen(); post(); } }
    else if (m.k === 'u' && p) {
      const v = mine(), [k, key] = m.v;
      if (k === 'q') { p.quit = 1; for (const o of v ? v.out.filter(o => o.by === m.id) : []) release(o); T.all.delete(m.id); people(); toast(`${p.n} has gone home.`); seen(); post(); }
      else if (k === 's' && has(STEP, String(key))) { T.steps.set(m.id, key); post(); }
      else if (k === 'p') plated(m.id, m.v);
      else if (k === 'h') helped(m.id, p, m.v);
      else if (!v) return;
      else if (k === 'jd') { const x = v.got && v.jobs?.[m.v[2]] === m.id && v.queue[0]?.key === key && v.pick && jobIn(m.v, LIFE.touches(S()), v.pick.comps.length); if (x) { v.got[m.v[2]] = x; X.fx('ding'); if (v.phase === 'wait') ctx.gather(); } }
      else if (k === 'jn') takeBack(m.id, `${p.n} cannot right now. It is back with you.`);
      else if (k === 'c') { const at = v.queue.findIndex(g => g.key === key); if (at > 0 && !v.out.some(o => o.by === m.id)) { const [g] = v.queue.splice(at, 1); v.out.push({ g, by: m.id }); ctx.sync(); } T.told = ''; post(); }
      else if (k === 'k') { const o = find(key, m.id); if (o && !o.food && !reserve(o, m.v)) release(o); post(); }
      else if (k === 'f') { const o = find(key, m.id); if (o) release(o); post(); }
    }
  },
  lost(why) { if (!T) return; for (const o of mine()?.out || []) release(o); stop(); toast(why === 'today' ? O.WHY.today : 'The line to your friends dropped. You can open the kitchen again.'); if (ctx.screen === 'hub') render(); },
};
// friends' guests lose patience like yours do. A friend whose phone went quiet has half a minute to come back
function tend(dt) {
  if (!T?.host) return; const v = mine(); if (!v) return;
  for (const o of [...v.out]) { const p = T.all.get(o.by); if (!p || p.gone && Date.now() - p.gone > 30000) { toast(`${p?.n || 'Your friend'} lost the connection. Their guest is back in line.`); if (p) T.all.delete(o.by); release(o); post(); continue; } if (!S().relaxed && (o.g.wait -= dt) <= -5) { putBack(o); v.out = v.out.filter(x => x !== o); ctx.lost(o.g); post(); ctx.over(); if (!mine()) return; } }
  for (const id of new Set(Object.values(v.jobs || {}))) { const p = T.all.get(id); if (!p || p.gone && Date.now() - p.gone > 6000) takeBack(id, 'The line dropped, so that job is yours again.'); }
  if (v.phase !== T.phase) { T.phase = v.phase; post(); } const n = v.queue.length + '|' + v.coming.length; if (n !== T.line) { T.line = n; post(); }
}
function closed(report, log) { if (!T?.host) return; const L = team(log); T.steps.clear(); if (L.length > 1 || L[0]?.[0] !== nameOf(1)) report.team = L; const m = ['e', { d: report.day, s: report.served, l: report.lost, t: L.slice(0, 6) }]; for (const [id, p] of [...T.all]) if (p.gone) T.all.delete(id); people(); tell(m); T.told = ''; post(); }
const teamList = L => `<div class="sheetlike"><h3>Who cooked</h3>${L.map(([n, k, a]) => `<div class="row between"><b>${esc(n)}</b><span>${k} table${k === 1 ? '' : 's'}, ${a} on average</span></div>`).join('')}</div>`;
function sheet() {
  T.showing = true; const L = [...T.all].filter(([, p]) => !p.gone).sort((a, b) => a[0] - b[0]);
  showSheet(`<div class="row between"><h2>Kitchen ${T.code}</h2><span>${L.length} of 4</span></div>${T.wait ? '<p><b>Getting the line back.</b></p>' : ''}<div class="sheetlike">${L.map(([id, p]) => `<p><b>${esc(p.n)}</b>${id === T.id ? ', you' : ''}</p>${id !== T.id ? btn('cooptrust', p.trust ? 'Helping you set up' : 'Let them help set up', '', `${wide} data-id="${id}" aria-pressed="${!!p.trust}"`) : ''}`).join('')}</div>${L.some(([, p]) => p.trust) ? `<p class="small">Before you open they can spend up to $${BUDGET} a day on food for you, cut ahead, interview people and move the furniture. You do the hiring. Nothing else.</p>` : ''}
  <p class="small">${L.length > 1 ? `More hands bring more people: about ${E.guestCount(S())} plates tonight. Buy enough for them.` : 'Send the code. They show up here when they join, before you open or in the middle of the night.'}</p>${L.length < 4 ? btn('coopsend', 'Send the code', L.length < 2 ? 'go' : 'dark') : ''}${btn('closesheet', ctx.screen === 'service' ? 'Back to work' : 'Done', L.length < 2 ? 'dark' : 'go')}${btn('coopstop', 'Close the kitchen to friends', 'plain')}`);
}
const start = () => showSheet(`<h2>Run it together</h2><p>Up to three friends work a night in ${esc(S().name)}, each on their own phone. They take guests from your line, cook them and send the plate to your pass.</p><p class="small">The money, the reputation and the save stay with you. Your friends take home a little pay.</p>${ctx.nameBox()}${btn('coopopen', 'Open the kitchen', 'go')}${btn('closesheet', 'Not now', 'dark')}`);
const able = () => O.can() && S()?.day > 1;
// on the Tonight page
const card = () => { if (!able() || T && !T.host) return ''; if (!T) return S().day < 4 ? '' : btn('coopnew', 'Work tonight with friends', '', 'style="width:100%;margin-top:10px"'); const L = up(); return `<div class="sheetlike stack hot"><div class="row between"><h3>Kitchen ${T.code || ''}</h3><span>${L.length ? `${L.length + 1} of 4` : ''}</span></div><p class="small">${L.length ? `${esc(L.map(([, p]) => p.n).join(' and '))} ${L.length > 1 ? 'are' : 'is'} ready. Open the doors when you are.` : 'Nobody is here yet.'}</p>${btn('coopsheet', L.length ? 'Who is here' : 'Send the code', 'dark', wide)}</div>`; };
const friends = () => !O.can() ? '' : `<div class="sheetlike stack"><h3>Run a restaurant together</h3><p class="small">Friends work a night in your place, or you work in theirs. Same guests, same pantry, everybody cooking at once.</p>${T ? btn('coopsheet', `Kitchen ${T.code}`, 'go', wide) : able() ? `<div class="two">${btn('coopnew', 'Invite friends', 'dark')}${btn('netcode', 'I have a code')}</div>` : `<p class="small">Get through your first night, then invite them.</p>${btn('netcode', 'I have a code', '', wide)}`}</div>`;
// one line over the picture while you cook
function pulse() { if (!T) return ''; if (T.wait) return 'Getting the line back'; if (!T.host && T.away) return `${nameOf(1)} lost the connection`; const L = up(); return L.map(([id]) => `${nameOf(id)}: ${doing(id)}`).slice(0, 3).join('. '); }

// ---------- a friend's phone ----------
const ask = m => O.say(['u', m]), pass = () => V()?.help ? V() : null, rest = () => (T?.board?.tickets || []).filter(t => t.key !== pass()?.queue[0]?.key), looks = L => L.map(t => (T.faces.has(t.key) || T.faces.set(t.key, ctx.faces(t)), { ...t, ...T.faces.get(t.key) }));
function join(m, name) { T = { host: false, code: m.code, id: m.id, name, all: new Map(m.all.map(([id, n]) => [id, { n, gone: 0 }])), faces: new Map(), did: [] }; O.pass(theirs); closeSheet(); if (!T.all.has(1)) { T.away = true; } showSheet(`<h2>Going in the back door</h2><p>This takes a second or two.</p>${btn('coopleave', 'Never mind', 'plain')}`); }
const boss = () => esc(nameOf(1));
const theirs = {
  no(why) { ours.no(why); }, wait() { if (T) { T.wait = true; } },
  open(m) { if (!T) return; T.wait = false; T.id = m.id; const had = T.all; T.all = new Map(m.all.map(([id, n]) => [id, { n, gone: 0 }])); T.away = !T.all.has(1); if (T.away) T.all.set(1, had.get(1) || { n: 'Your friend', gone: 1 }); people(); if (T.plate) ask(T.plate); T.step = ''; if (ctx.screen === 'shift') render(); },
  say(m) {
    if (!T) return;
    if (m.k === 'j') { const had = T.all.get(m.id); T.all.set(m.id, { n: m.name, gone: 0 }); if (m.id === 1) { T.away = false; if (T.plate) ask(T.plate); T.step = ''; } else if (!had) toast(`${m.name} is here to help.`); people(); if (ctx.screen === 'shift') render(); }
    else if (m.k === 'l') { const p = T.all.get(m.id); if (p) p.gone = 1; if (m.id === 1) T.away = true; else T.all.delete(m.id); people(); if (ctx.screen === 'shift') render(); }
    else if (m.k === 'n' && m.id === 1) hear(m.v);
  },
  lost(why) { if (!T) return; leave(); toast(why === 'today' ? O.WHY.today : 'The connection dropped, and it did not come back.'); },
};
function hear(m) {
  const k = m[0];
  if (k === 'r') { let p = null; try { p = obj(m[1]) ? F.placeIn(m[1]) : null; } catch { } if (!p) return; p.state.seed = int(m[2], 0, 1e12, 7); T.room = p.state; T.fresh = true; }
  else if (k === 'm') { const x = menuIn(m); if (x) { T.kitchen = x; } }
  else if (k === 'b') { if (T.kitchen && T.room) { const b = boardIn(m, T.kitchen.ings); if (b) board(b); } }
  else if (k === 'j') jobCome(m);
  else if (k === 'jx') { if (pass()?.job?.key === m[1]) { home(); toast(`${nameOf(1)} took it back.`); } }
  else if (k === 'w') { const sat = int(m[2], 0, 100, 0); T.did.push([sat, -1]); toast(`That guest gave the plate ${sat}. You had a hand in it.`); }
  else if (k === 'no') toast(words(m[1], 90));
  else if (k === 'v') answer(m[1], obj(m[2]) ? m[2] : null);
  else if (k === 'e' && obj(m[1])) nightOver(m[1]);
  else if (k === 'z') { const n = nameOf(1); leave(); showSheet(`<h2>${esc(n)} closed the kitchen</h2><p>Thanks for the help.</p>${btn('closesheet', 'Done', 'go')}`); }
}
function board(b) {
  const first = !T.board, was = T.board?.open; T.board = b;
  if (T.fresh) { T.fresh = false; const s = T.room, x = T.kitchen; Object.assign(s, { name: x.name, custom: x.custom, recipes: x.recipes, menu: x.recipes.map(r => r.id), guided: 0, seenHelp: { taught: 1, service: 1 }, crew: [], day: b.day }); s.stats.served = 9; if (!ctx.borrowed) { ctx.borrow(s); } else if (!pass()) ctx.borrow(s); }
  const s = S(); s.day = b.day; s.relaxed = b.relaxed; const cooking = pass() && V().made && !T.plate; if (!cooking) s.pantry = { ...b.stock }; else for (const id in b.stock) if (!V().made.used.some(k => V().made.recipe.comps[k].ing === id)) s.pantry[id] = b.stock[id];
  if (first) { closeSheet(); T.fresh = false; people(); X.play(BAND.pick(s), s.seed); X.fx('door'); ctx.go('shift', 'watch'); }
  if (b.open && was === false) { T.over = null; W.setView('watch'); T.did = []; T.faces.clear(); X.fx('door'); }
  const v = pass(), t = v && b.tickets.find(t => t.key === v.queue[0]?.key);
  if (v?.job) { if (!t && !v.job.ahead || v.job.ahead && b.open) { home(); toast(v.job.ahead ? 'The doors just opened.' : 'That guest is gone.'); } }
  else if (v && v.phase !== 'result' && (!t || t.by !== T.id)) { const gone = !t; home(); X.fx('sad'); toast(gone ? 'They gave up waiting.' : 'That guest went back to the line.'); }
  else if (v && t) v.queue[0].wait = Math.min(v.queue[0].wait, t.wait + 6);
  const got = !v && T.asked && b.tickets.find(t => t.key === T.asked); if (got) { if (got.by === T.id) { T.asked = ''; X.fx('ding'); return ctx.help(looks([got])[0]); } if (got.by) { T.asked = ''; toast('Somebody else got there first.'); } } else if (T.asked) T.asked = '';
  ctx.sync(looks(rest())); if (ctx.screen === 'shift') render(); else if (v?.phase === 'order' && ctx.sheet.hidden) render();
}
// one or two jobs on somebody else's dish
function jobCome(m) {
  const key = String(m[1]).slice(0, 12), t = T.board?.tickets.find(t => t.key === key), pick = Number.isInteger(m[2]) && T.kitchen?.recipes[m[2]], list = CHORE.filter(p => Array.isArray(m[5]) && m[5].includes(p)), x = pick && dishFrom(T.kitchen.recipes, T.kitchen.ings, m.slice(0, 2).concat(m[2], [m[3]], [m[4]]));
  if (pass() || T.asked || !t || !x || !list.length || ctx.screen !== 'shift') return ask(['jn', key]); closeSheet(); X.fx('ding'); toast(`${nameOf(1)} needs you on ${list.map(p => DO[p].toLowerCase()).join(' and ')}.`); T.moving = false; ctx.job({ g: looks([t])[0], pick, used: x.used, recipe: x.recipe, list, key });
}
const jobSay = p => { const v = pass(); v.job.ahead ? ask(['h', 'c', v.job.at, v.made.prep]) : ask(jobOut(v.job.key, p, v)); };
const jobHead = () => { const v = pass(), g = v.queue[0]; return `<p class="small"><b>For ${v.job.ahead ? 'tonight' : esc((ctx.called(g) || 'a guest').split(',')[0])}.</b> ${v.job.ahead ? esc(v.pick.name) : `“${esc(g.order.plain)}”`}</p>${btn('coopgive', v.job.ahead ? 'Stop' : 'Give it back', 'plain')}`; };
// getting ready: only if the owner said you may
const mayHelp = () => T.board?.trust.includes(T.id) && !T.board.open;
const cuts = r => r.comps.some(c => { const i = E.ing(c.ing, S().custom); return i.cut || STOVE.KNEAD.has(i.id); });
function ready() {
  const b = T.board, x = T.kitchen, p = T.page || 'shop', s = S(); return `<div class="scrollx">${Object.entries({ shop: 'Shopping', cut: 'Cut ahead', hire: 'Hiring', move: 'Furniture' }).map(([k, l]) => btn('cooppage', l, '', `data-id="${k}" aria-pressed="${p === k}"`)).join('')}</div>${p === 'shop' ? `<p class="small">${usd(b.left$)} left to spend for ${boss()} today.</p>${x.ings.map((id, k) => { const i = E.ing(id, s.custom), c = b.price[id]; return `<div class="row between"><span class="grow"><b>${esc(i.name)}</b><br><span class="small">${b.stock[id] || 'None'} in the kitchen</span></span>${btn('coopbuy', c ? `Buy, ${usd(c)}` : 'Not sold here', '', `data-k="${k}" ${c && c <= b.left$ ? '' : 'disabled'} aria-label="Buy one ${esc(i.name)}"`)}</div>`; }).join('')}`
  : p === 'cut' ? `<p class="small">Cut now, and the next ${READY} times ${boss()} cooks that dish, the cutting is done. Do it well: your score counts.</p>${x.recipes.map((r, k) => `<div class="row between"><span class="grow"><b>${esc(r.name)}</b>${b.cut[k] ? `<br><span class="small">Done for the next ${b.cut[k]}</span>` : ''}</span>${cuts(r) ? btn('coopcut', b.cut[k] ? 'Cut again' : 'Start', '', `data-k="${k}"`) : '<span class="small">Nothing to cut</span>'}</div>`).join('')}`
  : p === 'hire' ? `<p class="small">Talk to them for ${boss()}, and put in a word for the good ones. ${boss()} decides who is hired.</p>${b.jobs.map(c => `<div class="item stack"><div class="row between"><b>${esc(c.name)}</b><span>${usd(c.wage)} a night</span></div><p class="small">${D.PERSONAS[c.persona][0]}. ${D.PERSONAS[c.persona][1]}</p>${c.asked ? `${c.quirk ? `<p>${TOWN.QUIRKS[c.quirk][0]}</p>` : ''}<p class="small"><b>${c.quirk ? `${TOWN.QUIRKS[c.quirk][1]}. ` : ''}Skill ${c.skill}.</b></p>` : `<p class="small">Skill looks ${LOOKS[c.skill] || LOOKS[0]}. Talk to them to be sure.</p>`}${c.asked ? btn('coopword', c.word === T.name ? 'You said yes to them' : c.word ? `${esc(c.word)} said yes to them` : 'Say yes to them', c.word ? 'dark' : '', `data-k="${c.seed}" aria-pressed="${!!c.word}"`) : btn('cooptalk', 'Interview', '', `data-k="${c.seed}"`)}</div>`).join('') || '<p>Nobody is looking for work here today, or the crew is full.</p>'}`
  : `<p>Drag anything in the picture. ${boss()} sees it move.</p>`}`;
}
const move = { get on() { return !!(T && !T.host && ctx.screen === 'shift' && mayHelp() && T.page === 'move'); }, done(k) { const it = S().room.items[k]; if (it) ask(['h', 'm', k, it.type, r2(it.x), r2(it.y)]); } };
function home() { ctx.drop(); T.plate = null; T.asked = ''; ctx.go('shift', 'watch'); ctx.sync(looks(rest())); }
// what the owner's phone made of your plate
function answer(key, r) {
  const v = pass(); if (!T.plate || T.plate[1] !== key) return; T.plate = null; if (!v || v.queue[0]?.key !== key) return; if (!r) { home(); return toast('They had already left.'); }
  const sat = int(r.q, 0, 100, 0); T.did.push([sat, v.dish]); v.res = { sat, why: (Array.isArray(r.w) ? r.w : []).slice(0, 3).map(t => words(t, 90)).filter(Boolean), money: r2(num(r.t, 0, 9999, 0)), season: int(r.s, 0, 100, 0) }; ctx.react(sat, r.r === 1, words(r.l, 160) || 'Thank you.');
}
function nightOver(e) { const mineDid = T.did, good = mineDid.filter(x => x[0] >= 60).length, own = ctx.real, late = own && own.me.shift === own.day, gain = own && !late ? pay(good) : 0; if (gain) { own.cash = E.round2(own.cash + gain); own.me.shift = own.day; ctx.keep(); } T.over = { day: int(e.d, 1, 99999, 1), served: int(e.s, 0, 999, 0), lost: int(e.l, 0, 999, 0), team: teamIn(e.t), gain, late: late && good, dishes: [...new Set(mineDid.filter(x => x[0] >= 70).map(x => x[1]))].filter(k => k >= 0 && F.plain(T.kitchen.recipes[k])) }; if (pass()) home(); X.fx('win'); ctx.go('shift', 'watch'); }
function leave() { const was = T; if (!was) return; if (!was.host) ask(['q']); stop(); if (was.board) ctx.giveBack(); else closeSheet(); }
function view() {
  const b = T.board, o = T.over, L = b?.tickets || [], who = up(); const out = btn('coopleave', 'Go home', 'plain', wide);
  if (T.away) return `<div class="stack"><h2>Waiting for ${boss()}</h2><p>The restaurant is on their phone, and it lost the connection. Everything picks up where it was when they are back.</p>${out}</div>`;
  if (o && !b.open) { const own = ctx.real, took = own && own.me.took === own.day; return `<div class="stack"><h2>Day ${o.day} is done</h2><p>${o.served} plate${o.served === 1 ? '' : 's'} served at ${esc(S().name)}${o.lost ? `, ${o.lost} lost` : ''}.</p>${teamList(o.team)}${o.gain ? `<p><b>${boss()} paid you ${usd(o.gain)}.</b> It is in the till at ${esc(own.name)}.</p>` : o.late ? '<p class="small">You already took pay home today. This one was for love.</p>' : ''}${own && o.dishes.length ? `<div class="sheetlike stack"><h3>Take a recipe home</h3>${took ? '<p class="small">You learned something today already.</p>' : o.dishes.map(k => { const r = T.kitchen.recipes[k]; return `<div class="row between"><b>${esc(r.name)}</b>${ctx.has(r) ? '<span class="small">In your book</span>' : btn('cooplearn', 'Learn it', '', `data-k="${k}"`)}</div>`; }).join('')}</div>` : ''}<p class="small">Stay for another night. It starts when ${boss()} opens the doors.</p>${out}</div>`; }
  if (!b.open) return `<div class="stack"><h2>${esc(S().name)}</h2><p>${boss()} is getting ready for day ${b.day}. The guests come when the doors open.</p>${mayHelp() ? ready() : ''}${who.length > 1 ? `<div class="sheetlike">${who.map(([, p]) => `<p><b>${esc(p.n)}</b></p>`).join('')}</div>` : ''}<h3>On the menu</h3>${S().recipes.map(r => `<div class="item"><b>${esc(r.name)}</b><p class="small">${r.comps.map(c => esc(E.ing(c.ing, S().custom).name)).join(', ')}</p></div>`).join('')}${out}</div>`;
  const free = L.filter(t => !t.by), busy = L.filter(t => t.by);
  return `<div class="stack"><div class="row between"><h2>${free.length ? 'Who is next?' : 'Nobody is free yet'}</h2><span>${b.served} served</span></div>${free.map(t => btn('cooptake', `<b>${esc(ctx.called(t) || 'A guest')}${t.party > 1 ? `, table of ${t.party}` : ''}</b><span>${T.asked === t.key ? 'Asking' : 'Take it'}</span><small>“${esc(t.order.line)}”</small><i class="bar"><i data-t="${t.key}"></i></i>`, 'dish', `data-id="${t.key}" ${T.asked ? 'disabled' : ''}`)).join('') || `<p class="small">${b.left ? `${b.left} more on the way. The first one in line is ${boss()}’s.` : 'The last guests are being looked after.'}</p>`}${busy.length ? `<div class="sheetlike">${busy.map(t => `<div class="row between small"><b>${esc(nameOf(t.by))}</b><span>${esc(doing(t.by))}, for ${esc((ctx.called(t) || 'a guest').split(',')[0])}</span></div>`).join('')}</div>` : ''}${out}</div>`;
}
const result = () => { const r = V().res, m = V().made; return r ? `<div class="stack"><div class="row between"><h2>${r.sat >= 85 ? 'They loved it' : r.sat >= 60 ? 'Happy guest' : r.sat >= 40 ? 'Just okay' : 'Not good'}</h2><span class="big">${r.sat}</span></div><p><b>${r.money ? `${usd(r.money)} for ${esc(S().name)}` : 'They did not pay'}</b></p>${r.why.length ? `<ul>${r.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}<p class="small dim">Cutting ${m.prep}, cooking ${m.cook}, seasoning ${r.season}, plating ${m.plate}</p><div class="foot">${btn('next', 'Back to the line', 'go')}</div></div>` : `<div class="stack"><h2>On the pass</h2><p>${T.away || T.wait ? 'The line dropped. Your plate goes out as soon as it is back.' : `${boss()} is running it out.`}</p></div>`; };
// called as you cook, on either phone
function step(p) { if (!T || T.host || T.step === p || !STEP[p]) return; T.step = p; ask(['s', p]); }
function tick(dt) { if (!T || T.host || !T.board) return; if (ctx.screen !== 'shift') return step(V()?.phase); step('free'); if (T.asked && Date.now() - T.askedAt > SLOW) { T.asked = ''; render(); } if (T.board.relaxed) return; for (const t of T.board.tickets) if (!t.by) { t.wait = Math.max(0, t.wait - dt * .35); const e = document.querySelector(`[data-t="${t.key}"]`); if (e) e.style.width = t.wait / t.max * 100 + '%'; } }
const A = {
  coopnew() { T ? sheet() : start(); }, coopopen() { T = { host: true, code: '', id: 1, all: new Map(), steps: new Map(), done: new Map(), ings: [], menu: [] }; showSheet(`<h2>Unlocking the back door</h2><p>This takes a second or two.</p>${btn('coopstop', 'Stop', 'plain')}`); O.enter(ctx.myName(), '', ours, 's'); }, coopsheet() { if (T?.host) sheet(); },
  coopsend() { ctx.send(O.tag(T.code), `Come and work a night in my restaurant in From Scratch. The kitchen is ${T.code}.`); }, coopstop() { if (!T) return closeSheet(); if (T.host) { for (const o of mine()?.out || []) release(o); tell(['z']); } stop(); closeSheet(); if (ctx.inRoom()) W.drawStaff(S()); render(); if (mine()) ctx.over(); },
  coopleave() { closeSheet(); leave(); }, cooptake(d) { if (T.asked) return; T.asked = d.id; T.askedAt = Date.now(); if (!ask(['c', d.id])) { T.asked = ''; toast('One moment, getting the line back.'); } render(); },
  coopwho(d) { const v = mine(); if (!v) return; const L = [0, ...idle().map(([id]) => id)], j = v.jobs ||= {}; j[d.p] = L[(L.indexOf(j[d.p] || 0) + 1) % L.length]; render(); }, coopmine() { const v = mine(); if (v?.phase !== 'wait') return; const id = v.jobs[v.waitFor]; delete v.jobs[v.waitFor]; if (v.plan) delete v.plan[v.waitFor]; if (!CHORE.some(p => v.jobs[p] === id && !v.got[p])) tell(['jx', v.queue[0].key], id); ctx.gather(); },
  cooptrust(d) { const p = T?.all.get(+d.id); if (!p) return; p.trust = !p.trust; T.told = ''; post(); sheet(); if (ctx.screen === 'hub') render(); },
  cooppage(d) { T.page = d.id; W.setView(d.id === 'move' ? 'decor' : 'watch'); render(true); }, coopbuy(d) { if (ask(['h', 'b', +d.k])) X.fx('cash'); }, coopcut(d) { const r = T.kitchen.recipes[+d.k]; if (!r || !mayHelp() || pass()) return; ctx.job({ g: { key: 'ahead', who: '', order: { kind: 'any', salt: 'normal', line: '', plain: '' }, wait: 999, max: 999, love: 50, look: W.myLook(S()), pals: [] }, pick: r, used: r.comps.map((_, k) => k), recipe: r, list: ['prep'], key: 'ahead', ahead: true, at: +d.k }); },
  cooptalk(d) { if (ask(['h', 'i', +d.k])) X.fx('ding'); }, coopword(d) { ask(['h', 'y', +d.k]); },
  coopgive() { const v = pass(); if (!v?.job) return; if (!v.job.ahead) ask(['jn', v.job.key]); home(); },
  coopback() { const v = pass(); if (!v) return; ask(['f', v.queue[0].key]); home(); },
  cooplearn(d) { const own = ctx.real, r = own && F.borrow(own, T.kitchen.recipes[+d.k], nameOf(1), ctx.newId()); if (!r) return; own.me.took = own.day; ctx.keep(); X.fx('win'); toast(`${r.name} is in your book.`); render(); },
};
return { split, handOut, waiting, praise, jobSay, jobHead, move, A, card, friends, view, result, pulse, tick, tend, closed, opened, teamList, join, post, stop, get on() { return !!T; }, get host() { return !!T?.host; }, get more() { return mine() ? up().length : 0; }, get me() { return T?.host ? nameOf(1) : null; }, get left() { return T?.board ? T.board.left + T.board.tickets.length : 0; },
  // the friend's side of cooking: food is set aside when you start, and the plate goes over when you serve
  began() { const v = pass(); v.dish = S().recipes.indexOf(v.pick); const m = plateOut(v.queue[0].key, v.dish, T.kitchen.ings, v.pick, v.made, v.swap, {}); ask(['k', ...m.slice(1, 5)]); }, sent() { const v = pass(); T.plate = plateOut(v.queue[0].key, v.dish, T.kitchen.ings, v.pick, v.made, v.swap, v.spots); if (!ask(T.plate)) toast('The line dropped. Your plate is safe.'); }, home, rest: () => looks(rest()) };
}
globalThis.COOP = { menuOut, menuIn, ticketOut, ticketIn, boardOut, boardIn, jobsOut, plateOut, dishFrom, workFrom, jobOut, jobIn, CHORE, BUDGET, team, teamIn, pay, STEP, ui };
})();
