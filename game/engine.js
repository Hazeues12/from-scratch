// The rules of the game. No drawing and no browser calls, so tests can run it in Node.
(() => {
const D = globalThis.DATA, TOWN = globalThis.TOWN;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const round2 = v => Math.round(v * 100) / 100;
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pick = (a, r) => a[Math.floor(r() * a.length)];
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const text = (v, n) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

const ing = (id, custom = {}) => has(custom, id) ? custom[id] : has(D.ING, id) ? D.ING[id] : null;
const tagged = (i, tag) => i.kind === tag || i.tags.includes(tag) || (tag === 'dairy' && i.tags.includes('milky')) || (tag === 'sea' && i.tags.includes('fishy')) || (tag === 'egg' && i.tags.includes('eggy')) || (tag === 'nut' && i.tags.includes('nutty'));
const fit = (i, m) => i.methods.includes(m) ? 100 : i.methods.includes(m.toLowerCase()) ? 78 : 30;
const bestMethod = i => [...i.methods].find(c => c === c.toUpperCase()) || 'R';

const isBase = i => ['rice', 'noodles', 'ricenoodles', 'pasta', 'bread', 'dough', 'tortilla', 'injera'].includes(i.id) || i.tags.includes('base');

// What each cuisine cooks with, read from its starter dishes and from its neighbors on the shelf.
const COMMON = ['onion', 'garlic', 'lemon', 'lime', 'vinegar', 'blackpepper', 'sugar', 'chili', 'butter', 'egg', 'chicken', 'tomato', 'rice'];
const MORE = { mexican: 'corn avocado cumin pork chicken cheddar jerk', soul: 'okra corn bacon blackeyed potato shrimp honey pickles', italian: 'mushroom olives eggplant spinach lemon shrimp cream potato', japanese: 'tofu shrimp mushroom squid ricenoodles bokchoy', chinese: 'tofu noodles ricenoodles shrimp duck mushroom peanuts sesame', indian: 'chickpeas yogurt potato spinach cashews mint cumin lamb eggplant', thai: 'lime peanutsauce cashews mango squid mint pork noodles', ethiopian: 'chickpeas lamb cabbage potato carrot egg', jamaican: 'coconutmilk mango whitefish cabbage pineapple driedfish', nigerian: 'okra goat driedfish cassava blackeyed spinach whitefish', lebanese: 'lamb mint eggplant lentils olives feta honey onion', korean: 'noodles kimchi garlic scallion shrimp beansprouts cucumber mushroom soysauce', vietnamese: 'shrimp mint fishsauce peanuts chili lettuce scallion peanutsauce', greek: 'olives mint spinach chickpeas honey squid potato', peruvian: 'avocado shrimp chicken peanuts lemon plantain', diner: 'lettuce tomato chicken bbqsauce sausage mushroom corn icecream', french: 'mushroom cream duck egg mint carrot chicken blackpepper', filipino: 'coconutmilk pork fishsauce egg squid mango scallion', polish: 'mushroom sausage pork pickles carrot egg apple', bakery: 'banana chocolate icecream mango condensed cashews peanuts egg mint pineapple' };
const PANTRY = Object.keys(D.CUISINES).map(c => new Set([...COMMON, ...MORE[c].split(' '), ...D.STARTERS.filter(r => r.cuisine === c).flatMap(r => r.comps.map(x => x.ing)), ...Object.values(D.ING).filter(i => i.from.some(f => f === 'xx' ? c === 'bakery' && ['sweet', 'fruit'].includes(i.kind) || i.tags.includes('base') : D.KITCHENS[f].split(' ').includes(c)) || c === 'bakery' && i.kind === 'sweet').map(i => i.id)]));

function analyse(recipe, custom, extra) {
  const comps = recipe.comps.map(c => ({ i: ing(c.ing, custom), m: c.m })).filter(c => c.i);
  const n = comps.length, notes = []; // extra: finishing touches added at the stove
  const cost = round2(comps.reduce((s, c) => s + c.i.price, 0));
  if (!n) return { cost: 0, quality: 0, balance: 0, technique: 0, structure: 0, craft: 0, taste: [0,0,0,0,0,0,0], notes: ['Add an ingredient to start.'], traits: [], fair: 3, n };
  const sum = [0,0,0,0,0,0,0];
  for (const { i, m } of comps) i.taste.forEach((v, k) => sum[k] += v + (['sauce','spice','sweet','nut'].includes(i.kind) ? 0 : (D.METHODS[m].add?.[k] || 0)));
  if (extra) extra.forEach((v, k) => sum[k] += v);
  const t = sum.map(v => v / Math.sqrt(n));
  const [salt, sweet, sour, bitter, umami, heat, fat] = t;
  const kinds = new Set(comps.map(c => c.i.kind));
  const is = tag => comps.some(c => tagged(c.i, tag));
  const main = ['meat','sea','egg'].some(k => kinds.has(k));
  const dessert = !main && sweet > 2.2 && sweet > salt + umami;
  // balance
  let bal = 100;
  const hit = (p, note) => { if (p > 0) { bal -= p; if (p >= 5) notes.push(note); } };
  hit((fat - 2.4 - sour * .8 - heat * .4 - bitter * .4) * 10, 'Very rich. Something sour, like lime or vinegar, would cut through.');
  hit((sour - 2.6 - fat * .4 - sweet * .5) * 12, 'Sharp enough to squint. Add something sweet or fatty.');
  hit((heat - 2.6 - fat * .6 - sweet * .5) * 12, 'All fire. Cream, coconut or a little sugar would calm it.');
  hit((bitter - 1.9 - sweet * .4) * 12, 'A bitter edge. A touch of sweetness would round it.');
  hit((salt - 4.3) * 12, 'Too many salty things at once.');
  if (dessert) hit((sweet - 5 - sour - fat * .4) * 9, 'So sweet it hums. Fruit or citrus would help.');
  else {
    hit((3 - salt - umami) * 12, 'Tastes flat. It wants something savory: soy, cheese, stock or browned meat.');
    hit((sweet - salt - umami - 1.2) * 10, 'Sweeter than a dinner wants to be.');
  }
  const layers = t.filter(v => v >= .7).length;
  if (layers < 4) hit((4 - layers) * 6, 'One-note so far. Bring in a different taste.');
  bal = clamp(Math.round(bal), 5, 100);
  // technique
  const tech = Math.round(comps.reduce((s, c) => s + fit(c.i, c.m), 0) / n);
  for (const c of comps) if (fit(c.i, c.m) < 50) notes.push(`${c.i.name} does not suit ${D.METHODS[c.m].name.toLowerCase()}. Try ${D.METHODS[bestMethod(c.i)].name.toLowerCase()}.`);
  // structure
  let st = 40;
  if (kinds.has('starch') || dessert) st += 18; else notes.push('Nothing to carry it. Rice, bread, noodles or potato would help.');
  if (main || kinds.has('legume') || kinds.has('dairy') || dessert) st += 16; else notes.push('No centerpiece yet.');
  if (kinds.has('veg') || kinds.has('fruit')) st += 14; else notes.push('Something fresh or green would lift it.');
  st += Math.min(12, (new Set(comps.map(c => c.i.shape)).size - 1) * 4);
  if (n < 3) { st -= 25; notes.push('Very simple. Most great dishes have at least four parts.'); }
  if (n > 8) { st -= (n - 8) * 9; notes.push('Crowded. Guests cannot taste this many things at once.'); }
  const structure = clamp(st, 5, 100);
  // clashes
  let clash = 0;
  if (is('dessert') && kinds.has('sea')) { clash += 22; notes.push('Seafood and dessert are fighting.'); }
  if (comps.some(c => ['chocolate','icecream','batter'].includes(c.i.id)) && is('allium')) { clash += 18; notes.push('Onion or garlic does not belong with dessert.'); }
  // craft: the small things that separate dinner from a plate of ingredients
  const raw = c => c.m === 'R', earned = [
    dessert || comps.some(c => c.i.kind === 'spice' || c.i.tags.includes('allium') || c.i.id === 'chili'), sour >= .8,
    dessert ? fat >= 1.2 : salt + umami >= 3.2, comps.some(c => c.m === 'D' || c.i.kind === 'nut' || (raw(c) && ['veg', 'fruit'].includes(c.i.kind) && c.i.cut)), comps.some(c => raw(c) && ['veg', 'fruit'].includes(c.i.kind)) ];
  const tipsFor = ['Onion, garlic or a spice would give it a backbone.', 'A little acid would wake it up: citrus, vinegar, yogurt or pickles.', dessert ? 'Cream or butter would make it lush.' : 'It could go deeper: stock, soy, mushrooms or hard cheese.', 'It is all one texture. Add crunch: nuts, something fried or raw vegetables.', 'Finish it with something fresh and raw, like herbs or citrus.'];
  const craft = earned.filter(Boolean).length * 20; earned.forEach((ok, k) => { if (!ok) notes.push(tipsFor[k]); });
  // focus: too many leads muddle a dish
  const count = f => comps.filter(c => f(c.i)).length, over = (v, max, p, note) => { if (v > max) { clash += (v - max) * p; notes.unshift(note); } };
  over(count(isBase), 1, 8, 'Two bases are competing. Pick one to carry the dish.');
  // a little cured meat next to a main is seasoning, not a rival
  const lead = i => ['meat', 'sea'].includes(i.kind), cured = i => ['bacon', 'ham', 'pancetta', 'prosciutto', 'chorizo', 'salami'].includes(i.id);
  over(count(lead) - Math.min(1, count(cured)) * (count(i => lead(i) && !cured(i)) ? 1 : 0), 1, 9, 'Two mains are competing. Let one be the star.');
  over(count(i => i.kind === 'sauce' && !['vinegar', 'soysauce', 'stock'].includes(i.id)), 2, 7, 'The sauces are drowning each other out.');
  if (!dessert) over(count(i => i.kind === 'sweet' && !['molasses', 'blacktea', 'maplesyrup'].includes(i.id) && i.taste[1] < 5 || ['condensed', 'chocolate'].includes(i.id)), 0, 13, 'A dessert ingredient got lost in a savory dish.');
  // company: do these ingredients share a kitchen somewhere? Blends are welcome, so this stays gentle.
  const known = comps.filter(c => PANTRY.some(p => p.has(c.i.id))), share = known.length < 3 ? 1 : Math.max(...PANTRY.map(p => known.filter(c => p.has(c.i.id)).length)) / known.length;
  if (share < .75) { clash += Math.round((.75 - share) * 75); notes.push('These flavors come from all over. Give them one thing in common.'); }
  const total = .36 * bal + .24 * tech + .15 * structure + .25 * craft - clash - 2; let quality = clamp(Math.round(total - (100 - total) * .45), 1, 100);
  // a dish the world has already agreed on is good as written. Change it and it stands on its own.
  const classic = recipe.book && D.BOOK.find(b => b.id === recipe.book), asWritten = classic && classic.comps.length === recipe.comps.length && classic.comps.every(c => recipe.comps.some(x => x.ing === c.ing && x.m === c.m)); if (asWritten && quality < 78) { quality = 74 + Math.round(quality / 20); notes.length = 0; notes.push(`A classic from ${classic.country}, made the way it is made there.`); }
  // traits guests can ask for
  const by = m => comps.filter(c => c.m === m && !['sauce','spice'].includes(c.i.kind)).length;
  const id = (...a) => comps.some(c => a.includes(c.i.id));
  const T = [];
  if (heat >= 1.3) T.push('spicy');
  if (sour >= 1.6) T.push('tangy');
  if (fat >= 2) T.push('rich');
  if (dessert) T.push('sweet');
  if (recipe.vessel === 'bowl' && comps.filter(c => c.m === 'S').length >= 2) T.push('brothy');
  if (comps.some(c => c.m === 'G' && (['meat','sea','veg','dairy'].includes(c.i.kind)))) T.push('smoky');
  if (by('D')) T.push('crispy');
  if (!kinds.has('meat') && !is('sea')) T.push('veggie');
  if (kinds.has('sea')) T.push('seafood');
  if (kinds.has('meat')) T.push('meaty');
  if (comps.some(c => c.i.kind === 'starch' && (c.i.shape === 'noodle' || ['macaroni', 'penne', 'lasagnasheets'].includes(c.i.id)))) T.push('noodle');
  if (id('bread','dough','tortilla','injera') || comps.some(c => c.i.tags.includes('bready'))) T.push('bready');
  T.push(...FLAVOR.traits(recipe, custom, t));
  if (!notes.length) notes.push(quality >= 90 ? 'Balanced, well cooked and complete. People will talk about this one.' : 'A solid dish with nothing out of place.');
  const fair = Math.round((cost * 2 + 3 + quality * .055) * 2) / 2;
  return { cost, quality, balance: bal, technique: tech, structure, craft, taste: t.map(round2), notes, traits: T, fair, n };
}

// What does this plate of parts turn into? The picture, the name and the plate all follow from this.
const LIQUID = ['stock', 'miso', 'coconutmilk', 'dashi', 'bonebroth', 'redcurrypaste', 'greencurrypaste', 'milk', 'cream', 'tomatosauce', 'curry', 'gravy', 'redwine', 'whitewine'];
const has2 = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);
function dishStyle(recipe, custom) {
  if (has2(DISHES, recipe.style)) return recipe.style;
  const c = recipe.comps.map(c => ({ i: ing(c.ing, custom), m: c.m })).filter(c => c.i), v = recipe.vessel, on = (...a) => c.some(x => a.includes(x.i.id)), way = (id, ...m) => c.some(x => x.i.id === id && m.includes(x.m)), kind = (...k) => c.some(x => k.includes(x.i.kind)), main = kind('meat', 'sea') || c.some(x => x.i.kind === 'legume' && ['slab', 'dice'].includes(x.i.shape)) || on('halloumi', 'paneer', 'portobello', 'egg');
  const base = c.find(x => isBase(x.i))?.i, sweet = c.filter(x => x.i.kind === 'sweet' || x.i.kind === 'fruit').length, savory = kind('meat', 'sea', 'veg', 'legume'), wet = c.filter(x => LIQUID.includes(x.i.id) && x.m === 'S').length;
  if (!c.length) return 'plate';
  if (on('batter')) return way('batter', 'D') ? 'fritters' : way('batter', 'P') ? 'pancakes' : kind('fruit') && !on('chocolate', 'darkchocolate') ? 'pie' : 'cake';
  if (on('waffle')) return 'waffles'; if (!savory && on('icecream')) return 'sundae';
  if (!savory && !base && (on('espresso', 'blacktea', 'coconutwater', 'kefir') || on('milk', 'yogurt', 'coconutmilk') && kind('fruit', 'sweet'))) return 'drink';
  if (!savory && sweet > 1 && on('puffpastry', 'filo', 'grahamcrackers', 'cookies', 'ladyfingers', 'creamcheese', 'mascarpone')) return on('puffpastry', 'filo') && kind('fruit') ? 'pie' : 'cake';
  if (!savory && sweet === c.length || (!savory && !base && sweet > c.length / 2)) return 'parfait';
  if (on('dough', 'naan') && (on('tomatosauce', 'pesto') || on('mozzarella')) && kind('dairy') && !way('dough', 'G')) return 'pizza'; if (on('dough', 'naan', 'pita', 'paratha', 'roti') && c.length > 2 && v !== 'bowl') return 'flatbread';
  if (on('tortilla', 'flourtortilla')) return on('rice', 'stickyrice') || on('flourtortilla') && c.length > 6 ? 'burrito' : way('tortilla', 'D') ? 'tostada' : 'tacos';
  if (on('dumplingwrap')) return way('dumplingwrap', 'D') ? 'rolls' : 'dumplings'; if (on('ricepaper')) return 'rolls';
  if (on('rice', 'blackrice') && on('seaweed') && !wet) return v === 'bowl' ? 'rice bowl' : 'sushi';
  if (base?.tags.includes('bready') || on('bread')) { if (on('stock', 'bonebroth') && !on('brioche')) return 'soup'; if (['bowl', 'skillet', 'leaf'].includes(v)) return v === 'bowl' && wet ? 'soup' : 'plate'; return !main && !kind('dairy') && c.length < 6 || !main ? 'toast' : on('sausage', 'bratwurst', 'merguez', 'chorizo') ? 'hot dog' : on('beef', 'groundbeef', 'groundlamb', 'bison', 'portobello') && (on('cheddar', 'pepperjack', 'swisscheese', 'gouda', 'bluecheese') || on('brioche') || v === 'basket') ? 'burger' : 'sandwich'; }
  if (base?.shape === 'noodle' || on('macaroni', 'penne', 'gnocchi', 'lasagnasheets', 'ricecakes')) return wet && on('stock', 'miso', 'dashi', 'bonebroth', 'coconutmilk') ? 'noodle soup' : 'noodles';
  if (on('curry', 'redcurrypaste', 'greencurrypaste', 'tikkapaste') && wet) return 'curry'; if (base) return v === 'plate' || v === 'leaf' || base.id === 'injera' ? 'plate' : wet && on('stock', 'bonebroth', 'dashi') ? 'stew' : 'rice bowl';
  if (wet && v !== 'board') return main ? 'stew' : 'soup'; if (c.filter(x => x.m === 'R' && ['veg', 'fruit'].includes(x.i.kind)).length >= Math.max(3, c.length * .45)) return 'salad';
  if (c.some(x => x.m === 'G' && ['dice', 'strip', 'slab'].includes(x.i.shape) && ['meat', 'sea', 'legume', 'dairy'].includes(x.i.kind)) && c.filter(x => ['veg', 'fruit'].includes(x.i.kind) && x.i.shape !== 'leaf').length > (v === 'board' ? 0 : 1) && !c.some(x => x.i.shape === 'leaf' && x.i.kind === 'veg') && !on('potato', 'sweetpotato') && (v === 'board' || !v)) return 'skewers'; return 'plate';
}
// every way a dish can be served, and what to call it
const DISHES = { plate: 'Plated', burger: 'Burger', sandwich: 'Sandwich', 'hot dog': 'Hot dog', toast: 'Toast', tacos: 'Tacos', tostada: 'Tostada', burrito: 'Burrito', flatbread: 'Flatbread', pizza: 'Pizza', 'hand pies': 'Hand pies', log: 'Wrapped and sliced', pie: 'Pie', tarts: 'Small tarts', casserole: 'Baked in a dish', skillet: 'Skillet with eggs', balls: 'Rolled into balls', fries: 'Loaded fries', wings: 'Wings and sticks', parcels: 'Leaf parcels', skewers: 'Skewers', fritters: 'Fritters', dumplings: 'Dumplings', rolls: 'Rolls', sushi: 'Sushi', noodles: 'Noodles', 'noodle soup': 'Noodle soup', soup: 'Soup', stew: 'Stew', curry: 'Curry', 'rice bowl': 'Rice bowl', salad: 'Salad', tower: 'Tower', pancakes: 'Pancakes', waffles: 'Waffles', cake: 'Layer cake', sundae: 'Sundae', parfait: 'In a glass', drink: 'Drink' };
const STYLE_VESSEL = { 'hand pies': 'basket', log: 'board', casserole: 'skillet', skillet: 'skillet', balls: 'bowl', fries: 'basket', wings: 'basket', parcels: 'leaf', fritters: 'basket', 'noodle soup': 'bowl', noodles: 'bowl', curry: 'bowl', stew: 'bowl', soup: 'bowl', salad: 'bowl', 'rice bowl': 'bowl', parfait: 'bowl', sundae: 'bowl', drink: 'bowl', pizza: 'board', skewers: 'board', sushi: 'board', sandwich: 'board', toast: 'board', burger: 'basket', 'hot dog': 'basket', dumplings: 'basket', rolls: 'basket', burrito: 'basket', flatbread: 'board' };

// ---------- places. The one you are standing in lives on the save itself; the others wait in s.away ----------
const PER_PLACE = ['rep', 'room', 'owned', 'menu', 'pantry', 'fresh', 'crew', 'candidates', 'biz'];
const spot = (s, id = s.place) => {
  if (String(id).includes('~')) { const a = TOWN.areaOf(id), base = spot(s, a), lot = s.towns?.[a]?.lots?.[TOWN.lotOf(id)]; return base && lot ? { ...base, id, area: a, name: lot.n || 'Empty lot', base: base.name, rent: Math.max(14, Math.round(base.rent * .85)), lease: TOWN.lotRent } : null; }
  const c = D.CITIES[s.home] || D.CITIES.newyork;
  if (id === 'home') return { id, name: 'The block', city: c.name, region: c.region, loves: [], rent: 16, lease: 0, crowd: 0, price: 1 };
  if (id === 'market') return { id, name: 'Night market', city: c.name, region: c.region, loves: [c.loves[0]], rent: 28, lease: 700, crowd: 1, price: 1 };
  if (id === 'downtown') return { id, name: 'Downtown', city: c.name, region: c.region, loves: [c.loves[1]], rent: 46, lease: 1100, crowd: 3, price: 1.2 };
  return has(D.CITIES, id) ? { ...D.CITIES[id], id, city: D.CITIES[id].name, lease: D.CITIES[id].region === c.region ? 1600 : 2600, crowd: 2, price: D.CITIES[id].rent > 50 ? 1.2 : 1.1 } : null;
};
const placeIds = s => [s.place, ...Object.keys(s.away)];
const at = (s, id) => id === s.place ? s : { ...s, ...s.away[id], place: id };
const worker = (s, station) => s.crew.find(c => c.station === station);
const crewCap = s => (s.owned.includes('breakroom') ? 5 : 2) + s.biz.size;
const canOpen = s => (s.chapter < 1 ? [] : ['market', 'downtown', ...Object.keys(D.CITIES).filter(k => k !== s.home && (s.chapter >= 3 || (s.chapter === 2 && D.CITIES[k].region === D.CITIES[s.home].region)))]).filter(id => !placeIds(s).includes(id));
// a new branch: your colors, a few basics, and nobody working there yet
function freshPlace(s, id, type) {
  const p = spot(s, id), [wall, wall2] = D.REGIONS[p.region].walls;
  return { rep: 18, room: { ...JSON.parse(JSON.stringify(s.room)), wall, wall2, pattern: pick(['plain', 'stripes', 'tiles', 'dots', 'brick', 'waves'], rng(p.lease + String(id).length)), items: [['table', -2.7, -2.7, '#c8743c'], ['stool', -3.5, -2.4, '#e2452e'], ['stool', -1.95, -2.9, '#e2452e'], ['table', .6, -3, '#c8743c'], ['stool', 1.4, -2.8, '#e2452e'], ['pendant', 0, 3.1, '#ffd23f']].map(([type, x, y, color]) => ({ type, x, y, color, size: 1, turn: 0 })) },
    owned: ['burner2', 'seats1', 'fridge', 'menu4', ...['knife', 'notebook'].filter(u => s.owned.includes(u))], menu: s.menu.slice(0, 4), pantry: {}, fresh: {}, crew: [], candidates: null, biz: { ...TOWN.newBiz(type || s.biz.type), front: JSON.parse(JSON.stringify(s.biz.front)) } };
}
function openPlace(s, id) {
  const p = spot(s, id); if (!p || !canOpen(s).includes(id) || s.cash < p.lease) return false;
  s.cash = round2(s.cash - p.lease); s.opened = (s.opened || 0) + p.lease;
  s.away[id] = { ...freshPlace(s, id), rep: 18 + Math.min(16, placeIds(s).length * 2) }; TOWN.town(s, id);
  return true;
}
function travel(s, id) { if (!has(s.away, id)) return false; const old = {}; for (const k of PER_PLACE) old[k] = s[k]; const to = s.away[id]; delete s.away[id]; s.away[s.place] = old; Object.assign(s, to); s.place = id; return true; }
// A night at a place its manager runs without you.
function runPlace(s, id, r) {
  const p = at(s, id), sp = spot(s, id), boss = worker(p, 'manager'), menu = menuRecipes(p), wages = payroll(p);
  const out = { id, name: sp.name, open: !!(boss && menu.length), guests: 0, sales: 0, tips: 0, groceries: 0, wages, rent: rent(p), sat: 0, why: '' };
  if (!out.open) out.why = boss ? 'Nothing on the menu.' : 'Closed. It needs a manager.';
  else {
    const info = menu.map(m => analyse(m, s.custom)), mean = f => info.reduce((a, x, k) => a + f(x, menu[k]), 0) / info.length;
    const hands = Object.keys(D.STATIONS).reduce((a, k) => a + (worker(p, k) ? LIFE.hand(p, worker(p, k)) : LIFE.hand(p, boss) - 14), 0) / 4, loved = sp.loves.filter(t => info.some(x => x.traits.includes(t))).length;
    const over = Math.max(0, mean((x, m) => m.price / x.fair - 1.12)) * 70, heir = HEIRS.effect(p);
    out.sat = Math.round(clamp(mean(x => x.quality) * .5 + hands * .3 + TOWN.hand(boss) * .14 + (worker(p, 'server') ? 3 : 0) + (p.biz.clean < 40 ? -6 : 0) + loved * 4 + heir.sat + ambience(p) * .35 + LIFE.flow(p) * 3 - over + r() * 8 - 4, 5, 97));
    out.guests = Math.round(crowdOf(p) * clamp(.77 + p.crew.filter(c => c.station !== 'rest').length * .07 + LIFE.flow(p) * .08, 0, 1.08)); out.sales = round2(out.guests * mean((x, m) => priceAt(p, m)) * (out.sat < 40 ? .5 : 1));
    out.tips = round2(out.sat > 62 ? out.sales * (out.sat - 62) / 38 * .2 : 0); out.groceries = round2(out.guests * mean(x => x.cost) * 1.1 * heir.food);
    out.why = out.sat >= 80 ? 'Running beautifully.' : LIFE.flow(p) < -.5 ? 'The kitchen is laid out badly. Everyone is walking.' : mean(x => x.quality) < 75 ? 'The recipes are holding it back.' : hands < 65 ? 'The crew is still green.' : sp.loves.length && !loved ? `This town wants ${D.TRAITS[sp.loves[0]][0]}.` : 'Steady.';
  }
  const sh = out.open ? TOWN.shelfNight(s, p, r) : { sold: 0, sales: 0, cost: 0 }; out.shelf = round2(sh.sales - sh.cost); out.shelfSales = sh.sales; out.shelfCost = sh.cost; out.shelfTop = sh.top; out.sold = sh.sold;
  p.biz.clean = clamp(p.biz.clean - out.guests * .7 + (worker(p, 'cleaner') ? 10 + TOWN.hand(worker(p, 'cleaner')) / 7 : 0) + (boss ? 7 : 0) + p.crew.reduce((a, c) => a + (D.PERSONAS[c.persona][2].clean || 0), 0) * .5, 0, 100);
  const rep = clamp(p.rep + (out.open ? (out.sat - 55) / 25 * out.guests * .3 * (out.sat > 55 ? 1 - p.rep / 105 : 1) : -.6), 0, 100); if (id === s.place) s.rep = rep; else s.away[id].rep = rep;
  out.utilities = out.open ? utility(out.guests, p) + (LIFE.hotFridge(p) ? 2 : 0) : 0; out.drinks = out.open ? BRAND.tapNight(s, p, out.guests).cash : 0; out.profit = round2(out.sales + out.tips + out.shelf + (id === s.place ? 0 : out.drinks) - out.groceries - out.wages - out.rent - (id === s.place ? 0 : out.utilities)); return out;
}
const learn = crew => crew.forEach(c => { if (c.station !== 'rest') c.skill = Math.min(97, c.skill + (D.PERSONAS[c.persona][2].learn || 1) * (c.skill > 85 ? .35 : .7)); c.days++; });
const TAB_MAX = 240, utility = (plates, p) => round2(3 + p.biz.size * 2 + plates * .75);
const payroll = p => Math.round(p.crew.reduce((a, c) => a + c.wage, 0) * TOWN.HOURS[p.biz.hours][2]);
const priceAt = (s, r) => Math.round(r.price * spot(s).price * TOWN.typeOf(s).price * 2) / 2;

function newGame({ name, cuisines, color, home = 'newyork', type = 'restaurant', seed = Date.now() }) {
  const recipes = D.STARTERS.filter(r => cuisines.includes(r.cuisine)).map(r => ({ ...r, comps: r.comps.map(c => ({ ...c })), price: analyse(r).fair }));
  return {
    v: 1, folk: 1, guided: 1, name: text(name, 28) || 'From Scratch', cuisines, day: 1, cash: 120, tab: 0, rep: 10, seed,
    recipes, custom: {}, menu: recipes.slice(0, 3).map(r => r.id), pantry: {}, fresh: {}, me: LIFE.newMe(seed), loan: null, partners: [], ask: null,
    regulars: {}, crew: [], candidates: null, place: 'home', home: has(D.CITIES, home) ? home : 'newyork', away: {}, chapter: 0, mastery: { prep: 0, cook: 0, season: 0, plate: 0 }, owned: [],
    room: { wall: '#ffd9a0', wall2: '#ffc878', pattern: 'plain', floor: 'boards', floorColor: '#a8623a', sign: color || '#e2452e', counter: '#7a2e4d', uniform: '#ffffff', music: 'house', items: [['table', -2.7, -2.7, '#c8743c'], ['stool', -3.5, -2.4, '#e2452e'], ['stool', -1.95, -2.9, '#e2452e']].map(([type, x, y, c]) => ({ type, x, y, color: c, size: 1, turn: 0 })) },
    ways: 1, biz: TOWN.newBiz(has(TOWN.TYPES, type) ? type : 'restaurant'), drinks: {}, poured: {}, brand: null, towns: {}, mem: {}, types: {}, goods: {}, news: [], fr: null, offer: null, bills: 0,
    stats: { served: 0, happy: 0, invented: 0 }, history: [], won: false, relaxed: false, seenHelp: {},
  };
}

// the big equipment waits until the block is yours
const forSale = (s, u) => !s.owned.includes(u.id) && !(u.late && !s.chapter), canBuy = (s, u) => forSale(s, u) && (!u.needs || s.owned.includes(u.needs));
const menuSlots = s => 3 + ['menu4','menu5','menu6'].filter(u => s.owned.includes(u)).length;
const burners = s => Math.max(1, 1 + ['burner2','burner3'].filter(u => s.owned.includes(u)).length - (UPKEEP.down(s, 'stove') ? 1 : 0));
const finished = (s, effect) => s.place === 'home' && D.REGULARS.some(r => r.effect === effect && s.regulars[r.id]?.done);
const level = xp => xp >= 30 ? 3 : xp >= 15 ? 2 : xp >= 5 ? 1 : 0;
const ambience = s => clamp((s.room.items.length + (globalThis.WALLS?.of(s.room).length || 0)) * 1.1, 0, 12) + (s.room.music !== 'off' ? 1 : 0);
const rent = s => Math.round(((s.place === 'home' ? 16 + Math.min(24, Math.floor(Math.max(0, s.rep - 15) * .34)) : spot(s).rent) + s.biz.size * 6) * TOWN.typeOf(s).rent * CITY.rent(s) * SAGA.rent(s));
const seats = s => 7 + (s.owned.includes('seats1') ? 3 : 0) + (s.owned.includes('seats2') ? 4 : 0) + s.biz.size * 3;
// friends working your shift bring people with them: half as many guests again for each
let mates = 0;
const guestCount = s => s.day === 1 ? 3 : Math.round(crowdOf(s) * (1 + mates * .5)), crowdOf = s => s.day === 1 ? 3 : Math.max(2, Math.round((Math.min(seats(s), 4 + Math.floor(s.rep / 10) + s.biz.size * 1.5) + (finished(s, 'crowd') ? 1 : 0) + spot(s).crowd + LIFE.extraPlates(s) + STORY.buzz(s) + ROOTS.crowd(s) + SAGA.crowd(s)) * TOWN.draw(s).all * LIFE.crowdMult(s) * ROOTS.mult(s) * SAGA.mult(s)));
const portions = (s, r) => r.comps.length ? Math.min(...r.comps.map(c => s.pantry[c.ing] || 0)) : 0;
const menuRecipes = s => SAGA.menu(s, s.menu.map(id => s.recipes.find(r => r.id === id)).filter(Boolean));
const patienceFor = (s, who) => (82 + ambience(s) * 1.5 + (finished(s, 'patience') ? 18 : 0)) * TOWN.typeOf(s).patience * (worker(s, 'server') ? 1.2 : 1) * (who ? TOWN.WHO[who].patience : 1) * LIFE.linger(s);
const doneZone = s => { const w = .17 + level(s.mastery.cook) * .02 + (s.owned.includes('stove') ? .04 : 0) + (finished(s, 'burner') ? .04 : 0) - (UPKEEP.down(s, 'stove') ? .05 : 0); return [.82 - w / 2, .82 + w / 2]; };

// What to buy so tonight's menu does not run out.
function shoppingList(s) {
  const menu = menuRecipes(s), need = {};
  if (!menu.length) return { need, cost: 0 };
  const each = Math.ceil(guestCount(s) / menu.length) + 1;
  for (const r of menu) for (const c of r.comps) need[c.ing] = (need[c.ing] || 0) + each;
  let cost = 0;
  for (const k of Object.keys(need)) { need[k] = Math.max(0, need[k] - (s.pantry[k] || 0)); if (!need[k]) delete need[k]; else cost += need[k] * TOWN.priceOf(s, ing(k, s.custom)); }
  return { need, cost: round2(cost) };
}
// Fresh food is worth buying close to when you cook it. Freshness runs from 100 down to the bin.
const FADE = { sea: 44, meat: 32, dairy: 24, veg: 25, fruit: 24, egg: 12 }, hasFridge = s => s.owned.includes('fridge') && !UPKEEP.down(s, 'fridge'), chill = s => !hasFridge(s) ? 1 : s.owned.includes('walkin') ? .22 : .35;
const freshness = (s, id) => { const i = ing(id, s.custom); return i && FADE[i.kind] ? s.fresh?.[id] ?? 75 : 100; };
const nightsLeft = (s, id) => { const i = ing(id, s.custom), f = i && FADE[i.kind]; return f ? Math.max(1, Math.ceil((freshness(s, id) - 15) / (f * chill(s)))) : 99; };
const freshOf = (s, ids) => { const p = ids.filter(id => FADE[ing(id, s.custom)?.kind]); return p.length ? p.reduce((a, id) => a + freshness(s, id), 0) / p.length : 100; };
function fade(s) { let waste = 0; s.fresh ||= {}; for (const id in s.pantry) { const i = ing(id, s.custom), f = i && FADE[i.kind]; if (!f || !(s.pantry[id] > 0)) { delete s.fresh[id]; continue; } const now = freshness(s, id) - f * chill(s); if (now <= 15) { waste += s.pantry[id] * i.price; delete s.pantry[id]; delete s.fresh[id]; } else s.fresh[id] = Math.round(now); } return round2(waste); }
// the closest thing in the kitchen when something has run out
function swapFor(s, id, used) { const a = ing(id, s.custom); if (!a) return null; let best = null, bd = 6.5; for (const k in s.pantry) { const b = ing(k, s.custom); if (!b || !(s.pantry[k] > 0) || k === id || used.includes(k) || b.kind !== a.kind) continue; const d = a.taste.reduce((x, v, j) => x + Math.abs(v - b.taste[j]), 0) + (a.shape === b.shape ? 0 : 1); if (d < bd) { bd = d; best = b; } } return best; }
const HERBS = ['cilantro', 'basil', 'mint', 'scallion', 'parsley', 'chili'].filter(k => has(D.ING, k));
function buy(s, id, qty, src = 'corner') {
  const i = ing(id, s.custom); if (!i || qty <= 0 || !TOWN.openNow(s, src) || !TOWN.sells(s, i, src)) return 0;
  const each = TOWN.priceOf(s, i, src), n = Math.min(qty, Math.floor((s.cash + 1e-6) / each)); if (n <= 0) return 0;
  if (n < (TOWN.SOURCES[src].each || 1)) return 0; const had = s.pantry[id] || 0; if (FADE[i.kind]) { const f = freshness(s, id); (s.fresh ||= {})[id] = Math.round((had * f + n * STORY.fresher(s, i, TOWN.SOURCES[src].fresh)) / (had + n)); }
  s.cash = round2(s.cash - n * each); s.pantry[id] = had + n; s.spent = round2((s.spent || 0) + n * each); STORY.bought(s, i, n * each);
  return n;
}
// Buys whole portions of each dish in turn, so a short budget still leaves something cookable.
function stockUp(s) {
  const menu = menuRecipes(s); if (!menu.length) return 0;
  const before = s.cash, each = Math.ceil(guestCount(s) / menu.length) + 1;
  const reserved = {};
  for (let k = 1; k <= each; k++) for (const r of menu) {
    const lack = {}; let cost = 0;
    for (const c of r.comps) { const want = (reserved[c.ing] || 0) + (lack[c.ing]?.w || 0) + 1; const have = s.pantry[c.ing] || 0; lack[c.ing] = { w: (lack[c.ing]?.w || 0) + 1, b: Math.max(0, want - have) }; }
    for (const id in lack) cost += lack[id].b * TOWN.priceOf(s, ing(id, s.custom));
    if (cost > s.cash + 1e-6) continue;
    for (const id in lack) { buy(s, id, lack[id].b); reserved[id] = (reserved[id] || 0) + lack[id].w; }
  }
  return round2(before - s.cash);
}

function makeOrder(s, r, opts = {}) {
  const menu = menuRecipes(s), info = new Map(menu.map(m => [m.id, analyse(m, s.custom)]));
  const reg = opts.regular, st = reg && s.regulars[reg.id], easy = s.day === 1;
  // a neighbor who has been here before, and the special on the board out front
  const again = reg ? null : LIFE.askAgain(s, opts.last, menu, r), board = !reg && LIFE.kindOf(s) === 'special' && menu.find(m => m.id === LIFE.planOf(s)?.id);
  const o = { kind: 'dish', salt: 'normal', avoid: null };
  let target = pick(menu, r), first, plain;
  if (reg) {
    const usual = st?.usual && menu.find(m => m.id === st.usual);
    const fits = menu.filter(m => info.get(m.id).traits.includes(reg.trait));
    if (usual && r() < .65) { o.kind = 'usual'; o.id = usual.id; target = usual; first = pick(['The usual, please.', 'You know what I like.', 'Same as always.'], r); plain = `My usual. The ${usual.name}.`; }
    else if (fits.length) { o.kind = 'trait'; o.trait = reg.trait; target = pick(fits, r); first = VOICES.crave(s, reg.trait, r); plain = `I mean ${D.TRAITS[reg.trait][0]}.`; if (st?.usual && !usual) first = 'You took my usual off the menu? Fine. ' + first; }
    else { o.kind = 'any'; first = `I was hoping for ${D.TRAITS[reg.trait][0]}, but surprise me.`; plain = 'Anything you are proud of.'; }
    if (reg.salt) o.salt = reg.salt;
    if (reg.avoid) o.avoid = reg.avoid;
  } else {
    const town = again?.id || opts.chef || opts.who === 'courier' ? null : CITY.order(s, r);
    const roll = easy ? (opts.index === 0 ? 0 : r() * .7) : r();
    const traits = [...new Set(menu.flatMap(m => info.get(m.id).traits))], local = [...spot(s).loves, ...(s.day > 2 ? TOWN.today(s).wants : []), ...(opts.likes || [])].filter(t => traits.includes(t));
    if (again?.id) { o.id = again.id; o.was = again.was; target = menu.find(m => m.id === again.id); first = again.first; plain = `The ${target.name}, like last time.`; }
    else if (opts.chef) { o.kind = 'any'; first = 'We booked the table by the kitchen. Show us what this place can do.'; plain = 'Your best plate. We are paying double for it.'; }
    else if (town?.id) { o.id = town.id; target = menu.find(m => m.id === town.id); first = town.first; plain = town.plain; }
    else if (town) { o.kind = 'any'; first = town.first; plain = town.plain; }
    else if (board && r() < .5) { o.id = board.id; target = board; first = 'I will take the special on the board.'; plain = `The blue plate. That is the ${board.name}.`; }
    else if (roll < .3 || !traits.length) { o.id = target.id; first = VOICES.dish(s, target.name, ['One ~, please.', 'I hear good things about the ~.', '~. I have been thinking about it since noon.'], r); plain = `The ${target.name}.`; }
    else if (roll < .9) { o.kind = 'trait'; o.trait = pick(local.length && r() < .5 ? local : traits, r); target = pick(menu.filter(m => info.get(m.id).traits.includes(o.trait)), r); first = VOICES.crave(s, o.trait, r); plain = `I mean ${D.TRAITS[o.trait][0]}.`; }
    else { o.kind = 'any'; first = VOICES.any(s, ['Surprise me. I trust your face.', 'Whatever you would eat right now.', 'Your best plate. No pressure. Some pressure.'], r); plain = 'Really, anything you are proud of.'; }
  }
  if (!easy && !reg) {
    if (r() < .32) {
      const can = Object.keys(D.AVOID).filter(tag => { const c = target.comps.map(c => ing(c.ing, s.custom)); const k = c.filter(i => tagged(i, tag)).length; return k > 0 && c.length - k >= 3 && !(o.kind === 'dish' && ['meat', 'sea'].includes(tag)) && !c.some(i => tagged(i, tag) && target.name.toLowerCase().includes(i.name.toLowerCase().split(' ').pop())) && !(o.trait === 'spicy' && tag === 'hot') && !(o.trait === 'meaty' && tag === 'meat') && !(o.trait === 'seafood' && tag === 'sea') && !(o.trait === 'rich' && tag === 'dairy'); });
      if (can.length) o.avoid = pick(can, r);
    }
    if (r() < .28) o.salt = r() < .5 ? 'light' : 'heavy';
  }
  if (!easy && !reg && !opts.chef && !['courier', 'tourist'].includes(opts.who) && r() < .24) first = `${CITY.hello(s, r)} ${first}`;
  const extra = [], pe = [];
  if (o.avoid) { extra.push(VOICES.avoid(s, o.avoid, r)); pe.push(`No ${D.AVOID[o.avoid][0]}.`); }
  if (o.salt !== 'normal') { extra.push(VOICES.salt(s, o.salt, r)); pe.push(`And ${D.SALT[o.salt][0]}.`); }
  if (again?.lead) first = `${again.lead} ${first}`; if (opts.party > 1) o.party = opts.party; if (opts.who) o.who = opts.who; if (opts.chef) o.chef = true; if (opts.seat) o.seat = opts.seat;
  o.line = [first, ...extra].join(' '); o.plain = [plain, ...pe].join(' ');
  return o;
}

const SALT_BAND = { light: [.14, .36], normal: [.4, .62], heavy: [.66, .9] };
const saltScore = (lv, want) => { const [a, b] = SALT_BAND[want]; const d = lv < a ? a - lv : lv > b ? lv - b : 0; return Math.round(clamp(100 - d * 280, 0, 100)); };
const cookScore = (t, zone) => { const d = t < zone[0] ? zone[0] - t : t > zone[1] ? t - zone[1] : 0; return Math.round(clamp(100 - d * 330, 5, 100)); };
const cutScore = (cuts, n, lenient = 0) => { const c = [...cuts].sort((a, b) => a - b); let e = 0; for (let k = 0; k < n; k++) e += Math.abs((c[k] ?? 0) - (k + 1) / (n + 1)); return Math.round(clamp(100 - Math.max(0, e / n - .025 - lenient) * 700, 10, 100)); };
const plateScore = pts => {
  if (!pts.length) return 0; const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const near = pts.length < 2 ? 1 : pts.reduce((s, p, i) => s + Math.min(...pts.filter((_, j) => j !== i).map(q => Math.hypot(p[0] - q[0], p[1] - q[1]))), 0) / pts.length;
  return Math.round(clamp(100 - Math.max(0, Math.hypot(cx, cy) - .12) * 90 - clamp(1 - near / .38, 0, 1) * 45, 10, 100));
};

// a dash of something at the end. Used well it fixes a dish; used badly it buries it.
const TOUCH = { lemon: ['Lemon', [0, 0, 2.3, 0, 0, 0, 0]], chili: ['Chili', [0, 0, 0, 0, 0, 2.4, 0]], butter: ['Butter', [.2, 0, 0, 0, 0, 0, 2.2]], honey: ['Honey', [0, 2.2, 0, 0, 0, 0, 0]], soy: ['Soy', [1, 0, 0, 0, 1.8, 0, 0]] };
// what is in a finishing touch, for anybody who cannot have it. why: the word for it, or '' if they can
const TOUCH_HAS = { butter: ['dairy'], brownbutter: ['dairy'], chili: ['hot'], hothoney: ['hot'], chilicrisp: ['hot', 'allium'], fishsauce: ['sea'], drippings: ['meat'], sesame: ['nut'], shallots: ['allium'] };
const touchBad = (k, order) => { const h = TOUCH_HAS[k] || []; return order?.avoid && h.includes(order.avoid) ? D.AVOID[order.avoid][0] : order?.kind === 'trait' && order.trait === 'veggie' && (h.includes('meat') || h.includes('sea')) ? h.includes('meat') ? 'meat' : 'seafood' : ''; };
const touchOf = k => TOUCH[k] || LIFE.FLAVOR[k];
const touchTaste = t => t?.length ? t.reduce((a, k) => a.map((v, j) => v + (touchOf(k)?.[1][j] || 0)), [0, 0, 0, 0, 0, 0, 0]) : null;
// made: { recipe, used:[component indexes], prep, cook, salt 0-1, plate, patience 0-1 }
function judge(s, order, made) {
  const info = analyse(made.recipe, s.custom, touchTaste(made.touch)), why = [];
  const used = made.used.map(k => ing(made.recipe.comps[k].ing, s.custom)).filter(Boolean);
  const season = saltScore(made.salt, order.salt);
  let sat = info.quality * .34 + made.prep * .12 + made.cook * .26 + season * .12 + made.plate * .1 + 3;
  const right = order.kind === 'any' || (order.kind === 'trait' ? info.traits.includes(order.trait) : order.id === made.recipe.id);
  if (!right) { sat -= 42; why.push([-42, order.kind === 'trait' ? `I asked for ${D.TRAITS[order.trait][0]}.` : 'This is not what I ordered.']); }
  if (order.kind === 'any' && info.quality < 70) { sat -= 8; why.push([-8, 'I said your best plate.']); }
  const bad = order.avoid && used.find(i => tagged(i, order.avoid));
  if (bad) { sat -= 38; why.push([-38, `I said no ${D.AVOID[order.avoid][0]}. There is ${bad.name.toLowerCase()} in this.`]); }
  const slip = !bad && (made.touch || []).find(k => touchBad(k, order)); if (slip) { sat -= 38; why.push([-38, `I said no ${touchBad(slip, order).replace(' and ', ' or ')}. I can taste the ${touchOf(slip)[0].toLowerCase()}.`]); }
  const missing = made.recipe.comps.map((c, k) => k).filter(k => !made.used.includes(k)).map(k => ing(made.recipe.comps[k].ing, s.custom)).filter(i => i && !(order.avoid && tagged(i, order.avoid)));
  if (missing.length) { sat -= missing.length * 11; why.push([-11 * missing.length, `Where is the ${missing[0].name.toLowerCase()}?`]); }
  if (made.fresh != null) { if (made.fresh >= 80) { sat += 3; why.push([4, 'You can taste how fresh it is.']); } else if (made.fresh < 45) { const p = (45 - made.fresh) * .4; sat -= p; why.push([-p, 'Something in this was past its best.']); } }
  const heavy = (made.touch || []).find((k, j, all) => all.filter(x => x === k).length > 2); if (heavy) { sat -= 9; why.push([-9, `All I can taste is ${touchOf(heavy)[0].toLowerCase()}.`]); }
  if (made.swaps && order.kind === 'dish') { sat -= 4; why.push([-5, 'You changed something. I noticed.']); }
  if (made.cook < 70) why.push([made.cook - 100, made.note || 'The cooking was off.']); else if (made.cook >= 92) why.push([12, 'Cooked perfectly.']);
  if (season < 55) why.push([(season - 100) * .4, made.salt > SALT_BAND[order.salt][1] ? 'Too salty for me.' : 'It needed more salt.']);
  if (made.prep < 50) why.push([-9, 'The pieces are all different sizes.']);
  if (order.who === 'courier') { /* it goes in a box */ } else if (made.plate >= 88) why.push([6, 'It is almost too pretty to eat.']); else if (made.plate < 45) why.push([-6, 'It looks like it fell onto the plate.']);
  if (info.quality >= 85) why.push([11, 'Whoever wrote this recipe knows things.']); else if (info.quality < 50) why.push([-20, info.notes[0]]);
  if (made.patience < .25) { sat -= 9; why.push([-9, 'That took a while.']); } else if (made.patience > .6) { sat += 4; why.push([4, 'Fast, too.']); }
  if (spot(s).loves.some(t => info.traits.includes(t)) && right) { sat += 4; why.push([5, `That is how we like it in ${spot(s).city}.`]); }
  const who = TOWN.WHO[order.who], price = priceAt(s, made.recipe), over = made.recipe.price / info.fair - 1, plates = Math.max(1, made.plates || 1);
  if (order.party > plates) { sat -= 10; why.push([-12, `There are ${order.party} of us.`]); }
  if (s.biz.clean < 40) { sat -= 5; why.push([-7, 'The place could use a mop.']); }
  if (order.who === 'critic' && info.quality < 78) { sat -= 6; why.push([-8, 'I have eaten this dish in better rooms.']); }
  if (over > .12) { const p = Math.min(38, (over - .12) * 70 * (who?.sense || 1)); sat -= p; if (p > 4) why.push([-p, 'Pricey for what it is.']); }
  else if (over < -.15) { sat += 4; why.push([4, 'And a fair price.']); }
  if (order.was && right && price > order.was * 1.07) { sat -= 4; why.push([-8, `It was $${order.was.toFixed(2)} last time.`]); }
  if (order.seat) { sat += 3; why.push([4, `You kept my seat ${LIFE.PLACE[order.seat]}.`]); }
  if (made.form) { sat += made.form * 4; if (made.form < -.5) why.push([-7, 'You look tired. It tastes tired.']); }
  const more = LIFE.plateBoost(s, order, made.recipe, info, plates); sat += more.sat; why.push(...more.why); const sp = SAGA.boost(s, info); more.pay *= sp.pay; sat += sp.sat; why.push(...sp.why);
  const town = CITY.judge(s, order, made, right); sat += town.sat; why.push(...town.why);
  const side = CRAFT.judge(made.side); sat += side.sat; why.push(...side.why);
  const hand = ROOTS.judge(made.hand); sat += hand.sat; why.push(...hand.why);
  sat = clamp(Math.round(sat + (order.who === 'courier' ? 4 : ambience(s) * .35)), 0, 100);
  if (order.chef) { if (sat >= 80) { more.pay *= 2; more.rep = 1.5; why.push([30, 'Worth the table. Worth the price.']); } else { more.pay *= .7; more.rep = -1.5; why.push([-30, 'I paid for the chef’s table. This is not that.']); } }
  const paid = round2((sat < 25 ? 0 : sat < 40 ? price / 2 : price) * more.pay * (order.who === 'courier' ? .85 : 1));
  let tip = sat > 62 ? price * (sat - 62) / 38 * .3 : 0;
  if (finished(s, 'tips')) tip *= 1.25; tip *= (who?.tip || 1) * (worker(s, 'server') ? 1.15 : 1);
  tip *= Math.max(1, ...s.crew.map(c => D.PERSONAS[c.persona][2].tips || 1));
  tip = Math.round(tip * plates * 4) / 4;
  let rep = (sat - 55) / 25; if (rep > 0) rep *= (1 - s.rep / 130) * (finished(s, 'fame') ? 1.3 : 1); rep *= order.who === 'critic' ? 5 : order.who === 'foodie' ? 1.8 : rep < 0 ? Math.min(1.5, plates) : plates; if (rep < 0 && s.rep < 12) rep *= .4; rep += more.rep;
  why.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]));
  return { sat, slip: bad || slip ? 1 : 0, paid: Math.max(0, round2(paid * plates + side.pay)), tip, plates, rep: round2(rep), why: why.slice(0, 3), right, season, info, cuts: more.cuts || 0, plate1: town.plate || 0 };
}

