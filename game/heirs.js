// Handing over a kitchen. You taste what your cook made and say what it needs. Teach somebody three things and they can run a place of their own for you.
// They set the room up their way and write home, and what you answer decides whether that place cooks like you or like them. No drawing here, so Node can test it.
(() => {
const obj = v => !!v && typeof v === 'object' && !Array.isArray(v), has = (o, k) => Object.prototype.hasOwnProperty.call(o, k), int = (v, d = 0) => Number.isInteger(v) && v >= 0 ? v : d, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), r2 = n => Math.round(n * 100) / 100;
const E = () => globalThis.ENGINE, D = () => globalThis.DATA, N = () => globalThis.TOWN, hash = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; };
const TAUGHT = 3, DAYS = 5, SKILL = 60;

// id | the dish | what it tastes like | what it needs | two wrong answers | why. True in a real kitchen too.
const TASTES = `salt|a pot of vegetable soup|It smells wonderful and tastes of almost nothing. Every spoon ends before it starts.|A little salt, then taste again|Another hour on the heat|More pepper|Salt does more than make food salty. In small amounts it quiets bitterness and lets the other flavors through. Add a little, stir, taste, and add again.
acid|a beef stew|Rich, and salted right. But it is heavy, and by the third bite you have stopped noticing it.|A splash of vinegar or lemon|More salt|A spoon of butter|When there is already enough salt and it still tastes dull, it usually wants acid. A small splash at the end wakes up a rich dish without making it sour.
brown|chicken thighs|Cooked through, but the skin is pale and soft and it tastes boiled.|Pat it dry and start in a hotter pan|Cook it longer on low|Add water and cover it|Browning needs a surface well above the boiling point of water, and wet skin cannot get there until the water is gone. Pale skin only means it is not brown. A thermometer tells you whether it is done.
crowd|a pan of mushrooms|Gray, wet and squeaky. They were sitting in a puddle.|Cook them in two batches|Put a lid on|Stir them more often|Mushrooms are mostly water. Too many at once let out more water than the pan can boil away, so they stew instead of browning.
bloom|a curry|The spices taste dusty and raw, as if somebody sprinkled them on at the table.|Warm the spices in oil first|Add twice as much spice|Serve it colder|Many spice flavors dissolve in fat, not water. A short time in warm oil, just until you can smell them, brings them out and carries them through the whole dish.
garlic|spaghetti with garlic and oil|Bitter from the first bite, and little brown chips of garlic all through it.|Start again, with the garlic in later and gentler|More salt|More cheese|Burnt garlic cannot be fixed, only replaced. Chopped fine it can scorch in under a minute, long before an onion does.
rest|a sliced steak|The board is a red puddle and the last slices are dry.|Let it rest before slicing|Slice it thinner|Cook it longer|Cut straight from the pan, a steak lets go of its juice. A few minutes off the heat and more of it stays in the meat.
starch|pasta in tomato sauce|The sauce has slid to the bottom. The pasta on top is bare.|Finish it in the sauce with some pasta water|Rinse the pasta|Add oil to the boiling water|The starch in pasta water helps sauce cling. Rinsing washes it off, and oil in the pot makes the pasta slippery.
heat|a bowl of chili|Good for one second. Then your ears are ringing and you cannot taste anything.|Stir in something creamy|Add water|Add more tomato and cook it down|The burn comes from capsaicin, which hardly dissolves in water. Milk proteins pull it off your tongue, so a little yogurt or cream works better.
oversalt|a lentil soup|You reach for your water glass before you have swallowed.|Add more lentils and plain water|Drop in a potato and take it out|Add sugar until it hides|You cannot take salt out, only spread it over more food. A potato soaks up salty water, but what stays in the pot is just as salty.
greasy|a plate of fries|Limp, heavy, and there is a ring of oil on the plate.|Get the oil hotter, fry fewer and drain them|Fry them longer in cooler oil|Salt them before frying|Hot oil turns water to steam that pushes outward and sets a crust. When the oil is too cool, the food sits in it and soaks it up.
tough|a stack of pancakes|Flat and chewy. You could mend a shoe with one.|Mix less, and leave the lumps|Mix until perfectly smooth|Use a hotter pan|Stirring wet flour builds gluten. That is good for bread and bad for pancakes. Small lumps cook away by themselves.
herbs|chicken with basil|The basil is black and tastes of hay.|Add the basil at the very end|Add the basil first|Use twice as much basil|Soft herbs like basil and cilantro lose their smell quickly in heat. Woody ones like thyme and rosemary can go in early.
beans|a pot of beans in tomato|Four hours on the stove, and they still crunch.|Soften the beans before the tomato goes in|Boil them harder|Add lemon|Acid keeps dried beans firm. Boil them until fully tender first, and then add the tomato. Canned beans are already cooked and can go straight in.
salad|a green salad|The leaves are limp and there is water in the bowl. The dressing tastes of nothing.|Dry the leaves and dress it at the last minute|Use more dressing|Dress it an hour early|Oil will not stick to a wet leaf, and salt pulls water out of it. Dry leaves, dressed just before they go out, stay crisp.
dry|a chicken breast|White, clean and dry as a paper towel.|Use a thermometer and stop at 165°F|Cook it ten more minutes to be safe|Cut it up before cooking|The breast has little fat to protect it. Put a thermometer in the thickest part. 165°F (74°C) is safe, and looking at it cannot tell you that. Every minute after only squeezes out more juice.`.split('\n').map(r => { const [id, dish, clue, right, a, b, why] = r.split('|'); return { id, dish, clue, right, wrong: [a, b], why }; });

