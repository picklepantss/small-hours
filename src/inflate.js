// Unzips, for browsers too old to do it themselves (before Safari 16.4). Everybody else never loads this file.
export function gunzip(s) {
  let p = 10, bit = 0, hold = 0; const fl = s[3]; if (fl & 4) p += 2 + (s[p] | s[p + 1] << 8); if (fl & 8) while (s[p++]); if (fl & 16) while (s[p++]); if (fl & 2) p += 2;
  const L = s.length, out = new Uint8Array((s[L - 4] | s[L - 3] << 8 | s[L - 2] << 16 | s[L - 1] << 24) >>> 0); let o = 0;
  const bits = n => { while (bit < n) { hold |= s[p++] << bit; bit += 8; } const v = hold & ((1 << n) - 1); hold >>>= n; bit -= n; return v; };
  const tree = len => { const cnt = new Uint16Array(16), sym = new Uint16Array(len.length), off = new Uint16Array(16); for (const l of len) cnt[l]++; cnt[0] = 0; for (let i = 1; i < 16; i++) off[i] = off[i - 1] + cnt[i - 1]; len.forEach((l, i) => { if (l) sym[off[l]++] = i; }); return { cnt, sym }; };
  const read = t => { let code = 0, first = 0, idx = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.cnt[l]; if (code - c < first) return t.sym[idx + code - first]; idx += c; first = (first + c) << 1; code <<= 1; } throw Error('bad zip'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], ORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  for (let last = 0; !last;) {
    last = bits(1); const type = bits(2); let lt, dt;
    if (type === 0) { hold = bit = 0; const n = s[p] | s[p + 1] << 8; p += 4; out.set(s.subarray(p, p + n), o); o += n; p += n; continue; }
    if (type === 1) { lt = tree(Array.from({ length: 288 }, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); dt = tree(Array(30).fill(5)); }
    else { const nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl = Array(19).fill(0); for (let i = 0; i < nc; i++) cl[ORD[i]] = bits(3); const ct = tree(cl), len = []; while (len.length < nl + nd) { const c = read(ct); if (c < 16) len.push(c); else { const v = c === 16 ? len[len.length - 1] : 0; let n = c === 16 ? 3 + bits(2) : c === 17 ? 3 + bits(3) : 11 + bits(7); while (n--) len.push(v); } } lt = tree(len.slice(0, nl)); dt = tree(len.slice(nl)); }
    for (;;) { const c = read(lt); if (c < 256) out[o++] = c; else if (c === 256) break; else { const n = LB[c - 257] + bits(LX[c - 257]), q = read(dt), d = DB[q] + bits(DX[q]); for (let i = 0; i < n; i++, o++) out[o] = out[o - d]; } }
  }
  return out;
}
