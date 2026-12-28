// What grows around the restaurant: a garden plot, sauces and doughs made by hand, shops that copy you, and what you give the town.
(() => {
const D = globalThis.DATA, E = () => globalThis.ENGINE, N = globalThis.TOWN, has = Object.hasOwn;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), r2 = v => Math.round(v * 100) / 100, num = (v, d) => Number.isFinite(+v) && v !== null ? +v : d, obj = v => v && typeof v === 'object' && !Array.isArray(v);
const pay = (s, n) => { if (s.cash < n) return false; s.cash = r2(s.cash - n); s.bills = r2((s.bills || 0) + n); return true; };

// ---------- the garden ----------
// id | nights to grow | seed | how many | seasons it likes | how to know it is ready
const CROPS = {}; `radish|3|1|6|sp fa|Fast. The shoulders push up out of the dirt when they are done.
lettuce|4|1|6|sp fa|Cut it in the morning, before the sun wilts it.
arugula|3|1|6|sp fa|Leave it too long and it turns hot as mustard.
spinach|4|1|6|sp fa wi|It gets sweeter after a frost.
scallion|4|1|8|sp su fa|Leave an inch of root in and it grows back.
greenpeas|6|2|7|sp|Eat one off the vine. Half the crop never makes it inside.
carrot|6|1|7|sp fa|Brush the dirt off the top. If it is as wide as a thumb, pull.
beet|6|1|6|sp fa|You can eat the leaves too.
potato|7|2|10|sp su|When the plants fall over, start digging.
kale|6|1|7|fa wi|Snow does not bother it at all.
collards|6|1|7|fa wi sp|Pick from the bottom up and it keeps going.
cabbage|7|2|6|fa sp|Squeeze it. It should feel like a ball, not a pillow.
broccoli|7|2|6|fa sp|Those are flower buds. Cut it before they open.
cherrytomatoes|7|2|10|su|They crack if you water them all at once after a dry spell.
tomato|8|2|9|su|Never in the fridge. The cold kills the flavor.
basil|4|1|8|su|Pinch the flowers off or it stops making leaves.
cucumber|6|1|8|su|They hide. Look under the leaves, or find a giant next week.
zucchini|5|1|9|su|Everyone plants too many. Everyone.
bellpepper|8|2|7|su|A red one is a green one you waited for.
jalapeno|7|2|8|su fa|Those little brown lines on the skin mean it is a hot one.
okra|7|1|8|su|Pick it small. In two days it is wood.
corn|9|2|8|su|When the silk goes brown, boil the water first and then go pick.
eggplant|8|2|6|su|Shiny is ready. Dull is too late.
greenbeans|6|1|8|su sp|It should snap. That is the whole test.
raspberries|9|4|7|su fa|If you have to tug, it is not ready.
butternutsquash|9|2|6|fa|If your thumbnail cannot dent it, bring it in.
pumpkin|9|2|5|fa|Leave a handle on it.
garlic|9|2|9|fa wi|Planted in the cold, pulled in the heat, worth it.`.split('\n').forEach(l => { const [id, days, seed, n, sea, tip] = l.split('|'); if (has(D.ING, id)) CROPS[id] = { id, days: +days, seed: +seed, n: n * 2, sea: sea.split(' '), tip }; });
const PLOTS = [[4, 60, 'A corner of the lot'], [6, 180, 'Half the lot'], [9, 600, 'The whole lot']], FRAME = 350, LATE = 8;
const plotOf = s => s.garden ? PLOTS.findIndex(p => p[0] >= s.garden.beds.length) : -1, nextPlot = s => PLOTS[plotOf(s) + 1] || null;
// the big lot is for people whose block is already theirs
const canPlot = s => { const n = nextPlot(s); return !!n && (n[0] < 9 || s.chapter > 0); };
function dig(s) { const n = nextPlot(s); if (!n || !canPlot(s) || !pay(s, n[1])) return false; s.garden ||= { beds: [], frame: false, wet: 0, n: 0 }; while (s.garden.beds.length < n[0]) s.garden.beds.push(null); return n; }
const coldFrame = s => { if (!s.garden || s.garden.frame || !pay(s, FRAME)) return false; s.garden.frame = true; return true; };
const suits = (s, id) => CROPS[id].sea.includes(N.today(s).sid), pace = (s, id) => suits(s, id) ? 1 : s.garden?.frame ? .85 : N.today(s).sid === 'wi' ? .25 : .5;
function plant(s, k, id) { const g = s.garden, c = CROPS[id]; if (!g || !c || k < 0 || k >= g.beds.length || g.beds[k] || !pay(s, c.seed)) return false; g.beds[k] = { c: id, g: 0, age: 0, care: 0 }; return true; }
const plantAll = (s, id) => { let n = 0; s.garden?.beds.forEach((b, k) => { if (!b && plant(s, k, id)) n++; }); return n; };
const wetSky = s => ['rain', 'storm', 'snow'].includes(N.today(s).weather), isWet = s => s.garden?.wet === s.day || wetSky(s);
function water(s) { const g = s.garden; if (!g || isWet(s) || !g.beds.some(Boolean)) return false; g.wet = s.day; if (s.me) s.me.stress = clamp(s.me.stress - 2, 0, 100); return true; }
const ready = b => !!b && b.g >= CROPS[b.c].days, bedWord = b => !b ? 'Empty' : ready(b) ? b.g - CROPS[b.c].days > LATE - 3 ? 'Pick it now' : 'Ready' : b.g < CROPS[b.c].days * .35 ? 'Sprouting' : b.g < CROPS[b.c].days * .75 ? 'Growing' : 'Nearly there';
// what comes out of the ground goes in the kitchen, as fresh as food gets
function stash(s, id, n) { const had = s.pantry[id] || 0, f = had ? E().freshness(s, id) : 100; (s.fresh ||= {})[id] = Math.round((had * f + n * 100) / (had + n)); s.pantry[id] = had + n; }
function pick(s, k) { const g = s.garden, b = g?.beds[k]; if (!ready(b)) return null; const c = CROPS[b.c], care = b.age ? b.care / b.age : 1, n = Math.max(2, Math.round(c.n * (.55 + care * .5))); stash(s, b.c, n); g.beds[k] = null; g.n += n; if (s.me) s.me.stress = clamp(s.me.stress - 3, 0, 100); return { id: b.c, n, care }; }
function gardenNight(s, news) {
  const g = s.garden; if (!g) return; const wet = isWet(s); g.beds.forEach((b, k) => { if (!b) return; const was = ready(b); b.age++; b.care += wet ? 1 : .2; b.g = r2(b.g + (was ? 1 : pace(s, b.c) * (wet ? 1 : .4)));
    if (!was && ready(b)) news.push(`The ${D.ING[b.c].name.toLowerCase()} in your garden ${/s$/.test(D.ING[b.c].name) ? 'are' : 'is'} ready to pick.`); else if (b.g - CROPS[b.c].days > LATE) { news.push(`You left the ${D.ING[b.c].name.toLowerCase()} too long, and it went to seed.`); g.beds[k] = null; } });
}

// ---------- made by hand ----------
// what it is | the job: watch a pot, fold, or toss | portions | what it is called while you make it | the secret
const MAKES = {}; `tomatosauce|flame|8|Simmer the tomato sauce|One bubble at a time. If it is spitting, it is too hot.
bbqsauce|flame|8|Cook down the barbecue sauce|Sugar burns. Keep it low and keep it moving.
salsaroja|flame|8|Char and simmer the salsa|Black spots on the tomatoes are flavor.
salsaverde|flame|8|Simmer the salsa verde|Tomatillos go from sharp to round as soon as they lose their color.
stock|flame|10|Simmer the stock|A boil makes it cloudy. A shiver makes it clear.
bonebroth|flame|8|Simmer the bones|All day would be better. Do not tell anyone.
gravy|flame|8|Stir the gravy|Cook the flour until it smells like popcorn.
mole|flame|6|Fry and simmer the mole|More than twenty things go in. The chocolate is the least of it.
hotsauce|flame|10|Cook the hot sauce|Open a window.
caramel|flame|6|Watch the caramel|Do not look away. Not even now.
jam|flame|8|Boil the jam|When it wrinkles on a cold plate, it is done.
custard|flame|6|Warm the custard|Past 185 degrees you have scrambled eggs.
redcurrypaste|flame|8|Fry the curry paste|Fry it until the oil comes out and turns red.
pasta|pull|8|Roll and fold the pasta|Fold it over itself until it feels like an earlobe.
noodles|pull|8|Pull the noodles|Each fold doubles them. Ten folds is a thousand.
eggnoodles|pull|8|Fold the egg noodles|Yolks make it tender. Rest makes it easy.
dumplingwrap|pull|10|Roll the wrappers|Thin at the edge, thick in the middle.
brioche|pull|6|Fold the brioche|The butter goes in last, and it will look like a mistake for ten minutes.
bread|pull|8|Fold the bread dough|If it springs back slowly, it is ready.
dough|toss|8|Toss the dough|Use your knuckles, not your fingertips.
tortilla|press|10|Press the tortillas|The first one is always for the cook.
flourtortilla|toss|10|Stretch the flour tortillas|Lard. The answer is lard.
filo|stretch|8|Stretch the strudel dough|Take off your rings first. Every grandmother says so, because it is true.
puffpastry|laminate|6|Fold the puff pastry|Six folds makes more than seven hundred layers of butter.
croissant|laminate|6|Fold the croissants|Three folds is enough here. More than that and the layers get too thin to lift.
chouxpuffs|pipe|8|Pipe the choux|There is no yeast and no baking powder in it. Steam does all the work.
mochi|pound|8|Pound the mochi|Keep one hand wet. Everything else in the room will stick.
paratha|laminate|8|Fold the paratha|Ghee between the layers, then roll it out again.
naan|toss|8|Slap out the naan|Wet hands, hot oven, no fear.
pita|toss|8|Roll the pita|It puffs because the water inside turns to steam.`.split('\n').forEach(l => { const [id, kind, n, name, tip] = l.split('|'); if (has(D.ING, id)) MAKES[id] = { id, kind, n: +n, name, tip }; });
const TIRED = 6, batchCost = (s, id) => r2(Math.max(.5, MAKES[id].n * D.ING[id].price * .5));
// the things your own menu needs come first
const makeable = s => { const on = new Set(E().menuRecipes(s).flatMap(r => r.comps.map(c => c.ing))), all = new Set(s.recipes.flatMap(r => r.comps.map(c => c.ing))); return Object.values(MAKES).sort((a, b) => (on.has(b.id) * 2 + all.has(b.id)) - (on.has(a.id) * 2 + all.has(a.id))).map(m => ({ ...m, on: on.has(m.id), known: all.has(m.id) })); };
const canMake = (s, id) => !!MAKES[id] && s.cash >= batchCost(s, id) && (s.me?.energy ?? 50) >= TIRED + 4;
function made(s, id, q) { if (!canMake(s, id) || !pay(s, batchCost(s, id))) return null; const m = MAKES[id], x = (s.scratch ||= {})[id] ||= { q: 0, n: 0 }; q = clamp(Math.round(num(q, 0)), 0, 100); x.q = Math.round((x.q * x.n + q * m.n) / (x.n + m.n)); x.n += m.n; stash(s, id, m.n); if (s.me) s.me.energy = clamp(s.me.energy - TIRED, 0, 100); return { ...m, q, left: x.n }; }
const handmade = (s, id) => s.scratch?.[id]?.n > 0 && s.pantry[id] > 0 ? s.scratch[id] : null;
// your own batch gets used before anything from a shop. Says how good it was. With no plates it only looks.
function use(s, ids, plates) { const q = []; for (const id of ids) { const x = s.scratch?.[id]; if (!x) continue; q.push([id, x.q]); x.n -= plates; if (x.n <= 0) delete s.scratch[id]; } return q; }
function judge(hand) { const why = []; let sat = 0; for (const [id, q] of (hand || []).slice(0, 2)) { const v = clamp((q - 35) / 13, -2, 5); sat += v; const n = D.ING[id].name.toLowerCase(); if (q >= 75) why.push([v * 2, `You made the ${n} yourself. I can tell.`]); else if (q < 35) why.push([-6, `Something is off about the ${n}.`]); } return { sat: Math.min(8, sat), why: why.slice(0, 1) }; }

// ---------- somebody is copying you ----------
const COPY = {
  item: { ads: ['Put “the original” on the label', 45, 'Costs a little. It wins back most of the shelf.'], cut: ['Beat their price', 0, 'Takes a tenth off yours. They give up sooner.'], letter: ['Send a lawyer’s letter', 120, 'It works a little more than half the time.'], license: ['Let them, for a fee', 0, 'They pay you every night and keep their spot on the shelf.'], wait: ['Let it go', 0, 'It costs you orders until people get bored of it.'] },
  dish: { taste: ['Challenge them to a blind tasting', 0, 'Your best version against theirs, on the sidewalk. The better plate wins.'], teach: ['Show them how to do it right', 0, 'It costs you some pride. The block thinks well of you for it.'], wait: ['Let it go', 0, 'They pull a few of your guests until it gets old.'] } };
const twist = (n, r) => [w => `${w} Classic`, w => `Almost ${w}`, w => `${w} Too`, w => `Grandpa’s ${w}`, w => `${w} Original Recipe`][Math.floor(r() * 5)](n).slice(0, 40);
const rivals = s => N.town(s, N.areaOf(s.place)).lots.filter(b => b.s === 'open' && b.n);
// the dish the block knows you for: your own recipe, on the menu a while, in a place people talk about
const signature = s => s.chapter > 0 && s.rep >= 55 ? E().menuRecipes(s).find(r => r.own && !r.book) : null;
function copyNight(s, r, news) {
  const c = s.copies ||= { now: null, rest: 12, beat: 0 };
  if (c.now) { const x = c.now; if (x.k === 'item' && !s.brand?.items.some(p => p.id === x.id) || x.k === 'dish' && !s.recipes.some(q => q.id === x.id)) { c.now = null; c.rest = s.day + 10; return; }
    if (x.how === 'license') STORY.owe(s, `${x.by}, for using your recipe`, 7); if (s.day >= x.until) { news.push(x.how === 'license' ? `${x.by} finished its deal with you and dropped ${x.copy}.` : `${x.by} quietly stopped selling ${x.copy}.`); c.now = null; c.rest = s.day + 14; } return; }
  if (s.day < c.rest || r() > .16) return; const L = rivals(s); if (!L.length) return; const by = L[Math.floor(r() * L.length)].n, hit = s.brand?.fame >= 8 ? s.brand.items.filter(p => p.sold >= 40).sort((a, b) => b.sold - a.sold)[0] : null, dish = signature(s);
  if (hit) c.now = { k: 'item', id: hit.id, name: hit.name, copy: twist(hit.name, r), by, day: s.day, until: s.day + 20, how: '' }; else if (dish) c.now = { k: 'dish', id: dish.id, name: dish.name, copy: twist(dish.name, r), by, day: s.day, until: s.day + 16, how: '' }; else return;
  news.unshift(`${by} is selling “${c.now.copy}.” It looks a lot like your ${c.now.name}.`);
}
// how much of an item's business is left while the copy is on the shelf
const share = (s, id) => { const x = s.copies?.now; return x?.k === 'item' && x.id === id ? { '': .72, wait: .72, ads: .93, cut: .97, license: .86 }[x.how] ?? .72 : 1; };
function answer(s, how, r = E().rng(s.seed + s.day * 53)) {
  const c = s.copies, x = c?.now, o = x && COPY[x.k][how]; if (!o || x.how) return null; if (o[1] && !pay(s, o[1])) return 'cash'; const end = () => { c.now = null; c.rest = s.day + 16; c.beat++; };
  if (how === 'letter') { if (r() < .58) { end(); return { up: 1, text: `${x.by} took it off the shelf the same afternoon.` }; } x.how = 'wait'; return { up: 0, text: `${x.by} wrote back with a very polite no. You cannot own a flavor, it turns out.` }; }
  if (how === 'taste') { const q = s.recipes.find(q => q.id === x.id), mine = E().analyse(q, s.custom).quality + E().level(s.mastery.cook) * 4 + r() * 14, theirs = 66 + r() * 26; if (mine >= theirs) { end(); s.rep = clamp(s.rep + 4, 0, 100); return { up: 1, text: `Nine people out of twelve picked yours. ${x.by} took it off the menu before dinner.` }; } x.how = 'wait'; s.rep = clamp(s.rep - 1, 0, 100); return { up: 0, text: `Seven to five, for theirs. It stings. Work on the recipe and it will not happen twice.` }; }
  if (how === 'teach') { end(); s.rep = clamp(s.rep + 1.5, 0, 100); if (s.me) s.me.stress = clamp(s.me.stress - 6, 0, 100); return { up: 1, text: `You spent an hour in their kitchen. They changed the name, thanked you on the menu, and sent over a pie.` }; }
  if (how === 'cut') { const p = s.brand.items.find(p => p.id === x.id); p.price = r2(Math.max(p.cost * 1.05, p.price * .9)); x.until = Math.min(x.until, s.day + 8); }
  if (how === 'ads') x.until = Math.min(x.until, s.day + 12); x.how = how; return { up: 1, text: { ads: 'The new labels say “the original.” People like to be right about these things.', cut: 'You are cheaper than the copy now. They will not last long.', license: `${x.by} signed. $7 a night, for doing nothing.`, wait: 'You let it go. Imitation, and so on.' }[how] };
}

// ---------- giving back ----------
// what money is for once you have it. Paid a piece at a time, there for good once it is done.
const GIFTS = Object.fromEntries([
  ['patch', 'Community garden', 2500, 'An empty lot turned into forty beds.', 'A crate of whatever is in season is on your step every morning.'],
  ['table', 'Community kitchen', 4000, 'A big stove anybody can use, and dinner for whoever is short this week.', 'People remember who built it. Your reputation climbs a little every night.'],
  ['school', 'Cooking school', 6000, 'Night classes for anyone who wants a trade.', 'Everybody on your crew learns something every night.'],
  ['market', 'Night market', 9000, 'Strings of lights, thirty stalls and a band that knows five songs.', 'More people are out on Friday and Saturday nights.'],
  ['clinic', 'Workers’ clinic', 12000, 'Kitchens are hard on hands, backs and hearts. This one is free.', 'You and your crew hold up better.'],
  ['shelf', 'Recipe library', 18000, 'Every grandmother in town, written down.', 'Lessons are free for you from now on.'],
  ['spoon', 'Giant golden spoon', 25000, 'Thirty feet tall. Nobody asked for it.', 'People drive across the state to stand next to it.'],
].map(([id, name, cost, text, gain]) => [id, { id, name, cost, text, gain }]));
const SCHOLAR = 5000, KIDS = ['Imani', 'Teo', 'Lucía', 'Wen', 'Amara', 'Jonah', 'Farah', 'Dmitri', 'Nayeli', 'Sam', 'Oluwaseun', 'Mai'], PATHS = ['bread', 'sauces', 'food science', 'farming', 'pastry', 'running a dining room', 'fish', 'nutrition'];
const paid = (s, id) => s.gifts?.[id] || 0, done = (s, id) => paid(s, id) >= GIFTS[id].cost, canGive = s => s.chapter > 0;
const steps = (s, id) => { const left = GIFTS[id].cost - paid(s, id); return [...new Set([250, 1000, left].map(n => Math.min(n, left)))].filter(n => n > 0); };
function give(s, id, n) { const g = GIFTS[id]; if (!g || !canGive(s) || done(s, id)) return null; n = Math.floor(clamp(num(n, 0), 0, g.cost - paid(s, id))); if (n <= 0 || !pay(s, n)) return null; (s.gifts ||= {})[id] = paid(s, id) + n; if (!done(s, id)) return 'more'; s.rep = clamp(s.rep + 4, 0, 100); if (s.me) s.me.stress = clamp(s.me.stress - 15, 0, 100); return 'done'; }
function scholarship(s) { if (!canGive(s) || !pay(s, SCHOLAR)) return null; const L = s.kids ||= [], k = L.length, r = E().rng(s.seed + s.day * 7 + k * 31), kid = { n: KIDS[Math.floor(r() * KIDS.length)], p: PATHS[Math.floor(r() * PATHS.length)], day: s.day, wrote: 0 }; L.push(kid); s.rep = clamp(s.rep + 2, 0, 100); return kid; }
const mult = s => done2(s, 'market') && ['Friday', 'Saturday'].includes(N.today(s).week) ? 1.1 : 1, done2 = (s, id) => !!s.gifts && done(s, id), crowd = s => (done2(s, 'spoon') ? 1.5 : 0) - (s.copies?.now?.k === 'dish' && s.copies.now.how !== 'license' ? .9 : 0), freeLessons = s => done2(s, 'shelf');
const CRATE = { sp: ['asparagus', 'greenpeas', 'radish'], su: ['tomato', 'corn', 'zucchini'], fa: ['butternutsquash', 'kale', 'apple'], wi: ['potato', 'carrot', 'cabbage'] };
function giftNight(s, r, news) {
  if (!s.gifts) return; if (done(s, 'patch')) { const L = CRATE[N.today(s).sid].filter(i => has(D.ING, i)), id = L[Math.floor(r() * L.length)]; if ((s.pantry[id] || 0) < 12) stash(s, id, 4); }
  const all = [s, ...Object.values(s.away || {})]; if (done(s, 'table')) for (const p of all) if (p.rep < 90) p.rep = Math.min(90, p.rep + .4);
  for (const p of all) for (const c of p.crew) { if (done(s, 'school') && c.skill < 92) c.skill = r2(c.skill + .25); if (done(s, 'clinic')) c.mood = clamp(N.mood(c) + 1.2, 0, 100); } if (done(s, 'clinic') && s.me) s.me.stress = clamp(s.me.stress - 3, 0, 100);
  for (const k of s.kids || []) if (!k.wrote && s.day - k.day >= 12) { k.wrote = 1; news.push(`A letter from ${k.n}, who is studying ${k.p} because of you. There is a photograph, and flour on it.`); }
}

// ---------- home ----------
// The place you sleep. Each home keeps its own room, and a room you like is a better night.
const HOMESIZE = [0, 0, 1, 2, 3, 3], homeRoom = s => { const m = s.me, R = m.rooms ||= {}; return R[m.home] ||= { wall: ['#c9b8a8', '#ffe0c0', '#dfe8d8', '#ffe9c8', '#b8664a', '#dfe6ea'][m.home], wall2: ['#b8a594', '#ffd0a0', '#c8d8c0', '#ffd9a0', '#9a5038', '#b8c8d0'][m.home], pattern: ['plain', 'stripes', 'plain', 'leaves', 'brick', 'panel'][m.home], floor: ['concrete', 'boards', 'boards', 'herring', 'boards', 'marble'][m.home], floorColor: ['#8a8088', '#a8623a', '#c08a5a', '#8a4e2e', '#7a5638', '#e8dcc8'][m.home], sign: s.room.sign, counter: '#7a4a2a', uniform: '#ffffff', music: 'soul', items: [{ type: 'bed', x: -2.2, y: -3.2, color: '#5a86a8', size: 1, turn: 0 }] }; };
// what the drawing and the decorating tools are shown instead of the restaurant
const homeState = s => ({ ...s, isHome: true, room: homeRoom(s), rep: 60, owned: [], crew: [], pantry: {}, biz: { ...N.newBiz('restaurant'), size: HOMESIZE[s.me.home], clean: 100, grade: '', shelf: {} } });
// different things count, piles of the same thing do not. Runs from 0 to 1.
const comfort = s => { const L = s.me?.rooms?.[s.me.home]?.items; if (!L) return 0; const soft = ['armchair', 'sofa', 'rug', 'fireplace', 'bookcase', 'piano', 'tub', 'dresser', 'photos', 'quilt', 'records']; return clamp((new Set(L.map(i => i.type)).size - 1) / 12 + L.filter((i, k) => soft.includes(i.type) && L.findIndex(x => x.type === i.type) === k).length / 16, 0, 1); };
const cozy = v => v < .15 ? 'Bare' : v < .4 ? 'Getting there' : v < .7 ? 'Homey' : v < 1 ? 'Lovely' : 'Nobody wants to leave';
function fixRoom(r) { if (!obj(r) || !Array.isArray(r.items)) return null; const L = new Map(D.DECOR.map(d => [d.id, d])), node = !L.has('booth'), hex = (c, d) => /^#[0-9a-f]{6}$/i.test(c) ? c : d; const o = { ...r, items: r.items.filter(i => obj(i) && typeof i.type === 'string' && (node || L.has(i.type)) && Number.isFinite(i.x) && Number.isFinite(i.y)).slice(0, 60) }; for (const k of ['wall', 'wall2', 'floorColor', 'sign', 'counter', 'uniform']) o[k] = hex(o[k], '#c9b8a8'); return o; }
// the restroom takes up real space, so it can be moved like anything else
function restrooms(s) { for (const p of [s, ...Object.values(s.away || {})]) if (p.owned.includes('restroom') && !p.room.items.some(i => i.type === 'wc')) { const h = N.SIZES[p.biz.size].wide / 2, room = q => Math.min(9, ...p.room.items.filter(i => i.y < -.5).map(i => Math.hypot(i.x - q[0], i.y - q[1]))), [x, y, turn] = [[h - 3.05, -4.35, 0], [h - .85, -2.6, 9]].sort((a, b) => room(b) - room(a))[0]; p.room.items.push({ type: 'wc', x, y, color: '#5a9ab0', size: 1, turn }); } }

function night(s, r) { const news = []; gardenNight(s, news); copyNight(s, r, news); giftNight(s, r, news); if (s.scratch) for (const id in s.scratch) { const n = Math.min(s.scratch[id].n, s.pantry[id] || 0); if (n > 0) s.scratch[id].n = n; else delete s.scratch[id]; } return news; }
function fix(s) {
  if (obj(s.me?.rooms)) { for (const k in s.me.rooms) { const r = /^[0-5]$/.test(k) ? fixRoom(s.me.rooms[k]) : null; if (r) s.me.rooms[k] = r; else delete s.me.rooms[k]; } } else if (s.me) delete s.me.rooms;
  restrooms(s);
  const g = s.garden; if (g !== undefined) { if (!obj(g) || !Array.isArray(g.beds)) delete s.garden; else { const n = PLOTS.map(p => p[0]).find(n => n >= g.beds.length) || 9; g.beds = Array.from({ length: n }, (_, k) => { const b = g.beds[k]; return obj(b) && has(CROPS, b.c) ? { c: b.c, g: clamp(num(b.g, 0), 0, 99), age: Math.max(0, num(b.age, 0)), care: Math.max(0, num(b.care, 0)) } : null; }); g.frame = !!g.frame; g.wet = num(g.wet, 0); g.n = Math.max(0, num(g.n, 0)); } }
  if (s.scratch !== undefined) { const o = {}; if (obj(s.scratch)) for (const id in s.scratch) { const x = s.scratch[id]; if (has(MAKES, id) && obj(x) && num(x.n, 0) > 0) o[id] = { q: clamp(num(x.q, 60), 0, 100), n: num(x.n, 0) }; } s.scratch = o; }
  if (s.copies !== undefined) { const c = s.copies; if (!obj(c)) delete s.copies; else { c.rest = num(c.rest, 12); c.beat = Math.max(0, num(c.beat, 0)); const x = c.now; c.now = obj(x) && has(COPY, x.k) && [x.id, x.name, x.copy, x.by].every(v => typeof v === 'string') && Number.isFinite(x.until) ? { ...x, how: has(COPY[x.k], x.how || '') ? x.how : '' } : null; } }
  if (s.gifts !== undefined) { const o = {}; if (obj(s.gifts)) for (const id in GIFTS) { const n = clamp(num(s.gifts[id], 0), 0, GIFTS[id].cost); if (n) o[id] = n; } s.gifts = o; }
  if (s.kids !== undefined) s.kids = (Array.isArray(s.kids) ? s.kids : []).filter(k => obj(k) && typeof k.n === 'string' && typeof k.p === 'string' && Number.isFinite(k.day)).slice(-60);
}
globalThis.ROOTS = { homeRoom, homeState, comfort, cozy, restrooms, CROPS, PLOTS, FRAME, plotOf, nextPlot, canPlot, dig, coldFrame, suits, plant, plantAll, isWet, wetSky, water, ready, bedWord, pick, MAKES, TIRED, batchCost, makeable, canMake, made, handmade, use, judge, COPY, share, answer, signature, GIFTS, SCHOLAR, paid, done: done2, canGive, steps, give, scholarship, mult, crowd, freeLessons, night, fix };
})();
