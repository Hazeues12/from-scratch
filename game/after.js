// Screens for everything around the plate: tonight's decision, the kitchen floor, your own life, the evenings.
// The rules are in life.js. game.js hands over what these need.
globalThis.AFTER = ctx => {
const D = DATA, E = ENGINE, N = TOWN, L = LIFE, W = WORLD, X = SERVICES, { btn, bar, esc, usd, toast, render, save, showSheet } = ctx, S = () => ctx.S;
let sel = null, dish = null, drag = null, scene = null;

// ---------- the decision for tonight ----------
function planCard() {
  const s = S(); if (s.day < 2) return ''; const p = L.plan(s); if (L.kindOf(s) === 'chef' && p.on == null && (s.day < 8 || s.day % 3 !== 2)) return ''; if (!p.options.length && p.kind !== 'age') return '';
  const paid = p.on != null && L.planOf(s).paid > 0; return `<div class="sheetlike stack"><h3>${esc(p.title)}</h3><p class="small">${esc(p.text)}</p><div class="opts">${p.options.map(o => btn('plan', `<b>${esc(o.name)}</b><span>${o.cost ? usd(o.cost) : 'Free'}</span><small>${esc(o.text)}</small>`, '', `data-id="${esc(o.id)}" aria-pressed="${p.on === o.id}" ${paid && p.on !== o.id || s.cash < o.cost && p.on !== o.id ? 'disabled' : ''}`)).join('')}</div></div>`;
}
// ---------- the city you are in ----------
const low = i => DATA.ING[i].name.toLowerCase().replace(/\b(swiss|cajun|korean|thai|old bay)\b/g, w => w[0].toUpperCase() + w.slice(1)), names = (l, n = 9) => { const a = l.slice(0, n).map(i => low(i)); return a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0]; };
const cityText = id => { const L = CITY.LOCAL[id]; return `<b>Known for:</b> ${esc(L.plate.toLowerCase())}. ${L.cheap.length ? `Good prices on ${names(L.cheap)}. ` : ''}${CITY.SKY[L.sky].text}.`; };
const anyOf = g => g.length > 1 ? `${g.slice(0, -1).map(i => low(i)).join(', ')} or ${low(g.at(-1))}` : low(g[0]);
// three plates every city calls its own. Cook all three well and there is a plaque in it.
function platePart(p, k) {
  const s = S(), on = CITY.served(s).some(x => x[1] === k), ok = CITY.stand(s).k?.includes(k + 1), mine = s.recipes.find(r => CITY.whichPlate(s, r) === k), full = s.menu.length >= E.menuSlots(s), cost = ROOTS.freeLessons(s) ? 0 : CITY.LESSON;
  return `<div class="sheetlike stack"><div class="row between"><b>${esc(p.plate)}</b><span class="small">${ok ? 'Cooked it well' : on ? 'On your menu' : mine ? 'In your recipes' : ''}</span></div>${on ? '' : `<p class="small">${mine ? `Your ${esc(mine.name)} counts.${full ? ' Your menu is full. Swap it in under Kitchen.' : ''}` : `Any recipe counts if it has ${p.needs.map(anyOf).join('; ')}.${p.never ? ` Never ${low(p.never)}.` : ''}`}</p>${mine ? full ? '' : btn('menu', 'Put it on the menu', 'dark', `data-id="${mine.id}"`) : btn('citylearn', cost ? `Eat one and ask how, ${usd(cost)}` : 'Eat one and ask how', 'dark', `data-k="${k}" ${s.cash < cost ? 'disabled' : ''}`)}`}</div>`;
}
function cityCard() {
  const s = S(), L = CITY.here(s), st = CITY.stand(s), k = CITY.stepOf(st.v), next = CITY.STEPS[k + 1], have = CITY.onMenu(s), city = DATA.CITIES[L.id].name, kinds = CITY.served(s).map(x => x[1]);
  return `<details class="sheetlike fold" data-fold="city"><summary><b>${esc(L.plate)}</b><span>${have ? esc(CITY.STEPS[k][1]) : `${city} is waiting`}</span></summary><div class="stack"><p>${have ? `${kinds.length > 1 ? 'Your local dishes count' : `Your ${esc(have.name)} counts`}. Cook ${kinds.length > 1 ? 'them' : 'it'} well and the city warms to you.${(st.k || []).length < 3 ? ' Cook all three and there is a plaque in it.' : ''}` : `${city} judges a kitchen by three plates, and none of them are on your menu.`}</p>${bar(st.v)}<p class="small">${next ? `Next: ${next[1].toLowerCase()}. ${next[2]}` : 'You belong here now.'}${st.n ? ` ${st.n} served, best ${Math.round(st.best)}.` : ''}</p>
  ${CITY.plates(s).map(platePart).join('')}
  <p class="small">${L.cheap.length ? `Grown or landed nearby, so a quarter off: ${names(L.cheap)}. ` : ''}${CITY.SKY[L.sky].text}.</p></div></details>`;
}
const askCard = () => { const a = S().ask; return a ? `<div class="sheetlike stack hot"><h3>${esc(a.name)} wants a word</h3><p>${esc(a.name)} has been looking at an empty shop across town. They learned it all here, and they want to know if you will back them.</p><div class="chips">${btn('ask1', `Put in ${usd(L.STAKE)}`, 'dark', 'data-n="1"')}${btn('ask1', 'Ask them to stay', '', 'data-n=""')}</div><p class="small">Back them and they leave the crew, but send you a share every night for good. Ask them to stay and they will, for a while, and they will not forget it.</p></div>` : ''; };

