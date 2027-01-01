// The world outside the kitchen: calendar, weather, rival businesses, customers, staff mood, shelves and franchising.
// Loads before engine.js and calls it only while the game runs. No drawing here, so Node can test it.
(() => {
const D = DATA, E = () => globalThis.ENGINE;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), r2 = v => Math.round(v * 100) / 100, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const hash = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const rnd = (...k) => E().rng(hash(k.join('|'))), pick = (a, r) => a[Math.floor(r() * a.length)];

// ---------- calendar: four 14-day seasons, so every holiday comes round in a normal game ----------
const SEASONS = [
  { id: 'sp', name: 'Spring', wants: ['veggie', 'tangy'] }, { id: 'su', name: 'Summer', wants: ['smoky', 'tangy', 'sweet'] },
  { id: 'fa', name: 'Fall', wants: ['rich', 'bready'] }, { id: 'wi', name: 'Winter', wants: ['brothy', 'rich'] } ];
const LEN = 14, WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], BUSY = [.88, .92, .97, 1, 1.12, 1.18, 1.02];
// day of year | id | name | crowd | what people want | shops that do best | colors | what happens
const HOLIDAYS = {}; `4|eid|Eid al-Fitr|1.2|sweet meaty|bakery sweets|#2f9e78 #ffd76a|Families are out visiting, and everyone brings something sweet.
7|easter|Easter|1.1|sweet bready|bakery cafe florist|#f7a8c8 #a8dff0|Brunch crowds, church hats and a lot of chocolate.
9|cinco|Cinco de Mayo|1.25|spicy tangy|truck restaurant|#2f9e4a #dc3a24|The street is loud by noon. Heat and lime sell out.
13|mothers|Mother’s Day|1.25|sweet rich|florist cafe restaurant|#ef5da8 #fff0d2|The busiest brunch of the year. Nobody is letting her cook.
17|juneteenth|Juneteenth|1.2|smoky sweet|truck diner|#dc3a24 #2f8a3e|Cookouts, music and red drinks all the way down the block.
20|july4|Fourth of July|1.15|smoky crispy|truck icecream|#dc3a24 #2d62b8|Everyone wants something off the grill before the fireworks.
26|labor|Labor Day weekend|1.1|smoky sweet|icecream truck|#ffc52e #2d9bd1|Last warm weekend. People eat outside and stay late.
31|moon|Mid-Autumn Festival|1.15|sweet rich|bakery noodle|#ffb72e #7a2e5e|Lanterns are up and every table orders something round to share.
34|diwali|Diwali|1.2|spicy sweet|bakery restaurant florist|#ff9a2e #7a2e8e|Lights in every window, and boxes of sweets going door to door.
37|halloween|Halloween|1.1|sweet crispy|icecream grocer toys|#ff7a1f #3b1236|Small ghosts, large appetites. Candy moves by the pound.
41|thanksgiving|Thanksgiving|.72|rich bready|bakery grocer deli|#c8702a #8a3a24|Most people eat at home, so shelves do better than tables.
44|hanukkah|Hanukkah|1.05|crispy sweet|bakery deli|#2d62b8 #e8eef8|Anything fried in good oil is having its moment.
46|christmas|Christmas Eve|1.1|rich sweet|bakery gifts toys books|#2f7a3a #dc3a24|Last-minute gifts, long lists and very warm coats.
48|newyear|New Year’s Eve|1.35|rich crispy|restaurant steak bar|#ffc52e #24101f|The biggest night out of the year.
51|lunar|Lunar New Year|1.25|noodle meaty|noodle restaurant|#dc3a24 #ffc52e|Long noodles for a long life, and red envelopes on every table.
53|valentine|Valentine’s Day|1.2|sweet rich|florist sweets steak|#e2264e #ffd0dc|Every table is a table for two.
55|mardi|Mardi Gras|1.25|spicy seafood|truck restaurant|#7a2e8e #2f9e4a|Beads, brass bands and nobody counting plates.`.split('\n').forEach(l => { const [day, id, name, crowd, wants, types, colors, text] = l.split('|'); HOLIDAYS[+day] = { day: +day, id, name, crowd: +crowd, wants: wants.split(' '), types: types.split(' '), colors: colors.split(' '), text }; });
const WEATHER = { clear: ['Clear', 1.02, []], cloudy: ['Cloudy', 1, []], rain: ['Rain', .9, ['brothy']], storm: ['Thunderstorm', .78, ['brothy']], snow: ['Snow', .86, ['brothy', 'rich']], heat: ['Heat wave', .95, ['sweet', 'tangy']] };
function today(s, day = s.day) {
  const y = (day - 1) % (LEN * 4) + 1, k = Math.floor((y - 1) / LEN), r = rnd('sky', s.seed, day), x = r();
  const at = CITY.idOf(s), w = day <= 2 ? 'clear' : CITY.weather(at, k, x);
  const hol = HOLIDAYS[y] || CITY.fest(at, y), wants = [...new Set([...(hol?.wants || []), ...WEATHER[w][2], ...SEASONS[k].wants])];
  return { day, year: Math.floor((day - 1) / (LEN * 4)) + 1, date: (y - 1) % LEN + 1, season: SEASONS[k], sid: SEASONS[k].id, week: WEEK[(day - 1) % 7], busy: BUSY[(day - 1) % 7], weather: w, sky: WEATHER[w][0], hol, wants };
}
const ahead = (s, n = 10) => { const out = []; for (let k = 0; k <= n; k++) { const t = today(s, s.day + k); if (t.hol) out.push({ ...t.hol, in: k }); } return out; };
// in season is cheap, out of season is dear, and every item drifts a little from day to day
// where you buy. Corner prices are the baseline; cases are cheap but older; the farmers sell what is ready.
const SOURCES = { corner: { name: 'Corner store', x: 1, fresh: 84, each: 1, text: 'Anything, any night, one at a time.' }, wholesale: { name: 'Wholesaler', x: .74, fresh: 70, each: 10, day: 4, text: 'Cases of ten, about a quarter off. A little older by the time it reaches you.' }, farm: { name: 'Farmers’ market', x: 1.05, fresh: 100, each: 1, days: ['Wednesday', 'Saturday'], text: 'Wednesdays and Saturdays. Picked this morning, and only what is in season.' } };
const FARM = new Set(['veg', 'fruit', 'egg', 'dairy']);
const sells = (s, i, src) => src === 'farm' ? FARM.has(i.kind) && !i.own && (!i.season || i.season === today(s).sid) : !(src === 'wholesale' && i.own), openNow = (s, src) => { const o = SOURCES[src]; return !!o && !(o.day > s.day) && (!o.days || o.days.includes(today(s).week)); };
// now and then a crop fails or a harvest comes in huge, and prices follow for a few days
const EVENTS = `Frost hit the tomato farms.|tomato|1.8
A bumper crop of corn came in.|corn|.6
Storms are keeping the fishing boats in.|~sea|1.55
The boats came back full.|~sea|.7
Bird flu has eggs running short.|~egg|2
Dairy trucks are stuck in the snow.|~dairy|1.45
The citrus harvest is huge this year.|lime lemon orange|.55
Drought has beef prices climbing.|beef|1.5
Onions are piled to the ceiling at the depot.|onion|.55
A shipping strike has rice running low.|rice|1.7`.split('\n').map(l => { const [text, what, x] = l.split('|'); return { text, what, x: +x }; });
const event = (s, day = s.day) => { const b = Math.floor((day - 1) / 7), d = (day - 1) % 7, r = rnd('event', s.seed, b); if (b < 1 || d < 1 || d > 5 || r() < .3) return null; const fits = EVENTS.filter(e => e.text.includes('snow') ? today(s, day).sid === 'wi' : true); return { ...pick(fits, r), left: 6 - d }; };
const hitBy = (e, i) => !!e && (e.what[0] === '~' ? e.what.slice(1) === i.kind : e.what.split(' ').some(w => new RegExp('\\b' + w + '(e?s)?\\b', 'i').test(i.name)));
const priceOf = (s, i, src = 'corner') => { const e = event(s), x = SOURCES[src].x * (hitBy(e, i) ? e.x : 1) * CITY.cheap(s, i) * STORY.off(s, i); return Math.max(.05, Math.round(basePrice(s, i) * x * 20) / 20); };
const basePrice = (s, i) => { if (i.own || !i.from) return i.price; const t = today(s), sea = !i.season ? 1 : i.season === t.sid ? .8 : 1.15; return Math.max(.1, Math.round(i.price * sea * (.94 + rnd('price', s.seed, i.id, Math.floor(s.day / 3))() * .12) * 20) / 20); };

