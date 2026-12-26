// The parts of the game that are about people and places rather than plates: how the kitchen is laid out,
// what guests remember, what the crew want, the one decision each kind of business makes, and your own life.
// Loads after town.js and calls engine.js only while the game runs. No drawing here, so Node can test it.
(() => {
const D = DATA, N = TOWN, E = () => globalThis.ENGINE;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), r2 = v => Math.round(v * 100) / 100, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k), num = (v, d) => Number.isFinite(v) ? v : d;
const { rnd, hash } = N, pick = (a, r) => a[Math.floor(r() * a.length)];

// ---------- the kitchen floor: seven stations on a grid, and somebody has to walk between them ----------
const GW = 7, GH = 4, STATION = { sink: 'Sink', fridge: 'Fridge', shelf: 'Dry goods', board: 'Cutting board', stove: 'Stove', spice: 'Seasoning', pass: 'The pass' };
const KIT = { sink: [5, 0], fridge: [1, 0], shelf: [2, 0], board: [1, 3], stove: [5, 3], spice: [6, 1], pass: [3, 3] };
const kitOf = p => { const k = p.biz?.kit, seen = new Set(), out = {}; for (const id in STATION) { const v = k?.[id], ok = Array.isArray(v) && v[0] >= 0 && v[0] < GW && v[1] >= 0 && v[1] < GH && v.every(Number.isInteger) && !seen.has(v.join()) && (id !== 'pass' || v[1] === GH - 1); if (!ok) return JSON.parse(JSON.stringify(KIT)); seen.add(v.join()); out[id] = [...v]; } return out; };
// the pass is the hatch to the dining room, so it stays on the front wall. Everything else goes anywhere.
function moveStation(s, id, x, y) {
  const k = kitOf(s); if (!k[id] || x < 0 || y < 0 || x >= GW || y >= GH) return false; if (id === 'pass' && y !== GH - 1) return 'front';
  const other = Object.keys(k).find(o => o !== id && k[o][0] === x && k[o][1] === y); if (other === 'pass' && k[id][1] !== GH - 1) return 'front'; if (other) k[other] = k[id]; k[id] = [x, y]; s.biz.kit = k; return true;
}
const beside = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1, NEXT = [[1, 0], [-1, 0], [0, 1], [0, -1]];
// the shortest walk from where you stand to a spot in reach of a station. null when something is in the way.
function walkTo(k, from, id) {
  const full = new Set(Object.values(k).map(String)), goal = k[id], q = from ? [[from]] : [], seen = new Set(from ? [String(from)] : []); if (!from) for (const [a, b] of NEXT) { const t = [goal[0] + a, goal[1] + b]; if (t[0] >= 0 && t[1] >= 0 && t[0] < GW && t[1] < GH && !full.has(String(t))) return [t]; } if (!from) return null;
  while (q.length) { const w = q.shift(), t = w[w.length - 1]; if (beside(t, goal)) return w; for (const [a, b] of NEXT) { const n = [t[0] + a, t[1] + b]; if (n[0] < 0 || n[1] < 0 || n[0] >= GW || n[1] >= GH || full.has(String(n)) || seen.has(String(n))) continue; seen.add(String(n)); q.push([...w, n]); } } return null;
}
const BLOCKED = 9, STEP = .3;
// Where one dish takes you, station by station. legs: { phase: { steps, tiles } }
function route(p, recipe) {
  const k = kitOf(p), foods = recipe ? recipe.comps.map(c => [E().ing(c.ing, p.custom), c.m]).filter(x => x[0]) : null, cold = !foods || foods.some(([i]) => ['meat', 'sea', 'dairy', 'veg', 'fruit', 'egg'].includes(i.kind)), dry = !foods || foods.some(([i]) => !['meat', 'sea', 'dairy', 'veg', 'fruit', 'egg'].includes(i.kind)), hot = !foods || foods.some(x => x[1] !== 'R'), cuts = !foods || foods.some(([i]) => i.cut || globalThis.STOVE?.KNEAD.has(i.id));
  const plan = [['prep', ['sink', ...(cold ? ['fridge'] : []), ...(dry ? ['shelf'] : []), ...(cuts ? ['board'] : [])]], ['cook', hot ? ['stove'] : []], ['season', ['spice']], ['plate', ['pass']]], legs = {}, stops = []; let blocked = false, steps = 0, longest = ['', 0], prev = 'pass';
  // start where the last plate went out, on the side of the pass you can actually leave from
  const starts = NEXT.map(([a, b]) => [k.pass[0] + a, k.pass[1] + b]).filter(t => t[0] >= 0 && t[1] >= 0 && t[0] < GW && t[1] < GH && !Object.values(k).some(v => String(v) === String(t))); let at = starts.sort((a, b) => (walkTo(k, a, 'sink')?.length ?? 99) - (walkTo(k, b, 'sink')?.length ?? 99))[0] || null; if (!at) blocked = true;
  for (const [phase, ids] of plan) { const leg = legs[phase] = { steps: 0, tiles: at ? [at] : [] }; for (const id of ids) { const w = at && walkTo(k, at, id), n = w ? w.length - 1 : BLOCKED; if (!w) blocked = true; else { leg.tiles.push(...w.slice(1)); at = w[w.length - 1]; } leg.steps += n; steps += n; stops.push([id, n]); if (n > longest[1]) longest = [`${prev}|${id}`, n]; prev = id; } }
  return { steps, legs, stops, blocked, longest, kit: k };
}
const PAR = 18, flow = p => clamp((PAR - route(p).steps) / 11, -1, 1);   // -1 slows a crew down, 0 is what you started with, 1 is as good as it gets
const hotFridge = p => { const k = kitOf(p); return beside(k.fridge, k.stove); }, cleanBoard = p => { const k = kitOf(p); return beside(k.sink, k.board); };
function kitchenNotes(p) {
  const x = route(p), out = []; if (x.blocked) out.push('Something is boxed in. Leave a clear tile next to every station.');
  if (!x.blocked && x.longest[1] > 2) { const [a, b] = x.longest[0].split('|'); out.push(`The longest walk is ${STATION[a].toLowerCase()} to ${STATION[b].toLowerCase()}, ${x.longest[1]} steps.`); }
  if (hotFridge(p)) out.push('The fridge is next to the stove, so it runs all night. That is $2 more on the power bill.'); if (cleanBoard(p)) out.push('The sink is right by the cutting board. The place stays cleaner.');
  if (!out.length || !x.blocked && x.steps <= 6) out.push('Everything is within reach. A crew would fly in here.'); return out;
}

