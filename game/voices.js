// What guests say, and making sure you do not hear it twice in a week. The save keeps a short list of what was said lately. No drawing here, so Node can test it.
(() => {
const D = globalThis.DATA, KEEP = 160, hash = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h.toString(36); };
const rows = t => Object.fromEntries(t.split('\n').map(l => { const [id, says] = l.split('|'); return [id, says.split('~')]; }));
// what somebody craves, without naming it. The data file has the first three of each.
const CRAVE = rows(`spicy|I have a cold. Chase it out of me.~Last night’s dinner was so polite. I want an argument.~If I do not reach for water, we have both failed.~My grandmother would call this weather for peppers.~Something that fights back a little.~I want my nose to run and my worries with it.
tangy|My mouth is asleep. Ring the bell.~Something that makes me wink by accident.~I have been eating brown food all week. Help.~You know when a lemon surprises you? That.~Something with an edge to it.~Cut through this day for me, would you?
rich|It has been a long one. I want to be hugged from the inside.~Do not tell me how much butter is in it.~I walked all day so that I could eat like this.~I want to loosen something after.~No small dinners tonight.~Something slow and heavy. I have nowhere to be.
sweet|It is somebody’s birthday somewhere.~I ate my vegetables at noon. I have proof.~Skip to the good part of dinner.~I promised the child in me.~Something I would have stolen from a windowsill.~Sugar. I am not going to dress it up.
brothy|I want steam on my glasses.~I have been cold since the bus stop.~Something that makes that little sound when you sip it.~My throat is scratchy, and my mother is far away.~A deep dish, and no talking until I see the bottom.~Something that has been on the stove longer than I have been awake.
smoky|I want to smell like a campfire tomorrow.~Make it look like it has been through something.~My neighbor was cooking outside, and did not invite me.~Flames. I would like flames to have been involved.~A little black around the edges is a compliment.~Cook it like there is no roof over you.
crispy|If it bends, I do not want it.~I want to have to say “sorry, what?” over the noise of it.~Golden. You know the color I mean.~I have had a soft day. I need the opposite.~Something that shatters.~Leave a few crumbs on my shirt.
veggie|I have a rabbit at home, and I could not look at it.~I only eat what stood still its whole life.~The farmers’ market, but hot, and on a dish.~No animals were bothered, I hope.~Surprise me with something green.~I have been like this for nine years. My uncle still asks.
seafood|I dreamed about a boat.~Something that never learned to walk.~I grew up by a harbor. You can guess the rest.~Is anything here from below the tide line?~I want it to taste like a day with salt in my hair.~What did the nets bring in?
noodle|I want to lose a fight with my fork.~Something you could measure in yards.~One long piece, if possible. I am superstitious.~I will need a napkin in my collar.~Give me a tangle to sort out.~Something a child would eat one strand at a time.
meaty|I moved a piano today. It won.~I am going to need my back teeth.~My trainer said protein and then said it again.~No leaves. Leaves are what food eats.~Something with some weight to it. I have been up since four.~I want to feel like I hunted something.
bready|I left my manners and my cutlery at home.~Something I can eat with one hand and wave with the other.~I like dinner that comes with its own handle.~Wrap it, stack it, fold it. I do not mind which.~The part that soaks everything up is my favorite part.~I want to be wearing some of it when I leave.`);
const AVOID = rows(`allium|I can taste a garlic clove from across the street. Spare me.~Nothing that lingers, please. I have a meeting after.
dairy|If it came from an udder, I will be sorry.~No milk, no cheese, no butter, and I am brave about it.
meat|Nothing with a pulse in its past.~Keep the butcher out of it.
sea|Nothing with gills.~If it lived in water, leave it there.
hot|My tongue is a coward. Be kind.~I want to taste it, not survive it.
egg|No eggs, please. They know why.~Anything but the chicken’s side of things.
nut|I carry a pen for nuts, and I would rather not use it.~No nuts, no seeds, not even a little. I mean it.`);
const SALT = { light: ['I have had enough of the sea for one life. Hardly any salt.', 'Barely wave the salt at it.'], heavy: ['Do not be shy with the salt.', 'I salt my salt.'] };
const DISH = ['Could I get the ~?', 'The ~, if it is not too much trouble.', 'Somebody at work will not stop talking about the ~.', 'I read the whole menu twice. The ~.', 'The ~. My friend had it here, and now I have to.', 'I smelled ~ from the door. Is that what that is?', 'Make mine the ~.', 'I came for the ~. I have thought about nothing else.'];
const ANY = ['You choose. I have been choosing things all day.', 'What would you make for your mother?', 'I closed my eyes and pointed, but I pointed at the wall. So, you pick.', 'I will eat anything you would put your name on.', 'What are you in the mood to cook?', 'Bring me the thing people come back for.'];
// what each kind of guest might say before they order. The first one of each lives in town.js.
const OPEN = rows(`student|I have a paper due at midnight, and it is going well, which is why I am here.~I sold a textbook to come here. I hope I did not need it.~Is it weird if I read while I eat?~I found a ten in my winter coat. This is its destiny.
worker|If anyone asks, I am in a meeting.~My chair at work squeaks. Yours does not. I may stay.~I said I was going out for a file. There is no file.~Somebody ate my lunch out of the office fridge. It had my name on it.~I just sent an email to the wrong Karen.~We fixed the printer today. There was a cake.~I have a spreadsheet open in my head. Help me close it.
family|We need a high chair, a booster, and some patience.~He only eats things that are round this week.~Nobody has cried since the corner. We are on a streak.~We told them it was this or soup at home.
couple|We do this on the first Friday, no matter what.~One of us is always late. I am not saying who.~We are trying to remember how to talk about something other than the boiler.~We brought no phones. It has been four minutes.
friends|There were six of us. Some people are cowards.~We have been laughing about the same thing since the bus.~Separate checks. We have learned.~We have known each other since we were eight. It shows.
foodie|Do not mind the camera. It eats first.~I have a list. You are on it. We will see where.~I ate twice already today. This one is for pleasure.~The light in here is good. That helps.
elder|I remember when this was a shoe shop.~The doctor told me to get out more. Here I am, out.~My dog is waiting outside. He can see you.~I have all night, dear. I have had all week.
builder|Do not look at the boots.~We poured a floor today. It is very flat. We are proud of it.~I have dust in places you would not believe.~Somebody dropped a hammer today. Nobody got hurt. We are celebrating.
tourist|We walked here from the map. The map was wrong.~Is this what people here really eat?~We have two days, and we have wasted one of them on a museum shop.~My feet have stopped speaking to me.
athlete|I have a race on Sunday. Feed me like it.~I ran here. I am walking back.~My legs and I are not friends today.~Coach says eat. So I am eating.
night|Good morning. I know. It is for me.~I will see the sun for eleven minutes today. I timed it.~Everyone I know is asleep by now.~I work when it is quiet. I eat when it is not.
critic|Carry on as if I were not here.~I will have a question later. Just one.~I see you changed the sign.~A table with a view of the kitchen, if there is one.
courier|Is it ready? I can see my bike from here.~Number forty-one. Or fourteen. One of those.~The address says “blue door.” Every door is blue.~They want extra napkins. They always want extra napkins.
nurse|Nobody has called my name in ten minutes. Bliss.~I had lunch standing in a cupboard.~A little boy gave me his sticker today. I am wearing it.~Please let it be quiet in here.
teacher|Somebody brought a frog today. It was not show and tell.~I have forty essays in this bag. They can wait.~I caught myself telling a taxi to use its inside voice.~I learned the names of six dinosaurs by force.
musician|My ears are ringing in B flat.~Forty people came. Forty! Last time it was the bar staff.~We are paid in drink tickets, so we would like some food.~The drummer is parking. It will take a while.
artist|That is paint. That is also paint.~I have been looking at the same blue for nine hours.~I sold one today. A small one. But still.~Your walls could use something. I am only saying.
farmer|It is too dry, or it is too wet. Today it is too dry.~I was up before your rooster, if you have one.~City tomatoes. Bless you all.~The truck is outside. There may be a goat in it.
trucker|I have seen four states today, and they all had the same gas station.~I have been talking to the radio. It started it.~I need to sit on something that does not move.~My dinner has come through a window for six days.
cook|I can hear your pans. That one is too hot. Sorry. Sorry.~I will not look at the kitchen. I am looking at the kitchen.~Somebody else is doing the dishes. That is all I want.~My own fridge has mustard in it, and a lemon.
fire|It was toast. It is always toast.~We got a cat down. It went straight back up.~Quiet shift. Do not say that out loud.~If we run, we will pay you tomorrow.
team|There are eleven of them, and they can all smell it.~We scored! Once. But we scored.~Shin guards off the table, please.~Whoever finishes their vegetables is captain.
grand|We are not telling her mother about dessert.~He asks why about everything. Get ready.~I used to bring her father here, when it was something else.~She picked the place. She liked the door.
parent|He is asleep. Whisper the food to me.~I have a shirt with only one stain on it. This is a good day.~She says that one word, and it is “no.”~I have not eaten anything hot since March.
newcomer|I practiced ordering on the train. Now I have forgotten it.~At home, we eat much later. I am learning.~I know maybe forty words for food. Try me.~Everyone here asks how I am and then keeps walking.`);
// the same praise or complaint, said differently. The list under the plate stays plain; this is only what comes out of their mouth.
const AGAIN = rows(`Cooked perfectly.|Right on the money.~Somebody was watching that pan.~I would not have moved it a second sooner.~That is how it is supposed to be.
Fast, too.|That was quick. Did you know I was coming?~I had barely sat down.~I did not even get to my phone.
You can taste how fresh it is.|This was in the ground this morning, was it not?~It tastes awake.~You shop well.
Whoever wrote this recipe knows things.|Who came up with this? I have questions.~I would not change one thing in it.~These belong together. How did nobody tell me?
It is almost too pretty to eat.|I took a picture. I never take pictures.~I do not know where to start. I do not want to ruin it.~Look at that. Somebody cares.
And a fair price.|And I can come back on Thursday at that price.~Good, and I still have bus money.
The cooking was off.|Something went wrong in the pan.~I think this one got away from you.
It needed more salt.|I kept waiting for the flavor to turn up.~Pass the salt? No, more than that.
Too salty for me.|I will be drinking water until Tuesday.~Whoa. The sea called.
The pieces are all different sizes.|One bite is raw, and the next one is gone.~Did two people cut this?
It looks like it fell onto the plate.|Was there a small accident?~I am sure it was lovely before it landed.
That took a while.|I have read everything on the wall. Twice.~I aged a little.
Pricey for what it is.|I will taste that price for longer than the food.~For that, I expected a bit more.
That hit the spot.|I needed that.~Good. Really good.~I will sleep well tonight.~Tell whoever cooked it, thank you. Oh. It was you.
It was all right.|It did the job.~I have had worse. I have had better.~Hm. Fine.`);

const heard = s => Array.isArray(s.heard) ? s.heard : (s.heard = []), note = (s, t) => { const L = heard(s), h = hash(t), k = L.indexOf(h); if (k >= 0) L.splice(k, 1); L.push(h); if (L.length > KEEP) L.splice(0, L.length - KEEP); return t; };
// one of these, and never one you heard lately while there is another left. Always takes exactly one roll.
function say(s, list, r) { const x = r(), L = heard(s), fresh = list.filter(t => !L.includes(hash(t))); return note(s, fresh.length ? fresh[Math.floor(x * fresh.length)] : [...list].sort((a, b) => L.indexOf(hash(a)) - L.indexOf(hash(b)))[0]); }
const crave = (s, t, r) => say(s, [...D.TRAITS[t][1], ...(CRAVE[t] || [])], r), avoid = (s, t, r) => say(s, [...D.AVOID[t][1], ...(AVOID[t] || [])], r), salt = (s, k, r) => say(s, [...D.SALT[k][1], ...(SALT[k] || [])], r);
const dish = (s, name, first, r) => say(s, [...first, ...DISH], r).replace('~', name), any = (s, first, r) => say(s, [...first, ...ANY], r);
const open = (s, who, r) => { const first = globalThis.TOWN.WHO[who]?.line; return first ? say(s, [first, ...(OPEN[who] || [])], r) : ''; };
const again = (s, t, r) => t in AGAIN ? say(s, [t, ...AGAIN[t]], r) : t;
// somebody whose story you have already heard this week has another one, in the same mood if there is one
function story(s, me, r) {
  if (!me?.day) return; const L = heard(s), key = d => hash('day' + d.id); if (L.includes(key(me.day))) { const all = globalThis.PEOPLE.DAYS.filter(d => d.age === me.day.age && !L.includes(key(d))), same = all.filter(d => d.feel === me.day.feel), pool = same.length ? same : all; const x = r(); if (pool.length) me.day = pool[Math.floor(x * pool.length)]; }
  note(s, 'day' + me.day.id);
}
const fix = s => { if (s.heard === undefined) return; s.heard = Array.isArray(s.heard) ? s.heard.filter(h => typeof h === 'string' && /^[a-z0-9]{1,8}$/.test(h)).slice(-KEEP) : []; };
globalThis.VOICES = { CRAVE, AVOID, SALT, DISH, ANY, OPEN, AGAIN, KEEP, say, crave, avoid, salt, dish, any, open, again, story, fix };
})();
