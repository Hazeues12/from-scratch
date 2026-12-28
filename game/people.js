// Who everybody is: where their family comes from, how old they are, what they do, how their day went and how they look.
// Nothing here draws. town3d.js turns a look into a person, talk.js gives them something to say.
(() => {
const SKIN = ['#ffe4d0', '#fbd9bf', '#f3c9a5', '#eab98f', '#dca477', '#cb8f60', '#b97a4c', '#a4673d', '#8f5633', '#784428', '#5f3822', '#4a2a1a', '#3a2015'];
const DYE = { k: ['#1a1212', '#241814', '#2f1f18'], b: ['#3b2218', '#5a3420', '#6b3a1f'], l: ['#8a5a2c', '#b9843f', '#e0b35a'], r: ['#8f3a1c', '#b5502a'], g: ['#c9c6c8', '#e4e0df', '#9a9396'] }, FUN = ['#5b3fa0', '#c23b6e', '#2aa39a', '#2d62b8', '#c23b2e'];
const TOPS = ['#e2452e', '#2d62b8', '#ffb400', '#2aa39a', '#7a2e8e', '#ef5da8', '#3b1236', '#58a942', '#f4ead0', '#c8602a', '#7fb0d8', '#8f9f4a', '#b8344a', '#4a4a5a'], LEGS = ['#2f3e5c', '#4a3040', '#6b5a48', '#2a2a33', '#7a8a9a', '#a33a24', '#3f5f8f', '#8a7a5a'];
// hair by texture, then by how somebody wears it: first list any, then more masculine, then more feminine
const CUTS = { s: [['short', 'bob', 'topknot', 'buzz'], ['fringe', 'fade', 'sidepart'], ['long', 'ponytail', 'bangs', 'bun', 'pigtails']], w: [['short', 'wavy', 'topknot', 'buzz'], ['sidepart', 'fade'], ['long', 'ponytail', 'bun', 'bob']], c: [['curly', 'short', 'buzz'], ['fade', 'curlytop'], ['curly', 'puffs', 'bun', 'ponytail', 'longcurl']], x: [['afro', 'locs', 'twists', 'buzz'], ['fade', 'hightop', 'waves'], ['braids', 'puffs', 'bun', 'longbraids', 'afro']] };
// id | family is from | the country their food comes from | lightest-darkest skin | hair texture | hair color | something they might wear | something on the head | hello | names
const FROM = {}; `mexico|Mexico|Mexico|3-8|sw|kb|guayabera huipil||Hola|Mateo,Diego,Beto,Ramón,Joaquín,Chuy;Lupita,Ximena,Rosario,Itzel,Marisol,Citlali
guatemala|Guatemala|Guatemala|4-8|s|k|huipil||Hola|Marvin,Ixbalam,Byron,Wilmer;Ixchel,Heidy,Dalila,Yesenia
salvador|El Salvador|El Salvador|3-8|sw|kb|||Hola|Wilfredo,Oscar,Nelson,Kevin;Glenda,Reina,Morena,Claribel
puertorico|Puerto Rico|Puerto Rico|3-10|wcx|kb|guayabera||Wepa|Héctor,Junior,Edwin,Papo;Milagros,Iris,Yaritza,Xiomara
dominican|the Dominican Republic|Dominican Republic|4-11|cx|kb|||Dime|Ramoncito,Wilkin,Franklin,Junot;Altagracia,Yudelka,Rosanna,Massiel
cuba|Cuba|Cuba|2-10|wcx|kbl|guayabera||Oye|Orlando,Lázaro,Yoel,Reinaldo;Caridad,Mayra,Yanet,Odalys
colombia|Colombia|Colombia|2-9|swc|kbl|ruana||Quiubo|Andrés,Camilo,Jairo,Fabián;Graciela,Luz,Paola,Manuela
peru|Peru|Peru|3-8|s|k|ruana||Hola|Wilder,Renzo,Percy,Américo;Milagritos,Sayuri,Rocío,Flor
brazil|Brazil|Brazil|1-11|swcx|kbl|||Oi|Thiago,Caio,Rafael,João;Luana,Bruna,Iara,Jussara
argentina|Argentina|Argentina|1-5|sw|kbl|||Che, hola|Facundo,Gastón,Nahuel,Ezequiel;Malena,Florencia,Agustina,Martina
haiti|Haiti|Haiti|8-12|x|k|headwrap|headwrap|Sak pase|Jean-Robert,Wisly,Frantz,Emmanuel;Mireille,Fabiola,Nadège,Guerline
jamaica|Jamaica|Jamaica|7-12|x|k|||Wah gwaan|Desmond,Omar,Winston,Kemar;Shanice,Marcia,Keisha,Althea
trinidad|Trinidad|Trinidad and Tobago|5-12|swx|k|||Aye|Kiran,Dwayne,Anil,Machel;Anjali,Camille,Rhonda,Indra
blackamerican|Georgia, a long way back|United States|6-12|cx|k|||Hey now|Jamal,Marcus,Zeke,Darnell,Isaiah,Otis;Denise,Imani,Tasha,Loretta,Ebony,Simone
nigeria|Nigeria|Nigeria|8-12|x|k|agbada ankara|headwrap kufi|How far|Emeka,Chidi,Tunde,Babajide,Kelechi;Amara,Ngozi,Folake,Zainab,Temilade
ghana|Ghana|Ghana|8-12|x|k|kente ankara|headwrap|Akwaaba|Kwame,Kofi,Gideon,Yaw;Esther,Abena,Efua,Akosua
senegal|Senegal|Senegal|9-12|x|k|boubou|kufi headwrap|Nanga def|Moussa,Ousmane,Cheikh,Ibou;Awa,Fatou,Aïssatou,Ndeye
ethiopia|Ethiopia|Ethiopia|6-10|cx|k|habesha||Selam|Dawit,Abel,Yonas,Bereket;Selam,Hanna,Tigist,Mekdes
somalia|Somalia|Somalia|7-11|cx|k||hijab|Iska warran|Abdi,Liban,Mahad,Yusuf;Khadija,Hodan,Ifrah,Sahra
kenya|Kenya|Kenya|8-12|x|k|kitenge||Jambo|Kamau,Otieno,Kiprop,Barasa;Wanjiru,Achieng,Njeri,Makena
southafrica|South Africa|South Africa|1-12|swcx|kbl|||Howzit|Thabo,Pieter,Sipho,Riaan;Lerato,Nomsa,Annelie,Zanele
egypt|Egypt|Egypt|3-8|wc|k|galabeya|hijab|Ahlan|Karim,Tarek,Mina,Hossam;Dalia,Nour,Mariam,Heba
morocco|Morocco|Morocco|2-8|wc|kb|djellaba|hijab|Salam|Youssef,Hamza,Driss,Anouar;Salma,Zineb,Houda,Ghita
lebanon|Lebanon|Lebanon|1-6|sw|kb||hijab|Marhaba|Elias,Fadi,Ziad,Rami;Yara,Rima,Joumana,Hala
syria|Syria|Syria|1-6|sw|kb||hijab|Marhaba|Bassel,Anas,Majd,Hadi;Rasha,Lina,Samar,Ruba
turkey|Turkey|Turkey|1-6|sw|kbl||hijab|Merhaba|Emre,Kemal,Burak,Deniz;Elif,Zeynep,Ayşe,Defne
iran|Iran|Iran|1-6|sw|kb|||Salam|Cyrus,Reza,Kaveh,Arash;Shirin,Laleh,Parisa,Mina
afghanistan|Afghanistan|Afghanistan|1-6|sw|kb|kurta|hijab|Salaam|Farhad,Omid,Jawid,Naveed;Laila,Zohra,Freshta,Parwana
punjab|Punjab|India|3-8|sw|k|kurta sari|turban|Sat sri akal|Harpreet,Gurdeep,Manjit,Jaspal;Simran,Navneet,Kulwinder,Jasleen
india|India|India|4-11|sw|k|kurta sari||Namaste|Arjun,Rohan,Suresh,Vikram,Karthik;Uma,Priya,Kavya,Meenakshi,Anjali
pakistan|Pakistan|Pakistan|3-8|sw|k|kurta|hijab|Assalam o alaikum|Bilal,Imran,Hamid,Faisal;Ayesha,Sana,Mehwish,Rabia
bangladesh|Bangladesh|Bangladesh|5-10|sw|k|kurta sari|hijab|Kemon achho|Rafiq,Shahin,Tanvir,Imtiaz;Nasrin,Farzana,Moushumi,Rumana
nepal|Nepal|Nepal|2-8|s|k|kurta|topi|Namaste|Pasang,Bikash,Tenzing,Suraj;Sunita,Dolma,Asmita,Pema
srilanka|Sri Lanka|Sri Lanka|6-11|sw|k|sari||Ayubowan|Nuwan,Kasun,Dinesh,Roshan;Chamari,Dilini,Tharini,Nayomi
china|China|China|0-5|s|k|tang qipao||Nǐ hǎo|Wei,Jun,Haoran,Guoliang;Ivy,Mei,Xiaoling,Yan
hongkong|Hong Kong|Hong Kong|0-4|s|k|||Néih hóu|Ka-ming,Alvin,Desmond,Jackie;Winnie,Suki,Mei-yee,Carmen
taiwan|Taiwan|Taiwan|0-4|s|k|||Li ho|Chih-hao,Kuan-yu,Jason,Leon;Yi-chun,Pei-ling,Tiffany,Ya-ting
japan|Japan|Japan|0-4|s|k|kimono||Konnichiwa|Hiro,Kenji,Daichi,Sota;Aiko,Yuki,Haruka,Natsumi
korea|Korea|South Korea|0-4|s|kb|hanbok||Annyeong|Min-jun,Dong-hyun,Tae,Sung-ho;Ji-woo,Hana,Eun-ji,Soo-min
vietnam|Vietnam|Vietnam|1-6|s|k|aodai||Xin chào|Minh,Tuấn,Bảo,Khoa;Linh,Thảo,Ngọc,Hạnh
thailand|Thailand|Thailand|2-7|s|k|||Sawasdee|Somchai,Nattapong,Krit,Anan;Ploy,Malee,Siriporn,Nok
philippines|the Philippines|Philippines|2-8|sw|k|barong||Kumusta|Jun-jun,Paolo,Rodel,Dante;Maricel,Luzviminda,Analyn,Divina
indonesia|Indonesia|Indonesia|3-8|s|k|batik|hijab|Halo|Agus,Bayu,Budi,Wayan;Dewi,Sari,Putri,Ratna
hmong|the hills of Laos|Laos|1-6|s|k|||Nyob zoo|Tou,Kong,Pheng,Xeng;Mai,Pa Houa,Gao,Yer
samoa|Samoa|Samoa|5-9|wc|k|aloha||Talofa|Sione,Tavita,Fetu,Malakai;Leilani,Sina,Tala,Moana
hawaii|Hawaiʻi|Hawaii|3-8|wc|kb|aloha|lei|Aloha|Keoni,Kaleo,Ikaika,Makoa;Kaia,Nohea,Mahina,Kalena
maori|Aotearoa|New Zealand|3-8|wc|kb|||Kia ora|Wiremu,Tane,Rawiri,Nikau;Aroha,Hinemoa,Ngaire,Marama
dine|the Navajo Nation|United States|3-8|s|k|turquoise||Yáʼátʼééh|Shilah,Leland,Delbert,Terrill;Nizhoni,Shandiin,Verna,Tanisha
cherokee|the Cherokee Nation|United States|2-7|sw|kb|ribbon||Osiyo|Wes,Dakota,Harlan,Cody;Ahyoka,Wilma,Jolene,Tayanita
ireland|Ireland|Ireland|0-2|sw|brl|||How’s the form|Fitz,Cormac,Declan,Eoin;Oona,Quinn,Siobhán,Aoife
england|England|United Kingdom|0-4|sw|bl|||Hiya|Alfie,Gareth,Nigel,Rupert;Bea,Fern,Poppy,Gemma
scotland|Scotland|Scotland|0-3|sw|brl|kilt||Alright|Callum,Hamish,Ewan,Fraser;Isla,Morag,Catriona,Eilidh
france|France|France|0-6|sw|kbl|||Salut|Jules,Bastien,Rémy,Luc;Margaux,Élodie,Colette,Camille
germany|Germany|Germany|0-3|sw|bl|||Moin|Tobias,Jürgen,Felix,Klaus;Heike,Greta,Anke,Lena
sweden|Sweden|Sweden|0-2|s|bl|||Hej|Lars,Nils,Axel,Sven;Astrid,Freja,Ebba,Linnea
poland|Poland|Poland|0-2|sw|bl|||Cześć|Bartek,Piotr,Marek,Wojtek;Wanda,Agnieszka,Kasia,Zofia
ukraine|Ukraine|Ukraine|0-3|sw|kbl|vyshyvanka||Pryvit|Boris,Taras,Andriy,Bohdan;Oksana,Daryna,Solomiya,Lesya
russia|Russia|Russia|0-4|s|kbl|||Privet|Dmitri,Lev,Anton,Maxim;Svetlana,Anya,Ludmila,Katya
greece|Greece|Greece|1-5|wc|kb|||Yia sou|Kostas,Stavros,Yannis,Nikos;Eleni,Despina,Katerina,Sofia
italy|Italy|Italy|1-5|wc|kb|||Ciao|Nico,Salvatore,Enzo,Vincenzo;Carmela,Giulia,Rosalba,Chiara
portugal|Portugal|Portugal|1-6|wc|kb|||Olá|Duarte,Zé,Nuno,Rui;Ines,Fátima,Beatriz,Graça
spain|Spain|Spain|1-5|sw|kb|||Hola|Pau,Iker,Álvaro,Gonzalo;Lucía,Nuria,Amaia,Inmaculada
armenia|Armenia|Armenia|1-5|wc|kb|||Barev|Hayk,Tigran,Vartan,Aram;Ani,Nare,Lusine,Talin
jewish|Brooklyn, and Odesa before that|Israel|0-5|wc|kbr||kippah|Shalom|Lenny,Ezra,Saul,Avi;Miriam,Shoshana,Ruth,Dafna
midwest|Ohio|United States|0-4|sw|bl|flannel||Hey there|Vic,Hollis,Wayne,Travis,Dale;Dot,Nell,Peggy,Becky,June
appalachia|the mountains of West Virginia|United States|0-3|sw|blr|flannel||Howdy|Clem,Earl,Roy,Jesse;Darlene,Loretta,Maybelle,Opal
louisiana|Louisiana|United States|1-11|swcx|kb|||Hey, cher|Thibodeaux,Antoine,Alcide,Remy;Evangeline,Clothilde,Odette,Celeste
texas|Texas|United States|1-8|sw|kbl|flannel||Howdy|Hank,Clay,Rowdy,Travis;Darla,Billie,Annie,Reba`.split('\n').forEach(l => { const [id, from, country, tone, tex, hair, wear, cover, hello, names] = l.split('|'), [m, f] = names.split(';').map(x => x.split(',')); FROM[id] = { id, from, country, tone: tone.split('-').map(Number), tex: [...tex], hair: [...hair], wear: wear.split(' ').filter(Boolean), cover: cover.split(' ').filter(Boolean), hello, m, f }; });
const IDS = Object.keys(FROM), all = id => [...FROM[id].m, ...FROM[id].f];
const HOMEOF = {}; for (const id of IDS) for (const n of all(id)) HOMEOF[n] ||= id;
Object.assign(HOMEOF, { Kaia: 'hawaii', Dot: 'midwest', Khadija: 'somalia', Pascal: 'haiti', Yara: 'lebanon', Alma: 'mexico' });

// ---------- jobs ----------
// id | what they say they do | which kinds of guest
const JOBS = {}; `nurse|night nurse at the hospital|night nurse worker
bus|bus driver, route 9|worker night elder trucker
barber|barber|worker friends couple
roofer|roofer|builder
welder|welder|builder
electric|electrician|builder worker
paint|house painter|builder artist
teach|third-grade teacher|teacher worker
gym|swim coach|athlete teacher
runner|physical therapist who runs too much|athlete nurse
code|programmer|worker foodie friends
desk|claims adjuster|worker couple
bank|bank teller|worker couple
law|public defender|worker couple critic
libr|librarian|teacher worker elder
mail|mail carrier|worker athlete family
clean|hotel housekeeper|night worker newcomer
guard|museum guard|night artist
lab|lab technician|worker nurse couple
vet|vet’s assistant|worker friends nurse
farm|farmer with a stand on Saturdays|farmer
bees|beekeeper|farmer foodie
truck|long-haul trucker|trucker
crane|crane operator|builder trucker
sax|saxophone player|musician
drum|drummer in two bands|musician friends
choir|choir director|musician teacher elder
mural|mural painter|artist
pots|potter|artist couple
seam|tailor|artist worker elder
cook|line cook on a night off|cook
baker|baker, up since three|cook night
fire|firefighter|fire
medic|paramedic|fire nurse night
blog|food writer|foodie critic
photo|wedding photographer|foodie artist friends
stud|student, mostly tired|student
grad|graduate student in something with beetles|student foodie
retbus|retired bus mechanic|elder
rettea|retired math teacher|elder
retsea|retired ship’s cook|elder
retsew|retired seamstress|elder
home|at home with the kids|family parent
shop|hardware store clerk|worker family parent friends
care|home care aide|worker nurse parent newcomer
class|taking English classes at night|newcomer
moved|starting over at a new job|newcomer
tour|on vacation, finally|tourist
gate|airport baggage handler|night worker trucker
ride|delivery rider|courier
coach|youth soccer coach|team family
goal|goalkeeper|team athlete
dance|dance teacher|friends artist athlete
radio|late radio host|night musician
judge|restaurant critic|critic`.split('\n').forEach(l => { const [id, name, who] = l.split('|'); JOBS[id] = { id, name, who: who.split(' ') }; });

// ---------- how the day went ----------
// feeling | who it can happen to (a adult, s student, e older, k child, t teen, p here with somebody) | what they say about it
const DAYS = `proud|a|I got the job. I start Monday. I have told four strangers so far.
proud|a|I passed my citizenship test this morning. I knew the rivers. I knew ALL the rivers.
proud|a|I fixed my own sink. It took nine hours and it is beautiful.
proud|a|My kid read a whole page out loud today. By herself.
proud|s|I got a B in chemistry. You do not understand. In chemistry.
proud|e|I have been sober thirty-one years today. I like to mark it with a good meal.
proud|e|My granddaughter is graduating, the first one of us. I have ironed this shirt twice.
proud|k|I lost a tooth! Look! It was in an apple!
proud|t|I made the team. As a backup. But I made it.
happy|a|Nothing went wrong today. I keep checking.
happy|a|I paid off my car. It has a hole in the floor, but it is my hole.
happy|a|The sun hit the kitchen window just right this morning, and I have been in a good mood since.
happy|a|My sister is flying in tomorrow. I have not seen her for three years.
happy|s|Class was canceled. I have a whole evening and no plan.
happy|e|I beat everybody at dominoes. They want a rematch. They always want a rematch.
happy|k|We are getting a dog. Maybe. Dad said maybe, so yes.
happy|t|No homework. This has never happened.
laugh|a|My dog got out, and came home with somebody else’s shoe. One shoe.
laugh|a|I waved at a stranger for a full minute today. It was a mannequin.
laugh|a|I called my boss “Mom” in front of everyone. I think I live here now.
laugh|e|I have looked for my glasses all day. A boy on the bus told me where they were. On my head.
laugh|s|I gave a whole presentation with a sticker on my forehead. It said “ripe.”
laugh|k|Want to hear a joke? What do you call cheese that is not yours? Nacho cheese!
shy|a|I do not usually eat out alone. I am practicing.
shy|a|Is it all right if I sit near the wall?
shy|t|Can I pay with quarters?
shy|k|My mom says to say please. Please.
tired|a|I have worked eleven days in a row. Today I put my phone in the refrigerator.
tired|a|The baby upstairs is teething, so all of us are teething.
tired|a|Double shift. I would like to sit down and not decide anything.
tired|s|I have two exams tomorrow and the same coffee since noon.
tired|e|I walked here. It used to be a shorter walk.
tired|t|Practice ran late. I think my legs are still over there.
worried|a|My landlord wants to talk tomorrow. That is all the message said.
worried|a|I am waiting for a call from the doctor. It is probably nothing. I keep turning the volume up.
worried|a|The plant is cutting shifts. Nobody knows whose.
worried|a|My mother is having her hip done in the morning. She told me to go eat something.
worried|s|My scholarship email comes at midnight. I would rather not be alone with it.
worried|e|They want to close the library on Sundays. Where will I go on Sundays?
worried|t|I dented the car. My dad does not know yet. He eats here sometimes.
sad|a|We had to say goodbye to our old cat this morning. Seventeen years.
sad|a|It would have been my dad’s birthday. He always ordered for the whole table.
sad|a|I moved out today. It is the right thing. It does not feel like it yet.
sad|a|I called home, and everyone was at the table without me. I could hear the plates.
sad|e|My wife and I used to come out on this day every year. I thought I would keep it going.
sad|e|I went to a funeral today. More and more of them now. I wanted to be around some noise.
sad|s|I did not get in. I had already told everybody.
sad|k|My best friend moved away. To Nebraska.
nervous|a|I am going to ask somebody to marry me tomorrow. The ring is in my sock.
nervous|a|My first day on the job is tomorrow. I have practiced saying my own name.
nervous|a|My band plays tonight, and somebody actually bought tickets.
nervous|p|Do I look all right? Be honest. No, do not be honest.
nervous|e|My daughter is bringing her fiancé to meet me. What do people that age talk about?
nervous|t|I am going to ask someone to the dance. If this goes badly, I live here now.
grumpy|a|Somebody parked across my driveway. With a note. The note said “sorry.”
grumpy|a|I was on hold for two hours. I know that song by heart now.
grumpy|a|They changed the bus schedule and told no one, least of all the bus.
grumpy|e|The price of an onion. Have you seen the price of an onion?
grumpy|s|Group project. I am the group.
grumpy|k|My brother got the window seat. AGAIN.
inlove|a|I met someone. We talked until the train stopped running. I walked home nine miles, smiling.
inlove|a|We have been married a year today. We got here early so that we would not be late.
inlove|e|Forty-four years, and today they left me a note in my coat pocket. Look at it.
think|a|If you could cook one dish for the rest of your life, what would it be? Take your time.
think|a|I found a photo of this street from 1931. There was a restaurant on this very corner.
think|e|When I was small, a whole fish cost less than the newspaper it came in.
think|k|Do fish know that it is raining?
bored|a|I have been to three meetings today about having fewer meetings.
bored|t|My phone died. So now I am looking at things.
excited|a|I bought a plane ticket home. First time in nine years. My mother is already cooking.
excited|a|We got the keys to our first place today. It has no lights yet. We do not care.
excited|s|I am going abroad next semester. I should probably learn to cook something.
excited|k|Today is my HALF birthday.
excited|t|I learned to drive today. On purpose, mostly.`.split('\n').map((l, n) => { const [feel, age, say] = l.split('|'); return { id: n, feel, age, say }; });
// what a feeling is called, and which way of answering helps
const FEEL = { proud: ['proud', 'cheer'], happy: ['in a good mood', 'joke'], laugh: ['still laughing', 'joke'], shy: ['a little shy', 'quiet'], tired: ['worn out', 'quiet'], worried: ['worried', 'kind'], sad: ['sad', 'kind'], nervous: ['nervous', 'kind'], grumpy: ['in a mood', 'joke'], inlove: ['in love', 'cheer'], think: ['curious', 'ask'], bored: ['bored', 'joke'], excited: ['excited', 'cheer'], ok: ['all right', 'ask'] };
const LOW = new Set(['sad', 'worried', 'tired', 'grumpy', 'nervous', 'shy']);
const TEMPER = ['chatty', 'dry', 'gentle', 'loud', 'careful', 'dreamy'];

// ---------- who came in together ----------
// id | what to call them | ages: a adult, e older, t teen, k child, y young adult | kinds of guest
const TIES = {}; `date|on a first date|yy|couple
newly|just married|yy|couple
long|married for ages|ee|couple tourist
pair|a couple|aa|couple tourist
friends|old friends|aaa|friends
roomies|roommates|yyy|friends
club|a book club|eae|friends
family|a family|akk|family
mixed|three generations|eak|family
single|a parent and kids|akt|family
grand|a grandparent and grandchild|ek|grand
baby|a parent and a little one|ak|parent
crew|from the same job|aaa|builder fire courier
band|in the same band|yyy|musician
team|teammates|ytt|team
sibs|brothers and sisters|aaa|friends family
trip|on a trip together|aa|tourist
regs|friends who met at your place|aa|
sweet|two people who met at your place|aa|`.split('\n').forEach(l => { const [id, name, ages, who] = l.split('|'); TIES[id] = { id, name, ages: [...ages], who: who.split(' ') }; });
const FAMILY = new Set(['family', 'mixed', 'single', 'grand', 'baby', 'sibs']);

// ---------- one person ----------
const pick = (a, r) => a[Math.floor(r() * a.length)], between = (a, b, r) => a + Math.floor(r() * (b - a + 1));
const AGE = { k: [5, 11], t: [13, 17], y: [20, 31], a: [27, 58], e: [64, 88] };
function look(r, f, { p, age, who }) {
  const tone = between(f.tone[0], f.tone[1], r), tex = pick(f.tex, r), kid = age < 13, teen = age >= 13 && age < 18, old = age >= 62, C = CUTS[tex], style = pick([...C[0], ...C[p ? 2 : 1], ...C[p ? 2 : 1]], r), grey = old ? r() < .85 : age > 44 && r() < .35;
  const k = { v: 2, skin: SKIN[tone], hair: pick(DYE[grey ? 'g' : pick(f.hair, r)], r), style, top: pick(TOPS, r), legs: pick(LEGS, r), wear: pick(['', '', 'stripe', 'jacket', 'hoodie', 'cardigan', 'buttons', 'tee'], r), acc: '', size: kid ? .6 + (age - 5) * .024 : teen ? .86 + r() * .09 : .92 + r() * .15 - (old ? .04 : 0), build: kid ? .94 : .9 + r() * r() * .38 };
  if (!kid && !old && !grey && r() < .09) k.hair = pick(FUN, r); if (!p && old && r() < .45) k.style = 'bald'; else if (!p && !kid && !teen && r() < .08) k.style = 'bald';
  if (!p && !kid && !teen) k.beard = pick(['', '', '', 'mustache', 'full', 'stubble', 'goatee', old ? 'long' : ''], r); if (r() < (old ? .65 : kid ? .12 : .24)) k.acc = pick(['glasses', 'glasses', 'square'], r); else if (p && !kid && r() < .5) k.acc = 'earrings'; else if (teen && r() < .4) k.acc = 'headphones';
  if (r() < .1 && tone < 6) k.freckles = 1; if (r() < .025) k.vitiligo = 1; if (r() < (old ? .22 : .025)) k.aid = 1; if (old && r() < .3) k.cane = 1; else if (r() < .035) k.wheels = 1; else if (r() < .02) k.blade = 1;
  if (f.cover.length && !kid && r() < .36) { const c = pick(f.cover, r); if (c === 'hijab' ? p : c === 'headwrap' ? p : c === 'lei' || !p) { k.cover = c; k.coverc = pick(['#f4ead0', '#2d62b8', '#7a2e8e', '#24443a', '#c8602a', '#ef5da8', '#3b1236', '#ffb400'], r); if (c === 'turban') k.beard = 'full'; } }
  if (f.wear.length && r() < .24) { const w = pick(f.wear, r); if (!(p ? ['guayabera', 'kilt', 'agbada', 'barong', 'tang', 'galabeya'] : ['sari', 'huipil', 'qipao', 'hanbok', 'aodai']).includes(w)) k.wear = w; }
  dressFor(k, who, r); return k;
}
// what the day asks of somebody's clothes
function dressFor(k, who, r) {
  if (who === 'worker') k.wear = r() < .6 ? 'tie' : k.wear; if (who === 'builder') Object.assign(k, { style: 'hardhat', wear: 'vis', cover: '' }); if (who === 'athlete' || who === 'team') Object.assign(k, { wear: 'number', legs: '#24101f' }); if (who === 'critic') Object.assign(k, { top: '#24101f', acc: 'glasses', wear: 'tie' }); if (who === 'tourist') Object.assign(k, { wear: 'camera', hat: k.cover ? '' : pick(['straw', 'cap2', ''], r), hatc: '#dc3a24' });
  if (who === 'student') k.wear = 'hoodie'; if (who === 'nurse') Object.assign(k, { top: pick(['#3f8fa8', '#5a9a8a', '#7a6ab8'], r), legs: '#3f8fa8', wear: 'scrubs' }); if (who === 'fire') Object.assign(k, { top: '#2f3e5c', legs: '#c8a85a', wear: 'braces' }); if (who === 'courier') Object.assign(k, { wear: 'vis', hat: k.cover ? '' : 'helmet', hatc: '#ffc52e' }); if (who === 'farmer') Object.assign(k, { wear: 'overalls', hat: k.cover ? '' : 'straw', hatc: '#58a942' }); if (who === 'trucker') Object.assign(k, { wear: 'flannel', hat: k.cover ? '' : 'cap2', hatc: '#2f7a4a' }); if (who === 'cook') k.wear = 'chef'; if (who === 'artist') k.acc = k.acc || 'paint';
}
// Everything about one person, always the same for the same seed. o: who (kind of guest), age (a letter), name, from, near (somebody they are related to), day (the day's number)
function person(rng, seed, o = {}) {
  const r = rng(seed * 7 + 11), near = o.near, id = o.from && FROM[o.from] ? o.from : near && r() < (o.kin ? .82 : .3) ? near.home : o.name && HOMEOF[o.name] || pick(IDS, r), f = FROM[id], p = o.name && f.m.includes(o.name) ? 0 : o.name && f.f.includes(o.name) ? 1 : r() < .5 ? 0 : 1, g = o.age || (o.who === 'elder' ? 'e' : o.who === 'student' ? 'y' : o.who === 'family' || o.who === 'parent' ? 'a' : o.who === 'grand' ? 'e' : pick(['y', 'a', 'a', 'a', 'e'], r)), age = between(...AGE[g], r);
  const name = o.name || pick((p ? f.f : f.m).filter(n => n !== near?.name), r), jobs = Object.values(JOBS).filter(j => j.who.includes(o.who)), job = age < 13 ? 'in ' + (age < 6 ? 'kindergarten' : ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'][Math.min(6, age - 6)] + ' grade') : age < 18 ? 'in high school' : age > 66 ? pick(Object.values(JOBS).filter(j => j.id.startsWith('ret')), r).name : (pick(jobs.length ? jobs : Object.values(JOBS).filter(j => !/^(ret|judge|tour|home|moved|class)/.test(j.id) && (age < 40 || !['stud', 'grad'].includes(j.id))), r)).name;
  const who = { seed, name, home: id, from: f.from, country: f.country, hello: f.hello, age, job, temper: pick(TEMPER, r), p }; who.look = look(r, f, { p, age, who: age < 18 && o.who !== 'team' ? '' : o.who }); if (near && o.kin && id === near.home && r() < .7) { const a = SKIN.indexOf(near.look.skin), n = Math.max(f.tone[0], Math.min(f.tone[1], a + between(-1, 1, r))); if (a >= 0) who.look.skin = SKIN[n]; }
  who.of = o.who || ''; who.day = dayOf(rng, seed, age, o.day || 0, !!o.party); return who;
}
const dayOf = (rng, seed, age, day, party) => { const r = rng(seed * 13 + day * 101 + 3), a = age < 13 ? 'k' : age < 18 ? 't' : age >= 62 ? 'e' : age < 27 && r() < .5 ? 's' : 'a', L = DAYS.filter(d => d.age === a || a === 'e' && d.age === 'a' && ['happy', 'think'].includes(d.feel) || party && d.age === 'p' && age > 17); return pick(L, r); };
// Everybody in a party. The first one orders.
function party(rng, seed, who, n, o = {}) {
  const r = rng(seed * 3 + 5), L = Object.values(TIES).filter(t => t.who.includes(who)), tie = n > 1 ? pick(L.length ? L : [TIES.friends], r) : null, kin = tie && FAMILY.has(tie.id), first = person(rng, seed, { ...o, who, age: tie ? tie.ages[0] : o.age, party: n > 1 });
  const rest = Array.from({ length: n - 1 }, (_, k) => person(rng, seed + (k + 1) * 977, { who: tie.id === 'crew' || tie.id === 'team' || tie.id === 'band' ? who : '', age: tie.ages[k + 1] || tie.ages.at(-1), near: first, kin, day: o.day, party: true })); return { tie, people: [first, ...rest] };
}
// Somebody who works for you. Old saves have no home written down, and those people keep the look they had.
const crew = (rng, c) => c.from && FROM[c.from] ? person(rng, c.seed, { name: c.name, from: c.from, age: c.age || 'a', who: '' }) : null;
const crewLook = (rng, c, old) => { const x = crew(rng, c); return x ? { ...x.look, wheels: 0, cane: 0 } : old(rng(c.seed)); };
function hire(r, taken) { const id = pick(IDS, r), L = all(id).filter(n => !taken.includes(n)); return L.length ? { from: id, name: pick(L, r), age: pick(['y', 'a', 'a', 'a'], r) } : null; }
// does this dish come from where they come from?
const countryOf = rec => { const D = DATA, id = rec.book || rec.id; return D.STARTER_HOME?.[id]?.country || D.BOOK.find(b => b.id === id)?.country || ''; }, tastesLikeHome = (p, rec) => !!p && p.country === countryOf(rec);
const misses = p => { const D = DATA, L = [...D.BOOK.filter(b => b.country === p.country).map(b => b.name), ...D.STARTERS.filter(b => D.STARTER_HOME[b.id]?.country === p.country).map(b => b.name)]; return L.length ? L[p.seed % L.length] : ''; };
globalThis.PEOPLE = { SKIN, FROM, IDS, HOMEOF, JOBS, DAYS, FEEL, LOW, TIES, FAMILY, TEMPER, person, party, dayOf, crew, crewLook, hire, countryOf, tastesLikeHome, misses };
})();