function regularsToday(s, r) {
  return s.place !== 'home' ? [] : D.REGULARS.filter(g => s.day >= g.day && !((s.regulars[g.id]?.away || 0) > s.day) && (!s.regulars[g.id] || r() < .62)).slice(0, 3);
}
function meetRegular(s, reg, recipe, sat) {
  const m = s.regulars[reg.id] ||= { visits: 0, love: 25, usual: null, low: 0, beat: 0, done: false, away: 0 };
  m.visits++; m.love = clamp(Math.round(m.love + (sat - 50) / 3), 0, 100);
  let line = null, reward = null;
  if (sat >= 60) { m.low = 0; if (sat >= 70) m.usual = recipe.id; if (m.beat < reg.beats.length) { line = reg.beats[m.beat++]; if (m.beat === reg.beats.length) { m.done = true; reward = reg.reward; } } }
  else if (sat < 40) { m.low++; line = m.low >= 2 ? 'I think I will try somewhere else for a while.' : 'Not your best night. It happens.'; if (m.low >= 2) { m.away = s.day + 4; m.low = 0; } }
  return { line, reward };
}

// off: you took the night off and this place's manager ran it.
function closeDay(s, log, off, r = rng(s.seed + s.day * 101)) {
  const now = TOWN.today(s), me = spot(s), news = [], own = off ? runPlace(s, s.place, r) : null, branches = Object.keys(s.away).map(id => runPlace(s, id, r)), others = round2(branches.reduce((a, b) => a + b.profit, 0));
  const sales = own ? own.sales : round2(log.reduce((a, g) => a + (g.paid || 0), 0)), tips = own ? own.tips : round2(log.reduce((a, g) => a + (g.tip || 0), 0));
  const cost = rent(s), wages = payroll(s), served = log.filter(g => !g.lost), plates = served.reduce((a, g) => a + (g.plates || 1), 0), avg = k => served.length ? served.reduce((a, g) => a + g[k], 0) / served.length : 0;
  const sh = own ? { sales: own.shelfSales || 0, cost: own.shelfCost || 0, sold: own.sold || 0, top: own.shelfTop } : TOWN.shelfNight(s, s, r), shelf = round2(sh.sales - sh.cost);
  if (own) { s.cash = round2(s.cash - own.groceries); s.spent = round2((s.spent || 0) + own.groceries); s.stats.served += own.guests; }
  else s.biz.clean = clamp(s.biz.clean - (plates + log.length - served.length) * .9 - (s.day > 1 ? 2 : 0) + (worker(s, 'cleaner') ? 10 + TOWN.hand(worker(s, 'cleaner')) / 6 : 0) + s.crew.reduce((a, c) => a + (D.PERSONAS[c.persona][2].clean || 0) + (TOWN.QUIRKS[c.quirk]?.[2].clean || 0), 0), 0, 100);
  s.stats.served += branches.reduce((a, b) => a + b.guests, 0);
  news.push(...UPKEEP.night(s, own ? own.guests : plates));
  if (LIFE.cleanBoard(s)) s.biz.clean = clamp(s.biz.clean + 2, 0, 100);
  const waste = fade(s); if (s.owned.includes('garden')) { const h = HERBS.includes(s.biz.herb) ? s.biz.herb : HERBS[0], n = Math.min(3, 9 - (s.pantry[h] || 0)); if (n > 0) { const had = s.pantry[h] || 0; s.fresh[h] = Math.round((had * freshness(s, h) + n * 100) / (had + n)); s.pantry[h] = had + n; } }
  // everything around the kitchen: the franchise, the crew, the inspector and the competition
  const fr = TOWN.franchiseNight(s, r), royalty = round2(fr.royalty - fr.support), sat = own ? own.sat : served.length ? Math.round(avg('sat')) : 0; news.push(...fr.news);
  for (const id of placeIds(s)) { const p = id === s.place ? s : s.away[id], b = branches.find(b => b.id === id); news.push(...TOWN.crewNight(s, p, { sat: b ? b.sat : sat || 60, name: spot(s, id).name }, r)); }
  for (const id of placeIds(s)) { const b = branches.find(b => b.id === id); news.push(...LIFE.goalNight(s, id === s.place ? s : s.away[id], { sat: b ? b.sat : sat })); }
  const saga = SAGA.night(s, log, own, r); news.push(...saga.news); const tonight = LIFE.planNight(s, r); news.unshift(...CITY.night(s, own ? [] : served), ...tonight.news); LIFE.workNight(s, { plates: own ? 0 : plates, lost: log.filter(g => g.lost && !g.balk).length, sat, off: !!off });
  news.unshift(...ROOTS.night(s, r)); const days = DAYS.night(s, r), land = ESTATE.night(s, r); news.unshift(...land.news, ...days.news); news.unshift(...HEIRS.night(s), ...CART.night(s, r), ...STORY.night(s)); delete s.night;
  let fine = 0; if (s.day > 8 && s.day % 10 === 8) for (const id of placeIds(s)) { const p = id === s.place ? s : s.away[id], v = TOWN.inspect(s, p, id === 'home' ? s.name : spot(s, id).name); fine += v.fine; if (v.fine) p.rep = Math.max(0, p.rep - 3); if (id === s.place || v.fine) news.push(v.text); }
  const pours = BRAND.tapNight(s, s, own ? own.guests : COUNTER.wayOf(s) === 'pour' && !log.some(g => g.dish) ? 0 : plates), label = BRAND.night(s, r); news.push(...label.news);
  if (s.day > 1) for (const area of new Set(placeIds(s).map(TOWN.areaOf))) { const n = TOWN.rivalNight(s, area, r); if (area === TOWN.areaOf(s.place)) news.push(...n); }
  const way = COUNTER.wayOf(s), counter = way !== 'kitchen' && !own && !log.some(g => g.dish); const calm = counter ? COUNTER.quiet(s, log) : null; if (counter) { news.push(...COUNTER.night(s)); COUNTER.review(s, log, r); } else if (!own && served.length) TOWN.review(s, log, r); delete s.floor; TOWN.poach(s, r);
  const groceries = s.spent || 0, bills = round2((s.bills || 0) + fine); s.spent = 0; s.bills = 0;
  const shift = s.shift || 0; delete s.shift; const utilities = round2(utility(own ? own.guests : plates, s) + (LIFE.hotFridge(s) ? 2 : 0));
  // what the people who stayed ordered after dinner, and anything else that turned up tonight
  const sat2 = log.filter(g => g.tab > 0), tabs = round2(sat2.reduce((a, g) => a + g.tab, 0)), purse = STORY.takings(s), found = round2(purse.reduce((a, x) => a + x[1], 0));
  const before = round2(sales + tips + shelf + shift + tabs + found + (calm?.cash || 0) + saga.cash + tonight.cash + pours.cash + label.cash + land.cash - land.per - days.cost - cost - wages - utilities - groceries - bills + others + royalty), extra = [...(calm?.cash ? [[`${calm.n} more who helped themselves`, calm.cash]] : []), ...(tabs ? [[`Drinks, coffee and dessert, ${sat2.length} table${sat2.length === 1 ? '' : 's'}`, tabs]] : []), ...purse, ...saga.extra, ...(tonight.cash ? [[tonight.label, tonight.cash]] : []), ...(pours.cash ? [[`${pours.n} drinks. Best seller, ${pours.top}`, pours.cash]] : []), ...(label.cash ? [[label.sold ? `${label.sold} ${s.brand.name} products sold to shops` : `${s.brand.name}, running cost`, label.cash]] : []), ...(land.n ? [[`${land.n} propert${land.n === 1 ? 'y' : 'ies'}`, land.cash]] : []), ...(land.per ? [['Mortgage payments', -land.per]] : []), ...(days.cost ? [[days.label, -days.cost]] : []), ...LIFE.dues(s, before)], more = round2(extra.reduce((a, x) => a + x[1], 0));
  s.cash = round2(s.cash + sales + tips + shelf + shift - cost - wages - utilities + others + royalty - fine + more);
  const profit = round2(sales + tips + shelf + shift - cost - wages - utilities - groceries - bills + more), total = round2(profit + others + royalty); s.best = Math.max(s.best || 0, total);
  let repaid = 0; if (s.tab > 0 && total > 0) { repaid = round2(Math.min(s.tab, total * .25, Math.max(0, s.cash - 30))); s.tab = round2(s.tab - repaid); s.cash = round2(s.cash - repaid); }
  // falling behind is allowed; being buried is not. The tab stops at a limit, and the block steps in once it gets there.
  let loan = 0, supper = 0; if (s.cash < 35) { loan = Math.ceil(60 - s.cash); s.cash = round2(s.cash + loan); s.tab = round2(Math.min(TAB_MAX, s.tab + loan)); if (s.tab >= TAB_MAX && !(s.day - (s.supper || -99) < 14)) { supper = round2(s.tab * .6); s.tab = round2(s.tab - supper); s.cash = round2(s.cash + 40); s.rep = Math.max(s.rep, 14); s.supper = s.day; } }
  learn(s.crew); for (const id in s.away) learn(s.away[id].crew);
  const tipsOut = [], lost = log.filter(g => g.lost && !g.balk).length, balk = log.filter(g => g.balk).length;
  if (balk) tipsOut.push(`${balk} part${balk > 1 ? 'ies' : 'y'} read the menu and left. The prices were more than they had.`);
  if (lost) tipsOut.push(`${lost} order${lost > 1 ? 's' : ''} went unserved. Start the slowest pan first, or add a burner.`);
  const wrong = served.filter(g => !g.right).length; if (wrong && counter) tipsOut.push(`${wrong === 1 ? 'One person' : `${wrong} people`} did not get what they came for.`); else if (wrong) tipsOut.push(`${wrong === 1 ? 'One guest' : `${wrong} guests`} got a different dish from the one they wanted. Tap “Say that again?” and they will say it plainly.`); const slips = served.filter(g => g.slip).length; if (slips) tipsOut.push(`${slips === 1 ? 'One plate' : `${slips} plates`} had something in it the guest asked you to leave out. Before you cook, tap a food to take it off.`);
  if (served.length && !counter) {
    const worst = Object.keys(D.STATIONS).map(k => [k, avg(k)]).sort((a, b) => a[1] - b[1])[0];
    if (worst[1] < 80) tipsOut.push(`${D.STATIONS[worst[0]]} was your weakest station, at ${Math.round(worst[1])} out of 100.`);
    if (served.some(g => g.why?.some(w => w[1].startsWith('Pricey')))) tipsOut.push('Guests called a dish pricey. Its fair price is shown on the menu.');
  }
  if (s.biz.clean < 45) tipsOut.push('The room is getting grubby. Clean it under Store before the inspector comes.');
  if (!off && !own && !counter && TOWN.shelfy(s)) { const L = Object.values(s.biz.shelf), all = L.reduce((a, b) => a + b, 0); if (L.length < 4) tipsOut.unshift('Your shelves are nearly bare, and shelves are what this place lives on. Put four or more things on them under Store, Shelves.'); else if (sh.sold >= all * .8) tipsOut.push('The shelves were almost empty by closing. Stock more of each thing, or add another.'); }
  if (waste > 6) tipsOut.push(`$${waste.toFixed(2)} of fresh food went off. Buy closer to the night${hasFridge(s) ? '' : ', or save up for the fridge'}.`);
  if (loan && !supper) tipsOut.unshift('Short on cash? One night washing dishes across the street is steady money, and you learn something.');
  if (profit < 0 && !counter && groceries > sales * .5 && sales > 0) tipsOut.push('Groceries ate more than half your sales. Leftover dry goods will help tomorrow.');
  for (const b of branches) if (!b.open || b.sat < 60) tipsOut.push(`${b.name}: ${b.why}`);
  if (own) tipsOut.unshift(own.why); else if (!counter && served.length && LIFE.route(s).steps > 18) tipsOut.push('You spent the night walking. Move the stations closer together under Store, Kitchen.');
  if (!own && LIFE.form(s) < -.3) tipsOut.unshift('You are worn out, and it shows on the plates. Get an early night, or let a manager take one.');
  const full = log.filter(g => g.stay === 'full').length; if (full) tipsOut.push(`${full} guest${full > 1 ? 's' : ''} wanted to sit down but every seat was taken. That is about $${(full * Math.max(3, sat2.length ? tabs / sat2.length : 0)).toFixed(0)} in drinks and dessert. Add a table, or keep the tables moving under Tonight.`);
  if (!tipsOut.length) tipsOut.push('A clean night. Nothing held you back.');
  const by = {}; served.filter(g => g.dish).forEach(g => (by[g.dish] ||= []).push(g.sat)); const best = Object.entries(by).map(([k, v]) => [k, Math.round(v.reduce((a, b) => a + b, 0) / v.length)]).sort((a, b) => b[1] - a[1])[0];
  const report = { way: counter ? way : '', day: s.day, sales, tips, shelf, sold: sh.sold, shelfTop: sh.top, bills, royalty, units: fr.units, rent: cost, wages, groceries, utilities, shift, supper, extra, waste, profit, repaid, loan, total, others, branches, off: !!off, cleared: log.filter(g => g.ate === 'all').length, pushed: log.filter(g => g.ate === 'left').length, ate: log.filter(g => ['regular', 'lunch', 'tired', 'cozy'].includes(g.stay)).length, served: own ? own.guests : plates, lost, avg: sat, best, news: news.slice(0, 6), holiday: now.hol?.name || '', place: me.name, tipsOut: tipsOut.slice(0, 3), saga: saga.stories };
  s.news = [...news.map(t => ({ day: s.day, t })), ...(s.news || [])].slice(0, 24);
  s.history.push({ day: s.day, profit, total, avg: report.avg, rep: Math.round(s.rep) }); if (s.history.length > 60) s.history.shift();
  s.day++; s.candidates = null; for (const id in s.away) s.away[id].candidates = null;
  return report;
}

