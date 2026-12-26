// Sound and saving. The game must run with both of these missing.
(() => {
// ---------- sound ----------
let ctx, master, music, on = true, song = null, timer, step = 0;
const wake = () => { if (!ctx) try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = on ? .5 : 0; master.connect(ctx.destination); music = ctx.createGain(); music.gain.value = .22; music.connect(master); } catch { return; } if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); };
const tone = (f, at, len, type = 'sine', vol = .2, out = master, slide) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, at); if (slide) o.frequency.exponentialRampToValueAtTime(slide, at + len); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .012); g.gain.exponentialRampToValueAtTime(.0008, at + len); o.connect(g).connect(out); o.start(at); o.stop(at + len + .02); };
const noise = (at, len, freq, vol) => { const b = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * len), ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(master); s.start(at); };
// the stove: one steady hiss for frying and one low bubble for pots. Both follow the heat, so you can cook by ear.
let hob; function stove(fry, boil, burn) {
  if (!ctx || !on || ctx.state !== 'running') return; if (!hob) { if (!fry && !boil) return; const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < .004 ? 2.6 : .5); const make = (type, f, q) => { const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; s.loop = true; k.type = type; k.frequency.value = f; k.Q.value = q; g.gain.value = 0; s.connect(k).connect(g).connect(master); s.start(); return { k, g }; }; hob = { fry: make('bandpass', 4200, .6), boil: make('lowpass', 260, 5) }; }
  const t = ctx.currentTime, set = (p, v) => p.setTargetAtTime(v, t, .12); set(hob.fry.g.gain, fry ? .03 + fry * fry * .17 : 0); set(hob.fry.k.frequency, 2600 + fry * 3600 - Math.min(1, burn) * 900); set(hob.boil.g.gain, boil ? .1 + boil * .5 * (.7 + .3 * Math.sin(t * 9)) : 0); set(hob.boil.k.frequency, 170 + boil * 240);
}
const FX = { pour: t => { noise(t, .12, 700 + Math.random() * 500, .16); }, coin: t => { tone(2100, t, .07, 'triangle', .1); tone(2800, t + .04, .12, 'sine', .07); }, push: t => { noise(t, .12, 320, .5); tone(120, t, .12, 'sine', .22, master, 70); }, stir: t => { noise(t, .18, 900, .25); tone(210, t, .1, 'sine', .1); }, knob: t => tone(760, t, .03, 'square', .05), tap: t => tone(520, t, .06, 'triangle', .1), chop: t => { noise(t, .06, 1800, .7); tone(150, t, .08, 'square', .09); }, sizzle: t => noise(t, .7, 5200, .3), flip: t => { tone(300, t, .16, 'triangle', .16, master, 700); noise(t + .28, .3, 5200, .3); }, ding: t => { tone(1318, t, .5, 'sine', .2); tone(1976, t, .4, 'sine', .07); }, drop: t => tone(260, t, .1, 'sine', .22, master, 160), shake: t => noise(t, .05, 7000, .2), door: t => { tone(988, t, .3, 'sine', .14); tone(784, t + .13, .4, 'sine', .14); }, cash: t => { tone(1047, t, .1, 'square', .06); tone(1568, t + .08, .3, 'square', .06); }, sad: t => { tone(330, t, .2, 'triangle', .16); tone(247, t + .18, .4, 'triangle', .16); }, win: t => [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * .11, .4, 'triangle', .15)) };
// iPhones pause sound for calls and app switches, and only a touch may bring it back
for (const n of ['touchend', 'pointerup']) addEventListener(n, () => ctx && wake(), { passive: true });
const fx = n => { if (ctx && on && FX[n]) try { FX[n](ctx.currentTime); } catch {} };
const SONGS = { soul: [560, [[196, 247, 294, 370], [165, 196, 247, 294], [220, 262, 330, 392], [147, 185, 220, 262]], 'sine'], bounce: [330, [[262, 330, 392], [220, 262, 330], [175, 220, 262], [196, 247, 294]], 'triangle'], night: [700, [[147, 175, 220, 262], [131, 165, 196, 247], [117, 147, 175, 220], [110, 139, 165, 196]], 'sine'], island: [380, [[262, 330, 392], [175, 220, 262], [196, 247, 294], [262, 330, 392]], 'triangle'] };
function play(id) { if (id === song) return; song = id; clearInterval(timer); step = 0; const s = SONGS[id]; if (!s) return; timer = setInterval(() => { if (!ctx || !on || document.hidden || ctx.state !== 'running') return; const t = ctx.currentTime + .03, bar = s[1][Math.floor(step / 8) % 4], k = step % 8; if (k % 4 === 0) tone(bar[0] / 2, t, .55, 'sine', .5, music); if (id === 'soul' || id === 'night') { if (k === 0) bar.forEach((f, i) => tone(f, t + i * .02, 1.9, s[2], .13, music)); if ([3, 5, 6].includes(k)) tone(bar[(step * 5) % bar.length] * 2, t, .5, 'sine', .11, music); } else if (k % 2) bar.forEach(f => tone(f * 1, t, .16, s[2], .13, music)); if (id === 'bounce' && [0, 3, 6].includes(k)) tone(bar[(step * 3) % bar.length] * 2, t, .2, 'triangle', .16, music); step++; }, s[0] / 2); }