// ---------- guests have habits, a favorite seat, and a memory ----------
const PLACE = { booth: 'in a booth', table: 'at a small table', stool: 'up at the counter', armchair: 'in an armchair', plant: 'by the plants', fish: 'by the fish tank', jukebox: 'next to the jukebox', pendant: 'under a lamp', rug: 'where there is a rug' };
const STORY = { odette: 'armchair', theo: 'stool', dez: 'jukebox', varga: 'table', junie: 'fish' };
const habit = (s, area, k) => { const r = rnd('habit', s.seed, area, k), start = Math.floor(r() * 7), n = 3 + Math.floor(r() * 3); return { days: Array.from({ length: n }, (_, j) => (start + j) % 7).sort(), dry: r() < .35, spot: pick(Object.keys(PLACE), r) }; };
const outTonight = (s, area, k, t) => { const h = habit(s, area, k); return (h.days.includes((t.day - 1) % 7) ? 1.25 : .3) * (h.dry && ['rain', 'storm', 'snow'].includes(t.weather) ? .35 : 1); };
const dayWords = days => { const w = days.map(d => N.WEEK[d].slice(0, 3)); return w.length > 1 ? `${w.slice(0, -1).join(', ')} and ${w[w.length - 1]}` : w[0]; };
const spotOf = (s, g) => g.reg ? STORY[g.reg.id] : g.local ? habit(s, N.areaOf(s.place), g.local.k).spot : null;
const hasSpot = (s, spot) => spot === 'stool' || s.room.items.some(i => i.type === spot);
// what somebody who has eaten here before still thinks about
const recall = m => m && m[2] ? { dish: m[2], price: m[3], sat: m[4], day: m[5], lost: !!m[6] } : null;
function keepMemory(s, m, sat, more) { if (!more) return m; if (more.dish) { m[2] = more.dish; m[3] = more.price; m[4] = sat; m[5] = s.day; m[6] = 0; } else if (more.lost && m[2]) m[6] = 1; return m; }
const when = (s, day) => { const n = s.day - day; return n <= 1 ? 'last night' : n < 7 ? `on ${N.WEEK[(day - 1) % 7]}` : n < 14 ? 'last week' : 'a while back'; };
// their order, when the last visit shapes it. Returns null when it does not.
function askAgain(s, last, menu, r) {
  if (!last) return null; const m = menu.find(x => x.id === last.dish), at = when(s, last.day);
  if (last.lost) return { lead: 'I ran out of time waiting on my last visit. I am trying again.' };
  if (!m) return last.sat >= 75 && r() < .5 ? { lead: 'The dish I had last time is not on the menu. Shame.' } : null;
  if (last.sat < 45) return { lead: `The ${m.name} ${at} was not good. One more chance.`, wary: true };
  if (last.sat >= 72 && r() < .55) return { id: m.id, first: `The ${m.name} again, please. I have been thinking about it since ${at.replace(/^on /, '')}.`, was: last.price }; return null;
}

// ---------- the crew: what each of them is working toward, and who they get on with ----------
const GOALS = {
  stove: ['Wants to run the stove', '12 nights cooking', 12, '{n} runs the stove now like it was built around them.'], lead: ['Wants to run a place', '8 nights as manager', 8, '{n} framed their first schedule. They are not going anywhere.'],
  study: ['Takes night classes', '3 nights off', 3, '{n} passed the exam. The certificate is taped inside their locker.'], save: ['Saving for a car', '$260 in wages', 260, '{n} drove to work today. They made everybody come outside and look.'],
  learn: ['Wants to learn the whole trade', 'Train them 3 times', 3, '{n} can do any job in this kitchen, and knows it.'], own: ['Wants a place of their own', '22 nights here', 22, ''], proud: ['Wants to be part of something good', '8 nights above 75', 8, '{n} told their family to come and eat here. All of them.'] };
