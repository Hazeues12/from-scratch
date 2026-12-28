// A street of your own: up to twelve friends whose restaurants stand side by side, and one dish a week that everybody cooks for the same judge.
// The street lives on the server (server/street.mjs), so nobody has to be online at the same time. online.js does the talking. Everything that comes back is checked here.
(() => {
const D = globalThis.DATA, E = globalThis.ENGINE, F = globalThis.FRIENDS, N = globalThis.TOWN, has = Object.hasOwn, obj = v => v && typeof v === 'object' && !Array.isArray(v), CODE = /^[A-HJKMNP-Z2-9]{7}$/, TRIES = 3, FULL = 12;
const int = (v, a, b) => Number.isFinite(v) ? Math.max(a, Math.min(b, Math.round(v))) : a, word = (v, n, d) => E.text(typeof v === 'string' ? v.replace(/[<>"`]/g, '') : '', n) || d;
const codeOf = t => { const m = String(t ?? '').match(/FS1-s([A-Z2-9]{7})(?![A-Za-z0-9])/); if (m && CODE.test(m[1])) return m[1]; const b = String(t ?? '').trim().toUpperCase().replace(/[\s-]/g, ''); return CODE.test(b) ? b : ''; }, tag = c => `FS1-s${c}`;
// the same dish and the same judge for everybody in the same week
const weekOf = ms => Math.floor((Math.floor(ms / 864e5) + 3) / 7), seedOf = w => N.hash('street week ' + w) >>> 0, daysLeft = ms => 7 - (Math.floor(ms / 864e5) + 3) % 7;
const POOL = D.STARTERS.filter(F.plain).filter(r => r.comps.length > 2), dish = w => F.dishIn(F.dishOut(POOL[seedOf(w) % POOL.length]));
const profile = s => ({ r: s.name, c: E.spot(s).city ? s.place.split('~')[0] === 'home' ? s.home : s.place.split('~')[0] : s.home, t: s.biz.type, d: s.day, p: Math.round(s.rep) });
function view(v) {
  if (!obj(v) || !CODE.test(v.c) || !Array.isArray(v.m) || !Number.isInteger(v.w)) return null; const id = x => Number.isInteger(x) && x > 0 && x < 1e6;
  const m = v.m.slice(0, FULL).filter(x => Array.isArray(x) && id(x[0])).map(x => ({ id: x[0], n: word(x[1], 14, 'A friend'), place: word(x[2], 28, 'A restaurant'), city: has(D.CITIES, String(x[3])) ? x[3] : 'newyork', type: has(N.TYPES, String(x[4])) ? x[4] : 'restaurant', day: int(x[5], 1, 99999), rep: int(x[6], 0, 100), best: int(x[7], 0, 1000), tries: int(x[8], 0, TRIES), wins: int(x[9], 0, 9999), open: x[10] === 1 }));
  const me = m.find(x => x.id === v.me); if (!me) return null; const l = obj(v.l) && Number.isInteger(v.l.w) && Array.isArray(v.l.l) ? { w: v.l.w, l: v.l.l.slice(0, FULL).filter(Array.isArray).map(x => ({ id: int(x[0], 0, 1e6), n: word(x[1], 14, 'A friend'), best: int(x[2], 0, 1000) })) } : null;
  return { code: v.c, week: v.w, boss: v.f, me, all: m.sort((a, b) => b.best - a.best || b.wins - a.wins || a.id - b.id), last: l?.l.length ? l : null };
}
// what last week was worth, once: the prize goes to the best plate, and a little to everybody who cooked. A street of one has nobody to beat
function prize(s, v) { const k = s.street, l = v.last; if (!k || !l || !(l.w > (k.w || 0))) return null; k.w = l.w; const mine = l.l.find(x => x.id === v.me.id); if (!mine || l.l.length < 2) return null; const won = mine.best === l.l[0].best, cash = won ? 50 : 10; s.cash = E.round2(s.cash + cash); if (won) s.rep = Math.min(100, s.rep + 2); return { won, cash, place: 1 + l.l.filter(x => x.best > mine.best).length, of: l.l.length }; }
// two of them stand next to you when you look at your restaurant from outside
const near = v => v.all.filter(x => x.id !== v.me.id).slice(0, 2).map(x => ({ name: x.place, type: x.type }));

function ui(ctx) {
const { btn, esc, usd, toast, render, save, showSheet, closeSheet, X } = ctx, wide = 'style="width:100%"', S = () => ctx.S, O = globalThis.ONLINE; let now = null, code = '', run = null, sent = '', busy = false;
const WHY = { nostreet: 'There is no street with that code. Check it with the person who sent it.', streetfull: 'That street has twelve restaurants already.', moved: 'You are not on that street any more.', tries: 'You have used all three tries this week.', late: 'That try ran out, or came back faster than anybody can cook. It still counts as one of your three.', noplace: 'They have not opened their doors to the street yet.' }, why = w => WHY[w] || O.WHY[w] || O.WHY.off;
const days = () => { const n = daysLeft(Date.now()); return n === 1 ? 'Last day' : `${n} days left`; };
const oops = w => { if (w === 'moved' || w === 'nostreet') { if (S()?.street) { delete S().street; save(); } now = null; } showSheet(`<h2>Not this time</h2><p>${why(w)}</p>${btn('closesheet', 'Back', 'go')}`); render(); };
async function ask(m, at = S().street.c) { const r = await O.ask(at, m); return r[0] === 'x' ? { no: r[1] } : r; }
const mine = (k, ...rest) => { const s = S().street; return ask([k, s.id, s.k, ...rest]); };
const got = r => { const v = view(r); if (!v) return false; now = v; const s = S(), p = prize(s, v); s.streetWeek = { w: v.week, n: v.me.tries, b: v.me.best }; s.street.near = near(v); save(); ctx.street(); if (p) { X.fx('win'); toast(p.won ? `Best plate on the street last week. ${usd(p.cash)} and the talk of the town.` : `You came ${p.place} of ${p.of} last week. ${usd(p.cash)} for cooking.`); } return true; };
const once = async f => { if (busy) return; busy = true; try { await f(); } finally { busy = false; } };
const wait = t => showSheet(`<h2>${t}</h2><p>This takes a second or two.</p>${btn('closesheet', 'Stop', 'plain')}`);
async function visit() { const s = S(), mineNow = s.street; wait('Walking down your street'); const pl = F.placeData(s, E.menuRecipes(s).filter(F.plain).slice(0, 6)), t = JSON.stringify(pl), r = await mine('see', profile(s), t === sent ? 0 : pl); if (S() !== s || s.street !== mineNow || ctx.sheet.hidden) return; if (r.no) return oops(r.no); sent = t; got(r[1]) ? sheet() : oops('hello'); render(); }
function sheet() {
  const v = now, d = dish(v.week), left = TRIES - v.me.tries, boss = v.boss === v.me.id, alone = v.all.length < 2;
  showSheet(`<div class="row between"><h2>Your street</h2><span>${v.all.length} of ${FULL}</span></div>
  <div class="sheetlike stack hot"><div class="row between"><h3>Dish of the week</h3><span>${days()}</span></div><p><b>${esc(d.name)}</b>. Everybody cooks it for the same judge. Your best plate counts.</p>${left ? btn('streetcook', `Cook it, ${left} ${left === 1 ? 'try' : 'tries'} left`, 'go') : '<p class="small">You have had your three tries. A new dish comes on Monday.</p>'}</div>
  <div class="sheetlike stack">${v.all.map((m, k) => `<div class="row between"><div class="grow"><b>${m.best ? `${k + 1}. ` : ''}${esc(m.n)}${m === v.me ? ', you' : ''}</b><p class="small">${esc(m.place)}, ${esc(D.CITIES[m.city].name)}, day ${m.day}${m.wins ? `. Won ${m.wins} week${m.wins === 1 ? '' : 's'}` : ''}</p></div><span class="big3t">${m.best || ''}</span>${m === v.me ? '' : btn('streetgo', 'Visit', '', `data-id="${m.id}" ${m.open ? '' : 'disabled'} aria-label="Visit ${esc(m.place)}"`)}</div>`).join('')}</div>
  ${v.last ? `<p class="small">Last week: ${v.last.l.slice(0, 3).map((x, k) => `${k + 1}. ${esc(x.n)}, ${x.best}`).join('. ')}.</p>` : ''}${alone ? '<p>It is quiet here. Send the code to your friends, and their restaurants move in next to yours.</p>' : ''}
  ${v.all.length < FULL ? btn('streetsend', 'Send the code', alone ? 'go' : 'dark') : ''}${btn('closesheet', 'Done', alone ? 'dark' : 'go')}${boss && !alone ? btn('streetkeys', 'Ask somebody to leave', 'plain') : ''}${btn('streetquit', 'Leave the street', 'plain')}`);
}
const card = () => { if (!O.can() || !S()) return ''; const k = S().street; return `<div class="sheetlike stack"><h3>${k ? 'Your street' : 'A street with your friends'}</h3><p class="small">${k ? `This week everybody cooks ${esc(dish(weekOf(Date.now())).name)}. ${days()}.` : 'Your restaurants side by side, and one dish a week that everybody cooks. Nobody has to play at the same time.'}</p>${k ? btn('streetopen', 'Go to the street', 'go', wide) : `<div class="two">${btn('streetnew', 'Start a street', 'dark')}${btn('streetcode', 'I have a code')}</div>`}</div>`; };
const joinSheet = (k = '') => { code = k; showSheet(`<h2>${k ? `Move onto street ${k}` : 'Move onto a street'}</h2>${S().street ? '<p>You are on a street already. This moves you off it.</p>' : ''}${k ? '' : '<label for="sc">The seven letters they sent you<input id="sc" type="text" maxlength="60" data-i="scode" autocapitalize="characters" autocomplete="off" spellcheck="false"></label>'}${ctx.nameBox()}<p class="small">Everybody on the street can see that name, your restaurant and your scores. They stay on our server until you leave.</p>${btn('streetjoin', 'Move in', 'go')}${btn('closesheet', 'Not now', 'dark')}`); };
// the week's three tries and best plate move with you, whichever street you are on
const mineSoFar = s => s.streetWeek?.w === weekOf(Date.now()) ? [s.streetWeek.n, s.streetWeek.b] : [0, 0];
async function join(at) {
  const s = S(), old = s.street, who = ctx.myName(); wait(at === 'new' ? 'Naming the street' : 'Moving in'); const r = await ask(['join', who, profile(s), ...mineSoFar(s)], at); if (r.no) return oops(r.no === 'moved' ? 'hello' : r.no); const v = r[0] === 'me' && view(r[3]); if (!v || !Number.isInteger(r[1]) || typeof r[2] !== 'string') return oops('hello');
  if (old) O.ask(old.c, ['out', old.id, old.k, old.id]); s.street = { c: v.code, id: r[1], k: r[2].slice(0, 20), w: v.week - 1 }; sent = ''; save(); if (S() !== s) return; X.fx('win'); await visit();
}
// the try is over. The score waits here until the server has it
async function done(parts, total) { if (!run) return; run.parts = parts; run.total = total; run.say = 'Sending your score'; const r0 = run, r = await mine('sc', run.t, parts); if (run !== r0) return; if (r.no) { run.say = ['late', 'tries', 'moved', 'nostreet'].includes(r.no) ? why(r.no) : ''; run.again = !run.say; if (run.again) run.say = 'The score did not get through.'; } else { run.again = false; run.say = got(r[1]) ? 'ok' : ''; } render(true); }
function result(partsOf) {
  const me = run, ok = me.say === 'ok', k = ok ? now.all.findIndex(m => m === now.me) + 1 : 0, left = ok ? TRIES - now.me.tries : 0;
  return `<div class="stack"><div class="row between"><h2>${ok ? me.total >= now.me.best ? 'Your best this week' : 'Not your best one' : 'The judge has spoken'}</h2><span class="big">${me.total}</span></div><p>${ok ? now.all.length > 1 ? `You are ${k} of ${now.all.length} on the street. Your best is ${now.me.best}.` : `Your best is ${now.me.best}. Now get somebody to beat it.` : esc(me.say)}</p><div class="sheetlike">${partsOf(me.parts)}</div>${me.again ? btn('streetretry', 'Send it again', 'dark', wide) : ''}${left ? btn('streetcook', `Try again, ${left} left`, 'dark', wide) : ''}${btn('duelend', 'Back to your restaurant', 'go')}</div>`;
}
const A = {
  streetopen() { once(visit); }, streetnew() { code = 'new'; showSheet(`<h2>Start a street</h2><p>You get a code. Up to eleven friends can move in next to you.</p>${ctx.nameBox()}<p class="small">Everybody on the street can see that name, your restaurant and your scores. They stay on our server until you leave.</p>${btn('streetjoin', 'Start it', 'go')}${btn('closesheet', 'Not now', 'dark')}`); }, streetcode() { joinSheet(); },
  streetjoin() { code ? once(() => join(code)) : toast('A street code is seven letters and numbers.'); }, streetsend() { ctx.send(tag(now.code), `Come and open your restaurant next to mine in From Scratch. The street is ${now.code}.`); },
  streetgo(d) { once(async () => { const r = await mine('pl', +d.id); if (r.no) return toast(why(r.no)); let p = null; try { p = obj(r[1]) ? F.placeIn(r[1]) : null; } catch { } if (!p) return toast(why('noplace')); closeSheet(); ctx.tour(p); }); },
  streetcook() { once(async () => { const r = await mine('go'); if (r.no) return r.no === 'tries' ? toast(why('tries')) : oops(r.no); const w = Number.isInteger(r[2]) ? r[2] : weekOf(Date.now()), s = S(), k = s.streetWeek; s.streetWeek = k?.w === w ? { ...k, n: k.n + 1 } : { w, n: 1, b: 0 }; save(); run = { t: String(r[1]), week: w, say: '' }; ctx.cook({ names: [''], recipe: dish(w), seed: seedOf(w), street: true }); }); }, streetretry() { if (run?.again) { run.again = false; done(run.parts, run.total); render(true); } },
  streetkeys() { showSheet(`<h2>Who has to go?</h2>${now.all.filter(m => m !== now.me).map(m => btn('streetout', `${esc(m.n)}, ${esc(m.place)}`, '', `data-id="${m.id}"`)).join('')}<p class="small">Their score goes with them. They could come back with the code.</p>${btn('streetopen', 'Nobody', 'go')}`); },
  streetout(d) { once(async () => { const r = await mine('out', +d.id); if (r.no) return oops(r.no); got(r[1]) && sheet(); }); },
  streetquit() { showSheet(`<h2>Leave the street?</h2><p>Your name, your place and your scores come off the server. Your restaurant here stays as it is.</p>${btn('streetbye', 'Leave', 'dark')}${btn('closesheet', 'Stay', 'go')}`); },
  streetbye() { once(async () => { const r = await mine('out', S().street.id); if (r.no && r.no !== 'moved' && r.no !== 'nostreet') return oops(r.no); delete S().street; now = null; sent = ''; save(); ctx.street(); closeSheet(); toast('You moved away.'); render(); }); },
};
return { A, I: { scode(e) { code = codeOf(e.value); } }, card, joinSheet, done, result, end() { run = null; }, get now() { return now; } };
}
globalThis.STREET = { codeOf, tag, weekOf, seedOf, daysLeft, dish, profile, view, prize, near, ui, TRIES, FULL, POOL };
})();
