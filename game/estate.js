// Property: every lot in town can be yours. Homes, flats, shops, a cinema, empty land, and in the end whole neighborhoods.
// Only rules here. living.js has the screens and outing.js the buildings; town.js decides which lot is what.
(() => {
const D = DATA, N = TOWN, E = () => ENGINE, r2 = n => Math.round(n * 100) / 100, clamp = (n, a, b) => Math.max(a, Math.min(b, n)), has = Object.hasOwn, obj = o => !!o && typeof o === 'object' && !Array.isArray(o);
// what a building is: name | price | what it brings in on an ordinary night | reputation the bank wants | group | which home it makes if you live there | about it
const KINDS = Object.fromEntries(`cottage|Small house|2200|26|30|home|3|Two bedrooms, a porch and a lemon-yellow kitchen.
row|Row house|2900|33|36|home|3|Tall and narrow. You can hear the neighbors laugh.
duplex|Two-family house|3800|45|40|home|3|Two front doors. Live behind one and rent out the other, or rent out both.
loft|Loft building|5600|66|46|home|4|An old mill floor with brick walls and windows as tall as a bus.
manor|Big old house|9200|98|55|home|5|Eleven rooms, a turret, and a staircase built for making an entrance.
flats|Apartment building|7800|96|50|home||Eight front doors, eight dinners, one boiler.
shop|Shop building|3000|36|36|shop||The walls around somebody else’s business. They pay you to stay.
laundry|Laundromat|3200|42|38|trade||Warm all winter, and it runs on quarters.
barber|Barbershop|2400|32|34|trade||Three chairs and every story in the neighborhood.
garage|Parking garage|5200|62|46|trade||Not pretty. Never empty.
bowling|Bowling alley|6800|84|50|trade||Twelve lanes and the best bad nachos in town.
gym|Gym|5400|66|46|trade||Busy in January. Steady the rest of the year.
cinema|Movie house|8800|108|54|trade||One screen, red seats, and popcorn you can smell from the corner.
hotel|Small hotel|16500|196|62|trade||Twenty-two rooms and a bell on the desk.
tower|Office tower|26000|300|70|trade||Eleven floors of people who all need lunch.
land|Empty lot|950|0|28|land||Weeds, a fence, and room for an idea.
park|Pocket park|0|0|0|land||A bench, a tree and nothing to buy. People love you for it.`.split('\n').map(l => { const [id, name, price, rent, need, group, home, text] = l.split('|'); return [id, { id, name, price: +price, rent: +rent, need: +need, group, home: home ? +home : null, text }]; }));
// what you can put on an empty lot of your own
const BUILD = { cottage: 1500, duplex: 2900, shop: 2000, laundry: 2400, flats: 6200, cinema: 7200, park: 700 };
const RENTS = { low: ['Low', .78, 24], fair: ['Fair', 1, 6], high: ['High', 1.24, -24] };
const UPS = { home: ['New kitchen', 'New windows', 'A garden out back'], trade: ['A better sign', 'New machines', 'Open late'], shop: ['Fresh paint', 'A new roof', 'A wider window'] };
// things a neighborhood can have once enough of it is yours. id | name | cost | about it
const WORKS = Object.fromEntries(`trees|Street trees|600|Shade in summer, and a color to look forward to.
lights|Warm street lights|500|People walk home slower.
mural|A big mural|700|Painted by whoever on the block can hold a brush.
play|A playground|1400|Swings, a slide, and noise in the best way.
fountain|A fountain|2200|Nobody needs it. Everybody meets there.
tram|A tram stop|3200|The rest of town is suddenly close.`.split('\n').map(l => { const [id, name, cost, text] = l.split('|'); return [id, { id, name, cost: +cost, text }]; }));
const TIERS = [[3, 'A name on the street', 'You can start improving the neighborhood.'], [5, 'Most of the neighborhood', 'Name it whatever you like. Rents go up 6%.'], [8, 'The whole neighborhood', 'Every door on it is yours. Rents go up 15%, and there is an arch with its name on it.']];
const DOWN = .25, FEE = 1.12, TERM = 60, CARE = 9, KEEP = .92;
const book = s => s.land ||= {}, est = s => s.estate ||= { hoods: {}, care: false, ev: null, last: 0, in: 0 }, area = id => N.areaOf(id), lot = id => N.lotOf(id), blk = id => Math.floor(lot(id) / N.PER), key = (a, b) => `${a}/${b}`;
const lotOf = (s, id) => N.town(s, area(id)).lots[lot(id)];
// what stands there, in property terms
const kindOf = b => !b ? null : b.s === 'house' ? (has(KINDS, b.h) ? b.h : 'cottage') : b.s === 'vacant' ? 'land' : 'shop';
const mine = (s, id) => has(book(s), id) ? s.land[id] : null, all = s => Object.keys(book(s));
const inHood = (s, a, b) => all(s).filter(id => area(id) === a && blk(id) === b).length;
const hood = (s, a, b) => est(s).hoods[key(a, b)] || { name: '', works: [] }, works = (s, a, b) => hood(s, a, b).works;
const tier = n => TIERS.findLastIndex(t => n >= t[0]), lift = n => [0, 0, .06, .15][tier(n) + 1];
// a big city costs more than a small one, a good street more than a plain one, and it all creeps up as the block improves
const DEAR = [1, 1.05, 1.1, 1.05, .95, .92, 1.25, 1.3];
const price = (s, id) => { const K = KINDS[kindOf(lotOf(s, id))], m = mine(s, id), a = area(id); if (!K) return 0; const base = K.id === 'park' ? 900 : K.price; return Math.round(base * (DEAR[blk(id)] || 1) * (E().spot(s, a).price || 1) * (1 + works(s, a, blk(id)).length * .03) * (m ? .82 + m.c * .0018 + m.up * .11 : 1) / 50) * 50; };
const why = (s, id) => { const K = KINDS[kindOf(lotOf(s, id))]; if (!K || mine(s, id)) return 'gone'; if ((s.chapter || 0) < 1 && s.day < 12) return 'You have been here a week. Let people see you cook first.'; return N.bank(s, K.need); };
const owing = s => all(s).filter(id => s.land[id].owe > 0).length, down = (s, id) => Math.ceil(price(s, id) * DOWN), nightly = (s, id) => r2(price(s, id) * (1 - DOWN) * FEE / TERM);
function buy(s, id, loan) {
  const p = price(s, id), pay = loan ? down(s, id) : p; if (why(s, id) || s.cash < pay || loan && owing(s) >= 3) return null; const b = lotOf(s, id), r = E().rng(N.hash(`${s.seed}|${id}|${s.day}`));
  s.cash = r2(s.cash - pay); est(s).in = r2(est(s).in + pay); s.land[id] = { day: s.day, paid: p, c: Math.round(68 + r() * 22), up: 0, rent: 'fair', m: 64, empty: 0, owe: loan ? r2((p - pay) * FEE) : 0, per: loan ? nightly(s, id) : 0 }; return { id, kind: kindOf(b), paid: pay };
}
const sale = (s, id) => mine(s, id) ? Math.max(0, r2(price(s, id) * KEEP - mine(s, id).owe)) : 0;
function sell(s, id) { const m = mine(s, id); if (!m) return null; const got = sale(s, id); if (s.me?.live === id) moveOut(s); delete s.land[id]; s.cash = r2(s.cash + got); return got; }
const settle = (s, id) => { const m = mine(s, id); if (!m?.owe || s.cash < m.owe) return false; s.cash = r2(s.cash - m.owe); m.owe = m.per = 0; return true; };
// living there
const canLive = (s, id) => !!mine(s, id) && KINDS[kindOf(lotOf(s, id))].home != null;
function moveIn(s, id) { if (!canLive(s, id)) return false; if (!s.me.live) s.me.base = Math.min(3, s.me.home); s.me.live = id; s.me.home = KINDS[kindOf(lotOf(s, id))].home; s.me.stress = Math.max(0, s.me.stress - 15); return true; }
function moveOut(s) { if (!s.me?.live) return false; s.me.live = ''; s.me.home = clamp(s.me.base || 0, 0, 3); return true; }
// looking after it
const mend = (s, id) => { const m = mine(s, id); return m ? Math.ceil((100 - m.c) * price(s, id) * .0007) : 0; };
function fixUp(s, id) { const m = mine(s, id), c = mend(s, id); if (!m || m.c >= 99 || s.cash < c) return false; s.cash = r2(s.cash - c); s.bills = r2((s.bills || 0) + c); m.c = 100; m.m = clamp(m.m + 8, 0, 100); return true; }
const nextUp = (s, id) => { const m = mine(s, id), K = m && KINDS[kindOf(lotOf(s, id))], L = K && UPS[K.group]; return L && m.up < 3 ? [L[m.up], Math.round(price(s, id) * .12 / 10) * 10] : null; };
function improve(s, id) { const u = nextUp(s, id); if (!u || s.cash < u[1]) return null; const m = mine(s, id); s.cash = r2(s.cash - u[1]); est(s).in = r2(est(s).in + u[1]); m.up++; m.m = clamp(m.m + 10, 0, 100); return u[0]; }
const setRent = (s, id, k) => { const m = mine(s, id); if (!m || !has(RENTS, k)) return false; m.rent = k; return true; };
function build(s, id, k) { const b = lotOf(s, id), m = mine(s, id); if (!m || b.s !== 'vacant' || !has(BUILD, k) || s.cash < BUILD[k]) return null; s.cash = r2(s.cash - BUILD[k]); est(s).in = r2(est(s).in + BUILD[k]); if (k === 'shop') { N.town(s, area(id)).lots[lot(id)] = N.newRival(s, area(id), lot(id), E().rng(N.hash(`${s.seed}|b|${id}|${s.day}`))); } else { delete b.was; delete b.since; Object.assign(b, { s: 'house', h: k, n: N.placeName(k, E().rng(N.hash(`${s.seed}|${id}`))) }); if (k === 'park') s.rep = clamp(s.rep + 2, 0, 100); } Object.assign(m, { c: 100, up: 0, m: 70, empty: k === 'park' ? 0 : 1 }); return KINDS[k].name; }
// a shop of your own on land of your own costs nothing to sign for
const work = (s, a, b, k) => { const n = inHood(s, a, b), W = WORKS[k]; if (!W || n < 3 || works(s, a, b).includes(k) || s.cash < W.cost) return false; s.cash = r2(s.cash - W.cost); est(s).in = r2(est(s).in + W.cost); const h = est(s).hoods[key(a, b)] ||= { name: '', works: [] }; h.works.push(k); for (const id of all(s)) if (area(id) === a && blk(id) === b) s.land[id].m = clamp(s.land[id].m + 8, 0, 100); return true; };
const rename = (s, a, b, name) => { if (inHood(s, a, b) < 5) return false; (est(s).hoods[key(a, b)] ||= { name: '', works: [] }).name = E().text(name, 26); return true; };
// a nicer neighborhood brings a few more people past your own doors
const crowd = s => 1 + Math.min(.1, works(s, area(s.place), blk(s.place)).length * .018);

// ---------- one night ----------
// What a building brings in tonight: 0 while it stands empty or you live in all of it
function income(s, id, t = N.today(s)) {
  const m = mine(s, id), b = m && lotOf(s, id); if (!m) return 0; const k = kindOf(b), K = KINDS[k], a = area(id), n = inHood(s, a, blk(id)); if (!K.rent || m.empty) return 0; if (s.me?.live === id) return k === 'duplex' ? r2(K.rent * .5) : 0; if (b.s === 'you' || b.s === 'mine') return 18;
  const base = K.rent * RENTS[m.rent][1] * (1 + m.up * .14) * (1 + works(s, a, blk(id)).length * .025 + lift(n)) * (E().spot(s, a).price || 1) ** .8; if (K.group !== 'trade') return r2(base);
  const wet = ['rain', 'storm', 'snow'].includes(t.weather), sky = k === 'cinema' || k === 'bowling' ? wet ? 1.2 : .97 : k === 'laundry' ? wet ? 1.1 : 1 : 1; return r2(base * (.62 + m.c * .0042) * (.7 + t.busy * .3) * sky * (.86 + m.m * .002));
}
// what it would bring in if it were yours
const guess = (s, id) => { const b = lotOf(s, id), K = KINDS[kindOf(b)]; return b.s === 'you' || b.s === 'mine' ? 18 : K.rent * (E().spot(s, area(id)).price || 1) ** .8 * (K.group === 'trade' ? .97 : 1); };
const total = s => { const t = N.today(s); return r2(all(s).reduce((a, id) => a + income(s, id, t) - (s.land[id].per || 0), 0) - (est(s).care ? CARE + all(s).length * 1.5 : 0)); };
const nameOf = (s, id) => { const b = lotOf(s, id); return b.s === 'you' ? s.name : b.s === 'vacant' ? 'the empty lot' : b.s === 'house' && KINDS[kindOf(b)].group === 'home' ? `the ${KINDS[kindOf(b)].name.toLowerCase()}` : b.n; };
// small things that happen when you own things. Each has two answers: words, cash, tenants' mood, condition, reputation, and what happened
const EVENTS = [
  ['pipe', 'home shop', 'A pipe burst at {p}. There is water on the stairs.', [['Call a real plumber', -70, 10, 4, 0, 'Dry by dinner. They sent a thank-you card with a drawing of a pipe on it.'], ['Tape it and hope', 0, -14, -18, 0, 'The tape held for an hour.']]],
  ['late', 'home', 'The people in {p} are short this week. Somebody’s hours got cut.', [['Tell them next week is fine', -45, 22, 0, 1, 'They paid it back on Friday with a pie.'], ['Ask for half now', -20, -4, 0, 0, 'They found half. Nobody enjoyed it.']]],
  ['dog', 'home', 'The people in {p} want to get a dog. The dog is already there. You can hear it.', [['A dog is fine', 0, 16, -4, 0, 'His name is Biscuit. He is on the lease now.'], ['Fine, with a deposit', 40, -6, 0, 0, 'Biscuit paid in full.']]],
  ['film', 'home trade shop', 'A film crew wants {p} for one day. They promise to put everything back.', [['Let them in', 160, -5, -8, 1, 'It is a movie about a baker who solves crimes. Your door is in it.'], ['Not this time', 0, 5, 0, 0, 'They used the street behind instead. You can see your roof.']]],
  ['paint', 'home shop trade', 'Somebody wants to paint the side wall of {p}. They brought sketches. The sketches are good.', [['Buy them the paint', -55, 12, 5, 2, 'It took nine days. People cross the street to stand in front of it.'], ['Leave it plain', 0, -3, 0, 0, 'They nodded and rolled the sketches up.']]],
  ['party', 'home', 'The whole building at {p} wants a party in the yard. They would like the grill lit by a professional.', [['Bring the food yourself', -40, 20, 0, 2, 'You cooked for forty and ate standing up. Best night in weeks.'], ['Send your best wishes', 0, 2, 0, 0, 'You could hear it from your window. It sounded great.']]],
  ['roof', 'home shop trade', 'The roof at {p} has an opinion about the weather.', [['Fix it properly', -120, 8, 22, 0, 'Good for twenty years, says the roofer, who is sixty and winked.'], ['Put out buckets', 0, -8, -14, 0, 'Drip. Drip.']]],
  ['offer', 'home shop trade', 'A developer wants to talk about {p}. They have a very shiny folder.', [['Hear them out, then say no', 0, 8, 0, 1, 'The people inside heard you turned it down. Somebody left tomatoes on your step.'], ['Sell them the billboard rights', 90, -8, -2, 0, 'It is a big picture of a mattress.']]] ];
function answer(s, k) { const e = est(s).ev, x = e && EVENTS.find(v => v[0] === e.k), o = x?.[3][k], m = e && mine(s, e.id); if (!o) return null; if (o[1] < 0 && s.cash < -o[1]) return 'cash'; s.cash = r2(s.cash + o[1]); s.bills = r2((s.bills || 0) - o[1]); if (m) { m.m = clamp(m.m + o[2], 0, 100); m.c = clamp(m.c + o[3], 5, 100); } s.rep = clamp(s.rep + o[4], 0, 100); est(s).ev = null; return { text: o[5] }; }
const event = s => { const e = est(s).ev, x = e && mine(s, e.id) && EVENTS.find(v => v[0] === e.k); return x ? { id: e.id, text: x[2].replace('{p}', nameOf(s, e.id)), options: x[3].map(o => ({ say: o[0], cash: o[1] })) } : null; };
function night(s, r) {
  const ids = all(s); if (!ids.length) return { news: [], cash: 0, per: 0, n: 0 }; const t = N.today(s), S = est(s), news = []; let cash = 0, per = 0;
  for (const id of ids) {
    const m = s.land[id], b = lotOf(s, id), K = KINDS[kindOf(b)]; cash += income(s, id, t); if (m.owe > 0) { const p = Math.min(m.owe, m.per); per += p; m.owe = r2(m.owe - p); if (m.owe < .01) { m.owe = m.per = 0; news.push(`The last payment went through. ${nameOf(s, id)[0].toUpperCase()}${nameOf(s, id).slice(1)} is all yours.`); } }
    if (K.group === 'land') continue; m.c = r2(S.care ? Math.min(96, m.c + 1.2) : Math.max(5, m.c - .55)); if (s.me?.live === id || b.s === 'you' || b.s === 'mine') { m.empty = 0; continue; }
    if (m.empty) { m.empty--; if (!m.empty) { m.m = 66; if (b.s === 'house' && K.group === 'home') { const who = kindOf(b) === 'flats' ? 'A new family' : b.n = N.placeName(kindOf(b), r); news.push(`${who} moved into ${nameOf(s, id)}.`); } } continue; }
    const want = clamp(52 + RENTS[m.rent][2] + (m.c - 60) * .45 + m.up * 5 + works(s, area(id), blk(id)).length * 3, 0, 100); m.m = r2(m.m + (want - m.m) * .09);
    if (m.m < 22 && K.group === 'home' && r() < .3) { m.empty = m.rent === 'high' ? 6 : 3; news.push(`The people in ${nameOf(s, id)} moved out. ${m.c < 40 ? 'The place needs work.' : 'The rent was too much.'}`); }
  }
  if (S.care) cash -= CARE + ids.length * 1.5; const ripe = ids.filter(id => KINDS[kindOf(lotOf(s, id))].group !== 'land' && !s.land[id].empty && s.me?.live !== id && !['you', 'mine'].includes(lotOf(s, id).s));
  if (!S.ev && ripe.length && s.day - S.last > 5 && r() < .4) { const id = E().pick(ripe, r), g = KINDS[kindOf(lotOf(s, id))].group, L = EVENTS.filter(e => e[1].split(' ').includes(g) && e[0] !== S.was), e = E().pick(L, r); S.ev = { k: e[0], id }; S.was = e[0]; S.last = s.day; } else if (S.ev && s.day - S.last > 4) S.ev = null;
  return { news, cash: r2(cash), per: r2(per), n: ids.length };
}
const worth = s => r2(all(s).reduce((a, id) => a + price(s, id) - s.land[id].owe, 0));
function fix(s) {
  if (!obj(s.land)) s.land = {}; if (!obj(s.estate)) delete s.estate; const e = est(s), num = (v, d, a, b) => Number.isFinite(+v) && v !== null ? clamp(+v, a, b) : d; if (!obj(e.hoods)) e.hoods = {}; e.care = !!e.care; e.last = num(e.last, 0, 0, 1e6); e.in = num(e.in, 0, 0, 1e9); if (!obj(e.ev) || !EVENTS.some(v => v[0] === e.ev.k) || !has(s.land, e.ev.id)) e.ev = null;
  for (const id of Object.keys(s.land)) { const m = s.land[id], a = area(id), sp = /^[a-z]+(~\d+)?$/.test(id) && E().spot(s, a); if (!obj(m) || !sp || !id.includes('~') || !(lot(id) >= 0 && lot(id) < N.LOTS)) { delete s.land[id]; continue; } s.land[id] = { day: num(m.day, 1, 1, 1e6), paid: num(m.paid, 0, 0, 1e7), c: num(m.c, 70, 5, 100), up: Math.floor(num(m.up, 0, 0, 3)), rent: has(RENTS, m.rent) ? m.rent : 'fair', m: num(m.m, 60, 0, 100), empty: Math.floor(num(m.empty, 0, 0, 9)), owe: num(m.owe, 0, 0, 1e7), per: num(m.per, 0, 0, 1e6) }; }
  for (const k in e.hoods) { const h = e.hoods[k]; if (!obj(h)) delete e.hoods[k]; else e.hoods[k] = { name: E().text(h.name, 26) || '', works: (Array.isArray(h.works) ? h.works : []).filter((w, j, L) => has(WORKS, w) && L.indexOf(w) === j) }; }
  if (s.me) { if (s.me.live && !canLive(s, s.me.live)) moveOut(s); else if (!s.me.live) { s.me.live = ''; s.me.home = Math.min(3, s.me.home); } }
}
globalThis.ESTATE = { KINDS, BUILD, RENTS, WORKS, TIERS, DOWN, TERM, CARE, EVENTS, kindOf, mine, all, inHood, hood, works, tier, price, why, down, nightly, owing, buy, sale, sell, settle, canLive, moveIn, moveOut, mend, fixUp, nextUp, improve, setRent, build, work, rename, crowd, income, guess, total, nameOf, event, answer, night, worth, fix, blk, lotOf };
})();
