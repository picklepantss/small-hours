// Loads what Blender baked, builds the scene, and answers two questions everyone asks: where is the ground, and how much light is there?
import * as T from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import * as G from './gfx.js';
const { U } = G, AT = { i2: Int16Array, i1: Int8Array, u1: Uint8Array, u2: Uint16Array, u4: Uint32Array, f4: Float32Array };
export const P = (x, y, z = 0) => new T.Vector3(x, z, -y);              // layout coordinates (north is +y) -> scene
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));

// The shapes travel packed (see blender/pack.mjs): zipped, each number as its difference from the one before, low bytes and high bytes apart.
async function unzip(b) { try { return new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); } catch { return (await import('./inflate.js' + VER)).gunzip(new Uint8Array(await b.arrayBuffer())); } }
function unpack(f, man) {
  const out = new ArrayBuffer(man.bytes), z = man.blockz; let o = 0;
  for (let q = 0; q < z.length; q += 4) {
    const n = z[q + 1], e = z[q + 2], w = z[q + 3], m = n / w, U = new (e === 1 ? Uint8Array : e === 2 ? Uint16Array : Uint32Array)(out, z[q], n);
    for (let c = 0; c < w; c++) {
      let v = 0, d; if (e === 1) for (let i = 0, k = c; i < m; i++, k += w) { d = f[o + i]; U[k] = v += (d >>> 1) ^ -(d & 1); } else if (e === 2) for (let i = 0, k = c, h = o + m; i < m; i++, k += w) { d = f[o + i] | f[h + i] << 8; U[k] = v += (d >>> 1) ^ -(d & 1); }
      else for (let i = 0, k = c, h = o + m, h2 = h + m, h3 = h2 + m; i < m; i++, k += w) { d = f[o + i] | f[h + i] << 8 | f[h2 + i] << 16 | f[h3 + i] << 24; U[k] = v = (v + ((d >>> 1) ^ -(d & 1))) | 0; }
      o += m * e;
    }
  }
  return out;
}
// index.html stamps the modules with a version, and the files they fetch carry the same one
export const VER = new URL(import.meta.url).search;
export async function load(base, onP) {
  const names = ['albA', 'albB', 'albG', 'lmDA', 'lmDB', 'lmDG', 'lmNA', 'lmNB', 'lmNG', 'soilc', 'soiln', 'skyD', 'skyN', 'bugs'], files = [...names.map(n => n + '.jpg'), 'wings.png', 'world.json', 'shapes.bin'], tot = {}, got = {}; const report = () => { let a = 0, b = 0; for (const f of files) { a += got[f] || 0; b += tot[f] || SIZES[f] || 4e5; } onP(Math.min(a / b, 1)); };
  const SIZES = { 'shapes.bin': 5561455, 'bugs.jpg': 2e6, 'soiln.jpg': 7e5, 'albA.jpg': 6e5, 'world.json': 9e4, 'skyD.jpg': 8e4, 'skyN.jpg': 6e4 };   // for an honest loading bar
  const get = async f => { for (let k = 0; ; k++) try { const r = await fetch(base + f + VER); if (!r.ok) throw Error(f + ' ' + r.status); if (!r.body) return new Blob([await r.arrayBuffer()]); const rd = r.body.getReader(), parts = []; got[f] = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got[f] += value.length; report(); } tot[f] = got[f]; return new Blob(parts); } catch (e) { if (k > 2) throw e; await new Promise(r => setTimeout(r, 600 * (k + 1))); } };
  const out = {}; await Promise.all(files.map(async f => { const b = await get(f), k = f.split('.')[0]; if (f === 'world.json') out.man = JSON.parse(await b.text()); else if (f === 'shapes.bin') out.bin = await unzip(b); else out[k] = await createImageBitmap(b, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }).catch(() => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.translate(0, c.height); g.scale(1, -1); g.drawImage(i, 0, 0); ok(c); }; i.onerror = no; i.src = URL.createObjectURL(b); })); }));
  out.bin = unpack(out.bin, out.man); return out;
}

