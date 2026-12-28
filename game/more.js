// Screens for life around the restaurant: your garden, your home, friends, what you give the town, copycats, and making things by hand.
// The rules are in roots.js and friends.js. game.js hands over what these need.
globalThis.MORE = ctx => {
const D = DATA, E = ENGINE, R = ROOTS, F = FRIENDS, W = WORLD, X = SERVICES, { btn, bar, esc, usd, toast, render, save, showSheet, closeSheet, img, chips, fold } = ctx, S = () => ctx.S;
const wide = 'style="width:100%"', low = id => D.ING[id].name.toLowerCase(), can = (on, more = '') => `${more} ${on ? '' : 'disabled'}`;
const G = LIVING({ ...ctx, get S() { return ctx.S; }, page(p) { page = p; look(); render(true); } });
const ST = STREET.ui({ btn, esc, usd, toast, render, save, showSheet, closeSheet, X, sheet: ctx.sheet, get S() { return S(); }, nameBox: () => myBox(), myName: () => myName, send: (a, b) => send(a, b, true), street: ctx.street, tour: x => tour(x), cook(f) { form = f; if (duel) { duel = null; } begin(); } });
let page = 'me', shown = '', guest = null, code = '', job = null, duel = null, form = null;

// ---------- which page of your life ----------
const PAGES = { me: 'Me', free: 'Free time', folk: 'People', home: 'Home', garden: 'Garden', friends: 'Play', give: 'Giving' };
// puts the right thing in the picture. Leaving always puts the restaurant back.
function look() {
  if (guest) { W.buildRoom(guest.state); W.setView('room'); shown = 'guest'; return; }
  if (page === 'home') { W.buildRoom({ ...R.homeState(S()), family: G.family() }); W.setView('room'); shown = 'home'; return; }
  if (page === 'free' || page === 'folk') { restore(); return G.look(page); }
  restore(); if (page === 'garden') { W.showGarden(S().garden); W.setView('lab'); } else if (page === 'give') { W.buildBlock(S(), 0); W.setView('block'); } else W.setView('room');
}
function restore() { if (shown) { shown = ''; W.buildRoom(S()); } }
const leave = () => { guest = null; restore(); };
const you = me => `<div class="stack"><div class="scrollx">${Object.entries(PAGES).map(([k, l]) => btn('life', l, '', `data-id="${k}" aria-pressed="${page === k}"`)).join('')}</div>${page === 'me' ? me() : page === 'home' ? home() : page === 'garden' ? garden() : page === 'give' ? give() : page === 'free' ? G.free() : page === 'folk' ? G.people() : friends()}</div>`;

// ---------- home ----------
const room = () => shown === 'home' ? R.homeState(S()) : null;
function home() { const s = S(), v = R.comfort(s); return `${ctx.picked() ? '' : `<div class="sheetlike stack"><div class="row between"><h3>${esc(LIFE.HOMES[s.me.home][0])}</h3><span>${R.cozy(v)}</span></div>${bar(v * 100)}<p class="small">A home you like is a better night’s sleep. Different things count. Ten of the same chair do not.</p></div>`}<div class="stack">${ctx.room()}</div>`; }

// ---------- garden ----------
const seasonWord = c => c.sea.map(x => ({ sp: 'spring', su: 'summer', fa: 'fall', wi: 'winter' })[x]).join(' and ');
function garden() {
  const s = S(), g = s.garden, nx = R.nextPlot(s), dig = nx ? btn('dig', `${g ? 'Dig more' : 'Dig it'}, ${usd(nx[1])}`, 'dark', can(s.cash >= nx[1] && R.canPlot(s), wide)) : '';
  if (!g) return `<h2>A garden plot</h2><p>There is a patch of dirt behind the restaurant. Nobody has asked what it is for.</p><p class="small">Plant seeds, water them, and pick them ripe. They go straight to your kitchen at their freshest. ${esc(nx[2])} is ${nx[0]} beds.</p>${dig}`;
  const wet = R.isWet(s), empty = g.beds.filter(b => !b).length, any = empty < g.beds.length;
  return `<div class="row between"><h2>Your garden</h2><span>${g.n} picked so far</span></div>${any ? btn('wet', wet ? R.wetSky(s) ? 'The sky is watering for you' : 'Watered today' : 'Water everything', 'dark', can(!wet, wide)) : ''}
  ${g.beds.map((b, k) => b ? `<div class="item row between">${img('i:' + b.c, 'th sm')}<div class="grow"><b>${esc(D.ING[b.c].name)}</b><p class="small">${R.bedWord(b)}</p>${R.ready(b) ? '' : bar(b.g / R.CROPS[b.c].days * 100)}</div>${R.ready(b) ? btn('pickbed', 'Pick', 'dark', `data-n="${k}" aria-label="Pick the ${esc(low(b.c))}"`) : ''}</div>` : '').join('')}
  ${empty ? btn('seeds', `Plant ${empty === 1 ? 'the empty bed' : `${empty} empty beds`}`, 'dark', wide) : ''}
  ${nx || !g.frame ? fold('Make it bigger', `${nx ? `<p class="small">${esc(nx[2])}: ${nx[0]} beds.${R.canPlot(s) ? '' : ' The landlord wants to see you finish the block first.'}</p>${dig}` : ''}${g.frame ? '' : `<p class="small">A cold frame is a glass lid for the beds. Anything grows in any season, nearly as fast.</p>${btn('frame', `Cold frame, ${usd(R.FRAME)}`, 'dark', can(s.cash >= R.FRAME, wide))}`}`, `${g.beds.length} beds`) : ''}`;
}
function seeds() {
  const s = S(), L = Object.values(R.CROPS).sort((a, b) => R.suits(s, b.id) - R.suits(s, a.id) || a.days - b.days); showSheet(`<div class="row between"><h2>Seeds</h2>${btn('closesheet', 'Back', 'plain')}</div>${L.map(c => `<div class="row between">${img('i:' + c.id, 'th sm')}<div class="grow"><b>${esc(D.ING[c.id].name)}</b><p class="small">${R.suits(s, c.id) ? `${c.days} nights` : s.garden.frame ? `About ${Math.round(c.days * 1.2)} nights under glass` : `Slow now. Likes ${seasonWord(c)}`}. ${usd(c.seed)} a bed.</p><p class="small dim">${esc(c.tip)}</p></div><span class="step">${btn('sow', 'One', '', can(s.cash >= c.seed, `data-id="${c.id}" aria-label="Plant one bed of ${esc(low(c.id))}"`))}${btn('sow', 'All', 'dark', can(s.cash >= c.seed, `data-id="${c.id}" data-n="1" aria-label="Fill the empty beds with ${esc(low(c.id))}"`))}</span></div>`).join('')}`); ctx.pics();
}

// ---------- giving back ----------
function give() {
  const s = S(); if (!R.canGive(s)) return '<h2>Give back</h2><p>Finish the goals for the block first. Once the restaurant can stand up by itself, you can start building things for the town.</p>';
  return `<h2>Give back</h2><p class="small">What money is for once you have it. Pay a piece at a time. When something is finished, it stands on your block for good.</p>${Object.values(R.GIFTS).map(g => { const on = R.done(s, g.id), p = R.paid(s, g.id); return `<div class="item stack"><div class="row between"><b>${esc(g.name)}</b><span>${on ? 'Built' : `${usd(p)} of ${usd(g.cost)}`}</span></div><p class="small">${esc(g.text)} ${on ? '' : `<b>${esc(g.gain)}</b>`}</p>${on ? `<p class="small dim">${esc(g.gain)}</p>` : `${p ? bar(p / g.cost * 100) : ''}<div class="chips">${R.steps(s, g.id).map(n => btn('gift', usd(n), '', can(s.cash >= n, `data-id="${g.id}" data-n="${n}" aria-label="Give ${n} dollars to the ${esc(g.name.toLowerCase())}"`))).join('')}</div>`}</div>`; }).join('')}
  <div class="item stack"><div class="row between"><b>Send a kid to cooking school</b><span>${(s.kids || []).length} so far</span></div><p class="small">Pays for one student, all the way through. They write back.</p>${(s.kids || []).slice(-4).map(k => `<p class="small">${esc(k.n)}, ${esc(k.p)}, since day ${k.day}.</p>`).join('')}${btn('kid', `One scholarship, ${usd(R.SCHOLAR)}`, 'dark', can(s.cash >= R.SCHOLAR))}</div>`;
}

// ---------- copycats ----------
function copyCard() {
  const x = S().copies?.now; if (!x) return ''; const all = R.COPY[x.k], left = Math.max(1, x.until - S().day);
  if (x.how) return `<p class="small">${esc(x.by)} is still selling ${esc(x.copy)}. ${x.how === 'license' ? 'They pay you $7 a night for it. ' : ''}About ${left} day${left === 1 ? '' : 's'} left.</p>`;
  return `<div class="sheetlike stack hot"><h3>Somebody is copying you</h3><p>${esc(x.by)} is selling “${esc(x.copy)}.” It looks a lot like your ${esc(x.name)}.</p><div class="opts">${Object.entries(all).map(([k, [name, cost, text]]) => btn('copycat', `<b>${name}</b><span>${cost ? usd(cost) : ''}</span><small>${text}</small>`, '', can(S().cash >= cost, `data-id="${k}"`))).join('')}</div></div>`;
}

// ---------- making it by hand ----------
const makeRow = m => { const s = S(), h = R.handmade(s, m.id); return `<div class="row between">${img('i:' + m.id, 'th sm')}<div class="grow"><b>${esc(D.ING[m.id].name)}</b><p class="small">${h ? `Yours: ${h.n} left, ${h.q} out of 100` : m.on ? 'On tonight’s menu' : m.known ? 'In one of your recipes' : `Makes ${m.n}`}</p></div>${btn('make', `Make, ${usd(R.batchCost(s, m.id))}`, m.on ? 'dark' : '', can(R.canMake(s, m.id), `data-id="${m.id}" aria-label="Make ${esc(low(m.id))} by hand"`))}</div>`; };
const makeCard = () => { const s = S(), L = R.makeable(s), first = L.filter(m => m.on || m.known), rest = L.filter(m => !m.on && !m.known), tired = s.me.energy < R.TIRED + 4; return fold('Make it from scratch', `<p class="small">Sauces, noodles and doughs you make yourself cost about half as much, and guests can taste the difference. Each batch takes some of your energy.${tired ? ' <b>You are too tired for this today.</b>' : ''}</p>${first.map(makeRow).join('')}${rest.length ? `<details><summary><b>Everything else you can make</b></summary><div class="stack" style="margin-top:10px">${rest.map(makeRow).join('')}</div></details>` : ''}`, first.some(m => R.handmade(s, m.id)) ? 'Some ready' : ''); };
const SAY = { flame: ['Hold to feed the flame, let go to calm it. Keep it <b>tall and gold</b>.', 'Feed the flame'], toss: ['Catch the dough as it <b>lands</b>, not while it is up.', 'Catch'], pull: ['Fold when the dough is <b>stretched right out</b>.', 'Fold'] };
function startMake(id) { const m = R.MAKES[id], r = E.rng(Math.floor(Math.random() * 1e9)); leave(); W.buildRoom(S()); job = { id, p: { ...(m.kind === 'flame' ? CRAFT.flameStart('fine', r) : TRADES.is(m.kind) ? TRADES.start(m.kind, r) : CRAFT.hitStart(m.kind, 'restaurant', r)), name: m.name }, res: null }; ctx.go('job', 'job'); W.startJob(job.p); }
function jobView() {
  const { p, res, id } = job, m = R.MAKES[id]; if (res) return `<div class="stack"><div class="row between"><h2>${res.q >= 85 ? 'Better than the shop’s' : res.q >= 60 ? 'A good batch' : res.q >= 35 ? 'It will do' : 'Not your best'}</h2><span class="big">${res.q}</span></div><p>${m.n} portions of ${esc(low(id))} are in your kitchen. Your next plates will use them first.</p><p class="fact">${esc(m.tip)}</p>${btn('makeagain', `Another batch, ${usd(R.batchCost(S(), id))}`, 'dark', can(R.canMake(S(), id), wide))}${btn('makeback', 'Back to the kitchen', 'go')}</div>`;
  if (TRADES.is(p.kind)) return TRADES.view(p, ctx, btn('makeback', 'Never mind', 'plain'), 'mktrade'); const [say, verb] = SAY[p.kind], end = CRAFT.over(p); return `<div class="stack"><div class="row between"><h2>${esc(p.name)}</h2><span>${p.kind === 'flame' ? '' : `${Math.min(p.k + 1, p.parts.length)} of ${p.parts.length}`}</span></div><p>${say}</p>${p.kind === 'flame' ? `<button class="go" id="pour" ${end ? 'disabled' : ''}>${verb}</button>` : btn('jhit', verb, 'go', end ? 'disabled' : '')}${btn('makeback', 'Never mind', 'plain')}</div>`;
}
function jobEnd() { const j = job; if (j.end) return; j.end = true; j.p.on = false; const q = CRAFT.score(j.p); X.fx(q >= 70 ? 'ding' : 'drop'); setTimeout(() => { if (job !== j) return; const r = R.made(S(), j.id, q); if (!r) return A.makeback(); j.res = r; if (r.q >= 85) X.fx('win'); save(); render(true); }, 650); }
function tick(dt) { if (!job || job.res) return; const p = job.p; if (TRADES.is(p.kind)) { if (!job.end) { const x = TRADES.step(p, dt); if (x?.fx) X.fx(x.fx); if (x?.say) toast(x.say); if (CRAFT.over(p)) { jobEnd(); render(); } else { TRADES.live(p); if (x) render(); } } return W.jobLook(p, 0, dt); } if (p.kind === 'flame') { CRAFT.flameStep(p, dt); W.jobLook(p, p.heat >= CRAFT.FLAME[0] && p.heat <= CRAFT.FLAME[1] ? 1 : 0, dt); if (CRAFT.over(p)) jobEnd(); } else { p.t += dt; W.jobLook(p, CRAFT.hitPos(p), dt); } }
const hold = on => { if (job?.p.kind === 'flame' && !job.end) job.p.on = on; };

// ---------- friends ----------
const site = () => location.protocol === 'https:' && !globalThis.HOST ? location.href.split(/[?#]/)[0] + '#' : '';
function friends() {
  const s = S(); if (guest) return visiting(); return `<h2>Cook with friends</h2>
  ${ctx.co().friends()}${ST.card()}<div class="sheetlike stack"><h3>Pass the phone</h3><p class="small">Two to four cooks, one dish, the same picky judge. Nothing from your restaurant counts, only the plate.</p>${btn('duelnew', 'Start a cook-off', 'dark', wide)}</div>
  ${ONLINE.can() ? `<div class="sheetlike stack"><h3>Cook live, from anywhere</h3><p class="small">Two to four cooks, each on your own phone, the same dish at the same time. Open a kitchen and send your friends the code.</p>${ctx.co().on ? '' : net ? btn('netlobby', `Back to kitchen ${net.code}`, 'go', wide) : `<div class="two">${btn('netnew', 'Open a kitchen', 'dark')}${btn('netcode', 'I have a code')}</div>`}</div>` : '<p class="small">Cooking live over the internet works in the website version of the game.</p>'}
  ${LIVE.can() ? `<div class="sheetlike stack"><h3>On the same Wi-Fi, no server</h3><p class="small">Two phones, connected straight to each other. You send one message and they send one back.</p>${btn('livenew', 'Invite somebody', '', wide)}</div>` : ''}
  <div class="sheetlike stack"><h3>Send something</h3><p class="small">Cook one dish as well as you can and send the score for a friend to beat. Or send your restaurant, so they can look around and learn a recipe.</p><div class="two">${btn('duelsolo', 'Set a challenge')}${btn('sendplace', 'Send my place')}</div></div>
  <div class="sheetlike stack"><h3>Open what they sent</h3>${codeBox()}</div><p class="small dim">There is no account. What you send holds your cooking and your decorating, never your cash. Playing live passes the name you type, your dishes, your room and your scores through our server, which keeps none of it. A street is the exception: the server keeps your name, your place and your scores until you leave, or until nobody has visited for thirty days.</p>`;
}
const nameBox = '<label for="fn0">Your name, for the message<input id="fn0" type="text" maxlength="14" data-i="fname" data-k="0" autocomplete="off" placeholder="A friend"></label>';
const codeBox = () => `<label for="fcode">Paste the message here<textarea id="fcode" data-i="fcode" rows="3" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(code)}</textarea></label>${btn('fopen', 'Open it', 'dark', wide)}`;
function visiting() { const v = guest, took = S().me.took === S().day; return `<div class="row between"><h2>${esc(v.name)}</h2>${btn('goback', 'Go home', 'plain')}</div><p>${esc(TOWN.TYPES[v.state.biz.type].name)} in ${esc(v.city)}, open ${v.day} day${v.day === 1 ? '' : 's'}.</p>${v.fresh ? '<p class="small"><b>A good meal in somebody else’s place. You feel lighter.</b></p>' : ''}${v.dishes.length ? `<h3>On the menu</h3><p class="small">${took ? 'You learned something today. Come back tomorrow for more.' : 'They will teach you one dish a day.'}</p>${v.dishes.map((r, k) => { const have = S().recipes.some(x => x.comps.length === r.comps.length && x.comps.every(c => r.comps.some(y => y.ing === c.ing && y.m === c.m))); return `<div class="item row between"><div class="grow"><b>${esc(r.name)}</b><p class="small">${esc(r.comps.map(c => low(c.ing)).join(', '))}</p></div>${btn('borrowit', have ? 'Yours' : 'Learn it', '', can(!took && !have, `data-k="${k}"`))}</div>`; }).join('')}` : '<p class="small">Their menu is made of foods only they have. Go and ask.</p>'}`; }
function open(text) {
  const at = text.includes('FS1-s') || text.trim().length < 10 ? STREET.codeOf(text) : ''; if (at) { code = ''; return !ONLINE.can() ? toast('Streets work in the website version of the game.') : !S() ? toast('Open a restaurant of your own first, then move in.') : ST.joinSheet(at); }
  const k = text.includes('FS1-k') || text.trim().length < 8 ? ONLINE.codeOf(text) : ''; if (k) { code = ''; return ONLINE.can() ? joinSheet(k) : toast('Cooking live over the internet works in the website version of the game.'); }
  const v = LIVE.read(text); if (v) return liveIn(v); const x = F.read(text); if (!x) return toast('No code in that, or part of it is missing. Copy the whole message.'); code = ''; closeSheet();
  if (x.kind === 'r') { if (!S()) return toast('Open a restaurant of your own first, then go visiting.'); return tour(x); }
  showSheet(`<h2>${esc(x.name)} scored ${x.total}</h2><p>With ${esc(x.recipe.name)}: ${esc(x.recipe.comps.map(c => `${low(c.ing)}${c.m === 'R' ? '' : `, ${D.METHODS[c.m].name.toLowerCase()}`}`).join('; '))}.</p><p>Same dish, same judge. Beat it.</p>${nameBox}${btn('duelgo', 'Cook it', 'go')}${btn('closesheet', 'Not now', 'dark')}`); form = { names: [''], recipe: x.recipe, seed: x.seed, target: { n: x.name, total: x.total } };
}
function tour(x) { guest = x; x.fresh = F.visit(S()); page = 'friends'; ctx.toYou(); X.fx('door'); save(); look(); render(true); }
async function send(text, title, keep) {
  const link = site(), out = link ? `${title}\n${link}${text}` : `${title} Open From Scratch, go to Town, You, Friends, and paste this whole message.\n${text}`;
  try { if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ text: out }); return toast('Sent.'); } } catch (e) { if (e?.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(out); return toast('Copied. Paste it in a message to a friend.'); } catch { if (keep) { const b = document.createElement('div'); b.innerHTML = `<textarea rows="5" readonly aria-label="Message to send">${esc(out)}</textarea>`; document.querySelector('#sheet .stack')?.append(b); return toast('Copy the text at the bottom.'); } showSheet(`<h2>Copy this</h2><p class="small">Press and hold in the box, choose Select All, then Copy.</p><textarea rows="6" readonly aria-label="Message to send">${esc(out)}</textarea>${btn('closesheet', 'Done', 'go')}`); }
}

// ---------- two phones at once ----------
let live = null; const freshLive = o => (live = { me: '', them: '', step: '', out: null, ready: false, ...o });
const hears = { open() { if (!live) return; live.on = true; LIVE.say({ r: 1 }); X.fx('ding'); showSheet(`<h2>You and ${esc(live.them || 'your friend')} are connected</h2><p>You will both cook ${esc(live.recipe.name)}. Same judge. Start together.</p>${btn('livego', 'Start cooking', 'go')}`); }, say(m) { if (!live) return; if (m.step) live.step = m.step; if (m.total != null) { live.out = m; if (duel && duel.k) render(true); } }, lost() { if (!live) return; const was = live; live.gone = true; if (was.on) toast('The connection dropped. Finish your plate anyway.'); if (duel && duel.k) render(true); } };
function liveSheet() { showSheet(`<h2>Invite somebody</h2>${nameBox}<label for="fdish">What you both cook<select id="fdish" data-i="fdish">${dishes().filter(F.plain).map(r => `<option value="${esc(r.id)}" ${r.id === form.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>${btn('livemake', 'Make the invitation', 'go')}${btn('closesheet', 'Back', 'dark')}`); }
const waitSheet = () => showSheet(`<h2>Two messages and you are cooking</h2><p><b>1.</b> Send this to your friend. They have to be on the same Wi-Fi.</p>${btn('livesend', 'Send the invitation', 'dark', wide)}<p><b>2.</b> They send one back. Paste it here. Keep the game open while you wait.</p>${codeBox()}${btn('livestop', 'Never mind', 'plain')}`);
function liveIn(v) {
  code = ''; if (!LIVE.can()) return toast('This browser cannot connect two phones.');
  if (v.kind === 'a') { if (!live?.host) return toast('That is an answer to an invitation from another game. Make a new one.'); live.them = v.name; showSheet('<h2>Finding their phone</h2><p>This takes a few seconds.</p>' + btn('livestop', 'Stop', 'plain')); LIVE.accept(v.link)?.catch(() => { hears.lost(); }); const mine = live; setTimeout(() => { if (live === mine && !live.on) { showSheet(`<h2>Could not reach their phone</h2><p>Check that you are both on the same Wi-Fi, and not on a guest network. Then make a new invitation.</p>${btn('livestop', 'Back', 'go')}`); } }, 20000); return; }
  freshLive({ them: v.name, recipe: v.recipe, seed: v.seed, link: v.link }); form = { names: [''] }; showSheet(`<h2>${esc(v.name)} wants to cook against you</h2><p>${esc(v.recipe.name)}, both of you, at the same time.</p>${nameBox}${btn('livejoin', 'I am in', 'go')}${btn('livestop', 'Not now', 'dark')}`);
}
const pulse = p => { if (duel?.street) return 'Dish of the week'; if (net) return netPulse(p); if (live && live.sent !== p && LIVE.STEP[p]) { live.sent = p; LIVE.say({ s: p }); } return live?.on ? `${live.them} ${live.gone ? 'lost the connection' : LIVE.STEP[live.step || 'order']}` : ''; };

// ---------- two to four phones, anywhere ----------
let net = null, myName = ''; const SHORT = { order: 'at the ticket', prep: 'at the board', cook: 'at the stove', season: 'tasting', plate: 'plating', done: 'done' };
const others = () => [...net.all].filter(([id]) => id !== net.id), hosting = () => !net.id || net.id === Math.min(net.id, ...others().filter(([, p]) => !p.gone).map(([id]) => id)), newSeed = () => Math.floor(Math.random() * 1e9), netStop = () => { net = null; ONLINE.close(); };
const retell = () => { if (net.sent) ONLINE.say(['s', net.sent]); if (net.out) ONLINE.say(['t', net.out.parts]); }, tellDish = () => { if (net.recipe) ONLINE.say(['d', F.dishOut(net.recipe), net.seed]); };
const myBox = () => `<label for="nn">Your name, so they know it is you<input id="nn" type="text" maxlength="14" data-i="nname" value="${esc(myName)}" autocomplete="off" placeholder="A friend"></label>`;
function joinSheet(k = '') { if (ctx.co().on) return toast('You already have a kitchen open. Close that one first.'); net && netStop(); showSheet(`<h2>${k ? `Join kitchen ${k}` : 'Join a kitchen'}</h2>${k ? '' : '<label for="nc">The five letters they sent you<input id="nc" type="text" maxlength="40" data-i="ncode" autocapitalize="characters" autocomplete="off" spellcheck="false"></label>'}${myBox()}${btn('netjoin', 'Come in', 'go')}${btn('closesheet', 'Not now', 'dark')}`); form = { code: k }; }
function lobby() {
  const L = [...net.all].sort((a, b) => a[0] - b[0]), host = hosting(), mine = host && S() ? dishes().filter(F.plain) : []; if (net.recipe && host && mine.length && !mine.some(r => r === net.recipe)) mine.unshift(net.recipe);
  showSheet(`<div class="row between"><h2>Kitchen ${net.code}</h2><span>${L.length} of 4</span></div>${net.wait ? '<p><b>Getting the line back.</b></p>' : ''}<div class="sheetlike">${L.map(([id, p]) => `<p><b>${esc(p.n)}</b>${id === net.id ? ', you' : ''}</p>`).join('')}</div>
  ${host && mine.length ? `<label for="nd">What everybody cooks<select id="nd" data-i="ndish">${mine.map((r, k) => `<option value="${k}" ${r === net.recipe ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>` : net.recipe ? `<p>Everybody cooks <b>${esc(net.recipe.name)}</b>.</p>` : ''}
  ${L.length < 4 ? btn('netsend', 'Send the code', L.length < 2 ? 'go' : 'dark') : ''}${host ? L.length > 1 ? btn('netgo', 'Start cooking', 'go') : '<p class="small">Keep the game open. They show up here when they join.</p>' : `<p class="small">Waiting for ${esc(L[0][1].n)} to start.</p>`}${btn('netquit', 'Leave the kitchen', 'plain')}`); net.pick = mine;
}
const sorry = why => { showSheet(`<h2>Not this time</h2><p>${ONLINE.WHY[why] || ONLINE.WHY.off}</p>${btn('closesheet', 'Back', 'go')}`); };
const seen = () => { if (!net.on && !(duel && duel.k < duel.names.length)) lobby(); else if (duel?.k) render(true); };
const kitchen = {
  no(why) { net = null; sorry(why); }, wait() { if (net) { net.wait = true; if (!net.on) lobby(); } },
  open(m, back) {
    if (!net) return; if (m.kind) { net = null; return ctx.co().join(m, myName); } const had = net.all; net.wait = false; net.code = m.code; net.id = m.id; net.all = new Map(m.all.map(([id, n]) => [id, { ...had.get(id), n, gone: false }])); if (back && net.on) for (const [id, p] of had) if (!net.all.has(id)) net.all.set(id, { ...p, gone: true });
    if (net.on && !m.on) return kitchen.say({ k: 'o' }); if (net.on) { retell(); return seen(); } X.fx('ding'); if (hosting()) tellDish(); lobby();
  },
  say(m) {
    if (!net) return; const p = net.all.get(m.id);
    if (m.k === 'j') { net.all.set(m.id, { ...p, n: m.name, gone: false }); if (net.on) retell(); else { X.fx('ding'); if (hosting()) tellDish(); } seen(); }
    else if (m.k === 'l') { if (net.on && p) p.gone = true; else net.all.delete(m.id); seen(); }
    else if (m.k === 'd') { net.recipe = m.recipe; net.seed = m.seed; if (!net.on) seen(); }
    else if (m.k === 's') { if (p) p.step = m.step; }
    else if (m.k === 't') { if (p) p.out = { total: m.total, parts: m.parts }; if (duel?.k) render(true); }
    else if (m.k === 'o') { for (const [id, q] of net.all) q.gone ? net.all.delete(id) : (q.out = null, q.step = ''); Object.assign(net, { on: false, out: null, sent: '' }); if (hosting()) { net.seed = newSeed(); tellDish(); } seen(); }
    else if (m.k === 'g') { if (!net.recipe || (globalThis.GAME?.V && !duel)) { netStop(); return toast('They started without you.'); } Object.assign(net, { on: true, out: null, sent: '' }); for (const [id] of net.all) if (!m.ids.includes(id)) net.all.delete(id); X.fx('door'); form = { names: [net.all.get(net.id)?.n || myName], recipe: net.recipe, seed: net.seed }; begin(); }
  },
  lost(why) { if (!net) return; if (!net.on) { net = null; return sorry(why || 'off'); } net.dead = true; for (const [id, p] of net.all) if (id !== net.id && !p.out) p.gone = true; toast(why === 'today' ? ONLINE.WHY.today : 'The connection dropped. Finish your plate anyway.'); if (duel?.k) render(true); },
};
function enter(room) { net = { code: room, id: 0, all: new Map(), sent: '', out: null, ...(room ? {} : { recipe: dishes().find(F.plain), seed: newSeed() }) }; showSheet(`<h2>${room ? 'Knocking' : 'Lighting the stoves'}</h2><p>This takes a second or two.</p>${btn('netquit', 'Stop', 'plain')}`); ONLINE.enter(myName, room, kitchen); }
function netPulse(p) { if (net.sent !== p && SHORT[p]) { net.sent = p; ONLINE.say(['s', p]); } const L = others(); return net.wait ? 'Getting the line back' : L.length === 1 ? `${L[0][1].n} ${L[0][1].gone ? 'lost the connection' : LIVE.STEP[L[0][1].step || 'order']}` : L.map(([, q]) => `${q.n}: ${q.gone ? 'gone' : SHORT[q.step || 'order']}`).join(', '); }
function netView() {
  const me = net.out || duel.out[0], L = others(), wait = L.filter(([, p]) => !p.out && !p.gone), all = F.rank([{ n: net.all.get(net.id)?.n || myName, me: 1, ...me }, ...L.filter(([, p]) => p.out).map(([, p]) => ({ n: p.n, ...p.out }))]), done = !wait.length, tie = all.length > 1 && all[0].total === all[1].total, best = all[0];
  return `<div class="stack"><h2>${!done ? `Waiting for ${esc(wait.map(([, p]) => p.n).join(' and '))}` : all.length < 2 ? 'Everybody else left' : tie ? 'A dead heat' : best.me ? 'You win' : `${esc(best.n)} wins`}</h2><div class="sheetlike stack">${all.map((p, k) => `<div class="row between"><b>${k + 1}. ${esc(p.n)}${p.me ? ', you' : ''}</b><span class="big3t">${p.total}</span></div>`).join('')}${wait.map(([, p]) => `<div class="row between"><span>${esc(p.n)}</span><span class="small">${SHORT[p.step || 'order']}</span></div>`).join('')}</div><div class="sheetlike">${partsOf(me.parts)}</div>
  ${done && !net.dead && L.some(([, p]) => !p.gone) ? hosting() ? btn('netagain', 'Another round', 'dark', wide) : '<p class="small">Stay here if you want another round.</p>' : ''}${btn('duelend', done ? duel.away ? 'Done' : 'Back to your restaurant' : 'Do not wait', done ? 'go' : 'plain')}</div>`;
}

// ---------- the cook-off itself ----------
const dishes = () => { const s = S(), on = new Set(s.menu); return [...s.recipes].sort((a, b) => on.has(b.id) - on.has(a.id)); };
function setup(solo) { form = { names: solo ? [''] : ['', ''], solo, id: dishes().find(r => !solo || F.plain(r))?.id }; if (!form.id) return toast('You need a dish made only from ingredients everybody has. Learn one first.'); setupSheet(); }
function setupSheet() {
  const L = dishes().filter(r => !form.solo || F.plain(r)); showSheet(`<h2>${form.solo ? 'Set a challenge' : 'Who is cooking?'}</h2>${form.solo ? nameBox : `${form.names.map((n, k) => `<label for="fn${k}">Cook ${k + 1}<input id="fn${k}" type="text" maxlength="14" value="${esc(n)}" data-i="fname" data-k="${k}" autocomplete="off"></label>`).join('')}${form.names.length < 4 ? btn('dueladd', 'One more cook') : ''}`}<label for="fdish">What everybody cooks<select id="fdish" data-i="fdish">${L.map(r => `<option value="${esc(r.id)}" ${r.id === form.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>${btn('duelgo', form.solo ? 'Start cooking' : 'Tie your aprons', 'go')}${btn('closesheet', 'Back', 'dark')}`);
}
// a kitchen nobody owns: no crew, no practice, two burners, and a basket with everything in it
function neutral(r) { const s = S(), n = E.newGame({ name: 'The cook-off', cuisines: ['italian'], home: s?.home || 'newyork', seed: 11 }); n.custom = s?.custom || {}; n.day = s?.day || 5; n.guided = 0; n.seenHelp = { taught: 1 }; n.owned = ['burner2']; n.stats.served = 9; n.cash = s?.cash ?? 0; n.recipes = [r]; n.menu = [r.id]; if (s) { n.me.look = s.me.look; n.room.uniform = s.room.uniform; } for (const c of r.comps) n.pantry[c.ing] = 6; return n; }
function begin() {
  const f = form; if (!f) return; const r = f.recipe || S().recipes.find(r => r.id === f.id); if (!r) return; closeSheet(); leave(); form = null; const recipe = { ...r, id: r.id || 'friend', comps: r.comps.map(c => ({ ...c })) }; delete recipe.plated; delete recipe.like;
  duel = { names: f.names.length < 2 ? [f.names[0]] : F.cleanNames(f.names), solo: f.solo, street: f.street, recipe, seed: f.seed ?? Math.floor(Math.random() * 1e9), target: f.target, out: [], k: 0, away: !S() }; if (duel.away) W.buildRoom(neutral(recipe)); duel.names.length > 1 ? (ctx.go('duel', 'watch'), render(true)) : cook();
}
const cook = () => ctx.cookoff({ state: neutral(duel.recipe), recipe: duel.recipe, brief: F.brief(duel.seed) });
const judge = (made, custom) => (duel.last = F.score(duel.recipe, custom, made, F.brief(duel.seed).salt));
function turnDone() { const x = duel.last || { total: 0, parts: {} }; duel.last = null; duel.out.push({ n: duel.names[duel.k] || 'You', ...x }); duel.k++; if (live) { live.sent = 'done'; LIVE.say({ t: x.total, p: x.parts }); } if (net) { net.sent = 'done'; net.out = { parts: x.parts, total: x.total }; retell(); } if (duel.street) ST.done(x.parts, x.total); if (duel.k >= duel.names.length) X.fx('win'); ctx.go('duel', 'watch'); }
const partsOf = p => `<dl class="led">${Object.entries(F.PARTS).map(([k, l]) => `<dt>${l}</dt><dd>${p[k] || 0} of ${F.MOST[k]}</dd>`).join('')}</dl>`;
const result = () => { const x = duel.last; return `<div class="stack"><div class="row between"><h2>${duel.names.length > 1 ? esc(duel.names[duel.k]) : 'The judge has spoken'}</h2><span class="big">${x.total}</span></div><div class="sheetlike">${partsOf(x.parts)}</div><div class="foot">${btn('next', duel.k + 1 < duel.names.length ? 'Next cook' : 'See the result', 'go')}</div></div>`; };
function duelView() {
  const d = duel; if (d.k < d.names.length) return `<div class="stack"><h2>${esc(d.names[d.k])}, you are up</h2><p>${d.k ? `Pass the phone over. ${esc(d.out.at(-1).n)} scored ${d.out.at(-1).total}.` : 'Everybody cooks the same dish for the same judge.'}</p><div class="sheetlike"><b>${esc(d.recipe.name)}</b><p class="small">Listen to what the judge says about salt. Everybody hears the same thing.</p></div>${btn('duelcook', 'Start cooking', 'go')}${btn('duelend', 'Stop here', 'plain')}</div>`;
  if (d.street) return ST.result(partsOf); if (net) return netView();
  if (live && live.on && !live.out && !live.gone) return `<div class="stack"><div class="row between"><h2>Waiting for ${esc(live.them)}</h2><span class="big">${d.out[0].total}</span></div><p>Your plate is on the pass. Theirs is still in the kitchen.</p><div class="sheetlike">${partsOf(d.out[0].parts)}</div>${btn('duelend', 'Do not wait', 'plain')}</div>`; if (live?.out) d.target = { n: live.them, total: live.out.total, parts: live.out.parts };
  const all = F.rank([...d.out, ...(d.target ? [{ ...d.target, them: 1 }] : [])]), me = d.out[0], won = d.target && all[0].n === me.n && !all[0].them && me.total > d.target.total, tie = d.target && me.total === d.target.total;
  return `<div class="stack"><h2>${d.target ? tie ? 'A dead heat' : won ? `You beat ${esc(d.target.n)}` : `${esc(d.target.n)} keeps the title` : d.names.length > 1 ? `${esc(all[0].n)} wins` : `${me.total} out of 1,000`}</h2>${all.length > 1 ? `<div class="sheetlike stack">${all.map((p, k) => `<div class="row between"><b>${k + 1}. ${esc(p.n)}</b><span class="big3t">${p.total}</span></div>`).join('')}</div>` : ''}${d.names.length === 1 && Object.keys(me.parts).length ? `<div class="sheetlike">${partsOf(me.parts)}</div>` : ''}
  ${(d.solo || d.target) && !live && F.plain(d.recipe) ? btn('duelsend', d.target ? 'Send your score back' : 'Send it to a friend', 'dark', wide) : ''}${live ? '' : btn('duelagain', 'Cook it again', '', wide)}${btn('duelend', d.away ? 'Done' : 'Back to your restaurant', 'go')}</div>`;
}
const quit = () => { const away = duel?.away; duel = null; ST.end(); if (live) { live = null; LIVE.close(); } if (net) netStop(); ctx.go(away ? 'title' : 'hub', away ? 'street' : 'room'); if (!away) { W.buildRoom(S()); look(); } render(true); };

const A = {
  life(d) { page = d.id; G.reset(); guest = null; ctx.unselect(); look(); render(true); },
  dig() { const n = R.dig(S()); if (!n) return; X.fx('win'); toast(`${n[2]} is yours to plant.`); save(); look(); render(); }, frame() { if (!R.coldFrame(S())) return; X.fx('win'); toast('Winter is somebody else’s problem now.'); save(); look(); render(); },
  wet() { if (!R.water(S())) return; X.fx('shake'); toast('Everything looks happier.'); save(); look(); render(); }, seeds,
  sow(d) { const s = S(), n = d.n ? R.plantAll(s, d.id) : +R.plant(s, s.garden.beds.findIndex(b => !b), d.id); if (!n) return; X.fx('drop'); toast(`${n} bed${n === 1 ? '' : 's'} of ${low(d.id)}.`); save(); look(); render(); s.garden.beds.some(b => !b) ? seeds() : closeSheet(); },
  pickbed(d) { const r = R.pick(S(), +d.n); if (!r) return; X.fx('win'); toast(`${r.n} portions of ${low(r.id)}, straight to the kitchen.${r.care < .5 ? ' More water next time and you will get more.' : ''}`); save(); look(); render(); },
  gift(d) { const g = R.GIFTS[d.id], r = R.give(S(), d.id, +d.n); if (!r) return; X.fx(r === 'done' ? 'win' : 'cash'); save(); if (r === 'done') look(); render(); if (r === 'done') showSheet(`<h2>${esc(g.name)}: built</h2><p>${esc(g.text)}</p><p><b>${esc(g.gain)}</b></p>${btn('closesheet', 'Cut the ribbon', 'go')}`); },
  kid() { const k = R.scholarship(S()); if (!k) return; X.fx('win'); toast(`${k.n} starts in the fall. ${k.p[0].toUpperCase()}${k.p.slice(1)}.`); save(); render(); },
  copycat(d) { const r = R.answer(S(), d.id); if (!r) return; if (r === 'cash') return toast('Not enough cash.'); X.fx(r.up ? 'win' : 'sad'); save(); render(); showSheet(`<p>${esc(r.text)}</p>${btn('closesheet', 'Back to it', 'go')}`); },
  make(d) { if (R.canMake(S(), d.id)) startMake(d.id); }, makeagain() { startMake(job.id); }, makeback() { job = null; ctx.go('hub', 'room'); },
  mktrade(d) { const p = job?.p; if (!p || job.end || !TRADES.is(p.kind)) return; const x = TRADES.act(p, d.k); if (!x) return; X.fx(x.fx); if (x.say) toast(x.say); if (CRAFT.over(p)) jobEnd(); render(); },
  jhit() { const p = job?.p; if (!p || job.end || p.kind === 'flame') return; const s = CRAFT.strike(p); if (s == null) return; X.fx(s >= 70 ? 'push' : 'drop'); toast(s >= 92 ? 'Perfect.' : s >= 70 ? 'Good.' : s >= 40 ? 'A bit off.' : p.kind === 'toss' ? 'Too early. It folded on you.' : 'Way off.'); W.jobHit(p, s); if (CRAFT.over(p)) jobEnd(); render(); },
  livenew() { form = { names: [''], id: dishes().find(F.plain)?.id }; if (!form.id) return toast('You need a dish made only from ingredients everybody has.'); liveSheet(); }, livesend() { send(live.code, `Cook ${live.recipe.name} against me, right now, in From Scratch.`, true); }, livestop() { live = null; LIVE.close(); closeSheet(); },
  async livemake() { const r = S().recipes.find(r => r.id === form.id); if (!r) return; const me = form.names[0]; freshLive({ host: true, me, recipe: r, seed: Math.floor(Math.random() * 1e9) }); const mine = live; let link = null; try { link = await LIVE.invite(hears); } catch { } if (live !== mine) return; live.code = LIVE.inviteOut(me, live.seed, r, link); if (!live.code) { live = null; LIVE.close(); return toast('This phone will not open a connection. Check that you are on Wi-Fi.'); } waitSheet(); },
  async livejoin() { const me = form.names[0], mine = live; if (!mine) return; mine.me = me; let link = null; try { link = await LIVE.answer(mine.link, hears); } catch { } if (live !== mine) return; mine.code = LIVE.replyOut(me, link); if (!mine.code) { live = null; LIVE.close(); return toast('This phone will not open a connection. Check that you are on Wi-Fi.'); } showSheet(`<h2>Send this back</h2><p>Once ${esc(mine.them)} opens it, you are both in. Keep the game open.</p>${btn('livesend', 'Send your answer', 'go')}${btn('livestop', 'Never mind', 'plain')}`); },
  netnew() { if (!dishes().some(F.plain)) return toast('You need a dish made only from ingredients everybody has.'); showSheet(`<h2>Open a kitchen</h2><p>You get a code. Up to three friends can join with it.</p>${myBox()}${btn('netopen', 'Open it', 'go')}${btn('closesheet', 'Back', 'dark')}`); }, netopen() { enter(''); }, netcode() { joinSheet(); },
  netjoin() { const k = form?.code || ''; k ? enter(k) : toast('A kitchen code is five letters and numbers.'); }, netlobby() { if (net) lobby(); }, netquit() { netStop(); closeSheet(); if (duel) return quit(); if (S()) render(); },
  netsend() { send(ONLINE.tag(net.code), `Cook against me in From Scratch, right now. The kitchen is ${net.code}.`, true); }, netgo() { if (!ONLINE.say(['g'])) toast('One moment, getting the line back.'); }, netagain() { if (!ONLINE.say(['o'])) toast('One moment, getting the line back.'); },
  livego() { form = { names: [live.me], recipe: live.recipe, seed: live.seed }; begin(); },
  duelnew() { setup(false); }, duelsolo() { setup(true); }, dueladd() { form.names.push(''); setupSheet(); }, duelgo: begin, duelcook: cook, duelend: quit,
  duelagain() { const d = duel; d.k = 0; d.out = []; d.names.length > 1 ? render(true) : cook(); },
  duelsend() { const d = duel, c = F.challengeOut(d.names[0], d.out[0].total, d.seed, d.recipe); if (c) send(c, `I scored ${d.out[0].total} with ${d.recipe.name} in From Scratch. Beat it.`); },
  sendplace() { send(F.placeOut(S()), `Come and see ${S().name} in From Scratch.`); }, fopen() { open(code); }, fcodes() { showSheet(`<h2>From a friend</h2>${codeBox()}${btn('closesheet', 'Back', 'plain')}`); },
  goback() { guest = null; look(); render(true); }, borrowit(d) { const s = S(), r = F.borrow(s, guest.dishes[d.k], guest.name, ctx.newId()); if (!r) return; s.me.took = s.day; X.fx('win'); toast(`${r.name} is in your book.`); save(); render(); },
};
const I = { nname(e) { myName = e.value; }, ncode(e) { form.code = ONLINE.codeOf(e.value); }, ndish(e) { net.recipe = net.pick[+e.value] || net.recipe; net.seed = newSeed(); tellDish(); }, fcode(e) { code = e.value.slice(0, 20000); }, fname(e) { form.names[e.dataset.k] = e.value; }, fdish(e) { form.id = e.value; } };
return { nameBox: myBox, get myName() { return myName; }, send, A: { ...A, ...G.A, ...ST.A }, I: { ...I, ...G.I, ...ST.I }, G, pulse, you, room, leave, look, copyCard, makeCard, jobView, tick, hold, duelView, result, judge, turnDone, quit, open, get dueling() { return !!duel; }, get page() { return page; }, openYou() { guest = null; G.reset(); look(); } };
};
