// What gives the long game its shape: critics with a name and a grudge, suppliers you deal with for years, a passport of
// everywhere you have cooked, talks with the crew, and a first week that shows you around. Rules only, no drawing.
(() => {
const D = DATA, has = Object.hasOwn, E = () => ENGINE, N = () => TOWN, r2 = v => Math.round(v * 100) / 100, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), pickOf = (L, r) => L[Math.floor(r() * L.length) % L.length];
const rows = (t, f) => Object.fromEntries(t.trim().split('\n').map(l => { const x = f(l.split('|')); return [x.id, x]; }));

// ---------- critics ----------
// id | name | paper | family from | loves | cannot stand | what is said about them | four stars | two or three | one or none
const CRITICS = rows(`
simone|Simone Marchand|The Morning Ladle|france|rich|spicy|She once sent back water.|I have eaten in palaces that tried less hard. I finished it, and I finished my neighbor’s.|Good cooking, by somebody who will soon be very good. I would come back in the spring.|I ordered dinner. What arrived was an apology.
desmond|Desmond Achebe|The Block Bugle|nigeria|spicy|sweet|Loud, fair, and always hungry.|Call your mother and tell her you will be late. Then go and eat this.|It has heart and it nearly has heat. Push it further.|My tongue was bored. My tongue is never bored.
hana|Hana Ishikawa|Slow Noodle Quarterly|japan|brothy|crispy|Writes three sentences a month. People frame them.|I was quiet for a while afterward.|There is patience in this kitchen. A little more would be enough.|The bowl was warm. That is what I can say.
buck|Buck Tolliver|Smoke & Gravy|texas|smoky|veggie|Drives nine hours for ribs and complains for ten.|I took my hat off. My hat does not come off.|Solid plate. Honest folks. Needed another hour on the fire.|I have had better from a gas station, and I named the gas station.
priya|Priya Raman|Fork in the Road|india|tangy|rich|Eats everything twice, in case she was wrong.|Bright as a slap, and then it holds your hand. Go now, before there is a line.|The idea is wonderful. The plate is almost there.|Everything on it was tired, including me.
marisol|Marisol Quintana|El Tenedor Honesto|mexico|crispy|brothy|Grew up in a kitchen and can hear a bad fry from the street.|You can hear this plate from across the room. It is telling the truth.|A cook who listens. The crust talked back, a little softly.|It went soft while we looked at each other.
tobias|Tobias Lindqvist|Plate & Plow|sweden|veggie|meaty|Knows the farmer. All of them.|Somebody here understands a vegetable, which is rarer than a steak.|Fresh, plain and kind. I wanted one more surprise.|There was a leaf. I felt sorry for it.
`, ([id, name, paper, from, loves, hates, gossip, top, mid, low]) => ({ id, name, paper, from, loves, hates, gossip, top, mid, low }));
const STARS = [[88, 4], [76, 3], [62, 2], [45, 1], [-1, 0]], starsFor = sat => STARS.find(x => sat >= x[0])[1];
const want = t => D.TRAITS[t][0];
// one critic at a time: a rumor a few days ahead, then the visit, then the paper
function plan(s, r) {
  const c = s.crit; if (c && has(CRITICS, c.id)) { if (c.next < s.day) c.next = s.day; return ''; }
  if (s.day < 9 || s.rep < 26 || s.day < (s.critRest || 0)) return ''; const seen = (s.press || []).slice(0, 3).map(p => p.id), free = Object.keys(CRITICS).filter(id => !seen.includes(id)), id = pickOf(free, r); s.crit = { id, next: s.day + 2 + Math.floor(r() * 3) };
  const x = CRITICS[id]; return `Word is that ${x.name} of ${x.paper} is coming in a few days.`;
}
const critic = s => { const c = s.crit; return c && has(CRITICS, c.id) ? { ...CRITICS[c.id], in: Math.max(0, c.next - s.day) } : null; }, due = s => { const c = critic(s); return c && !c.in ? c : null; };
// what they think of your choice, on top of how well it was cooked
const lean = (c, traits) => (traits.includes(c.loves) ? 5 : 0) - (traits.includes(c.hates) ? 8 : 0);
function review(s, id, sat, dish) {
  const c = CRITICS[id]; if (!c) return null; const stars = sat == null ? 0 : starsFor(sat), text = sat == null ? 'I waited. Nobody came. I had a granola bar in the car.' : stars === 4 ? c.top : stars > 1 ? c.mid : c.low;
  const p = { day: s.day, id, stars, dish: dish || '', text }; s.press = [p, ...(s.press || [])].slice(0, 24); s.crit = null; s.critRest = s.day + 7; s.buzz = { n: [-2, -1, 0, 1, 2][stars], until: s.day + [3, 2, 0, 4, 6][stars] }; return p;
}
const buzz = s => s.buzz && s.day <= s.buzz.until && s.day > 1 ? s.buzz.n : 0;

// ---------- suppliers ----------
// Sign with one and everything of that kind costs less and comes fresher for two weeks. Buy enough and they trust you more next time.
// id | name | house | what they carry | kinds | hello | three things they say as they get to know you
const SUPPLIERS = rows(`
nettie|Nettie Boudreaux|Low Tide Fish|Seafood|sea|I am up at three so you do not have to be.|My knees say rain. My knees also say the snapper is good.>My girl wants to be an accountant. On a boat, she counts everything.>I put aside the best box today. Do not tell the hotel.
earl|Earl Whitcomb|Whitcomb & Sons Meats|Meat|meat|Sons moved to Denver. Kept the sign.|You pay on time. You would be surprised how few do.>One of the boys called. He asked how to sharpen a knife.>He is coming home to learn it. Whitcomb and Son. I ordered a new sign.
lupe|Lupe Arriaga|Arriaga Farm|Vegetables and herbs|veg spice|If it has dirt on it, that is how you know.|We planted that row the week you signed. Eat it slowly.>The well held. That is the whole news, and it is good news.>My father walked out and looked at your menu board. He read our name twice.
sunny|Sunny Kapoor|Kapoor Fruit|Fruit and nuts|fruit nut|Smell this. No, close your eyes.|The mangoes argued the whole way here.>My wife says I talk to the peaches. I said somebody should.>I named a crate after you. It is the good crate.
greta|Greta Holm|Holm Dairy|Dairy and eggs|dairy egg|The cows have opinions. I just drive.|Number forty has a calf. She is showing off.>We nearly sold the herd in March. Your order was part of why not.>The calf is called Biscuit. You are invited to be proud.
moses|Moses Adeyemi|Cornerstone Mill|Grain, rice and beans|starch legume|Flour is just patience, ground up.|The stone needed dressing. It sings again now.>A school came to see the wheel turn. One child asked if it ever gets dizzy.>I have milled for forty years. You are the first to send bread back to me. Warm.
vivian|Vivian Cho|Cho Pantry Imports|Sauces and sweets|sauce sweet|I have a jar for that. I have a jar for everything.|This one took two years to ferment. I am less patient than it is.>My mother tasted yours. She nodded. You do not know what that means.>She gave me her recipe book. She said the shop is ready, and so am I.
`, ([id, name, house, carries, kinds, hello, beats]) => ({ id, name, house, carries, kinds: kinds.split(' '), hello, beats: beats.split('>') }));
const TERM = 14, MINIMUM = 60, supOf = i => Object.values(SUPPLIERS).find(x => x.kinds.includes(i.kind)), trust = (s, id) => clamp(s.sup?.trust?.[id] || 0, 0, 3);
const dealOf = (s, id) => { const d = s.sup?.deals?.[id]; return d && d.until >= s.day ? d : null; }, cut = (s, id) => [.1, .14, .18, .22][trust(s, id)], fee = (s, id) => 25 + 10 * trust(s, id) + 15 * Math.min(3, s.chapter || 0), room = s => 1 + Math.min(2, s.chapter || 0), signed = s => Object.keys(SUPPLIERS).filter(id => dealOf(s, id));
const off = (s, i) => { if (!i || i.own || !s.sup) return 1; const x = supOf(i); return x && dealOf(s, x.id) ? 1 - cut(s, x.id) : 1; }, fresher = (s, i, f) => off(s, i) < 1 ? Math.max(f, 95) : f;
function sign(s, id) { if (!has(SUPPLIERS, id) || dealOf(s, id) || signed(s).length >= room(s)) return false; const c = fee(s, id); if (s.cash < c) return 'cash'; s.cash = r2(s.cash - c); s.bills = r2((s.bills || 0) + c); ((s.sup ||= {}).deals ||= {})[id] = { until: s.day + TERM - 1, spent: 0 }; return true; }
const bought = (s, i, cost) => { const x = s.sup && !i.own && supOf(i), d = x && dealOf(s, x.id); if (d) d.spent = r2((d.spent || 0) + cost); };
// the last night of a deal
function supplierNight(s) {
  const news = []; for (const id in s.sup?.deals || {}) { const d = s.sup.deals[id], x = SUPPLIERS[id]; if (!x) { delete s.sup.deals[id]; continue; } if (d.until > s.day) continue; delete s.sup.deals[id]; if (d.spent < MINIMUM) { news.push(`${x.name}: “You hardly ordered. No hard feelings. Some feelings.”`); continue; } const t = trust(s, id); (s.sup.trust ||= {})[id] = Math.min(3, t + 1); news.push(`${x.name}: “${x.beats[Math.min(t, 2)]}” Your deal is up. ${t < 3 ? 'Sign again and it will be a better one.' : 'You can sign again.'}`); } return news;
}

// ---------- how much a kitchen can hold ----------
// Tonight's shopping always fits: it goes straight to the line. Stocking up from the market is what needs shelves.
const holds = s => 120 + s.biz.size * 60 + (s.owned.includes('fridge') ? 60 : 0) + (s.owned.includes('pantryroom') ? 160 : 0) + (s.owned.includes('walkin') ? 260 : 0), kept = s => Math.round(Object.values(s.pantry).reduce((a, n) => a + (+n || 0), 0)), space = s => Math.max(0, holds(s) - kept(s));

// ---------- the passport ----------
// Cook a real dish from somewhere and send out a good plate of it, and that country stamps your book.
const PASS = 70, STEPS = [[3, 30, 'Sunday traveler'], [8, 60, 'Curious cook'], [15, 100, 'Border hopper'], [30, 220, 'Well-fed wanderer'], [50, 400, 'Table for the world'], [80, 700, 'Continental'], [115, 1100, 'Cartographer of supper'], [150, 2500, 'You have cooked the whole world']];
const stamps = s => Object.keys(s.stamps || {}).length, title = s => STEPS.filter(x => stamps(s) >= x[0]).at(-1)?.[2] || '', nextStep = s => STEPS.find(x => stamps(s) < x[0]) || null;
function stamp(s, rec, sat) { const c = rec.own && !rec.book ? '' : PEOPLE.countryOf(rec); if (sat < PASS || !c || !D.COUNTRIES.includes(c) || has(s.stamps ||= {}, c)) return null; s.stamps[c] = [s.day, String(rec.name).slice(0, 40)]; const step = STEPS.find(x => x[0] === stamps(s)); if (step) owe(s, `Passport: ${step[2]}`, step[1]); return { country: c, n: stamps(s), step }; }
// money that turns up tonight and is counted with everything else at closing
const owe = (s, label, cash) => { const L = s.purse ||= [], x = L.find(x => x[0] === label); if (x) x[1] = r2(x[1] + cash); else L.push([label, r2(cash)]); };

// ---------- a word with the crew ----------
// id | how many people it takes | title | what happens | choice > what comes of it > mood of the first > mood of the second > skill > cash
const SCENES = rows(`
rent|1|{a} asks for an advance|“It is just until Friday. The landlord does not like the word Friday.”|Lend them $30>They pay it back in singles, all facing the same way. You did not ask them to.>16>0>0>-30|Say you cannot>They nod too quickly and go back to work.>-9>0>0>0|Give them an extra shift and a meal>They eat standing up, then come back for the dishes.>8>0>1>-8
burn|1|{a} burned a hand|It is not bad. They are pretending it is not anything at all.|Sit them down and run cold water>Twenty minutes. The line waits. Nobody dies.>12>0>0>0|Take their station yourself>You are slower than they are. They enjoy saying so.>9>0>1>0|Tell them to wrap it and keep going>They do. They also remember.>-14>0>0>0
recipe|1|{a} has an idea for a dish|They have been cooking it at home. They brought some, in a jar, wrapped in a towel.|Taste it in front of everyone>It needs salt and it is good. They write down the first part and underline the second.>14>0>3>0|Work on it together after closing>You stay until one. The jar is empty by the end.>18>0>4>-6|Say the menu is full>They take the jar home.>-10>0>0>0
fight|2|{a} and {b} are not speaking|It started with a borrowed knife. It is no longer about the knife.|Put them on the same station>An hour of silence, then somebody laughs. It was the knife.>8>8>0>0|Buy {b} their own knife>Peace, at a price. {a} notices whose side that was.>-6>14>0>-24|Let them sort it out>They do not.>-8>-8>0>0
late|1|{a} has been late all week|They come in running, with an apology ready and no excuse.|Ask what is going on>The bus route changed. You move the start time by half an hour. That was the whole problem.>15>0>0>0|Take it out of their pay>They are on time the next day. They do not say good morning.>-15>0>0>12|Give them a key and trust them>They open up, sweep and have the coffee on.>12>0>1>0
family|1|{a}’s family is in town|There are eleven of them. They are standing outside, waving.|Bring them all in, on the house>They try everything. An uncle sings. {a} is crying near the sink, in a good way.>24>0>0>-38|Let {a} cook for them>They are so nervous they salt it twice. Everybody has seconds anyway.>18>0>3>-14|Say it is a busy night>{a} waves back through the window until it closes.>-12>0>0>0
teach|2|{b} wants to learn from {a}|“They make it look like nothing. I want to know what the nothing is.”|Give them an hour together before opening>{a} finds out they are a teacher. {b} finds out it is all in the wrist.>8>12>3>0|Say they can watch while they work>{b} watches. {a} pretends not to notice, and slows down.>3>6>1>0|Say everyone has their own job>They both go back to it.>-3>-8>0>0
offer|1|Another place wants {a}|They told you themselves. They did not have to.|Match the money, once>“I was going to stay anyway,” they say, putting it in their pocket.>16>0>0>-45|Ask what would make them stay>They want to pick the music on Thursdays. Thursdays are very strange now.>14>0>0>0|Wish them luck>They stay. They are a little hurt that you were so good about it.>-10>0>0>0
birthday|1|It is {a}’s birthday|They mentioned it once, a month ago, and then changed the subject.|Bake something and turn the lights off>They blow out the candle, and the pilot light.>22>0>0>-9|Send them home early>They stay another hour, talking to everybody about going home early.>14>0>0>0|Mention it at closing>“You remembered,” they say. You nearly did not.>4>0>0>0
mistake|1|{a} ordered ten times too much|There are a hundred lemons in the doorway. {a} is standing behind them.|Laugh, and make lemonade>You sell every glass. It is the best mistake of the month.>14>0>1>20|Show them how to check an order>They check everything twice now. Including you.>4>0>3>0|Make them pay for it>They squeeze lemons in silence.>-18>0>0>15
quiet|1|{a} has gone quiet|They are doing everything right. That is what is worrying you.|Take the bins out together>It is easier to talk in an alley. Somebody at home is ill. You listen.>17>0>0>0|Tell them to take tomorrow off, paid>They come back with a plant for the window.>19>0>0>-20|Leave them to it>Perhaps it was nothing. You are not sure.>-7>0>0>0
rush|2|The night {a} and {b} saved|Forty tickets, one broken plate and nobody shouted. You saw the whole thing.|Tell the whole room>They look at the floor and grin at it.>13>13>0>0|Put an envelope in each of their lockers>Neither one mentions it. Both of them hum.>16>16>0>-30|Say nothing until the review comes>It never quite mentions them.>-6>-6>0>0
study|1|{a} is studying for an exam|There are flash cards in the dry store. One of them says “osmosis” and has soy sauce on it.|Quiz them while they chop>They get osmosis. You learn it too.>13>0>1>0|Give them the quiet table after closing>The light is on when you leave and on when you come back.>16>0>0>0|Ask them to keep it at home>The cards disappear.>-9>0>0>0
music|2|{a} and {b} cannot agree on the radio|One wants it loud. One wants it off. The radio has had a hard day.|Take turns, one song each>By nine they are requesting each other’s songs.>9>9>0>0|You pick from now on>They are united at last, against you.>-3>-3>0>0|Turn it off>You can hear the fridge. Everyone can hear the fridge.>-6>-6>0>0
`, ([id, n, title, text, ...ch]) => ({ id, n: +n, title, text, choices: ch.map(c => { const [say, then, a, b, skill, cash] = c.split('>'); return { say, then, a: +a, b: +b, skill: +skill, cash: +cash }; }) }));
const find = (s, name) => s.crew.find(c => c.name === name), sceneNow = s => { const q = s.scene, x = q && SCENES[q.id]; if (!x || s.day > q.until || !find(s, q.a) || x.n > 1 && !find(s, q.b)) return null; const fill = t => t.replaceAll('{a}', q.a).replaceAll('{b}', q.b || ''); return { ...x, title: fill(x.title), text: fill(x.text), choices: x.choices.map(c => ({ ...c, say: fill(c.say), then: fill(c.then) })) }; };
function planScene(s, r) { if (sceneNow(s)) return; s.scene = null; if (!s.crew.length || s.day < (s.sceneRest || 0) || r() > .4) return; const seen = s.scenes ||= {}, L = Object.values(SCENES).filter(x => x.n <= s.crew.length && !(s.day - (seen[x.id] ?? -99) < 45)); if (!L.length) return; const x = pickOf(L, r), a = pickOf(s.crew, r), b = pickOf(s.crew.filter(c => c.name !== a.name).length ? s.crew.filter(c => c.name !== a.name) : [a], r); if (x.n > 1 && a.name === b.name) return; s.scene = { id: x.id, a: a.name, b: x.n > 1 ? b.name : '', until: s.day + 3 }; }
function choose(s, k) {
  const x = sceneNow(s), c = x?.choices[k]; if (!c) return null; if (c.cash < 0 && s.cash < -c.cash) return 'cash'; const a = find(s, s.scene.a), b = find(s, s.scene.b), feel = (p, n) => { if (p && n) p.mood = clamp(N().mood(p) + n, 0, 100); };
  feel(a, c.a); feel(b, c.b); if (c.skill && a) (x.id === 'teach' && b ? b : a).skill = Math.min(97, (x.id === 'teach' && b ? b : a).skill + c.skill); if (c.cash) { s.cash = r2(s.cash + c.cash); s.bills = r2((s.bills || 0) - c.cash); } (s.scenes ||= {})[x.id] = s.day; s.scene = null; s.sceneRest = s.day + 5; return { title: x.title, text: c.then, up: c.a + c.b, skill: c.skill, cash: c.cash };
}

// ---------- the first week ----------
// one new thing a day: what it is, why you would want it, and where it lives
const WEEK = [
  ['Open for one night', 'Buy what tonight needs, then open the doors. Three guests, no hurry, and nobody expects much.'],
  ['Talk to people', 'Tap “Talk with them” before you cook. The right words buy you patience and a better tip, and neighbors remember.', 'recipes', 'See your menu'],
  ['Learn a new dish', 'There are hundreds of real recipes under Kitchen, Learn. A good plate of each one stamps your passport.', 'learn', 'Look at recipes'],
  ['Make the room yours', 'A nicer room keeps people at the table, and people who stay order coffee. Start with a table and a plant.', 'store', 'Go to the store'],
  ['Invent something', 'Pick a few ingredients and the recipe writes itself. Your own dish is one of the goals for owning the block.', 'recipes', 'Create a recipe'],
  ['Get some help', 'Once you are level 1 at a station, somebody can work it for you. Servers and cleaners can start any time.', 'people', 'Meet the crew'],
  ['Know your supplier', 'Sign with one and everything they carry is cheaper and fresher for two weeks. They are at the top of the market.', 'market', 'Go to the market'],
];
const guide = s => s.place === 'home' && s.day <= WEEK.length ? { title: WEEK[s.day - 1][0], text: WEEK[s.day - 1][1], tab: WEEK[s.day - 1][2], label: WEEK[s.day - 1][3] } : null;

// ---------- after closing ----------
// a critic who found the doors shut tries again tomorrow
function night(s) { const r = E().rng(s.seed * 13 + s.day * 197), news = supplierNight(s); if (s.crit && s.crit.next <= s.day) s.crit.next = s.day + 1; const w = plan(s, r); if (w) news.unshift(w); planScene(s, r); return news; }
const takings = s => { const L = s.purse || []; s.purse = []; return L; };
function fix(s) {
  const num = Number.isFinite, obj = v => v && typeof v === 'object' && !Array.isArray(v);
  if (!(obj(s.crit) && has(CRITICS, s.crit.id) && num(s.crit.next))) s.crit = null; if (!(obj(s.buzz) && num(s.buzz.n) && num(s.buzz.until))) s.buzz = null; else s.buzz.n = clamp(s.buzz.n, -2, 2);
  s.press = (Array.isArray(s.press) ? s.press : []).filter(p => obj(p) && has(CRITICS, p.id) && num(p.day) && [0, 1, 2, 3, 4].includes(p.stars) && typeof p.text === 'string').slice(0, 24); s.purse = (Array.isArray(s.purse) ? s.purse : []).filter(p => Array.isArray(p) && typeof p[0] === 'string' && num(p[1])).slice(0, 12);
  if (!obj(s.sup)) s.sup = {}; for (const k of ['deals', 'trust']) if (!obj(s.sup[k])) s.sup[k] = {}; for (const id in s.sup.deals) if (!has(SUPPLIERS, id) || !num(s.sup.deals[id]?.until)) delete s.sup.deals[id]; for (const id in s.sup.trust) if (!has(SUPPLIERS, id) || !num(s.sup.trust[id])) delete s.sup.trust[id];
  if (!obj(s.stamps)) s.stamps = {}; for (const c in s.stamps) if (!D.COUNTRIES.includes(c) || !Array.isArray(s.stamps[c])) delete s.stamps[c]; if (!obj(s.scenes)) s.scenes = {}; if (!(obj(s.scene) && has(SCENES, s.scene.id) && num(s.scene.until))) s.scene = null;
  const n = s.night; if (!(obj(n) && n.day === s.day && Array.isArray(n.queue) && Array.isArray(n.coming) && Array.isArray(n.log) && num(n.total) && [...n.queue, ...n.coming].every(g => obj(g) && obj(g.order) && num(g.wait) && num(g.max) && Array.isArray(g.pals)))) delete s.night;
}
globalThis.STORY = { CRITICS, SUPPLIERS, SCENES, STEPS, TERM, MINIMUM, PASS, WEEK, want, starsFor, plan, critic, due, lean, review, buzz, trust, dealOf, cut, fee, room, signed, off, fresher, sign, bought, holds, kept, space, stamps, title, nextStep, stamp, owe, sceneNow, choose, guide, night, takings, fix };
})();
