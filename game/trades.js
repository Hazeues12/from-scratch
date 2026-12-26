// One hands-on job for each shop that used to share somebody else's: bouquets, hems, records, gift wrap, the scale, the grocery bag, sushi rolls,
// buffet trays, and stretching strudel dough at home. Each job has its rules, its words, and its picture. craft.js and more.js run them.
(() => {
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), TAU = Math.PI * 2, r2 = x => Math.round(x * 100) / 100, has = Object.hasOwn;
const base = (kind, name, n, r, more) => ({ kind, name, pay: 0, parts: Array(n).fill(0), scores: [], k: 0, t: 0, wob: r() * 6, ...more });
const near = (a, b) => { const d = Math.abs(((a - b) % TAU + TAU) % TAU); return Math.min(d, TAU - d); };
const good = (s, a, b, c) => ({ s, fx: s >= 70 ? 'ding' : 'drop', say: s >= 88 ? a : s >= 50 ? b : c });
const shuffle = (a, r) => { a = [...a]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };

// what goes in a grocery bag, heaviest and hardest first
const BAG = ['potato', 'butternutsquash', 'cabbage', 'coconut', 'apple', 'onion', 'lemon', 'avocado', 'tomato', 'peach', 'bread', 'egg', 'raspberries'];
const FOLDS = ['Left', 'Right', 'Far', 'Near'], SHOW = .62, BEAT = .64, LEAD = 1.7, SEWTIME = 8, TRAYTIME = 10;
const DELI = ['pastrami', 'smoked turkey', 'ham', 'corned beef', 'salami'];
const seam = (p, t) => Math.sin(t * .9 + p.wob) * .5 + Math.sin(t * 1.7 + p.wob * 2) * .22;

const JOBS = {
  // ---------- florist: an even bouquet ----------
  bouquet: {
    name: 'Arrange the bouquet', say: 'The vase turns. Add a stem when an <b>empty space</b> comes to the front.',
    start: r => base('bouquet', 'Arrange the bouquet', 5, r, { ang: r() * .5, put: [0], stems: [0] }),
    step(p, dt) { if (p.k < 5) p.ang += dt * (1.15 + p.k * .13); },
    act(p) { if (p.k >= 5) return null; const at = -p.ang, slots = [0, 1, 2, 3, 4, 5].filter(k => !p.put.includes(k)); let best = slots[0]; for (const k of slots) if (near(at, k * TAU / 6) < near(at, best * TAU / 6)) best = k; const off = near(at, best * TAU / 6), s = clamp(Math.round(100 - Math.max(0, off - .15) * 230), 0, 100); p.put.push(best); p.stems.push(at); p.k++; p.scores.push(s); return good(s, 'Lovely. It has room to breathe.', 'A little crowded there.', 'Two stems in one spot.'); },
    buttons: () => [['Add the stem', 0, 'go']], count: p => `${Math.min(p.k + 1, 5)} of 5`,
    did: ['That bouquet looks good from every side.', 'All the flowers are on one side.'],
    build({ T, g, mesh, cyl, ell, mat, add }) {
      const turn = new T.Group(); turn.add(mesh(cyl(.2, .13, .42, 32), mat('#4f9ab0', { roughness: .25 }), 0, .25, 0), mesh(cyl(.21, .21, .03, 32), mat('#fff3dc'), 0, .46, 0)); const dots = []; for (let k = 0; k < 6; k++) { const d = ell(mat('#ffffff', { emissive: '#ffd23f', emissiveIntensity: .7 }), .03, .03, .03, Math.sin(k * TAU / 6) * .3, .5, Math.cos(k * TAU / 6) * .3); dots.push(d); turn.add(d); } const mid = ell(mat('#5f9a4a'), .15, .12, .15, 0, .56, 0); turn.add(mid); g.add(mesh(cyl(.42, .45, .05, 40), mat('#b8743d'), 0, .025, 0), turn); let n = 0;
      const COL = ['#ef5da8', '#ffc52e', '#e2452e', '#ffffff', '#8a5ac8', '#ff8a5a'];
      const stem = (a, k) => { const s = new T.Group(), st = mesh(cyl(.012, .015, .5, 8), mat('#4f8a3a'), 0, .25, 0), head = new T.Group(); for (let j = 0; j < 7; j++) head.add(ell(mat(COL[k % 6]), .062, .03, .05, Math.cos(j * TAU / 7) * .068, 0, Math.sin(j * TAU / 7) * .068)); head.add(ell(mat(k % 6 === 1 ? '#8a4a1a' : '#ffd23f'), .04, .035, .04, 0, .02, 0)); head.position.y = .52; s.add(st, head); s.position.y = .42; s.rotation.order = 'YXZ'; s.rotation.y = a; s.rotation.x = .55; return s; };
      return p => { turn.rotation.y = p.ang; while (n < p.stems.length) { const s = stem(p.stems[n], n); s.userData.in = 1; turn.add(s); n++; } dots.forEach((d, k) => d.visible = !p.put.includes(k)); turn.children.forEach(s => { if (s.userData.in > 0) { s.userData.in = Math.max(0, s.userData.in - .06); s.position.y = .42 + s.userData.in * .5; } }); };
    } },
  // ---------- clothes: keep the needle on the chalk ----------
  sew: {
    name: 'Take up the hem', say: 'The cloth runs under the needle. Nudge it to keep the needle on the <b>chalk line</b>.',
    start: r => base('sew', 'Take up the hem', 1, r, { x: 0, ok: 0, trail: [] }),
    step(p, dt) { if (p.scores.length) return; if (!p.t) p.x = seam(p, 0); p.t += dt; const off = Math.abs(p.x - seam(p, p.t)); if (off < .15) p.ok += dt; else if (off < .27) p.ok += dt * .45; if (p.t >= SEWTIME) p.scores.push(clamp(Math.round(p.ok / SEWTIME * 106), 0, 100)); },
    act(p, k) { if (p.scores.length) return null; p.x = clamp(p.x + (+k ? .13 : -.13), -.9, .9); return { fx: 'tap' }; },
    buttons: () => [['Left', 0, 'dark'], ['Right', 1, 'dark']], count: () => '', live: p => p.scores.length ? '' : Math.abs(p.x - seam(p, p.t)) < .15 ? ['On the line', 1] : p.x < seam(p, p.t) ? ['Go right', 2] : ['Go left', 2],
    did: ['You cannot even see the stitches.', 'One leg is shorter than the other.'],
    build({ g, mesh, box, cyl, mat }) {
      g.add(mesh(box(1.7, .05, 1.3, .03), mat('#b8743d'), 0, .025, 0), mesh(box(1.5, .03, 1.24, .01), mat('#3f6fa8', { roughness: .95 }), 0, .065, 0)); const chalk = Array.from({ length: 15 }, () => { const m = mesh(box(.05, .01, .06, .003), mat('#ffffff'), 0, .088, 0); m.castShadow = false; g.add(m); return m; }), thread = Array.from({ length: 24 }, () => { const m = mesh(box(.028, .012, .035, .003), mat('#ffc52e'), 0, .092, 0); m.visible = false; m.castShadow = false; g.add(m); return m; });
      const foot = mesh(box(.16, .02, .13, .01), mat('#cfd6da', { metalness: .7, roughness: .3 }), 0, .11, .02), pin = mesh(cyl(.012, .004, .36, 10), mat('#e8eef0', { metalness: .8, roughness: .2 }), 0, .3, 0), head = mesh(box(.24, .22, .22, .05), mat('#dc3a24', { roughness: .4 }), 0, .56, 0); g.add(foot, pin, head); let last = 0;
      return p => { const X = x => x * .62; for (let j = 0; j < 15; j++) { const step = .28, a = Math.floor(p.t / step) * step + (j - 6) * step, z = (p.t - a) * .3; chalk[j].position.set(X(seam(p, a)), .088, clamp(z, -.6, .6)); chalk[j].visible = Math.abs(z) < .58; } if (p.t - last > .12 && !p.scores.length) { last = p.t; p.trail.unshift([p.x, p.t]); p.trail.length = Math.min(24, p.trail.length); } thread.forEach((m, k) => { const q = p.trail[k]; m.visible = !!q && (p.t - q[1]) * .3 < .58; if (q) m.position.set(X(q[0]), .092, (p.t - q[1]) * .3); }); for (const o of [foot, pin, head]) o.position.x += (X(p.x) - o.position.x) * .45; pin.position.y = p.scores.length ? .34 : .27 + Math.sin(p.t * 38) * .06; };
    } },
  // ---------- music: drop the needle between two songs ----------
  cue: {
    name: 'Find the song', say: 'Set the needle down in the <b>gold gap</b> before the song they want.',
    start: r => base('cue', 'Find the song', 3, r, { marks: shuffle([.22, .4, .58, .76], r).slice(0, 3) }),
    pos(p) { const v = (p.t * (.4 + p.k * .06)) % 2; return v < 1 ? v : 2 - v; }, step(p, dt) { if (p.k < 3) p.t += dt; },
    act(p) { if (p.k >= 3) return null; const s = clamp(Math.round(100 - Math.max(0, Math.abs(JOBS.cue.pos(p) - p.marks[p.k]) - .022) * 640), 0, 100); p.scores.push(s); p.at = JOBS.cue.pos(p); p.k++; p.t = .02; return good(s, 'Right in the quiet part.', 'You caught the first word.', 'That is the middle of a drum solo.'); },
    buttons: () => [['Set it down', 0, 'go']], count: p => `Song ${Math.min(p.k + 1, 3)} of 3`,
    did: ['You dropped the needle right on the first note.', 'You scratched it. I heard you scratch it.'],
    build({ T, g, mesh, box, cyl, tor, mat }) {
      g.add(mesh(box(1.5, .12, 1.15, .05), mat('#6a3f2a', { roughness: .5 }), 0, .06, 0)); const disc = new T.Group(); disc.position.set(-.14, .14, 0); disc.add(mesh(cyl(.52, .52, .02, 64), mat('#17141c', { roughness: .25 }), 0, 0, 0), mesh(cyl(.13, .13, .024, 40), mat('#dc3a24'), 0, .002, 0), mesh(box(.07, .003, .02, .001), mat('#fff3dc'), .07, .016, 0)); g.add(disc); const R = v => .49 - v * .33;
      const rings = [.22, .4, .58, .76].map(v => { const m = mesh(tor(R(v), .007), mat('#4a4452'), -.14, .152, 0); m.rotation.x = Math.PI / 2; m.castShadow = false; m.userData.v = v; g.add(m); return m; }); const arm = new T.Group(); arm.position.set(.55, .2, -.42); const L = .86; arm.add(mesh(box(.03, .03, L, .01), mat('#d9dee2', { metalness: .7, roughness: .3 }), 0, .03, L / 2), mesh(box(.07, .06, .12, .015), mat('#ffc52e'), 0, .01, L)); g.add(mesh(cyl(.07, .08, .14, 24), mat('#cfd6da', { metalness: .6 }), .55, .16, -.42), arm);
      return (p, dt) => { disc.rotation.y -= dt * 3.4; const v = p.k < 3 ? JOBS.cue.pos(p) : p.at, want = R(v), dx = -.14 - .55, dz = .42, D = Math.hypot(dx, dz), c = clamp((D * D + L * L - want * want) / (2 * D * L), -1, 1), toward = Math.atan2(dx, dz); arm.rotation.y = toward + Math.acos(c); arm.rotation.x = p.k < 3 ? -.05 : .01; rings.forEach(m => { const on = p.k < 3 && m.userData.v === p.marks[p.k]; m.material.color.set(on ? '#ffc52e' : '#4a4452'); m.scale.setScalar(1); m.material.emissive?.set(on ? '#a86a00' : '#000000'); }); };
    } },
  // ---------- toys: fold the paper in the right order ----------
  wrap: {
    name: 'Wrap the present', say: 'Watch which flap folds, then fold them in the <b>same order</b>.',
    start: r => { const o = []; for (let k = 0; k < 5; k++) { let n; do n = Math.floor(r() * 4); while (n === o.at(-1)); o.push(n); } return base('wrap', 'Wrap the present', 5, r, { order: o, done: [] }); },
    showing: p => p.t < .5 + p.order.length * SHOW ? Math.floor((p.t - .5) / SHOW) : null,
    step(p, dt) { p.t += dt; const now = JOBS.wrap.showing(p) == null; if (now !== !!p.go) { p.go = now; return true; } },
    act(p, k) { if (!p.go || p.k >= 5) return null; const s = +k === p.order[p.k] ? 100 : 0; p.done.push(+k); p.last = [+k, p.t]; p.scores.push(s); p.k++; return { s, fx: s ? 'tap' : 'sad', say: s ? '' : `That one was ${FOLDS[p.order[p.k - 1]].toLowerCase()}.` }; },
    buttons: p => FOLDS.map((n, k) => [n, k, 'dark', !p.go]), count: p => p.go ? `Fold ${Math.min(p.k + 1, 5)} of 5` : 'Watch',
    did: ['It is wrapped so well I do not want to give it away.', 'It looks like the present wrapped itself.'],
    build({ T, g, mesh, box, mat }) {
      g.add(mesh(box(1.8, .05, 1.3, .03), mat('#b8743d'), 0, .025, 0), mesh(box(.62, .34, .62, .02), mat('#c08a55'), 0, .22, 0)); const flap = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([x, z]) => { const h = new T.Group(), m = mesh(box(x ? .46 : .6, .015, x ? .6 : .46, .003), mat('#ef5da8', { roughness: .4 }), x * .23, 0, z * .23); h.position.set(x * .32, .4, z * .32); h.add(m); h.userData = { x, z, f: 0, m }; g.add(h); return h; }); const bow = new T.Group(); for (const s of [-1, 1]) bow.add(mesh(box(.2, .06, .11, .03), mat('#ffc52e'), s * .11, .05, 0)); bow.position.y = .43; bow.visible = false; g.add(bow);
      return (p, dt) => { const n = JOBS.wrap.showing(p); flap.forEach((h, k) => { const u = h.userData, show = n != null && p.order[n] === k && (p.t - .5) % SHOW < SHOW * .72 && p.t > .5, hit = p.last?.[0] === k && p.t - p.last[1] < .28, to = p.k >= 5 ? 1 : show || hit ? .85 : 0; u.f += (to - u.f) * Math.min(1, dt * 14); const a = (1.25 - u.f * 4.3) * .5 + .15; h.rotation.set(u.z ? u.z * a : 0, 0, u.x ? -u.x * a : 0); if (u.f > .5) h.rotation.set(u.z ? u.z * -(Math.PI - .06) * u.f : 0, 0, u.x ? u.x * (Math.PI - .06) * u.f : 0); u.m.material.color.set(show || hit ? '#ffc52e' : '#ef5da8'); }); bow.visible = p.k >= 5; };
    } },
  // ---------- deli: stop at the right weight ----------
  weigh: {
    name: 'Slice to order', say: '',
    start: r => { const m = DELI[Math.floor(r() * DELI.length)], n = [.5, .75, 1, .33, .66][Math.floor(r() * 5)]; return base('weigh', `Slice the ${m}`, 1, r, { want: n, w: 0, cut: [], meat: m, r: Math.floor(r() * 1e6) }); },
    words: p => `They asked for <b>${p.want === .33 ? 'a third of a pound' : p.want === .66 ? 'two thirds of a pound' : p.want === .5 ? 'half a pound' : p.want === .75 ? 'three quarters of a pound' : 'one pound'}</b>. Get the needle to the red mark.`,
    act(p, k) { if (p.scores.length) return null; k = +k; if (k === 2) { if (!p.cut.length) return null; const s = clamp(Math.round(100 - Math.max(0, Math.abs(p.w - p.want) - .02) * 620), 0, 100); p.scores.push(s); return good(s, 'Right on the mark.', p.w > p.want ? 'A bit over.' : 'A bit under.', p.w > p.want ? 'That is a lot more than they asked for.' : 'That is not enough for a sandwich.'); } if (k === 3) { if (!p.cut.length) return null; p.w = r2(p.w - p.cut.pop()); return { fx: 'tap' }; } if (p.w > 1.35) return null; p.r = (p.r * 48271 + 11) % 2147483647; const x = r2((k ? .03 : .13) + p.r % 1000 / 1000 * (k ? .03 : .06)); p.cut.push(x); p.w = r2(p.w + x); return { fx: 'chop' }; },
    buttons: p => [['Thick slice', 0, 'dark'], ['Thin slice', 1, 'dark'], ['Take one off', 3, '', !p.cut.length], ['Wrap it', 2, 'go', !p.cut.length]], count: p => `${p.w.toFixed(2)} lb`,
    did: ['Exactly what I asked for, to the slice.', 'I asked for one weight and paid for another.'],
    build({ T, g, mesh, box, cyl, mat }) {
      g.add(mesh(box(.95, .16, .6, .05), mat('#e8eef0', { metalness: .35, roughness: .35 }), 0, .08, .1), mesh(box(.8, .03, .52, .01), mat('#cfd6da', { metalness: .7, roughness: .3 }), 0, .2, .12)); const face = new T.Group(); face.position.set(0, .66, -.24); const rim = mesh(cyl(.36, .36, .07, 48), mat('#dc3a24', { roughness: .4 }), 0, 0, 0), dial = mesh(cyl(.32, .32, .075, 48), mat('#fffaf0'), 0, 0, .004); rim.rotation.x = dial.rotation.x = Math.PI / 2; face.add(rim, dial, mesh(box(.12, .4, .08, .02), mat('#cfd6da'), 0, -.42, -.03)); const A = w => -(w / 1.5) * TAU * .86 + TAU * .43; for (let k = 0; k <= 12; k++) { const a = A(k * .125), t = mesh(box(k % 2 ? .012 : .02, k % 2 ? .035 : .06, .01, .002), mat('#3b1236'), -Math.sin(a) * .27, Math.cos(a) * .27, .045); t.rotation.z = a; face.add(t); }
      const mark = mesh(box(.035, .1, .014, .003), mat('#ff2f4e', { emissive: '#ff2f4e', emissiveIntensity: .4 }), 0, 0, .05), hand = new T.Group(); hand.add(mesh(box(.022, .24, .012, .003), mat('#24101f'), 0, .11, .056)); face.add(mark, hand); g.add(face); let pile = [], a = A(0);
      return p => { const m = A(p.want); mark.position.set(-Math.sin(m) * .27, Math.cos(m) * .27, .05); mark.rotation.z = m; a += (A(Math.min(1.5, p.w)) - a) * .14; hand.rotation.z = a; while (pile.length > p.cut.length) g.remove(pile.pop()); while (pile.length < p.cut.length) { const k = pile.length, o = mesh(cyl(.2, .2, p.cut[k] > .1 ? .022 : .009, 28), mat(k % 2 ? '#c4685c' : '#b25548', { roughness: .55 }), Math.sin(k * 2.4) * .08, .24 + k * .014, .14 + Math.cos(k * 1.7) * .05); o.scale.z = .8; g.add(o); pile.push(o); } };
    } },
  // ---------- grocer: heavy at the bottom ----------
  bag: {
    name: 'Pack the bag', say: 'Heavy and hard at the bottom, soft on top. Tap the <b>heaviest</b> one left.',
    start: r => { const L = BAG.filter(i => has(DATA.ING, i)), n = L.length, at = [0, 1, 2, 3, 4].map(k => Math.floor((k + r() * .85) * n / 5)); return base('bag', 'Pack the bag', 5, r, { items: shuffle(at.map(k => L[k]), r), in: [] }); },
    rank: id => BAG.indexOf(id),
    act(p, k) { const id = p.items[+k]; if (!id || p.in.includes(id)) return null; const under = p.items.filter(x => !p.in.includes(x) && JOBS.bag.rank(x) < JOBS.bag.rank(id)).length, s = clamp(100 - under * 45, 0, 100); p.in.push(id); p.scores.push(s); p.k++; const soft = DATA.ING[id].name.toLowerCase(); return { s, fx: s === 100 ? 'drop' : 'sad', say: s === 100 ? '' : `Something heavier is going on top of the ${soft}.` }; },
    buttons: p => p.items.map((id, k) => [DATA.ING[id].name, k, '', p.in.includes(id)]), count: p => `${p.in.length} of 5 in`,
    did: ['Eggs on top. You have done this before.', 'My bread is flat.'],
    build({ T, g, mesh, box, mat, food }) {
      const paper = mat('#c99a62', { roughness: .95, side: T.DoubleSide }), bag = new T.Group(); for (const [x, z, w, d] of [[-.24, 0, .012, .36], [.24, 0, .012, .36], [0, -.18, .49, .012]]) bag.add(mesh(box(w, .62, d, .003), paper, x, .33, z)); bag.add(mesh(box(.49, .3, .012, .003), paper, 0, .17, .18), mesh(box(.49, .012, .36, .003), paper, 0, .02, 0)); bag.position.z = -.12; g.add(mesh(box(1.8, .05, 1.2, .03), mat('#b8743d'), 0, 0, 0), bag); let L = null;
      return p => { L ||= p.items.map((id, k) => { const o = food(id, .43); o.position.set((k - 2) * .33, .04, .42); g.add(o); return o; }); L.forEach((o, k) => { const n = p.in.indexOf(p.items[k]); if (n < 0) return; const tx = ((n % 2) - .5) * .18, ty = .06 + n * .1, u = o.userData; u.f = Math.min(1, (u.f || 0) + .05); u.x0 ??= o.position.x; o.position.set(u.x0 + (tx - u.x0) * u.f, .04 + (ty - .04) * u.f + Math.sin(u.f * Math.PI) * .75, .42 + (-.12 - .42) * u.f); }); };
    } },
  // ---------- sushi: roll on the beat ----------
  roll: {
    name: 'Roll the maki', say: 'Press each time the <b>ring closes</b> on the mat. Even pressure, even roll.',
    start: r => base('roll', 'Roll the maki', 6, r, {}), beat: k => LEAD + k * BEAT,
    step(p, dt) { if (p.k >= 6) return; p.t += dt; if (p.t > JOBS.roll.beat(p.k) + BEAT * .5) { p.scores.push(0); p.k++; p.hit = 0; return { fx: 'drop', over: p.k >= 6 }; } },
    act(p) { if (p.k >= 6) return null; const off = p.t - JOBS.roll.beat(p.k); if (off < -BEAT * .5) return null; const s = clamp(Math.round(100 - Math.max(0, Math.abs(off) - .06) * 430), 0, 100); p.scores.push(s); p.k++; p.hit = s; return { s, fx: s >= 70 ? 'push' : 'drop', say: p.k >= 6 ? p.scores.reduce((a, b) => a + b) / 6 >= 80 ? 'Tight and round.' : 'It is a bit loose.' : '' }; },
    buttons: () => [['Press', 0, 'go']], count: p => `${Math.min(p.k + 1, 6)} of 6`,
    did: ['Tight little rolls. Not one grain out of place.', 'It fell apart before it got to my mouth.'],
    build({ T, g, mesh, box, cyl, tor, mat }) {
      const bam = mat('#c8a85a', { roughness: .8 }); g.add(mesh(box(1.8, .05, 1.2, .03), mat('#8a5a3a'), 0, .02, 0)); for (let k = 0; k < 22; k++) { const m = mesh(cyl(.02, .02, 1.2, 8), bam, 0, .065, -.45 + k * .042); m.rotation.z = Math.PI / 2; g.add(m); } const maki = new T.Group(), body = mesh(cyl(.13, .13, 1.05, 32), mat('#1f3a2a', { roughness: .55 }), 0, 0, 0); body.rotation.z = Math.PI / 2; maki.add(body); for (const s of [-1, 1]) for (const [r, c, d] of [[.118, '#fffdf4', .004], [.05, '#ff8a5a', .008], [.024, '#7ab85a', .012]]) { const q = mesh(cyl(r, r, .01, 28), mat(c), s * (.525 + d), 0, 0); q.rotation.z = Math.PI / 2; maki.add(q); } g.add(maki); const ring = mesh(tor(.24, .014), new T.MeshBasicMaterial({ color: '#ffc52e' }), 0, .5, 0), core = mesh(tor(.24, .008), new T.MeshBasicMaterial({ color: '#dc3a24' }), 0, .5, 0); ring.rotation.x = core.rotation.x = Math.PI / 2; ring.castShadow = core.castShadow = false; g.add(ring, core);
      return p => { const left = p.k < 6 ? JOBS.roll.beat(p.k) - p.t : 0, z = -.35 + p.k * .11, fat = 1.35 - p.k * .06; maki.position.set(0, .2, maki.position.z + (z - maki.position.z) * .2); maki.scale.set(1, fat, fat); maki.rotation.x += ((p.k * 1.05) - maki.rotation.x) * .2; ring.visible = core.visible = p.k < 6; const s = 1 + Math.max(0, left) * 2.1; ring.scale.set(s, s, 1); ring.position.z = core.position.z = maki.position.z; ring.material.color.set(Math.abs(left) < .1 ? '#8ccf4d' : '#ffc52e'); };
    } },
  // ---------- buffet: never an empty tray ----------
  trays: {
    name: 'Keep the trays full', say: 'Everybody is at the buffet at once. Refill each tray <b>before it runs out</b>, but not while it is still full.',
    start: r => base('trays', 'Keep the trays full', 1, r, { L: shuffle([.13, .175, .225], r).map(v => ({ v, q: .55 + r() * .25 })), gone: 0, waste: 0 }),
    step(p, dt) { if (p.scores.length) return; p.t += dt; for (const x of p.L) { x.q = Math.max(0, x.q - x.v * dt); if (x.q <= 0) p.gone += dt; } if (p.t >= TRAYTIME) p.scores.push(clamp(Math.round(100 - p.gone * 26 - p.waste * 130), 0, 100)); },
    act(p, k) { const x = p.L[+k]; if (!x || p.scores.length) return null; const over = Math.max(0, x.q + .62 - 1.02); p.waste += over; x.q = Math.min(1, x.q + .62); return { fx: over > .08 ? 'sad' : 'drop', say: over > .08 ? 'Too soon. That went on the floor.' : '' }; },
    buttons: () => ['Left', 'Middle', 'Right'].map((n, k) => [`Refill ${n.toLowerCase()}`, k, 'dark']), count: p => `${Math.max(0, Math.ceil(TRAYTIME - p.t))} seconds`, live3: p => p.L.map(x => x.q > .62 ? ['Plenty', 0] : x.q > .4 ? ['Getting low', 0] : x.q > .05 ? ['Refill now', 1] : ['Empty', 2]),
    did: ['Everything was hot and nothing ran out.', 'I got to the front and the tray was empty.'],
    build({ T, g, mesh, box, ell, mat }) {
      const C = [['#e8832a', '#f2a04a'], ['#5f9a4a', '#8ccf6d'], ['#f2dfa8', '#fff0c8']], piles = [0, 1, 2].map(k => { const x = (k - 1) * .56; g.add(mesh(box(.52, .1, .8, .03), mat('#cfd6da', { metalness: .7, roughness: .3 }), x, .05, 0), mesh(box(.46, .03, .74, .01), mat('#7d868c', { metalness: .6, roughness: .4 }), x, .1, 0)); const q = new T.Group(); for (let j = 0; j < 26; j++) q.add(ell(mat(C[k][j % 2]), .075, .05, .075, Math.sin(j * 2.4) * .18 * Math.sqrt(j / 26), .03 + (1 - j / 26) * .16, Math.cos(j * 2.4) * .32 * Math.sqrt(j / 26))); q.position.set(x, .1, 0); g.add(q); return q; });
      return p => piles.forEach((q, k) => { const v = p.L[k].q; q.visible = v > .02; q.scale.set(.6 + v * .4, Math.max(.05, v), .6 + v * .4); });
    } },
  // ---------- at home: strudel dough, thin enough to read through ----------
  stretch: {
    name: 'Stretch the strudel dough', say: 'Pull all four sides evenly until you can <b>read the letter</b> through it. When the dough is tight, let it rest a moment.',
    start: r => base('stretch', 'Stretch the strudel dough', 1, r, { side: [.12, .12, .12, .12], tight: 0, tears: 0 }),
    step(p, dt) { if (p.scores.length) return; p.t += dt; p.tight = Math.max(0, p.tight - dt * .42); },
    act(p, k) { k = +k; if (p.scores.length || !(k in p.side) || p.side[k] >= 1) return null; const low = Math.min(...p.side), tear = p.tight > .72 || p.side[k] - low > .4; p.side[k] = Math.min(1, r2(p.side[k] + .22)); p.tight += .33; if (tear) { p.tears++; p.tight = .3; } if (p.side.every(v => v >= 1)) p.scores.push(clamp(Math.round(100 - p.tears * 17 - Math.max(0, p.t - 24) * 1.2), 0, 100)); return tear ? { s: 0, fx: 'sad', say: 'A tear. Pinch it closed and slow down.' } : { s: 90, fx: 'push' }; },
    buttons: p => FOLDS.map((n, k) => [`Pull ${n.toLowerCase()}`, k, 'dark', p.side[k] >= 1]), count: p => p.tears ? `${p.tears} tear${p.tears === 1 ? '' : 's'}` : '', live: p => p.tight > .72 ? ['About to tear, wait', 2] : p.tight > .38 ? ['Getting tight', 0] : ['Rested, pull', 1],
    did: ['', ''],
    build({ T, g, mesh, box, mat }) {
      g.add(mesh(box(1.9, .05, 1.4, .03), mat('#b8743d'), 0, .02, 0)); const note = mesh(box(.6, .006, .78, .002), mat('#fffaf0'), 0, .05, 0); g.add(note); for (let k = 0; k < 9; k++) { const m = mesh(box(k === 8 ? .2 : .44 - (k * 7 % 5) * .03, .003, .022, .001), mat('#7a2e8e'), k === 8 ? .1 : -.02, .055, -.3 + k * .07); m.castShadow = false; g.add(m); } const sheet = mesh(box(1, .012, 1, .004), new T.MeshStandardMaterial({ color: '#f7e9c4', transparent: true, opacity: 1, roughness: .7 }), 0, .075, 0); g.add(sheet); const ed = [0, 1, 2, 3].map(() => { const m = mesh(box(1, .03, .04, .012), mat('#efd9a4'), 0, .08, 0); g.add(m); return m; }), holes = []; let v = [.12, .12, .12, .12];
      return p => { v = v.map((a, k) => a + (p.side[k] - a) * .16); const [l, r, f, n] = v.map((a, k) => (k < 2 ? .22 + a * .62 : .18 + a * .44)), thin = v.reduce((a, b) => a + b) / 4; sheet.scale.set(l + r, 1.6 - thin, f + n); sheet.position.set((r - l) / 2, .075, (n - f) / 2); sheet.material.opacity = 1.08 - thin * .76; ed[0].position.x = -l; ed[1].position.x = r; ed[2].position.z = -f; ed[3].position.z = n; ed.forEach((m, k) => { if (k < 2) { m.rotation.y = Math.PI / 2; m.scale.x = f + n; m.position.z = (n - f) / 2; } else { m.scale.x = l + r; m.position.x = (r - l) / 2; } m.position.y = .08 + (p.tight > .72 ? Math.sin(p.t * 40) * .004 : 0); }); while (holes.length < p.tears) { const k = holes.length, m = mesh(box(.09, .004, .05, .002), mat('#e8c88a'), Math.sin(k * 2.4) * .3, .086, Math.cos(k * 2.1) * .2); m.rotation.y = k; g.add(m); holes.push(m); } };
    } }
};
// which shop does which job
const AT = { florist: 'bouquet', clothes: 'sew', music: 'cue', toys: 'wrap', deli: 'weigh', grocer: 'bag', sushi: 'roll', buffet: 'trays' };
const start = (kind, r) => JOBS[kind].start(r), done = p => p.scores.length >= p.parts.length;
const step = (p, dt) => JOBS[p.kind].step?.(p, dt), act = (p, k) => done(p) ? null : JOBS[p.kind].act(p, k);