const goalOf = c => has(GOALS, c.goal) ? c.goal : Object.keys(GOALS)[hash(`goal|${c.name}|${c.seed}`) % 7];
const bond = (a, b) => { const x = hash([a.seed, b.seed].sort((p, q) => p - q).join('+')) % 100, met = Math.min(a.days || 0, b.days || 0); if (a.peace?.includes(b.seed)) return met > 6 ? 1 : 0; return x < 24 + Math.min(16, met) ? 1 : x > 84 ? -1 : 0; };
const mates = (p, c) => p.crew.filter(o => o !== c && o.station !== 'rest').map(o => [o, bond(c, o)]).filter(x => x[1]);
// friends cover for each other, rivals get in each other's way
const team = (p, c) => c.station === 'rest' ? 0 : clamp(mates(p, c).reduce((a, x) => a + (x[1] > 0 ? 2.5 : -4), 0), -8, 7), hand = (p, c) => clamp(N.hand(c) + team(p, c), 15, 99);
function makePeace(p, c) { for (const [o, b] of mates(p, c)) if (b < 0) { (c.peace ||= []).push(o.seed); (o.peace ||= []).push(c.seed); c.mood = Math.min(100, N.mood(c) + 4); o.mood = Math.min(100, N.mood(o) + 4); return o; } return null; }
const step = (c, id, n = 1) => { if (!c.won && goalOf(c) === id) c.g = r2((c.g || 0) + n); };
function goalNight(s, p, ctx) {
  const news = []; for (const c of p.crew) {
    const id = goalOf(c); if (c.won) continue; if (id === 'stove' && c.station === 'cook' || id === 'lead' && c.station === 'manager' || id === 'study' && c.station === 'rest' || id === 'own' && c.station !== 'rest' || id === 'proud' && c.station !== 'rest' && ctx.sat >= 75) step(c, id); if (id === 'save') step(c, id, c.wage);
    if ((c.g || 0) < GOALS[id][2]) continue; if (id === 'own') { if (!s.ask) s.ask = { name: c.name, seed: c.seed, day: s.day }; continue; }
    c.won = true; c.skill = Math.min(97, c.skill + 4); c.mood = Math.min(100, N.mood(c) + 22); news.push(GOALS[id][3].replace('{n}', c.name)); } return news;
}
const STAKE = 300;
// someone you trained wants to open their own place. Back them and they send a little home every night.
function answerAsk(s, yes) {
  const a = s.ask, p = [s, ...Object.values(s.away)].find(p => p.crew.some(c => c.seed === a?.seed && c.name === a.name)), c = p?.crew.find(c => c.seed === a.seed && c.name === a.name); if (yes && c && s.cash < STAKE) return 'cash'; s.ask = null; if (!c) return null;
  if (yes) { s.cash = r2(s.cash - STAKE); s.bills = r2((s.bills || 0) + STAKE); p.crew.splice(p.crew.indexOf(c), 1); (s.partners ||= []).push({ n: c.name, k: Math.round(6 + (c.skill - 60) * .15), day: s.day }); s.rep = Math.min(100, s.rep + 4); return 'backed'; }
  c.mood = Math.max(5, N.mood(c) - 14); c.g = 8; return 'stayed';
}

// ---------- every kind of business has its own decision to make before the doors open ----------
const KIND = { restaurant: 'chef', steak: 'age', noodle: 'pot', truck: 'park', bakery: 'batch', sweets: 'batch', icecream: 'batch', juice: 'batch', deli: 'batch', diner: 'special', bar: 'event', pizza: 'boxes', seafood: 'catch', cafe: 'event', books: 'event', music: 'event', grocer: 'window', florist: 'window', clothes: 'window', toys: 'window', bbq: 'batch', buffet: 'special', fine: 'chef', sushi: 'catch', taqueria: 'special', donut: 'batch', tea: 'event', brewery: 'batch', catering: 'boxes', butcher: 'batch', market: 'window', corner: 'window', candy: 'batch' };
const kindOf = (s, p = s) => { const t = N.typeOf(s, p); return KIND[t.id] || (t.shelf >= 2 ? 'window' : t.shelf >= 1 ? 'event' : 'chef'); };
const planOf = (s, p = s) => p.biz.plan && p.biz.plan.day === s.day ? p.biz.plan : null;
const wet = t => ['rain', 'storm', 'snow'].includes(t.weather);
const PARK = [
  ['curb', 'Your own street', 0, () => 1, [], null, 'Nobody has to look for you.'], ['plaza', 'Office plaza', 12, d => d < 5 ? 1.32 : .55, ['bready', 'veggie'], 'worker', 'Lunch crowd from the towers. Dead at the weekend.'],
  ['ball', 'Outside the ballpark', 18, (d, t, game) => game ? 1.6 : .5, ['smoky', 'crispy'], 'friends', 'All or nothing.'], ['market', 'The night market', 15, d => d >= 4 ? 1.42 : .7, ['spicy', 'seafood'], 'tourist', 'Strings of lights from Friday to Sunday.'],
  ['river', 'Riverside park', 8, (d, t) => wet(t) ? .45 : t.weather === 'heat' ? 1.45 : 1.18, ['sweet', 'crispy'], 'family', 'Lovely, when it is dry.'], ['ward', 'The hospital gate', 6, () => 1.1, ['brothy', 'spicy'], 'night', 'Somebody is always coming off a shift.'] ];
