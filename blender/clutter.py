"""Small stuff, instanced: grass, clover, pebbles, crumbs, moss, seedlings, daisies, dandelion clocks."""
from world import *
from mathutils.bvhtree import BVHTree
def vc(VF, f): V, F = VF; return V, F, np.clip(f(V), 0, 1)
def strip(L, w, bend, n=7, fold=.25, base='4a9a30', tip='d4f05c'):
    V, C = [], []
    for i in range(n + 1): t = i / n; ww = w * (1 - t ** 2.2) * (.7 + .5 * t); y = bend * L * t * t; z = L * (t - .22 * abs(bend) * t * t); c = mix(hexc(base), hexc(tip), t ** .8); V += [(-ww, y - fold * ww, z), (0, y, z), (ww, y - fold * ww, z)]; C += [c, c * 1.12, c]
    return np.array(V), grid_faces(n + 1, 3, False), np.array(C)
def jn(*L):
    V, F, C, n = [], [], [], 0
    for v, f, c in L: V.append(v); C.append(np.broadcast_to(c, (len(v), 3))); F += [tuple(q + n for q in g) for g in f]; n += len(v)
    return np.concatenate(V), F, np.concatenate(C)
def clover(sd):
    g = np.random.default_rng(sd); h = 1.0; stv, stf = tube(curve([(0, 0, 0), (.06, .03, .5), (0, 0, h)], 6), [.035, .03, .03, .028, .025, .022], 5); parts = [(stv, stf, hexc('a2d458'))]
    for k in range(3):
        a = k * 2.094 + .3; V, C = [(0, 0, h)], [hexc('b4e86a')]; m = 14; out = [(math.sin(t) * .3 * (1 + .25 * math.cos(t)), .06 + .36 * (1 - math.cos(t)) * (1 - .13 * math.exp(-((t - math.pi) / .35) ** 2))) for t in np.linspace(.35, 2 * math.pi - .35, m)]
        for s, c in ((.55, 'b0e468'), (.68, '7cc844'), (1., '4fa838')): V += [(x * s, y * s, h + .16 * y * s - .5 * (x * s) ** 2 - .05 * s) for x, y in out]; C += [hexc(c)] * m
        F = [(0, 1 + i, 2 + i) for i in range(m - 1)] + [(1 + r * m + i, 1 + (r + 1) * m + i, 2 + (r + 1) * m + i, 2 + r * m + i) for r in range(2) for i in range(m - 1)]; parts.append((np.array(V) @ rotm('Z', math.degrees(a)).T, F, np.array(C)))
    return jn(*parts)
def pebble(sd, sub): V, F = rock(100 + sd, A(1, .85, .62), sub, .3); return V, F, mix(hexc('f4eef4'), hexc('c8c0d4'), fbm(V, 3, 1.5))
def tuft(sd):
    g = np.random.default_rng(sd); P = []
    for k in range(11): a, r = g.random() * 6.28, g.random() ** .5 * .8; L = g.uniform(.5, 1.1); d = A(math.cos(a) * r, math.sin(a) * r, 0); V = np.array([d + A(-.11, 0, 0), d + A(.11, 0, 0), d + A(0, .11, 0), d * 1.35 + A(0, 0, L)]); P.append((V, [(0, 1, 3), (1, 2, 3), (2, 0, 3)], np.array([hexc('6aa632')] * 3 + [hexc('d6ee62')])))
    return jn(*P)
def seedling():
    P = [(*tube(curve([(0, 0, 0), (.05, 0, .5), (0, 0, .95)], 5), .05, 5), hexc('ccec84'))]
    for s in (1, -1): V, F = leafm(1.0, .3, .3, .2, 0, 3, 7, 5); V = V[:70]; F = [f for f in F if max(f) < 35]; V = V[:35]; P.append((V @ rotm('X', 20).T @ rotm('Z', 90 * s).T + A(s * -.45, 0, 1.05), F, mix(hexc('72c23c'), hexc('c4ee62'), np.abs(V[:, 0]) * 3)))
    return jn(*P)
