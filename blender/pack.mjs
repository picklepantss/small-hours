// The last step after export.py: node pack.mjs <folder with shapes.raw and world.json>
// 1. cuts the static world into blocks small enough to skip when they are out of sight
// 2. gives every block and every creature plainer versions for when it is far away (same vertices, fewer triangles)
// 3. puts everything in an order that compresses well, and writes assets/shapes.bin and assets/world.json
// Needs: npm install meshoptimizer (only here; the game itself does not use it)
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { fileURLToPath } from 'url'; import { createRequire } from 'module';
const HERE = path.dirname(fileURLToPath(import.meta.url)), IN = process.argv[2], OUT = process.argv[3] || path.join(HERE, '..', 'assets'); if (!IN) { console.log('usage: node pack.mjs <folder> [assets]'); process.exit(1); }
const mod = await import(process.env.MESHOPT || 'meshoptimizer'), { MeshoptSimplifier: SIM, MeshoptEncoder: ENC } = mod; await SIM.ready; await ENC.ready;
const AT = { i2: Int16Array, i1: Int8Array, u1: Uint8Array, u2: Uint16Array, u4: Uint32Array, f4: Float32Array }, raw = fs.readFileSync(path.join(IN, 'shapes.raw')), bin = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length), man = JSON.parse(fs.readFileSync(path.join(IN, 'world.json')));
const arr = ([o, n, t]) => new AT[t](bin, o, n).slice(), blocks = [], parts = []; let at = 0;
const put = (a, w) => { const t = Object.keys(AT).find(k => AT[k] === a.constructor); at += (4 - at % 4) % 4; const r = [at, a.length, t]; blocks.push([...r, w]); parts.push(a); at += a.byteLength; return r; };

