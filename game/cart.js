// The lunch cart: the rung between one shop and two. Somebody you trained takes it out by day. You pick the corner and the dish, and learn who eats where. No drawing here, so Node can test it.
(() => {
const obj = v => !!v && typeof v === 'object' && !Array.isArray(v), has = (o, k) => Object.prototype.hasOwnProperty.call(o, k), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), r2 = n => Math.round(n * 100) / 100, E = () => globalThis.ENGINE, N = () => globalThis.TOWN;
const PRICE = 120, FEE = 6, PACK = 20, LUNCH = .55, WEEKEND = ['Saturday', 'Sunday'];
// id | corner | best days (w weekdays, e weekend, a any) | roof | what they like, two traits | who is there | backdrop | a line when it goes well | a line when the dish was wrong
const SPOTS = Object.fromEntries(`site|The building site|w|0|meaty,spicy|Forty people with half an hour and no kitchen. They have been lifting things since six.|town|A crane operator sent the order down on a rope.|“Is this all of it?” somebody asked, holding a full plate.
steps|The college steps|w|0|noodle,crispy|Students between classes. They eat standing up, and talk with their hands full.|library|Somebody ate two portions during one phone call.|They looked at the board, then at their phones, then went for fries.
plaza|The bank plaza|w|1|veggie,tangy|Office people who want lunch without a nap after it.|town|A whole floor came down in one elevator.|“It looks lovely,” they said. “It looks like a nap.”
park|The park gate|e|0|sweet,crispy|Families, joggers, and children who have just seen the cart.|park|A small child paid in coins and asked for a receipt.|The children looked. The children kept walking.
station|The bus station|a|1|bready,meaty|Everybody has a bag in one hand, so lunch has to fit in the other.|town|A driver held the bus. The passengers voted for it.|It needed two hands. Nobody at a bus station has two hands.
hospital|The hospital doors|a|1|brothy,rich|People coming off a night shift. For them it is dinner, and they are cold.|town|A nurse sat on the wall and did not say anything until the bowl was empty.|They wanted something warm and slow. This was neither.
flea|The flea market|e|0|smoky,sweet|People who came for a lamp and are leaving with a chair. They follow their noses.|town|Somebody traded a lamp for lunch. It works.|There was no smoke to follow, so nobody followed it.
water|The waterfront|e|0|seafood,tangy|Walkers with wind in their hair and nowhere to be.|beach|The gulls came too. The gulls did not pay.|They were looking at the sea, and wanted lunch to match.`.split('\n').map(r => { const [id, name, days, roof, likes, who, place, good, off] = r.split('|'); return [id, { id, name, days, roof: roof === '1', likes: likes.split(','), who, place, good, off }]; }));
const IDS = Object.keys(SPOTS), WET = ['rain', 'storm', 'snow'];

const own = s => !!s.cart, trained = s => s.crew.filter(c => !c.keys && globalThis.HEIRS.ready(c)), cook = s => own(s) && s.crew.find(c => c.name === s.cart.who && c.station !== 'manager') || null, forSale = s => !own(s) && trained(s).length > 0;
function buy(s) { const c = trained(s)[0]; if (!forSale(s) || s.cash < PRICE) return false; s.cash = r2(s.cash - PRICE); s.bills = r2((s.bills || 0) + PRICE); s.cart = { who: c.name, know: [], plan: null, last: null, row: 0, days: 0 }; return true; }
const assign = (s, name) => { const c = trained(s).find(c => c.name === name); if (!own(s) || !c) return false; s.cart.who = c.name; s.cart.plan = null; return true; };
// three corners have a free space today. One of them always suits the day of the week.
function corners(s) { const r = E().rng(s.seed * 7 + s.day * 53), end = WEEKEND.includes(N().today(s).week), fits = x => x.days === 'a' || (x.days === 'e') === end, L = IDS.map(id => [r(), SPOTS[id]]).sort((a, b) => a[0] - b[0]).map(x => x[1]), first = L.find(fits); return [first, ...L.filter(x => x !== first).slice(0, 2)]; }
const dishes = s => E().menuRecipes(s), traits = (s, d) => E().analyse(d, s.custom).traits, planned = s => own(s) && s.cart.plan?.day === s.day ? s.cart.plan : null;
function send(s, spot, dish) { if (!cook(s) || !corners(s).some(x => x.id === spot) || !dishes(s).some(d => d.id === dish)) return false; s.cart.plan = { day: s.day, spot, dish }; return true; }
const recall = s => { if (planned(s)) s.cart.plan = null; };
// how many plates that corner would eat today
function crowd(s, spot, dish, t = N().today(s)) {
  const x = SPOTS[spot], end = WEEKEND.includes(t.week), hits = traits(s, dish).filter(k => x.likes.includes(k)).length, again = s.cart.last?.spot === spot ? s.cart.row : 0;
  return 7.5 * (x.days === 'a' ? 1.05 : (x.days === 'e') === end ? 1.3 : .55) * (WET.includes(t.weather) ? x.roof ? .9 : .35 : t.weather === 'heat' ? .95 : 1) * (t.hol ? 1.15 : 1) * (hits > 1 ? 1.5 : hits ? 1.3 : .7) * Math.max(.6, .86 ** again);
}
// after closing: what came back in the tin
function night(s, r) {
  if (!own(s)) return []; const c = cook(s), p = planned(s), k = s.cart; if (!p || !c) { k.plan = null; if (c) c.mood = Math.min(100, N().mood(c) + 1); k.row = 0; if (k.last) k.last = { ...k.last, spot: '' }; return []; }
  const d = s.recipes.find(x => x.id === p.dish), x = SPOTS[p.spot]; k.plan = null; if (!d) return []; const a = E().analyse(d, s.custom), hit = a.traits.some(t => x.likes.includes(t)), t = N().today(s), wet = WET.includes(t.weather) && !x.roof;
  const sold = Math.max(1, Math.min(PACK, Math.round(crowd(s, p.spot, d, t) * (.55 + a.quality / 200) * (.7 + c.skill / 240) * (.88 + r() * .24)))), price = E().priceAt(s, d) * LUNCH, made = r2(sold * price - Math.min(PACK, Math.ceil(sold * 1.12)) * a.cost * .6 - FEE - c.wage * .5);
  const same = k.last?.spot === p.spot; k.row = same ? k.row + 1 : 1; k.days++; if (!k.know.includes(p.spot)) k.know.push(p.spot); c.mood = clamp(N().mood(c) + (hit && !wet ? .5 : -2), 0, 100); c.skill = Math.min(97, c.skill + .2);
  k.last = { day: s.day, spot: p.spot, dish: d.name.slice(0, 40), sold, made, hit, wet }; globalThis.STORY.owe(s, `The lunch cart, ${sold} plate${sold === 1 ? '' : 's'}`, made); return [`${x.name}: ${wet ? `it poured, and ${c.name} sold ${sold} plates to people hiding under the awning.` : hit ? x.good : x.off}`];
}
// what you know about a corner: their taste only after you have cooked there once
const known = (s, id) => s.cart.know.includes(id);
function fix(s) {
  const k = s.cart; if (k === undefined) return; if (!obj(k) || typeof k.who !== 'string') { delete s.cart; return; } const n = v => Number.isInteger(v) && v >= 0 ? v : 0, p = k.plan, l = k.last;
  s.cart = { who: k.who, know: [...new Set(Array.isArray(k.know) ? k.know : [])].filter(x => has(SPOTS, x)), plan: obj(p) && Number.isInteger(p.day) && has(SPOTS, p.spot) && s.recipes.some(r => r.id === p.dish) ? { day: p.day, spot: p.spot, dish: p.dish } : null, last: obj(l) && (l.spot === '' || has(SPOTS, l.spot)) && typeof l.dish === 'string' && [l.sold, l.made, l.day].every(Number.isFinite) ? { day: l.day, spot: l.spot, dish: l.dish.slice(0, 40), sold: l.sold, made: l.made, hit: !!l.hit, wet: !!l.wet } : null, row: n(k.row), days: n(k.days) };
}
globalThis.CART = { SPOTS, PRICE, FEE, PACK, own, cook, trained, forSale, buy, assign, corners, dishes, planned, send, recall, crowd, night, known, fix };
})();
