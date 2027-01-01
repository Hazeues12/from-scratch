// The first week. Pearl cooked in this room for forty-one years and left a tin of index cards behind the stove.
// Each card asks for one thing worth learning. Do enough of them and Pearl comes to see what you did with the place. No drawing here, so Node can test it.
(() => {
const obj = v => !!v && typeof v === 'object' && !Array.isArray(v), int = (v, d = 0) => Number.isInteger(v) && v >= 0 ? v : d, NEED = 5, TUCKED = 12, PASS = [70, 62, 55];
// id, title, what she wrote, what it asks for, how you know it is done
const CARDS = [
  ['serve', 'To whoever has the keys', 'Three people will come the first night. Three always come. Feed them like you know their mothers.', 'Serve three guests', s => s.stats.served >= 3],
  ['talk', 'Look up from the pan', 'People will tell you what they want for dinner if you let them tell you about their day first.', 'Talk with a guest before you cook', s => !!s.pearl.talk],
  ['learn', 'Learn from everybody', 'Half my menu came from customers who said, that is not how my aunt makes it. So I asked about the aunt.', 'Learn a new dish', s => s.recipes.some(r => r.book)],
  ['room', 'Get a real table', 'I ran this place on crates for a year. The day I bought a good table, people started taking their coats off.', 'Add something to the room', s => s.room.items.length > s.pearl.items],
  ['own', 'Then make your own', 'You can cook other people’s food all your life and do fine. Make one dish nobody can get anywhere else.', 'Put your own dish on the menu', s => s.recipes.some(r => r.own && s.menu.includes(r.id))],
  ['crew', 'You have two hands', 'I did it alone for six years and I do not recommend it. Hire somebody. Feed them first.', 'Hire someone', s => s.crew.length > 0],
  ['farm', 'Know who grows it', 'The best thing in my kitchen was a phone number. Find somebody who saves you the good ones.', 'Sign with a supplier', s => Object.keys(s.sup?.deals || {}).length > 0],
].map(([id, title, text, ask, ok]) => ({ id, title, text, ask, ok }));
const LOOK = { skin: '#8a5632', hair: '#efeae6', style: 'curly', top: '#2aa39a', acc: 'glasses', size: .92, legs: '#4a3040', wear: '' };
const SUNDAY = { id: 'pearl', name: 'Pearl’s Sunday chicken', cuisine: 'american', vessel: 'bowl', comps: [['chicken', 'S'], ['gnocchi', 'S'], ['carrot', 'S'], ['celery', 'S'], ['stock', 'S'], ['thyme', 'S']].map(([ing, m]) => ({ ing, m })) };
const FIRST = { line: 'Forty-one years I stood where you are standing. Somebody told me the light was on.', plain: 'Cook me whatever you are proudest of. Do not tell me what it is.' };
const AGAIN = ['I was in the neighborhood. I live eleven miles away.', 'My doctor said soup. My doctor has not eaten here.', 'I brought nothing and I want everything.', 'Do not get up. Well, do. I am hungry.'];
const LATER = ['You moved the salt. Good. It was in the wrong place for forty-one years.', 'That is better than mine. Do not write that down.', 'I told my daughter about you. She said I sound happy.', 'Same stool, better company.'];

const begin = s => { s.pearl = { done: [], items: s.room.items.length, talk: 0, due: 0, tries: 0, met: 0, seen: 0 }; return s; };
const on = s => !!s?.pearl && s.place === 'home', ready = (s, c) => CARDS.indexOf(c) < s.day, isDone = (s, c) => s.pearl.done.includes(c.id);
// the card on top of the pile: this morning's, or the newest one you have not finished. After the first week they take turns.
const card = s => { if (!on(s)) return null; const L = CARDS.filter(c => ready(s, c) && !isDone(s, c) && !c.ok(s)); return L.length ? L[s.day <= CARDS.length ? L.length - 1 : s.day % L.length] : null; };
const count = s => CARDS.filter(c => isDone(s, c) || ready(s, c) && c.ok(s)).length, talked = s => { if (s.pearl) s.pearl.talk = 1; };
// is Pearl eating here tonight? The first time as soon as the cards bring her, then every tenth night or so
const due = s => on(s) && (s.pearl.met ? s.day >= s.pearl.met + 10 : s.pearl.due > 0 && s.day >= s.pearl.due);
const guest = () => ({ who: 'elder', seed: 1979, party: 1, face: 'Pearl', pearl: 1, likes: [] });
// the person at the counter, made of the same parts as everybody else
function dress(s, g) { g.name = 'Pearl'; g.look = { ...LOOK }; g.pals = []; if (g.people?.[0]) { Object.assign(g.people[0], { name: 'Pearl', age: 81, job: 'cooked here for forty-one years', from: '', look: { ...LOOK } }); g.me = g.people[0]; } const k = int(s.pearl.seen); g.order = { kind: 'any', salt: 'normal', avoid: null, who: 'elder', party: 1, line: s.pearl.met ? AGAIN[k % AGAIN.length] : s.pearl.tries ? 'I said I would come back. I do not say things for fun.' : FIRST.line, plain: FIRST.plain }; return g; }
// what Pearl makes of the plate. The first good one is worth a recipe
function meal(s, sat, r) {
  const p = s.pearl; if (!p) return null;
  if (p.met) { p.met = s.day; const line = sat >= 55 ? LATER[int(p.seen) % LATER.length] : 'Everybody has a night like this. I had a year of them.'; p.seen = int(p.seen) + 1; return { line, story: null, won: false }; }
  if (sat < PASS[Math.min(p.tries, 2)]) { p.tries++; p.due = s.day + 3; return { line: 'It is not there yet. You know that. I will be back in a few days.', story: 'Pearl finished about half, folded the napkin and said three days. That is a promise, not a threat.', won: false }; }
  p.met = s.day; s.rep = Math.min(100, s.rep + 4); const card = !s.recipes.some(x => x.id === 'pearl'); if (card) s.recipes.push({ ...SUNDAY, comps: SUNDAY.comps.map(c => ({ ...c })), price: ENGINE.analyse(SUNDAY).fair });
  return { line: r?.own ? 'Nobody else makes that. That is the whole secret. That is all it ever was.' : 'There you are. I wondered who they gave it to.', story: 'Pearl ate every bite, then asked for a pen. There is an eighth card in the tin now: Pearl’s Sunday chicken. It was never on the menu. It is under Kitchen if you want it. A photo of Pearl hangs by the door.', won: true, card };
}
const missed = s => { if (s.pearl && !s.pearl.met) s.pearl.due = s.day + 3; else if (s.pearl) s.pearl.met = s.day; };
// after closing: finished cards pay what was tucked behind them, and enough of them make the phone ring
function night(s) {
  if (!on(s)) return []; const p = s.pearl, out = [], L = CARDS.filter(c => ready(s, c) && !isDone(s, c) && c.ok(s));
  for (const c of L) p.done.push(c.id); if (L.length) { const n = TUCKED * L.length; STORY.owe(s, 'Tucked in Pearl’s tin', n); out.push({ name: L.length > 1 ? `${L.length} of Pearl’s cards done` : `Pearl’s card: ${L[0].title}`, text: `There was $${n} folded behind ${L.length > 1 ? 'them' : 'it'}. ${p.done.length} of ${CARDS.length} done.` }); }
  if (!p.met && !p.due && p.done.length >= NEED && s.day >= 6) { p.due = s.day + 1; out.push({ name: 'The phone rang at closing', text: '“This is Pearl. Somebody told me the light is on over there. Keep me a stool tomorrow.”' }); }
  return out;
}
// what the opening shows, one tap at a time: which view, whose name is on the sign, and the words
const OPENING = (name, cash) => [
  { view: 'street', old: true, title: 'Pearl’s Lunch', text: 'Forty-one years on this corner. Then one Sunday the lights stayed off, and the block learned to walk past.', go: 'Look closer' },
  { view: 'sign', title: name, text: `You signed the lease on Tuesday. The paint on the sign is still wet, and you have $${Math.round(cash)} left.`, go: 'Go inside' },
  { view: 'empty', title: 'One burner. Two stools.', text: 'It smells of onions and forty-one years. A board is loose behind the stove, and there is a biscuit tin behind it.', go: 'Open the tin' },
  { view: 'room', card: 0, title: CARDS[0].title, text: CARDS[0].text, go: 'Turn on the lights' },
];
function fix(s) {
  const p = s.pearl; if (p === undefined) return; if (!obj(p) || !Array.isArray(p.done)) { delete s.pearl; return; }
  s.pearl = { done: [...new Set(p.done.filter(x => CARDS.some(c => c.id === x)))], items: int(p.items, 3), talk: p.talk ? 1 : 0, due: int(p.due), tries: int(p.tries), met: int(p.met), seen: int(p.seen) };
}
const EIGHTH = { title: 'Pearl’s Sunday chicken', text: 'Chicken, stock, carrot, celery, thyme, and something soft to soak it up. I never sold it. You can.' };
// ---------- the recipe box: a third dish in the first week, and you choose it ----------
// three cards from three kitchens. What they add to your menu counts most, and somebody always needs a plate with no meat
const word = t => ({ noodle: 'noodles', bready: 'bread', veggie: 'meat-free' })[t] || t;
function box(s) {
  if (!on(s) || s.place !== 'home' || s.day < 2 || s.day > 9 || s.seenHelp?.box || s.recipes.length > 3) return null;
  const E = ENGINE, D = DATA, r = E.rng(s.seed + 41), of = x => E.analyse(x, {}).traits, have = new Set(s.recipes.flatMap(x => E.analyse(x, s.custom).traits)), own = s.recipes.map(x => x.id), out = [];
  const L = D.STARTERS.filter(x => !own.includes(x.id) && !s.cuisines.includes(x.cuisine)).map(x => ({ r: x, adds: of(x).filter(t => !have.has(t)).map(word), v: of(x).filter(t => !have.has(t)).length + r() * 2, meatless: of(x).includes('veggie') })).sort((a, b) => b.v - a.v);
  const take = x => x && out.every(o => o.r.cuisine !== x.r.cuisine) && out.push(x); if (!have.has('veggie')) take(L.find(x => x.meatless)); for (const x of L) if (out.length < 3) take(x); return out.sort((a, b) => a.r.name < b.r.name ? -1 : 1);
}
function keep(s, id) {
  const x = box(s)?.find(o => o.r.id === id); if (!x) return null; const r = { ...x.r, comps: x.r.comps.map(c => ({ ...c })) }; r.price = ENGINE.analyse(r, s.custom).fair;
  s.recipes.push(r); if (s.menu.length < ENGINE.menuSlots(s)) s.menu.push(r.id); (s.seenHelp ||= {}).box = 1; return r;
}
globalThis.PEARL = { box, keep, EIGHTH, CARDS, NEED, PASS, TUCKED, SUNDAY, OPENING, begin, card, count, ready, isDone, talked, due, guest, dress, meal, missed, night, fix, on };
})();