const taught = c => (Array.isArray(c.taught) ? c.taught : []).length, ready = c => !c.keys && taught(c) >= TAUGHT && c.days >= DAYS && c.skill >= SKILL;
// what stands between somebody and a kitchen of their own, in words
const needs = c => [taught(c) < TAUGHT ? `teach them ${TAUGHT - taught(c)} more thing${TAUGHT - taught(c) > 1 ? 's' : ''}` : '', c.days < DAYS ? `${DAYS - c.days} more night${DAYS - c.days > 1 ? 's' : ''} with you` : '', c.skill < SKILL ? `skill ${SKILL}` : ''].filter(Boolean);
// today's plate from this cook. The same one until you answer it, so closing the sheet changes nothing.
function plate(s, c) {
  if (c.tasted === s.day) return null; const L = TASTES.filter(t => !(c.taught || []).includes(t.id)), t = (L.length ? L : TASTES)[hash(`${c.seed}|${c.name}|${s.day}`) % (L.length || TASTES.length)], k = hash(`${s.day}|${t.id}|${c.seed}`) % 3, says = [...t.wrong]; says.splice(k, 0, t.right);
  return { t, says, right: k };
}
function answer(s, c, k) { const p = plate(s, c); if (!p || !(k in p.says)) return null; const ok = k === p.right, had = ready(c); c.tasted = s.day; c.skill = Math.min(97, c.skill + (ok ? 1.5 : .4)); if (ok) { c.taught = [...new Set([...(c.taught || []), p.t.id])]; c.mood = Math.min(100, N().mood(c) + 4); } return { ok, t: p.t, ready: !had && ready(c) }; }