// ---------- what kind of shop is it? ----------
// cook: walk-in diners. shelf: shoppers. price, patience and rent are multipliers.
const TYPES = {}; `restaurant|Restaurant|1|.3|1|1|1||food|Tables, plates and a full menu.
diner|Diner|1.12|.3|.93|1.05|1|rich bready|food|Open early, open late, bottomless everything.
bar|Bar|1.05|.2|.9|1.25|1.05|crispy smoky|food|The food keeps them here. The drinks bring them in.
cafe|Café|.95|.8|.95|1.15|1|sweet bready|media|People come for one thing and stay for two hours.
bakery|Bakery|.9|1.1|.95|1|1|sweet bready|food|The smell does half the selling.
truck|Food truck|1.15|.1|.9|.75|.55|smoky crispy|food|Cheap to run, quick to serve, at the mercy of the sky.
noodle|Noodle bar|1.08|.3|.95|.9|1|noodle brothy|food|Fast bowls, elbow to elbow.
pizza|Pizzeria|1.08|.3|.95|1|1|bready rich|food|Everyone already knows what they want.
steak|Steakhouse|.72|.2|1.38|1.25|1.3|meaty smoky|food|Fewer guests, bigger checks, higher hopes.
seafood|Seafood shack|.92|.3|1.12|1|1.05|seafood tangy|food|Best on the days the boats go out.
juice|Juice & salad bar|1|.6|.95|.8|.9|veggie tangy|food|Quick, bright and busiest in the heat.
icecream|Ice cream parlor|1|.5|.9|1|.9|sweet|food|Summer pays for winter.
sweets|Dessert parlor|.95|.7|1.05|1.05|1|sweet rich|gift|Dinner is somewhere else. This is the good part.
deli|Deli|1|1.2|.95|.85|1|bready meaty|food|A counter, a queue and a wall of jars.
grocer|Grocery store|.35|2.6|.95|1|1.15|veggie|food|Shelves first. A hot counter in the back.
florist|Flower & gift shop|.3|2.4|1.05|1.2|.95|sweet|gift|Quiet weeks, then Mother’s Day.
books|Bookshop café|.5|2|1|1.4|.95|sweet bready|media|Nobody hurries here.
music|Record shop|.35|2.3|1|1.2|.95|crispy|media|Flip through the crates, stay for the snacks.
clothes|Clothes shop|.3|2.5|1.1|1.1|1.1|tangy|wear|Your logo on everybody’s back.
toys|Toy shop|.35|2.3|1.05|1.1|1|sweet crispy|play|Slow until December, then chaos.
bbq|Barbecue joint|.95|.4|1.08|1.2|1|smoky meaty|food|Smoke since four in the morning. Sold out by eight.
buffet|Buffet|1.25|.2|.82|1.2|1.15|rich crispy|food|One price, one plate, no limit. Volume is everything.
fine|Fine dining|.62|.2|1.6|1.35|1.5|rich tangy|food|Few seats, white cloths, no room for error.
sushi|Sushi counter|.88|.3|1.2|1.1|1.1|seafood tangy|food|Eight stools and a very sharp knife.
taqueria|Taqueria|1.12|.3|.9|.9|.9|spicy crispy|food|Fast, loud and open late.
donut|Doughnut shop|1.02|1|.85|.85|.9|sweet crispy|food|Hot from the oil, gone by ten.
tea|Tea house|.92|.9|1|1.35|.95|sweet veggie|food|Quiet cups and small plates.
brewery|Brewpub|1.02|.4|.95|1.3|1.15|crispy bready|food|Your own beer at the bar, and something salty beside it.
catering|Catering kitchen|.85|.3|1.18|1|.85|crispy rich|food|No dining room to speak of. The parties come to you by phone.
butcher|Butcher shop|.4|2.9|1.08|1|1.05|meaty smoky|food|Cut to order, wrapped in paper.
market|Supermarket|.3|4|.92|1|1.35|bready veggie|food|Aisle after aisle. The deli counter pays the rent.
corner|Convenience store|.45|2.3|.95|.8|.85|crispy sweet|food|Whatever they forgot, at any hour.
candy|Candy store|.35|2.7|1|1.1|.95|sweet|food|Jars to the ceiling and children at the glass.`.split('\n').forEach(l => { const [id, name, cook, shelf, price, patience, rent, likes, goods, text] = l.split('|'); TYPES[id] = { id, name, cook: +cook, shelf: +shelf, price: +price, patience: +patience, rent: +rent, likes: likes.split(' ').filter(Boolean), goods, text }; });
const typeOf = (s, p = s) => (has(TYPES, p.biz?.type) && TYPES[p.biz.type]) || (s.types && has(s.types, p.biz?.type) && s.types[p.biz.type]) || TYPES.restaurant;
const PACE = { quick: ['Quick stop', { cook: 1.12, patience: .8, price: .92 }], regular: ['Take your time', { cook: 1, patience: 1, price: 1 }], linger: ['Stay all evening', { cook: .75, patience: 1.35, price: 1.3 }] };
const FOCUS = { kitchen: ['Mostly cooking', { cook: 1, shelf: .3 }], both: ['Half and half', { cook: .65, shelf: 1.4 }], shelves: ['Mostly shelves', { cook: .32, shelf: 2.5 }] };
function makeType(s, { name, pace, focus, likes, goods, text }) {
  const p = (PACE[pace] || PACE.regular)[1], f = (FOCUS[focus] || FOCUS.kitchen)[1], id = 't' + hash(name + s.day + Object.keys(s.types ||= {}).length).toString(36);
  s.types[id] = { id, name: E().text(name, 28) || 'Something new', cook: r2(p.cook * f.cook), shelf: f.shelf, price: p.price, patience: p.patience, rent: 1, likes: (likes || []).filter(t => has(D.TRAITS, t)).slice(0, 2), goods: has(D.GROUPS, goods) ? goods : 'food', text: E().text(text, 80) || 'Nobody has opened one of these before.', own: true }; return id;
}

// ---------- the building ----------
const SIZES = [['Corner shopfront', 0, 'One room and a counter.', 9], ['Knocked through', 380, 'You take the wall down and get the unit next door.', 11.5], ['Back room', 900, 'A deeper floor with room for a second row of tables.', 13], ['Second floor', 2000, 'Another story on the outside and a much wider dining room.', 14.5], ['The whole corner', 4200, 'The biggest room on the street, and giant food on the roof.', 16.5]].map(([name, cost, text, wide]) => ({ name, cost, text, wide }));
const HOURS = { short: ['Short night', .72, .7, 'Fewer guests, cheaper wages, rested crew.'], normal: ['Regular', 1, 1, 'Dinner, and home at a decent hour.'], long: ['Long day', 1.3, 1.4, 'Lunch and dinner. More guests, more wages, tired crew.'] };
const ADS = { flyers: ['Flyers', 20, 3, .35, 'Taped to every pole on the street for three nights.'], radio: ['Local radio', 70, 4, .7, 'Four nights of your name between songs.'], party: ['Block party', 160, 5, 1.1, 'Free samples and a band. Five nights of talk.'] };
const newBiz = (type = 'restaurant') => ({ type, size: 0, clean: 85, hours: 'normal', ad: null, grade: '', shelf: {}, mark: 1.8, reviews: [], front: { style: 'brick', body: '#7a2e6b', trim: '#fff0d2', awning: 'scallop', roof: 'flat', door: 'glass', extras: [] } });
function fixBiz(b) { const n = newBiz(); if (!b || typeof b !== 'object') return n; const o = { ...n, ...b, front: { ...n.front, ...(b.front || {}) } }; o.size = clamp(Math.floor(+o.size) || 0, 0, 4); o.clean = clamp(+o.clean || 0, 0, 100); if (!has(HOURS, o.hours)) o.hours = 'normal'; if (!(o.mark >= 1.2 && o.mark <= 3)) o.mark = 1.8; if (o.ad && !(has(ADS, o.ad.id) && o.ad.until > 0)) o.ad = null; if (!Array.isArray(o.reviews)) o.reviews = []; if (!Array.isArray(o.front.extras)) o.front.extras = []; if (o.front.win && !['left', 'mid', 'right'].includes(o.front.win)) delete o.front.win; if (o.front.side && !['left', 'wall'].includes(o.front.side)) delete o.front.side; const sh = {}; for (const [k, v] of Object.entries(o.shelf || {})) if (v > 0 && v <= 40) sh[k] = Math.floor(v); o.shelf = sh; if (o.opened) o.opened = Array.isArray(o.opened) ? [...new Set(o.opened.filter(x => typeof x === 'string'))].slice(0, 60) : []; return o; }
// which side of the building the front door is on: 1 right, -1 left
const sideOf = f => f?.side === 'left' ? -1 : 1;
const adOf = (s, p = s) => p.biz.ad && p.biz.ad.until >= s.day ? ADS[p.biz.ad.id][3] : 0;

