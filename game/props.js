// Ready-made models (made in Tripo for this game). Each loads quietly in the background; until one arrives,
// or if it never does, the hand-built version stands in its place.
(() => {
const T = THREE, FILES = { jukebox: 'vintage-jukebox', range: 'six-burner-stove', cart: 'street-food-cart', corner: 'brick-corner-storefront', cat: 'lucky-cat' }, ready = {}, listeners = [];
// reads only what these files hold: one mesh, one picture, no compression and no extensions
function parse(buf) {
  const v = new DataView(buf); if (v.getUint32(0, true) !== 0x46546c67) throw Error('not a model'); const n = v.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, n))), at = 28 + n;
  const read = k => { const a = j.accessors[k], b = j.bufferViews[a.bufferView], C = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array }[a.componentType], w = { SCALAR: 1, VEC2: 2, VEC3: 3 }[a.type], o = at + (b.byteOffset || 0) + (a.byteOffset || 0); if (!C || !w || b.byteStride && b.byteStride !== w * C.BYTES_PER_ELEMENT) throw Error('unexpected layout'); return [new C(buf.slice(o, o + a.count * w * C.BYTES_PER_ELEMENT)), w]; };
  const p = j.meshes[0].primitives[0], g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(...read(p.attributes.POSITION))); g.setAttribute('normal', new T.BufferAttribute(...read(p.attributes.NORMAL))); g.setAttribute('uv', new T.BufferAttribute(...read(p.attributes.TEXCOORD_0))); g.setIndex(new T.BufferAttribute(...read(p.indices)));
  const im = j.images[0], b = j.bufferViews[im.bufferView]; return [g, new Blob([new Uint8Array(buf, at + (b.byteOffset || 0), b.byteLength)], { type: im.mimeType })];
}
async function load(id) {
  const res = await fetch(`props/${FILES[id]}.glb`); if (!res.ok) throw Error(res.status); const [geo, pic] = parse(await res.arrayBuffer()); let url, img;
  try { url = URL.createObjectURL(pic); img = new Image(); img.src = url; await img.decode(); }
  catch (e) { geo.dispose(); throw e; }
  finally { if (url) URL.revokeObjectURL(url); }
  const map = new T.Texture(img); map.flipY = false; map.colorSpace = T.SRGBColorSpace; map.needsUpdate = true; geo.userData.keep = true; ready[id] = { geo, mat: new T.MeshStandardMaterial({ map, roughness: .89, metalness: 0 }) };
}
const start = () => Promise.all(Object.keys(FILES).map(id => load(id).catch(() => {}))).then(() => { if (Object.keys(ready).length) listeners.forEach(f => f()); });
// a fresh copy to place in a scene, or null when it has not arrived
function get(id, height) { const r = ready[id]; if (!r) return null; const o = new T.Mesh(r.geo, r.mat); o.castShadow = o.receiveShadow = true; o.userData.keep = true; if (height) { r.geo.boundingBox || r.geo.computeBoundingBox(); o.scale.setScalar(height / r.geo.boundingBox.max.y); } r.mat.userData.keep = true; const g = new T.Group(); g.add(o); return g; }
globalThis.PROPS = { start, get, parse, FILES, onReady: f => listeners.push(f), get ready() { return Object.keys(ready); } };
})();