// ---------- their room ----------
// where things stand when somebody else decides. The spots are real ones in the dining room.
const PLANS = [
  ['Two long tables, so strangers end up talking.', 'brick', [['table', -2.7, -2.8], ['table', -1.2, -2.8], ['stool', -3.5, -2.5], ['stool', -.4, -2.5], ['table', 1.6, -3], ['stool', 2.4, -2.8], ['pendant', -2, 3.1], ['pendant', 1.5, 3.1]]],
  ['One good table by the wall, and plants everywhere else.', 'plain', [['table', -2.6, -2.8], ['stool', -3.4, -2.5], ['stool', -1.8, -2.9], ['plant', .4, -3.4], ['plant', 2.6, -3.3], ['plant', -3.9, -.8], ['lantern', 0, 3.1]]],
  ['A rug, a shelf of cookbooks and low light. Theirs feels like a home.', 'dots', [['rug', -1.6, -2.4], ['table', -1.6, -2.7], ['stool', -2.4, -2.4], ['stool', -.8, -2.8], ['shelf', 2.4, -3.4], ['lantern', -1.6, 3.1], ['lantern', 1.8, 3.1]]],
  ['Neon, stools and a jukebox. You could hear it from the corner.', 'stripes', [['stool', -3.2, -2.6], ['table', -2.4, -2.9], ['stool', -1.6, -2.6], ['stool', .2, -2.7], ['table', 1, -3], ['jukebox', 3, -3.2], ['neon', 0, 2.6]]],
  ['Small tables in a neat row, each with one flower.', 'tiles', [['table', -2.9, -2.9], ['stool', -3.6, -2.6], ['table', -.6, -2.9], ['stool', -1.3, -2.6], ['table', 1.7, -2.9], ['stool', 1, -2.6], ['vase', 3.2, -3.2], ['pendant', 0, 3.1]]]
];
const TINT = ['#c8743c', '#7a4a2a', '#2aa39a', '#e2452e', '#3f6fb5', '#8a5a9a', '#5b8a3a', '#d9902f'], WALLS = [['#f2c9a0', '#e39a6b'], ['#cfe3d2', '#93bfa0'], ['#d9d2ee', '#a99bd0'], ['#f6dfa0', '#e3b757'], ['#c9e0ee', '#8db9d4'], ['#f3c6c0', '#dc8f86']];
const planOf = c => PLANS[hash(`plan|${c.name}|${c.seed}`) % PLANS.length], untouched = p => p.room.items.length === 6 && p.room.items.every(i => ['table', 'stool', 'pendant'].includes(i.type));
function settle(p, c) { if (!untouched(p)) return ''; const L = planOf(c), h = hash(`tint|${c.name}|${c.seed}`), main = TINT[h % TINT.length], other = TINT[(h >>> 4) % TINT.length], w = WALLS[(h >>> 8) % WALLS.length]; p.room.items = L[2].map(([type, x, y]) => ({ type, x, y, color: type === 'plant' ? '#4f9a55' : type === 'stool' || type === 'rug' ? other : main, size: 1, turn: 0 })); p.room.pattern = L[1]; [p.room.wall, p.room.wall2] = w; return L[0]; }

// ---------- the keys ----------
const boss = (s, id) => { const p = id === s.place ? s : s.away[id], c = p?.crew.find(c => c.keys); return c || null; };
const places = s => E().placeIds(s).filter(id => { const p = E().at(s, id); return id !== s.place && !E().worker(p, 'manager') && p.crew.length < E().crewCap(p); }), hopefuls = s => s.crew.filter(ready);
function give(s, name, id) {
  const c = s.crew.find(c => c.name === name), p = id !== s.place && has(s.away, id) ? s.away[id] : null; if (!c || !p || !ready(c) || !places(s).includes(id)) return null;
  s.crew.splice(s.crew.indexOf(c), 1); c.station = 'manager'; c.keys = { at: s.day, own: 50, seen: [], next: s.day + 2, dish: '', sign: '' }; c.mood = Math.min(100, N().mood(c) + 14); p.crew.push(c); return { c, plan: settle(p, c) };
}
const lean = c => c.keys.own >= 70 ? 'Cooks their own way' : c.keys.own <= 30 ? 'Cooks just like you' : 'Half yours, half theirs';
// what a kitchen in trained hands is worth: always steadier. Their own way pleases the town, your way wastes less.
const effect = p => { const c = p.crew?.find(c => c.keys && c.station === 'manager'); return c ? { sat: 3 + c.keys.own / 33, food: 1 - (100 - c.keys.own) / 400 } : { sat: 0, food: 1 }; };

