// The drinks you pour, the drinks you invent, and a label of your own to sell to every shop that will have it.
(() => {
const D = DATA, N = TOWN, E = () => ENGINE, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), r2 = x => Math.round(x * 100) / 100, has = Object.hasOwn, hex = (c, d) => /^#[0-9a-f]{6}$/i.test(c) ? c : d, mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;

// ---------- drinks ----------
const drink = (s, id) => has(D.DRINKS, id) ? D.DRINKS[id] : s.drinks && has(s.drinks, id) ? s.drinks[id] : null;
// how good a glass is: two or three tastes that answer each other, and something to lift it
function mixScore(mix) {
  const P = mix.map(([p]) => D.PART[p]).filter(Boolean), T = new Set(P.flatMap(p => p.tastes)), on = t => T.has(t), all = mix.reduce((a, m) => a + m[1], 0), notes = []; if (!P.length) return { q: 0, notes: ['Pour something in.'] };
  let q = 52; if (P.length > 1) q += 8; if (P.length > 2) q += 6; if (P.length > 4) { q -= 9; notes.push('Too many things at once.'); }
  if (on('sweet') && on('sour')) q += 12; else if (on('bitter') && (on('sweet') || on('creamy'))) q += 12; else if (on('sweet') && on('creamy')) q += 9; else if (on('spicy') && (on('sour') || on('sweet'))) q += 10; else notes.push('It wants a partner: sweet with sour, or bitter with cream.');
  if (on('cold') || on('fizzy') || on('clean')) q += 7; else if (!on('creamy') && !on('rich')) notes.push('Ice, bubbles or something fresh would lift it.'); if (on('rich') || on('creamy') || on('spicy') || on('strong')) q += 5;
  if (on('creamy') && P.some(p => p.tastes.includes('sour') && !p.tastes.includes('creamy'))) { q -= 16; notes.push('Sour things curdle cream.'); } if (on('creamy') && on('fizzy') && !P.some(p => ['vanilla', 'rootbeer', 'chocolate', 'head'].includes(p.id))) q -= 5;
  const strong = mix.filter(([p]) => D.PART[p]?.tastes.includes('strong') && !['espresso'].includes(p)).reduce((a, m) => a + m[1], 0) / (all || 1); if (strong > .55) { q -= 14; notes.push('That is mostly alcohol.'); } if (all < 5) { q -= 12; notes.push('The glass is half empty.'); }
  if (!notes.length) notes.push('Nothing to fix. Give it a name.'); return { q: clamp(Math.round(q), 5, 98), notes };
}
function mixDrink(s, { name, mix, id }) {
  mix = (Array.isArray(mix) ? mix : []).filter(m => has(D.PART, m?.[0])).slice(0, 6).map(([p, n]) => [p, clamp(Math.round(n) || 1, 1, 8)]); if (!mix.length) return null; s.drinks ||= {}; if (!(id && has(s.drinks, id)) && Object.keys(s.drinks).length >= 24) return null;
  id = id && has(s.drinks, id) ? id : 'z' + N.hash(`${name}|${s.day}|${Object.keys(s.drinks).length}`).toString(36); const q = mixScore(mix).q, d = D.makeDrink({ id, name: E().text(name, 28) || 'House special', style: 'Your own recipe', country: s.name, kind: 'own', mix, own: true, q }); d.price = Math.max(1.5, Math.round((d.cost * 1.6 + 1.1 + q * .012) * 4) / 4); s.drinks[id] = d; return id;
}
const POURS = new Set(['bar', 'cafe', 'books', 'juice', 'tea', 'brewery']), tapCap = (s, p = s) => 4 + (p.biz.size || 0) + (POURS.has(N.typeOf(s, p).id) ? 4 : 0), tapFee = d => d.own ? 0 : Math.round(d.price * 4);
const taps = (s, p = s) => (p.biz.taps || []).map(id => drink(s, id)).filter(Boolean);
// put a drink on the list. The fee is the glasses, the first case and learning to make it.
function tap(s, id) {
  const L = s.biz.taps ||= [], k = L.indexOf(id), d = drink(s, id); if (!d) return null; if (k >= 0) { L.splice(k, 1); return 'off'; } if (L.length >= tapCap(s)) return 'full';
  s.poured ||= {}; if (!has(s.poured, id) && !d.own) { const f = tapFee(d); if (s.cash < f) return 'cash'; s.cash = r2(s.cash - f); s.bills = r2((s.bills || 0) + f); s.poured[id] = s.day; } L.push(id); return 'on';
}
const HOT = new Set(['coffee', 'tea']), suits = (d, t) => HOT.has(d.kind) ? (t.sid === 'wi' || t.weather === 'snow' || t.weather === 'rain' ? 1.3 : t.weather === 'heat' ? .6 : 1) : d.kind === 'juice' || d.kind === 'soft' ? (t.weather === 'heat' ? 1.5 : t.sid === 'wi' ? .8 : 1) : 1;
// what the list brings in on top of the food
function tapNight(s, p, plates) { const L = taps(s, p), t = N.today(s); if (!L.length || !plates) return { cash: 0, n: 0, top: '' }; const n = plates * (POURS.has(N.typeOf(s, p).id) ? .24 : .42) * Math.min(1, .4 + L.length * .15) * mean(L.map(d => suits(d, t))), best = [...L].sort((a, b) => suits(b, t) * (b.q || 72) - suits(a, t) * (a.q || 72))[0]; return { cash: r2(n * mean(L.map(d => (d.price - d.cost) * (d.own ? .7 + (d.q || 60) / 220 : 1)))), n: Math.round(n), top: best.name }; }
// what to pour when a guest asks for one: something off your own list, or the house standard
function toPour(s, r) { const L = taps(s); if (L.length) return D.pourable(E().pick(L, r)); const k = D.HOUSEPOUR[N.typeOf(s).id] || D.HOUSEPOUR.other; return D.pourable(E().pick(D.DRINKLIST.filter(d => k.includes(d.kind)), r)); }

// ---------- a label of your own ----------
// name, packs, cost of packing one, what a shop thinks a good one is worth, keeps, verb
const LINES = { sauce: ['Sauce or condiment', ['jar', 'bottle', 'tub'], .45, 3.6, .99], drink: ['Drink', ['bottle', 'can', 'carton'], .35, 2.5, .98], snack: ['Snack', ['bag', 'box', 'can'], .3, 2.7, .97], frozen: ['Frozen meal', ['box', 'tub', 'bag'], .7, 5.6, .995], bakery: ['Baked goods', ['box', 'bag'], .35, 3.1, .85], spice: ['Spice blend', ['tin', 'jar', 'bag'], .4, 3.5, 1], sweet: ['Candy or dessert', ['box', 'bag', 'tub'], .4, 3.3, .98], pantry: ['Jarred or dried food', ['jar', 'tin', 'bag'], .45, 3.4, .995] };
const MARKS = { star: 'Star', heart: 'Heart', leaf: 'Leaf', sun: 'Sun', flame: 'Flame', crown: 'Crown', fish: 'Fish', moon: 'Moon', bolt: 'Bolt', flower: 'Flower' };
const LABELS = { band: 'Wide band', badge: 'Round badge', stripes: 'Stripes', checks: 'Checks', plain: 'Plain' };
const PLANT = [['Your own kitchen', 14, 0, 0, 'After closing, one pot at a time.'], ['A shared kitchen', 45, 650, 12, 'Rented by the hour, with a real filling machine.'], ['A small plant', 140, 4200, 60, 'Two people in hairnets and a loading dock.'], ['Your factory', 420, 16000, 240, 'It has its own smell, and its own exit on the highway.']].map(([name, cap, cost, keep, text]) => ({ name, cap, cost, keep, text }));
const START = 90, STARTREP = 18, MAXITEMS = 12;
// what each kind of business has room for, and how much of it goes in a night
const ALL = Object.keys(LINES), BUYS = { grocer: [ALL, 9], market: [ALL, 14], corner: [['drink', 'snack', 'frozen', 'sweet', 'sauce'], 8], deli: [['sauce', 'pantry', 'drink', 'snack', 'bakery'], 6], butcher: [['sauce', 'spice', 'frozen'], 5], candy: [['sweet', 'snack', 'drink'], 6], cafe: [['bakery', 'drink', 'sweet'], 5], books: [['bakery', 'drink', 'sweet'], 3], tea: [['drink', 'bakery', 'sweet'], 4], bakery: [['bakery', 'spice', 'sweet'], 3], donut: [['drink', 'sweet'], 4], bar: [['drink', 'snack', 'sauce'], 5], brewery: [['snack', 'sauce', 'drink'], 5], florist: [['sweet', 'drink'], 3], toys: [['sweet', 'snack'], 3], music: [['drink', 'snack'], 3], clothes: [['drink', 'sweet'], 2], icecream: [['sweet', 'drink'], 4], sweets: [['sweet', 'drink'], 4], juice: [['drink', 'snack'], 4], buffet: [['frozen', 'sauce', 'bakery', 'drink'], 7], catering: [['frozen', 'sauce', 'bakery', 'drink'], 6], fine: [['spice', 'sauce', 'pantry'], 2] }, KITCHEN = [['sauce', 'spice', 'drink', 'pantry'], 4];
const CHAINS = `penny|Penny Basket|8|24|46|.86|Forty small stores and one very tight buyer.|sauce drink snack frozen bakery spice sweet pantry
midnite|Midnite Mart|16|34|50|.95|Open at three in the morning, everywhere.|drink snack sweet frozen
trolley|Trolley & Daughters|28|52|62|1|A family chain that still tastes everything.|sauce frozen bakery spice pantry drink
railcar|Longline Trains|38|46|66|1.08|They need four hundred lunches a day that survive a corner.|frozen snack drink sweet
wholesome|Wholesome Aisles|50|66|78|1.2|They read the label twice. So do their customers.|sauce snack spice pantry drink bakery
sky|Cloudhopper Airways|60|80|70|1.12|Everything tastes duller at thirty thousand feet. Bring flavor.|frozen snack drink sweet
barn|Big Barn Club|72|150|64|.9|By the pallet or not at all.|sauce drink snack frozen bakery spice sweet pantry
world|Seven Seas Importers|85|190|80|1.15|They want it in Tokyo, Lagos and Lima by spring.|sauce drink snack spice sweet pantry`.split('\n').map(l => { const [id, name, fame, size, min, pay, text, kinds] = l.split('|'); return { id: 'x' + id, name, fame: +fame, size: +size, min: +min, pay: +pay, text, kinds: kinds.split(' '), chain: true }; });
// who is on the shelf now
const OLD = { sauce: ['Aunt Bessamel', 'Sauce Boss', 'Ketch Me If You Can'], drink: ['Cola Cabana', 'Fizz Kid', 'Dream Bottle'], snack: ['Chip Chip Hooray', 'Crunch Bunch', 'Salty Pete'], frozen: ['Chilly Willard', 'Lean Kitchen', 'Uncle Defrost'], bakery: ['Loaf Actually', 'Little Dotty', 'Crumbelina'], spice: ['Season’s Eatings', 'Dash & Sons', 'Old Harbor'], sweet: ['Mister Goodbite', 'Nut Cluster Fuss', 'Gummy Dearest'], pantry: ['Can-Do', 'Jolly Dwarf', 'Beans Meanz'] };

// ---------- what goes in it ----------
function blend(s, ids) {
  const L = ids.map(id => E().ing(id, s.custom)).filter(Boolean), T = [0, 0, 0, 0, 0, 0, 0]; if (!L.length) return { q: 0, cost: 0, color: '#c8602a', notes: ['Choose what goes in.'] };
  L.forEach(i => i.taste.forEach((v, k) => T[k] += v / L.length)); const wide = T.filter(v => v >= .7).length, top = Math.max(...T), from = {}; L.forEach(i => new Set(i.from || []).forEach(f => from[f] = (from[f] || 0) + 1)); const kin = Math.max(0, ...Object.values(from)) / L.length, notes = [];
  let q = 44 + wide * 8 + (L.length > 2 ? 8 : 0) + (L.length > 3 ? 4 : 0) + kin * 8; if (L.length < 3) notes.push('Three things or more give it depth.'); if (wide < 3) notes.push('It is all one note. Add something sour, sweet or savory.'); if (top > 5) { q -= (top - 5) * 5; notes.push('One taste is shouting.'); } if (kin < .5 && L.length > 2) notes.push('Two things from the same part of the world would tie it together.'); if (new Set(L).size < L.length) q -= 8;
  const c = [0, 0, 0]; L.forEach(i => { const v = parseInt(i.color.slice(1), 16); c[0] += v >> 16; c[1] += v >> 8 & 255; c[2] += v & 255; }); return { q: clamp(Math.round(q), 10, 96), cost: r2(mean(L.map(i => i.price)) * 1.1), color: '#' + c.map(v => Math.round(v / L.length).toString(16).padStart(2, '0')).join(''), notes: notes.length ? notes : ['That tastes like something people would buy twice.'] };
}
// from: { recipe }, { drink } or { mix: [ingredient ids] }
function source(s, from) {
  const r = from?.recipe && s.recipes.find(r => r.id === from.recipe); if (r) { const a = E().analyse(r, s.custom), i = E().ing(r.comps[0].ing, s.custom); return { q: a.quality, cost: r2(a.cost * .42), color: i?.color || '#c8602a', notes: ['Made from your own recipe.'], of: r.name }; }
  const d = from?.drink && drink(s, from.drink); if (d?.own) return { q: d.q, cost: r2(d.cost * .5), color: d.parts.at(-1)[1], notes: ['Your own drink, sealed.'], of: d.name };
  const mix = (Array.isArray(from?.mix) ? from.mix : []).filter(id => E().ing(id, s.custom)).slice(0, 5); return { ...blend(s, mix), of: mix.map(id => E().ing(id, s.custom).name).join(', '), mix };
}
const worth = (s, p) => r2(LINES[p.line][3] * (.55 + p.q / 130) * (1 + (s.brand?.fame || 0) / 260));

// ---------- running it ----------
const canStart = s => !s.brand && s.rep >= STARTREP && s.cash >= START;
function begin(s, { name, color, color2, mark, motto }) { if (!canStart(s)) return false; s.cash = r2(s.cash - START); s.bills = r2((s.bills || 0) + START); s.brand = { name: E().text(name, 24) || s.name, color: hex(color, '#e2452e'), color2: hex(color2, '#fff3dc'), mark: has(MARKS, mark) ? mark : 'star', motto: E().text(motto || '', 48), fame: 2, plant: 0, items: [], deals: [], sold: 0, made: 0, day: s.day }; return true; }
function restyle(s, o) { const b = s.brand; if (!b) return; if (o.name != null) b.name = E().text(o.name, 24) || b.name; if (o.motto != null) b.motto = E().text(o.motto, 48); if (o.color) b.color = hex(o.color, b.color); if (o.color2) b.color2 = hex(o.color2, b.color2); if (has(MARKS, o.mark || '')) b.mark = o.mark; b.items.forEach(p => sync(s, p)); }
// the finished product also joins your own shelves
function sync(s, p) { (s.goods ||= {})[p.id] = { id: p.id, name: p.name, cost: Math.max(.5, r2(p.cost)), color: p.color, model: 'pack', group: 'food', best: [], own: true, pack: { kind: p.pack, label: p.label, fill: p.color, c1: s.brand.color, c2: s.brand.color2, mark: s.brand.mark } }; }
function make(s, { name, line, pack, label, from, color }) {
  const b = s.brand; if (!b || b.items.length >= MAXITEMS || !has(LINES, line)) return null; const x = source(s, from); if (!x.q) return null; const L = LINES[line], id = 'p' + N.hash(`${name}|${s.day}|${b.made++}`).toString(36);
  const p = { id, name: E().text(name, 28) || E().text(from.recipe || from.drink ? x.of + (line === 'sauce' && !/sauce/i.test(x.of) ? ' sauce' : '') : `${b.name} ${({ sauce: 'sauce', drink: 'drink', snack: 'snack' })[line] || L[0].toLowerCase()}`, 28), line, pack: L[1].includes(pack) ? pack : L[1][0], label: has(LABELS, label) ? label : 'band', color: hex(color, x.color), q: x.q, cost: r2(x.cost + L[2]), of: E().text(x.of || '', 90), stock: 0, sold: 0, day: s.day }; p.price = Math.max(p.cost + .1, Math.round(worth(s, p) * .92 * 20) / 20); p.price = r2(p.price); b.items.push(p); sync(s, p); return id;
}
function drop(s, id) { const b = s.brand, k = b?.items.findIndex(p => p.id === id) ?? -1; if (k < 0) return false; b.items.splice(k, 1); b.deals = b.deals.filter(d => d.i !== id); delete s.goods?.[id]; for (const p of [s, ...Object.values(s.away)]) delete p.biz.shelf[id]; return true; }
const setPrice = (s, id, v) => { const p = s.brand?.items.find(p => p.id === id); if (p) p.price = clamp(Math.round(v * 20) / 20, Math.ceil(p.cost * 20) / 20, 20); };
// every shop that might buy, near you first: the streets where you have a place, then the chains
function buyers(s) {
  const out = [], areas = [...new Set(E().placeIds(s).map(N.areaOf))]; for (const area of areas) N.town(s, area).lots.forEach((b, k) => { if (b.s !== 'open' && b.s !== 'sale') return; const [kinds, size] = BUYS[b.t] || KITCHEN, st = { craft: [7, 1.1], cheap: [-10, .86], hype: [-2, 1], steady: [0, 1], copy: [0, .97] }[b.st] || [0, 1]; out.push({ id: `${area}~${k}`, name: b.n, area, block: N.blockOf(k), t: b.t, kinds, size: r2(size * (.6 + b.r / 110) * (1 + b.lv * .2)), min: Math.round(clamp(b.q * .62 + 8 + st[0], 34, 82)), pay: st[1], fame: 0, text: N.STYLES[b.st]?.[0] || '' }); });
  return [...out, ...CHAINS];
}
const buyer = (s, id) => buyers(s).find(b => b.id === id), top = (s, b, p) => r2(worth(s, p) * b.pay * (1 + clamp((p.q - b.min) / 160, 0, .2)));
const rivalOn = (s, b, p) => OLD[p.line][N.hash(b.id + p.line) % OLD[p.line].length];
// would they take it? Says why not.
function weigh(s, b, p) { if (!b.kinds.includes(p.line)) return { ok: false, why: `No room for a ${LINES[p.line][0].toLowerCase()}.` }; if ((s.brand.fame || 0) < b.fame) return { ok: false, why: `They want a name people know. Fame ${b.fame}, and you have ${Math.floor(s.brand.fame)}.` }; if (p.q < b.min) return { ok: false, why: `${rivalOn(s, b, p)} is better. They want ${b.min} quality.` }; const m = top(s, b, p); return p.price > m ? { ok: false, why: `Too dear. They would pay up to $${m.toFixed(2)}.` } : { ok: true, why: `About ${Math.max(1, Math.round(orders(s, b, p)))} a night.` }; }
const orders = (s, b, p) => { const same = s.brand.deals.filter(d => d.b === b.id && d.i !== p.id).length; return b.size * (.55 + p.q / 190) * clamp(1.25 - (p.price / worth(s, p) - .8) * .9, .5, 1.35) / (1 + same * .45) * (globalThis.ROOTS?.share(s, p.id) ?? 1); };
function sign(s, id, bid) { const p = s.brand?.items.find(p => p.id === id), b = buyer(s, bid); if (!p || !b || s.brand.deals.some(d => d.i === id && d.b === bid)) return null; const w = weigh(s, b, p); if (!w.ok) return w; s.brand.deals.push({ i: id, b: bid, n: b.name, miss: 0, day: s.day }); return w; }
const leave = (s, id, bid) => { s.brand.deals = s.brand.deals.filter(d => !(d.i === id && d.b === bid)); };
// ask around until you have as many orders as you can fill
function pitchAll(s, id) { let n = 0; for (const b of buyers(s)) { if (need(s) >= PLANT[s.brand.plant].cap) break; if (sign(s, id, b.id)?.ok) n++; } return n; }
const need = (s, id) => s.brand.deals.filter(d => !id || d.i === id).reduce((a, d) => { const b = buyer(s, d.b), p = s.brand.items.find(p => p.id === d.i); return a + (b && p ? orders(s, b, p) : 0); }, 0);
function growPlant(s) { const b = s.brand, nx = PLANT[b.plant + 1]; if (!nx || s.cash < nx.cost) return false; s.cash = r2(s.cash - nx.cost); s.bills = r2((s.bills || 0) + nx.cost); b.plant++; return true; }
// one night: make what is ordered, send it out, hear about it
function night(s, r) {
  const b = s.brand, out = { cash: 0, sold: 0, news: [] }; if (!b || !b.items.length) return b ? { ...out, cash: -PLANT[b.plant].keep } : out; const B = new Map(buyers(s).map(x => [x.id, x])); let room = PLANT[b.plant].cap, purse = Math.max(0, s.cash); out.cash -= PLANT[b.plant].keep;
  for (const d of [...b.deals]) { const x = B.get(d.b); if (!x || x.name !== d.n) { b.deals.splice(b.deals.indexOf(d), 1); out.news.push(`${d.n} is gone, and so is their order.`); } }
  const want = b.deals.map(d => { const p = b.items.find(p => p.id === d.i); return { d, p, x: B.get(d.b), n: p ? Math.round(orders(s, B.get(d.b), p) * (.8 + r() * .4)) : 0 }; }).filter(w => w.p);
  for (const p of b.items) { const n = want.filter(w => w.p === p).reduce((a, w) => a + w.n, 0), run = Math.max(0, Math.min(room, Math.ceil(n * 1.05) - p.stock, Math.floor(purse / p.cost))); p.stock += run; room -= run; purse -= run * p.cost; out.cash -= run * p.cost; }
  for (const w of want.sort((a, c) => a.d.day - c.d.day)) { const n = Math.min(w.n, w.p.stock); w.p.stock -= n; w.p.sold += n; out.sold += n; out.cash += n * w.p.price; w.d.miss = n < w.n * .5 ? w.d.miss + 1 : Math.max(0, w.d.miss - .5); w.d.last = n; b.fame = clamp(b.fame + n * (w.p.q - 52) / 4200 * (1 - b.fame / 104), 0, 100);
    const now = weigh(s, w.x, w.p); if (w.d.miss >= 3) { b.deals.splice(b.deals.indexOf(w.d), 1); b.fame = Math.max(0, b.fame - 2); out.news.push(`${w.x.name} dropped your ${w.p.name}. You kept running short.`); } else if (!now.ok && r() < .3) { b.deals.splice(b.deals.indexOf(w.d), 1); out.news.push(`${w.x.name} stopped selling your ${w.p.name}. ${now.why}`); } }
  for (const p of b.items) p.stock = Math.floor(p.stock * LINES[p.line][4]); b.sold += out.sold; out.cash = r2(out.cash); const c = CHAINS.find(c => c.fame <= b.fame && !(b.told || []).includes(c.id)); if (c) { (b.told ||= []).push(c.id); out.news.push(`${c.name} has heard of ${b.name}. They are taking samples.`); } return out;
}
function fix(s) {
  if (!s.drinks || typeof s.drinks !== 'object' || Array.isArray(s.drinks)) s.drinks = {}; for (const [id, d] of Object.entries(s.drinks)) { if (!d || !Array.isArray(d.mix) || !d.mix.length || !d.mix.every(m => has(D.PART, m?.[0]) && m[1] > 0) || !Number.isFinite(d.price)) delete s.drinks[id]; else { d.id = id; d.own = true; d.name = E().text(d.name, 28) || 'House special'; } } if (!s.poured || typeof s.poured !== 'object') s.poured = {};
  for (const p of [s, ...Object.values(s.away || {})]) if (p?.biz) p.biz.taps = [...new Set(Array.isArray(p.biz.taps) ? p.biz.taps : [])].filter(id => drink(s, id)).slice(0, 14);
  const b = s.brand; if (!b) { s.brand = null; return; } if (typeof b !== 'object' || !Array.isArray(b.items)) { s.brand = null; return; }
  b.name = E().text(b.name, 24) || s.name; b.color = hex(b.color, '#e2452e'); b.color2 = hex(b.color2, '#fff3dc'); if (!has(MARKS, b.mark)) b.mark = 'star'; b.motto = E().text(b.motto || '', 48); b.fame = clamp(+b.fame || 0, 0, 100); b.plant = clamp(Math.floor(+b.plant) || 0, 0, 3); b.sold = +b.sold || 0; b.made = +b.made || 0;
  b.items = b.items.filter(p => p && has(LINES, p.line) && typeof p.id === 'string' && /^p[0-9a-z]+$/.test(p.id) && [p.q, p.cost, p.price].every(Number.isFinite) && p.cost > 0).slice(0, MAXITEMS); b.items.forEach(p => { p.name = E().text(p.name, 28) || 'House special'; p.of = E().text(p.of || '', 90); p.color = hex(p.color, '#c8602a'); p.stock = Math.max(0, Math.floor(+p.stock) || 0); p.sold = +p.sold || 0; if (!LINES[p.line][1].includes(p.pack)) p.pack = LINES[p.line][1][0]; if (!has(LABELS, p.label)) p.label = 'band'; sync(s, p); });
  b.deals = (Array.isArray(b.deals) ? b.deals : []).filter(d => d && b.items.some(p => p.id === d.i) && typeof d.b === 'string').map(d => ({ ...d, n: String(d.n), miss: +d.miss || 0, day: +d.day || 1 }));
}
globalThis.BRAND = { drink, mixScore, mixDrink, POURS, taps, tap, tapCap, tapFee, tapNight, toPour, LINES, MARKS, LABELS, PLANT, CHAINS, START, STARTREP, MAXITEMS, blend, source, worth, canStart, begin, restyle, make, drop, setPrice, buyers, buyer, weigh, orders, sign, leave, pitchAll, need, growPlant, night, fix, rivalOn };
})();
