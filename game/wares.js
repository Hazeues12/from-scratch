// What each kind of business really sells. A butcher has cuts, a florist has stems, a bakery has a case. None of them shares a menu.
// name | price | cost | color | model | how a customer asks for it when they do not know the name | what to know about it
globalThis.WARES = (() => {
const RAW = {
butcher: ['Cuts', `Chuck roast|18|10|#8f3b34|steak|I want something for a slow stew. It can take all afternoon.|From the shoulder, which works all day. Its tough collagen melts into gelatin after hours of low heat.
Ribeye|24|14|#a83c34|steak|The steak with all the white marbling. I have one hot pan.|From the rib, where the muscle hardly works. The fat melts at pan heat, so cook it fast.
Flank steak|17|10|#9a3a30|steak|Long, flat, and I am slicing it thin for tacos.|Long fibers run one way. Slice across them and it is tender. Slice along them and it is rope.
Beef short ribs|22|13|#7a2e28|ribs|Ribs, but beef. I am braising them in wine.|Well marbled and full of collagen. Three hours covered, or cut thin across the bone for a Korean grill.
Brisket|26|15|#8a342c|roast|I have a smoker and twelve hours.|From the chest, which carries much of the steer’s weight. Done at about 200°F, when a probe slides in.
Oxtail|19|11|#a8483c|bone|The tail. My grandmother’s soup is nothing without it.|Full of gelatin. Once it was nearly free, and now everybody knows.
Pork shoulder|15|8|#d98a80|roast|I am making pulled pork for twenty people.|Called Boston butt, after the barrels it was once packed in. It is the shoulder.
Pork belly|16|9|#e8a79c|layers|Bacon, but before it is bacon.|Layers of fat and meat. Score the skin and dry it overnight for crackling.
Pork chops|14|8|#e09a8c|chop|Something quick on the bone for four on a Tuesday.|From the loin. Safe at 145°F with a three-minute rest, and still a little pink.
Lamb shanks|19|11|#8f3a3a|drum|One bone each, falling apart, with couscous.|The lower leg. One shank feeds one person and looks like a feast.
Whole chicken|13|7|#f0c9a4|roast|Sunday dinner, and soup on Monday.|Cheaper by the pound than parts. Save the back and the bones for stock.
Chicken thighs|10|5|#e8b690|drum|Chicken that will not dry out on me.|Dark meat holds more fat and collagen, so it forgives ten extra minutes.
Ground beef|11|6|#b0483c|mince|Burgers. Juicy ones.|Twenty percent fat makes the best burger. Cook ground meat to 160°F, because grinding mixes the surface in.
Marrow bones|9|3|#f0e2cc|bone|Something to roast and spread on toast. And the dog can have it after.|Roast at high heat for fifteen minutes. Cooked bones splinter, so the dog should get a raw one.
Fresh sausage|12|6|#c0665a|links|Something for the grill that I can put in a bun.|Cook it gently and do not prick it. The holes let the juice out.
Chicken livers|7|2|#7a2e2c|mince|I am making pâté.|One of the cheapest and most iron-rich foods in the shop.`],
florist: ['Stems', `Red roses|24|13|#c8202e|flowers|It is our anniversary. I would like to be obvious.|Red for love is old, but the Victorians wrote the whole code down in little books.
White lilies|20|10|#fbf7ee|flowers|It is for a funeral. Something white and calm.|Lilies are deadly to cats, even the pollen. Always ask if there is one at home.
Sunflowers|14|7|#ffc52e|flowers|Something to cheer up a friend. Big and yellow.|Young ones turn to follow the sun. Grown ones settle facing east.
Tulips|15|7|#ef5d7a|flowers|They should look like spring, and keep growing in the vase.|Tulips grow after they are cut, as much as an inch or more, and they bend toward light.
Peonies|26|15|#f6b6cc|flowers|The huge fluffy pink ones people wait all year for.|In season for only a few weeks in spring. Buy them as soft buds, like a marshmallow.
Carnations|10|4|#e2557a|flowers|Cheap, tough, and still alive in two weeks.|They can last two or three weeks. White ones were the first flower of Mother’s Day.
Marigolds|9|3|#ff9a1e|flowers|They are for our altar in November.|Mexican families lay paths of them so the dead can find the way home by the smell.
Lavender|12|5|#9a7ac8|flowers|It is for somebody who cannot sleep.|Hang it upside down to dry and it keeps its smell for a year.
Orchid in a pot|28|16|#d889d8|plant|A plant that flowers for months and looks expensive.|More orchids are killed by water than by drought. Once a week is plenty.
Snake plant|18|9|#4a8a4a|plant|A plant for a dark flat. I travel, and I forget.|It can go three weeks dry and lives with very little light.
Herb pot|8|3|#5fae4a|herb|Something green I can also cook with.|Cut from the top and it branches. Take leaves from the bottom and it dies tall and bald.
Succulents|9|3|#8fc4a0|artichoke|Small, fat leaves. My desk gets a lot of sun.|They store water in the leaves. If a leaf goes soft and clear, you have watered too much.
Baby’s breath|8|3|#f5f3ee|flowers|The little white cloud that goes around other flowers.|Used as filler for decades, until brides started carrying nothing else.
Eucalyptus|10|4|#9dbba8|herb|Gray-green leaves that smell clean, to fill out a vase.|Koalas live on it and not much else can. It dries well.
Hydrangea|18|9|#7ea6e0|flowers|Big round heads, blue or pink. My aunt grew them by the sea.|The same plant is blue in sour soil and pink in sweet soil.
Chrysanthemums|12|5|#e8b23a|flowers|Something for autumn.|In Japan they are the emperor’s flower. In France, Italy and Poland they are for graves, so ask who it is for.`],
books: ['Shelves', `The Locked Kitchen|9|5|#2d3a5a|book|A murder, please. With clues. I want to guess wrong.|Mystery. In a fair one, the reader sees every clue the detective does.
Two Tickets to Lisbon|9|5|#ef5d8a|book|Two people who cannot stand each other, and then they can.|Romance. It outsells nearly every other kind of fiction in America.
The Last Lighthouse Keeper|12|7|#3f6a8a|book|Something beautiful and sad for a long train ride.|Literary novel. Libraries count it as fiction, and readers count it as therapy.
Nine Moons of Tal|11|6|#5a3a8a|book|Spaceships. Or at least another planet.|Science fiction. Many call Frankenstein the first one. Mary Shelley began it at eighteen.
The Salt Crown|13|7|#8a6a2a|book|Dragons, maps in the front, and it should be very long.|Fantasy. The map in the front is half a promise.
The Cellar Door Opens|9|5|#3a1a1a|book|I do not want to sleep tonight.|Horror. Being scared in a safe place is how people practice.
Soup for One Hundred|22|12|#e2452e|book|I was just asked to feed a wedding.|Cookbook. Double a soup and the salt does not always double with it. Taste.
Bread, Slowly|24|13|#c8904a|book|I have a jar of sourdough and no idea what it wants.|Baking book. Bakers weigh flour because a cup can be off by a third.
A Short History of Salt Roads|15|8|#8a7a5a|book|My father reads only true things, about the past.|History. The word salary comes from the Latin for salt.
Ordinary Tuesdays|13|7|#6a8a6a|book|The true story of somebody’s life. Not a famous person.|Memoir. From the French word for memory.
Poems for the Bus|10|5|#e0a23a|book|Something short. I have eleven minutes a day.|Poetry. Read it out loud once, even if you feel silly.
Goodnight, Little Ladle|8|4|#7ac0d8|book|She is two. She will chew it.|Board book. Thick card, round corners, and words that rhyme.
The Case of the Missing Mutt|7|4|#8ac85a|book|He is eight and says he hates reading.|Chapter book. Short chapters let a new reader win often.
Birds of This Exact City|16|9|#4a7a4a|book|What is that noise outside my window every morning?|Field guide. Birds sing most at dawn, when the air is still and sound carries.`],
music: ['Crates', `Midnight Corner Quartet|18|10|#1f2a4a|record|Late night. A saxophone. Smoke, but not really.|Jazz, born in New Orleans. Blue notes are bent on purpose, a little flat.
Delta Porch Sessions|16|9|#3a2a1a|record|One person, one guitar, a great deal of trouble.|Blues, from the Mississippi Delta. Twelve bars, three chords, endless songs.
The Velvet Turnstiles|17|9|#a8202e|record|Singers in matching suits. I want to dance at a wedding.|Soul. Gospel singing turned toward somebody in the front row.
Block Party 79|19|10|#ffb52e|record|The very start of hip-hop. Two turntables.|Hip-hop began at parties in the Bronx in 1973. DJs looped the break because that was when people danced.
Yard Sound System|17|9|#2f8a3e|record|Slow, heavy bass, and the guitar lands in between the beats.|Reggae, from Jamaica. The guitar plays the offbeat, called the skank.
Barrio Brass|17|9|#e2452e|record|I have salsa class on Thursday and I am bad.|Salsa came together in New York from Cuban and Puerto Rican music. Everything follows the clave.
Lagos After Dark|20|11|#f08a2a|record|Horns, drums, and one song that lasts a whole side.|Afrobeat, from 1970s Nigeria: highlife, jazz and funk, with something to say.
Nocturnes at Low Tide|15|8|#c8d4e0|record|Piano, alone. I need to study.|Classical. A nocturne is simply a piece for the night.
Broken Amplifier|16|9|#24101f|record|Loud, fast, and over in two minutes.|Punk. Three chords were considered enough, and two would do.
Long Highway Home|16|9|#b8743a|record|A truck, a dog, a divorce.|Country. The steel guitar came to it from Hawaii.
Mirror Ball|17|9|#c85ad8|record|Strings, a steady thump, and a very tall pair of shoes.|Disco, from the clubs of 1970s New York. The kick drum hits all four beats.
Rooms Without Windows|18|10|#5a8ac8|record|No words, all machines, to work to.|Electronic. House is named after a club in Chicago, the Warehouse.
Songs from the Bollywood Express|18|10|#ef5d8a|record|From a film. Everybody sings, including the villain.|Hindi film music. Singers record the songs and the actors move their lips.
Fado for Maria|17|9|#4a2a3a|record|Portuguese, and so sad that it feels good.|Fado, from Lisbon. It is built on saudade, missing something you may never have had.`],
clothes: ['Racks', `Raincoat|42|22|#ffc52e|shirt|It rained on me on the way here.|Good seams are taped on the inside. Water comes in through the needle holes.
Wool sweater|38|20|#8a4a3a|shirt|Something warm that will not smell by Wednesday.|Wool can hold about a third of its weight in water before it feels wet. Wash it cold.
Linen shirt|34|18|#e8e0c8|shirt|I am going somewhere very hot.|Linen is made from flax stalks. The wrinkles are how you know it is real.
White T-shirt|14|6|#fbfbf8|shirt|Just a plain one. The one that goes with everything.|It started as underwear in the navy. Thicker cotton hangs better.
Denim jacket|48|26|#3a5a8a|shirt|Something I can wear for the next twenty years.|The word denim comes from serge de Nîmes, a cloth from a French town.
Silk scarf|26|13|#c85a8a|scarf|A present for my mother-in-law. Small and lovely.|One cocoon is a single thread, and it can run over half a mile.
Winter scarf|20|10|#2d62b8|scarf|My neck is cold.|Wrap it loosely. Trapped air is what keeps you warm.
Sun hat|22|11|#e8cf8a|cap|I burn in about nine minutes.|A brim of three inches shades the face, the ears and most of the neck.
Beanie|14|6|#dc3a24|cap|My ears. It is my ears.|You do not lose most of your heat through your head. It is just the part you forgot to cover.
Running shoes|58|32|#4ac0a0|shoes|I have signed up for a race. I regret it already.|Leave a thumb’s width at the toe. Feet swell when they run.
Rain boots|32|17|#e2b02e|boots|My kid jumps in every puddle there is.|The Wellington was a leather boot before it was rubber. It is named after the duke.
Mittens|13|6|#8ac85a|mitten|Gloves, but warmer.|Mittens beat gloves because the fingers share their heat.
Kitchen apron|19|9|#2aa39a|shirt|I ruin every shirt when I fry things.|Aprons tie in front so a cook can hang a towel from the knot.
Secondhand leather boots|45|22|#6a3a20|boots|Something already broken in by somebody else.|Leather can be resoled again and again. Glued shoes cannot.`],
toys: ['Shelves', `Wooden blocks|22|11|#e0a24a|blocks|She is one. Nothing she can swallow.|Anything that fits through a toilet paper tube is too small for a child under three.
Plush bear|18|8|#b87a4a|bear|It has to be hugged to sleep.|Named for President Roosevelt, who would not shoot a tied-up bear in 1902.
Rubber duck|5|2|#ffd23f|duck|Bath time is a battle.|In 1992 a ship lost about 28,000 bath toys. Scientists used them to follow ocean currents.
Yo-yo|7|3|#dc3a24|yoyo|Something for a pocket, that takes practice.|There is one in a painting on a Greek vase, about 2,500 years old.
Kite|16|8|#38b6e0|kite|We are going to the beach and it is windy.|Kites come from China, and early ones sent signals and measured distances.
Jigsaw puzzle|17|8|#6a8ac8|puzzle|For my grandfather and me, on a rainy weekend.|The first ones, in the 1760s, were maps sawn up to teach geography.
Chess set|28|14|#3a2a1a|chess|She is seven and beats everybody at everything.|It began in India around the sixth century. The queen was the weakest piece until the 1400s.
Toy car|6|3|#e2452e|car|He makes an engine noise all day long.|One of the biggest tire makers in the world, by number, is a toy company.
Marbles|8|3|#5ac0b0|marbles|Small, round, and he already knows not to eat them.|Children have played with them in clay and stone for thousands of years. For ages three and up.
Spinning top|9|4|#c85ad8|top|Something old-fashioned that does one thing well.|A top stays up because it is spinning. Tops have been found in ancient Egypt.
Jump rope|8|3|#ef5d8a|rope|She has too much energy and we have a small yard.|Ten minutes of it is as hard as a run.
Board game|26|13|#8a5cc7|box|There are six of us and it will not stop raining.|The maker of a famous property game sold it as fun. It was first designed to show why landlords are a problem.
Flying disc|10|4|#ffc52e|disc|Something to throw at the park. The dog may join in.|College students were throwing empty pie tins before there were discs.
Harmonica|15|7|#c8ccd4|harmonica|A first instrument. A quiet one, if that exists.|You play it breathing out and breathing in. It was the first instrument to play songs in space, in 1965.`],
candy: ['Jars', `Saltwater taffy|6|2|#ffb0d0|sprinkles|Soft, chewy, wrapped, and tastes of the boardwalk.|There is no sea water in it. The story is a flooded shop in Atlantic City and a joke that stuck.
Turkish delight|8|4|#f2a0b8|cubes|Soft cubes, dusted white, and they smell of roses.|Lokum: sugar and starch, cooked for hours. Starch sets it, not gelatin.
Salty licorice|7|3|#241a24|pebbles|I am from Finland. You know what I want.|Salmiakki gets its bite from ammonium chloride, not table salt.
Dark chocolate|9|5|#3a1c10|bar|Bitter. Seventy percent at least.|The number is how much of the bar came from the cacao bean.
Milk chocolate|8|4|#8a5430|bar|The smooth, sweet kind that melts at once.|Cocoa butter melts just under body heat, and that is the whole trick.
Peanut brittle|7|3|#d08a3a|chips|It should crack. And have nuts.|A little baking soda makes tiny bubbles, so it breaks and does not chip your tooth.
Gummy bears|6|2|#e2452e|pebbles|Small animals, please. Chewy ones.|Invented in Germany in the 1920s, after the dancing bears at street fairs.
Butterscotch|6|2|#e0922e|cubes|The hard gold ones my grandfather kept in his coat.|Brown sugar and butter, boiled past 270°F. There is no Scotch in it.
Marzipan fruit|10|5|#f2b04a|peach|Almond, and shaped like something else.|Sugar and ground almonds. Sicilian nuns are said to have hung it on bare trees to fool an archbishop.
Halva|9|4|#d8c49a|block|Crumbly, made of sesame, and not too sweet.|Sesame paste beaten with hot sugar. The fine threads are what make it flake.
Tamarind candy|6|2|#8a4a20|pebbles|Sour, sweet and with chili on it.|Mexican children eat it as a dare. Tamarind came from Africa by way of Asia.
Honeycomb|8|3|#f0b43a|block|Like a golden sponge, and it shatters.|Baking soda in hot syrup. It goes by cinder toffee, hokey pokey and sponge candy.
Candy floss|5|1|#ff9ac8|floret|Pink, and mostly air.|One of the two men who invented the machine was a dentist.
Nougat|9|5|#f6ecd8|block|White, chewy, with almonds.|Egg white and honey. Montélimar in France and Alicante in Spain both take it very seriously.`],
corner: ['Shelves', `Batteries|6|3|#3a3a44|tin|The smoke alarm will not stop chirping.|Most remotes take the thin AAA ones. Test them by dropping one: a dead one bounces.
Umbrella|12|6|#2d3a8a|umbrella|Have you looked outside?|A pocket one turns inside out at about thirty miles an hour. So does nearly everyone.
Phone charger|14|6|#f2f2f2|rope|Four percent. I have four percent.|Most new phones take the same small oval plug now.
Milk|4|2.6|#fdfdf8|carton|For my coffee, and for two kids.|Shops put it at the back so you walk past everything else.
Eggs|5|3.4|#e8cba8|eggs|I am in the middle of a cake and I have none.|In America eggs are washed, so they go in the fridge. In much of Europe they are not, and they do not.
Sliced bread|4|2|#d9a860|loaf|Toast. That is the whole plan.|Sold sliced since 1928. It was banned for a few weeks in the war, and people complained until it came back.
Bananas|2|1|#f2d23f|banana|Fruit I can eat while I walk.|Botanically they are berries. Strawberries are not.
Aspirin|7|3.5|#f6f6f6|jar|My head. Please, quietly.|The idea came from willow bark. Not for children.
Cold soda|2.5|1|#dc3a24|bottle|Something cold with bubbles.|It tastes less sweet when it is cold, which is why a warm one is so awful.
Instant noodles|2|.8|#ffb52e|sack|It is one in the morning and I have a kettle.|Invented in Japan in 1958 by Momofuku Ando, who ate them nearly every day and lived to 96.
Toothbrush|4|1.6|#4ac0e0|sticks|I am staying over, and I did not plan to.|Change it every three months.
Newspaper|2|.9|#efe9dd|card|I like to read it with my thumbs.|Good for the news, then for windows, then for fish.
Candles|5|2|#fff0c8|candle|The power went out on our floor.|Never leave one burning in a room with nobody in it.
Birthday card|4|1.2|#ef5d8a|card|It was yesterday. I need to fix this.|Write it in the shop. We have a pen on a string.
Cat food|3|1.4|#8a5cc7|tin|Somebody is angry at me and has whiskers.|Cats cannot taste sweet. They are missing the gene.`],
bakery: ['Case', `Croissant|3.5|1.1|#d9963e|croissant|The flaky one, with about a thousand layers.|Butter folded into dough again and again. Its parent is the Austrian kipferl.
Baguette|3|.8|#d9a452|loaf|Long and crusty. I will eat the end on the way home.|In France a traditional one may hold only flour, water, salt and yeast.
Sourdough loaf|7.5|2|#b8783a|loaf|The sour one with the big holes, for toast.|Wild yeast and bacteria raise it slowly. It keeps longer because it is sour.
Cinnamon roll|4|1.2|#c8803e|swirl|The swirly one with icing.|Sweden has a day for it, October 4. They eat theirs with cardamom and no icing.
Pain au chocolat|4|1.3|#a8642e|croissant|Flaky, with chocolate inside.|In southwest France it is a chocolatine, and they will correct you.
Pretzel|3|.8|#8a4a1e|ringbun|Brown, shiny, with salt, and shaped like a knot.|A dip in alkaline water makes it dark and gives it that pretzel smell.
Bagel|2.5|.7|#d09a50|ringbun|Round with a hole, and properly chewy.|Boiled before it is baked. That sets the crust and makes the chew.
Focaccia|4.5|1.2|#e0b060|flat|Flat, oily, with rosemary in the dimples.|From Genoa, where people dip it in cappuccino at breakfast.
Concha|2.75|.8|#f2b0c0|bun|The soft Mexican one with the shell on top.|Pan dulce. The top is a sugar crust cut like a seashell.
Egg tart|3|1|#f0b83a|puck|Custard, in a little flaky cup.|Portuguese monks used egg whites to starch their clothes, and had yolks to spare.
Melon bread|3|.9|#e8dc8a|bun|The Japanese one with a cookie crust.|Melonpan. Most have no melon. It is named for the look.
Anpan|3|.9|#a8602e|bun|A soft roll with sweet red beans inside.|Made in Tokyo in 1874 to get people who ate rice to try bread. The emperor liked it.
Challah|7|2|#c8802e|loaf|The braided one, for Friday night.|Made without dairy so that it can be eaten with meat.
Banana bread|4|1.1|#a8703a|loaf|Something for very brown bananas to become.|It took off in the 1930s, when baking powder was new and nobody threw anything out.`],
donut: ['Case', `Glazed ring|1.75|.5|#e8c080|ringbun|Just the normal one. Shiny.|Yeast dough, fried at about 375°F. The pale line around it shows that it floated.
Chocolate frosted|2|.6|#5a2e18|ringbun|With chocolate on top.|Dip it while it is still warm and the frosting sets flat.
Jelly filled|2.25|.7|#e0a860|bun|No hole. Red inside.|Berliners are called that everywhere but in Berlin, where they are pancakes.
Boston cream|2.5|.8|#6a3a1c|bun|Custard inside, chocolate on top.|The state doughnut of Massachusetts. Yes, there is one.
Old-fashioned|2|.6|#c08a4a|ringbun|Craggy and cracked. For dunking.|A cake doughnut fried cooler, so it splits and gets crisp edges.
Apple cider|2.25|.7|#b8743a|ringbun|It should taste like October.|Cider in the dough, cinnamon sugar on the outside. New England in the fall.
Maple bar|2.5|.8|#c8904e|stickbun|A long one. Is that maple?|A West Coast favorite, and some shops lay bacon on it.
Churro|2.5|.6|#c88a3a|stickbun|Long, ridged, with cinnamon sugar, and something to dip it in.|The star shape is for safety too. Smooth ones can burst in the oil.
Beignets|3|.7|#f2e6cc|cubes|Square pillows under a snowdrift of sugar.|From New Orleans, by way of France. Do not wear black.
Malasada|2.5|.7|#e0b070|bun|Round, sugared, no hole. I had one in Hawaii.|Portuguese workers brought them to the sugar plantations in the 1800s.
Cruller|2.25|.6|#e0b868|swirl|The light twisty one that is mostly air.|French crullers are made of the same dough as cream puffs. Steam does the lifting.
Mochi ring|2.75|.8|#f2a0c0|ringbun|Eight little balls in a circle. It pulls apart.|Tapioca or rice flour makes it stretchy. The shape was born in Japan.`],
icecream: ['Tubs', `Vanilla|3|.8|#fff0c8|scoop|Plain. But good plain.|Vanilla is the pod of an orchid. Nearly all of them are pollinated by hand.
Chocolate|3|.8|#6a3520|scoop|The brown one. Obviously.|Chocolate ice cream was written down before vanilla was, in Naples in the 1690s.
Strawberry|3|.9|#ff8fa8|scoop|Pink, with real fruit in it.|Cook the berries first. Raw ones are mostly water and freeze into pebbles.
Pistachio|3.5|1.4|#a8c87a|scoop|Nutty and green, but not too green.|Real pistachio is a dull, brownish green. Bright green is coloring.
Mango|3.25|1|#ffb52e|scoop|Tropical. Orange. Like summer.|Mango has so much pectin that it stays smooth with very little cream.
Ube|3.5|1.1|#8a5ac8|scoop|The purple one. My cousin will not stop talking about it.|A purple yam from the Philippines. It tastes of vanilla and nuts.
Black sesame|3.5|1.1|#6a6470|scoop|Gray, toasty and not very sweet.|Toast the seeds until they start to jump. Then grind them for a long time.
Mint chip|3.25|1|#8fe0c0|scoop|It is like brushing my teeth, but nice.|Invented by a student for a royal wedding in 1973. It won a silver cup.
Lemon sorbet|3|.7|#fff4a0|scoop|No milk. Something sharp and clean.|No dairy at all. A raw egg floats in the mix when there is enough sugar.
Dulce de leche|3.5|1.1|#d09a5a|scoop|Cooked milk, like soft caramel.|Milk and sugar stirred for hours. Argentina and Uruguay both say it is theirs.
Matcha|3.5|1.2|#9ab85a|scoop|Green tea. A little bitter.|Leaves shaded for weeks before picking, which makes them greener and sweeter.
Kulfi|3.5|1.2|#f0dcae|scoop|Dense, with cardamom. My mother froze it in cones.|Milk is boiled down and never churned. So there is no air in it, and it melts slowly.
Coffee|3.25|1|#c09a78|scoop|I need to wake up and I need dessert.|Rhode Island drinks coffee milk as its state drink, and eats this.
Rocky road|3.5|1.2|#7a4a34|scoop|Chocolate with marshmallow and nuts.|Named in 1929, to give people something to smile about in the Depression.`],
sweets: ['Case', `Tiramisu|7|2.4|#c8a078|layers|Coffee, cream and soft biscuits. It wakes you up.|The name means pick me up. It is younger than most of the people who order it.
New York cheesecake|6.5|2.3|#f6e6b8|wedge|Tall, heavy, made of cream cheese.|Cream cheese was invented by mistake in New York State in 1872.
Baklava|4|1.5|#c8862e|layers|Thin, sticky layers with nuts.|Cut it before it is baked, and pour cold syrup on while it is hot.
Crème brûlée|7|2|#e0a83a|puck|The custard that you crack with a spoon.|The sugar is burned with a torch just before it goes out, so it stays like glass.
Gulab jamun|4|1.2|#8a4420|pebbles|Warm little balls, soaked in rose syrup.|Milk solids fried slowly. The name means rose water and a dark plum.
Mochi|3.5|1.1|#f6d0dc|dumpling|Soft, stretchy, dusted, with something inside.|Steamed rice is pounded with mallets. It is a two-person job with a lot of trust.
Key lime pie|6|1.8|#f2f0b0|wedge|Sour, creamy, in a crumb crust.|The acid in the limes thickens the condensed milk, so it hardly needs an oven.
Black forest cake|7|2.5|#3a1c14|layers|Chocolate, cherries, whipped cream.|The cherry brandy is not optional in Germany. It is in the rules.
Pavlova|7|2|#fdf6f0|floret|A cloud of meringue with fruit on top.|Named for a dancer. Australia and New Zealand have argued over it for ninety years.
Flan|5|1.3|#d08a2e|puck|Wobbly, with caramel running down the sides.|The caramel goes in first and melts again in the oven. Turn it over and it is a sauce.
Mango sticky rice|6.5|2|#ffc04a|mango|Warm rice, cold mango, a little salty.|The salt in the coconut milk is what makes you keep eating.
Apple pie|5.5|1.7|#d09a50|wedge|Like a windowsill in a cartoon.|One of the oldest written recipes is English, from about 1381. It lists no sugar.
Macarons|3|1.2|#b8d8a8|cookies|Small, bright, two halves with cream between.|Almond and egg white. They rest until they have a skin, and the skin makes the feet.
Knafeh|6.5|2.2|#f08a2a|nest|Orange threads, hot cheese, syrup.|From Nablus. Yes, cheese. Eat it before it cools.`],
};
const WARES = {}, slug = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
for (const [type, [shelf, text]] of Object.entries(RAW)) WARES[type] = { shelf, items: text.split('\n').map(l => { const [name, price, cost, color, model, clue, about] = l.split('|'); return { id: 'w' + type.slice(0, 3) + slug(name), name, price: +price, cost: +cost, color, model, clue, about, type }; }) };
const BY = {}; for (const w of Object.values(WARES)) for (const i of w.items) BY[i.id] = i;
return { TYPES: WARES, BY };
})();