// ---------- the kitchen ----------
const cookable = () => { const m = E.menuRecipes(S()); return m.find(r => r.id === dish) || m[0] || null; };
function kitchen() {
  const s = S(), r = cookable(), R = L.route(s, r), g = R.steps <= 7 ? 'Tight as a drum' : R.steps <= 12 ? 'Quick on your feet' : R.steps <= 21 ? 'A fair bit of walking' : 'You walk all night';
  return `<div class="row between"><div><h3>${g}</h3><p class="small">${r ? `${esc(r.name)}, start to finish` : 'An average plate'}</p></div><div class="steps"><b class="big">${R.steps}</b><span class="small">steps</span></div></div>
  ${E.menuRecipes(s).length > 1 ? `<div class="scrollx">${E.menuRecipes(s).map(x => btn('kitdish', esc(x.name), '', `data-id="${x.id}" aria-pressed="${r?.id === x.id}"`)).join('')}</div>` : ''}
  <div class="sheetlike"><ul>${L.kitchenNotes(s).map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>
  ${sel ? `<div class="sheetlike stack"><h3>${L.STATION[sel]}</h3><div class="arrows" role="group" aria-label="Move ${L.STATION[sel]}">${[['−1', 0, 'Left', -1], ['0', 0, 'Back', 0, -1], ['0', 0, 'Front', 0, 1], ['1', 0, 'Right', 1]].map(([, , l, x, y = 0]) => btn('kitmove', l, '', `data-x="${x}" data-y="${y}"`)).join('')}</div></div>` : '<p class="small">Drag a station to move it, or tap one and use the buttons. Drop it on another to swap them. Every step you save is time your guests do not wait, and it works for your crew too.</p>'}
  <div class="row">${btn('kitwalk', 'Watch the walk', 'dark grow')}${btn('kitreset', 'Start over')}</div>`;
}
const drawKitchen = () => { W.buildKitchen(S(), cookable()); W.markStation(sel); };
function put(id, x, y) { const r = L.moveStation(S(), id, x, y); if (r === 'front') toast('The pass stays on the front wall. It opens to the dining room.'); else if (r) { X.fx('drop'); save(); } sel = id; drawKitchen(); render(); return r; }
const down = e => { const id = W.pickStation(e); drag = id ? { id, x: e.clientX, y: e.clientY, on: false } : null; if (id) { sel = id; W.markStation(id); render(); } else if (sel) { const t = W.pickTile(e); if (t) put(sel, ...t); } return !!id; };
const move = e => { if (!drag) return; if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return; drag.on = true; W.floatStation(drag.id, e); };
const up = e => { const d = drag; drag = null; if (!d?.on) return; const t = W.pickTile(e); if (t) put(d.id, ...t); else drawKitchen(); };

