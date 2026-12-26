// Cooking against a friend at the same time, phone to phone. There is no server: two messages carry everything the phones need to find each other.
// They have to be on the same Wi-Fi. Reaching a phone on another network needs a paid relay, and this game does not have one.
(() => {
const F = globalThis.FRIENDS, E = globalThis.ENGINE, obj = v => v && typeof v === 'object' && !Array.isArray(v), B64 = /^[A-Za-z0-9+/]{4,256}$/, HOSTNAME = /^(?:[0-9a-f-]{36}\.local|\d{1,3}(?:\.\d{1,3}){3})$/i;
const toHex = b => Array.from(atob(b), c => c.charCodeAt(0).toString(16).padStart(2, '0').toUpperCase()).join(':'), fromHex = h => btoa(h.split(':').map(x => String.fromCharCode(parseInt(x, 16))).join(''));
// a browser's connection offer is two pages long. Only four things in it differ from one phone to the next
function pack(sdp) {
  const one = k => sdp.match(new RegExp(`^a=${k}:(.+)$`, 'm'))?.[1].trim(), f = one('fingerprint')?.match(/^sha-256 ([0-9A-F:]{95})$/i), c = [];
  for (const m of sdp.matchAll(/^a=candidate:\S+ 1 udp \d+ (\S+) (\d+) typ host/gim)) if (HOSTNAME.test(m[1]) && c.length < 4 && !c.some(x => x[0] === m[1])) c.push([m[1], +m[2]]);
  return one('ice-ufrag') && f && c.length ? { u: one('ice-ufrag'), p: one('ice-pwd'), f: fromHex(f[1]), c } : null;
}
// and back again. Every value is checked first, because this came out of somebody's message
function unpack(v, active) {
  if (!obj(v) || !B64.test(v.u) || !B64.test(v.p) || v.p.length < 22 || typeof v.f !== 'string' || !/^[A-Za-z0-9+/]{43}=$/.test(v.f) || !Array.isArray(v.c) || !v.c.length || v.c.length > 4) return null;
  for (const x of v.c) if (!Array.isArray(x) || typeof x[0] !== 'string' || !HOSTNAME.test(x[0]) || !Number.isInteger(x[1]) || x[1] < 1 || x[1] > 65535) return null;
  return ['v=0', 'o=- 1 2 IN IP4 127.0.0.1', 's=-', 't=0 0', 'a=group:BUNDLE 0', 'm=application 9 UDP/DTLS/SCTP webrtc-datachannel', 'c=IN IP4 0.0.0.0', ...v.c.map((x, k) => `a=candidate:${k + 1} 1 udp ${2122260223 - k * 256} ${x[0]} ${x[1]} typ host`), `a=ice-ufrag:${v.u}`, `a=ice-pwd:${v.p}`, `a=fingerprint:sha-256 ${toHex(v.f)}`, `a=setup:${active ? 'active' : 'actpass'}`, 'a=mid:0', 'a=sctp-port:5000', 'a=max-message-size:65536', ''].join('\r\n');
}
const name = v => E.text(typeof v === 'string' ? v.replace(/[<>"`]/g, '') : '', 14) || 'A friend';
const inviteOut = (n, seed, r, link) => link && F.plain(r) ? F.wrap('l', { n: name(n), q: seed >>> 0, d: F.dishOut(r), l: link }) : null, replyOut = (n, link) => link ? F.wrap('a', { n: name(n), l: link }) : null;
function read(text) { const c = F.unwrap(text); if (!c || !'la'.includes(c.kind)) return null; try { if (!unpack(c.v.l)) return null; if (c.kind === 'a') return { kind: 'a', name: name(c.v.n), link: c.v.l }; const recipe = F.dishIn(c.v.d); return recipe && Number.isFinite(c.v.q) ? { kind: 'l', name: name(c.v.n), seed: c.v.q >>> 0, recipe, link: c.v.l } : null; } catch { return null; } }
// the only things one phone says to the other: which step they are on, and how they did
const STEP = { order: 'is reading the ticket', prep: 'is at the board', cook: 'is at the stove', season: 'is tasting', plate: 'is plating', done: 'is done' };
function hear(text) { let v; try { v = JSON.parse(String(text).slice(0, 2000)); } catch { return null; } if (!obj(v)) return null; if (typeof v.s === 'string' && Object.hasOwn(STEP, v.s)) return { step: v.s }; if (v.r === 1) return { ready: true }; if (Number.isFinite(v.t)) { const parts = {}; for (const k in F.MOST) parts[k] = Number.isFinite(v.p?.[k]) ? Math.max(0, Math.min(F.MOST[k], Math.round(v.p[k]))) : 0; return { total: Object.values(parts).reduce((a, b) => a + b, 0), parts }; } return null; }

const can = () => typeof RTCPeerConnection === 'function'; let pc = null, ch = null, on = {};
const gathered = p => new Promise(ok => { if (p.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 2500); p.addEventListener('icegatheringstatechange', () => { if (p.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); });
function close() { const p = pc; pc = ch = null; on = {}; try { p?.close(); } catch { } }
function wire(c) { ch = c; c.onopen = () => on.open?.(); c.onmessage = e => { const m = hear(e.data); if (m) on.say?.(m); }; c.onclose = () => { if (ch === c) on.lost?.(); }; }
function start(h) { close(); on = h; const p = pc = new RTCPeerConnection({ iceServers: [] }); p.onconnectionstatechange = () => { if (pc === p && p.connectionState === 'failed') on.lost?.(); }; return p; }
async function invite(h) { const p = start(h); wire(p.createDataChannel('cook')); await p.setLocalDescription(await p.createOffer()); await gathered(p); return pc === p ? pack(p.localDescription.sdp) : null; }
async function answer(link, h) { const sdp = unpack(link), p = start(h); p.ondatachannel = e => wire(e.channel); await p.setRemoteDescription({ type: 'offer', sdp }); await p.setLocalDescription(await p.createAnswer()); await gathered(p); return pc === p ? pack(p.localDescription.sdp) : null; }
const accept = link => pc?.setRemoteDescription({ type: 'answer', sdp: unpack(link, true) }), say = v => { if (ch?.readyState !== 'open') return false; ch.send(JSON.stringify(v)); return true; };
globalThis.LIVE = { pack, unpack, inviteOut, replyOut, read, hear, STEP, can, invite, answer, accept, say, close, get up() { return ch?.readyState === 'open'; } };
})();
