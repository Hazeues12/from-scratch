// Running the place without touching a pan: your crew (and you, as one of them) make every order where you can see it,
// from the fridge to the table, until the last guest goes home. The first part draws nothing, so Node can test it.
(() => {
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), P = ['prep', 'cook', 'season', 'plate'];
const SECS = { G: 9, P: 8, D: 7, S: 12, T: 10, B: 12 }, KIND = { G: 'grill', P: 'pan', D: 'fryer', S: 'pot', T: 'steamer', B: 'wok' };
const FROM = 3; // the first day you are offered it
// one dish as a list of jobs. foods: [[ingredient, method]], plates: how many of it
// rings: how many burners there are. With one burner it all goes in one pan, with four it gets four
function stages(foods, plates = 1, rings = 4) {
  const cut = foods.filter(([i]) => i.cut).length, hot = foods.filter(([, m]) => m !== 'R').sort((a, b) => (SECS[b[1]] || 8) - (SECS[a[1]] || 8)).slice(0, clamp(rings, 1, 4)), L = [{ k: 'prep', secs: 2.4 + cut * .9 + plates * .4, pose: foods.some(([i]) => i.shape === 'dough' || /dough/.test(i.id)) ? 'knead' : 'chop' }];
  if (hot.length) L.push({ k: 'cook', foods: hot.map(([i, m]) => ({ m, kind: KIND[m], color: i.color, name: i.name, secs: SECS[m] || 8 })) }); L.push({ k: 'season', secs: 1.8 }, { k: 'plate', secs: 2 + plates * .6 }); return L;
}
// how well one part of a dish goes. Your crew is as good as their hands. You are steady, and better at what you have practiced, but
// running a whole room you are never as good as when you stand over one pan.
function hand(s, k, who) { if (!who) return 48; if (who === 'you') return Math.min(74, 52 + 4 * ENGINE.level(s.mastery[k] || 0)); if (!who.station) return 50; return clamp(LIFE.hand(s, who) - (who.station === k ? 0 : 12), 20, 92); }
const over = q => Math.max(0, ...q.stages.flatMap(g => (g.foods || []).map(f => f.over || 0)));
// what the whole plate comes out as. by: stage -> who did it. r: a dice roll per stage
function marks(s, q, r) { const o = {}; for (const k of P) { const L = [...(q.by[k] || [])]; o[k] = clamp(Math.round((L.length ? L.reduce((a, w) => a + hand(s, k, w), 0) / L.length : hand(s, k)) + r() * 14 - 7), 15, 95); } o.cook = clamp(Math.round(o.cook - Math.max(0, over(q) - 5) * 2.5), 10, 95); return o; }
// which dish they get. The better your server listens, the more often it is the right one
function choose(s, order, left, r) { const L = ENGINE.menuRecipes(s).filter(x => left(x) > 0); if (!L.length) return null; const fits = L.filter(x => order.kind === 'any' || (order.id ? order.id === x.id : ENGINE.analyse(x, s.custom).traits.includes(order.trait))), ear = ENGINE.worker(s, 'server') ? .96 : .88, good = fits.length && r() < ear ? fits : L; return [...good].sort((a, b) => ENGINE.analyse(b, s.custom).quality - ENGINE.analyse(a, s.custom).quality)[Math.floor(r() * Math.min(2, good.length))]; }

const DOING = { prep: 'on the board', cook: 'on the stove', season: 'being seasoned', plate: 'being plated', till: 'at the counter' }, WHERE = { floor: 'on the floor', kitchen: 'in back', alley: 'out back', front: 'out front', away: 'down the street' };
function ui(ctx) {
  const { btn, esc, usd, toast, W, X } = ctx, S = () => ctx.S, V = () => ctx.V; let speed = 1, jobs = new Map(), done = [], feed = [], hour = 11, beat = 0, tail = 0, shown = '', tail2 = 0, who1 = null;
  const can = () => S() && S().day >= FROM && !ctx.coop && !PEARL.due(S());
  const on = () => { W.run = true; W.rate = speed; W.floor.setOpen(true); W.drawStaff(S()); W.setView('run'); who1 = null; tail2 = 0; }, off = () => { if (W.run) day(); W.run = false; W.rate = 1; };
  // what the day's chores did for the place. Shown in the closing report
  const day = () => { const x = W.floor.day.result(), s = S(); last = x.done ? { ...x, type: PLACES.typeId(s) } : null; if (x.done && s.biz) s.biz.clean = clamp(s.biz.clean + x.clean, 0, 100); }; let last = null;
  // the closing list. True once it is done, the player has had enough, or everybody is plainly stuck
  const closed = dt => { const D = W.floor.day; D.close(); tail2 += dt; const c = D.closing; return !c || c[0] >= c[1] || tail2 > 100; }, story = () => { const x = last; last = null; if (!x) return null; const g = x.got.map(q => `${q.n} ${q.name.toLowerCase()} from ${q.from} for ${usd(q.pay)}`); return { name: x.left ? 'The closing list' : 'Everything on the list', text: `${x.done} chores done${x.left ? `, ${x.left} left for tomorrow` : ', from the morning set-up to the last mop'}.${g.length ? ` Somebody ran out for ${g.join(' and ')}.` : ''}` }; };
  const note = (who, what, n) => { feed.unshift([who, what, n]); feed.length = Math.min(feed.length, 3); };
  function start() { const v = V(); if (!v || v.contest || v.phase !== 'order' && v.phase !== 'idle' || !can()) return; v.run = 1; v.phase = 'run'; v.pick = v.before = null; v.chat = false; jobs = new Map(); done = []; feed = []; tail = 0; hour = ctx.hour(); v.next = Math.min(v.next, 2); ctx.say(''); W.clearStations(); on(); for (const g of v.queue) take(g); ctx.render(true); }
  // one guest's order, handed to the kitchen
  function take(g) {
    const s = S(), v = V(), r = Math.random, pick = choose(s, g.order, x => ENGINE.portions(s, x) || (x.comps.some(c => s.pantry[c.ing] > 0) ? .5 : 0), r); if (!pick) { v.queue = v.queue.filter(x => x !== g); v.log.push({ lost: true }); note(ctx.called(g), 'found everything sold out', 0); ctx.sync(); return; }
    const care = (ENGINE.worker(s, 'server')?.skill || 60) / 100, used = pick.comps.map((_, k) => k).filter(k => s.pantry[pick.comps[k].ing] > 0 && !(g.order.avoid && ENGINE.tagged(ENGINE.ing(pick.comps[k].ing, s.custom), g.order.avoid) && r() < .75 + care * .25)), ids = used.map(k => pick.comps[k].ing); if (!used.length) { v.queue = v.queue.filter(x => x !== g); v.log.push({ lost: true }); ctx.sync(); return; }
    const plates = Math.max(1, Math.min(g.party || 1, ...ids.map(id => s.pantry[id]))), fresh = ENGINE.freshOf(s, ids); for (const id of ids) s.pantry[id] = Math.max(0, s.pantry[id] - plates);
    const j = { g, pick, used, plates, fresh, ids, band: ENGINE.SALT_BAND[g.order.salt] }; j.q = W.floor.order({ id: g.key, stages: stages(used.map(k => [ENGINE.ing(pick.comps[k].ing, s.custom), pick.comps[k].m]), plates, ENGINE.burners(s)), done: () => done.push(j) }); jobs.set(g.key, j);
  }
  function finish(j) {
    const s = S(), v = V(), { g, pick, used } = j; jobs.delete(g.key); if (!v.queue.includes(g)) return; const m = marks(s, j.q, Math.random), made = { recipe: pick, used, plates: j.plates, fresh: j.fresh, swaps: 0, hand: [], touch: [], serve: 1 + Math.floor(Math.random() * 9999), form: v.form, ...m, salt: (j.band[0] + j.band[1]) / 2 + (100 - m.season) / 100 * .3 * (Math.random() < .5 ? -1 : 1), patience: s.relaxed ? .8 : clamp(g.wait / g.max, 0, 1) }, o = over(j.q); if (o > 8) made.note = 'It sat on the heat too long.'; delete made.season;
    const z = ctx.settle(g, made, pick, ENGINE.judge(s, g.order, made)); v.queue = v.queue.filter(x => x !== g); const spots = W.autoSpots(used.map(k => ENGINE.ing(pick.comps[k].ing, s.custom))), at = Object.fromEntries(used.map((k, i) => [k, spots[i]])); if (z.sat >= 40 || z.stay.in) W.seat(g.key, W.dish(pick, s.custom, used, at, made), g.spot, z.stay); ctx.sync(); X.fx(z.sat >= 60 ? 'cash' : 'ding'); note(ctx.called(g).split(',')[0] || 'Guest', pick.name, z.sat); if (z.paper) v.stories.push({ name: `The crew cooked for ${z.paper.name || 'a critic'}`, text: `“${z.paper.text}”` }); if (z.visa) v.stories.push({ name: `Passport stamped: ${z.visa.country}`, text: `Your crew cooked it. ${z.visa.n} of ${DATA.COUNTRIES.length} places so far.` }); ctx.streak(z.sat); ctx.keep(); ctx.ring(z.paid + z.tip + z.spent);
  }
  const left = () => { const v = V(); return v.coming.length + v.queue.length; };
  function tick(real) {
    const v = V(), s = S(), dt = real * speed; while (done.length) finish(done.shift());
    v.next -= dt; if (v.coming.length && v.next < 3.4 && v.next > 0 && v.queue.length < 5 && v.seenOut !== v.coming[0]) { v.seenOut = v.coming[0]; W.approach(v.coming[0].look); }
    if (v.next <= 0 && v.coming.length && v.queue.length < 5) { const g = v.coming.shift(), gone = v.total - v.coming.length, rush = v.rush && gone > v.rush[0] && gone <= v.rush[1]; v.next = clamp(150 / Math.max(6, v.total), 9, 19) * (rush ? .6 : 1.1); if (ctx.balks(g)) { v.log.push({ lost: true, balk: true }); s.rep = Math.max(0, s.rep - .3); note(ctx.called(g).split(',')[0], 'read the prices and left', 0); X.fx('sad'); } else { v.queue.push(g); X.fx('door'); take(g); ctx.sync(); ctx.keep(); } }
    if (!s.relaxed) for (const g of [...v.queue]) { g.wait -= dt * .5; if (g.wait <= 0) { drop(g); ctx.lose(g); note(ctx.called(g).split(',')[0] || 'Guest', 'gave up waiting', 0); ctx.sync(); } }
    // the clock moves the whole time, a little ahead of the last guest served
    const want = left() ? ctx.hour() : 22; hour += clamp(want - hour, 0, dt * (left() ? .12 : .35)); W.setHour(shopHour()); if (!left()) { tail += dt; if (tail > 3 && !W.floor.orders.length && (W.eating === 0 && tail > 6 || tail > 45) && hour > 21.5 && closed(dt)) return close(); }
    if ((beat -= real) <= 0) { beat = .35; paint(); }
  }
  const drop = g => { const j = jobs.get(g.key); if (!j) return; W.floor.cancel(j.q); jobs.delete(g.key); };
  function close() { off(); ctx.end(); }
  // back in your own hands. Anything still on the stove is started again, so nothing is lost
  function take_over() { const v = V(); if (!v?.run) return; while (done.length) finish(done.shift()); for (const j of jobs.values()) { if (j.q.at < j.q.stages.length) for (const id of j.ids) S().pantry[id] = (S().pantry[id] || 0) + j.plates; W.floor.cancel(j.q); } jobs = new Map(); v.run = 0; v.phase = 'idle'; off(); W.drawStaff(S()); ctx.nextGuest(); }
  const face = n => n >= 85 ? 'loved it' : n >= 60 ? 'happy' : n >= 40 ? 'just okay' : 'not happy';
  const line = q => { const g = q.stages[q.at]; if (!g) return 'on its way'; if (g.k !== 'cook') return g.by ? DOING[g.k] : g.k === 'prep' ? 'next up' : 'waiting for hands'; const n = g.foods.filter(f => f.ring != null && !f.off).length; return n ? `${n} burner${n === 1 ? '' : 's'} going` : 'waiting for a burner'; };
  const who = c => c === 'you' ? 'You' : c?.name?.split(' ')[0];
  const rows = L => L.map(([a, b, c, f]) => `<div class="tkt"><div class="row between"><b>${esc(a)}</b><span class="small">${esc(c)}</span></div><p class="small">${esc(b)}</p><div class="bar"><i style="width:${Math.round(f * 100)}%"></i></div></div>`).join('');
  const past = L => L.length ? `<div class="past">${L.map(([a, b, n]) => `<p class="small"><b>${esc(a)}</b>, ${esc(b)}${n ? `: <b>${face(n)}</b>` : ''}</p>`).join('')}</div>` : '';
  const breaks = () => team();
  const live = () => { const L = [...jobs.values()], v = V(); return `${breaks()}${rows(L.slice(0, 4).map(j => [ctx.called(j.g).split(',')[0] || 'Guest', j.pick.name, line(j.q), Math.min(1, (j.q.at + .3) / j.q.stages.length)]))}${L.length ? '' : `<p>${v.coming.length ? 'Somebody is on the way in.' : W.eating ? 'The last tables are finishing up.' : 'The doors are shut. Now the real cleaning.'}</p>`}${past(feed)}`; };
  const shopHour = () => SHIFT.at(PLACES.typeId(S()), (hour - 11) / 11) + Math.min(1, tail2 / 60);
  const SEE = [['run', 'Floor'], ['galley', 'Kitchen'], ['alley', 'Out back'], ['watch', 'Window']];
  // everybody at work and what they are doing. Tap one and the camera goes where they go
  const team = () => { const L = W.crewNow(), c = W.floor.day.closing, f = L[who1]; if (f && W.view !== f.view) W.setView(f.view); document.querySelectorAll('.runp .seg button').forEach(b => b.setAttribute('aria-pressed', String(W.view === b.dataset.id))); return `${c && c[1] ? `<p class="small"><b>Closing list</b>, ${c[0]} of ${c[1]} done</p>` : ''}<div class="team">${L.map(x => btn('runwho', `<b>${esc(x.job === 'you' ? 'You' : x.staff?.name?.split(' ')[0] || 'Helper')}</b><span>${esc(x.doing || WHERE[x.at])}</span>`, '', `data-id="${x.k}" aria-pressed="${who1 === x.k}"`)).join('')}</div>`; };
  // the same panel for a kitchen and a shop
  const panel = (title, body, over, back = S().biz && PLACES.floorShop(S())) => `<div class="stack runp"><div class="row between"><h2>${title}</h2><div class="pace" role="group" aria-label="Speed">${[1, 2, 4].map(n => btn('runspeed', n + '×', '', `data-n="${n}" aria-pressed="${speed === n}" aria-label="${n} times speed"`)).join('')}</div></div><div class="seg" role="group" aria-label="Where to look">${SEE.map(([k, l]) => btn('runview', back && k === 'galley' ? 'Stock' : l, '', `data-id="${k}" aria-pressed="${W.view === k}"`)).join('')}</div><div id="runlive">${body}</div>${W.floor.day.closing ? btn('rungo', 'Lock up now', 'dark', 'style="width:100%"') : btn(over, 'Take over', 'dark', 'style="width:100%"')}</div>`;
  // never swap a button out from under a finger
  let down = 0; addEventListener('pointerdown', () => { down = performance.now(); }, true); for (const e of ['pointerup', 'pointercancel']) addEventListener(e, () => setTimeout(() => { down = 0; }, 80), true);
  const put = h => { if (h === shown || down && performance.now() - down < 1500) return; const e = document.getElementById('runlive'); if (e) { shown = h; e.innerHTML = h; } };
  function paint() { put(live()); }
  const view = () => { shown = ''; return panel('Open for business', live(), 'runstop'); };
  const A = { runstart() { start(); }, runstop() { take_over(); }, runspeed(d) { speed = clamp(+d.n || 1, 1, 4); if (W.run) W.rate = speed; ctx.render(); }, rungo() { tail2 = 999; }, runwho(d) { who1 = who1 === +d.id ? null : +d.id; const f = W.crewNow()[who1]; if (f) W.setView(f.view); ctx.render(); }, runview(d) { if (!SEE.some(x => x[0] === d.id)) return; who1 = null; W.setView(d.id); ctx.render(); } };
  return { can, start, tick, view, panel, rows, past, breaks, put, on, off, A, closed, story, get after() { return Math.min(1, tail2 / 60); }, get speed() { return speed; }, get hour() { return hour; }, quit() { jobs = new Map(); done = []; off(); } };
}
globalThis.RUN = { FROM, SECS, stages, hand, marks, choose, ui };
})();
