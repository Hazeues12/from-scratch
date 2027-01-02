// All game content. Tastes are seven digits 0-5: salt sweet sour bitter umami heat fat.
// Methods: R raw, G grill, P pan-fry, D deep-fry, S simmer, T steam, B bake. Capital = ideal, small = fine.
(() => {
const rows = `
chicken|Chicken|meat|1.6|slab|#d99a5b|1000201|GPDSB|1|
beef|Beef|meat|2.2|slab|#8a4530|1000402|GPSb|1|
pork|Pork|meat|1.8|slab|#c9835c|1100302|GPSBd|1|
lamb|Lamb|meat|2.6|slab|#94503a|1001403|GSBp|1|
goat|Goat|meat|2.4|slab|#7f4632|1001402|SGb|1|
bacon|Bacon|meat|1.2|strip|#b5483a|4100403|PGb|0|
sausage|Sausage|meat|1.4|strip|#a4462f|3000313|GPsb|1|
duck|Duck|meat|3.0|slab|#8f4a2c|1100404|BPGs|1|
tofu|Tofu|legume|0.8|dice|#f4ead0|0000201|PDSgt|1|
shrimp|Shrimp|sea|2.2|ring|#f58a6b|2100300|GPSDT|0|
salmon|Salmon|sea|2.8|slab|#f4845f|1000303|RGPBt|1|
whitefish|White fish|sea|2.0|slab|#f3e3cf|1000200|PDTGBsr|1|
crab|Crab|sea|3.0|strip|#e8613f|2100300|STbr|0|
squid|Squid|sea|1.9|ring|#efd6d4|1000300|GDPs|1|
driedfish|Dried fish|sea|0.9|strip|#a9855a|4001500|Sp|0|
egg|Egg|egg|0.5|egg|#ffc933|1000202|PSBt|0|
mozzarella|Mozzarella|dairy|1.1|round|#fdf6e3|1000203|BRgp|0|
cheddar|Cheddar|dairy|0.9|dice|#f7a823|3000303|BRgps|0|
parmesan|Parmesan|dairy|1.0|crumb|#f3d98b|4000502|RBs|0|
feta|Feta|dairy|1.0|crumb|#fbfaf3|4010202|RBg|0|
paneer|Paneer|dairy|1.0|dice|#fbedcb|1000103|PSGr|1|
butter|Butter|dairy|0.4|sauce|#ffdf6b|1000104|PSBr|0|
cream|Cream|dairy|0.6|sauce|#fdf3dd|0100004|SRb|0|
yogurt|Yogurt|dairy|0.5|sauce|#fffaf0|0030002|Rs|0|
rice|Rice|starch|0.4|grain|#fbf6e6|0100000|STp|0|
noodles|Wheat noodles|starch|0.5|noodle|#f3cf7a|1100000|SPd|0|
ricenoodles|Rice noodles|starch|0.5|noodle|#f7f0df|0100000|SPt|0|
pasta|Pasta|starch|0.5|noodle|#f2c65a|1100000|Sbp|0|
bread|Bread|starch|0.5|round|#d99a4e|1100000|BGRp|0|
dough|Flatbread dough|starch|0.4|round|#e8bf7f|1100000|BGPd|0|
tortilla|Corn tortilla|starch|0.4|round|#efc764|1100000|GPDb|0|
potato|Potato|starch|0.4|dice|#e9c46a|0100000|DBSPg|1|
plantain|Plantain|starch|0.5|round|#e6a532|0300000|DPgbs|1|
cassava|Cassava|starch|0.5|dice|#f2e6c9|0100000|DSb|1|
cornmeal|Cornmeal|starch|0.3|grain|#f6c945|0100000|SBDp|0|
injera|Injera|starch|0.6|round|#a98463|0020000|GPRb|0|
dumplingwrap|Dumpling wrapper|starch|0.4|round|#f7ead0|1000000|TPDS|0|
blackbeans|Black beans|legume|0.4|grain|#3a2530|1100200|Sp|0|
lentils|Lentils|legume|0.4|grain|#c4682d|1100200|S|0|
chickpeas|Chickpeas|legume|0.4|grain|#e0b568|1100200|SDbpr|0|
blackeyed|Black-eyed peas|legume|0.4|grain|#e7d3ad|1100200|Sd|0|
onion|Onion|veg|0.3|ring|#e9c7dd|0210110|PSGrdb|1|allium
garlic|Garlic|veg|0.2|crumb|#fbf3df|0100210|PSBgr|1|allium
scallion|Scallion|veg|0.2|leaf|#58a942|0100110|RGps|1|allium
tomato|Tomato|veg|0.4|round|#e5402f|0220200|RSGBp|1|
bellpepper|Bell pepper|veg|0.4|strip|#e2452e|0200000|GPRsb|1|
chili|Fresh chili|veg|0.2|strip|#d61f26|0100050|RPSg|1|hot
cabbage|Cabbage|veg|0.3|leaf|#b9d57a|0101000|RPSt|1|
collards|Collard greens|veg|0.4|leaf|#2f6b34|0002100|Sp|1|
spinach|Spinach|veg|0.4|leaf|#3f8a3c|0001100|PSr|0|
okra|Okra|veg|0.4|round|#6ea33f|0101000|SDPg|1|
eggplant|Eggplant|veg|0.5|round|#6b3a78|0001101|GPBDs|1|
mushroom|Mushroom|veg|0.6|round|#b08a66|0000400|PGSbr|1|
carrot|Carrot|veg|0.3|dice|#f0812b|0200000|SRBpt|1|
cucumber|Cucumber|veg|0.3|round|#8fcf6b|0110000|R|1|
lettuce|Lettuce|veg|0.3|leaf|#8ccf4d|0001000|Rg|1|
corn|Corn|veg|0.4|grain|#ffd23f|0300000|GSpb|0|
avocado|Avocado|veg|0.9|round|#a9c95a|0000003|Rg|1|
bokchoy|Bok choy|veg|0.4|leaf|#7dbb55|0001100|PTsg|1|
beansprouts|Bean sprouts|veg|0.3|noodle|#f3eed8|0100000|RPs|0|
beet|Beet|veg|0.3|dice|#9b1b4d|0301000|SBr|1|
kimchi|Kimchi|veg|0.7|leaf|#e0532c|3030330|RPS|0|hot allium
pickles|Pickles|veg|0.3|round|#9cb83a|3140000|R|0|
olives|Olives|veg|0.6|ring|#5a5f2b|4012102|Rb|0|
seaweed|Seaweed|veg|0.4|leaf|#24523f|3000400|RS|0|
cilantro|Cilantro|veg|0.2|leaf|#4fa83d|0011000|R|0|
basil|Basil|veg|0.3|leaf|#3f9a3c|0101000|Rps|0|
mint|Mint|veg|0.2|leaf|#58b56c|0101000|R|0|
lime|Lime|fruit|0.2|round|#9ed02f|0151000|Rs|1|
lemon|Lemon|fruit|0.2|round|#ffe14a|0151000|Rsb|1|
mango|Mango|fruit|0.7|dice|#ffb02e|0420000|Rgs|1|
pineapple|Pineapple|fruit|0.6|dice|#ffd23d|0430000|RGp|1|
apple|Apple|fruit|0.4|dice|#e2574c|0420000|RBps|1|
banana|Banana|fruit|0.3|round|#ffe27a|0400000|RPDb|1|
berries|Berries|fruit|0.8|grain|#b8255f|0330000|Rbs|0|
peanuts|Peanuts|nut|0.3|crumb|#c98d4b|1100103|RPbs|0|
cashews|Cashews|nut|0.6|crumb|#ecd3a2|0200103|RPbs|0|
sesame|Sesame seeds|nut|0.2|crumb|#f6e6bd|0001102|RPb|0|
soysauce|Soy sauce|sauce|0.2|sauce|#4a2318|5000500|RSPg|0|
fishsauce|Fish sauce|sauce|0.2|sauce|#a45a21|5000500|RSp|0|fishy
oystersauce|Oyster sauce|sauce|0.3|sauce|#3b2119|3200500|PSr|0|fishy
tomatosauce|Tomato sauce|sauce|0.4|sauce|#d5341f|2230300|SBr|0|
coconutmilk|Coconut milk|sauce|0.6|sauce|#fff8ea|0200004|Sr|0|
peanutsauce|Peanut sauce|sauce|0.5|sauce|#b9773a|2200213|RS|0|nutty
bbqsauce|Barbecue sauce|sauce|0.4|sauce|#7d2516|3420110|GRBs|0|
hotsauce|Hot sauce|sauce|0.2|sauce|#e3301c|2030040|RSp|0|hot
gochujang|Gochujang|sauce|0.4|sauce|#b8251b|3200330|RSPg|0|hot
miso|Miso|sauce|0.4|sauce|#c58a3e|4100500|SRg|0|
tahini|Tahini|sauce|0.5|sauce|#e4cda0|0002103|Rs|0|nutty
mayo|Mayonnaise|sauce|0.3|sauce|#fff6d5|1010004|R|0|eggy
vinegar|Vinegar|sauce|0.2|sauce|#e8d6a0|0050000|RSp|0|
tamarind|Tamarind|sauce|0.3|sauce|#6b3417|0240000|SRp|0|
stock|Rich stock|sauce|0.5|sauce|#d9a24a|2000401|S|0|
curry|Curry spice|spice|0.3|crumb|#dc9a18|0002120|SPgb|0|hot
berbere|Berbere|spice|0.3|crumb|#b3321c|0101130|SPg|0|hot
jerk|Jerk seasoning|spice|0.3|crumb|#6a4a24|1211130|GBSp|0|hot
cumin|Cumin|spice|0.2|crumb|#a87732|0001100|PSGb|0|
smokedpaprika|Smoked paprika|spice|0.2|crumb|#c2401f|0101110|GPSBd|0|
blackpepper|Black pepper|spice|0.1|crumb|#3c3632|0001010|RGPSBdt|0|
sumac|Sumac|spice|0.3|crumb|#8d1f3a|0030000|Rgb|0|
ajiamarillo|Aji amarillo|spice|0.4|sauce|#ffab19|0110130|SRpg|0|hot
sugar|Sugar|sweet|0.1|crumb|#ffffff|0500000|RSBp|0|dessert
honey|Honey|sweet|0.3|sauce|#f7a81b|0500000|RBgs|0|dessert
chocolate|Chocolate|sweet|0.7|sauce|#4b2415|0402103|RSB|0|dessert
condensed|Condensed milk|sweet|0.4|sauce|#fbeccb|0500003|RSb|0|dessert milky
icecream|Ice cream|sweet|0.8|round|#fff1dc|0400004|R|0|dessert milky
batter|Sweet batter|sweet|0.4|round|#eec078|0300001|BPDt|0|dessert`.trim();

const ING = {};
for (const r of rows.split('\n')) {
  const [id, name, kind, price, shape, color, taste, methods, cut, tags] = r.split('|');
  ING[id] = { id, name, kind, price: +price, shape, color, taste: [...taste].map(Number), methods, cut: cut === '1', tags: tags ? tags.split(' ') : [] };
}

const METHODS = {
  R: { name: 'Raw', verb: 'fresh', time: 0 },
  G: { name: 'Grill', verb: 'grilled', time: 6, flip: 1, add: [0, 0, 0, .5, 1, 0, 0] },
  P: { name: 'Pan-fry', verb: 'pan-fried', time: 5, flip: 1, add: [0, 0, 0, 0, .5, 0, .8] },
  D: { name: 'Deep-fry', verb: 'crispy', time: 4.5, add: [0, 0, 0, 0, 0, 0, 1.2] },
  S: { name: 'Simmer', verb: 'simmered', time: 7, add: [0, 0, 0, 0, .3, 0, 0] },
  T: { name: 'Steam', verb: 'steamed', time: 6, add: [0, 0, 0, 0, 0, 0, 0] },
  B: { name: 'Bake', verb: 'baked', time: 7, add: [0, .3, 0, 0, .3, 0, 0] },
};
const KINDS = { meat: 'Meat', sea: 'Seafood', egg: 'Egg', dairy: 'Dairy', starch: 'Starch', legume: 'Beans & tofu', veg: 'Vegetables & herbs', fruit: 'Fruit', nut: 'Nuts & seeds', sauce: 'Sauces', spice: 'Spices', sweet: 'Sweets' };
const TASTES = ['Salt', 'Sweet', 'Sour', 'Bitter', 'Umami', 'Heat', 'Fat'];
const VESSELS = { plate: 'Plate', bowl: 'Bowl', basket: 'Basket', board: 'Wood board', skillet: 'Skillet', leaf: 'Banana leaf' };
const SHAPES = ['slab', 'strip', 'dice', 'round', 'ring', 'leaf', 'noodle', 'grain', 'crumb', 'sauce', 'egg'];

// cuisine: name | sign colour | two starter dishes as name;vessel;ing:method,...
const CUISINES = {}, STARTERS = [];
`mexican|Mexican|#e0382e|Street tacos;plate;tortilla:G,beef:G,onion:R,cilantro:R,lime:R,hotsauce:R|Black bean tostada;plate;tortilla:D,blackbeans:S,lettuce:R,tomato:R,feta:R,lime:R
soul|Soul food|#7a2e8e|Fried chicken & greens;plate;chicken:D,collards:S,cornmeal:B,hotsauce:R,smokedpaprika:D|Catfish & grits;plate;whitefish:D,cornmeal:S,butter:S,lemon:R,scallion:R,cheddar:S
italian|Italian|#2f8a3e|Margherita pizza;board;dough:B,tomatosauce:B,mozzarella:B,basil:R,garlic:B|Sausage ragu;bowl;pasta:S,sausage:P,tomatosauce:S,onion:P,parmesan:R,basil:R
japanese|Japanese|#c8102e|Miso ramen;bowl;noodles:S,miso:S,stock:S,pork:P,egg:S,scallion:R,seaweed:R|Salmon rice bowl;bowl;rice:S,salmon:R,cucumber:R,soysauce:R,sesame:R,vinegar:R
chinese|Chinese|#d3221f|Pork dumplings;basket;dumplingwrap:T,pork:S,cabbage:S,scallion:R,soysauce:R,vinegar:R|Beef & greens stir-fry;plate;rice:S,beef:P,bokchoy:P,garlic:P,oystersauce:P,chili:P
indian|Indian|#f07c12|Paneer curry;bowl;paneer:P,tomatosauce:S,cream:S,curry:S,onion:P,rice:S,cilantro:R|Red lentil dal;bowl;lentils:S,rice:S,curry:S,garlic:P,butter:P,lemon:R,cilantro:R
thai|Thai|#1f9e8f|Pad thai;plate;ricenoodles:P,shrimp:P,egg:P,tamarind:P,fishsauce:P,peanuts:R,beansprouts:R|Green coconut curry;bowl;chicken:S,coconutmilk:S,curry:S,chili:S,basil:R,rice:S,lime:R
ethiopian|Ethiopian|#e3a008|Lentil stew on injera;leaf;injera:G,lentils:S,berbere:S,onion:S,collards:S,butter:S|Berbere beef tibs;skillet;injera:G,beef:G,berbere:G,onion:P,chili:P,tomato:S
jamaican|Jamaican|#118a4e|Jerk chicken;plate;chicken:G,jerk:G,rice:S,blackeyed:S,plantain:P,lime:R|Curry goat;bowl;goat:S,curry:S,potato:S,rice:S,scallion:R,vinegar:S
nigerian|Nigerian|#0f8f55|Jollof rice;bowl;rice:S,tomatosauce:S,onion:P,chili:S,chicken:G,plantain:D|Suya skewers;board;beef:G,peanuts:P,smokedpaprika:G,chili:P,onion:R,tomato:R
lebanese|Lebanese|#c43b5c|Falafel plate;plate;chickpeas:D,dough:B,tahini:R,cucumber:R,tomato:R,sumac:R,lemon:R|Chicken shawarma;board;chicken:G,dough:B,cumin:G,yogurt:R,garlic:B,pickles:R,lettuce:R
korean|Korean|#2456c9|Bibimbap;bowl;rice:S,beef:P,egg:P,spinach:P,carrot:R,gochujang:R,sesame:R|Kimchi stew;bowl;kimchi:S,pork:S,tofu:S,stock:S,scallion:R,rice:S
vietnamese|Vietnamese|#e24a33|Beef pho;bowl;ricenoodles:S,beef:S,stock:S,onion:S,basil:R,lime:R,beansprouts:R|Crispy pork banh mi;board;bread:B,pork:B,carrot:R,cucumber:R,cilantro:R,mayo:R,vinegar:R
greek|Greek|#1b6fc2|Lamb souvlaki;plate;lamb:G,dough:G,yogurt:R,cucumber:R,onion:R,lemon:R|Baked eggplant;skillet;eggplant:B,tomatosauce:B,feta:B,garlic:B,basil:R,bread:B
peruvian|Peruvian|#d6246e|Ceviche;bowl;whitefish:R,lime:R,onion:R,chili:R,corn:S,cilantro:R|Lomo saltado;plate;beef:P,onion:P,tomato:S,potato:D,soysauce:P,rice:S,ajiamarillo:P
diner|American diner|#1aa6c4|Smash burger;basket;bread:G,beef:P,cheddar:P,onion:P,pickles:R,mayo:R|Loaded breakfast;skillet;egg:P,bacon:P,potato:P,cheddar:B,bellpepper:P,hotsauce:R
french|French|#3b4cc0|Steak frites;plate;beef:P,potato:D,butter:P,garlic:P,blackpepper:P,lemon:R|Onion soup;bowl;onion:P,stock:S,bread:B,cheddar:B,blackpepper:S,vinegar:S
filipino|Filipino|#f2a30f|Chicken adobo;bowl;chicken:S,soysauce:S,vinegar:S,garlic:P,blackpepper:S,rice:S|Pancit;plate;ricenoodles:P,shrimp:P,cabbage:P,carrot:P,soysauce:P,lemon:R
polish|Polish|#cf2743|Potato pierogi;plate;dumplingwrap:P,potato:S,cheddar:S,onion:P,butter:P,yogurt:R|Beet borscht;bowl;beet:S,potato:S,cabbage:S,stock:S,yogurt:R,vinegar:S
bakery|Bakery & sweets|#ef5da8|Apple fritters;basket;batter:D,apple:B,sugar:R,cream:S,lemon:R|Berry pancakes;plate;batter:P,berries:R,butter:P,honey:R,cream:R`
.split('\n').forEach(l => {
  const [id, name, color, ...dishes] = l.split('|');
  CUISINES[id] = { id, name, color };
  dishes.forEach((d, i) => {
    const [n, vessel, c] = d.split(';');
    STARTERS.push({ id: id + i, name: n, vessel, cuisine: id, comps: c.split(',').map(x => { const [ing, m] = x.split(':'); return { ing, m }; }) });
  });
});

// What guests hint at. Lines must work for any dish that has the trait.
const TRAITS = {
  spicy: ['something with heat', ['Wake me up. I want my ears to ring.', 'Got anything that bites back?', 'I want to cry a little. Happy crying.']],
  tangy: ['something sour and bright', ['Something that makes my cheeks pinch.', 'I need a bit of sunshine. Sharp sunshine.', 'Something bright. Today has been beige.']],
  rich: ['something rich', ['I skipped lunch and I regret it. Spoil me.', 'I want food that needs a nap after.', 'Something that sticks to my ribs.']],
  sweet: ['something sweet', ['I had a day. I would like dessert to know about it.', 'My sweet tooth is driving tonight.', 'Something my dentist would not like.']],
  brothy: ['something simmered in a bowl', ['It is cold out there. I want to hold my dinner with both hands.', 'Something I can blow on.', 'Whatever you have that needs a spoon.']],
  smoky: ['something off the grill', ['I smelled fire from the corner. That, please.', 'Something with some char on it.', 'Give me the thing with the stripes.']],
  crispy: ['something deep-fried', ['I want the whole room to hear me eat.', 'Crunch. That is the order.', 'Something loud.']],
  veggie: ['something with no meat or seafood', ['Nothing that ever had a face, please.', 'My plate should have been a garden.', 'Plants only for the main event tonight.']],
  seafood: ['something from the sea', ['I miss the coast. Help me out.', 'Something that used to swim.', 'Got anything with fins or claws?']],
  noodle: ['noodles or pasta', ['Something I can twirl.', 'I wore a dark shirt so I can slurp.', 'Long and tangled, like my week.']],
  meaty: ['something with meat', ['I just carried a couch up four floors. Protein.', 'Something I need a knife for.', 'Feed me like I am building a house.']],
  bready: ['something with bread or a wrap', ['Something I can pick up and fold.', 'I want to tear a piece off and mop up the rest.', 'Fork is optional, right?']],
};
const AVOID = {
  allium: ['onion and garlic', ['No onion family, I have a date.', 'Leave out whatever makes the cook cry and the breath talk.']],
  dairy: ['dairy', ['Nothing that started in a cow and stayed a liquid.', 'Milk and I are not on speaking terms.']],
  meat: ['meat', ['And hold the meat, please.', 'Leave out anything that walked.']],
  sea: ['seafood', ['Nothing from the ocean. It knows what it did.', 'I swell up with seafood, so none of that.']],
  hot: ['spicy things', ['But no chili. I am a delicate flower.', 'Nothing that fights me, though.']],
  egg: ['egg', ['Skip the part a hen worked on.', 'I cannot do eggs, so leave them off.']],
  nut: ['nuts and seeds', ['Nuts and I end in an ambulance. None, please.', 'No nuts or seeds, doctor was very clear.']],
};
const SALT = {
  light: ['light on salt', ['Easy on the salt.', 'My doctor counts my salt, so go light.']],
  heavy: ['heavy on salt', ['Do not be shy with the salt.', 'Season it like you mean it. Salty.']],
};

// Regulars. day = first possible visit. Each kind visit moves their story on.
const REGULARS = [
  { id: 'odette', name: 'Odette', role: 'retired bus driver', day: 2, trait: 'brothy', salt: 'light', look: { skin: '#7a4a2c', hair: '#d9d4d8', style: 'bun', top: '#2d62b8', acc: 'glasses' },
    beats: ['Thirty-one years on the 14 bus. I have watched this corner be five restaurants. Make it stop at you.', 'My knees retired after I did. Your stool is the right height, though.', 'I am teaching my nephew to drive. We have lost one mirror and one friendship.', 'He passed his test! He parked crooked and cried. So did I.', 'I told the whole depot about you. They eat like they are being chased.'],
    reward: 'Odette’s old bus crew now eats here: one more guest every day.', effect: 'crowd' },
  { id: 'theo', name: 'Theo', role: 'night-shift nurse', day: 3, trait: 'spicy', look: { skin: '#e2a878', hair: '#2a1c18', style: 'curly', top: '#2aa39a', acc: 'badge' },
    beats: ['This is breakfast. It is six in the evening. Please do not ask.', 'Twelve hours, no chair. Your chair is my favorite person.', 'A patient asked what smelled good on my scrubs. I said dinner. She laughed for the first time all week.', 'She went home today. I wanted to tell somebody who would get it.', 'I put your number up in the break room. Sorry. You are welcome.'],
    reward: 'The night shift tips well: all tips up a quarter.', effect: 'tips' },
  { id: 'dez', name: 'Dez', role: 'bass player between bands', day: 4, trait: 'rich', look: { skin: '#5a3521', hair: '#161013', style: 'locs', top: '#e2452e', acc: 'headphones' },
    beats: ['I have eleven dollars and a gig across town that may not exist.', 'The gig existed. Four people came. One was the bartender.', 'I have been writing something slow. It sounds like your kitchen at closing.', 'Played it last night. Nobody talked. You know how rare that is?', 'Let me set up in the corner sometimes. You feed me, I make it sound like a place.'],
    reward: 'Dez plays the corner: guests wait more patiently.', effect: 'patience' },
  { id: 'varga', name: 'Mr. Varga', role: 'runs the repair shop next door', day: 6, trait: 'tangy', avoid: 'dairy', look: { skin: '#f0c7a4', hair: '#8b8583', style: 'bald', top: '#5b4a8a', acc: 'mustache' },
    beats: ['Your burner whistles. I heard it through the wall. B flat.', 'I fix toasters. People throw away toasters. This is what is wrong with everything.', 'My wife cooked with too much lemon. I complained for forty years. I would like too much lemon.', 'You remembered. Hm. Good. It is good.', 'I came early and fixed the burner. Do not make a face. Eat something.'],
    reward: 'Mr. Varga tuned your burners: the done zone is wider.', effect: 'burner' },
  { id: 'junie', name: 'Junie', role: 'fifth grader, future muralist', day: 8, trait: 'crispy', look: { skin: '#c98a5e', hair: '#4b1f12', style: 'puffs', top: '#ffb400', acc: 'paint' },
    beats: ['My mom works upstairs so I can order by myself. I have a system.', 'I am drawing everybody who comes in. You are the one with the big hands.', 'I got a C in art because I drew on the desk. It was a GOOD desk drawing.', 'My teacher saw my notebook. She says there is a wall contest.', 'I won the wall. I picked YOUR wall. I hope you like purple.'],
    reward: 'Junie’s mural covers the side wall: your reputation grows faster.', effect: 'fame' },
];

const UPGRADES = [
  ['notebook', 'Regulars notebook', 35, 'Write down every regular’s usual so you never have to guess.'],
  ['knife', 'Sharp chef’s knife', 45, 'Cuts are more forgiving.'],
  ['menu4', 'Bigger menu board', 60, 'Room for a fourth dish.'],
  ['burner2', 'Second burner', 90, 'Cook two things at once.'],
  ['seats1', 'Six more seats', 110, 'Room for more guests each day.'],
  ['fridge', 'Fridge that works', 120, 'Fresh food stops spoiling overnight.'],
  ['menu5', 'Two-sided menu', 150, 'Room for a fifth dish.', 'menu4'],
  ['stove', 'Heavy pans', 180, 'Even heat. Every pan is more forgiving.'], ['garden', 'Herb planters', 70, 'Grow your own. Three fresh bunches every morning.'],
  ['burner3', 'Third burner', 260, 'Three pans, no waiting.', 'burner2'],
  ['seats2', 'Sidewalk tables', 280, 'Your biggest crowd yet.', 'seats1'],
  ['menu6', 'Chalkboard wall', 300, 'Room for a sixth dish.', 'menu5'],
  ['breakroom', 'Break room', 160, 'Space for a crew of five instead of two.'],
  ['phone', 'Phone and paper bags', 65, 'Delivery drivers start coming by. Two more plates a night, no seat needed.'], ['restroom', 'A proper restroom', 140, 'Guests stay longer when they can. Families notice.'], ['drive', 'Walk-up window', 340, 'Serve the sidewalk too. Two more plates a night.', 'phone'],
  ['espresso', 'Espresso machine', 420, 'People who eat in stay for a coffee. They nearly double what they spend after dinner.', undefined, 1], ['pantryroom', 'Dry pantry', 340, 'Shelves to the ceiling. Your kitchen holds 160 more.', 'fridge', 1],
  ['deck', 'Deck oven', 480, 'Bakes on hot stone, on its own fire. One more thing cooking at once, and four loaves at a time.', 'burner2', 1], ['lane', 'Drive-through lane', 2600, 'A menu board, a speaker and a second window. Four more plates a night.', 'drive', 1],
  ['dessertcase', 'Lit dessert case', 960, 'Nobody walks past it. Guests who eat in order half as much again.', 'espresso', 1], ['walkin', 'Walk-in cooler', 1250, 'Your kitchen holds 260 more, and fresh food keeps better.', 'pantryroom', 1],
].map(([id, name, cost, text, needs, late]) => ({ id, name, cost, text, needs, late: !!late }));

const DECOR = [
  ['plant', 'Potted plant', 12, '#3f8f45'], ['lantern', 'Paper lantern', 10, '#ff5a3c'], ['frame', 'Framed picture', 8, '#2f7fd1'],
  ['neon', 'Neon squiggle', 30, '#ff3d9a'], ['pendant', 'Pendant lamp', 18, '#ffd23f'], ['table', 'Small table', 22, '#c8743c'],
  ['stool', 'Bar stool', 14, '#e2452e'], ['rug', 'Woven rug', 16, '#a02c6a'], ['shelf', 'Shelf of jars', 20, '#8a5a34'],
  ['jukebox', 'Jukebox', 60, '#7a2e8e'], ['banner', 'String of flags', 12, '#19a7b8'], ['fish', 'Fish tank', 55, '#38b6e0'],
  ['range', 'Six-burner range', 420, '#dc3a24'], ['cat', 'Lucky cat', 15, '#ffffff'], ['clock', 'Wall clock', 12, '#3b1236'], ['vase', 'Flower vase', 9, '#ff8fb1'],
].map(([id, name, cost, color]) => ({ id, name, cost, color }));
const PATTERNS = { plain: 'Plain', stripes: 'Stripes', tiles: 'Tiles', dots: 'Dots', brick: 'Brick', waves: 'Waves' };
const FLOORS = { boards: 'Boards', checks: 'Checkerboard', concrete: 'Concrete', terrazzo: 'Terrazzo' };
const MUSIC = { off: 'No music', house: 'Goes with the menu', soul: 'Slow soul', bounce: 'Kitchen bounce', night: 'Night radio', island: 'Easy island' };

// More ways to say the same thing, so guests do not repeat themselves.
Object.entries({
  spicy: ['I brought my own tissues. Do your worst.', 'If I can still feel my tongue, we failed.'], tangy: ['Make me wink.', 'I want it to taste like opening a window.'],
  rich: ['I am celebrating something. Mostly that it is over.', 'Butter me up. I mean that literally.'], sweet: ['I ate my vegetables yesterday. I have earned this.', 'Start me at the end of the menu.'],
  brothy: ['I have a cold and nobody is being nice about it.', 'Something that fogs up my glasses.'], smoky: ['I want to smell like it on the bus home.', 'Something that met actual flames.'],
  crispy: ['If it does not crackle, I am not interested.', 'I want crumbs on my shirt.'], veggie: ['My daughter named a chicken. I cannot, anymore.', 'Whatever the rabbits are having, but good.'],
  seafood: ['I want to taste the tide.', 'Something a pelican would fight me for.'], noodle: ['Something long enough to need a plan.', 'I want to lose a fight with a fork.'],
  meaty: ['My trainer said protein. My trainer is not here to check.', 'Something that used to have opinions.'], bready: ['I want dinner I can hold in one hand.', 'I need something to soak up my mistakes.'],
}).forEach(([k, v]) => TRAITS[k][1].push(...v));

// The map. loves: what people in that city ask for most.
const REGIONS = { northeast: { name: 'Northeast', walls: ['#f0c9a8', '#d98c6a'], sky: ['#5b3a8a', '#e0648a', '#ffc08a'] }, south: { name: 'South', walls: ['#ffd7c2', '#f59a8a'], sky: ['#a33a6b', '#ff8a5a', '#ffd873'] }, midwest: { name: 'Midwest', walls: ['#dfe0b8', '#a9bf7a'], sky: ['#2f5a9a', '#8fb8d8', '#ffe2a6'] }, southwest: { name: 'Southwest', walls: ['#ffcf9a', '#e8813f'], sky: ['#b8324a', '#ff7a3c', '#ffd06b'] }, west: { name: 'West', walls: ['#c9e4e0', '#6fb8b4'], sky: ['#1f6a8a', '#6fc0c0', '#ffd9b0'] } };
const CITIES = {};
`newyork|New York|northeast|-74|40.7|62|bready tangy
philadelphia|Philadelphia|northeast|-75.2|39.9|46|bready rich
boston|Boston|northeast|-71.1|42.4|56|seafood brothy
pittsburgh|Pittsburgh|northeast|-80|40.4|36|rich crispy
atlanta|Atlanta|south|-84.4|33.7|44|crispy sweet
neworleans|New Orleans|south|-90.1|30|40|spicy seafood
memphis|Memphis|south|-90|35.1|34|smoky meaty
miami|Miami|south|-80.3|25.9|58|tangy seafood
chicago|Chicago|midwest|-87.8|41.8|54|rich bready
detroit|Detroit|midwest|-83.2|42.4|34|crispy bready
kansascity|Kansas City|midwest|-94.6|39.1|36|smoky meaty
minneapolis|Minneapolis|midwest|-93.3|45|42|brothy noodle
houston|Houston|southwest|-95.4|29.9|44|spicy noodle
sanantonio|San Antonio|southwest|-98.6|29.4|36|bready spicy
phoenix|Phoenix|southwest|-112|33.4|42|smoky tangy
denver|Denver|southwest|-105|39.7|50|meaty veggie
losangeles|Los Angeles|west|-118.1|34.1|62|veggie tangy
oakland|Oakland|west|-122|37.8|56|noodle veggie
portland|Portland|west|-122.7|45.5|46|veggie brothy
seattle|Seattle|west|-122.3|47.6|56|seafood noodle`.split('\n').forEach(l => { const [id, name, region, lon, lat, rent, loves] = l.split('|'); CITIES[id] = { id, name, region, lon: +lon, lat: +lat, rent: +rent, loves: loves.split(' ') }; });

const STAFF_NAMES = ['Rosa', 'Kwame', 'Mina', 'Eli', 'Priya', 'Tomas', 'Zuri', 'Hana', 'Marcus', 'Leila', 'Ivo', 'Noor', 'Dre', 'Sofia', 'Kofi', 'Mei', 'Omar', 'Tess', 'Luis', 'Anya'];
const PERSONAS = {
  perfectionist: ['Perfectionist', 'Slow and nearly flawless.', { skill: 10, speed: 1.5 }],
  speedster: ['Speedster', 'Finished before you ask. Mostly tidy.', { skill: -8, speed: .5 }],
  charmer: ['Charmer', 'Guests tip more when they are around.', { skill: -2, speed: 1, tips: 1.15 }],
  student: ['Quick study', 'Starts rough and learns twice as fast.', { skill: -14, speed: 1, learn: 2 }],
};
const STATIONS = { prep: 'Cutting', cook: 'Cooking', season: 'Seasoning', plate: 'Plating' };

// real numbers, not moods: taste.js counts the calories, the protein and how soft it eats
Object.assign(TRAITS, { light: ['something light', ['I have to dance later. Nothing heavy.', 'It is too hot for a real dinner.', 'I had a big lunch and I regret all of it.', 'Something that will not follow me home.', 'I want to feel like I could run after. I will not run.', 'Feed me, but leave room for the evening.']], filling: ['something filling', ['I have not eaten since yesterday.', 'I worked a double. Load the plate.', 'Something that will hold me until tomorrow.', 'I want to loosen my belt and mean it.', 'My teenager is paying me back later. Feed him like three people.', 'If I can still see the plate, it needs more.']], creamy: ['something creamy', ['Something soft. I had teeth out on Monday.', 'I want it to go down like a lullaby.', 'Silky. I want silky.', 'Something I could eat with my eyes closed.', 'I want to scrape the bowl with the spoon.', 'Smooth, please. The day had enough edges.']] });
globalThis.DATA = { ING, METHODS, KINDS, TASTES, VESSELS, SHAPES, CUISINES, STARTERS, TRAITS, AVOID, SALT, REGULARS, UPGRADES, DECOR, PATTERNS, FLOORS, MUSIC, STAFF_NAMES, PERSONAS, STATIONS, CITIES, REGIONS };
})();