// ---------- you ----------
const SKIN = ['#ffdfc4', '#f0c8a0', '#d9a066', '#b87a4b', '#8d5524', '#5c3a21'], HAIR = ['#24101f', '#4a2a1a', '#8a4a20', '#d9a640', '#c8402a', '#d9d4d6', '#7a2e8e', '#2aa39a'], STYLE = { short: 'Short', long: 'Long', bun: 'Bun', curly: 'Curly', locs: 'Locs', puffs: 'Puffs', bob: 'Bob', bald: 'Bald', scarf: 'Scarf', cap: 'Cap' }, ACC = { '': 'Nothing', glasses: 'Glasses', mustache: 'Mustache', earrings: 'Earrings', headphones: 'Headphones' };
function youCard() {
  const s = S(), m = s.me, h = L.HOMES[m.home], next = L.nextHome(s), look = W.myLook(s), dots = (k, list) => `<div class="chips">${list.map((c, i) => btn('look', '', 'dot', `data-k="${k}" data-v="${c}" style="background:${c}" aria-label="${k === 'skin' ? 'Skin' : 'Hair color'} ${i + 1}" aria-pressed="${look[k] === c}"`)).join('')}</div>`, pickOf = (k, o) => `<div class="chips">${Object.entries(o).map(([v, l]) => btn('look', l, '', `data-k="${k}" data-v="${v}" aria-pressed="${(look[k] || '') === v}"`)).join('')}</div>`;
  return `<div class="row between"><h2>You</h2><span>${L.feel(s)}</span></div><div class="sheetlike stack"><div class="score bars2"><span>Energy</span>${bar(m.energy)}<span>Stress</span>${bar(m.stress)}</div><p class="small">Rested and calm, your hands are steadier and the food is better. A manager’s night, an early night or good company all help.</p>
  <div class="stack"><div><b>${h[0]}</b><p class="small">${h[2]}</p></div>${next ? btn('home', `Move to ${next[0][0].toLowerCase()}${next[0].slice(1)}, ${usd(next[1])}`, 'dark', s.cash < next[1] ? 'disabled' : '') : ''}</div>${m.trophies ? `<p><b>${m.trophies} cook-off win${m.trophies === 1 ? '' : 's'}</b></p>` : ''}
  <p class="small">${m.flavors.length ? `<b>On your seasoning shelf:</b> ${m.flavors.map(f => L.FLAVOR[f][0].toLowerCase()).join(', ')}.` : 'Go out after closing to pick up new flavors for your seasoning shelf.'}</p>
  <details><summary><b>Change how you look</b></summary><div class="stack" style="margin-top:10px">${dots('skin', SKIN)}${dots('hair', HAIR)}${pickOf('style', STYLE)}${pickOf('acc', ACC)}</div></details></div>`;
}
const money = () => { const s = S(); return `<div class="sheetlike stack"><h3>The bank</h3>${s.loan ? `<p>You owe ${usd(s.loan.left)}. It takes ${usd(s.loan.per)} a night.</p>` : `<p class="small">Paid back over ${L.TERM} nights, with 12% on top. They lend on your reputation.</p>${L.LOANS.map(([n, rep], k) => `<div class="row between"><span>${usd(n)} <span class="small dim">${usd(n * 1.12 / L.TERM)} a night</span></span>${btn('borrow', L.canBorrow(s, k) ? 'Borrow' : s.tab >= 120 ? 'Pay the neighbors first' : `Needs ${rep} reputation`, '', `data-n="${k}" ${L.canBorrow(s, k) ? '' : 'disabled'} aria-label="Borrow ${n} dollars"`)}</div>`).join('')}`}${s.partners.length ? `<p class="small">${s.partners.map(p => `${esc(p.n)}’s place sends ${usd(p.k)} a night`).join('. ')}.</p>` : ''}<p class="small">Every seventh night the city takes 5% of what the week made.</p></div>`; };

// ---------- the crew, as people ----------
function crewLine(c, p, k) {
  const id = L.goalOf(c), g = L.GOALS[id], now = c.g || 0, pals = L.mates(p, c), foe = pals.find(x => x[1] < 0);
  return `<div><div class="row between small"><span>${c.won ? `<b>${esc(g[0])}. Done, and staying.</b>` : `<b>${esc(g[0])}</b>`}</span>${c.won ? '' : `<span>${g[1]}</span>`}</div>${c.won ? '' : bar(now / g[2] * 100)}</div>${pals.length ? `<p class="small">${pals.map(([o, b]) => b > 0 ? `Works well with ${esc(o.name)}` : `<b>Cannot stand ${esc(o.name)}</b>`).join('. ')}.</p>` : ''}${foe ? btn('peace', `Sit ${esc(c.name)} and ${esc(foe[0].name)} down, $15`, '', `data-k="${k}" ${S().cash < 15 ? 'disabled' : ''}`) : ''}`;
}
const guestLine = l => { const s = S(), h = L.habit(s, N.areaOf(s.place), l.k), m = L.recall(N.memory(s, l.k)), r = m && s.recipes.find(r => r.id === m.dish); return `Comes in ${L.dayWords(h.days)}${h.dry ? ', if it is dry' : ''}. Likes to sit ${L.PLACE[h.spot]}${L.hasSpot(s, h.spot) ? '' : ', but you do not have one'}.${r ? ` Last had the ${esc(r.name)}: ${m.sat >= 80 ? 'loved it' : m.sat >= 55 ? 'liked it' : 'did not like it'}.` : ''}`; };