// n people looking for work today. A job ad brings more, and better ones.
// A paid night in somebody else's kitchen. Your own doors stay shut, and rent is still due.
const SHIFT = 52, canShift = s => s.day > 1 && s.cash < 130 && s.place === 'home';
function washDishes(s) { if (!canShift(s)) return null; s.shift = SHIFT; const k = pick(['prep', 'cook', 'season', 'plate'], rng(s.seed + s.day)); s.mastery[k]++; const r = closeDay(s, []); r.taught = k; r.tipsOut = [`You washed dishes across the street and watched their best cook. ${D.STATIONS[k]} makes a little more sense now.`]; return r; }
const newFaces = s => makeCandidates(s, rng(s.seed + s.day * 31 + s.place.length * 7));
function makeCandidates(s, r, n = 3, lift = 0) {
  const names = D.STAFF_NAMES.filter(n => !s.crew.some(c => c.name === n)).sort(() => r() - .5), ps = Object.keys(D.PERSONAS).sort(() => r() - .5), qs = Object.keys(TOWN.QUIRKS), met = [];
  return Array.from({ length: n }, (_, k) => { const persona = ps[k % ps.length], skill = Math.round(clamp(66 + lift + r() * 16 + D.PERSONAS[persona][2].skill, 45, 95)); const c = { name: names[k % names.length], persona, skill, wage: Math.round(8 + (skill - 50) * .22), seed: Math.floor(r() * 1e6), days: 0, station: null, mood: 68, quirk: pick(qs, r) }, h = PEOPLE.hire(rng(c.seed + 17), [...s.crew.map(c => c.name), ...met]); if (h) Object.assign(c, h); met.push(c.name); return c; });
}

