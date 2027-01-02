// How food cooks. A pan has heat, food has two sides and an inside, and each changes at its own speed.
// No drawing here, so Node can test it.
(() => {
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), HEAT = [.42, .68, 1], HEATS = ['Low', 'Medium', 'High'];
// brown and core: how fast each happens. faces: both sides brown at once, or one at a time. act: what a tap does.
const WAY = {
  G: { brown: 1.0, core: .15, flip: 1, act: 'Flip' }, P: { brown: .9, core: .153, flip: 1, act: 'Flip' },
  B: { brown: .62, core: .13, turn: 1, act: 'Turn it' }, D: { brown: .62, core: .2, both: 1, stick: .1, oil: 1, act: 'Shake it' },
  S: { core: .155, stick: .16, act: 'Stir' }, T: { core: .15, soft: 1 } };
const THROUGH = /chicken|turkey|pork|sausage|chorizo|bratwurst|bacon|ground|hen|quail/i, PINK = /beef|steak|lamb|duck|tuna|salmon|venison|bison|ribeye|sirloin|brisket/i;
const thick = i => ({ meat: { slab: 1.45, strip: .9, crumb: .7 }[i.shape] || 1.1, sea: i.shape === 'slab' ? .95 : .7, egg: .6, dairy: .6, starch: .85, legume: .9, sauce: .6, spice: .5, nut: .5 }[i.kind] || (i.shape === 'leaf' ? .5 : i.shape === 'slab' || i.shape === 'round' ? .95 : .8));
// ease widens every target: skill, better pans and friends all add to it
function start(m, foods, ease = 0, quick = false) {
  const t = foods.map(thick), T = Math.max(...t) * .6 + t.reduce((a, b) => a + b, 0) / t.length * .4, names = foods.map(f => f.name).join(' '), through = foods.some(f => f.kind === 'meat' && THROUGH.test(f.name)), pink = !through && foods.some(f => ['meat', 'sea'].includes(f.kind) && PINK.test(f.name)) && m !== 'S';
  return { m, w: WAY[m], thick: T, names, through, pink, ease, quick, heat: 1, temp: .5, side: [0, 0], down: 0, core: 0, stick: 0, grease: 0, time: 0, acts: 0, lo: (pink ? .58 : .84) - ease, hi: (pink ? 1.06 : 1.16) + ease };
}
function step(p, dt) {
  const w = p.w; p.time += dt; p.temp += (HEAT[p.heat] - p.temp) * Math.min(1, dt * (p.quick ? 2.4 : 1.2)); p.core += w.core * p.temp / p.thick * dt;
  if (w.brown) { const b = w.brown * Math.pow(Math.max(0, p.temp - .34), 1.5) * dt; if (w.both) { p.side[0] += b; p.side[1] += b; } else { p.side[p.down] += b; if (w.turn) p.side[1 - p.down] += b * .45; } }
  if (w.stick) p.stick = Math.min(2, p.stick + w.stick * p.temp * p.temp * 1.6 * dt); if (w.oil) p.grease = Math.min(1, p.grease + Math.max(0, .52 - p.temp) * .5 * dt); return p;
}
// a tap: flip, turn, shake or stir
function act(p) { p.acts++; if (p.w.flip || p.w.turn) p.down = 1 - p.down; p.stick = Math.max(0, p.stick - .9); return p; }
const GOLD = p => [.58 - p.ease, 1.14 + p.ease];
function score(p) {
  const [a, b] = GOLD(p); let s = 100 - Math.max(0, p.lo - p.core) * (p.through ? 240 : 170) - Math.max(0, p.core - p.hi) * (p.w.soft ? 170 : 120);
  if (p.w.brown) for (const v of p.side) s -= Math.max(0, a - v) * 42 + Math.max(0, v - b) * 75; s -= Math.max(0, p.stick - 1) * 45 + p.grease * 45; return Math.round(clamp(s, 5, 100));
}
const sideWord = (p, v) => { const [a, b] = GOLD(p); return v < .22 ? 'Pale' : v < a ? 'Turning gold' : v <= b ? 'Golden' : v < b + .3 ? 'Getting dark' : 'Burning'; };
const coreWord = p => p.core < .3 ? 'Raw inside' : p.core < p.lo ? 'Not there yet' : p.core <= p.hi ? (p.pink && p.core < .9 ? 'Pink and juicy' : p.w.core && p.m === 'S' ? 'Tender' : 'Cooked through') : p.w.soft ? 'Going soft' : 'Drying out';
// good: 0 not yet, 1 right, 2 past it. The screen turns these into color.
const grade = (v, a, b) => v < a ? 0 : v <= b ? 1 : 2;
function read(p) { const [a, b] = GOLD(p), out = [{ k: 'Inside', w: coreWord(p), g: grade(p.core, p.lo, p.hi) }]; if (p.w.flip || p.w.turn) out.unshift({ k: p.w.flip ? 'Underside' : 'Hot side', w: sideWord(p, p.side[p.down]), g: grade(p.side[p.down], a, b) }, { k: p.w.flip ? 'Top' : 'Other side', w: sideWord(p, p.side[1 - p.down]), g: grade(p.side[1 - p.down], a, b) }); else if (p.w.both) out.unshift({ k: 'Crust', w: sideWord(p, p.side[0]), g: grade(p.side[0], a, b) }); if (p.w.stick && p.stick > .75) out.push({ k: p.m === 'S' ? 'Bottom' : 'Basket', w: p.stick > 1 ? 'Sticking' : p.m === 'S' ? 'Needs a stir' : 'Needs a shake', g: p.stick > 1 ? 2 : 0 }); return out; }
const tip = p => p.m === 'T' ? 'Steam is gentle. Lift it out before it goes soft.' : p.m === 'S' ? 'Keep it moving. High heat sticks.' : p.m === 'D' ? 'Hot oil crisps. Cool oil turns it greasy.' : p.thick > 1.15 ? 'Thick. Brown both sides, then turn it down to finish the inside.' : p.thick < .75 ? 'Thin. High heat browns it before it overcooks.' : 'Medium heat, and turn it once.';
// what went wrong or right, in one line
function verdict(p) { const s = score(p), [a, b] = GOLD(p); if (s >= 94) return 'Cooked perfectly.'; if (s >= 84) return p.w.brown && Math.max(...p.side) > b ? 'Nicely done, a shade dark.' : p.core > p.hi ? 'Nicely done, a moment long.' : 'Nicely done.'; if (p.core < p.lo - .02) return p.through ? 'Still raw inside. That one has to be cooked through.' : 'Still a little raw inside.'; if (p.w.brown && Math.max(...p.side) > b + .02) return 'Too dark on the outside.'; if (p.core > p.hi + .02) return p.w.soft ? 'Too soft. It stayed in too long.' : 'A bit dry. It stayed on too long.'; if (p.w.brown && Math.min(...p.side) < a - .02) return p.w.flip && p.side.some(v => v < .05) ? 'One side never touched the pan.' : 'Pale. It wanted more heat.'; if (p.grease > .1) return 'Greasy. The oil was too cool.'; if (p.stick > 1) return 'It caught on the bottom.'; return 'Nicely done.'; }

// ---------- dough. It springs back after each push, and wants the next one just as it does ----------
const PUSHES = 6, SPRING = .95, dough = () => ({ n: 0, t: SPRING, marks: [], need: PUSHES });
const puff = d => clamp(d.t / SPRING, 0, 1.6);
function push(d) { const t = d.t / SPRING, s = d.n ? Math.round(clamp(100 - Math.max(0, Math.abs(t - 1.08) - .2) * 150, 20, 100)) : 100; d.n++; d.t = 0; d.marks.push(s); return s; }
const kneaded = d => Math.round(d.marks.reduce((a, b) => a + b, 0) / Math.max(1, d.marks.length)), KNEAD = new Set(['dough', 'naan', 'pita', 'roti', 'paratha', 'gnocchi', 'dumplingwrap', 'puffpastry', 'flatbread']);
// how many cuts each shape takes
const cutsFor = i => ({ slab: 2, dice: 4, strip: 4, leaf: 4, ring: 3, round: 3 })[i.shape] || 3;
globalThis.STOVE = { HEATS, WAY, start, step, act, score, read, tip, verdict, thick, dough, push, puff, kneaded, KNEAD, PUSHES, cutsFor };
})();
