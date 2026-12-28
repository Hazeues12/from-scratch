// Walls you draw yourself: half walls, glass, slats. First the plan (where they may stand, and how people walk around them), then the drawing.
(() => {
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), has = Object.hasOwn, r2 = x => Math.round(x * 100) / 100;
// name, height, dollars a yard, color
const KIND = { half: ['Half wall', 1.05, 14, '#fff0d2'], tall: ['Full wall', 2.7, 26, '#ffd9a0'], glass: ['Glass', 2.15, 40, '#3b1236'], slats: ['Wood slats', 2.2, 22, '#a8623a'], hedge: ['Planter wall', .8, 30, '#d8663a'] };
const MOST = 8, SHORT = .5, LONG = 7, BACK = -4.9, FRONT = -.75, NEAR = .34, CELL = .25;
const size = w => Math.hypot(w.x2 - w.x, w.y2 - w.y), cost = w => Math.max(5, Math.round(size(w) * KIND[w.kind][2]));
// whatever a save or a friend says, only walls that can stand are kept
const of = room => (Array.isArray(room?.walls) ? room.walls : []).filter(w => w && typeof w === 'object' && has(KIND, String(w.kind)) && [w.x, w.y, w.x2, w.y2].every(v => Number.isFinite(v) && Math.abs(v) < 12) && size(w) >= SHORT - .01 && size(w) <= LONG + .01).slice(0, MOST).map(w => ({ x: w.x, y: w.y, x2: w.x2, y2: w.y2, kind: w.kind, color: /^#[0-9a-f]{6}$/i.test(w.color) ? w.color : KIND[w.kind][3] }));
const off = (w, x, y) => { const a = w.x2 - w.x, b = w.y2 - w.y, t = clamp(((x - w.x) * a + (y - w.y) * b) / (a * a + b * b || 1), 0, 1); return Math.hypot(x - w.x - a * t, y - w.y - b * t); };
const free = (L, x, y, d = NEAR) => L.every(w => off(w, x, y) >= d);
// can somebody walk straight from one point to the other?
const straight = (L, a, b) => { if (!L.length) return true; const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / .1); for (let k = 0; k <= n; k++) if (!free(L, a[0] + (b[0] - a[0]) * k / (n || 1), a[1] + (b[1] - a[1]) * k / (n || 1), NEAR - .06)) return false; return true; };
// the nearest place to stand that is not inside a wall
function nudge(L, x, y, hw) { if (free(L, x, y)) return [x, y]; for (let r = .1; r < 2.5; r += .1) for (let k = 0; k < 16; k++) { const p = [x + Math.cos(k * .3927) * r, y + Math.sin(k * .3927) * r]; if (Math.abs(p[0]) < hw - .25 && p[1] > -4.6 && p[1] < 1.25 && free(L, ...p)) return p; } return [x, y]; }
// the corners to turn on the way, or null if there is no way through
function route(L, a, b, hw) {
  if (straight(L, a, b)) return []; const W = Math.floor((hw * 2 - .5) / CELL) + 1, H = Math.floor(5.95 / CELL) + 1, X = i => -hw + .25 + i * CELL, Y = j => -4.65 + j * CELL, open = Array.from({ length: W * H }, (_, k) => free(L, X(k % W), Y(Math.floor(k / W))));
  const cell = p => { let best = -1, d = 9; for (let k = 0; k < open.length; k++) if (open[k]) { const q = Math.hypot(X(k % W) - p[0], Y(Math.floor(k / W)) - p[1]); if (q < d) { d = q; best = k; } } return best; }, s = cell(b), e = cell(a); if (s < 0 || e < 0) return null;
  const from = new Int32Array(W * H).fill(-1), Q = [s]; from[s] = s; for (let n = 0; n < Q.length && from[e] < 0; n++) { const k = Q[n], i = k % W, j = Math.floor(k / W); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = i + u, y = j + v, m = y * W + x; if (x < 0 || y < 0 || x >= W || y >= H || !open[m] || from[m] >= 0 || u && v && !(open[j * W + x] && open[y * W + i])) continue; from[m] = k; Q.push(m); } }
  if (from[e] < 0) return null; const P = [a]; for (let k = e; ; k = from[k]) { P.push([X(k % W), Y(Math.floor(k / W))]); if (k === s) break; } P.push(b);
  const out = []; let at = 0; while (at < P.length - 1) { let to = P.length - 1; while (to > at + 1 && !straight(L, P[at], P[to])) to--; if (to < P.length - 1) out.push(P[to]); at = to; } return out;
}
// the same for a walk that already has corners in it, such as one into the kitchen
const through = (L, P, hw) => { const out = []; for (let k = 1; k < P.length; k++) { if (L.length && P[k - 1][0] > -hw && P[k][0] > -hw) out.push(...route(L, P[k - 1], P[k], hw) || []); if (k < P.length - 1) out.push(P[k]); } return out; };
// where people come in, where the kitchen door is, where trays go, and where guests order
const keep = (hw, door) => [door, [-hw + .5, -.3], [-hw + .52, 1.3], [0, .5]];
// a tidy line: on the grid, straight if it is nearly straight, and joined to whatever it almost touches
function tidy(w, L, hw) {
  const X = hw - .02, snap = v => Math.round(v / CELL) * CELL, pt = (x, y) => { for (const o of L) for (const [a, b] of [[o.x, o.y], [o.x2, o.y2]]) if (Math.hypot(a - x, b - y) < .32) return [a, b]; return [x > hw - .3 ? X : x < -hw + .3 ? -X : clamp(snap(x), -X, X), y < BACK + .3 ? BACK : clamp(snap(y), BACK, FRONT)]; };
  const [x, y] = pt(w.x, w.y); let [x2, y2] = pt(w.x2, w.y2); const dx = Math.abs(x2 - x), dy = Math.abs(y2 - y); if (dx < dy * .25) x2 = x; else if (dy < dx * .25) y2 = y; const d = Math.hypot(x2 - x, y2 - y); if (d > LONG) { x2 = x + (x2 - x) / d * LONG; y2 = y + (y2 - y) / d * LONG; } return { ...w, x: r2(x), y: r2(y), x2: r2(x2), y2: r2(y2) };
}
// why it cannot stand there, or '' if it can. seats: [x, z] of every chair. L: the walls that are already up
function trouble(w, L, hw, door, seats = []) {
  if (L.length >= MOST) return `${MOST} walls is as many as this room can take.`; if (size(w) < SHORT) return 'Too short. Drag further.'; if (off(w, ...door) < .8) return 'That would block the front door.'; if (off(w, -hw + .5, -.3) < .75) return 'That would block the way to the kitchen.';
  const all = [...L, w]; for (const p of keep(hw, door).slice(1)) if (!route(all, door, p, hw)) return 'That would shut people in. Leave a gap to walk through.'; if (seats.some(([x, z]) => off(w, x, z) < .3)) return 'Somebody sits there.'; if (seats.some(p => route(L, door, p, hw) && !route(all, door, p, hw))) return 'Nobody could get to one of the seats. Leave a gap.'; return '';
}
// somewhere sensible, for whoever would rather not draw
const suggest = (kind, L, hw, door, seats) => { for (const y of [-3.4, -2.4, -1.6]) for (const x of [-hw + 2.6, hw - 2.6, 0, -hw + 4, hw - 4]) for (const [a, b] of [[0, .9], [.9, 0]]) { const w = tidy({ x: x - a, y: y - b, x2: x + a, y2: y + b, kind, color: KIND[kind][3] }, [], hw); if (L.every(o => off(o, (w.x + w.x2) / 2, (w.y + w.y2) / 2) > .8) && !trouble(w, L, hw, door, seats)) return w; } return null; };

// ---------- the picture ----------
// M: the shared model builder. glass(x, y, z, w, h, a): a clear pane. sd: tint to use instead of its own color
function draw(M, w, { mix, glass }, tint) {
  const c = tint || w.color, d = size(w), x = (w.x + w.x2) / 2, z = (w.y + w.y2) / 2, a = -Math.atan2(w.y2 - w.y, w.x2 - w.x), h = KIND[w.kind][1], dark = mix(c, '#1a0812', .3), lite = mix(c, '#ffffff', .3), at = u => [x + Math.cos(a) * u, z - Math.sin(a) * u], bar = (u, y, wide, high, deep, k) => { const [p, q] = at(u); M.x(k, wide, high, deep, p, y, q, 0, a, 0); };
  if (w.kind === 'half') { bar(0, h / 2, d, h, .14, c); bar(0, h + .03, d + .08, .07, .24, dark); bar(0, .07, d + .02, .14, .17, dark); }
  if (w.kind === 'tall') { bar(0, h / 2, d, h, .16, c); bar(0, .08, d + .02, .16, .2, dark); bar(0, h - .04, d + .02, .1, .2, lite); }
  if (w.kind === 'glass') { const n = Math.max(1, Math.round(d / 1.1)); for (let k = 0; k <= n; k++) bar(-d / 2 + d * k / n, h / 2, .07, h, .09, c); for (const y of [.05, 1.1, h]) bar(0, y, d + .07, .07, .09, c); glass(x, h / 2, z, d, h - .05, a); }
  if (w.kind === 'slats') { const n = Math.max(3, Math.round(d / .17)); for (let k = 0; k <= n; k++) bar(-d / 2 + d * k / n, h / 2, .06, h, .1, k % 2 ? c : lite); bar(0, .06, d + .08, .12, .16, dark); bar(0, h + .03, d + .08, .07, .16, dark); }
  if (w.kind === 'hedge') { bar(0, h / 2, d, h, .34, c); bar(0, h, d + .06, .07, .4, dark); const n = Math.round(d / .16); for (let k = 0; k <= n; k++) { const [p, q] = at(-d / 2 + .08 + (d - .16) * k / n); M.s(tint || ['#3f8a3a', '#5fa648', '#2f7a34'][k % 3], .15, .2 + (k * 7 % 4) * .03, .16, p, h + .16 + (k * 5 % 3) * .04, q); if (k % 4 === 1) M.q(tint || ['#ef5da8', '#ffc52e', '#ffffff'][k % 3], .05, .05, .05, p, h + .38, q + .08); } }
}

// ---------- drawing them ----------
// ctx: room() what is being decorated, home(), S, W (3D), btn, usd, esc, toast, X, save, render
function ui(ctx) {
  const { btn, usd, toast, X, W } = ctx; let kind = 'half', sel = null, act = null; const S = () => ctx.S, mine = () => { const r = ctx.room().room; return r.walls = of(r); }, show = ghost => W.drawWalls(ctx.room(), ghost, sel), pay = n => { S().cash = ENGINE.round2(S().cash - n); }, others = () => mine().filter((_, k) => k !== sel), why = (w, L) => trouble(w, L, W.halfWide, W.doorAt, W.chairs());
  const done = fx => { X.fx(fx); show(); ctx.save(); ctx.render(); };
  function put(w) { const c = cost(w), t = why(w, mine()); if (t) { X.fx('sad'); toast(t); } else if (S().cash < c) { X.fx('sad'); toast(`That wall costs ${usd(c)}.`); } else { pay(c); mine().push(w); sel = mine().length - 1; toast(`${KIND[w.kind][0]}, ${usd(c)}.`); return done('drop'); } show(); ctx.render(); }
  // swap the picked wall for a changed one, if that can stand
  function change(w) { const L = mine(), old = L[sel]; if (!old) return; const more = Math.max(0, cost(w) - cost(old)), t = why(w, others()); if (t || S().cash < more) { X.fx('sad'); toast(t || `That costs ${usd(more)} more.`); return show(); } pay(more); L[sel] = w; done('drop'); }
  return {
    get busy() { return !!act; }, leave() { act = null; if (sel != null) { sel = null; show(); } },
    view() {
      const L = mine(), w = L[sel], names = Object.entries(KIND);
      if (w) return `<div class="sheetlike stack"><div class="row between"><h3>${KIND[w.kind][0]}</h3><input type="color" id="wlc" value="${w.color}" data-i="wallc" aria-label="Color"></div><p class="small">Drag it to move it. People walk around it.</p><div class="chips">${names.map(([k, [n]]) => btn('wallkind', n, '', `data-id="${k}" aria-pressed="${w.kind === k}"`)).join('')}</div><div class="chips">${btn('wallturn', 'Turn')}${btn('walldown', `Take it down, ${usd(Math.round(cost(w) / 2))} back`)}${btn('walldone', 'Done', 'dark')}</div></div>`;
      return `<p class="small">Pick a kind, then <b>drag a line on the floor</b>. Tap a wall to change it. ${L.length} of ${MOST} up.</p><div class="chips">${names.map(([k, [n, , c]]) => btn('wallkind', `${n}, ${usd(c)} a yard`, '', `data-id="${k}" aria-pressed="${kind === k}"`)).join('')}</div>${btn('walladd', 'Put one up for me', '', `style="width:100%" ${L.length >= MOST ? 'disabled' : ''}`)}`;
    },
    down(e) { const k = W.pickWall(e), p = W.floorAt(e); if (k != null) { if (k !== sel) { sel = k; show(); ctx.render(); } if (p) act = { move: { ...mine()[k] }, p, w: null }; return !!p; } if (!p) return false; if (sel != null) { sel = null; show(); ctx.render(); } act = { p }; return true; },
    move(e) { if (!act) return; const q = W.floorAt(e); if (!q) return; const hw = W.halfWide; if (act.move) { const m = act.move, dx = q[0] - act.p[0], dy = q[1] - act.p[1]; if (!act.w && Math.hypot(dx, dy) < .15) return; act.w = tidy({ ...m, x: m.x + dx, y: m.y + dy, x2: m.x2 + dx, y2: m.y2 + dy }, [], hw); } else act.w = tidy({ x: act.p[0], y: act.p[1], x2: q[0], y2: q[1], kind, color: KIND[kind][3] }, mine(), hw); const bad = size(act.w) >= SHORT && why(act.w, act.move ? others() : mine()); show({ w: act.w, bad: !!bad }); },
    up() { const a = act; act = null; if (!a?.w) return; if (a.move) change(a.w); else if (size(a.w) >= SHORT) put(a.w); else show(); },
    A: {
      wallkind(d) { if (!has(KIND, d.id)) return; const w = mine()[sel]; if (w) return change({ ...w, kind: d.id, color: w.color === KIND[w.kind][3] ? KIND[d.id][3] : w.color }); kind = d.id; ctx.render(); },
      wallturn() { const w = mine()[sel]; if (!w) return; const x = (w.x + w.x2) / 2, y = (w.y + w.y2) / 2, a = (w.x2 - w.x) / 2, b = (w.y2 - w.y) / 2, c = Math.SQRT1_2, u = (a - b) * c, v = (a + b) * c, top = Math.min(0, FRONT - y - Math.abs(v)), low = Math.max(0, BACK - y + Math.abs(v)); const n = { ...w, x: r2(x - u), y: r2(y - v + top + low), x2: r2(x + u), y2: r2(y + v + top + low) }; if (n.y < BACK - .01 || n.y2 < BACK - .01) return toast('There is no room to turn it.'); change(n); },
      walldown() { const L = mine(), w = L[sel]; if (!w) return; pay(-Math.round(cost(w) / 2)); L.splice(sel, 1); sel = null; done('sad'); }, walldone() { sel = null; show(); ctx.render(); },
      walladd() { const w = suggest(kind, mine(), W.halfWide, W.doorAt, W.chairs()); if (w) put(w); else toast('There is no good spot left. Move some furniture, or draw one yourself.'); },
    },
    I: { wallc(e) { const w = mine()[sel]; if (w && /^#[0-9a-f]{6}$/i.test(e.value)) { w.color = e.value; show(); ctx.save(); } } },
  };
}
globalThis.WALLS = { KIND, MOST, SHORT, BACK, FRONT, size, cost, of, off, free, straight, nudge, route, through, tidy, trouble, suggest, draw, ui };
})();
