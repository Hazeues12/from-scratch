// Practice plates, and hints that look at what is really in your pan. No drawing here, so Node can test it.
// A practice plate has no clock, costs nothing and hurts nothing. Each one teaches one thing and has one prize.
(() => {
const E = () => ENGINE, obj = v => !!v && typeof v === 'object' && !Array.isArray(v), HANDS = ['prep', 'cook', 'season', 'plate'], BONUS = 30, LATER = 4;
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
    ok: m => m.touch.length === 1 && lifts(m) >= 3 && m.plate >= 75, why: m => m.touch.length > 1 ? 'That is more than one thing. Two flavors at the end start to argue. Pick the one it is missing, add it once, and stop.' : m.touch.length && lifts(m) < 3 ? `The ${E().touchOf(m.touch[0])[0].toLowerCase()} did not change much. Taste it first. This dish is short on something sharper or saltier.` : '', good: 'One dash of the right thing, and room on the plate. That is most of what people call talent.', miss: 'Tap Taste it, add one thing it is missing, and spread the food out when you plate it.', prize: 'hothoney' },
  // the second set, for somebody who has worked a few nights
  { id: 'oil', set: 2, title: 'Hot oil', what: 'Crust and inside cook at the same time now. Keep the oil hot and catch them both green.', line: 'Potatoes. I want to hear them from across the table. And do not be shy with the salt.', plain: 'Crisp outside, soft inside, plenty of salt.', order: { kind: 'any', salt: 'heavy' },
    dishes: [dish('potato', 'Fried potatoes and lemon', 'plate', [['potato', 'D'], ['lemon', 'R'], ['parsley', 'R']])],
    ok: m => m.cook >= 75, good: 'Crisp and not greasy. In hot oil, steam rushes out of the food and keeps most of the oil from getting in.', miss: 'Take it off once the crust and the inside are both green. Cool oil makes it greasy, so leave the heat up.', prize: 'shallots' },
  { id: 'dough', set: 2, title: 'Listen to the dough', what: 'Push, wait for it to puff back, and push again.', line: 'I smelled bread in the stairwell. Was that you?', plain: 'Anything with a good crust.', order: { kind: 'any', salt: 'normal' },
    dishes: [dish('flat', 'Tomato and basil flatbread', 'board', [['dough', 'B'], ['tomatosauce', 'R'], ['mozzarella', 'B'], ['basil', 'R']])],
    ok: m => m.prep >= 75, good: 'Smooth and stretchy. Your hands know the wait now.', miss: 'Too fast tears it, and too slow lets it sag. Push just as it has puffed all the way back.', prize: 20 },
  { id: 'two', set: 2, title: 'Two pans at once', what: 'Start the slow one first, and keep an eye on both.', line: 'Fish, and something warm under it. Together, please, not one and then the other.', plain: 'Everything hot at the same time.', order: { kind: 'any', salt: 'normal' },
    dishes: [dish('salmon', 'Salmon, rice and spinach', 'plate', [['salmon', 'P'], ['rice', 'S'], ['spinach', 'S'], ['lemon', 'R']])],
    ok: m => m.both === 1 && m.cook >= 75, good: 'Both hot, both done. That is a busy Friday, only quieter.', miss: 'Start the second pan while the first one is still cooking, and take each one off when its own words turn green.', prize: 25 },
  { id: 'swap', set: 2, title: 'Something ran out', what: 'Save a dish when an ingredient is gone.', line: 'The toast with the basil. It is the basil I came for.', plain: 'Egg, tomato, and something green on top.', order: { kind: 'any', salt: 'normal' }, out: 'basil', spare: 'mint',
    dishes: [dish('egg', 'Egg and tomato toast', 'plate', [['bread', 'G'], ['egg', 'P'], ['tomato', 'R'], ['basil', 'R']])],
    ok: m => m.swaps > 0, good: 'Mint for basil. Nobody sent it back. Knowing what can stand in for what keeps a kitchen open.', miss: 'The basil is out. Before you start cooking, tap Swap it in under the ingredients.', prize: 'herboil' },
];
const by = id => LIST.find(l => l.id === id);
const book = s => s.school ||= { done: [], hand: {}, n: 0, hush: 0 }, done = (s, id) => !!s.school?.done.includes(id), open = (s, l) => l.set !== 2 || s.day >= LATER || LIST.every(x => x.set === 2 || done(s, x.id)), next = (s, id) => { const k = LIST.findIndex(l => l.id === id) + 1; return [...LIST.slice(k), ...LIST.slice(0, k)].find(l => open(s, l) && !done(s, l.id)) || null; }, FLAVORS = ['hothoney', 'shallots', 'herboil'];
const worth = { knife: 45, notebook: 35, hothoney: 15, shallots: 15, herboil: 15 };
// the prize, or the money it is worth if you have one already
const prizeOf = (s, l) => l.prize === 'knife' && !s.owned.includes('knife') ? 'A sharp chef’s knife' : l.prize === 'notebook' && !s.owned.includes('notebook') ? 'A regulars notebook' : FLAVORS.includes(l.prize) && !s.me.flavors.includes(l.prize) ? { hothoney: 'A jar of hot honey', shallots: 'A tin of crisp shallots', herboil: 'A bottle of herb oil' }[l.prize] : `$${typeof l.prize === 'number' ? l.prize : worth[l.prize]}`;
// pays once. Says what you got, or null if you already had it
function reward(s, id) {
  const l = by(id), b = book(s); if (!l || b.done.includes(id)) return null; const got = [prizeOf(s, l)], pay = n => s.cash = E().round2(s.cash + n);
  if (got[0][0] === '$') pay(+got[0].slice(1)); else if (FLAVORS.includes(l.prize)) LIFE.learnFlavor(s, l.prize); else s.owned.push(l.prize);
  b.done.push(id); const set = LIST.filter(x => x.set === l.set); if (set.every(x => b.done.includes(x.id))) { pay(BONUS); got.push(`$${BONUS} for finishing all ${set.length}`); } return got;
}
// a kitchen of its own, so nothing you do here touches your restaurant
function room(s, id) {
  const l = by(id), p = E().newGame({ name: s.name, cuisines: [], home: s.home, seed: 7 }); p.custom = {}; p.day = 5; p.guided = 0; p.relaxed = true; p.seenHelp = { taught: 1, service: 1 }; p.owned = [...s.owned.filter(k => k === 'knife'), ...(id === 'two' ? ['burner2'] : [])]; p.stats.served = 9; p.me.look = s.me.look; p.me.flavors = [...s.me.flavors]; p.room.uniform = s.room.uniform;
  p.recipes = l.dishes.map(r => ({ ...r, comps: r.comps.map(c => ({ ...c })), price: E().analyse(r).fair })); p.menu = p.recipes.map(r => r.id); for (const r of p.recipes) for (const c of r.comps) { p.pantry[c.ing] = 3; p.fresh[c.ing] = 100; } if (l.out) { p.pantry[l.out] = 0; p.pantry[l.spare] = 3; p.fresh[l.spare] = 100; } return p;
}
const orderOf = id => { const l = by(id); return { avoid: null, ...l.order, who: 'elder', party: 1, line: l.line, plain: l.plain }; };
// a dish with its chicken left out teaches nothing, so everything has to be in it except what they asked you to leave out
const lifts = m => E().analyse(m.recipe, {}, E().touchTaste(m.touch)).quality - E().analyse(m.recipe).quality; // how much better the last touch made it
function grade(id, made, j) {
  const l = by(id), food = k => E().ing(made.recipe.comps[k].ing, {}), used = made.used.map(food), gone = made.recipe.comps.map((_, k) => k).filter(k => !made.used.includes(k)).map(food).find(i => i && !(l.order.avoid && E().tagged(i, l.order.avoid)));
  if (gone && !(l.out && gone.id === l.out)) return { ok: false, head: 'Nearly', text: `Keep the ${gone.name.toLowerCase()} in the dish. That is the part worth practicing.` };
  const wrong = (made.touch || []).find(k => E().touchBad(k, l.order)); if (wrong) return { ok: false, head: 'Nearly', text: `They asked for no ${E().touchBad(wrong, l.order).replace(' and ', ' or ')}, and there is some in the ${E().touchOf(wrong)[0].toLowerCase()} you finished it with. A finishing touch counts too.` };
  const ok = !!l.ok(made, j, used), n = { cutting: made.prep, pan: made.cook, salt: j.season, plating: made.plate }, low = Object.keys(n).sort((a, b) => n[a] - n[b])[0], weak = ok && n[low] < 60;
  return { ok, head: !ok ? 'Nearly' : weak ? 'You got through it' : 'You have got it', text: !ok ? l.why?.(made) || l.miss : weak ? `The prize is yours. The ${low} needs another go, though: ${n[low]} out of 100.` : l.good };
}

