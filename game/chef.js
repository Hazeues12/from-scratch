// The built-in recipe writer. Turns "my grandma's gumbo, but smoky and no shrimp" into a real recipe.
// It knows about 275 dish names and is ordinary code: no internet, no AI account.
(() => {
const D = DATA, E = ENGINE;
// other names after the first are aliases: name,alias;vessel;ingredient:method ...
const BOOK = `
gumbo;bowl;rice:S,sausage:P,shrimp:S,okra:S,bellpepper:P,onion:P,stock:S,smokedpaprika:S
jambalaya;skillet;rice:S,sausage:P,shrimp:P,bellpepper:P,onion:P,tomato:S,smokedpaprika:P
etouffee;bowl;rice:S,shrimp:S,butter:S,onion:P,bellpepper:P,stock:S,scallion:R,hotsauce:S
shrimp and grits,shrimp & grits;bowl;cornmeal:S,shrimp:P,bacon:P,cheddar:S,scallion:R,lemon:R
mac and cheese,mac & cheese,macaroni;skillet;pasta:S,cheddar:B,butter:S,cream:S,blackpepper:B,scallion:R
ramen;bowl;noodles:S,stock:S,soysauce:S,pork:P,egg:S,scallion:R,seaweed:R
udon,soba;bowl;noodles:S,stock:S,soysauce:S,scallion:R,mushroom:S,egg:S
pho;bowl;ricenoodles:S,beef:S,stock:S,onion:S,basil:R,lime:R,beansprouts:R
laksa;bowl;ricenoodles:S,shrimp:S,coconutmilk:S,curry:S,beansprouts:R,lime:R,cilantro:R
pad thai;plate;ricenoodles:P,shrimp:P,egg:P,tamarind:P,peanuts:R,beansprouts:R,lime:R
pad see ew,drunken noodles;plate;ricenoodles:P,beef:P,bokchoy:P,egg:P,soysauce:P,chili:P
lo mein,chow mein,yakisoba;plate;noodles:P,chicken:P,cabbage:P,carrot:P,soysauce:P,scallion:R
dan dan noodles;bowl;noodles:S,pork:P,peanutsauce:R,chili:P,scallion:R,vinegar:R
japchae;plate;ricenoodles:P,beef:P,spinach:P,carrot:P,mushroom:P,soysauce:P,sesame:R
spaghetti,bolognese;plate;pasta:S,beef:P,tomatosauce:S,onion:P,parmesan:R,basil:R
carbonara;bowl;pasta:S,bacon:P,egg:S,parmesan:R,blackpepper:R,lemon:R
alfredo;bowl;pasta:S,cream:S,parmesan:S,garlic:P,chicken:P,lemon:R
lasagna;skillet;pasta:B,beef:P,tomatosauce:B,mozzarella:B,basil:R,garlic:B
pasta;bowl;pasta:S,tomatosauce:S,garlic:P,parmesan:R,basil:R,olives:R
risotto;bowl;rice:S,mushroom:P,stock:S,parmesan:S,butter:S,lemon:R
gnocchi;skillet;potato:S,butter:P,parmesan:R,basil:R,garlic:P,lemon:R
pizza,flatbread;board;dough:B,tomatosauce:B,mozzarella:B,garlic:B,basil:R
calzone;board;dough:B,mozzarella:B,sausage:P,tomatosauce:B,spinach:P,garlic:B
taco,tacos;plate;tortilla:G,beef:G,onion:R,cilantro:R,lime:R,hotsauce:R
burrito;basket;tortilla:G,rice:S,blackbeans:S,beef:G,avocado:R,lime:R,cheddar:R
quesadilla;plate;tortilla:P,cheddar:P,chicken:P,bellpepper:P,avocado:R,lime:R
enchilada,enchiladas;skillet;tortilla:B,chicken:S,chili:S,tomatosauce:B,cheddar:B,onion:R,lime:R
nachos;board;tortilla:D,cheddar:B,blackbeans:S,tomato:R,chili:R,avocado:R,lime:R
tamale,tamales;leaf;cornmeal:T,pork:S,chili:S,cumin:S,lime:R,cilantro:R
pozole;bowl;corn:S,pork:S,stock:S,chili:S,cabbage:R,lime:R
birria;bowl;goat:S,chili:S,cumin:S,stock:S,onion:R,cilantro:R,lime:R,tortilla:G
fajita,fajitas;skillet;tortilla:G,chicken:G,bellpepper:G,onion:P,cumin:G,lime:R
guacamole;bowl;avocado:R,lime:R,onion:R,cilantro:R,tortilla:D
arepa,arepas,pupusa;board;cornmeal:P,cheddar:P,blackbeans:S,avocado:R,lime:R
empanada,empanadas,patty,patties;basket;dough:D,beef:P,onion:P,olives:R,cumin:P,lime:R
ceviche;bowl;whitefish:R,lime:R,onion:R,chili:R,corn:S,cilantro:R
feijoada;bowl;blackbeans:S,pork:S,sausage:S,rice:S,collards:S,lime:R
mofongo;bowl;plantain:D,garlic:P,pork:D,stock:S,lime:R,cilantro:R
ropa vieja;plate;beef:S,bellpepper:S,onion:P,tomato:S,rice:S,blackbeans:S,lime:R
cuban sandwich,cubano;board;bread:G,pork:B,cheddar:G,pickles:R,mayo:R,lime:R
jerk chicken;plate;chicken:G,jerk:G,rice:S,plantain:P,lime:R,cabbage:R
curry goat,goat curry;bowl;goat:S,curry:S,potato:S,rice:S,scallion:R,lime:R
oxtail,oxtails;bowl;beef:S,stock:S,soysauce:S,carrot:S,rice:S,scallion:R,jerk:S
ackee and saltfish,saltfish;plate;driedfish:S,egg:P,onion:P,bellpepper:P,tomato:R,plantain:D
roti,doubles;leaf;dough:G,chickpeas:S,curry:S,cucumber:R,mango:R,hotsauce:R
jollof,jollof rice;bowl;rice:S,tomatosauce:S,onion:P,chili:S,chicken:G,plantain:D,lime:R
egusi;bowl;spinach:S,goat:S,peanuts:P,driedfish:S,chili:S,onion:P,cassava:S
suya;board;beef:G,peanuts:P,smokedpaprika:G,chili:P,onion:R,tomato:R,lime:R
peanut stew,groundnut stew,maafe;bowl;chicken:S,peanutsauce:S,tomato:S,onion:P,rice:S,spinach:S,lime:R
bunny chow;basket;bread:B,lamb:S,curry:S,potato:S,onion:P,carrot:R,vinegar:R
doro wat,wat;leaf;injera:G,chicken:S,berbere:S,onion:S,egg:S,butter:S,lemon:R
tibs;skillet;injera:G,beef:G,berbere:G,onion:P,chili:P,tomato:R
tagine;bowl;lamb:S,carrot:S,onion:P,cumin:S,olives:S,lemon:S,chickpeas:S
couscous;bowl;rice:T,chickpeas:S,carrot:S,cumin:S,mint:R,lemon:R,cashews:P
shakshuka;skillet;egg:S,tomatosauce:S,bellpepper:P,onion:P,cumin:S,feta:R,bread:B
falafel;plate;chickpeas:D,dough:B,tahini:R,cucumber:R,tomato:R,sumac:R,lemon:R
shawarma,doner;board;chicken:G,dough:B,cumin:G,yogurt:R,garlic:B,pickles:R,lettuce:R
gyro,souvlaki;plate;lamb:G,dough:G,yogurt:R,cucumber:R,onion:R,lemon:R
kebab,kabob,kebabs;plate;lamb:G,onion:G,sumac:R,rice:S,tomato:G,yogurt:R,mint:R
hummus;bowl;chickpeas:S,tahini:R,lemon:R,garlic:R,cumin:R,dough:B,cucumber:R
moussaka;skillet;eggplant:B,lamb:P,tomatosauce:B,cream:B,onion:P,mint:R
biryani;bowl;rice:S,chicken:S,curry:S,yogurt:S,onion:P,mint:R,cashews:P
butter chicken,tikka masala;bowl;chicken:G,tomatosauce:S,cream:S,curry:S,rice:S,cilantro:R,lemon:R
dal,daal,lentil soup;bowl;lentils:S,rice:S,curry:S,garlic:P,butter:P,lemon:R,cilantro:R
samosa,samosas;basket;dough:D,potato:S,curry:P,chickpeas:S,mint:R,tamarind:R
dosa;leaf;dough:P,potato:P,curry:P,onion:P,coconutmilk:S,cilantro:R,lemon:R
palak paneer,saag;bowl;paneer:P,spinach:S,curry:S,garlic:P,cream:S,rice:S,lemon:R
vindaloo;bowl;pork:S,curry:S,vinegar:S,chili:S,onion:P,rice:S,cilantro:R
curry;bowl;chicken:S,curry:S,coconutmilk:S,onion:P,rice:S,cilantro:R,lime:R
satay;board;chicken:G,peanutsauce:R,curry:G,cucumber:R,rice:S,lime:R
rendang;leaf;beef:S,coconutmilk:S,curry:S,chili:S,rice:S,lime:R,cucumber:R
nasi goreng;plate;rice:P,egg:P,shrimp:P,chili:P,soysauce:P,cucumber:R,scallion:R
fried rice;plate;rice:P,egg:P,carrot:P,scallion:R,soysauce:P,shrimp:P,sesame:R
stir fry,stir-fry;plate;rice:S,beef:P,bokchoy:P,garlic:P,oystersauce:P,chili:P,cashews:P
kung pao;plate;chicken:P,peanuts:P,chili:P,bellpepper:P,soysauce:P,vinegar:P,rice:S
orange chicken,sweet and sour;plate;chicken:D,pineapple:P,vinegar:P,honey:P,chili:P,rice:S,scallion:R
mapo tofu;bowl;tofu:S,pork:P,chili:S,garlic:P,soysauce:S,rice:S,scallion:R
peking duck,duck pancakes;plate;duck:B,dough:G,cucumber:R,scallion:R,oystersauce:R,vinegar:R
dumpling,dumplings,gyoza,potsticker,potstickers,wonton,wontons;basket;dumplingwrap:P,pork:S,cabbage:S,scallion:R,soysauce:R,vinegar:R
spring roll,egg roll,lumpia;basket;dumplingwrap:D,shrimp:S,cabbage:P,carrot:P,mint:R,fishsauce:R,lime:R
bao;basket;dough:T,pork:B,pickles:R,cucumber:R,peanuts:R,cilantro:R,soysauce:B
sushi,sushi roll,maki;board;rice:S,salmon:R,seaweed:R,cucumber:R,soysauce:R,vinegar:R,sesame:R
poke;bowl;rice:S,salmon:R,soysauce:R,avocado:R,seaweed:R,sesame:R,lime:R
katsu,tonkatsu;plate;pork:D,rice:S,cabbage:R,curry:S,pickles:R,lemon:R
tempura;basket;shrimp:D,eggplant:D,rice:S,soysauce:R,lemon:R,seaweed:R
okonomiyaki;skillet;cabbage:P,egg:P,dough:P,bacon:P,mayo:R,oystersauce:R,scallion:R
bibimbap;bowl;rice:S,beef:P,egg:P,spinach:P,carrot:R,gochujang:R,sesame:R
bulgogi;plate;beef:G,soysauce:G,garlic:G,rice:S,lettuce:R,kimchi:R,sesame:R
tteokbokki;bowl;dumplingwrap:S,gochujang:S,egg:S,scallion:R,cabbage:S,sesame:R
kimchi stew,jjigae;bowl;kimchi:S,pork:S,tofu:S,stock:S,scallion:R,rice:S
banh mi;board;bread:B,pork:B,carrot:R,cucumber:R,cilantro:R,mayo:R,vinegar:R
adobo;bowl;chicken:S,soysauce:S,vinegar:S,garlic:P,blackpepper:S,rice:S,scallion:R
sinigang;bowl;pork:S,tamarind:S,tomato:S,spinach:S,onion:S,fishsauce:S,rice:S
burger,cheeseburger,hamburger;basket;bread:G,beef:P,cheddar:P,onion:P,pickles:R,lettuce:R,mayo:R
hot dog,hotdog;basket;bread:G,sausage:G,onion:P,pickles:R,tomato:R,vinegar:R
cheesesteak,philly;basket;bread:B,beef:P,cheddar:P,onion:P,bellpepper:P,pickles:R
blt;board;bread:B,bacon:P,lettuce:R,tomato:R,mayo:R,avocado:R
grilled cheese;plate;bread:P,cheddar:P,butter:P,tomato:R,pickles:R
sandwich,sub,hoagie,panini;board;bread:B,chicken:G,lettuce:R,tomato:R,mayo:R,pickles:R
wings,chicken wings;basket;chicken:D,hotsauce:R,butter:S,garlic:P,carrot:R,yogurt:R,scallion:R
fried chicken,chicken tenders;basket;chicken:D,cornmeal:B,collards:S,hotsauce:R,smokedpaprika:D,pickles:R
chicken and waffles;plate;chicken:D,dough:B,honey:R,butter:P,hotsauce:R,scallion:R,lemon:R
ribs,brisket,barbecue,bbq;board;pork:G,bbqsauce:G,smokedpaprika:G,cabbage:R,vinegar:R,corn:G
pulled pork;basket;pork:S,bread:B,bbqsauce:S,cabbage:R,vinegar:R,pickles:R
fish and chips,fish & chips;basket;whitefish:D,potato:D,vinegar:R,lemon:R,pickles:R,mayo:R
lobster roll,crab roll;basket;bread:P,crab:S,mayo:R,butter:P,lemon:R,scallion:R
chowder,clam chowder;bowl;whitefish:S,potato:S,cream:S,bacon:P,onion:P,corn:S,lemon:R
crab cake,crab cakes;plate;crab:P,potato:P,egg:P,lemon:R,mayo:R,lettuce:R,smokedpaprika:P
chili con carne,chili bowl;bowl;beef:P,blackbeans:S,tomatosauce:S,chili:S,cumin:S,cheddar:R,onion:R
meatloaf;plate;beef:B,onion:P,egg:B,tomatosauce:B,potato:S,butter:S,scallion:R
pot roast,beef stew,stew;bowl;beef:S,carrot:S,potato:S,onion:P,stock:S,blackpepper:S,vinegar:S,scallion:R
pot pie;skillet;dough:B,chicken:S,carrot:S,cream:S,onion:P,mushroom:P,lemon:R
steak;plate;beef:G,potato:B,butter:P,garlic:P,blackpepper:G,lettuce:R,lemon:R
steak frites;plate;beef:P,potato:D,butter:P,garlic:P,blackpepper:P,lemon:R
coq au vin,cassoulet;bowl;chicken:S,bacon:P,mushroom:P,onion:P,stock:S,vinegar:S,scallion:R
ratatouille;skillet;eggplant:B,tomato:B,bellpepper:B,onion:P,garlic:B,basil:R,bread:B
quiche;plate;dough:B,egg:B,cheddar:B,bacon:P,spinach:P,cream:B,scallion:R
paella;skillet;rice:S,shrimp:P,squid:P,tomato:S,smokedpaprika:S,stock:S,lemon:R
goulash;bowl;beef:S,smokedpaprika:S,onion:P,potato:S,tomato:S,yogurt:R,scallion:R
stroganoff;plate;noodles:S,beef:P,mushroom:P,onion:P,cream:S,vinegar:S,scallion:R
schnitzel;plate;pork:D,potato:S,lemon:R,cucumber:R,yogurt:R,mint:R
pierogi;plate;dumplingwrap:P,potato:S,cheddar:S,onion:P,butter:P,yogurt:R,scallion:R
borscht;bowl;beet:S,potato:S,cabbage:S,stock:S,yogurt:R,vinegar:S,scallion:R
fondue;skillet;cheddar:S,bread:B,garlic:P,apple:R,pickles:R,potato:S
omelette,omelet,frittata;skillet;egg:P,cheddar:P,mushroom:P,scallion:R,butter:P,tomato:R
breakfast,hash;skillet;egg:P,bacon:P,potato:P,cheddar:B,bellpepper:P,hotsauce:R
avocado toast,toast;board;bread:B,avocado:R,egg:P,chili:R,lemon:R,feta:R
salad;bowl;lettuce:R,cucumber:R,tomato:R,feta:R,olives:R,lemon:R,chickpeas:B
caesar salad;bowl;lettuce:R,chicken:G,parmesan:R,bread:B,mayo:R,lemon:R,driedfish:S
chicken soup,chicken noodle soup;bowl;noodles:S,chicken:S,stock:S,carrot:S,onion:P,blackpepper:S,lemon:R,scallion:R
tomato soup;bowl;tomatosauce:S,stock:S,cream:S,basil:R,bread:B,garlic:P,cheddar:B
soup;bowl;stock:S,chicken:S,potato:S,carrot:S,onion:P,scallion:R,lemon:R
congee,porridge;bowl;rice:S,stock:S,egg:S,scallion:R,soysauce:R,peanuts:R
pancake,pancakes;plate;batter:P,berries:R,butter:P,honey:R,cream:R
waffle,waffles;plate;batter:B,berries:R,honey:R,cream:R,butter:R
shortcake;plate;batter:B,berries:R,cream:R,butter:B,lemon:R
peanut butter and jelly,pb&j;board;bread:P,peanutsauce:R,berries:S,butter:P,banana:R
french toast;plate;bread:P,egg:P,cream:S,honey:R,berries:R,butter:P
crepe,crepes;plate;batter:P,chocolate:S,banana:R,cream:R,berries:R
apple pie,pie,cobbler;plate;batter:B,apple:B,butter:B,sugar:B,icecream:R,lemon:R
cheesecake;plate;batter:B,cream:B,yogurt:R,berries:R,sugar:B,lemon:B
cake,chocolate cake,brownie,brownies;plate;batter:B,chocolate:B,butter:B,berries:R,cream:R
donut,donuts,doughnut,beignet,beignets,churro,churros;basket;batter:D,sugar:R,chocolate:S,cream:S,lemon:R
banana pudding,pudding;bowl;banana:R,batter:B,cream:S,condensed:S,cashews:P,lemon:R
sundae,ice cream,milkshake;bowl;icecream:R,chocolate:S,banana:R,peanuts:P,berries:R
mango sticky rice,sticky rice;leaf;rice:T,mango:R,coconutmilk:S,sugar:S,sesame:P,lime:R
baklava;board;dough:B,cashews:B,honey:R,butter:B,lemon:R,sugar:B
tiramisu;bowl;batter:B,cream:R,chocolate:R,sugar:R,berries:R,cashews:P`.trim();
const DISH = {}; for (const l of BOOK.split('\n')) { const [names, vessel, comps] = l.split(';'), [name, ...more] = names.split(','); for (const n of [name, ...more]) DISH[n] = { name: n, vessel, comps: comps.split(',').map(c => { const [ing, m] = c.split(':'); return { ing, m }; }) }; }
for (const r of D.STARTERS) { const n = r.name.toLowerCase(); if (!DISH[n]) DISH[n] = { ...r, name: n }; }

// things people ask for that the shelf does not carry: name|kind|shape|color|taste
const EXTRA = {}; `lobster|sea|slab|#e0452e|1200301
scallop,scallops|sea|round|#fbeedd|1200200
oyster,oysters|sea|round|#b9b3a6|3000300
clam,clams,mussel,mussels|sea|round|#e2a35a|2000300
tuna|sea|slab|#c2384a|1000301
octopus|sea|ring|#a04a6b|1000300
catfish,cod,snapper,tilapia,trout,halibut|sea|slab|#f0ddc6|1000200
eel|sea|strip|#5a3a28|1200302
turkey|meat|slab|#d9a878|1000200
ham|meat|slab|#ef9a92|4100201
chorizo|meat|strip|#b8321f|3000323
venison,bison|meat|slab|#6b2f26|1001300
rabbit|meat|slab|#e0b592|1000200
ground beef,meatball,meatballs|meat|round|#7d4330|1000302
quinoa|starch|grain|#e8d6ac|0001000
sweet potato,yam|starch|dice|#e8772e|0300000
barley,oats|starch|grain|#d3b27c|0100000
tempeh,seitan|legume|dice|#c79a62|0000300
jackfruit|fruit|strip|#e9c25a|0200000
dragonfruit,dragon fruit|fruit|dice|#e83e8c|0210000
peach,peaches|fruit|round|#ffab5e|0420000
pear|fruit|round|#d8d86a|0400000
coconut|fruit|crumb|#fffaf0|0200003
passionfruit|fruit|sauce|#f2b51d|0240000
orange,yuzu,grapefruit|fruit|round|#ff9a2e|0240000
cherry,cherries,grapes|fruit|round|#a3123a|0420000
fig,figs,dates|fruit|round|#6d2f4f|0500000
watermelon|fruit|dice|#ff5a6a|0400000
truffle,truffles|veg|crumb|#3a2a22|0001501
kale,arugula|veg|leaf|#3f7a3a|0002000
broccoli,cauliflower|veg|dice|#4f9a45|0001100
asparagus,green beans|veg|strip|#6fae4a|0001100
zucchini,squash,pumpkin|veg|round|#e39a34|0200000
radish,turnip|veg|round|#f07aa0|0002000
fennel,celery,leek|veg|ring|#cfe3a8|0100000
ginger|veg|crumb|#e6c77a|0010020
lemongrass|veg|strip|#cfdc8a|0020000
jalapeno,habanero|veg|ring|#4f9a2f|0100050
sauerkraut|veg|leaf|#e6dca6|3030000
plum|fruit|round|#7a2f6b|0330000
brie,gouda,blue cheese,goat cheese|dairy|round|#f7ecc9|3010303
sour cream|dairy|sauce|#fffdf5|0020003
pesto|sauce|sauce|#5f9a35|2001303
salsa,chimichurri|sauce|sauce|#d8402b|1130020
teriyaki|sauce|sauce|#5b2a14|3300300
sriracha|sauce|sauce|#d92b1c|2120040
mustard|sauce|sauce|#e3b021|2021010
wine|sauce|sauce|#6d1632|0131000
almond,almonds,pecan,pecans,walnut,walnuts,pistachio,pistachios|nut|crumb|#a9713f|0201103
cinnamon,nutmeg|spice|crumb|#a35a2a|0201000
saffron,turmeric|spice|crumb|#f0a51e|0001100
rosemary,thyme,oregano,dill|spice|leaf|#5d8a4a|0002000
jelly,jam|sweet|sauce|#8a2f6b|0520000
caramel,maple syrup,maple|sweet|sauce|#c8781f|0500000
marshmallow,marshmallows|sweet|round|#ffffff|0500000
matcha|sweet|crumb|#7fae3f|0203000
edible gold,gold|spice|crumb|#ffcf3a|0000000`.split('\n').forEach(l => { const [names, kind, shape, color, taste] = l.split('|'); for (const n of names.split(',')) EXTRA[n] = { name: n[0].toUpperCase() + n.slice(1), kind, shape, color, taste: [...taste].map(Number) }; });
const ALIAS = { jerk: 'jerk', berbere: 'berbere', 'peanut butter': 'peanutsauce', waffle: 'batter',  fish: 'whitefish', prawn: 'shrimp', prawns: 'shrimp', beans: 'blackbeans', cheese: 'cheddar', peppers: 'bellpepper', pepper: 'bellpepper', chilies: 'chili', chilli: 'chili', greens: 'collards', mushrooms: 'mushroom', potatoes: 'potato', tomatoes: 'tomato', onions: 'onion', eggs: 'egg', coconut: 'coconutmilk', 'soy sauce': 'soysauce', soy: 'soysauce', bbq: 'bbqsauce', barbecue: 'bbqsauce', broth: 'stock', bananas: 'banana', apples: 'apple', limes: 'lime', lemons: 'lemon', noodle: 'noodles', herbs: 'basil', nuts: 'peanuts', peanut: 'peanuts', cabbages: 'cabbage', plantains: 'plantain', pickle: 'pickles', carrots: 'carrot', strawberry: 'berries', strawberries: 'berries', blueberry: 'berries', blueberries: 'berries', raspberry: 'berries', raspberries: 'berries', shellfish: 'shrimp', steak: 'beef', mayo: 'mayo', paprika: 'smokedpaprika' };
const KNOWN = {}; for (const i of Object.values(D.ING)) KNOWN[i.name.toLowerCase().replace(/[’'`]/g, '')] = i.id; for (const k in ALIAS) KNOWN[k] ||= ALIAS[k];
// if the grocery stocks one spelling of something, every other spelling should find it too
for (const n in EXTRA) { const one = n.replace(/ies$/, 'y').replace(/(sh|ch|s)es$/, '$1').replace(/s$/, ''), hit = KNOWN[n] || KNOWN[one] || KNOWN[one + 's'] || KNOWN[one + 'es'] || KNOWN[one.replace(/y$/, 'ies')]; if (hit) KNOWN[n] = hit; }
Object.assign(KNOWN, { sauerkraut: 'sauerkraut', salsa: 'salsaroja', teriyaki: 'teriyakisauce', maple: 'maplesyrup', wine: 'redwine', gold: 'goldleaf', 'edible gold': 'goldleaf', squash: 'butternutsquash', jelly: 'jam', truffle: 'blacktruffle', truffles: 'blacktruffle', coffee: 'espresso', tea: 'blacktea', prawns: 'shrimp', aubergine: 'eggplant', courgette: 'zucchini', coriander: 'cilantro', garbanzo: 'chickpeas', msg: 'msg' });
const GROUP = { meat: 'meat', dairy: 'dairy', milk: 'dairy', cheese: 'dairy', seafood: 'sea', fish: 'sea', shellfish: 'sea', egg: 'egg', eggs: 'egg', nut: 'nut', nuts: 'nut', spice: 'hot', heat: 'hot', chili: 'hot', garlic: 'allium', onion: 'allium', onions: 'allium' };
const FILLER = new Set('a an the my your our and or but with extra some more lots of in on for from style like very really made that is it to grandmas grandma moms mom mama mamas dads dad uncles aunties best famous favorite classic old new homemade home cooked food dish plate bowl something anything want i please make me purple red green blue black white yellow pink golden giant big little tiny extra super deep secret special double triple'.split(' '));

const flat = t => ' ' + String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').replace(/[^a-z0-9&\- ]+/g, ' , ').replace(/\s+/g, ' ') + ' ';
// longest names first, so "chicken noodle soup" wins over "chicken"
const finder = o => Object.keys(o).sort((a, b) => b.length - a.length); const DISHES = finder(DISH), FOODS = finder({ ...KNOWN, ...EXTRA });
const where = (t, n) => { for (const w of [n, n + 's']) { const k = t.indexOf(` ${w} `); if (k >= 0) return [k, w]; } return null; };
const title = t => t.trim().replace(/\s+/g, ' ').replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase()).replace(/ (And|With|The|Of|In|On|A) /g, m => m.toLowerCase());

function write(wish, s, newId) {
  let t = flat(wish); const custom = {}, bans = [], banTags = new Set(), notes = [];
  // what to leave out
  t = t.replace(/ (?:no|without|hold the|minus|not) ((?:[a-z]+ ?){1,2}?)(?= (?:and|or|but|with|,|please)|$| )/g, (m, x) => { for (const w of [x.trim(), ...x.trim().split(' ')]) { if (GROUP[w]) banTags.add(GROUP[w]); if (KNOWN[w]) bans.push(KNOWN[w]); } return ' , '; }).replace(/ (meat|dairy|egg|nut|onion|garlic)[ -]free /g, (m, x) => { banTags.add(GROUP[x]); return ' '; });
  const word = (...w) => w.some(x => t.includes(` ${x} `));
  if (word('vegan', 'plant-based', 'plant')) ['meat', 'sea', 'egg', 'dairy'].forEach(x => banTags.add(x)); if (word('vegetarian', 'veggie', 'meatless')) ['meat', 'sea'].forEach(x => banTags.add(x));
  if (word('mild')) banTags.add('hot');
  // which dishes
  const found = []; for (const n of DISHES) { const h = where(t, n); if (h) { found.push({ k: h[0], d: DISH[n] }); t = t.slice(0, h[0]) + ' ' + '~'.repeat(h[1].length) + ' ' + t.slice(h[0] + h[1].length + 2); } } found.sort((a, b) => a.k - b.k);
  // which foods
  const wanted = []; for (const n of FOODS) { const h = where(t, n); if (!h) continue; t = t.slice(0, h[0]) + ' ' + '~'.repeat(h[1].length) + ' ' + t.slice(h[0] + h[1].length + 2); if (KNOWN[n]) wanted.push(KNOWN[n]); else { const mine = Object.values(s.custom || {}).find(i => i.name.toLowerCase() === EXTRA[n].name.toLowerCase()); if (mine) wanted.push(mine.id); else { const id = newId(); custom[id] = { ...E.cleanIngredient(EXTRA[n]), id }; wanted.push(id); } } }
  // "with moonroot": something nobody has cooked before
  const odd = t.match(/ (?:with|and|topped with|using) ((?:[a-z]{3,} ?){1,2})/); if (odd) { const w = odd[1].trim().split(' ').filter(x => !FILLER.has(x) && !MODS.some(m => m[0].includes(x))); if (w.length) { const n = w.join(' '), kind = /cheese|curd/.test(n) ? 'dairy' : /sauce|syrup|oil|gravy/.test(n) ? 'sauce' : /powder|spice|dust|salt/.test(n) ? 'spice' : /fish|crab/.test(n) ? 'sea' : /berry|fruit/.test(n) ? 'fruit' : /bread|cake/.test(n) ? 'starch' : 'veg'; const id = newId(); custom[id] = { ...E.cleanIngredient({ name: title(n), kind, shape: kind === 'sauce' ? 'sauce' : kind === 'spice' ? 'crumb' : 'dice', color: '#' + [...n].reduce((a, c) => (a * 33 + c.charCodeAt(0)) >>> 0, 7).toString(16).padStart(6, '8').slice(-6), taste: [0, 1, kind === 'fruit' ? 2 : 0, 1, 1, 0, kind === 'dairy' ? 3 : 0] }), id }; wanted.push(id); notes.push(`${custom[id].name} is new to me, so I guessed its taste.`); } }
  const get = id => custom[id] || E.ing(id, s.custom), bad = id => { const i = get(id); return !i || bans.includes(id) || [...banTags].some(b => E.tagged(i, b)); };
  // the base dish: a blend if two were named, else a cuisine, else something built round the food they named
  let base, blend = false;
  if (found.length) { const last = found.at(-1).d; base = { vessel: last.vessel, comps: last.comps.map(c => ({ ...c })), name: last.name };
    if (found.length > 1 && found[0].d !== last) { blend = true; const carrier = base.comps.filter(c => get(c.ing).kind === 'starch').slice(0, 1), from = found[0].d.comps.filter(c => get(c.ing).kind !== 'starch').slice(0, 5); base.comps = [...carrier, ...from]; for (const c of last.comps) if (base.comps.length < 7 && !base.comps.some(x => x.ing === c.ing) && !['starch', 'meat', 'sea'].includes(get(c.ing).kind)) base.comps.push({ ...c }); } }
  else { const cu = Object.values(D.CUISINES).find(c => t.includes(` ${c.name.toLowerCase().split(' ')[0]} `) || t.includes(` ${c.id} `)), seed = [...flat(wish)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 5), sweet = wanted.some(id => ['sweet', 'fruit'].includes(get(id).kind)) && !wanted.some(id => ['meat', 'sea', 'veg'].includes(get(id).kind)) || word('dessert', 'sweet', 'treat');
    const pool = cu ? D.STARTERS.filter(r => r.cuisine === cu.id) : sweet ? [DISH.pancakes, DISH.pie, DISH.crepe] : [DISH.curry, DISH.poke, DISH['stir fry'], DISH.tacos, DISH.stew, DISH.pasta, DISH.salad]; const b = pool[seed % pool.length]; base = { vessel: b.vessel, comps: b.comps.map(c => ({ ...c })), name: b.name };
    notes.push(cu || wanted.length ? `I built this on ${b.name.toLowerCase()}.` : `I do not know that dish yet, so I started from ${b.name.toLowerCase()}.`); }
  let comps = base.comps.filter(c => !bad(c.ing)); const kept = new Set();
  const main = i => ['meat', 'sea'].includes(i.kind), swap = (test, id) => { const k = comps.findIndex(c => !kept.has(c.ing) && test(get(c.ing))); const m = k >= 0 && get(id).methods.toUpperCase().includes(comps[k].m) ? comps[k].m : E.bestMethod(get(id)); if (k >= 0) comps[k] = { ing: id, m }; else comps.push({ ing: id, m }); };
  for (const id of wanted) { if (bad(id) || comps.some(c => c.ing === id)) { if (!bad(id)) kept.add(id); continue; } const i = get(id); if (main(i)) swap(main, id); else if (i.kind === 'starch' && found.length < 2) swap(x => x.kind === 'starch', id); else if (i.id === 'tofu' || i.id === 'paneer' || i.kind === 'legume') swap(main, id); else comps.push({ ing: id, m: E.bestMethod(i) }); kept.add(id); }
  if (!comps.some(c => main(get(c.ing))) && (banTags.has('meat') || banTags.has('sea')) && base.comps.some(c => main(get(c.ing)))) { const id = ['tofu', 'mushroom', 'chickpeas'].find(x => !bad(x) && !comps.some(c => c.ing === x)); if (id) comps.push({ ing: id, m: E.bestMethod(get(id)) }); }
  // taking dairy out of a creamy dish leaves a hole, so fill it
  if (banTags.has('dairy') && base.comps.filter(c => E.tagged(get(c.ing), 'dairy')).length > 1) for (const id of ['coconutmilk', 'cashews', 'garlic']) if (!bad(id) && !comps.some(c => c.ing === id)) comps.push({ ing: id, m: E.bestMethod(get(id)) });
  const put = (id, m) => { if (!bad(id) && !comps.some(c => c.ing === id)) { comps.push({ ing: id, m: m || E.bestMethod(get(id)) }); kept.add(id); } };
  const used = []; for (const [words, f] of MODS) if (word(...words)) { used.push(words.find(w => word(w))); f({ comps, put, get, main }); }
  // finish it like a cook would: taste, then add or drop one thing at a time
  const rec = c => ({ vessel: base.vessel, comps: c }), look = { ...s.custom, ...custom }, q = c => E.analyse(rec(c), look).quality;
  if (comps.length > 9) comps = [...comps.filter(c => kept.has(c.ing)), ...comps.filter(c => !kept.has(c.ing))].slice(0, 9);
  const sweetDish = comps.some(c => get(c.ing).kind === 'sweet'), helpers = (sweetDish ? ['lemon', 'berries', 'cream', 'mint', 'cashews', 'butter', 'batter'] : ['lime', 'lemon', 'scallion', 'onion', 'garlic', 'cilantro', 'basil', 'cucumber', 'tomato', 'stock', 'soysauce', 'rice', 'bread', 'vinegar', 'mushroom', 'peanuts', 'chickpeas', 'pickles', 'coconutmilk', 'butter', 'parmesan', 'blackpepper']).filter(x => !bad(x));
  for (let n = 0; n < 5; n++) { const now = q(comps); if (now >= 90) break; let best = null; if (comps.length < 9) for (const h of helpers) if (!comps.some(c => c.ing === h)) { const c = [...comps, { ing: h, m: E.bestMethod(get(h)) }], v = q(c); if (v > (best?.v ?? now + 2)) best = { v, c }; } for (const c0 of comps) if (!kept.has(c0.ing) && comps.length > 4 && (blend || !base.comps.some(c => c.ing === c0.ing))) { const c = comps.filter(x => x !== c0), v = q(c); if (v > (best?.v ?? now + 2)) best = { v, c }; } if (!best) break; comps = best.c; }
  // a name: theirs if it is short, else ours
  const plain = String(wish).replace(/[<>]/g, ' ').replace(/[.!?]+$/, '').split(/,| but | with | no | without /i)[0].trim(), ours = title([...used.slice(0, 1), ...(blend ? [found[0].d.name] : []), ...wanted.filter(id => main(get(id))).slice(0, 1).filter(id => !base.name.includes(get(id).name.toLowerCase())).map(id => get(id).name), base.name].join(' '));
  const name = found.length && plain.split(/\s+/).length <= 5 && plain.length <= 32 ? title(plain) : ours;
  if (banTags.size || bans.length) notes.push('I left out what you asked me to.');
  return { recipe: { name: E.text(name, 32) || 'House special', vessel: base.vessel, comps, own: true }, custom: Object.fromEntries(Object.entries(custom).filter(([id]) => comps.some(c => c.ing === id))), note: notes.join(' ') || 'Here is a first draft. Change anything.' };
}
const MODS = [
  [['smoky', 'smoked', 'grilled', 'charred', 'bbq'], x => { const c = x.comps.find(c => x.main(x.get(c.ing))) || x.comps.find(c => x.get(c.ing).kind === 'veg'); if (c && x.get(c.ing).methods.toUpperCase().includes('G')) c.m = 'G'; x.put('smokedpaprika', 'G'); }],
  [['spicy', 'hot', 'fiery', 'spicier'], x => { if (!x.comps.some(c => x.get(c.ing).id === 'chili')) x.put('chili'); else x.put('hotsauce'); }],
  [['crispy', 'fried', 'crunchy', 'deep-fried'], x => { const c = x.comps.find(c => x.get(c.ing).methods.toUpperCase().includes('D')); if (c) c.m = 'D'; else x.put('peanuts'); }],
  [['creamy', 'rich'], x => { x.put('cream'); if (!x.comps.some(c => c.ing === 'cream')) x.put('coconutmilk'); }], [['cheesy'], x => x.put('cheddar')], [['garlicky'], x => x.put('garlic')],
  [['tangy', 'sour', 'zesty', 'bright', 'citrusy'], x => x.put('lime')], [['sweet', 'sticky'], x => x.put('honey')], [['fresh', 'light', 'healthy', 'green'], x => { x.put('cucumber'); x.put('lemon'); }], [['baked', 'roasted'], x => x.comps.forEach(c => { if (x.main(x.get(c.ing)) && x.get(c.ing).methods.toUpperCase().includes('B')) c.m = 'B'; })],
  [['nutty'], x => x.put('peanuts')], [['tropical'], x => { x.put('mango'); x.put('lime'); }], [['vegan', 'vegetarian', 'plant-based', 'veggie'], () => {}],
];
// ---------- a recipe that writes itself while you pick ingredients ----------
const NOUN = { fritters: 'Fritters', pancakes: 'Pancakes', pie: 'Pie', cake: 'Cake', waffles: 'Waffles', sundae: 'Sundae', drink: 'Cooler', parfait: 'Parfait', pizza: 'Pizza', flatbread: 'Flatbread', burrito: 'Burrito', tostada: 'Tostada', tacos: 'Tacos', dumplings: 'Dumplings', rolls: 'Rolls', 'rice bowl': 'Rice Bowl', sushi: 'Sushi', toast: 'Toast', 'hot dog': 'Dog', burger: 'Burger', sandwich: 'Sandwich', 'noodle soup': 'Noodle Soup', noodles: 'Noodles', curry: 'Curry', stew: 'Stew', soup: 'Soup', salad: 'Salad', skewers: 'Skewers', plate: 'Plate' };
const HOW = { G: 'Charred', P: 'Seared', D: 'Crispy', S: 'Braised', T: 'Steamed', B: 'Roasted', R: '' }, VERB = { G: 'Grill', P: 'Pan-fry', D: 'Deep-fry', S: 'Simmer', T: 'Steam', B: 'Bake' };
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1), low = i => i.own ? i.name : i.name.toLowerCase().replace(/^(brazil|swiss|napa|thai|old bay|brussels|turkish|msg|asian|xo|bbq|worcestershire|sichuan|cajun)/, m => m[0].toUpperCase() + m.slice(1));
const one = n => /(ss|us|hummus|molasses|swiss|couscous|asparagus|oats)$/i.test(n) ? n : n.replace(/ies$/, 'y').replace(/(tomato|potato|mango)es$/, '$1').replace(/ves$/, 've').replace(/([^s])s$/, '$1');
const short = i => { const n = i.name.split(' ').length > 2 ? i.name.split(' ').slice(-2).join(' ') : i.name; return i.own ? n : one(n); };
const PLACE = { na: 'North American', la: 'Latin American', ca: 'Caribbean', af: 'African', eu: 'European', me: 'Middle Eastern', sa: 'South Asian', se: 'Southeast Asian', ea: 'East Asian', oc: 'Pacific' };
const near = (a, b) => a.id === b.id ? 1 : a.kind === b.kind && (a.kind === 'starch' ? E.isBase(a) && E.isBase(b) && a.shape === b.shape : ['meat', 'sea', 'dairy', 'nut'].includes(a.kind) && a.shape === b.shape || a.kind === 'veg' && a.model === b.model) ? .5 : 0;
const heft = i => ['meat', 'sea'].includes(i.kind) || E.isBase(i) ? 2 : ['sauce', 'spice'].includes(i.kind) ? 1.4 : 1;
// the classic this most resembles, from 0 (nothing like it) to 1 (exactly it)
function closest(items) { let best = null; if (items.length < 3) return null; for (const n in DISH) { const d = DISH[n]; if (d.items === undefined) d.items = d.comps.map(c => D.ING[c.ing]); const want = d.items.reduce((a, i) => a + heft(i), 0), got = d.items.reduce((a, i) => a + Math.max(0, ...items.map(x => near(x, i))) * heft(i), 0), extra = items.filter(x => !d.items.some(i => near(x, i))).reduce((a, i) => a + heft(i) * .5, 0), v = got / (want + extra); if (!best || v > best.v) best = { v, n: d.name, d }; } return best; }
function origin(items) { const n = {}; for (const i of items) for (const f of i.from || []) if (f !== 'xx') n[f] = (n[f] || 0) + 1 / i.from.length; const top = Object.entries(n).sort((a, b) => b[1] - a[1])[0]; return top && top[1] >= Math.max(1.2, items.length * .28) ? top[0] : null; }
// locked: ingredients whose method the player set by hand. Everything else is chosen to taste best.
function compose(draft, s, { locked = new Set(), vessel = true } = {}) {
  const custom = s.custom || {}, get = id => E.ing(id, custom), comps = draft.comps.filter(c => get(c.ing)).map(c => ({ ...c })), out = { ...draft, comps }; if (!comps.length) return { ...out, name: '', about: '', steps: [], style: 'plate' };
  if (vessel) out.vessel = E.STYLE_VESSEL[E.dishStyle({ ...out, vessel: null }, custom)] || 'plate';
  const q = () => E.analyse(out, custom).quality; for (const c of comps) { if (locked.has(c.ing)) continue; const ways = [...get(c.ing).methods].filter(m => m === m.toUpperCase()); let best = [ways[0] || 'R', -1]; for (const m of ways) { c.m = m; const v = q() + (m === ways[0] ? 1.5 : 0); if (v > best[1]) best = [m, v]; } c.m = best[0]; }
  if (vessel) out.vessel = E.STYLE_VESSEL[E.dishStyle({ ...out, vessel: null }, custom)] || 'plate';
  const style = E.dishStyle(out, custom), items = comps.map(c => get(c.ing)), a = E.analyse(out, custom), hit = closest(items), from = origin(items);
  // the star: something invented, then the priciest main, then whatever is most particular
  const pool = comps.map(c => ({ i: get(c.ing), m: c.m })).filter(x => !E.isBase(x.i) && !['sauce', 'spice'].includes(x.i.kind)), star = pool.find(x => x.i.own) || (E.dishStyle(out, custom) === 'drink' && pool.find(x => x.i.model === 'cup' || x.i.kind === 'fruit')) || [...pool].sort((x, y) => (['meat', 'sea'].includes(y.i.kind) * 9 + (y.i.kind === 'sweet' || y.i.kind === 'fruit' ? a.traits.includes('sweet') * 4 : 0) + y.i.price) - (['meat', 'sea'].includes(x.i.kind) * 9 + (x.i.kind === 'sweet' || x.i.kind === 'fruit' ? a.traits.includes('sweet') * 4 : 0) + x.i.price))[0] || { i: items[0], m: comps[0].m };
  const spice = items.find(i => i.kind === 'spice' && i.id !== 'blackpepper' && i.id !== 'msg') || items.find(i => i.kind === 'sauce' && ['gochujang', 'miso', 'harissa', 'pesto', 'mole', 'bbqsauce', 'honey', 'peanutsauce', 'chimichurri', 'teriyakisauce'].includes(i.id));
  let name; if (hit && hit.v > .93) name = title(hit.n);
  else if (hit && hit.v > .62) { const theirs = hit.d.items.some(i => i.id === star.i.id); name = title(theirs ? `${spice && !hit.d.items.some(i => i.id === spice.id) ? short(spice) : HOW[star.m]} ${hit.n}` : `${short(star.i)} ${hit.n}`); }
  else name = title([spice ? short(spice) : HOW[star.m], items.length < 2 && !E.isBase(star.i) ? star.i.name : short(star.i), items.length < 2 ? '' : style === 'rice bowl' && !items.some(i => /rice/.test(i.id)) ? 'Bowl' : NOUN[style]].join(' '));
  const words = []; for (const w of name.split(/\s+/)) if (!words.some(x => x.toLowerCase().replace(/s$/, '') === w.toLowerCase().replace(/s$/, ''))) words.push(w); while (words.join(' ').length > 32 && words.length > 1) words.shift(); out.name = E.text(words.join(' '), 32);
  const cut = items.filter(i => i.cut).slice(0, 3), steps = []; if (cut.length) steps.push(`Cut the ${list(cut.map(low))}.`);
  for (const m of ['B', 'S', 'T', 'G', 'D', 'P']) { const g = comps.filter(c => c.m === m).map(c => low(get(c.ing))); if (m === 'S') { const dry = comps.filter(c => c.m === m && ['starch', 'legume'].includes(get(c.ing).kind)).map(c => low(get(c.ing))), rest = g.filter(x => !dry.includes(x)); if (dry.length) steps.push(`Boil the ${list(dry)} until tender.`); if (rest.length) steps.push(`Simmer the ${list(rest)}${rest.length > 1 ? ' together until it thickens' : ' gently'}.`); } else if (g.length) steps.push(`${VERB[m]} the ${list(g)}${m === 'S' ? '' : m === 'D' ? ' until golden' : m === 'G' ? ' over high heat, turning once' : m === 'B' ? ' until the edges color' : ''}.`); }
  const raw = comps.filter(c => c.m === 'R').map(c => low(get(c.ing))); if (raw.length) steps.push(`Finish with ${list(raw)}.`); steps.push(style === 'plate' ? `Serve ${out.vessel === 'plate' ? 'on a plate' : `in a ${D.VESSELS[out.vessel].toLowerCase()}`}.` : ['burger', 'sandwich', 'hot dog', 'burrito', 'flatbread', 'tacos', 'rolls', 'sushi', 'toast', 'tostada'].includes(style) ? 'Put it together and serve right away.' : `Serve hot from the pass, ${out.vessel === 'plate' ? 'on a plate' : out.vessel === 'board' ? 'on a board' : `in a ${D.VESSELS[out.vessel].toLowerCase()}`}.`.replace('hot from the pass, ', ['salad', 'drink', 'sundae', 'parfait'].includes(style) ? 'cold, ' : 'hot, '));
  const feel = a.traits.filter(t => ['spicy', 'tangy', 'rich', 'sweet', 'smoky', 'crispy'].includes(t)).slice(0, 2), near2 = hit && hit.v > .5 && hit.v <= .93 ? ` It leans on ${hit.n}.` : ''; const noun = (NOUN[style] || 'Plate').toLowerCase().replace('dog', 'hot dog').replace('cooler', 'cold drink');
  const lead = `${feel.join(', ') || 'simple'} ${noun}`; out.about = `${/^[aeiou]/.test(lead) ? 'An' : 'A'} ${lead}`.replace(/^An? (.*s)$/, (m, x) => x[0].toUpperCase() + x.slice(1)) + `${from ? `, with ${PLACE[from]} flavors` : ''}.${near2}`;
  return { ...out, steps, style, like: hit && hit.v > .5 ? hit.n : '' };
}
// what would make this better? Tastes every sensible ingredient and keeps the best few.
function suggest(draft, s, n = 4, stockOnly) {
  const custom = s.custom || {}, items = draft.comps.map(c => E.ing(c.ing, custom)).filter(Boolean); if (!items.length || items.length > 9) return []; const now = E.analyse(draft, custom), sweet = now.traits.includes('sweet') || items.some(i => i.tags.includes('dessert')) && !items.some(i => ['meat', 'sea', 'veg'].includes(i.kind)), from = new Set(items.flatMap(i => i.from || []).filter(f => f !== 'xx')), hit = closest(items), wish = new Set(hit && hit.v > .35 ? hit.d.items.map(i => i.id) : []), out = [];
  for (const i of Object.values(D.ING)) { if (draft.comps.some(c => c.ing === i.id) || i.price > 3.5 || (sweet ? ['meat', 'sea', 'legume', 'egg'].includes(i.kind) || i.kind === 'veg' && !['mint', 'ginger', 'basil'].includes(i.id) || ['sauce', 'spice'].includes(i.kind) && !i.tags.includes('dessert') && !['cinnamon', 'cardamom', 'nutmeg', 'coconutmilk'].includes(i.id) || i.kind === 'starch' : i.kind === 'sweet' && i.id !== 'honey') || !(i.from.includes('xx') || i.from.some(f => from.has(f)) || wish.has(i.id)) || (stockOnly && !stockOnly(i))) continue; const m = E.bestMethod(i), a = E.analyse({ ...draft, comps: [...draft.comps, { ing: i.id, m }] }, custom), v = a.quality - now.quality + (wish.has(i.id) ? 5 : 0) - i.price * .5; if (v > 1) out.push({ i, m, v, up: a.quality - now.quality }); }
  const seen = {}; return out.sort((a, b) => b.v - a.v).filter(x => (seen[x.i.kind] = (seen[x.i.kind] || 0) + 1) <= 2).slice(0, n);
}
function complete(draft, s, opts) { let d = compose(draft, s, opts); for (let k = 0; k < 7 && d.comps.length < 8; k++) { if (E.analyse(d, s.custom).quality >= 88) break; const x = suggest(d, s, 1)[0]; if (!x) break; d = compose({ ...d, comps: [...d.comps, { ing: x.i.id, m: x.m }] }, s, opts); } return d; }
globalThis.CHEF = { compose, suggest, complete, closest,  write, dishes: Object.keys(DISH).length, DISH };
})();
