// The things that wear out: burners, the fridge and the pipes. Look after them and they last. Ignore them and one goes, usually on a Friday.
(() => {
const has = Object.hasOwn, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), r2 = v => Math.round(v * 100) / 100, E = () => ENGINE;
// name | wear a night | wear a plate | price of a full service | call-out when it is already broken | what goes wrong | what it means
const GEAR = Object.fromEntries(`stove|Burners|.6|.42|34|30|A burner died in the night.|One burner fewer, and the heat jumps around.
fridge|Fridge|1.5|0|26|28|The fridge stopped. The milk knew first.|Food spoils as if you had no fridge.
pipes|Pipes and drains|1|.12|22|22|The sink is backing up onto the floor.|The place gets dirty twice as fast.`.split('\n').map(l => { const [id, name, night, plate, tune, call, news, means] = l.split('|'); return [id, { id, name, night: +night, plate: +plate, tune: +tune, call: +call, news, means }]; }));
const SAFE = 8, LOW = 40;
const owns = (s, id) => id !== 'fridge' || s.owned.includes('fridge');
const cond = (s, id) => { const v = s.biz.wear?.[id]; return Number.isFinite(v) ? clamp(v, 0, 100) : 100; };
const down = (s, id) => !!s.biz.broke?.[id] && owns(s, id);
const list = s => Object.values(GEAR).filter(g => owns(s, g.id));
const cost = (s, id) => Math.max(5, Math.round((100 - cond(s, id)) / 100 * GEAR[id].tune)) + (down(s, id) ? GEAR[id].call : 0);
const due = s => list(s).filter(g => down(s, g.id) || cond(s, g.id) < LOW).map(g => g.id);
const words = (s, id) => down(s, id) ? 'Broken' : cond(s, id) >= 75 ? 'Running well' : cond(s, id) >= LOW ? 'Getting tired' : 'About to go';
function service(s, id) {
  if (!has(GEAR, id) || !owns(s, id) || !down(s, id) && cond(s, id) > 95) return false; const c = cost(s, id); if (s.cash < c) return 'cash';
  s.cash = r2(s.cash - c); s.bills = r2((s.bills || 0) + c); (s.biz.wear ||= {})[id] = 100; if (s.biz.broke) delete s.biz.broke[id]; return true;
}
// After closing. It keeps its own dice, so a repair never changes who walks in tomorrow.
function night(s, plates) {
  const r = E().rng(s.seed * 7 + s.day * 131), news = [], w = s.biz.wear ||= {}, b = s.biz.broke ||= {};
  for (const g of list(s)) {
    if (b[g.id]) continue; w[g.id] = r2(clamp(cond(s, g.id) - g.night - g.plate * plates, 0, 100));
    if (s.day > SAFE && r() < (LOW - w[g.id]) / 90) { b[g.id] = true; news.push(`${g.news} ${g.means}`); }
  }
  if (down(s, 'pipes')) s.biz.clean = clamp(s.biz.clean - 7, 0, 100); return news;
}
function fix(s) { for (const p of [s, ...Object.values(s.away || {})]) { const b = p.biz, w = {}, k = {}; for (const id in GEAR) { if (Number.isFinite(b.wear?.[id])) w[id] = clamp(b.wear[id], 0, 100); if (b.broke?.[id]) k[id] = true; } b.wear = w; b.broke = k; } }
globalThis.UPKEEP = { GEAR, SAFE, LOW, cond, down, list, cost, due, words, service, night, fix };
})();
