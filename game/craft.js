// The one job that belongs to each kind of place: proofing bread, pouring drinks, stacking scoops, making change.
// First the rules, which know nothing about the screen. Then the screens.
(() => {
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, r2 = x => Math.round(x * 100) / 100;
const JOB = { bakery: 'bake', bar: 'pour', icecream: 'scoop', corner: 'change', candy: 'fill', pizza: 'toss', noodle: 'pull', steak: 'carve', seafood: 'shuck', fine: 'flame', diner: 'flip', ...TRADES.AT };
// a plain restaurant pours too, once it has a drinks list
const jobOf = s => JOB[TOWN.typeOf(s).id] || (s.biz.taps?.length ? 'pour' : null);

// ---------- drinks: pour each part up to its line ----------
// name, price, what goes in: [name, color, how full the glass is after it]
const BAR = [['Dark and stormy', 3, [['Ice and lime', '#dff0e0', .22], ['Ginger beer', '#e8c66a', .68], ['Dark rum', '#6a2f1a', .88]]], ['Paloma', 3, [['Tequila', '#f4efd8', .24], ['Grapefruit', '#ff9a8a', .7], ['Soda', '#ffe0d8', .9]]], ['Black and tan', 2.5, [['Pale ale', '#e8a63a', .48], ['Stout', '#2a1712', .86]]], ['House spritz', 3, [['Bitter orange', '#ff6a2a', .3], ['Sparkling wine', '#ffe39a', .74], ['Soda', '#fff3d8', .9]]], ['Zero-proof sunset', 2.5, [['Hibiscus', '#c81f4a', .26], ['Pineapple', '#ffd23f', .64], ['Coconut cream', '#fffaf0', .86]]]];
const COFFEE = [['Latte', 2, [['Espresso', '#3a1c10', .26], ['Steamed milk', '#d9a878', .76], ['Foam', '#fff8ec', .9]]], ['Cortado', 1.75, [['Espresso', '#3a1c10', .42], ['Steamed milk', '#cf9a66', .82]]], ['Mocha', 2.25, [['Chocolate', '#4a2014', .18], ['Espresso', '#2a120a', .42], ['Steamed milk', '#c08a5c', .86]]], ['Matcha latte', 2.25, [['Matcha', '#5f8f2e', .32], ['Oat milk', '#bcd08a', .86]]]];
const JUICE = [['Sunrise', 2, [['Beet', '#a0184a', .26], ['Carrot', '#ff8a2a', .58], ['Orange', '#ffc52e', .88]]], ['Green machine', 2, [['Spinach', '#2f7a34', .34], ['Apple', '#a8cf4a', .7], ['Ginger', '#f0d88a', .84]]], ['Pink cooler', 1.75, [['Watermelon', '#ff5a6e', .56], ['Mint and lime', '#a8e0a0', .86]]]];
const DRINKS = { bar: BAR, cafe: COFFEE, books: COFFEE, juice: JUICE };
const RATE = .36;
const pourStart = d => ({ kind: 'pour', name: d[0], pay: d[1], parts: d[2], k: 0, level: 0, flow: 0, on: false, tops: [], scores: [] });
// the stream takes a moment to get going, so easing off early is part of the skill
function pourStep(p, dt) { if (p.k >= p.parts.length) return; p.flow += ((p.on ? 1 : 0) - p.flow) * Math.min(1, dt * 9); if (p.flow > .02) p.level = Math.min(1.04, p.level + p.flow * RATE * dt); }
// close enough is a perfect pour. Past that, it falls away fast.
const lineScore = off => clamp(Math.round(100 - Math.max(0, Math.abs(off) - .018) * 780), 0, 100);
function pourNext(p) { if (p.k >= p.parts.length || p.level <= (p.tops.at(-1) || 0) + .02) return null; p.on = false; p.flow = 0; const sc = lineScore(p.level - p.parts[p.k][2]); p.scores.push(sc); p.tops.push(p.level); p.k++; return sc; }

// ---------- scoops: let each one go when it is over the last ----------
const FLAVORS = [['Strawberry', '#ff8fa8'], ['Vanilla', '#fff0c8'], ['Pistachio', '#a8cf7a'], ['Chocolate', '#6a3520'], ['Mango', '#ffb52e'], ['Ube', '#8a5ac8'], ['Mint', '#8fe0c0'], ['Black sesame', '#6a6470']];
const scoopStart = r => { const a = [...FLAVORS].sort(() => r() - .5).slice(0, 3); return { kind: 'scoop', name: `${a[0][0]}, ${a[1][0].toLowerCase()} and ${a[2][0].toLowerCase()}`, pay: 2, parts: a, t: r() * 6, at: [], scores: [] }; };
const scoopX = p => Math.sin(p.t * (1.9 + p.at.length * .55)) * .55;
function drop(p) { if (p.at.length >= p.parts.length) return null; const x = scoopX(p), under = [...p.at].reverse().find(v => v != null) ?? 0, off = Math.abs(x - under), fell = off > .3, sc = fell ? 0 : clamp(Math.round(100 - Math.max(0, off - .035) * 300), 25, 100); p.at.push(fell ? null : x); p.scores.push(sc); return sc; }

// ---------- change: count it back exactly ----------
const COINS = [10, 5, 1, .25];
function changeStart(r, due) { due = Math.max(.25, Math.round(due * 4) / 4); const notes = [5, 10, 20, 50, 100].filter(n => n > due), hand = notes[r() < .7 ? 0 : Math.min(1, notes.length - 1)] || Math.ceil((due + 1) / 100) * 100; return { kind: 'change', name: 'change', pay: 0, due, hand, owe: r2(hand - due), out: 0 }; }
const giveCoin = (p, c) => { if (COINS.includes(c) && p.out + c <= p.hand) p.out = r2(p.out + c); return p.out; };
// too little and they notice. Too much and the till notices.
const changeEnd = p => { const d = r2(p.out - p.owe); return { score: d === 0 ? 100 : d < 0 ? 15 : 62, lost: d > 0 ? d : 0, short: d < 0 }; };

// ---------- one good strike: cut on the line, catch the dough, fold the noodles ----------
const NAMES = { steak: ['Carve the steak', '#8a3a2a', '#d9606a'], bbq: ['Slice the brisket', '#3a1c14', '#b0584a'], butcher: ['Cut the chops', '#c8584a', '#f0c8b8'], sushi: ['Slice the fish', '#ff8a5a', '#ffb088'], buffet: ['Carve the roast', '#9a5a30', '#e8a890'], pizza: ['Toss the dough', '#f0dcae', ''], noodle: ['Pull the noodles', '#f2dfa8', ''], seafood: ['Open three oysters', '#8a8f94', ''], fine: ['Flame it at the table', '#ff8a2a', ''], catering: ['Flame the skewers', '#ff8a2a', ''], diner: ['Work the flat-top', '#c8853a', '#f3d9a0'], taqueria: ['Warm the tortillas', '#d9a04a', '#f7e6b8'], donut: ['Turn the doughnuts', '#c8782a', '#f7e2b0'] };
const HITS = { carve: 4, toss: 3, pull: 5 }, tri = v => { const u = v % 2; return u < 1 ? u : 2 - u; };
const hitStart = (kind, type, r) => ({ kind, type, name: NAMES[type]?.[0] || 'Finish it', pay: 0, parts: Array(HITS[kind]).fill(0), t: kind === 'toss' ? 0 : r() * .6, k: 0, scores: [], wob: r() * 6 });
// where the thing is right now, 0 to 1, and how far that is from perfect
const hitPos = p => p.kind === 'carve' ? tri(p.t * (.42 + p.k * .05)) : p.kind === 'toss' ? Math.abs(Math.sin(p.t * (1.9 + p.k * .35))) : .5 - .5 * Math.cos(p.t * (2.4 + p.k * .55));
const hitMark = p => p.kind === 'carve' ? (p.k + 1) / (p.parts.length + 1) : p.kind === 'toss' ? 0 : 1;
const hitScore = p => { const off = Math.abs(hitPos(p) - hitMark(p)), [free, fall] = { carve: [.018, 620], toss: [.16, 170], pull: [.05, 190] }[p.kind]; return clamp(Math.round(100 - Math.max(0, off - free) * fall), 0, 100); };
function strike(p) { if (p.k >= p.parts.length || p.kind === 'toss' && p.t < .6) return null; const s = hitScore(p); (p.at ||= []).push(hitPos(p)); p.scores.push(s); p.k++; if (p.kind !== 'carve') p.t = 0.0001; return s; }

// ---------- oysters: lean on the knife until the shell gives, and not a moment longer ----------
const shuckStart = (type, r) => ({ kind: 'shuck', type, name: NAMES.seafood[0], pay: 0, parts: [0, 1, 2].map(() => .5 + r() * .34), k: 0, level: 0, on: false, scores: [], open: [] });
function shuckStep(p, dt) { if (p.k < p.parts.length && p.on) p.level = Math.min(1.2, p.level + dt * (.34 + p.level * .5)); }
const shuckReady = p => p.k < p.parts.length && p.level >= p.parts[p.k] - .02;
function shuckNext(p) { if (p.k >= p.parts.length || p.level < .12) { p.on = false; p.level = 0; return null; } const off = p.level - p.parts[p.k], s = off < 0 ? clamp(Math.round(100 + (off + .02) * 260), 0, 100) : clamp(Math.round(100 - Math.max(0, off - .09) * 330), 0, 100); p.scores.push(s); p.open.push(s > 35); p.k++; p.on = false; p.level = 0; return s; }

// ---------- the flame: feed it and let it breathe ----------
const FLAME = [.5, .8], FLAMETIME = 6.5, flameStart = (type, r) => ({ kind: 'flame', type, name: NAMES[type]?.[0] || NAMES.fine[0], pay: 0, parts: [0], t: 0, heat: .3, v: 0, on: false, good: 0, gust: r() * 6, scores: [] });
function flameStep(p, dt) { if (p.scores.length) return; p.t += dt; const wind = Math.sin(p.t * 1.7 + p.gust) * .12; p.v += ((p.on ? .75 : -.62) + wind - p.v) * Math.min(1, dt * 5); p.heat = clamp(p.heat + p.v * dt, 0, 1.1); if (p.t > .8 && p.heat >= FLAME[0] && p.heat <= FLAME[1]) p.good += dt; if (p.t >= FLAMETIME) p.scores.push(clamp(Math.round(p.good / (FLAMETIME - .8) * 116), 0, 100)); }

// ---------- three on the flat-top, none of them in step ----------
const flipStart = (type, r) => ({ kind: 'flip', type, name: NAMES[type]?.[0] || NAMES.diner[0], pay: 0, parts: [0, 1, 2], L: [.2, .27, .235].sort(() => r() - .5).map(v => ({ v: v * (.94 + r() * .12), a: 0, b: 0, at: 'a' })), scores: [] });
function flipStep(p, dt) { for (const x of p.L) if (x.at !== 'done') x[x.at] = Math.min(2, x[x.at] + x.v * dt); }
const flipWord = x => { const v = x.at === 'b' ? x.b : x.a; return v < .5 ? ['Pale', 0] : v < .86 ? ['Coloring', 0] : v <= 1.16 ? ['Golden', 1] : v < 1.5 ? ['Too dark', 2] : ['Burnt', 2]; };
function turn(p, k) { const x = p.L[k]; if (!x || x.at === 'done') return null; if (x.at === 'a') { x.at = 'b'; return 'flip'; } x.at = 'done'; p.scores.push(Math.round((band(x.a, .86, 1.16) + band(x.b, .86, 1.16)) / 2)); return 'done'; }
// ---------- the candy counter: a jar filled to the lines ----------
const SWEETS = [['Sour drops', '#a8d83a'], ['Cinnamon bears', '#dc3a24'], ['Saltwater taffy', '#ffb0d0'], ['Licorice', '#2a2230'], ['Lemon sherbets', '#ffd23f'], ['Butterscotch', '#e0922e'], ['Blue mints', '#7ac8e8'], ['Violet creams', '#8a5ac8']];
const fillStart = r => { const a = [...SWEETS].sort(() => r() - .5).slice(0, 3); let y = 0; return { ...pourStart([`${a[0][0]} and more`, 1.5, a.map(([n, c]) => { y += .2 + r() * .12; return [n, c, r2(y)]; })]), kind: 'pour', jar: true }; };

// ---------- the morning bake: loaves rise at their own pace, and the oven only holds two ----------
const SLOTS = 2, SIZES = [.11, .083, .134, .095];
const bakeStart = r => ({ kind: 'bake', L: SIZES.map(v => ({ v: v * (.92 + r() * .16), rise: 0, bake: 0, at: 'tin' })) });
function bakeStep(b, dt) { for (const x of b.L) if (x.at === 'tin') x.rise = Math.min(2, x.rise + x.v * dt); else if (x.at === 'oven') x.bake = Math.min(2, x.bake + dt * .12); }
const band = (v, lo, hi) => v < lo ? clamp(100 - (lo - v) * 150, 0, 100) : v > hi ? clamp(100 - (v - hi) * 210, 0, 100) : 100, loafScore = x => Math.round(band(x.rise, .88, 1.18) * .5 + band(x.bake, .88, 1.14) * .5);
const loafWord = x => x.at === 'tin' ? x.rise < .5 ? ['Still flat', 0] : x.rise < .88 ? ['Rising', 0] : x.rise <= 1.18 ? ['Domed, ready', 1] : x.rise < 1.5 ? ['Sagging', 2] : ['Collapsed', 2] : x.bake < .5 ? ['Pale', 0] : x.bake < .88 ? ['Coloring', 0] : x.bake <= 1.14 ? ['Golden', 1] : x.bake < 1.45 ? ['Too dark', 2] : ['Burnt', 2];
// in, then out. Returns 'in', 'out', 'full' or null
const slots = s => s.owned.includes('deck') ? 4 : SLOTS;
function moveLoaf(b, k, max = SLOTS) { const x = b.L[k]; if (!x || x.at === 'done') return null; if (x.at === 'oven') { x.at = 'done'; return 'out'; } if (b.L.filter(y => y.at === 'oven').length >= max) return 'full'; x.at = 'oven'; return 'in'; }
const bakeDone = b => b.L.every(x => x.at === 'done'), bakeScore = b => Math.round(mean(b.L.map(loafScore)));
// what a good or bad bake does to the counter and to the mood in the queue. No bake at all changes nothing.
const baked = (s, p = s) => p.biz?.baked?.day === s.day ? clamp(+p.biz.baked.q || 0, 0, 100) : null;
const breadPay = (s, p) => { const q = baked(s, p); return q == null ? 1 : .72 + q * .004; }, smell = s => { const q = baked(s); return q == null ? 1 : 1 + (q - 50) / 600; };
const needsBake = s => jobOf(s) === 'bake' && !!LIFE.planOf(s) && baked(s) == null;

// ---------- at the table ----------
// roughly six guests in ten want one. Drivers and the judge never do.
const wants = (s, g) => { const j = jobOf(s); return !!j && j !== 'bake' && s.day > 1 && g.order?.who !== 'courier' && (TOWN.hash(`${s.seed}|${g.key}`) % 100) < (['bar', 'brewery', 'tea'].includes(TOWN.typeOf(s).id) ? 75 : 58); };
// places that serve drinks as well as their own thing still pour from your drinks list, about half the time
const CUPS = ['cafe', 'books', 'juice', 'tea', 'brewery'];
function start(s, due, r) { const type = TOWN.typeOf(s).id, j = CUPS.includes(type) && s.biz.taps?.length && r() < .5 ? 'pour' : jobOf(s); return j === 'pour' ? pourStart(BRAND.toPour(s, r)) : j === 'fill' ? fillStart(r) : TRADES.is(j) ? TRADES.start(j, r) : HITS[j] ? hitStart(j, type, r) : j === 'shuck' ? shuckStart(type, r) : j === 'flame' ? flameStart(type, r) : j === 'flip' ? flipStart(type, r) : j === 'scoop' ? scoopStart(r) : changeStart(r, due); }
const score = p => p.kind === 'change' ? changeEnd(p).score : Math.round(mean(p.scores)), over = p => p.kind === 'change' ? false : p.scores.length >= p.parts.length;
function result(p, sc = score(p)) { const c = p.kind === 'change' ? changeEnd(p) : null; return { kind: p.kind, name: p.name, score: sc, pay: c ? -c.lost : sc >= 30 ? p.pay : 0, short: !!c?.short }; }
// how it changes what the guest thinks and pays
const DID = { carve: ['Look at those slices. All the same.', 'Who cut this, and with what?'], toss: ['I came for the dough show. I got one.', 'I saw that dough hit the ceiling.'], pull: ['You can taste that these were pulled by hand.', 'These noodles are more like rope.'], shuck: ['Not one bit of shell. Beautiful oysters.', 'I bit down on shell.'], flame: ['The whole room turned around for that flame.', 'You nearly had my eyebrows.'], flip: ['Golden on both sides. That takes a watchful eye.', 'One side is black and the other is raw.'], ...Object.fromEntries(Object.entries(TRADES.JOBS).map(([k, j]) => [k, j.did])) };
function judge(x) {
  if (!x) return { sat: 0, pay: 0, why: [] }; const sat = clamp((x.score - 64) / 36 * 6, -7, 6), n = x.name;
  const why = x.short ? [-14, 'You gave me the wrong change.'] : DID[x.kind] ? x.score >= 86 ? [8, DID[x.kind][0]] : x.score < 45 ? [-8, DID[x.kind][1]] : null : x.kind === 'change' ? x.pay < 0 ? [3, 'You gave me too much. I noticed. I kept it.'] : [4, 'Quick hands on the till.'] : x.score >= 88 ? [8, `That ${x.kind === 'scoop' ? 'cone' : n.toLowerCase()} was perfect.`] : x.score < 45 ? [-8, x.kind === 'scoop' ? 'Half my ice cream is on the floor.' : `Whatever that was, it was not a ${n.toLowerCase()}.`] : null;
  return { sat, pay: x.pay, why: why ? [why] : [] };
}

// ---------- screens ----------
// ctx: S, V (the night), btn, esc, usd, toast, render, X (sound), W (3D), done(result), open()
function ui(ctx) {
  const { btn, esc, usd, toast, render, X, W } = ctx, S = () => ctx.S, V = () => ctx.V; let B = null, wait = 0;
  const word = s => s >= 92 ? 'Right on the line.' : s >= 70 ? 'Close.' : s >= 40 ? 'A bit off.' : 'Way off.';
  const finish = sc => { const v = V(), p = v.side; if (p.end) return; p.end = true; const out = result(p, sc); if (out.kind === 'change' && out.score === 100) v.queue.slice(1).forEach(g => g.wait = Math.min(g.max, g.wait + 5)); setTimeout(() => { if (V() === v && v.side === p && v.phase === 'side') ctx.done(out); }, sc == null && p.kind !== 'change' ? 700 : 150); };
  const server = () => ENGINE.worker(S(), 'server');
  const auto = () => server() ? btn('sideauto', `Let ${esc(server().name)} do it`, 'plain') : '';
  const SAY = { carve: ['Cut when the knife is over the next <b>red line</b>.', 'Cut'], toss: ['Catch the dough as it <b>lands</b>, not while it is up.', 'Catch'], pull: ['Fold when the dough is <b>stretched right out</b>. Every fold doubles the strands.', 'Fold'], shuck: ['Hold to lean on the knife. Let go the moment the <b>shell gives</b>.', 'Lean on it'], flame: ['Hold to feed the flame, let go to calm it. Keep it <b>tall and gold</b>.', 'Feed the flame'] };
  function jobView(p) {
    if (TRADES.is(p.kind)) return TRADES.view(p, ctx, over(p) ? '' : auto()); const done = over(p), head = `<div class="row between"><h2>${esc(p.name)}</h2><span>${p.kind === 'flame' ? '' : p.kind === 'flip' ? `${p.scores.length} of 3 done` : `${Math.min(p.k + 1, p.parts.length)} of ${p.parts.length}`}</span></div>`;
    if (p.kind === 'flip') return `<div class="stack">${head}<p class="small">Turn each one when it is golden, then lift it when the other side is. They do not brown at the same speed.</p><div class="loaves">${p.L.map((x, k) => x.at === 'done' ? `<div class="loaf"><b>${['Left', 'Middle', 'Right'][k]}</b><span class="s1">Off the heat</span></div>` : `<div class="loaf"><b>${['Left', 'Middle', 'Right'][k]}</b><span class="s${flipWord(x)[1]}" id="flip${k}">${flipWord(x)[0]}</span>${btn('turnit', x.at === 'a' ? 'Turn' : 'Lift', x.at === 'a' ? 'dark' : 'go', `data-k="${k}" aria-label="${x.at === 'a' ? 'Turn' : 'Lift'} the ${['left', 'middle', 'right'][k]} one"`)}</div>`).join('')}</div>${done ? '' : auto()}</div>`;
    const [say, verb] = SAY[p.kind]; return `<div class="stack">${head}<p>${done ? 'Send it out.' : say}</p>${['shuck', 'flame'].includes(p.kind) ? `<button class="go" id="pour" ${done ? 'disabled' : ''}>${done ? 'Done' : verb}</button>` : btn('strike', done ? 'Done' : verb, 'go', done ? 'disabled' : '')}${done ? '' : auto()}</div>`;
  }
  // one frame of a shop's own job. It keeps drawing for a moment after the last move, so the result can be seen
  const trade = (p, dt) => { if (!p.end) { const x = TRADES.step(p, dt); if (x?.fx) X.fx(x.fx); if (x?.say) toast(x.say); if (over(p)) { X.fx(score(p) >= 70 ? 'ding' : 'drop'); if (!x?.say) toast(word(score(p))); finish(); render(); } else { TRADES.live(p); if (x) render(); } } W.jobLook(p, 0, dt); };
  return {
    begin(due) { this.run(start(S(), due, ENGINE.rng(TOWN.hash(S().day + V().queue[0].key)))); },
    run(side) { const v = V(); v.side = side; v.phase = 'side'; if (v.side.kind === 'pour') { W.startGlass(v.side.parts); W.setView('bar'); } else if (JOBS3.has(v.side.kind) || TRADES.is(v.side.kind)) { W.startJob(v.side, NAMES[v.side.type]); W.setView('job'); } else if (v.side.kind === 'scoop') { W.startCone(); W.setView('cone'); } else W.setView('guest'); render(true); },
    get baking() { return !!B; },
    bake() { B = bakeStart(ENGINE.rng(S().seed + S().day * 31)); wait = 0; ctx.go('bake', 'bake'); W.startBake(B.L.length); },
    stopBake() { B = null; W.clearStations(); },
    tick(dt) {
      if (B) { bakeStep(B, dt); W.bakeLook(B.L); wait += dt; if (wait > .2) { wait = 0; B.L.forEach((x, k) => { const e = document.querySelector(`#loaf${k}`); if (!e || x.at === 'done') return; const [w, g] = loafWord(x); if (e.textContent !== w) { e.textContent = w; e.className = 's' + g; } }); } return; }
      const p = V()?.side; if (!p) return; if (TRADES.is(p.kind)) return trade(p, dt); if (p.end) return; if (p.kind === 'pour') { pourStep(p, dt); W.glassLook(p); if (p.on && p.level >= 1.04) this.hold(false); if (p.on && Math.random() < dt * 14) X.fx('pour'); } else if (p.kind === 'scoop') { p.t += dt; W.coneLook(p, scoopX(p)); } else if (HITS[p.kind]) { p.t += dt; W.jobLook(p, hitPos(p), dt); } else if (p.kind === 'shuck') { shuckStep(p, dt); W.jobLook(p, shuckReady(p) ? 1 : 0, dt); if (p.on && p.level >= 1.18) this.hold(false); } else if (p.kind === 'flame') { flameStep(p, dt); W.jobLook(p, p.heat >= FLAME[0] && p.heat <= FLAME[1] ? 1 : 0, dt); if (over(p)) { p.on = false; X.fx(p.scores[0] >= 70 ? 'ding' : 'drop'); toast(word(p.scores[0])); finish(); render(); } } else if (p.kind === 'flip') { flipStep(p, dt); W.jobLook(p, 0, dt); wait += dt; if (wait > .2) { wait = 0; p.L.forEach((x, k) => { const e = document.querySelector(`#flip${k}`); if (!e || x.at === 'done') return; const [w, g] = flipWord(x); if (e.textContent !== w) { e.textContent = w; e.className = 's' + g; } }); } }
    },
    hold(on) { const p = V()?.side; if (p && !p.end && !over(p) && p.kind === 'flame') { p.on = on; return; } if (p && !p.end && !over(p) && p.kind === 'shuck') { if (p.on === on) return; if (on) { p.on = true; return; } const s = shuckNext(p); if (s == null) return; X.fx(s >= 70 ? 'ding' : 'sad'); toast(s >= 90 ? 'Clean as a whistle.' : s >= 60 ? 'It opened. A little rough.' : s > 35 ? 'Bits of shell in that one.' : 'Broken.'); if (over(p)) finish(); return render(); } if (p?.kind !== 'pour' || p.end || over(p) || p.on === on) return; if (on) { p.on = true; return; } const s = pourNext(p); p.on = false; if (s == null) return; X.fx(s >= 70 ? 'ding' : 'drop'); toast(word(s)); if (over(p)) finish(); render(); },
    drop() { const p = V()?.side; if (p?.kind !== 'scoop' || p.end) return; const s = drop(p); if (s == null) return; X.fx(s ? 'drop' : 'sad'); toast(s >= 90 ? 'Dead center.' : s ? 'It is holding.' : 'That one is on the floor.'); if (over(p)) finish(); render(); },
    view() {
      const p = V().side; if (p.kind === 'pour') { const x = p.parts[p.k], v = p.jar ? 'scoop' : 'pour'; return `<div class="stack"><div class="row between"><h2>${esc(p.name)}</h2><span>${usd(p.price ?? p.pay)}</span></div><p>${x ? `Hold to ${v} the <b>${esc(x[0].toLowerCase())}</b>. Let go at the line. ${p.parts.length - p.k > 1 ? `${p.parts.length - p.k} to pour.` : 'Last one.'}` : p.jar ? 'Screw the lid on.' : 'Slide it over.'}</p><button class="go" id="pour" ${x ? '' : 'disabled'}>${x ? `${p.jar ? 'Scoop' : 'Pour'} the ${esc(x[0].toLowerCase())}` : 'Done'}</button>${x ? auto() : ''}</div>`; }
      if (p.kind === 'scoop') { const x = p.parts[p.at.length]; return `<div class="stack"><div class="row between"><h2>${['One scoop', 'Two scoops'][p.parts.length - 1] || 'Three scoops'}</h2><span>${usd(p.pay)}</span></div><p>${x ? `Let go of the <b>${esc(x[0].toLowerCase())}</b> when it is over the ${p.at.some(v => v != null) ? 'last scoop' : 'cone'}.` : 'Hand it over before it melts.'}</p>${btn('scoop', x ? 'Drop it' : 'Done', 'go', x ? '' : 'disabled')}${x ? auto() : ''}</div>`; }
      if (p.kind !== 'change') return jobView(p);
      return `<div class="stack"><div class="row between"><h2>Make change</h2><span>From ${usd(p.hand)}</span></div><div class="row between"><p>The bill is <b>${usd(p.due)}</b>.<br><span class="small">Count back what is left of the ${usd(p.hand)}.</span></p><span class="big" id="counted">${usd(p.out)}</span></div><div class="till">${COINS.map(c => btn('coin', c < 1 ? '25¢' : `$${c}`, c < 1 ? 'coin' : '', `data-n="${c}" aria-label="Add ${c < 1 ? '25 cents' : `${c} dollars`}"`)).join('')}</div><div class="row">${btn('coinback', 'Start again')}${btn('givechange', 'Hand it over', 'go grow')}</div>${auto()}</div>`;
    },
    bakeView() { const n = B.L.filter(x => x.at === 'oven').length; return `<div class="stack"><div class="row between"><h2>The morning bake</h2><span>${n} of ${slots(S())} in the oven</span></div><p class="small">Put each loaf in when it has domed. Take it out when it is golden. They do not rise at the same speed.</p><div class="loaves">${B.L.map((x, k) => { const [w, g] = loafWord(x), s = loafScore(x); return x.at === 'done' ? `<div class="loaf"><b>Loaf ${k + 1}</b><span class="s${s >= 70 ? 1 : 2}">${s >= 90 ? 'Beautiful' : s >= 70 ? 'Good' : s >= 45 ? 'Sellable' : 'For the birds'}</span></div>` : `<div class="loaf"><b>Loaf ${k + 1}</b><span class="s${g}" id="loaf${k}">${w}</span>${btn('loaf', x.at === 'oven' ? 'Take out' : 'Put in', x.at === 'oven' ? 'go' : 'dark', `data-k="${k}" aria-label="${x.at === 'oven' ? 'Take out' : 'Put in'} loaf ${k + 1}"`)}</div>`; }).join('')}</div>${bakeDone(B) ? btn('bakedone', 'Open the doors', 'go') : btn('bakeskip', 'Skip it, sell what the oven gives us', 'plain')}</div>`; },
    A: {
      strike() { const p = V()?.side; if (!p || !HITS[p.kind] || p.end || over(p)) return; const s = strike(p); if (s == null) return; X.fx(s >= 70 ? p.kind === 'carve' ? 'chop' : 'push' : 'drop'); toast(s >= 92 ? 'Perfect.' : s >= 70 ? 'Good.' : s >= 40 ? 'A bit off.' : p.kind === 'toss' ? 'Too early. It folded on you.' : 'Way off.'); W.jobHit(p, s); if (over(p)) finish(); render(); },
      trade(d) { const p = V()?.side; if (!p || !TRADES.is(p.kind) || p.end) return; const x = TRADES.act(p, d.k); if (!x) return; X.fx(x.fx); if (x.say) toast(x.say); if (over(p)) finish(); render(); },
      turnit(d) { const p = V()?.side; if (p?.kind !== 'flip' || p.end) return; const r = turn(p, +d.k); if (!r) return; X.fx(r === 'flip' ? 'push' : 'ding'); if (over(p)) { toast(word(score(p))); finish(); } render(); },
      scoop() { ctx.self().drop(); }, sideauto() { const p = V()?.side, w = server(); if (p && w && !p.end) { if (p.kind === 'change') p.out = p.owe; finish(p.kind === 'change' ? undefined : Math.round(clamp(LIFE.hand(S(), w), 30, 95))); } },
      coin(d) { const p = V()?.side; if (p?.kind === 'change' && !p.end) { giveCoin(p, +d.n); X.fx('coin'); document.querySelector('#counted').textContent = usd(p.out); } }, coinback() { const p = V()?.side; if (p?.kind === 'change' && !p.end) { p.out = 0; render(); } },
      givechange() { const p = V()?.side; if (p?.kind !== 'change' || p.end) return; const c = changeEnd(p); X.fx(c.score === 100 ? 'cash' : 'sad'); toast(c.score === 100 ? 'Exact. The line moves up.' : c.short ? `That is ${usd(r2(p.owe - p.out))} short.` : `That is ${usd(c.lost)} too much.`); finish(); },
      loaf(d) { if (!B) return; const r = moveLoaf(B, +d.k, slots(S())); if (r === 'full') return toast(`The oven holds ${slots(S()) > 2 ? 'four' : 'two'}.`); if (r) { X.fx(r === 'in' ? 'push' : 'ding'); W.bakeLook(B.L); render(); } },
      bakedone() { if (!B || !bakeDone(B)) return; const q = bakeScore(B); S().biz.baked = { day: S().day, q }; toast(q >= 85 ? 'The whole street can smell it.' : q >= 60 ? 'A decent bake.' : 'You will have to sell these cheap.'); ctx.open(); }, bakeskip() { if (B) { S().biz.baked = { day: S().day, q: 45 }; ctx.open(); } },
    },
  };
}
const JOBS3 = new Set(['carve', 'toss', 'pull', 'shuck', 'flame', 'flip']);
globalThis.CRAFT = { NAMES, HITS, JOBS3, hitStart, hitPos, hitMark, hitScore, strike, shuckStart, shuckStep, shuckReady, shuckNext, FLAME, FLAMETIME, flameStart, flameStep, flipStart, flipStep, flipWord, turn, fillStart, JOB, jobOf, DRINKS, FLAVORS, COINS, SLOTS, slots, pourStart, pourStep, pourNext, lineScore, scoopStart, scoopX, drop, changeStart, giveCoin, changeEnd, bakeStart, bakeStep, moveLoaf, loafScore, loafWord, bakeDone, bakeScore, baked, breadPay, smell, needsBake, wants, start, score, over, result, judge, ui };
})();