const BATCH = { bakery: ['The morning bake', 'loaves', 'loaf', .9, 2.3, t => wet(t) ? 1.15 : 1], sweets: ['Tonight’s pastry case', 'pastries', 'pastry', 1.2, 2.9, t => t.busy > 1.1 ? 1.35 : .9], icecream: ['Churn before opening', 'tubs', 'tub', 1, 2.7, t => t.weather === 'heat' ? 1.9 : t.sid === 'su' ? 1.35 : t.sid === 'wi' ? .5 : wet(t) ? .6 : 1], juice: ['Press ahead', 'bottles', 'bottle', .8, 2.1, t => t.weather === 'heat' ? 1.7 : wet(t) ? .6 : 1], deli: ['Sandwiches for the case', 'sandwiches', 'sandwich', 1.6, 3.3, (t, d) => d < 5 ? 1.25 : .7], bbq: ['What goes in the smoker', 'portions of brisket', 'portion', 1.7, 3.5, (t, d) => d >= 4 ? 1.4 : .8], donut: ['The first batch', 'doughnuts', 'doughnut', .7, 1.9, (t, d) => (d < 5 ? 1.2 : .9) * (wet(t) ? 1.15 : 1)], brewery: ['Tap a cask', 'pints', 'pint', 1.3, 3, (t, d) => (d >= 4 ? 1.45 : .75) * (t.weather === 'heat' ? 1.2 : 1)], butcher: ['Sausages for the case', 'links', 'link', 1.5, 3.2, (t, d) => t.weather === 'heat' || d >= 4 ? 1.35 : .85], candy: ['Fudge on the marble', 'squares of fudge', 'square', .8, 2.2, t => t.hol ? 1.7 : t.sid === 'wi' ? 1.3 : .95] };
const wantBatch = (s, p, t) => (5 + p.rep / 8 + p.biz.size) * t.busy * BATCH[N.typeOf(s, p).id][5](t, (t.day - 1) % 7);
const EVENT = { quiet: ['Keep it quiet', 0, 1, [], 'Regular night. People read, people talk low.', null, .95], mic: ['Open mic', 14, 1.26, ['crispy', 'spicy'], 'Loud, young and hungry. Best from Thursday on.', d => d >= 3, 1.12], club: ['Reading club', 8, 1.16, ['sweet', 'bready'], 'Slow talkers who order twice. Best early in the week.', d => d < 3, 1.3], listen: ['Listening party', 18, 1.3, ['sweet', 'rich'], 'A whole record, start to finish. Best when it rains.', (d, t) => wet(t), 1.2] };
const game = (s, day) => rnd('game', s.seed, day)() < .36, AGE = 6, AGED = 36;
const catchOf = (s, day = s.day) => { const r = rnd('catch', s.seed, day), L = Object.values(D.ING).filter(i => i.kind === 'sea' && !/dried|paste|roe|salt/i.test(i.name)), out = []; while (out.length < 3) { const i = pick(L, r); if (!out.includes(i)) out.push(i); } return out; };
const readyCuts = (s, p = s) => (p.biz.rack || []).filter(x => s.day - x.day >= AGE).reduce((a, x) => a + x.n, 0);
// What the card on the Tonight tab says. options: { id, name, text, cost }
function plan(s) {
  const kind = kindOf(s), t = N.today(s), d = (t.day - 1) % 7, ty = N.typeOf(s), on = planOf(s), menu = E().menuRecipes(s), base = { kind, on: on?.id ?? null };
  if (kind === 'park') { const L = PARK.filter((p, k) => k === 0 || (hash(`${s.seed}|${s.day}|${p[0]}`) % 100) < 62); return { ...base, title: 'Where are you parking?', text: `${game(s, s.day) ? 'There is a home game tonight.' : 'No game tonight.'} ${t.week}, ${t.sky.toLowerCase()}.`, options: L.map(p => ({ id: p[0], name: p[1], cost: p[2], text: `${p[6]}${p[4].length ? ` They like ${p[4].map(x => D.TRAITS[x][0]).join(' and ')}.` : ''}` })) }; }
  if (kind === 'batch') { const b = BATCH[ty.id], n = wantBatch(s, s, t); return { ...base, title: b[0], text: `${b[1][0].toUpperCase() + b[1].slice(1)} sell over the counter while you cook. On a day like this, somewhere around ${Math.max(1, Math.round(n * .8))} to ${Math.round(n * 1.25)}. Whatever is left goes for scraps.`, options: [.7, 1, 1.4, 2].map((k, j) => Math.max(3, Math.round((5 + s.rep / 8 + s.biz.size) * k)) + j).map(n => ({ id: String(n), name: `${n} ${b[1]}`, cost: r2(n * b[3]), text: `Sell for $${b[4].toFixed(2)} each.` })) }; }
  if (kind === 'pot') { const n = s.biz.pot?.n || 0; return { ...base, title: 'The master broth', text: n ? `It has been going for ${n} night${n === 1 ? '' : 's'}. Every bowl gets ${Math.round(potBoost(s))} better. Miss a night and it is gone.` : 'Keep one pot going, night after night, and every noodle or soup you serve gets deeper.', options: [{ id: 'feed', name: 'Feed the pot', cost: 4, text: 'Bones, onion, patience.' }] }; }
  if (kind === 'age') { const L = s.biz.rack || [], next = L.filter(x => s.day - x.day < AGE).map(x => AGE - (s.day - x.day)).sort((a, b) => a - b)[0], n = readyCuts(s); return { ...base, title: 'The aging room', text: `${n ? `${n} cut${n === 1 ? '' : 's'} ready. They go out with your next meat dishes, for a better plate and a fifth more on the bill.` : 'Beef laid down tonight is ready in six nights. It eats better, and sells for a fifth more.'}${next ? ` More in ${next} night${next === 1 ? '' : 's'}.` : ''}`, options: L.reduce((a, x) => a + x.n, 0) >= 24 ? [] : [{ id: 'lay', name: 'Lay down six cuts', cost: AGED, text: 'Money now, steak next week. Spoils after eighteen nights.' }] }; }
  if (kind === 'special') return { ...base, title: 'The blue plate special', text: 'One dish, a quarter off, on the board out front. It fills the room, and most of them order it.', options: menu.slice(0, 6).map(r => ({ id: r.id, name: r.name, cost: 0, text: `$${(E().priceAt(s, r) * .75).toFixed(2)} tonight.` })) };
  if (kind === 'boxes') return { ...base, title: 'How far will you deliver?', text: 'Drivers do not need a seat and do not care how it is plated. They do care about time.', options: [{ id: 'none', name: 'Dining room only', cost: 0, text: 'All your attention stays inside.' }, { id: 'near', name: 'Around the block', cost: 4, text: 'Two more plates.' }, { id: 'far', name: 'All over town', cost: 11, text: 'Four more plates, and drivers in a hurry.' }] };
  if (kind === 'catch') return { ...base, title: 'The boats are in', text: 'Buy off the dock and it is the freshest food in town. Any dish with it in tonight tastes like it.', options: catchOf(s).map(i => ({ id: i.id, name: i.name, cost: r2(N.priceOf(s, i) * .55 * 8), text: `Eight portions at about half price.${menu.some(r => r.comps.some(c => c.ing === i.id)) ? ' It is on your menu.' : ''}` })) };
  if (kind === 'event') return { ...base, title: 'What is on tonight?', text: `${t.week}, ${t.sky.toLowerCase()}. The same thing twice in one week draws half as many.`, options: Object.entries(EVENT).map(([id, e]) => ({ id, name: e[0], cost: e[1], text: e[4] })) };
  if (kind === 'window') return { ...base, title: 'What goes in the window?', text: `Whatever is in the window sells about twice as fast. Think about the date and the weather. ${t.season.name}, ${t.sky.toLowerCase()}${N.ahead(s, 4).length ? `, and ${N.ahead(s, 4)[0].name} ${N.ahead(s, 4)[0].in ? 'is close' : 'is today'}` : ''}.`, options: Object.entries(D.GROUPS).filter(([g]) => Object.keys(s.biz.shelf).some(id => N.goodOf(s, id)?.group === g)).map(([id, l]) => ({ id, name: l, cost: 0, text: `${Object.keys(s.biz.shelf).filter(x => N.goodOf(s, x)?.group === id).length} on your shelves.` })) };
  return { ...base, title: 'The chef’s table', text: 'One party books the table by the kitchen. They pay double, and they expect a plate worth it: 80 or better. Fall short and they pay less, and talk.', options: [{ id: 'chef', name: 'Take the booking', cost: 0, text: 'Best plate you have, on time.' }, { id: 'none', name: 'Not tonight', cost: 0, text: 'Same menu for everybody.' }] };
}
function choose(s, id) {
  const p = plan(s), o = p.options.find(o => o.id === String(id)); if (!o || p.on != null && (planOf(s).paid > 0 || p.on === o.id)) return false; if (s.cash < o.cost) return 'cash';
  if (o.cost) { s.cash = r2(s.cash - o.cost); s.bills = r2((s.bills || 0) + o.cost); } s.biz.plan = { day: s.day, id: o.id, paid: o.cost };
  if (p.kind === 'age') (s.biz.rack ||= []).push({ day: s.day, n: 6 });
  if (p.kind === 'catch') { const had = s.pantry[id] || 0, f = E().freshness(s, id); (s.fresh ||= {})[id] = Math.round((had * f + 800) / (had + 8)); s.pantry[id] = had + 8; }
  if (p.kind === 'event') { const L = s.biz.shows || []; s.biz.plan.stale = L.some(x => x[0] === id && s.day - x[1] < 6); s.biz.shows = [[id, s.day], ...L].slice(0, 6); } return true;
}
const potBoost = p => Math.min(8, (p.biz.pot?.n || 0) * .8);
// how tonight's decision changes the size of the crowd
function crowdMult(s) {
  const me = s.me?.late === s.day && s.me.lateAt === s.place ? .78 : 1, on = planOf(s); if (!on) return me; const t = N.today(s), d = (t.day - 1) % 7, k = kindOf(s);
  if (k === 'park') { const p = PARK.find(p => p[0] === on.id); return me * (p ? p[3](d, t, game(s, s.day)) : 1); } if (k === 'special') return me * 1.2;
  if (k === 'event') { const e = EVENT[on.id]; return me * (e ? 1 + (e[2] - 1) * (on.stale ? .5 : 1) * (e[5]?.(d, t) === false ? .35 : 1) : 1); } return me;
}
// extra plates that never sit down
const couriers = s => (s.owned.includes('phone') ? 2 : 0) + (kindOf(s) === 'boxes' ? { near: 2, far: 4 }[planOf(s)?.id] || 0 : 0), extraPlates = s => couriers(s) + (s.owned.includes('drive') ? 2 : 0) + (s.owned.includes('lane') ? 4 : 0), hatchOf = p => p.owned?.includes('drive') && p.biz.type !== 'truck' ? p.biz.front.win || 'right' : '';
const pull = s => { const on = planOf(s), k = kindOf(s); return on && k === 'park' ? PARK.find(p => p[0] === on.id) : on && k === 'event' ? [0, 0, 0, 0, EVENT[on.id]?.[3] || [], null] : null; };
const windowOf = (s, p) => kindOf(s, p) === 'window' ? planOf(s, p)?.id : null;
const linger = s => CRAFT.smell(s) * (s.owned.includes('restroom') ? 1.08 : 1) * (kindOf(s) === 'event' ? EVENT[planOf(s)?.id]?.[6] || 1 : 1);
// what it does to one plate: { sat, pay, why }
function plateBoost(s, order, recipe, info, plates) {
  const out = { sat: 0, pay: 1, rep: 0, why: [] }, on = planOf(s), k = kindOf(s);
  if (k === 'pot' && potBoost(s) >= 1 && info.traits.some(t => t === 'brothy' || t === 'noodle')) { out.sat += potBoost(s); out.why.push([potBoost(s) + 3, 'That broth has been going for days. You can tell.']); }
  if (k === 'age' && info.traits.includes('meaty') && readyCuts(s) > 0) { out.sat += 7; out.pay = 1.2; out.cuts = Math.min(plates, readyCuts(s)); out.why.push([10, 'Now that is aged beef.']); }
  if (k === 'special' && on?.id === recipe.id) { out.sat += 3; out.pay = .75; } if (k === 'catch' && on && recipe.comps.some(c => c.ing === on.id)) { out.sat += 5; out.why.push([8, 'This was swimming this morning.']); } return out;
}
function useCuts(s, n) { for (const x of (s.biz.rack || []).filter(x => s.day - x.day >= AGE)) { const k = Math.min(n, x.n); x.n -= k; n -= k; } if (s.biz.rack) s.biz.rack = s.biz.rack.filter(x => x.n > 0); }
// the end of the night for tonight's decision. cash is money still to come in.
function planNight(s, r) {
  const k = kindOf(s), on = planOf(s), out = { cash: 0, label: '', news: [] };
  if (k === 'pot') { if (on) { s.biz.pot = { n: (s.biz.pot?.n || 0) + 1 }; } else if (s.biz.pot?.n) { if (s.biz.pot.n > 2) out.news.push('The broth went cold. You will have to start the pot again.'); s.biz.pot = { n: 0 }; } }
  if (k === 'age' && s.biz.rack) { const bad = s.biz.rack.filter(x => s.day - x.day >= 18).reduce((a, x) => a + x.n, 0); if (bad) { out.news.push(`${bad} aged cut${bad === 1 ? '' : 's'} went too far and had to go.`); s.biz.rack = s.biz.rack.filter(x => s.day - x.day < 18); } }
  if (k === 'batch' && on) { const b = BATCH[N.typeOf(s).id], n = +on.id, want = Math.round(wantBatch(s, s, N.today(s)) * (.8 + r() * .45)), sold = Math.min(n, want), left = n - sold; out.cash = r2(sold * b[4] * CRAFT.breadPay(s, s) + left * b[3] * .15); out.label = `${sold} of ${n} ${b[1]}`; out.news.push(left > 2 ? `${left} ${b[1]} were left at closing.` : want > n + 2 ? `You sold out of ${b[1]}. ${want - n} more people asked.` : `You called the ${b[1]} just right.`); }
  return out;
}