// ---------- hints ----------
const low = t => t.toLowerCase(), SALT = { light: 'Light', normal: 'Regular', heavy: 'Heavy' };
// what to do about this pan right now
function pan(p) {
  const r = STOVE.read(p), b = p.w.brown, [gold, dark] = [.58 - p.ease, 1.14 + p.ease], under = p.side[p.down], over = p.side[1 - p.down], top = Math.max(...p.side), least = Math.min(...p.side), raw = p.core < p.lo;
  const spoilt = top > dark + .06; // burnt counts for more than anything still pale
  if (b && spoilt) return !raw ? 'One side is too dark and the inside is done. Take it off now.' : p.heat ? 'It is too dark already. Turn the heat to Low so the inside can finish.' : !p.w.both && under > over ? p.w.flip ? 'The dark side is still on the heat. Flip it.' : 'The dark side is still facing the heat. Turn it.' : 'Nothing will undo the dark side. Wait for the inside, and then take it off.';
  if (p.core > p.hi) return 'Take it off now. Every second more makes it worse.';
  if (p.w.stick && p.stick > .75) return p.m === 'S' ? 'Stir it now, before the bottom catches.' : 'Shake the basket now.';
  if (!b) return raw ? 'Let it go, and stir when the bottom needs it. Take it off when the inside turns green.' : 'It is done. Take it off.';
  if (!raw && top > dark) return 'It is getting dark and the inside is done. Take it off now.'; // never say green when a side is past golden
  if (p.w.both) return raw ? p.heat < 2 && p.grease > .03 ? 'The oil is too cool. Turn it up.' : top > dark - .15 ? p.heat ? 'Brown enough. Turn it down while the inside finishes.' : 'Good. Wait for the inside.' : 'Keep it going until the crust and the inside are both green.' : least < gold ? p.heat < 2 ? 'Done inside, but still pale. Turn it up for a moment.' : 'A few more seconds for the color.' : 'Both are green. Take it off.';
  if (!raw && least >= gold) return 'Everything is green. Take it off now.';
  if (under >= gold && over < gold) return p.w.flip ? 'That side is golden. Flip it.' : 'That side is golden. Turn it.';
  if (top > dark - .12 && raw) return p.heat ? 'It is getting dark and the inside is not done. Turn the heat to Low.' : 'Good. Keep it low and wait for the inside.';
  if (least >= gold) return p.heat ? 'Both sides are golden, but the inside is not done. Turn the heat to Low and wait.' : 'Good. Now wait for the inside to turn green.';
  if (under < gold && over >= gold) return raw ? 'Now this side. Wait until it says Golden too.' : p.heat < 2 ? 'Done inside, but this side is pale. Turn it to High for a moment.' : 'This side needs a few more seconds.';
  return p.heat ? 'Leave it alone. When the underside says Golden, flip it.'.replace('underside', p.w.flip ? 'underside' : 'hot side').replace('flip', p.w.flip ? 'flip' : 'turn') : 'It will not brown on Low. Turn it up to Medium.';
}
// the one finishing touch that helps this dish most, if any does
const side = (k, n) => n < 2 ? '' : k === 0 ? 'Left' : k === n - 1 ? 'Right' : 'Middle';
// true when that hint cannot wait
const urgent = t => /now|Flip it|Stir it|Shake|Take it off|Turn (it|the heat)/.test(t) && !/^(Leave|Let|Now this|Nothing|Good)/.test(t);
function touchFor(s, r, had = [], order = null) { const q = t => E().analyse(r, s.custom, E().touchTaste(t)).quality, base = q(had), L = Object.keys(LIFE.touches(s)).filter(k => !E().touchBad(k, order)).map(k => [k, q([...had, k]) - base]).sort((a, b) => b[1] - a[1]); return L[0]?.[1] >= 3 ? L[0][0] : null; }
// x: whatever the night knows. Always one or two short sentences, and always about what you can do next
function hint(s, phase, x) {
  const o = x.order || {}, name = id => E().ing(id, s.custom)?.name || '';
  if (phase === 'order') {
    const fits = r => o.kind === 'any' ? true : o.kind === 'dish' || o.id ? r.id === o.id : E().analyse(r, s.custom).traits.includes(o.trait);
    if (!x.pick) { const L = E().menuRecipes(s).filter(r => fits(r) && r.comps.some(c => s.pantry[c.ing] > 0)).sort((a, b) => E().analyse(b, s.custom).quality - E().analyse(a, s.custom).quality); return !L.length ? 'Nothing you have tonight fits what they asked for. Cook your best plate, or apologize and send them off.' : o.kind === 'any' ? `They will take anything. ${L[0].name} is your best dish.` : o.trait ? `They want something ${DATA.TRAITS[o.trait][0].replace(/^something /, '')}. ${L[0].name} fits.` : `They asked for the ${L[0].name}.`; }
    const bad = o.avoid && x.pick.comps.map((c, k) => [E().ing(c.ing, s.custom), k]).find(([i, k]) => i && E().tagged(i, o.avoid) && !x.skip.has(k) && !x.swap?.[k]); if (bad) return `They said no ${DATA.AVOID[o.avoid][0].replace(' and ', ' or ')}. Tap ${low(bad[0].name)} to leave it out.`; const out = x.pick.comps.map((c, k) => [c, k]).find(([c, k]) => !(s.pantry[c.ing] > 0) && !x.swap?.[k] && !x.skip.has(k) && E().swapFor(s, c.ing, x.pick.comps.map(c => c.ing))); if (out) return `There is no ${low(name(out[0].ing))} left. Tap Swap it in to use ${low(E().swapFor(s, out[0].ing, x.pick.comps.map(c => c.ing)).name)}.`; if (!fits(x.pick)) return 'This is not what they asked for. Tap Other dish.'; return 'These go in the dish, and they can have all of it. Start cooking.'.replace(', and they can have all of it', x.skip.size ? ', without what you left out' : ', and they can have all of it');
  }
  if (phase === 'prep') { if (x.mise) return x.mise.n ? 'Let the hand come back, then tap again.' : 'Tap the board to start.'; if (x.dough) return !x.dough.n ? 'Push once to start.' : STOVE.puff(x.dough) < .95 ? 'Wait for it to puff back up.' : 'Now. Push.'; const n = x.need - x.marks; return n > 0 ? `Tap the board right on a red mark. ${n} to go.` : 'Nice. On to the next thing.'; }
  if (phase === 'cook') { const on = x.groups.filter(g => g.on != null); if (!on.length) return x.groups.every(g => g.done) ? 'Off the heat. Salt comes next.' : 'Tap a food below to start it.'; const L = on.map(g => [g, pan(g.p)]).sort((a, b) => urgent(b[1]) - urgent(a[1])), [g, t] = L[0], more = x.groups.find(g => !g.done && g.on == null); if (!urgent(t) && more && on.length < x.pans) return `There is a free burner. Start the ${low(more.foods[0].name)} too.`; return on.length > 1 ? `${side(g.on, x.pans)} pan, ${low(g.foods[0].name)}: ${t[0].toLowerCase() + t.slice(1)}` : t; }
  if (phase === 'season') { const k = o.salt || 'normal', [a, b] = E().SALT_BAND[k], t = x.touch || []; if (x.salt < a) return k === 'normal' ? 'They did not mention salt. Hold the button until the bar reaches Regular.' : `They asked for ${k === 'light' ? 'very little' : 'a lot of'} salt. Hold the button until the bar reaches ${SALT[k]}.`; if (x.salt > b) return 'That is more salt than they wanted. Nothing to do now but finish well.'; if (t.length) return 'That is enough. Tap Done.'; const f = touchFor(s, x.recipe, [], o); return f ? `The salt is right. A little ${low(E().touchOf(f)[0])} would help this one.` : 'The salt is right, and it needs nothing else. Tap Done.'; }
  if (phase === 'plate') { const P = x.spots; if (!x.left) return E().plateScore(P) >= 80 ? 'That looks good. Serve it.' : 'It is crowded, or leaning to one side. Plate it again and spread it out.'; if (!P.length) return 'Put the first thing near the middle.'; const cx = P.reduce((a, p) => a + p[0], 0) / P.length, cy = P.reduce((a, p) => a + p[1], 0) / P.length; return Math.hypot(cx, cy) > .12 ? `There is room at the ${Math.abs(cx) > Math.abs(cy) ? cx > 0 ? 'left' : 'right' : cy > 0 ? 'top' : 'bottom'}. Put it there.` : 'Put it beside the others, with a little space.'; }
  return '';
}

