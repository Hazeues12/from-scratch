// Friendships between guests. People who eat alone get talking to somebody at the next table. If they keep turning up on the same nights they become friends,
// then come in together, and once in a while it turns into more than that. It all happens in your room, and the save remembers it.
(() => {
const N = () => globalThis.TOWN, P = globalThis.PEOPLE, E = () => globalThis.ENGINE, has = Object.hasOwn, obj = v => !!v && typeof v === 'object' && !Array.isArray(v);
// how many good nights each step takes
const STEP = [1, 2, 5, 9, 15], WORD = ['Said hello to', 'Friends with', 'Close friends with', 'Seeing', 'Married to'], MOST = 30, PAIR = /^(\d{1,3})-(\d{1,3})$/;
const key = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`, at = (s, area) => s.bonds?.[area] || {};
// only somebody who usually comes alone has an empty chair across from them
const solo = (s, l) => N().WHO[l.who].party === 1;
const age = (s, l) => P.person(E().rng, l.seed, { who: l.who, name: l.name }).age;
// two grown people, near enough in age, and not already with somebody else. One pair in three has it in them
function spark(s, area, a, b) { const A = N().local(s, area, a), B = N().local(s, area, b), x = age(s, A), y = age(s, B); return N().hash(`spark${s.seed}${area}${key(a, b)}`) % 3 === 0 && x > 21 && y > 21 && Math.abs(x - y) < 14 && !Object.entries(at(s, area)).some(([k, v]) => v.st > 2 && k !== key(a, b) && k.split('-').some(q => +q === a || +q === b)); }
const of = (s, area, k) => Object.entries(at(s, area)).map(([q, v]) => { const [a, b] = q.split('-').map(Number); return a === k ? { k: b, ...v } : b === k ? { k: a, ...v } : null; }).filter(Boolean).sort((a, b) => b.st - a.st || b.n - a.n);
// somebody is on their way over. Do they bring a friend?
function brings(s, area, k, seen, r) { const L = of(s, area, k).filter(x => x.st > 0 && !seen.has(x.k) && (N().memory(s, x.k, area)?.[1] ?? 50) >= 40); return L.length && r() < .5 + L[0].st * .12 ? { ...N().local(s, area, L[0].k), st: L[0].st } : null; }
const NEWS = [null,
  ['Two of your guests are friends now', '{a} and {b} keep ending up at tables side by side. Tonight they pushed the tables together.'],
  ['They have a usual table', '{a} and {b} never sat with anybody before this place. Now they save each other a chair.'],
  ['Something is going on at table four', '{a} and {b} stayed until closing. They were not eating. They were not even pretending to.'],
  ['They want to do it here', '{a} and {b} are getting married. They met over your food, so they rented the whole room for the party, and paid for it.']];
// the end of a night. log: one row for each table, k and k2 are the neighbors who sat there
function mingle(s, log) {
  const n = N(), area = n.areaOf(s.place), r = n.rnd('mingle', s.seed, s.day, area), B = ((s.bonds ||= {})[area] ||= {}), out = [], name = k => n.local(s, area, k).name;
  const grow = (a, b, by) => {
    const q = key(a, b), v = B[q] ||= { n: 0, st: 0, day: s.day }, was = v.st; v.n = Math.max(0, Math.min(60, v.n + by)); v.day = s.day;
    if (!v.n) { delete B[q]; if (was) out.push(['They are not speaking', `${name(a)} and ${name(b)} had a bad dinner and a worse walk home. They will come in on their own for a while.`]); return; }
    const to = v.st + 1; if (to < STEP.length && v.n >= STEP[to] && (to < 3 || was > 2 || spark(s, area, a, b))) { v.st = to; out.push(NEWS[to].map(t => t.replace('{a}', name(a)).replace('{b}', name(b)))); if (to === 4) { s.rep = E().clamp(s.rep + 3, 0, 100); s.cash = E().round2(s.cash + 100); s.bills = E().round2((s.bills || 0) - 100); } }
  };
  const free = []; for (const x of log) { if (x.k == null || x.lost) continue; if (x.k2 != null) grow(x.k, x.k2, x.sat >= 55 ? 1 : x.sat < 35 ? -2 : 0); else if (x.ate && x.sat >= 50 && solo(s, n.local(s, area, x.k))) free.push(x.k); }
  // people who know each other sit together first. Then, some nights, two strangers get talking
  const used = new Set(); for (const a of free) for (const x of of(s, area, a)) if (free.includes(x.k) && !used.has(a) && !used.has(x.k)) { used.add(a); used.add(x.k); grow(a, x.k, 1); }
  const rest = free.filter(k => !used.has(k)); if (rest.length > 1 && r() < .85) { const a = rest.splice(Math.floor(r() * rest.length), 1)[0], b = rest[Math.floor(r() * rest.length)]; grow(a, b, 1); }
  const L = Object.entries(B); if (L.length > MOST) L.sort((a, b) => a[1].st - b[1].st || a[1].day - b[1].day).slice(0, L.length - MOST).forEach(([q]) => delete B[q]);
  return out;
}
// for the list of neighbors
const line = (s, area, k) => { const x = of(s, area, k)[0]; return x ? `${WORD[x.st]} ${N().local(s, area, x.k).name}. They met here.` : ''; };
const tie = st => P.TIES[st > 2 ? 'sweet' : 'regs'];
// the two of them, each looking the way they always look
function faces(s, g) { const one = (l, k) => P.person(E().rng, l.seed, { who: l.who, name: l.name, day: s.day, party: true }); return { tie: tie(g.with.st), people: [one(g.local || { seed: g.seed, who: g.who, name: g.face }), one(g.with)] }; }
function fix(s) { const out = {}; for (const [area, B] of Object.entries(obj(s.bonds) ? s.bonds : {}).slice(0, 80)) { if (!/^[\w-]{1,24}$/.test(area) || !obj(B)) continue; const c = {}; for (const [q, v] of Object.entries(B).slice(0, MOST)) { const m = q.match(PAIR); if (!m || +m[1] >= +m[2] || +m[2] >= N().HEADS || !obj(v) || !Number.isFinite(v.n)) continue; c[q] = { n: Math.max(1, Math.min(60, Math.floor(v.n))), st: Math.max(0, Math.min(4, Math.floor(+v.st || 0))), day: Math.max(0, Math.floor(+v.day || 0)) }; } if (Object.keys(c).length) out[area] = c; } s.bonds = out; }
globalThis.BONDS = { STEP, WORD, of, brings, mingle, line, faces, fix, tie, spark };
})();