def daisy():
    P = [(*tube(curve([(0, 0, 0), (.4, .2, 5), (0, 0, 10)], 12), np.linspace(.17, .12, 12), 7), hexc('8cc84a'))]; V, F = ball((0, 0, 0), (.95, .95, .5), 9, 20); P.append((V + A(0, 0, 10.1), F, mix(hexc('ffa81e'), hexc('ffe04a'), vnoise(V * 9))))
    for ring, n, L, z in ((0, 15, 2.7, .0), (1, 13, 2.4, .12)):
        for k in range(n): a = (k + ring * .5) / n * 2 * math.pi; t = np.linspace(0, 1, 6); w = np.array([.16, .3, .38, .4, .34, .12]); d = A(math.cos(a), math.sin(a), 0); s = A(-math.sin(a), math.cos(a), 0); c = .7 + L * t; zz = 10.05 + z + .5 * np.sin(t * 2.2) * (.6 + .4 * math.sin(k * 7)) - .55 * t * t; V = np.concatenate([[d * c[i] - s * w[i] + A(0, 0, zz[i]), d * c[i] + A(0, 0, zz[i] - .07), d * c[i] + s * w[i] + A(0, 0, zz[i])] for i in range(6)]); P.append((V, grid_faces(6, 3, False), np.repeat(mix(hexc('f4e4f0'), hexc('fffcf8'), t), 3, 0)))
    return jn(*P)
def clock():
    P = [(*tube(curve([(0, 0, 0), (-.5, .3, 6), (0, 0, 12.6)], 12), .2, 8), mix(hexc('8a5a4a'), hexc('a3b86a'), np.linspace(0, 1, 98))), (*ball((0, 0, 12.9), .45, 8, 12), hexc('d8c79a'))]; n = 130
    for k in range(n):
        z = 1 - 2 * (k + .5) / n; 
        if z < -.8: continue
        a = k * 2.39996; r = math.sqrt(1 - z * z); d = A(r * math.cos(a), r * math.sin(a), z); x, y, _ = frame(d); c = A(0, 0, 12.9); e = c + d * 2.1; V = [c + d * .4 + x * .03, c + d * .4 - x * .03, e]; F = [(0, 1, 2)]; C = [hexc('8a6a44')] * 2 + [hexc('efe6d0')]
        for q in range(9): b = q * .698; u = nrm(d * .42 + x * math.cos(b) + y * math.sin(b)); s = np.cross(u, d) * .022; i = len(V); V += [e - s, e + s, e + u * .95]; F.append((i, i + 1, i + 2)); C += [hexc('f6efe0')] * 3
        P.append((np.array(V), F, np.array(C)))
    return jn(*P)
def fernleaf():
    P = []; C = curve([(0, 0, 0), (0, 1.5, 6), (0, 5, 10), (0, 10, 11), (0, 14, 9)], 20); P.append((*tube(C, np.linspace(.16, .04, 20), 5), hexc('8cb040')))
    for i in range(3, 19):
        L = 4.2 * math.sin((i - 1) / 19 * math.pi) ** .8 + .4
        for s in (1, -1): t = np.linspace(0, 1, 6); w = .55 * np.array([.5, .9, 1, .8, .5, .06]) * L / 4; o = C[i]; d = nrm(A(s, .55, .12)); sd = nrm(np.cross(d, A(0, 0, 1))); V = np.concatenate([[o + d * L * q - sd * ww - A(0, 0, .5 * q * q), o + d * L * q - A(0, 0, .5 * q * q + .05), o + d * L * q + sd * ww - A(0, 0, .5 * q * q)] for q, ww in zip(t, w)]); P.append((V, grid_faces(6, 3, False), np.repeat(mix(hexc('4fa636'), hexc('bcec58'), t), 3, 0)))
    return jn(*P)
def broad(L, w, az, h, out, pitch, c1='4fae36', c2='b6ea50', vein='eaffa0'):
    """One big soft leaf on its own stalk: the sort of leaf an ant would call a roof."""
    n = 9; V, C = [], []
    for i in range(n):
        t = i / (n - 1); W = w * math.sin(math.pi * min(t ** .72 * .98 + .02, 1)) ** .8 + .004; k = 1.10 if i % 2 else .94
        for s in (-1, -.5, 0, .5, 1): V.append((s * W, t * L, .30 * abs(s) * W - .34 * L * t * t + .018 * math.sin(t * 9 + s * 3))); C.append(hexc(vein) if s == 0 else mix(hexc(c1), hexc(c2), .25 + .55 * t + .2 * abs(s)) * k)
    V = np.array(V) @ rotm('X', pitch).T; R = rotm('Z', az); e = A(0, out, h); lf = (V + e) @ R.T; sv, sf = tube(curve([(0, 0, 0), (0, out * .35, h * .6), e, V[7 * 0 + 12] + e], 7), np.linspace(.024, .010, 7), 5); return (lf, grid_faces(n, 5, False), np.array(C)), (sv @ R.T, sf, hexc('a6dc56'))
