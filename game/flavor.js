// What every food is like to eat: its type, its aromas, its texture, what is in it, and the job it does in a dish.
// No drawing and no saving here, so Node can test it. Numbers are for 100 grams, ready to eat, and rounded.
(() => {
// aroma: how a guest would say it | color | when you notice it: 0 first, 1 in the middle, 2 at the end
const AROMA = {}; `citrus|orange peel|#ffb02e|0
lemon|fresh lemon|#ffe14a|0
lime|lime zest|#a8d94a|0
mint|cool mint|#5fd6a8|0
flower|flowers|#e7a3e0|0
rose|rose petals|#f283a6|0
grass|cut grass|#7cc24f|0
herb|green herbs|#4fa64a|0
anise|sweet licorice|#b7c98a|0
pine|pine woods|#4f8a63|0
cucumber|cool cucumber|#a5dfa0|0
tropic|ripe tropical fruit|#ffa53a|0
pineapple|sharp pineapple|#ffd23a|0
berry|dark berries|#8a3a86|0
redberry|red berries|#ee4a5f|0
apple|crisp apple|#b6d957|0
peach|ripe peach|#ffb487|0
cherry|almond and cherry|#c33a55|0
melon|sweet melon|#9fe08a|0
grape|ripe grapes|#8f63b5|0
banana|ripe banana|#ffe07a|0
vinegar|sharp vinegar|#d9c9a0|0
mustard|a mustardy sting|#e0b52a|0
ginger|fresh ginger|#e8c66a|0
pepper|cracked pepper|#6d6259|0
tomato|ripe tomato|#ef5138|1
onion|sweet onion|#e3c9d8|1
garlic|garlic|#f0e6c8|1
cabbage|sweet cabbage|#b9d48b|1
corn|sweet corn|#ffd75a|1
bean|creamy beans|#b98f6a|1
grain|plain warm grain|#ead9b0|1
bread|fresh bread|#e0ae6a|1
squash|sweet squash|#f0953a|1
carrot|sweet carrot|#f58a3a|1
potato|baked potato|#d9b878|1
butter|butter|#ffe28a|1
milk|fresh milk|#fff6e6|1
sour|sour cream|#f5f0e0|1
cheese|aged cheese|#f2c14a|1
barnyard|a cheese cellar|#cfc59a|1
egg|egg yolk|#ffc73a|1
coconut|coconut|#fbf3e4|1
nut|roasted nuts|#c58a4f|1
sesame|toasted sesame|#d8b47a|1
honey|honey|#f5ae2e|1
vanilla|vanilla|#f3e2b8|1
spice|warm baking spice|#b5652e|1
cumin|earthy cumin|#a8752e|1
curry|a curry kitchen|#e0a021|1
chile|fruity chili|#e8402c|1
chicken|roasted bird|#e0a765|1
pork|sweet pork|#eaa08c|1
lamb|lamb fat|#b9705a|1
fish|clean fish|#a9c9d6|1
oilfish|rich oily fish|#7f9fb0|1
shell|sweet shellfish|#f5a58a|1
wine|wine|#9c2f4f|1
tea|black tea|#a0622e|1
raisin|raisins and dates|#7d3f2c|1
beef|browned beef|#8c4a30|2
game|deep red game|#6e2f2a|2
iron|blood and iron|#6d2230|2
smoke|wood smoke|#8d8580|2
char|a charred edge|#4d3f3a|2
toast|toast|#b87a3a|2
caramel|caramel|#cf7f2c|2
cocoa|dark cocoa|#5a3220|2
coffee|roasted coffee|#3f261a|2
earth|damp earth|#7a5b43|2
mushroom|forest mushrooms|#96785c|2
soy|deep soy|#4a2a1e|2
funk|a fermented edge|#a0803c|2
sea|the sea|#4f9db0|2
seaweed|seaweed|#3a6b57|2
malt|malt|#a5703a|2
molasses|dark molasses|#4a2418|2
bitter|a clean bitterness|#7d8f4a|2`.split('\n').forEach(l => { const [id, name, color, at] = l.split('|'); AROMA[id] = { id, name, color, at: +at }; });

// type | grams on a plate | what it does in a dish | why it works
const TYPE = {}; `poultry|Poultry|120|The mild center of the plate. It carries whatever you put on it.|Lean meat has little fat to protect it, so a minute too long turns it dry.
redmeat|Red meat|120|The deep, savory center that everything else leans on.|Browning above about 300°F (150°C) makes hundreds of new flavors. That is the Maillard reaction.
game|Game and wild meat|120|A darker, stronger center than beef or chicken.|Animals that move a lot have more myoglobin, which makes the meat red and the taste deeper.
cured|Cured meat|35|Salt, smoke and fat in one slice. A little seasons the whole dish.|Salt pulls out water, and time turns protein into savory glutamate.
sausage|Sausage|90|Meat that brings its own seasoning and its own fat.|Salt makes ground meat sticky, and that is why a good sausage snaps.
offal|The other cuts|90|Strong flavor or rich texture that plain muscle does not have.|Tongue, tripe and feet are full of collagen. Slow, wet heat melts it into gelatin.
whitefish|White fish|120|A clean, gentle center that lets sauce and citrus do the talking.|Fish muscle is held together by very little collagen, so it flakes at a low heat.
oilyfish|Oily fish|110|A rich center. It wants something sour beside it.|The fat is mostly unsaturated. It stays soft when it is cold, and it turns stale sooner.
shellfish|Shellfish|90|Sweet, briny bites that cook in minutes.|They hold free amino acids such as glycine, which taste sweet to us.
squid|Squid, octopus and snails|90|Chew, and a clean taste of the sea.|Cook it under two minutes or over forty. In between, the collagen has tightened and not yet melted.
roe|Fish eggs|15|Small bursts of salt at the very end.|Each egg is a bag of brine and oil that breaks between your teeth.
driedsea|Preserved seafood|15|The sea, turned up. It seasons more than it feeds.|Drying and salting concentrate glutamate and inosinate, which make each other taste stronger.
egg|Eggs|60|Binds, thickens, or spills into a sauce of its own.|The white sets before the yolk does, at around 145°F (63°C). That gap is the runny yolk.
freshcheese|Fresh cheese|45|Cool, milky relief from heat and spice.|Little or no aging, so it keeps its water and its mild taste. Cheeses set with acid hold their shape in a pan.
meltcheese|Melting cheese|35|Pulls everything together as it melts.|Warm fat loosens and the protein net stretches. Too much heat squeezes the fat out.
hardcheese|Aged cheese|20|A savory hit, grated on at the end.|Months of aging free glutamate from milk protein. The crunchy bits are amino acid crystals.
cream|Butter and cream|20|Makes things lush and carries flavor to every corner of your mouth.|Many aromas dissolve in fat and not in water, so fat holds on to them longer.
cultured|Sour milk|50|Cool and sour at once, so it calms chili and lifts rich meat.|Casein in milk pulls capsaicin off your tongue. Water only moves it around.
milk|Milk|60|Softens and rounds whatever it touches.|Its sugar, lactose, browns gently. Cook it slowly, or the protein catches on the pan.
rice|Rice|150|The quiet base that soaks up everything else.|One starch makes it fluffy and another makes it sticky. Each rice has its own share of the two.
grain|Grains|140|A base with more chew and more flavor than white rice.|The bran is still on many of them. That is where most of the fiber is, and the nutty taste.
porridge|Porridge and dough|150|A soft, warm base made for scooping.|Starch grains swell with water and burst, and that is what thickens the pot.
noodle|Noodles and pasta|150|Carries sauce in every gap and makes the bowl a meal.|Starch on the outside melts a little and glues the sauce on. Save the water.
bread|Bread|60|Something to hold, tear and wipe the plate with.|Yeast makes gas, gluten holds it, and the hot oven sets it in place.
flatbread|Flatbread|60|Plate, spoon and wrapper, all in one.|It is thin, so it cooks in a minute or two and picks up dark, toasty spots.
pastry|Pastry|60|Crisp, buttery layers around something soft.|Water in the fat turns to steam and pushes the layers apart.
root|Starchy roots|150|Filling and mild. It drinks up sauce in a pot and goes crisp in a fryer.|Boil first and fry after: the rough, starchy outside turns into crust.
bean|Beans and lentils|120|Protein, creaminess and staying power without any meat.|Next to rice or corn, they supply the amino acids the grain is short of.
soyfood|Soy and wheat protein|110|A blank, sturdy center that drinks up marinade.|Press out the water first. Sauce can only go in where water has come out.
allium|The onion family|30|The backbone. Most of the world’s savory cooking starts here.|Cutting breaks cells and makes sharp sulfur compounds. Heat turns them sweet.
greens|Leafy greens|50|Something fresh and a little bitter against the rich parts.|They are mostly water, so a mountain becomes a spoonful. Add them last.
cabbage|The cabbage family|70|Crunch when raw, sweetness when browned.|Overcooking releases sulfur, and that is the smell people blame on the vegetable.
rootveg|Root vegetables|60|Sweetness and body from under the ground.|Roots store sugar for the plant. Roasting drives off water and browns it.
fruitveg|Juicy vegetables|70|Juice and brightness, so the dish does not sit heavy.|Botanically these are fruits. They hold sugar, acid and a great deal of water.
chili|Chilies|10|Heat that wakes up everything around it.|Capsaicin fools the nerve that senses real heat. Most of it sits in the pale ribs and not the seeds.
mushroom|Mushrooms|50|Meaty depth without any meat.|They are full of natural glutamate. Cook the water out first, and then they brown.
shoot|Stems and shoots|50|Snap, and a clean green taste.|The tips are the youngest part, so they cook fastest. Put the thick ends in first.
pod|Pods and peas|60|Sweet little pops of green.|Their sugar starts turning to starch once they are picked, so fresh or frozen beats old.
seaveg|Sea vegetables|10|The taste of the sea and a deep savory base.|Kelp is where the chemist Kikunae Ikeda found glutamate in 1908, and he named the taste umami.
herb|Fresh herbs|6|The bright last word. Most go on after the heat.|Their oils are light and fly off when heated. That is why the kitchen smells so good and the pot less so.
pickle|Pickles and ferments|25|Sour crunch that cuts straight through fat.|Salt holds back most bacteria and lets the sour-making ones through.
aromatic|Aromatic roots|6|Perfume and a warm bite at the start of the pot.|Crush them. The more cells you break, the more comes out.
citrus|Citrus|15|The sour that makes everything else taste clearer.|Acid makes your mouth water, and that washes fat away between bites.
tropical|Tropical fruit|60|Sweet and sour together, so it loves chili and salt.|Some, like papaya and pineapple, hold enzymes that break down meat and stop gelatin setting.
berry|Berries|50|Little bursts of sweet and sour color.|Their red and blue come from anthocyanins, which change color with acid.
stonefruit|Stone fruit|70|Soft, perfumed sweetness that grills very well.|They go on softening after picking, but they only get sweet on the tree.
orchard|Apples, pears and their cousins|70|Crisp sweetness, or soft and spiced when baked.|Pectin in the skin and core is what makes jam set.
melon|Melons|100|Cold, clean sweetness. A rest for the mouth.|More than nine tenths water, and a pinch of salt makes them taste sweeter.
dried|Dried fruit|20|Small, dark, chewy pieces of sweetness.|With the water gone, the sugar is four or five times as concentrated.
nut|Nuts|15|Crunch and richness in the same bite.|Toast them. Dry heat wakes up their oils and doubles the flavor.
seed|Seeds|8|A light crunch and a toasty finish.|They are packed with oil to feed a new plant. Heat turns it fragrant.
saltsauce|Salty, savory sauces|12|Salt and depth in one pour.|Months of fermenting break protein into glutamate. It is salt that also tastes of something.
chilisauce|Chili sauces and pastes|12|Heat with flavor behind it, not only fire.|Fermenting or frying the chili first gives it sweetness and funk.
soursauce|Vinegars and sour sauces|10|A sharp edge that wakes a flat dish.|If there is enough salt and it still tastes dull, it is almost always short of acid.
creamsauce|Rich and creamy sauces|25|Smooths the edges and makes the plate feel generous.|Egg yolk or mustard holds oil and water together. That is an emulsion.
oil|Cooking oils|8|Moves heat into the food and carries flavor with it.|Each has a smoke point. Past it, the oil breaks down and tastes burnt.
herbsauce|Green and herb sauces|20|A spoon of garden over something rich.|Oil protects the herbs from air, so they stay green longer.
sweetsauce|Sweet glazes|20|Shine, stickiness and a sweet edge.|Sugar burns fast. Brush it on in the last few minutes.
stock|Stocks|180|The quiet depth under a soup or a sauce.|Bones give gelatin. It feels rich on the tongue with almost no fat.
cookwine|Cooking wine|15|Lifts the brown bits and adds a fruity edge.|Alcohol carries aromas that neither water nor fat can. Some of it stays, even after simmering.
tomatosauce|Tomato sauces|60|Sweet, sour and savory in one red spoon.|Slow cooking drives off water and concentrates natural glutamate.
currypaste|Curry pastes|15|A whole spice rack, already pounded and waiting.|Fry it in fat until it smells strong. Raw paste tastes of raw garlic.
warmspice|Warm spices|1|Sweet warmth without any sugar.|They share aromas with vanilla and clove, so we read them as sweet.
earthspice|Earthy spices|2|The low, dusty note that makes it taste like home somewhere.|Thirty seconds in hot oil wakes them up. A minute can burn them.
peppery|Peppery spices|1|A tingle that makes you look for the next bite.|Pepper’s bite is piperine and not capsaicin, so it fades sooner.
hotspice|Ground chili|2|Steady heat through the whole dish.|Dried chilies taste of raisins and smoke as well as fire.
blend|Spice blends|3|Somebody’s grandmother, in a jar.|Each blend balances warm, earthy, sour and hot, so one spoon does four jobs.
dryherb|Woody and dried herbs|1|A slow, steady perfume for long cooking.|Tough leaves let go of their oil slowly, so they go in early.
sugar|Sugars and syrups|12|Sweetness, and the brown in the crust.|Sugar holds water, so cakes stay soft and glazes stay sticky.
chocolate|Chocolate and cocoa|25|Bitter and sweet, with a melt that fills your mouth.|Cocoa butter melts just below body heat, so it gives way on the tongue.
creamsweet|Creamy sweets|50|Soft, cold or wobbly. The comfort at the end.|Air and fat together are what make it feel light and rich at once.
confection|Candies and pastes|25|A chewy or crackling bite of pure sweetness.|How hot you boil the sugar decides it: soft at 240°F (115°C), brittle at 300°F (150°C).
cookie|Cookies and wafers|30|A sweet crunch under something soft.|Little water and plenty of sugar let them set hard as they cool.
perfume|Sweet flavorings|3|A few drops that change what you think you are tasting.|Most of what we call flavor is smell. These are nearly all smell.`.split('\n').forEach(l => { const [id, name, g, job, why] = l.split('|'); TYPE[id] = { id, name, g: +g, job, why }; });

const FEEL = { crisp: 'crisp', crunchy: 'crunchy', tender: 'tender', firm: 'firm', chewy: 'chewy', flaky: 'flaky', creamy: 'creamy', silky: 'silky', sticky: 'sticky', fluffy: 'fluffy', crumbly: 'crumbly', juicy: 'juicy', springy: 'springy', soft: 'soft', leafy: 'leafy', saucy: 'saucy', dusty: 'fine and dry', grainy: 'grainy', melting: 'melting', slippery: 'slippery', popping: 'popping' };
const FOOD = {}; let type = '';
// id protein/carbohydrate/fat/fiber aromas texture
`@poultry
chicken 27/0/7/0 chicken juicy
duck 19/0/28/0 chicken,game juicy
turkey 29/0/4/0 chicken,grain firm
quail 25/0/14/0 game,chicken tender
guineafowl 28/0/6/0 chicken,pine firm
goose 25/0/22/0 game,butter juicy
chickenwings 27/0/19/0 chicken,caramel sticky
@redmeat
beef 27/0/12/0 beef,toast juicy
pork 27/0/11/0 pork,apple juicy
lamb 25/0/18/0 lamb,herb juicy
goat 27/0/3/0 lamb,earth chewy
veal 26/0/8/0 milk,beef tender
beefshortribs 22/0/35/0 beef,butter melting
porkribs 24/0/25/0 pork,caramel sticky
porkbelly 18/0/38/0 pork,butter melting
groundbeef 25/0/17/0 beef,onion crumbly
groundlamb 24/0/20/0 lamb,cumin crumbly
@game
venison 30/0/3/0 game,pine firm
bison 28/0/7/0 beef,grass juicy
rabbit 30/0/8/0 game,nut tender
ostrich 28/0/4/0 game,beef tender
kangaroo 28/0/2/0 game,iron firm
alligator 30/0/3/0 chicken,fish chewy
@cured
bacon 34/1/40/0 smoke,pork crisp
ham 20/2/8/0 pork,honey tender
chorizo 23/2/38/0 smoke,chile chewy
salami 22/2/33/0 pork,funk chewy
prosciutto 27/0/13/0 pork,nut silky
pancetta 18/1/40/0 pork,pepper crisp
biltong 50/3/5/0 beef,vinegar chewy
lapcheong 21/15/38/0 pork,caramel chewy
jamoniberico 31/0/22/0 nut,pork silky
mortadella 15/3/25/0 pork,spice silky
cornedbeef 18/1/19/0 beef,spice tender
pastrami 21/1/6/0 smoke,pepper tender
spam 13/4/27/0 pork,caramel soft
@sausage
sausage 17/2/27/0 pork,anise juicy
bratwurst 14/3/26/0 pork,spice juicy
merguez 16/2/25/0 lamb,chile juicy
andouille 19/2/22/0 smoke,garlic firm
linguica 17/2/25/0 garlic,smoke juicy
nduja 15/2/45/0 chile,funk creamy
boerewors 15/1/25/0 beef,spice juicy
longganisa 15/10/25/0 garlic,caramel sticky
sucuk 20/2/35/0 cumin,garlic chewy
@offal
blackpudding 14/13/25/0 iron,spice soft
oxtail 30/0/14/0 beef,wine melting
beeftongue 19/0/22/0 beef,milk silky
tripe 12/2/4/0 barnyard,grass chewy
chickenliver 25/1/6/0 iron,wine creamy
chickenfeet 19/0/15/0 chicken,ginger sticky
foiegras 11/5/44/0 butter,iron melting
@whitefish
whitefish 23/0/1/0 fish,cucumber flaky
cod 23/0/1/0 fish,sea flaky
catfish 18/0/7/0 fish,earth tender
tilapia 26/0/3/0 fish,grain flaky
redsnapper 26/0/2/0 fish,nut flaky
halibut 23/0/2/0 fish,butter firm
seabass 24/0/3/0 fish,butter flaky
seabream 24/0/5/0 fish,shell flaky
mahimahi 24/0/1/0 fish,tropic firm
barramundi 22/0/4/0 butter,fish flaky
monkfish 19/0/2/0 shell,fish firm
@oilyfish
salmon 22/0/13/0 oilfish,butter flaky
arcticchar 22/0/9/0 oilfish,nut flaky
tuna 29/0/1/0 oilfish,beef firm
mackerel 24/0/18/0 oilfish,sea flaky
sardines 25/0/11/0 oilfish,lemon tender
herring 23/0/12/0 oilfish,vinegar tender
trout 24/0/7/0 oilfish,earth flaky
swordfish 23/0/8/0 oilfish,char firm
eel 24/0/15/0 oilfish,caramel silky
milkfish 26/0/9/0 oilfish,milk tender
@shellfish
shrimp 24/0/1/0 shell,sea springy
crab 19/0/2/0 shell,butter flaky
lobster 19/0/1/0 shell,milk springy
crawfish 17/0/1/0 shell,earth springy
langoustine 20/0/1/0 shell,honey tender
scallops 21/5/1/0 shell,caramel silky
oysters 9/5/3/0 sea,cucumber slippery
clams 26/5/2/0 sea,shell chewy
mussels 24/7/4/0 sea,wine juicy
cockles 14/5/1/0 sea,pepper chewy
@squid
squid 18/3/1/0 sea,milk springy
octopus 30/4/2/0 sea,char chewy
cuttlefish 32/2/1/0 sea,nut springy
conch 26/2/1/0 shell,lime chewy
abalone 20/8/1/0 shell,seaweed chewy
snails 16/2/1/0 earth,garlic chewy
@roe
tobiko 21/4/6/0 sea,honey popping
salmonroe 29/2/12/0 oilfish,sea popping
caviar 25/4/18/0 sea,butter popping
seaurchin 16/3/5/0 sea,egg creamy
@driedsea
driedfish 60/0/3/0 smoke,sea chewy
anchovies 29/0/10/0 sea,funk melting
smokedsalmon 18/0/4/0 smoke,oilfish silky
saltcod 30/0/1/0 sea,barnyard flaky
driedshrimp 60/2/3/0 shell,funk chewy
bonitoflakes 75/0/3/0 smoke,oilfish crisp
fishcake 12/12/2/0 fish,corn springy
crabsticks 8/15/1/0 fish,honey springy
@egg
egg 13/1/11/0 egg,butter creamy
quaileggs 13/0/11/0 egg,milk creamy
duckegg 13/1/14/0 egg,earth creamy
saltedegg 13/2/14/0 egg,cheese grainy
@freshcheese
mozzarella 22/2/22/0 milk,butter springy
burrata 15/2/25/0 milk,grass creamy
feta 14/4/21/0 sour,lemon crumbly
paneer 19/3/21/0 milk,nut firm
ricotta 11/3/13/0 milk,vanilla fluffy
mascarpone 5/4/45/0 milk,honey creamy
creamcheese 6/5/34/0 sour,milk creamy
goatcheese 18/0/21/0 barnyard,lemon creamy
halloumi 22/2/25/0 milk,mint springy
quesofresco 18/3/24/0 milk,lime crumbly
@meltcheese
cheddar 24/2/33/0 cheese,nut melting
oaxacacheese 23/2/22/0 milk,corn chewy
camembert 20/0/24/0 mushroom,butter creamy
brie 21/0/28/0 butter,mushroom creamy
gouda 25/2/27/0 caramel,butter melting
gruyere 30/0/32/0 nut,onion melting
swisscheese 27/1/31/0 nut,milk melting
pepperjack 24/1/30/0 milk,chile melting
bluecheese 21/2/29/0 barnyard,pepper crumbly
@hardcheese
parmesan 36/4/26/0 cheese,pineapple grainy
pecorino 32/4/27/0 cheese,lamb grainy
manchego 25/1/34/0 cheese,grass firm
cotija 20/4/24/0 cheese,sea crumbly
@cream
butter 1/0/81/0 butter,milk melting
cream 2/3/36/0 milk,butter silky
clottedcream 2/2/63/0 butter,nut creamy
ghee 0/0/99/0 nut,butter melting
@cultured
yogurt 4/5/3/0 sour,milk creamy
skyr 11/4/0/0 sour,vanilla creamy
sourcream 2/5/19/0 sour,butter creamy
labneh 9/4/10/0 sour,lemon creamy
buttermilk 3/5/1/0 sour,grain silky
kefir 3/5/2/0 sour,bread silky
@milk
milk 3/5/3/0 milk,grass silky
@rice
rice 3/28/0/0 grain,milk fluffy
arboriorice 3/28/0/0 grain,butter creamy
basmatirice 4/25/0/0 grain,nut fluffy
stickyrice 2/21/0/1 grain,honey sticky
blackrice 4/34/2/2 grain,berry chewy
wildrice 4/21/0/2 tea,nut chewy
ricecakes 4/50/1/1 grain,toast chewy
@grain
freekeh 4/22/1/4 smoke,grain chewy
buckwheat 3/20/1/3 earth,nut tender
amaranth 4/19/2/2 corn,earth grainy
millet 4/24/1/1 corn,grain fluffy
fonio 2/22/0/1 nut,grass fluffy
teff 4/20/1/3 cocoa,earth grainy
barley 2/28/0/4 malt,grain chewy
oats 2/12/1/2 milk,nut creamy
couscous 4/23/0/1 bread,grain fluffy
bulgur 3/19/0/5 bread,nut chewy
quinoa 4/21/2/3 nut,grass popping
hominy 1/14/1/3 corn,bean chewy
@porridge
cornmeal 2/15/0/1 corn,butter creamy
fufu 2/35/0/2 potato,funk sticky
ugali 3/25/1/2 corn,grain firm
polenta 2/15/0/1 corn,toast creamy
@noodle
noodles 5/25/2/1 grain,egg springy
ricenoodles 2/24/0/1 grain,cucumber slippery
pasta 6/31/1/2 bread,egg firm
orzo 6/31/1/2 bread,butter slippery
shiratakinoodles 0/3/0/3 sea,cucumber springy
eggnoodles 5/25/2/1 egg,bread springy
udon 3/22/0/1 bread,milk chewy
soba 5/21/0/2 earth,grain firm
glassnoodles 0/25/0/0 cucumber,bean slippery
lasagnasheets 6/31/1/2 egg,bread soft
macaroni 6/31/1/2 bread,milk soft
penne 6/31/1/2 bread,nut firm
gnocchi 3/30/1/2 potato,bread soft
dumplingwrap 8/50/1/2 bread,sesame slippery
@bread
bread 9/49/3/3 bread,milk soft
focaccia 8/42/8/2 bread,herb springy
englishmuffin 9/46/2/3 bread,sour springy
pretzel 9/55/3/2 toast,malt chewy
sourdough 9/50/2/3 sour,toast chewy
baguette 9/55/2/2 bread,toast crisp
brioche 9/45/16/1 butter,egg fluffy
ryebread 9/48/3/6 malt,earth firm
cornbread 7/43/10/2 corn,honey crumbly
steamedbun 7/46/2/1 milk,bread fluffy
bagel 10/53/2/2 malt,bread chewy
breadcrumbs 13/72/5/4 toast,grain crunchy
@flatbread
dough 8/48/3/2 bread,char chewy
tortilla 6/45/3/6 corn,toast soft
injera 5/33/1/3 sour,earth springy
lavash 9/56/1/2 toast,bread chewy
naan 9/50/6/2 char,butter fluffy
pita 9/55/1/2 bread,sesame soft
flourtortilla 8/50/8/3 bread,butter soft
paratha 6/45/13/4 butter,toast flaky
ricepaper 4/81/0/0 grain,sea slippery
tortillachips 7/65/23/5 corn,char crunchy
@pastry
croissant 8/46/21/2 butter,toast flaky
puffpastry 7/46/38/2 butter,bread flaky
chouxpuffs 9/23/17/1 egg,butter fluffy
filo 7/53/6/2 toast,butter crisp
waffle 8/33/14/2 vanilla,butter crisp
@root
potato 2/20/0/2 potato,earth fluffy
plantain 1/31/0/2 banana,potato firm
cassava 1/38/0/2 potato,butter firm
sweetpotato 2/21/0/3 squash,caramel creamy
yam 1/27/0/4 potato,grain firm
taro 1/35/0/5 potato,nut sticky
breadfruit 1/27/0/5 bread,potato soft
@bean
blackbeans 9/24/1/9 bean,earth creamy
lentils 9/20/0/8 bean,pepper tender
chickpeas 9/27/3/8 bean,nut firm
blackeyed 8/21/1/6 bean,grass tender
splitpeas 8/21/0/8 bean,grain creamy
natto 19/13/11/5 funk,bean sticky
lupinibeans 16/10/3/3 bean,bitter firm
kidneybeans 9/23/1/7 bean,iron firm
pintobeans 9/26/1/9 bean,toast creamy
whitebeans 10/25/0/6 bean,milk creamy
mungbeans 7/19/0/8 bean,honey tender
pigeonpeas 7/23/0/7 bean,nut,earth firm
favabeans 8/20/0/5 bean,bitter,grass creamy
edamame 12/9/5/5 grass,bean popping
redbeans 8/25/0/7 bean,raisin soft
@soyfood
tofu 14/3/9/1 bean,milk silky
tempeh 20/8/11/5 mushroom,nut firm
seitan 25/8/2/1 bread,soy chewy
friedtofu 17/10/20/4 nut,bean springy
beancurdskin 22/10/12/2 bean,egg chewy
@allium
onion 1/9/0/2 onion,caramel,pepper crunchy
garlic 6/33/1/2 garlic,nut firm
scallion 2/7/0/3 onion,grass crisp
garlicscapes 2/15/0/3 garlic,grass crisp
leek 1/8/0/1 onion,butter silky
shallot 3/17/0/3 onion,garlic crisp
redonion 1/9/0/2 onion,pepper crunchy
chives 3/4/1/3 onion,herb tender
ramps 2/8/0/2 garlic,earth tender
@greens
collards 3/6/1/4 cabbage,earth chewy
spinach 3/4/0/2 grass,iron tender
lettuce 1/3/0/1 cucumber,grass crisp
bokchoy 2/2/0/1 cabbage,grass juicy
purslane 2/4/0/2 lemon,cucumber juicy
taroleaves 3/4/0/2 earth,grass tender
waterspinach 3/3/0/2 grass,milk crisp
kale 3/5/1/4 cabbage,bitter chewy
arugula 3/4/1/2 pepper,nut leafy
watercress 2/1/0/1 mustard,grass leafy
swisschard 2/4/0/2 earth,iron tender
radicchio 1/4/0/1 bitter,wine crisp
endive 1/3/0/3 bitter,cucumber crisp
dandeliongreens 3/6/1/3 bitter,earth leafy
molokhia 4/6/0/3 grass,tea slippery
cassavaleaves 7/8/1/5 grass,nut chewy
callaloo 3/5/0/3 grass,pepper tender
plantainleaves 0/0/0/0 tea,grass leafy
@cabbage
cabbage 1/6/0/3 cabbage,mustard crunchy
broccolini 3/6/0/3 cabbage,honey tender
broccoli 3/7/0/3 cabbage,grass firm
cauliflower 2/5/0/2 cabbage,nut firm
romanesco 3/6/0/3 cabbage,nut,grass crisp
brusselssprouts 3/9/0/4 cabbage,nut,caramel firm
napacabbage 1/3/0/1 cabbage,pepper juicy
redcabbage 1/7/0/2 cabbage,berry crunchy
kohlrabi 2/6/0/4 apple,cabbage crunchy
@rootveg
carrot 1/10/0/3 carrot,honey crunchy
beet 2/10/0/2 earth,honey tender
daikon 1/4/0/2 mustard,cucumber crunchy
radish 1/3/0/2 mustard,pepper crunchy
turnip 1/5/0/2 mustard,cabbage tender
parsnip 1/17/0/4 carrot,spice creamy
rutabaga 1/9/0/2 cabbage,squash tender
celeriac 1/9/0/2 herb,nut firm
jicama 1/9/0/5 apple,potato crunchy
lotusroot 2/16/0/3 potato,cucumber crunchy
waterchestnuts 1/24/0/3 apple,nut crunchy
@fruitveg
tomato 1/4/0/1 tomato,grass juicy
bellpepper 1/6/0/2 grass,honey crisp
okra 2/7/0/3 grass,bean slippery
eggplant 1/9/0/3 earth,bitter silky
cucumber 1/4/0/1 cucumber,melon crisp
corn 3/19/1/2 corn,honey juicy
avocado 2/9/15/7 nut,grass creamy
zucchini 1/3/0/1 cucumber,nut tender
yellowsquash 1/3/0/1 squash,cucumber tender
pumpkin 1/7/0/1 squash,earth creamy
butternutsquash 1/12/0/3 squash,nut creamy
bittermelon 1/4/0/2 bitter,cucumber crisp
chayote 1/5/0/2 cucumber,apple crisp
tomatillo 1/6/1/2 lime,tomato juicy
cherrytomatoes 1/4/0/1 tomato,honey popping
sundriedtomatoes 14/56/3/12 tomato,raisin chewy
roastedpeppers 1/6/0/2 char,honey silky
@chili
chili 2/9/0/2 chile,grass crisp
ghostpepper 2/9/0/2 chile,tropic crisp
hatchchile 2/9/0/2 char,chile tender
padronpepper 1/5/0/2 grass,nut tender
jalapeno 1/7/0/3 grass,chile crisp
habanero 2/9/0/2 tropic,chile crisp
scotchbonnet 2/9/0/2 tropic,peach,chile crisp
thaichili 2/9/0/2 chile,pepper crisp
poblano 1/5/0/2 grass,earth tender
shishito 1/5/0/2 grass,lemon tender
@mushroom
mushroom 3/3/0/1 mushroom,nut juicy
lionsmanemushroom 2/7/0/3 shell,mushroom springy
huitlacoche 2/6/1/3 mushroom,corn soft
shiitake 2/14/0/3 mushroom,smoke chewy
portobello 3/4/0/2 mushroom,beef juicy
oystermushroom 3/6/0/2 mushroom,anise silky
enoki 3/8/0/3 mushroom,cucumber crisp
chanterelle 1/7/1/4 mushroom,peach chewy
porcini 4/5/1/3 mushroom,nut,earth chewy
morel 3/5/1/3 mushroom,smoke,nut springy
blacktruffle 6/13/1/9 earth,mushroom,funk firm
@shoot
rhubarb 1/5/0/2 lemon,redberry crisp
fiddleheads 5/6/0/3 grass,nut tender
samphire 2/4/0/2 sea,grass crunchy
asparagus 2/4/0/2 grass,corn tender
celery 1/3/0/2 herb,cucumber crunchy
fennel 1/7/0/3 anise,cucumber crunchy
bambooshoots 2/3/0/1 corn,earth crunchy
artichoke 3/11/0/5 nut,bitter tender
heartsofpalm 3/5/1/2 nut,lemon tender
nopales 1/3/0/2 lemon,grass slippery
bananablossom 2/10/1/6 bitter,nut flaky
beansprouts 3/6/0/2 grass,cucumber crunchy
@pod
greenpeas 5/14/0/5 grass,honey popping
snowpeas 3/8/0/3 grass,cucumber,honey crisp
greenbeans 2/7/0/3 grass,bean,nut crisp
@seaveg
seaweed 6/5/0/0 seaweed,toast crisp
wakame 3/9/1/1 seaweed,cucumber slippery
kombu 2/10/1/1 seaweed,mushroom firm
seagrapes 1/1/0/1 sea,seaweed popping
@herb
cilantro 2/4/1/3 herb,lemon leafy
basil 3/3/1/2 herb,anise leafy
mint 3/8/1/7 mint,grass leafy
parsley 3/6/1/3 herb,grass leafy
dill 3/7/1/2 anise,grass leafy
thaibasil 3/3/1/2 anise,pepper leafy
shiso 4/8/0/7 mint,spice leafy
epazote 0/7/1/4 pine,lemon leafy
curryleaves 6/19/1/6 curry,lemon leafy
fenugreekleaves 4/6/1/1 caramel,grass leafy
@pickle
kimchi 1/2/1/2 funk,chile crunchy
pickles 0/2/0/1 vinegar,anise crunchy
olives 1/6/11/3 funk,grass firm
sauerkraut 1/4/0/3 vinegar,cabbage crunchy
kimchiradish 1/5/0/2 chile,mustard crunchy
pickledginger 0/7/0/1 ginger,vinegar crisp
capers 2/5/1/3 vinegar,mustard popping
kalamataolives 1/8/15/3 wine,funk firm
@aromatic
ginger 2/18/1/2 ginger,lemon firm
galangal 1/15/1/2 pine,ginger firm
lemongrass 2/25/0/0 lemon,ginger firm
horseradish 1/11/1/3 mustard,earth grainy
wasabi 5/24/1/8 mustard,grass grainy
@citrus
lime 1/11/0/3 lime,flower juicy
lemon 1/9/0/3 lemon,flower juicy
bergamot 1/9/0/2 flower,citrus juicy
orange 1/12/0/2 citrus,honey juicy
bloodorange 1/12/0/2 citrus,redberry juicy
grapefruit 1/11/0/2 citrus,bitter juicy
yuzu 1/9/0/2 lemon,citrus,pine juicy
kumquat 2/16/1/7 citrus,bitter,honey chewy
calamansi 1/9/0/2 lime,citrus juicy
fingerlime 1/9/0/3 lime,pine popping
@tropical
mango 1/15/0/2 tropic,peach juicy
pineapple 1/13/0/1 pineapple,caramel juicy
banana 1/23/0/3 banana,vanilla creamy
salak 1/21/0/2 apple,pineapple crunchy
longan 1/15/0/1 flower,honey juicy
cupuacu 1/11/1/2 cocoa,pineapple creamy
sapodilla 0/20/1/5 caramel,peach grainy
pricklypear 1/10/1/4 melon,redberry juicy
acai 1/4/5/3 berry,cocoa creamy
papaya 0/11/0/2 melon,tropic silky
greenpapaya 1/10/0/2 cucumber,cabbage crunchy
guava 3/14/1/5 tropic,redberry grainy
passionfruit 2/23/1/10 tropic,lemon popping
dragonfruit 1/13/0/3 melon,flower juicy
lychee 1/17/0/1 rose,grape juicy
rambutan 1/21/0/1 grape,flower juicy
durian 1/27/5/4 vanilla,onion creamy
jackfruit 2/23/1/2 banana,pineapple chewy
mangosteen 0/18/1/2 peach,rose juicy
starfruit 1/7/0/3 apple,citrus crisp
kiwi 1/15/1/3 lime,redberry juicy
tamarillo 2/4/0/3 tomato,tropic juicy
soursop 1/17/0/3 pineapple,redberry,coconut creamy
cherimoya 2/18/1/3 vanilla,banana,pineapple creamy
lucuma 1/25/0/1 caramel,squash dusty
baobab 2/80/0/45 lemon,vanilla dusty
ackee 3/3/15/3 egg,nut creamy
coconut 3/15/33/9 coconut,nut chewy
youngcoconut 1/6/4/1 coconut,cucumber slippery
@berry
berries 1/13/0/4 berry,redberry juicy
mulberries 1/10/0/2 berry,honey juicy
gooseberries 1/10/1/4 grape,lemon popping
strawberries 1/8/0/2 redberry,caramel juicy
blueberries 1/14/0/2 berry,flower popping
raspberries 1/12/1/7 redberry,rose soft
blackberries 1/10/0/5 berry,wine juicy
cranberries 0/12/0/4 redberry,bitter popping
cherries 1/16/0/2 cherry,redberry juicy
grapes 1/18/0/1 grape,wine popping
greengrapes 1/18/0/1 grape,apple popping
@stonefruit
peach 1/10/0/2 peach,flower juicy
nectarine 1/11/0/2 peach,citrus juicy
apricot 1/11/0/2 peach,honey soft
plum 1/11/0/1 grape,cherry juicy
umeboshi 1/10/0/3 vinegar,peach soft
@orchard
apple 0/14/0/2 apple,flower crisp
pear 0/15/0/3 apple,honey juicy
asianpear 1/11/0/4 apple,melon crisp
quince 0/15/0/2 apple,rose firm
persimmon 1/19/0/4 honey,spice silky
pomegranate 2/19/1/4 redberry,wine popping
fig 1/19/0/3 honey,berry soft
@melon
watermelon 1/8/0/0 melon,cucumber crisp
cantaloupe 1/8/0/1 melon,flower,honey juicy
honeydew 1/9/0/1 melon,honey juicy
@dried
raisins 3/79/0/4 raisin,wine chewy
dates 2/75/0/8 raisin,caramel sticky
driedmango 2/79/1/2 tropic,honey chewy
prunes 2/64/0/7 raisin,cherry sticky
@nut
peanuts 26/16/49/8 nut,bean crunchy
cashews 18/30/44/3 nut,milk creamy
almonds 21/22/50/12 nut,cherry crunchy
walnuts 15/14/65/7 nut,bitter crunchy
pecans 9/14/72/10 nut,caramel crunchy
pistachios 20/27/45/10 nut,grass crunchy
hazelnuts 15/17/61/10 nut,cocoa crunchy
macadamias 8/14/76/9 butter,nut,coconut crunchy
pinenuts 14/13/68/4 nut,pine soft
chestnuts 3/53/2/5 nut,squash crumbly
brazilnuts 14/12/67/8 nut,earth crunchy
@seed
sesame 18/23/50/12 sesame,nut crunchy
pumpkinseeds 30/11/49/6 nut,squash crunchy
sunflowerseeds 21/20/51/9 nut,grain crunchy
egusiseeds 28/15/47/4 nut,melon grainy
poppyseeds 18/28/42/20 nut,tea popping
chiaseeds 17/42/31/34 grain,nut slippery
@saltsauce
soysauce 8/5/1/1 soy,malt saucy
fishsauce 5/4/0/0 funk,sea saucy
oystersauce 1/11/0/0 soy,sea,caramel saucy
miso 12/26/6/5 soy,funk creamy
blackbeansauce 8/15/5/3 soy,funk,garlic saucy
worcestershire 0/19/0/0 vinegar,molasses saucy
shrimppaste 25/2/3/0 funk,shell sticky
vegemite 25/18/1/7 malt,soy sticky
xosauce 15/10/45/1 shell,chile,smoke chewy
squidink 3/2/0/0 sea,iron silky
@chilisauce
hotsauce 1/2/0/0 vinegar,chile saucy
gochujang 5/45/2/3 chile,malt sticky
chilicrisp 5/12/60/3 chile,onion,toast crunchy
ajvar 1/8/8/3 char,tomato creamy
sriracha 2/19/1/2 chile,garlic,vinegar saucy
sambal 1/10/2/2 chile,vinegar grainy
doubanjiang 6/12/8/4 chile,bean,funk saucy
harissa 3/12/12/5 chile,cumin creamy
yuzukosho 1/5/0/2 citrus,chile,pepper grainy
periperisauce 1/6/12/1 chile,lemon saucy
salsaroja 1/6/0/2 tomato,chile saucy
@soursauce
vinegar 0/0/0/0 vinegar,apple saucy
tamarind 3/63/1/5 raisin,lemon sticky
amba 1/12/4/2 tropic,vinegar,curry saucy
ponzu 3/10/0/0 citrus,soy saucy
ricevinegar 0/0/0/0 vinegar,grain saucy
balsamicvinegar 0/17/0/0 vinegar,raisin saucy
applecidervinegar 0/1/0/0 apple,vinegar saucy
mustard 4/6/4/4 mustard,vinegar saucy
relish 0/35/0/1 honey,vinegar crunchy
pomegranatemolasses 0/65/0/1 redberry,molasses sticky
@creamsauce
coconutmilk 2/3/21/0 coconut,milk silky
peanutsauce 9/20/28/3 nut,chile creamy
tahini 17/21/54/9 sesame,bitter creamy
mayo 1/1/75/0 egg,lemon creamy
tartarsauce 1/8/35/0 egg,vinegar creamy
hollandaise 3/1/55/0 butter,egg,lemon silky
aioli 1/2/70/0 garlic,egg creamy
ranchdressing 1/6/45/0 sour,herb creamy
guacamolemix 2/9/14/6 lime,nut creamy
toum 1/6/70/0 garlic,lemon fluffy
alfredosauce 5/6/25/0 cheese,butter silky
tzatziki 4/5/4/0 sour,cucumber creamy
gravy 2/6/4/0 chicken,toast silky
romesco 4/10/25/4 nut,tomato,char grainy
@oil
oliveoil 0/0/100/0 grass,pepper silky
sesameoil 0/0/100/0 sesame,toast silky
palmoil 0/0/100/0 carrot,flower silky
@herbsauce
pesto 5/6/42/2 herb,cheese,nut creamy
salsaverde 1/6/1/2 lime,herb saucy
chimichurri 1/4/35/2 herb,vinegar,garlic saucy
zhug 2/6/20/3 herb,chile,cumin grainy
@sweetsauce
bbqsauce 1/40/1/1 smoke,molasses sticky
bananaketchup 1/28/0/1 banana,vinegar saucy
kecapmanis 3/60/0/0 soy,molasses sticky
teriyakisauce 6/16/0/0 soy,honey sticky
hoisin 3/44/3/3 soy,spice sticky
ketchup 1/27/0/0 tomato,vinegar,honey saucy
mangochutney 0/60/0/2 tropic,ginger sticky
@stock
stock 2/1/0/0 chicken,onion silky
dashi 1/1/0/0 seaweed,smoke saucy
bonebroth 4/1/0/0 beef,butter silky
coconutwater 1/4/0/1 coconut,melon saucy
@cookwine
mirin 0/43/0/0 honey,grain saucy
sake 0/5/0/0 grain,melon saucy
redwine 0/3/0/0 wine,cherry saucy
whitewine 0/3/0/0 wine,apple saucy
@tomatosauce
tomatosauce 1/7/2/2 tomato,garlic saucy
@currypaste
mole 4/25/16/6 cocoa,chile,raisin silky
tikkapaste 3/12/12/4 curry,tomato creamy
redcurrypaste 3/12/4/5 chile,lemon,funk grainy
greencurrypaste 2/10/4/5 herb,chile,lime grainy
@warmspice
cinnamon 4/81/1/53 spice,caramel dusty
nutmeg 6/49/36/21 spice,nut dusty
cloves 6/66/13/34 spice,anise,bitter dusty
cardamom 11/68/7/28 pine,citrus,spice dusty
staranise 18/50/16/15 anise,spice firm
saffron 11/65/6/4 honey,grass,iron silky
@earthspice
curry 14/56/14/53 curry,cumin dusty
cumin 18/44/22/11 cumin,lemon dusty
turmeric 10/67/3/23 earth,ginger dusty
achiote 13/60/3/20 earth,flower,pepper dusty
asafoetida 4/68/1/4 onion,funk dusty
corianderseed 12/55/18/42 citrus,nut,flower dusty
carawayseeds 20/50/15/38 anise,bread crunchy
nigellaseeds 18/35/36/10 onion,pepper,herb crunchy
mustardseed 26/28/36/12 mustard,nut popping
@peppery
blackpepper 10/64/3/25 pepper,pine dusty
grainsofparadise 10/65/3/25 pepper,citrus,ginger dusty
longpepper 10/64/3/25 pepper,spice,earth dusty
juniperberries 4/33/16/10 pine,citrus soft
sichuanpepper 10/64/3/25 citrus,pepper,flower dusty
sumac 5/71/15/25 lemon,wine dusty
@hotspice
smokedpaprika 14/54/13/35 smoke,chile dusty
ajiamarillo 1/9/0/2 tropic,chile,carrot creamy
gochugaru 12/56/17/27 chile,smoke,honey dusty
cayenne 12/57/17/27 chile,earth dusty
chipotle 11/50/14/25 smoke,cocoa,chile chewy
anchochili 12/51/8/22 raisin,chile,cocoa chewy
@blend
berbere 13/50/14/25 chile,spice,ginger dusty
jerk 5/25/5/10 spice,chile,herb dusty
hawaij 12/55/12/25 cumin,pepper,curry dusty
garammasala 15/50/15/25 spice,cumin,pepper dusty
cajunseasoning 10/50/8/20 chile,garlic,herb dusty
oldbay 8/45/7/18 herb,pepper,spice dusty
zaatar 12/40/25/20 herb,sesame,lemon grainy
raselhanout 12/55/12/25 spice,rose,cumin dusty
dukkah 18/25/45/12 nut,cumin,sesame crunchy
suyaspice 20/30/35/10 nut,chile,ginger grainy
chaatmasala 8/45/7/18 lemon,cumin,funk dusty
furikake 20/30/25/10 seaweed,sesame,oilfish crisp
togarashi 14/50/17/25 chile,citrus,sesame dusty
everythingseasoning 15/35/35/12 onion,sesame,garlic crunchy
@dryherb
rosemary 3/21/6/14 pine,herb firm
thyme 6/24/2/14 herb,pine,lemon leafy
oregano 9/69/4/43 herb,pepper dusty
sage 11/61/13/40 herb,pine,earth leafy
bayleaf 8/75/8/26 pine,tea firm
lavender 1/10/1/5 flower,pine dusty
msg 0/0/0/0 soy,chicken dusty
@sugar
sugar 0/100/0/0 honey,grain grainy
honey 0/82/0/0 honey,flower sticky
datesyrup 1/75/0/1 raisin,molasses sticky
maplesyrup 0/67/0/0 caramel,pine sticky
molasses 0/75/0/0 molasses,smoke sticky
agave 0/76/0/0 honey,melon sticky
palmsugar 0/95/0/0 caramel,coconut crumbly
piloncillo 0/95/0/0 molasses,honey crumbly
jam 0/65/0/1 redberry,honey sticky
marmalade 0/66/0/1 citrus,bitter,honey sticky
@chocolate
chocolate 5/60/30/6 cocoa,vanilla melting
hazelnutspread 6/60/32/4 cocoa,nut creamy
whitechocolate 6/59/32/0 milk,vanilla,butter melting
darkchocolate 8/46/43/11 cocoa,coffee firm
cocoapowder 20/58/14/33 cocoa,earth dusty
@creamsweet
condensed 8/54/9/0 milk,caramel sticky
icecream 4/24/11/1 vanilla,milk melting
caramel 1/70/12/0 caramel,butter sticky
dulcedeleche 7/55/7/0 caramel,milk creamy
whippedcream 2/12/30/0 milk,vanilla fluffy
custard 4/15/5/0 egg,vanilla silky
batter 6/35/8/1 butter,vanilla,egg fluffy
@confection
nougat 4/80/10/2 nut,honey chewy
marzipan 7/60/20/4 cherry,nut soft
redbeanpaste 5/55/0/5 bean,honey,raisin soft
marshmallows 2/81/0/0 vanilla,honey springy
mochi 3/50/1/1 grain,honey,milk chewy
halva 12/60/22/5 sesame,honey crumbly
turkishdelight 0/89/0/0 rose,honey chewy
sprinkles 0/90/5/0 honey,vanilla crunchy
gelatin 1/14/0/0 redberry,honey slippery
tapiocapearls 0/27/0/0 molasses,grain chewy
meringue 3/80/0/0 vanilla,toast crisp
@cookie
kataifi 7/55/7/2 toast,bread crisp
stroopwafel 4/65/19/1 caramel,spice chewy
cookies 5/65/22/2 butter,vanilla,toast crunchy
grahamcrackers 7/78/10/3 honey,toast crunchy
ladyfingers 9/70/5/1 egg,vanilla,bread crisp
@perfume
vanilla 0/13/0/0 vanilla,wine saucy
matcha 30/39/5/38 grass,tea,seaweed dusty
pandan 1/5/0/2 vanilla,grass,coconut leafy
ube 1/27/0/4 vanilla,nut,squash creamy
espresso 0/2/0/0 coffee,caramel saucy
blacktea 0/0/0/0 tea,malt saucy
rosewater 0/0/0/0 rose,flower saucy
goldleaf 0/0/0/0 grain crisp`.split('\n').forEach(l => {
  if (l[0] === '@') { type = l.slice(1); return; } const [id, n, a, feel] = l.split(' '), [p, c, f, b] = n.split('/').map(Number); FOOD[id] = { type, p, c, f, b, aroma: a.split(','), feel };
});
globalThis.FLAVORDATA = { AROMA, TYPE, FEEL, FOOD };
})();
