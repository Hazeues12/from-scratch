// The crew at work: what needs doing, who does it, how the body moves, and what they hold. world.js walks them around.
(() => {
const S = Math.sin, PI = Math.PI, STEEL = '#cfd6da', WOOD = '#b8743d', INK = '#2a1a2a';
// ---------- what to do next. No drawing, so Node can test it ----------
// lower goes first. A chore that is missing is not part of the job.
const ORDER = { server: { serve: 0, clear: 1, wipe: 2, wash: 4, mop: 5, dry: 6, sweep: 6 }, cleaner: { mop: 1, clear: 2, wash: 2, wipe: 3, sweep: 3, dry: 5 }, helper: { serve: 0, clear: 1, wash: 2, wipe: 3, mop: 3, sweep: 4 } };
const IDLE = { server: ['wipe', 'dry', 'wipe', 'wash'], cleaner: ['sweep', 'mop', 'window', 'wash', 'wipe'] };
const SECS = { serve: 1, clear: 1, wipe: 3.4, wash: 3.2, dry: 2.6, mop: 4.6, sweep: 4.2, window: 4.5 };
// chores: [{ kind, at: [x, z], by }]. Close and urgent wins. Returns one, or null.
function next(job, chores, at) { const o = ORDER[job]; if (!o) return null; let best = null, low = Infinity; for (const c of chores) { if (c.by || !(c.kind in o)) continue; const v = o[c.kind] * 4 + Math.hypot(c.at[0] - at[0], c.at[1] - at[1]) * .6 - (c.age || 0) * .15; if (v < low) { low = v; best = c; } } return best; }

// ---------- how each job looks: arms, legs and head. to(limb, x, z) eases a joint ----------
// down is 0, straight ahead is -1.57, straight up is -3.14
const POSE = {
  wash(u, q, to, [la, ra]) { const dip = Math.max(0, S(q * 1.1)); to(la, -.98 + dip * .16, .34); to(ra, -.98 + S(q * 7.5) * .1 + dip * .16, -.42 + Math.cos(q * 7.5) * .16); return .34; },
  dry(u, q, to, [la, ra]) { to(la, -1.28, .36 + S(q * 1.4) * .06); to(ra, -1.28 + S(q * 8) * .1, -.44 + Math.cos(q * 8) * .13); return .24; },
  mop(u, q, to, [la, ra]) { const s = S(q * 3.4); to(la, -1.05, .5 + s * .1); to(ra, -.72, -.42 + s * .16); if (u.tool) { u.tool.rotation.set(-.5, s * .25, s * .34); } u.sway = s * .12; return .3; },
  sweep(u, q, to, [la, ra]) { const s = S(q * 5.2), f = s > 0 ? s : s * .45; to(la, -1.05, .46 + f * .08); to(ra, -.72, -.4 + f * .14); if (u.tool) { u.tool.rotation.set(-.42 - f * .12, 0, f * .3); } u.sway = f * .08; return .32; },
  wipe(u, q, to, [la, ra]) { to(la, -.55, .3); to(ra, -.86 + S(q * 5.5) * .16, -.1 + Math.cos(q * 5.5) * .42); u.sway = Math.cos(q * 5.5) * .06; return .34; },
  window(u, q, to, [la, ra]) { to(la, -.4, .12); to(ra, -2.05 + S(q * 4.4) * .3, .02 + Math.cos(q * 4.4) * .4); u.sway = Math.cos(q * 4.4) * .05; return -.14; },
  chop(u, q, to, [la, ra]) { const go = S(q * .7) > -.6, c = go ? Math.abs(S(q * 8)) : 0; to(la, -1, .34); to(ra, -.92 - c * .24, -.24 + S(q * .7) * .08); return .32; },
  stir(u, q, to, [la, ra]) { const toss = Math.max(0, S(q * .9) - .8) * 5; to(la, -1 - toss * .3, .22); to(ra, -.98 + S(q * 4.6) * .13, -.24 + Math.cos(q * 4.6) * .17); return .3; },
  shake(u, q, to, [la, ra]) { const on = S(q * 1.2) > -.2; to(la, -.75, .24); to(ra, -1.5 + (on ? S(q * 17) * .13 : .3), -.26); return .26; },
  garnish(u, q, to, [la, ra]) { const p = (q * .55) % 1, d = p < .5 ? S(p * 2 * PI) : 0; to(la, -.92, .3); to(ra, -1.25 + d * .36, -.24 - d * .16); return .36; },
  carry(u, q, to, [la, ra]) { to(la, -1.12, .22); to(ra, -1.12, -.22); return 0; },
  stock(u, q, to, [la, ra]) { const p = (q * .3) % 1, up = p < .4 ? p / .4 : p < .6 ? 1 : p < .8 ? 1 - (p - .6) / .2 : 0; to(la, -.5 - up * 1.35, .2); to(ra, -.5 - up * 1.45, -.2); if (u.tool) u.tool.visible = p < .55; return .3 - up * .5; },
  check(u, q, to, [la, ra]) { const w = S(q * .8) > 0; to(la, -1.2, .4); to(ra, -1.16 + (w ? S(q * 13) * .04 : .3), -.42 + (w ? S(q * 5) * .05 : .2)); return w ? .34 : -.04; },
};
// walk the legs of the bus tray: arms stay up while the feet move
const HOLDS = new Set(['plates', 'dish']);

// ---------- what they hold. The hand is at 0,0,0 unless it hangs off the body ----------
const B = () => MODELS.builder(), done = (M, o) => { const m = M.done({ roughness: .5, ...o }); m.userData.live = true; return m; }, dish = (M, x, y, z, r = .17, a = 0) => M.c('#fffaf2', r, .025, x, y, z, a).c('#e8ddcc', r * .62, .028, x, y + .002, z, a);
// arm: which hand (0 left, 1 right). body: hangs in front of the chest instead.
const TOOL = {
  mop: { body: [0, 1.12, .3], make() { const M = B(); M.c('#c99a5a', .02, 1.02, 0, -.45, 0).c('#3f8fc0', .05, .06, 0, -.95, 0); for (let k = 0; k < 9; k++) M.c(k % 2 ? '#fff6e2' : '#e6d9bd', .022, .2, Math.cos(k * .7) * .075, -1.04, S(k * .7) * .075, S(k * .7) * .5, 0, -Math.cos(k * .7) * .5); return done(M); } },
  broom: { body: [0, 1.12, .3], make() { const M = B(); M.c('#dc3a24', .018, 1, 0, -.45, 0).b('#8a5a34', .3, .05, .08, 0, -.94, 0); for (let k = 0; k < 9; k++) M.b(k % 2 ? '#e8c05a' : '#d9a83f', .03, .14, .06, -.13 + k * .032, -1.03, 0); return done(M); } },
  cloth: { arm: 1, make() { const M = B(); M.b('#ffd23f', .2, .035, .16, .05, -.5, .02, .3).b('#ffe27a', .12, .03, .1, .08, -.52, .04, .5, .4); return done(M, { roughness: .95 }); } },
  scrub: { arm: 1, make() { const M = B(); M.b('#ffd23f', .13, .06, .09, .02, -.5, .06).b('#58a942', .13, .025, .09, .02, -.535, .06); return done(M, { roughness: .95 }); }, also: 'plate' },
  plate: { arm: 0, make() { const M = B(); dish(M, .1, -.52, .1, .17, -.6); return done(M, { roughness: .25 }); } },
  buff: { arm: 1, make() { const M = B(); M.b('#ffffff', .18, .03, .14, .02, -.5, .06, .4).b('#dc3a24', .18, .032, .02, .02, -.5, .1, .4); return done(M, { roughness: .95 }); }, also: 'plate' },
  plates: { body: [0, .94, .46], make() { const M = B(); for (let k = 0; k < 4; k++) dish(M, (k % 2) * .012, k * .034, 0, .18 - k * .006); M.c('#e2452e', .045, .1, .02, .16, 0); return done(M, { roughness: .3 }); } },
  knife: { arm: 1, make() { const M = B(); M.b(INK, .03, .11, .04, .03, -.5, .03).b('#e8edf0', .012, .24, .07, .03, -.66, .03); return done(M, { metalness: .4, roughness: .25 }); } },
  ladle: { arm: 1, make() { const M = B(); M.c(WOOD, .014, .34, .03, -.6, .05, .25).s(WOOD, .045, .06, .02, .03, -.77, .02); return done(M); } },
  shaker: { arm: 1, make() { const M = B(); M.c('#ffffff', .045, .13, .03, -.54, .03).c(STEEL, .047, .03, .03, -.62, .03); return done(M, { roughness: .2 }); } },
  sprig: { arm: 1, make() { const M = B(); M.s('#58a942', .035, .05, .02, .01, -.56, .05).s('#7cc95c', .025, .04, .02, .05, -.57, .04); return done(M); } },
  box: { body: [0, 1.2, .42], make() { const M = B(); M.b('#c99a62', .3, .22, .2, 0, 0, 0).b('#dc3a24', .31, .06, .205, 0, .02, 0); return done(M, { roughness: .9 }); } },
  board: { arm: 0, make() { const M = B(); M.b('#8a5a34', .24, .32, .02, .14, -.52, .05, -.9).b('#fffaf2', .2, .27, .024, .14, -.518, .055, -.9); return done(M); }, also: 'pen' }, pen: { arm: 1, make() { const M = B(); M.c('#2d62b8', .012, .15, .02, -.52, .06, .5); return done(M); } },
  flyers: { arm: 0, make() { const M = B(); M.b('#ffc52e', .16, .02, .22, .03, -.5, .06).b('#fff3dc', .15, .022, .21, .04, -.5, .06, 0, .2); return done(M); } },
};
const USE = { wash: 'scrub', dry: 'buff', mop: 'mop', sweep: 'broom', wipe: 'cloth', window: 'cloth', chop: 'knife', stir: 'ladle', shake: 'shaker', garnish: 'sprig', stock: 'box', check: 'board' };
// put a tool in somebody's hands. drop(o) is world.js's way of throwing a model away
function hold(o, name, drop) {
  const u = o.userData; if (u.holding === name) return; (u.tools || []).forEach(drop); u.tools = []; u.tool = null; u.holding = name; u.carry = 0;
  for (let n = name; n; n = TOOL[n].also) { const d = TOOL[n], m = d.make(); if (d.body) { m.position.set(...d.body); o.add(m); u.tool = m; } else u.arms[d.arm].add(m); u.tools.push(m); }
}

// ---------- where they stand ----------
const JOB = { prep: 'chop', cook: 'stir', season: 'shake', plate: 'garnish' };
const BENCH = {
  prep: M => { for (const [x, z, c] of [[-.2, .02, '#58a942'], [-.27, .1, '#58a942'], [-.13, .12, '#e2452e'], [.02, .16, '#ff8a2a'], [.07, .09, '#ff8a2a']]) M.s(c, .055, .04, .055, x, .9, z); M.b('#e8c78c', .62, .045, .38, 0, .85, .02).c('#2aa39a', .13, .1, .33, .88, .12).s('#e2452e', .11, .05, .11, .33, .94, .12); },
  cook: M => { M.b(INK, .6, .08, .44, 0, .85, .02).t('#ff8a3a', .13, .014, 6.3, 0, .9, 0, PI / 2).c('#3a3540', .22, .07, 0, .95, 0).c('#d9803a', .195, .02, 0, .98, 0).b(INK, .05, .03, .3, .1, .96, .3, 0, .3); for (let k = 0; k < 6; k++) M.s(['#e2452e', '#58a942', '#ffd98a'][k % 3], .035, .025, .035, Math.cos(k * 1.3) * .11, 1, S(k * 1.3) * .11); },
  season: M => { M.c('#ffffff', .2, .03, 0, .85, .02).s('#d9803a', .13, .08, .13, 0, .9, .02).s('#58a942', .05, .03, .05, .05, .97, .04); for (let k = 0; k < 4; k++) M.c(['#e2452e', '#ffc52e', '#58a942', '#8a5a34'][k], .045, .15, (k < 2 ? -.38 : .28) + (k % 2) * .1, .91, .1); },
  plate: M => { for (const [x, c] of [[-.24, '#e8a23a'], [.24, '#c8502a']]) { dish(M, x, .85, .02, .19); M.s(c, .1, .06, .1, x, .9, .02).s('#58a942', .035, .02, .035, x + .03, .95, .04); } M.c('#ffc52e', .05, .035, 0, .85, -.14).h('#ffc52e', .05, .04, .05, 0, .86, -.14); },
};
function bench(job, color) { const M = B(); M.b(color, .84, .06, .5, 0, .8, 0); for (const x of [-.36, .36]) for (const z of [-.2, .2]) M.c(STEEL, .025, .78, x, .4, z); M.b(STEEL, .78, .03, .44, 0, .24, 0).b('#b8743d', .3, .18, .28, -.18, .34, 0).c('#e8ddcc', .11, .16, .2, .33, 0); BENCH[job](M); return done(M, { roughness: .6 }); }
// the sink: a basin to scrub in, dirty plates on the left, clean ones on a rack on the right
function sink() { const M = B(); for (const x of [-.86, .86]) M.c(STEEL, .025, .78, x, .4, .18).c(STEEL, .025, .78, x, .4, -.18); M.b(STEEL, 1.82, .05, .52, 0, .78, 0).b('#aebbc2', .74, .26, .48, 0, .68, 0).b('#7fd0ea', .64, .02, .38, 0, .812, 0).c('#9fb0b8', .024, .34, .3, .96, .2).c('#9fb0b8', .02, .26, .18, 1.12, .2, 0, 0, PI / 2).c('#9fb0b8', .02, .08, .06, 1.08, .2).c('#dc3a24', .03, .02, .36, .84, .2).b('#3f8fc0', .5, .025, .42, .63, .815, 0).c('#58c08a', .035, .14, -.28, .88, .2).c('#ffffff', .018, .05, -.28, .97, .2); for (let k = 0; k < 16; k++) M.q(k % 3 ? '#ffffff' : '#e6f6fc', .05 + (k % 4) * .012, .04, .05, -.24 + (k * .137) % .5, .825, -.13 + (k * .091) % .28); return done(M, { roughness: .35 }); }
const crumbs = () => { const M = B(); for (let k = 0; k < 15; k++) { const a = k * 2.4, r = .05 + .055 * Math.sqrt(k) * 1.2; M.b(['#d9a05a', '#8a5a34', '#f0d9a8', '#58a942'][k % 4], .035, .014, .028, Math.cos(a) * r, .008, S(a) * r, 0, a); } return done(M); };
const spill = color => { const M = B(); M.c(color, .24, .006, 0, .006, 0).c(color, .13, .007, .22, .006, .08).c(color, .09, .007, -.2, .006, .13).c(color, .05, .007, .06, .006, -.27); return done(M, { roughness: .08, transparent: true, opacity: .75 }); };
globalThis.LABOR = { next, ORDER, IDLE, SECS, POSE, TOOL, USE, HOLDS, JOB, hold, bench, sink, crumbs, spill };
})();