def dock(sd):
    g = np.random.default_rng(sd); P = []
    for k in range(6): P += broad(g.uniform(.62, .86), g.uniform(.20, .27), k * 137.5 + g.uniform(-14, 14), g.uniform(.28, .74), g.uniform(.05, .16), g.uniform(4, 34))
    return jn(*P)
def petals(c, n, L, w, z0, up, cols, cup=.5, nv=5):
    out = []
    for k in range(n): a = k / n * 2 * math.pi; d, s = A(math.cos(a), math.sin(a), 0), A(-math.sin(a), math.cos(a), 0); t = np.linspace(0, 1, nv); ww = w * np.sin(np.clip(t * .82 + .12, 0, 1) * math.pi) ** .7; V = np.concatenate([[d * L * q - s * x + A(0, 0, up * q ** cup + .06 * L), d * L * q + A(0, 0, up * q ** cup), d * L * q + s * x + A(0, 0, up * q ** cup + .06 * L)] for q, x in zip(t, ww)]) + A(*c) + A(0, 0, z0); out.append((V, grid_faces(nv, 3, False), np.repeat(mix(hexc(cols[0]), hexc(cols[1]), t), 3, 0)))
    return out
def poppy(): return jn((*tube(curve([(0, 0, 0), (.5, .1, 5), (0, 0, 9.4)], 12), .13, 6), hexc('8cc84a')), *petals((0, 0, 9.4), 4, 2.5, 1.75, 0, 1.6, ('b81f3a', 'ff5a48')), *petals((0, 0, 9.5), 4, 2.0, 1.4, 0, 1.7, ('8a1834', 'ff4a40')), (*ball((0, 0, 9.9), (.55, .55, .5), 7, 12), hexc('4a2f5c')))
def bell():
    C = curve([(0, 0, 0), (.2, 0, 5), (.9, 0, 8.6), (2.7, 0, 9.2)], 18); P = [(*tube(C, np.linspace(.16, .07, 18), 6), hexc('8cc84a'))]
    for k, i in enumerate((10, 12, 14, 16, 17)): c = C[i] + A(.1, (.55, -.55, .5, -.45, .0)[k], -.35); V, F = lathe([(.05, .1), (.30, .02), (.42, -.3), (.46, -.8), (.74, -1.18)], 9); P.append((V + c, F, mix(hexc('8f7cff'), hexc('5a5af0'), ss(-.2, -1.1, V[:, 2])))); P.append((*tube([C[i], c + A(0, 0, .1)], .04, 4), hexc('8cc84a')))
    return jn(*P)
def butter(): return jn((*tube(curve([(0, 0, 0), (.05, 0, .5), (0, 0, .96)], 5), .022, 5), hexc('8cc84a')), *petals((0, 0, .95), 5, .26, .15, 0, .13, ('ffc21e', 'ffec4a')), (*ball((0, 0, .985), (.07, .07, .05), 5, 8), hexc('ffae1a')))
def puff():
    P = [(*tube(curve([(0, 0, 0), (.04, .02, .5), (0, 0, .95)], 6), .026, 5), hexc('a2d458'))]
    for k in range(46): z = 1 - 1.7 * (k + .5) / 46; a = k * 2.39996; r = math.sqrt(1 - z * z); d = A(r * math.cos(a), r * math.sin(a), z); x, y, _ = frame(d); o = A(0, 0, 1.0) + d * .06; P.append((np.array([o - x * .035, o + x * .035, o + d * .20 + A(0, 0, .03)]), [(0, 1, 2)], np.array([hexc('ff7ac0')] * 2 + [hexc('ffe4f4')])))
    return jn(*P)