// ---------- you ----------
const HOMES = [['A cot in the back', 0, 'You hear the fridge all night.'], ['A room over the laundromat', 350, 'Warm, and it smells of soap.'], ['An apartment with a window', 1200, 'Morning light. A door that closes.'], ['A house with a porch', 4000, 'Somewhere for people to come over to.'], ['A loft in the old mill', 0, 'Brick walls, tall windows, and an echo when you laugh.'], ['The big house on the hill', 0, 'You still get lost looking for the bathroom.']];
const newMe = seed => ({ energy: 82, stress: 12, home: 0, flavors: [], been: {}, tasted: {}, met: {}, trophies: 0, out: 0, seed: seed % 997 });
function fixMe(m, seed) { const n = newMe(seed); if (!m || typeof m !== 'object') return n; const o = { ...n, ...m }; o.energy = clamp(num(o.energy, 82), 0, 100); o.stress = clamp(num(o.stress, 12), 0, 100); o.home = clamp(Math.floor(num(o.home, 0)), 0, 5); o.trophies = Math.max(0, num(o.trophies, 0)); o.out = num(o.out, 0); o.seed = num(o.seed, n.seed); o.flavors = (Array.isArray(o.flavors) ? o.flavors : []).filter(f => has(FLAVOR, f)); for (const k of ['been', 'tasted', 'met']) if (!o[k] || typeof o[k] !== 'object' || Array.isArray(o[k])) o[k] = {}; return o; }
// Rested and calm shows up on the plate. So does the other thing. Runs from about -1.5 to .6
const form = s => { const m = s.me; return m ? r2(clamp((m.energy - 38) / 55, -1, .6) - Math.max(0, (m.stress - 55) / 60)) : 0; };
const feel = s => { const m = s.me, f = form(s); return m.energy < 22 ? 'Running on fumes' : m.stress > 74 ? 'Burning out' : f < -.25 ? 'Worn down' : f < .3 ? 'All right' : 'Rested and sharp'; };
function workNight(s, { plates, lost, sat, off }) {
  const m = s.me ||= newMe(s.seed); if (off) { m.energy = clamp(m.energy + 14, 0, 100); m.stress = clamp(m.stress - 10, 0, 100); return; }
  m.energy = clamp(m.energy - Math.min(26, 7 + plates * .85) - (s.biz.hours === 'long' ? 8 : s.biz.hours === 'short' ? -4 : 0), 0, 100); m.stress = clamp(m.stress + Math.min(12, lost * 2.5) + (plates && sat < 55 ? 4 : 0) + (s.tab > 120 ? 2 : 0) + (plates > 15 ? 2 : 0) - (sat > 80 ? 4 : 0) - 3, 0, 100);
}
// Closing time to morning. Going out costs you some of the night.
function sleep(s, early) { const m = s.me; if (m.slept === s.day) return null; m.slept = s.day; const worn = m.energy; m.energy = clamp(m.energy + (early ? 32 : m.out === s.day ? 13 : 21) + m.home * 3 + Math.round((globalThis.ROOTS?.comfort(s) || 0) * 6), 0, 100); m.stress = clamp(m.stress - (early ? 9 : 2) - m.home - (globalThis.ROOTS?.comfort(s) || 0) * 3, 0, 100); if (worn < 6 && !early) { m.late = s.day; m.lateAt = s.place; return 'late'; } return null; }
const nextHome = s => s.me.live || s.me.home >= 3 ? null : HOMES[s.me.home + 1];
function buyHome(s) { const h = nextHome(s); if (!h || s.cash < h[1]) return false; s.cash = r2(s.cash - h[1]); s.bills = r2((s.bills || 0) + h[1]); s.me.home++; s.me.stress = Math.max(0, s.me.stress - 15); return h; }

