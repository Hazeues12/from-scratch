// What makes one city different from the next: its weather, what grows nearby, the plate it judges you by, and the day it stops for.
(() => {
const D = DATA, E = () => ENGINE, has = Object.hasOwn, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), r2 = v => Math.round(v * 100) / 100;

// ---------- weather. Four seasons, each a list of "how likely | what"; whatever is left over is clear ----------
const SKY = Object.fromEntries(`north|Four real seasons|rain .2 storm .06 cloudy .24|heat .2 storm .1 cloudy .12|rain .2 storm .06 cloudy .24|snow .3 rain .12 cloudy .28
lake|Hard winters off the water|rain .24 storm .08 cloudy .24|heat .14 storm .14 cloudy .14|rain .22 storm .08 cloudy .28|snow .46 cloudy .3
south|Hot summers, winters without much snow|rain .2 storm .14 cloudy .14|heat .36 storm .16 cloudy .08|rain .14 cloudy .2|snow .05 rain .26 cloudy .28
gulf|Heat, thunder and no snow at all|rain .2 storm .18 cloudy .1|heat .4 storm .26 cloudy .06|rain .16 storm .1 cloudy .14|rain .26 cloudy .24
tropic|Summer all year, with a storm at four o’clock|heat .2 storm .14 cloudy .08|heat .4 storm .34|heat .14 storm .2 rain .1|cloudy .16 rain .08
desert|Dry, bright and very hot|heat .2 cloudy .06|heat .74 storm .1|heat .28 cloudy .06|rain .1 cloudy .16
mountain|Sun and snow in the same week|snow .16 rain .1 cloudy .14|heat .14 storm .18 cloudy .08|snow .1 cloudy .16|snow .5 cloudy .12
marine|Gray and soft most of the year, perfect in summer|rain .42 cloudy .28|cloudy .16 rain .06|rain .44 cloudy .26|rain .5 cloudy .28 snow .04
coast|Nearly always fine|cloudy .26 rain .06|heat .2 cloudy .12|heat .16 cloudy .14|rain .2 cloudy .2`.split('\n').map(l => { const [id, text, ...q] = l.split('|'); return [id, { id, text, q: q.map(s => { const w = s.split(' '), out = []; for (let k = 0; k < w.length; k += 2) out.push([w[k], +w[k + 1]]); return out; }) }]; }));
const weather = (id, season, x) => { for (const [w, p] of SKY[has(LOCAL, id) ? LOCAL[id].sky : 'north'].q[season]) { if (x < p) return w; x -= p; } return 'clear'; };

// ---------- the cities ----------
// id | sky | buildings | landmark | cheap here | the plate | vessel | what has to be in it: any one of each group | the town's own version | what they say | never put this on it
const plate = (id, name, vessel, needs, comps, say, never) => ({ plate: name, needs: needs.split(':').map(g => g.split(' ').filter(i => has(D.ING, i))), say, never: never || '', recipe: { id, name, vessel, cuisine: 'travel', comps: comps.split(',').map(c => { const [ing, m] = c.split(' '); return { ing, m }; }).filter(c => has(D.ING, c.ing)) } });
const LOCAL = {}; `newyork|north|brick|towers|bagel ryebread pastrami apple|Pizza slice|board|dough:tomatosauce tomato:mozzarella|dough B,tomatosauce B,mozzarella B,oregano S,basil R|Fold it, or people will know.|pineapple
philadelphia|north|rowhouse|cityhall|baguette mushroom beef mustard|Cheesesteak|basket|baguette bread:beef groundbeef:cheddar swisscheese mozzarella gouda|baguette G,beef P,cheddar P,onion P,roastedpeppers R|Say if you want onions. Say it fast.|mayo
boston|lake|brick|steeple|clams lobster cod cranberries|Clam chowder|bowl|clams mussels:potato:cream milk|clams S,potato S,cream S,bacon P,onion P,celery R,lemon R|White. It is always white.|tomato
pittsburgh|lake|mill|bridges|cabbage potato pickles sausage|Stacked sandwich|board|bread sourdough ryebread:pastrami ham salami beef cornedbeef:potato:cabbage sauerkraut|bread G,pastrami P,potato D,cabbage R,tomato R|The fries go inside. No, inside.|
atlanta|south|southern|dome|peach pecans okra peanuts|Lemon pepper wings|basket|chickenwings chicken:lemon:blackpepper|chickenwings D,lemon R,blackpepper S,butter P,garlic P|Wet or dry. There is a right answer and nobody agrees on it.|
neworleans|gulf|creole|cathedral|shrimp crawfish oysters cajunseasoning|Po’boy|basket|baguette bread:shrimp oysters catfish crawfish:lettuce cabbage pickles|baguette G,shrimp D,lettuce R,pickles R,mayo R,hotsauce R|You want it dressed, baby.|
memphis|south|southern|pyramid|porkribs molasses cornmeal pecans|Dry-rub ribs|board|porkribs porkbelly pork:smokedpaprika cayenne cumin chipotle|porkribs G,smokedpaprika S,cayenne S,mustard R,pickles R|If you need the sauce, somebody made a mistake.|ketchup
miami|tropic|deco|palms|lime mango plantain mahimahi|Cubano|board|bread baguette:ham:pork porkbelly:swisscheese gruyere:pickles mustard|baguette G,ham G,pork G,swisscheese G,pickles R,mustard R|Pressed flat. Flatter than that.|lettuce
chicago|lake|brick|blacktower|sausage mustard celery tomato|Garden hot dog|basket|sausage bratwurst:bread brioche:mustard:relish pickles:tomato|sausage S,brioche G,mustard R,relish R,tomato R,onion R|Run it through the garden. And keep the ketchup where it is.|ketchup
detroit|lake|mill|rounds|cherries groundbeef onion ryebread|Coney dog|basket|sausage bratwurst:groundbeef beef:mustard:onion|sausage G,groundbeef P,mustard R,onion R,brioche G|Two of them. Nobody orders one.|ketchup
kansascity|north|mill|fountains|beef beefshortribs corn bbqsauce|Burnt ends|board|beefshortribs beef oxtail:bbqsauce molasses:pickles onion bread|beefshortribs G,bbqsauce G,smokedpaprika S,pickles R,bread G,onion R|The corner pieces. The ones they used to give away.|
minneapolis|lake|lakehouse|silos|wildrice whitefish potato cheddar|Hotdish|skillet|potato:groundbeef beef turkey:cream mushroom milk:greenbeans corn greenpeas|groundbeef P,potato D,cream S,mushroom P,greenbeans B,onion P|Oh, I could not. Well. If there is extra.|
houston|gulf|glass|rocket|crawfish shrimp rice jalapeno|Viet-Cajun crawfish|bowl|crawfish shrimp langoustine:cajunseasoning oldbay cayenne:garlic:butter|crawfish S,cajunseasoning P,garlic P,butter P,potato S,lemon R|You will need the whole roll of paper towels.|
sanantonio|gulf|mission|bell|avocado chili tortilla cumin|Puffy taco|basket|tortilla dough cornmeal flourtortilla:groundbeef beef chicken:lettuce cabbage:tomato salsaroja|tortilla D,groundbeef P,lettuce R,tomato R,cheddar R,cumin S|It should shatter. That is how you know.|
phoenix|desert|adobe|mesa|orange dates pintobeans tortilla|Sonoran dog|basket|sausage:bacon:pintobeans blackbeans kidneybeans:salsaverde jalapeno mayo avocado|sausage G,bacon P,pintobeans S,bread G,salsaverde R,tomato R|Bacon goes around it, not on it.|
denver|mountain|lakehouse|peaks|bison lamb poblano corn|Green chile|bowl|pork porkbelly chicken:poblano jalapeno chili:tomatillo tomato onion|pork S,poblano G,tomatillo S,onion S,garlic S,potato S|On everything. Including breakfast.|
losangeles|coast|stucco|hills|avocado lemon strawberries kale|Korean taco|basket|tortilla flourtortilla:beef beefshortribs pork:kimchi gochujang kimchiradish|tortilla G,beefshortribs G,kimchi R,gochujang S,cilantro R,lime R|Eat it over the hood of the car.|
oakland|coast|craftsman|cranes|artichoke crab garlic sourdough|Garlic noodles|plate|noodles eggnoodles pasta:garlic:butter:parmesan fishsauce soysauce|eggnoodles S,garlic P,butter P,parmesan R,lemon R,scallion R|You will smell like this until Thursday.|
portland|marine|craftsman|volcano|hazelnuts blackberries pear salmon|Cart chicken and rice|leaf|chicken:rice:ginger:cucumber cilantro|chicken S,rice S,ginger S,cucumber R,cilantro R,soysauce R|One thing on the menu, twelve years, still a line.|
seattle|marine|glass|needle|salmon apple cherries oysters|Teriyaki plate|plate|chicken beef salmon:rice:teriyakisauce soysauce|chicken G,rice S,teriyakisauce P,cabbage R,scallion R,ricevinegar R|There is a place like this on every corner. Be better than the corner.|`.split('\n').forEach(l => {
  const [id, sky, build, mark, cheap, name, vessel, needs, comps, say, never] = l.split('|');
  LOCAL[id] = { id, sky, build, mark, cheap: cheap.split(' ').filter(i => has(D.ING, i)), ...plate('city-' + id, name, vessel, needs, comps, say, never) };
  LOCAL[id].more = (globalThis.PLATES?.MORE[id] || []).map(([name, vessel, needs, comps, say, never, fact], k) => ({ ...plate(`city-${id}-${k + 1}`, name, vessel, needs, comps, say, never), fact }));
});

// what the three districts away from home are called here: the market, the station and the night out
const HOOD = Object.fromEntries(`newyork|Arthur Avenue|Grand Central|The Lower East Side|Astoria|Red Hook|Riverdale|Midtown
philadelphia|The Italian Market|30th Street|Fishtown|East Passyunk|Northern Liberties|Chestnut Hill|Center City
boston|Haymarket|South Station|Allston|Dorchester|Fort Point|Beacon Hill|Back Bay
pittsburgh|The Strip District|Station Square|The South Side|Bloomfield|Lawrenceville|Squirrel Hill|The Golden Triangle
atlanta|Sweet Auburn|Five Points|Edgewood|Kirkwood|West Midtown|Buckhead|Midtown
neworleans|The French Market|Canal Street|Frenchmen Street|Mid-City|The Warehouse District|The Garden District|The Central Business District
memphis|Cooper-Young|Main Street|Beale Street|Orange Mound|Broad Avenue|Central Gardens|Downtown
miami|Little Havana|Brickell|South Beach|Little Haiti|Wynwood|Coconut Grove|Downtown
chicago|Maxwell Street|The Loop|Wicker Park|Pilsen|Fulton Market|Lincoln Park|The Magnificent Mile
detroit|Eastern Market|Corktown|Greektown|Mexicantown|Milwaukee Junction|Palmer Woods|Downtown
kansascity|The River Market|The Crossroads|18th and Vine|Waldo|The West Bottoms|Hyde Park|Downtown
minneapolis|Eat Street|The North Loop|Uptown|Powderhorn|The Mill District|Kenwood|Nicollet Mall
houston|Bellaire Boulevard|Downtown|Montrose|The Heights|East Downtown|River Oaks|Uptown
sanantonio|Market Square|Southtown|The River Walk|Beacon Hill|The Pearl|Monte Vista|Houston Street
phoenix|The Melrose District|Downtown|Roosevelt Row|Garfield|The Warehouse District|Arcadia|Midtown
denver|South Pearl Street|Union Station|Larimer Square|Berkeley|River North|Cherry Creek|Uptown
losangeles|Olvera Street|Little Tokyo|Koreatown|Boyle Heights|The Arts District|Los Feliz|Bunker Hill
oakland|Rockridge|Jack London Square|Uptown|Temescal|Jingletown|Montclair|City Center
portland|Hawthorne|Old Town|Mississippi Avenue|Sellwood|The Pearl District|The West Hills|The South Waterfront
seattle|Pike Place|Pioneer Square|Capitol Hill|Ballard|Georgetown|Queen Anne|South Lake Union`.split('\n').map(l => { const [id, ...n] = l.split('|'); return [id, n]; }));
const hoods = (s, area) => ['market', 'downtown'].includes(area) ? null : HOOD[idOf(s, area)] || null;
// The one day a year each city stops for. Day of the year, moved on if the whole country already has plans.
const FEST = {}; `newyork|32|Feast of San Gennaro|1.25|bready sweet|pizza bakery truck|#2f8a3e #dc3a24|Eleven blocks of sausage smoke and powdered sugar.
philadelphia|50|Mummers Parade|1.2|rich bready|bar diner|#8a5ac8 #ffc52e|Sequins, banjos and ten thousand cold people who want something hot.
boston|6|Marathon Monday|1.3|bready brothy|bar cafe|#2d62b8 #ffd23f|Everyone is outside by nine, and the runners want salt.
pittsburgh|22|Picklesburgh|1.2|tangy crispy|truck deli|#58a942 #ffc52e|A pickle the size of a bus floats over the bridge.
atlanta|3|Dogwood Festival|1.15|crispy sweet|truck icecream|#f7a8c8 #ffffff|The park is pink and white, and full of blankets.
neworleans|11|Jazz Fest|1.35|spicy seafood|truck seafood bar|#7a2e8e #ffc52e|Two weekends of brass, mud and soft-shell crab.
memphis|12|Barbecue contest|1.3|smoky meaty|truck steak|#a33a24 #ffc52e|Two hundred pits along the river. Everybody is a judge.
miami|56|Calle Ocho|1.35|tangy crispy|truck bar juice|#ef5da8 #38b6e0|Twenty blocks of music and one very long conga line.
chicago|21|Taste of Chicago|1.3|rich bready|truck pizza|#38b6e0 #dc3a24|The whole city eats lunch in the park, standing up.
detroit|54|Paczki Day|1.2|sweet rich|bakery cafe|#ffb52e #7a2e5e|Lines around the block before sunrise, for jelly doughnuts.
kansascity|33|American Royal|1.25|smoky meaty|truck steak|#c8702a #2d62b8|The largest barbecue on earth, by their own count.
minneapolis|25|State Fair|1.35|crispy sweet|truck icecream|#58a942 #dc3a24|If it can be put on a stick, it has been.
houston|52|Rodeo season|1.3|smoky meaty|truck steak bar|#a33a24 #f0dfc0|Trail riders come right up the avenue. Hats everywhere.
sanantonio|10|Fiesta|1.35|spicy crispy|truck restaurant|#ef5da8 #ffc52e|Paper flowers, cracked confetti eggs, and no parking.
phoenix|43|Tamale Festival|1.2|spicy meaty|truck restaurant|#ff7a3c #2f9e78|Cool enough to stand in line at last, and there are lines.
denver|36|Beer week|1.25|crispy meaty|bar pizza|#ffb52e #2d62b8|Sixty thousand people looking for something to eat with it.
losangeles|24|Night market|1.25|tangy noodle|truck noodle|#ff5ac8 #4af0ff|A parking lot, two hundred stalls and one working lamp each.
oakland|27|Art and Soul weekend|1.2|noodle veggie|truck noodle|#1f9e8f #ffc52e|Stages on every corner and murals still wet.
portland|15|Rose Festival|1.2|veggie sweet|florist cafe|#e2264e #58a942|Rain or not, there is a parade made of petals.
seattle|23|Seafair|1.25|seafood noodle|seafood noodle|#2d9bd1 #ffffff|Boats on the lake, jets overhead, salmon on every grill.`.split('\n').forEach(l => {
  const [id, day, name, crowd, wants, types, colors, text] = l.split('|'); let d = +day; const Y = TOWN.YEAR; for (let k = 0; k < Y && TOWN.HOLIDAYS[d]; k++) d = d % Y + 1;
  FEST[id] = { [d]: { day: d, id: 'fest-' + id, name, crowd: +crowd, wants: wants.split(' '), types: types.split(' '), colors: colors.split(' '), text, local: true } };
});

const idOf = (s, id = s.place) => { const a = TOWN.areaOf(id || 'home'); return has(LOCAL, a) ? a : has(LOCAL, s.home) ? s.home : 'newyork'; }, here = s => LOCAL[idOf(s)];
const fest = (id, day) => FEST[id]?.[day] || null, festOf = id => Object.values(FEST[id])[0];
const cheap = (s, i) => here(s).cheap.includes(i.id) ? .75 : 1;

// ---------- the local plate, and what the town makes of yours ----------
const parts = r => r.comps.map(c => c.ing);
function check(L, r) { const p = parts(r), miss = L.needs.filter(g => !g.some(i => p.includes(i))); return { ok: !miss.length && !(L.never && p.includes(L.never)), miss, never: L.never && p.includes(L.never) ? L.never : '' }; }
// each city has the plate it is famous for, and two more it eats when nobody is visiting
const plates = s => { const L = here(s); return [L, ...L.more]; }, whichPlate = (s, r) => plates(s).findIndex(L => check(L, r).ok);
const isPlate = (s, r) => whichPlate(s, r) >= 0, served = s => E().menuRecipes(s).map(r => [r, whichPlate(s, r)]).filter(x => x[1] >= 0), onMenu = s => served(s).sort((a, b) => a[1] - b[1])[0]?.[0];
const plateOf = id => { for (const c in LOCAL) for (const L of [LOCAL[c], ...LOCAL[c].more]) if (L.recipe.id === id) return { ...L, city: c }; return null; };
const STEPS = [[0, 'New in town', ''], [25, 'They have heard of you', 'People order it by name now.'], [60, 'Somebody vouched for you', 'More people come through the door.'], [100, 'One of ours', 'The landlord grew up here. Your rent drops by a tenth.']];
const stand = (s, id = idOf(s)) => s.city?.[id] || { v: 0, n: 0, best: 0 }, stepOf = v => STEPS.reduce((a, x, k) => v >= x[0] ? k : a, 0);
const draw = s => 1 + (stepOf(stand(s).v) >= 2 ? .03 : 0) + (stepOf(stand(s).v) >= 3 ? .03 : 0), rent = (s, id = s.place) => stand(s, idOf(s, id)).v >= 100 ? .9 : 1;
// What a stranger says about it when they order. Null means they order something else.
function order(s, r) {
  if (s.day < 3) return null; const st = stand(s), have = served(s), x = r(), odds = (st.v >= 25 ? .24 : .15) + Math.min(2, Math.max(0, have.length - 1)) * .05, L = plates(s)[Math.floor(x * 997) % (st.v >= 25 ? 3 : 1)] || here(s);
  if (have.length) { if (x >= odds) return null; const [m, k] = have[Math.floor(x / odds * have.length)], P = plates(s)[k]; return { id: m.id, first: `${P.plate}. ${P.say}`, plain: `The ${m.name}. It is what you eat here.` }; }
  return x < .05 ? { first: `No ${L.plate.toLowerCase()}? In ${D.CITIES[here(s).id].name}? All right. Surprise me.`, plain: 'Anything you are proud of.' } : null;
}
function judge(s, o, made, right) {
  if (o.who === 'courier' || !right) return { sat: 0, why: [] }; const n = whichPlate(s, made.recipe), L = plates(s)[Math.max(0, n)], c = check(L, made.recipe), miss = made.recipe.comps.some((x, k) => !made.used.includes(k) && L.needs.some(g => g.includes(x.ing)));
  if (c.ok && !miss) return made.cook >= 70 ? { sat: 4, why: [[9, `You got the ${L.plate.toLowerCase()} right.`]], plate: n + 1 } : { sat: -3, why: [[-9, 'We take this one seriously here. Try again.']], plate: n + 1 };
  return !c.miss.length && c.never ? { sat: -4, why: [[-12, `${D.ING[c.never].name}? On that? Here?`]] } : { sat: 0, why: [] };
}
// after closing: every good one earns a little trust, and a bad one costs some
function night(s, log) {
  const L = here(s), hits = log.filter(g => g.plate1), out = []; if (!hits.length) return out; const st = (s.city ||= {})[L.id] ||= { v: 0, n: 0, best: 0 }, was = stepOf(st.v);
  for (const g of hits) { const n = Math.min(3, g.plates || 1); if (g.sat >= 70) { const k = (st.k ||= []), had = k.length; k.includes(g.plate1) || k.push(g.plate1); if (k.length > had && k.length === 3) { st.v = Math.min(100, st.v + 10); STORY.owe(s, `${D.CITIES[L.id].name} gave you a plaque`, 120); out.push(`You have cooked all three plates ${D.CITIES[L.id].name} calls its own. There is a plaque, and $120 with it.`); } } st.n += n; st.best = Math.max(st.best, g.sat); st.v = r2(clamp(st.v + (g.sat >= 85 ? 4 : g.sat >= 70 ? 2.5 : g.sat >= 50 ? .5 : -3) * (1 + (n - 1) * .3), 0, 100)); }
  const now = stepOf(st.v); if (now > was) out.push(`${D.CITIES[L.id].name}: ${STEPS[now][1].toLowerCase()}. ${STEPS[now][2]}`); return out;
}
const LESSON = 15;
function learn(s, k = 0) { const L = plates(s)[k]; if (!L) return null; const fee = ROOTS.freeLessons(s) ? 0 : LESSON; if (s.cash < fee || s.recipes.some(r => r.id === L.recipe.id)) return null; s.cash = r2(s.cash - fee); const r = { ...L.recipe, comps: L.recipe.comps.map(c => ({ ...c })) }; r.price = E().analyse(r).fair; s.recipes.push(r); return r; }
function fix(s) { const c = {}; for (const id in LOCAL) { const v = s.city && has(s.city, id) ? s.city[id] : null; if (v && Number.isFinite(v.v)) c[id] = { v: clamp(v.v, 0, 100), n: Math.max(0, Math.floor(+v.n) || 0), best: clamp(+v.best || 0, 0, 100), ...(Array.isArray(v.k) && v.k.length ? { k: [...new Set(v.k)].filter(x => [1, 2, 3].includes(x)) } : {}) }; } s.city = c; }

// ---------- how the town dresses and how it says hello ----------
// id | what they wear | hat: how often, color | hello
const FOLK = {}; `newyork|#24101f #3b1236 #2d62b8 #7a8a9a|cap .2 #24101f|Hi. Quick question, no, forget it, I know what I want.~I have eleven minutes.~My cousin says this place is good. We will see.
philadelphia|#1f6b4f #24101f #7a8a9a #a33a24|beanie .25 #1f6b4f|Yo.~How you doing? Good. Me too.~I walked here. Uphill, the last bit.
boston|#a33a24 #1f3a5c #7a8a9a #f4ead0|cap .3 #1f3a5c|You would not believe the parking.~Wicked good smell in here.~I am only in for the heat. The smell got me.
pittsburgh|#24101f #ffc52e #7a8a9a #6b5a48|beanie .3 #ffc52e|How are yinz tonight?~Three bridges to get here.~My grandfather worked the mill. He ate like it, too.
atlanta|#e2452e #24101f #ffb48a #f4ead0|cap .2 #a33a24|Hey, y’all.~An hour on the connector. I have earned this.~Everybody at church is talking about you.
neworleans|#7a2e8e #2f8a4a #ffc52e #f4ead0|straw .25 #7a2e8e|How’s your mama and them?~Hey, baby. What’s cooking?~I followed the trombone. It stopped here.
memphis|#2d62b8 #24101f #c8702a #f4ead0|straw .2 #24101f|Evening. Something smells right.~I have opinions about smoke. Fair warning.~We were just listening to the band. Now we are hungry.
miami|#ef5da8 #38b6e0 #ffffff #ff9a5c|straw .35 #ef5da8|Hola. Tell me you have air conditioning.~We are early. It is only ten.~Oye, qué rico. What is that?
chicago|#a33a24 #1f3a5c #24101f #38b6e0|beanie .35 #a33a24|Close the door, close the door. The wind.~We came on the train.~Do not ask me about ketchup.
detroit|#1f3a5c #2d62b8 #24101f #c8702a|beanie .3 #1f3a5c|What up, doe?~I built the car I drove here in.~It has been a long shift. Be nice to me.
kansascity|#dc3a24 #2d62b8 #ffc52e #6b5a48|cap .3 #dc3a24|Hi there. Smelled it from the highway.~My uncle competes. I will be reporting back.~We came straight from the game.
minneapolis|#2d62b8 #7a2e8e #a33a24 #f4ead0|beanie .5 #a33a24|Oh, hi there. Sorry. Are you open?~It is not that cold. It is a little cold.~We won’t be any trouble.
houston|#e8762a #1f3a5c #f4ead0 #2aa39a|cowboy .22 #c8a878|Howdy. Is it this humid inside too?~It was forty minutes away, so basically next door.~My aunt cooks this. No pressure.
sanantonio|#ef5da8 #2aa39a #ffb400 #f4ead0|cowboy .3 #e8d8b0|Buenas. Table for whoever shows up.~Howdy. The river was full of boats.~My grandmother sent me to check on you.
phoenix|#e8a86a #c85a3a #2aa39a #ffffff|straw .4 #c85a3a|It’s a dry heat. It’s still heat.~My steering wheel burned me. I need something good.~We only go out after dark now.
denver|#2f6b4f #c8702a #2d62b8 #7a8a9a|beanie .3 #c8702a|We came down off the mountain for this.~Snow this morning, sun by lunch.~I have been hiking since five. Feed me.
losangeles|#ffffff #f7a8c8 #a8d8c8 #24101f|cap .25 #ffffff|Hi. Love the place. Love it.~I took one freeway and then another freeway.~I have an audition. I am eating anyway.
oakland|#2f8a4a #ffc52e #24101f #7a2e8e|beanie .2 #24101f|Hella hungry. Just being honest.~We just closed our own place. Kitchen people.~Good mural. Is it new?
portland|#5a6b3a #a33a24 #6b5a48 #2a5a6b|beanie .4 #5a6b3a|I biked. It is raining. Both are fine.~Is the menu always this short? I love that.~My dog is outside. He says hi.
seattle|#2a5a6b #7a8a9a #1f3a5c #5a6b3a|beanie .3 #2a5a6b|No umbrella. We do not do umbrellas.~The mountain was out today.~Coffee first. Then whatever you are proud of.`.split('\n').forEach(l => { const [id, tops, hat, say] = l.split('|'), [kind, p, color] = hat.split(' '); FOLK[id] = { tops: tops.split(' '), hat: kind, p: +p, color, say: [...say.split('~'), ...(globalThis.PLATES?.SAY[id] || [])] }; });
const hello = (s, r) => E().pick(FOLK[idOf(s)].say, r);
// Half the room wears the town's colors, and everybody dresses for the weather. Visitors dress like visitors.
const PLAIN = new Set(['', 'stripe', 'jacket', 'hoodie', 'cardigan', 'buttons', 'tee', 'tie', undefined]); // clothes the weather can change
function dress(s, k, r, who) {
  if (['tourist', 'critic', 'athlete', 'builder', 'nurse', 'fire', 'team', 'farmer', 'trucker', 'cook'].includes(who) || k.v === 2 && (k.cover || k.hat || k.wheels || !PLAIN.has(k.wear))) return k; const f = FOLK[idOf(s)], w = TOWN.today(s).weather, bare = !['cap', 'scarf', 'hardhat', 'puffs', 'bun'].includes(k.style) && k.acc !== 'headphones', a = r(), b = r(), c = r(), o = { ...k };
  if (a < .5) o.top = E().pick(f.tops, r);
  if (w === 'snow') { if (o.wear !== 'tie') o.wear = 'jacket'; if (bare && b < .6) { o.hat = 'beanie'; o.hatc = c < .5 ? f.color : E().pick(f.tops, r); } }
  else if (w === 'rain' || w === 'storm') { if (b < .45) { o.wear = 'jacket'; o.top = c < .5 ? '#ffc52e' : '#2d6f9e'; } }
  else if (bare && b < f.p && !(w === 'heat' && f.hat === 'beanie')) { if (f.hat === 'cap') { o.style = 'cap'; if (a >= .5) o.top = f.color; } else { o.hat = f.hat; o.hatc = f.color; } }
  return o;
}

globalThis.CITY = { plates, whichPlate, plateOf, served, FOLK, hello, dress, LOCAL, SKY, FEST, STEPS, LESSON, weather, idOf, here, fest, festOf, cheap, check, isPlate, onMenu, stand, stepOf, draw, rent, order, judge, night, learn, fix, hoods };
})();
