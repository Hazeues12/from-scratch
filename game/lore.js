// What is in the glass, what is on the shelf, how each country cooks, and who does what in a kitchen. Read by taste.js.
(() => {
// drinks, per 100 ml: calories / grams of sugar / mg of caffeine / percent alcohol, aromas, and the job it does in the glass
const POUR = {}; `ice 0/0/0/0 cucumber Chills, then slowly thins the drink. Big pieces melt slower.
water 0/0/0/0 cucumber Opens up strong flavors by giving them room.
soda 0/0/0/0 cucumber Bubbles lift the aroma up to your nose. They taste faintly sour too.
tonic 34/9/0/0 citrus,bitter Quinine makes it bitter, and the sugar hides how bitter.
cola 42/11/10/0 caramel,citrus,spice Caramel and citrus oil, with enough acid to cut through fried food.
lemonlime 40/10/0/0 lemon,lime Sweet citrus that makes other fruit taste brighter.
orangesoda 48/12/0/0 citrus Candy orange and bubbles.
rootbeer 41/11/0/0 mint,vanilla,anise Wintergreen and vanilla. It smells like a pharmacy in some countries and like summer in others.
gingerbeer 35/9/0/0 ginger,lemon A real bite at the back of the throat.
creamsoda 52/13/0/0 vanilla,caramel Vanilla with bubbles.
grapesoda 50/13/0/0 grape Concord grape, turned all the way up.
redsoda 50/13/0/0 redberry Strawberry candy in a glass.
energy 45/11/32/0 citrus,tropic Sour, sweet and wide awake.
malt 60/13/0/0 malt,molasses Unfermented beer: bready, dark and sweet.
espresso 5/0/210/0 coffee,caramel Concentrated bitterness with a syrupy body.
coffee 1/0/40/0 coffee,toast Roasted bitterness that cleans butter and sugar off your tongue.
icedcoffee 1/0/45/0 coffee,cocoa Cold makes it taste smoother and less sour.
milk 55/5/0/0 milk,butter Protein binds the bitter tannins, so coffee and tea turn soft.
coldmilk 55/5/0/0 milk Cools heat. Its casein carries chili off your tongue.
foam 45/5/0/0 milk,vanilla Air that holds the aroma under your nose.
oatmilk 48/4/0/0 grain,nut Cereal sweetness, from starch the makers turn into sugar.
condensed 320/54/0/0 caramel,milk Sweetness and cream in one spoon. Strong coffee needs it.
cream 340/3/0/0 butter,milk Slows everything down and coats your mouth.
whip 257/12/0/0 vanilla,milk A soft cold hat that melts into what is under it.
chocolate 250/50/10/0 cocoa,vanilla Bitter and sweet with a thick body.
cocoa 75/10/3/0 cocoa,milk Warm, thick and a little bitter.
blacktea 1/0/20/0 tea,malt Tannins dry your tongue, so the next bite tastes new.
greentea 1/0/12/0 grass,seaweed Clean and grassy. Boiling water makes it bitter.
matcha 6/0/60/0 grass,seaweed You drink the whole leaf, so it is thick and savory.
milktea 50/7/12/0 tea,milk Tea with its edges rounded off.
thaitea 90/13/12/0 tea,anise,vanilla Strong tea, star anise and a great deal of sugar.
mint 2/0/0/0 mint Menthol tells your nerves it is cold, even in hot tea.
chai 45/6/12/0 spice,ginger,tea Ginger and cardamom simmered in milk.
hibiscus 3/0/0/0 redberry,wine Sour as cranberry, with no caffeine.
rooibos 1/0/0/0 honey,tea A South African bush, sweet and woody, no caffeine.
mate 2/0/30/0 grass,smoke Green, smoky and bitter, and meant to be shared.
barley 2/0/0/0 toast,grain Roasted grain with no bitterness to speak of.
butterbrick 35/1/18/0 tea,butter,smoke Pressed smoked tea with butter. Food, more than a drink.
buttertea 40/0/10/0 butter,tea Salt and butter for cold, high places.
boba 110/12/0/0 molasses,grain Chewy pearls. Something to eat while you drink.
orange 45/8/0/0 citrus,honey Sweet with enough acid to stay lively.
lemon 22/2/0/0 lemon Pure sourness. It makes sweet things taste less heavy.
lime 25/2/0/0 lime Sharper and more perfumed than lemon.
grapefruit 39/7/0/0 citrus,bitter Sour and bitter, so it keeps a sweet drink honest.
apple 46/10/0/0 apple Round, easy sweetness.
pineapple 53/10/0/0 pineapple,caramel Sweet and sour, and it foams when you shake it.
mango 60/13/0/0 tropic,peach Thick and sweet, nearly a dessert.
guava 56/12/0/0 tropic,redberry Musky and pink.
passion 60/13/0/0 tropic,lemon The loudest perfume in the fruit bowl.
tomato 17/3/0/0 tomato The only savory juice here. It wants salt.
watermelon 30/6/0/0 melon Mostly water, and very welcome in August.
pomegranate 54/13/0/0 redberry,wine Sour, sweet and a bit drying, like young wine.
cranberry 46/12/0/0 redberry,bitter Tart and drying.
berry 50/11/0/0 berry,redberry Color and a jammy middle.
peach 54/12/0/0 peach,flower Soft perfume.
beet 43/7/0/0 earth,honey Sweet soil. It turns everything pink.
carrot 40/4/0/0 carrot Gentle sweetness and a thick body.
greens 30/3/0/0 grass,cucumber Tastes like the color.
cucumber 12/1/0/0 cucumber,melon Smells of cold water.
ginger 35/3/0/0 ginger Heat that warms the throat and not the tongue.
coconutwater 19/3/0/0 coconut,melon Light and a touch salty.
coconut 180/4/0/0 coconut,milk Creamy without any dairy.
sugarcane 65/16/0/0 grass,molasses Grassy sweetness straight from the press.
tamarind 60/14/0/0 raisin,lemon Sour like a date that went to law school.
horchata 65/10/0/0 spice,grain,vanilla Rice, cinnamon and cold sweetness.
yogurt 60/5/0/0 sour,milk Sour and thick. It puts chili fires out.
kefir 55/4/0/0 sour,bread Yogurt’s livelier cousin, with a faint fizz.
almond 90/15/0/0 nut,cherry Marzipan in a glass.
rosewater 0/0/0/0 rose All smell, no taste. One drop too many is soap.
grenadine 270/65/0/0 redberry Real grenadine is pomegranate syrup, not cherry.
syrup 260/65/0/0 honey Sugar that has already dissolved. It balances sour.
caramel 300/60/0/0 caramel,butter Burnt sugar depth.
honey 304/82/0/0 honey,flower Sweeter than sugar, and it carries the flowers with it.
vanilla 210/20/0/0 vanilla,milk Makes sweet things seem sweeter.
strawberry 190/21/0/0 redberry,milk Fruit and cream.
ube 180/18/0/0 vanilla,nut Purple yam: nutty, mellow, violently purple.
avocado 120/5/0/0 nut,butter Thick, green and rich.
kvass 27/5/0/1 bread,malt,sour Fermented bread. Sour, with a crusty smell.
kombucha 20/4/10/0 vinegar,tea Sweet tea that turned sour on purpose.
lager 43/0/0/5 grain,bread Clean and bitter with bubbles. It scrubs fat off your tongue.
ale 48/0/0/5 malt,citrus Fruitier and rounder than lager.
wheatbeer 46/0/0/5 banana,spice,bread The yeast makes banana and clove smells. Nobody added them.
stout 43/0/0/4 coffee,cocoa,toast Roasted barley does what roasted coffee does.
sourbeer 45/1/0/5 lemon,barnyard Bacteria make it sour, slowly and deliberately.
cider 50/4/0/5 apple Apple with an acid edge, so it loves pork.
head 30/1/0/3 malt Foam. It holds the smell where you can find it.
redwine 85/1/0/13 wine,berry Tannin grabs the protein in meat, and both taste softer.
whitewine 82/1/0/12 apple,citrus Acid does the job of a lemon squeeze.
rose 82/2/0/12 redberry,melon Between the two, and better cold.
bubbles 76/1/0/12 bread,apple High acid and bubbles. Very good with anything fried.
port 160/10/0/20 raisin,wine Sweet and strong, for cheese and the end of the night.
sake 134/3/0/15 melon,grain Almost no acid and plenty of umami, so it is kind to fish.
makgeolli 50/3/0/6 grain,sour Cloudy, milky and a little fizzy.
soju 140/2/0/18 grain Clean, slightly sweet and sneakier than it tastes.
mead 130/9/0/12 honey,flower Honey that somebody let ferment.
rum 231/0/0/40 molasses,vanilla Sugarcane. Warm and round.
darkrum 231/0/0/40 molasses,smoke,raisin Barrel, caramel and dried fruit.
cachaca 231/0/0/40 grass,molasses Fresh cane juice, so it is greener than rum.
tequila 231/0/0/40 earth,pepper,citrus Roasted agave: pepper and earth.
vodka 231/0/0/40 grain Strength without much opinion.
gin 231/0/0/40 pine,citrus Juniper first, then everything else in the forest.
whiskey 231/0/0/40 caramel,smoke,vanilla Most of the flavor comes out of the charred wood.
brandy 231/0/0/40 grape,raisin,caramel Wine, boiled down to its loudest part.
pisco 231/0/0/42 grape,flower Grapes, with no barrel in the way.
bitter 250/25/0/24 citrus,bitter,pine Bitterness wakes the appetite. That is the whole idea of an aperitif.
dryvermouth 110/3/0/18 herb,wine Wine with a garden in it.
vermouth 150/14/0/16 spice,wine,bitter Sweet wine, bitter roots.
triple 300/25/0/35 citrus Orange peel and sugar.
anise 270/10/0/42 anise Licorice. Water turns it cloudy because the oil comes out of hiding.
coffeeliq 320/45/25/20 coffee,vanilla Sweet coffee with a kick.
eggwhite 52/0/0/0 egg Foam like silk, and hardly any taste. Raw egg carries a small risk, so many bars use pasteurized.
hotsauce 12/1/0/0 chile,vinegar A nudge.
salt 0/0/0/0 sea A pinch makes sour and sweet both read clearer.`.split('\n').forEach(l => { const m = l.match(/^(\S+) ([\d.]+)\/([\d.]+)\/([\d.]+)\/([\d.]+) (\S+) (.*)$/); POUR[m[1]] = { kcal: +m[2], sugar: +m[3], caf: +m[4], abv: +m[5], aroma: m[6].split(','), job: m[7] }; });
// how much is in the glass, in milliliters
const GLASS = { coffee: 240, tea: 300, soft: 330, juice: 300, milk: 350, beer: 400, wine: 150, mixed: 160, zero: 260, own: 260 };

// the shelf: what it is made of or what is in it | who it is for, and why it sells
const SHELF = {}; `freshflowers|Cut stems and water|Somebody who is sorry, or in love, or both. Cut the stems at an angle and they drink better.
houseplant|A living plant in soil|The person who killed the last one. Overwatering is the usual cause.
scentedcandle|Wax, a cotton wick and scent|Anyone having company tonight. Keep it off dining tables, because it fights with the food.
greetingcards|Folded card stock|Everyone who remembered the birthday on the way there.
giftbasket|A bit of everything in straw|People buying for somebody they do not know well.
paperback|Paper and glue|The guest who eats alone and likes it.
cookbook|Paper with splashes on page 62|Somebody who just liked what you cooked.
sunglasses|Tinted lenses that block UV|Whoever lost theirs at the beach this morning.
rainboots|Rubber|People who looked out of your window.
woolmittens|Knitted wool|Cold hands. Wool still insulates when it is damp.
apronwithyourlogo|Cotton, with your name on it|Fans who cook at home. It advertises for you every time they fry something.
bandana|Printed cotton|Cooks, bikers and dogs.
buckethat|Cotton twill|Festival people and grandfathers.
flipflops|Foam rubber|Anyone whose sandals broke on your street.
jigsawpuzzle|Cut cardboard|Families in rainy weeks.
yoyo|Plastic and string|Kids, and adults remembering being one.
spinningtop|Turned wood|Parents buying ten quiet minutes at the table.
playingcards|Coated card|Tables that want to stay after dessert.
woodenblocks|Sanded hardwood|New grandparents.
rubberduck|Vinyl|No one needs it. It sells anyway.
jumprope|Rope and handles|Kids on your block.
teddyinachefhat|Plush and stuffing|Children who cleaned their plate.
frisbee|Molded plastic|People on the way to the park.
football|Stitched panels|Game days.
dominoes|Resin tiles|The older men by the window. Let them stay.
chessset|Carved wood|Two people who will drink four coffees.
snowglobe|Glass, water and glitter|Tourists.
photoframe|Wood and glass|People who just had a good evening.
pressedflowercard|Dried petals on card|Mothers, mostly.
boxofchocolates|Cocoa, sugar, milk and nuts. About 75 calories each|Anyone who forgot the date.
friendshipbracelet|Braided thread|Two friends, always two.
windchime|Metal tubes and string|People with a porch.
pocketmirror|Glass in a tin case|First dates, before the door.
mapofthecity|Folded paper|Tourists, and people who like maps.
mysterynovel|Paper and a body in the library|The ones who say “one more chapter” over cold soup.
recipezine|Stapled pages|Home cooks with no shelf space.
coloringbook|Newsprint and outlines|Parents who want to finish their dinner.
cassettetape|Magnetic tape|Teenagers who were not born when these were everywhere.
harmonica|Brass reeds|Brave people.
woodenspoon|Beech or olive wood|Everyone who cooks. Wood does not scratch the pan or get hot.
teatowel|Cotton or linen|Cooks. You never have enough dry ones.
alarmclock|Two bells and a spring|People who do not trust their phone.
nightlight|A very small lamp|Whoever steps on toys at 3 a.m.
chopsticksset|Lacquered wood|Guests who had noodles.
lunchbox|Steel or plastic|Parents in September.
honeyjar|Honey. 64 calories and 17 grams of sugar a tablespoon|People with a cough, and people with toast.
hotsaucetrio|Chilies, vinegar and salt. Almost no calories|Guests who asked for more heat.
granolabag|Oats, nuts and honey. About 200 calories a handful|Morning people.
trailmix|Nuts, seeds and raisins. About 175 calories a small handful|Hikers, and people who skipped lunch.
gingerbreadkit|Ginger, molasses, flour and hope|Families in December.
dogsweater|Knitted acrylic|Small dogs with devoted owners.
squeakytoy|Rubber and a whistle|The dog waiting outside.
birdseed|Millet and sunflower|Your quietest regulars.
comicbook|Staples and ink|Kids at the counter.
vinylrecord|Pressed vinyl|People who ask what song this is.
posterprint|Ink on heavy paper|New apartments with bare walls.
tshirtwithyourlogo|Cotton, with your name on it|Fans. Every one they wear is a walking sign.
ballcap|Cotton and a curved brim|Sunny days and bad hair.
totebag|Canvas|Market people.
sneakers|Rubber, foam and canvas|Anyone who works on their feet.
winterscarf|Knitted wool|The cold walk home.
toycar|Painted metal|Small fists.
plushbear|Plush and stuffing|Children, and some college students.
boardgame|Cardboard and arguments|Families who are still speaking.
marbles|Glass|Collectors of small beautiful things.
kite|Nylon and a stick frame|Windy weekends.
coffeebeans|Roasted coffee. Best within about a month of roasting|People who liked your coffee enough to take it home.
teatin|Dried tea leaves. Nearly no calories|Gift givers.
jarofhousesauce|Your own sauce. 20 to 90 calories a spoon|Guests who wiped the plate with bread.
boxofcookies|Butter, flour and sugar. About 80 calories each|People on the way to somebody’s house.
bagofcandy|Sugar, mostly|Kids, and honest adults.
coldsoda|Sugar, acid and bubbles. About 140 calories a can|Hot days and takeout.
bottledwater|Water|Everyone, in July.
umbrella|Nylon on metal ribs|People who did not look at the sky.
phonecharger|Copper and plastic|Tables near the outlet.
castironpan|Iron, and a lifetime|Cooks. Dry it on the stove and rub in a little oil, and it outlives you.
ceramicmug|Fired clay|Regulars who want one like yours.
soapbar|Oil and lye, turned into something gentle|Gift givers.
dogtreats|Meat and oats|The dog waiting outside.
cattoy|Felt and catnip|Cats who will ignore it.
freshbreadtogo|Flour, water, salt and yeast. About 130 calories a thick slice|Guests who asked where the bread is from.
newspaper|Newsprint|The breakfast crowd.`.split('\n').forEach(l => { const [k, made, who] = l.split('|'); SHELF['g' + k] = { made, who }; });

// how a country cooks: the things that make food taste like there
const PLACE = {}; `Mexico|Dried chilies are toasted, soaked and ground into sauce, and corn is cooked with lime so it can become masa. Lime and raw onion finish the plate.
Guatemala|Seeds and dried chilies are charred on a comal, then ground into thick stews that go back to the Maya.
El Salvador|Corn masa does nearly everything. Sour cabbage slaw sits next to the rich things.
Honduras|Coconut on the Caribbean side, corn and red beans inland, wheat tortillas folded around both.
Costa Rica|Rice and beans at breakfast, cooked with sweet pepper and a mild brown sauce. Very little chili.
Panama|Culantro, a long-leafed cousin of cilantro, is the smell of the kitchen here.
Colombia|Every region has its soup. Corn cakes come with nearly all of them.
Venezuela|Precooked corn flour makes the daily arepa, split and filled with whatever there is.
Brazil|Cassava flour is toasted and sprinkled over the plate. In Bahia, palm oil and coconut show the links with West Africa.
Argentina|Beef, salt and a slow fire. The sauce is herbs and vinegar, and it stays on the side.
Chile|Seafood from a cold ocean, and corn and basil baked together in summer.
Bolivia|High in the Andes, potatoes are frozen and dried until they keep for years.
Peru|Yellow chili, lime and thousands of kinds of potato, plus techniques that came with Chinese and Japanese families.
Ecuador|Peanuts, green plantain and seafood on the coast. Potatoes and cheese in the mountains.
Cuba|Garlic and sour orange go on everything. Black beans cook slowly with a sofrito.
Puerto Rico|Sofrito of peppers, onion, garlic and culantro starts the pot, and achiote turns it gold.
Dominican Republic|Oregano, lime and garlic, and plantains mashed at breakfast.
Haiti|Epis, a green paste of herbs, garlic and peppers, seasons almost everything before it cooks.
Jamaica|Allspice wood, thyme and Scotch bonnet. The allspice tree grows here.
Trinidad and Tobago|Indian curry and Caribbean herbs in the same pot, and flatbread to wrap it.
Barbados|Flying fish and cornmeal with okra, seasoned with a green herb paste.
United States|Regions more than one cuisine: smoke in Texas, roux in Louisiana, chowder in New England.
Canada|Maple, wheat and cold-water fish, with French cooking in Quebec.
United Kingdom|Roasts, pies and puddings, with sharp pickles and mustard to cut them. Curry has been local for a long time.
Ireland|Potatoes, butter and lamb. The butter is very good because the grass is.
France|Stock, butter and wine, reduced until they coat a spoon. Much of the world’s kitchen vocabulary comes from here.
Belgium|Fried potatoes cooked twice, mussels in pots, and beer where others use wine.
Netherlands|Cheese, herring, and spice from a long trading history with Indonesia.
Germany|Cabbage and vinegar next to pork, and bread in hundreds of shapes.
Austria|Thin meat in crisp crumbs, and pastry that takes all day.
Switzerland|Cheese melted at the table, because winter was long and cheese was there.
Spain|Olive oil, garlic, smoked paprika and saffron. Small plates so nobody has to choose.
Portugal|Salt cod, olive oil and a great deal of egg yolk in the sweets.
Italy|Few ingredients, each one good. Regions cook so differently that they argue about it.
Greece|Lemon, oregano and olive oil, and cheese kept in brine.
Turkey|Yogurt, tomato paste, lamb and a little red pepper flake with oil and mint on top.
Georgia|Walnuts are ground into sauces, and cheese is baked inside the bread.
Russia|Sour cream, dill and beets, and pickles for a long winter.
Ukraine|Beets, dill, garlic and buckwheat, from some of the richest soil anywhere.
Hungary|Paprika, and a lot of it, stirred in off the heat so it does not burn.
Poland|Dumplings, smoked sausage and sour rye.
Romania|Cornmeal mush, sour soups and grilled meat.
Sweden|Salt, sugar and dill cure the fish. Berries sit beside the meat.
Denmark|Dense rye bread, buttered to the edges, with one good thing on top.
Norway|Fish that is dried, salted, smoked or simply poached, and sweet brown cheese.
Finland|Rye, salmon and milk, with dill again.
Lebanon|Parsley by the armful, lemon, tahini and many small plates.
Syria|Aleppo’s mild, oily red pepper, pomegranate molasses and lamb with sour cherries.
Israel|Kitchens from dozens of countries, with chopped salad, tahini and eggplant in the middle.
Iran|Rice with a golden crust, saffron, dried lime, and fruit cooked with meat.
Iraq|River fish opened flat by a fire, and stuffed vegetables packed into one pot.
Yemen|Hawaij spice and a green chili relish, with bread pulled from clay ovens.
Saudi Arabia|Long-grain rice under slow lamb, scented with dried lime and cardamom.
Uzbekistan|One giant pot of rice, carrots and lamb, cooked in layers.
Afghanistan|Raisins and carrots over rice, and dumplings with yogurt and mint.
Pakistan|Meat cooked slowly with whole spices, and breads straight off the oven wall.
India|Spices are bloomed in hot fat first. North and south differ as much as two countries do: wheat and cream, rice and coconut.
Sri Lanka|Darkly roasted curry powder, coconut and cinnamon that is native here.
Bangladesh|Mustard oil and river fish, with rice at every meal.
Nepal|Lentils and rice twice a day, and steamed dumplings with tomato chutney.
Tibet|Roasted barley flour, yak butter and tea with salt.
Mongolia|Meat and milk, because the cold steppe grows grass and not vegetables.
China|Very hot woks and very sharp knives. Eight famous regional styles, from Sichuan’s numbing heat to Cantonese steaming.
Taiwan|Night market snacks, beef noodles, and basil with soy and rice wine.
Hong Kong|Cantonese freshness plus a British teatime, in one small café.
Japan|Dashi, soy, mirin and sake. The aim is often to make an ingredient taste more like itself.
South Korea|Fermented chili paste, soybean paste and cabbage. Something sour and crunchy is on every table.
Vietnam|Fish sauce, lime, sugar and chili in balance, and a plate of raw herbs to add yourself.
Thailand|Hot, sour, salty and sweet in one mouthful. The cook adjusts until none of them wins.
Malaysia|Malay, Chinese and Indian kitchens side by side, joined by chili paste and coconut.
Singapore|Hawker stalls that do one dish for forty years.
Indonesia|Sweet soy, shrimp paste and peanuts, with sambal on the side of everything.
Philippines|Vinegar, soy and garlic, and a real love of sourness.
Myanmar|Salads of fermented tea leaves, and catfish noodle soup for breakfast.
Cambodia|Lemongrass and turmeric paste, steamed in leaves with coconut.
Laos|Sticky rice rolled in your fingers, and minced meat with herbs and toasted rice.
Morocco|Cumin, ginger and cinnamon, preserved lemon, and a clay pot that returns its own steam.
Tunisia|Harissa goes into nearly everything, and an egg goes on top.
Algeria|Couscous steamed over the stew so it takes the flavor.
Egypt|Beans before sunrise, garlic and coriander fried at the last second.
Ethiopia|Onions cooked dry for a long time, then spiced butter and berbere, served on sour teff bread.
Kenya|Firm maize porridge, braised greens and grilled meat with salt.
Tanzania|Cloves and coconut from Zanzibar, and maize inland.
Uganda|Green bananas steamed in their own leaves, with peanut sauce.
Ghana|Tomato, chili and ginger under rice and stews, with starchy balls to dip.
Nigeria|Palm oil, chili and ground melon seeds, and dried fish for depth.
Senegal|Fish and rice cooked in one pot with tomato, and onions with lemon.
Mali|Peanut and tomato stews over millet.
Cameroon|Bitter leaves tamed with peanuts.
Angola|Palm oil, okra and cassava, with a Portuguese accent.
Mozambique|Small hot chilies, lemon and garlic over charcoal.
South Africa|Curry from Durban, sausage over wood coals, and cured beef to chew on the way home.
Australia|Good beef, seafood and barbecue, with café cooking that borrows from everywhere.
New Zealand|Lamb, green mussels, and food cooked in the earth over hot stones.
Fiji|Raw fish in lime and coconut cream, with root crops.
Hawaii|Japanese, Filipino, Portuguese and Polynesian lunches on one plate.
Samoa|Coconut cream baked inside young taro leaves.
Belize|Recado, a red achiote paste, and rice and beans cooked in coconut milk.
Nicaragua|Corn in every shape, pork steamed in banana leaf, and cabbage slaw.
Paraguay|A cheese and corn bread that is called soup.
Uruguay|Beef in a roll with nearly everything else on top.
Suriname|Javanese, Indian, Creole and Dutch food in the same street.
Guyana|Cassava juice boiled down to a black syrup that keeps a stew for days.
Grenada|Nutmeg island. Breadfruit, greens and coconut cook down in one pot.
Saint Lucia|Salt fish with green bananas, and ripe ones for the sweet plates.
Scotland|Oats, lamb, smoked fish and good berries.
Wales|Leeks, lamb and cheese on toast that people take seriously.
Monaco|Chard and ricotta in a crisp little pastry, close to its Ligurian neighbors.
Luxembourg|Smoked pork and broad beans, German portions with French care.
Malta|Rabbit in wine, and pastries of ricotta, between Sicily and North Africa.
Croatia|Grilled fish and olive oil on the coast, paprika and stews inland.
Bosnia and Herzegovina|Small skinless sausages in flatbread with raw onion.
Serbia|Grilled meat and roasted red pepper spread.
Bulgaria|Yogurt with its own local bacteria, and cold cucumber soup in the heat.
Albania|Lamb baked under yogurt, and peppers from every garden.
Czechia|Sliced bread dumplings to mop up cream sauces, and beer.
Slovakia|Potato dumplings with sheep’s cheese and bacon.
Lithuania|Cold pink beet soup, and potatoes in nearly everything.
Iceland|Lamb that grazed on wild herbs, and skyr. Bread can be baked in hot ground.
Armenia|Lavash from a clay oven, grilled meat, and cracked wheat with lamb.
Azerbaijan|Saffron rice with chestnuts and dried fruit, and herbs by the handful.
Jordan|Lamb in a sauce of dried fermented yogurt, eaten from one platter.
Palestine|Sumac onions and olive oil soaked into bread, and thyme on everything.
Oman|Lamb rubbed with spice and buried in a sand oven for a day or more.
Kuwait|Rice with fish or meat, rose water, and spice from old sea trade with India.
Kazakhstan|Meat and broad noodles, shared from one plate.
Kyrgyzstan|Hand-pulled noodles and mutton, and mare’s milk in summer.
Bhutan|Chilies are the vegetable and not the seasoning. Cheese makes the sauce.
Maldives|Tuna and grated coconut with lime, morning to night.
North Korea|Cold buckwheat noodles in icy broth.
Brunei|Sticky sago starch, twirled and dipped in something sour.
East Timor|Corn, squash and beans, with coffee from the hills.
Libya|Tomato, chili and pasta from the Italian years, cooked in one pot.
Sudan|Mashed beans with sesame oil, and sour flatbread as thin as paper.
Eritrea|Spiced stews on sour bread, and espresso and pasta from the Italian years.
Somalia|Spiced rice with a whole banana beside it. You eat them together.
Rwanda|Beans, plantains and leafy greens, cooked plainly.
Democratic Republic of the Congo|Cassava leaves pounded and stewed in palm oil.
Ivory Coast|Grated cassava like couscous, with grilled fish and raw tomato relish.
Burkina Faso|Rice cooked in tomato with whatever the season gives.
Cape Verde|A slow pot of hominy, beans and whatever meat there is.
Togo|Cornmeal cooked in tomato and chicken stock until it is firm enough to slice.
Madagascar|Rice three times a day, with beef and peppery greens.
Zimbabwe|Stiff maize porridge, greens and peanut butter.
Botswana|Beef boiled with salt until it can be pounded to threads.
Mauritius|Indian, Chinese, French and African cooking on a small island.
Tonga|Corned beef and coconut cream in taro leaves, cooked in the earth.
Tahiti|Raw tuna with lime and coconut milk, and vanilla that grows here.
Guam|Red achiote rice, and a dip of soy, lemon and hot pepper.
Papua New Guinea|Root vegetables and greens in coconut, cooked with hot stones.`.split('\n').forEach(l => { const i = l.indexOf('|'); PLACE[l.slice(0, i)] = l.slice(i + 1); });

// who does what: a kitchen, read from the top down. Shown in the handbook
const CREW = `Chef|Runs the kitchen: writes the menu, orders the food, tastes everything, and answers for all of it. “Chef” is short for chef de cuisine, the head of the kitchen.
Sous chef|Second in command, and usually the one who knows where everything is. Sous is French for “under.”
Line cook|Owns one station for the night, such as grill or sauté, and sends the same plate out forty times.
Saucier|Makes sauces and stews. In a classic French brigade it is one of the most respected stations.
Grill cook|Works by touch and by ear. Judges a steak by how it pushes back.
Fry cook|Watches oil temperature. Around 350°F (175°C) is the place where food crisps before it gets greasy.
Cold station|Salads, cured meat and cold starters, called garde manger. Nothing hides a mistake on a cold plate.
Pastry cook|Weighs everything. Bread and cake are chemistry, and the oven will not let you fix it later.
Prep cook|Arrives first. Peels, chops and makes stock so that the evening is even possible.
Butcher|Breaks down whole animals and fish, and finds a use for the parts nobody asks for.
Expediter|Stands at the pass, calls the orders, and makes sure a table of six eats at the same moment.
Dishwasher|The one person no kitchen can lose for a night. Many famous chefs began here.
Server|Reads the table, sells the special, and carries bad news in both directions.
Host|Decides who sits where, and so how hard the next hour will be for the kitchen.
Bartender|Cooks with liquid: sweet, sour, strong and water, in balance, while listening to somebody’s day.
Busser|Clears, wipes and resets. A fast one is worth several extra tables a night.
Sommelier|Knows the wine, and matches it to the food and to what you want to spend.
Porter|Cleans, hauls and fixes. They see the kitchen when everybody else has gone home.`.split('\n').map(l => l.split('|'));
if (globalThis.HAND && !HAND.KINDS.crew) { HAND.KINDS.crew = 'Who does what'; CREW.forEach(([name, text], n) => HAND.LIST.push({ id: 'c' + n, k: 'crew', name, text })); }
globalThis.LOREDATA = { POUR, GLASS, SHELF, PLACE, CREW };
})();