// ---------- after closing ----------
function evening() {
  const s = S(); if (scene) return `<div class="stack"><h2>${esc(scene.title)}</h2><p>${esc(scene.text)}</p>${scene.gain ? `<div class="sheetlike"><b>${esc(scene.gain)}</b></div>` : ''}<div class="foot">${btn('bed', `Sleep, on to day ${s.day}`, 'go')}</div></div>`;
  return `<div class="stack"><div class="row between"><h2>The rest of the night</h2><span>${L.feel(s)}</span></div><p class="small">One thing, then bed. Going out costs you some sleep.</p><div class="opts">${L.evenings(s).map(o => btn('goout', `<b>${esc(o.name)}</b><span>${o.cost ? usd(o.cost) : ''}</span><small>${esc(o.text)}</small>`, '', `data-id="${o.id}" data-n="${esc(o.who ?? '')}" ${o.off ? 'disabled' : ''}`)).join('')}</div><div class="foot">${btn('bed', 'Never mind, go to bed', 'dark', 'style="width:100%"')}</div></div>`;
}
const nightFoot = () => { const s = S(); return `<div class="foot stack">${btn('morning', `Sleep, on to day ${s.day}`, 'go')}<div class="two">${btn('evening', 'Go out tonight', '')}${btn('early', 'Early night', '')}</div></div>`; };
const sleep = early => { if (L.sleep(S(), early) === 'late') toast('You slept through the alarm. It will be a quiet one tonight.'); save(); };

const A = {
  plan(d) { const r = L.choose(S(), d.id); if (r === 'cash') return toast('Not enough cash.'); if (r) { X.fx('ding'); save(); render(); } },
  ask1(d) { const n = S().ask?.name, r = L.answerAsk(S(), !!d.n); if (r === 'cash') return toast(`That takes ${usd(L.STAKE)}.`); if (r) { X.fx(r === 'backed' ? 'win' : 'tap'); toast(r === 'backed' ? `${n} hugged everybody twice. You own a piece of something new.` : `${n} is staying. They went quiet about it.`); W.drawStaff(S()); } save(); render(); },
  peace(d) { const s = S(), c = s.crew[d.k]; if (s.cash < 15) return; const o = L.makePeace(s, c); if (!o) return; s.cash = E.round2(s.cash - 15); s.bills = E.round2((s.bills || 0) + 15); X.fx('win'); toast(`Two coffees later, ${c.name} and ${o.name} are speaking again.`); save(); render(); },
  kitdish(d) { dish = d.id; drawKitchen(); render(); }, kitwalk() { W.walkKitchen(); }, kitreset() { const s = S(); delete s.biz.kit; sel = null; drawKitchen(); save(); render(); }, kitmove(d) { const [x, y] = L.kitOf(S())[sel]; put(sel, x + +d.x, y + +d.y); },
  home() { const h = L.buyHome(S()); if (h) { X.fx('win'); toast(`${h[0]}. You sleep better already.`); save(); render(); } }, look(d) { const s = S(); s.me.look = { ...(s.me.look || {}), [d.k]: d.v }; save(); render(); },
  borrow(d) { if (L.borrow(S(), +d.n)) { X.fx('cash'); toast('The money is in the till. So is the paperwork.'); save(); render(); } },
  morning() { sleep(); ctx.home(); }, early() { sleep(true); ctx.home(); }, bed() { scene = null; sleep(); ctx.home(); }, evening() { scene = null; W.buildBlock(S()); ctx.go('evening', 'night'); },
  goout(d) { const r = L.goOut(S(), d.id, d.n); if (!r) return; if (r.contest) return ctx.contest(); scene = r; X.fx('door'); save(); render(true); },
};
A.citylearn = d => { const r = CITY.learn(S(), +d.k || 0); if (!r) return; toast(`${r.name} is in your book.`); save(); render(true); };
return { cityCard, cityText, planCard, askCard, kitchen, youCard, money, crewLine, guestLine, evening, nightFoot, sleep, A, down, move, up, openKitchen() { sel = null; drawKitchen(); W.setView('kitchen'); }, closeKitchen() { sel = null; }, contestDone(r) { scene = { title: ['You won the cook-off', 'Second place', 'Third place'][r.at], text: `${r.all.map((x, k) => `${k + 1}. ${x.n}, ${x.v}`).join('. ')}. ${['They made you hold the big spoon for the photograph.', 'Close. The judge asked for your recipe.', 'The judge was kind about it, which was worse.'][r.at]}`, gain: r.prize ? `${usd(r.prize)} in prize money.` : 'Next one is in two weeks.' }; } };
};
