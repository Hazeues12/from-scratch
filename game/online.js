// Cooking together over the internet. This is the only file in the game that talks to a server, and only after you ask it to.
// The server passes small messages between the phones in one kitchen. Everything that arrives is checked again here before it is used.
(() => {
const F = globalThis.FRIENDS, L = globalThis.LIVE, E = globalThis.ENGINE, obj = v => v && typeof v === 'object' && !Array.isArray(v), CODE = /^[A-HJKMNP-Z2-9]{5}$/;
const loc = globalThis.location, dev = loc && /^(localhost|127\.0\.0\.1)$/.test(loc.hostname) && +new URLSearchParams(loc.search).get('kitchen'), HOME = dev ? `ws://localhost:${dev}/cook` : 'wss://from-scratch-live.earland12.workers.dev/cook';
const name = v => E.text(typeof v === 'string' ? v.replace(/[<>"`]/g, '') : '', 14) || 'A friend', codeOf = t => { const m = String(t ?? '').match(/FS1-k([A-Z2-9]{5})(?![A-Za-z0-9])/); if (m && CODE.test(m[1])) return m[1]; const b = String(t ?? '').trim().toUpperCase().replace(/[\s-]/g, ''); return CODE.test(b) ? b : ''; }, tag = c => `FS1-k${c}`;
const WHY = { gone: 'Nobody is in that kitchen right now. Check the code, and ask them to have the game open.', full: 'That kitchen already has four cooks.', started: 'They have already started cooking. Ask them to wait for you next round.', busy: 'Every kitchen is taken right now. Try again in a little while.', today: 'The free server has done all it can for today. It opens again at midnight, London winter time.', hello: 'That did not work. Try again.', off: 'Could not reach the server. Check your connection.' };
// one message from the server, checked and named, or null
function hear(text) {
  let m; try { m = JSON.parse(String(text).slice(0, 13000)); } catch { return null; } if (!Array.isArray(m)) return null; const [k, a, b, c, d, e, f] = m, id = v => Number.isInteger(v) && v > 0 && v < 1000;
  if (k === 'w') return CODE.test(a) && id(b) && typeof c === 'string' && Array.isArray(d) && d.length <= 4 && d.every(x => Array.isArray(x) && id(x[0])) ? { k, code: a, id: b, key: c, all: d.map(x => [x[0], name(x[1])]), on: e === true, kind: f === 's' ? 's' : '' } : null;
  if (k === 'j') return id(a) ? { k, id: a, name: name(b) } : null; if (k === 'l') return id(a) ? { k, id: a } : null; if (k === 'o') return { k };
  if (k === 'g') return Array.isArray(a) && a.length > 1 && a.length <= 4 && a.every(id) ? { k, ids: a } : null;
  if (k === 'd') { const recipe = obj(a) ? F.dishIn(a) : null; return recipe && Number.isInteger(b) && b >= 0 ? { k, recipe, seed: b >>> 0 } : null; }
  if (k === 's') return id(a) && Object.hasOwn(L.STEP, String(b)) ? { k, id: a, step: b } : null;
  if (k === 't') { if (!id(a) || !obj(b)) return null; const parts = {}; for (const x in F.MOST) parts[x] = Number.isFinite(b[x]) ? Math.max(0, Math.min(F.MOST[x], Math.round(b[x]))) : 0; return { k, id: a, parts, total: Object.values(parts).reduce((p, q) => p + q, 0) }; }
  if (k === 'n' || k === 'u') return id(a) && Array.isArray(b) ? { k, id: a, v: b } : null; // a shift. What is inside is checked in coop.js
  return k === 'x' ? { k, why: Object.hasOwn(WHY, String(a)) ? a : 'hello' } : null;
}

let ws = null, on = null, seat = null, tries = 0, beat = 0, heard = 0, timer = 0;
const say = m => { if (ws?.readyState !== 1 || !seat) return false; ws.send(JSON.stringify(m)); return true; };
function close() { const w = ws; ws = on = seat = null; clearInterval(beat); clearTimeout(timer); try { w?.close(1000); } catch { } }
// a phone that goes to sleep or changes from Wi-Fi to mobile drops the line. Take the same seat back, a few times, before giving up
function dropped(w) { if (ws !== w) return; ws = null; clearInterval(beat); if (!seat) { const h = on; close(); return h?.no('off'); } if (tries++ > 7) { const h = on; close(); return h?.lost(); } on.wait?.(); timer = setTimeout(() => dial({ room: seat.code, name: seat.name, id: seat.id, key: seat.key, kind: seat.kind, on: seat.on }), Math.min(6000, 400 * 2 ** tries)); }
const check = (w, quiet) => { if (ws !== w) return; if (w.readyState > 1 || Date.now() - heard > quiet) { dropped(w); try { w.close(); } catch { } } else if (w.readyState === 1) w.send('ping'); };
// back from another app: ask whether the line is still there, and do not wait long for the answer
const wake = () => { const w = ws; if (!w || !seat || w.readyState !== 1) return; const t = Date.now(); check(w, 1e9); setTimeout(() => { if (ws === w && heard < t) { dropped(w); try { w.close(); } catch { } } }, 3000); };
if (globalThis.document) { document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); }); addEventListener('online', wake); }
function dial(hello) {
  let w; try { w = new WebSocket(ONLINE.at); } catch { const h = on; close(); return h?.no('off'); } ws = w; const slow = setTimeout(() => { if (ws === w && w.readyState !== 1) { dropped(w); try { w.close(); } catch { } } }, 9000);
  w.onopen = () => { clearTimeout(slow); w.send(JSON.stringify(['h', hello])); heard = Date.now(); clearInterval(beat); beat = setInterval(() => check(w, 25000), 10000); };
  w.onmessage = e => { if (ws !== w) return; heard = Date.now(); if (e.data === 'pong') return; const m = hear(e.data); if (!m) return; if (m.k === 'x') { const h = on, was = seat; close(); return was ? h.lost(m.why) : h.no(m.why); } if (m.k === 'w') { const back = !!seat; tries = 0; seat = { code: m.code, id: m.id, key: m.key, name: hello.name, kind: m.kind, on: m.on }; return on.open(m, back); } if (m.k === 'g') seat.on = true; if (m.k === 'o') seat.on = false; on.say(m); };
  w.onclose = () => { clearTimeout(slow); dropped(w); }; w.onerror = () => { };
}
// one question to a street, on a line of its own that closes as soon as the answer is there
const ask = (street, m) => new Promise(done => { let w, over = false; const end = r => { if (over) return; over = true; clearTimeout(t); done(r); try { w?.close(1000); } catch { } }, t = setTimeout(() => end(['x', 'off']), 9000); try { w = new WebSocket(`${ONLINE.at}?street=${street}`); } catch { return end(['x', 'off']); } w.onopen = () => w.send(JSON.stringify(m)); w.onmessage = e => { let r = null; try { r = JSON.parse(String(e.data).slice(0, 13000)); } catch { } end(Array.isArray(r) ? r : ['x', 'hello']); }; w.onclose = w.onerror = () => end(['x', 'off']); });
// kind 's' opens your restaurant for a shift. Nothing opens a cook-off
function enter(who, room, h, kind = '') { close(); on = h; tries = 0; dial({ name: name(who), ...(room ? { room } : { kind }) }); }
globalThis.ONLINE = { at: HOME, WHY, hear, codeOf, tag, enter, ask, say, close, name, pass(h) { on = h; }, can: () => typeof WebSocket === 'function' && !globalThis.HOST, get seat() { return seat; }, get up() { return ws?.readyState === 1 && !!seat; }, drop() { ws?.close(); } };
})();
