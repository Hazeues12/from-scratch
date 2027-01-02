// What people say in this kind of place and no other. TALK has the talk that fits anywhere; this is the rest of it.
// type|who|lines. who: c two customers, 1 one customer to themselves, s two of the crew, x somebody working (a) and a customer (b),
// w one worker to themselves. The last block is for breaks: l lunch, k a smoke out front, p on the phone, m a mug of something.
(() => {
const LINES = `restaurant|c|a think Is this the place with the soup?~b happy It is the place with everything.~a love Then also the soup.
restaurant|c|a happy Share two things?~b think Share three.~a laugh You never share the third.
restaurant|1|think I said I would try something new. I say that every time.
restaurant|s|a tired Table by the window wants it without onion.~b think It is an onion tart.~a laugh I told them.
restaurant|s|a think How many covers tonight?~b worried Enough.~a proud Enough is my favorite number.
restaurant|x|a happy Still working on that?~b proud I am not working. I am celebrating.
restaurant|w|think Wipe, stack, salt, smile. Wipe, stack, salt, smile.
diner|c|a happy Breakfast at this hour?~b proud It is a diner. It is always morning.
diner|c|a think Pie now or pie after?~b laugh Why is that an or?
diner|1|love They still give you the whole milkshake tin.
diner|s|a happy Two over easy, wreck a third.~b think Is that a real order?~a laugh It is now.
diner|s|a tired Who let the coffee run down?~b nervous It was full an hour ago.~a grumpy That is a yes.
diner|x|a sweet Warm that up for you, hon?~b happy Please. Up to the brim.
diner|w|happy Somebody put a good one on the jukebox.
noodle|c|a worried Everybody is slurping.~b happy That is how you cool it down. Join in.
noodle|c|a think Firm or soft?~b proud Firm. They keep cooking in the bowl.
noodle|1|think Drink the broth first. Then the noodles. Then hide from the world.
noodle|s|a tired This broth went on at six.~b sweet Yesterday?~a proud Yesterday.
noodle|s|a worried Water is dropping off the boil.~b happy Smaller bundles. Give it a minute.
noodle|x|a happy Extra noodles for what is left of the broth?~b love You read my mind.
noodle|w|think Shake the basket three times. Wet noodles drown a good soup.
pizza|c|a think Fold it or fork it?~b grumpy I will pretend you did not say fork.
pizza|c|a excited That one has my name on it.~b think It has mushrooms on it.~a laugh That is my name.
pizza|1|love Look at the bubbles on that crust.
pizza|s|a worried Is the floor of the oven hot enough?~b proud Throw a pinch of flour. If it goes brown, yes. If it goes black, wait.
pizza|s|a happy Stretch it, do not roll it.~b think Why?~a proud Rolling squeezes out all the air we waited a day for.
pizza|x|a laugh Careful, it is hotter than it looks.~b sad It is always hotter than it looks.
pizza|w|think One in the air. Do not look up. Do not look up.
steak|c|a think How do you want yours?~b proud Medium rare.~a worried I want mine finished.
steak|c|a happy What is that smell?~b love Butter, garlic and my whole paycheck.
steak|1|think Let it rest. Let it rest. You waited this long.
steak|s|a think That one is dry-aged?~b proud Thirty days. It lost water and gained an opinion.
steak|s|a worried Pat it dry first.~b think Why?~a happy Wet meat steams. Dry meat gets a crust.
steak|x|a happy Cut into the middle for me. Is that right?~b love That is exactly right.
steak|w|think Salt it early or salt it right now. Never in between.
seafood|c|a think How do you eat these?~b laugh Bib on. Dignity off.
seafood|c|a worried That lobster is looking at me.~b happy He looks at everybody.
seafood|1|happy Smells like the sea and not like fish. That is how you know.
seafood|s|a think Clear eyes, red gills.~b proud And it springs back when you press it.~a happy Send it out.
seafood|s|a worried This mussel is shut.~b happy Cooked and still shut? Throw it out.
seafood|x|a happy These came in on ice this morning.~b excited Then I will have them before noon finds out.
seafood|w|tired More ice. The answer is always more ice.
deli|c|a worried Nobody can open their mouth that wide.~b proud Watch me.
deli|c|a think Mustard?~b grumpy If I say mayonnaise, they will ask me to leave.
deli|1|think Number forty-one. They are on thirty-eight. I can do this.
deli|s|a happy Thin, against the grain.~b think And by hand?~a proud For pastrami? Always by hand.
deli|s|a tired Who finished the half-sours?~b nervous They were only half.
deli|x|a laugh Who is next? Do not be shy, we are not.~b happy Me! Since Tuesday!
deli|w|proud Rye, mustard, meat, meat, meat, rye. Poetry.
bbq|c|a love My jacket will smell of this for a week.~b happy Good. Mine too.
bbq|c|a think Sauce on it?~b grumpy Taste it first. Then apologize to it.
bbq|1|happy There is a pink ring under the bark. They did it right.
bbq|s|a tired It has been stuck at the same temperature for two hours.~b happy That is the stall. Leave the lid shut.
bbq|s|a think Oak or hickory?~b proud Oak for the long ones. Hickory shouts.
bbq|x|a proud Fourteen hours in there.~b excited I have been ready for thirteen.
bbq|w|think If you are looking, it is not cooking. Shut the door.
fine|c|a shy Which fork?~b happy Outside first. Then work your way in.
fine|c|a think It is one scallop.~b love Yes. But what a scallop.
fine|1|proud I ironed this shirt twice for tonight.
fine|s|a worried Thumbprint on the rim.~b happy Got it. Hot water, a drop of vinegar.
fine|s|a think Seat six drops a napkin.~b proud Seat six already has a new one.
fine|x|a sweet May I tell you about the sauce?~b happy Please. Slowly.
fine|w|think Two fingers from the edge. Logo at twelve. Breathe.
sushi|c|a think Do I dip the rice?~b happy Fish side down. The rice falls apart.
sushi|c|a worried Is the green one hot?~b laugh Put less. Then put less than that.
sushi|1|love He made that with two fingers and a thumb.
sushi|s|a happy Is the rice ready?~b think Body temperature. Warm rice, cool fish.
sushi|s|a worried One stroke. Do not saw it.~b proud One stroke, heel to tip.
sushi|x|a happy No soy on this one. It is already dressed.~b love Yes, chef.
sushi|w|think Wet the hands. Not too wet. Press. Turn. Press.
taqueria|c|a excited Everything on it.~b worried Everything?~a laugh I did not come here to be careful.
taqueria|c|a worried Which salsa is the hot one?~b think The quiet one in the back.
taqueria|1|happy Two tortillas. The second one is for what falls out of the first.
taqueria|s|a think Warm the tortilla on the flat top.~b happy Until it puffs?~a proud Until it puffs.
taqueria|s|a tired Who cut all these limes?~b proud I did. Do not touch your eyes near me.
taqueria|x|a laugh That salsa is not for show.~b cry I can see that now.
taqueria|w|happy Onion, cilantro, lime. Nothing else needs to talk.
truck|c|a think Where do we sit?~b happy On that wall. Best table in the city.
truck|c|a worried The line went round the corner.~b proud That is how you know which truck.
truck|1|happy You can hear it sizzle from the crosswalk.
truck|s|a worried Elbows in.~b laugh There is no in. This is a truck.
truck|s|a think How is the gas?~b nervous Enough for lunch.~a worried It is lunch.
truck|x|a happy Name for the order?~b shy It is long. Just shout “red hat.”
truck|w|tired It is a hundred and five in here and I am smiling.
bar|c|a happy Same again?~b think Water first. Then the same again.
bar|c|a laugh You missed the whole board.~b proud The wall had it coming.
bar|1|think The third stool wobbles. I know all of them now.
bar|s|a think Shaken or stirred?~b happy Juice in it, shake. All spirit, stir.
bar|s|a worried Left end of the bar has had enough.~b sweet I brought water, and I have their keys.
bar|x|a happy What are we drinking?~b think Something that tastes like Friday.
bar|x|a sweet Is somebody driving you home?~b happy My sister. She is on her way.
bar|w|think Ice first. Cold glass. Never rush the foam.
brewery|c|a think What am I tasting?~b proud Orange peel.~a laugh There is no orange in it. That is the yeast.
brewery|c|a worried This one is nearly black.~b happy Roasted barley. Smell it. Coffee.
brewery|1|happy Small glasses. That is how you get to meet everybody.
brewery|s|a worried Is tank two bubbling?~b happy Like a fish tank. The yeast is having a party.
brewery|s|a think What is in the boil?~b proud Hops now for bitter. Hops at the end for smell.
brewery|x|a happy Light to dark. Start on the left.~b excited And end on the right, on purpose.
brewery|w|tired Brewing is cleaning. Then a little brewing. Then cleaning.
cafe|c|a worried You have been writing that one line for an hour.~b proud It is a very good line.
cafe|c|a happy Is anybody using this outlet?~b think It is the best seat in the house. So yes.
cafe|1|tired I do not have a problem. I have a loyalty card.
cafe|s|a think That shot ran in twelve seconds.~b worried Too fast. Grind it finer.
cafe|s|a proud It is a swan.~b think It is a potato.~a sad It was a swan.
cafe|x|a happy Name for the cup?~b laugh Spell it any way you like. They always do.
cafe|w|think Stop the milk when it is too hot to hold. Before it screams.
tea|c|a think Do you put milk in this one?~b worried In green tea? Sit down. We need to talk.
tea|c|a happy It tastes like rain.~b sweet That is why I come when it does not.
tea|1|happy Third cup from the same leaves. The third one is the best.
tea|s|a worried That water is boiling.~b happy It is for the black. Green waits until it cools down.
tea|s|a think How long has this steeped?~b nervous Since you asked me that the first time.
tea|x|a sweet Smell the lid first.~b love Oh. Flowers.
tea|w|think Warm the pot. Warm the cups. Then start.
juice|c|a think It is so green.~b happy Close your eyes. It tastes like apple.
juice|c|a proud I ran here.~b think You live across the street.~a laugh I ran across the street.
juice|1|happy I can feel every one of my vitamins.
juice|s|a worried The ginger is strong today.~b laugh The ginger is strong every day.
juice|s|a think Roll the lemon first.~b happy You get twice the juice. I know. You told me.
juice|x|a happy Beet, apple, ginger.~b worried Will it stain?~a laugh Only everything.
juice|w|tired Eleven oranges. One glass. Every time.
bakery|c|a love You can smell it from the bus.~b happy I got off two stops early.
bakery|c|a think The dark one or the pale one?~b proud Dark. The flavor is in the crust.
bakery|1|shy I will not tear the end off on the way home. I will. I will.
bakery|s|a tired What time did you come in?~b tired What time is it dark?
bakery|s|a think Is it done?~b happy Knock on the bottom. If it sounds hollow, it is done.
bakery|x|a happy Let it cool before you cut it.~b shy How about in the car?
bakery|w|think You cannot hurry dough. I have asked it.
donut|c|a think One each?~b laugh A dozen each. We will say it is for the office.
donut|c|a excited That one is still warm!~b happy Do not talk. Eat.
donut|1|think Jam, and which side is the jam coming out of?
donut|s|a worried Oil is cooling down.~b happy Wait for it. Cool oil makes a heavy donut.
donut|s|a think Where do the holes go?~b laugh Quality control.
donut|x|a happy Sprinkles?~b proud I am forty-six. Yes, sprinkles.
donut|w|happy Dip, lift, twist, drip. Dip, lift, twist, drip.
icecream|c|a worried It is running down your arm.~b happy That is the second course.
icecream|c|a think Can I try the pink one?~b laugh You have tried the pink one four times.
icecream|1|love Nobody is ever sad in this line.
icecream|s|a think Dip the scoop in warm water.~b happy And shake it off, or you get ice.
icecream|s|a worried The pistachio is soft.~b think Somebody keeps opening that lid.~a shy It was me.
icecream|x|a happy Cup or cone?~b proud Cone. A cup is just a bowl with no ambition.
icecream|w|tired Chocolate elbow again.
sweets|c|a love It has gold on it.~b happy Real gold. It tastes of nothing and costs extra.
sweets|c|a think How many is a polite number?~b laugh One more than you have.
sweets|1|love They tied the box with a ribbon. I am keeping the ribbon.
sweets|s|a worried The syrup went past amber.~b tired Then it is caramel, and that is what we call it.
sweets|s|a think Is it humid today?~b sad The meringues say yes.
sweets|x|a happy Is this for an occasion?~b shy It is Wednesday.~a laugh Happy Wednesday.
sweets|w|think Cut it cold, serve it warm, wipe the knife.
buffet|c|a worried You put jello next to the gravy.~b proud I am a free person.
buffet|c|a think Is this your third plate?~b happy I use a clean one each time. It is the rule.
buffet|1|think Small first. Then a plan. Then go back for the plan.
buffet|s|a worried Noodles are down to the corners.~b happy New tray in a minute. Do not top up the old one.
buffet|s|a think Is that one still hot?~b happy Steaming. If it is not steaming, it goes back.
buffet|x|a happy Clean plates are on your left.~b shy I have been found.
buffet|w|tired There is a spoon in the wrong tray. There is always a spoon.
catering|s|a worried Did we pack the serving spoons?~b proud Twice.~a tired That is once more than last time.
catering|s|a think How many chairs?~b happy How many people?~a worried Those should be the same number.
catering|s|a happy Heavy at the bottom, cake in your arms.~b nervous All the way there?~a laugh All the way there.
catering|w|think Ice, napkins, lighter, tape. Always the tape.
catering|x|a happy Anybody we should cook around?~b think My aunt. In every sense.
catering|c|a think Is that our cake?~b excited That is our cake.~a cry It is so tall.
catering|1|nervous A hundred people. And all of them know my mother.
grocer|c|a think Which of these is ripe?~b happy The one that smells like itself.
grocer|c|a worried We came in for milk.~b laugh We have everything except milk.
grocer|c|a grumpy That cart has the bad wheel.~b tired They all have the bad wheel.
grocer|1|think It says “a pinch.” Whose pinch?
grocer|1|worried I had a list. I had it in my hand.
grocer|s|a happy Old ones to the front, new ones behind.~b think Every time?~a proud Every time. Nothing goes to waste.
grocer|s|a think Clean-up by the eggs.~b tired How many?~a worried Just say a dozen.
grocer|x|a happy Did you find everything?~b shy I found things I was not looking for.
grocer|x|a think You want the yellow plantains for that. The green ones are for frying.~b happy See, the big store never told me that.
grocer|w|happy Labels out. Straight lines. Look at that.
market|c|a love What is this one?~b think No idea. Buy two.
market|c|a happy My grandmother cooked with this leaf.~b sweet What did she call it?~a shy Just “the leaf.”
market|1|excited Six kinds of chili. Six!
market|1|think Knock on the melon. Nod. Nobody knows what it means.
market|s|a worried The mangoes are all ready at once.~b happy Put them by the door. Write “today.”
market|s|a think Where do dried limes go?~b laugh Between the two people arguing about them.
market|x|a happy Try it. Go on, before you buy.~b love Where has this been?
market|x|a happy Toast those seeds first. Then grind them.~b excited It smells different already.
market|w|think Mist the greens. Turn the boxes. Say good morning to the fish.
corner|c|a tired It is two in the morning.~b happy And yet here are snacks.
corner|c|a think Did you get the thing?~b worried What thing?~a tired The one thing.
corner|1|think A scratch ticket and a banana. Balance.
corner|1|happy They know my order here. It is a candy bar.
corner|s|a think The cat is on the chips again.~b happy The cat works here.
corner|s|a worried Who bought nine batteries?~b think Somebody with a very quiet toy.
corner|x|a happy The usual?~b shy Is it that bad?~a laugh It is already in the bag.
corner|w|tired Face the cans. Feed the cat. Fix the door chime.
butcher|c|a think What is that one good for?~b happy Ask. They love it when you ask.
butcher|c|a worried It is for eight people.~b proud Then it is for ten.
butcher|1|think Short rib. Slow. Sunday. I have a plan.
butcher|s|a think Tough cut?~b proud Hard-working cut. Cook it low and it forgives you.
butcher|s|a worried Keep the knife dry.~b happy And sharp. A dull one slips.
butcher|x|a happy Want the bones for stock?~b love You would give me the bones?
butcher|x|a think How many are you feeding?~b worried Three teenagers.~a laugh So, twelve.
butcher|w|happy Loop, pull, knot. Loop, pull, knot.
florist|c|a worried Are roses too much?~b happy For a first date? Get the ones that look picked by accident.
florist|c|a think What says “I am sorry”?~b think Peonies. And saying it.
florist|1|love It is like breathing in a whole garden.
florist|s|a think Cut the stems on a slant.~b happy So they can drink. And change the water.
florist|s|a tired Forty boutonnieres by noon.~b proud Thirty-nine. I hid one on my apron.
florist|x|a sweet Who are they for?~b shy Me, actually.~a happy Even better.
florist|x|a think Keep them away from the fruit bowl.~b think Why?~a happy Ripe fruit makes flowers fade.
florist|w|happy Good morning, ferns.
books|c|a think Have you read it?~b proud I have owned it for nine years.
books|c|a happy Do not tell me the end.~b worried I was going to tell you the middle.
books|1|think One more chapter. Standing up does not count as staying.
books|1|love Old paper. They should put that smell in a bottle.
books|s|a think Somebody filed the cookbooks under “romance.”~b laugh Leave it.
books|s|a worried That shelf is out of order.~b happy So is the person reading it. Give them a minute.
books|x|a happy What did you love last?~b think Something sad with a boat.~a proud Third shelf. Bring tissues.
books|w|think Spines out, one finger from the edge.
music|c|a love Listen. Right there. Hear the chair creak?~b happy They left it in.
music|c|a think You do not own a record player.~b proud Not yet.
music|1|happy My father had this one. The corner was bent just like that.
music|1|excited No way. No WAY. The blue label.
music|s|a worried Who put jazz in the polka box?~b think It was there when I got here. It seems happy.
music|s|a think Side B?~b proud Always side B.
music|x|a happy Hold it by the edges.~b nervous Like this?~a love Like that.
music|w|happy Nobody is in a hurry with headphones on.
clothes|c|a worried Be honest.~b think It has a lot of pockets.~a sad That is not honest. That is counting.
clothes|c|a love Turn around.~b shy Is it me?~a happy It was waiting for you.
clothes|1|think I have this already. In three other greens.
clothes|1|nervous Who lit this mirror? I would like to speak to them.
clothes|s|a tired I folded that table an hour ago.~b happy It was a beautiful hour.
clothes|s|a think Warm iron, wrong side out.~b proud And never stop moving.
clothes|x|a happy Want to try the next size?~b shy Please. Quietly.
clothes|w|think Sleeves in, half, half, smooth it down.
toys|c|a worried It says age four to eight.~b proud Eight and a few months. And forty years.
toys|c|a think Does it make a noise?~b worried Then we are not buying it.
toys|1|excited They still make this one!
toys|1|happy I am only testing it. For a child. That I know.
toys|s|a think Who keeps racing the trains?~b shy It is a demonstration.
toys|s|a tired There is one brick on the floor.~b sad I found it. With my foot.
toys|x|a happy What are they into this week?~b tired Volcanoes. Last week it was bees.
toys|w|happy Bear in the window. Facing out. Everybody waves at the bear.
candy|c|a think The sour ones make my ears move.~b excited Do it. Do it now.
candy|c|a happy Get the ones Grandpa kept in the car.~b laugh Those had fluff on them.
candy|1|think A quarter pound is not many. It is a few big handfuls.
candy|1|excited I am a grown person with a paper bag and no supervision.
candy|s|a worried Somebody mixed the limes with the apples.~b think How can you tell?~a proud I can tell.
candy|s|a happy Pull the taffy while it is warm.~b tired My arms say it is not.
candy|x|a happy One to try, one for the road.~b love I love it here.
candy|w|think Scoop, shake, twist the bag.
break|l|happy First bite of the day, and I have been around food since six.
break|l|tired Sitting down. I had forgotten about sitting down.
break|l|think I cook all day, and lunch is a sandwich. A good sandwich.
break|l|love My mother packed this. I am thirty-four.
break|l|laugh I asked for five minutes. I got noodles and five minutes.
break|l|worried Somebody is calling my name. No. No, they are not.
break|k|tired I am quitting. On Monday. It is always Monday.
break|k|think My doctor says stop. My doctor is right.
break|k|happy Just some air. Well. Some air.
break|k|tired Two minutes with nobody asking me for anything.
break|k|think I should really switch to gum.
break|p|happy Hi. No, I can talk. For about a minute.
break|p|laugh She said WHAT? No. No! Start again.
break|p|sweet Did you eat? Put your grandmother on.
break|p|worried What do you mean, the fish is on the floor?
break|p|tired Yes, I will get milk. I am surrounded by milk.
break|m|happy Still warm. That never happens.
break|m|think Cup number four. Who is counting?
break|m|tired Nobody talk to me until I can see the bottom of this.
break|m|sweet Quiet back here. I like it.`;
const parse = (l, id) => ({ id, ties: [], when: 'any', lines: l.split('~').map(t => { const [w, face, ...say] = t.split(' '); return { who: 'abc'.indexOf(w), face, say: say.join(' ') }; }) });
const BY = {}; LINES.split('\n').forEach((l, k) => { const [type, who, ...rest] = l.split('|'), t = rest.join('|'); ((BY[type] ||= {})[who] ||= []).push(/^[1wlkpm]$/.test(who) ? parse('a ' + t, 'p' + k) : parse(t, 'p' + k)); });
// something this kind of place would hear. who: as above. used: what was already said today
function line(type, who, r, used) { const L = (BY[type] || BY.restaurant)?.[who] || [], M = L.filter(x => !used.has(x.id)); if (!M.length) return null; const x = M[Math.floor(r() * M.length)]; used.add(x.id); return x; }
globalThis.CHATTER = { BY, line, BREAK: { lunch: 'l', smoke: 'k', phone: 'p', coffee: 'm' } };
})();
