// Who sits down to eat, why, and how they eat. No drawing here, so Node can test it.
(() => {
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// the day a shift covers: the doors open at noon and close at ten
const OPEN = 12, CLOSE = 22, hourOf = (done, total) => OPEN + (CLOSE - OPEN) * clamp(total ? done / total : 0, 0, 1);
const clock = h => { const q = Math.floor(h * 4) / 4, a = Math.floor(q), m = (q - a) * 60; return `${(a + 11) % 12 + 1}:${String(m).padStart(2, '0')} ${a % 24 < 12 ? 'am' : 'pm'}`; };
const LUNCH = new Set(['worker', 'student', 'builder', 'foodie']), TIRED = new Set(['builder', 'athlete', 'elder', 'night']), TOGETHER = new Set(['family', 'couple', 'friends']);
// how long somebody stays, how fast they eat, and what they do between bites
const MANNER = { lunch: { secs: 13, bite: 1.5, does: 'watch' }, sent: { secs: 10, bite: 2.6, does: 'nod' }, tired: { secs: 27, bite: 3.1, does: 'slump' }, regular: { secs: 25, bite: 2.5, does: 'nod' }, cozy: { secs: 23, bite: 2.6, does: 'sip' }, chat: { secs: 26, bite: 2.7, does: 'talk' } };
// how inviting the room is, 0 to 1: what you furnished it with, how clean it is, and the music
const comfort = s => clamp(.16 + ENGINE.ambience(s) * .042 + ((s.biz?.clean ?? 70) - 60) * .004 + (s.room.items.some(i => ['booth', 'sofa', 'armchair'].includes(i.type)) ? .12 : 0), .05, .95);
const luck = n => { const x = Math.sin((n || 1) * 12.9898) * 43758.5453; return x - Math.floor(x); };
// g: the guest. sat: how the plate went down. free: seats left. hour: the time on the clock.
// right: they got what they ordered. A bad plate still gets a couple of bites, the wrong plate does not.
function choose(s, g, sat, free, hour = 18, right = false) {
  const out = (why, line) => ({ in: false, why, line });
  if (sat < 40) return right && free > 0 && g.who !== 'courier' ? { in: true, why: 'unhappy', manner: 'sent', line: 'They are giving it two bites at a table. Do not expect three.' } : out('unhappy', 'They left it on the counter.'); if (g.who === 'courier') return out('pickup', 'Picked up for delivery.'); if (globalThis.SAGA?.tonight(s) === 'fair') return out('togo', 'They ate it walking to the next stall.'); if (free < 1) return out('full', 'No seat was free, so they took it to go. No drinks, no dessert.');
  const stay = (why, line, m = why) => ({ in: true, why, line, manner: m });
  if (g.reg || g.visits >= 3) return stay('regular', 'Eating in, like always.');
  if (hour < 15 && LUNCH.has(g.who)) return stay('lunch', 'Eating in. It is their lunch break, so they eat fast.');
  if (TIRED.has(g.who)) return stay('tired', 'Eating in. They needed to get off their feet.');
  if (luck(g.seed) < comfort(s) + (TOGETHER.has(g.who) ? .25 : 0)) return stay('cozy', 'Eating in. They like it here.', TOGETHER.has(g.who) ? 'chat' : 'cozy');
  return out('togo', 'Took it to go. A cozier room would tempt them to stay.');
}
// ---------- what they order once they are sitting down: coffee, something sweet, one more for the road ----------
// Tired people want coffee. People who came to talk want everything. Nobody orders dessert after a bad plate.
// how long you let people keep a chair: [name, time at the table, what they order, what it means]
const HOUSE = { quick: ['Keep it moving', .6, .6, 'Chairs free up fast, but few stay for dessert. Best when there is a line.'], normal: ['As long as they like', 1, 1, 'The usual evening.'], linger: ['Stay for another', 1.45, 1.35, 'They order more and keep the chair longer. Best with seats to spare.'] };
const houseOf = s => Object.hasOwn(HOUSE, s.biz?.house) ? HOUSE[s.biz.house] : HOUSE.normal, pace = s => houseOf(s)[1];
const AFTER = { lunch: .5, tired: 1.5, regular: 1.6, cozy: 2, chat: 2.6, sent: 0 };
// The bill after the plate: [what, name, money you keep]. A dessert on your own menu sells better than something from a jar.
function bill(s, g, stay, sat, plates = 1) {
  if (!stay?.in || sat < 55) return []; const own = s.owned || [], keen = (AFTER[stay.manner] || 0) / 2.6 * (.55 + (sat - 55) / 100) * houseOf(s)[2], r = k => luck((g.seed || 7) + s.day * 3 + k * 17), n = 1 + (plates - 1) * .7, seat = g.spot && g.spot !== 'stool' && globalThis.LIFE?.hasSpot(s, g.spot) ? 1.2 : 1, out = [], q = v => Math.round(v * n * seat * 4) / 4;
  if (!keen) return out; const pours = globalThis.BRAND?.taps(s, s) || [], waits = ENGINE.worker(s, 'server'), suits = d => stay.dish ? FLAVOR.pair(BRAND.drink(s, d.id), stay.dish, s.custom) : [0, ''], sweet = ENGINE.menuRecipes(s).find(d => ENGINE.analyse(d, s.custom).traits.includes('sweet')), cased = own.includes('dessertcase'), bar = own.includes('espresso');
  if (r(1) < .2 + .55 * keen) {
    // somebody who waits tables suggests the glass that suits the plate. Left alone, people guess
    let d = pours.length ? pours[Math.floor(r(4) * pours.length)] : null; if (d && waits) d = [...pours].sort((a, b) => suits(b)[0] - suits(a)[0])[0]; const fit = d ? suits(d) : [0, ''];
    out.push(['drink', d ? d.name : 'Iced tea', q(fit[0] > 0 ? 2.5 : fit[0] < 0 ? 1 : 1.5), fit[1]]);
  }
  if (r(2) < .1 + .55 * keen + (cased ? .15 : 0)) out.push(['sweet', sweet ? sweet.name : 'Cookies from the jar', q((sweet ? Math.max(2.25, Math.min(4, (ENGINE.priceAt(s, sweet) || 0) * .32)) : 1.5) * (cased ? 1.5 : 1))]);
  if (r(3) < .15 + .45 * keen + (bar ? .2 : 0)) out.push(['coffee', bar ? 'Espresso' : 'Coffee', q(bar ? 2.5 : 1.25)]); return out;
}
const tab = (...a) => Math.round(bill(...a).reduce((x, i) => x + i[2], 0) * 4) / 4;
// ---------- how the food feels, bite by bite ----------
// What went wrong most, in the words a guest would use.
function fault(m = {}, want = 'normal') {
  const band = ENGINE.SALT_BAND[want] || [.4, .62], L = [['bland', m.season, 'Needs salt'], ['rough', m.prep, 'Uneven...'], ['messy', m.plate, 'Hm. Messy']]; if (m.salt > band[1]) L[0] = ['salty', m.season, 'So salty!'];
  const n = m.note || ''; L.push(/raw/i.test(n) ? ['raw', m.cook, 'It is raw!'] : /dark|caught/i.test(n) ? ['burnt', m.cook, 'Burnt...'] : /dry/i.test(n) ? ['dry', m.cook, 'So dry'] : /soft/i.test(n) ? ['mushy', m.cook, 'Mushy'] : /greasy/i.test(n) ? ['greasy', m.cook, 'Greasy...'] : ['cook', m.cook, 'Cooked wrong']);
  const low = L.filter(x => x[1] != null).sort((a, b) => a[1] - b[1])[0]; return low && low[1] < 72 ? { id: low[0], say: low[2], low: low[1] } : null;
}
// sat: how well it was made, 0 to 100. A great recipe does not hide raw chicken: one badly done step keeps a fair plate from landing.
// steps: [how much is eaten, face, what they say]. eats: when they stop. pace: bites per normal bite.
function feel(sat, made, want) {
  const f = fault(made, want), rough = f && f.low < 45 && sat < 75, kind = sat >= 85 ? 'love' : sat >= 60 && !rough ? 'good' : sat >= 40 ? 'meh' : 'bad', bad = f?.say || 'Not for me';
  return { kind, fault: f?.id || '', ...{
    love: { eats: 1, pace: 1.22, steps: [[0, 'ok'], [.05, 'wow', 'Oh, wow!'], [.16, 'love'], [.55, 'love', 'So good'], [1, 'love', 'Every crumb!']] },
    good: { eats: 1, pace: 1, steps: [[0, 'ok'], [.08, 'happy', 'Mmm'], [1, 'happy', 'That was good']] },
    meh: { eats: .62, pace: .78, steps: [[0, 'ok'], [.09, 'sad', bad], [.3, 'ok'], [.62, 'sad', 'I am done']] },
    bad: { eats: .3, pace: .6, steps: [[0, 'ok'], [.05, 'yuck', bad], [.3, 'angry', 'No. Take it']] },
  }[kind] };
}
// the face at this point in the meal, and which step it is
const faceAt = (F, gone) => { let k = 0; while (k < F.steps.length - 1 && gone >= F.steps[k + 1][0]) k++; return { k, face: F.steps[k][1], say: F.steps[k][2] || '' }; };
// what they eat it with
const TOOL = {}; for (const [t, l] of Object.entries({ spoon: ['soup', 'stew', 'curry', 'rice bowl', 'parfait', 'sundae', 'casserole'], sticks: ['noodle soup', 'noodles', 'sushi', 'dumplings'], hands: ['burger', 'sandwich', 'hot dog', 'toast', 'tacos', 'tostada', 'burrito', 'flatbread', 'pizza', 'hand pies', 'wings', 'skewers', 'fries', 'rolls', 'fritters', 'balls'], cup: ['drink'] })) for (const k of l) TOOL[k] = t;
// noodles come with chopsticks where they do in life. Pasta gets a fork.
const toolFor = (style, recipe) => { const t = TOOL[style] || 'fork'; return t === 'sticks' && style.startsWith('noodle') && recipe?.comps?.some(c => ['pasta', 'macaroni', 'penne', 'gnocchi', 'lasagnasheets'].includes(c.ing)) ? 'fork' : t; };
// one bite, 0 to 1: reach down, lift, hold it at the mouth, lower, chew
const ease = x => x * x * (3 - 2 * x), bite = f => f < .18 ? { up: 0, dip: Math.sin(f / .18 * Math.PI), full: f > .09, chew: 0 } : f < .4 ? { up: ease((f - .18) / .22), dip: 0, full: true, chew: 0 } : f < .5 ? { up: 1, dip: 0, full: f < .45, chew: 0 } : f < .66 ? { up: 1 - ease((f - .5) / .16), dip: 0, full: false, chew: 1 } : { up: 0, dip: 0, full: false, chew: 1 };
// ---------- the sky over the street: blue at noon, gold, red, then dark. The season sets when, the weather sets how gray ----------
const SUNSET = { sp: 19, su: 20.3, fa: 18.2, wi: 16.8 }, SKIES = [[-2.2, ['#5fb4ea', '#a4daf2', '#e8f3ea'], 1], [-.8, ['#5d86c8', '#f0b27a', '#ffdf9a'], .92], [.3, ['#41306e', '#c9506c', '#ffa060'], .66], [1.5, ['#14132f', '#29245a', '#54406e'], .36]], GRAY = { cloudy: ['#a9b4c0', .55, .9], rain: ['#75828f', .75, .76], storm: ['#4c5468', .82, .6], snow: ['#c6cfda', .72, .92], heat: ['#ffd88a', .3, 1.04] };
const rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)), blend = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, k) => Math.round(v + (y[k] - v) * t).toString(16).padStart(2, '0')).join(''); };
function sky(hour, season, weather) {
  const x = hour - SUNSET[season]; let k = 0; while (k < SKIES.length - 1 && x > SKIES[k + 1][0]) k++; const a = SKIES[k], b = SKIES[Math.min(k + 1, SKIES.length - 1)], t = a === b ? 0 : clamp((x - a[0]) / (b[0] - a[0]), 0, 1); let light = a[2] + (b[2] - a[2]) * t, colors = a[1].map((c, j) => blend(c, b[1][j], t));
  const g = GRAY[weather]; if (g) { const base = blend('#0c0d20', g[0], clamp((light - .25) / .75, 0, 1)); colors = colors.map(c => blend(c, base, g[1])); light *= g[2]; }
  return { colors, light, night: clamp((.8 - light) / .4, 0, 1), sunset: SUNSET[season], up: clamp(-x / 6, -1, 1) };
}
globalThis.TABLE = { sky, OPEN, CLOSE, hourOf, clock, MANNER, HOUSE, houseOf, pace, bill, comfort, choose, tab, feel, faceAt, fault, toolFor, bite };
})();