const all = s => placeIds(s).map(id => at(s, id)), cities = s => new Set(placeIds(s).map(id => spot(s, id).city)).size, regions = s => new Set(placeIds(s).map(id => spot(s, id).region)).size;
const CHAPTERS = [
  { name: 'Own the block', text: 'Finish these to become the neighborhood’s place and open a second one.', won: 'The block is yours. Two empty storefronts across town have your name on a sticky note.', goals: [
    ['Serve 10 guests', s => [s.stats.served, 10]], ['Put your own recipe on the menu', s => [s.recipes.some(r => r.own && s.menu.includes(r.id)) ? 1 : 0, 1]], ['Furnish the room with 8 things', s => [s.room.items.length, 8]], ['Hire someone', s => [all(s).some(p => p.crew.length) ? 1 : 0, 1]],
    ['Win over 3 regulars', s => [Object.values(s.regulars).filter(m => m.love >= 60).length, 3]], ['Reach 55 reputation', s => [Math.floor(s.rep), 55]], ['Hold $500', s => [Math.floor(s.cash), 500]]] },
  { name: 'Take the city', text: 'Look under Town, Cities. A place needs a manager to run while you cook somewhere else.', won: 'The whole city knows the name. Other towns nearby are calling.', goals: [
    ['Run 3 restaurants', s => [placeIds(s).length, 3]], ['Put a manager in 2 of them', s => [all(s).filter(p => worker(p, 'manager')).length, 2]], ['Make $250 in one night', s => [Math.floor(s.best || 0), 250]]] },
  { name: 'Cross the region', text: 'Every city has its own appetite. Match the menu to the town.', won: 'You own this corner of the map. Now the rest of it is open.', goals: [
    ['Be in 4 cities', s => [cities(s), 4]], ['Reach 60 reputation at 4 places', s => [all(s).filter(p => p.rep >= 60).length, 4]], ['Make $450 in one night', s => [Math.floor(s.best || 0), 450]]] },
  { name: 'Coast to coast', text: 'One restaurant in every region, and all of them good.', won: 'From one burner on a block people drove past, to every corner of America. They still ask who wrote the recipes.', goals: [
    ['Be in all 5 regions', s => [regions(s), 5]], ['Reach 75 reputation at 6 places', s => [all(s).filter(p => p.rep >= 75).length, 6]], ['Make $900 in one night', s => [Math.floor(s.best || 0), 900]]] },
  { name: 'Become a franchise', text: 'Other people want to run your restaurant. Sell them licenses under Business, Money, and keep the standard high.', won: 'Your name is on corners you have never stood on. Somewhere tonight, a stranger is cooking your recipe exactly right.', goals: [
    ['Sign 12 franchisees', s => [s.fr?.signed || 0, 12]], ['Hold brand strength at 78', s => [s.fr ? TOWN.brand(s) : 0, 78]], ['Make $2,500 in one night', s => [Math.floor(s.best || 0), 2500]]] },
];
const goals = s => (CHAPTERS[s.chapter]?.goals || []).map(([name, f]) => { if (name.startsWith('Put your own') && COUNTER.is(s)) { name = 'Send 30 people home happy'; f = s => [s.stats.happy, 30]; } const [now, need] = f(s); return { name, now: Math.min(now, need), need, done: now >= need }; });
function advance(s) { const g = goals(s); if (!g.length || !g.every(x => x.done)) return null; const c = CHAPTERS[s.chapter++]; TOWN.startFranchise(s); return c; }