// ---------- running the place ----------
// decisions with no risk. Every rule and price comes from the same rules the restaurant runs on, so what you learn here is true out there
const cash = n => '$' + n.toFixed(2).replace(/\.00$/, ''), DESK_PAYS = [15, 25], DESK_LATER = 10, pays = d => DESK_PAYS[(d.set || 1) - 1];
const DESK = [
  { id: 'price', title: 'What is it worth?', what: 'Find the price that earns the most.', make() {
    const r = DATA.STARTERS[0], { fair, cost } = E().analyse(r), half = n => Math.round(n * 2) / 2, kinds = Object.values(TOWN.WHO).filter(w => w.budget), P = [.7, 1.05, 1.4].map(k => half(fair * k)), stay = p => kinds.filter(w => p <= fair * w.budget).length, n = kinds.length, take = p => E().round2(stay(p) * (p - cost)), sum = p => `${stay(p)} plates, each ${cash(p - cost)} over the food, is ${cash(take(p))}.`;
    return { facts: [['Food in one plate', cash(cost)], ...P.map(p => [`At ${cash(p)}`, `${stay(p)} of ${n} stay`])], ask: `You ask ${n} different people to read a menu with ${r.name.toLowerCase()} on it. Some would leave over the price. What do you charge?`, options: [[cash(P[0]), `${sum(P[0])} Everyone stays, but ${cash(P[1])} keeps them all too and earns ${cash(take(P[1]) - take(P[0]))} more.`], [cash(P[1]), `${sum(P[1])} That beats both of the others. Up to about a tenth over what a dish is worth, nobody minds. Past that, the ones who stay start to grumble too.`, 1], [cash(P[2]), `${sum(P[2])} More on each plate, and far fewer plates. The ones who stay will also think about that price while they eat.`]] };
  } },
  { id: 'stock', title: 'Fish on sale', what: 'Buy for tonight, and not for hope.', make() {
    const s = E().newGame({ name: 'x', cuisines: [], seed: 1 }), i = E().ing('whitefish', {}), need = 6, big = 24, keeps = []; s.pantry = { whitefish: big }; s.fresh = { whitefish: 100 }; while (s.pantry.whitefish && keeps.length < 9) { keeps.push(E().freshness(s, 'whitefish')); E().fade(s); } const nights = keeps.length, used = Math.min(big, need * nights), half = big * i.price / 2, same = used * i.price;
    return { ask: `You cook about ${need} pieces of fish a night, and you have no fridge yet. The stall has ${big} at half price, ${cash(half)} for the lot. One night’s worth at full price is ${cash(need * i.price)}. What do you do?`, options: [[`Take all ${big}`, `Fish keeps ${nights} nights here without a fridge. You would cook ${used} and throw out ${big - used}. Buying those ${used} fresh, night by night, costs ${half === same ? `the same ${cash(same)}` : cash(same)}, so the sale saved you ${half < same ? cash(same - half) : 'nothing'}, and the second night’s fish is only ${keeps[1]}% fresh.`], [`Buy ${need}, and come back tomorrow`, `${nights} nights of fish costs ${cash(same)} this way${half === same ? ', exactly what the sale costs' : ''}. Nothing goes in the bin, and it is fresh both times, which is worth points on every plate. With a fridge it lasts about three times as long, and then a sale is worth a look.`, 1], ['Take fish off the menu', 'That would be safe, but some people only come in for something from the sea. Small amounts, often, and you can keep them.']] };
  } },
  { id: 'menu', title: 'One more dish', what: 'Give more people a reason to come in.', make() {
    const of = r => E().analyse(r).traits, L = DATA.STARTERS, all = Object.keys(DATA.TRAITS).length, have = L.slice(0, 2), set = a => new Set(a.flatMap(of)), base = set(have), fresh = r => of(r).filter(t => !base.has(t)), gain = r => fresh(r).length, rest = L.filter(r => !have.includes(r)).sort((a, b) => gain(b) - gain(a)), best = rest[0], same = rest.filter(r => gain(r) === gain(rest.at(-1))).at(-1), near = rest.find(r => gain(r) > gain(same) && gain(r) < gain(best));
    const word = t => ({ noodle: 'noodles', bready: 'bread', veggie: 'meat-free' })[t] || t, list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0], says = r => gain(r) ? `${r.name} adds ${list(fresh(r).map(word))}. Everything else in it, you serve already. That makes ${base.size + gain(r)} of the ${all} things people ask for.` : `${r.name} is ${list(of(r).map(word))}, and you serve all of that already. You would cook more dishes for the same people.`;
    return { facts: [['You serve now', [...base].map(word).join(', ')], ...[same, near, best].filter(Boolean).map(r => [r.name, of(r).map(word).join(', ')])], ask: `You serve ${have.map(r => r.name.toLowerCase()).join(' and ')}. There is room for a third. Which one brings in the most people you cannot feed now?`, options: [[same.name, says(same)], ...(near ? [[near.name, `${says(near)} Good, but there is a better one here.`]] : []), [best.name, `${says(best)} Count what is new, and not how much is in the dish.`, 1]] };
  } },
  { id: 'books', title: 'Busy and broke', what: 'Read a bad night, and fix the right line.', make() {
    const N = { 'Food sales': 104, Tips: 11, 'Groceries bought': -71, Rent: -24, 'Power, gas and napkins': -9 }, sum = Object.values(N).reduce((a, b) => a + b, 0), plates = 42, bin = 71 - plates;
    return { table: N, sum, ask: `A good crowd, and you made ${cash(sum)}. The food that reached a plate cost you ${cash(plates)}. What do you change first?`, options: [['Find a cheaper place', 'Rent is $24 whether you sell one plate or forty. Moving costs more than it saves, and it is not where the money went.'], ['Buy less at a time', `You bought ${cash(71)} of food and served ${cash(plates)} of it. The other ${cash(bin)} went soft on a shelf. Without it you would have made ${cash(sum + bin)} on the same night, with the same guests.`, 1], ['Pay for an ad', `More guests would help a little, but ${cash(bin)} of food never reached a plate. Fix the leak before you turn up the tap.`]] };
  } },
  { id: 'hire', set: 2, title: 'The first hire', what: 'Match the person to the problem.', make() {
    const wage = Math.round(8 + (74 - 50) * .22);
    return { facts: [['Guests who came', '9'], ['Left before they were fed', '3'], ['Kitchen and room', 'Spotless'], ['What the rest said', '“Worth the wait, just about.”']], ask: `You can pay one person, at about ${cash(wage)} a night. Who do you take on?`, options: [['Somebody to hand out flyers', 'Three of nine already gave up waiting. More people through the door means a longer line, and more of them leaving annoyed.'], ['A server', 'People wait about a fifth longer when somebody is looking after them, and they tip about 15% more. That is the problem you have. Later, when you are good at a station yourself, a cook there helps too.', 1], ['A cleaner', 'A clean room matters, and yours is clean already. This would be paying to fix something that is not broken.']] };
  } },
  { id: 'loan', set: 2, title: 'How much to borrow', what: 'Check the slow nights, and not the good ones.', make() {
    const [a, b, c] = LIFE.LOANS.map(l => l[0]), per = n => E().round2(n * 1.12 / LIFE.TERM), good = 40, slow = 15, need = a - 20;
    return { facts: [['On a usual night you keep', cash(good)], ['On a slow night you keep', cash(slow)], ...[a, b, c].map(n => [`Borrow ${cash(n)}`, `${cash(per(n))} a night`])], ask: `The stove you want costs ${cash(need)}, and the bank will lend you more than that. You pay it back over ${LIFE.TERM} nights, busy or slow. How much do you take?`, options: [[cash(a), `${cash(per(a))} a night fits inside even your slow nights, with ${cash(slow - per(a))} over. The stove costs ${cash(E().round2(a * .12))} more this way, and you know that before you sign.`, 1], [cash(b), `A usual night covers it. A slow one leaves you ${cash(per(b) - slow)} short, and slow nights come in a row. You would also pay ${cash(E().round2(b * .12))} for the loan, mostly on money you had no plan for.`], [cash(c), `${cash(per(c))} a night is more than you keep on a usual one. You would fall ${cash(per(c) - good)} behind every night that goes well.`]] };
  } },
  { id: 'second', set: 2, title: 'A second place', what: 'Know what it costs before it opens.', make() {
    const spots = Object.values(DATA.CITIES).filter(c => c.rent > 0), city = spots.sort((a, b) => a.rent - b.rent)[0], week = city.rent * 7;
    return { ask: `There is a good corner in ${city.name}, at ${cash(city.rent)} a night before you add anything to it. Your first place runs well, with you in it. What comes first?`, options: [['Sign now, before somebody else does', `The rent starts tonight and the doors stay shut, because nobody is there to open them. One week of that is about ${cash(week)}, and people slowly forget the place exists.`], ['Save for a manager and a menu as well', `A place you are not standing in opens only with a manager and something to serve. Have the money for both, and ${cash(week)} for a slow first week, and then sign.`, 1], ['Run both yourself', 'You can only stand in one kitchen a night. Wherever you are not, the doors stay shut and the rent is still due.']] };
  } },
];
const desk = id => DESK.find(d => d.id === id), deskDone = (s, id) => !!s.school?.desk?.includes(id), deskOpen = (s, d) => s.day > 1 && (d.set !== 2 || s.day >= DESK_LATER || DESK.every(x => x.set === 2 || deskDone(s, x.id))), deskNext = s => DESK.find(d => deskOpen(s, d) && !deskDone(s, d.id)) || null;
// pays once, for the right answer. However many tries it took
function decide(s, id, k) { const d = desk(id), o = d && deskOpen(s, d) && d.make().options[k]; if (!o) return null; const right = o[2] === 1, first = right && !deskDone(s, id); if (first) { (book(s).desk ||= []).push(id); s.cash = E().round2(s.cash + pays(d)); } return { right, text: o[1], paid: first ? pays(d) : 0 }; }