// ---------- words and buttons, the same for every one of them ----------
const words = p => JOBS[p.kind].words?.(p) || JOBS[p.kind].say;
function view(p, { btn, esc }, extra = '', name = 'trade') {
  const J = JOBS[p.kind], end = done(p), B = J.buttons(p), tag = J.live || J.live3 ? (J.live3 ? `<div class="n3 sub trade">${J.live3(p).map(([w, c], k) => `<span class="tg s${c}" id="tl${k}">${w}</span>`).join('')}</div>` : `<div class="trade"><span class="tg s${(J.live(p) || ['', 0])[1]}" id="tl0">${(J.live(p) || ['Done'])[0]}</span></div>`) : '';
  return `<div class="stack"><div class="row between"><h2>${esc(p.name)}</h2><span id="tcount">${esc(J.count(p))}</span></div><p class="small">${words(p)}</p>${tag}<div class="${B.length === 1 ? '' : `trade b${B.length}`}">${B.map(([t, k, c, off]) => btn(name, esc(t), c, `data-k="${k}" ${B.length === 1 ? 'style="width:100%"' : ''} ${off || end ? 'disabled' : ''}`)).join('')}</div>${extra}</div>`;
}
// what changes many times a second, without redrawing the buttons under somebody's thumb
function live(p) { const J = JOBS[p.kind], put = (id, t, c) => { const e = document.getElementById(id); if (e && e.textContent !== t) { e.textContent = t; if (c != null) e.className = 'tg s' + c; } }; put('tcount', J.count(p)); if (J.live3) J.live3(p).forEach(([w, c], k) => put('tl' + k, w, c)); else if (J.live) { const x = J.live(p); if (x) put('tl0', ...x); } }
globalThis.TRADES = { kit: { clamp, base, good, shuffle, r2 }, JOBS, AT, BAG, FOLDS, start, step, act, done, words, view, live, is: k => has(JOBS, k) };
})();