// ---------- saving: this device, plus a second copy wherever the host offers one ----------
// Three restaurants, each with its own place on the device. The first keeps the name it always had, so old saves are found.
// Beside each one is yesterday's copy, used only if today's will not load.
const KEY = 'from-scratch-save-', SLOTS = [1, 2, 3]; let doc = null, cloud = null, busy = false, queued = null, failed = false;
const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } }, parse = t => { try { return JSON.parse(t); } catch { return null; } };
let slot = SLOTS.includes(+get('from-scratch-slot')) ? +get('from-scratch-slot') : 1;
const local = n => ENGINE.checkSave(parse(get(KEY + n))) || ENGINE.checkSave(parse(get('from-scratch-old-' + n)));
async function push() { if (!doc || busy || !queued) return; busy = true; const v = queued; queued = null; try { await doc.set(v); } catch { } busy = false; if (queued) push(); }
// true when it is safely on the device
function save(s) {
  s.savedAt = Date.now(); const v = JSON.stringify(s), was = get(KEY + slot), day = was && /"day":(\d+)/.exec(was)?.[1]; if (day && +day < s.day) put('from-scratch-old-' + slot, was);
  let ok = put(KEY + slot, v); if (!ok) { try { localStorage.removeItem('from-scratch-old-' + slot); } catch {} ok = put(KEY + slot, v); } if (slot === 1) { queued = { json: v, savedAt: s.savedAt }; push(); } if (ok && !failed) keep(); failed = !ok; return ok;
}
// ask the browser not to clear this site when it runs short of room
let asked = false; const keep = () => { if (asked) return; asked = true; try { navigator.storage?.persist?.().catch(() => {}); } catch {} };
const load = (n = slot) => { const a = local(n), b = n === 1 ? ENGINE.checkSave(cloud) : null; return a && b ? (b.savedAt > a.savedAt ? b : a) : a || b; };
const use = n => { if (SLOTS.includes(+n)) { slot = +n; put('from-scratch-slot', String(slot)); } };
const slots = () => SLOTS.map(n => ({ n, s: load(n) })), erase = n => { for (const k of [KEY, 'from-scratch-old-']) try { localStorage.removeItem(k + n); } catch {} if (n === 1) { cloud = null; queued = { json: 'null', savedAt: Date.now() }; push(); } };
// A backup is the save with a label on it. Coming back in, every word is scrubbed: a file can come from anybody.
const pack = s => JSON.stringify({ game: 'from-scratch', at: Date.now(), save: s });
const scrub = (v, deep = 0) => { if (deep > 14) return null; if (typeof v === 'string') return v.replace(/[<>"`\u0000-\u001f]/g, '').slice(0, 600); if (Array.isArray(v)) return v.slice(0, 5000).map(x => scrub(x, deep + 1)); if (v && typeof v === 'object') { const o = {}; for (const k of Object.keys(v).slice(0, 5000)) if (/^[\w~.:|\- ’']{1,80}$/.test(k) && !['__proto__', 'constructor', 'prototype'].includes(k)) o[k] = scrub(v[k], deep + 1); return o; } return typeof v === 'number' || typeof v === 'boolean' ? v : null; };
const unpack = text => { if (typeof text !== 'string' || text.length > 4e6) return null; const v = parse(text.trim()); return v?.game === 'from-scratch' && v.save ? ENGINE.checkSave(scrub(v.save)) : null; };
// hand the file to the phone's share sheet, or download it. Says how it went.
async function backup(s) {
  const name = `From Scratch, ${s.name.replace(/[^\p{L}\p{N} ]/gu, '')}, day ${s.day}.json`, file = new File([pack(s)], name, { type: 'application/json' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) try { await navigator.share({ files: [file], title: 'From Scratch backup' }); return 'shared'; } catch (e) { if (e.name === 'AbortError') return 'stopped'; }
  try { const a = document.createElement('a'), u = URL.createObjectURL(file); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000); return 'saved'; } catch { return 'failed'; }
}
const ready = (async () => { try { const d = await globalThis.HOST?.cloud?.(); if (!d) return; const snap = await d.get(); if (snap.exists) try { cloud = JSON.parse(snap.data().json); } catch {} doc = d; push(); dispatchEvent(new Event('cloud-ready')); } catch {} })();

globalThis.SERVICES = { wake, fx, stove, play, mute(v) { on = !v; if (master) master.gain.value = on ? .5 : 0; }, save, load, ready, slots, use, erase, pack, unpack, backup, get slot() { return slot; } };
})();