const show = (o, n) => { o.visible = n > 0; o.geometry.instanceCount = n; if (n) { o.ib.clearUpdateRanges(); o.ib.addUpdateRange(0, n * 12); o.ib.needsUpdate = true; } };

export class World {
  constructor(res, gl) {
    this.res = res; this.gl = gl; this.man = res.man; this.scene = new T.Scene(); const arr = ([o, n, t]) => new AT[t](res.bin, o, n); this.arr = arr;
    const aniso = Math.min(4, gl.capabilities.getMaxAnisotropy());
    const tex = (n, srgb, wrap, an = aniso) => { const t = new T.Texture(res[n]); t.flipY = false; t.premultiplyAlpha = false; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = wrap ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = an; t.needsUpdate = true; return t; };
    this.tex = tex; U.uSoilC.value = tex('soilc', 1, 1); U.uSoilN.value = tex('soiln', 0, 1); U.uEnvD.value = tex('skyD', 1, 0, 1); U.uEnvN.value = tex('skyN', 1, 0, 1); U.uEnvD.value.wrapS = U.uEnvN.value.wrapS = T.RepeatWrapping;
    U.uSunDir.value.set(...this.man.sun); U.uMoonDir.value.set(...this.man.moon); const r = this.man.range; U.uR1.value.set(r.sky, r.suni, r.sund); U.uR2.value.set(r.bulb, r.fairy, r.moon);
    this.probes = {}; for (const k of 'ABG') this.probes[k] = [this.readback('lmD' + k), this.readback('lmN' + k)];
    this.statics(); this.clutter(); this.props(); this.shadows(); this.contacts();
  }
  readback(n, s = 512) { const c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(this.res[n], 0, 0, s, s); return g.getImageData(0, 0, s, s).data; }
  geom(d, attrs) {
    const g = new T.BufferGeometry(), a = this.arr; g.setIndex(new T.BufferAttribute(a(d.i), 1)); g.setAttribute('position', new T.BufferAttribute(a(d.p), 4, true)); g.setAttribute('normal', new T.BufferAttribute(a(d.n), 4, true)); for (const k in attrs) if (d[k]) g.setAttribute(k, new T.BufferAttribute(a(d[k]), attrs[k], true)); return g;
  }
  statics() {
    const S = this.man.static, col = []; this.blk = [];
    for (const k of ['G', 'A', 'B']) {
      const d = S[k], g = this.geom(d, { uv: 2, k: 4 }), m = G.staticMat(this.tex('alb' + k, 1), this.tex('lmD' + k, 0, 0, 2), this.tex('lmN' + k, 0, 0, 2), k === 'G'); if (k === 'G') { U.uLmG.value = m.uniforms.tD.value; U.uLmNG.value = m.uniforms.tN.value; }
      for (const b of d.blocks) { // one mesh per block, all reading the same numbers, each with its own stretch of them
        const q = new T.BufferGeometry(); q.index = g.index; for (const n in g.attributes) q.setAttribute(n, g.attributes[n]); const o = new T.Mesh(q, m); o.scale.setScalar(d.s); o.frustumCulled = false; o.updateMatrixWorld(); o.matrixAutoUpdate = o.matrixWorldAutoUpdate = false; o.b = b; o.c = new T.Vector3(b[6], b[7], b[8]); o.lv = -1; this.scene.add(o); this.blk.push(o);
      }
      col.push([k, g, d.s, d.collide ?? d.lod[0]]);
    }
    for (const n in this.man.glass) { const d = this.man.glass[n], g = this.geom(d, {}), o = new T.Mesh(g, G.glassMat(d.tint, n === 'bulb')); o.scale.setScalar(d.s); o.renderOrder = 5; this.scene.add(o); if (n === 'bulb') this.bulbGlass = o; if (d.collide) col.push([n, g, d.s, g.index.count]); }
    // the pond's surface holds an ant's weight
    this.pond = { c: P(25, -27), r: 8.6, y: -.42 }; const pg = new T.CircleGeometry(this.pond.r, 40).rotateX(-Math.PI / 2).translate(this.pond.c.x, this.pond.y, this.pond.c.z); col.push(['pond', pg, 1, pg.index.count]);
    let n = 0, ni = 0; for (const [, g, , c] of col) { n += g.attributes.position.count; ni += c; } const pos = new Float32Array(n * 3), idx = new Uint32Array(ni), src = []; let a = 0, b = 0;
    for (const [k, g, s, c] of col) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { pos[(a + i) * 3] = p.getX(i) * s; pos[(a + i) * 3 + 1] = p.getY(i) * s; pos[(a + i) * 3 + 2] = p.getZ(i) * s; } for (let i = 0; i < c; i++) idx[b + i] = g.index.array[i] + a; src.push({ k, a, g }); a += p.count; b += c; }
    const cg = new T.BufferGeometry(); cg.setAttribute('position', new T.BufferAttribute(pos, 3)); cg.setIndex(new T.BufferAttribute(idx, 1)); this.bvh = new MeshBVH(cg, { maxLeafSize: 8, maxLeafTris: 8 }); this.cg = cg; this.src = src; this.hit = { point: new T.Vector3(), distance: 0, faceIndex: 0 };
    const H = this.man.height; this.hd = this.arr(H.d);
  }
  height(x, z) { const { n, ext } = this.man.height, u = clamp((x + ext) / (2 * ext)) * (n - 1.001), v = clamp((-z + ext) / (2 * ext)) * (n - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, d = this.hd; return lerp(lerp(d[j * n + i], d[j * n + i + 1], f), lerp(d[j * n + n + i], d[j * n + n + i + 1], f), g); }
  closest(p, max = 6) { const h = this.bvh.closestPointToPoint(p, this.hit, 0, max); return h; }
  ray(o, d, far = 100) { this._r ||= new T.Ray(); this._r.origin.copy(o); this._r.direction.copy(d); const h = this.bvh.raycastFirst(this._r, T.DoubleSide, 0, far); return h; }
  top(x, z) { const h = this.ray((this._to ||= new T.Vector3()).set(x, 60, z), this._td ||= new T.Vector3(0, -1, 0), 120); return h ? h.point.y : this.height(x, z); }
  // light at a contact point, read straight out of the baked maps
  light(hit, up, a, b) {
    const i = hit.faceIndex * 3, x = this.cg.index.array, v0 = x[i], v1 = x[i + 1], v2 = x[i + 2]; let s = this.src[0]; for (const q of this.src) if (v0 >= q.a) s = q; let d, n;
    if ('ABG'.includes(s.k)) { const uv = s.g.attributes.uv, p = this.cg.attributes.position, A = this._a ||= [0, 1, 2, 3].map(() => new T.Vector3()); A[0].fromBufferAttribute(p, v0); A[1].fromBufferAttribute(p, v1); A[2].fromBufferAttribute(p, v2); T.Triangle.getBarycoord(hit.point, A[0], A[1], A[2], A[3]); const w = A[3], U_ = uv.getX(v0 - s.a) * w.x + uv.getX(v1 - s.a) * w.y + uv.getX(v2 - s.a) * w.z, V_ = uv.getY(v0 - s.a) * w.x + uv.getY(v1 - s.a) * w.y + uv.getY(v2 - s.a) * w.z; const o = (clamp(V_ * 512 | 0, 0, 511) * 512 + clamp(U_ * 512 | 0, 0, 511)) * 4; [d, n] = this.probes[s.k]; const r1 = U.uR1.value, r2 = U.uR2.value, q = (t, k) => { const e = t[o + k] / 255; return e * e; }; a.x = q(d, 0) * r1.x; a.y = q(d, 1) * r1.y; b.x = q(n, 0) * r2.x; b.y = q(n, 1) * r2.y; }
    else { a.x = .8; a.y = .03; b.x = .05; b.y = .1; }
    const o = this._o ||= new T.Vector3(); o.copy(hit.point).addScaledVector(up, .55); a.z = this.ray(o, U.uSunDir.value, 60) ? 0 : 1; b.z = this.ray(o, U.uMoonDir.value, 60) ? 0 : 1; a.x = Math.max(a.x, .10);
  }
  clutter() {
    this.cl = []; for (const k in this.man.clutter) {
      const d = this.man.clutter[k], g0 = this.geom(d, { c: 3 }), g = new T.InstancedBufferGeometry(); g.index = g0.index; for (const n in g0.attributes) g.setAttribute(n, g0.attributes[n]);
      // where they all are, twelve numbers each; only the ones in sight are copied across to be drawn
      const N = d.count, all = new Float32Array(N * 12), at = this.arr(d.at), rot = this.arr(d.rot), tint = new Uint8Array(this.arr(d.tint)), luv = this.arr(d.luv); for (let i = 0; i < N; i++) { all.set([at[i * 4], at[i * 4 + 1], at[i * 4 + 2], at[i * 4 + 3], rot[i * 3], rot[i * 3 + 1], rot[i * 3 + 2], tint[i * 4] / 255, tint[i * 4 + 1] / 255, tint[i * 4 + 2] / 255, luv[i * 2] / 65535, luv[i * 2 + 1] / 65535], i * 12); }
      let r = 0; { const p = g0.attributes.position; for (let i = 0; i < p.count; i++) r = Math.max(r, Math.hypot(p.getX(i), p.getY(i), p.getZ(i)) * d.s); }
      const m = G.clutterMat(d.sway, d.tr, d.rough); m.uniforms.uK.value = d.s; m.uniforms.uWide.value = k.startsWith('clover') || k.startsWith('dock') ? .8 : k === 'fern' ? .5 : ['daisy', 'clock', 'poppy', 'bell'].includes(k) ? .3 : 0; const [near, far] = (d.lod || [g.index.count]).map((n, i) => { // the plain one is drawn for whatever stands further off
        const q = i ? new T.InstancedBufferGeometry() : g; if (i) { q.index = g.index; for (const n of ['position', 'normal', 'c']) q.setAttribute(n, g.attributes[n]); } q.setDrawRange(i ? d.lod[0] : 0, n); const ib = new T.InstancedInterleavedBuffer(all.slice(), 12, 1).setUsage(T.DynamicDrawUsage); q.setAttribute('iAt', new T.InterleavedBufferAttribute(ib, 4, 0)); q.setAttribute('iRot', new T.InterleavedBufferAttribute(ib, 3, 4)); q.setAttribute('iTint', new T.InterleavedBufferAttribute(ib, 3, 7)); q.setAttribute('iLuv', new T.InterleavedBufferAttribute(ib, 2, 10)); q.instanceCount = N;
        const o = new T.Mesh(q, m); o.frustumCulled = false; o.matrixAutoUpdate = false; o.ib = ib; o.z = 1 + i; this.scene.add(o); return o;
      }); this.cl.push({ all, r, N, near, far });
    }
  }
  // Leave out whatever the lens can't see, and draw what is far away (and so out of focus) more plainly. `every` draws it all, once, to warm up.
  cull(cam, every) {
    const F = this._f ||= new T.Frustum(), pl = F.planes, e = cam.position, h = this._h ||= { p: new T.Vector3(1e9, 0, 0), q: new T.Quaternion(), k: 0 }; F.setFromProjectionMatrix((this._pm ||= new T.Matrix4()).multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    for (const o of this.blk) { let on = true; const r = o.b[9], c = o.c; for (let i = 0; i < 6 && on && !every; i++) on = pl[i].distanceToPoint(c) > -r; o.visible = on; if (!on) continue; const d = Math.max(0, c.distanceTo(e) - r); o.z = 2 + d; const s = o.lv < 0 ? 0 : 1.5, lv = d > 46 + (o.lv > 1 ? -s : s) ? 2 : d > 20 + (o.lv > 0 ? -s : s) ? 1 : 0; if (lv !== o.lv) { o.lv = lv; o.geometry.setDrawRange(o.b[lv * 2], o.b[lv * 2 + 1]); } }
    // plants and pebbles are sorted out again only once the lens has moved a little; the margin covers what comes into sight before then
    const k = cam.projectionMatrix.elements[0] + cam.projectionMatrix.elements[5] * 7; if (!every && h.p.distanceToSquared(e) < .16 && Math.abs(h.q.dot(cam.quaternion)) > .99985 && Math.abs(h.k - k) < .02) return; h.p.copy(e); h.q.copy(cam.quaternion); h.k = every ? -1 : k;
    const n = this._n ||= new Float32Array(24); for (let i = 0; i < 6; i++) { n[i * 4] = pl[i].normal.x; n[i * 4 + 1] = pl[i].normal.y; n[i * 4 + 2] = pl[i].normal.z; n[i * 4 + 3] = pl[i].constant; }
    for (const o of this.cl) {
      const a = o.all, two = !!o.far; let m = 0, m2 = 0; for (let i = 0, j = 0; i < o.N; i++, j += 12) {
        const x = a[j], y = a[j + 1], z = a[j + 2], r = o.r * a[j + 3], d = Math.sqrt((x - e.x) ** 2 + (y - e.y) ** 2 + (z - e.z) ** 2), R = r + .8 + d * .045; let on = every || r > d * .0016; for (let q = 0; q < 24 && on && !every; q += 4) on = n[q] * x + n[q + 1] * y + n[q + 2] * z + n[q + 3] > -R; if (!on) continue; const f = two && !every && d - r > 15, b = (f ? o.far : o.near).ib.array, w = (f ? m2++ : m++) * 12; for (let q = 0; q < 12; q++) b[w + q] = a[j + q];
      }
      show(o.near, m); if (two) show(o.far, every ? 1 : m2);
    }
  }
  props() {
    const S = this.scene, M = k => new T.Matrix4().fromArray(this.man.marks[k]); this.M = M; const dome = new T.Mesh(new T.SphereGeometry(1, 32, 20), G.domeMat()); dome.frustumCulled = false; dome.renderOrder = .5; S.add(dome);
    // fairy lights
    const F = this.man.fairy, g = this.geom(F, {}), n = F.at.length, col = new Float32Array(n * 3), up = new T.Vector3(0, 1, 0); this.fOn = new Float32Array(n); this.fN = n; const c = new T.Color(); F.col.forEach((h, i) => { c.set('#' + h); c.toArray(col, i * 3); }); g.setAttribute('iCol', new T.InstancedBufferAttribute(col, 3)); g.setAttribute('iOn', new T.InstancedBufferAttribute(this.fOn, 1)); this.fairy = new T.InstancedMesh(g, G.fairyMat(), n); const m = new T.Matrix4(), q = new T.Quaternion(); F.at.forEach((p, i) => { q.setFromUnitVectors(up, new T.Vector3(...F.down[i])); m.compose(new T.Vector3(...p), q, new T.Vector3(F.s, F.s, F.s)); this.fairy.setMatrixAt(i, m); }); this.fairy.frustumCulled = false; S.add(this.fairy);
    // filament
    const mb = M('bulb'), pts = []; for (let i = 0; i <= 60; i++) { const a = -1.35 + 2.7 * i / 60; pts.push(new T.Vector3(Math.sin(a) * .95, 6.5 + .3 * Math.cos(a * 2), -.25 * Math.cos(a * 9)).applyMatrix4(mb)); } this.filament = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, .07, 6), new T.ShaderMaterial({ uniforms: { b: U.uBulb }, vertexShader: 'varying float z; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.); z = -v.z; gl_Position = projectionMatrix * v; }', fragmentShader: 'uniform vec3 b; varying float z; void main(){ gl_FragColor = vec4(b * vec3(2.4, 1.7, .9) + .02, z); }' })); this.filament.visible = false; S.add(this.filament); this.bulbC = new T.Vector3(0, 6.6, 0).applyMatrix4(mb); U.uBulbPos.value.copy(this.bulbC);
    // the town clock keeps the evening's time
    const mw = M('watch'), hand = (l, w, y) => { const h = new T.Mesh(new T.BoxGeometry(w, .03, l).translate(0, y, -l / 2 + .18), G.plainMat('#2a201c', .4)); h.matrixAutoUpdate = false; S.add(h); return h; }; this.hands = [hand(.95, .13, .24), hand(1.38, .09, .28), hand(1.5, .035, .32)]; this.hands[2].material.uniforms.col.value.set('#c8432c'); this.mw = mw; this.time = 19.2;
    // water, ripples
    const w = new T.Mesh(new T.CircleGeometry(this.pond.r, 48).rotateX(-Math.PI / 2), G.waterMat()); { const p = w.geometry.attributes.position, uv = w.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setX(i, Math.hypot(p.getX(i), p.getZ(i)) / this.pond.r); } w.position.copy(this.pond.c).setY(this.pond.y); w.renderOrder = 3; S.add(w); this.water = w; this.ri = 0;
    // points of light
    const mg = new T.BufferGeometry(), N = 420, s = new Float32Array(N * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random(); mg.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3)); mg.setAttribute('s', new T.BufferAttribute(s, 4)); this.motes = new T.Points(mg, G.moteMat()); this.motes.frustumCulled = false; this.motes.renderOrder = 8; S.add(this.motes);
    this.gMax = 160; const gg = new T.BufferGeometry(); gg.setAttribute('position', new T.BufferAttribute(new Float32Array(this.gMax * 3), 3).setUsage(T.DynamicDrawUsage)); gg.setAttribute('g', new T.BufferAttribute(new Float32Array(this.gMax * 4), 4).setUsage(T.DynamicDrawUsage)); this.glows = new T.Points(gg, G.glowMat()); this.glows.frustumCulled = false; this.glows.renderOrder = 9; S.add(this.glows); this.gn = 0;
    const tg = new T.BufferGeometry(); this.tn = 72; tg.setAttribute('position', new T.BufferAttribute(new Float32Array(this.tn * 3), 3).setUsage(T.DynamicDrawUsage)); tg.setAttribute('t', new T.BufferAttribute(Float32Array.from({ length: this.tn }, (_, i) => i / this.tn), 1)); this.trail = new T.Points(tg, G.trailMat()); this.trail.frustumCulled = false; this.trail.renderOrder = 7; S.add(this.trail);
  }
  ripple(x, z, a) { this.water.material.uniforms.rings.value[this.ri++ % 12].set(x, z, U.uTime.value, a); }
  onPond(p) { return Math.hypot(p.x - this.pond.c.x, p.z - this.pond.c.z) < this.pond.r * .93 && p.y < this.pond.y + .25; }
  glow(p, r, g, b, s) { if (this.gn >= this.gMax) return; const i = this.gn++; this.glows.geometry.attributes.position.setXYZ(i, p.x, p.y, p.z); this.glows.geometry.attributes.g.setXYZW(i, r, g, b, s); }
  shadows() { this.shRT = new T.WebGLRenderTarget(1024, 1024, { type: T.HalfFloatType, format: T.RedFormat, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); this.shCam = new T.OrthographicCamera(-22, 22, 22, -22, 34, 86); U.uSh.value = this.shRT.texture; }
  drawShadows(c, casters) {
    const night = U.uNight.value > .5, d = night ? U.uMoonDir.value : U.uSunDir.value, k = this.shCam, r = this.gl; k.position.copy(c).addScaledVector(d, 60); k.up.set(0, 1, 0); k.lookAt(c); k.updateMatrixWorld(); U.uShM.value.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse); U.uShDir.value.copy(d);
    const s = this._ss ||= new T.Scene(); s.overrideMaterial = G.depthMat; s.children = casters; const cc = r.getClearColor(new T.Color()), ca = r.getClearAlpha(); r.setRenderTarget(this.shRT); r.setClearColor(0xffffff, 1); r.clear(); r.render(s, k); r.setClearColor(cc, ca); s.children = [];
  }
  contacts() { const g = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); this.cMax = 90; this.cA = new Float32Array(this.cMax); g.setAttribute('iA', new T.InstancedBufferAttribute(this.cA, 1).setUsage(T.DynamicDrawUsage)); this.blobs = new T.InstancedMesh(g, G.decalMat(), this.cMax); this.blobs.frustumCulled = false; this.blobs.renderOrder = 2; this.blobs.count = 0; this.scene.add(this.blobs); }
  blob(p, up, fwd, sx, sz, a) { const i = this.blobs.count; if (i >= this.cMax || a < .02) return; const m = this._m ||= new T.Matrix4(), x = this._x ||= new T.Vector3(), z = this._z ||= new T.Vector3(); x.crossVectors(up, fwd).normalize(); z.crossVectors(x, up); m.makeBasis(x.multiplyScalar(sx), this._u ||= new T.Vector3(), z.multiplyScalar(sz)); this._u.copy(up); m.elements[4] = up.x; m.elements[5] = up.y; m.elements[6] = up.z; m.setPosition(p.x + up.x * .05, p.y + up.y * .05, p.z + up.z * .05); this.blobs.setMatrixAt(i, m); this.cA[i] = a; this.blobs.count++; }
  // t: 0 a blue afternoon … .35 golden … .62 pink … 1 deep night
  mood(t, bulb, fairy) {
    const K = [[0, [4.75, 4.05, 2.75], [.62, .86, 1.22], [0, 0, 0], .0040, [.56, .76, .72]], [.35, [4.9, 2.95, 1.25], [.66, .68, 1.04], [0, 0, 0], .0052, [.92, .76, .56]], [.62, [2.1, .74, .46], [.68, .46, .90], [.03, .05, .10], .0070, [1.10, .62, .92]], [.8, [.08, .02, .04], [.33, .31, .74], [.16, .25, .48], .0068, [.72, .66, 1.25]], [1, [0, 0, 0], [.17, .23, .54], [.36, .56, 1.0], .0064, [.62, .74, 1.3]]];
    let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], f = clamp((t - a[0]) / (b[0] - a[0])), L = (n, v) => v.set(lerp(a[n][0], b[n][0], f), lerp(a[n][1], b[n][1], f), lerp(a[n][2], b[n][2], f)); L(1, U.uSun.value); L(2, U.uSky.value); L(3, U.uMoon.value); U.uFogD.value = lerp(a[4], b[4], f); L(5, U.uFogTint.value); U.uNight.value = ss(.38, .86, t); U.uBulb.value.set(5.2, 3.3, 1.5).multiplyScalar(bulb); U.uFairy.value = fairy * lerp(.35, 1.9, ss(.3, .9, t)); this.filament.visible = bulb > .01;
  }
  clock(h, dt) { this.time = damp(this.time, h, .6, dt); const t = this.time, m = this._mm ||= new T.Matrix4(), a = [t / 12, t % 1, Math.floor(U.uTime.value) / 60]; this.hands.forEach((o, i) => { m.makeRotationY(-a[i] * Math.PI * 2); o.matrix.multiplyMatrices(this.mw, m); o.matrixWorldNeedsUpdate = true; }); }
  frame(px, cam) { this.motes.material.uniforms.uPx.value = this.glows.material.uniforms.uPx.value = this.trail.material.uniforms.uPx.value = px; this.motes.material.uniforms.uC.value.copy(cam.position); const g = this.glows.geometry; g.setDrawRange(0, this.gn); g.attributes.position.needsUpdate = g.attributes.g.needsUpdate = true; this.blobs.instanceMatrix.needsUpdate = true; this.blobs.geometry.attributes.iA.needsUpdate = true; this.fairy.geometry.attributes.iOn.needsUpdate = true; }
}