// ---------- rivals ----------
const areaOf = id => String(id).split('~')[0], lotOf = id => { const k = String(id).split('~')[1]; return k == null ? 0 : +k; };
const FIRST = 'Nadia,Omari,Lucille,Bao,Teodoro,Priyanka,Wes,Imani,Gus,Marisol,Yusuf,Hattie,Dmitri,Soo-jin,Abebe,Carmela,Rafi,Winnie,Cleo,Ignacio,Thuy,Bernard,Zora,Kenji,Farida,Moses,Anneke,Rohan,Delia,Tariq,Beatriz,Kofi,Svetlana,Hamza,Lupe,Oscar,Mei,Arjun,Greta,Desmond,Noor,Paolo,Yetunde,Hank,Saoirse,Viktor,Leilani,Ezra,Pilar,Tomasz'.split(',');
const NOUN = { restaurant: 'Kitchen,Table,Supper Club', diner: 'Diner,Luncheonette', bar: 'Tavern,Taproom', cafe: 'Café,Coffee', bakery: 'Bakery,Bake House', truck: 'Truck,Wagon', noodle: 'Noodles,Noodle House', pizza: 'Pizza,Slice Shop', steak: 'Steaks,Chop House', seafood: 'Fish House,Crab Shack', juice: 'Juice,Greens', icecream: 'Scoops,Creamery', sweets: 'Sweets,Pie Shop', deli: 'Deli,Provisions', grocer: 'Market,Grocery', florist: 'Flowers,Blooms', books: 'Books,Pages', music: 'Records,Vinyl', clothes: 'Threads,Outfitters', toys: 'Toys,Playthings', bbq: 'Barbecue,Smokehouse', buffet: 'Buffet,Big Table', fine: 'at Nine,Dining Room', sushi: 'Sushi,Hand Rolls', taqueria: 'Taqueria,Tacos', donut: 'Doughnuts,Rings', tea: 'Tea House,Teas', brewery: 'Brewing,Brewhouse', catering: 'Catering,Events', butcher: 'Meats,Butcher', market: 'Supermarket,Food Hall', corner: 'Corner Store,Quick Stop', candy: 'Candy,Sweet Jar' };
// more ways to name a shop, so a big town does not repeat itself
const PLACEY = 'Lucky,Golden,Blue Door,Little,Two Rivers,Copper,Sunday,Old Town,Seven Star,Night Owl,Green Lantern,Red Stool,Paper Moon,Happy,Silver Spoon,Corner,Good Morning,Third Street,Honest,Magnolia'.split(',');
const shopName = (t, owner, r) => { const n = pick(NOUN[t].split(','), r), k = r(); return t === 'fine' && n[0] === 'a' ? `${owner} ${n}` : k < .62 ? `${owner}’s ${n}` : k < .9 ? `${pick(PLACEY, r)} ${n}` : `${owner} & ${pick(['Sons', 'Daughters', 'Friends', 'Co.'], r)} ${n}`; };
// Every town is eight blocks of eight lots. Each block has its own kind of crowd.
const PER = 8, HOODS = [
  ['Your block', 1, [], [], 'Home. Everyone here knows your sign.'],
  ['Market Row', 1.05, ['veggie', 'bready'], ['grocer', 'butcher', 'market', 'deli', 'bakery', 'florist', 'corner', 'candy', 'tea', 'clothes'], 'Shoppers with bags. They come in the morning and go home early.'],
  ['Station Square', 1.12, ['crispy', 'noodle'], ['truck', 'noodle', 'donut', 'cafe', 'taqueria', 'pizza', 'corner', 'juice', 'sushi', 'books'], 'Commuters in a hurry and travelers with suitcases.'],
  ['The Night Side', 1.08, ['smoky', 'spicy'], ['bar', 'brewery', 'bbq', 'steak', 'fine', 'music', 'seafood', 'buffet', 'sweets', 'icecream'], 'Quiet until seven. Then it is not.'],
  ['Maple Street', .72, ['brothy', 'sweet'], ['bakery', 'cafe', 'corner', 'deli', 'icecream', 'pizza'], 'Porches, bikes on lawns, and somebody always washing a car.'],
  ['Old Mill Yard', .8, ['meaty', 'tangy'], ['brewery', 'bbq', 'cafe', 'music', 'taqueria', 'truck'], 'Brick mills full of painters, brewers and people who say they are between things.'],
  ['The Hill', .74, ['rich', 'seafood'], ['fine', 'florist', 'tea', 'steak', 'bakery', 'books'], 'Big old houses and quiet money. They notice the napkins.'],
  ['The Towers', 1.15, ['veggie', 'crispy'], ['sushi', 'juice', 'cafe', 'fine', 'deli', 'steak'], 'Eleven floors of lunch at noon, and theater people at eight.'] ].map(([name, busy, wants, types, text]) => ({ name, busy, wants, types, text }));
