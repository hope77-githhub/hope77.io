# The kit the building is put together from. Everything is made of flat rectangles, boxes with rounded edges and
# surfaces swept out by a function, kept as plain arrays. Every surface knows two places for each of its points:
# where it is in its material's picture (`uv`, which repeats) and where in the light's picture (`lm`, where every
# point of the building has a place of its own).
import numpy as np
A = lambda *v: np.array(v, float)
X, Y, Z = np.eye(3)
TILE = {'travertine': (2.4, 2.4), 'concrete': (3.6, 1.8), 'cast': (3.6, 1.8), 'oak': (1.2, 1.2), 'veneer': (1.2, 1.2), 'stone': (2.4, 2.4), 'plaster': (2, 2), 'carpet': (.64, .64), 'moss': (2, 2), 'gravel': (1, 1), 'bark': (.6, 1.2), 'beechbark': (1.1, 1.1), 'brick': (1.44, 1.44), 'paver': (1.44, 1.44), 'slates': (1.6, 1.6), 'lawn': (2.4, 2.4), 'plank': (1.2, 1.2), 'beam': (1.2, 1.2)}
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)

class Kit:
    def __init__(self):
        self.parts = []      # dicts: zone, mat, P (n,3), N, UV, T (m,3), isl (w, h, density), L (n,2) in metres
        self.zone = 'hall'; self.dens = 1.0; self.move = None
    def add(self, mat, P, N, UV, T, size, L):
        P, N = np.asarray(P, float), unit(np.asarray(N, float))
        if self.move is not None:
            M, t = self.move; P = P @ M.T + t; N = unit(N @ M.T)
            if np.linalg.det(M) < 0: T = np.asarray(T)[:, ::-1]
        self.parts.append(dict(zone=self.zone, mat=mat, P=P, N=N, UV=np.asarray(UV, float), T=np.asarray(T, int), size=tuple(size), L=np.asarray(L, float), dens=self.dens))
    def at(self, t=(0, 0, 0), turn=0, scale=1, tilt=None):
        """Everything until the next call stands at t, turned about the upright axis (degrees)."""
        a = np.radians(turn); M = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]]) * scale
        if tilt is not None:
            ax, deg = tilt; b = np.radians(deg); c, s = np.cos(b), np.sin(b); i, j = [(1, 2), (2, 0), (0, 1)]['xyz'.index(ax)]
            R = np.eye(3); R[i, i] = c; R[i, j] = -s; R[j, i] = s; R[j, j] = c; M = M @ R
        self.move = (M, np.array(t, float)); return self
    def home(self): self.move = None; return self

    def plane(self, mat, o, u, v, w, h, holes=(), off=(0, 0), turn=False, cut=None):
        """A rectangle from corner o along u and v (unit vectors), facing u x v, with holes (u0, v0, u1, v1) in it."""
        o, u, v = np.array(o, float), np.array(u, float), np.array(v, float); n = np.cross(u, v)
        us = sorted({0, w, *[min(max(q, 0), w) for k in holes for q in (k[0], k[2])]}); vs = sorted({0, h, *[min(max(q, 0), h) for k in holes for q in (k[1], k[3])]})
        P, L, T = [], [], []
        for a, b in zip(us, us[1:]):
            for c, d in zip(vs, vs[1:]):
                mu, mv = (a + b) / 2, (c + d) / 2
                if any(k[0] < mu < k[2] and k[1] < mv < k[3] for k in holes): continue
                i = len(P)
                for p, q in ((a, c), (b, c), (b, d), (a, d)): P.append(o + u * p + v * q); L.append((p, q))
                T += [(i, i + 1, i + 2), (i, i + 2, i + 3)]
        if not P: return
        P = np.array(P); W = P if self.move is None else P
        self.add(mat, P, np.tile(n, (len(P), 1)), self.tile(mat, W, u, v, off, turn), T, (w, h), L)
    def tile(self, mat, P, u, v, off=(0, 0), turn=False):
        tw, th = TILE.get(mat.split('.')[0], (1, 1)); a, b = P @ np.abs(u) + off[0], P @ np.abs(v) + off[1]
        if turn: a, b = b, a
        return np.stack([a / tw, b / th], -1)

    def box(self, mat, a, b, r=0.0, faces='xXyYzZ', turn=False, off=(0, 0)):
        """From corner a to corner b; r rounds its edges. `faces` are those that can be seen: x is the one that looks to -x."""
        a, b = np.minimum(a, b).astype(float), np.maximum(a, b).astype(float); s = b - a
        for f in faces:
            k = 'xyz'.index(f.lower()); pos = f.isupper()
            # u and v so that u x v looks outward, with v upright on the walls
            u, v = {('x', 1): (Y, Z), ('x', 0): (-Y, Z), ('y', 1): (-X, Z), ('y', 0): (X, Z), ('z', 1): (X, Y), ('z', 0): (-X, Y)}[(f.lower(), int(pos))]
            o = a.copy(); o[k] = b[k] if pos else a[k]
            for e in (u, v):
                i = int(np.argmax(np.abs(e)))
                if e[i] < 0: o[i] = b[i]
            w, h = s @ np.abs(u), s @ np.abs(v)
            if not r: self.plane(mat, o, u, v, w, h, turn=turn, off=off); continue
            n = np.cross(u, v); q = min(r, w / 2 - 1e-4, h / 2 - 1e-4, s[k] / 2 - 1e-4); m = q * (1 - np.sqrt(.5))
            P, N, L = [], [], []
            for vi, vv in enumerate((m, q, h - q, h - m)):
                for ui, uu in enumerate((m, q, w - q, w - m)):
                    eu, ev = (-1 if ui == 0 else 1 if ui == 3 else 0), (-1 if vi == 0 else 1 if vi == 3 else 0)
                    P.append(o + u * uu + v * vv - n * (m if (eu or ev) else 0) - (n * q * .13 if eu and ev else 0)); N.append(n + u * eu + v * ev); L.append((uu, vv))
            T = [t for j in range(3) for i in range(3) for t in ((j * 4 + i, j * 4 + i + 1, j * 4 + i + 5), (j * 4 + i, j * 4 + i + 5, j * 4 + i + 4))]
            P = np.array(P); self.add(mat, P, N, self.tile(mat, P, u, v, off, turn), T, (w, h), L)

    def surf(self, mat, f, nu, nv, size=None, uvs=None, away=None, to=None):
        """f(u, v) -> points, for u and v from 0 to 1, as a net of nu by nv pieces with soft shading. It shows its face away from one point, or to one."""
        u, v = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1)); P = np.asarray(f(u, v)); P = np.stack(P, -1) if isinstance(f(u, v), (tuple, list)) else P
        e = 1e-4; q = lambda a, b: np.stack(f(a, b), -1)
        N = np.cross(q(u + e, v) - q(u - e, v), q(u, v + e) - q(u, v - e)); bad = np.linalg.norm(N, axis=-1) < 1e-14
        if bad.any():
            vv = np.clip(v, .002, .998); M = np.cross(q(u + e, vv) - q(u - e, vv), q(u, vv + e) - q(u, vv - e)); N[bad] = M[bad]
        q0 = np.array(away if away is not None else to if to is not None else (0, 0, 0), float); turn = (away is not None or to is not None) and ((N * (P - q0)).sum() < 0) == (to is None)
        if turn: N = -N
        if size is None:
            d = lambda a: np.linalg.norm(np.diff(P, axis=a), axis=-1).sum(axis=a).max(); size = (d(1), d(0))
        i = np.arange((nu + 1) * (nv + 1)).reshape(nv + 1, nu + 1); a, b, c, d = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel()
        T = np.concatenate([np.stack([a, b, c], -1), np.stack([a, c, d], -1)]); T = T[:, ::-1] if turn else T
        L = np.stack([u * size[0], v * size[1]], -1).reshape(-1, 2); tw, th = TILE.get(mat.split('.')[0], (1, 1))
        UV = L / [tw, th] if uvs is None else np.stack([u * uvs[0], v * uvs[1]], -1).reshape(-1, 2)
        self.add(mat, P.reshape(-1, 3), N.reshape(-1, 3), UV, T, size, L)
    def lathe(self, mat, prof, seg=32, axis='z', c=(0, 0, 0), uvs=None):
        """A profile [(radius, height), ...] turned round an axis. Going up the profile the outside is on the right."""
        prof = np.array(prof, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(prof, axis=0), axis=1))]; c = np.array(c, float)
        # a doubled ring at every sharp corner keeps flat ends flat
        rows = []
        for i in range(len(prof) - 1):
            t = prof[i + 1] - prof[i]; n = np.array([t[1], -t[0]]) / max(np.hypot(*t), 1e-9); rows += [(prof[i], n, d[i]), (prof[i + 1], n, d[i + 1])]
        out = []
        for i, (p, n, s) in enumerate(rows):
            j = i - 1 if i % 2 == 0 else i + 1
            if 0 <= j < len(rows) and rows[j][1] @ n > .6: n = n + rows[j][1]
            out.append((p, n / max(np.hypot(*n), 1e-9), s))
        a = np.linspace(0, 2 * np.pi, seg + 1); P, N, L = [], [], []; R = max(prof[:, 0].max(), 1e-3)
        for p, n, s in out:
            for k, t in enumerate(a):
                P.append((p[0] * np.cos(t), p[0] * np.sin(t), p[1])); N.append((n[0] * np.cos(t), n[0] * np.sin(t), n[1])); L.append((k / seg * 2 * np.pi * R, s))
        T = []; m = seg + 1
        for i in range(0, len(out), 2):
            for k in range(seg):
                q = i * m + k; T += [(q, q + 1, q + m + 1), (q, q + m + 1, q + m)]
        P, N, L = np.array(P), np.array(N), np.array(L); perm = {'z': (0, 1, 2), 'x': (2, 0, 1), 'y': (1, 2, 0)}[axis]; P, N = P[:, perm], N[:, perm]
        tw, th = TILE.get(mat.split('.')[0], (1, 1))
        self.add(mat, P + c, N, L / [tw, th] if uvs is None else L / [2 * np.pi * R, d[-1]] * uvs, T, (2 * np.pi * R, d[-1]), L)
    def cyl(self, mat, c, r, h, seg=24, axis='z', bevel=0.0, r2=None):
        r2 = r if r2 is None else r2; e = min(bevel, r * .9, h / 2.01)
        p = [(0, 0), (r - e, 0), (r, e), (r2, h - e), (r2 - e, h), (0, h)] if e else [(0, 0), (r, 0), (r2, h), (0, h)]
        self.lathe(mat, p, seg, axis, c)
    def ball(self, mat, c, r, seg=24, squash=1.0, uvs=None):
        c = np.array(c, float)
        self.surf(mat, lambda u, v: (c[0] + r * np.cos(2 * np.pi * u) * np.sin(np.pi * v), c[1] + r * np.sin(2 * np.pi * u) * np.sin(np.pi * v), c[2] - r * squash * np.cos(np.pi * v)), seg, seg // 2, size=(2 * np.pi * r * .8, np.pi * r), uvs=uvs)
    def tube(self, mat, path, r, seg=8, closed=False, n=None):
        """A round bar along a list of points, bent softly."""
        p = np.array(path, float); r = np.broadcast_to(r, len(p)).astype(float)
        if n and len(p) > 2:
            # Catmull-Rom through the points
            q = np.vstack([p[-1] if closed else 2 * p[0] - p[1], p, p[0] if closed else 2 * p[-1] - p[-2], p[1 % len(p)] if closed else p[-1]])
            k = len(p) if closed else len(p) - 1; out, rr = [], []
            for i in range(k):
                for t in np.linspace(0, 1, n, endpoint=False):
                    a, b, c, d = q[i:i + 4]; out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)); rr.append(r[i] * (1 - t) + r[(i + 1) % len(r)] * t)
            if not closed: out.append(p[-1]); rr.append(r[-1])
            p, r = np.array(out), np.array(rr)
        if closed: p, r = np.vstack([p, p[:1]]), np.r_[r, r[:1]]
        t = np.gradient(p, axis=0)
        if closed: t[0] = t[-1] = p[1] - p[-2]
        t = unit(t); a = unit(np.cross(t[0], Z if abs(t[0][2]) < .9 else X)); P, N, L = [], [], []; s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; R = r.max()
        for i in range(len(p)):
            a = unit(a - t[i] * (a @ t[i])); b = np.cross(t[i], a)
            for k in range(seg + 1):
                w = 2 * np.pi * k / seg; d = a * np.cos(w) + b * np.sin(w); P.append(p[i] + d * r[i]); N.append(d); L.append((k / seg * 2 * np.pi * R, s[i]))
        m = seg + 1; T = [x for i in range(len(p) - 1) for k in range(seg) for x in ((i * m + k, i * m + k + 1, (i + 1) * m + k + 1), (i * m + k, (i + 1) * m + k + 1, (i + 1) * m + k))]
        L = np.array(L); tw, th = TILE.get(mat.split('.')[0], (1, 1)); self.add(mat, P, N, L / [tw, th], T, (2 * np.pi * R, max(s[-1], 1e-3)), L)

