// The kitchen behind the dining room: where it is, how to walk there, and what stands in it.
(() => {
const S = Math.sin, PI = Math.PI, STEEL = '#cfd6da', DARK = '#8d979e', INK = '#2a1a2a', CREAM = '#fff6e2', WOOD = '#b8743d';
// ---------- the plan, in the shop's own coordinates. hw is half the width of the dining room ----------
const WIDE = 6.4, BACK = -3.9, FRONT = 2.6, DOOR = [-.95, .35], HATCH = [1, 2.2], AISLE = -.3, ROW = -1.35, BACKDOOR = [-3.05, -2.27], EXIT = -2.66;
const wideOf = n => .75 + n * .36, burnerAt = (hw, n, k) => [mid(hw) + .15 - wideOf(n) / 2 + .37 + k * ((wideOf(n) - .74) / Math.max(1, n - 1)), BACK + .42];
const mid = hw => -hw - WIDE / 2, lane = hw => mid(hw) + 1.85;
const slots = hw => [[.05, 1], [1.6, 1], [-2.3, ROW], [-.8, ROW], [.7, ROW]].map(([x, z]) => [mid(hw) + x, z]), sinkAt = hw => [mid(hw) - 1.9, 1], drop = hw => [-hw + .52, 1.3];
// which part of the building a point is in
const zone = (x, z, hw) => x > -hw ? 'floor' : x < -hw - WIDE ? 'alley' : z < -1.1 ? 'back' : 'aisle';
// the corners to turn on the way from one point to another, so nobody walks through a wall or a bench
function route(ax, az, bx, bz, hw) {
  const a = zone(ax, az, hw), b = zone(bx, bz, hw), L = lane(hw), out = [], W = -hw - WIDE; if (a === b) return out;
  // out the back door and along the alley
  if (a === 'alley') return [[W - .55, EXIT], [W + .55, EXIT], ...route(W + .55, EXIT, bx, bz, hw)]; if (b === 'alley') return [...route(ax, az, W + .55, EXIT, hw), [W + .55, EXIT], [W - .55, EXIT]];
  if (a === 'back') out.push([L, ROW - .54], [L, AISLE]); if (a === 'floor') out.push([-hw + .5, AISLE], [-hw - .5, AISLE]); else if (b === 'floor') out.push([-hw - .5, AISLE], [-hw + .5, AISLE]);
  if (b === 'back') out.push([L, AISLE], [L, ROW - .54]); return out;
}

// ---------- the room ----------
// a side wall with a doorway and a hatch cut in it. side: 1 faces the dining room, -1 faces the kitchen
function wall(T, hw, high, side, from, to, mat) {
  const s = new T.Shape(), X = z => -z * side, a = Math.min(X(from), X(to)), b = Math.max(X(from), X(to)); s.moveTo(a, 0); s.lineTo(b, 0); s.lineTo(b, high); s.lineTo(a, high); s.closePath();
  for (const [z0, z1, y0, y1] of [[...DOOR, .001, 2.35], [...HATCH, 1.12, 2.02]]) { const h = new T.Path(), p = Math.min(X(z0), X(z1)), q = Math.max(X(z0), X(z1)); h.moveTo(p, y0); h.lineTo(p, y1); h.lineTo(q, y1); h.lineTo(q, y0); h.closePath(); s.holes.push(h); }
  const g = new T.ShapeGeometry(s), u = g.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, (u.getX(k) - a) / (b - a), u.getY(k) / high);
  const m = new T.Mesh(g, mat); m.rotation.y = side * PI / 2; m.position.x = -hw + (side > 0 ? 0 : -.1); m.receiveShadow = true; return m;
}
const tileTex = (paint, a, b, n, line) => paint(256, 256, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); const k = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (b && (x + y) % 2) { c.fillStyle = b; c.fillRect(x * k, y * k, k, k); } } c.strokeStyle = line; c.lineWidth = 3; for (let q = 0; q <= n; q++) { c.beginPath(); c.moveTo(q * k, 0); c.lineTo(q * k, h); c.moveTo(0, q * k); c.lineTo(w, q * k); c.stroke(); } });