// what stands on the newer streets. ~ is a business, - is an empty lot
const PLAN = { 4: 'cottage laundry row ~ duplex barber ~ -', 5: 'loft ~ bowling garage ~ loft - ~', 6: 'manor ~ cottage manor ~ manor - ~', 7: 'cinema ~ gym ~ hotel tower flats ~' }, planned = k => PLAN[blockOf(k)]?.split(' ')[k % PER];
const CALLED = { laundry: 'Suds and Such,Quarter Wash,The Spin Room,Bubble House', barber: 'Sharp’s,Three Chairs,Clip Joint,Good Side Barbers', garage: 'Level Four Parking,Park and Breathe,The Stack Garage', bowling: 'Gutterball Lanes,Thunder Alley,Pin Money Lanes', gym: 'Sweat Equity,The Iron Room,Second Wind Gym', cinema: 'The Lantern,The Majestic Eye,The Roxette,The Starling', hotel: 'The Pillow House,Hotel Marigold Row,The Late Arrival,The Blue Suitcase', tower: 'One Paper Plaza,The Stapler Building,Corner Office Tower', park: 'The little park,The bench and the tree,Elbow Park' };
const placeName = (h, r) => CALLED[h] ? pick(CALLED[h].split(','), r) : h === 'flats' ? `The ${pick(PLACEY, r)} Apartments` : h === 'loft' ? `${pick(FIRST, r)} and the artists upstairs` : `${pick(FIRST, r)} and family`;
const LOTS = PER * HOODS.length, blockOf = k => Math.floor(k / PER);
const hoodName = (s, area, b) => s.estate?.hoods?.[`${area}/${b}`]?.name || (b && CITY.hoods?.(s, area)?.[b - 1]) || (b ? HOODS[b].name : area === 'home' ? HOODS[0].name : 'Main Street');
const STYLES = { craft: ['Obsessed with quality', { q: 1.6, price: .8, ad: .7 }], cheap: ['Always the cheapest', { q: .7, price: 1.5, ad: .9 }], hype: ['Never stops advertising', { q: .8, price: .9, ad: 1.7 }], steady: ['Slow and steady', { q: 1.1, price: .9, ad: .8 }], copy: ['Copies whoever is winning', { q: 1, price: 1.1, ad: 1 }] };
const COLORS = ['#2d62b8', '#2f8a3e', '#c8a02a', '#1f9e8f', '#c43b5c', '#d9803a', '#5b4a8a', '#1aa6c4', '#a33a24', '#ef5da8'];
function newRival(s, area, k, r) {
  const T = s.towns?.[area], used = new Set((T?.lots || []).map(b => b.t)), free = Object.keys(TYPES).filter(t => !used.has(t)), H = HOODS[blockOf(k)].types, near = H.filter(t => !used.has(t)), t = pick(near.length && r() < .6 ? near : free.length && r() < .8 ? free : Object.keys(TYPES), r), lift = Math.min(16, (s.chapter || 0) * 4), owner = pick(FIRST, r);
  return { s: 'open', n: shopName(t, owner, r), o: owner, t, tr: [...TYPES[t].likes, pick(Object.keys(D.TRAITS), r)].slice(0, 2), q: Math.round(52 + lift + r() * 20), p: r2(.92 + r() * .2), r: Math.round(24 + lift + r() * 24), cash: Math.round(150 + r() * 250), st: pick(Object.keys(STYLES), r), col: pick(COLORS, r), lv: r() < .25 ? 1 : 0, ad: 0, g: 0, pr: 0, bad: 0, since: s.day };
}
function town(s, area) {
  s.towns ||= {}; let T = s.towns[area]; if (T && T.lots.length >= LOTS) return T;
  if (!T) { const r = rnd('town', s.seed, area); T = s.towns[area] = { lots: [{ s: 'you' }] }; for (let k = 1; k <= 5; k++) T.lots.push(newRival(s, area, k, r)); T.lots.push({ s: 'vacant', since: s.day }, { s: 'house', n: `${pick(FIRST, r)} and family` }); if (area !== 'home') T.lots[5] = { s: 'vacant', since: s.day }; }
  // the rest of town. A save from when a town was one block grows the rest here.
  const q = rnd('blocks', s.seed, area); for (let k = T.lots.length; k < LOTS; k++) { const j = k % PER, b = blockOf(k), h = planned(k); T.lots.push(h ? h === '~' ? newRival(s, area, k, q) : h === '-' ? { s: 'vacant', since: s.day } : { s: 'house', h, n: placeName(h, q) } : j === (b * 3 + 1) % PER ? { s: 'house', n: `${pick(FIRST, q)} and family` } : j === (b * 5 + 2) % PER ? { s: 'vacant', since: s.day } : newRival(s, area, k, q)); } return T;
}
// how much one passer-by likes a place tonight. The same sum is used for you and for every rival.
const appeal = (b, t, loves, rep = true) => (rep ? (b.r - 50) / 32 : 0) + (b.q - 70) / 28 + (1.05 - b.p) * 2.6 + b.ad * .7 + (b.fit || 0) + (b.tr.some(x => t.wants.includes(x)) ? .22 : 0) + (b.tr.some(x => loves.includes(x)) ? .25 : 0) + (t.hol?.types.includes(b.t) ? .35 : 0) + (b.t === 'truck' && ['rain', 'storm', 'snow'].includes(t.weather) ? -.5 : 0) + (b.t === 'icecream' ? (t.sid === 'su' ? .4 : t.sid === 'wi' ? -.35 : 0) : 0);
function mine(s, id) {
  const e = E(), p = e.at(s, id), menu = e.menuRecipes(p).map(m => [m, e.analyse(m, s.custom)]), n = menu.length || 1, sum = f => menu.reduce((a, x) => a + f(x), 0) / n;
  return { id, s: 'mine', t: p.biz.type, r: p.rep, q: menu.length ? sum(x => x[1].quality) : 40, p: menu.length ? sum(x => x[0].price / x[1].fair) * Math.sqrt(typeOf(s, p).price) : 1, ad: adOf(s, p), tr: [...new Set(menu.flatMap(x => x[1].traits))], fit: (p.biz.clean < 40 ? -.35 : p.biz.clean > 80 ? .08 : 0) + (p.biz.grade === 'A' ? .15 : p.biz.grade === 'C' ? -.4 : 0) + (p.crew.some(c => c.station === 'promoter') ? .3 : 0) + p.biz.size * .06, cap: 99 };
}
const ownIn = (s, area, b) => E().placeIds(s).filter(id => areaOf(id) === area && (b == null || blockOf(lotOf(id)) === b));
// a street with somebody good on it draws a bigger crowd for everyone
const pool = (s, area, t, b = 0) => HOODS[b].busy * (58 + ownIn(s, area, b).reduce((a, id) => a + E().at(s, id).rep, 0) * .2) * t.busy * WEATHER[t.weather][1] * (t.hol?.crowd || 1);
const capOf = b => b.cap || 12 + b.lv * 7;
// everybody's guests for tonight, sharing one crowd. Some people always eat at home.
function split(s, area, t = today(s), swap, blk = swap ? blockOf(swap.k) : 0) {
  const loves = [...E().spot(s, area).loves, ...HOODS[blk].wants], L = town(s, area).lots.slice(blk * PER, blk * PER + PER), list = [...ownIn(s, area, blk).map(id => mine(s, id)), ...L.map((b, j) => { const k = blk * PER + j; return { ...(swap?.k === k ? { ...b, ...swap.b } : b), k }; }).filter(b => b.s === 'open' || b.s === 'sale')];
  const w = list.map(b => Math.exp(clamp(appeal(b, t, loves), -4, 4))), all = w.reduce((a, b) => a + b, 1.1), P = pool(s, area, t, blk); list.forEach((b, i) => { b.share = w[i] / all; b.guests = Math.min(capOf(b), P * b.share); }); return list;
}
const books = (b, g) => g * (15.5 * b.p * TYPES[b.t].price - 4 - (b.q - 50) * .05) - (52 + b.lv * 26 + b.q * .35);
// how your own guest count moves with the day and the competition. 1 is an ordinary night against ordinary rivals.
function draw(s, day = s.day) {
  const t = today(s, day), ty = typeOf(s), area = areaOf(s.place), loves = E().spot(s, area).loves, me = mine(s, s.place), u = appeal(me, t, loves, false);
  const open = b => b.s === 'open' || b.s === 'sale', blk = blockOf(lotOf(s.place)), all = town(s, area).lots, foes = all.slice(blk * PER, blk * PER + PER).filter(open), far = all.filter((b, k) => blockOf(k) !== blk && open(b) && b.t === ty.id && appeal(b, t, loves, false) > u + .15).length, avg = foes.length ? foes.reduce((a, b) => a + appeal(b, t, loves, false), 0) / foes.length : -.4;
  const edge = clamp(Math.exp((u - avg) * .16), .78, 1.28) * (1 + (4 - foes.length) * .035) * (1 - Math.min(3, far) * .01) * (blk ? HOODS[blk].busy : 1);
  const sky = ty.id === 'truck' ? 1 + (WEATHER[t.weather][1] - 1) * 1.8 : WEATHER[t.weather][1], hol = !t.hol ? 1 : t.hol.types.includes(ty.id) ? Math.max(1.15, t.hol.crowd + .1) : t.hol.crowd;
  return { all: (day <= 2 ? 1 : t.busy * sky * hol * edge) * ty.cook * HOURS[s.biz.hours][1] * CITY.draw(s) * (globalThis.ESTATE?.crowd(s) || 1), edge, far, day: t.busy * sky * hol };
}
// One night for every rival in one area. Each looks one step ahead and picks the move that should earn it the most.
function rivalNight(s, area, r) {
  const T = town(s, area), t = today({ ...s, place: area }), news = [], lists = HOODS.map((_, b) => split(s, area, t, null, b)), leads = lists.map(l => [...l].sort((a, b) => b.share - a.share)), loves = E().spot(s, area).loves;
  T.lots.forEach((b, k) => {
    const blk = blockOf(k), list = lists[blk], tops = leads[blk], row = T.lots.slice(blk * PER, blk * PER + PER), home = blk === blockOf(areaOf(s.place) === area ? lotOf(s.place) : 0) ? 0 : -1;
    if (b.s === 'vacant') { if (s.land?.[`${area}~${k}`]) return; if (s.day - b.since > 6 && r() < (row.filter(x => x.s === 'open').length < 3 ? .5 : .22)) { T.lots[k] = newRival(s, area, k, r); news.push([`${T.lots[k].n} just opened${home ? ` in ${hoodName(s, area, blk)}` : ''}.`, 2 + home]); } return; }
    if (b.s !== 'open' && b.s !== 'sale') return;
    const me = list.find(x => x.k === k), g = me.guests, pr = books(b, g); b.g = Math.round(g); b.pr = r2(b.pr * .7 + pr * .3); b.cash = r2(b.cash + (pr > 0 ? pr * .55 : pr)); b.ad = b.ad > 0 && r() < .34 ? 0 : b.ad;
    b.r = r2(clamp(b.r + (clamp(b.q + (1.05 - b.p) * 45, 5, 96) - b.r) * .07, 2, 97)); b.q = r2(Math.max(38, b.q - .28)); b.bad = b.cash < 0 ? b.bad + 1 : Math.max(0, b.bad - 1);
    if (b.s === 'sale') { if (b.cash > 60) { b.s = 'open'; news.push([`${b.n} took down the For Sale sign.`, 1]); } else if (b.bad > 11) { T.lots[k] = { s: 'vacant', since: s.day, was: b.n }; news.push([`${b.n} closed for good. The lot is empty.`, 3]); return; } }
    else if (b.bad > 4) { b.s = 'sale'; news.push([`${b.o} put ${b.n} up for sale. Business has been thin.`, 3]); }
    if (r() > .42) return;
    const lean = STYLES[b.st][1], lead = tops.find(x => x.k !== k), test = (c, nights, cost) => { const n = split(s, area, t, { k, b: c }).find(x => x.k === k); return (books({ ...b, ...c }, n.guests) - pr) * nights - cost; }, moves = [];
    const add = (id, c, nights, cost, w, done) => { if (cost <= Math.max(0, b.cash) + 40) moves.push({ id, c, cost, v: test(c, nights, cost) * w, done }); };
    if (b.p > .78) add('cut', { p: r2(b.p - .05) }, 6, 0, lean.price, () => b.p < .95 && [`${b.n} cut its prices.`, 1]); if (b.p < 1.32) add('raise', { p: r2(b.p + .05) }, 6, 0, 1, () => b.p > 1.15 && [`${b.n} raised its prices. People noticed.`, 1]);
    const up = 5 * (1 - b.q / 118); add('quality', { q: r2(b.q + up), r: b.r + up * .8 }, 9, 26 + b.q * .35, lean.q, () => { b.r = r2(b.r - up * .8); return b.q > 78 && [`${b.o} has been testing new dishes at ${b.n}.`, 1]; });
    if (!b.ad) add('ad', { ad: .7 }, 3, 28, lean.ad, () => r() < .4 && [`${b.n} has flyers on every pole.`, 1]);
    const want = b.st === 'copy' && lead ? lead.tr[0]   : pick([...loves, ...t.wants], r); if (want && !b.tr.includes(want)) add('menu', { tr: [b.tr[0], want] }, 8, 30, b.st === 'copy' ? 1.8 : 1, () => [`${b.n} started serving ${D.TRAITS[want][0].replace(/^something /, 'food that is ').replace('food that is with', 'food with').replace('food that is off', 'food off').replace('food that is from', 'food from').replace('food that is simmered', 'food simmered')}.`, 2]);
    if (b.lv < 2 && g > capOf(b) * .92) add('grow', { lv: b.lv + 1 }, 30, 420, 1, () => [`${b.n} is building an extension.`, 2]);
    const best = moves.sort((a, c) => c.v - a.v)[0]; if (best && best.v > 4) { Object.assign(b, best.c); b.cash = r2(b.cash - best.cost); const n = best.done?.(); if (n) news.push(best.id === 'menu' ? [...n, best.c.tr[1], b.n] : n); }
  });
  // several places following the same fashion is one piece of news
  const told = []; for (const n of news) { const same = n[2] && told.find(t => t[2] === n[2]); if (same) same[4] = (same[4] || 1) + 1; else told.push([...n]); }
  return told.sort((a, b) => b[1] - a[1]).slice(0, 3).map(n => n[4] ? n[0].replace(`${n[3]} started`, `${n[3]} and ${n[4] - 1 > 1 ? `${n[4] - 1} other places` : 'one other place'} started`) : n[0]);
}
const worth = (s, area, k) => { const b = town(s, area).lots[k]; if (!b || !['open', 'sale'].includes(b.s)) return 0; return Math.round((420 + b.r * 9 + Math.max(0, b.pr) * 16 + b.lv * 260 + (s.chapter || 0) * 120) * (E().spot(s, area).price || 1) * (b.s === 'sale' ? .62 : 1) / 10) * 10; };
const lotRent = 450;
// Growing takes more than one lucky week. The bank looks at your name and your last seven nights.
const NEED = { size: [0, 32, 48, 60, 72], lease: 40, buyout: 45 };
function bank(s, need) { const rep = Math.max(s.rep, ...Object.values(s.away || {}).map(p => p.rep)), last = (s.history || []).filter(h => h.avg > 0).slice(-7), avg = last.reduce((a, h) => a + h.avg, 0) / (last.length || 1); return rep < need ? `The bank wants to see ${need} reputation first. You are at ${Math.floor(rep)}.` : last.length > 2 && avg < 60 ? 'The bank read your reviews. Send guests home happier for a few nights first.' : ''; }
function buyOut(s, area, k) {
  const b = town(s, area).lots[k], cost = worth(s, area, k); if (!cost || s.cash < cost || bank(s, NEED.buyout)) return null; const r = rnd('buy', s.seed, s.day, k), id = `${area}~${k}`, e = E();
  s.cash = r2(s.cash - cost); s.opened = r2((s.opened || 0) + cost); const c = e.makeCandidates(s, r)[0]; c.skill = Math.round(clamp(b.q, 55, 88)); c.wage = Math.round(8 + (c.skill - 50) * .22); c.station = 'manager'; c.name = b.o;
  s.away[id] = { ...e.freshPlace(s, id, b.t), rep: Math.round(b.r * .85), crew: [c] }; s.away[id].room.sign = b.col; s.away[id].biz.size = b.lv; town(s, area).lots[k] = { s: 'mine', n: b.n, t: b.t, col: b.col }; (s.bought ||= []).push(b.n); return { id, name: b.n, cost, boss: c.name };
}
const leaseCost = (s, area, k) => s.land?.[`${area}~${k}`] ? 0 : lotRent;
function lease(s, area, k, name) { const b = town(s, area).lots[k], fee = leaseCost(s, area, k); if (b?.s !== 'vacant' || s.cash < fee || bank(s, NEED.lease) || !ownIn(s, area).length) return null; const id = `${area}~${k}`; s.cash = r2(s.cash - fee); s.away[id] = { ...E().freshPlace(s, id), rep: 16 }; town(s, area).lots[k] = { s: 'mine', n: name || `${s.name} No. ${E().placeIds(s).length}`, t: 'restaurant', col: s.room.sign }; return id; }