// ---------- a dish of their own ----------
const FITS = ['sauce', 'spice', 'veg', 'dairy', 'nut'];
function invent(s, id, c) {
  const p = E().at(s, id), base = E().menuRecipes(p).filter(r => r.comps.length < 9).sort((a, b) => E().analyse(b, s.custom).quality - E().analyse(a, s.custom).quality)[0]; if (!base) return null;
  const was = E().analyse(base, s.custom), loves = E().spot(s, id).loves, milk = base.comps.some(x => D().ING[x.ing]?.kind === 'dairy'), L = Object.values(D().ING).filter(i => FITS.includes(i.kind) && (milk || i.kind !== 'dairy') && i.methods?.length && !base.comps.some(x => x.ing === i.id)).map(i => { const comps = [...base.comps.map(x => ({ ...x })), { ing: i.id, m: E().bestMethod?.(i) || i.methods[0] }], a = E().analyse({ ...base, comps }, s.custom); return { i, comps, a, v: a.quality + (loves.some(t => a.traits.includes(t) && !was.traits.includes(t)) ? 12 : 0) }; }).filter(x => Number.isFinite(x.v) && x.a.quality >= Math.min(72, was.quality - 2)).sort((a, b) => b.v - a.v).slice(0, 6);
  if (!L.length) return null; const x = L[hash(`dish|${c.name}|${c.seed}`) % L.length];
  return { recipe: { id: `h${s.day}${hash(c.name + id) % 1e5}`, name: `${c.name}’s ${base.name}`.slice(0, 40), cuisine: base.cuisine, vessel: base.vessel, ...(base.look ? { look: base.look } : {}), comps: x.comps, price: x.a.fair, heir: 1 }, base: base.name, add: x.i.name };
}