// the first time you open each page: what it is for, and one thing that is easy to miss
const NOTES = {
  recipes: ['What you serve', 'Every dish has a quality score, and it comes from balance: salty, sour, rich, and something fresh. Three dishes for three different moods beat three of the same kind.'],
  drinks: ['Something to sip', 'Guests who sit down often order a drink, and it is money you do not have to cook for. Put a few on the list.'],
  market: ['Everything you can cook with', 'Fresh food fades every night, and faster without a fridge. Food in season costs less. You can also just buy tonight’s list from the Tonight page.'],
  store: ['The room and the tools', 'A nicer room keeps people at the table. In the kitchen, every step you walk between stations costs time while they wait.'],
  people: ['Who works here', 'Wages are due every night, busy or slow. Get good at a station yourself first, and then somebody can work it for you.'],
  brand: ['Your name on a bottle', 'You can make a sauce, a drink or a frozen meal and sell it to other shops. It costs money before it earns any, so it is for when you have some put by.'],
  money: ['Where it all goes', 'Rent is due every night. After a bad one, look for the biggest line first.'],
  street: ['Your neighbors and rivals', 'See what they cook and what they charge. Eating at their place costs a little, and you may come home with a new trick.'],
  own: ['Owning instead of renting', 'A building you own can pay you rent. Keep a few nights of cash back, because your own rent is still due while it is empty.'],
  map: ['Other towns', 'Every city likes different food. A place you are not standing in only opens if it has a manager and something on its menu.'],
  you: ['You, when you are not cooking', 'Tired hands cook worse, and so do worried ones. A night off is not wasted.'],
};
const LATE = ['brand', 'own', 'map'], note = (s, tab) => NOTES[tab] && s.hints !== 0 && !s.school?.seen?.includes(tab) && (s.day <= 20 || LATE.includes(tab)) ? NOTES[tab] : null, noted = (s, tab) => { const b = book(s); if (NOTES[tab] && !b.seen?.includes(tab)) (b.seen ||= []).push(tab); };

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
  const n = next(s), d = deskNext(s); if (d && (!n || (n.set === 2 || b?.done.length > (b?.desk?.length || 0)))) L.push({ title: `A decision: ${d.title}`, text: `${d.what} It is only on paper, and the right answer pays $${pays(d)}.`, desk: d.id }); if (n) L.push({ title: `Practice plate: ${n.title}`, text: `${n.what} No clock, and nothing is charged. Prize: ${low(prizeOf(s, n)[0]) + prizeOf(s, n).slice(1)}.`, lesson: n.id }); return L[0] || null;
}
function fix(s) {
  if (s.hints !== undefined && s.hints !== 0 && s.hints !== 1) delete s.hints; const b = s.school; if (b === undefined) return; if (!obj(b) || !Array.isArray(b.done)) { delete s.school; return; }
  const hand = {}; for (const k of HANDS) if (Number.isFinite(b.hand?.[k])) hand[k] = Math.min(100, Math.max(0, b.hand[k])); s.school = { done: [...new Set(b.done.filter(by))], hand, n: Number.isInteger(b.n) && b.n > 0 ? b.n : 0, hush: Number.isInteger(b.hush) ? b.hush : 0 }; const only = (v, ok) => Array.isArray(v) ? [...new Set(v.filter(ok))] : []; s.school.desk = only(b.desk, desk); s.school.seen = only(b.seen, k => typeof k === 'string' && Object.hasOwn(NOTES, k));
}
globalThis.LESSONS = { DESK, pays, deskOpen, NOTES, desk, deskDone, deskNext, decide, note, noted, side, LATER, open, urgent, LIST, BONUS, HANDS, by, done, next, prizeOf, reward, room, orderOf, grade, pan, touchFor, hint, track, advice, book, fix };
})();