# name: (mesh, sway, translucency, roughness)
KINDS = dict(grassA=(strip(1, .032, .28), 1, .9, .5), grassB=(strip(1, .026, .5), 1, .9, .5), grassC=(strip(1, .04, .12, base='7cae34', tip='fff08c'), 1, .8, .6), clover0=(clover(1), .5, .8, .5), pebble0=(pebble(1, 1), 0, 0, .8), pebble1=(pebble(2, 1), 0, 0, .8), crumb=(pebble(3, 1), 0, 0, .95), tuft=(tuft(4), .06, .5, .9), seedling=(seedling(), .3, .8, .5), daisy=(daisy(), .5, .7, .6), clock=(clock(), .4, .9, .7), fern=(fernleaf(), .5, .9, .5), dock0=(dock(3), .45, .95, .4), dock1=(dock(8), .45, .95, .4), poppy=(poppy(), .5, .95, .5), bell=(bell(), .4, .8, .5), butter=(butter(), .5, .8, .4), puff=(puff(), .5, .8, .6))
def scatter(bvh, seed=5):
    """-> dict kind: list of (x, y, z, rz, tiltx, tilty, scale, tint rgb)"""
    g = np.random.default_rng(seed); out = {k: [] for k in KINDS}
    def free(x, y, r=0): 
        for dx, dy in ((0, 0), (r, 0), (-r, 0), (0, r), (0, -r)) if r else ((0, 0),):
            h = bvh.ray_cast(Vector((x + dx, y + dy, 60)), Vector((0, 0, -1)))
            if h[0] is not None and h[0].z > float(height(x + dx, y + dy)) + .06: return False
        return True
    def put(k, x, y, s, tint=(1, 1, 1), tl=12, sink=.0): out[k].append((x, y, float(height(x, y)) - sink * s, g.random() * 6.283, math.radians(g.normal(0, tl)), math.radians(g.normal(0, tl)), s, *tint))
    def tint(c, v=.12): return tuple(np.clip(np.array(c) * (1 + g.normal(0, v)) * (1 + g.normal(0, v * .4, 3)), .2, 1.5))
    n = 0
    while n < 1500: # lawn wall, thinning inwards
        r = 47 + 48 * g.random() ** 1.15; a = g.random() * 6.283; x, y = r * math.cos(a), r * math.sin(a)
        if abs(x) > 93 or abs(y) > 93 or fbm(A(x, y, 3.)[None], 2, .07)[0] < .40 + .16 * ss(66, 48, r) or not free(x, y): continue
        put('grassA' if g.random() < .5 else 'grassB', x, y, (9 + 21 * ss(46, 80, r)) * g.uniform(.6, 1.25), tint((1, 1, 1), .14)); n += 1
    for cx, cy, m, sp, h in ((-30, -34, 16, 2.6, 11), (39, 17, 14, 2.2, 13), (-44, 12, 14, 2.4, 12), (-6, 44, 16, 3, 12), (40, -22, 14, 2.4, 10), (14.5, 39, 10, 1.8, 11), (-28.5, 10.5, 9, 1.5, 7), (24, -38, 12, 2, 10), (-9, -36, 9, 1.6, 7), (34.5, 13.4, 9, 1.6, 8), (-16, 32.8, 8, 1.3, 7), (-41, -20, 12, 2.4, 11), (31.5, -7, 7, 1.2, 6)):
        for _ in range(m): x, y = cx + g.normal(0, sp), cy + g.normal(0, sp); free(x, y) and put('grassA' if g.random() < .6 else 'grassC', x, y, h * g.uniform(.55, 1.2), tint((1, 1, 1)), 15)
    for cx, cy, m, sp in ((-11, -20, 26, 3.4), (28, 13, 20, 3), (-25, 9.5, 15, 2.2), (32, -17, 20, 3), (-3, 24, 14, 2.6), (12, -40, 18, 3), (-38, -14, 16, 3), (-30, 36, 14, 3), (44, 2, 16, 3), (9.5, 16.5, 9, 1.6), (-14, -33.5, 12, 2.2), (23.5, -20, 7, 1.5)):
        for _ in range(m): x, y = cx + g.normal(0, sp), cy + g.normal(0, sp); free(x, y, .3) and put('clover0', x, y, g.uniform(1.9, 4.6), tint((1, 1, 1)), 9)
    PT = [(.72, .69, .86), (.98, .80, .66), (.62, .70, .90), (.96, .93, .98), (.94, .66, .58)]
    for k, m, lo, hi in (('pebble0', 420, .13, .75), ('pebble1', 420, .13, .7), ('crumb', 1300, .07, .26)):
        i = 0
        while i < m:
            r = 68 * g.random() ** .62; a = g.random() * 6.283; x, y = r * math.cos(a), r * math.sin(a); s = lo + (hi - lo) * g.random() ** 3.2
            if k != 'crumb' and (r < 9.5 and s > .2) or fbm(A(x, y, 8.)[None], 2, .12)[0] < g.uniform(.3, .55) or not free(x, y, s * .6): i += .2; continue
            put(k, x, y, s, tint(PT[g.integers(5)] if k != 'crumb' else (.74, .52, .40), .1), 25, .15); i += 1
    for _ in range(900):
        r = 66 * g.random() ** .6; a = g.random() * 6.283; x, y = r * math.cos(a), r * math.sin(a)
        if r > 8 and mossy(x, y) > .55 and free(x, y): put('tuft', x, y, g.uniform(.35, .85), tint((1, 1, 1), .15), 10)
    for _ in range(46): r = 58 * g.random() ** .6; a = g.random() * 6.283; x, y = r * math.cos(a), r * math.sin(a); r > 13 and free(x, y, .4) and put('seedling', x, y, g.uniform(.8, 2.3), tint((1, 1, 1)), 9)
    for x, y, s in ((-30.5, 27.5, .92), (38.5, 24, 1.1), (-46, -4, 1.2), (24, -33, .8), (-38, -40, 1.05), (4, 50, 1.2), (33, -43, 1.0)): put('daisy', x, y, s, (1, 1, 1), 6)
    for x, y, s in ((-20.5, -13.5, .78), (40.5, -17, 1.05), (-12, 42, 1.0), (52, 22, 1.4)): put('clock', x, y, s, (1, 1, 1), 5)
    for x, y, m in ((-52, 36, 6), (50, 32, 5), (55, -20, 6), (-56, -18, 6), (-36, -52, 5), (38, -50, 5), (-16, 56, 6), (24, 56, 5)):
        for q in range(m): put('fern', x, y, g.uniform(1.0, 1.7), tint((1, 1, 1)), 8); out['fern'][-1] = out['fern'][-1][:3] + (q * 6.283 / m + g.random() * .5,) + out['fern'][-1][4:]
    # the green roof: broad leaves, tall clover and flowers, kept off the paths and out of people's faces
    WHO = np.array([(-9.5, -14), (10, -22), (35.5, -1), (-20, 34), (25.3, 33), (-14, -38), (3.8, -11), (-16, 12), (-31, 24), (24, -25), (-31, 1.8), (31.5, -9), (17.3, -8.3), (-32.5, -10.5), (33.2, -14.2), (17.6, 29.6), (6.2, 28.6), (-4.2, 14.8), (-1, -22.8), (7.8, 19.4), (4.6, 10.4), (-11, 21.5), (-3, 40.7), (-9.4, 30), (3, 30), (-12, 20), (30, 0)])
    def away(x, y, d): return np.hypot(WHO[:, 0] - x, WHO[:, 1] - y).min() > d
    n = t = 0
    while n < 74 and t < 4000:
        t += 1; r = 19 + 40 * g.random() ** .8; a = g.random() * 6.283; x, y = r * math.cos(a), r * math.sin(a)
        if away(x, y, 5.5) and free(x, y, .9) and all(math.hypot(x - q[0], y - q[1]) > 4.6 for k in ('dock0', 'dock1') for q in out[k]): put('dock0' if n % 2 else 'dock1', x, y, (5.2 + 6.5 * ss(18, 50, r)) * g.uniform(.75, 1.25), tint((1, 1, 1), .12), 5); n += 1
    n = t = 0
    while n < 24 and t < 3000:
        t += 1; r = 17 + 32 * g.random(); a = g.random() * 6.283; cx, cy = r * math.cos(a), r * math.sin(a)
        if not (away(cx, cy, 6) and free(cx, cy, .6)): continue
        n += 1
        for _ in range(5): x, y = cx + g.normal(0, 1.5), cy + g.normal(0, 1.5); free(x, y, .3) and put('clover0', x, y, g.uniform(4.6, 9.0), tint((1, 1, 1), .10), 7)
    def sow(k, m, lo, hi, s0, s1, clump, sp, gap, tl=7):
        n = t = 0
        while n < m and t < 3000:
            t += 1; r = g.uniform(lo, hi); a = g.random() * 6.283; cx, cy = r * math.cos(a), r * math.sin(a)
            if not (away(cx, cy, gap) and free(cx, cy, .4)): continue
            n += 1
            for _ in range(clump): x, y = cx + g.normal(0, sp), cy + g.normal(0, sp); free(x, y, .2) and put(k, x, y, g.uniform(s0, s1), tint((1, 1, 1), .06), tl)
    sow('poppy', 9, 24, 52, .75, 1.25, 1, 0, 6); sow('bell', 8, 20, 48, .6, 1.05, 3, 1.5, 5.5); sow('butter', 20, 13, 46, 1.6, 4.2, 4, 1.3, 3.5); sow('puff', 14, 16, 46, 2.6, 5.4, 3, 1.4, 4); sow('daisy', 9, 20, 50, .45, .9, 1, 0, 6)
    return out
def mossy(x, y): p = np.stack([np.asarray(x, float), np.asarray(y, float), 0 * np.asarray(x, float)], -1).reshape(-1, 3); r = fbm(p + 31, 4, .06) * .8 + .2 * fbm(p, 2, .5); r = ss(.455, .56, r) * ss(8, 14, np.hypot(p[:, 0], p[:, 1])); return r if len(r) > 1 else r[0]