// ---------- customers ----------
// budget: the most they will pay against a fair price. sense: how hard a high price hits. party: how many come in together
const WHO = {}; `student|Student|1.12|1|.7|1.4|1|noodle bready|Is there anything under what I have in this pocket?
worker|Office worker|1.4|.75|1.1|.9|1|bready veggie|I have twenty minutes. Eighteen now.
family|Family|1.22|.9|1|1.2|3|crispy sweet|Table for all of us, please. One of us is under the table.
couple|Couple on a date|1.5|1.25|1.3|.7|2|rich sweet|Somewhere quiet, if you have it.
friends|Group of friends|1.35|1.1|1|1|3|crispy spicy|We could not agree on anything, so we agreed on you.
foodie|Food blogger|1.6|1.15|1.1|.5|1|tangy smoky|I read about you. I am here to check.
elder|Retired neighbor|1.25|1.4|.9|1.2|1|brothy veggie|No rush. I have been waiting since 1962.
builder|Builder|1.35|.8|1.1|1|2|meaty rich|We have been on a roof since six.
tourist|Tourist|1.65|1.1|1.2|.6|2|seafood smoky|We are not from here. What should we have?
athlete|Runner|1.4|.95|1|.9|1|meaty veggie|I just ran nine miles. Please hurry, kindly.
night|Night-shift worker|1.3|1|1.25|1|1|spicy brothy|This is my breakfast.
critic|Restaurant critic|1.7|1.1|1|.4|1|rich tangy|Table for one. Do not mind the notebook.
courier|Delivery driver|9|.95|.4|0|2|crispy|Pickup. I am double-parked.
nurse|Nurse|1.4|.9|1.15|.8|1|brothy veggie|I have been on my feet for thirteen hours.
teacher|Teacher|1.3|1.15|1|1.1|1|bready sweet|Thirty children today. Thirty. I would like one quiet plate.
musician|Band after a gig|1.3|1.2|1.1|1|3|spicy crispy|The van is unloaded. Now feed us.
artist|Artist|1.35|1.2|.95|1|1|tangy veggie|I made something today. Do not ask me what it is yet.
farmer|Farmer in town for the day|1.35|1.25|1.05|1|1|meaty bready|I grew some of what you are cooking. Show me.
trucker|Trucker|1.4|.95|1.15|.9|1|meaty smoky|Eleven hours on the road. Point me at the big plate.
cook|Cook on a night off|1.45|1.2|1.4|.6|1|smoky allium|I cook for a living. Tonight I sit.
fire|Fire crew|1.4|.8|1.15|.9|3|meaty spicy|If the bell goes, box it up.
team|Youth team and coach|1.25|.9|1|1.1|3|crispy bready|We lost by nine. They do not mind at all.
grand|Grandparent and grandchild|1.35|1.25|1.1|1|2|sweet brothy|This one has never tried anything. Tonight we try something.
parent|Parent with a little one|1.3|.8|1.1|1|2|crispy sweet|We have about twenty minutes before a nap or a disaster.
newcomer|New in the country|1.3|1.2|1.1|1.1|1|brothy spicy|My first month here. Everything on this menu is new to me.`.split('\n').forEach(l => { const [id, name, budget, patience, tip, sense, party, likes, line] = l.split('|'); WHO[id] = { id, name, budget: +budget, patience: +patience, tip: +tip, sense: +sense, party: +party, likes: likes.split(' '), line }; });
const LOCALS = 'Amara,Bea,Cyrus,Dalia,Emeka,Fern,Gideon,Hiro,Ines,Jamal,Kaia,Lenny,Mireille,Nico,Oona,Pascal,Quinn,Reza,Salma,Tobias,Uma,Vic,Wanda,Xiomara,Yara,Zeke,Alma,Boris,Chidi,Dot,Esther,Fitz,Graciela,Hollis,Ivy,Jules,Khadija,Lars,Minh,Nell'.split(',');
// everybody who has lived on these blocks. Games from before the neighborhood grew keep the neighbors they had.
const OLDER = Object.keys(WHO).slice(0, 13), NAMES = [...new Set([...LOCALS, ...PEOPLE.IDS.flatMap((id, k) => { const f = PEOPLE.FROM[id]; return [f.f[(k + 1) % f.f.length], f.m[(k + 2) % f.m.length]]; })])];
const local = (s, area, k) => { const r = rnd('local', s.seed, area, k); return { k, name: s.folk ? NAMES[(k + hash(area)) % NAMES.length] : LOCALS[(k + hash(area)) % LOCALS.length], who: pick((s.folk ? Object.keys(WHO) : OLDER).filter(w => !['critic', 'tourist', 'courier'].includes(w)), r), trait: pick(Object.keys(D.TRAITS), r), seed: Math.floor(r() * 1e6) }; };
const memory = (s, k, area = areaOf(s.place)) => ((s.mem ||= {})[area] ||= {})[k];
// Who walks in tonight. n is the number of plates; parties share it, so a full room is fewer, bigger orders.
function crowd(s, n, r) {
  const L = LIFE, pull = L.pull(s), riders = s.day > 1 ? Math.min(L.couriers(s), n - 1) : 0; n -= riders;
  const t = today(s), area = areaOf(s.place), out = [], seen = new Set(), ty = typeOf(s); let left = n;
  while (left > 0) {
    let who, loc = null;
    if (s.day > 1 && r() < .55) { for (let a = 0; a < 6 && !loc; a++) { const k = Math.floor(r() * LOCALS.length), m = memory(s, k), love = m ? m[1] : 50; if (!seen.has(k) && r() < clamp(love / 70, .08, 1) * L.outTonight(s, area, k, t)) { loc = local(s, area, k); seen.add(k); } } }
    const asked = globalThis.SAGA?.guest(s, r); if (asked) { who = asked; loc = null; } else if (loc) who = loc.who; else { const w = r(); who = s.day === 1 ? ['worker', 'elder', 'night'][out.length % 3] : s.day > 6 && w < .025 && !out.some(g => g.who === 'critic') ? 'critic' : t.hol?.id === 'valentine' && w < .6 ? 'couple' : (t.busy > 1.1 && w < .4) ? pick(['family', 'friends', 'couple', 'tourist'], r) : pull?.[5] && w < .5 ? pull[5] : pick(Object.keys(WHO).filter(x => x !== 'critic' && x !== 'courier'), r); }
    const pal = loc && left > 1 && WHO[who].party < 2 ? globalThis.BONDS?.brings(s, area, loc.k, seen, r) : null; if (pal) seen.add(pal.k); const max = WHO[who].party, party = s.day === 1 ? 1 : pal ? 2 : clamp(max < 2 ? 1 : 2 + Math.floor(r() * (max - .01)), 1, Math.min(4, left)); left -= party;
    const m = loc && memory(s, loc.k); out.push({ who, party, area, local: loc, visits: m ? m[0] : 0, love: m ? m[1] : 50, seed: loc ? loc.seed : Math.floor(r() * 1e6), likes: [...(loc ? [loc.trait] : []), ...(pull?.[4] || []), ...WHO[who].likes, ...ty.likes], last: L.recall(m), ...(pal ? { with: pal } : {}) });
  }
  const vip = L.planOf(s)?.id === 'chef' && L.kindOf(s) === 'chef' && [...out].reverse().find(g => g.who !== 'student'); if (vip) vip.chef = true;
  for (let k = riders; k > 0;) { const party = k > 1 && r() < .5 ? 2 : 1; k -= party; out.splice(1 + Math.floor(r() * out.length), 0, { who: 'courier', party, local: null, visits: 0, love: 50, seed: Math.floor(r() * 1e6), likes: [...ty.likes], last: null }); }
  return out;
}
const remember = (s, g, sat, more) => { if (!g.local) return null; if (g.with) remember(s, { local: g.with, last: null }, sat, more); const area = areaOf(s.place), M = (s.mem ||= {})[area] ||= {}, m = M[g.local.k] || [0, 50]; m[0]++; m[1] = Math.round(clamp(m[1] + (sat - 55) / 2.2 + (g.last?.sat < 45 && sat >= 75 ? 8 : 0), 0, 100)); M[g.local.k] = LIFE.keepMemory(s, m, sat, more); return m; };
const fans = (s, area = areaOf(s.place)) => Object.values(s.mem?.[area] || {}).filter(m => m[1] >= 70).length;
const STARS = sat => sat >= 88 ? 5 : sat >= 72 ? 4 : sat >= 55 ? 3 : sat >= 35 ? 2 : 1;
const REVIEW = { 5: ['Went for the {d}. Now I dream about the {d}.', 'The {d} is why I live in this neighborhood.', 'Best {d} in the city. I will not be taking questions.'], 4: ['Really good {d}. I will be back.', 'Solid {d}, kind people, warm room.', 'Came for a quick bite, stayed for the {d}.'], 3: ['The {d} was fine. Not a story, just fine.', 'Decent {d}. I have had better, I have had worse.', 'Good in places. The {d} needs some love.'], 2: ['The {d} let me down. {w}', 'Not my night. {w}', 'Hoped for more from the {d}. {w}'], 1: ['I left hungry and a bit sad. {w}', 'Would not send a friend for the {d}. {w}', 'No. {w}'] };
function review(s, log, r) { const ok = log.filter(g => !g.lost && g.dish); for (const g of ok.sort(() => r() - .5).slice(0, 2)) { const n = STARS(g.sat); s.biz.reviews.unshift({ n, by: g.name || WHO[g.who || 'worker'].name, day: s.day, t: pick(REVIEW[n], r).replaceAll('{d}', g.dish).replace('{w}', g.why?.[0]?.[1] || '').trim() }); } s.biz.reviews = s.biz.reviews.slice(0, 14); }
const stars = p => { const v = p.biz.reviews; return v.length ? Math.round(v.reduce((a, b) => a + b.n, 0) / v.length * 10) / 10 : 0; };

