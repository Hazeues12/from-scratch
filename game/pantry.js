// The world grocery: every aisle, plus the non-food goods a shop can sell. Loads after data.js.
// name|kind|price|shape|model|color|taste (salt sweet sour bitter umami heat fat)|where it comes from|extras
// extras: @su in season (sp su fa wi), m:GPS methods, x no cutting, and tags the rules understand.
(() => {
const D = DATA;
const rows = `
Turkey|meat|1.7|slab|roast|#d9a878|1000200|na|@fa
Ham|meat|1.6|slab|ham|#ef9a92|4100201|eu na|
Chorizo|meat|1.5|strip|links|#b8321f|3000323|la eu|x
Salami|meat|1.5|round|links|#a8323a|4000303|eu|x m:RBp
Prosciutto|meat|1.9|strip|rasher|#d9776f|4100302|eu|x m:Rb
Pancetta|meat|1.5|dice|rasher|#c9635b|4000403|eu|x m:PSb
Black pudding|meat|1.3|round|links|#3a1f22|3000403|eu|x m:PGb
Bratwurst|meat|1.4|strip|links|#d3a276|3000303|eu|x m:GPs
Merguez|meat|1.6|strip|links|#9c3a24|3000323|me af|x hot m:GP
Biltong|meat|1.9|strip|rasher|#6b2c22|4000400|af|x m:Rs
Venison|meat|2.8|slab|steak|#6b2f26|1001300|na eu|@fa
Bison|meat|2.7|slab|steak|#7a3328|1000401|na|
Rabbit|meat|2.4|slab|roast|#e0b592|1000200|eu|
Quail|meat|2.6|slab|roast|#cf9a66|1000301|eu ea|
Guinea fowl|meat|2.4|slab|roast|#b98a62|1000301|af|
Ostrich|meat|3.0|slab|steak|#8a2f33|1000400|af|
Kangaroo|meat|2.8|slab|steak|#7d2b2e|1001400|oc|
Alligator|meat|2.9|dice|cubes|#e8d3b4|1000200|na|
Oxtail|meat|2.3|round|bone|#8f4436|1000404|ca af|m:SB
Lap cheong|meat|1.6|round|links|#a8323a|3200303|ea|x m:PSTb
Jamón ibérico|meat|2.9|strip|rasher|#a8303a|4000403|eu|x m:Rp
Mortadella|meat|1.4|round|ham|#f0a8a0|3000303|eu|x m:RPg
Andouille|meat|1.6|round|links|#8a3a2a|3000323|na eu|x m:PSG
Linguiça|meat|1.6|round|links|#b0402c|3000313|eu la|x m:GPs
Nduja|meat|1.9|sauce|jar|#c8301c|3000434|eu|x hot m:SPrb
Boerewors|meat|1.7|strip|links|#8f4a36|3000303|af|x m:GP
Longganisa|meat|1.5|strip|links|#b84a3a|3300303|se|x m:PG
Sucuk|meat|1.7|round|links|#8a2a26|4000423|me|x m:PGB
Goose|meat|2.7|slab|roast|#b5784a|1000404|eu|@wi m:BPS
Arctic char|sea|2.7|slab|fillet|#f08a68|1000303|eu na|m:PGBR
Monkfish|sea|2.8|slab|fillet|#f0e4d8|1000300|eu|m:PBSG
Sea bream|sea|2.6|slab|fish|#f0a8a0|1000300|eu ea|m:GBPTR
Milkfish|sea|1.8|slab|fish|#c8d0d4|1000301|se|m:GPSD
Cockles|sea|1.9|round|shell|#e8d8b8|3100300|eu se|x m:STP
Snails|sea|2.2|round|shell|#6a4a34|1000300|eu|x m:BPS
Crab sticks|sea|1.1|strip|sticks|#f0705a|2200200|ea|x m:RSP
Tobiko|sea|2.4|grain|roe|#ff7a1f|4100300|ea|x m:R
Burrata|dairy|1.9|round|ball|#fffaf0|1000204|eu|x m:R
Camembert|dairy|1.6|round|wedge|#f4ead0|2000304|eu|x m:RB
Pecorino|dairy|1.3|crumb|wedge|#f0dfae|4000502|eu|x m:RSB
Oaxaca cheese|dairy|1.2|strip|ball|#fbf2dc|2000203|la|x m:RPGB
Skyr|dairy|0.8|sauce|tub|#fffdf6|0030101|eu|x m:R
Clotted cream|dairy|1.1|sauce|tub|#fdf0c8|0200005|eu|x m:R
Orzo|starch|0.6|grain|sack|#f3d78a|1100000|eu me|x m:SB
Freekeh|starch|0.8|grain|sack|#9aa05a|0101200|me|x m:S
Arborio rice|starch|0.6|grain|sack|#fbf6e6|0100100|eu|x m:S
Basmati rice|starch|0.6|grain|sack|#fdf8ea|0100000|sa me|x m:ST
Buckwheat|starch|0.6|grain|sack|#a8815a|0002100|eu ea|x m:SPB
Amaranth|starch|0.8|grain|sack|#e8c878|0101100|la|x m:SP
Hominy|starch|0.6|grain|cob|#f4ecc8|1100000|la na|x m:SP
Fufu|starch|0.6|round|puck|#f4ead2|0100000|af|x m:ST
Ugali|starch|0.4|dice|block|#faf4e0|0100000|af|x m:S
Lavash|starch|0.6|round|flat|#ecd0a0|1000000|me|x m:BGR
Pretzel|starch|0.8|ring|ringbun|#8a4a22|3100000|eu na|x m:BR
Focaccia|starch|0.8|slab|block|#e2b060|2100002|eu|x m:BRG
English muffin|starch|0.7|round|bun|#ecc890|1100000|eu na|x m:GPB
Shirataki noodles|starch|0.8|noodle|nest|#f4f4ee|0000000|ea|x m:SP
Split peas|legume|0.4|grain|sack|#a8b84a|1100200|eu na|x m:S
Natto|legume|0.9|grain|beans|#9a6a34|2002400|ea|x m:R
Lupini beans|legume|0.8|round|beans|#f0c84a|3002100|eu|x m:R
Kohlrabi|veg|0.6|dice|root|#b8d08a|0101000|eu sa|m:RSB
Broccolini|veg|0.7|strip|floret|#4a8a3a|0101100|na ea|m:PGST
Rhubarb|veg|0.7|dice|stalks|#d84a5a|0140000|eu na|@sp m:SB
Fiddleheads|veg|1.4|round|swirl|#5a9a3a|0001100|na ea|@sp m:SPT
Samphire|veg|1.1|strip|sprout|#4a8a4a|4000100|eu|@su m:RSP
Purslane|veg|0.6|leaf|herb|#6aa84a|0020000|me la|@su m:RS
Taro leaves|veg|0.7|leaf|sheets|#2f7a3a|0001100|oc se|m:STB
Water spinach|veg|0.5|leaf|bunch|#3f9a4a|0000100|se ea|m:PSR
Garlic scapes|veg|0.8|strip|threads|#6aa83a|0100110|na ea|@sp allium m:PGR
Padrón pepper|veg|0.9|round|pepper|#4a8f3a|0100010|eu|@su m:PG
Ghost pepper|veg|0.9|strip|chili|#d8281c|0100050|sa|hot m:SPR
Hatch chile|veg|0.8|strip|chili|#5a9a34|0100030|na|@fa hot m:GPSB
Lion’s mane mushroom|veg|1.7|dice|puck|#f8f0e0|0100400|na ea|m:PGS
Sea grapes|veg|1.4|grain|roe|#5aa84a|4000200|se ea|x m:R
Mulberries|fruit|0.9|grain|raspberry|#4a1a4a|0420000|me ea|@su m:RB
Gooseberries|fruit|0.9|round|grapes|#a8c85a|0250000|eu|@su m:RSB
Salak|fruit|1.1|round|fig|#8a5a34|0332000|se|m:R
Longan|fruit|1.0|round|grapes|#d8b878|0410000|se ea|@su m:RS
Cupuaçu|fruit|1.3|round|coconut|#a87a4a|0430001|la|m:R
Sapodilla|fruit|1.0|round|kiwi|#a8703a|0500000|ca la sa|m:R
Prickly pear|fruit|0.9|round|fig|#d8286a|0410000|la na|m:RS
Bergamot|fruit|0.9|round|citrus|#c8c83a|0052000|eu|@wi m:RS
Chili crisp|sauce|0.7|sauce|jar|#b82a14|3100334|ea|hot m:RPS
Banana ketchup|sauce|0.4|sauce|bottle|#c8281c|2430110|se|m:RSP
Romesco|sauce|0.8|sauce|jar|#c8502a|2110203|eu|nutty m:RG
Ajvar|sauce|0.6|sauce|jar|#d0421f|2210102|eu|m:RSB
Amba|sauce|0.6|sauce|jar|#e8a81f|3040110|me|m:R
Kecap manis|sauce|0.4|sauce|bottle|#2a1410|4400400|se|m:RSPG
Squid ink|sauce|1.4|sauce|bottle|#1d1a24|1400050|eu|umami m:RSG
Yuzu kosho|sauce|1.0|crumb|podspice|#8ab83a|4031030|ea|hot m:RSG
Tartar sauce|sauce|0.4|sauce|tub|#f8f4dc|2130004|eu na|eggy m:R
Hollandaise|sauce|0.8|sauce|tub|#f8dc6a|1020005|eu|eggy m:RS
Aioli|sauce|0.6|sauce|tub|#f8eec0|2010105|eu|eggy allium m:R
Achiote|spice|0.4|crumb|podspice|#c8421c|0011100|la|m:SGPB
Asafoetida|spice|0.5|crumb|podspice|#d8b46a|0001300|sa|m:PS
Grains of paradise|spice|0.7|crumb|podspice|#7a4a2a|0001030|af|m:SGR
Juniper berries|spice|0.5|crumb|podspice|#3a4a6a|0012000|eu|m:SPB
Caraway seeds|spice|0.3|crumb|podspice|#8a6234|0002100|eu|m:BPS
Long pepper|spice|0.6|crumb|podspice|#4a3a34|0101030|sa se|m:SGR
Nigella seeds|spice|0.4|crumb|podspice|#1f1a1f|0002100|sa me|m:RBP
Hawaij|spice|0.5|crumb|heap|#c8922a|0001110|me|m:SGB
Nougat|sweet|1.0|dice|cubes|#fbf0dc|0500002|eu|dessert nutty eggy m:R
Marzipan|sweet|0.9|dice|block|#f0d8a0|0500002|eu me|dessert nutty m:RB
Red bean paste|sweet|0.6|sauce|tub|#6a2a2a|0400100|ea|dessert m:RSTB
Kataifi|sweet|0.8|noodle|nest|#e8c07a|0200001|me|dessert m:BP
Stroopwafel|sweet|0.8|round|waffle|#c88a44|0500003|eu|dessert m:R
Date syrup|sweet|0.6|sauce|bottle|#4a2414|0500100|me|dessert m:RBS
Beef short ribs|meat|2.7|slab|ribs|#7f382b|1000404|ea na|m:SBG
Pork ribs|meat|2.2|slab|ribs|#b86a52|1100303|na ea|m:GBS
Pork belly|meat|2.0|slab|layers|#e3a08c|1000304|ea se|m:PSBG
Ground beef|meat|1.7|crumb|mince|#7d4330|1000302|na|x m:PGSB
Ground lamb|meat|2.0|crumb|mince|#8a4a3c|1000403|me|x m:GPS
Veal|meat|2.8|slab|chop|#e3a59a|1000301|eu|
Beef tongue|meat|2.0|slab|steak|#c08078|1000403|la ea|m:SG
Tripe|meat|1.4|strip|squid|#efe2c8|1000301|la ea|m:SP
Chicken liver|meat|1.1|dice|cubes|#7a3530|1001402|eu me|m:PS
Chicken wings|meat|1.5|slab|drum|#dca063|1000203|na|x m:DGB
Chicken feet|meat|0.9|strip|drum|#efc78d|1000302|ea ca|x m:SD
Foie gras|meat|4.2|slab|layers|#e8c49a|1100405|eu|x m:P
Corned beef|meat|1.9|slab|layers|#c25a5e|4000302|na eu|m:SBP
Pastrami|meat|2.0|strip|layers|#a8464a|4000312|na|x m:SBP
Spam|meat|1.0|slab|block|#f0a49a|4100303|oc ea|m:PG
Tuna|sea|2.8|slab|fillet|#c2384a|1000301|ea oc|m:RGP
Cod|sea|2.1|slab|fillet|#f6ead8|1000200|eu na|
Catfish|sea|1.8|slab|fish|#cbb8a0|1000201|na|m:DPGs
Tilapia|sea|1.7|slab|fish|#d8cdbf|1000100|af|m:PGDsb
Red snapper|sea|2.5|slab|fish|#e8695a|1000200|ca la|m:GPDSt
Mackerel|sea|1.9|slab|fish|#6f8ea0|2000403|ea eu|m:GPs
Sardines|sea|1.4|strip|fish|#8fa6b4|3000403|eu|x m:GPR
Anchovies|sea|1.1|strip|fish|#8a7560|5000500|eu|x m:RPS
Herring|sea|1.5|slab|fish|#9fb2bd|3010303|eu|m:RGP
Trout|sea|2.2|slab|fish|#c9a08a|1000301|na eu|m:PGB
Halibut|sea|3.0|slab|fillet|#f8efe2|1000200|na|
Sea bass|sea|2.8|slab|fish|#a9b7bd|1000201|eu ea|m:TPGB
Swordfish|sea|2.9|slab|steak|#efcfb8|1000302|eu|m:GP
Mahi mahi|sea|2.6|slab|fillet|#f2d2b0|1000200|oc|m:GP
Barramundi|sea|2.6|slab|fish|#b9bfb2|1000201|oc|m:PGTB
Eel|sea|2.9|strip|fillet|#6b4230|1200302|ea|m:GPs
Smoked salmon|sea|2.7|strip|rasher|#f07a52|4000403|eu na|x m:R
Salt cod|sea|1.9|slab|fillet|#efe6d2|5000400|eu ca|m:SPD
Lobster|sea|4.2|slab|lobster|#d93a26|1200301|na|m:TSGPb
Crawfish|sea|2.1|strip|shrimp|#c8321f|2100300|na|x m:STB
Langoustine|sea|3.6|strip|shrimp|#f2906a|1200300|eu|x m:GPS
Scallops|sea|3.4|round|puck|#fbeedd|1200200|na ea|x m:PGr
Oysters|sea|2.8|round|shell|#b9b3a6|3000300|na eu|x m:RGD
Clams|sea|1.9|round|shell|#e6d2b4|2000300|na|x m:STG
Mussels|sea|1.6|round|shell|#2f3550|2000300|eu|x m:STG
Conch|sea|2.6|dice|shell|#f3b3a2|1100200|ca|m:SDRG
Abalone|sea|4.4|round|shell|#a8a08e|1100400|oc ea|m:PST
Octopus|sea|2.6|ring|tentacle|#a04a6b|1000300|eu ea|m:SGP
Cuttlefish|sea|2.0|ring|squid|#f2e8e2|1000300|eu se|m:GPSD
Sea urchin|sea|3.9|sauce|urchin|#f0922a|2100503|ea|x m:R
Salmon roe|sea|3.2|grain|roe|#ff6a2b|4000302|ea|x m:R
Caviar|sea|5.5|grain|roe|#23262e|4000403|eu|x m:R
Dried shrimp|sea|1.0|crumb|shrimp|#e58d62|4100500|se af|x m:SP
Bonito flakes|sea|0.9|leaf|flakes|#d9a08a|3000500|ea|x m:RS
Fish cake|sea|1.2|round|puck|#fbe6d8|2100200|ea se|x m:SPD
Quail eggs|egg|0.7|egg|eggs|#e9dcc4|1000202|ea se|x
Duck egg|egg|0.8|egg|eggs|#d8ecec|1000303|ea|x
Salted egg|egg|0.9|round|eggs|#ffa726|5000304|ea se|x m:SRP
Brie|dairy|1.4|slab|wedge|#fbf0d2|2000204|eu|x m:RB
Gouda|dairy|1.2|dice|wedge|#f5b94c|3100303|eu|x m:RBG
Blue cheese|dairy|1.4|crumb|wedge|#e6e6d6|4012404|eu|x m:RB
Goat cheese|dairy|1.3|round|puck|#fffdf4|2020203|eu|x m:RB
Gruyere|dairy|1.4|dice|wedge|#f0d080|3100403|eu|x m:BR
Swiss cheese|dairy|1.1|slab|wedge|#f8dd84|2100303|eu na|x m:RBG
Pepper jack|dairy|1.1|slab|wedge|#f9e3a4|2000233|na|x hot m:RGB
Manchego|dairy|1.5|slab|wedge|#efd38e|3000403|eu|x m:RB
Ricotta|dairy|1.0|sauce|tub|#fffaf0|1100002|eu|x m:RB
Mascarpone|dairy|1.3|sauce|tub|#fff6e2|0200005|eu|x m:RB
Cream cheese|dairy|0.9|sauce|block|#fffaf2|1010004|na|x m:RB
Halloumi|dairy|1.4|slab|block|#f7edd4|3000203|me eu|m:GPr
Queso fresco|dairy|1.0|crumb|puck|#fffdf6|2010102|la|x m:RB
Cotija|dairy|1.1|crumb|wedge|#fbf3dc|4000302|la|x m:R
Sour cream|dairy|0.6|sauce|tub|#fffdf5|0020003|na eu|x m:Rs
Ghee|dairy|0.6|sauce|jar|#f7c33c|0000205|sa|x m:PSB
Milk|dairy|0.4|sauce|carton|#ffffff|0200002|xx|x m:SRB
Buttermilk|dairy|0.4|sauce|carton|#fffbe8|1020001|na|x m:RB
Labneh|dairy|0.9|sauce|tub|#fffdf2|2030003|me|x m:R
Kefir|dairy|0.7|sauce|bottle|#fdfbf0|0030001|eu|x m:R
Egg noodles|starch|0.6|noodle|nest|#f4c84a|1100001|ea|x base m:SPd
Udon|starch|0.6|noodle|nest|#f8f0dc|1100000|ea|x base m:SP
Soba|starch|0.7|noodle|nest|#9a8068|1001000|ea|x base m:SR
Glass noodles|starch|0.6|noodle|nest|#e6ebe6|0000000|ea se|x base m:SP
Lasagna sheets|starch|0.6|slab|sheets|#f3d27a|1100000|eu|x base m:B
Macaroni|starch|0.5|ring|tubes|#f6c84c|1100000|na eu|x base m:Sb
Penne|starch|0.5|strip|tubes|#f0c45c|1100000|eu|x base m:Sb
Gnocchi|starch|0.7|dice|pebbles|#f7e6b8|1100000|eu|x base m:SPb
Couscous|starch|0.5|grain|sack|#f2d48a|0000000|af me|x base m:TS
Bulgur|starch|0.5|grain|sack|#c99a58|0001000|me|x base m:S
Quinoa|starch|0.8|grain|sack|#e8d6ac|0001000|la|x base m:S
Polenta|starch|0.4|grain|sack|#fbd04a|0100000|eu|x base m:SBP
Millet|starch|0.4|grain|sack|#eccb62|0100000|af|x base m:S
Fonio|starch|0.6|grain|sack|#eadfb8|0100000|af|x base m:ST
Teff|starch|0.6|grain|sack|#8a5a3c|0101000|af|x base m:SB
Barley|starch|0.4|grain|sack|#d8b98a|0100000|eu|x base m:S
Oats|starch|0.3|grain|sack|#e3cfa4|0100000|eu|x m:SB
Wild rice|starch|0.9|grain|sack|#3f3028|0001100|na|x base m:S
Black rice|starch|0.8|grain|sack|#2f2030|0100000|ea|x base m:S
Sticky rice|starch|0.5|grain|sack|#fffdf4|0200000|se|x base m:T
Rice cakes|starch|0.7|strip|tubes|#fffaf0|0100000|ea|x base m:SPG
Sweet potato|starch|0.4|dice|tuber|#e8772e|0300000|xx|@fa m:BDSG
Yam|starch|0.5|dice|tuber|#f3e3c4|0100000|af|m:SDPB
Taro|starch|0.6|dice|tuber|#d9c6d9|0100000|oc se|m:SDT
Breadfruit|starch|0.9|dice|spiky|#a9bf5a|0100000|oc ca|m:BDGS
Sourdough|starch|0.7|round|loaf|#b97838|1010000|eu na|x base bready m:BGRP
Baguette|starch|0.6|round|stick|#d99442|1000000|eu|x base bready m:BGR
Brioche|starch|0.8|round|bun|#c97a2c|1200002|eu|x base bready m:BGRP
Rye bread|starch|0.6|round|loaf|#6d4a30|1010000|eu|x base bready m:BGR
Cornbread|starch|0.6|dice|block|#f0b83c|1200002|na|x base bready m:BGP
Naan|starch|0.6|round|flat|#eecb8c|1100001|sa|x base bready m:BG
Pita|starch|0.5|round|flat|#ecd2a0|1000000|me|x base bready m:BGR
Flour tortilla|starch|0.4|round|flat|#f7e8c8|1000001|la na|x base bready m:GPB
Paratha|starch|0.6|round|flat|#dfae60|1000002|sa|x base bready m:PG
Steamed bun|starch|0.7|round|bun|#fffaf0|0200000|ea|x base bready m:TP
Croissant|starch|0.9|round|croissant|#d98f3a|1100004|eu|x base bready m:BR
Bagel|starch|0.7|ring|ringbun|#c98238|1100000|na|x base bready m:BGR
Puff pastry|starch|0.7|slab|sheets|#e9c078|1000004|eu|x base m:BD
Choux puffs|starch|0.8|round|bun|#dca04a|1100003|eu|x base m:B
Filo|starch|0.7|leaf|sheets|#f6e3b6|1000001|me eu|x base m:B
Rice paper|starch|0.4|round|flat|#f4f6f0|0000000|se|x base m:RD
Waffle|starch|0.8|round|waffle|#d99a3c|0200002|eu na|x base m:BR
Tortilla chips|starch|0.5|leaf|chips|#f3c14a|3000002|la na|x m:RB
Breadcrumbs|starch|0.2|crumb|sack|#d9a860|1000000|xx|x m:DPB
Kidney beans|legume|0.4|grain|beans|#8a2a2a|1100200|la ca|x
Pinto beans|legume|0.4|grain|beans|#c9966e|1100200|la|x
White beans|legume|0.4|grain|beans|#fbf3e0|1100200|eu|x
Mung beans|legume|0.4|grain|beans|#7d9440|0100100|sa ea|x
Pigeon peas|legume|0.4|grain|beans|#a9884e|1100200|ca sa|x
Fava beans|legume|0.6|grain|beans|#a9c46a|0101100|me|x @sp
Edamame|legume|0.6|grain|pods|#7fc04a|1100200|ea|x m:TSP
Red beans|legume|0.4|grain|beans|#7a1f2a|0200100|ea|x m:S
Tempeh|legume|0.9|slab|block|#c79a62|0000301|se|m:PGDs
Seitan|legume|0.9|strip|cubes|#b98a5a|1000400|ea|m:PGS
Fried tofu|legume|0.8|dice|cubes|#d99a3e|0000203|ea|x m:SPR
Green peas|veg|0.4|grain|pods|#6fbf3e|0300000|eu|x @sp m:SPT
Snow peas|veg|0.5|leaf|pods|#8fd05a|0200000|ea|@sp m:PTR
Green beans|veg|0.4|strip|spears|#5aa03c|0101000|xx|@su m:PTSB
Asparagus|veg|0.7|strip|spears|#6fae4a|0101200|eu|@sp m:GPBT
Broccoli|veg|0.4|dice|floret|#4f9a45|0001100|xx|@fa m:TPBG
Cauliflower|veg|0.5|dice|floret|#f7f0dc|0101100|xx sa|@fa m:BPSG
Romanesco|veg|0.8|dice|floret|#a5d04a|0101100|eu|@fa m:BPT
Brussels sprouts|veg|0.5|round|sprouts|#7fb04a|0002100|eu na|@wi m:BPG
Kale|veg|0.4|leaf|bunch|#3f7a3a|0002000|eu na|@wi m:SPRB
Arugula|veg|0.4|leaf|bunch|#5fa040|0002010|eu|x @sp m:R
Watercress|veg|0.4|leaf|bunch|#4f9a48|0001010|eu|x @sp m:RS
Swiss chard|veg|0.4|leaf|bunch|#3d8a44|0001000|eu|@su m:PS
Radicchio|veg|0.6|leaf|head|#8f2a4f|0003000|eu|@wi m:RG
Endive|veg|0.6|leaf|head|#eef0b4|0002000|eu|@wi m:RG
Napa cabbage|veg|0.4|leaf|head|#dfe8a4|0100000|ea|@fa m:SPR
Red cabbage|veg|0.3|leaf|head|#7a2f6a|0101000|eu|@fa m:RSP
Sauerkraut|veg|0.5|leaf|jar|#e6dca6|3030000|eu|x m:RSP
Celery|veg|0.3|ring|stalks|#b5d67a|1001000|xx|m:RSP
Fennel|veg|0.6|strip|bulb|#dcebc0|0200000|eu|@wi m:RBGP
Leek|veg|0.4|ring|stalks|#a8cf80|0100100|eu|@wi allium m:PSG
Shallot|veg|0.4|ring|bulb|#c98a8a|0200110|eu se|allium m:PRD
Red onion|veg|0.3|ring|bulb|#a0325f|0210110|xx|allium m:RGP
Chives|veg|0.2|crumb|herb|#4f9f3a|0000010|eu|x allium m:R
Ramps|veg|0.8|leaf|bunch|#5ea04a|0100120|na|x @sp allium m:PGR
Zucchini|veg|0.4|round|cuke|#5f9a3c|0100000|eu|@su m:GPBR
Yellow squash|veg|0.4|round|cuke|#f3c93c|0100000|na|@su m:GPB
Pumpkin|veg|0.4|dice|gourd|#ef8a26|0300000|na|@fa m:BSP
Butternut squash|veg|0.5|dice|gourd|#eeb567|0300000|na|@fa m:BSG
Bitter melon|veg|0.5|round|cuke|#6fae52|0004000|ea sa|@su m:PSR
Chayote|veg|0.4|dice|gourd|#b8d67e|0100000|la|m:SPR
Daikon|veg|0.4|round|root|#fdfbf2|0101010|ea|@wi m:RSP
Radish|veg|0.3|round|radish|#e23a62|0001020|xx|@sp m:R
Turnip|veg|0.3|dice|radish|#e8d3e0|0101000|eu|@wi m:SB
Parsnip|veg|0.4|strip|root|#f2e2b8|0300000|eu|@wi m:BSP
Rutabaga|veg|0.3|dice|radish|#dcae7a|0201000|eu|@wi m:SB
Celeriac|veg|0.5|dice|tuber|#e3d8b4|0101100|eu|@wi m:SBR
Jicama|veg|0.4|strip|tuber|#f6ecd2|0200000|la|m:R
Lotus root|veg|0.8|round|lotus|#efe0c8|0100000|ea|m:PDS
Bamboo shoots|veg|0.6|strip|spears|#f0dc9a|0100100|ea|@sp m:PS
Water chestnuts|veg|0.6|round|pebbles|#fbf5e6|0200000|ea|m:PR
Artichoke|veg|0.9|leaf|artichoke|#8aa65c|0101100|eu|@sp m:TBG
Hearts of palm|veg|0.9|round|tubes|#fbf2da|1000000|la|x m:RG
Nopales|veg|0.6|strip|paddle|#5c9a4a|0011000|la|@sp m:GPR
Plantain leaves|veg|0.2|leaf|paddle|#3f9145|0001000|la se|x m:T
Tomatillo|veg|0.5|round|globe|#a3c94a|0130000|la|@su m:SGR
Cherry tomatoes|veg|0.5|round|cherries|#ea3b2a|0320100|xx|x @su m:RBP
Sun-dried tomatoes|veg|0.7|strip|flakes|#a82a1e|2320400|eu|x m:RSP
Jalapeno|veg|0.2|ring|chili|#4f9a2f|0100030|la|hot m:RGPD
Habanero|veg|0.3|ring|chili|#ff8a1f|0100050|la ca|hot m:RSP
Scotch bonnet|veg|0.3|ring|chili|#ffc12e|0200050|ca af|hot m:RSP
Thai chili|veg|0.2|ring|chili|#c91a1f|0000050|se|hot m:RPS
Poblano|veg|0.4|strip|pepper|#2f5f35|0001010|la|@su m:GPB
Shishito|veg|0.6|strip|chili|#7fb84a|0101010|ea|x m:PG
Roasted peppers|veg|0.6|strip|jar|#d9402a|1310100|eu|x m:RPS
Kimchi radish|veg|0.7|dice|jar|#e8683c|3130330|ea|x hot allium m:RS
Pickled ginger|veg|0.4|leaf|petals|#f7b9b0|1230010|ea|x m:R
Capers|veg|0.4|grain|roe|#6f7d3a|4031000|eu|x m:RP
Kalamata olives|veg|0.7|round|cherries|#4a2a3c|4012103|eu me|x m:RB
Shiitake|veg|0.8|round|mushroom|#7a5236|0000500|ea|m:PSG
Portobello|veg|0.9|slab|mushroom|#6e4c38|0000400|eu na|m:GPB
Oyster mushroom|veg|0.9|leaf|oystershroom|#d9cbb4|0000400|ea|m:PGS
Enoki|veg|0.7|noodle|enoki|#fff6e0|0000300|ea|x m:SPG
Chanterelle|veg|1.6|leaf|oystershroom|#f0a53a|0100400|eu|@fa m:PS
Porcini|veg|1.5|slab|mushroom|#a8763e|0000500|eu|@fa m:PS
Morel|veg|2.2|round|morel|#8a6a44|0000500|na eu|@sp m:PS
Black truffle|veg|4.8|crumb|truffle|#3a2a22|0001502|eu|x @wi m:RP
Huitlacoche|veg|1.4|crumb|truffle|#4a4f5c|0101400|la|x @su m:PS
Wakame|veg|0.5|leaf|kelp|#2f5a3a|3000300|ea|x m:RS
Kombu|veg|0.6|strip|kelp|#26402c|3000500|ea|x m:S
Bean curd skin|legume|0.8|leaf|sheets|#f0d9a0|0000201|ea|x m:SPD
Ginger|veg|0.2|crumb|ginger|#e6c77a|0010020|xx ea sa|m:PSRG
Galangal|veg|0.4|round|ginger|#f0d9c0|0010120|se|m:S
Lemongrass|veg|0.3|strip|stalks|#cfdc8a|0021000|se|m:SGP
Horseradish|veg|0.4|crumb|root|#fbf6e6|0010040|eu|x m:R
Wasabi|veg|0.6|sauce|tub|#8fc04a|0000040|ea|x hot m:R
Parsley|veg|0.2|leaf|herb|#3f8f35|0001000|eu me|x m:RS
Dill|veg|0.2|leaf|herb|#6fa545|0001000|eu|x m:RS
Thai basil|veg|0.3|leaf|herb|#4a7f3a|0201010|se|x m:RP
Shiso|veg|0.4|leaf|herb|#6a2f5c|0001000|ea|x m:R
Epazote|veg|0.3|leaf|herb|#5d8f4a|0002000|la|x m:S
Curry leaves|veg|0.2|leaf|herb|#2f6f34|0001100|sa|x m:PS
Fenugreek leaves|veg|0.3|leaf|herb|#6f8f3c|0202000|sa|x m:SP
Molokhia|veg|0.4|leaf|bunch|#2f6a38|0001100|af me|x m:S
Cassava leaves|veg|0.4|leaf|bunch|#3a7040|0002100|af|x m:S
Callaloo|veg|0.4|leaf|bunch|#3f8040|0001100|ca|x m:SP
Banana blossom|veg|0.8|strip|artichoke|#8a2f4f|0002000|se|m:SRP
Dandelion greens|veg|0.3|leaf|bunch|#4f8f38|0003000|eu|x @sp m:PR
Orange|fruit|0.3|round|citrus|#ff9a2e|0330000|xx|@wi m:Rsb
Blood orange|fruit|0.5|round|citrus|#d8402c|0330000|eu|@wi m:R
Grapefruit|fruit|0.4|round|citrus|#ff8a72|0232000|na|@wi m:RG
Yuzu|fruit|0.9|round|citrus|#f7d43a|0141000|ea|@wi m:R
Kumquat|fruit|0.6|round|cherries|#ff9b1f|0231000|ea|x @wi m:R
Calamansi|fruit|0.4|round|citrus|#c5c83a|0150000|se|m:R
Peach|fruit|0.5|round|peach|#ffab5e|0420000|na ea|@su m:RGB
Nectarine|fruit|0.5|round|peach|#f58a4a|0420000|na|@su m:RG
Apricot|fruit|0.5|round|peach|#ffb04a|0430000|me|@su m:RBS
Plum|fruit|0.4|round|peach|#7a2f6b|0430000|eu ea|@su m:RBS
Umeboshi|fruit|0.8|round|cherries|#c2314a|5050000|ea|x m:R
Cherries|fruit|0.8|round|cherries|#a3123a|0420000|na eu|x @su m:RB
Grapes|fruit|0.6|round|grapes|#7a3f8f|0410000|xx|x @fa m:RB
Green grapes|fruit|0.6|round|grapes|#b7d15a|0420000|xx|x @fa m:R
Raisins|fruit|0.3|grain|beans|#4a2a30|0500000|me|x m:RSB
Strawberries|fruit|0.7|dice|strawberry|#e5283c|0320000|xx|@sp m:RBS
Blueberries|fruit|0.7|grain|roe|#4a5fa8|0310000|na|x @su m:RBS
Raspberries|fruit|0.9|grain|raspberry|#e0315f|0330000|eu na|x @su m:RBS
Blackberries|fruit|0.8|grain|raspberry|#3a2348|0320000|na|x @su m:RBS
Cranberries|fruit|0.5|grain|roe|#c2152f|0142000|na|x @fa m:SB
Acai|fruit|1.1|sauce|roe|#3b1f3f|0111002|la|x m:R
Pear|fruit|0.4|dice|pear|#cfd25e|0400000|eu|@fa m:RBS
Asian pear|fruit|0.7|dice|apple|#dcb868|0400000|ea|@fa m:R
Quince|fruit|0.6|dice|pear|#f0d040|0231000|me eu|@fa m:SB
Persimmon|fruit|0.6|dice|globe|#f5842a|0500000|ea|@fa m:RB
Pomegranate|fruit|0.8|grain|pom|#c2203a|0330000|me|x @fa m:R
Fig|fruit|0.8|round|fig|#6d2f4f|0500000|me eu|@su m:RGB
Dates|fruit|0.6|round|beans|#7a4526|0500000|me af|x m:RSB
Watermelon|fruit|0.4|dice|melon|#ff5a6a|0400000|xx|@su m:RG
Cantaloupe|fruit|0.4|dice|melon|#ffb06a|0400000|xx|@su m:R
Honeydew|fruit|0.4|dice|melon|#cfe89a|0400000|xx|@su m:R
Papaya|fruit|0.6|dice|papaya|#ff8f3a|0400000|la se|m:R
Green papaya|fruit|0.5|strip|papaya|#c5dc9a|0011000|se|m:RP
Guava|fruit|0.6|dice|globe|#f5939a|0420000|la ca|m:RSB
Passion fruit|fruit|0.8|sauce|passion|#f2b51d|0340000|la oc|x m:R
Dragon fruit|fruit|1.0|dice|dragon|#e83e8c|0200000|se|m:R
Lychee|fruit|0.8|round|spiky|#e0566a|0410000|ea|m:R
Rambutan|fruit|0.9|round|spiky|#d8302f|0410000|se|m:R
Durian|fruit|2.4|slab|spiky|#b9a43c|0500303|se|m:RB
Jackfruit|fruit|0.8|strip|spiky|#b5a848|0300000|se sa|m:SPRG
Mangosteen|fruit|1.2|round|globe|#5a2148|0420000|se|m:R
Starfruit|fruit|0.8|round|star|#e6d63a|0230000|se ca|m:R
Kiwi|fruit|0.4|round|kiwi|#8bbf3a|0330000|oc|m:R
Finger lime|fruit|1.6|grain|roe|#cfe8a0|0141000|oc|x m:R
Tamarillo|fruit|0.8|round|fig|#c2342a|0231000|la oc|m:RS
Soursop|fruit|1.0|dice|spiky|#7fa852|0330001|ca la|m:R
Cherimoya|fruit|1.1|dice|artichoke|#a8c47a|0500000|la|m:R
Lucuma|fruit|1.0|dice|globe|#e8a83a|0400000|la|m:RB
Baobab|fruit|1.0|crumb|sack|#f0e2c0|0140000|af|x m:R
Ackee|fruit|1.0|dice|petals|#f7d24a|0000103|ca|x m:SP
Coconut|fruit|0.6|crumb|coconut|#fffaf0|0200003|se ca oc|x m:RBP
Young coconut|fruit|0.8|strip|coconut|#e6f0c8|0200001|se|x m:R
Dried mango|fruit|0.7|strip|flakes|#f29a2a|0510000|se|x m:R
Prunes|fruit|0.4|round|beans|#3a1f2c|0510000|eu|x m:SR
Almonds|nut|0.5|crumb|nuts|#b9793f|0201102|me eu|x
Walnuts|nut|0.6|crumb|nuts|#a9713f|0002103|eu|x
Pecans|nut|0.7|crumb|nuts|#8a4a26|0200103|na|x
Pistachios|nut|0.8|crumb|nuts|#a9c05a|1100103|me|x
Hazelnuts|nut|0.6|crumb|nuts|#b8743a|0201103|eu|x
Macadamias|nut|0.9|crumb|nuts|#f0ddb0|0200004|oc|x
Pine nuts|nut|0.9|crumb|nuts|#f3dfae|0100103|eu me|x
Chestnuts|nut|0.6|dice|nuts|#6b3a22|0300000|eu ea|x @wi m:BS
Brazil nuts|nut|0.7|crumb|nuts|#d9b98a|0000104|la|x
Pumpkin seeds|nut|0.4|crumb|nuts|#8fa85a|0000202|la|x
Sunflower seeds|nut|0.3|crumb|nuts|#8f8a80|0000102|na|x
Egusi seeds|nut|0.5|crumb|nuts|#f3e8c4|0000203|af|x m:PS
Poppy seeds|nut|0.3|crumb|sack|#2f3344|0001001|eu|x m:RB
Chia seeds|nut|0.5|crumb|sack|#5a5450|0000001|la|x m:R
Olive oil|sauce|0.3|sauce|bottle|#c5b02e|0001004|eu me|x m:RPGB
Sesame oil|sauce|0.3|sauce|bottle|#a8641f|0000204|ea|x nutty m:RP
Palm oil|sauce|0.3|sauce|bottle|#d9481f|0000204|af|x m:SP
Mustard|sauce|0.2|sauce|jar|#e3b021|2021010|eu na|x m:RG
Ketchup|sauce|0.2|sauce|bottle|#c8241a|2320200|na|x m:R
Relish|sauce|0.3|sauce|jar|#7f9f34|2320000|na|x m:R
Ranch dressing|sauce|0.4|sauce|bottle|#fbf8ea|2010104|na|x milky m:R
Pesto|sauce|0.7|sauce|jar|#5f9a35|2001303|eu|x nutty milky m:RS
Salsa verde|sauce|0.5|sauce|jar|#7fa83a|1130020|la|x m:RS
Salsa roja|sauce|0.4|sauce|jar|#d8402b|1220030|la|x hot m:RS
Chimichurri|sauce|0.6|sauce|jar|#4f8a2f|1021012|la|x allium m:RG
Mole|sauce|0.9|sauce|jar|#4a2418|1202323|la|x nutty m:S
Guacamole mix|sauce|0.6|sauce|tub|#a0c050|1010003|la|x m:R
Teriyaki sauce|sauce|0.4|sauce|bottle|#5b2a14|3300300|ea|x m:GPS
Hoisin|sauce|0.4|sauce|jar|#4a1f1a|3300310|ea|x m:RPG
Sriracha|sauce|0.3|sauce|bottle|#d92b1c|2120040|se|x hot m:RP
Sambal|sauce|0.3|sauce|jar|#c0281a|2010140|se|x hot m:RPS
Black bean sauce|sauce|0.4|sauce|jar|#2a1a1a|4100410|ea|x m:PS
XO sauce|sauce|1.4|sauce|jar|#8a3a1a|4100524|ea|x fishy m:PR
Doubanjiang|sauce|0.4|sauce|jar|#9c2418|4000430|ea|x hot m:PS
Ponzu|sauce|0.4|sauce|bottle|#6b3a1c|3130300|ea|x m:R
Mirin|sauce|0.3|sauce|bottle|#ecd28a|0300100|ea|x m:SP
Sake|sauce|0.4|sauce|bottle|#eef2ec|0101100|ea|x m:SP
Rice vinegar|sauce|0.2|sauce|bottle|#f6efd0|0140000|ea|x m:RS
Balsamic vinegar|sauce|0.5|sauce|bottle|#3a1a1e|0340000|eu|x m:RS
Apple cider vinegar|sauce|0.2|sauce|bottle|#d9a24a|0150000|na|x m:RS
Red wine|sauce|0.6|sauce|bottle|#6d1632|0132100|eu|x m:S
White wine|sauce|0.6|sauce|bottle|#efe3a0|0131000|eu|x m:S
Worcestershire|sauce|0.3|sauce|bottle|#3f2416|3120400|eu|x fishy m:RSP
Shrimp paste|sauce|0.3|sauce|jar|#8a4a5a|5000500|se|x fishy m:PS
Harissa|sauce|0.5|sauce|jar|#b0301a|1010141|af me|x hot m:RGS
Zhug|sauce|0.5|sauce|jar|#4f9a34|1010040|me|x hot m:R
Toum|sauce|0.5|sauce|tub|#fffdf0|1010014|me|x allium m:R
Pomegranate molasses|sauce|0.5|sauce|bottle|#5a1226|0341000|me|x m:RG
Mango chutney|sauce|0.5|sauce|jar|#ef9a26|1420010|sa|x m:R
Tikka paste|sauce|0.6|sauce|jar|#d2501e|2110230|sa|x hot m:GSP
Red curry paste|sauce|0.5|sauce|jar|#c02a1c|2000230|se|x hot m:S
Green curry paste|sauce|0.5|sauce|jar|#6f9a3a|2001230|se|x hot m:S
Alfredo sauce|sauce|0.7|sauce|jar|#fbf2d8|2000305|eu na|x milky m:SB
Gravy|sauce|0.4|sauce|tub|#8a5a32|3000403|na eu|x m:S
Peri-peri sauce|sauce|0.4|sauce|bottle|#df3f1a|1130040|af|x hot m:GR
Vegemite|sauce|0.4|sauce|jar|#2a1610|5002500|oc|x m:R
Tzatziki|sauce|0.5|sauce|tub|#f6faee|1020002|eu|x milky m:R
Dashi|sauce|0.4|sauce|carton|#e8cf96|2000500|ea|x fishy m:S
Bone broth|sauce|0.8|sauce|carton|#c98f3e|2000502|xx|x m:S
Coconut water|sauce|0.4|sauce|carton|#f3f8f2|0200000|se ca|x m:R
Cinnamon|spice|0.2|crumb|sticks|#a35a2a|0201000|sa xx|x m:BSR
Nutmeg|spice|0.2|crumb|nuts|#8a5a34|0101000|se|x m:BS
Cloves|spice|0.2|crumb|threads|#4a2a1c|0002000|se|x m:SB
Cardamom|spice|0.4|crumb|podspice|#a9bf7a|0101000|sa me|x m:SBR
Star anise|spice|0.3|crumb|staranise|#7a3f1f|0201000|ea|x m:S
Saffron|spice|1.8|crumb|threads|#e0451a|0001100|me eu|x m:S
Turmeric|spice|0.2|crumb|ginger|#f0a51e|0002100|sa|x m:SP
Garam masala|spice|0.3|crumb|heap|#8a5426|0001110|sa|x m:SP
Coriander seed|spice|0.2|crumb|heap|#c9a566|0100000|sa|x m:PS
Mustard seed|spice|0.2|crumb|heap|#d9a82e|0001010|sa|x m:P
Sichuan pepper|spice|0.4|crumb|heap|#9a3a30|0001030|ea|x hot m:PRG
Gochugaru|spice|0.3|crumb|heap|#d83a22|0100130|ea|x hot m:RPS
Cayenne|spice|0.2|crumb|heap|#d2341c|0000040|na|x hot m:RGPDSB
Chipotle|spice|0.3|crumb|chili|#6a2a1c|0100240|la|x hot m:SGP
Ancho chili|spice|0.3|crumb|chili|#4f1a18|0201120|la|x hot m:S
Cajun seasoning|spice|0.3|crumb|heap|#c0522a|2001120|na|x hot m:PGDB
Old bay|spice|0.3|crumb|heap|#c9622e|3001110|na|x m:STBD
Za'atar|spice|0.3|crumb|heap|#8a8a4a|1021100|me|x m:RBG
Ras el hanout|spice|0.4|crumb|heap|#b8702a|0101110|af|x m:SGP
Dukkah|spice|0.4|crumb|heap|#b98a52|1001102|af me|x nutty m:R
Suya spice|spice|0.4|crumb|heap|#a8582c|1101221|af|x hot nutty m:G
Chaat masala|spice|0.3|crumb|heap|#9a7a4a|2020110|sa|x m:R
Furikake|spice|0.4|crumb|heap|#4a5a3a|2100300|ea|x fishy m:R
Togarashi|spice|0.3|crumb|heap|#d9562a|0000130|ea|x hot m:RG
Everything seasoning|spice|0.3|crumb|heap|#d8c8a0|2000101|na|x allium m:RB
Rosemary|spice|0.2|crumb|herb|#5d8a4a|0002000|eu|x m:BGSP
Thyme|spice|0.2|crumb|herb|#7a9a5a|0001000|eu ca|x m:BSPG
Oregano|spice|0.2|crumb|herb|#6f8f42|0002000|eu la|x m:BSRG
Sage|spice|0.2|crumb|herb|#a3b59a|0002000|eu|x @fa m:PBS
Bay leaf|spice|0.1|crumb|herb|#6a8a4a|0001000|xx|x m:S
Lavender|spice|0.4|crumb|herb|#9a7fc0|0102000|eu|x m:BRS
Vanilla|spice|0.9|crumb|threads|#3a2418|0300000|af la|x dessert m:BSR
Msg|spice|0.1|crumb|sack|#ffffff|1000500|ea|x m:RSPGDBT
Maple syrup|sweet|0.6|sauce|bottle|#b5601a|0500000|na|x dessert m:RBGP
Molasses|sweet|0.3|sauce|jar|#2f1610|0412000|ca na|x dessert m:SB
Agave|sweet|0.4|sauce|bottle|#e0a83a|0500000|la|x dessert m:R
Palm sugar|sweet|0.3|dice|cubes|#b9783a|0500000|se|x dessert m:SPR
Piloncillo|sweet|0.3|dice|cubes|#8a4a22|0500000|la|x dessert m:S
Jam|sweet|0.4|sauce|jar|#c2243f|0520000|eu|x dessert m:RB
Marmalade|sweet|0.4|sauce|jar|#ff9a24|0522000|eu|x dessert m:RB
Caramel|sweet|0.5|sauce|jar|#c8781f|1500003|eu|x dessert milky m:RSB
Dulce de leche|sweet|0.6|sauce|jar|#b8692a|0500003|la|x dessert milky m:RB
Hazelnut spread|sweet|0.6|sauce|jar|#5a2e18|0500104|eu|x dessert nutty m:R
White chocolate|sweet|0.8|dice|bar|#fbf0d4|0500004|eu|x dessert milky m:RSB
Dark chocolate|sweet|0.9|dice|bar|#2f1710|0204104|eu af|x dessert m:RSB
Cocoa powder|sweet|0.4|crumb|sack|#5a3018|0003101|la af|x dessert m:SBR
Marshmallows|sweet|0.4|round|puck|#ffffff|0500000|na|x dessert m:GRB
Matcha|sweet|0.8|crumb|heap|#7fae3f|0103100|ea|x dessert m:RSB
Whipped cream|sweet|0.5|sauce|swirl|#fffdf6|0300004|xx|x dessert milky m:R
Custard|sweet|0.6|sauce|tub|#fbdc7a|0400003|eu|x dessert milky eggy m:SBR
Meringue|sweet|0.6|round|swirl|#fffaf4|0500000|eu oc|x dessert eggy m:BR
Cookies|sweet|0.6|round|cookies|#c98a48|0400002|na|x dessert m:BR
Graham crackers|sweet|0.4|crumb|sheets|#c98f4a|0300001|na|x dessert m:RB
Ladyfingers|sweet|0.6|strip|stickbun|#f0d08a|0300000|eu|x dessert m:R
Mochi|sweet|0.8|round|bun|#fbe3ea|0300000|ea|x dessert m:RT
Halva|sweet|0.8|dice|block|#d9c090|0400104|me|x dessert nutty m:R
Turkish delight|sweet|0.7|dice|cubes|#f5a3b8|0500000|me|x dessert m:R
Sprinkles|sweet|0.2|crumb|sprinkles|#ff6ab0|0500000|na|x dessert m:R
Gelatin|sweet|0.3|dice|jelly|#e8364a|0410000|xx|x dessert m:RS
Tapioca pearls|sweet|0.5|grain|roe|#2a1a18|0300000|ea se|x dessert m:S
Pandan|sweet|0.4|leaf|bunch|#4fa03a|0201000|se|x dessert m:ST
Ube|sweet|0.7|dice|tuber|#6a3a9a|0400000|se|dessert m:SBT
Espresso|sweet|0.5|sauce|cup|#2a1710|0004100|eu af|x dessert m:RS
Black tea|sweet|0.2|sauce|cup|#8a3f18|0002000|sa ea|x dessert m:SR
Rose water|sweet|0.4|sauce|bottle|#f7c0cc|0201000|me|x dessert m:R
Gold leaf|sweet|2.5|leaf|flakes|#ffcf3a|0000000|xx|x m:R`.trim().split('\n');

// where the original shelf comes from, and which model shows it: id:model:origin[:season]
const OLD = `chicken:drum:xx beef:steak:xx pork:chop:xx lamb:chop:me+eu goat:chop:af+ca+sa bacon:rasher:na sausage:links:eu+na duck:roast:ea+eu tofu:block:ea shrimp:shrimp:xx salmon:fillet:na+ea whitefish:fillet:xx crab:crab:na+ea squid:squid:ea+eu driedfish:fish:af+se egg:eggs:xx mozzarella:ball:eu cheddar:wedge:na+eu parmesan:wedge:eu feta:block:eu paneer:block:sa butter:stick:xx cream:carton:xx yogurt:tub:me+sa rice:sack:xx noodles:nest:ea ricenoodles:nest:se pasta:nest:eu bread:loaf:xx dough:flat:eu+me tortilla:flat:la potato:tuber:xx plantain:banana:ca+af+la cassava:tuber:af+la cornmeal:sack:na+la injera:flat:af dumplingwrap:dumpling:ea+eu blackbeans:beans:la lentils:beans:sa+me chickpeas:beans:me+sa blackeyed:beans:na+af onion:bulb:xx garlic:clove:xx scallion:stalks:ea tomato:globe:xx:su bellpepper:pepper:xx:su chili:chili:xx cabbage:head:xx:wi collards:bunch:na+af:wi spinach:bunch:xx:sp okra:chili:af+na:su eggplant:aubergine:xx:su mushroom:mushroom:xx:fa carrot:root:xx cucumber:cuke:xx:su lettuce:head:xx:sp corn:cob:la+na:su avocado:avocado:la bokchoy:head:ea beansprouts:sprout:ea+se beet:radish:eu:wi kimchi:jar:ea pickles:jar:xx olives:cherries:eu+me seaweed:sheets:ea cilantro:herb:la+se+sa basil:herb:eu+se:su mint:herb:me+se:sp lime:citrus:la+se lemon:citrus:xx mango:mango:sa+se+ca:su pineapple:pine:ca+oc:su apple:apple:na+eu:fa banana:banana:xx berries:raspberry:xx:su peanuts:nuts:af+na cashews:nuts:sa+la sesame:sack:ea+me soysauce:bottle:ea fishsauce:bottle:se oystersauce:bottle:ea tomatosauce:jar:eu coconutmilk:carton:se+ca peanutsauce:jar:se+af bbqsauce:bottle:na hotsauce:bottle:na+ca gochujang:tub:ea miso:tub:ea tahini:jar:me mayo:jar:xx vinegar:bottle:xx tamarind:podspice:se+sa stock:carton:xx curry:heap:sa berbere:heap:af jerk:heap:ca cumin:heap:me+la+sa smokedpaprika:heap:eu blackpepper:heap:xx sumac:heap:me ajiamarillo:chili:la sugar:cubes:xx honey:honey:xx chocolate:bar:la+af condensed:tub:xx icecream:scoop:xx batter:tub:xx`;
for (const x of OLD.split(' ')) { const [id, model, from, season] = x.split(':'); Object.assign(D.ING[id], { model, from: from.split('+'), season: season || '' }); }
const slug = n => n.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
const WAYS = { meat: 'GPSBd', sea: 'GPSTdb', egg: 'PSBt', dairy: 'RBg', starch: 'SBp', legume: 'SPd', veg: 'PSGrb', fruit: 'Rbs', nut: 'RPb', sauce: 'RSp', spice: 'SPGbr', sweet: 'RBs' };
for (const r of rows) {
  const [name, kind, price, shape, model, color, taste, from, extra] = r.split('|'), x = (extra || '').split(' ').filter(Boolean), id = slug(name);
  if (D.ING[id]) throw new Error('Two ingredients are called ' + name);
  const tags = x.filter(t => t !== 'x' && t[0] !== '@' && !t.startsWith('m:'));
  D.ING[id] = { id, name: name === 'Msg' ? 'MSG' : name === 'Za\'atar' ? 'Za’atar' : name, kind, price: +price, shape, color, taste: [...taste].map(Number), methods: (x.find(t => t.startsWith('m:')) || 'm:' + WAYS[kind]).slice(2), cut: !x.includes('x') && ['meat', 'sea', 'veg', 'fruit', 'starch', 'dairy', 'legume', 'sweet'].includes(kind), tags, model, from: from.split(' '), season: (x.find(t => t[0] === '@') || '').slice(1) };
}
const AISLES = { xx: 'Everyday', na: 'North America', la: 'Latin America', ca: 'Caribbean', af: 'Africa', eu: 'Europe', me: 'Middle East', sa: 'South Asia', se: 'Southeast Asia', ea: 'East Asia', oc: 'Pacific & Oceania' };
// which kitchens a region's food feels at home in
const KITCHENS = { na: 'soul diner', la: 'mexican peruvian', ca: 'jamaican', af: 'ethiopian nigerian soul', eu: 'italian french polish greek', me: 'lebanese greek', sa: 'indian', se: 'thai vietnamese filipino', ea: 'japanese chinese korean', oc: 'filipino' };

// Things to sell off a shelf that nobody has to cook: name|cost|color|model|group|when it sells best
const GOODS = {};
`Fresh flowers|4|#ef5da8|flowers|gift|valentine mothers sp
House plant|6|#3f8f45|plant|gift|sp
Scented candle|5|#ffe2a6|candle|gift|christmas wi
Greeting cards|1.5|#38b6e0|card|gift|valentine mothers christmas
Gift basket|14|#d99a3f|basket|gift|christmas thanksgiving
Paperback|5|#2d62b8|book|media|wi
Cookbook|11|#e2452e|book|media|christmas
Sunglasses|7|#24101f|glasses|wear|su
Rain boots|14|#ffc52e|boots|wear|rain
Wool mittens|6|#dc3a24|mitten|wear|wi
Apron with your logo|9|#2aa39a|shirt|wear|mothers
Bandana|4|#dc3a24|card|wear|su
Bucket hat|8|#8fb86a|cap|wear|su
Flip-flops|5|#38b6e0|shoes|wear|su
Jigsaw puzzle|8|#7a2e8e|puzzle|play|wi christmas
Yo-yo|3|#e2452e|yoyo|play|su
Spinning top|2.5|#ffb400|top|play|christmas
Playing cards|3|#2d62b8|deck|play|wi
Wooden blocks|7|#c98a48|blocks|play|christmas
Rubber duck|3|#ffd23f|duck|play|su
Jump rope|3|#ef5da8|rope|play|su sp
Teddy in a chef hat|11|#b8743d|bear|play|christmas valentine
Frisbee|4|#8ccf4d|disc|play|su
Football|12|#ffffff|soccer|play|fa su
Dominoes|6|#24101f|deck|play|wi
Chess set|15|#7a4a2a|chess|play|christmas
Snow globe|8|#8fd0e8|globe|gift|wi christmas
Photo frame|6|#d9b45a|frame|gift|mothers
Pressed-flower card|3|#ffb0d0|card|gift|mothers valentine
Box of chocolates|10|#7a1f34|box|gift|valentine christmas
Friendship bracelet|3|#ef5da8|bangle|gift|su
Wind chime|11|#8fd0c0|chime|gift|sp
Pocket mirror|5|#d9b45a|disc|gift|valentine
Map of the city|3|#e8d3a0|card|media|su
Mystery novel|7|#3b1236|book|media|wi
Recipe zine|4|#ffb400|book|media|fa
Coloring book|4|#8ccf4d|book|media|christmas
Cassette tape|5|#ff8a1f|deck|media|fa
Harmonica|9|#c8d0d6|harmonica|media|su
Wooden spoon|3|#c98a48|spoon|home|mothers
Tea towel|4|#2d62b8|towel|home|mothers
Alarm clock|9|#dc3a24|clockgood|home|fa
Night light|7|#ffd98a|lampgood|home|wi
Chopsticks set|5|#8a2a26|sticks|home|
Lunch box|10|#38b6e0|box|home|fa
Honey jar|6|#f7a81b|jar|food|fa
Hot sauce trio|9|#e3301c|bottle|food|christmas july4
Granola bag|5|#c98d4b|sack|food|sp
Trail mix|4|#b8743d|sack|food|su
Gingerbread kit|9|#a8622e|cookies|food|christmas
Dog sweater|10|#e2452e|scarf|pets|wi
Squeaky toy|4|#8ccf4d|bone|pets|christmas
Birdseed|5|#d9b45a|sack|pets|wi
Comic book|3|#ffb400|book|media|su
Vinyl record|10|#24101f|record|media|fa
Poster print|4|#ef5da8|card|media|
T-shirt with your logo|6|#ffc52e|shirt|wear|su july4
Ball cap|6|#dc3a24|cap|wear|su
Tote bag|4|#fff3dc|bag|wear|
Sneakers|26|#ffffff|shoes|wear|fa
Winter scarf|7|#7a2e8e|scarf|wear|wi
Toy car|4|#e2452e|car|play|christmas
Plush bear|7|#b8743d|bear|play|christmas valentine
Board game|12|#2aa39a|box|play|christmas wi
Marbles|1.5|#38b6e0|marbles|play|su
Kite|5|#ff8a1f|kite|play|sp
Coffee beans|7|#4a2a1a|sack|food|wi
Tea tin|5|#2f7a5a|tin|food|wi
Jar of house sauce|3|#c8321f|jar|food|july4
Box of cookies|3|#c98a48|cookies|food|christmas halloween
Bag of candy|2|#ff6ab0|sprinkles|food|halloween
Cold soda|1|#e2452e|bottle|food|su
Bottled water|0.5|#bfe6f5|bottle|food|su
Umbrella|6|#2d62b8|umbrella|home|rain
Phone charger|5|#f4f4f4|box|home|
Cast-iron pan|15|#2c2430|pan|home|christmas
Ceramic mug|4|#2aa39a|cup|home|wi
Soap bar|2|#d9b8e8|block|home|mothers
Dog treats|3|#c98a5e|bone|pets|
Cat toy|3|#ef5da8|fish|pets|
Fresh bread to go|1.2|#d99442|loaf|food|thanksgiving
Newspaper|0.7|#efe9dd|card|media|`.split('\n').forEach(l => { const [name, cost, color, model, group, best] = l.split('|'), id = 'g' + slug(name); GOODS[id] = { id, name, cost: +cost, color, model, group, best: best ? best.split(' ') : [] }; });
const GROUPS = { food: 'Food to go', gift: 'Flowers & gifts', media: 'Books & music', wear: 'Clothes', play: 'Toys & games', home: 'Home', pets: 'Pets' };
Object.assign(D, { AISLES, KITCHENS, GOODS, GROUPS });
// Guest lines written by Grok for this game.
`spicy|Surprise me with something that fights back a little.|Make it bold enough that I need a glass of milk after.
tangy|Something with a little pucker, please. I love that face.
rich|Give me a plate that feels like a velvet blanket.|The kind of dish you eat slowly and sigh about.
sweet|I want a plate that tastes like a birthday party.|End the meal on a high note for me, please.
brothy|I want to sip my dinner tonight, slowly.
smoky|Give me a plate that smells like a campfire.|I want the kind of flavor you only get over open flame.
crispy|I would like something that crackles when I bite into it.
veggie|I will have whatever grows in the garden, please.
seafood|I would love a taste of the coast without leaving my seat.|I am craving whatever the boats brought in this morning.
meaty|Something from the butcher’s counter, please, cooked just right.
noodle|Twirl me up a plate. I am in a slurping mood.
bready|Got anything wrapped up I can eat with my hands?`.split('\n').forEach(l => { const [k, ...a] = l.split('|'); D.TRAITS[k][1].push(...a); });
})();
