// The kitchen behind the dining room: where it is, how to walk there, and what stands in it.
(() => {
const S = Math.sin, PI = Math.PI, STEEL = '#cfd6da', DARK = '#8d979e', INK = '#2a1a2a', CREAM = '#fff6e2', WOOD = '#b8743d';
// ---------- the plan, in the shop's own coordinates. hw is half the width of the dining room ----------
const WIDE = 6.4, BACK = -3.9, FRONT = 2.6, DOOR = [-.95, .35], HATCH = [1, 2.2], AISLE = -.3, ROW = -1.35;
const mid = hw => -hw - WIDE / 2, lane = hw => mid(hw) + 1.85;
const slots = hw => [[.05, 1], [1.6, 1], [-2.3, ROW], [-.8, ROW], [.7, ROW]].map(([x, z]) => [mid(hw) + x, z]), sinkAt = hw => [mid(hw) - 1.9, 1], drop = hw => [-hw + .52, 1.3];
// which part of the building a point is in
const zone = (x, z, hw) => x > -hw ? 'floor' : z < -1.1 ? 'back' : 'aisle';
// the corners to turn on the way from one point to another, so nobody walks through a wall or a bench
function route(ax, az, bx, bz, hw) {
  const a = zone(ax, az, hw), b = zone(bx, bz, hw), L = lane(hw), out = []; if (a === b) return out;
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
  const n = o.burners, rw = .75 + n * .36, rx = X + .15, rz = BACK + .42; M.b(STEEL, rw, .84, .74, rx, .42, rz).b(INK, rw - .06, .04, .7, rx, .86, rz).b(INK, rw * .72, .34, .02, rx, .4, rz + .375).b(DARK, rw * .72, .03, .04, rx, .64, rz + .4).b(STEEL, rw, .3, .04, rx, 1.02, BACK + .06);
  for (let k = 0; k < n; k++) { const x = rx - rw / 2 + .37 + k * ((rw - .74) / Math.max(1, n - 1)); M.t(DARK, .15, .02, 6.3, x, .9, rz, PI / 2).c(o.sign, .035, .04, x, .78, rz + .39, PI / 2).c(own.has('stove') ? '#2f2a33' : '#a8b0b6', .19, own.has('stove') ? .12 : .24, x, own.has('stove') ? .97 : 1.03, rz).c(['#d9803a', '#b83a26', '#e8c878'][k % 3], .17, .02, x, own.has('stove') ? 1.025 : 1.145, rz); for (let j = 0; j < 8; j++) Lg.k('#4aa8ff', .018, .06, x + Math.cos(j * .785) * .13, .9, rz + S(j * .785) * .13); }
  M.f(STEEL, rw * .3, rw * .62, .5, rx, 2.3, rz - .05).b(STEEL, rw + .1, .1, .8, rx, 2.02, rz).b(STEEL, .5, Math.max(.2, H - 2.5), .4, rx, 2.5 + (H - 2.5) / 2, rz - .1); Lg.b('#fff0c8', rw * .6, .02, .2, rx, 1.96, rz);
  // cold food: a real fridge once you own one, until then an old ice chest
  const fx = X + 2.35; if (own.has('fridge')) { M.b(STEEL, 1.15, 2.05, .72, fx, 1.03, BACK + .4).b(DARK, .02, 1.95, .02, fx, 1.03, BACK + .765); for (const s of [-1, 1]) M.b('#aab4ba', .035, .6, .05, fx + s * .09, 1.15, BACK + .79); M.b('#dc3a24', .12, .09, .02, fx - .3, 1.5, BACK + .77).b('#ffc52e', .09, .12, .02, fx - .36, 1.33, BACK + .77).b('#fff6e2', .18, .24, .02, fx + .32, 1.45, BACK + .77); }
  else M.b('#8fb8c8', .95, .8, .62, fx, .4, BACK + .36).b('#a8ccd8', 1, .08, .66, fx, .84, BACK + .36).b(DARK, .2, .04, .05, fx, .76, BACK + .69).b('#6a94a4', .3, .02, .01, fx, .5, BACK + .675);
  // shelves with whatever is really in your pantry
  const sx = X - 2.05; for (const y of [.12, .72, 1.32, 1.92]) M.b(STEEL, 1.9, .045, .44, sx, y, BACK + .28); for (const a of [-.93, .93]) for (const z of [.08, .48]) M.c(DARK, .02, 2.2, sx + a, 1.1, BACK + z);
  o.stock.slice(0, 15).forEach((i, k) => M.put(whole(i), sx - .72 + (k % 5) * .36, [1.35, .75, 1.95][Math.floor(k / 5)], BACK + .3, k * .7, .46)); for (let k = 0; k < 4; k++) M.b(['#c99a62', '#b88650', '#d9aa72', '#c99a62'][k], .38, .34 - (k % 2) * .08, .34, sx - .66 + k * .44, .31 - (k % 2) * .04, BACK + .28);
  // pans on a rail, tickets, a clock and the small things every kitchen has
  M.c(DARK, .018, 1.7, X - .6, 2.62, BACK + .32, 0, 0, PI / 2); for (let k = 0; k < 5; k++) { const x = X - 1.3 + k * .34, q = own.has('stove') ? '#2f2a33' : '#c8803a'; M.c(q, .1 + (k % 3) * .025, .05, x, 2.3, BACK + .34, PI / 2).b(DARK, .025, .22, .02, x, 2.5, BACK + .33); }
  M.c(INK, .2, .04, X + 1.55, 2.75, BACK + .03, PI / 2).c('#ffffff', .17, .05, X + 1.55, 2.75, BACK + .035, PI / 2).b(INK, .015, .12, .01, X + 1.55, 2.8, BACK + .07).b(INK, .09, .015, .01, X + 1.59, 2.75, BACK + .07);
  M.c('#dc3a24', .075, .38, L + .14, .95, 1.5).c(INK, .03, .07, L + .14, 1.17, 1.5).b('#ffffff', .04, .3, .4, L + .04, 1.95, 1.4).b('#dc3a24', .045, .18, .06, L + .045, 1.95, 1.4).b('#dc3a24', .045, .06, .18, L + .045, 1.95, 1.4); // extinguisher, first aid
  const bz = own.has('deck') ? -1.45 : -.4; M.f('#7a8a92', .2, .16, .5, L + .34, .25, bz).c(INK, .205, .04, L + .34, .51, bz).f('#ffc52e', .19, .16, .32, L + .42, .16, bz + (own.has('deck') ? -.5 : .6)).c('#8fc4d8', .17, .02, L + .42, .3, bz + (own.has('deck') ? -.5 : .6)); // bin, bucket
  for (let k = 0; k < 3; k++) M.q(DARK, .03, .03, .03, L + .05, 1.75, -2.9 + k * .4).b([o.sign, '#ffffff', '#2f3e5c'][k], .06, .62, .26, L + .08, 1.42, -2.9 + k * .4); // aprons on hooks
  M.b('#5a4a52', 4.4, .02, .5, X + .1, .012, .5).b('#5a4a52', 3.9, .02, .5, X - .8, .012, ROW - .52); // mats where people stand all night
  if (own.has('garden')) for (let k = 0; k < 4; k++) { M.f('#d8663a', .1, .08, .16, L + .2, 1.3, -1.9 + k * .32).b(WOOD, .3, .03, .34, L + .2, 1.2, -1.9 + k * .32); for (let j = 0; j < 7; j++) M.s(j % 2 ? '#4f9c3f' : '#7cc95c', .05, .04, .04, L + .2 + Math.cos(j * 2.4) * .06, 1.42 + (j % 3) * .05, -1.9 + k * .32 + S(j * 2.4) * .06); }
  if (own.has('breakroom')) { const x = X + 2.7, z = 1.75; M.c(WOOD, .34, .05, x, .7, z).c(DARK, .035, .68, x, .35, z).c(DARK, .2, .03, x, .02, z).c('#ffffff', .05, .09, x - .1, .77, z + .06).c('#6b3a1f', .042, .01, x - .1, .816, z + .06).b('#fff0b8', .2, .02, .14, x + .1, .735, z - .06, 0, .4); for (const s of [-1, 1]) M.c(o.sign, .17, .06, x - .02, .46, z + s * .56).c(DARK, .025, .44, x - .02, .22, z + s * .56); }
  if (own.has('deck')) { const x = L + .44, z = -.3; for (const a of [-.32, .32]) for (const b of [-.38, .38]) M.c(DARK, .025, .5, x + a, .25, z + b); M.b(STEEL, .8, 1.12, .92, x, 1.02, z).b(o.sign, .03, .12, .92, x + .4, 1.52, z).c(STEEL, .07, .7, x - .15, 1.9, z); for (const y of [.72, 1.16]) { M.b(INK, .03, .34, .8, x + .4, y, z).b(DARK, .05, .035, .6, x + .44, y + .1, z); Lg.b('#ff9a3a', .02, .1, .56, x + .415, y - .04, z); } } // the deck oven: two stone floors, one fire
  if (o.dirt) for (let k = 0; k < o.dirt * 12; k++) M.s('#7a6a4a', .06 + (k % 4) * .04, .005, .05 + (k % 3) * .04, L + .5 + (k * 1.37) % (WIDE - 1), .006, BACK + 1 + (k * .83) % 5, 0, k);
  // the island: steel tables where nobody is posted yet
  slots(hw).forEach(([x, z], k) => { if (k < o.used) return; M.b(STEEL, 1.24, .05, .52, x, .8, z).b(STEEL, 1.16, .03, .46, x, .26, z); for (const a of [-.57, .57]) for (const b of [-.2, .2]) M.c(DARK, .022, .78, x + a, .4, z + b); if (k === 0) M.b(WOOD, .55, .045, .34, x - .2, .85, z).b('#e8edf0', .24, .012, .05, x - .1, .88, z).b(INK, .1, .03, .04, x + .07, .88, z).c('#ffffff', .12, .1, x + .4, .88, z); if (k === 1) for (let j = 0; j < 5; j++) M.c('#fffaf2', .15, .02, x - .25, .84 + j * .024, z).c('#e8ddcc', .09, .021, x - .25, .842 + j * .024, z); if (k === 1) M.c('#8ccf4d', .05, .2, x + .2, .93, z).c('#dc3a24', .05, .2, x + .36, .93, z); if (k > 1) M.b(['#d9aa72', '#cfd6da', '#c99a62'][k - 2], .4, .2, .32, x - .2 + (k % 2) * .3, .38, z); if (k === 3) M.l(STEEL, [[0, .83], [.1, .83], [.2, 1], [.21, .99], [.1, .82], [0, .82]], x + .3, 0, z); });
  const m = M.done({ roughness: .5 }); m.castShadow = m.receiveShadow = true; g.add(m, glow(Lg)); return g;
}
globalThis.GALLEY = { WIDE, BACK, FRONT, DOOR, HATCH, AISLE, ROW, mid, lane, slots, sinkAt, drop, zone, route, wall, build };
})();