// the same corner written twice is one vertex; then number the vertices in the order they are drawn
const ATTR = { p: 4, n: 4, uv: 2, k: 4, b: 4, c: 3 };
function renumber(m, lists) {
  const map = new Int32Array(m.nv).fill(-1); let n = 0; for (const l of lists) for (let i = 0; i < l.length; i++) { const v = l[i]; if (map[v] < 0) map[v] = n++; l[i] = map[v]; }
  for (const k in ATTR) if (m[k]) { const w = ATTR[k], a = new m[k].constructor(n * w); for (let v = 0; v < m.nv; v++) if (map[v] >= 0) for (let j = 0; j < w; j++) a[map[v] * w + j] = m[k][v * w + j]; m[k] = a; } m.nv = n;
}
const read = d => { const m = { nv: d.nv, s: d.s, i: Uint32Array.from(arr(d.i)) }; for (const k in ATTR) if (d[k]) m[k] = arr(d[k]); return m; };
const cache = l => { if (!l.length) return l; const f = new Map(), back = []; const loc = Uint32Array.from(l, v => { let x = f.get(v); if (x === undefined) { f.set(v, x = back.length); back.push(v); } return x; }); const [remap] = ENC.reorderMesh(loc, true, false); void remap; return Uint32Array.from(loc, v => { const o = inv(remap)[v]; return back[o]; }); };
const _inv = new WeakMap(), inv = r => { let v = _inv.get(r); if (!v) { v = new Uint32Array(r.length); r.forEach((x, i) => { if (x !== 0xffffffff) v[x] = i; }); _inv.set(r, v); } return v; };
// fewer triangles over the same vertices; err is in centimetres
function plainer(m, l, keep, err, lockEdge) {
  const f = new Map(), back = []; const loc = Uint32Array.from(l, v => { let x = f.get(v); if (x === undefined) { f.set(v, x = back.length); back.push(v); } return x; }); const n = back.length, P = new Float32Array(n * 3), A = new Float32Array(n * 5), s = m.s / 32767;
  back.forEach((v, i) => { for (let j = 0; j < 3; j++) { P[i * 3 + j] = m.p[v * 4 + j] * s; A[i * 5 + j] = m.n[v * 4 + j] / 127; } A[i * 5 + 3] = m.uv ? m.uv[v * 2] / 65535 : 0; A[i * 5 + 4] = m.uv ? m.uv[v * 2 + 1] / 65535 : 0; });
  const [r, e] = SIM.simplifyWithAttributes(loc, P, 3, A, 5, [.10, .10, .10, 0, 0], null, Math.floor(l.length * keep / 3) * 3, err, ['ErrorAbsolute', ...(lockEdge ? ['LockBorder'] : [])]); void e; return Uint32Array.from(r, v => back[v]);
}
const store = (d, m, lists) => { const I = lists.length > 1 ? Uint32Array.from(lists.flatMap(l => [...l])) : lists[0]; d.nv = m.nv; if (lists.length > 1) d.lod = lists.map(l => l.length); d.i = put(m.nv < 65536 ? Uint16Array.from(I) : Uint32Array.from(I), 1); for (const k in ATTR) if (m[k]) d[k] = put(m[k], ATTR[k]); };
function sphere(m, l) { const s = m.s / 32767, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const v of l) for (let j = 0; j < 3; j++) { const x = m.p[v * 4 + j] * s; lo[j] = Math.min(lo[j], x); hi[j] = Math.max(hi[j], x); } const c = lo.map((x, j) => (x + hi[j]) / 2); let r = 0; for (const v of l) r = Math.max(r, Math.hypot(...c.map((x, j) => m.p[v * 4 + j] * s - x))); return [...c, r].map(x => +x.toFixed(3)); }
const MAXT = +(process.env.MAXT || 4200), tot = { t: 0, l1: 0, l2: 0 };
for (const k in man.static) {
  const d = man.static[k], m = read(d), nt = m.i.length / 3, cen = new Float32Array(nt * 3); for (let t = 0; t < nt; t++) for (let j = 0; j < 3; j++) cen[t * 3 + j] = (m.p[m.i[t * 3] * 4 + j] + m.p[m.i[t * 3 + 1] * 4 + j] + m.p[m.i[t * 3 + 2] * 4 + j]) / 3;
  const out = []; const cut = ts => { if (ts.length <= MAXT) { out.push(ts); return; } let best = 0, w = -1; for (let j = 0; j < 3; j++) { let a = 1e9, b = -1e9; for (const t of ts) { const x = cen[t * 3 + j]; a = Math.min(a, x); b = Math.max(b, x); } if (b - a > w) { w = b - a; best = j; } } ts.sort((a, b) => cen[a * 3 + best] - cen[b * 3 + best] || a - b); const h = ts.length >> 1; cut(ts.slice(0, h)); cut(ts.slice(h)); };
  const nc = (d.collide ?? m.i.length) / 3, all = Array.from({ length: nt }, (_, t) => t); cut(all.slice(0, nc)); const solid = out.length; if (nc < nt) cut(all.slice(nc));     // what can be walked on stays in front
  const L0 = out.map(ts => cache(Uint32Array.from(ts.flatMap(t => [m.i[t * 3], m.i[t * 3 + 1], m.i[t * 3 + 2]])))), L1 = L0.map(l => cache(plainer(m, l, .34, .035, true))), L2 = L0.map(l => cache(plainer(m, l, .10, .16, true)));
  renumber(m, [...L0, ...L1, ...L2]); const T = l => l.reduce((n, x) => n + x.length / 3, 0); tot.t += T(L0); tot.l1 += T(L1); tot.l2 += T(L2);
  store(d, m, [L0.flatMap(x => [...x]), L1.flatMap(x => [...x]), L2.flatMap(x => [...x])]); const o = [0, d.lod[0], d.lod[0] + d.lod[1]]; d.blocks = L0.map((l, i) => { const r = [o[0], l.length, o[1], L1[i].length, o[2], L2[i].length, ...sphere(m, l)]; o[0] += l.length; o[1] += L1[i].length; o[2] += L2[i].length; return r; });
  console.log(k, 'blocks', L0.length, 'triangles', T(L0), '->', T(L1), '->', T(L2), 'vertices', m.nv);
}
console.log('world', tot);
for (const n in man.glass) { const m = read(man.glass[n]), l = cache(m.i); renumber(m, [l]); store(man.glass[n], m, [l]); }
for (const n in man.clutter) { const d = man.clutter[n], m = read(d), l = cache(m.i), a = l.length > 300 ? cache(plainer(m, l, .30, .06 / Math.min(1.5, arr(d.at).filter((_, i) => i % 4 === 3).reduce((p, q) => Math.max(p, q), 0) * d.s) * d.s, false)) : l; renumber(m, [l, a]); store(d, m, a === l ? [l] : [l, a]); if (a !== l) console.log(n, l.length / 3, '->', a.length / 3); for (const [k, w] of [['at', 4], ['rot', 3], ['tint', 4], ['luv', 2]]) d[k] = put(arr(d[k]), w); }
{ const m = read(man.fairy), l = cache(m.i); renumber(m, [l]); store(man.fairy, m, [l]); man.height.d = put(arr(man.height.d), 1); }
const bt = [0, 0, 0]; for (const n in man.bugs) { const d = man.bugs[n], m = read(d), l = cache(m.i), a = cache(plainer(m, l, .36, .02, false)), b = cache(plainer(m, l, .13, .07, false)); renumber(m, [l, a, b]); store(d, m, [l, a, b]); bt[0] += l.length / 3; bt[1] += a.length / 3; bt[2] += b.length / 3; if (d.wing) { const w = read(d.wing), i = cache(w.i); renumber(w, [i]); store(d.wing, w, [i]); } }
console.log('creatures', bt.map(Math.round));

// each number is written as its difference from the one before it, low bytes and high bytes apart; world.js undoes this
const flat = Buffer.concat(blocks.map(([, n, t, w], q) => {
  const a = parts[q], z = a.BYTES_PER_ELEMENT, U = new { 1: Uint8Array, 2: Uint16Array, 4: Uint32Array }[z](a.buffer, a.byteOffset, n), bits = z * 8, out = Buffer.alloc(n * z), m = n / w; let o = 0; if (m % 1) throw Error('odd block ' + blocks[q]);
  for (let c = 0; c < w; c++) { const d = new Uint32Array(m); let last = 0; for (let i = 0; i < m; i++) { const v = U[i * w + c], e = (v - last) << (32 - bits) >> (32 - bits); last = v; d[i] = ((e << 1) ^ (e >> 31)) >>> 0; } for (let b = 0; b < z; b++) for (let i = 0; i < m; i++) out[o++] = d[i] >>> (b * 8); }
  return out;
}));
man.v = 2; man.bytes = at; man.blockz = blocks.map(([o, n, t, w]) => [o, n, AT[t].BYTES_PER_ELEMENT, w]).flat();
const gz = zlib.gzipSync(flat, { level: 9 }); fs.writeFileSync(path.join(OUT, 'shapes.bin'), gz); fs.writeFileSync(path.join(OUT, 'world.json'), JSON.stringify(man)); console.log('unpacked', at, 'packed', gz.length);