// ---------- letters home ----------
// id | title | the letter | choice > what happens > their own way > mood > reputation there > skill > cash
const LETTERS = Object.fromEntries(`first|The first night|Eleven people came. One of them cried, but it was about something else. I changed the salt in your {dish}. The water is different here. Do you want it back how it was?|Cook it how it tastes right there>{n} writes back one word. It is “good.”>12>8>0>0>0|Put it back. People should know it is us>{n} puts it back, and measures.>-12>-3>0>1>0
kid|Table four|There is a kid who does homework at table four every night. Orders one soda. Makes it last two hours. What would you do?|Feed the kid, it is on me>By Friday there are three of them. Their parents come on Saturday.>5>8>3>0>-15|It is your table to give>{n} starts keeping a plate back.>9>5>1>0>0|We need that table>The kid says thank you on the way out. That is the worst part.>-4>-8>-1>0>0
stove|One burner|The left burner died in the middle of dinner. I moved everything over one and nobody noticed. I noticed.|Get it fixed tomorrow>Four burners again. {n} sends a picture of all of them lit.>0>10>1>0>-45|Can you get by for now?>{n} can, and does. It is hot, slow work.>2>-9>-1>1>0
walls|A question about the walls|I keep looking at these walls. They are your walls. Could I paint them?|Paint them>{n} sends a picture. There is paint in it, and on it.>14>10>1>0>-30|Keep our colors, please>{n} keeps them, and hangs one thing by the door.>-10>-6>0>0>0
paper|The paper came|They wrote about us. It says we are “not quite the original.” I read it four times.|Come home for a night and cook with me>You burn the first batch together. The second one is right.>-10>10>0>3>-25|They have never eaten yours>{n} cuts out the word “original” and tapes it over the stove.>12>12>0>0>0
home|Sunday|It gets quiet here on Sundays. I made your {dish} for myself, and it made more than one plate.|Come to dinner. I will set a place>You eat too much. {n} takes the bread home.>-4>16>0>0>-12|Feed the neighbors with it>The next Sunday six people knock.>8>8>3>0>0
offer|Somebody asked|A hotel asked me to run their kitchen. More money. I said I would think about it, and then I thought I should tell you.|I will pay you what you are worth>{n} says no to the hotel before you finish the sentence.>0>16>0>0>-40|You should take what is good for you>{n} stays. “Nobody has ever said that to me,” the note says.>6>7>0>0>0|You owe me more than that>{n} stays. The letters get shorter.>-6>-16>0>0>0
sign|About the sign|People here have started calling it my place. I correct them. I do not correct them very hard.|Put your name on the sign>{n} does not write for a week. Then a photograph, slightly blurry.>16>18>2>0>-20|Small letters, under ours>There is a second line on the sign now. {n} straightens it every morning.>4>8>1>0>0|It is our name that brings them in>{n} understands. {n} says so twice.>-12>-10>0>0>0
fair|Two hundred plates|There is a street fair on Saturday and they want two hundred of something. We are three people and a borrowed table.|Do it, I will come and carry>Two hundred and eleven. Nobody can lift their arms.>4>5>4>0>60|Rest. There will be another one>{n} sleeps until noon for the first time since spring.>0>12>0>0>0
new|The new one|I hired somebody. They hold the knife like a pen. I heard myself say “taste it again,” and it was your voice.|That is how it travels>{n} writes it on the wall by the stove, where only cooks can see it.>0>16>1>2>0|Say it in your own voice next time>{n} thinks about that all through service.>12>8>0>1>0`.split('\n').map(r => { const [id, title, text, ...c] = r.split('|'); return [id, { id, title, text, choices: c.map(x => { const [say, then, own, mood, rep, skill, cash] = x.split('>'); return { say, then, own: +own, mood: +mood, rep: +rep, skill: +skill, cash: +cash }; }) }]; }));
const DISH = { id: 'dish', title: 'I made something', text: 'It is your {base}, but with {add}. I made it for the crew and there was none left. I want to put it on the menu here.', choices: [{ say: 'Put it on the menu', then: '{n} calls it {name}. It is in your recipe book too.', own: 16, mood: 16, rep: 2, skill: 1, cash: 0, dish: 1 }, { say: 'Stay with our menu for now', then: '{n} keeps making it for the crew.', own: -10, mood: -8, rep: 0, skill: 0, cash: 0 }] };
const EVERY = 4, WAIT = 3, all = { ...LETTERS, dish: DISH };
const fill = (t, s, q, c) => t.replaceAll('{n}', c.name).replaceAll('{dish}', q.dish || 'soup').replaceAll('{base}', q.base || '').replaceAll('{add}', (q.add || '').toLowerCase()).replaceAll('{name}', q.recipe?.name || '');
function letter(s) { const q = s.letter, x = q && has(all, q.id) && all[q.id], c = x && boss(s, q.at); if (!c || c.name !== q.who) return null; return { id: q.id, at: q.at, who: c.name, title: x.title, from: E().spot(s, q.at)?.name || '', text: fill(x.text, s, q, c), choices: x.choices.map(k => ({ ...k, say: fill(k.say, s, q, c), then: fill(k.then, s, q, c) })) }; }
function reply(s, k) {
  const x = letter(s), o = x?.choices[k]; if (!o) return null; if (o.cash < 0 && s.cash < -o.cash) return 'cash'; const q = s.letter, c = boss(s, q.at), p = q.at === s.place ? s : s.away[q.at];
  c.keys.own = clamp(c.keys.own + o.own, 0, 100); c.mood = clamp(N().mood(c) + o.mood, 0, 100); c.skill = Math.min(97, c.skill + o.skill); p.rep = clamp(p.rep + o.rep, 0, 100); if (o.cash) { s.cash = r2(s.cash + o.cash); s.bills = r2((s.bills || 0) - o.cash); }
  if (x.id === 'offer' && k === 0) c.wage += 2; if (x.id === 'sign' && k === 0) c.keys.sign = `${c.name}’s`; if (x.id === 'walls' && k === 0) { const w = WALLS[(hash(`paint|${c.name}|${c.seed}`)) % WALLS.length]; [p.room.wall, p.room.wall2] = w[0] === p.room.wall ? WALLS[(WALLS.indexOf(w) + 1) % WALLS.length] : w; }
  if (o.dish && q.recipe && !s.recipes.some(r => r.id === q.recipe.id)) { s.recipes.push(q.recipe); if (p.menu.length < E().menuSlots(E().at(s, q.at))) p.menu.push(q.recipe.id); else p.menu[p.menu.length - 1] = q.recipe.id; c.keys.dish = q.recipe.id; }
  s.letter = null; return { title: x.title, text: o.then, cash: o.cash, up: o.mood >= 0, lean: lean(c) };
}
// after closing: a letter nobody answered is decided there, and a new one may be on its way
function night(s) {
  const out = []; if (s.letter && !letter(s)) s.letter = null; for (const p of Object.values(s.away)) for (const c of p.crew) if (c.keys) c.mood = clamp(N().mood(c) + 1, 0, 100); // it is theirs, and that helps
  if (s.letter && s.day > s.letter.until) { const c = boss(s, s.letter.at); c.keys.own = clamp(c.keys.own + 6, 0, 100); c.mood = clamp(N().mood(c) - 3, 0, 100); s.letter = null; out.push(`${c.name} did not hear back from you, and decided alone.`); }
  if (s.letter || out.length) return out;
  for (const at of E().placeIds(s)) {
    const c = boss(s, at); if (!c || at === s.place || s.day < c.keys.next) continue; const k = c.keys, n = k.seen.length, id = n === 0 ? 'first' : n === 1 && !k.dish && !k.seen.includes('dish') ? 'dish' : (L => L.length ? L[hash(`${c.seed}|${n}`) % L.length] : '')(Object.keys(LETTERS).filter(x => x !== 'first' && !k.seen.includes(x)));
    if (!id) { k.next = s.day + 999; continue; } k.seen.push(id); k.next = s.day + EVERY; const d = id === 'dish' ? invent(s, at, c) : null; if (id === 'dish' && !d) { k.next = s.day + 1; continue; }
    s.letter = { at, who: c.name, id, until: s.day + WAIT, dish: E().menuRecipes(E().at(s, at))[0]?.name || '', ...(d || {}) }; out.push(`A letter came from ${c.name}, at ${E().spot(s, at).name}.`); break;
  }
  return out;
}
// what they say when you walk in
const HELLO = ['You did not say you were coming. Sit. Eat something.', 'Taste this. Do not be nice.', 'I moved the pans. You will hate it for a minute.', 'Somebody asked for you by name. Then they asked for me.', 'It is louder than yours. I like it louder.'], hello = (s, id) => { const c = boss(s, id); return c ? `${c.name}: “${HELLO[hash(`${s.day}|${c.name}`) % HELLO.length]}”` : ''; };