def pack(parts, size, pad=2, fill=None, least=0):
    """Gives every surface its place in the light's picture of size x size, at least so many pixels wide: one thinner than a pixel
    gets no light of its own, and wears that of its neighbour in the picture. Returns pixels per metre."""
    wide = lambda p, k: [max(least, q * k * p['dens']) for q in p['size'][:2]]
    def attempt(k):
        """Skyline packing with k pixels to the metre."""
        rect = []
        for i, p in enumerate(parts):
            w, h = wide(p, k); rect.append((max(2, int(np.ceil(w)) + 1), max(2, int(np.ceil(h)) + 1), i))
        out = {}; sky = [(0, 0, size)]
        for w, h, i in sorted(rect, key=lambda r: (-min(r[1], r[0]), -max(r[0], r[1]))):
            turn = h > w; W, H = (h, w) if turn else (w, h); W += 2 * pad; H += 2 * pad
            if W > size: turn = not turn; W, H = H, W
            best = None
            for j, (x, y, l) in enumerate(sky):
                if x + W > size: break
                top, k2, left = y, j, W
                while left > 0: top = max(top, sky[k2][1]); left -= sky[k2][2] - (max(0, x - sky[k2][0])); k2 += 1
                if top + H <= size and (best is None or (top + H, x) < best[:2]): best = (top + H, x, top)
            if best is None: return None
            foot, x, top = best; out[i] = (x + pad, top + pad, turn); new = []
            for sx, sy, l in sky:
                e = sx + l
                if e <= x or sx >= x + W: new.append((sx, sy, l)); continue
                if sx < x: new.append((sx, sy, x - sx))
                if e > x + W: new.append((x + W, sy, e - x - W))
            new.append((x, foot, W)); new.sort(); sky = []
            for s in new:
                if sky and sky[-1][1] == s[1]: sky[-1] = (sky[-1][0], s[1], sky[-1][2] + s[2])
                else: sky.append(s)
        return out
    area = sum(p['size'][0] * p['size'][1] * p['dens'] ** 2 for p in parts); hi = size / np.sqrt(area); lo = hi * .3; best = None
    for _ in range(11):
        k = (lo + hi) / 2; got = attempt(k)
        if got: best, lo = (k, got), k
        else: hi = k
    k, got = best
    for i, p in enumerate(parts):
        x, y, turn = got[i]; l = p['L'] / np.maximum(p['size'][:2], 1e-9) * wide(p, k) + .5
        if turn: l = l[:, ::-1]
        p['lm'] = (l + [x, y]) / size
    return k
