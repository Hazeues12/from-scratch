// What people say: to each other while they wait and eat, to themselves, to the crew, and to you across the counter.
(() => {
const P = PEOPLE;
// ---------- people who came in together ----------
// ties | when | lines. Each line: who (a, b or c), the face they make, then the words.
// when: any, wait (still standing), eat (at a table), love (very good food), bad (poor food), or a kind of weather
const TOGETHER = `regs|wait|a happy You are late.~b laugh You are early. You are always early.~a proud Somebody has to hold the table.
regs|wait|b sweet I walked past your bus stop and waited.~a shy You did not have to do that.~b happy I know.
regs|wait|a think Same as last time?~b think What did I have last time?~a laugh Half of mine.
regs|eat|b think Do you remember what you first said to me?~a shy “Are you using that salt.”~b laugh Very smooth.
regs|eat|a sweet I used to eat here with a book.~b think Do you miss the book?~a happy I never found out how it ended. I do not mind.
regs|eat|b happy I told my mother about you.~a nervous What did you say?~b proud That you finish your vegetables.
regs|eat|a tired Long day.~b sweet Do you want to talk about it, or do you want my potatoes?~a happy Potatoes. Then talk.
regs|love|a love Every time. Every single time.~b laugh You said that on Tuesday.~a proud I was right on Tuesday.
regs|bad|a sad It is not like last week.~b think Everybody has an off night.~a sweet We will give them another one.
regs|eat|b think Four seats down. That is where I used to sit.~a laugh And you never once looked up.~b shy I looked up.
sweet|wait|a shy Hi.~b inlove Hi.~a laugh We said that outside.
sweet|wait|b sweet Same table?~a love Same table.
sweet|eat|a inlove I told you I only came for the soup.~b laugh There was no soup that night.~a shy I know.
sweet|eat|b think If we have a kitchen some day, what color is it?~a think This color.~b love I was hoping you would say that.
sweet|eat|a happy You have sauce on your chin.~b shy Get it for me?~a inlove In a minute. I like it there.
sweet|eat|b nervous Your sister wants to meet me.~a laugh My sister wants to meet whoever makes me hum.~b shy You hum?
sweet|love|a love This is the one. This is what I had the night we met.~b sweet You gave me the last bite.~a proud Biggest thing I ever did.
date|wait|a nervous So. Your photo. Was that a boat?~b laugh It was a bathtub. I cropped it.~a laugh Honestly, that is better.
date|wait|a shy You look nice.~b shy You look nice too.~a nervous Great. Good. We both look nice.
date|eat|a think What is the worst job you ever had?~b laugh I was a mall rabbit. For one spring.~a inlove I need every detail.
date|eat|b think Do you want kids? Sorry. That was fast.~a laugh I want dessert. Ask me again after.~b happy Deal.
date|eat|a nervous I have something in my teeth, don’t I.~b shy Since the first bite.~a laugh And you still stayed.
date|love|a love Oh. Oh, wow.~b love I know. Do not talk. Just eat.~a inlove Best date I have ever been told to be quiet on.
date|bad|a worried This is my fault. I picked the place.~b sweet I am having a good time anyway.~a shy Really?~b laugh The food is terrible. You are fine.
date|rain|a happy You can share my umbrella after.~b shy It is a very small umbrella.~a inlove I know.
newly|any|a happy Say it again.~b laugh My husband. My HUSBAND.~a love Still sounds made up.
newly|wait|b excited We should write thank-you cards tonight.~a bored We should eat.~b sweet We should eat.
newly|eat|a think Your mother gave us four toasters.~b laugh She believes in us.~a laugh She believes in toast.
newly|eat|b nervous Do we need life insurance?~a worried I was going to ask if we need a couch.~b happy Couch first.
newly|love|a love Can we have this every year? On the day?~b inlove Every year. Even when we are ninety.
long|any|a happy You are in my light.~b laugh I have been in your light for forty years.~a sweet Move a little to the left, then stay.
long|wait|b grumpy You said we were going to the other place.~a think I said that in 1988.~b laugh I have been patient.
long|eat|a sweet Here. You like the crispy bit.~b sweet You like the crispy bit.~a inlove I like it when you have it.
long|eat|b think Did you lock the door?~a happy You ask that every time.~b worried And did you?~a think ...Eat faster.
long|love|a love Tastes like the place by the station.~b sad They tore that down.~a sweet I know. But we had it.
long|bad|b grumpy My shoe has more salt.~a laugh You have eaten your shoe?~b grumpy The army, dear.
long|snow|a happy Remember the year the car froze shut?~b laugh You climbed in through the trunk.~a proud In a suit.
pair|any|a tired How was your mother?~b tired She rearranged our kitchen by color.~a laugh I wondered where the forks went.~b bored Silver. Under G, for gray.
pair|wait|a think I will just have a bite of yours.~b grumpy Order your own.~a sweet Just one bite.~b laugh It is never one bite.
pair|eat|b worried I got the numbers back. On the house.~a nervous And?~b happy We can do it. Barely. But we can.~a cry Oh. Oh, come here.
pair|eat|a think Whose turn is it to get up with the baby?~b tired Mine.~a sweet I will do it. Eat.~b inlove I married so well.
pair|eat|a grumpy You liked her photo.~b laugh It was a photo of a sandwich.~a think ...Was it a good sandwich?
pair|love|b love We are never cooking again.~a laugh You cooked once.~b proud And I am retiring undefeated.
pair|bad|a worried Should we say something?~b think You say something.~a shy I will write a very firm note, and not leave it.
friends|any|a excited You will not believe who texted me.~b worried No.~a laugh Yes.~b grumpy Block. Block. Give me the phone.
friends|wait|a laugh Remember when you cut your own bangs?~b sad We agreed never to speak of the bangs.~a laugh There are photos.
friends|wait|b think What are you getting?~a think What are you getting?~b bored We do this every time.~a happy And every time it works.
friends|eat|a sad I think I am going to quit.~b sweet Then quit.~a nervous Just like that?~b proud Just like that. I will help you pack your plant.
friends|eat|b think Do you ever miss it? Back home?~a sad Only at dinner time.~b sweet So, now.~a sweet Not right now, no.
friends|eat|a proud I ran for a bus today and caught it.~b excited Look at you!~a tired I am still recovering.
friends|eat|b happy You have been smiling at your phone all night.~a shy No I have not.~b laugh What is their name?~a inlove ...It is a nice name.
friends|love|a love I am ordering a second one.~b laugh You have not finished that one.~a proud I plan ahead.
friends|bad|a yuck Swap with me.~b think Why?~a nervous No reason.~b grumpy I saw your face.
friends|heat|b tired I have stopped being a person. I am a puddle.~a laugh A puddle with a menu.
roomies|any|a grumpy Somebody ate my leftovers.~b nervous Terrible. Who would do that.~a grumpy There is sauce on your sleeve.~b shy ...It was very good.
roomies|wait|b think How much do we have, together?~a think Counting the jar?~b happy Always count the jar.
roomies|eat|a excited I named the mouse.~b worried We have a MOUSE?~a sweet We have a Gerald.
roomies|eat|b tired Whose turn is it to do dishes?~a laugh That is why we are here.
roomies|love|a love If we skip the internet, we could eat here all month.~b think ...How badly do we need the internet?
club|any|a think Did anybody finish the book?~b shy I read the back.~c proud I read the front AND the back.
club|eat|b grumpy The butler did it.~a think There is no butler.~c laugh Then what have you been reading?
club|eat|a sad I cried at chapter nine.~c think It is a cookbook.~a cry The onions one.
club|love|c love Next month we read this menu.~a happy Seconded.~b laugh Finally, one I will finish.
family,mixed,single|any|b excited Are we there yet?~a tired We are standing in it.~b happy Can I have dessert first?~a think Ask me when you are thirty.
family,mixed,single|wait|b bored I am SO hungry.~a think You had a whole banana.~b grumpy That was a DIFFERENT hungry.
family,mixed,single|wait|c happy I spy something red.~b think Is it the wall?~c laugh It is always the wall.
family,mixed,single|eat|b think Why is it called a hamburger if there is no ham?~a think Hamburg. It is a city.~b excited There is a city made of BURGERS?
family,mixed,single|eat|b happy I am going to be a chef.~a sweet Last week it was a dinosaur.~b proud A dinosaur chef.
family,mixed,single|eat|a happy Two more bites.~b grumpy One.~a think Two.~b think One and a big one.~a laugh Fine.
family,mixed,single|eat|c laugh You have rice on your nose.~b laugh YOU have rice on your nose.~a tired Everyone has rice on their nose.
family,mixed,single|love|b love This is better than yours!~a laugh I will allow it.
family,mixed,single|bad|b yuck I do not like it.~a worried Nobody does, love. Say thank you anyway.
family,mixed|eat|a happy How was school?~c bored Fine.~a think What did you do?~c bored Stuff.~b excited They got DETENTION.
mixed|eat|a sweet When I was your age we had one bowl.~c think Each?~a laugh For the street.
mixed|eat|c happy Tell the goat one again.~a laugh The goat was on the roof...~b tired Not at the table.~a laugh ...wearing my hat.
grand|any|a happy Your mother does not need to know.~b excited About the ice cream?~a laugh What ice cream?~b laugh WHAT ICE CREAM!
grand|eat|b think Were you ever little?~a laugh I was so little they lost me in a coat.~b happy For how long?~a sweet Until spring.
grand|eat|b think Do you miss Grandpa?~a sad Every day, around now.~b sweet You can have my crispy bit.~a cry Oh, my heart. Thank you.
grand|love|b love Can you make this?~a proud I taught them how to make this.~b think Did you really?~a laugh No.
baby|any|b excited Dog!~a tired That is a chair.~b happy DOG.~a sweet It is a very good dog.
baby|eat|a happy Open wide. Here comes the train.~b think Trains do not go in mouths.~a tired ...You are getting too old for this.
crew|wait|a tired I am going to feel that wall tomorrow.~b tired I feel it now.~c laugh You leaned on it all day!
crew|eat|b laugh He measured it twice and cut it wrong three times.~a grumpy The tape was upside down.~c laugh How does a tape go upside down?
crew|eat|a proud See that building? Fourth floor. My windows.~b happy My stairs.~c laugh My coffee stain.
crew|eat|b worried You hear they are cutting Fridays?~a grumpy They say that every spring.~b worried They wrote it down this time.
crew|love|a love I am telling everybody on the site.~b worried Do not. There will be a line.
crew|heat|c tired It was a hundred and four up there.~a tired I saw a pigeon walking.
band|wait|a nervous Did you bring the cable?~b nervous You said you had the cable.~a worried ...~c laugh I have the cable. I always have the cable.
band|eat|b think We need a new name.~a excited The Forks.~c bored There are already four bands called The Forks.
band|eat|a excited Eleven people came last night!~b think Two of them worked there.~c happy Nine! Nine is still a record.
band|love|c love I am writing a song about this.~a laugh You wrote a song about soup.~c proud And it is our best one.
team|wait|b tired My legs are not mine.~a proud You were great out there.~b shy I fell over.~a laugh You fell over FAST.
team|eat|c excited Did you see my shot?~b laugh The parking lot saw your shot.
team|eat|a happy Win or lose, we eat. That is the rule.~c think What if we tie?~a laugh Then dessert.
sibs|any|a happy You look like Dad in that.~b grumpy Take it back.~a laugh You folded your napkin like Dad.~b worried Oh no.
sibs|eat|b sad We should clear out the house.~a sad I know.~c sad Not the kitchen. Not yet.~a sweet Not the kitchen.
sibs|eat|a laugh Mom liked me best.~b laugh Mom told me she told you that.~c proud She told ME to tell you both that.
sibs|love|c love This is hers. This is exactly hers.~b cry Do not. I will cry in the bowl.~a sweet Cry in the bowl. It needs salt.
trip|any|a excited We have to see the big thing.~b tired We saw the big thing.~a think Then what was the small thing?
trip|wait|b worried Is it two dollars or twenty dollars to tip?~a think It is a percent.~b nervous Of WHAT?
trip|eat|a happy Take a picture of it.~b think I took a picture of it.~a laugh Take a picture of me with it.
trip|love|b love Forget the museum. We are coming back here.~a excited Tomorrow?~b happy Breakfast.
trip|rain|a tired The brochure was sunny.~b laugh The brochure was a drawing.
friends,roomies,pair,crew,trip|eat|a think If you could only have one sauce, forever?~b think Hot or cold?~a grumpy Do not make this complicated.~b happy ...Gravy.
friends,pair,long,sibs|eat|a happy Do you want to try mine?~b happy Do you want to try mine?~a love Oh, yours is better.~b laugh Too late.
friends,pair,club,sibs|any|a worried You seem quiet.~b tired Long week.~a sweet Do you want to talk, or do you want to eat?~b sweet Eat. Then talk.
friends,roomies,crew,band|rain|a tired I have one dry sock.~b think Left or right?~a grumpy Does it matter?~b laugh It does to the sock.
pair,friends,family,newly|snow|a happy It is really coming down.~b happy Then we will have to stay. And order more.`.split('\n').map((l, id) => parse(l, id));
function parse(l, id) { const [ties, when, text] = l.split('|'); return { id, ties: ties.split(','), when, lines: text.split('~').map(x => { const [who, face, ...w] = x.split(' '); return { who: 'abc'.indexOf(who), face, say: w.join(' ') }; }) }; }

// people at tables near each other who have never met
const STRANGERS = `eat|a think Excuse me. What is that you are having?~b happy I pointed at it. I have no idea.~a laugh I will point at it too.
eat|a happy Is this seat taken?~b sweet It is now.
eat|b think Have we met?~a think I drive the nine.~b excited You waited for me! In the rain!~a shy It was only ten seconds.
eat|a happy Do you live around here?~b happy Upstairs from the laundry.~a laugh So your whole home smells clean.~b tired My whole home shakes.
eat|a think Is that book any good?~b think The first half. I am scared of the second half.
eat|a sad You remind me of my brother.~b sweet Is that good?~a sweet Tonight, it is very good.
eat|b excited I love your coat.~a proud Two dollars. TWO.~b laugh I am coming shopping with you.
love|a love Are you tasting this?~b love I am trying not to make a sound.
love|a happy I come here every week.~b happy First time.~a laugh See you next week, then.
bad|a worried Is yours also...~b worried Mine is also.~a shy I thought it was me.
eat|a think How do you say thank you, where you are from?~b happy I will teach you, if you teach me how to park here.
eat|a nervous I am new in town.~b sweet So was I. Eleven years ago.~a think When does it stop feeling new?~b happy When somebody waves. Hi.`.split('\n').map((l, id) => parse('x|' + l, 'x' + id));

// the people who work for you, talking over the noise
const CREWTALK = `a happy Behind you.~b happy Hot pan.~a laugh Behind the hot pan.
a tired Who put the ladle in the ladle place?~b proud Me.~a think It has never been there before. Leave it.
a think Taste this.~b think More lemon.~a proud I KNEW it.
b happy How is your boy?~a proud Walking. Into everything.~b laugh Mine is thirty, and still does.
a grumpy Somebody moved my towel.~b nervous Your towel?~a grumpy THE towel.
b worried We are low on onions.~a worried How low?~b sad One. And it is looking at me.
a laugh I dreamed about the ticket machine again.~b tired Did it win?~a tired It always wins.
a sweet You did good on that rush.~b shy I dropped a pan.~a laugh You dropped it very calmly.
b think Where did you learn to cut like that?~a sad My aunt. She did not talk much. She chopped.
a excited I am saving for a trip home.~b sweet How long since you went?~a think Long enough that my nephew has a beard.
b tired My feet have their own feet.~a sweet Sit. I have got your station.~b happy Two minutes.~a happy Take four.
a think If you had your own place, what would you serve?~b inlove Breakfast. All night.~a happy I would work there.
b laugh The dish pile waved at me.~a laugh Wave back. Then wash it.
a happy Everybody is eating.~b proud Listen. Nobody is talking. That is the good quiet.
b nervous Is the boss watching?~a think The boss is always watching.~b shy Hi, boss.
a sad It is my mother’s day today. She taught me this one.~b sweet Then we make it right today.
a happy What are you listening to?~b shy A show about whales.~a excited Turn it up.
b grumpy It is a SPOON rest, not a spoon GRAVE.~a laugh I will hold a service.`.split('\n').map((l, id) => parse('x|any|' + l, 'c' + id));

// alone at a table, out loud by accident
const MUTTER = { any: ['think Did I leave the iron on?', 'happy No calls. No emails. Just this.', 'think Eleven letters. Ends in “ing.”', 'laugh Ha. Oh, that is a good one.', 'tired Just five quiet minutes.', 'happy I like it here.', 'bored Refresh. Refresh. Refresh.', 'think I should call my sister.', 'worried What day is it? Oh no.', 'sweet Nice window.'], love: ['love Mmm. Okay. Okay!', 'love Who made this?', 'cry I am fine. It is just very good.', 'happy I am telling nobody about this place.', 'love Slow down. Make it last.'], bad: ['sad Oh.', 'think Maybe with salt.', 'worried I have eaten worse. Once.', 'yuck Is it meant to do that?'], rain: ['tired Even my pockets are wet.', 'happy Good night to be indoors.'], snow: ['happy My fingers are coming back.', 'think I should have worn the other boots.'], heat: ['tired I am going to sit right under that fan.', 'happy Shade. Sweet shade.'], tired: ['tired If I close my eyes, I will sleep here.'], sad: ['sad He would have loved this.'], inlove: ['inlove Tuesday. I will see them on Tuesday.'], worried: ['worried Ring. Come on. Ring.'], proud: ['proud I did it. I really did it.'], nervous: ['nervous Hello. Hi. Hello there. No. Hi.'] };

// things you only hear in one city. city | when | lines, the same way as above
const LOCAL = {}; `newyork|any|a grumpy The express is running local again.~b laugh So it is a very ambitious local.~a tired I read a whole book.
newyork|any|b think Where do you get your coffee?~a proud The bodega. The cat knows my order.~b sweet The cat runs that place.
newyork|eat|a happy My cousin eats pizza with a fork.~b worried In public?~a sad On the sidewalk. People saw.
philadelphia|any|a think Pass me that jawn.~b laugh Which jawn?~a grumpy The jawn next to the other jawn.
philadelphia|any|b tired I sat on the Schuylkill for an hour.~a think The river or the road?~b laugh The river moves.
philadelphia|eat|a happy Water ice after this?~b excited Always. Cherry.~a sweet You get lemon and then you eat my cherry.
boston|any|a think How do I get out of a rotary?~b laugh You do not get out. You get a job there.~a worried I went around four times.
boston|any|a excited Another moving truck hit the bridge.~b laugh There is a sign. There are so many signs.~a think It happens every September.
boston|eat|b happy Candlepin after this?~a laugh Little ball, skinny pins, no mercy.~b proud I got a ninety once. I have the paper.
pittsburgh|any|a think Are yinz coming over Sunday?~b happy If you redd up first.~a shy It is mostly redd up.
pittsburgh|any|b think How many bridges did you cross today?~a think Five. No, six.~b laugh And you only went to the store.
pittsburgh|eat|a love They put the fries on the salad.~b proud Where else would they go?~a laugh I have been away too long.
atlanta|any|a tired I said I would meet you on Peachtree.~b laugh Street, Road, Circle or Way?~a grumpy I was at all of them.
atlanta|snow|a worried It is snowing. I bought milk and bread.~b think How much is out there?~a proud Nearly an inch.
atlanta|any|b think Inside the Perimeter or outside?~a proud Inside.~b laugh By how much?~a shy One exit.
neworleans|eat|a excited I got the baby in the king cake.~b laugh Then you buy the next one.~a nervous I may have swallowed the baby.
neworleans|any|a happy A second line came right down my street.~b think Whose wedding?~a laugh No idea. I danced four blocks.
neworleans|rain|b worried Is your car on the neutral ground?~a proud Since noon. I saw that sky.~b sweet This is why I love you.
memphis|eat|a think Dry or wet?~b proud Dry. It does not need a coat.~a laugh I like the coat.
memphis|any|a happy We went to see the ducks walk to the fountain.~b laugh On the red carpet?~a sweet They have better manners than my brother.
memphis|any|b think What time does the music start?~a laugh Somewhere in this town, it already did.
miami|any|a worried It got down to forty. Watch for iguanas.~b laugh Under the car?~a nervous Out of the TREES.
miami|any|b tired Cafecito at the window?~a think It is eight at night.~b happy That is not a no.
miami|any|a grumpy There is a peacock on my car again.~b laugh Does he pay you?~a think He screams. Is that the same?
chicago|eat|a nervous I put ketchup on a hot dog.~b sad I am going to pretend I did not hear that.~a shy I was eight.~b think Still.
chicago|any|a happy They cut it in squares here.~b proud So everybody gets a corner.~a think There are only four corners.~b laugh So be quick.
chicago|snow|a proud I shoveled for two hours. Then I put out a chair.~b think Did it hold?~a sweet Two chairs and an ironing board. It held.
detroit|any|a think Which way is Canada from here?~b proud South.~a laugh That still sounds wrong.
detroit|eat|b happy You know why the pizza is square?~a think Tell me.~b proud The first pans were for car parts.
detroit|any|a think Two coney places, side by side. Which one is ours?~b proud My father said the left. So the left.
kansascity|eat|a love Burnt ends. The best part.~b laugh They used to give them away.~a sad I was born too late.
kansascity|any|a think Do you live on the Kansas side?~b happy I sleep in one state and park in the other.~a laugh Which one gets the parking ticket?
kansascity|any|b happy I counted fountains on the way over.~a think How many?~b proud Eleven. I was not even trying.
minneapolis|any|a happy Well. We should get going.~b sweet We said that an hour ago.~a think One more for the road, then.
minneapolis|eat|b shy There is one piece left.~a nervous Oh, no, you have it.~b nervous No, no. Half?~a laugh Half of the half.
minneapolis|snow|a happy Three degrees. Not bad.~b happy You could almost open the coat.~a proud I did, on the way in.
houston|any|a think How far is it?~b happy Forty minutes.~a laugh Without traffic?~b laugh Oh, honey.
houston|any|b excited We watched the bats come out from under the bridge.~a worried On purpose?~b happy At sunset. There are thousands and thousands of them.
houston|heat|a tired I walked four blocks underground so I would not have to be outside.~b happy The tunnels?~a love They are so cold down there.
sanantonio|eat|a love The puffy ones. That is home.~b think You cried last time.~a cry I was happy. It was a very good taco.
sanantonio|any|b laugh I still have confetti in my hair.~a think From Fiesta? That was weeks ago.~b sweet A lady my grandmother’s age got me with an egg.
sanantonio|any|a think Tacos for breakfast, tacos for lunch.~b worried And now?~a proud Now I am having dinner. It is different.
phoenix|any|a think What time is it where your sister lives?~b think Depends on the month. She changes her clocks.~a proud We never do.
phoenix|heat|a tired My seat belt burned me.~b sweet You did not put the towel on it?~a sad I forgot the towel.
phoenix|any|b happy The cactus out back is growing an arm.~a excited At last! How old is it?~b proud Older than both of us put together.
denver|any|a grumpy My pasta took forever.~b think Water boils cooler up here. You have to wait.~a laugh Nine years, and nobody told me.
denver|any|b happy Snow this morning. I wore shorts to lunch.~a laugh So, a normal day.
denver|any|a tired I was out of breath on the stairs.~b sweet You are a mile up. Drink water.~a laugh Everybody here says that. Everybody.
losangeles|any|a think Did you take the 405?~b tired I am still on it, in my heart.~a sweet Sit. Breathe. You made it.
losangeles|any|b grumpy It is gray. It is June.~a happy It will burn off by two.~b laugh You have said that every day since May.
losangeles|eat|a think The best taco in town is from a truck.~b excited Which truck?~a nervous I cannot tell you. There is already a line.
oakland|any|a happy We walked all the way around the lake.~b think And the geese?~a worried The geese walked us.
oakland|any|b sweet I like it when the lights come on around the lake.~a love Like somebody put a necklace on it.~b laugh You read that somewhere.
oakland|any|a think My kid thinks the cranes at the port are giant horses.~b sweet Do not ever tell them.~a proud I salute the horses every morning.
portland|rain|a think You brought an umbrella?~b shy I am from out of town.~a laugh We could tell.
portland|eat|b happy Lunch was four carts in one parking lot.~a think Which four?~b excited All of them. I had no plan.
portland|any|a happy The streets go in alphabetical order over there.~b laugh So you cannot get lost.~a shy I got lost at Q.
seattle|any|a excited Did you see? The mountain is out!~b happy I pulled over. Everybody pulled over.~a love Look at it. Just sitting there.
seattle|rain|b think Is it raining?~a think It is not NOT raining.~b laugh So, no umbrella.
seattle|any|a tired I missed the ferry by one car.~b worried ONE car?~a sad He waved.
newyork|any|a proud I found an apartment with a window.~b think What does it look at?~a laugh Another window. We wave.
newyork|rain|a grumpy I bought an umbrella outside the station.~b laugh How long did it last?~a sad One corner.
newyork|eat|b happy Do we have time for dessert?~a think The last train is at one.~b proud There is always another train.
philadelphia|eat|a think Wit or witout?~b proud Wit. Always wit.~a happy I taught my kid to order before I taught them to read.
philadelphia|any|b happy The whole block was out on their stoops tonight.~a sweet Somebody had a hose. Somebody had a radio.~b love That is summer.
philadelphia|snow|a proud I saved my spot with a kitchen chair.~b worried The good chair?~a laugh It had to look serious.
boston|snow|b tired That is the third storm this month.~a proud I have a shovel for the car and one for the stairs.~b laugh Fancy.
boston|any|a happy Down the Cape this weekend?~b tired If the bridge lets us.~a laugh So, by Sunday.
boston|eat|a think Is it a sub or a grinder?~b proud It is lunch. Eat it.
pittsburgh|eat|a happy My wedding had a cookie table.~b think How many kinds?~a proud Forty-one. My aunts do not play.
pittsburgh|any|a laugh Left here, then left where the bakery used to be.~b think When did it close?~a shy Before I was born.
pittsburgh|rain|b sweet The rivers are up.~a think All three?~b laugh They do everything together.
atlanta|eat|b happy Lemon pepper, extra wet.~a love You speak my language.~b laugh I speak napkins.
atlanta|heat|a tired It is ninety-five and the air is soup.~b happy Sweet tea?~a love A bucket of it.
atlanta|any|a sad We sat at the airport for five hours.~b think Where were you going?~a laugh Savannah. We could have walked.
neworleans|any|b happy I caught beads in October.~a think Is there a parade in October?~b laugh There is a parade on Tuesday.
neworleans|heat|a tired Even the ferns are sweating.~b happy Snoball?~a excited With condensed milk. Do not tell my doctor.
neworleans|eat|a think Dark roux or light?~b proud Dark. As long as you can stand to stir.~a sweet My arm remembers.
memphis|any|a happy The river looked pink tonight.~b sweet Did you stop?~a love I pulled over. So did everybody.
memphis|heat|b tired The seats in my truck are vinyl.~a worried Oh no.~b sad I left some of me there.
memphis|eat|b laugh You put slaw ON the sandwich.~a proud Where do you put it?~b shy ...On the sandwich.
miami|rain|a think It is raining on that side of the street.~b laugh And not on this one.~a happy So we cross.
miami|eat|b happy My uncle has a mango tree.~a excited How many mangoes?~b tired All of them. Please take some.
miami|any|a proud I won at dominoes in the park.~b worried Against the old men?~a shy They let me. They told me they let me.
chicago|any|b think Is it colder by the lake?~a laugh It is always cooler by the lake.~b tired You say that like it is news.
chicago|eat|a happy Dipped, hot, with everything.~b worried In that shirt?~a proud You lean. You stand and you LEAN.
chicago|heat|a love First warm day. Everybody was outside.~b laugh It was fifty-one.~a proud I wore sandals.
detroit|any|b happy We went to the market on Saturday.~a think What did you get?~b laugh Tulips, a ham and a sunburn.
detroit|snow|a tired The plow missed our street.~b proud So the whole street came out.~a sweet We had it done by noon.
detroit|eat|a think What do you drink when you are sick?~b proud Ginger ale. Warm.~a love My grandmother stirred the bubbles out.
kansascity|eat|b think Sauce on the side?~a proud Sauce is a conversation.~b laugh Then talk to it.
kansascity|heat|a worried The sky went green on the way over.~b think Did the siren go?~a tired My neighbor went out to look. They always go out to look.
kansascity|any|a love The jazz was still going at three in the morning.~b think And you?~a proud Also still going.
minneapolis|any|b happy We are going up to the lake.~a think Which lake?~b laugh THE lake.
minneapolis|heat|a tired The mosquitoes carried off my hat.~b worried The whole hat?~a laugh They worked together. It was very polite.
minneapolis|eat|a love It has tater tots on top.~b proud Then it is a hotdish.~a happy Then it is dinner.
houston|eat|b happy Kolaches for the drive?~a think It is a two-hour drive.~b proud So, six each.
houston|rain|a worried Is your street under water?~b tired Just the low part.~a think Which part is that?~b laugh The street.
houston|any|a proud I heard five languages in one elevator.~b happy What were they saying?~a laugh “Is this one going up?”
sanantonio|heat|a tired I floated the river all day.~b happy That does not sound tiring.~a laugh I had to hold the snacks.
sanantonio|eat|b love My tía makes tamales in December.~a think How many?~b proud Forty dozen. Everybody gets a job.
sanantonio|any|a sweet They still play the old songs on Sundays.~b love My parents dance to all of them.~a shy Mine only dance to one.
phoenix|any|a worried Shake your shoes out before you put them on.~b think Why?~a nervous Just shake them.
phoenix|rain|b excited It rained! You can smell it!~a love That is the creosote.~b happy I stood in the driveway like a plant.
phoenix|eat|a happy We ate dinner outside. In January.~b proud I sent my brother a picture.~a laugh Is he still in the snow?~b proud He is not speaking to me.
denver|snow|a excited Eleven inches at the pass.~b think Are you working tomorrow?~a laugh I feel a cough coming.
denver|eat|b happy Green chile on that?~a proud On everything.~b think On pie?~a think ...Apple pie. Yes.
denver|heat|a worried It was seventy at lunch.~b think And now?~a laugh Now it is hailing on my tomatoes.
losangeles|any|b proud It is only nine miles.~a think So, an hour.~b laugh You have been here a while.
losangeles|eat|a excited I saw somebody famous at the fruit stand.~b think Who?~a nervous I do not know. But everybody was being so calm.
losangeles|rain|a worried Water is falling out of the sky.~b nervous Do we drive in this?~a tired Nobody knows how.
oakland|eat|b happy First Friday. I ate on five corners.~a think What was the best one?~b love The lady with the lumpia. No question.
oakland|any|a tired The fog stopped halfway across the bridge.~b proud It knows which side is warm.
oakland|heat|b happy I saw a goat eating the hill.~a think One goat?~b laugh Four hundred. It is their job.
portland|any|a think I rode over four bridges today.~b happy On purpose?~a shy The first one was.
portland|snow|a worried There is an inch out there.~b nervous Is the bus running?~a sad I left my car on the hill. We all did.
portland|heat|b excited The berries are in.~a love The dark ones?~b proud I ate a pint walking here. Look at my hands.
seattle|eat|a proud They threw a fish over my head at the market.~b think Did you catch it?~a laugh I did not even catch my hat.
seattle|heat|b excited Sun until nine tonight!~a love I have forgiven the whole winter.~b laugh You do this every July.
seattle|snow|a nervous It is snowing on the hills.~b worried Which hills?~a tired It is Seattle. All of it is hills.`.split('\n').forEach((l, id) => { const k = l.indexOf('|'), c = l.slice(0, k); (LOCAL[c] ||= []).push(parse('x|' + l.slice(k + 1), 'l' + id)); });

// Something for these people to say now. who: how many there are. c: { when: wait or eat, food: love, good, meh or bad, weather }. used: a Set of what was already said tonight
function fits(x, n, c) { return x.lines.every(l => l.who < n) && (x.when === 'any' || x.when === c.when || x.when === c.food || x.when === c.weather || x.when === 'bad' && c.food === 'meh'); }
function choose(L, c, r, used) { let M = L.filter(x => !used.has(x.id)); if (!M.length) M = L; const hot = M.filter(x => x.when === c.food || x.when === c.weather || x.when === 'bad'), from = hot.length && r() < .5 ? hot : M; const x = from[Math.floor(r() * from.length)]; if (x) used.add(x.id); return x || null; }
const together = (tie, n, c, r, used) => { const of = t => TOGETHER.filter(x => x.ties.includes(t) && fits(x, n, c)), L = of(tie); return choose(L.length ? L : of(P.FAMILY.has(tie) ? 'sibs' : 'friends'), c, r, used); };
const local = (city, n, c, r, used) => { const L = (LOCAL[city] || []).filter(x => fits(x, n, c) && !used.has(x.id)); return L.length ? choose(L, c, r, used) : null; }, strangers = (c, r, used) => choose(STRANGERS.filter(x => fits(x, 2, c)), c, r, used), staff = (r, used) => choose(CREWTALK, {}, r, used);
function mutter(me, c, r) { const L = [...MUTTER.any, ...(MUTTER[c.food === 'meh' ? 'bad' : c.food] || []), ...(MUTTER[c.food] ? MUTTER[c.food] : []), ...(MUTTER[c.weather] || []), ...(me && c.when !== 'gone' ? MUTTER[me.day.feel] || [] : [])], [face, ...w] = L[Math.floor(r() * L.length)].split(' '); return { id: 'm', lines: [{ who: 0, face, say: w.join(' ') }] }; }
// what the hands do with a face like that
const HANDS = { laugh: 'laugh', sad: 'slump', cry: 'wipe', tired: 'yawn', worried: 'fidget', nervous: 'fidget', shy: 'fidget', grumpy: 'arms', think: 'think', excited: 'bounce', proud: 'point', inlove: 'heart', love: 'heart', bored: 'shrug', yuck: 'no', sweet: 'talk', happy: 'talk' }, SEATED = { bounce: 'clap', slump: 'talk' };
const secsFor = say => 1.5 + say.length * .042;

// ---------- across the counter ----------
const SAY = {
  kind: ['That is a lot to carry. I am glad you came in.', 'I am sorry. Sit wherever you like tonight.', 'You do not have to be all right in here.'],
  joke: ['Well, nothing in this kitchen has exploded yet. Yet.', 'I can fix that with butter. I fix everything with butter.', 'You should see what I did to a potato this morning.'],
  ask: ['Tell me more. I have got a minute while this heats up.', 'What happened next?', 'How did that feel?'],
  quiet: ['Say no more. I will bring you something good.', 'Take your time. Nobody is rushing you here.', 'I have got you. Just sit.'],
  cheer: ['That is wonderful! Really, that is wonderful!', 'Look at you! We should ring a bell.', 'That deserves the good plate.'] };
const FINE = { up: ['cheer', 'joke', 'ask'], low: ['kind', 'quiet', 'ask'] }, lowOf = f => P.LOW.has(f);
const BACK = { up: { good: ['excited I have been wanting to tell somebody all day!', 'laugh Ha! See, this is why I came in.', 'happy You just made it even better.'], fine: ['happy Thank you. Anyway. I am starving.', 'happy That is kind of you to say.'], flat: ['think ...Right. So, about the food.', 'bored Oh. Okay.'] }, low: { good: ['sweet Thank you. I did not know I needed somebody to say that.', 'cry Sorry. Something in my eye. Thank you.', 'sweet I feel a bit lighter already.'], fine: ['sweet Thanks. It helps to say it out loud.', 'happy You are nice. I will remember this place.'], flat: ['sad ...Yeah. I will just order.', 'grumpy It is not really funny. But all right.'] } };
const NEED = { joke: 'laugh Ha! Oh, I needed that. Do not stop.', quiet: 'sweet Thank you. That is exactly what I wanted to hear.', ask: 'happy Nobody ever asks me that. Come here, listen.' };
const spin = (me, L, k = 0) => L[(me.seed + me.day.id * 7 + k) % L.length], split = t => { const [face, ...w] = t.split(' '); return { face, say: w.join(' ') }; };
// what you could say back: the one that suits how they feel, and two others, in no special order
function replies(me) { const best = P.FEEL[me.day.feel][1], rest = Object.keys(SAY).filter(k => k !== best), a = rest[(me.seed + me.day.id) % rest.length], b = rest.filter(k => k !== a)[(me.seed >> 3) % (rest.length - 1)]; return [best, a, b].map((way, k) => [(me.seed * (k + 3)) % 17, { way, say: spin(me, SAY[way], k) }]).sort((x, y) => x[0] - y[0]).map(x => x[1]); }
// how well it lands. good, fine or flat, with what they do and say
function answer(me, way) { const best = P.FEEL[me.day.feel][1], side = lowOf(me.day.feel) ? 'low' : 'up', how = way === best ? 'good' : FINE[side].includes(way) ? 'fine' : 'flat', dish = P.misses(me); return { how, ...split(how === 'good' && NEED[way] && !(side === 'low' && way === 'quiet' && me.seed % 2) ? NEED[way] : spin(me, BACK[side][how])), tell: how === 'good' && dish && me.age > 12 ? `My family is from ${me.from}. Nobody around here makes ${dish}.` : '' }; }
const EFFECT = { good: { wait: 10, tip: 1.2, love: 3 }, fine: { wait: 4, tip: 1.05, love: 1 }, flat: { wait: -4, tip: 1, love: 0 } };
// a hard day and a very good plate
const LIFT = { sad: 'That is the first thing all day that tasted like anything. Thank you.', worried: 'For ten minutes I forgot to worry. Do you know what that is worth?', tired: 'I can feel my own hands again. Bless you.', grumpy: 'Fine. FINE. That was wonderful, and now I have nothing to complain about.', nervous: 'All right. I can do this. I can do anything after that.', shy: 'I think I might come back. By myself. On purpose.', proud: 'Now it is a proper celebration.', excited: 'Best day! Best DAY!', inlove: 'I am bringing them here. This exact table.', happy: 'I did not think today could get better, and you went and did it.', laugh: 'Stop. I cannot laugh and chew.', bored: 'Well. I am not bored now.', think: 'You have answered my question. This. I would cook this.' };
const lift = me => LIFT[me?.day.feel] || '';
const HOME = p => `That tastes like home. ${p.from}, I mean. How did you know?`;

// ---------- the next time you see them ----------
// how it turned out. Matched by how the first story began.
const LATER = `I got the job.|Three weeks in. They gave me a key. A KEY!
I passed my citizenship|I voted. My hand was shaking. I kept the sticker.
I fixed my own sink.|The sink is leaking again. I have named the leak.
My kid read a whole|She reads to me now. I fall asleep first.
I got a B in chemistry|I am tutoring somebody. In chemistry. Me.
I have been sober|Thirty-one years and a bit. Still counting, still hungry.
My granddaughter is graduating|She threw the hat and hit the dean. I have never been prouder.
I paid off my car.|The hole in the floor got bigger. Still my hole.
My sister is flying in|She stayed two weeks. The house is so quiet now. Good quiet, mostly.
My dog got out|We found the shoe’s owner. We are having lunch on Sunday.
I called my boss|They call me “sweetie” now. The whole floor. I have a card.
I do not usually eat out|Look at me. Alone again, and I did not even bring a book.
I have worked eleven days|I took a day off. I slept through all of it. Perfect day.
The baby upstairs|One tooth is in. We all clapped, on every floor.
My landlord wants|He wanted to give me a tomato. From his garden. I had not slept all night.
I am waiting for a call|It was nothing. It was NOTHING. I have never tasted air like that day.
The plant is cutting|They kept me. They did not keep Lou. I do not know what to say to Lou.
My mother is having|She is walking. She is already telling people how to walk.
My scholarship email|I got it. I read it on the bathroom floor. I got it.
They want to close the library|We filled the hall. A hundred and six of us. It stays open Sundays.
We had to say goodbye to our old cat|There is a new one. We were not going to. He was just sitting there.
It would have been my dad|I made his order at home. Got it wrong. He would have laughed.
I moved out today.|I bought a lamp. It is the first thing that is only mine.
I called home, and|They called me this time. They put the phone on the table, next to the bread.
My wife and I used to|I came back. It was easier. I ordered hers this time.
I went to a funeral|His daughter gave me his hat. It fits. Of course it fits.
I did not get in.|I got in somewhere else. It has better trees.
I am going to ask somebody to marry|They said yes! The ring smelled like a sock, and they said YES!
My first day on the job|I said my name wrong. They have called me that ever since. I like it.
My band plays tonight|Somebody sang along. To ours. To OUR song.
My daughter is bringing|He fixed my radio without being asked. She can keep him.
Somebody parked across|It was the new neighbor. They brought a pie. I am still a little angry. It was good pie.
I met someone.|It has been a while now. They snore. It is the best sound.
We have been married a year|Still married. Still early for everything.
Forty-four years|I wrote one back. I put it in the sugar bowl. They have not found it yet.
I bought a plane ticket|I went. She made everything. I came back with nine pounds of it.
We got the keys|We have lights. We miss the candles.`.split('\n').map(l => l.split('|'));
const later = id => { const t = P.DAYS[id]?.say; return t ? LATER.find(x => t.startsWith(x[0]))?.[1] || '' : ''; };
const keyOf = g => g.local ? `${g.area}:${g.local.k}` : '';
// write down what a neighbor told you, so it can come up again. Only the last 60.
function note(s, g, way) { const k = keyOf(g); if (!k || !later(g.me.day.id)) return; const T = s.tales ||= {}; T[k] = { id: g.me.day.id, day: s.day, how: way }; const L = Object.keys(T); if (L.length > 60) delete T[L.sort((a, b) => T[a].day - T[b].day)[0]]; }
function recall(s, g) { const k = keyOf(g), t = k && s.tales?.[k]; if (!t || t.day >= s.day) return null; const text = later(t.id); return text ? { text, was: P.DAYS[t.id].say, how: t.how } : null; }
const fix = s => { const T = s.tales; if (!T || typeof T !== 'object' || Array.isArray(T)) s.tales = {}; else for (const k in T) if (!Number.isInteger(T[k]?.id) || !P.DAYS[T[k].id] || !Number.isFinite(T[k].day)) delete T[k]; };
// what they say across the counter once they have tasted it, in the words of the town. city | loved it ~ loved it ~ did not
const PLATE = {}; `newyork|I am telling two people. That is a lot, for me.~I would cross a bridge for this. In traffic.~I have had worse. I have also had the train.
philadelphia|Yo. YO.~That jawn right there. That is the one.~Nah. You are better than this.
boston|Wicked good. I mean it.~I am going to drive my father here, and he does not leave the house.~I have been stuck in tunnels that went better.
pittsburgh|Yinz have got something here.~I would put this on the cookie table.~My gram would have sent this back. Nicely.
atlanta|Now THAT was worth the connector.~I am bringing my whole pew on Sunday.~Bless your heart.
neworleans|Baby, that one danced.~You put your whole foot in that.~That did not have any second line in it.
memphis|That one had some soul in it.~I am going to need a minute, and another napkin.~It needed more time. Everything good does.
miami|Qué rico. Qué RICO.~I would stay up late for this. Later.~Ay. No.
chicago|That will keep the wind out.~I would shovel a whole block for that.~Even the pigeons would think about it.
detroit|Built right. You can tell.~I would work a double for that.~That one should not have left the line.
kansascity|I would stand in smoke all night for that.~I am going to tell my uncle, and he is going to be upset.~I drove past four good places to get here.
minneapolis|That was not bad at all. That is the nicest thing I say.~Oh, for good. You betcha.~It was different.
houston|Forty minutes each way, and I am coming back tomorrow.~That is bigger than the menu let on. I love it.~I have had better at a gas station. A really good gas station, but still.
sanantonio|Híjole. That is like my grandmother’s kitchen.~I am bringing the cousins. All thirty.~My grandmother asked me how it was. I am going to change the subject.
phoenix|I walked across a parking lot for this. I would do it at noon.~That woke me right up.~The steering wheel was more tender.
denver|That tastes like the top of something.~I would hike back up just to come down to this.~The air is thin up here. So was that.
losangeles|I am crying, and I am not even auditioning.~I would take the 405 for this. Write that down.~It was a choice. You made a choice.
oakland|That is hella good. Do not change a thing.~Kitchen people know. That was right.~You were rushing. We can always tell.
portland|I need to know where every part of that came from.~I would ride up the hill for that. In the rain.~I respect what you were trying.
seattle|The mountain is out, and it is on my plate.~I am warm all the way to my socks.~That had a gray sort of taste.`.split('\n').forEach(l => { const [id, t] = l.split('|'); PLATE[id] = t.split('~'); });
// one guest in three from the neighborhood, when it was very good or not good at all
const plate = (city, sat, seed) => has2(PLATE, city) && seed % 3 === 0 ? sat >= 85 ? PLATE[city][seed % 2] : sat < 45 ? PLATE[city][2] : '' : '', has2 = Object.hasOwn;
globalThis.TALK = { PLATE, plate, LOCAL, local, TOGETHER, STRANGERS, CREWTALK, MUTTER, HANDS, SEATED, SAY, EFFECT, LATER, HOME, secsFor, together, strangers, staff, mutter, replies, answer, lift, later, note, recall, fix };
})();
