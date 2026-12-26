// Real dishes from real places. country | region | name | vessel | what goes in, and how | a true thing about it
(() => {
// ways of cooking a few things that these kitchens rely on
for (const [id, m] of Object.entries({ tuna: 's', fennel: 's', gruyere: 's', salmon: 's', groundlamb: 'd', raisins: 'p', porkbelly: 'd', radish: 's', filo: 'd', zucchini: 's', beef: 'r', mahimahi: 'r' }).concat(Object.entries({'cornmeal': 't', 'shrimp': 'r', 'quesofresco': 'ps', 'manchego': 'g', 'creamcheese': 'd', 'palmoil': 'd', 'banana': 's', 'olives': 's', 'cilantro': 's', 'cajunseasoning': 's', 'cornedbeef': 'g', 'yellowsquash': 's', 'mustard': 'b', 'worcestershire': 'b', 'bacon': 's', 'whitebeans': 'b', 'swisschard': 'd', 'ricotta': 'd', 'parmesan': 'd', 'bread': 's', 'smokedpaprika': 'r', 'cream': 'd', 'yogurt': 'bt', 'rice': 'b', 'cranberries': 'r', 'goatcheese': 's', 'grapes': 's', 'cauliflower': 'd', 'cherries': 's', 'pomegranatemolasses': 's', 'walnuts': 's', 'lasagnasheets': 's', 'chickpeas': 'gt', 'ghee': 'r', 'seabream': 's', 'oysters': 'p', 'lettuce': 'p', 'dashi': 't', 'shiitake': 't', 'ketchup': 'p', 'stickyrice': 's', 'shrimppaste': 'r', 'tamarind': 'g', 'turmeric': 'g', 'plantainleaves': 'g', 'basil': 'g', 'lavash': 's', 'ginger': 'd', 'coconutmilk': 'b'}))) for (const x of m) if (!DATA.ING[id].methods.toLowerCase().includes(x)) DATA.ING[id].methods += x;
const D = DATA, slug = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
D.BOOK = `Mexico|la|Chiles en nogada|plate|poblano G,groundbeef P,walnuts R,pomegranate R,cream R,parsley R|Green chile, white walnut sauce, red pomegranate: the colors of the flag. Puebla serves it around Independence Day, when both walnuts and pomegranates are ripe.
Mexico|la|Cochinita pibil|leaf|pork B,plantainleaves T,orange R,habanero R,redonion R,tortilla G|Pib is the Mayan word for the pit it was buried in. The red comes from annatto seed, and the sourness from bitter oranges the Spanish brought.
Mexico|la|Mole poblano|plate|turkey S,mole S,rice S,sesame R|Puebla and Oaxaca both claim mole. A good one can hold more than twenty ingredients, and chocolate is only a small part of it.
Mexico|la|Pozole rojo|bowl|pork S,corn S,anchochili S,radish R,lettuce R,oregano R|Pozole is older than Mexico. It is made with hominy, corn soaked in mineral lime until the kernels swell and open like flowers.
Mexico|la|Chilaquiles|skillet|tortillachips R,salsaverde S,egg P,quesofresco R,redonion R|Breakfast for yesterday’s tortillas. The name comes from Nahuatl, the language of the Aztecs, and so do the words avocado, tomato and chocolate.
Mexico|la|Elote cup|bowl|corn G,mayo R,cotija R,lime R,chili R|Off the cob and in a cup it is called esquites. Street vendors in Mexico City sell it well past midnight.
Guatemala|la|Pepián|bowl|chicken S,pumpkinseeds P,sesame P,tomatillo S,anchochili S,rice S|One of the oldest dishes in Guatemala, where Mayan cooking met Spanish. Toasted pumpkin and sesame seeds thicken it.
El Salvador|la|Pupusas|plate|cornmeal P,pintobeans S,mozzarella G,cabbage R,vinegar R|El Salvador gives them their own day, the second Sunday of November. The pickled cabbage on the side is called curtido.
Honduras|la|Baleadas|board|flourtortilla G,pintobeans S,cream R,avocado R,egg P|A thick flour tortilla folded over beans. The north coast around La Ceiba says it started there.
Costa Rica|la|Gallo pinto|plate|rice P,blackbeans S,onion P,cilantro R,egg P|The name means spotted rooster, for the speckled look. Costa Rica and Nicaragua still argue over who made it first.
Panama|la|Sancocho|bowl|chicken S,yam S,corn S,cilantro R,garlic S|The Panamanian cure for a hot day and a late night alike. The herb that makes it is culantro, a long-leafed cousin of cilantro.
Colombia|la|Bandeja paisa|plate|redbeans S,rice S,groundbeef P,porkbelly P,egg P,avocado R,plantain D|A tray from the coffee hills of Antioquia, big enough to need its own platter.
Colombia|la|Arepas con queso|board|cornmeal D,quesofresco R,butter R,avocado R|People in Colombia and Venezuela were cooking corn cakes on clay griddles long before the Spanish came.
Venezuela|la|Pabellón criollo|plate|beef S,blackbeans S,rice S,plantain D|Shredded beef, black beans, white rice and sweet plantain. Venezuelans call it the national dish.
Brazil|la|Feijoada|bowl|blackbeans S,porkribs S,sausage S,rice S,collards P,orange R|Often served on Saturday so everyone can lie down after. The orange slices cut the richness.
Brazil|la|Moqueca|skillet|whitefish S,coconutmilk S,palmoil S,bellpepper S,tomato S,cilantro R|Bahia makes it with coconut milk and red palm oil. Espírito Santo makes it with neither, in a black clay pot, and says that is the real one.
Brazil|la|Pão de queijo|basket|cassava B,parmesan B,milk R,egg B|Made with cassava starch, so these cheese breads never had any wheat in them. Minas Gerais is their home.
Argentina|la|Asado with chimichurri|board|beefshortribs G,sausage G,chimichurri R,lettuce R|An asado is the meal and the gathering both. The cook is called the asador, and it is polite to clap for them.
Argentina|la|Beef empanadas|basket|puffpastry B,groundbeef P,onion P,olives R,egg B,cumin P|Each province folds the edge its own way, so the fold can tell you the filling.
Chile|la|Pastel de choclo|skillet|corn B,groundbeef P,chicken S,egg B,olives R,basil R|A corn-topped pie from Chile’s summer, when fresh corn comes in. Choclo is the Quechua word for corn.
Bolivia|la|Salteñas|basket|puffpastry B,beef S,potato S,greenpeas S,egg S|A baked pie with soup inside, eaten mid-morning. The trick is to bite a corner and drink first.
Peru|la|Ají de gallina|plate|chicken S,ajiamarillo S,walnuts R,milk S,rice S,egg S|The yellow comes from ají amarillo, a fruity chile grown in Peru for thousands of years.
Peru|la|Anticuchos|board|beef G,ajiamarillo R,cumin G,garlic G,potato S|Traditionally beef heart, a cut left to enslaved Africans in colonial Lima, who made it into something people line up for.
Ecuador|la|Encebollado|bowl|tuna S,cassava S,redonion R,tomato S,lime R,cilantro R|Ecuador’s favorite breakfast after a big night: tuna and yuca soup buried in pickled onions.
Cuba|ca|Ropa vieja|plate|beef S,tomatosauce S,bellpepper S,olives R,rice S,blackbeans S|It means old clothes, for the way the beef shreds. The idea came over from Spain and the Canary Islands.
Cuba|ca|Medianoche|board|brioche G,ham G,pork G,swisscheese G,pickles R,mustard R|The name means midnight, which is when Havana ate it after the shows. Sweet egg bread is what sets it apart from a Cubano.
Puerto Rico|ca|Mofongo|bowl|plantain D,garlic P,bacon P,stock S,shrimp P|Fried green plantain mashed with garlic and pork. The mashing comes from West African fufu.
Dominican Republic|ca|La bandera|plate|rice S,redbeans S,chicken S,lettuce R,plantain D|The flag: rice, beans and meat. It is lunch in much of the country on any ordinary day.
Haiti|ca|Griot with pikliz|plate|pork D,cabbage R,scotchbonnet R,vinegar R,plantain D,orange R|Pork is marinated in sour orange, simmered, then fried. Pikliz is the fiery pickled slaw that goes with it.
Haiti|ca|Soup joumou|bowl|pumpkin S,beef S,potato S,cabbage S,pasta S,thyme S|Every January 1st Haitians eat it for their independence in 1804. Under slavery they had been forbidden to have it. UNESCO listed it in 2021.
Jamaica|ca|Ackee and saltfish|plate|ackee P,saltcod P,onion P,scotchbonnet R,tomato P,thyme P|The national dish. Ackee is poisonous until the pod opens by itself, so nobody picks it early.
Trinidad and Tobago|ca|Doubles|basket|dough D,chickpeas S,curry S,cucumber R,tamarind R|Two soft fried breads with curried chickpeas between. The Deen family of Princes Town is credited with starting them in the 1930s.
Barbados|ca|Cou-cou and fish|plate|cornmeal S,okra S,whitefish S,tomato S,butter R|The national dish, traditionally with flying fish, which also appears on the country’s one-dollar coin.
United States|na|Shrimp and grits|bowl|shrimp P,cornmeal S,cheddar R,bacon P,scallion R|A fishermen’s breakfast from the South Carolina Lowcountry that ended up in fine dining rooms. Grits come from Native American corn cooking.
United States|na|Seafood gumbo|bowl|shrimp S,crab S,okra S,sausage P,rice S,cajunseasoning P|The word comes from a West African name for okra, ki ngombo. Louisiana made it from African, French, Spanish and Choctaw cooking at once.
United States|na|Texas brisket plate|board|beef B,blackpepper B,pickles R,bread R,onion R|Central Texas pitmasters use little more than salt, pepper, oak smoke and up to fifteen hours. German and Czech butchers started it.
United States|na|Lobster roll|basket|lobster S,brioche G,butter R,lemon R,celery R|Maine likes it cold with mayonnaise, Connecticut hot with butter. In colonial times lobster was so common it was fed to prisoners and servants.
United States|na|Buffalo wings|basket|chickenwings D,hotsauce R,butter R,celery R,bluecheese R|Teressa Bellissimo is usually credited, at the Anchor Bar in Buffalo in 1964. Nothing to do with buffalo.
United States|na|Cobb salad|bowl|lettuce R,chicken G,bacon P,egg S,avocado R,bluecheese R,tomato R|From the Brown Derby in Hollywood in the 1930s. The story goes that owner Bob Cobb raided his own icebox late one night.
United States|na|Navajo taco|plate|dough D,groundbeef P,pintobeans S,lettuce R,cheddar R|Fry bread was made from the flour and lard the government handed out after the forced Long Walk of the 1860s. It carries both pain and pride.
United States|na|Key lime pie|plate|grahamcrackers B,condensed R,lime R,egg B,whippedcream R|Before refrigeration reached the Florida Keys, canned condensed milk stood in for fresh. That is why it is in the pie.
United States|na|Chicken and waffles|plate|chicken D,waffle B,maplesyrup R,butter R,hotsauce R|Wells Supper Club in Harlem made it famous from 1938, feeding musicians too late for dinner and too early for breakfast.
Canada|na|Poutine|basket|potato D,cheddar R,gravy S|From rural Quebec in the 1950s. Several snack bars claim it. The cheese curds should squeak when you bite them.
Canada|na|Tourtière|plate|puffpastry B,pork S,potato S,cinnamon S,cloves S|Quebec’s Christmas Eve meat pie, eaten after midnight mass.
Canada|na|Butter tarts|board|puffpastry B,butter B,sugar B,egg B,raisins B|One of the few sweets that is truly Canadian. Whether raisins belong in them is a national argument.
United Kingdom|eu|Fish and chips|basket|cod D,batter D,potato D,vinegar R,greenpeas S|Fried fish came with Jewish refugees from Portugal and Spain. It was one of the few foods Britain never rationed in the Second World War.
United Kingdom|eu|Chicken tikka masala|bowl|chicken G,tikkapaste G,tomatosauce S,cream S,rice S|Its birthplace is disputed. The best-known story puts it in Glasgow in the 1970s, for a customer who found his chicken too dry.
United Kingdom|eu|Beef Wellington|board|beef P,puffpastry B,mushroom P,prosciutto R,mustard R|Named for the Duke of Wellington, or so people say. There is no recipe from his lifetime to prove it.
United Kingdom|eu|Shepherd’s pie|skillet|groundlamb P,potato B,greenpeas S,carrot S,gravy S|Only lamb makes it shepherd’s pie. With beef it is cottage pie.
United Kingdom|eu|Scotch eggs|basket|egg S,sausage B,breadcrumbs D,mustard R|A London store, Fortnum & Mason, says it made them for coach travelers in 1738. Historians are not all convinced.
Ireland|eu|Irish stew|bowl|lamb S,potato S,onion S,carrot S,thyme S|Traditionally made from mutton, potatoes and onions only. Purists still leave the carrots out.
Ireland|eu|Colcannon|bowl|potato S,kale S,butter R,scallion R,milk R|At Halloween, families hid a ring and a coin in the bowl to tell fortunes.
France|eu|Boeuf bourguignon|skillet|beef S,redwine S,bacon P,mushroom P,carrot S,thyme S|A Burgundy dish that uses wine to tame a tough cut. Julia Child cooked it on the first episode of her television show in 1963.
France|eu|Coq au vin|skillet|chicken S,redwine S,mushroom P,bacon P,shallot P,thyme S|Made for an old rooster too tough to roast. The long bath in wine is what saves it.
France|eu|Ratatouille|skillet|eggplant P,zucchini P,tomato S,bellpepper P,basil R,oliveoil R|From Nice. The name comes from an Occitan word for stirring up.
France|eu|Bouillabaisse|bowl|redsnapper S,mussels S,shrimp S,saffron S,fennel S,baguette B|Marseille fishermen made it from the bony fish they could not sell. The city’s restaurants signed a charter in 1980 on what may go in.
France|eu|Quiche Lorraine|plate|puffpastry B,bacon B,cream B,egg B,gruyere B|The oldest versions had no cheese at all. Lorraine was German-ruled at times, and the word comes from Kuchen, cake.
France|eu|Croque monsieur|board|bread G,ham G,gruyere B,butter P,mustard R|On Paris café menus by 1910. Put a fried egg on top and it becomes a croque madame.
France|eu|Duck confit|plate|duck B,potato P,garlic B,thyme B,lettuce R|Salt and duck fat kept meat through winter in Gascony before anyone had a refrigerator.
France|eu|Crêpes suzette|plate|batter P,orange R,butter P,sugar P|Set alight at the table. A waiter named Henri Charpentier claimed he invented it by accident in 1895, for a prince. Few believe him.
Belgium|eu|Moules-frites|skillet|mussels S,whitewine S,celery S,butter R,potato D|Belgians say they invented the French fry too, frying potatoes along the Meuse when the river froze and there was no fish.
Netherlands|eu|Bitterballen|board|beef S,breadcrumbs D,gravy S,mustard R|The Dutch bar snack. The middle is molten, and every tourist learns it the hard way.
Germany|eu|Sauerbraten|plate|beef S,vinegar S,cabbage S,potato S,raisins S|The roast sits in vinegar and spices for up to ten days before it is cooked.
Germany|eu|Currywurst|basket|bratwurst G,ketchup R,curry S,potato D|Herta Heuwer started selling it in Berlin on September 4, 1949, after trading with British soldiers for curry powder.
Germany|eu|Black Forest cake|plate|batter B,chocolate B,cherries R,whippedcream R|The cherry spirit in it, Kirschwasser, comes from the Black Forest. The cake itself may not.
Austria|eu|Wiener schnitzel|plate|veal D,breadcrumbs D,lemon R,potato S,parsley R|By Austrian law it must be veal to use the name. Pork has to say so on the menu.
Austria|eu|Apple strudel|board|filo B,apple B,cinnamon B,raisins B,butter B|The dough should be stretched thin enough to read a love letter through. The oldest known recipe, from 1697, is in the Vienna city library.
Switzerland|eu|Cheese fondue|bowl|gruyere S,whitewine S,garlic S,bread R|A Swiss cheese makers’ union pushed it as the national dish in the 1930s, to sell more cheese. It worked.
Spain|eu|Paella valenciana|skillet|rice S,rabbit P,chicken P,greenbeans S,saffron S,rosemary S|The original from the fields around Valencia has rabbit, not shrimp. The burnt crust at the bottom, socarrat, is the prize.
Spain|eu|Gazpacho|bowl|tomato R,cucumber R,bellpepper R,oliveoil R,bread R,vinegar R|Older than the tomato in Europe. It began as bread, garlic, oil and vinegar, food for people working in the Andalusian sun.
Spain|eu|Tortilla española|board|egg P,potato P,onion P,oliveoil P|Nothing like a Mexican tortilla. Spain is still split on whether the onion belongs.
Spain|eu|Patatas bravas|basket|potato D,tomatosauce S,smokedpaprika S,mayo R|Brave potatoes, for the heat. Madrid bars in the 1950s made them a tapas standard.
Portugal|eu|Bacalhau à Brás|skillet|saltcod P,potato D,egg P,onion P,olives R|The Portuguese say there is a salt cod recipe for every day of the year. The fish itself comes from cold waters far away.
Portugal|eu|Pastéis de nata|basket|puffpastry B,custard B,cinnamon R|Monks in Lisbon used egg whites to starch clothes, so the yolks went into pastry. The Belém bakery has kept the recipe secret since 1837.
Italy|eu|Spaghetti carbonara|bowl|pasta S,egg S,pancetta P,parmesan R,blackpepper R|Written recipes only appear after the Second World War. One theory gives credit to American army bacon and eggs. Romans never add cream.
Italy|eu|Risotto alla milanese|plate|rice S,saffron S,butter S,parmesan R,whitewine S|Legend says a glassmaker’s apprentice colored the rice with saffron at a wedding in 1574, as a joke.
Italy|eu|Lasagna bolognese|skillet|lasagnasheets B,groundbeef S,tomatosauce S,cream B,parmesan B|Bologna registered an official recipe for the ragù with its chamber of commerce in 1982.
Italy|eu|Osso buco|plate|veal S,whitewine S,polenta S,carrot S,parsley R|It means bone with a hole. The marrow inside is the best part, and there is a tiny spoon for it.
Italy|eu|Arancini|basket|rice S,groundbeef S,mozzarella R,breadcrumbs D,greenpeas S|Little oranges, for the shape. Palermo calls them feminine, arancina, and Catania masculine, arancino. They mean it.
Italy|eu|Tiramisu|plate|ladyfingers R,espresso R,mascarpone R,custard R,cocoapowder R|Means pick me up. It is younger than you would think: Treviso, around 1970, though a neighboring region disputes it.
Italy|eu|Caprese|plate|tomato R,mozzarella R,basil R,oliveoil R|From the island of Capri, and red, white and green like the flag. Salt the tomato, never the cheese.
Greece|eu|Moussaka|skillet|eggplant P,groundlamb P,tomatosauce S,cream B,cinnamon S|The creamy top was added in the 1920s by Nikolaos Tselementes, a chef so influential that his name is Greek for cookbook.
Greece|eu|Greek village salad|bowl|tomato R,cucumber R,feta R,kalamataolives R,redonion R,oregano R|In Greece there is no lettuce in it, and the feta comes as one slab on top.
Greece|eu|Spanakopita|board|filo B,spinach P,feta B,dill R,scallion P|Phyllo means leaf. Cooks on the island of Skopelos roll theirs in a coil and fry it.
Turkey|me|İskender kebab|plate|groundlamb G,pita G,tomatosauce S,yogurt R,butter R|Named for İskender Efendi of Bursa, who turned the roasting spit upright in the 1860s. His family still runs the restaurant.
Turkey|me|Menemen|skillet|egg P,tomato S,bellpepper P,onion P,bread G|In 2018 a food critic’s poll on whether onions belong drew over 400,000 votes. Onions won by a hair.
Turkey|me|Baklava|board|filo B,pistachios B,butter B,honey R|Palace cooks in Istanbul baked it by the tray for the sultan’s soldiers every Ramadan. Gaziantep makes the most famous one now.
Georgia|me|Khachapuri|board|dough B,feta B,mozzarella B,egg B,butter R|The boat-shaped one comes from Adjara, by the Black Sea. Economists in Georgia track inflation by what it costs to make one.
Georgia|me|Khinkali|plate|dumplingwrap T,groundbeef S,onion S,blackpepper R,cilantro R|Hold it by the topknot, bite, drink the broth. You leave the knots on the plate to show how many you ate.
Russia|eu|Beef stroganoff|skillet|beef P,mushroom P,sourcream S,onion P,eggnoodles S|Named for the Stroganov family. A recipe was in print by 1871, without mushrooms or onions.
Russia|eu|Salmon blini|plate|batter P,smokedsalmon R,sourcream R,dill R,salmonroe R|Round and golden like the sun, eaten by the stack at Maslenitsa to say goodbye to winter.
Ukraine|eu|Chicken Kyiv|plate|chicken D,butter R,breadcrumbs D,dill R,potato S|Cut it gently. The butter is under pressure, and it goes for shirts.
Ukraine|eu|Holubtsi|skillet|cabbage S,rice S,groundbeef S,tomatosauce S,sourcream R|The name means little doves. They are on the table at Christmas Eve, usually without meat that night.
Hungary|eu|Goulash|bowl|beef S,onion P,smokedpaprika S,potato S,bellpepper S|Gulyás means herdsman. In Hungary it is a soup, and paprika only came along after peppers arrived from the Americas.
Poland|eu|Bigos|skillet|sauerkraut S,cabbage S,sausage S,mushroom S,prunes S|Hunter’s stew. It is meant to be reheated for days, and everybody agrees the third day is best.
Romania|eu|Sarmale|skillet|sauerkraut S,pork S,rice S,polenta S,sourcream R|Stuffed cabbage came through the Ottoman kitchen, and the word is Turkish: sarma, a wrapped thing.
Sweden|eu|Swedish meatballs|plate|groundbeef P,cream S,potato S,cranberries S,dill R|In 2018 Sweden’s own account announced they were based on a recipe King Charles XII brought home from Turkey.
Denmark|eu|Smørrebrød|board|ryebread R,herring R,redonion R,egg S,dill R|There is an order to it: fish first, then meat, then cheese. You eat it with a knife and fork.
Norway|eu|Fårikål|bowl|lamb S,cabbage S,blackpepper S,potato S|Norway’s national dish has its own day, the last Thursday in September. It is four ingredients and patience.
Finland|eu|Salmon soup|bowl|salmon S,potato S,cream S,leek S,dill R|Lohikeitto. On cold days it is on lunch menus all over Helsinki, with dark rye bread.
Lebanon|me|Fattoush|bowl|pita B,tomato R,cucumber R,sumac R,mint R,radish R|A way to use up stale bread. Sumac gives the sour, and it is a dried berry, not a spice from a seed.
Lebanon|me|Kibbeh|plate|bulgur S,groundlamb D,pinenuts P,onion P,cinnamon S|Cooks once pounded it in a stone mortar so big you could hear the village making dinner.
Syria|me|Muhammara|bowl|roastedpeppers R,walnuts R,pomegranatemolasses R,breadcrumbs P,pita G|From Aleppo, home of the pepper it is named after. Muhammara just means reddened.
Israel|me|Shakshuka|skillet|egg S,tomatosauce S,bellpepper P,cumin P,pita G|Tunisian Jews brought it to Israel in the 1950s. North Africa has been eating it far longer.
Iran|me|Ghormeh sabzi|bowl|lamb S,fenugreekleaves S,parsley S,kidneybeans S,lime R,rice S|Dried limes give it the dark, sour edge. Iranians abroad say one pot scents the house for days.
Iran|me|Zereshk polo|plate|chicken S,rice S,cranberries S,saffron S,butter P|The red jewels are dried barberries. We use cranberries. Iran grows most of the world’s saffron.
Iraq|me|Masgouf|board|trout G,turmeric P,tamarind R,tomato G,onion R|River fish split open and stood up around a fire. It has been a Baghdad riverside dinner for generations.
Yemen|me|Mandi|plate|lamb B,rice S,almonds P,raisins P,cardamom S|The meat hangs above the rice in a clay pit, so everything it drips goes into the grains.
Saudi Arabia|me|Kabsa|plate|chicken S,rice S,tomato S,cloves S,raisins P,almonds P|Everyone eats from one great platter, with the right hand.
Uzbekistan|me|Plov|skillet|lamb P,rice S,carrot P,cumin P,garlic S|A master cook, the oshpaz, may make one pot for a thousand wedding guests. It is served early in the morning.
Afghanistan|sa|Kabuli pulao|plate|lamb S,rice S,carrot P,raisins P,almonds P,cardamom S|Named for Kabul. The sweet carrots and raisins on top were once a sign that a family was doing well.
Pakistan|sa|Nihari|bowl|beef S,ginger R,garammasala S,chili R,naan G|Slow-cooked overnight and eaten at sunrise. Some cooks stir a little of each pot into the next, for years.
India|sa|Butter chicken|bowl|chicken G,tomatosauce S,butter S,cream S,garammasala S,naan G|The Moti Mahal restaurant in Delhi is credited, in the 1950s: leftover tandoori chicken in a buttery tomato sauce.
India|sa|Hyderabadi biryani|plate|rice S,goat S,saffron S,yogurt R,mint R,onion D|The pot is sealed with dough so the steam cannot get out. This is called dum.
India|sa|Masala dosa|plate|batter P,potato S,curryleaves P,mustardseed P,coconut R|The batter of rice and lentils ferments overnight, which makes the bubbles and the sour. Udupi in the south made it famous.
India|sa|Chana masala|bowl|chickpeas S,tomato S,garammasala P,ginger P,cilantro R,rice S|India grows more chickpeas than any other country, by a very long way.
India|sa|Samosas|basket|puffpastry D,potato S,greenpeas S,cumin P,tamarind R|They came to India from Persia and Central Asia centuries ago, filled with meat. The potato arrived later, with the Portuguese.
India|sa|Vindaloo|bowl|pork S,vinegar S,chili S,garlic P,rice S|From Portuguese carne de vinha d’alhos, meat with wine and garlic. Goa swapped the wine for vinegar and added chiles.
Sri Lanka|sa|Kottu roti|skillet|paratha P,chicken P,egg P,curryleaves P,cabbage P|You hear it before you smell it: two metal blades chopping bread on a hot griddle, in rhythm.
Bangladesh|sa|Ilish in mustard|leaf|mackerel S,mustard R,turmeric S,chili R,rice S|Hilsa is the national fish, and Bangladesh catches most of the world’s supply. Any rich, oily fish will stand in.
Nepal|sa|Momo|basket|dumplingwrap T,chicken S,ginger S,tomato S,sesame R|Newar traders brought the idea back from Tibet. In Kathmandu there is a momo stall within sight of nearly anywhere.
Tibet|ea|Thukpa|bowl|noodles S,beef S,napacabbage S,ginger S,scallion R|A noodle soup for thin air. At altitude water boils cooler, so everything simmers longer.
Mongolia|ea|Buuz|basket|dumplingwrap T,groundlamb S,onion S,cabbage R|Families make hundreds for the lunar new year and freeze them outdoors, which in a Mongolian February is no trouble.
China|ea|Peking duck|board|duck B,hoisin R,scallion R,cucumber R,flourtortilla G|Air is pumped under the skin so it lifts off the fat and crisps. Beijing’s Bianyifang has roasted ducks since the 1400s.
China|ea|Mapo tofu|bowl|tofu S,groundbeef P,doubanjiang P,sichuanpepper P,rice S|Named for a pockmarked old woman, Mrs. Chen, who ran a small restaurant in Chengdu in the 1800s.
China|ea|Kung pao chicken|plate|chicken P,peanuts P,chili P,sichuanpepper P,scallion R,rice S|Named for Ding Baozhen, a governor of Sichuan whose title was Gongbao, palace guardian.
China|ea|Char siu|board|pork G,honey G,hoisin R,soysauce R,rice S|Fork roast: strips of pork hung on long forks over the fire. It is Cantonese, and it hangs in the window.
China|ea|Xiao long bao|basket|dumplingwrap T,groundbeef S,ginger R,bonebroth S,ricevinegar R|The soup goes in as jelly and melts in the steamer. The usual home given is Nanxiang, outside Shanghai. Pork is the classic filling.
China|ea|Congee|bowl|rice S,ginger R,scallion R,saltedegg R,chicken S|One part rice to ten of water, and time. It is what China eats for breakfast, and what your grandmother makes when you are ill.
China|ea|Hot pot|bowl|beef S,doubanjiang S,mushroom S,tofu S,napacabbage S,glassnoodles S|Boatmen on the river at Chongqing are said to have cooked cheap cuts this way, in broth hot enough to hide the smell.
Taiwan|ea|Beef noodle soup|bowl|noodles S,beef S,soysauce S,doubanjiang S,bokchoy P,scallion R|Soldiers who came from Sichuan after 1949 are usually credited. Taipei holds a festival every year to find the best.
Taiwan|ea|Gua bao|board|steamedbun T,porkbelly S,peanuts R,cilantro R,pickles R|Nicknamed tiger bites pig, for how the bun looks with its mouth full.
Hong Kong|ea|Wonton noodles|bowl|eggnoodles S,dumplingwrap T,shrimp S,bokchoy S,stock S|The spoon goes under the noodles on purpose, to lift them out of the soup so they stay springy.
Hong Kong|ea|Egg tarts|basket|puffpastry B,custard B|British custard tarts met Cantonese bakeries in the 1940s. The last British governor loved them so much one shop is still called his favorite.
Japan|ea|Okonomiyaki|plate|batter P,cabbage P,porkbelly P,mayo R,bonitoflakes R|Means cook what you like. Osaka mixes everything together. Hiroshima builds it in layers with noodles.
Japan|ea|Tonkatsu curry|plate|pork D,breadcrumbs D,curry S,rice S,carrot S,potato S|Curry came to Japan through the British navy in the 1870s, and the Japanese navy still eats it every Friday.
Japan|ea|Gyudon|bowl|beef S,onion S,soysauce S,rice S,egg S,pickledginger R|Fast food since the 1890s, when it fed workers at Tokyo’s fish market.
Japan|ea|Takoyaki|leaf|batter P,octopus S,mayo R,bonitoflakes R,scallion R|Tomekichi Endo of Osaka is credited in 1935. The bonito flakes wave in the heat as if they were alive.
Japan|ea|Shrimp tempura|basket|shrimp D,batter D,sweetpotato D,dashi S,daikon R|Portuguese missionaries showed Nagasaki how to batter and fry in the 1500s. The name likely comes from their word for a fasting season.
Japan|ea|Nigiri sushi|board|rice S,tuna R,salmon R,wasabi R,soysauce R|Hanaya Yohei made it a fast street snack in Tokyo in the 1820s. Raw salmon came much later: Norway talked Japan into it in the 1980s.
South Korea|ea|Tteokbokki|skillet|ricecakes S,gochujang S,fishcake S,scallion R,egg S|The palace version used soy sauce. The red one is from Seoul’s Sindang-dong, where Ma Bok-rim started selling it in 1953.
South Korea|ea|Korean fried chicken|basket|chickenwings D,gochujang P,garlic P,sesame R,kimchiradish R|Fried twice, which cooks out the fat and leaves a shell that stays crisp under sauce.
South Korea|ea|Japchae|plate|glassnoodles P,spinach P,carrot P,shiitake P,sesameoil R,beef P|It had no noodles when it was first made for a king in the 1600s. They joined about three hundred years later.
South Korea|ea|Galbi|board|beefshortribs G,asianpear R,soysauce G,garlic G,lettuce R|Grated pear goes into the marinade because its enzymes soften the meat.
South Korea|ea|Naengmyeon|bowl|soba S,bonebroth S,cucumber R,asianpear R,egg S,mustard R|Icy buckwheat noodles from the north, from Pyongyang, once eaten only in winter.
Vietnam|se|Bún chả|bowl|ricenoodles S,pork G,fishsauce R,mint R,lettuce R,chili R|Hanoi’s lunch. In 2016 an American president ate it on a plastic stool there, and the shop put his table behind glass.
Vietnam|se|Fresh summer rolls|board|ricepaper R,shrimp S,ricenoodles S,mint R,lettuce R,peanutsauce R|The rice paper is dipped in water, not cooked. It finishes softening while you roll.
Vietnam|se|Bánh xèo|plate|batter P,shrimp P,porkbelly P,beansprouts P,turmeric P,lettuce R|Named for the sound it makes when the batter hits the pan: xèo.
Vietnam|se|Cao lầu|bowl|udon S,pork S,lettuce R,mint R,beansprouts R|Found in the old port of Hội An. People there insist the water has to come from one particular ancient well.
Thailand|se|Tom yum goong|bowl|shrimp S,lemongrass S,galangal S,thaichili S,lime R,mushroom S|Tom means boiled, yum is hot and sour. The herbs are for flavor, and you leave them in the bowl.
Thailand|se|Som tam|plate|greenpapaya R,peanuts R,lime R,fishsauce R,thaichili R,cherrytomatoes R|The tall mortar is part of the recipe. It bruises the papaya so the dressing can get in.
Thailand|se|Khao soi|bowl|eggnoodles S,chicken S,redcurrypaste S,coconutmilk S,shallot D,lime R|Chiang Mai’s curry noodles, topped with more noodles fried crisp. Muslim traders from Yunnan are thought to have brought it.
Thailand|se|Mango sticky rice|leaf|stickyrice T,mango R,coconutmilk S,sesame R|A spring dish, when the best mangoes come in. Orders exploded in 2022 after a Thai rapper ate it on stage in California.
Malaysia|se|Nasi lemak|leaf|rice S,coconutmilk S,egg S,anchovies P,peanuts P,cucumber R,sambal P|Rice cooked in coconut milk, wrapped in a banana leaf. Malaysia eats it at breakfast, and then again whenever.
Malaysia|se|Laksa|bowl|ricenoodles S,shrimp S,coconutmilk S,lemongrass S,friedtofu S,sambal S|Penang’s is sour with tamarind and fish. The southern one is creamy with coconut. Ask which before you order.
Malaysia|se|Roti canai|plate|paratha P,curry S,lentils S|The cook throws the dough in the air until it is thin enough to see through, then folds it back on itself.
Singapore|se|Hainanese chicken rice|plate|chicken S,rice S,ginger R,cucumber R,chili R|Hainan immigrants brought it. The rice, cooked in chicken fat and broth, is what people judge.
Singapore|se|Chili crab|skillet|crab S,chili S,tomatosauce S,egg S,steamedbun T|Cher Yam Tian first cooked it for her husband in 1956 and sold it from a pushcart. It is not very spicy.
Indonesia|se|Beef rendang|leaf|beef S,coconutmilk S,lemongrass S,galangal S,chili S,rice S|The Minangkabau of West Sumatra cook it for hours until the coconut milk fries the meat. Then it keeps for weeks.
Indonesia|se|Nasi goreng|plate|rice P,egg P,sambal P,shrimp P,scallion R,cucumber R|Fried rice for breakfast, using last night’s rice. The dark sweetness is kecap manis, a thick soy sauce.
Indonesia|se|Chicken satay|board|chicken G,peanutsauce R,palmsugar P,lime R,ricecakes S|Street vendors on Java started it, likely inspired by kebabs from Muslim traders.
Indonesia|se|Gado-gado|plate|greenbeans S,beansprouts S,egg S,tempeh P,peanutsauce R,potato S|It means mix-mix. Tempeh is Javan, and one of the only soy foods that did not begin in China.
Philippines|se|Lechon kawali|board|porkbelly D,vinegar R,garlic R,chili R,rice S|Boiled until soft, dried, then fried until it shatters.
Philippines|se|Sinigang|bowl|pork S,tamarind S,tomato S,radish S,spinach S|In 2021 an online food guide’s readers rated it the best vegetable soup in the world. It is sour on purpose.
Philippines|se|Halo-halo|bowl|icecream R,ube S,redbeans S,coconut R,condensed R,jackfruit R|Mix-mix, again. The shaved ice came with Japanese vendors before the Second World War.
Myanmar|se|Mohinga|bowl|ricenoodles S,catfish S,lemongrass S,turmeric S,egg S,cilantro R|Fish noodle soup for breakfast, sold from before dawn. Many people call it the national dish.
Cambodia|se|Fish amok|leaf|whitefish T,coconutmilk R,lemongrass S,turmeric S,rice S|Steamed in a banana leaf cup until it sets like custard.
Laos|se|Larb|plate|groundbeef P,mint R,lime R,fishsauce R,stickyrice T,chili R|The crunch is toasted rice, ground. Laos eats more sticky rice per person than anywhere else.
Morocco|af|Lamb tagine|skillet|lamb S,prunes S,almonds P,cinnamon S,couscous T|The pot has the same name. Its cone sends the steam back down, so it hardly needs water, which matters in a desert.
Morocco|af|Bastilla|plate|filo B,chicken S,almonds P,cinnamon B,egg S|Pigeon pie dusted with sugar and cinnamon, for weddings. Chicken does the job now.
Tunisia|af|Brik|board|filo D,egg P,tuna R,capers R,harissa R|The yolk must stay runny. In one old story the groom had to eat one without spilling before he could marry.
Algeria|af|Couscous with vegetables|plate|couscous T,chickpeas S,carrot S,zucchini S,lamb S,harissa R|Algeria, Mauritania, Morocco and Tunisia asked UNESCO together, and couscous was listed in 2020.
Egypt|af|Koshari|bowl|rice S,lentils S,macaroni S,chickpeas S,tomatosauce S,onion D|Rice, lentils, pasta and chickpeas in one bowl. It probably began with a dish Indian soldiers of the British army ate.
Egypt|af|Ful medames|bowl|favabeans S,cumin S,lemon R,oliveoil R,pita G,egg S|Fava beans buried in the embers overnight. Beans have been found in tombs from ancient Egypt.
Ethiopia|af|Doro wat|leaf|chicken S,berbere S,egg S,ghee S,onion S,injera R|The onions cook dry, without oil, for the better part of an hour. Each guest should get a whole egg.
Ethiopia|af|Kitfo|leaf|beef R,ghee S,cardamom R,injera R,collards S|Raw beef warmed with spiced butter, from the Gurage people. Ask for lebleb if you want it lightly cooked.
Kenya|af|Nyama choma|board|goat G,cornmeal S,tomato R,onion R,cilantro R|Simply roast meat, in Swahili. You pick your cut at the butcher’s window and they bring it on a board.
Tanzania|af|Zanzibar pizza|plate|dough P,groundbeef P,egg P,onion P,mayo R|Not really a pizza. Night market cooks in Stone Town fold it like a parcel and fry it.
Uganda|af|Rolex|board|paratha P,egg P,cabbage P,tomato R|Say rolled eggs quickly. That is where the name came from.
Ghana|af|Waakye|leaf|rice S,blackeyed S,tomatosauce S,egg S,plantain D|Sorghum leaves turn the rice and beans the color of brick. It comes wrapped in a leaf from a stall with a line.
Ghana|af|Red red|bowl|blackeyed S,palmoil S,tomato S,plantain D,ginger P|Red for the palm oil, and red again for the ripe plantain.
Nigeria|af|Egusi soup|bowl|egusiseeds S,spinach S,palmoil S,goat S,driedfish S,yam S|Egusi are melon seeds, ground until they curdle like scrambled egg. You eat it with your hand and a ball of pounded yam.
Senegal|af|Thieboudienne|plate|whitefish S,rice S,tomato S,carrot S,cabbage S,cassava S|Penda Mbaye, a cook in Saint-Louis, is credited. It is the ancestor of jollof rice, and UNESCO listed it in 2021.
Senegal|af|Chicken yassa|plate|chicken G,onion P,lemon R,mustard R,rice S|From Casamance in the south. The onions weigh as much as the bird.
Mali|af|Maafe|bowl|beef S,peanutsauce S,tomato S,sweetpotato S,rice S|Peanuts came to West Africa from South America with Portuguese ships, and stayed for dinner.
Cameroon|af|Ndolé|plate|spinach S,peanuts S,shrimp P,beef S,plantain D|Made with bitterleaf, washed many times until it is only pleasantly bitter.
Angola|af|Muamba de galinha|bowl|chicken S,palmoil S,okra S,garlic S,cornmeal S|Chicken in red palm oil. Muamba is the word for the pulp of the palm fruit.
Mozambique|af|Piri-piri prawns|skillet|shrimp G,periperisauce G,garlic G,lemon R,rice S|Pili-pili is Swahili for pepper. The little chile came from the Americas and made itself at home.
South Africa|af|Bobotie|skillet|groundbeef P,egg B,curry P,raisins P,bread R,mango R|Cape Malay cooks, many of them brought as slaves from Indonesia by the Dutch, made this custard-topped classic.
South Africa|af|Bunny chow|board|bread R,goat S,curry S,potato S,carrot R|Durban’s Indian community put curry in a hollow loaf so workers could carry it. There is no rabbit.
Australia|oc|Meat pie|plate|puffpastry B,groundbeef S,gravy S,onion S,ketchup R|Eaten one-handed at the football. Australians get through hundreds of millions a year.
Australia|oc|Barramundi and finger lime|plate|barramundi P,fingerlime R,asparagus G,butter P,macadamias P|Barramundi is an Aboriginal word for large-scaled river fish. Most of them hatch male and turn female later.
Australia|oc|Pavlova|plate|meringue B,whippedcream R,strawberries R,kiwi R,passionfruit R|Named for the dancer Anna Pavlova, who toured in 1926. Australia and New Zealand have fought over it ever since.
New Zealand|oc|Hāngī|leaf|lamb S,sweetpotato S,pumpkin S,cabbage S,potato S|A Māori meal cooked in the ground on hot stones for hours. It is as much about who comes as what is in it.
Fiji|oc|Kokoda|bowl|mahimahi R,lime R,coconutmilk R,tomato R,chili R|Fish cooked by lime juice, then softened with coconut milk. Often served in half a shell.
Hawaii|oc|Ahi poke|bowl|tuna R,soysauce R,sesameoil R,seaweed R,macadamias R,rice S|Poke means to cut crosswise. Fishermen seasoned the trimmings with salt, seaweed and kukui nut.
Hawaii|oc|Loco moco|plate|rice S,groundbeef P,egg P,gravy S|Made in Hilo in 1949 for teenagers who wanted something cheap, fast and not a sandwich.
Hawaii|oc|Spam musubi|board|rice S,spam P,seaweed R,teriyakisauce P|Hawaii eats about seven million cans of the stuff a year, more per person than any other state.
Samoa|oc|Palusami|leaf|spinach S,coconutmilk S,onion S,taro S|Young taro leaves around coconut cream, baked in an earth oven called an umu.
Mexico|la|Tamales|leaf|cornmeal T,pork S,anchochili S,plantainleaves T|Aztec and Maya cooks were steaming these long before Spain arrived. On Candlemas, whoever found the figurine in the January cake has to bring them.
Mexico|la|Aguachile|bowl|shrimp R,lime R,jalapeno R,cucumber R,redonion R,cilantro R|Sinaloa’s fierce cousin of ceviche. The shrimp sits in lime and chili only for a few minutes, so it is served almost raw.
Mexico|la|Tlayuda|board|tortilla G,blackbeans S,oaxacacheese R,avocado R,chorizo G,tomato R|A tortilla the size of a steering wheel, toasted until it crackles. In Oaxaca it is what you eat after midnight.
Mexico|la|Birria|bowl|goat S,anchochili S,tomato S,cinnamon S,redonion R,tortilla G|Jalisco made it with goat. Dipping the taco in the broth is newer, and took over the internet in about a year.
Guatemala|la|Kak’ik|bowl|turkey S,tomatillo S,achiote S,mint R,rice S|A turkey soup from the Q’eqchi’ Maya, brick red and full of mint. It was named part of the nation’s heritage in 2007.
Belize|la|Rice and beans with stew chicken|plate|rice S,redbeans S,coconutmilk S,chicken S,achiote S,plantain P|Sunday lunch across Belize. Rice-and-beans is cooked in one pot. Beans-and-rice, in two, is a different dish, and people will correct you.
Nicaragua|la|Vigorón|leaf|cassava S,porkbelly D,cabbage R,tomato R,vinegar R|Served on a leaf in the park in Granada. A cook there is said to have named it in 1914 after a tonic on a poster.
Honduras|la|Sopa de caracol|bowl|conch S,coconutmilk S,cassava S,plantain S,cilantro R|Conch soup from the Garifuna coast. A song about it was a hit all over Latin America in 1991.
Costa Rica|la|Casado|plate|rice S,blackbeans S,chicken G,plantain P,cabbage R|The word means married man. One story says it is the lunch a wife packed, with a bit of everything.
Colombia|la|Ajiaco|bowl|chicken S,potato S,corn S,cream R,capers R,avocado R|Bogotá’s soup needs three kinds of potato. One of them melts completely, and that is the broth.
Venezuela|la|Cachapas|skillet|corn P,egg P,oaxacacheese R,butter R|Pancakes of fresh ground corn, folded over soft white cheese. Roadside stands sell them by the stack.
Ecuador|la|Llapingachos|plate|potato P,quesofresco P,achiote P,egg P,peanutsauce S|Potato cakes stuffed with cheese, from the highlands around Ambato, always with peanut sauce.
Peru|la|Lomo saltado|plate|beef P,potato D,tomato P,redonion P,soysauce P,rice S|Chinese workers brought the wok and the soy sauce to Lima. Peru added fries, and rice as well.
Peru|la|Causa limeña|plate|potato S,lime R,ajiamarillo R,avocado R,tuna R,mayo R|Cold mashed potato in layers. Peru grows more than three thousand kinds of potato, so of course it made a cake.
Bolivia|la|Silpancho|plate|beef P,rice S,potato P,egg P,tomato R|From Cochabamba. The name is Quechua for thin and pounded, and the meat should hang over the edge of the plate.
Paraguay|la|Sopa paraguaya|skillet|cornmeal B,quesofresco B,egg B,onion B,milk B|It is called soup and it is a cornbread. The story blames a cook who put too much corn flour in a president’s soup.
Uruguay|la|Chivito|board|beef G,ham P,mozzarella R,egg P,lettuce R,brioche G|The name means little goat. In the 1940s a customer in Punta del Este asked for goat, and there was none.
Argentina|la|Provoleta|skillet|manchego G,oregano R,chili R,oliveoil R,bread G|A slice of cheese grilled like a steak. It opens an asado while everyone waits for the meat.
Chile|la|Cazuela|bowl|chicken S,pumpkin S,corn S,potato S,rice S,cilantro R|One big piece of everything in each bowl. You drink the broth first, then take a knife to the rest.
Brazil|la|Coxinha|basket|chicken D,dough D,creamcheese D,breadcrumbs D|Fried dough shaped like a drumstick, with chicken inside. The name is little thigh.
Brazil|la|Acarajé|leaf|blackeyed D,shrimp P,palmoil D,cashews R,okra S|Sold in Salvador by women in white lace. The bean fritter came from West Africa, where it is called akara.
Suriname|la|Pom|skillet|chicken B,celeriac B,orange B,tomato B,nutmeg B|No birthday without pom, people say. Jewish settlers made it with potato, and Suriname swapped in a local root.
Guyana|la|Pepperpot|bowl|beef S,cinnamon S,scotchbonnet S,molasses S,bread B|Christmas morning in Guyana. Cassareep, a black syrup of cassava, is said to keep a pot going for years.
Grenada|ca|Oil down|bowl|breadfruit S,saltcod S,coconutmilk S,callaloo S,turmeric S,plantain S|Breadfruit simmers until it has soaked up all the coconut milk and only oil is left at the bottom. That is the name.
Saint Lucia|ca|Green fig and saltfish|plate|banana S,saltcod P,onion P,bellpepper P,thyme P|The figs are green bananas. This is the national dish, and mostly breakfast.
Jamaica|ca|Escovitch fish|plate|redsnapper D,vinegar R,carrot R,onion R,scotchbonnet R|Hot fried fish under a cold pickle. The name is related to escabeche and ceviche.
Trinidad and Tobago|ca|Pelau|skillet|chicken S,pigeonpeas S,rice S,sugar S,coconutmilk S,pumpkin S|You burn sugar in the pot first and brown the chicken in it. That is where the color comes from.
Cuba|ca|Moros y cristianos|plate|blackbeans S,rice S,cumin S,bacon P,bellpepper S|Black beans and white rice in one pot, named for the Moors and Christians of medieval Spain.
Puerto Rico|ca|Arroz con gandules|plate|rice S,pigeonpeas S,pork S,achiote S,olives S,cilantro S|The crunchy layer stuck to the pot is called pegao. People get up from the table to scrape it.
Dominican Republic|ca|Mangú|plate|plantain S,redonion P,salami P,egg P,quesofresco P|Mashed plantain for breakfast. With fried cheese, eggs and salami beside it, it is called three hits.
United States|na|Chicago deep-dish|skillet|dough B,mozzarella B,sausage B,tomatosauce B|The sauce goes on top, because it bakes so long that the cheese would burn. It appeared in Chicago in 1943.
United States|na|Clam chowder|bowl|clams S,potato S,cream S,bacon P,celery S|New England’s is white. In 1939 a Maine lawmaker proposed making it illegal to add tomato.
United States|na|Jambalaya|skillet|andouille S,shrimp S,rice S,bellpepper S,celery S,cajunseasoning S|New Orleans puts tomato in and Cajun country does not. Nobody has agreed since.
United States|na|Biscuits and gravy|plate|bread B,sausage P,milk S,blackpepper S|Cheap, hot and heavy: breakfast for people with a day of lifting ahead of them.
United States|na|Reuben|board|ryebread G,cornedbeef G,sauerkraut P,swisscheese G,ranchdressing R|Omaha says a grocer named Reuben Kulakofsky invented it at a poker game. New York has its own Reuben.
United States|na|Cioppino|bowl|crab S,mussels S,whitefish S,tomatosauce S,redwine S,sourdough B|San Francisco’s Italian fishermen cooked whatever was left in the boats. Bring a bib.
United States|na|Green chile stew|bowl|pork S,hatchchile S,potato S,tomato S,flourtortilla G|New Mexico, in a bowl. In August the parking lots smell of chiles tumbling in fire-lit drums.
United States|na|Succotash|bowl|corn S,whitebeans S,butter S,tomato S,yellowsquash S|From a Narragansett word for boiled corn. Corn and beans together make a complete protein, and people here knew it.
Canada|na|Nanaimo bars|board|chocolate R,grahamcrackers R,custard R,coconut R,walnuts R|Named for a city on Vancouver Island, and never baked at all.
Canada|na|Bannock|board|bread P,butter R,berries R,maplesyrup R|Scottish traders brought the word. First Nations cooks made the bread their own, on a pan or wound around a stick.
Scotland|eu|Cullen skink|bowl|whitefish S,potato S,milk S,leek S,butter S|A smoked fish soup from the town of Cullen. A skink is a shin of beef, and that is what the soup used to be made of.
Scotland|eu|Haggis, neeps and tatties|plate|groundlamb S,oats S,rutabaga S,potato S,blackpepper S|On January 25 someone reads Robert Burns’ poem to the haggis and then stabs it.
Wales|eu|Welsh rarebit|board|sourdough B,cheddar B,mustard B,worcestershire B|Cheese on toast, with a sauce of its own. There was never a rabbit in it. That was the joke.
Wales|eu|Cawl|bowl|lamb S,leek S,potato S,rutabaga S,parsley R|A Welsh broth that is better the second day. Lots of people drink the broth first and eat the meat after.
United Kingdom|eu|Sticky toffee pudding|bowl|dates B,batter B,caramel S,cream R|It seems so old, and only spread in the 1970s, from a hotel in England’s Lake District.
Ireland|eu|Coddle|bowl|sausage S,bacon S,potato S,onion S,parsley R|Dublin’s supper of leftovers, left on a low heat so that it would wait for whoever was late home.
France|eu|Cassoulet|skillet|whitebeans B,duck B,sausage B,thyme B,breadcrumbs B|Three towns claim it. In Castelnaudary, a brotherhood in robes defends the recipe.
France|eu|French onion soup|bowl|onion S,bonebroth S,gruyere B,baguette B,whitewine S|Les Halles market workers ate it at dawn. The onions take most of an hour, and there is no trick around that.
France|eu|Tarte Tatin|skillet|apple B,puffpastry B,butter S,sugar S|Named for two sisters with a hotel in the Loire. The famous accident with the upside-down pan is probably a legend.
Monaco|eu|Barbajuan|basket|swisschard D,ricotta D,dough D,parmesan D|Uncle John, in the local language. Fried and stuffed with greens, they are eaten on the national day in November.
Luxembourg|eu|Judd mat gaardebounen|plate|ham S,favabeans S,bacon S,potato S,thyme S|Smoked pork collar with broad beans. It comes from the village of Gostingen, and it is the national dish.
Belgium|eu|Waterzooi|bowl|chicken S,leek S,cream S,carrot S,potato S|A stew from Ghent. It was made with river fish until the river was too dirty for them.
Netherlands|eu|Stamppot|plate|potato S,kale S,sausage S,mustard R,butter S|Winter vegetables mashed right into the potatoes. You press a well in the middle for the gravy.
Germany|eu|Käsespätzle|skillet|eggnoodles S,gruyere B,onion D,chives R|Swabia’s answer to mac and cheese. The name spätzle means little sparrows.
Germany|eu|Schweinshaxe|board|pork B,sauerkraut S,potato S,carawayseeds B|A roasted pork knuckle with skin that should shatter. It is a beer garden standard in Bavaria.
Switzerland|eu|Rösti|skillet|potato P,butter P,egg P,chives R|A farmer’s breakfast. The line between German- and French-speaking Switzerland is jokingly called the Rösti ditch.
Italy|eu|Cacio e pepe|bowl|pasta S,pecorino R,blackpepper P|Three things, and nowhere to hide. Shepherds near Rome carried all of them because none would spoil.
Italy|eu|Pasta alla Norma|bowl|penne S,eggplant D,tomatosauce S,ricotta R,basil R|From Catania in Sicily, and named after an opera by the city’s own Vincenzo Bellini.
Italy|eu|Ribollita|bowl|whitebeans S,kale S,bread S,carrot S,oliveoil R|The name means boiled again. It was yesterday’s vegetable soup with stale bread in it.
Malta|eu|Rabbit stew|bowl|rabbit S,redwine S,tomato S,greenpeas S,bayleaf S|The Knights of Malta kept the hunting to themselves. Once the ban ended, everyone ate rabbit, partly to make a point.
Spain|eu|Pulpo a la gallega|board|octopus S,potato S,smokedpaprika R,oliveoil R|Served on a wooden plate at Galician fairs. Cooks dip the octopus three times so that the skin stays on.
Spain|eu|Fideuà|skillet|pasta S,shrimp S,squid S,stock S,aioli R|Paella with noodles. The story says a ship’s cook changed it because the captain ate everyone’s share of rice.
Spain|eu|Churros con chocolate|basket|batter D,darkchocolate S,sugar R,cinnamon R|A Madrid shop has poured the chocolate since 1894, and people still end a long night there.
Portugal|eu|Caldo verde|bowl|collards S,potato S,linguica S,garlic S,oliveoil R|The greens are sliced as thin as grass. It is what you eat at midnight at a Portuguese wedding.
Portugal|eu|Francesinha|plate|bread G,ham G,linguica G,mozzarella B,tomatosauce S,egg P|Porto’s little French girl. A man home from France in the 1950s took a croque monsieur much too far.
Croatia|eu|Black risotto|plate|arboriorice S,cuttlefish S,squidink S,whitewine S,garlic S,parsley R|Cuttlefish ink turns it black, and your teeth too. Do not order it on a first date, or do.
Bosnia and Herzegovina|eu|Ćevapi|plate|groundbeef G,groundlamb G,pita G,onion R,ajvar R|Little skinless sausages, five or ten to an order, tucked in warm flatbread. Sarajevo is particular about its onions.
Serbia|eu|Karađorđeva šnicla|plate|veal D,cream D,breadcrumbs D,potato D,tartarsauce R|A schnitzel rolled around clotted cream. A chef in Belgrade made it up in the 1950s when he had no chicken for a Kiev.
Bulgaria|eu|Shopska salad|bowl|tomato R,cucumber R,bellpepper R,feta R,parsley R|White, green and red, like the flag. The state tourist agency invented it in the 1950s, and it stuck.
Albania|eu|Tavë kosi|skillet|lamb B,yogurt B,rice B,egg B|Lamb baked under a yogurt soufflé. It comes from the city of Elbasan.
Czechia|eu|Svíčková|plate|beef S,cream S,carrot S,steamedbun T,cranberries R|Beef in a cream sauce of root vegetables, with a slice of lemon and cranberries on top, and bread dumplings to mop it up.
Slovakia|eu|Bryndzové halušky|skillet|gnocchi S,goatcheese S,bacon P,chives R|Potato dumplings with sheep’s cheese. A village holds a yearly contest for cooking and eating them.
Lithuania|eu|Cepelinai|plate|potato S,pork S,sourcream R,bacon P|Potato dumplings the shape of a Zeppelin airship, and named for it.
Iceland|eu|Plokkfiskur|skillet|cod S,potato S,milk S,butter S,ryebread B|The name means plucked fish. The dark rye beside it was once baked in the hot ground near springs.
Norway|eu|Brunost waffles|plate|waffle B,goatcheese R,raspberries R,sourcream R|Brown cheese is really whey boiled until it caramelizes. In 2013 a truckload caught fire in a tunnel and burned for days.
Armenia|me|Khorovats|board|pork G,eggplant G,tomato G,lavash G,redonion R|Barbecue over vine cuttings, cooked by the men of the family with great seriousness.
Azerbaijan|me|Dolma|plate|groundlamb S,rice S,grapes S,yogurt R,mint R|The name is Turkic for something stuffed. A museum could be filled with arguments about whose it is.
Jordan|me|Mansaf|plate|lamb S,yogurt S,rice S,almonds P,lavash R|Lamb in sauce made from dried yogurt. You eat from one shared tray, with your right hand, standing around it.
Palestine|me|Maqluba|plate|lamb S,eggplant D,rice S,cauliflower D,almonds P|The word is upside down. The pot is turned over at the table, and everybody holds their breath.
Palestine|me|Musakhan|board|chicken B,pita B,onion S,sumac B,pinenuts P|Roast chicken on bread heavy with sumac onions. It is made at olive harvest, to celebrate the new oil.
Israel|me|Sabich|board|pita G,eggplant D,egg S,amba R,tahini R,cucumber R|Iraqi Jews ate cold eggplant and eggs on Saturday mornings. In the 1960s somebody put it in a pita and sold it.
Syria|me|Cherry kebab|bowl|groundlamb G,cherries S,pomegranatemolasses S,pinenuts P,pita G|Meatballs in sour cherry sauce, from Aleppo, a city that takes its food as seriously as anywhere on earth.
Iran|me|Fesenjan|bowl|duck S,walnuts S,pomegranatemolasses S,basmatirice S|Walnuts simmer in pomegranate until they give up their oil. It is served at weddings and on the longest night of winter.
Oman|me|Shuwa|leaf|lamb B,plantainleaves T,cumin B,rice S,dates R|A whole village buries its lamb in one pit on the first day of Eid and digs it up a day or two later.
Kuwait|me|Machboos|plate|chicken S,basmatirice S,cinnamon S,tomato S,raisins P|Rice cooked in the meat’s own broth. Dried limes give the sour, musky edge.
Kazakhstan|sa|Beshbarmak|plate|beef S,lasagnasheets S,onion S,bonebroth S|Five fingers, because that is how nomads ate it. The guest of honor is given the best piece.
Kyrgyzstan|sa|Lagman|bowl|udon S,lamb S,bellpepper S,tomato S,staranise S|Pulled noodles that traveled west with Uyghur and Dungan cooks. A cook swings one piece of dough into hundreds.
Pakistan|sa|Haleem|bowl|beef S,lentils S,barley S,ginger R,garammasala S,lime R|Meat, grain and lentils, stirred for most of a day until no one can tell which is which.
Pakistan|sa|Chapli kebab|board|groundbeef P,tomato P,corianderseed P,naan G,yogurt R|From Peshawar, flat and wide. Pomegranate seeds inside give it a sour crunch.
India|sa|Pav bhaji|plate|potato S,tomato S,greenpeas S,butter S,brioche G,garammasala S|Mumbai mill workers ate it on short breaks in the 1850s. The butter is not optional.
India|sa|Litti chokha|plate|bread G,chickpeas G,eggplant G,tomato G,ghee R|Dough balls roasted in embers, from Bihar. Soldiers could make them without a single pot.
India|sa|Vada pav|board|potato D,chickpeas D,brioche G,mangochutney R,chili P|Mumbai’s burger. A man selling outside Dadar station in the 1960s put the fried potato in the bun.
India|sa|Dhokla|plate|chickpeas T,yogurt T,mustardseed P,cilantro R|A steamed savory sponge from Gujarat. It has the texture of cake and disappears like chips.
India|sa|Goan fish curry|bowl|seabream S,coconutmilk S,tamarind S,chili S,rice S|Ask what is for lunch in Goa and the answer is three words long: fish, curry, rice.
Bhutan|sa|Ema datshi|bowl|chili S,quesofresco S,butter S,rice S|Chilies and cheese. In Bhutan the chili is the vegetable, and this is on the table every day.
Maldives|sa|Mas huni|plate|tuna R,coconut R,onion R,lime R,paratha P|Breakfast on every island: tuna and fresh coconut, squeezed together by hand.
China|ea|Biangbiang noodles|bowl|noodles S,chili P,vinegar R,bokchoy S,garlic R|The character for biang takes around fifty-eight strokes. Teachers have used it as a punishment.
China|ea|Dan dan noodles|bowl|noodles S,pork P,sichuanpepper P,chilicrisp R,peanuts R|Sold from two baskets on a shoulder pole. The pole was called a dan.
China|ea|Lion’s head meatballs|bowl|pork S,napacabbage S,soysauce S,ginger S|Big meatballs in a mane of cabbage. No lions are involved.
China|ea|Scallion pancakes|board|dough P,scallion P,sesameoil P,soysauce R|A joke says that Marco Polo missed them so much that Italy ended up with pizza.
China|ea|Youtiao and soy milk|basket|dough D,tofu S,scallion R|Two strips of dough fried as one. A folk tale says they stand for a traitor and his wife, dropped in boiling oil.
Taiwan|ea|Oyster omelette|skillet|oysters P,egg P,cornmeal P,ketchup R,lettuce P|A night market fixture. Starch from sweet potatoes gives it the chew.
Japan|ea|Oden|bowl|daikon S,egg S,fishcake S,shiratakinoodles S,dashi S|Simmers all day beside the till in winter. The radish is the best part, and it takes the longest.
Japan|ea|Chawanmushi|bowl|egg T,dashi T,shiitake T,shrimp T|A savory custard so soft that it barely holds its shape. It is one of the few Japanese dishes always eaten with a spoon.
Japan|ea|Omurice|plate|egg P,rice P,chicken P,ketchup P|An omelette over ketchup rice, born in Western-style cafes around 1900. Someone always writes a word on top.
South Korea|ea|Kimbap|board|rice S,seaweed R,egg P,carrot P,spinach S,pickles R|Picnic food. The end pieces, with everything sticking out, belong to the cook.
South Korea|ea|Samgyetang|bowl|chicken S,stickyrice S,ginger S,dates S,garlic S|A whole young chicken stuffed with rice. Koreans eat it on the hottest days, to fight heat with heat.
South Korea|ea|Sundubu jjigae|bowl|tofu S,clams S,egg S,gochugaru S,scallion R|Tofu too soft to pick up, boiling so hard at the table that it cooks the egg.
North Korea|ea|Onban|bowl|rice S,chicken S,mungbeans P,mushroom S|Warm rice in chicken broth from Pyongyang, with a mung bean pancake set on top.
Vietnam|se|Bún bò Huế|bowl|ricenoodles S,beef S,lemongrass S,shrimppaste S,chili S,lime R|From Huế, once the royal capital, and far spicier than pho.
Vietnam|se|Cơm tấm|plate|rice T,pork G,egg P,fishsauce R,cucumber R|Broken rice was the part farmers could not sell. Saigon now asks for it by name.
Thailand|se|Massaman curry|bowl|beef S,potato S,peanuts S,coconutmilk S,cinnamon S,cardamom S|Dry spices came with Muslim traders. A Thai king wrote a poem that praises it, around 1800.
Thailand|se|Pad kra pao|plate|pork P,thaibasil P,thaichili P,egg P,rice S|What people order when they cannot decide. The holy basil goes in last and the egg is not optional.
Malaysia|se|Char kway teow|plate|ricenoodles P,shrimp P,lapcheong P,cockles P,beansprouts P,egg P|Sold by laborers and cockle-gatherers at first. The point of it is the smoke of a very hot wok.
Indonesia|se|Soto ayam|bowl|chicken S,turmeric S,glassnoodles S,egg S,lime R|Yellow chicken soup, and every island has its own. In Indonesia it does the job of a grandmother.
Indonesia|se|Pempek|bowl|whitefish D,tapiocapearls S,vinegar R,cucumber R,palmsugar S|Fish cakes from Palembang in a dark, sweet, sour sauce that you are supposed to drink.
Philippines|se|Chicken adobo|plate|chicken S,soysauce S,vinegar S,bayleaf S,rice S|Cooks used vinegar to keep food before the Spanish came. The Spanish gave it their word, and little else.
Philippines|se|Kare-kare|bowl|oxtail S,peanutsauce S,bokchoy S,eggplant S,shrimppaste R|Oxtail in peanut sauce, mild on purpose. The salt is in the shrimp paste on the side.
Philippines|se|Sisig|skillet|pork P,onion P,calamansi R,egg P,ghostpepper P|Pampanga’s chopped pork on a hot plate. Lucia Cunanan of Angeles City is credited with putting it there in the 1970s.
Brunei|se|Ambuyat|bowl|tapiocapearls S,mango R,shrimppaste R,chili R,mackerel G|A clear starch you twirl around a bamboo fork, dip in something sour and swallow.
East Timor|se|Ikan pepes|leaf|mackerel G,tamarind G,turmeric G,plantainleaves G,basil G|Fish and tamarind wrapped in leaf over coals. The leaf burns so that the fish does not.
Morocco|af|Harira|bowl|lentils S,chickpeas S,tomato S,lamb S,cilantro R,dates R|All through Ramadan this is how the fast ends, with dates beside it.
Algeria|af|Chakhchoukha|bowl|lavash S,lamb S,chickpeas S,tomato S,raselhanout S|Torn flatbread under a red lamb stew, from the Aurès mountains. Tearing is what the name means.
Libya|af|Bazeen|bowl|barley S,lamb S,tomato S,potato S,egg S|A dome of barley dough in a lake of stew. Everyone sits around it and eats from their own side.
Egypt|af|Molokhia|bowl|molokhia S,chicken S,garlic P,corianderseed P,rice S|Cooks gasp out loud when the hot garlic hits the pot. It is a tradition, and nobody is sure why.
Sudan|af|Shahan ful|bowl|favabeans S,feta R,tomato R,cumin S,pita G|Mashed with the bottom of a soda bottle, which is the traditional tool.
Eritrea|af|Zigni|board|beef S,berbere S,tomato S,injera R|A red beef stew. Eritrea was an Italian colony, so some families also serve it over spaghetti.
Somalia|af|Bariis iskukaris|plate|basmatirice S,goat S,cinnamon S,raisins P,banana R|The banana is meant to be there. You take a bite of it with the rice.
Kenya|af|Sukuma wiki with ugali|plate|collards P,tomato P,onion P,ugali S|The greens’ name is Swahili for push the week, because they get you through to payday.
Tanzania|af|Chipsi mayai|skillet|potato D,egg P,chili R,ketchup R|French fries in an omelette. It is sold from glass boxes on street corners after dark.
Rwanda|af|Isombe|bowl|cassavaleaves S,peanutsauce S,eggplant S,spinach S,ugali S|Cassava leaves, pounded and cooked for hours. They are poisonous raw, so nobody hurries it.
Democratic Republic of the Congo|af|Poulet à la moambe|bowl|chicken S,palmoil S,peanutsauce S,cassavaleaves S,rice S|Chicken in a sauce of palm fruit. Several neighbors along the river also call it their national dish.
Ghana|af|Fufu and light soup|bowl|fufu T,goat S,tomato S,ginger S,scotchbonnet S|You swallow fufu and do not chew it. Chewing will get you noticed.
Ghana|af|Kelewele|basket|plantain D,ginger D,cayenne D,peanuts R|Cubes of ripe plantain fried with ginger and chili. Night sellers make it, and you smell it before you see it.
Ivory Coast|af|Attiéké poisson|plate|couscous T,tuna G,tomato R,onion R,lime R|Attiéké is grated, fermented cassava, light as couscous. UNESCO listed the know-how in 2024.
Burkina Faso|af|Riz gras|skillet|rice S,chicken S,tomato S,cabbage S,carrot S|Fat rice, for the broth it drinks. It is a cousin of Senegal’s thieboudienne and of jollof.
Cape Verde|af|Cachupa|bowl|hominy S,redbeans S,linguica S,sweetpotato S,collards S|A slow stew of corn and beans. Next morning the leftovers are fried with an egg and may be even better.
Togo|af|Gboma dessi|bowl|spinach S,shrimp S,tomato S,beef S,fufu T|Spinach stew thick enough to eat by hand, with something soft and starchy to pull through it.
Madagascar|af|Romazava|bowl|beef S,watercress S,tomato S,ginger S,rice S|One of the greens in it makes your tongue tingle. Rice is eaten here up to three times a day.
Zimbabwe|af|Sadza ne nyama|plate|ugali S,beef S,collards S,tomato S|Sadza is stiff cornmeal, rolled in the hand. If you skip it, people will say that you have not eaten yet.
Botswana|af|Seswaa|plate|beef S,ugali S,collards S,bayleaf S|Boiled for hours with only salt, then pounded. Traditionally men cook it, in iron pots, for weddings and funerals.
Mauritius|af|Dholl puri|board|paratha P,splitpeas S,curry S,cilantro R,chili R|A thin flatbread filled with ground split peas. Indian workers brought it, and the island eats it in pairs.
South Africa|af|Shakalaka and pap|plate|ugali S,whitebeans S,bellpepper S,carrot S,curry S,boerewors G|A spicy relish said to come from Johannesburg’s mines, mixed up by workers with cans of vegetables and beans.
Australia|oc|Chicken parmigiana|plate|chicken D,ham B,mozzarella B,tomatosauce B,potato D|A pub dinner with its own politics: Is it a parma or a parmi? It depends on which state you are in.
Australia|oc|Lamingtons|board|cookies R,chocolate R,coconut R,jam R|Sponge squares in chocolate and coconut. They are named after Lord Lamington, governor of Queensland, or perhaps his wife.
New Zealand|oc|Whitebait fritters|skillet|anchovies P,egg P,bread R,lemon R|Tiny transparent fish, whole, in as little egg as possible. They cost more than steak.
Tonga|oc|Lu sipi|leaf|lamb B,taroleaves B,coconutmilk B,onion B|Lamb and coconut in taro leaves, cooked in an underground oven on Sunday while everyone is at church.
Tahiti|oc|Poisson cru|bowl|tuna R,lime R,coconutmilk R,cucumber R,tomato R|Raw fish, lime and coconut milk squeezed that morning. You will find it on nearly every table in French Polynesia.
Guam|oc|Kelaguen|bowl|chicken G,coconut R,lemon R,scallion R,thaichili R|A Chamorro party dish: grilled chicken chopped with coconut and lemon, scooped up in a warm tortilla.
United States|na|Philly cheesesteak|board|beef P,onion P,cheddar P,baguette G|A hot dog man in South Philadelphia grilled himself some beef in 1930. A cab driver smelled it and asked for one.
Papua New Guinea|oc|Mumu|leaf|pork S,sweetpotato S,taro S,coconutmilk S,spinach S|An earth oven again. The country speaks more than eight hundred languages and agrees on this.`.split('\n').map((l, n) => {
  const [country, from, name, vessel, comps, fact] = l.split('|'); return { id: 'book-' + slug(name), name, vessel, cuisine: 'travel', country, from, fact, comps: comps.split(',').map(c => { const [ing, m] = c.split(' '); return { ing, m }; }) };
});
D.COUNTRIES = [...new Set(D.BOOK.map(b => b.country))];
D.STARTER_HOME = {}; `mexican0|Mexico|Silver miners may have named the first tacos: a taco was also a paper plug of gunpowder. They reached the United States with Mexican families in the early 1900s.
mexican1|Mexico|Tostada means toasted. It is what a tortilla becomes the day after, when it is too stiff to fold.
soul0|United States|Scottish settlers fried chicken in fat, West African cooks seasoned it, and enslaved women in the South made it what it is.
soul1|United States|Farmed catfish took off across the South in the 1960s. Mississippi still raises more of it than any other state.
italian0|Italy|The story says Raffaele Esposito made it for Queen Margherita in Naples in 1889. Historians doubt the royal letter, but not the pizza.
italian1|Italy|Ragù comes from the French ragoût, something that wakes up the appetite. In Naples it simmers so gently they say it should only burble.
japanese0|Japan|Ramen came from China. The miso version is from Sapporo, where a customer in the 1950s asked for noodles in his miso soup.
japanese1|Japan|A bowl of rice with something on top is a donburi, Japan’s first fast food.
chinese0|China|Legend credits Zhang Zhongjing, a doctor who folded them to warm his patients’ frostbitten ears about 1,800 years ago.
chinese1|China|Stir-frying spread when fuel was scarce. Small pieces and fierce heat mean dinner in two minutes.
indian0|India|Paneer does not melt. It is set with lemon juice, not rennet, which is why it holds its shape in a curry.
indian1|India|Dal means split. A spoon of spices fried in ghee and poured on at the end is called a tadka, and you should hear it.
thai0|Thailand|The government promoted it in the 1930s and 40s as a national noodle, partly to save rice.
thai1|Thailand|The green is fresh green chiles, and it is usually hotter than the red.
ethiopian0|Ethiopia|Injera is the plate, the fork and the bread. Teff, the grain in it, is about the size of a poppy seed.
ethiopian1|Ethiopia|Tibs is served to honor someone. The best place gives it to you still hissing over coals.
jamaican0|Jamaica|The Maroons, people who escaped slavery into the mountains, cooked over pimento wood in covered pits so the smoke would not give them away.
jamaican1|Jamaica|Indian workers brought curry in the 1800s, and Jamaica had goats. It is on the table at every big party.
nigerian0|Nigeria|Named for the Wolof people of Senegal. Nigeria and Ghana have been arguing about whose is better ever since.
nigerian1|Nigeria|Hausa cooks in the north rub it with ground peanuts and spice, and wrap it in newspaper.
lebanese0|Lebanon|Probably first made in Egypt with fava beans. The Levant switched to chickpeas.
lebanese1|Lebanon|Shawarma is Arabic for turning, from Turkish. The same spit became the gyro in Greece and al pastor in Mexico.
korean0|South Korea|Bibim is mix, bap is rice. Jeonju’s is the famous one, and you are supposed to stir it until it is ugly.
korean1|South Korea|The older and more sour the kimchi, the better the stew.
vietnamese0|Vietnam|Born near Hanoi around 1900, where Vietnamese noodles met French beef bones.
vietnamese1|Vietnam|The French brought the baguette. Saigon made it lighter and filled it properly in the 1950s.
greek0|Greece|Archaeologists on Santorini found stone skewer holders from before 1600 BC.
greek1|Greece|The eggplant came west from India with Arab traders. Medieval Europe thought it caused madness.
peruvian0|Peru|Lime juice changes the fish the way heat does, by unwinding its proteins. The leftover juice is called tiger’s milk.
peruvian1|Peru|Chinese workers in the 1800s brought the wok. French fries and rice on one plate is the proof.
diner0|United States|Pressing the patty in the first thirty seconds makes the crust. After that it only squeezes out the juice.
diner1|United States|Bacon and eggs became the American breakfast after a 1920s publicity campaign, paid for by a bacon company.
french0|France|Belgium claims this one as well. In Paris it is what you order when you cannot decide.
french1|France|The porters at the Les Halles market in Paris drank it before dawn, under a lid of cheese.
filipino0|Philippines|Adobo is a Spanish word, but Filipinos were already preserving meat in vinegar when the Spanish arrived.
filipino1|Philippines|Long noodles for a long life. You do not cut them on a birthday.
polish0|Poland|Kraków holds a festival for them every August. Saint Hyacinth is their patron saint, and an old Polish exclamation is his name with pierogi in it.
polish1|Ukraine|Borscht started as soup from a sour weed called hogweed. UNESCO listed Ukraine’s borscht culture as needing protection in 2022.
bakery0|United States|Fritters are ancient. Romans fried them, called them scriblita, and sold them on the street.
bakery1|United States|Pancakes may be the oldest prepared food. Starch grains on stone tools suggest people cooked something like them 30,000 years ago.`.split('\n').forEach(l => { const [id, country, fact] = l.split('|'); D.STARTER_HOME[id] = { country, fact }; });
})();
// how the ones that would be guessed wrong are really served: style | names
(() => {
const B = DATA.BOOK, left = new Set();
`hand pies|Beef empanadas, Salteñas, Samosas, Pupusas, Brik, Bastilla
log|Beef Wellington, Apple strudel, Spanakopita, Chicken Kyiv, Karađorđeva šnicla
tarts|Pastéis de nata, Egg tarts, Butter tarts
pie|Key lime pie, Tourtière, Quiche Lorraine, Meat pie, Tarte Tatin, Chicago deep-dish
casserole|Pastel de choclo, Shepherd’s pie, Ratatouille, Lasagna bolognese, Moussaka, Bobotie, Baklava, Bacalhau à Brás, Tiramisu, Tavë kosi, Pom, Lamingtons, Nanaimo bars, Causa limeña, Dhokla, Chicken parmigiana, Francesinha
skillet|Shakshuka, Menemen, Chilaquiles, Cullen skink
balls|Swedish meatballs, Arancini, Pão de queijo, Bitterballen, Scotch eggs, Takoyaki, Coxinha, Acarajé, Lion’s head meatballs, Barbajuan, Cepelinai, Bryndzové halušky, Kelewele
fries|Poutine, Patatas bravas, Churros con chocolate, Lomo saltado, Youtiao and soy milk
wings|Buffalo wings, Korean fried chicken
parcels|Holubtsi, Sarmale, Fish amok, Palusami, Hāngī, Cochinita pibil, Tamales, Dolma, Lu sipi, Shuwa, Ikan pepes
rice bowl|Gallo pinto, Risotto alla milanese, Waakye, Congee, Plov, Gyudon, Mango sticky rice, Halo-halo, Rice and beans with stew chicken, Moros y cristianos, Arroz con gandules, Black risotto, Mansaf, Maqluba, Machboos, Bariis iskukaris, Attiéké poisson, Cơm tấm, Pad kra pao, Chicken adobo
soup|Pozole rojo, Encebollado, Bouillabaisse, Gazpacho, Cheese fondue, Goulash, Tom yum goong, Sinigang, Soup joumou, Congee, Mohinga, Kak’ik, Cazuela, Ajiaco, Caldo verde, Cawl, Ribollita, Harira, Molokhia, Oden, Clam chowder, Sundubu jjigae, Samgyetang, Onban, Pempek, Green chile stew, Birria, Fufu and light soup
stew|Pepián, Sancocho, Feijoada, Mofongo, Seafood gumbo, Irish stew, Boeuf bourguignon, Coq au vin, Bigos, Fårikål, Ghormeh sabzi, Nihari, Chana masala, Vindaloo, Red red, Egusi soup, Maafe, Muamba de galinha, Doro wat, Lamb tagine, Beef rendang, Mapo tofu, Ndolé, Ful medames, Pepperpot, Cassoulet, Coddle, Cherry kebab, Fesenjan, Zigni, Haleem, Kare-kare, Isombe, Gboma dessi, Cachupa, Romazava, Chakhchoukha, Bazeen, Poulet à la moambe, Svíčková, Shakalaka and pap, Sukuma wiki with ugali, Sadza ne nyama, Seswaa
curry|Butter chicken, Chicken tikka masala, Goan fish curry, Massaman curry
plate|Texas brisket plate, Griot with pikliz, Masgouf, İskender kebab, Som tam, Nyama choma, Char siu, Lechon kawali, Piri-piri prawns, Peking duck, Schweinshaxe, Judd mat gaardebounen, Casado, Escovitch fish, Biscuits and gravy, Pulpo a la gallega, Green fig and saltfish, Mangú
flatbread|Khachapuri, Tortilla española, Arepas con queso, Zanzibar pizza, Sopa paraguaya, Cachapas, Rösti, Oyster omelette, Whitebait fritters, Plokkfiskur, Chipsi mayai, Llapingachos, Provoleta, Tlayuda, Chapli kebab, Ćevapi
skewers|Anticuchos, Chicken satay, Galbi, Khorovats
noodle soup|Thukpa, Beef noodle soup, Hot pot, Mohinga, Wonton noodles, Bún chả, Cao lầu, Soto ayam, Bún bò Huế, Lagman
noodles|Kottu roti
salad|Fattoush, Cobb salad, Caprese, Gado-gado, Larb, Vigorón, Mas huni, Silpancho
sushi|Nigiri sushi, Spam musubi
hot dog|Currywurst, Lobster roll, Philly cheesesteak
sandwich|Bunny chow
rolls|Rolex
tower|Pavlova, Ackee and saltfish, Omurice`.split('\n').forEach(l => { const [style, names] = l.split('|'); names.split(', ').forEach(n => { const b = B.find(b => b.name === n); if (b) { if (!b.style) b.style = style; } else left.add(n); }); });
DATA.BOOKMISS = [...left];
})();