// a shop that does not cook keeps stock back here: pallets, a hand truck, a desk and the time clock
function storeroom(M, Lg, X, o) {
  for (const [x, n] of [[X - .55, 9], [X + .75, 7]]) { M.b(WOOD, 1.1, .1, .74, x, .05, BACK + .45); for (let j = 0; j < n; j++) M.b(['#c99a62', '#d9b07a', '#b88650'][j % 3], .35, .34, .5, x - .36 + (j % 3) * .36, .28 + Math.floor(j / 3) * .35, BACK + .42).b([o.sign, '#ffffff', '#58a942'][(j * 2) % 3], .2, .1, .01, x - .36 + (j % 3) * .36, .3 + Math.floor(j / 3) * .35, BACK + .68); }
  M.b(WOOD, .9, .05, .4, X + .1, 1.5, BACK + .24); for (let k = 0; k < 4; k++) M.b(['#2d62b8', '#dc3a24', '#58a942', '#ffc52e'][k], .09, .28, .26, X - .2 + k * .11, 1.67, BACK + .24); M.b('#ffffff', .3, .38, .1, X + .42, 2.05, BACK + .08).b(INK, .2, .1, .11, X + .42, 2.13, BACK + .085); Lg.b('#8ff0a0', .15, .05, .01, X + .42, 2.13, BACK + .145);
  const x = X + 1.52; M.b('#dc3a24', .04, 1.2, .04, x - .14, .65, BACK + .5, -.18).b('#dc3a24', .04, 1.2, .04, x + .14, .65, BACK + .5, -.18).b('#dc3a24', .36, .03, .26, x, .06, BACK + .75); for (const s of [-1, 1]) M.c(INK, .11, .05, x + s * .2, .11, BACK + .58, 0, 0, PI / 2);
}
// o: hw, high, burners, own (Set of upgrades), stock (ingredients on hand), sign, counter, used (how many of the slots have a cook), dirt
function build(o, { T, paint, builder, whole, glow }) {
  const g = new T.Group(), { hw, high, own } = o, X = mid(hw), L = X - WIDE / 2, R = X + WIDE / 2, M = builder(), Lg = builder(), H = Math.min(high, 3.6), std = (map, r = .5) => new T.MeshStandardMaterial({ map, roughness: r });
  const ft = tileTex(paint, '#d9d2c8', '#b9b2ac', 4, '#8f8a88'); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(3.2, 3.25); const wt = tileTex(paint, '#f3f6f2', null, 8, '#cfd8d6'); wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(3.4, 1.9); const wt2 = wt.clone(); wt2.repeat.set(3.6, 1.9);
  const flat = (geo, m, x, y, z, rx = 0, ry = 0) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); q.receiveShadow = true; g.add(q); };
  flat(new T.PlaneGeometry(WIDE, FRONT - BACK), std(ft, .6), X, 0, (FRONT + BACK) / 2, -PI / 2); flat(new T.PlaneGeometry(WIDE, H), std(wt, .35), X, H / 2, BACK); flat(new T.PlaneGeometry(FRONT - BACK, H), std(wt2, .35), L, H / 2, (FRONT + BACK) / 2, 0, PI / 2); g.add(wall(T, hw, H, -1, BACK, FRONT, std(wt2.clone(), .35)));
  // a band of color around the tiles, the same as the sign out front
  M.b(o.sign, WIDE, .12, .03, X, 1.62, BACK + .02).b(o.sign, .03, .12, FRONT - BACK, L + .02, 1.62, (FRONT + BACK) / 2).b(DARK, WIDE, .14, .05, X, .07, BACK + .03);
  // door frame, hatch and its shelf, seen from both rooms
  const D0 = (DOOR[0] + DOOR[1]) / 2, DW = DOOR[1] - DOOR[0], H0 = (HATCH[0] + HATCH[1]) / 2, HW = HATCH[1] - HATCH[0], wx = -hw - .05;
  for (const z of DOOR) M.b(CREAM, .2, 2.4, .1, wx, 1.2, z); M.b(CREAM, .2, .12, DW + .1, wx, 2.38, D0); for (const z of HATCH) M.b(CREAM, .2, 1, .08, wx, 1.57, z); M.b(CREAM, .2, .08, HW + .1, wx, 2.05, H0).b(STEEL, .62, .05, HW + .1, wx, 1.1, H0); Lg.b('#ffc46a', .05, .05, HW - .1, wx, 1.98, H0);
  for (let k = 0; k < 4; k++) M.b(k % 2 ? '#fffbe8' : '#fff0b8', .01, .2, .13, wx + .1, 1.86, HATCH[0] + .2 + k * .27, .06 * (k % 3 - 1)); M.c(STEEL, .012, HW, wx + .1, 1.96, H0, PI / 2); M.h('#d9b45a', .07, .06, .07, wx + .16, 1.13, HATCH[1] - .14).q('#d9b45a', .015, .015, .015, wx + .16, 1.2, HATCH[1] - .14);
  // the range, as many rings as you have paid for, under a hood
  const n = o.burners, rw = wideOf(n), rx = X + .15, rz = BACK + .42; if (o.store) storeroom(M, Lg, X, o); else { M.b(STEEL, rw, .84, .74, rx, .42, rz).b(INK, rw - .06, .04, .7, rx, .86, rz).b(INK, rw * .72, .34, .02, rx, .4, rz + .375).b(DARK, rw * .72, .03, .04, rx, .64, rz + .4).b(STEEL, rw, .3, .04, rx, 1.02, BACK + .06);
  for (let k = 0; k < n; k++) { const x = rx - rw / 2 + .37 + k * ((rw - .74) / Math.max(1, n - 1)); M.t(DARK, .15, .02, 6.3, x, .9, rz, PI / 2).c(o.sign, .035, .04, x, .78, rz + .39, PI / 2); }
  M.f(STEEL, rw * .3, rw * .62, .5, rx, 2.3, rz - .05).b(STEEL, rw + .1, .1, .8, rx, 2.02, rz).b(STEEL, .5, Math.max(.2, H - 2.5), .4, rx, 2.5 + (H - 2.5) / 2, rz - .1); Lg.b('#fff0c8', rw * .6, .02, .2, rx, 1.96, rz); }
  // cold food: a real fridge once you own one, until then an old ice chest
  const fx = X + 2.35; if (own.has('fridge')) { M.b(STEEL, 1.15, 2.05, .72, fx, 1.03, BACK + .4).b(DARK, .02, 1.95, .02, fx, 1.03, BACK + .765); for (const s of [-1, 1]) M.b('#aab4ba', .035, .6, .05, fx + s * .09, 1.15, BACK + .79); M.b('#dc3a24', .12, .09, .02, fx - .3, 1.5, BACK + .77).b('#ffc52e', .09, .12, .02, fx - .36, 1.33, BACK + .77).b('#fff6e2', .18, .24, .02, fx + .32, 1.45, BACK + .77); }
  else M.b('#8fb8c8', .95, .8, .62, fx, .4, BACK + .36).b('#a8ccd8', 1, .08, .66, fx, .84, BACK + .36).b(DARK, .2, .04, .05, fx, .76, BACK + .69).b('#6a94a4', .3, .02, .01, fx, .5, BACK + .675);
  // shelves with whatever is really in your pantry
  const sx = X - 2.05; for (const y of [.12, .72, 1.32, 1.92]) M.b(STEEL, 1.9, .045, .44, sx, y, BACK + .28); for (const a of [-.93, .93]) for (const z of [.08, .48]) M.c(DARK, .02, 2.2, sx + a, 1.1, BACK + z);
  o.stock.slice(0, 15).forEach((i, k) => M.put(whole(i), sx - .72 + (k % 5) * .36, [1.35, .75, 1.95][Math.floor(k / 5)], BACK + .3, k * .7, .46)); for (let k = 0; k < 4; k++) M.b(['#c99a62', '#b88650', '#d9aa72', '#c99a62'][k], .38, .34 - (k % 2) * .08, .34, sx - .66 + k * .44, .31 - (k % 2) * .04, BACK + .28);
  // pans on a rail, tickets, a clock and the small things every kitchen has
  if (!o.store) M.c(DARK, .018, 1.7, X - .6, 2.62, BACK + .32, 0, 0, PI / 2); if (!o.store) for (let k = 0; k < 5; k++) { const x = X - 1.3 + k * .34, q = own.has('stove') ? '#2f2a33' : '#c8803a'; M.c(q, .1 + (k % 3) * .025, .05, x, 2.3, BACK + .34, PI / 2).b(DARK, .025, .22, .02, x, 2.5, BACK + .33); }
  M.c(INK, .2, .04, X + 1.55, 2.75, BACK + .03, PI / 2).c('#ffffff', .17, .05, X + 1.55, 2.75, BACK + .035, PI / 2).b(INK, .015, .12, .01, X + 1.55, 2.8, BACK + .07).b(INK, .09, .015, .01, X + 1.59, 2.75, BACK + .07);
  M.c('#dc3a24', .075, .38, L + .14, .95, 1.5).c(INK, .03, .07, L + .14, 1.17, 1.5).b('#ffffff', .04, .3, .4, L + .04, 1.95, 1.4).b('#dc3a24', .045, .18, .06, L + .045, 1.95, 1.4).b('#dc3a24', .045, .06, .18, L + .045, 1.95, 1.4); // extinguisher, first aid
  const bz = own.has('deck') ? -1.45 : -.4; M.f('#7a8a92', .2, .16, .5, L + .34, .25, bz).c(INK, .205, .04, L + .34, .51, bz).f('#ffc52e', .19, .16, .32, L + .42, .16, bz + (own.has('deck') ? -.5 : .6)).c('#8fc4d8', .17, .02, L + .42, .3, bz + (own.has('deck') ? -.5 : .6)); // bin, bucket
  for (let k = 0; k < 2; k++) M.q(DARK, .03, .03, .03, L + .05, 1.75, 2 + k * .36).b([o.sign, '#ffffff'][k], .06, .62, .26, L + .08, 1.42, 2 + k * .36); // aprons on hooks
  for (const z of BACKDOOR) M.b(CREAM, .1, 2.14, .08, L + .03, 1.07, z); M.b(CREAM, .1, .08, .86, L + .03, 2.13, EXIT).b('#5a5660', .5, .015, .7, L + .32, .012, EXIT); Lg.b('#bfe3ee', .012, 2.05, .74, L + .012, 1.03, EXIT).b('#58c08a', .03, .14, .36, L + .03, 2.32, EXIT); // the back door, its mat and the light over it
  M.b('#5a4a52', 4.4, .02, .5, X + .1, .012, .5).b('#5a4a52', 3.9, .02, .5, X - .8, .012, ROW - .52); // mats where people stand all night
  if (own.has('garden')) for (let k = 0; k < 4; k++) { M.f('#d8663a', .1, .08, .16, L + .2, 1.3, -1.9 + k * .32).b(WOOD, .3, .03, .34, L + .2, 1.2, -1.9 + k * .32); for (let j = 0; j < 7; j++) M.s(j % 2 ? '#4f9c3f' : '#7cc95c', .05, .04, .04, L + .2 + Math.cos(j * 2.4) * .06, 1.42 + (j % 3) * .05, -1.9 + k * .32 + S(j * 2.4) * .06); }
  if (own.has('breakroom')) { const x = X + 2.7, z = 1.75; M.c(WOOD, .34, .05, x, .7, z).c(DARK, .035, .68, x, .35, z).c(DARK, .2, .03, x, .02, z).c('#ffffff', .05, .09, x - .1, .77, z + .06).c('#6b3a1f', .042, .01, x - .1, .816, z + .06).b('#fff0b8', .2, .02, .14, x + .1, .735, z - .06, 0, .4); for (const s of [-1, 1]) M.c(o.sign, .17, .06, x - .02, .46, z + s * .56).c(DARK, .025, .44, x - .02, .22, z + s * .56); }
  if (own.has('deck')) { const x = L + .44, z = -.3; for (const a of [-.32, .32]) for (const b of [-.38, .38]) M.c(DARK, .025, .5, x + a, .25, z + b); M.b(STEEL, .8, 1.12, .92, x, 1.02, z).b(o.sign, .03, .12, .92, x + .4, 1.52, z).c(STEEL, .07, .7, x - .15, 1.9, z); for (const y of [.72, 1.16]) { M.b(INK, .03, .34, .8, x + .4, y, z).b(DARK, .05, .035, .6, x + .44, y + .1, z); Lg.b('#ff9a3a', .02, .1, .56, x + .415, y - .04, z); } } // the deck oven: two stone floors, one fire
  if (o.dirt) for (let k = 0; k < o.dirt * 12; k++) M.s('#7a6a4a', .06 + (k % 4) * .04, .005, .05 + (k % 3) * .04, L + .5 + (k * 1.37) % (WIDE - 1), .006, BACK + 1 + (k * .83) % 5, 0, k);
  // the island: steel tables where nobody is posted yet
  slots(hw).forEach(([x, z], k) => { if (k < o.used) return; if (o.store && k > 1) { M.b(WOOD, 1.1, .1, .8, x, .05, z); for (let j = 0; j < 7; j++) M.b(['#c99a62', '#d9b07a', '#b88650'][(j + k) % 3], .34, .3, .34, x - .36 + (j % 3) * .36, .26 + Math.floor(j / 3) * .31, z + (j % 2) * .06).b([o.sign, '#ffffff', '#ffc52e'][(j + k) % 3], .345, .04, .1, x - .36 + (j % 3) * .36, .28 + Math.floor(j / 3) * .31, z + (j % 2) * .06); return; } M.b(STEEL, 1.24, .05, .52, x, .8, z).b(STEEL, 1.16, .03, .46, x, .26, z); for (const a of [-.57, .57]) for (const b of [-.2, .2]) M.c(DARK, .022, .78, x + a, .4, z + b); if (k === 0) M.b(WOOD, .55, .045, .34, x - .2, .85, z).b('#e8edf0', .24, .012, .05, x - .1, .88, z).b(INK, .1, .03, .04, x + .07, .88, z).c('#ffffff', .12, .1, x + .4, .88, z); if (k === 1) for (let j = 0; j < 5; j++) M.c('#fffaf2', .15, .02, x - .25, .84 + j * .024, z).c('#e8ddcc', .09, .021, x - .25, .842 + j * .024, z); if (k === 1) M.c('#8ccf4d', .05, .2, x + .2, .93, z).c('#dc3a24', .05, .2, x + .36, .93, z); if (k > 1) M.b(['#d9aa72', '#cfd6da', '#c99a62'][k - 2], .4, .2, .32, x - .2 + (k % 2) * .3, .38, z); if (k === 3) M.l(STEEL, [[0, .83], [.1, .83], [.2, 1], [.21, .99], [.1, .82], [0, .82]], x + .3, 0, z); });
  const m = M.done({ roughness: .5 }); m.castShadow = m.receiveShadow = true; g.add(m, glow(Lg)); g.add(alley(o, { T, paint, builder, glow })); return g;
}
// out back: where the trash goes, the truck comes and everybody takes ten minutes
const YARD = 5.4, yard = hw => -hw - WIDE - YARD / 2;
function alley(o, { T, paint, builder, glow }) {
  const g = new T.Group(), R = -o.hw - WIDE, X = R - YARD / 2, L = R - YARD, M = builder(), Lg = builder(), B = -5, F = 2.9, std = (map, r = .9) => new T.MeshStandardMaterial({ map, roughness: r }), flat = (geo, m, x, y, z, rx = 0, ry = 0) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); q.receiveShadow = true; g.add(q); };
  const brick = (a, b) => { const t = paint(256, 256, (c, w, h) => { c.fillStyle = b; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { c.globalAlpha = .82 + ((x * 7 + y * 5) % 4) * .06; c.fillStyle = a; c.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); } c.globalAlpha = 1; }); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
  const tar = paint(256, 256, (c, w, h) => { c.fillStyle = '#6d6a74'; c.fillRect(0, 0, w, h); for (let k = 0; k < 260; k++) { c.fillStyle = k % 2 ? '#625f6a' : '#7a7782'; c.fillRect((k * 97) % w, (k * 57) % h, 5, 4); } c.strokeStyle = '#55525c'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, 0); c.lineTo(70, 90); c.lineTo(50, 170); c.lineTo(110, 256); c.stroke(); }); tar.wrapS = tar.wrapT = T.RepeatWrapping; tar.repeat.set(2, 2.6);
  const b1 = brick('#b5614a', '#d9b9a4'), b2 = brick('#8a6a78', '#b8a0aa'); b1.repeat.set(2.6, 1.7); b2.repeat.set(3, 1.9);
  flat(new T.PlaneGeometry(YARD + 7, F - B + 1), std(tar), X - 3.5, -.005, (F + B) / 2 + .5, -PI / 2); flat(new T.PlaneGeometry(YARD + 7, 3.7), std(b2), X - 3.5, 1.85, B); flat(new T.PlaneGeometry(F - B, 3.6), std(b1), R - .03, 1.8, (F + B) / 2, 0, -PI / 2);
  // the back of the building: door frame, step, lamp, meter and a downpipe
  for (const z of BACKDOOR) M.b(CREAM, .12, 2.14, .1, R - .07, 1.07, z); M.b(CREAM, .12, .1, .9, R - .07, 2.14, EXIT).b('#b9b4b0', .5, .09, 1.1, R - .3, .045, EXIT).c(DARK, .02, .3, R - .18, 2.5, EXIT, 0, 0, PI / 2).f(o.sign, .16, .05, .14, R - .34, 2.42, EXIT); Lg.b('#ffd98a', .012, 2.05, .74, R - .05, 1.03, EXIT).s('#fff0b8', .07, .06, .07, R - .34, 2.34, EXIT);
  M.c('#8d979e', .06, 3.4, R - .1, 1.7, -4.3).b('#8d979e', .2, .34, .26, R - .14, 1.3, -.9).c('#ffffff', .08, .03, R - .25, 1.36, -.9, 0, 0, PI / 2).c('#8d979e', .03, 1.1, R - .12, .6, -.9);
  // the dumpster, lids half up, and the cardboard bin beside it
  const d = R - 3.3; M.b('#2f7a52', 1.9, 1, .95, d, .68, -4).b('#276644', 1.98, .1, 1.03, d, 1.2, -4).b('#276644', .1, .7, .98, d - .96, .7, -4).b('#276644', .1, .7, .98, d + .96, .7, -4).b('#3a3542', .9, .05, .95, d - .47, 1.5, -4.28, -.95).b('#3a3542', .9, .05, .95, d + .47, 1.28, -4).s('#2a2630', .24, .2, .2, d - .5, 1.24, -3.95).s('#3a3542', .18, .16, .17, d - .2, 1.25, -3.8).b('#ffffff', .6, .22, .01, d, .78, -3.52); for (const x of [-.75, .75]) M.c('#2a1a2a', .09, .08, d + x, .09, -3.65, 0, 0, PI / 2);
  const r = R - 1.5; M.b('#2d62b8', 1, .8, .8, r, .46, -4.1).b('#244f96', 1.06, .07, .86, r, .88, -4.1).b('#ffffff', .3, .3, .01, r, .5, -3.69); for (let k = 0; k < 4; k++) M.b(['#c99a62', '#d9b07a', '#b88650', '#c99a62'][k], .74, .9 - k * .1, .03, r - .06 + k * .05, 1, -4.25 + k * .1, -.12, 0, .05 * (k - 1));
  // milk crates to sit on, a coffee can for the ends, a mop drying and a stack of pallets
  for (const [x, z, c] of SEATS) { const a = R + x; M.b(c, .36, .3, .36, a, .15, z).b(DARK, .3, .02, .3, a, .305, z); for (const y of [.1, .2]) M.b(INK, .37, .03, .22, a, y, z); } M.c('#dc3a24', .09, .2, R - 1.32, .1, -.62).c('#3a3542', .08, .02, R - 1.32, .2, -.62);
  for (let k = 0; k < 4; k++) M.b(k % 2 ? '#b8743d' : '#a8662f', 1, .05, .9, L + .8, .06 + k * .13, -1.5, 0, k * .04); M.c(WOOD, .018, 1.3, R - .2, .68, .5, 0, 0, .14); for (let k = 0; k < 7; k++) M.c('#e6d9bd', .025, .22, R - .3 + Math.cos(k) * .05, 1.38, .5 + S(k) * .05, S(k) * .4, 0, .2);
  M.b('#8a7a84', YARD + 7, .18, .1, X - 3.5, 3.72, B + .03); for (const x of [-1.2, 1.3]) { M.b('#5a4a62', .8, .9, .04, X + x, 2.5, B + .03); Lg.b('#ffe0a0', .32, .36, .02, X + x - .18, 2.68, B + .055).b('#bfe3ee', .32, .36, .02, X + x + .18, 2.3, B + .055); } for (let k = 0; k < 9; k++) M.k('#58a942', .035, .16, L + .5 + (k * 1.37) % 4.6, .08, B + .08 + (k % 2) * .05, 0, 0, .2 * (k % 3 - 1));
  const m = M.done({ roughness: .8 }); m.castShadow = m.receiveShadow = true; g.add(m, glow(Lg)); const P = builder(); P.c('#8fb0c8', .42, .004, 0, 0, 0).c('#8fb0c8', .22, .004, .38, 0, .14); const p = P.done({ roughness: .05, transparent: true, opacity: .55 }); p.position.set(X + .5, .004, .2); g.add(p); return g;
}
const SEATS = [[-1, -1.05, '#2aa39a'], [-1.75, -.85, '#dc3a24']];
globalThis.GALLEY = { BACKDOOR, EXIT, YARD, SEATS, yard, WIDE, BACK, FRONT, DOOR, HATCH, AISLE, ROW, mid, lane, slots, burnerAt, sinkAt, drop, zone, route, wall, build };
})();
