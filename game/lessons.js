// Practice plates, and hints that look at what is really in your pan. No drawing here, so Node can test it.
// A practice plate has no clock, costs nothing and hurts nothing. Each one teaches one thing and has one prize.
(() => {
const E = () => ENGINE, obj = v => !!v && typeof v === 'object' && !Array.isArray(v), HANDS = ['prep', 'cook', 'season', 'plate'], BONUS = 30;
const dish = (id, name, vessel, comps) => ({ id: 'try-' + id, name, vessel, cuisine: 'american', comps: comps.map(([ing, m]) => ({ ing, m })) });
// what: what it teaches. ok: did the plate show it? miss: what to do differently
const LIST = [
  { id: 'plate', title: 'Your first plate', what: 'Cut, cook, season, plate. The whole job, once, slowly.', line: 'I want something I can pick up with my hands. Lots of bread, please.', plain: 'Anything bready. I am not fussy.', order: { kind: 'trait', trait: 'bready', salt: 'normal' },
    dishes: [dish('toast', 'Tomato and cheddar toast', 'plate', [['bread', 'G'], ['tomato', 'R'], ['cheddar', 'R']]), dish('soup', 'Chicken soup', 'bowl', [['chicken', 'S'], ['carrot', 'S'], ['noodles', 'S']])],
    ok: (m, j) => j.right, good: 'That is every step there is. The rest is doing it again.', miss: 'They asked for something bready. Listen for what they want before you pick a dish.', prize: 'knife' },
  { id: 'pan', title: 'Read the pan', what: 'Brown both sides, then turn it down and let the middle catch up.', line: 'Chicken. Brown on the outside, done on the inside. That is the whole test.', plain: 'Both sides golden. No pink in the middle.', order: { kind: 'any', salt: 'normal' },
    dishes: [dish('chicken', 'Pan chicken and lemon', 'plate', [['chicken', 'P'], ['lemon', 'R'], ['spinach', 'R']])],
    ok: m => m.cook >= 75, good: 'Golden on both sides and done in the middle. That is the hardest thing in this kitchen.', miss: 'Wait for the words under the pan. Flip when the underside says Golden, and take it off when the inside says Cooked through.', prize: 20 },
  { id: 'ear', title: 'Listen twice', what: 'Leave out what they cannot have, and mind the salt.', line: 'The chicken, please. No onion family, and go easy on the salt.', plain: 'No onion or garlic. Just a little salt.', order: { kind: 'any', salt: 'light', avoid: 'allium' },
    dishes: [dish('peppers', 'Chicken, onion and peppers', 'plate', [['chicken', 'P'], ['onion', 'P'], ['bellpepper', 'P'], ['rice', 'S']])],
    ok: (m, j, used) => j.season >= 55 && !used.some(i => E().tagged(i, 'allium')), good: 'No onion, and hardly any salt. They will remember that you listened.', miss: 'Before you start cooking, tap the onion to leave it out. At the salt, let go early, at Light.', prize: 'notebook' },
  { id: 'touch', title: 'The last ten seconds', what: 'Taste it, finish it with one thing, and give the plate some room.', line: 'Make me look twice at it.', plain: 'It should taste finished, and look like somebody cared.', order: { kind: 'any', salt: 'normal' },
    dishes: [dish('rice', 'Egg and scallion rice', 'bowl', [['egg', 'P'], ['rice', 'S'], ['scallion', 'R'], ['carrot', 'S']])],
    ok: m => m.touch.length > 0 && m.plate >= 75 && !tooMuch(m.touch), good: 'One dash of the right thing, and room on the plate. That is most of what people call talent.', miss: 'Tap Taste it, add one thing it is missing, and spread the food out when you plate it.', prize: 'hothoney' },
];
const tooMuch = t => t.some(k => t.filter(x => x === k).length > 2), by = id => LIST.find(l => l.id === id);
const book = s => s.school ||= { done: [], hand: {}, n: 0, hush: 0 }, done = (s, id) => !!s.school?.done.includes(id), next = s => LIST.find(l => !done(s, l.id)) || null;
const worth = { knife: 45, notebook: 35, hothoney: 15 };
// the prize, or the money it is worth if you have one already
const prizeOf = (s, l) => l.prize === 'knife' && !s.owned.includes('knife') ? 'A sharp chef’s knife' : l.prize === 'notebook' && !s.owned.includes('notebook') ? 'A regulars notebook' : l.prize === 'hothoney' && !s.me.flavors.includes('hothoney') ? 'A jar of hot honey' : `$${typeof l.prize === 'number' ? l.prize : worth[l.prize]}`;
// pays once. Says what you got, or null if you already had it
function reward(s, id) {
  const l = by(id), b = book(s); if (!l || b.done.includes(id)) return null; const got = [prizeOf(s, l)], pay = n => s.cash = E().round2(s.cash + n);
  if (got[0][0] === '$') pay(+got[0].slice(1)); else if (l.prize === 'hothoney') LIFE.learnFlavor(s, 'hothoney'); else s.owned.push(l.prize);
  b.done.push(id); if (b.done.length === LIST.length) { pay(BONUS); got.push(`$${BONUS} for finishing all ${LIST.length}`); } return got;
}
// a kitchen of its own, so nothing you do here touches your restaurant
function room(s, id) {
  const l = by(id), p = E().newGame({ name: s.name, cuisines: [], home: s.home, seed: 7 }); p.custom = {}; p.day = 5; p.guided = 0; p.relaxed = true; p.seenHelp = { taught: 1, service: 1 }; p.owned = s.owned.filter(k => k === 'knife'); p.stats.served = 9; p.me.look = s.me.look; p.me.flavors = [...s.me.flavors]; p.room.uniform = s.room.uniform;
  p.recipes = l.dishes.map(r => ({ ...r, comps: r.comps.map(c => ({ ...c })), price: E().analyse(r).fair })); p.menu = p.recipes.map(r => r.id); for (const r of p.recipes) for (const c of r.comps) { p.pantry[c.ing] = 3; p.fresh[c.ing] = 100; } return p;
}
const orderOf = id => { const l = by(id); return { avoid: null, ...l.order, who: 'elder', party: 1, line: l.line, plain: l.plain }; };
function grade(id, made, j) { const l = by(id), used = made.used.map(k => E().ing(made.recipe.comps[k].ing, {})), ok = !!l.ok(made, j, used); return { ok, text: ok ? l.good : l.miss }; }

// ---------- hints ----------
const low = t => t.toLowerCase(), SALT = { light: 'Light', normal: 'Regular', heavy: 'Heavy' };
// what to do about this pan right now
function pan(p) {
  const r = STOVE.read(p), b = p.w.brown, [gold, dark] = [.58 - p.ease, 1.14 + p.ease], under = p.side[p.down], over = p.side[1 - p.down], top = Math.max(...p.side), least = Math.min(...p.side), raw = p.core < p.lo;
  if (p.core > p.hi) return 'Take it off now. Every second more makes it worse.';
  if (p.w.stick && p.stick > .75) return p.m === 'S' ? 'Stir it now, before the bottom catches.' : 'Shake the basket now.';
  if (!b) return raw ? 'Let it go, and stir when the bottom needs it. Take it off when the inside turns green.' : 'It is done. Take it off.';
  if (p.w.both) return raw ? p.heat < 2 && p.grease > .03 ? 'The oil is too cool. Turn it up.' : top > dark - .15 ? 'Brown enough. Turn it down while the inside finishes.' : 'Keep it going until the crust and the inside are both green.' : least < gold ? 'Done inside, but still pale. Turn it up for a moment.' : 'Both are green. Take it off.';
  if (!raw && least >= gold) return 'Everything is green. Take it off now.';
  if (under >= gold && over < gold) return p.w.flip ? 'That side is golden. Flip it.' : 'That side is golden. Turn it.';
  if (top > dark - .12 && raw) return p.heat ? 'It is getting dark and the inside is not done. Turn the heat to Low.' : 'Low and slow now. Wait for the inside.';
  if (least >= gold) return p.heat ? 'Both sides are golden, but the inside is not done. Turn the heat to Low and wait.' : 'Good. Now wait for the inside to turn green.';
  if (under < gold && over >= gold) return raw ? 'Now this side. Wait until it says Golden too.' : p.heat < 2 ? 'Done inside, but this side is pale. Turn it to High for a moment.' : 'This side needs a few more seconds.';
  return p.heat ? 'Leave it alone. When the underside says Golden, flip it.'.replace('underside', p.w.flip ? 'underside' : 'hot side').replace('flip', p.w.flip ? 'flip' : 'turn') : 'It will not brown on Low. Turn it up to Medium.';
}
// the one finishing touch that helps this dish most, if any does
function touchFor(s, r, had = []) { const q = t => E().analyse(r, s.custom, E().touchTaste(t)).quality, base = q(had), L = Object.keys(LIFE.touches(s)).map(k => [k, q([...had, k]) - base]).sort((a, b) => b[1] - a[1]); return L[0]?.[1] >= 3 ? L[0][0] : null; }
// x: whatever the night knows. Always one or two short sentences, and always about what you can do next
function hint(s, phase, x) {
  const o = x.order || {}, name = id => E().ing(id, s.custom)?.name || '';
  if (phase === 'order') {
    const fits = r => o.kind === 'any' ? true : o.kind === 'dish' || o.id ? r.id === o.id : E().analyse(r, s.custom).traits.includes(o.trait);
    if (!x.pick) { const L = E().menuRecipes(s).filter(r => fits(r) && r.comps.some(c => s.pantry[c.ing] > 0)).sort((a, b) => E().analyse(b, s.custom).quality - E().analyse(a, s.custom).quality); return !L.length ? 'Nothing you have tonight fits what they asked for. Cook your best plate, or apologize and send them off.' : o.kind === 'any' ? `They will take anything. ${L[0].name} is your best dish.` : o.trait ? `They want something ${DATA.TRAITS[o.trait][0].replace(/^something /, '')}. ${L[0].name} fits.` : `They asked for the ${L[0].name}.`; }
    const bad = o.avoid && x.pick.comps.map((c, k) => [E().ing(c.ing, s.custom), k]).find(([i, k]) => i && E().tagged(i, o.avoid) && !x.skip.has(k) && !x.swap?.[k]); if (bad) return `They said no ${DATA.AVOID[o.avoid][0].replace(' and ', ' or ')}. Tap ${low(bad[0].name)} to leave it out.`; if (!fits(x.pick)) return 'This is not what they asked for. Tap Other dish.'; return 'These go in the dish, and they can have all of it. Start cooking.'.replace(', and they can have all of it', x.skip.size ? ', without what you left out' : ', and they can have all of it');
  }
  if (phase === 'prep') { if (x.dough) return !x.dough.n ? 'Push once to start.' : STOVE.puff(x.dough) < .95 ? 'Wait for it to puff back up.' : 'Now. Push.'; const n = x.need - x.marks; return n > 0 ? `Tap the board right on a red mark. ${n} to go.` : 'Nice. On to the next thing.'; }
  if (phase === 'cook') { const on = x.groups.filter(g => g.on != null); if (!on.length) return x.groups.every(g => g.done) ? 'Off the heat. Salt comes next.' : 'Tap a food below to start it.'; const word = t => /now|Flip|Stir|Shake|Take it|Turn it\.$/.test(t) ? 1 : 0, L = on.map(g => [g, pan(g.p)]).sort((a, b) => word(b[1]) - word(a[1])), [g, t] = L[0]; return on.length > 1 ? `${g.foods[0].name}: ${t[0].toLowerCase() + t.slice(1)}` : t; }
  if (phase === 'season') { const k = o.salt || 'normal', [a, b] = E().SALT_BAND[k], t = x.touch || []; if (x.salt < a) return k === 'normal' ? 'They did not mention salt. Hold the button until the bar reaches Regular.' : `They asked for ${k === 'light' ? 'very little' : 'a lot of'} salt. Hold the button until the bar reaches ${SALT[k]}.`; if (x.salt > b) return 'That is more salt than they wanted. Nothing to do now but finish well.'; if (t.length) return 'That is enough. Tap Done.'; const f = touchFor(s, x.recipe); return f ? `The salt is right. A little ${low(E().touchOf(f)[0])} would help this one.` : 'The salt is right, and it needs nothing else. Tap Done.'; }
  if (phase === 'plate') { const P = x.spots; if (!x.left) return E().plateScore(P) >= 80 ? 'That looks good. Serve it.' : 'It is crowded, or leaning to one side. Plate it again and spread it out.'; if (!P.length) return 'Put the first thing near the middle.'; const cx = P.reduce((a, p) => a + p[0], 0) / P.length, cy = P.reduce((a, p) => a + p[1], 0) / P.length; return Math.hypot(cx, cy) > .12 ? `There is room at the ${Math.abs(cx) > Math.abs(cy) ? cx > 0 ? 'left' : 'right' : cy > 0 ? 'top' : 'bottom'}. Put it there.` : 'Put it beside the others, with a little space.'; }
  return '';
}

// ---------- what to work on ----------
// how your own hands have been doing lately. Only what you did yourself counts
function track(s, scores) { const b = book(s); for (const k of HANDS) if (Number.isFinite(scores[k])) b.hand[k] = Math.round((b.hand[k] == null ? scores[k] : b.hand[k] * .8 + scores[k] * .2) * 10) / 10; b.n++; }
const WEAK = { prep: ['Your cutting is letting you down', 'Tap right on the red marks. Uneven pieces cook unevenly.', 'plate'], cook: ['The pan is where you lose the most', 'Flip when the underside says Golden. Take it off when the inside turns green.', 'pan'], season: ['People notice your salt', 'If they say nothing about salt, stop at Regular. Otherwise do what they said.', 'ear'], plate: ['Your plates are crowded', 'Start in the middle, and then work outward with a little space.', 'touch'] };
// one thing worth knowing this morning, the most urgent first. { title, text, lesson?, tab?, label? }
function advice(s) {
  const b = s.school, m = s.me, menu = E().menuRecipes(s), L = []; if (b?.hush === s.day) return null;
  if (m.stress > 74 || m.energy < 22) L.push({ title: 'You are worn out', text: 'Tired hands cook worse. Take an evening off, or go home early and sleep.', tab: 'you', label: 'See how you are' });
  if (s.biz.clean < 40) L.push({ title: 'Guests can see the floor', text: 'A dirty room costs you on every plate. Clean up after closing, or hire a cleaner.', tab: 'people', label: 'See your crew' });
  const old = menu.flatMap(r => r.comps.map(c => c.ing)).filter(id => s.pantry[id] > 0 && E().freshness(s, id) < 40); if (old.length) L.push({ title: `Use the ${low(E().ing(old[0], s.custom).name)} tonight`, text: 'It is nearly past its best. Buy less at a time, or keep it colder.' });
  const high = menu.find(r => r.price > E().analyse(r, s.custom).fair * 1.2); if (high) L.push({ title: `${high.name} is priced high`, text: 'Some people will read the menu and walk out. Bring it down a little and see if more stay.' });
  if (b?.n >= 4) { const k = HANDS.filter(k => b.hand[k] != null).sort((x, y) => b.hand[x] - b.hand[y])[0]; if (b.hand[k] < 68) L.push({ title: WEAK[k][0], text: `Lately you average ${Math.round(b.hand[k])} out of 100. ${WEAK[k][1]}`, lesson: WEAK[k][2] }); }
  if (menu.length < E().menuSlots(s) && s.recipes.some(r => !s.menu.includes(r.id))) L.push({ title: 'There is room on your menu', text: 'More kinds of dishes means more people find something they want.', tab: 'recipes', label: 'Add a dish' });
  const n = next(s); if (n) L.push({ title: `Practice plate: ${n.title}`, text: `${n.what} No clock, and nothing is charged. Prize: ${low(prizeOf(s, n)[0]) + prizeOf(s, n).slice(1)}.`, lesson: n.id }); return L[0] || null;
}
function fix(s) {
  if (s.hints !== undefined && s.hints !== 0 && s.hints !== 1) delete s.hints; const b = s.school; if (b === undefined) return; if (!obj(b) || !Array.isArray(b.done)) { delete s.school; return; }
  const hand = {}; for (const k of HANDS) if (Number.isFinite(b.hand?.[k])) hand[k] = Math.min(100, Math.max(0, b.hand[k])); s.school = { done: [...new Set(b.done.filter(by))], hand, n: Number.isInteger(b.n) && b.n > 0 ? b.n : 0, hush: Number.isInteger(b.hush) ? b.hush : 0 };
}
globalThis.LESSONS = { LIST, BONUS, HANDS, by, done, next, prizeOf, reward, room, orderOf, grade, pan, touchFor, hint, track, advice, book, fix };
})();
