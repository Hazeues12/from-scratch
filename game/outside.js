// What you see through the front window: the shops really on your street, this city's skyline, the weather, the hour and whoever walks by.
(() => {
const T = THREE, { builder: B, mix } = MODELS, { person, animate, randomLook, storefront, car, glow, paint } = TOWN3D, PI = Math.PI, C = c => new T.Color(c), R = Math.random;
const Y = .86, S = .25, ROAD = -6.55, FAR = -7.2, SHOPS = -7.75; // the far side of the street is built small, so a whole block fits in the glass
let o = null;
function wipe() { if (!o) return; o.g.removeFromParent(); o.g.traverse(m => { if (m.geometry && !m.geometry.userData.keep) m.geometry.dispose(); [].concat(m.material || []).forEach(k => { if (k.userData.keep) return; k.map?.dispose(); k.dispose(); }); }); o = null; }
// hw: half the width of the room. at: where the main window is. door: where people come in. fine: draw the full crowd
function build(s, { hw, at, door, F = 1, fine = true, calm = false }) {
  wipe(); const g = new T.Group(), now = TOWN.today(s), city = CITY.idOf(s), area = TOWN.areaOf(s.place), snowy = now.sid === 'wi' && SKYLINE.snows(city), sid = now.sid === 'wi' && !snowy ? 'fa' : now.sid, lot = TOWN.lotOf(s.place), blk = Math.floor(lot / TOWN.PER), r = ENGINE.rng(TOWN.hash(area + '~' + blk) % 9999), M = B(), L = B(), wide = hw * 2 + 12, wet = ['rain', 'storm'].includes(now.weather), white = snowy || now.weather === 'snow';
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 128; const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; const back = new T.Mesh(new T.PlaneGeometry(wide + 8, 4.4), new T.MeshBasicMaterial({ map: tex })); back.position.set(0, 2.1, -10.2); g.add(back);
  const disc = new T.Mesh(new T.CircleGeometry(.2, 28), new T.MeshBasicMaterial({ color: '#fff3c0' })); disc.position.set(at + .7, 2.4, -10); g.add(disc);
  const G = white ? '#eef3fa' : SKYLINE.ground(city, sid) || { sp: '#8fc46a', su: '#7ab85a', fa: '#c0a050', wi: '#8a9a70' }[sid], road = white ? '#a9b0bd' : wet ? '#3c3a4c' : '#5a5262', walk = white ? '#e4eaf2' : wet ? '#a89aa0' : '#d9c9c0';
  M.x(G, wide, .1, 2.4, 0, Y - .06, -9).x(walk, wide, .06, .5, 0, Y, FAR).x(road, wide, .05, 1, 0, Y - .02, ROAD + .02).x(walk, wide, .06, .5, 0, Y - .01, -5.75); for (let k = 0; k < wide / .55; k++) M.x('#ffe08a', .24, .012, .025, -wide / 2 + k * .55, Y + .01, ROAD);
  // your real neighbors. The shops across from you come first, then the rest of the block
  const all = TOWN.town(s, area).lots.slice(blk * TOWN.PER, blk * TOWN.PER + TOWN.PER).map((b, j) => ({ b, k: blk * TOWN.PER + j })), row = j => (j % TOWN.PER) >> 2, there = all.filter(x => row(x.k) !== row(lot)), rest = all.filter(x => row(x.k) === row(lot) && x.k !== lot), order = [rest[0], ...there, ...rest.slice(1)].filter(Boolean), names = [];
  order.forEach(({ b, k }, n) => {
    const own = b.s === 'you' ? ENGINE.at(s, area) : b.s === 'mine' ? ENGINE.at(s, `${area}~${k}`) : null, q = ENGINE.rng(TOWN.hash(area + k)), x = at + F * (-1.62 + (n - 1) * 1.6); if (Math.abs(x) > wide / 2) return;
    const look = own?.biz ? { state: 'open', name: b.s === 'you' ? s.name : b.n, color: own.room.sign, type: own.biz.type, front: own.biz.front, hatch: LIFE.hatchOf(own), size: own.biz.size, floors: Math.min(1, own.biz.size * .75) } : b.s === 'house' ? { kind: ESTATE.kindOf(b), name: ESTATE.KINDS[ESTATE.kindOf(b)].group === 'trade' ? b.n : '' } : b.s === 'vacant' ? { state: 'vacant', name: '', front: { body: '#9a8a90', style: 'stucco' } } : { state: b.s, name: b.n, color: b.col, type: b.t, floors: Math.min(1, b.lv), front: SKYLINE.front(city, q) };
    const f = look.kind ? OUTING.house(look.kind, { ...look, key: area + k, snow: white, hol: now.hol }) : storefront({ ...look, snow: white, hol: b.s === 'vacant' ? null : now.hol }); f.scale.setScalar(S); f.position.set(x, Y, SHOPS); g.add(f); names.push(b.n || b.s);
  });
  { const a = B(), b = B(), h = new T.Group(); SKYLINE.landmark(city, a, b, r, sid); h.add(a.done(), glow(b)); h.scale.setScalar(.155); h.position.set(at, Y, -9.3); g.add(h); }
  for (let k = 0; k < 5; k++) { const x = at + F * (-2.45 + k * 1.6); const t = B(); SKYLINE.tree(t, 0, 0, 1, sid, r, city); M.put(t, x, Y, FAR - .08, 0, S * .85); M.c('#33143a', .012, .8, x + .3, Y + .4, FAR + .12); L.s('#ffe28a', .045, .05, .045, x + .3, Y + .82, FAR + .12); }
  if (white) for (let k = 0; k < 12; k++) M.s('#ffffff', .2 + r() * .2, .05, .1, at + (r() - .5) * 7, Y + .01, ROAD + .52); if (sid === 'fa' && SKYLINE.snows(city)) for (let k = 0; k < 34; k++) M.s(['#e8832a', '#d9502a', '#ffc52e'][k % 3], .035, .008, .028, at + (r() - .5) * 7, Y + .035, FAR + (r() - .5) * .4, 0, r() * 6);
  g.add(M.done(), glow(L)); const movers = [];
  for (let k = 0; k < (now.weather === 'storm' ? 1 : 2); k++) { const m = car(['#dc3a24', '#2d62b8', '#ffc52e', '#f4f2ee'][Math.floor(r() * 4)], k), left = k % 2; m.scale.setScalar(S * 1.1); m.position.set(at + (R() - .5) * 8, Y + .01, ROAD + (left ? .24 : -.22)); m.rotation.y = left ? 0 : PI; g.add(m); movers.push({ o: m, v: (left ? 1 : -1) * (.9 + k * .25) * (white ? .6 : 1) }); }
  const busy = Math.round((fine ? 5 : 2) * (now.hol ? 1.6 : 1) * ({ storm: .3, rain: .6, snow: .7 }[now.weather] || 1)); for (let k = 0; k < busy; k++) { const p = stroller(anyone(), now); p.scale.multiplyScalar(S * .95); p.position.set(at + (R() - .5) * 8, Y + .03, FAR + .14 + R() * .16); p.userData.base = Y + .03; const d = k % 2 ? 1 : -1; p.rotation.y = d * PI / 2; p.userData.pose = 'walk'; g.add(p); movers.push({ o: p, v: d * (.26 + R() * .16), walk: 1 }); }
  // weather that falls
  let fall = null; if (wet || now.weather === 'snow') { const n = now.weather === 'snow' ? (fine ? 190 : 90) : fine ? 170 : 80, v = wet ? 2 : 1, p = new Float32Array(n * v * 3), seed = Array.from({ length: n }, () => [(R() - .5) * (hw * 2 + 2), R() * 2.6, -5.25 - R() * 3.4, .7 + R() * .6]), q = new T.BufferGeometry(); q.setAttribute('position', new T.BufferAttribute(p, 3)); const m = wet ? new T.LineSegments(q, new T.LineBasicMaterial({ color: '#dfeaff', transparent: true, opacity: .55 })) : new T.Points(q, new T.PointsMaterial({ color: '#ffffff', size: .045, transparent: true, opacity: .95 })); m.frustumCulled = false; g.add(m); fall = { p, q, seed, wet, m }; }
  // one light value dims everything out there at once
  const lit = [], plain = []; g.traverse(m => { if (!m.isMesh || m === back || m === disc) return; m.castShadow = m.receiveShadow = false; (m.material.isMeshBasicMaterial ? lit : plain).push(m.material); });
  o = { g, now, sid: now.sid, cv, tex, back, disc, lit, plain, movers, fall, hw, at, door, F, calm, near: [], next: 2, hour: null, flash: 0, names, lot }; if (fall) step(0, .016, false); return g;
}
const anyone = () => PEOPLE.person(ENGINE.rng, Math.floor(R() * 1e6)).look;
const stroller = (look, now) => { const p = person(look, null, true); if (['rain', 'storm'].includes(now.weather)) p.add(TOOLS.umbrella(['#dc3a24', '#2d62b8', '#ffc52e', '#24101f', '#2f9e78'][Math.floor(R() * 5)])); return p; };
function hour(h) {
  if (!o || o.hour === h) return o?.sky; o.hour = h; const k = o.sky = TABLE.sky(h, o.sid, o.now.weather), c = o.cv.getContext('2d'), q = c.createLinearGradient(0, 0, 0, 128); k.colors.forEach((x, n) => q.addColorStop([.12, .55, .85][n], x)); c.fillStyle = q; c.fillRect(0, 0, 4, 128); o.tex.needsUpdate = true;
  const tint = C('#ffffff').lerp(C(k.night > .5 ? '#7f86d8' : '#ffb58a'), (1 - k.light) * .8).multiplyScalar(k.light); o.plain.forEach(m => m.color.copy(tint)); const L = .72 + k.night * .5; o.lit.forEach(m => m.color.setScalar(L));
  const clear = ['clear', 'heat'].includes(o.now.weather); o.disc.visible = clear; o.disc.position.y = k.night > .6 ? 2.42 : 1.35 + Math.max(0, k.up) * 1.35; o.disc.material.color.set(k.night > .6 ? '#f2f0ff' : k.up < .25 ? '#ff9a4a' : '#fff3c0'); o.disc.scale.setScalar(k.night > .6 ? .7 : k.up < .25 ? 1.3 : 1); return k;
}
// somebody walks past the glass at full size. to: 1 toward the door, -1 away from it, whichever side it is on. keep: a guest who just left, bag in hand
function pass(p, to = -1, x) { if (!o) return false; const d = to * o.F; p.userData.base = 0; p.position.set(x ?? (to > 0 ? o.F * (-o.hw - .6) : o.door), 0, -5.62); p.rotation.y = d * PI / 2; p.userData.pose = 'walk'; o.g.add(p); o.near.push({ o: p, v: d * (1.25 + R() * .4), end: to > 0 && x == null && p.userData.guest ? o.door : null }); return true; }
const guest = look => { if (!o || o.calm) return; const p = stroller(look, o.now); p.userData.guest = 1; pass(p, 1); o.near.at(-1).v = 2.2 * o.F; };
const drop = p => { p.removeFromParent(); p.traverse(m => { if (m.isMesh) { if (!m.geometry.userData.keep) m.geometry.dispose(); if (!m.material.userData.keep) m.material.dispose(); } }); };
function step(t, dt, live = true) {
  if (!o) return; const w = o.hw + 3.4;
  if (live && !o.calm) {
    for (const m of o.movers) { m.o.position.x += m.v * dt; if (Math.abs(m.o.position.x - o.at) > w) m.o.position.x = o.at - Math.sign(m.v) * w; if (m.walk) animate(m.o, t, dt, false); }
    o.next -= dt; if (o.next <= 0 && o.near.length < 3) { o.next = (3 + R() * 6) * ({ storm: 3, rain: 1.6, snow: 1.5 }[o.now.weather] || 1); const d = R() < .5 ? 1 : -1; pass(stroller(anyone(), o.now), d, -d * o.F * (o.hw + .8)); }
  }
  for (let j = o.near.length; j--;) { const m = o.near[j]; m.o.position.x += m.v * dt; if (live) animate(m.o, t, dt, false); if (Math.abs(m.o.position.x) > o.hw + 1 || (m.end != null && (m.o.position.x - m.end) * m.v > 0)) { drop(m.o); o.near.splice(j, 1); } }
  const f = o.fall; if (f && (live && !o.calm || !f.set)) { f.set = 1; const v = o.now.weather === 'snow' ? .42 : 4.6, H = 2.7; f.seed.forEach(([x, y, z, s], k) => { const yy = 3.1 - ((y + t * v * s) % H), sx = f.wet ? x - (3.1 - yy) * -.12 : x + Math.sin(t * .9 + k) * .12; if (f.wet) f.p.set([sx, yy, z, sx + .018, yy + .15, z], k * 6); else f.p.set([sx, yy, z], k * 3); }); f.q.attributes.position.needsUpdate = true; }
  if (o.now.weather === 'storm' && live && !o.calm) { if (R() < dt * .09) o.flash = 1; o.flash = Math.max(0, o.flash - dt * 2.6); o.back.material.color.setScalar(1 + o.flash * o.flash * .9); }
}
globalThis.OUTSIDE = { build, hour, step, pass, guest, get flash() { return o?.flash || 0; }, get info() { return o && { hour: o.hour, weather: o.now.weather, names: o.names, near: o.near.length, fall: o.fall?.seed.length || 0 }; } };
})();
