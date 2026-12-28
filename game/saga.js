// The long middle of the game: four stories that last a week or two and can be lost, and special nights you choose or that choose you. No drawing here, so Node can test it.
(() => {
const N = () => TOWN, E = () => ENGINE, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), r2 = v => Math.round(v * 100) / 100, num = v => Number.isFinite(v), obj = v => !!v && typeof v === 'object' && !Array.isArray(v), money = n => '$' + r2(n).toFixed(2).replace(/\.00$/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const st = s => s.saga ||= { on: null, rest: 0, at: 0, laps: 0, won: {}, log: [] }, gg = s => s.gig ||= { offer: null, on: null, next: 0 };
const nightsLeft = s => s.saga?.on ? Math.max(0, s.saga.on.end - s.day + 1) : 0, plates = (s, g) => g.plates || 1, here = s => !!s.saga?.on && s.saga.on.place === s.place;
const START = 18, NEED = 24, ORDER = ['rival', 'feast', 'press', 'lot'];

// ---------- the four stories ----------
const MOVES = {
  taste: ['Hand out samples', 25, 'Free bites on the sidewalk. Tonight counts for 7 more.'], match: ['Match their prices', 0, 'A tenth off everything. A few more guests, and 4 more points.'], spy: ['Eat at their place', 12, 'Learn what they get wrong. They score 6 less for the rest of the week. You sleep badly.'],
};
const home = s => { const a = N().areaOf(s.place), T = N().town(s, a), b = N().blockOf(a === s.place ? 0 : N().lotOf(s.place)); return T.lots.map((x, k) => ({ x, k })).filter(({ x, k }) => x.s === 'open' && N().blockOf(k) === b).sort((p, q) => q.x.r - p.x.r)[0]; };
const FOES = ['Chef Marguerite', 'Big Lou', 'The Ferro sisters', 'Old Pascal', 'Nadia from the pier', 'The Kwan brothers'];
// lose one and the next is a little kinder, up to three steps. Win and it gets harder again, two steps at a time
const soft = s => clamp(num(st(s).soft) ? s.saga.soft : 0, 0, 3);
const STORY_OF = {
  rival: {
    name: s => `The week against ${s.saga.on.foe}`, open(s, on, r) { const f = home(s); if (!f) return false; Object.assign(on, { end: s.day + 7, foe: f.x.n, who: f.x.o, k: f.k, us: 0, them: 0, last: null, weak: 0 }); return `${f.x.o} of ${f.x.n} told the whole street your food is not as good as theirs. People will be eating at both places all week. Four nights out of seven wins it.`; },
    step(s, on, x) { const L = st(s).laps, them = Math.round(clamp(68 + L * 4 - soft(s) * 8 + x.r() * 18 - on.weak, 36, 94)), us = x.sat ? Math.min(100, x.sat + (moveOf(s) === 'taste' ? 7 : moveOf(s) === 'match' ? 4 : 0)) : 0; us > them ? on.us++ : on.them++; on.last = [us, them]; if (on.us >= 4) return 'won'; if (on.them >= 4) return 'lost'; x.news.push(us > them ? `Last night was yours, ${us} to ${them}. You lead with ${on.us}, they have ${on.them}.` : `${on.foe} took the night, ${them} to ${us}. They have ${on.them}, you have ${on.us}.`); },
    won(s, on) { const b = N().town(s, N().areaOf(s.place)).lots[on.k]; if (b?.n === on.foe) b.r = Math.max(5, b.r - 18); glow(s, 2, 20); s.rep = clamp(s.rep + 5, 0, 100); return [`You beat ${on.foe}`, `${on.us} nights to ${on.them}. ${on.who} came over after closing, shook your hand and ate two portions. Two more guests a night for twenty nights.`]; },
    lost(s, on) { glow(s, -1, 8); s.rep = clamp(s.rep - 3, 0, 100); return [`${on.foe} won the week`, `${on.them} nights to ${on.us}. It stings, and a few people will eat there for a while. They will not get to say it twice.`]; },
  },
  feast: {
    name: () => 'The harvest cook-off', open(s, on) { Object.assign(on, { end: s.day + 8, dish: null, practice: 0 }); return 'Five kitchens, one long table and four hundred people. Pick the dish you will bring. Every night you serve it well before then makes it better on the day.'; },
    step(s, on, x) {
      const mine = x.served.filter(g => g.dish === E_name(s, on.dish)), best = Math.max(0, ...mine.map(g => g.sat)), avg = mine.length ? mine.reduce((a, g) => a + g.sat, 0) / mine.length : 0;
      if (s.day < on.end) { if (avg >= 75 - soft(s) * 5 && on.practice < 5) { on.practice++; x.news.push(`The ${E_name(s, on.dish)} is getting better. ${on.practice} of 5 good practice nights.`); } return; }
      const you = on.dish && mine.length ? Math.min(110, Math.round(best + on.practice * 2)) : 0, L = st(s).laps, field = FOES.slice().sort((a, b) => N().hash(a + s.day) - N().hash(b + s.day)).slice(0, 4).map(n => [n, Math.round(62 + L * 4 - soft(s) * 8 + x.r() * 30)]); on.table = [...field, ['You', you]].sort((a, b) => b[1] - a[1]); on.at = on.table.findIndex(t => t[0] === 'You'); on.none = !you; return on.at < 1 ? 'won' : 'lost';
    },
    won(s, on, x) { const p = 350 + st(s).laps * 150; x.pay(p, 'Cook-off, first prize'); s.rep = clamp(s.rep + 6, 0, 100); glow(s, 1, 20); if (s.me) s.me.trophies = (s.me.trophies || 0) + 1; return ['First at the harvest cook-off', `${places(on)} The ${E_name(s, on.dish)} ran out first. ${money(p)} and a ribbon the size of a plate.`]; },
    lost(s, on, x) { const p = on.none ? 0 : [0, 150, 60, 0, 0][on.at]; if (p) { x.pay(p, `Cook-off, ${['', 'second', 'third'][on.at]} prize`); s.rep = clamp(s.rep + 2, 0, 100); } return on.none ? ['The cook-off went on without you', 'You did not cook your dish that night, so your place at the table stayed empty.'] : [['', 'Second', 'Third', 'Fourth', 'Fifth'][on.at] + ' at the harvest cook-off', `${places(on)} ${p ? `${money(p)} for the tin.` : 'You came home with an empty pan and three new ideas.'}`]; },
  },
  press: {
    name: () => 'The season of critics', open(s, on) { Object.assign(on, { end: s.day + 18, from: s.day, stars: 0, n: 0, want: [9, 8, 6, 5][soft(s)] }); return `The Good Table guide is choosing its list. Three critics will come, one after another. ${['Five', 'Six', 'Seven', 'Eight', 'Nine'][on.want - 5]} stars between them puts you on it.`; },
    step(s, on, x) { const P = (s.press || []).filter(p => p.day >= on.from).slice(0, 3); on.n = P.length; on.stars = P.reduce((a, p) => a + p.stars, 0); if (on.n < 3 && !s.crit) s.critRest = s.day; if (on.stars >= on.want) return 'won'; if (on.n >= 3 || on.stars + (3 - on.n) * 4 < on.want || s.day >= on.end) return 'lost'; },
    won(s, on) { glow(s, 2, 30); s.rep = clamp(s.rep + 6, 0, 100); return ['You are on the list', `${on.stars} stars from ${on.n} critics. There is a small brass plate for the door, and two more guests a night for a month.`]; },
    lost(s, on) { return ['Not on the list this year', `${on.stars} stars, and it takes ${on.want}. The guide wrote that they will be back. They always are.`]; },
  },
  lot: {
    name: () => 'Somebody wants your building', open(s, on) { const rent = E().rent(s); Object.assign(on, { end: s.day + 12, need: Math.max(30, Math.round(E().guestCount(s) * (5.5 - soft(s) * 1.3))), signed: 0, pot: 0, price: Math.round(clamp(rent * 18, 300, 4000) / 10) * 10 }); return `A developer has offered your landlord more than you pay. You have twelve nights. Guests who leave happy will sign to keep you, or you can put money down on a new lease, or some of both.`; },
    step(s, on, x) { const n = x.off ? (x.sat >= 70 ? Math.round(x.guests * .5) : 0) : x.served.filter(g => g.sat >= 72 - soft(s) * 5).reduce((a, g) => a + plates(s, g), 0); on.signed += n; if (saved(on) >= 1) return 'won'; if (s.day >= on.end) return 'lost'; if (n) x.news.push(`${n} more people signed to keep you here. ${on.signed} so far.`); },
    won(s, on) { s.saga.rent = { m: .85, until: s.day + 40 }; s.rep = clamp(s.rep + 4, 0, 100); return ['You keep the building', `${on.signed} names on the list${on.pot ? ` and ${money(on.pot)} on the table` : ''}. The landlord read some of the names out loud. Rent is 15% lower for forty nights.`]; },
    lost(s, on) { s.saga.rent = { m: 1.2, until: s.day + 25 }; return ['The rent goes up', 'You keep the building, but only by paying what the developer would have. Rent is 20% higher for twenty-five nights.']; },
  },
};
const E_name = (s, id) => s.recipes.find(r => r.id === id)?.name || '', places = on => on.table.map((t, k) => `${k + 1}. ${t[0]}, ${t[1]}`).join('. ') + '.', saved = on => on.signed / on.need + on.pot / on.price;
const glow = (s, n, days) => { s.saga.glow = { n, until: s.day + days }; }, moveOf = s => s.saga?.move?.day === s.day ? s.saga.move.id : '';

// ---------- special nights ----------
const HAND = new Set(['burger', 'sandwich', 'hot dog', 'toast', 'tacos', 'tostada', 'burrito', 'flatbread', 'pizza', 'hand pies', 'wings', 'skewers', 'fries', 'rolls', 'fritters', 'balls', 'dumplings']);
const COUPLES = ['Amara and Jonas', 'Mei and Tomasz', 'Leila and Grant', 'Sofia and Dev', 'Hana and Marcus', 'Ines and Kofi', 'Ruth and Benny', 'Yusuf and Carla'];
const inHand = (s, r) => HAND.has(E().dishStyle(r, s.custom)), noPower = r => !r.comps.some(c => ['B', 'F'].includes(c.m)), listOf = s => s.menu.map(id => s.recipes.find(r => r.id === id)).filter(Boolean);
const GIG = {
  wedding: { name: 'A wedding party', cost: 0, card: (s, o) => `${o.who} are getting married and want your food. A quarter more guests, all of them paying a quarter over. Average 72 or better and there is ${money(bonus(s))} on top. Fall short and the family remembers.` },
  fair: { name: 'A day at the street fair', cost: 25, card: () => 'You take a cart to the fair for the day. A third more people, but only for food they can eat standing up, and nobody orders dessert. Rain ruins it.' },
  hol: { name: 'A holiday menu', cost: 15, card: (s, o) => `${o.who} is coming. Print a menu for it. Dishes that are ${wantsOf(s, o.day).map(t => DATA.TRAITS[t][0]).join(' or ')} sell for 15% more. The rest sell for a tenth less.` },
};
const bonus = s => Math.round(60 + s.rep * 1.6), dayAt = (s, d) => N().today(s, d), wantsOf = (s, d) => dayAt(s, d).hol?.wants || [];
const dark = s => { if (s.place !== 'home' || s.day < 12 || s.gig?.on?.day === s.day || s.crit?.next === s.day || here(s) && ['feast'].includes(s.saga.on.id) && s.saga.on.end === s.day) return false; const w = N().today(s).weather; return N().rnd('dark', s.seed, s.day)() < (w === 'storm' ? .3 : w === 'heat' ? .1 : .012); };
// what kind of night it is: wedding, fair, hol, dark, or nothing special
const tonight = s => !s.gig && s.day < 12 || !s.recipes ? '' : s.gig?.on?.day === s.day && s.gig.on.place === s.place ? s.gig.on.id : s.gig?.gen !== s.day && dark(s) ? 'dark' : '';
// the dishes you can sell tonight. If nothing fits, the whole menu stands rather than nothing at all
function menu(s, L) { const k = tonight(s), f = k === 'fair' ? L.filter(r => inHand(s, r)) : k === 'dark' ? L.filter(noPower) : L; return f.length ? f : L; }
const mult = s => { const k = tonight(s), w = k === 'fair' && N().today(s).weather; return (k === 'wedding' ? 1.25 : k === 'fair' ? { rain: .7, snow: .6, storm: .5, heat: 1.45 }[w] || 1.35 : k === 'dark' ? .85 : 1) * (moveOf(s) === 'match' && here(s) ? 1.1 : 1); };
const crowd = s => s.saga?.glow && s.day <= s.saga.glow.until ? s.saga.glow.n : 0, rent = s => s.saga?.rent && s.day <= s.saga.rent.until && s.place === 'home' ? s.saga.rent.m : 1;
const guest = (s, r) => tonight(s) === 'wedding' && r() < .8 ? ['family', 'couple', 'friends', 'elder'][Math.floor(r() * 4)] : '';
function boost(s, info) { const k = tonight(s), o = { pay: moveOf(s) === 'match' && here(s) ? .9 : 1, sat: 0, why: [] }; if (k === 'wedding') o.pay *= 1.25; if (k === 'hol') { const fits = wantsOf(s, s.day).some(t => info.traits.includes(t)); o.pay *= fits ? 1.15 : .9; if (fits) { o.sat = 3; o.why.push([5, 'It tastes like the holiday.']); } } if (k === 'dark') { o.sat = 2; o.why.push([4, 'Everything is better by candlelight.']); } return o; }

// ---------- one night ----------
function night(s, log, own, r) {
  const x = { r, off: !!own, guests: own ? own.guests : 0, served: log.filter(g => !g.lost), news: [], stories: [], cash: 0, extra: [], pay(n, l) { x.cash = r2(x.cash + n); x.extra.push([l, n]); } }, G = gg(s), S = st(s); x.sat = own ? own.sat : x.served.length ? Math.round(x.served.reduce((a, g) => a + g.sat, 0) / x.served.length) : 0;
  const k = tonight(s);
  if (k === 'wedding') { if (x.sat >= 72) { x.pay(bonus(s), 'The wedding, a thank you on top'); s.rep = clamp(s.rep + 3, 0, 100); x.stories.push(['They danced between the tables', `${G.on.who} send ${money(bonus(s))} and a photograph for the wall. An aunt asked who does your funerals.`]); } else { s.rep = clamp(s.rep - 2.5, 0, 100); x.stories.push(['The wedding was a little flat', `${x.sat} out of 100. ${G.on.who} were kind about it. The mothers were not.`]); } }
  if (k === 'fair') x.stories.push(['Home from the fair', x.sat >= 72 ? 'Sticky counters, sore feet, and a line that never got shorter. People asked where to find you the rest of the week.' : 'A long day on your feet. Food that travels is its own skill.']); if (k === 'fair' && x.sat >= 72) s.rep = clamp(s.rep + 2, 0, 100);
  if (k === 'dark') { let n = 0; for (const id in s.pantry) { const i = E().ing(id, s.custom); if (i && ['sea', 'meat', 'dairy'].includes(i.kind) && s.pantry[id] > 0) { (s.fresh ||= {})[id] = Math.max(16, (s.fresh[id] ?? 75) - 14); n++; } } x.stories.push(['The lights came back at two', `Candles in jam jars, and nobody wanted to go home.${n ? ' The fridge was warm all night, so use the meat, fish and dairy soon.' : ''}`]); }
  if (G.on && G.on.day <= s.day) G.on = null; if (G.offer && G.offer.day <= s.day + 1) { if (G.offer.day <= s.day) G.offer = null; }
  if (!G.offer && !G.on && s.day >= 10 && s.day >= G.next && s.rep >= 20) offer(s, r);
  if (here(s)) { const on = S.on, T = STORY_OF[on.id], how = T.step(s, on, x); if (how) { const [name, text] = T[how](s, on, x); x.stories.unshift([name, text]); S.won[on.id] = (S.won[on.id] || 0) + (how === 'won' ? 1 : 0); S.log = [{ day: s.day, id: on.id, won: how === 'won', name }, ...S.log].slice(0, 20); S.soft = how === 'won' ? Math.max(0, soft(s) - 2) : Math.min(3, soft(s) + 1); S.on = null; S.rest = s.day + 4 + Math.floor(r() * 3); if (++S.at % ORDER.length === 0) S.laps++; } } else if (S.on) S.on.end++;
  else if (s.day >= START && s.rep >= NEED && s.day >= S.rest && s.place === 'home') begin(s, ORDER[S.at % ORDER.length], r, x);
  return x;
}
function begin(s, id, r, x) { const S = st(s), on = { id, from: s.day + 1, place: s.place }, text = (S.on = on, STORY_OF[id].open(s, on, r)); if (!text) { S.on = null; S.at++; return null; } on.text = text; x?.stories.push([STORY_OF[id].name(s), text]); return on; }
function offer(s, r) { const G = gg(s), day = s.day + 3, hol = [2, 3, 4].map(k => s.day + k).find(d => wantsOf(s, d).length && listOf(s).some(m => E().analyse(m, s.custom).traits.some(t => wantsOf(s, d).includes(t)))), hands = listOf(s).filter(m => inHand(s, m)).length; G.next = s.day + 7 + Math.floor(r() * 4); G.offer = hol ? { id: 'hol', day: hol, who: dayAt(s, hol).hol.name } : hands >= 2 && N().typeOf(s).id !== 'truck' && r() < .45 ? { id: 'fair', day, who: '' } : { id: 'wedding', day, who: COUPLES[Math.floor(r() * COUPLES.length)] }; G.offer.place = s.place; }

// ---------- what you can press ----------
const spend = (s, n) => { if (s.cash < n) return false; s.cash = r2(s.cash - n); s.bills = r2((s.bills || 0) + n); return true; };
function act(s, what, v) {
  const on = here(s) ? s.saga.on : null, G = gg(s);
  if (what === 'move' && on?.id === 'rival' && has(MOVES, v) && !moveOf(s) && !(v === 'spy' && on.weak)) { if (!spend(s, MOVES[v][1])) return 'cash'; s.saga.move = { day: s.day, id: v }; if (v === 'spy') { on.weak = 6; if (s.me) s.me.energy = clamp(s.me.energy - 8, 0, 100); } return v === 'spy' ? 'Their sauce comes out of a jar. Good to know.' : 'Ready for tonight.'; }
  if (what === 'dish' && on?.id === 'feast' && s.menu.includes(v) && on.dish !== v) { on.dish = v; on.practice = 0; return `You are bringing the ${E_name(s, v)}.`; }
  if (what === 'pot' && on?.id === 'lot') { const n = Math.min(+v || 0, Math.ceil(on.price * Math.max(0, 1 - on.signed / on.need) - on.pot)); if (!(n > 0)) return ''; if (!spend(s, n)) return 'cash'; on.pot = r2(on.pot + n); return `${money(n)} on the table.`; }
  if (what === 'yes' && G.offer) { if (!spend(s, GIG[G.offer.id].cost)) return 'cash'; G.on = G.offer; G.offer = null; return 'It is in the book.'; }
  if (what === 'no' && G.offer) { G.offer = null; return 'Maybe next time.'; }
  if (what === 'gen' && tonight(s) === 'dark') { if (!spend(s, 45)) return 'cash'; G.gen = s.day; return 'The generator coughs, and the lights come on.'; }
  return '';
}
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// ---------- the cards on the Tonight page ----------
function cards(s, { btn, esc, bar }) {
  const out = [], on = here(s) ? s.saga.on : null, G = s.gig || {}, k = tonight(s), left = nightsLeft(s), many = n => `${n} night${n === 1 ? '' : 's'}`;
  if (k === 'dark') { const n = menu(s, listOf(s)).length, all = listOf(s).length; out.push(`<div class="sheetlike stack hot"><h3>The power is out</h3><p>The whole block is dark. The gas still works, so you can cook by candlelight, but not in the oven or the fryer.${n < all ? ` ${n} of your ${all} dishes can still go out.` : ' Your whole menu still works.'} The fridge will get warm.</p>${btn('saga', 'Rent a generator, $45', 'dark', `data-w="gen" ${s.cash < 45 ? 'disabled' : ''}`)}</div>`); }
  else if (k) out.push(`<div class="sheetlike stack hot"><h3>Tonight: ${GIG[k].name.toLowerCase()}</h3><p>${{ wedding: `${esc(G.on.who)} and everybody they know. Average 72 or better.`, fair: 'Only food people can eat standing up. Dishes that need a plate are off the menu today.', hol: `${esc(G.on.who)}. Cook what the day calls for.` }[k]}</p></div>`);
  if (on) {
    const T = STORY_OF[on.id]; let body = '';
    if (on.id === 'rival') { const m = moveOf(s); body = `<div class="row between"><b>You ${on.us}</b><span class="small">${on.last ? `Last night ${on.last[0]} to ${on.last[1]}` : 'First to four'}</span><b>${esc(on.foe)} ${on.them}</b></div>${m ? `<p class="small">${MOVES[m][0]}. ${MOVES[m][2]}</p>` : `<div class="opts">${Object.entries(MOVES).filter(([id]) => id !== 'spy' || !on.weak).map(([id, x]) => btn('saga', `<b>${x[0]}</b><span>${x[1] ? money(x[1]) : 'Free'}</span><small>${x[2]}</small>`, '', `data-w="move" data-v="${id}" ${s.cash < x[1] ? 'disabled' : ''}`)).join('')}</div>`}`; }
    if (on.id === 'feast') body = `<p>${on.dish ? s.day >= on.end ? `Tonight is the night. Your best ${esc(E_name(s, on.dish))} goes on the long table.` : `Serve the ${esc(E_name(s, on.dish))} at 75 or better to practice. ${on.practice} of 5 good nights.` : 'Which dish will you bring?'}</p>${on.dish ? bar(on.practice * 20) : ''}${on.practice || s.day >= on.end && on.dish ? '' : `<div class="chips">${listOf(s).map(r => btn('saga', esc(r.name), '', `data-w="dish" data-v="${esc(r.id)}" aria-pressed="${on.dish === r.id}"`)).join('')}</div>`}`;
    if (on.id === 'press') body = `<p>${on.stars} of ${on.want} stars, ${3 - on.n} critic${on.n === 2 ? '' : 's'} to come.</p>${bar(on.stars / on.want * 100)}`;
    if (on.id === 'lot') { const need = Math.max(0, Math.ceil(on.price * Math.max(0, 1 - on.signed / on.need) - on.pot)); body = `<p>${on.signed} of ${on.need} names${on.pot ? `, and ${money(on.pot)} down` : ''}. Plates of ${72 - soft(s) * 5} or better get signed for.</p>${bar(saved(on) * 100)}<div class="chips">${[50, 200].filter(n => n < need).concat(need).map(n => btn('saga', n === need ? `Settle it, ${money(n)}` : `Put down ${money(n)}`, '', `data-w="pot" data-v="${n}" ${s.cash < n ? 'disabled' : ''}`)).join('')}</div>`; }
    out.push(`<div class="sheetlike stack"><div class="row between"><h3>${esc(T.name(s))}</h3><span class="small">${left > 1 ? `${many(left)} left` : 'Last night'}</span></div>${body}</div>`);
  }
  if (G.offer && G.offer.place === s.place) { const o = G.offer, g = GIG[o.id], n = o.day - s.day; out.push(`<div class="sheetlike stack"><h3>${g.name}, ${n < 1 ? 'tonight' : n === 1 ? 'tomorrow' : `in ${n} days`}</h3><p>${esc(g.card(s, o))}</p><div class="chips">${btn('saga', g.cost ? `Take it, ${money(g.cost)}` : 'Take it', 'dark', `data-w="yes" ${s.cash < g.cost ? 'disabled' : ''}`)}${btn('saga', 'Not this time', '', 'data-w="no"')}</div></div>`); }
  else if (G.on && !k && G.on.place === s.place && G.on.day > s.day) out.push(`<p class="small">In the book: ${GIG[G.on.id].name.toLowerCase()}, ${G.on.day - s.day === 1 ? 'tomorrow' : `in ${G.on.day - s.day} days`}.</p>`);
  return out.join('');
}
function fix(s) {
  const S = s.saga, G = s.gig; if (!obj(S)) delete s.saga; else {
    const o = S.on, okStory = obj(o) && has(STORY_OF, o.id) && num(o.end) && typeof o.place === 'string' && ({ rival: ['us', 'them', 'k', 'weak'], feast: ['practice'], press: ['stars', 'n', 'from', 'want'], lot: ['need', 'signed', 'pot', 'price'] })[o.id].every(k => num(o[k])) && (o.id !== 'rival' || typeof o.foe === 'string' && typeof o.who === 'string') && (o.id !== 'lot' || o.need > 0 && o.price > 0); if (!okStory) S.on = null; if (S.on?.id === 'feast' && !s.recipes.some(r => r.id === o.dish)) S.on.dish = null; if (S.on?.last && !(Array.isArray(o.last) && o.last.every(num))) o.last = null;
    for (const k of ['rest', 'at', 'laps', 'soft']) if (!num(S[k]) || S[k] < 0) S[k] = 0; if (!obj(S.won)) S.won = {}; S.log = (Array.isArray(S.log) ? S.log : []).filter(l => obj(l) && num(l.day) && typeof l.name === 'string').slice(0, 20); if (!(obj(S.glow) && num(S.glow.n) && num(S.glow.until))) delete S.glow; else S.glow.n = clamp(S.glow.n, -2, 2); if (!(obj(S.rent) && num(S.rent.m) && num(S.rent.until))) delete S.rent; else S.rent.m = clamp(S.rent.m, .8, 1.3); if (!(obj(S.move) && has(MOVES, S.move.id))) delete S.move;
  }
  if (!obj(G)) delete s.gig; else { for (const k of ['offer', 'on']) if (!(obj(G[k]) && has(GIG, G[k].id) && num(G[k].day) && typeof G[k].who === 'string')) G[k] = null; if (!num(G.next)) G.next = 0; }
}
globalThis.SAGA = { START, ORDER, MOVES, GIG, STORY_OF, tonight, menu, mult, crowd, rent, guest, boost, night, begin, offer, act, cards, fix, dark, inHand, noPower, bonus, nightsLeft, moveOf };
})();