// ---------- shelves ----------
const goodOf = (s, id) => has(D.GOODS, id) ? D.GOODS[id] : s.goods && has(s.goods, id) ? s.goods[id] : (i => i ? { id, name: i.name, cost: i.price, color: i.color, model: i.model, group: 'food', best: i.season ? [i.season] : [], ing: i } : null)(E().ing(id, s.custom));
const slots = (s, p = s) => 3 + p.biz.size * 3 + (typeOf(s, p).shelf >= 1 ? 5 : 0);
// what is already on the shelves the first time you open a place that lives off them, so it can pay its rent from the first night
const OPENING = { butcher: 'pork beef lamb sausage bacon porkribs', market: 'gcoffeebeans gjarofhousesauce gteatin gboxofcookies apple', corner: 'gbagofcandy gcoldsoda gboxofcookies gphonecharger gnewspaper', candy: 'gbagofcandy gboxofcookies gboxofchocolates gtrailmix', grocer: 'gcoffeebeans ghoneyjar gjarofhousesauce gteatin apple tomato', florist: 'gfreshflowers ghouseplant ggreetingcards gscentedcandle', books: 'gpaperback gmysterynovel gcookbook gcomicbook', music: 'gvinylrecord gcassettetape gposterprint gharmonica', clothes: 'gballcap gbandana gbuckethat gwinterscarf', toys: 'gjigsawpuzzle gyoyo gwoodenblocks gplushbear' };
// cheap goods need more people through the door than records and books do, or the rent never gets paid
const LIFT = { butcher: 2.4, corner: 2.4, grocer: 1.9, candy: 1.9, florist: 2, market: 1.7, toys: 1.3, clothes: 1.2, music: 1.1, books: 1 };
const shelfy = (s, p = s) => typeOf(s, p).shelf >= 1.6;
// once for each kind of place, and only onto bare shelves
function openStock(s, p = s) { const ty = typeOf(s, p), b = p.biz; if (!shelfy(s, p) || Object.keys(b.shelf).length || (b.opened ||= []).includes(ty.id)) return 0; const L = (OPENING[ty.id]?.split(' ') || Object.values(D.GOODS).filter(g => g.group === ty.goods && g.cost <= 8).slice(0, 4).map(g => g.id)).filter(id => goodOf(s, id)).slice(0, slots(s, p)); for (const id of L) b.shelf[id] = 8; b.opened.push(ty.id); return L.length; }
function shelfNight(s, p, r) {
  const t = today(s), ty = typeOf(s, p), marks = [t.sid, t.hol?.id, ...(ahead(s, 3).map(h => h.id)), ['rain', 'storm'].includes(t.weather) ? 'rain' : ''], clerk = p.crew.find(c => c.station === 'clerk');
  const list = Object.entries(p.biz.shelf).map(([id, par]) => ({ g: goodOf(s, id), par })).filter(x => x.g), out = { sold: 0, sales: 0, cost: 0, top: '' }; if (!list.length) return out;
  const win = LIFE.windowOf(s, p), shoppers = (win ? 1.12 : 1) * ty.shelf * (shelfy(s, p) ? LIFT[ty.id] || 1.6 : 1) * (3.4 + p.rep / 9) * t.busy * HOURS[p.biz.hours][1] * (clerk ? 1.2 + (clerk.skill - 60) / 200 : 1), pull = list.map(x => (x.g.best.some(b => marks.includes(b)) ? 1.9 : 1) * (x.g.group === ty.goods ? 1.35 : 1) * (ty.id === 'grocer' && x.g.ing ? 1.3 : 1) * (win && x.g.group === win ? 2 : 1)), all = pull.reduce((a, b) => a + b, 2.5), will = Math.exp((1.8 - p.biz.mark) * 1.7);
  let best = 0; list.forEach((x, k) => { const want = shoppers * 1.5 * pull[k] / all * will * 9 / (x.g.cost + 6), n = Math.min(x.par, Math.floor(want + r())); if (n > 0) { out.sold += n; out.sales += n * x.g.cost * p.biz.mark; out.cost += n * x.g.cost; if (n > best) { best = n; out.top = x.g.name; } } }); out.sales = r2(out.sales); out.cost = r2(out.cost); return out;
}
function setPar(s, id, n) { const g = goodOf(s, id), now = s.biz.shelf[id] || 0; if (!g) return false; n = clamp(n, 0, 20); if (n > now) { if (!now && Object.keys(s.biz.shelf).length >= slots(s)) return 'full'; const c = r2((n - now) * g.cost); if (s.cash < c) return 'cash'; s.cash = r2(s.cash - c); s.bills = r2((s.bills || 0) + c); } else { const c = r2((now - n) * g.cost * .7); s.cash = r2(s.cash + c); s.bills = r2((s.bills || 0) - c); } if (n) s.biz.shelf[id] = n; else delete s.biz.shelf[id]; return true; }
function makeGood(s, { name, cost, color, model, group }) { const id = 'm' + hash(name + s.day + Object.keys(s.goods ||= {}).length).toString(36); s.goods[id] = { id, name: E().text(name, 28) || 'Mystery product', cost: clamp(Math.round(+cost * 2) / 2 || 3, .5, 40), color: /^#[0-9a-f]{6}$/i.test(color) ? color : '#ef5da8', model: String(model || 'box').replace(/[^a-z]/g, ''), group: has(D.GROUPS, group) ? group : 'gift', best: [], own: true }; return id; }

// ---------- crew ----------
Object.assign(D.PERSONAS, {
  steady: ['Old hand', 'Seen every kind of Saturday.', { skill: 4, speed: 1.1 }], showoff: ['Show-off', 'Brilliant with an audience, sulks without one.', { skill: 6, speed: .9, tips: 1.08, mood: -1 }], sunny: ['Sunny', 'Keeps everybody going at the end of a long night.', { skill: -6, speed: 1, lift: 2 }],
  neat: ['Neat freak', 'Wipes the counter while you are still using it.', { skill: 0, speed: 1.1, clean: 6 }], hustler: ['Hustler', 'Wants your job one day. Learns like it.', { skill: -5, speed: .8, learn: 1.6, greed: 1 }], quiet: ['Quiet one', 'Four words a night. All of them useful.', { skill: 5, speed: 1, mood: 1 }] });
D.ROLES = { server: 'Serving', cleaner: 'Cleaning', clerk: 'Shelves', promoter: 'Promoting', manager: 'Manager', rest: 'Night off' };
const ROLE_TEXT = { server: 'Guests wait longer and tip better.', cleaner: 'Keeps the place spotless.', clerk: 'Sells more off the shelves.', promoter: 'Brings people in from the street.', manager: 'Runs this place when you are not here.', rest: 'Paid night off. Morale recovers.' };
const QUIRKS = { early: ['“I am always twenty minutes early. My mother drove a school bus.”', 'Never late', { mood: 1 }], late: ['“Traffic, mostly. And my alarm. And my other alarm.”', 'Often late', { skill: -4 }], palate: ['“I can taste when a pan was washed badly.”', 'Great palate', { skill: 6 }], loyal: ['“My last job was eleven years. They closed. I turned off the lights.”', 'Loyal', { loyal: 1 }], restless: ['“I like to try new places. This would be my sixth since spring.”', 'Restless', { loyal: -1 }], tidy: ['“I alphabetized my roommate’s spices. They moved out.”', 'Very tidy', { clean: 4 }], charm: ['“People tell me things. I do not know why. It is a lot, honestly.”', 'Guests love them', { tips: 1.06 }], tough: ['“I worked a county fair in August. This is air conditioned.”', 'Does not tire', { mood: 2 }] };
const quirk = c => has(QUIRKS, c.quirk) ? QUIRKS[c.quirk][2] : {}, mood = c => c.mood ?? 65, fairWage = c => Math.round(8 + (c.skill - 50) * .22);
const hand = c => clamp(c.skill + (mood(c) - 60) * .12 + (quirk(c).skill || 0), 15, 99);
function crewNight(s, p, ctx, r) {
  const out = [], lift = p.crew.reduce((a, c) => a + (D.PERSONAS[c.persona][2].lift || 0), 0);
  for (const c of [...p.crew]) {
    const x = D.PERSONAS[c.persona][2], q = quirk(c), rest = c.station === 'rest'; let m = mood(c) + clamp((c.wage - fairWage(c) - (x.greed || 0)) * 1.1, -5, 4) + (rest ? 14 : -1) + (rest ? 0 : p.biz.hours === 'long' ? -2.6 : p.biz.hours === 'short' ? 2 : 0) + (ctx.sat > 78 ? 1.6 : ctx.sat < 45 ? -2.5 : 0) + (x.mood || 0) * .7 + (q.mood || 0) * .7 + lift * .6 + (p.owned.includes('breakroom') ? .8 : 0) + LIFE.team(p, c) * .16 + (c.won ? 1.2 : 0); m += (65 - m) * .04; c.mood = Math.round(clamp(m, 0, 100) * 10) / 10;
    if (c.mood < 22 && !c.won && r() < .3 - (q.loyal || 0) * .15) { p.crew.splice(p.crew.indexOf(c), 1); out.push(`${c.name} quit ${ctx.name}. Low pay, long nights or no rest will do that.`); }
  }
  return out;
}
// a rival tries to take your best person. Answer it, or they decide for themselves.
function poach(s, r) { if (s.offer || s.day < 9 || r() > .07) return null; const foes = town(s, areaOf(s.place)).lots.filter(b => b.s === 'open' && b.cash > 80), c = [...s.crew].sort((a, b) => b.skill - a.skill)[0]; if (!foes.length || !c || c.skill < 72 || quirk(c).loyal > 0 || c.won) return null; const b = pick(foes, r); s.offer = { name: c.name, seed: c.seed, by: b.n, wage: c.wage + 3 + Math.floor(r() * 4), day: s.day }; return s.offer; }
function answer(s, match) { const o = s.offer; s.offer = null; const c = o && s.crew.find(c => c.seed === o.seed && c.name === o.name); if (!c) return null; if (match) { c.wage = o.wage; c.mood = Math.min(100, mood(c) + 18); return 'stay'; } if (mood(c) >= 74) return 'loyal'; s.crew.splice(s.crew.indexOf(c), 1); return 'left'; }
function inspect(s, p, name) { const b = p.biz, g = b.clean >= 68 ? 'A' : b.clean >= 42 ? 'B' : 'C'; b.grade = g; return { g, fine: g === 'C' ? 35 : 0, text: g === 'A' ? `The inspector gave ${name} an A. It goes in the window.` : g === 'B' ? `The inspector gave ${name} a B. A cleaner floor would make it an A.` : `The inspector gave ${name} a C and a $35 fine. It needs a proper clean.` }; }

// ---------- franchising ----------
const FEES = [1500, 3000, 5000], ROYAL = [.04, .06, .08], HELP = [['Manual only', 0], ['Training visits', 6], ['Full support team', 13]];
const brand = s => { const e = E(), all = e.placeIds(s).map(id => e.at(s, id)), best = s.recipes.map(r => e.analyse(r, s.custom).quality).sort((a, b) => b - a).slice(0, 4); return Math.round(all.reduce((a, p) => a + p.rep, 0) / all.length * .7 + best.reduce((a, b) => a + b, 0) / Math.max(1, best.length) * .3); };
const startFranchise = s => s.chapter >= 4 && !s.fr ? !!(s.fr = { fee: 1, roy: 1, help: 1, units: [], apps: [], signed: 0, lost: 0 }) : false;
function franchiseNight(s, r) {
  const f = s.fr, out = { royalty: 0, support: 0, news: [], units: 0 }; if (!f) return out; const B = brand(s), t = today(s), sell = t.busy * (t.hol?.crowd || 1);
  for (const u of [...f.units]) { u.age++; u.h = r2(clamp(u.h + (u.k - 62) / 14 + (B - 62) / 14 + [-1.6, .5, 1.7][f.help] + [.6, 0, -1.1][f.roy] + r() * 6 - 3, 0, 100)); out.royalty += 420 * (.45 + u.h / 90) * sell * ROYAL[f.roy]; out.support += HELP[f.help][1]; if (u.h < 8) { f.units.splice(f.units.indexOf(u), 1); f.lost++; out.news.push(`Your franchise in ${u.c} closed.`); for (const id of E().placeIds(s)) { const p = id === s.place ? s : s.away[id]; p.rep = Math.max(0, p.rep - .6); } } }
  out.units = f.units.length; out.royalty = r2(out.royalty); out.support = r2(out.support); f.apps = f.apps.filter(a => a.until > s.day); const odds = clamp((B - 45) / 45, .05, 1) * [1.15, .85, .5][f.fee] * [1.15, 1, .75][f.roy]; for (let k = 0; k < 2; k++) if (f.apps.length < 4 && f.units.length < 80 && r() < odds) f.apps.push({ n: pick(LOCALS, r), c: pick(TOWNS, r), k: Math.round(45 + r() * 50), until: s.day + 5, id: Math.floor(r() * 1e9) }); return out;
}
const TOWNS = 'Omaha,Tulsa,Boise,Tampa,Fresno,Buffalo,Savannah,Tucson,Spokane,El Paso,Dayton,Mobile,Reno,Des Moines,Knoxville,Albany,Madison,Shreveport,Anchorage,Honolulu,Providence,Raleigh,Akron,Lubbock,Eugene,Flint,Baton Rouge,Toledo,Norfolk,Laredo'.split(',');
function sign(s, id, yes) { const f = s.fr, a = f?.apps.find(a => a.id === id); if (!a) return null; f.apps.splice(f.apps.indexOf(a), 1); if (yes) { f.units.push({ n: a.n, c: a.c, k: a.k, h: 55, age: 0 }); f.signed++; s.cash = r2(s.cash + FEES[f.fee]); } return a; }

globalThis.TOWN = { sideOf, openStock, shelfy, OPENING, newRival, placeName, leaseCost, SEASONS, HOLIDAYS, WEATHER, WEEK, TYPES, PACE, FOCUS, SIZES, HOURS, ADS, STYLES, WHO, QUIRKS, ROLE_TEXT, FEES, ROYAL, HELP, lotRent, SOURCES, sells, openNow, event, hitBy, NEED, bank, YEAR: LEN * 4, today, ahead, priceOf, typeOf, makeType, newBiz, fixBiz, adOf, areaOf, lotOf, town, HOODS, PER, LOTS, blockOf, hoodName, newRival, split, draw, rivalNight, worth, buyOut, lease, ownIn, crowd, remember, memory, fans, review, stars, goodOf, local, HEADS: LOCALS.length, slots, shelfNight, setPar, makeGood, hand, mood, fairWage, crewNight, poach, answer, inspect, brand, startFranchise, franchiseNight, sign, hash, rnd };
})();