function fix(s) {
  for (const p of [s, ...Object.values(s.away || {})]) for (const c of p.crew || []) {
    if (c.taught !== undefined) { c.taught = [...new Set(Array.isArray(c.taught) ? c.taught : [])].filter(t => TASTES.some(x => x.id === t)); if (!c.taught.length) delete c.taught; } if (c.tasted !== undefined) c.tasted = int(c.tasted); 
    if (c.keys !== undefined) { const k = c.keys; if (!obj(k) || p.crew.find(x => x.keys) !== c) delete c.keys; else c.keys = { at: int(k.at), own: Number.isFinite(k.own) ? clamp(k.own, 0, 100) : 50, seen: (Array.isArray(k.seen) ? k.seen : []).filter(x => has(all, x)), next: int(k.next), dish: s.recipes.some(r => r.id === k.dish) ? k.dish : '', sign: typeof k.sign === 'string' ? k.sign.slice(0, 40) : '' }; }
  }
  const q = s.letter; if (q !== undefined) { const ok = obj(q) && has(all, q.id) && typeof q.at === 'string' && typeof q.who === 'string' && Number.isInteger(q.until) && ['dish', 'base', 'add'].every(k => q[k] === undefined || typeof q[k] === 'string'); let rec = null; if (ok && q.id === 'dish') { const r = q.recipe; rec = obj(r) && typeof r.id === 'string' && /^h\d+$/.test(r.id) && typeof r.name === 'string' && Array.isArray(r.comps) && r.comps.length && r.comps.length <= 10 && r.comps.every(x => obj(x) && (has(D().ING, x.ing) || has(s.custom || {}, x.ing)) && has(D().METHODS, x.m)) && Number.isFinite(r.price) ? r : null; } if (!ok || q.id === 'dish' && !rec) s.letter = null; }
}
globalThis.HEIRS = { TASTES, LETTERS, DISH, PLANS, TAUGHT, DAYS, SKILL, taught, ready, needs, plate, answer, boss, places, hopefuls, give, lean, effect, invent, letter, reply, night, hello, planOf, untouched, fix };
})();
