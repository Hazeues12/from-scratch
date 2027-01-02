// The rest of the bar: spirits, beers, wines and everything poured around the world, with what each one is really made from.
// Loads after cellar.js. The names on the labels are made up. The drinks, the recipes and the facts are real.
(() => {
const D = DATA, slug = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
// id | name | color | cost | tastes | calories/sugar/caffeine/alcohol in 100 ml | aromas | its job in the glass | made from
const NEW = `bourbon|Bourbon|#b8601a|.75|strong sweet|231/0/0/43|caramel,vanilla,corn|Sweet and round, from corn and brand-new charred oak.|Corn (at least 51%), rye or wheat, malted barley, yeast, water, new charred oak
rye|Rye whiskey|#b5651d|.8|strong spicy|231/0/0/45|pepper,caramel,bread|Drier and more peppery than bourbon, so it stands up to vermouth.|Rye (at least 51%), corn, malted barley, yeast, water, new charred oak
scotch|Scotch whisky|#c98a3c|.9|strong rich|231/0/0/43|malt,smoke,honey|Malt and oak, and smoke if peat dried the barley.|Malted barley, yeast, water, sometimes peat smoke, at least three years in oak
irish|Irish whiskey|#d09a45|.8|strong|231/0/0/40|honey,malt,apple|Light and smooth, usually distilled three times.|Malted and raw barley, other grains, yeast, water, oak
cognac|Cognac|#a5521a|1|strong rich|231/0/0/40|grape,raisin,vanilla|Dried fruit and warm wood.|White grapes from around the town of Cognac, twice distilled, aged in French oak
calvados|Apple brandy|#c47a2a|.9|strong|231/0/0/40|apple,caramel,spice|Baked apple with a spine.|Cider apples, sometimes pears, oak
mezcal|Mezcal|#f0eeda|.9|strong|235/0/0/45|smoke,earth,citrus|Smoke, because the agave is roasted in a pit first.|Agave hearts roasted in an earth oven, wild yeast, water
agedrum|Aged rum|#8a4318|.75|strong rich|231/0/0/40|molasses,caramel,banana|Banana, butterscotch and barrel.|Sugarcane molasses, yeast, water, time in oak
spicedrum|Spiced rum|#9c4f1c|.65|strong sweet|240/2/0/35|vanilla,spice,molasses|Vanilla and clove do most of the talking.|Molasses rum, vanilla, cinnamon, clove, sugar
overproof|Overproof rum|#f4f6ee|.75|strong|340/0/0/63|banana,tropic,molasses|A small splash floats on top and announces itself.|Molasses, wild yeast, a long fermentation, very little water added back
aquavit|Aquavit|#f2efd6|.7|strong herby|231/0/0/40|anise,citrus,bread|Caraway, like liquid rye bread.|Grain or potato spirit, caraway, dill, citrus peel
baijiu|Baijiu|#f6f8f2|.8|strong|290/0/0/52|pineapple,funk,pepper|Loud. Pineapple, soy and blue cheese in one breath.|Sorghum, wheat starter full of wild molds and yeast, water
shochu|Shochu|#f2f4ee|.6|strong|146/0/0/25|grain,earth,honey|Lower in alcohol, so it goes with a whole meal.|Barley, sweet potato or rice, koji mold, yeast, water
arak|Arak|#f2f6f0|.6|strong|290/0/0/50|anise,grape|Aniseed over grapes. Goes white with water.|White grapes and aniseed
absinthe|Absinthe|#b6d86a|.8|strong bitter|360/0/0/60|anise,herb,bitter|Licorice and bitter herbs. Used by the drop or diluted a lot.|Grape or grain spirit, wormwood, green anise, fennel
grappa|Grappa|#f4f2e0|.8|strong|231/0/0/42|grape,raisin,grass|Grape skins, turned into something fierce.|Skins, seeds and stems left from winemaking
slivovitz|Plum brandy|#f3eedd|.7|strong|240/0/0/45|cherry,peach|Plums, and a hint of almond from the stones.|Ripe plums, often with some of the stones, yeast
jenever|Jenever|#efe9cf|.7|strong|210/0/0/35|malt,pine,bread|The malty grandfather of gin.|Malted barley, rye and corn spirit, juniper
amaro|Amaro|#4a1f14|.6|bitter sweet|200/20/0/28|bitter,citrus,caramel|Bitter and sweet together settle a heavy meal, or so grandmothers say.|Neutral spirit, bitter roots, citrus peel, herbs, burnt sugar
fernet|Fernet|#2a1610|.65|bitter strong|250/8/0/39|mint,bitter,pine|Menthol and bitterness with no apology.|Spirit, myrrh, rhubarb, chamomile, saffron, mint, other secrets
aperitivo|Orange aperitif|#ff7a2e|.5|bitter sweet|160/23/0/11|citrus,bitter,herb|Gentler and sweeter than bitter orange.|Spirit, sweet and bitter orange, gentian, rhubarb, sugar
maraschino|Maraschino liqueur|#f6f3ea|.65|sweet strong|280/30/0/32|cherry,flower|Dry cherry and almond. Not the red syrup in the jar.|Sour marasca cherries with their stones, leaves, sugar
elderflower|Elderflower liqueur|#f0e9b8|.65|sweet|230/30/0/20|flower,grape,citrus|Smells like a hedge in June.|Elderflowers, grape spirit, sugar, lemon
cacao|Cacao liqueur|#4a2616|.55|sweet|300/35/2/24|cocoa,vanilla|Chocolate without the thickness.|Cacao beans, vanilla, sugar, spirit
cassis|Blackcurrant liqueur|#4a0f2e|.55|sweet|260/40/0/18|berry,wine|Dark, sharp fruit.|Blackcurrants, sugar, spirit
menthe|Mint liqueur|#1f9a62|.5|sweet cold|290/40/0/24|mint|Cold and sweet. A little goes far.|Peppermint, sugar, spirit
amaretto|Amaretto|#a5561e|.55|sweet strong|300/28/0/28|cherry,caramel|Tastes of almond, and is often made without any.|Apricot stones or almonds, burnt sugar, spirit
irishcream|Irish cream|#c9a27c|.6|sweet creamy|327/20/5/17|milk,cocoa,vanilla|Dessert that pours. Lime will curdle it at once.|Cream, whiskey, cocoa, sugar
blue|Blue orange liqueur|#1e7ad6|.55|sweet strong|280/30/0/25|citrus|Orange in flavor, blue for the fun of it.|Dried bitter orange peel, sugar, spirit, blue coloring
monks|Green herb liqueur|#a8c43a|1|sweet herby strong|330/25/0/55|herb,mint,pine|A whole meadow, and very strong.|Around 130 plants, sugar, spirit, time in oak
honeyherb|Honeyed herb liqueur|#d6a032|.9|sweet herby|320/30/0/40|honey,spice,herb|Honey, saffron and old libraries.|Herbs, roots, honey, saffron, spirit
sherry|Dry sherry|#ecd592|.6|dry salty|120/0/0/15|nut,sea,apple|Salty, nutty and bone dry.|Palomino grapes, a little grape spirit, a living blanket of yeast
madeira|Madeira|#9c4a1a|.7|sweet rich|160/8/0/19|caramel,nut,citrus|Cooked on purpose, so it can hardly go bad.|Island grapes, grape spirit, months of gentle heat
aromatic|Aromatic bitters|#7a2410|.1|bitter spicy|290/0/0/45|spice,bitter|The salt of cocktails. Two dashes pull it together.|Gentian root, spices, bark, strong spirit
falernum|Falernum|#e8d9a0|.4|sweet spicy|200/45/0/11|lime,ginger,spice|Lime, clove and ginger syrup from Barbados.|Lime zest, clove, ginger, almond, sugar, rum
porter|Porter|#4a2414|.45|rich bitter|48/0/0/5|cocoa,caramel,toast|Chocolate and toast, softer than stout.|Water, brown and black malts, hops, yeast
paleale|Pale ale|#d99332|.45|bitter fizzy|45/0/0/5|citrus,pine,malt|Citrus and pine, all from the hops.|Water, pale malt, American hops, yeast
doubleipa|Double IPA|#e0a040|.55|bitter strong fizzy|65/0/0/8|citrus,tropic,pine|Hops piled on hops, with enough malt to carry them.|Water, a lot of pale malt, a great many hops, yeast
hazyipa|Hazy IPA|#f0c25a|.55|fizzy sweet|60/0/0/7|tropic,citrus,peach|Juicy, soft and cloudy.|Water, pale malt, oats, wheat, late-added hops, yeast
saison|Farmhouse ale|#eac45e|.5|spicy fizzy|50/0/0/6|pepper,lemon,grain|Dry and peppery, from warm-loving yeast.|Water, pale malt, sometimes wheat or spelt, hops, saison yeast
tripel|Strong golden ale|#eebc4e|.6|sweet strong fizzy|75/0/0/9|banana,spice,honey|Sugar lightens it, so the strength sneaks up.|Water, pale malt, beet sugar, hops, Belgian yeast
dubbel|Dark abbey ale|#6a3018|.6|sweet rich fizzy|62/0/0/7|raisin,caramel,banana|Raisin and toffee.|Water, malt, dark candied sugar, hops, Belgian yeast
bock|Bock|#8a4a20|.5|rich|62/0/0/7|malt,toast,caramel|Malt first, second and third.|Water, Munich malt, a few hops, lager yeast, months in the cold
marzen|Amber lager|#b5692a|.45|fizzy rich|50/0/0/6|bread,toast,malt|Toast and bread crust. It wants sausage.|Water, toasted malt, hops, lager yeast
gose|Gose|#f0dc98|.5|sour salty fizzy|40/0/0/4.5|lemon,sea,grain|Sour and a little salty, like a beach day.|Water, wheat and barley malt, salt, coriander seed, souring bacteria, yeast
smoked|Smoked beer|#7a4020|.5|rich|48/0/0/5|smoke,malt|Bacon, with no bacon.|Water, malt dried over beechwood, hops, yeast
ricelager|Rice lager|#f4de90|.4|clean fizzy|42/0/0/5|grain,cucumber|Crisp and nearly weightless.|Water, barley malt, rice, hops, lager yeast
barleywine|Barleywine|#7a3416|.7|strong sweet rich|95/1/0/10|raisin,caramel,malt|Sip it like port.|Water, two or three times the usual malt, hops, yeast, patience
lambic|Lambic|#eab75a|.6|sour dry|45/0/0/5|lemon,barnyard,apple|Sour and wild, aged in wood.|Water, barley malt, raw wheat, old hops, whatever yeast blows in
milkstout|Milk stout|#2e160e|.5|sweet rich|58/3/0/5|cocoa,milk,coffee|Milk sugar that the yeast cannot eat, so it stays sweet.|Water, roasted barley, malt, lactose, hops, yeast
cabernet|Cabernet Sauvignon|#4a0c20|.8|bitter rich|85/0/0/14|berry,pine,wine|Firm tannin that wants a steak.|Cabernet Sauvignon grapes, yeast, oak
merlot|Merlot|#5a1228|.75|rich|84/0/0/13.5|cherry,wine,cocoa|Plummy and soft.|Merlot grapes, yeast, oak
pinotnoir|Pinot Noir|#8a2638|.9|sour clean|83/0/0/13|redberry,earth,mushroom|Light enough for salmon, which most reds are not.|Pinot Noir grapes, yeast, sometimes oak
malbec|Malbec|#3c0a24|.75|rich|85/0/0/14|berry,cocoa,flower|Inky and plush.|Malbec grapes, yeast, oak
syrah|Syrah|#45102a|.75|rich spicy|85/0/0/14|pepper,berry,smoke|Black pepper, and the pepper smell is real. It is the same molecule.|Syrah grapes, yeast, oak
tempranillo|Tempranillo|#6a1428|.75|rich|84/0/0/13.5|cherry,earth,vanilla|Cherry, leather and American oak.|Tempranillo grapes, yeast, oak
sangiovese|Sangiovese|#7c1c2a|.75|sour bitter|84/0/0/13.5|cherry,tomato,herb|Sour cherry. Its acid was made for tomato sauce.|Sangiovese grapes, yeast, large old barrels
nebbiolo|Nebbiolo|#8a3030|1.1|bitter sour|86/0/0/14|rose,cherry,earth|Pale as tea and as strict as a grandmother.|Nebbiolo grapes, yeast, years of waiting
chardonnay|Chardonnay|#eccf72|.75|rich|84/0/0/13.5|apple,butter,vanilla|Butter and toast if it saw oak, apple if it did not.|Chardonnay grapes, yeast, sometimes oak
sauvignon|Sauvignon Blanc|#eef0b8|.7|sour clean|82/0/0/12.5|grass,citrus,tropic|Cut grass and grapefruit.|Sauvignon Blanc grapes, yeast
riesling|Riesling|#f0e7a0|.7|sweet sour|80/4/0/10|peach,lime,flower|Sweetness and acid in balance, so it forgives chili.|Riesling grapes, yeast
gewurz|Gewürztraminer|#f0d690|.8|sweet|85/2/0/13.5|rose,tropic,spice|Lychee and roses, which is exactly what it smells like.|Gewürztraminer grapes, yeast
albarino|Albariño|#f2eab0|.75|sour salty|81/0/0/12.5|peach,sea,citrus|Peach and sea spray. Shellfish wine.|Albariño grapes grown near the Atlantic, yeast
vinhoverde|Green wine|#f0f2c4|.55|sour fizzy|70/1/0/10|lime,apple,grass|Young, light and faintly fizzy.|Young Portuguese white grapes, yeast
prosecco|Prosecco|#f6edbe|.7|fizzy sweet|80/1/0/11|apple,peach,flower|Fruity bubbles made in a big tank, not one bottle at a time.|Glera grapes, yeast, sugar for the second fermentation
cava|Cava|#f2e6ac|.7|fizzy sour|78/1/0/11.5|apple,lemon,bread|Made the same slow way as Champagne.|Macabeo, Xarel·lo and Parellada grapes, yeast
icewine|Ice wine|#e8a838|1.3|sweet|170/20/0/10|honey,peach,tropic|Pure concentrated fruit, with enough acid to stay upright.|Grapes picked and pressed while frozen, yeast
orangewine|Orange wine|#d98a36|.8|bitter dry|83/0/0/12.5|citrus,tea,nut|White grapes treated like red ones, so they grip.|White grapes fermented on their skins, yeast
retsina|Retsina|#ece6b0|.55|herby|81/0/0/12|pine,lemon|Pine forest. Sit near the sea for it.|Savatiano grapes, pine resin, yeast
huangjiu|Yellow rice wine|#b5742c|.6|rich|130/3/0/16|soy,nut,raisin|Soy, nuts and mushrooms. Serve it warm.|Glutinous rice, wheat starter, water
ricewhite|Clear rice spirit|#f5f7f2|.5|strong|231/0/0/40|grain,pepper|Clean fire.|Rice, yeast ball starter, water
pulque|Pulque|#f2eede|.5|sour|43/3/0/5|sour,grass,bread|Thick, sour and alive. It does not travel.|Fresh agave sap and the wild microbes that live in it
palmwine|Palm wine|#eeeee0|.45|sweet sour|45/4/0/5|coconut,sour,bread|Sweet at noon, sour by night.|Palm tree sap and the wild yeast in the air
chicha|Chicha|#e8c45a|.4|sour|45/5/0/3|corn,sour,grain|Corn and a light sour tang.|Sprouted corn, water, wild yeast
tepache|Tepache|#d9952e|.35|sweet sour fizzy|35/7/0/1|pineapple,spice,molasses|Pineapple skins get a second life.|Pineapple peel, brown cane sugar, cinnamon, water
tiger|Tiger nut milk|#f0e6d0|.45|sweet creamy|75/10/0/0|nut,vanilla,grain|Nutty and sweet with no dairy.|Soaked tiger nuts, water, sugar
soymilk|Soy milk|#f4ecd6|.25|creamy|45/3/0/0|bean,milk|Beany, savory or sweet as you like.|Soybeans, water
buttermilk|Buttermilk|#faf4e2|.25|sour creamy|40/5/0/0|sour,milk|Thin and tangy.|Milk soured by friendly bacteria
malted|Malted milk powder|#e8d2a0|.2|sweet|410/50/0/0|malt,milk,vanilla|Toasty sweetness that makes a shake taste old-fashioned.|Malted barley, wheat flour, dried milk
oolong|Oolong tea|#b5762c|.3|clean|1/0/16/0|flower,honey,toast|Between green and black, and it can taste like orchids.|Tea leaves, bruised and half oxidized
whitetea|White tea|#eadca8|.35|clean|1/0/10/0|flower,melon|The quietest tea.|Young tea buds, simply dried
puerh|Pu-erh tea|#4a2010|.35|rich|1/0/20/0|earth,tea,mushroom|Damp forest floor, in a good way.|Tea leaves aged and fermented, often pressed in a cake
jasmine|Jasmine tea|#dcd88a|.3|clean|1/0/12/0|flower,grass|Flowers, but still tea.|Green tea scented overnight with fresh jasmine blossoms
chamomile|Chamomile|#f0d76a|.25|clean|1/0/0/0|apple,flower,honey|Apple and hay, no caffeine. The name is Greek for ground apple.|Dried chamomile flowers
lemongrass|Lemongrass|#e4e89a|.2|clean|1/0/0/0|lemon,ginger|Lemon with no sourness.|Lemongrass stalks
turmeric|Turmeric|#f0a81e|.15|spicy|30/1/0/0|earth,ginger|Warm, earthy and very yellow.|Turmeric root
cinnamon|Cinnamon|#a5622c|.08|spicy|5/0/0/0|spice|Warmth that reads as sweet.|Dried inner bark
saffron|Saffron|#f2a41e|.4|herby|2/0/0/0|honey,grass|A few threads color the whole pot.|The stigmas of crocus flowers
corn|Purple corn|#4a1446|.25|sweet|40/8/0/0|corn,berry,spice|Deep color and a gentle corn sweetness.|Purple corn cobs boiled with pineapple peel and spices
aloe|Aloe|#dff0d0|.35|clean|20/4/0/0|cucumber,grape|Little slippery cubes to chew.|Inner gel of the aloe leaf
lychee|Lychee|#f6dfe2|.45|sweet|60/14/0/0|rose,grape|Rose and grape.|Lychee fruit
papaya|Papaya|#ff9a4a|.35|sweet|43/8/0/0|melon,tropic|Soft and mellow.|Papaya fruit
banana|Banana|#f6dc7a|.2|sweet creamy|89/12/0/0|banana,vanilla|Makes a blend thick without ice cream.|Ripe bananas
soursop|Soursop|#f2f2e2|.45|sweet sour creamy|66/14/0/0|pineapple,redberry|Strawberry and pineapple with cream already in it.|Soursop pulp
sorrel|Sorrel drink base|#7c0f2e|.3|sour spicy|45/10/0/0|redberry,ginger,spice|Hibiscus with ginger and clove.|Roselle hibiscus, ginger, cloves, sugar
seamoss|Sea moss|#e6dcc0|.5|creamy|50/2/0/0|sea,vanilla|Thickens like a pudding.|Red seaweed boiled until it gels
peanut|Peanut|#c98f4e|.25|rich creamy|300/5/0/0|nut,butter|Protein, and a reason to skip lunch.|Roasted peanuts
orgeat|Almond orchard syrup|#f2e4c8|.4|sweet|280/65/0/0|cherry,nut,flower|Almond and orange blossom, for tiki drinks.|Almonds, sugar, orange flower water
birch|Birch beer|#8a3a22|.22|sweet fizzy|42/11/0/0|mint,pine,vanilla|Root beer’s cousin from the woods.|Birch bark oil, sugar, sparkling water
sarsaparilla|Sarsaparilla|#3c1a10|.22|sweet fizzy|42/11/0/0|anise,vanilla,mint|Old western licorice and vanilla.|Sarsaparilla root flavoring, sugar, sparkling water
plum|Sour plum|#a8324a|.3|sour salty|50/11/0/0|cherry,smoke,vinegar|Sour, smoky and a bit salty.|Smoked plums, rock sugar, dried hibiscus, licorice
celery|Celery soda|#e2efc0|.22|clean fizzy|40/10/0/0|herb,cucumber|Sweet and a little savory, for pastrami.|Celery seed extract, sugar, sparkling water
mauby|Mauby bark|#6a3a1e|.3|bitter sweet|50/12/0/0|bitter,anise,spice|Sweet first, then surprisingly bitter.|Bark of the mauby tree, anise, cinnamon, sugar`.split('\n').map(l => l.split('|'));
const MADE = {}; for (const [id, name, color, cost, tastes, n, aroma, job, made] of NEW) { const [kcal, sugar, caf, abv] = n.split('/').map(Number); D.PART[id] = { id, name, color, cost: +cost, tastes: tastes.split(' ') }; LOREDATA.POUR[id] = { kcal, sugar, caf, abv, aroma: aroma.split(','), job }; MADE[id] = made; }
// what the things already behind the bar are made from
`water|Water|soda|Water, carbon dioxide|tonic|Sparkling water, quinine from cinchona bark, sugar, citric acid|cola|Sparkling water, sugar, caramel, citrus and cinnamon oils, phosphoric acid, caffeine|lemonlime|Sparkling water, sugar, citric acid, lemon and lime oils|orangesoda|Sparkling water, sugar, orange flavor, citric acid|rootbeer|Sparkling water, sugar, wintergreen, vanilla, licorice|gingerbeer|Sparkling water, ginger root, sugar, lemon|creamsoda|Sparkling water, sugar, vanilla|grapesoda|Sparkling water, sugar, Concord grape flavor|redsoda|Sparkling water, sugar, strawberry flavor|energy|Water, sugar, caffeine, taurine, B vitamins|malt|Malted barley, hops, water, sugar|ice|Frozen water
espresso|Finely ground coffee, hot water under pressure|coffee|Ground coffee, hot water|icedcoffee|Coarse coffee, cold water, half a day|milk|Cow’s milk|coldmilk|Cow’s milk|foam|Milk and steam|oatmilk|Oats, water, enzymes, a little oil|condensed|Milk with most of the water removed, sugar|cream|The fat that rises from milk|whip|Cream, sugar, air|chocolate|Cocoa, sugar, water|cocoa|Cocoa, sugar, milk|blacktea|Fully oxidized tea leaves|greentea|Tea leaves heated early to keep them green|matcha|Shaded green tea, stone-ground|milktea|Black tea, milk, sugar|thaitea|Black tea, star anise, sugar, food coloring|mint|Fresh mint leaves|chai|Black tea, ginger, cardamom, cinnamon, milk|hibiscus|Dried roselle flowers|rooibos|Leaves of a South African shrub, oxidized|mate|Dried holly leaves from South America|barley|Roasted barley|butterbrick|Fermented tea pressed into bricks|buttertea|Yak butter, salt|boba|Tapioca starch, brown sugar
orange|Oranges|lemon|Lemons|lime|Limes|grapefruit|Grapefruit|apple|Apples|pineapple|Pineapple|mango|Mangoes|guava|Guavas|passion|Passion fruit|tomato|Tomatoes, salt|watermelon|Watermelon|pomegranate|Pomegranate seeds|cranberry|Cranberries, sugar|berry|Mixed berries|peach|White peaches|beet|Beets|carrot|Carrots|greens|Spinach, kale, celery|cucumber|Cucumbers|ginger|Ginger root|coconutwater|Water from young coconuts|coconut|Coconut flesh, water|sugarcane|Sugarcane stalks|tamarind|Tamarind pods|horchata|Rice, cinnamon, sugar, water|yogurt|Milk, yogurt cultures|kefir|Milk, kefir grains|almond|Almonds, sugar, orange flower water|rosewater|Rose petals, steam|grenadine|Pomegranate juice, sugar|syrup|Sugar, water|caramel|Burnt sugar, cream|honey|Flower nectar and a hive of bees|vanilla|Ice cream: milk, cream, sugar, vanilla|strawberry|Ice cream: milk, cream, sugar, strawberries|ube|Purple yam, milk, sugar|avocado|Avocado
kvass|Stale rye bread, water, sugar, yeast|kombucha|Sweet tea, yeast, bacteria|lager|Water, barley malt, hops, lager yeast|ale|Water, barley malt, hops, ale yeast|wheatbeer|Water, wheat malt, barley malt, hops, yeast|stout|Water, barley malt, roasted barley, hops, yeast|sourbeer|Water, barley, wheat, sour cherries, wild yeast|cider|Apples, yeast|head|Beer foam: protein from malt, held by hops|redwine|Dark grapes with their skins, yeast|whitewine|Pressed grapes without skins, yeast|rose|Dark grapes, skins removed early, yeast|bubbles|Grapes, yeast, a second fermentation in the bottle|port|Douro grapes, grape spirit|sake|Polished rice, koji mold, yeast, water|makgeolli|Rice, wheat starter, water|soju|Rice, sweet potato or tapioca, yeast, water|mead|Honey, water, yeast|rum|Sugarcane molasses, yeast, water|darkrum|Sugarcane molasses, yeast, charred oak, sometimes caramel|cachaca|Fresh sugarcane juice, yeast|tequila|Blue agave, yeast, water|vodka|Grain or potatoes, yeast, water|gin|Grain spirit, juniper, coriander seed, citrus peel|whiskey|Grain, yeast, water, oak|brandy|Wine, oak|pisco|Peruvian or Chilean grapes|bitter|Spirit, bitter orange, gentian, herbs, sugar|dryvermouth|White wine, wormwood, herbs, a little spirit|vermouth|Wine, wormwood, herbs, sugar, a little spirit|triple|Bitter and sweet orange peel, sugar, spirit|anise|Grape spirit, aniseed|coffeeliq|Coffee, sugar, rum or neutral spirit|eggwhite|Egg white|hotsauce|Chilies, vinegar, salt|salt|Salt`.split('\n').forEach(row => { const a = row.split('|'); for (let k = 0; k < a.length; k += 2) MADE[a[k]] = a[k + 1]; });
LOREDATA.MADE = MADE;

// label | what it really is | where | kind | price | parts | a true thing about it
`Kentucky Windowsill|Bourbon, neat|United States|spirit|5|bourbon 3|By law bourbon goes into brand-new charred oak. The used barrels then travel the world to age rum, Scotch and hot sauce.
Rye Smile|Rye whiskey, neat|United States|spirit|5|rye 3|George Washington ran one of the largest distilleries in America at Mount Vernon, and it made rye.
Peat Repeat|Scotch single malt|Scotland|spirit|6|scotch 3|Single malt means one distillery and only malted barley. The smoke comes from drying the grain over burning peat.
Triple Clover|Irish whiskey, neat|Ireland|spirit|5|irish 3|The Irish and Scots both got the word from Gaelic for water of life.
Cellar Saint|Cognac|France|spirit|6.5|cognac 3|The part that evaporates from the barrels is called the angels’ share.
Windfall|Calvados|France|spirit|6|calvados 3|Norman meals sometimes stop halfway for a small glass of it, called the hole.
Pit Boss|Mezcal, neat|Mexico|spirit|6|mezcal 3|All tequila is a kind of mezcal, but only blue agave from certain regions may be called tequila.
Blue Spike|Tequila, neat|Mexico|spirit|5|tequila 3|The agave is a relative of asparagus. It takes around seven years to grow.
Barrel Roll|Aged rum, neat|Barbados|spirit|5|agedrum 3|Barbados has records of rum from the 1600s, when it was known as kill-devil.
Yard Strong|Overproof rum|Jamaica|spirit|4.5|overproof 2|Jamaica’s white overproof is a drink, a rub for colds, and something to sprinkle on a new house.
Cane Mutiny|Cachaça, neat|Brazil|spirit|4.5|cachaca 3|Brazil counts hundreds of nicknames for it. One means the dog’s medicine.
Zero Opinion|Vodka, chilled|Poland|spirit|4.5|vodka 3|Poland and Russia both claim it. The word is a fond way to say water.
Cold Steel|Aquavit|Denmark|spirit|4.75|aquavit 2|Norway sends some of its barrels across the equator and back by ship. They say the rolling helps.
Thunder Sorghum|Baijiu|China|spirit|5|baijiu 2|It may be the best-selling spirit on earth, though most people outside China have never tried it.
Sweet Potato Soul|Shochu|Japan|spirit|4.75|shochu 3,water 2|In Kagoshima, when somebody says sake, they usually mean this.
Cedar Cloud|Arak and water|Lebanon|spirit|4.5|arak 2,water 4,ice 1|You pour arak, then water, then ice. Ice first makes a skin on top.
Green Hour|Absinthe drip|Switzerland|spirit|5.5|absinthe 2,water 5,syrup 1|It was banned for most of a century for causing madness. The alcohol was the likelier cause.
Second Press|Grappa|Italy|spirit|5|grappa 2|Italians may pour the last drops into an empty espresso cup to rinse it. The result has a name: resentin.
Plum Crazy|Slivovitz|Serbia|spirit|4.75|slivovitz 2|Families in the Balkans still make their own every autumn, in a copper pot in the yard.
Dutch Nerve|Jenever|Netherlands|spirit|4.75|jenever 2|English soldiers met it in the Low Countries, liked it, and went home to invent gin.
Grape Escape|Pisco, neat|Peru|spirit|5|pisco 3|Peruvian pisco may not touch wood, and nothing may be added to it. Not even water.
After You|Amaro|Italy|spirit|4.5|amaro 3,ice 1|Every region has one, and many began at a monastery or a pharmacy.
Black Bite|Fernet and cola|Argentina|mixed|4.25|fernet 2,cola 6,ice 1|The fernet is Italian, but Argentina drinks most of it.
Carthusian Secret|Green herb liqueur|France|spirit|6|monks 2|Only a couple of monks know the whole recipe at any time, and they have taken vows of silence.
Bush Pilot|Irish cream on ice|Ireland|spirit|4.75|irishcream 4,ice 2|It was put together in the 1970s in London, to use up extra cream and whiskey.

Lagerhead|Light lager|United States|beer|2.75|ricelager 7,head 1|Rice and corn went into American lager partly because local barley had too much protein and made it cloudy.
Gold Standard|Helles|Germany|beer|3.25|lager 7,head 1|Munich answered the pale beer from Plzeň with this one in 1894. Helles means pale.
Tent Pole|Märzen|Germany|beer|3.5|marzen 7,head 1|Brewed in March and kept cold in caves all summer. It was the classic beer of Munich’s October festival.
Goat Rodeo|Bock|Germany|beer|3.5|bock 7,head 1|The town was Einbeck. Bavarians said it like ein Bock, a goat, and the goat has been on the label since.
Campfire Pint|Smoked beer|Germany|beer|3.5|smoked 7,head 1|Once most malt was dried over fire and most beer was smoky. Bamberg never stopped.
Salt Flats|Gose|Germany|beer|3.5|gose 7,head 1|Named for the river Gose. It nearly vanished, and then bartenders in Berlin and Leipzig went looking for it.
Backbeat|American pale ale|United States|beer|3.25|paleale 7,head 1|It was built around one hop, called Cascade, which smells like grapefruit.
Mosaic Floor|Double IPA|United States|beer|4|doubleipa 7,head 1|Hops are cousins of cannabis. What they share is the piney smell.
Cloud Nine and a Half|Hazy IPA|United States|beer|4|hazyipa 7,head 1|The haze is oats, wheat and hops. Brewers in Vermont stopped filtering it out and made it the point.
Field Hand|Saison|Belgium|beer|3.75|saison 7,head 1|Made in winter on Belgian farms for the people who came to work the summer harvest.
Three Crosses|Tripel|Belgium|beer|4.25|tripel 7,head 1|The name may come from crosses marked on barrels to show how strong they were.
Abbey Road Trip|Dubbel|Belgium|beer|4|dubbel 7,head 1|Real Trappist beer has to be made inside the walls of a monastery, with the money going to good works.
Dockside|Porter|United Kingdom|beer|3.5|porter 7,head 1|Named for the porters who carried London’s goods around in the 1700s and were always thirsty.
Milk Run|Milk stout|United Kingdom|beer|3.5|milkstout 7,head 1|It was sold as healthy for nursing mothers. That was not true.
Old Cardigan|Barleywine|United Kingdom|beer|4.5|barleywine 5|It is beer, made from grain. Only the strength belongs to wine.
Wild at Heart|Gueuze|Belgium|beer|4.5|lambic 7|A blend of old and young lambics. The young one still has the sugar to make bubbles in the bottle.
Ginger Brewster|Shandy|United Kingdom|beer|2.75|lager 4,gingerbeer 4|Half beer, half ginger beer. Dickens mentions it under its long name, shandygaff.
Roof of the World|Chhaang|Nepal|beer|3|makgeolli 6|Barley or millet beer from the Himalayas, drunk warm. Yeti are said to raid villages for it.
Cactus Milk|Pulque|Mexico|beer|3.25|pulque 7|In Aztec times only a few people were allowed to drink it. The elderly could have as much as they liked.
Sunrise Sap|Palm wine|Nigeria|beer|3|palmwine 7|A tapper climbs the tree at dawn. By evening it is a much stronger drink.
Corn King|Chicha de jora|Peru|beer|3|chicha 7|The Inca made it in huge jars for festivals. A red flag or flower on a pole still marks a house that sells it.
Perry Mason Jar|Perry|United Kingdom|beer|3.5|cider 6,peach 1|Cider made from pears. An old saying has it that you plant pears for your heirs.
Basque Shower|Basque cider|Spain|beer|3.5|cider 7|It is poured from as high as the arm will go, to wake it up. You drink it at once.

Boardroom|Cabernet Sauvignon|France|wine|4.75|cabernet 5|DNA showed it is the child of Cabernet Franc and Sauvignon Blanc. Nobody had planned the wedding.
Soft Landing|Merlot|France|wine|4.25|merlot 5|The name probably means little blackbird, either for the color or because the birds eat it first.
Quiet Genius|Pinot Noir|France|wine|5|pinotnoir 5|The name is for the shape of the bunch, tight as a pine cone.
High Desert|Malbec|Argentina|wine|4.5|malbec 5|It was a minor French grape until it reached Mendoza, at the foot of the Andes.
Pepper Mill|Shiraz|Australia|wine|4.5|syrah 5|Syrah and Shiraz are the same grape. Some of the oldest vines in the world still grow in Australia.
Siesta Cellar|Rioja|Spain|wine|4.5|tempranillo 5|Temprano means early. The grape ripens before its neighbors.
Nonna’s Table|Chianti|Italy|wine|4.25|sangiovese 5|The straw basket was there so the round bottle would stand up and not break.
Fog Warning|Barolo|Italy|wine|6|nebbiolo 5|Nebbia is fog. It fills these hills at harvest, in late October.
Butter Yellow|Chardonnay|France|wine|4.5|chardonnay 5|The butter smell is real. Bacteria make the same compound that gives butter its smell.
Lawn Party|Sauvignon Blanc|New Zealand|wine|4.25|sauvignon 5|New Zealand planted its first in the 1970s and became famous for it within about fifteen years.
Slate Roof|Riesling|Germany|wine|4.25|riesling 5|It grows on slopes so steep that the pickers tie themselves on.
Perfume Counter|Gewürztraminer|France|wine|4.5|gewurz 5|Gewürz means spice. It smells of lychee because both hold the same rose-scented molecule.
Tide Chart|Albariño|Spain|wine|4.5|albarino 5|The vines are trained overhead on granite posts, to keep the grapes off the wet ground.
Young and Green|Vinho verde|Portugal|wine|3.75|vinhoverde 6|Green means young here. There is red green wine too.
Tank Top|Prosecco|Italy|wine|4|prosecco 6|The grape used to be called Prosecco too. It was renamed Glera in 2009 to protect the place.
Slow Sparkle|Cava|Spain|wine|4|cava 6|Cava means cellar. Most comes from Catalonia.
Frozen Assets|Ice wine|Canada|wine|6.5|icewine 2|The grapes are picked at night at about 18°F (minus 8°C), and each one gives a drop or two.
Skin Contact|Orange wine|Georgia|wine|4.5|orangewine 5|No oranges. Georgians have left white grapes on their skins in buried clay jars for thousands of years.
Pine Cone|Retsina|Greece|wine|3.75|retsina 5|Ancient winemakers sealed jars with pine resin. People missed the taste when corks came along.
Salt Cellar|Fino sherry|Spain|wine|4|sherry 3|A layer of yeast called flor floats on it like a blanket and keeps the air out.
Shipwreck|Madeira|Portugal|wine|4.5|madeira 3|Barrels crossed the tropics as ballast and came back better. It was used to toast the Declaration of Independence.
Yellow River|Shaoxing wine|China|wine|4|huangjiu 4|Some families bury jars when a daughter is born and open them at her wedding.
Kir Royal Flush|Kir|France|wine|4|cassis 1,whitewine 5|Named for a mayor of Dijon, a priest in the Resistance, who served it to every visitor.
Summer in Madrid|Tinto de verano|Spain|wine|3.5|redwine 4,lemonlime 4,ice 1|Summer red. It is what many Spaniards drink while tourists order sangria.
Cola Calimero|Kalimotxo|Spain|wine|3.25|redwine 4,cola 4,ice 1|Half red wine and half cola. The story is a Basque festival in 1972 and some very bad wine.

Sidecar Named Desire|Sidecar|France|mixed|4.75|cognac 3,triple 2,lemon 1|Paris and London both claim it, from around the First World War.
Cable Guy|Boulevardier|France|mixed|4.75|bourbon 3,vermouth 2,bitter 2|A Negroni with whiskey. An American writer drank it in Paris in the 1920s.
Big Easy Does It|Sazerac|United States|mixed|5|absinthe 1,rye 4,syrup 1,aromatic 1|New Orleans made it its official cocktail in 2008. The absinthe only rinses the glass.
Whisker Sour|Whiskey sour|United States|mixed|4.25|bourbon 3,lemon 2,syrup 1,eggwhite 1|Sailors had been mixing spirit, citrus and sugar against scurvy long before anybody wrote this down.
Last Worder|Last Word|United States|mixed|5|gin 2,monks 2,maraschino 2,lime 2|Equal parts of four things. It was forgotten after Prohibition until a Seattle bartender found it in an old book.
Flight Deck|Aviation|United States|mixed|5|gin 3,maraschino 1,lemon 1,elderflower 1|The old recipe used violet liqueur, to make it the color of the sky. This one uses elderflower.
Gimlet Eye|Gimlet|United Kingdom|mixed|4.25|gin 4,lime 2,syrup 1|The navy’s sweet lime cordial kept scurvy away, and gin helped it go down.
Collins Family|Tom Collins|United Kingdom|mixed|4.25|gin 3,lemon 2,syrup 1,soda 3|In 1874 people told friends that a man named Tom Collins was insulting them in a bar. It was a prank. The drink was older.
Seventy-Something|French 75|France|mixed|4.75|gin 2,lemon 1,syrup 1,bubbles 4|Named for a fast French field gun from the First World War.
Gin Yes|Gin and tonic|India|mixed|4|gin 2,tonic 5,lime 1,ice 2|Tonic glows blue under black light, because of the quinine.
Salty Hound|Salty dog|United States|mixed|4|salt 1,gin 2,grapefruit 5|Salt makes grapefruit taste less bitter. Without the rim it is called a greyhound.
Cosmic Traveler|Cosmopolitan|United States|mixed|4.5|vodka 3,triple 1,cranberry 2,lime 1|It was a 1980s drink that a television show made famous ten years later.
Wake Up Call|Espresso martini|United Kingdom|mixed|4.75|vodka 3,coffeeliq 1,espresso 2,syrup 1|Dick Bradsell made it in London in the 1980s for somebody who wanted to be woken up.
Sea Legs|Sea breeze|United States|mixed|4.25|vodka 2,cranberry 4,grapefruit 2|Sold hard by cranberry growers, who had a crop to move.
Screw Loose|Screwdriver|United States|mixed|4|vodka 2,orange 6|The story says oil workers stirred it with the only tool they had.
Long Night Tea|Long Island iced tea|United States|mixed|5|vodka 1,gin 1,rum 1,tequila 1,triple 1,lemon 1,cola 2|There is no tea in it. Five spirits, so one is plenty.
Smoke Signal|Mezcal margarita|Mexico|mixed|4.75|salt 1,mezcal 3,triple 1,lime 2|The smoke comes through the lime, and the salt pulls them together.
Rising Agave|Tequila sunrise|United States|mixed|4.25|grenadine 1,orange 5,tequila 2|The first one, in Arizona in the 1930s, used blackcurrant and soda. Orange came later, in California.
Batanga Bang|Batanga|Mexico|mixed|4|salt 1,tequila 2,lime 1,cola 4|Don Javier of La Capilla, in the town of Tequila, stirred it with the knife he cut the limes with.
Free Cuba|Cuba libre|Cuba|mixed|4|rum 2,cola 5,lime 1,ice 1|Rum, cola and lime, and named for independence. Cola reached Cuba with American soldiers around 1900.
Navy Pier|Grog|United Kingdom|mixed|4|darkrum 2,water 5,lime 1,honey 1|Admiral Vernon wore a coat of grogram cloth. Sailors called him Old Grog, and then named the watered rum after him.
Zombie Apocalypse|Zombie|United States|mixed|5.25|agedrum 2,overproof 1,lime 1,falernum 1,grapefruit 1,grenadine 1|Don the Beachcomber limited guests to two. He wrote the recipe in code, even for his own bartenders.
Painkiller Bee|Painkiller|British Virgin Islands|mixed|4.75|darkrum 2,pineapple 4,orange 1,coconut 1|From a beach bar with no dock. You swam in, and your money got wet.
Jungle Gym|Jungle bird|Malaysia|mixed|4.75|darkrum 2,bitter 1,pineapple 3,lime 1,syrup 1|A welcome drink at a Kuala Lumpur hotel in the 1970s.
Bridgetown|Corn ’n’ oil|Barbados|mixed|4.5|falernum 1,lime 1,agedrum 3,ice 2|No corn and no oil. Nobody has a good explanation.
Ti Time|Ti’ punch|Martinique|mixed|4.25|cachaca 3,lime 1,syrup 1|In Martinique they set out the rum, lime and sugar, and each person makes their own. It uses rum from cane juice.
Hot Water Bottle|Hot toddy|Scotland|mixed|4|scotch 2,honey 1,lemon 1,water 5|It will not cure a cold. It will make you care less.
Rob Banks|Rob Roy|United States|mixed|4.75|scotch 3,vermouth 2,aromatic 1|Made in New York in 1894 for an operetta about the Scottish outlaw.
Rusty Hinge|Rusty nail|United States|mixed|4.5|scotch 3,honeyherb 1,ice 2|Two ingredients, and both can be from Scotland.
Penny Lane Blend|Penicillin|United States|mixed|5|scotch 3,lemon 1,honey 1,ginger 1|Sam Ross made it in New York in 2005. It is one of the youngest drinks that every bar knows.
Amaretti Night|Amaretto sour|United States|mixed|4.25|amaretto 3,lemon 2,eggwhite 1|Too much sweetness is the usual problem. A little strong bourbon fixes it.
Grass Skirt|Grasshopper|United States|mixed|4.5|menthe 2,cacao 2,cream 3|After-dinner mint in a glass, from New Orleans.
Alexander’s Band|Brandy Alexander|United States|mixed|4.5|cognac 2,cacao 2,cream 3|It began with gin. Brandy turned out to be the better idea.
Blue Monday|Blue lagoon|France|mixed|4.5|blue 1,vodka 2,lemonlime 5|Blue food is rare in nature, which is exactly why people order it.
Garden Gate|Hugo spritz|Italy|mixed|4.25|elderflower 1,mint 1,prosecco 4,soda 2|From South Tyrol in 2005, for people who found the orange spritz too bitter.
Golden Hour|Aperitif spritz|Italy|mixed|4.25|aperitivo 2,prosecco 3,soda 1,ice 2|Three, two, one: prosecco, aperitif, soda.
Seven Samurai|Shochu highball|Japan|mixed|4|shochu 3,soda 5,lemon 1,ice 1|Chūhai. It is one of the best-selling canned drinks in Japan.
Bomb Scare Not|Soju bomb|South Korea|mixed|4|soju 1,lager 7|Somaek is soju plus maekju, beer. There are arguments about the ratio.
Bamboo Curtain|Bamboo|Japan|mixed|4.5|sherry 3,dryvermouth 3,aromatic 1|A bartender in Yokohama made it famous in the 1890s. It is low in alcohol and very grown-up.
Terremoto Tango|Terremoto|Chile|mixed|4.25|whitewine 5,pineapple 1,grenadine 1|It means earthquake. The real one has pineapple ice cream floating on young wine.
Snow Shoe|Mint schnapps cocoa|Switzerland|mixed|4.25|cocoa 5,menthe 1,whip 1|Skiers invented it, or at least they take the credit.
Coquito Chico|Coquito|Puerto Rico|mixed|4.5|coconut 4,condensed 1,rum 2,cinnamon 1|Puerto Rico’s Christmas drink. Every family has the only correct recipe.
Tropic Thunder Mug|Rum punch|Barbados|mixed|4.25|lime 1,syrup 2,agedrum 3,water 4|The rhyme is the recipe: one of sour, two of sweet, three of strong, four of weak.

Birch Please|Birch beer|United States|soft|2|birch 7,ice 1|Pennsylvania drinks it in red, white, blue and brown.
Wagon Wheel|Sarsaparilla|Australia|soft|2|sarsaparilla 7,ice 1|The root was sold as a cure for syphilis, which it was not.
Deli Counter|Celery soda|United States|soft|2|celery 7,ice 1|Brooklyn delis have poured it with pastrami since the 1860s.
Sour Plum Patrol|Suanmeitang|China|soft|2.25|plum 7,ice 1|Beijing’s summer drink, cooled with ice cut from frozen lakes in the days of the Qing court.
Pineapple Express Lane|Tepache|Mexico|soft|2.25|tepache 7,ice 1|It uses the peel you were going to throw away. Two days on the counter does the work.
Bark and Bite|Mauby|Trinidad and Tobago|soft|2.25|mauby 6,ice 2|Sellers once carried it through the streets on their heads in tall tins.
Christmas in July|Sorrel|Jamaica|soft|2.25|sorrel 7,ice 1|In Jamaica it is not Christmas without it.
Purple Reigning|Chicha morada|Peru|soft|2.25|corn 7,lime 1|Purple corn with pineapple peel and cinnamon, older than the Inca. No alcohol in this one.
Cherry Picker|Cherry lime rickey|United States|soft|2.25|lime 1,grenadine 1,soda 6,ice 1|The first rickey had gin in it and was named for a Washington lobbyist.
Phosphate Kate|Lemon phosphate|United States|soft|2|lemon 1,syrup 1,soda 6|Soda fountains used a few drops of acid phosphate to make it tingle.

Golden Lotus|Oolong|Taiwan|tea|2.5|oolong 8|The name means black dragon. Good leaves can be steeped six or seven times.
White Flag|White tea|China|tea|2.5|whitetea 8|Only the buds and the youngest leaves, covered in fine white hair.
Old Cake|Pu-erh|China|tea|2.75|puerh 8|It gets better for decades, and people invest in it like wine.
Night Bloom|Jasmine tea|China|tea|2.25|jasmine 8|Jasmine opens in the evening, so the tea and the flowers are mixed at night.
Bedtime Story|Chamomile|Egypt|tea|2|chamomile 8|Peter Rabbit got some after a hard day in the garden.
Lemon Stalk|Lemongrass tea|Thailand|tea|2|lemongrass 7,honey 1|The smell is citral, the same oil that is in lemon peel.
Golden Spoon|Turmeric milk|India|tea|2.5|milk 6,turmeric 1,honey 1|Haldi doodh. Indian mothers gave it for colds long before cafés called it a golden latte.
Karak Attack|Karak chai|Qatar|tea|2.25|blacktea 5,condensed 2,chai 1|Workers from India and Pakistan brought it to the Gulf. Now drivers honk outside tea shops to order it.
Noon in Pink|Kashmiri pink tea|Pakistan|tea|2.5|greentea 4,milk 4,salt 1|Baking soda turns the green tea pink. It is often salty, not sweet.
Samovar Sam|Russian tea|Russia|tea|2|blacktea 6,lemon 1,jam 0|Strong tea, thinned from a samovar. Some people hold a sugar cube in their teeth and drink through it.
Popping Off|Fruit tea with boba|Taiwan|tea|3|boba 2,passion 2,greentea 4,ice 1|Popping pearls are juice inside a thin skin made from seaweed.
Sugar Tiger|Brown sugar milk boba|Taiwan|tea|3.25|boba 3,caramel 1,coldmilk 5|The stripes are syrup running down the cold glass. There is often no tea in it at all.

Ristretto Gazette|Ristretto|Italy|coffee|1.75|espresso 2|Same coffee, half the water. Sweeter and shorter.
Spotted Milk|Macchiato|Italy|coffee|2|espresso 3,foam 1|It means stained. One spoon of milk foam does the staining.
Vienna Waits|Einspänner|Austria|coffee|3|coffee 5,whip 3|Named for a one-horse carriage. The cream kept the driver’s coffee warm.
Cuban Missile Snooze|Cafecito|Cuba|coffee|2|espresso 3,syrup 1|The first drops are whipped with sugar into a pale foam, and that goes back on top.
Galão Gallop|Galão|Portugal|coffee|2.25|espresso 2,foam 6|One part coffee, three parts foamed milk, in a tall glass.
Dalgona Saga|Dalgona coffee|South Korea|coffee|3|coldmilk 6,icedcoffee 1,whip 2|Instant coffee, sugar and water, whipped for a long time. Half the world learned it at home in 2020.
Coco Kopi|Coconut coffee|Vietnam|coffee|3|espresso 3,coconut 4,ice 2|A Hanoi café favorite. The coconut is frozen and blended.
Spice Port|Arabic coffee|Saudi Arabia|coffee|2.25|coffee 5,saffron 1|Lightly roasted, scented with cardamom, and served with dates. Shake the cup when you have had enough.
Bumblebee|Honey cinnamon latte|Spain|coffee|2.75|espresso 3,milk 5,honey 1,cinnamon 1|Café con miel. The honey goes in first, so you can see the layers.
Red Cup Tonic|Espresso tonic|Sweden|coffee|3|ice 2,tonic 5,espresso 2|Two bitter things that somehow taste like grapefruit together.

Old Market|Papaya shake|Cuba|juice|2.5|papaya 4,coldmilk 3,syrup 1|Cubans say fruta bomba and not papaya, because there papaya means something ruder.
Sugar Apple Sally|Soursop juice|Colombia|juice|2.75|soursop 6,water 2|The fruit can weigh as much as a small dog. You strain out the seeds, which are not good for you.
Lychee Split|Lychee cooler|China|juice|2.5|lychee 4,soda 3,ice 1|An emperor had fresh lychees raced hundreds of miles on horseback for his favorite consort.
Aloe Goodbye|Aloe drink|South Korea|juice|2.5|aloe 5,grapefruit 1,honey 1|The chewy bits are the clear inside of the leaf, washed of its bitter yellow sap.
Cran You Dig It|Cranberry juice|United States|juice|2.25|cranberry 7,ice 1|Ripe cranberries bounce. Packing houses still test them that way.
Ginger Shot Clock|Ginger shot|Indonesia|juice|2.5|ginger 2,lemon 1,honey 1|Jamu sellers in Java still carry bottles of ginger and turmeric tonic on their backs.
Salted Lime Time|Nimbu pani|India|juice|2|lime 2,water 5,syrup 1,salt 1|Salt, sugar and water replace what you sweat out. It was a sports drink before there were any.
Tiger Nut Tom|Horchata de chufa|Spain|juice|2.5|tiger 7,ice 1|The original, from Valencia. You dip a long soft pastry in it.

Soda Jerk|Chocolate malt|United States|milk|3.25|vanilla 4,coldmilk 3,chocolate 1,malted 1|Malted milk powder was invented as food for babies.
Island Moss|Sea moss shake|Jamaica|milk|3.25|seamoss 4,coldmilk 3,cinnamon 1|Made from red seaweed, and sold all over the Caribbean as a source of strength.
Peanut Punch Line|Peanut punch|Trinidad and Tobago|milk|3|peanut 2,coldmilk 5,honey 1|Sold cold from carts. It is a meal with a straw.
Bean There|Soy milk|China|milk|2|soymilk 8|For breakfast with fried dough, sweet in the south, savory with vinegar further north.
Chaas Lounge|Chaas|India|milk|2|buttermilk 6,water 2,salt 1|Buttermilk with roasted cumin and salt, drunk after lunch to cool down.
Banana Republican|Banana milk|South Korea|milk|2.5|banana 3,coldmilk 5|The small round carton has been a bathhouse treat since the 1970s.
Champurrado Parade|Champurrado|Mexico|milk|2.75|cocoa 5,corn 2,cinnamon 1|Chocolate thickened with corn masa, for cold mornings and tamales.

Roy’s Horse|Roy Rogers|United States|zero|2.5|cola 6,grenadine 1,ice 1|Cola and grenadine, named for a singing movie cowboy.
Arnold’s Cousin|Spiced apple cooler|Canada|zero|2.75|apple 5,gingerbeer 3,cinnamon 1|Cinnamon tastes sweet to us even when there is no sugar in it.
Bitter Truth|Bitter lemon and tonic|United Kingdom|zero|2.5|tonic 5,lemon 1,ice 1|A real aperitif with no alcohol. Bitterness is what wakes the appetite.
Coconut Nojito|Virgin colada|Puerto Rico|zero|3.25|pineapple 4,coconut 2,ice 2|Same texture, same umbrella, and you can drive home.
Pear Shaped|Pomegranate spritz|Turkey|zero|3|pomegranate 3,soda 4,lemon 1|Turkey presses pomegranates on street corners all winter.`.split('\n').filter(Boolean).forEach(l => {
  const [name, style, country, kind, price, mix, fact] = l.split('|'), id = 'd' + slug(name); D.DRINKS[id] = D.makeDrink({ id, name, style, country, kind, price: +price, mix: mix.split(',').map(p => { const [a, n] = p.split(' '); return [a, +n]; }).filter(m => m[1] > 0), fact });
});
LOREDATA.GLASS.spirit = 45;
// the spirits shelf gets its own door, in front of the cocktails that use it
const old = { ...D.DRINKKIND }; for (const k in D.DRINKKIND) delete D.DRINKKIND[k]; for (const k in old) { if (k === 'mixed') D.DRINKKIND.spirit = 'Spirits, neat'; D.DRINKKIND[k] = old[k]; }
D.HOUSEPOUR.bar = ['mixed', 'beer', 'wine', 'spirit', 'zero'];
D.DRINKLIST = Object.values(D.DRINKS);
})();
