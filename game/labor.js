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
  // on the shop floor
  scan(u, q, to, [la, ra]) { const p = (q * .7) % 1; to(la, -.95, .3); to(ra, -1.25 - (p < .3 ? .22 : 0), -.2 + S(q * 1.1) * .22); return .2; },
  bagup(u, q, to, [la, ra]) { const p = S(q * 3.4); to(la, -.95, .3); to(ra, -1.15 + p * .28, -.3 - p * .12); return .36; },
  arrange(u, q, to, [la, ra]) { const p = S(q * 1.9); to(la, -1.15 + p * .3, .16 + S(q * 1.3) * .12); to(ra, -1.15 - p * .3, -.16 - S(q * 1.3) * .12); u.sway = S(q * .8) * .04; return .22; },
  mist(u, q, to, [la, ra]) { to(la, -.4, .1); to(ra, -1.3 + ((q * 2.2) % 1 < .25 ? .08 : 0), -.1 + S(q * .9) * .42); u.sway = S(q * .9) * .05; return .24; },
  pour(u, q, to, [la, ra]) { const p = S(q * 1.5) > -.2 ? 1 : 0; to(la, -.95, .36); to(ra, -1.2 - p * .22, -.34); if (u.tool) u.tool.rotation.z += ((p ? .5 : 0) - u.tool.rotation.z) * .2; return .34; },
  reading(u, q, to, [la, ra]) { const p = (q * .16) % 1 > .92; to(la, -1.15, .32); to(ra, -1.15 - (p ? .2 : 0), -.32 + (p ? .25 : 0)); return .4 + S(q * .7) * .04; },
  fold(u, q, to, [la, ra]) { const p = (q * .5) % 1, f = p < .5 ? S(p * 2 * PI) : 0; to(la, -.95 - f * .2, .12 + f * .4); to(ra, -.95 - f * .2, -.12 - f * .4); return .36; },
  load(u, q, to, [la, ra]) { const p = S(q * 1.7); to(la, -1.05 - p * .3, .24); to(ra, -.95 - p * .34, -.24); u.sway = 0; return .18; },
  knead(u, q, to, [la, ra]) { const p = S(q * 3.1); to(la, -.95 - p * .2, .24); to(ra, -.95 - p * .2, -.24); return .36 + p * .05; },
  think(u, q, to, [la, ra]) { to(la, -.75, .5); to(ra, S(q * .5) > .1 ? -2 : -.1, S(q * .5) > .1 ? -.42 : .1); return .02 + S(q * .8) * .1; },
  feel(u, q, to, [la, ra]) { const p = (q * .32) % 1, up = p > .55 && p < .9 ? 1 : 0; to(la, -.7, .2); to(ra, up ? -1.95 : -1 + S(q * 4) * .06, up ? -.26 : -.12); return up ? .1 : .4; },
  preen(u, q, to, [la, ra]) { const p = S(q * .8); to(la, p > 0 ? -2.3 : -.2, p > 0 ? .3 : -.2); to(ra, p > 0 ? -.2 : -.6, p > 0 ? .2 : .2); u.sway = S(q * 1.6) * .07; return -.05; },
  listen(u, q, to, [la, ra]) { to(la, -2.25, .1); to(ra, -2.25, -.1); u.sway = S(q * 4.6) * .05; return .12 + Math.abs(S(q * 4.6)) * .12; },
  throwit(u, q, to, [la, ra]) { const p = (q * .5) % 1, f = p < .6 ? -2.1 : p < .72 ? -1.1 : -.5; to(la, -.1, -.1); to(ra, f, -.05); return 0; },
  dishup(u, q, to, [la, ra]) { const p = S(q * 2.1); to(la, -1.05, .3); to(ra, -1.1 + p * .26, -.3 + p * .3); return .36; },
  // breaks. lunch works sitting down or standing
  lunch(u, q, to, [la, ra]) { const p = (q * .26) % 1, up = p < .22 ? 1 : 0; to(la, up ? -1.95 : -1.05, .36); to(ra, up ? -1.95 : -1.05, -.36); if (u.tool) u.tool.position.y = .98 + (up ? .42 : 0); return up ? -.02 : .2 + (p < .6 ? S(q * 13) * .035 : 0); },
  smoke(u, q, to, [la, ra]) { const up = (q * .19) % 1 < .24; to(la, -.55, .62); to(ra, up ? -2.15 : -.55, up ? -.36 : -.05); u.drag = up; return up ? .02 : -.1; },
  phone(u, q, to, [la, ra]) { to(la, -.5, .6); to(ra, -2.3, -.1); u.sway = S(q * 1.1) * .06; return .04 + S(q * 2.3) * .05; },
  coffee(u, q, to, [la, ra]) { const up = (q * .22) % 1 < .2; to(la, -.3, .12); to(ra, up ? -2.05 : -1.1, up ? -.32 : -.16); return up ? -.14 : .04; },
  // trash, dishes and the rest of it
  tie(u, q, to, [la, ra]) { const p = S(q * 3.2); to(la, -.72 + p * .2, .12 + p * .16); to(ra, -.72 - p * .2, -.12 - p * .16); u.sway = p * .03; return .5; },
  toss(u, q, to, [la, ra]) { const p = (q * .9) % 1, up = p < .45 ? p / .45 : 1; to(la, -.4 - up * 1.5, .2); to(ra, -.4 - up * 1.75, -.15); if (u.tool) u.tool.visible = p < .6; return -up * .15; },
  lather(u, q, to, [la, ra]) { const p = S(q * 9); to(la, -1.02, .44 + p * .08); to(ra, -1.02 + p * .06, -.44 - p * .08); return .4; },
  scrape(u, q, to, [la, ra]) { const p = S(q * 7); to(la, -1.15, .3); to(ra, -1.1 + p * .22, -.34); return .42; },
  rinse(u, q, to, [la, ra]) { const p = S(q * 2.6); to(la, -1.06, .2 + p * .14); to(ra, -1.25, -.34 + p * .14); return .36; },
  dip(u, q, to, [la, ra]) { const p = Math.max(0, S(q * 3)); to(la, -.86 - p * .24, .12); to(ra, -.9 - p * .24, -.1); return .38; },
  heed(u, q, to, [la, ra]) { const p = S(q * .9) > .3; to(la, p ? -.9 : -.1, p ? .55 : -.05); to(ra, p ? -.9 : -.1, p ? -.55 : .05); return .04 + Math.max(0, S(q * 2.4)) * .09; },
  call(u, q, to, [la, ra]) { to(la, -2.35, .28); to(ra, -2.35, -.28); return -.12; },
};
// walk the legs of the bus tray: arms stay up while the feet move
const HOLDS = new Set(['plates', 'dish', 'crate', 'sack', 'box', 'pan', 'sandwich', 'flat']);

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
  gun: { arm: 1, make() { const M = B(); M.b(INK, .05, .13, .05, .02, -.5, .04).b('#ffc52e', .06, .09, .15, .02, -.59, .06).q('#ff3a2a', .018, .018, .012, .02, -.64, .1); return done(M); } },
  sack: { body: [0, 1, .42], make() { const M = B(); M.b('#c99a62', .28, .34, .18, 0, 0, 0).s('#58a942', .06, .07, .06, -.06, .2, 0).c('#d9964f', .035, .3, .06, .2, 0, .1, 0, -.2).q('#e2452e', .05, .05, .05, .02, .18, .04); return done(M, { roughness: .95 }); } },
  crate: { body: [0, 1, .46], make() { const M = B(); M.b('#a87a42', .5, .04, .34, 0, -.1, 0); for (const s of [-1, 1]) M.b('#c99a5a', .5, .2, .03, 0, 0, s * .17).b('#c99a5a', .03, .2, .34, s * .25, 0, 0); for (let k = 0; k < 9; k++) M.s(['#e2452e', '#58a942', '#ffc52e'][k % 3], .07, .065, .07, -.15 + (k % 3) * .15, .06 + (k % 2) * .03, -.09 + Math.floor(k / 3) * .09); return done(M, { roughness: .9 }); } },
  sprayer: { arm: 1, make() { const M = B(); M.f('#8fd0e0', .035, .05, .14, .02, -.56, .04).b('#dc3a24', .03, .04, .11, .02, -.48, .07); return done(M, { roughness: .3 }); } },
  snips: { arm: 1, make() { const M = B(); M.b('#dc3a24', .03, .1, .03, .0, -.5, .04, 0, 0, .15).b('#dc3a24', .03, .1, .03, .04, -.5, .04, 0, 0, -.15).b(STEEL, .02, .12, .012, .02, -.61, .05); return done(M); } },
  can: { arm: 1, make() { const M = B(); M.c('#2aa39a', .09, .18, .02, -.58, .06).c('#2aa39a', .016, .24, .02, -.55, .2, .9).f('#2aa39a', .04, .018, .05, .02, -.48, .3, .9).t('#2aa39a', .08, .012, PI, .02, -.5, .06, 0, PI / 2); return done(M, { roughness: .3 }); } },
  book: { body: [0, 1.16, .42], make() { const M = B(); for (const s of [-1, 1]) M.b('#dc3a24', .16, .02, .22, s * .08, 0, 0, .7, 0, s * .22).b('#fffaf2', .15, .024, .2, s * .078, .012, .006, .7, 0, s * .22); return done(M, { roughness: .9 }); } },
  shirt: { body: [0, 1, .4], make() { const M = B(); M.b('#2d62b8', .32, .04, .28, 0, 0, 0).b('#2d62b8', .1, .035, .14, -.2, 0, -.06).b('#2d62b8', .1, .035, .14, .2, 0, -.06).b('#ffffff', .12, .045, .05, 0, 0, -.11); return done(M, { roughness: .95 }); } },
  record: { body: [0, 1.14, .42], make() { const M = B(); M.b('#ef5da8', .32, .32, .012, 0, 0, 0, -.4).c(INK, .14, .014, .1, .04, -.005, PI / 2 - .4); return done(M, { roughness: .4 }); } },
  mug: { arm: 1, make() { const M = B(); M.f('#fff6e2', .045, .035, .1, .02, -.55, .06).c('#6b3a1f', .04, .01, .02, -.5, .06).t('#fff6e2', .03, .009, 4, .07, -.55, .06); return done(M, { roughness: .3 }); } },
  tin: { arm: 1, make() { const M = B(); M.f(STEEL, .045, .035, .16, .02, -.58, .04).f(STEEL, .025, .045, .06, .02, -.47, .04); return done(M, { metalness: .6, roughness: .2 }); } },
  peel: { body: [.1, 1.02, .3], make() { const M = B(); M.c('#e8c78c', .016, .9, 0, 0, .2, PI / 2 - .08).b('#e8c78c', .3, .016, .34, 0, .05, .78).s('#d9964f', .12, .05, .1, 0, .1, .78); return done(M); } },
  pan: { body: [0, 1, .46], make() { const M = B(); M.b(STEEL, .44, .07, .3, 0, 0, 0); for (let k = 0; k < 10; k++) M.s(['#d98a3a', '#58a942', '#e2452e'][k % 3], .055, .035, .05, -.16 + (k % 5) * .08, .045, -.06 + Math.floor(k / 5) * .12); return done(M); } },
  pot: { arm: 1, make() { const M = B(); M.s('#8a4a2a', .09, .075, .09, .02, -.58, .06).c('#8a4a2a', .012, .12, .02, -.57, .17, 1).t('#8a4a2a', .06, .01, PI, .02, -.52, .06, 0, PI / 2); return done(M, { roughness: .3 }); } },
  basket: { arm: 0, make() { const M = B(); M.b('#dc3a24', .26, .02, .18, 0, -.78, .02); for (const s of [-1, 1]) M.b('#dc3a24', .26, .14, .014, 0, -.71, .02 + s * .09).b('#dc3a24', .014, .14, .18, s * .13, -.71, .02); M.t(STEEL, .1, .008, PI, 0, -.64, .02); return done(M); } },
  sandwich: { body: [0, .98, .4], make() { const M = B(); M.b('#e0b070', .22, .035, .13, 0, .035, 0).b('#58a942', .23, .012, .14, 0, .012, 0).b('#e2452e', .2, .014, .12, 0, 0, 0).b('#e0b070', .22, .035, .13, 0, -.025, 0); return done(M, { roughness: .9 }); } },
  noodles: { body: [0, .98, .4], make() { const M = B(); M.f('#fff6e2', .1, .07, .13, 0, -.02, 0).c('#f0d9a8', .09, .015, 0, .045, 0).b('#dc3a24', .1, .05, .012, 0, -.02, .09); for (let k = 0; k < 2; k++) M.c(WOOD, .006, .22, .04 + k * .02, .1, 0, .5, 0, -.3); return done(M, { roughness: .8 }); } },
  cig: { arm: 1, make() { const M = B(); M.c('#ffffff', .008, .075, .02, -.52, .075, PI / 2).c('#d98a3a', .0085, .02, .02, -.52, .035, PI / 2).q('#ff5a2a', .01, .01, .01, .02, -.52, .115); return done(M); } },
  trash: { arm: 1, make() { const M = B(); M.s('#2a2630', .2, .25, .19, .1, -.82, .04).s('#3a3542', .12, .12, .11, .16, -.9, .1).k('#2a2630', .07, .16, .05, -.56, .03).b('#ffc52e', .07, .025, .07, .05, -.57, .03); return done(M, { roughness: .35 }); } },
  liner: { arm: 1, make() { const M = B(); M.b('#3a3542', .2, .34, .02, .04, -.66, .05, .2, 0, .1); return done(M, { roughness: .35 }); } },
  flat: { body: [0, .95, .4], make() { const M = B(); for (let k = 0; k < 4; k++) M.b(['#c99a62', '#d9b07a', '#b88650', '#c99a62'][k], .8 - k * .06, .58 - k * .05, .022, k * .02 - .03, k * .02, k * .026); return done(M, { roughness: .95 }); } },
  cell: { arm: 1, make() { const M = B(); M.b(INK, .05, .12, .014, .0, -.52, .04).b('#8fd0e0', .042, .1, .016, .0, -.52, .042); return done(M, { roughness: .2 }); } },
};
const USE = { wash: 'scrub', dry: 'buff', mop: 'mop', sweep: 'broom', wipe: 'cloth', window: 'cloth', chop: 'knife', stir: 'ladle', shake: 'shaker', garnish: 'sprig', stock: 'box', check: 'board', scan: 'gun', bagup: 'sack', mist: 'sprayer', reading: 'book', fold: 'shirt', smoke: 'cig', phone: 'cell', coffee: 'mug', scrape: 'scrub', rinse: 'plate', dip: 'plate' };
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
function sink() { const M = B(); for (const x of [-.86, .86]) M.c(STEEL, .025, .78, x, .4, .18).c(STEEL, .025, .78, x, .4, -.18); M.b(STEEL, 1.82, .05, .52, 0, .78, 0).b('#aebbc2', .86, .26, .48, 0, .68, 0).b('#7fd0ea', .24, .02, .38, -.28, .812, 0).b('#c8ecf6', .24, .02, .38, 0, .812, 0).b('#a8e0c8', .24, .02, .38, .28, .812, 0).b('#ffffff', .1, .05, .01, .28, .76, -.245).c('#9fb0b8', .024, .34, .3, .96, .2).c('#9fb0b8', .02, .26, .18, 1.12, .2, 0, 0, PI / 2).c('#9fb0b8', .02, .08, .06, 1.08, .2).c('#dc3a24', .03, .02, .36, .84, .2).b('#3f8fc0', .5, .025, .42, .63, .815, 0).c('#58c08a', .035, .14, -.28, .88, .2).c('#ffffff', .018, .05, -.28, .97, .2); for (let k = 0; k < 16; k++) M.q(k % 3 ? '#ffffff' : '#e6f6fc', .05 + (k % 4) * .012, .04, .05, -.38 + (k * .137) % .2, .825, -.13 + (k * .091) % .28); return done(M, { roughness: .35 }); }
const crumbs = () => { const M = B(); for (let k = 0; k < 15; k++) { const a = k * 2.4, r = .05 + .055 * Math.sqrt(k) * 1.2; M.b(['#d9a05a', '#8a5a34', '#f0d9a8', '#58a942'][k % 4], .035, .014, .028, Math.cos(a) * r, .008, S(a) * r, 0, a); } return done(M); };
const spill = color => { const M = B(); M.c(color, .24, .006, 0, .006, 0).c(color, .13, .007, .22, .006, .08).c(color, .09, .007, -.2, .006, .13).c(color, .05, .007, .06, .006, -.27); return done(M, { roughness: .08, transparent: true, opacity: .75 }); };
globalThis.LABOR = { next, ORDER, IDLE, SECS, POSE, TOOL, USE, HOLDS, JOB, hold, bench, sink, crumbs, spill };
})();