// Flavors you pick up away from work. Each becomes a finishing touch at the seasoning station.
const FLAVOR = { smokesalt: ['Smoked salt', [1.2, 0, 0, 0, .8, 0, 0], 'smoky'], chilicrisp: ['Chili crisp', [0, .3, 0, 0, .9, 1.7, .8], 'spicy'], hothoney: ['Hot honey', [0, 1.8, 0, 0, 0, 1.2, 0], 'sweet'], brownbutter: ['Brown butter', [.2, .4, 0, .2, .6, 0, 1.9], 'rich'], brine: ['Pickle brine', [.8, .3, 1.9, 0, 0, 0, 0], 'tangy'], herboil: ['Herb oil', [0, 0, .5, .7, 0, 0, 1], 'veggie'], fishsauce: ['Fish sauce', [1.2, 0, 0, 0, 2, 0, 0], 'seafood'], miso: ['Miso', [.9, .4, 0, 0, 1.9, 0, .4], 'brothy'], blackvinegar: ['Black vinegar', [0, .3, 1.7, .4, .8, 0, 0], 'noodle'], drippings: ['Beef drippings', [.4, 0, 0, 0, 1.1, 0, 1.7], 'meaty'], sesame: ['Toasted sesame', [0, .2, 0, .8, .6, 0, 1.2], 'bready'], shallots: ['Crisp shallots', [.3, .7, 0, .2, .9, 0, .8], 'crispy'] };
const learnFlavor = (s, id) => { if (!has(FLAVOR, id) || s.me.flavors.includes(id)) return null; s.me.flavors.push(id); return FLAVOR[id][0]; };
const flavorFor = trait => Object.keys(FLAVOR).find(k => FLAVOR[k][2] === trait);
const touches = s => ({ ...E().TOUCH, ...Object.fromEntries((s.me?.flavors || []).map(f => [f, FLAVOR[f]])) });
// dishes you can only learn by going there
const CLASSICS = `northeast|Pastrami on rye|board|ryebread G,pastrami G,mustard R,pickles R,cabbage R|Boston and New York|pickle brine|brine
south|Gumbo|bowl|sausage P,shrimp S,okra S,rice S,thyme S,scallion R|New Orleans|a roux the color of a penny|brownbutter
midwest|Deep-dish pie|skillet|dough B,mozzarella B,sausage B,tomatosauce B,basil R|Chicago|cheese under the sauce|drippings
southwest|Bowl of red|bowl|beef S,chili S,onion S,cumin S,cheddar R|San Antonio|no beans, and do not ask|smokesalt
west|Cioppino|bowl|crab S,clams S,tomato S,garlic S,sourdough G,parsley R|San Francisco|whatever the boats brought|fishsauce`.split('\n').map(l => { const [region, name, vessel, comps, where, note, flavor] = l.split('|'); return { region, where, note, flavor, recipe: { id: 'trip-' + region, name, vessel, cuisine: 'travel', comps: comps.split(',').map(c => { const [ing, m] = c.split(' '); return { ing, m }; }) } }; });
const FRIEND = { odette: ['Odette cooked. You were not allowed to help. Her soup starts with a spoon of something dark from a jar with no label.', 'miso'], theo: ['Theo had one night off and spent it at the noodle counter by the hospital, telling you which residents faint.', 'blackvinegar'], dez: ['Dez played a set to eleven people. You carried an amp. Afterward there was a cart, and a jar of red oil on it.', 'chilicrisp'], varga: ['Mr. Varga was rebuilding a radio. You held the light. He keeps pickles on the workbench, next to the solder.', 'brine'], junie: ['Junie’s mother invited you to the school art show. Yours is the building with the glowing window.', 'hothoney'] };
const oddDay = s => (s.day - 1) % 14 === 7, fee = 20;
// What you could do with the rest of tonight. Called after closing, so s.day is already tomorrow.
function evenings(s) {
  const m = s.me, area = N.areaOf(s.place), was = N.today(s, s.day - 1), out = [], add = (id, name, text, cost = 0, who) => out.push({ id, name, text, cost, who, off: s.cash < cost });
  if (oddDay(s)) add('contest', 'The city cook-off', 'Three cooks, one plate each, one judge. First place is $180 and your name in the paper.', fee);
  if (was.hol) add('festival', `Go out for ${was.hol.name}`, 'The whole neighborhood is outside. Eat from every table.');
  // a few places a night, not the whole phone book
  const all = N.town(s, area).lots, near = all.map((b, k) => [k, b]).filter(([k, b]) => b.s === 'open' && !m.tasted[`${area}~${k}`]).sort((a, b) => hash(`${s.day}|${a[0]}`) - hash(`${s.day}|${b[0]}`)).slice(0, 4);
  for (const [k, b] of near) { add('rival', `Eat at ${b.n}`, `${b.o} is known for ${b.tr.map(x => D.TRAITS[x][0]).join(' and ')}. Find out how.`, Math.round(9 + b.p * 6), String(k)); if (out.filter(o => o.id === 'rival').length > 1) break; }
  const pal = D.REGULARS.filter(r => (s.regulars[r.id]?.love || 0) >= 40 && s.place === 'home').sort((a, b) => (m.met[a.id] || 0) - (m.met[b.id] || 0))[0]; if (pal) add('friend', `See ${pal.name}`, `${pal.name} asked twice. Say yes this time.`, 0, pal.id);
  const trip = CLASSICS.filter(c => !m.been[c.region]).sort((a, b) => (b.region === D.CITIES[s.home].region) - (a.region === D.CITIES[s.home].region))[0]; if (trip && s.day > 5) add('trip', `Overnight to ${trip.where}`, `Eat ${trip.recipe.name.toLowerCase()} where it comes from, and bring it home.`, trip.region === D.CITIES[s.home].region ? 45 : 85, trip.region);
  const weak = Object.keys(D.STATIONS).sort((a, b) => s.mastery[a] - s.mastery[b])[0]; add('practice', `Practice ${D.STATIONS[weak].toLowerCase()}`, 'Alone in the kitchen with the radio on. You get better, and tired.', 0, weak);
  if (s.crew.length) { const c = [...s.crew].sort((a, b) => a.skill - b.skill)[0]; add('teach', `Stay and teach ${c.name}`, 'One thing you wish somebody had shown you.', 0, String(c.seed)); } return out;
}
function goOut(s, id, who) {
  const m = s.me, o = evenings(s).find(o => o.id === id && String(o.who ?? '') === String(who ?? '')); if (!o || m.out === s.day || s.cash < o.cost) return null; if (o.cost) { s.cash = r2(s.cash - o.cost); s.bills = r2((s.bills || 0) + o.cost); } m.out = s.day;
  const calm = n => m.stress = clamp(m.stress - n, 0, 100), tire = n => m.energy = clamp(m.energy - n, 0, 100), got = f => { const n = f && learnFlavor(s, f); return n ? `You learned ${n.toLowerCase()}. It is on the shelf when you season.` : ''; };
  if (id === 'contest') return { contest: true };
  if (id === 'festival') { calm(20); tire(4); s.rep = Math.min(100, s.rep + 1.5); const left = Object.keys(FLAVOR).filter(f => !m.flavors.includes(f)); return { title: o.name, text: 'Folding tables, somebody’s uncle on the grill, music from three directions. People ask where you cook. You tell them.', gain: got(left[hash(`${s.seed}${s.day}`) % Math.max(1, left.length)]) || 'You taught somebody one of yours.' }; }
  if (id === 'rival') { const area = N.areaOf(s.place), b = N.town(s, area).lots[+who], f = b.tr.map(flavorFor).find(f => f && !m.flavors.includes(f)); m.tasted[`${area}~${who}`] = s.day; calm(8); tire(3); return { title: `Dinner at ${b.n}`, text: `${b.q > 74 ? 'It is good. Annoyingly good.' : b.q > 60 ? 'Decent. You would have rested the meat.' : 'You leave half of it.'} ${b.o} comes out and pretends not to know who you are. ${b.p > 1.08 ? 'The bill is steep.' : 'The prices are fair.'}`, gain: got(f) || 'You know what you are up against now.' }; }
  if (id === 'friend') { const f = FRIEND[who]; m.met[who] = s.day; calm(18); const g = s.regulars[who]; g.love = clamp(g.love + 9, 0, 100); return { title: o.name, text: f[0], gain: got(f[1]) || 'You laughed. It had been a while.' }; }
  if (id === 'trip') { const c = CLASSICS.find(c => c.region === who); m.been[who] = s.day; calm(16); tire(8); if (!s.recipes.some(r => r.id === c.recipe.id)) s.recipes.push({ ...c.recipe, comps: c.recipe.comps.map(x => ({ ...x })), price: E().analyse(c.recipe).fair }); return { title: c.where, text: `Six hours on a bus for one plate. ${c.recipe.name}: ${c.note}. You ate it standing up, then ordered it again.`, gain: `${c.recipe.name} is in your book. ${got(c.flavor)}`.trim() }; }
  if (id === 'practice') { s.mastery[who] += 2; tire(9); return { title: 'One more hour', text: `You did it until your hands stopped asking questions. ${D.STATIONS[who]} feels easier.`, gain: 'Two steps closer to the next level.' }; }
  if (id === 'teach') { const c = s.crew.find(c => String(c.seed) === String(who)); c.skill = Math.min(97, r2(c.skill + 3)); c.mood = Math.min(100, N.mood(c) + 8); step(c, 'learn'); tire(6); return { title: `${c.name} stayed late`, text: `You showed ${c.name} how to hear when a pan is ready. They made you do it four times.`, gain: `${c.name} is better at everything, and happier here.` }; } return null;
}
// the cook-off: your plate against two others
function contest(s, sat) { const m = s.me, r = rnd('contest', s.seed, s.day), foes = N.town(s, N.areaOf(s.place)).lots.filter(b => b.o), names = [...new Set([...foes.map(b => b.o), 'Chef Marguerite', 'Big Lou'])].slice(0, 2), field = names.map(n => ({ n, v: Math.round(58 + m.trophies * 4 + r() * 24) })), all = [...field, { n: 'You', v: sat, me: true }].sort((a, b) => b.v - a.v || (b.me ? 1 : -1)), at = all.findIndex(x => x.me), prize = [180, 60, 0][at]; s.cash = r2(s.cash + prize); s.bills = r2((s.bills || 0) - prize); s.rep = clamp(s.rep + [6, 2, 0][at], 0, 100); if (!at) m.trophies++; m.stress = clamp(m.stress + (at ? 4 : -12), 0, 100); m.energy = clamp(m.energy - 8, 0, 100); return { all, at, prize }; }

