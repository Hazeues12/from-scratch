// What the world drinks. The brands are made up. The drinks, the places and the facts are real.
(() => {
const D = DATA, slug = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
// everything that can go in a glass: id | name | color | cost of a glassful | tastes of
const PART = D.PART = {}; `ice|Ice|#dff0ee|.02|cold
water|Water|#cfe8f2|.02|clean
soda|Soda water|#e8f6f6|.08|fizzy
tonic|Tonic|#e6f4ec|.2|bitter fizzy
cola|Cola|#3a1a10|.2|sweet fizzy
lemonlime|Lemon-lime soda|#e4f2c4|.2|sweet fizzy
orangesoda|Orange soda|#ff8a1e|.2|sweet fizzy
rootbeer|Root beer|#4a2212|.22|sweet fizzy
gingerbeer|Ginger beer|#e6c878|.25|spicy fizzy
creamsoda|Cream soda|#f0c890|.22|sweet fizzy
grapesoda|Grape soda|#6a2a8a|.2|sweet fizzy
redsoda|Red cream soda|#d8203a|.22|sweet fizzy
energy|Energy drink|#c8e83a|.5|sour fizzy
malt|Dark malt|#4a2814|.3|sweet rich
espresso|Espresso|#3a1c10|.35|bitter strong
coffee|Black coffee|#4a2818|.2|bitter
icedcoffee|Cold coffee|#5a3220|.25|bitter cold
milk|Steamed milk|#e6c49c|.2|creamy
coldmilk|Cold milk|#fbf4e6|.18|creamy
foam|Milk foam|#fff8ec|.08|creamy
oatmilk|Oat milk|#e2d2b0|.28|creamy
condensed|Condensed milk|#f6e2b0|.15|sweet creamy
cream|Cream|#fff4dc|.2|creamy
whip|Whipped cream|#fffaf2|.12|sweet creamy
chocolate|Melted chocolate|#4a2014|.35|sweet rich
cocoa|Cocoa|#6a3a22|.25|sweet rich
blacktea|Black tea|#a84a1e|.1|bitter
greentea|Green tea|#b8c85a|.12|clean
matcha|Matcha|#6f9f36|.5|bitter
milktea|Milk tea|#c89466|.2|creamy
thaitea|Orange tea|#e07028|.2|sweet spicy
mint|Mint and sugar|#8fc078|.12|cold
chai|Spiced tea|#b06a38|.2|spicy
hibiscus|Hibiscus|#a8143c|.15|sour
rooibos|Red bush tea|#b8431e|.15|clean
mate|Mate|#7a8a3a|.2|bitter
barley|Barley tea|#c89a4a|.08|clean
butterbrick|Butter tea|#e0b078|.25|salty creamy
buttertea|Salted butter|#f6dc8a|.15|salty creamy
boba|Tapioca pearls|#2a1410|.2|sweet
orange|Orange juice|#ffb52e|.35|sweet sour
lemon|Lemon juice|#f6ec8a|.2|sour
lime|Lime juice|#cfe68a|.2|sour
grapefruit|Grapefruit juice|#ff9a86|.35|bitter sour
apple|Apple juice|#e8c04a|.3|sweet
pineapple|Pineapple juice|#ffd84a|.35|sweet sour
mango|Mango pulp|#ffa826|.45|sweet
guava|Guava juice|#ff8a90|.4|sweet
passion|Passion fruit|#f0a81e|.45|sour
tomato|Tomato juice|#c8321e|.3|salty
watermelon|Watermelon juice|#ff5a6e|.3|sweet
pomegranate|Pomegranate juice|#a81434|.5|sour
cranberry|Cranberry juice|#c8203e|.35|sour
berry|Berry purée|#8a1e4a|.45|sweet sour
peach|Peach purée|#ffb888|.45|sweet
beet|Beet juice|#8a1440|.3|sweet
carrot|Carrot juice|#ff8424|.25|sweet
greens|Pressed greens|#4a9038|.35|clean
cucumber|Cucumber|#b8dc98|.2|clean
ginger|Ginger juice|#ecd488|.2|spicy
coconutwater|Coconut water|#eef4ee|.4|clean
coconut|Coconut cream|#fffaf0|.35|creamy sweet
sugarcane|Sugarcane juice|#d8d878|.2|sweet
tamarind|Tamarind|#8a4a20|.2|sour
horchata|Rice milk|#f2e6d0|.2|sweet creamy
yogurt|Yogurt|#fdf8ee|.25|sour creamy
kefir|Kefir|#f6f0e0|.25|sour
almond|Almond syrup|#f2e6cc|.25|sweet
rosewater|Rose syrup|#f08aa8|.2|sweet
grenadine|Pomegranate syrup|#d8142e|.15|sweet
syrup|Sugar syrup|#f6eccc|.05|sweet
caramel|Caramel|#c87a26|.15|sweet
honey|Honey|#eaa41e|.2|sweet
vanilla|Vanilla ice cream|#fff2cc|.35|sweet creamy
strawberry|Strawberry ice cream|#ff9ab0|.35|sweet creamy
ube|Ube cream|#8a5ac8|.4|sweet creamy
avocado|Avocado|#a8c860|.5|creamy
kvass|Rye kvass|#8a5a2a|.2|sour
kombucha|Kombucha|#e0a868|.35|sour fizzy
lager|Lager|#f2c232|.4|bitter fizzy
ale|Pale ale|#e08a2a|.45|bitter fizzy
wheatbeer|Wheat beer|#f2cc6a|.45|clean fizzy
stout|Stout|#24120c|.5|bitter rich
sourbeer|Sour cherry beer|#a82034|.6|sour fizzy
cider|Cider|#eebc4a|.4|sour fizzy
head|Foam on top|#fff6e0|.02|creamy
redwine|Red wine|#7a1028|.7|bitter rich
whitewine|White wine|#f2e6a0|.65|sour clean
rose|Rosé|#ffb0a0|.65|clean
bubbles|Sparkling wine|#f8e8a8|.8|fizzy sour
port|Port|#6a0e20|.8|sweet rich
sake|Sake|#f4f6ec|.7|clean
makgeolli|Cloudy rice wine|#f6f0e2|.45|sour creamy
soju|Soju|#eef4f4|.4|strong
mead|Mead|#eebe50|.6|sweet
rum|White rum|#f0f2ec|.6|strong
darkrum|Dark rum|#6a2f1a|.65|strong rich
cachaca|Cachaça|#eef0dc|.5|strong
tequila|Tequila|#f2eed0|.7|strong
vodka|Vodka|#eef4f8|.5|strong
gin|Gin|#e8f2ee|.6|strong bitter
whiskey|Whiskey|#c87a24|.7|strong rich
brandy|Brandy|#b8601e|.7|strong
pisco|Pisco|#f4f2de|.65|strong
bitter|Bitter orange|#ff5a26|.55|bitter
dryvermouth|Dry vermouth|#ece6b8|.45|herby dry
vermouth|Sweet vermouth|#8a2a1e|.45|sweet bitter
triple|Orange liqueur|#ffd9a0|.55|sweet strong
anise|Anise spirit|#f2f6f0|.5|strong
coffeeliq|Coffee liqueur|#2e1610|.5|sweet strong
eggwhite|Egg white|#fffdf4|.12|creamy
hotsauce|Hot sauce|#d0321a|.05|spicy
salt|Salted rim|#ffffff|.02|salty`.split('\n').forEach(l => { const [id, name, color, cost, tastes] = l.split('|'); PART[id] = { id, name, color, cost: +cost, tastes: tastes.split(' ') }; });

const KIND = D.DRINKKIND = { coffee: 'Coffee', tea: 'Tea', soft: 'Soft drinks', juice: 'Juices & coolers', milk: 'Milky & sweet', beer: 'Beer & cider', wine: 'Wine & rice wine', mixed: 'Cocktails', zero: 'No alcohol, still fun' };
// brand name | what it really is | where | kind | price | parts and how much of the glass | a true thing about it
D.DRINKS = {}; `Bean Awake|Espresso|Italy|coffee|1.75|espresso 3|Luigi Bezzera of Milan patented the machine in 1901, because his workers’ coffee breaks took too long.
Latte Da|Caffè latte|Italy|coffee|2.5|espresso 3,milk 5,foam 1|Order a latte in Italy and you get a glass of milk. That is all the word means.
Froth Monk|Cappuccino|Italy|coffee|2.5|espresso 3,milk 3,foam 3|Named for the brown robes of Capuchin monks. Italians rarely drink one after eleven in the morning.
Even Steven|Cortado|Spain|coffee|2.25|espresso 4,milk 4|Cortado means cut. The milk is only there to cut the bitterness.
Down Underdog|Flat white|Australia|coffee|2.5|espresso 4,milk 5|Australia and New Zealand both say they made it first, in the 1980s. Nobody has settled it.
Watered Down Hero|Americano|Italy|coffee|2|espresso 3,water 5|The usual story is American soldiers in wartime Italy, adding water to make it taste like home.
Mocha Doin’|Mocha|Yemen|coffee|2.75|chocolate 2,espresso 3,milk 4|Mocha was a port in Yemen that sold coffee to the world. Chocolate had nothing to do with it.
Drip Drip Hooray|Filter coffee|Germany|coffee|1.75|coffee 8|Melitta Bentz invented the paper filter in Dresden in 1908, using her son’s school blotting paper.
Old Grounds|Turkish coffee|Turkey|coffee|2.25|coffee 6|You leave the grounds in the cup, and somebody at the table will read your future in them.
Phin and Bones|Vietnamese iced coffee|Vietnam|coffee|2.75|condensed 2,espresso 4,ice 2|Fresh milk was scarce, so they used canned. Vietnam is the second-largest coffee grower in the world.
Yolk’s On You|Egg coffee|Vietnam|coffee|3|coffee 4,eggwhite 2,condensed 2|Nguyen Van Giang whipped egg yolk into coffee in Hanoi in 1946, when there was no milk to be had.
Goat’s Discovery|Buna|Ethiopia|coffee|2.25|coffee 7|Legend gives coffee to a goatherd named Kaldi, whose goats danced after eating the berries. Coffee really does grow wild in Ethiopia.
Pot of Gold|Café de olla|Mexico|coffee|2.25|coffee 6,caramel 1|Boiled in a clay pot with cinnamon and dark cane sugar. The pot is said to matter as much as the beans.
Cold Shoulder|Cold brew|Japan|coffee|2.75|icedcoffee 7,ice 1|Kyoto was making it drop by drop in the 1600s. A batch can take all day.
Shaky Greek|Frappé|Greece|coffee|2.5|icedcoffee 5,foam 3|Invented by accident in Thessaloniki in 1957, when a salesman could not find hot water.
Float Your Boat|Affogato|Italy|coffee|3|vanilla 4,espresso 3|It means drowned. You have about a minute and a half to enjoy it.
Bayou Brew|Chicory coffee|United States|coffee|2.25|coffee 4,milk 4|New Orleans stretched coffee with roasted chicory root when ships were blocked in the Civil War, and grew to like it.
Dub Dub|Irish coffee|Ireland|mixed|4|coffee 5,whiskey 2,cream 1|Joe Sheridan made it for cold passengers at a flying-boat station in Ireland in the 1940s.

Lord Grayish|Earl Grey|United Kingdom|tea|2|blacktea 8|Black tea scented with bergamot, a bitter orange from Calabria. Nobody is sure the earl ever asked for it.
Builder’s Delight|Milky black tea|United Kingdom|tea|1.75|blacktea 6,milk 2|Britain drinks something like a hundred million cups a day.
Leaf Me Alone|Green tea|China|tea|2|greentea 8|Green, black, white and oolong all come from one plant. What changes is how long the leaf sits in the air.
Zen Again|Matcha latte|Japan|tea|2.75|matcha 3,oatmilk 5|The bushes are shaded for weeks before picking, which makes the leaves greener and sweeter.
Chai Society|Masala chai|India|tea|2.25|chai 5,milk 3|Chai just means tea, so chai tea means tea tea. Railway sellers poured it into clay cups you smashed afterward.
Chewy Louie|Bubble tea|Taiwan|tea|3|boba 2,milktea 5,ice 1|From Taiwan in the 1980s. Two tea houses went to court over who was first, and the court said neither could own it.
Bangkok Bronze|Thai iced tea|Thailand|tea|2.75|thaitea 5,ice 1,condensed 2|Strong Ceylon tea with spices. The famous orange is food coloring.
Pull the Other One|Teh tarik|Malaysia|tea|2.25|milktea 6,foam 2|Pulled tea. It is thrown between two cups at arm’s length to cool it and raise the froth.
Mint Condition|Moroccan mint tea|Morocco|tea|2.25|greentea 5,mint 3|Poured from high up, and three times: gentle as life, strong as love, bitter as death, the saying goes.
Sorrel and Sorrow|Hibiscus tea|Egypt|tea|2|hibiscus 7,ice 1|Karkadé in Egypt, bissap in Senegal, sorrel in Jamaica, agua de jamaica in Mexico. One flower, half the world.
Red Bush Telegraph|Rooibos|South Africa|tea|2|rooibos 8|Not a tea at all, and no caffeine. It only grows in one mountain range north of Cape Town.
Gourd Almighty|Yerba mate|Argentina|tea|2|mate 7|One gourd and one straw go around the whole group. Saying thank you means you do not want any more.
Barley There|Barley tea|South Korea|tea|1.5|barley 7,ice 1|In Korean and Japanese homes a cold jug of this is simply the water.
Yak Attack|Butter tea|Tibet|tea|2.25|butterbrick 6,buttertea 2|Tea, yak butter and salt. At that height you need every calorie.
Sweet Magnolia|Sweet tea|United States|tea|1.75|blacktea 6,syrup 1,ice 1|A Southern cookbook printed a sweet iced tea recipe in 1879. It was made with green tea then.
Hold the Fort|Hong Kong milk tea|Hong Kong|tea|2.25|blacktea 5,cream 2|Strained through a cloth bag that turns brown with use. People call it silk stocking tea.
Tang Dynasty|Kombucha|China|tea|2.75|kombucha 8|Tea fermented by a rubbery raft of yeast and bacteria. Its first home was probably northeast China.

Cola Cabana|Cola|United States|soft|1.75|cola 7,ice 1|An Atlanta pharmacist, John Pemberton, sold the first one in 1886 as a cure for headaches and nerves.
Fizz Kid|Lemon-lime soda|United States|soft|1.75|lemonlime 7,ice 1|One famous brand in this style went on sale two weeks before the 1929 crash, with a mood-altering salt in the recipe.
Sunny Side Pop|Orange soda|Germany|soft|1.75|orangesoda 7,ice 1|The best-known orange soda began in wartime Germany, when cola syrup could not get through.
Root Awakening|Root beer|United States|soft|1.75|rootbeer 7,head 1|Philadelphia pharmacist Charles Hires sold it in 1876. He wanted to call it root tea, but miners would rather buy beer.
Snap Judgment|Ginger ale|Ireland|soft|1.75|gingerbeer 6,ice 1|The dry kind most people know was made by a Toronto chemist in 1904.
Yard Fire|Ginger beer|Jamaica|soft|2|gingerbeer 7,lime 1|It really was beer once, brewed in Yorkshire in the 1700s with Jamaican ginger.
Dream Bottle|Cream soda|United States|soft|1.75|creamsoda 7,ice 1|There is usually no cream in it. It tastes like what you would add cream to.
Purple Reign|Grape soda|United States|soft|1.75|grapesoda 7,ice 1|Artificial grape tastes like Concord grapes, not the ones in the store. That is why it seems wrong.
Inca Doncha|Golden soda|Peru|soft|2|lemonlime 5,honey 1,ice 1|Peru’s yellow soda, flavored with lemon verbena, outsold the biggest cola in the world there for years.
Rio Rush|Guaraná soda|Brazil|soft|2|creamsoda 6,berry 1|Guaraná seeds have around twice the caffeine of coffee beans. The Sateré-Mawé people of the Amazon first grew it.
Marble Marvel|Ramune|Japan|soft|2.25|lemonlime 7|Sealed with a glass marble you push in with your thumb. The name is how lemonade sounded in Japanese.
Iron Kilt|Orange cream soda|United Kingdom|soft|2|orangesoda 6,creamsoda 2|Scotland is one of very few places where a local soda has kept up with cola.
Quinine Beach|Tonic water|India|soft|2|tonic 7,lime 1|British soldiers in India took quinine against malaria. Sugar, soda and gin made it bearable.
Zing Kong|Energy drink|Thailand|soft|2.75|energy 7|Based on a syrup sold to truck drivers in Bangkok in the 1970s.
Plain Jane|Sparkling water|Germany|soft|1.5|soda 7,lemon 1|Joseph Priestley put bubbles in water in 1767, over a vat in a Leeds brewery, and gave the idea away.
Malted Moses|Malta|Puerto Rico|soft|2|malt 7,ice 1|Beer that never became beer. German brewers made it first, and the Caribbean kept it.
Float On|Root beer float|United States|milk|3|rootbeer 5,vanilla 3|Frank Wisner is said to have thought of it in Colorado in 1893, looking at snow on a dark mountain.
Rye Not|Kvass|Russia|soft|2|kvass 7|Made from stale rye bread, and recorded more than a thousand years ago. Barely any alcohol.

Squeeze Louise|Orange juice|United States|juice|2.25|orange 8|Juice from a carton only became breakfast in the 1910s, when California had too many oranges to sell.
Pucker Up|Lemonade|Egypt|juice|2|lemon 2,water 4,syrup 1,ice 1|Cairo was selling bottled lemon juice and sugar around the 12th century.
Limestone Lagoon|Brazilian lemonade|Brazil|juice|2.5|lime 4,condensed 2,ice 2|Made with whole limes and condensed milk. Drink it at once, or the peel turns it bitter.
Street Cane|Sugarcane juice|India|juice|2.25|sugarcane 6,lime 1,ice 1|Pressed while you wait. New Guinea was chewing sugarcane eight thousand years ago.
Coco Loco Lite|Coconut water|Philippines|juice|2.5|coconutwater 8|It comes from young green coconuts. As the nut ages, the water turns into the white meat.
Mango Unchained|Mango lassi|India|milk|2.75|mango 4,yogurt 4|A Punjab farm drink. The original is often salty, not sweet.
Jamaica Me Hot|Agua fresca|Mexico|juice|2|hibiscus 3,water 4,ice 1|Fresh water, in glass barrels of every color. Every market in Mexico has a row of them.
Rice Rice Baby|Horchata|Mexico|juice|2.25|horchata 7,ice 1|Spain makes it from tiger nuts, a tiny tuber. In Mexico rice and cinnamon took over.
Tamarind Your Manners|Tamarindo|Mexico|juice|2.25|tamarind 3,water 4,ice 1|The name is Arabic, tamr hindi, date of India. The tree is African.
Pom Pom|Pomegranate juice|Iran|juice|3|pomegranate 8|Iran and its neighbors have grown pomegranates for thousands of years. Tehran’s juice stalls press them by hand.
Melon Drama|Watermelon cooler|Nigeria|juice|2.25|watermelon 7,mint 1|Watermelons come from northeast Africa. Seeds were found in Tutankhamun’s tomb.
Green Machine Gene|Green juice|United States|juice|2.75|greens 4,apple 3,ginger 1|The press separates the fiber. That is why a glass can hold more spinach than you would ever chew.
Beet It|Beet and carrot|Turkey|juice|2.5|beet 3,carrot 5|In southern Turkey they ferment purple carrots into şalgam and drink it with kebabs.
Sun Up Sam|Carrot orange ginger|United States|juice|2.5|carrot 4,orange 3,ginger 1|Carrots were mostly purple and yellow until Dutch growers bred the orange ones in the 1600s.
Spa Day Dave|Cucumber water|United States|juice|2|cucumber 3,water 4,lemon 1|The inside of a cucumber can be several degrees cooler than the air around it.
Tiger’s Milk Money|Maracuyá|Peru|juice|2.5|passion 4,water 3,ice 1|The passion in passion fruit is Easter. Missionaries saw the crown of thorns in the flower.
Apple of My Eye|Pressed apple|Kazakhstan|juice|2|apple 8|Every apple descends from wild trees in the mountains of Kazakhstan. The old capital, Almaty, is often translated as father of apples.
Jugo de Hugo|Guava nectar|Cuba|juice|2.5|guava 7,ice 1|One guava has more vitamin C than two oranges.
Avo Good Time|Avocado shake|Indonesia|milk|3|avocado 4,coldmilk 3,chocolate 1|In Indonesia avocado is dessert, with chocolate syrup down the glass.

Shakedown Jack|Vanilla milkshake|United States|milk|3|vanilla 5,coldmilk 3|A milkshake in 1885 had whiskey in it. Ice cream only joined in the 1920s, with the electric blender.
Pink Cadillac Pete|Strawberry shake|United States|milk|3|strawberry 5,coldmilk 3|Stephen Poplawski of Wisconsin patented the drink mixer in 1922, for malted milk.
Cocoa Motion|Hot chocolate|Mexico|milk|2.75|cocoa 3,milk 4,whip 1|The Maya and Aztecs drank it bitter, foamy and spiced. Sugar was a European idea.
Egg Cream Dream|Egg cream|United States|milk|2.5|chocolate 2,coldmilk 2,soda 4|A Brooklyn soda-fountain drink with neither egg nor cream in it.
Ayran Man|Ayran|Turkey|milk|2|yogurt 5,water 3|Yogurt, water and salt. Turkey calls it a national drink, and grills would be lost without it.
Kefir Madness|Kefir|Georgia|milk|2.25|kefir 7|People of the Caucasus kept the grains secret for generations. A Russian society finally got some around 1900.
Ube Dooby|Ube shake|Philippines|milk|3.25|ube 5,coldmilk 3|Ube is a yam, and that purple is real.
Falooda Barracuda|Falooda|India|milk|3.25|rosewater 2,coldmilk 4,vanilla 2|It came from Persia with the Mughals. The black specks are basil seeds.
Salep Dance|Salep|Turkey|milk|2.75|milk 7,foam 1|Thickened with orchid roots. So many wild orchids are dug for it that Turkey bans exporting them.
Nog Your Average|Eggnog|United Kingdom|milk|3|cream 4,coldmilk 3,foam 1|George Washington’s kitchen served one with four kinds of alcohol. A riot over eggnog broke out at West Point in 1826.

Plain Pils|Pilsner|Czechia|beer|3|lager 7,head 1|Josef Groll brewed the first golden lager in Plzeň in 1842. Czechs drink more beer per person than anyone.
Hop Scotch|India pale ale|United Kingdom|beer|3.25|ale 7,head 1|Extra hops helped it survive the voyage to India. It was not invented for the trip, only perfect for it.
Black Sheep’s Clothing|Stout|Ireland|beer|3.25|stout 7,head 1|The famous slow pour takes about two minutes. The creamy head is nitrogen, an idea of a brewery mathematician in the 1950s.
Cloud Weiss|Wheat beer|Germany|beer|3.25|wheatbeer 7,head 1|Bavaria’s 1516 purity law allowed only barley. The duke kept the right to brew wheat beer for himself.
Night and Day|Black and tan|United Kingdom|beer|3.25|ale 4,stout 4|The stout floats because it is less dense. In Ireland the name recalls a hated police force, so ask for something else.
Cherry Bombshell|Sour cherry lambic|Belgium|beer|3.75|sourbeer 7,head 1|Brewed with wild yeast that drifts in through the brewery roof, in one valley near Brussels.
Orchard Tour|Hard cider|United Kingdom|beer|3|cider 8|Johnny Appleseed’s apples were for this. They were far too sour to eat.
Radler Rouser|Radler|Germany|beer|2.75|lager 4,lemonlime 4|Radler means cyclist. An innkeeper near Munich is said to have stretched his beer with lemonade for a crowd of them in 1922.
Michel Lotta|Michelada|Mexico|beer|3.25|salt 1,tomato 2,lager 4,hotsauce 1|Beer, lime, salt and hot sauce. A few people claim it, including a man at a sports club named Michel.

Red Flag|Red wine|Georgia|wine|3.75|redwine 5|The oldest signs of winemaking are in Georgia, in clay jars about eight thousand years old.
Pale Rider|White wine|France|wine|3.75|whitewine 5|You can make white wine from red grapes. The color is only in the skin.
Blush Hour|Rosé|France|wine|3.75|rose 5|Red grapes, with the skins taken out after a few hours. Provence makes the most famous one.
Pop Star|Sparkling wine|France|wine|4.25|bubbles 6|The monk Dom Pérignon spent years trying to get rid of the bubbles, not make them.
Porto Call|Port|Portugal|wine|4|port 3|Brandy stops the grapes fermenting and leaves the sugar. It also kept the wine safe on the trip to England.
For Goodness|Sake|Japan|wine|3.75|sake 5|Brewed more like beer than wine. The rice is polished first, sometimes down to less than half of each grain.
Cloudy with a Chance|Makgeolli|South Korea|wine|3.25|makgeolli 7|Farmers drank it from bowls in the field. You are supposed to stir it, not let it settle.
Seoul Mate|Soju and yuzu|South Korea|wine|3.25|soju 3,lemon 1,syrup 1|Koreans pour for each other, never for themselves, and turn away from an elder to drink.
Bee’s Knees-Up|Mead|Ethiopia|wine|3.75|mead 6|Honey and water, maybe the oldest alcohol of all. Ethiopia still drinks its own, tej, from round glass flasks.
Sangria Crisis|Sangria|Spain|wine|3.5|redwine 4,orange 2,soda 1|By European law, only Spain and Portugal may put the word on a label.
Mull It Over|Mulled wine|Germany|wine|3.5|redwine 5,orange 1,honey 1|Romans heated wine with spices. German Christmas markets made it an event.

Tequila Mockingbird|Margarita|Mexico|mixed|4.25|salt 1,tequila 3,triple 1,lime 2|At least half a dozen people claim it, between 1936 and 1948. Margarita is also Spanish for daisy, an older drink.
Paloma Faithless|Paloma|Mexico|mixed|4|tequila 2,grapefruit 4,soda 2|In Mexico it is far more common than a margarita.
Mint Your Business|Mojito|Cuba|mixed|4.25|mint 2,rum 2,lime 1,soda 3|Its ancestor was a rough medicine drunk by Francis Drake’s sick crew off Havana in 1586, the story goes.
Daiquiri Days|Daiquiri|Cuba|mixed|4|rum 3,lime 2,syrup 1|Named for a beach and an iron mine near Santiago de Cuba, where American engineers ran out of gin around 1898.
Colada Holiday|Piña colada|Puerto Rico|mixed|4.5|rum 2,pineapple 4,coconut 2|Puerto Rico’s official drink since 1978. Bartender Monchito Marrero is usually credited, in 1954.
Caipi Diem|Caipirinha|Brazil|mixed|4.25|lime 2,syrup 1,cachaca 3,ice 2|It means little country bumpkin. Cachaça is made from cane juice, where most rum is made from molasses.
Sour Power|Pisco sour|Peru|mixed|4.25|pisco 3,lime 2,syrup 1,eggwhite 1|Peru has a public holiday for it. Chile would like a word.
Bittersweet Symphony No. 3|Negroni|Italy|mixed|4.5|gin 2,vermouth 2,bitter 2|Count Camillo Negroni is said to have asked for gin instead of soda in Florence in 1919.
Spritz Happens|Venetian spritz|Italy|mixed|4.25|bitter 2,bubbles 4,soda 2|Austrian soldiers in Venice found the wine too strong and asked for a splash, a spritz, of water.
Older Fashioned|Old fashioned|United States|mixed|4.5|syrup 1,whiskey 3,ice 2|When cocktails got fancy in the 1870s, people started asking for the old-fashioned kind.
Crosstown Express|Manhattan|United States|mixed|4.5|whiskey 3,vermouth 2|From New York in the 1870s. The story about Winston Churchill’s mother is not true. She was in England.
Julep Verne|Mint julep|United States|mixed|4.25|mint 2,whiskey 3,ice 3|The Kentucky Derby sells well over a hundred thousand in two days. Julep comes from Persian for rosewater.
Dry Humor|Martini|United States|mixed|4.5|gin 4,dryvermouth 1|Its first versions in the 1880s were sweet. They have been getting drier ever since.
Mule Be Sorry|Moscow mule|United States|mixed|4.25|vodka 2,lime 1,gingerbeer 4,ice 1|From 1941, by a man who could not sell his vodka and a man who could not sell his ginger beer. Moscow was not involved.
Bloody Marvelous|Bloody Mary|France|mixed|4.25|vodka 2,tomato 5,hotsauce 1|Fernand Petiot said he first mixed it at a bar in Paris in the 1920s, then brought it to New York.
Sling Shot|Singapore sling|Singapore|mixed|4.75|gin 2,pineapple 3,grenadine 1,soda 2|Ngiam Tong Boon’s pink drink looked like fruit juice, so ladies could drink it in public around 1915.
Stormy Weather Dan|Dark and stormy|Bermuda|mixed|4.25|ice 2,gingerbeer 4,darkrum 2|Sailors in Bermuda said it was the color of a cloud only a fool would sail under.
Hurricane Harriet|Hurricane|United States|mixed|4.5|passion 3,orange 2,darkrum 3|Named for the glass, which looked like a hurricane lamp. New Orleans in the 1940s had too much rum to get rid of.
Tiki Tacky|Mai tai|United States|mixed|4.75|lime 1,almond 1,triple 1,rum 2,darkrum 2|Maita’i is Tahitian for good. Two California tiki bar owners each swore he thought of it.
Mimosa Tree Hugger|Mimosa|France|mixed|4|bubbles 4,orange 4|Named for a yellow flower. London had nearly the same drink a few years earlier and called it Buck’s Fizz.
Bellini Bikini|Bellini|Italy|mixed|4.25|peach 3,bubbles 5|Giuseppe Cipriani of Harry’s Bar in Venice named it for a pink glow in a painting by Giovanni Bellini.
Ouzo Kidding|Ouzo and water|Greece|mixed|3.75|anise 3,water 4|It turns cloudy when water goes in, because the anise oil will not stay dissolved. Scientists call it the ouzo effect.
White Lie|White Russian|Belgium|mixed|4.25|vodka 2,coffeeliq 2,cream 2|A Brussels barman mixed the black version in 1949. The only Russian thing in it is the vodka.
Sake to Me|Yuzu highball|Japan|mixed|4.25|whiskey 2,soda 5,lemon 1|Japanese bars polish the ice, stir thirteen and a half times, and mean it.

Little Star|Cherry soda mocktail|United States|zero|2.75|grenadine 1,lemonlime 5,ice 1|Made for a child star who was too young for the real thing. She grew up and said it was much too sweet.
Sunset Clause|Hibiscus sunrise|Mexico|zero|3|hibiscus 2,pineapple 4,coconut 1|The layers stay apart because sugar makes a drink heavy. Pour the sweetest first.
Virgin Territory|No-hito|Cuba|zero|3|mint 2,lime 1,soda 5|Slap the mint, do not mash it. Torn leaves turn bitter.
Nine Iron Tea|Iced tea and lemonade|United States|zero|2.25|blacktea 4,lemon 1,water 2,syrup 1|A golfer ordered it so often that people asked for what he was having.
Limón Drop|Limonana|Israel|zero|2.5|lemon 2,mint 2,ice 3|It began as a made-up product in a 1990 bus advertising test. So many people asked for it that cafés had to invent it.
Rose Tinted|Rose sharbat|Iran|zero|2.5|rosewater 2,water 5,ice 1|Sharbat is where the words sherbet, sorbet and syrup all come from.
Ginger Snapdragon|Ginger switchel|United States|zero|2.25|ginger 1,honey 1,water 5,lemon 1|Water, ginger, vinegar and something sweet. Farmers drank it at haying time, long before sports drinks.`.split('\n').filter(Boolean).forEach(l => {
  const [name, style, country, kind, price, mix, fact] = l.split('|'), id = 'd' + slug(name); D.DRINKS[id] = make({ id, name, style, country, kind, price: +price, mix: mix.split(',').map(p => { const [a, n] = p.split(' '); return [a, +n]; }), fact });
});
// turns amounts into lines on the glass, and works out what it costs
function make(d) {
  const all = d.mix.reduce((a, m) => a + m[1], 0), top = Math.min(.9, .28 + all * .078); let up = 0; d.parts = d.mix.map(([p, n]) => { up += n; return [PART[p].name, PART[p].color, Math.round(up / all * top * 100) / 100]; });
  d.cost = Math.round((.12 + d.mix.reduce((a, [p, n]) => a + PART[p].cost * n / 4, 0)) * 100) / 100; return d;
}
D.pourable = d => [d.name, Math.round((d.price - d.cost) * 100) / 100, d.parts, d.id];
D.makeDrink = make;
// what each kind of place reaches for when somebody orders
D.HOUSEPOUR = { bar: ['mixed', 'beer', 'wine', 'zero'], cafe: ['coffee', 'tea', 'milk'], books: ['coffee', 'tea'], juice: ['juice', 'zero', 'milk'], tea: ['tea'], brewery: ['beer'], other: ['soft', 'juice', 'tea'] };
D.DRINKLIST = Object.values(D.DRINKS);
})();