function cleanIngredient(x) {
  x = x && typeof x === 'object' ? x : {};
  const kind = has(D.KINDS, x.kind) ? x.kind : 'veg';
  const taste = D.TASTES.map((_, k) => clamp(Math.round(Number(Array.isArray(x.taste) ? x.taste[k] : 0)) || 0, 0, 5));
  const methods = { meat: 'GPSB', sea: 'GPSRT', egg: 'PSB', dairy: 'RBS', starch: 'SBPD', legume: 'SPD', veg: 'RGPSB', fruit: 'RBG', nut: 'RPB', sauce: 'RSPGB', spice: 'RGPSBDT', sweet: 'RSB' }[kind];
  const base = { meat: 1.6, sea: 2, dairy: .8, starch: .4 }[kind] || .3;
  const tags = kind === 'sweet' ? ['dessert'] : []; if (taste[5] >= 3) tags.push('hot');
  return { name: text(x.name, 26) || 'Mystery ingredient', kind, price: round2(base + taste.reduce((a, b) => a + b, 0) * .06), shape: D.SHAPES.includes(x.shape) ? x.shape : 'dice', color: /^#[0-9a-f]{6}$/i.test(x.color) ? x.color : '#c9834f', taste, methods, cut: ['meat','veg','fruit'].includes(kind), tags, own: true, ...(/^[a-z]{2,14}$/.test(x.model || '') ? { model: x.model } : {}) };
}
// Turns an AI draft, or anything else, into a safe recipe plus any new ingredients it needs.
// how a dish looks on the plate: a number the shapes grow from, a layout, the plate itself, and where you last put things
const LAYOUTS = { auto: 'Natural', ring: 'Ring', line: 'Line', pile: 'Piled high', moon: 'Half moon', scatter: 'Scattered' }, PLATES = { round: 'Round', square: 'Square', oval: 'Oval', deep: 'Deep rim' };
function fixLook(r) {
  if (r.style && !has(DISHES, r.style)) delete r.style; if (r.book && !D.BOOK.some(b => b.id === r.book)) delete r.book;
  if (r.look) { const l = r.look; r.look = typeof l !== 'object' ? undefined : { n: Math.abs(Math.floor(+l.n)) % 1e6 || 0, lay: has(LAYOUTS, l.lay) ? l.lay : 'auto', rim: has(PLATES, l.rim) ? l.rim : 'round', color: /^#[0-9a-f]{6}$/i.test(l.color) ? l.color : '#fffaf2' }; if (!r.look) delete r.look; }
  if (r.plated && !(Array.isArray(r.plated) && r.plated.length === r.comps.length && r.plated.every(p => p === null || p && Array.isArray(p.p) && p.p.length === 2 && p.p.every(Number.isFinite) && Number.isFinite(p.z)))) delete r.plated; return r;
}
function cleanDraft(d, s, newId) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.parts)) return null;
  const custom = {}, comps = [];
  for (const p of d.parts.slice(0, 9)) {
    if (!p || typeof p !== 'object') continue;
    let id = typeof p.id === 'string' && ing(p.id, s.custom) ? p.id : null;
    if (!id && p.name) { const n = text(p.name, 26).toLowerCase(); id = Object.values({ ...D.ING, ...s.custom }).find(i => i.name.toLowerCase() === n)?.id; if (!id) { id = newId(); custom[id] = { ...cleanIngredient(p), id }; } }
    if (!id || comps.some(c => c.ing === id)) continue;
    const i = custom[id] || ing(id, s.custom);
    comps.push({ ing: id, m: has(D.METHODS, p.method) ? p.method : bestMethod(i) });
  }
  if (comps.length < 2) return null;
  return { recipe: { name: text(d.name, 32) || 'House special', vessel: has(D.VESSELS, d.vessel) ? d.vessel : 'plate', comps, own: true }, custom };
}
// Loads a save only if its shape is sound. Drops references to things that no longer exist.
function checkSave(s) {
  try {
    if (!s || s.v !== 1 || !Number.isFinite(s.cash) || !Number.isFinite(s.day) || !Number.isFinite(s.rep) || !Array.isArray(s.recipes) || !Array.isArray(s.menu) || !s.room || !Array.isArray(s.room.items) || !s.mastery || !s.stats) return null;
    s.custom ||= {}; s.pantry ||= {}; if (!s.fresh || typeof s.fresh !== 'object' || Array.isArray(s.fresh)) s.fresh = {}; s.regulars ||= {}; s.owned ||= []; s.history ||= []; s.seenHelp ||= {}; for (const k of ['towns', 'mem', 'types', 'goods']) if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {}; if (!Array.isArray(s.news)) s.news = []; s.biz = TOWN.fixBiz(s.biz);
    for (const a in s.towns) if (!Array.isArray(s.towns[a]?.lots) || s.towns[a].lots.length % 8 || s.towns[a].lots.length < 8 || s.towns[a].lots.length > 64 || !s.towns[a].lots.every(b => b && typeof b.s === 'string' && (!['open', 'sale'].includes(b.s) || (has(TOWN.TYPES, b.t) && has(TOWN.STYLES, b.st) && Array.isArray(b.tr) && [b.q, b.p, b.r, b.cash, b.lv].every(Number.isFinite))))) delete s.towns[a];
    if (s.fr && !(Array.isArray(s.fr.units) && Array.isArray(s.fr.apps))) s.fr = null; if (s.offer && !Number.isFinite(s.offer.wage)) s.offer = null;
    s.recipes = s.recipes.filter(r => r && Array.isArray(r.comps) && r.comps.length && r.comps.every(c => ing(c.ing, s.custom) && has(D.METHODS, c.m)));
    const book = m => (Array.isArray(m) ? m : []).filter(id => s.recipes.some(r => r.id === id)), team = c => (Array.isArray(c) ? c : []).filter(x => x && Number.isFinite(x.skill) && Number.isFinite(x.wage) && has(D.PERSONAS, x.persona));
    s.menu = book(s.menu); s.crew = team(s.crew || (s.staff ? [s.staff] : [])); delete s.staff;
    if (!has(D.CITIES, s.home)) s.home = 'newyork'; s.chapter = clamp(Math.floor(s.chapter ?? (s.won ? 1 : 0)) || 0, 0, CHAPTERS.length);
    const away = s.away && typeof s.away === 'object' ? s.away : {}; s.away = {}; if (!spot(s, s.place ||= 'home')) s.place = 'home';
    for (const id of Object.keys(away)) { const p = away[id]; if (id !== s.place && spot(s, id) && p && Number.isFinite(p.rep) && p.room && Array.isArray(p.room.items)) s.away[id] = { rep: p.rep, room: p.room, owned: Array.isArray(p.owned) ? p.owned : [], menu: book(p.menu), pantry: p.pantry || {}, fresh: p.fresh && typeof p.fresh === 'object' ? p.fresh : {}, crew: team(p.crew), candidates: null, biz: TOWN.fixBiz(p.biz) }; }
    s.candidates = null; TOWN.startFranchise(s); LIFE.fix(s); CITY.fix(s); BRAND.fix(s); UPKEEP.fix(s); COUNTER.fix(s); TALK.fix(s); globalThis.BONDS?.fix(s); STORY.fix(s); ROOTS.fix(s); ESTATE.fix(s); DAYS.fix(s); SAGA.fix(s); globalThis.PEARL?.fix(s); HEIRS.fix(s); FLAVOR.fix(s); CART.fix(s); VOICES.fix(s); LESSONS.fix(s); if (s.ahead && !(typeof s.ahead === 'object' && Number.isFinite(s.ahead.day) && s.ahead.at && typeof s.ahead.at === 'object')) delete s.ahead; { const k = s.street, w = v => typeof v === 'string'; const q = s.streetWeek; if (q && ![q.w, q.n, q.b].every(Number.isInteger)) delete s.streetWeek; if (k && !(w(k.c) && w(k.k) && Number.isInteger(k.id))) delete s.street; else if (k) k.near = (Array.isArray(k.near) ? k.near : []).filter(x => x && w(x.name) && Object.hasOwn(TOWN.TYPES, x.type)).slice(0, 2); } s.recipes.forEach(fixLook);
    return s.recipes.length ? s : null;
  } catch { return null; }
}

globalThis.ENGINE = { touchBad, TOUCH_HAS, get mates() { return mates; }, set mates(n) { mates = clamp(Math.floor(n) || 0, 0, 3); }, freshness, nightsLeft, freshOf, fade, swapFor, HERBS, TOUCH, touchOf, touchTaste, washDishes, canShift, SHIFT, TAB_MAX, clamp, round2, rng, pick, has, text, ing, tagged, fit, bestMethod, analyse, newGame, forSale, canBuy, menuSlots, burners, finished, level, ambience, rent, guestCount, portions, menuRecipes, patienceFor, doneZone, shoppingList, buy, stockUp, makeOrder, SALT_BAND, saltScore, cookScore, cutScore, plateScore, judge, regularsToday, meetRegular, closeDay, newFaces, makeCandidates, goals, advance, CHAPTERS, spot, placeIds, at, worker, crewCap, canOpen, openPlace, freshPlace, travel, runPlace, payroll, seats, isBase, dishStyle, DISHES, LAYOUTS, PLATES, fixLook, STYLE_VESSEL, priceAt, cleanIngredient, cleanDraft, checkSave };
})();