// ---------- the bank and the tax office ----------
const LOANS = [[200, 20], [500, 38], [1200, 58]], TERM = 20;
const canBorrow = (s, k) => !s.loan && s.tab < 120 && Math.max(s.rep, ...Object.values(s.away).map(p => p.rep)) >= LOANS[k][1];
function borrow(s, k) { if (!LOANS[k] || !canBorrow(s, k)) return false; const n = LOANS[k][0]; s.cash = r2(s.cash + n); s.loan = { left: r2(n * 1.12), per: r2(n * 1.12 / TERM) }; s.bills = r2((s.bills || 0) - n); return true; }
function dues(s, total) {
  const out = []; if (s.loan) { const n = r2(Math.min(s.loan.per, s.loan.left)); s.loan.left = r2(s.loan.left - n); out.push(['Bank loan', -n]); if (s.loan.left <= .01) s.loan = null; }
  for (const p of s.partners || []) out.push([`From ${p.n}’s place`, p.k]); if (s.day % 7 === 0) { const w = (s.history || []).slice(-6).reduce((a, h) => a + h.total, 0) + total; if (w > 0) out.push(['Tax for the week', -r2(w * .05)]); } return out;
}
function fix(s) { s.me = fixMe(s.me, s.seed); if (s.loan && !(s.loan.left > 0 && s.loan.per > 0)) s.loan = null; if (!Array.isArray(s.partners)) s.partners = []; s.partners = s.partners.filter(p => p && typeof p.n === 'string' && Number.isFinite(p.k)); if (s.ask && typeof s.ask.name !== 'string') s.ask = null; for (const p of [s, ...Object.values(s.away)]) { if (p.biz.kit) p.biz.kit = kitOf(p); if (p.biz.rack && !Array.isArray(p.biz.rack)) delete p.biz.rack; if (p.biz.pot && !Number.isFinite(p.biz.pot.n)) delete p.biz.pot; if (p.biz.shows && !Array.isArray(p.biz.shows)) delete p.biz.shows; } return s; }

globalThis.LIFE = { nextHome, GW, GH, STATION, KIT, STEP, PAR, kitOf, moveStation, route, flow, hotFridge, cleanBoard, kitchenNotes, PLACE, habit, outTonight, dayWords, spotOf, hasSpot, recall, keepMemory, askAgain, GOALS, goalOf, bond, mates, team, hand, makePeace, step, goalNight, STAKE, answerAsk, KIND, kindOf, planOf, plan, choose, PARK, crowdMult, couriers, extraPlates, hatchOf, pull, windowOf, linger, plateBoost, useCuts, planNight, readyCuts, potBoost, catchOf, AGE, HOMES, newMe, fixMe, form, feel, workNight, sleep, buyHome, FLAVOR, touches, learnFlavor, CLASSICS, evenings, goOut, contest, LOANS, TERM, canBorrow, borrow, dues, fix };
})();
