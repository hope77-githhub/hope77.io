# The park: lawns with old trees, a small lake beside the left galleries, a terrace, the shore and the sea; and on the grass sculptures
# of our own, in bronze, granite and steel. Leaves are small cards with a picture of a twig on them. Their normals point
# away from the middle of the crown, which lights the whole crown softly, and each card knows how deep inside it hangs.
import math
import numpy as np
from kit import X, Y, Z, unit
import museum
from museum import LAWN, LAKE, SEA, STEP, SIDE, P, WALL, VX, VY

def card(k, mat, c, n, up, w, h, ao, sway, normal=None):
    n, up = unit(np.array(n, float)), np.array(up, float); r = unit(np.cross(up, n)); up = np.cross(n, r); c = np.array(c, float)
    p = [c - r * w / 2, c + r * w / 2, c + r * w / 2 + up * h, c - r * w / 2 + up * h]; N = [normal if normal is not None else n] * 4
    k.add(mat, p, N, [(0, 1), (1, 1), (1, 0), (0, 0)], [(0, 1, 2), (0, 2, 3)], (w, h), [(ao, 0), (ao, 0), (ao, sway), (ao, sway)])
def crown(k, r, ends, mid, half, cards, size, mat, flat=.4, loose=(.3, .3, .2)):
    """Leaves on the ends of the branches."""
    for _ in range(cards):
        p = ends[r.integers(len(ends))] + r.normal(0, 1, 3) * loose; out = unit((p - mid) / half); n = unit(Z * flat * 2 + r.normal(0, .55, 3) + out * .35); u = unit(np.array([r.normal(), r.normal(), -.2])); s = size * r.uniform(.7, 1.2)
        ao = float(np.clip(.28 + .55 * np.linalg.norm((p - mid) / half) + .25 * (p[2] - mid[2]) / (2 * half[2]), .2, 1)); card(k, mat, p - u * s / 2, n, u, s, s, ao, 1.0, unit(out + Z * .7))

def clumps(k, r, ends, mid, many, radius, cards, size, mat, squash=.72, seedless=None):
    """Leaves as an old tree has them: in round masses, lit from above and dark below and within. Any first part of them is a whole, thinner crown."""
    e = np.array(ends); c = [e[np.argmax(e[:, 2])]]
    while len(c) < many: d = np.min([np.linalg.norm((e - q) * [1, 1, 1.3], axis=1) for q in c], axis=0); c.append(e[np.argmax(d * r.uniform(.8, 1, len(e)))])      # the ends that lie farthest from one another
    c = np.array(c); rad = radius * r.uniform(.62, 1.22, many); far = np.linalg.norm(c - mid, axis=1).max()
    for i in range(cards):
        j = i % many; a, h = r.random() * 6.283, r.uniform(-.55, 1); w = math.sqrt(1 - h * h); d = np.array([w * math.cos(a), w * math.sin(a), h]); p = c[j] + d * [1, 1, squash] * rad[j] * r.uniform(.72, 1.02); out = unit((p - mid) * [1, 1, 1.2]); n = unit(d + r.normal(0, .42, 3)); u = unit(np.cross(n, r.normal(0, 1, 3))); s = size * r.uniform(.75, 1.2)
        ao = float(np.clip(.34 + .34 * (h * .5 + .5) + .42 * (np.linalg.norm(p - mid) / (far + radius)) ** 1.5 + .12 * out[2], .18, 1)); card(k, mat, p - u * s / 2, n, u, s, s, ao, .8, unit(d * .75 + out * .55 + Z * .25))
def tree(k, height=3.4, spread=2.2, mat='leaf.maple', bark='bark', seed=1, cards=900, size=.40, flat=.55, stems=1, trunk=.075, thin=.006, at=(0, 0, 0), mass=None):
    """A trunk that forks again and again, each fork thinner; the last ones carry the leaves. `flat` lays the leaves in tiers."""
    r = np.random.default_rng(seed); at = np.array(at, float); ends = []
    def grow(p, d, l, q, level):
        n = 5; pts = [p]; dd = d
        for _ in range(n): dd = unit(dd + r.normal(0, .16, 3) + Z * (.05 if level < 2 else -.015)); pts.append(pts[-1] + dd * l / n)
        if q > thin: k.tube(bark, pts, np.linspace(q, q * .68, n + 1), (8, 6, 4, 3)[level])
        if level >= 3: ends.extend(pts[2:]); return
        m = (3, 3, 4)[level]; turn = r.random() * 6.28
        for i in range(m):
            a = turn + i * 2.4 + r.normal(0, .3); side = np.array([np.cos(a), np.sin(a), 0]); e = unit(dd * (.55 - .1 * level) + side * (.72 + .12 * level) + Z * (.24 - .07 * level)); s = r.integers(3, n + 1); grow(pts[s] if i else pts[-1], e, l * r.uniform(.60, .80), q * .60, level + 1)
    for s in range(stems): a = s * 2.2 + seed; lean = np.array([np.cos(a), np.sin(a), 0]) * (.34 if stems > 1 else .12); grow(at, unit(Z + lean), height * .40, trunk * (1 if stems == 1 else .8), 0)
    e = np.array(ends); mid = np.array([at[0], at[1], at[2] + height * .55])
    if mass: clumps(k, r, e, mid - Z * height * .06, mass[0], mass[1], cards, size, mat); return
    crown(k, r, e, mid, np.array([spread, spread, height * .5]), cards, size, mat, flat, np.array([.17, .17, .07]) * height / 3.4)
def beech(k):
    """An old beech whose nine trunks rise from one foot."""
    r = np.random.default_rng(8); ends = []
    for i in range(9):
        a = i * 2.399 + .4; out = np.array([np.cos(a), np.sin(a), 0]); far = .25 + .22 * math.sqrt(i); p = out * far; d = unit(Z + out * (.10 + .15 * math.sqrt(i))); pts = [p - Z * .15]; h = r.uniform(7.0, 9.4)
        for j in range(7): d = unit(d + r.normal(0, .05, 3) + out * .025); pts.append(pts[-1] + d * h / 7)
        q = r.uniform(.15, .24); k.tube('beechbark', pts, np.linspace(q * 1.15, q * .34, 8), 7)
        for j in range(3, 8):
            for _ in range(2):
                b = r.random() * 6.28; e = unit(np.array([np.cos(b), np.sin(b), .35]) + out * .7); l = r.uniform(2.2, 3.9) * (1.15 - .07 * j); c = [pts[j], pts[j] + e * l * .5 + Z * .15, pts[j] + e * l]; k.tube('beechbark', c, [q * .30, q * .2, q * .07], 4); ends += [c[1], c[2], pts[j] + e * l * .75, c[2] - Z * .3]
    clumps(k, r, ends, np.array([0, 0, 6.8]), 34, 2.1, 1850, 1.12, 'leaf.beech')
def willow(k):
    """A weeping willow: long curtains of leaves that hang almost to the water."""
    r = np.random.default_rng(15); k.tube('bark', [(0, 0, -.2), (.1, .05, 1.4), (.25, .1, 2.7)], [.42, .32, .26], 9); tops = []
    for i in range(7):
        a = i * 2.4 + .3; o = np.array([np.cos(a), np.sin(a), 0]); c = [np.array([.25, .1, 2.6]), np.array([.25, .1, 4.3]) + o * .9, np.array([.25, .1, 5.6 + r.uniform(-.4, .5)]) + o * 2.3, np.array([.25, .1, 5.2]) + o * 3.5]; k.tube('bark', c, [.2, .15, .1, .05], 5); tops += [(c[1] + c[2]) / 2, c[2], (c[2] + c[3]) / 2, c[3]]
    for _ in range(360):
        p = tops[r.integers(len(tops))] + r.normal(0, 1, 3) * [.75, .75, .35]; o = unit(np.array([p[0], p[1], 0.])); n = 5; l = min(p[2] - .25, r.uniform(2.6, 5.0)) / n; w = r.uniform(.6, .95); t = unit(np.cross(o, Z) + o * r.normal(0, .5))
        for j in range(n): q = p + o * (.34 * math.sqrt(j)) - Z * (l * (j + 1)); card(k, 'leaf.willow', q, np.cross(t, Z), Z, w, l * 1.12, float(np.clip(.45 + .12 * j, .3, 1)), .3 + .17 * j, unit(o + Z * .5))
def bush(k):
    """A rhododendron, round and dense."""
    r = np.random.default_rng(3)
    for i in range(150): a, b = r.random() * 6.28, math.acos(r.uniform(-.1, 1)); d = np.array([np.cos(a) * np.sin(b), np.sin(a) * np.sin(b), np.cos(b)]); q = d * [1.05, 1.0, 1.05] * r.uniform(.82, 1.0); u = unit(np.array([r.normal(), r.normal(), .3])); card(k, 'leaf.green', q - u * .2, d + r.normal(0, .35, 3), u, .46, .46, float(np.clip(.35 + .6 * max(d[2], 0) + .1, .3, 1)), .5, unit(d + Z * .4))
def grass(k, at, h=.7, n=7, mat='grass', seed=0):
    r = np.random.default_rng(seed); at = np.array(at, float)
    for i in range(n): a = r.random() * 6.28; d = np.array([np.cos(a), np.sin(a), 0]); card(k, mat, at + d * r.uniform(0, .10), d + Z * .1, Z + d * r.uniform(.0, .35), h * 1.1, h * r.uniform(.75, 1.1), .75, 1.0, unit(Z + d * .3))
def rock(k, c, r, squash=.6, seed=0, mat='rock', fine=14):
    q = np.random.default_rng(seed); w = q.normal(size=(6, 3)) * 1.5; ph = q.random(6) * 6; am = q.uniform(.05, .12, 6); c = np.array(c, float); st = q.uniform(.8, 1.3, 2)
    def f(u, v):
        t, p = 2 * np.pi * u, np.pi * v; d = np.stack([np.cos(t) * np.sin(p), np.sin(t) * np.sin(p), -np.cos(p)], -1); m = 1 + sum(a * np.sin(d @ x + y) for a, x, y in zip(am, w * 1.4, ph)) + .035 * np.sin(d @ w[0] * 4 + 1); return (c[0] + r * st[0] * m * d[..., 0], c[1] + r * st[1] * m * d[..., 1], c[2] + r * squash * m * d[..., 2])
    k.surf(mat, f, fine, round(fine * .58), away=c)

# ------------------------------------------------------------------ the sculptures: our own
def plinth(k, w, d, h, mat='granite'): k.box(mat, (-w / 2, -d / 2, LAWN - .15), (w / 2, d / 2, h), r=.012, faces='xXyYZ')
def cairn(k):
    """Seven worn bronze stones, one on the other, each a little out of line."""
    plinth(k, 1.3, 1.3, .34); z = .34; r = np.random.default_rng(4)
    for i, (w, h) in enumerate(((.62, .36), (.50, .30), (.58, .26), (.38, .40), (.47, .22), (.30, .30), (.20, .20))):
        x, y = .11 * math.cos(i * 2.1) * (i > 0), .11 * math.sin(i * 2.1) * (i > 0); k.surf('patina', lambda u, v, w=w, h=h, x=x, y=y, z=z, i=i: (x + w * np.cos(2 * np.pi * u) * np.abs(np.sin(np.pi * v)) ** .8 * (1 + .06 * np.cos(4 * np.pi * u + i)), y + w * np.sin(2 * np.pi * u) * np.abs(np.sin(np.pi * v)) ** .8 * (1 - .05 * np.cos(4 * np.pi * u + i)), z + h / 2 - h / 2 * np.cos(np.pi * v)), 36, 18, away=(x, y, z + h / 2)); z += h * .96
def knot(k):
    """A band of bronze that goes twice round and three times through itself."""
    plinth(k, 1.2, 1.2, .55); n = 132
    def at(t): q = 2 * np.pi * t; r = .62 + .27 * np.cos(3 * q); return np.stack([r * np.cos(2 * q), .30 * np.sin(3 * q) * 1.1, 1.55 + r * np.sin(2 * q)], -1)
    t = np.linspace(0, 1, n + 1); p = at(t); d = unit(at(t + 1e-4) - at(t - 1e-4)); c = np.array([0, 0, 1.55]); a = p - c; a = unit(a - d * (a * d).sum(-1, keepdims=True)); b = np.cross(d, a); m = 18; w = 2 * np.pi * np.linspace(0, 1, m + 1)
    o = np.cos(w)[None, :, None] * a[:, None] * .085 + np.sin(w)[None, :, None] * b[:, None] * .21; q = p[:, None] + o; N = np.cos(w)[None, :, None] * a[:, None] / .085 + np.sin(w)[None, :, None] * b[:, None] / .21; i = np.arange((n + 1) * (m + 1)).reshape(n + 1, m + 1); A, B, C, D = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel(); T = np.concatenate([np.stack([A, B, C], -1), np.stack([A, C, D], -1)])
    L = np.stack(np.meshgrid(w, t * 9), -1).reshape(-1, 2); k.add('bronze.pale', q.reshape(-1, 3), N.reshape(-1, 3), L, T, (1, 9), L)
def trio(k):
    """Three leaning slabs of split granite."""
    for (x, y), w, d, h, turn, cut in (((-.75, .1), .78, .34, 2.9, 12, .5), ((.25, -.15), .66, .30, 2.2, -18, -.4), ((1.15, .2), .58, .30, 1.55, 30, .35)):
        a = math.radians(turn); M = np.array([[math.cos(a), -math.sin(a)], [math.sin(a), math.cos(a)]]); foot = [M @ (sx * w / 2, sy * d / 2) + (x, y) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; top = [M @ (sx * w * .40, sy * d / 2 * .9) + (x + .05, y) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; hs = [h - cut / 2, h + cut / 2, h + cut / 2, h - cut / 2]
        for i in range(4): j = (i + 1) % 4; q = np.array([(*foot[i], LAWN - .1), (*foot[j], LAWN - .1), (*top[j], hs[j]), (*top[i], hs[i])]); n = np.cross(q[1] - q[0], q[3] - q[0]); l = (w if i % 2 == 0 else d); k.add('granite.split', q, [n] * 4, [(0, 0), (l, 0), (l, h), (0, h)], [(0, 1, 2), (0, 2, 3)], (l, h), [(0, 0), (l, 0), (l, h), (0, h)])
        q = np.array([(*top[i], hs[i]) for i in range(4)]); n = np.cross(q[1] - q[0], q[3] - q[0]); k.add('granite', q, [n] * 4, [(0, 0), (w, 0), (w, d), (0, d)], [(0, 1, 2), (0, 2, 3)], (w, d), [(0, 0), (w, 0), (w, d), (0, d)])
def ring(k):
    """A great ring of steel, sunk a little into the lawn: one sees the water through it."""
    R0, n = 1.75, 72; gap = .035
    def f(u, v, w, t):
        a = 2 * np.pi * (gap / 2 + (1 - gap) * u) + 1.1; s = .13 + .11 * np.sin(np.pi * u) ** 2; c, q = np.cos(2 * np.pi * v), np.sin(2 * np.pi * v); e = np.sign(c) * np.abs(c) ** .35 * s, np.sign(q) * np.abs(q) ** .35 * .17; r = R0 + e[0]; return (r * np.cos(a), e[1], 1.42 + r * np.sin(a))
    k.surf('steel.rust', lambda u, v: f(u, v, 0, 0), n, 16, away=None, size=(11, 1.4))
def blades(k):
    """Before the sea: thirty blades of rusted steel. Their heights are the speed of a racing car over one lap, from corner to corner."""
    n = 30; t = np.linspace(0, 1, n); v = .35 + .65 * np.clip(np.abs(np.sin(t * 9.1 + .5)) ** .55 * (.72 + .28 * np.sin(t * 4.3 + 1)), .1, 1); k.box('granite', (-5.0, -.55, LAWN - .15), (5.0, .55, .10), r=.012, faces='xXyYZ')
    for i in range(n):
        x = -4.6 + 9.2 * i / (n - 1); a = math.radians(-38 + 76 * i / (n - 1)); h = 1.1 + 3.1 * v[i]; w = .17; u = np.array([math.sin(a), math.cos(a), 0]) * w; s = np.array([math.cos(a), -math.sin(a), 0]) * .012; lean = np.array([.0, .0, 0]); c = np.array([x, 0, .10])
        for o, q in ((s, 1), (-s, -1)): p = np.array([c - u + o, c + u + o, c + u * .55 + o + Z * h + lean, c - u * .55 + o + Z * h * .93 + lean]); k.add('steel.rust', p, [s * q] * 4, [(0, 0), (.34, 0), (.34, h), (0, h)], [(0, 1, 2), (0, 2, 3)] if np.cross(p[1] - p[0], p[3] - p[0]) @ (s * q) > 0 else [(0, 2, 1), (0, 3, 2)], (.34, h), [(0, 0), (.34, 0), (.34, h), (0, h)])
def seed(k):
    """A seed of white stone with a groove that winds round it."""
    plinth(k, .9, .9, .62); k.surf('marble', lambda u, v: tuple(np.stack([np.cos(2 * np.pi * u) * np.abs(np.sin(np.pi * v)) ** .9 * (.44 - .10 * np.exp(-(((u * 1.0 + v * 1.3) % 1 - .5) / .09) ** 2) * np.sin(np.pi * v)), np.sin(2 * np.pi * u) * np.abs(np.sin(np.pi * v)) ** .9 * (.44 - .10 * np.exp(-(((u * 1.0 + v * 1.3) % 1 - .5) / .09) ** 2) * np.sin(np.pi * v)), .62 + .72 - .72 * np.cos(np.pi * v)], 0)), 64, 40, away=(0, 0, 1.3))

def chairs(k):
    """A table with its chairs, looking at the water."""
    k.cyl('steel.dark', (0, 0, 0), .22, .015, 20); k.cyl('steel.dark', (0, 0, .015), .025, .70, 10); k.cyl('white', (0, 0, .71), .38, .025, 28, bevel=.008)
    for a in (35, 155, 265):
        b = math.radians(a); o = np.array([math.cos(b), math.sin(b), 0]) * .72; u, s = -unit(o), np.array([-math.sin(b), math.cos(b), 0])
        k.surf('veneer', lambda p, q: tuple(o[i] + u[i] * .2 * (1 - 2 * q) * -1 + s[i] * .2 * (2 * p - 1) + (Z[i] * (.45 + .012 * np.cos(2 * np.pi * p))) for i in range(3)), 4, 1, to=o + Z * 3); k.surf('veneer', lambda p, q: tuple(o[i] - u[i] * (.21 + .07 * q) + s[i] * .2 * (2 * p - 1) + Z[i] * (.62 + .2 * q) for i in range(3)), 4, 1, to=o + u * 3 + Z * .7); k.surf('veneer', lambda p, q: tuple(o[i] - u[i] * (.215 + .07 * q) + s[i] * .2 * (2 * p - 1) + Z[i] * (.62 + .2 * q) for i in range(3)), 4, 1, away=o + u * 3 + Z * .7)
        for e, f in ((-1, -1), (1, -1), (1, 1), (-1, 1)): c = o + s * .18 * e + u * .17 * f; k.tube('steel.dark', [c, c + Z * .44 if f > 0 else c - u * .1 + Z * .82], .009, 5)

def jetty(k, x, y, l, w=1.8, z=SEA + .85):
    """A bathing jetty of boards on posts."""
    n = round(l / .16)
    for i in range(n): k.box('boards', (x - w / 2, y + l * i / n + .008, z - .04), (x + w / 2, y + l * (i + 1) / n - .008, z), faces='xXyYZ')
    for s in (-1, 1):
        k.box('boards', (x + s * (w / 2 - .12) - .05, y, z - .2), (x + s * (w / 2 - .12) + .05, y + l, z - .04), faces='xXyYz')
        for i in range(8): q = y + .6 + (l - 1.2) * i / 7; k.cyl('boards', (x + s * (w / 2 + .05), q, z - 2.4), .09, 2.4 + (.95 if i in (0, 7, 3) else .12), 9)
def sail(k, x, y, s):
    """A small boat far out."""
    k.at((x, y, SEA), 25, s); k.surf('white', lambda u, v: (-2.6 * (1 - v) * u - .1, .25 * np.sin(np.pi * u) * (1 - v), 1.0 + 7.5 * v), 6, 8, away=(0, 9, 3)); k.surf('white', lambda u, v: (-2.6 * (1 - v) * u - .1, .25 * np.sin(np.pi * u) * (1 - v), 1.0 + 7.5 * v), 6, 8, to=(0, 9, 3)); k.surf('white', lambda u, v: (-2.9 + 5.8 * u, .8 * np.sin(np.pi * np.clip(u, 0, 1)) ** .6 * (2 * v - 1), .2 + .6 * np.abs(2 * v - 1)), 12, 6, away=(0, 0, 3)); k.home()
def climb(k, wall, n, seed, mat='leaf.creeper', size=.42):
    """A creeper on a wall: wall(u, v) gives the place and which way the wall looks; it thins out at its edges."""
    r = np.random.default_rng(seed)
    for _ in range(n):
        u, v = r.random(), r.random() ** 1.25; p, d, keep = wall(u, v)
        if r.random() > keep: continue
        d = np.array(d, float); c = np.array(p, float) + d * r.uniform(.03, .16); m = unit(d + r.normal(0, .28, 3) + Z * .25); up = unit(np.cross(m, r.normal(0, 1, 3))); s = size * r.uniform(.7, 1.15); card(k, mat, c - up * s / 2, m, up, s, s, r.uniform(.6, 1), .25, unit(d + Z * .35))
# The kinds of thing that stand about, each drawn once round its foot
KINDS = {
    'maple': lambda k: tree(k, 4.6, 2.9, 'leaf.maple', seed=5, cards=920, size=.56, stems=2, trunk=.09),
    'oak1': lambda k: tree(k, 10.5, 4.6, 'leaf.green', seed=30, cards=1060, size=1.15, trunk=.22, thin=.03, mass=(20, 1.9)),
    'oak2': lambda k: tree(k, 12.0, 4.9, 'leaf.oak', seed=34, cards=1120, size=1.2, trunk=.24, thin=.03, mass=(22, 2.0)),
    'beech': beech, 'willow': willow, 'bush': bush, 'chairs': chairs, 'cairn': cairn, 'knot': knot, 'trio': trio, 'ring': ring, 'blades': blades, 'seed': seed,
}
PLANTS = ('maple', 'oak1', 'oak2', 'beech', 'willow', 'bush')
# ------------------------------------------------------------------ where they stand
LAKE_AT = (-44.6, 46.4, 14.8, 12.8)        # its middle, and half the width and depth of the lawn that is cut round it
def shore(a):
    """How far the lake's edge is from its middle, in the direction a."""
    return 1 + .10 * np.sin(2 * a + .6) + .07 * np.sin(3 * a + 2.1) + .04 * np.sin(5 * a + 1)
def chance(i):
    """A number between 0 and 1 that looks drawn by lot, and is the same here and in the browser."""
    v = math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - math.floor(v)
def standing(info):
    """Every thing in the park: kind, x, y, turn, scale. The same is in house/park.js."""
    b = info['back']; rows = info['rows']; aR, aL = info['ends'][1][0], info['ends'][-1][0]; lake = rows >= 4
    out = [('beech', 7.2, 17.5, 20, 1), ('oak2', 17.5, -13.5, 80, 1.05), ('oak1', 29.0, -3.5, 240, 1.05), ('oak1', -41, 6.5, 150, 1.05), ('maple', -14.6, -5.6, 40, 1.0)]
    out += [('bush', s * x, -5.3 - .5 * (i % 2), 50 * i + 25 * s, z) for s in (-1, 1) for i, (x, z) in enumerate(((4.3, 1.0), (6.2, 1.15), (8.2, .92), (10.1, 1.05)))]
    park = [('cairn', -6.4, 25.5, 0, 1), ('oak1', -12.0, 18.5, 310, .9), ('trio', 5.6, 37.5, 200, 1), ('oak2', 11.5, 47.0, 100, .95), ('knot', -4.8, 47.5, 25, 1), ('maple', -9.5, 34.0, 10, 1.1)]; out += [q for q in park if q[2] < b - 8]
    for i in range(4, rows):       # the longer the building, the longer the park
        y, s = (i + .5) * STEP, 1 if i % 2 else -1; out += [(('oak1', 'oak2', 'maple')[i % 3], 9.5 * s, y + 1.5, 77 * i % 360, 1), (('cairn', 'trio', 'knot', 'seed')[i % 4], -4.6 * s, y - 2.0, 40 * i % 360, 1)]
    for i in range(rows + 1):      # beside the building
        for s in (-1, 1):
            q = 10 * i + 3 * s; x, y = s * (38.0 + 4.5 * chance(q)), min((i + .55) * STEP + 4 * chance(q + 1) - 2, b + 2)
            if s < 0 and lake and 27 < y < 61: continue
            out.append((('oak1', 'oak2')[(i + (s > 0)) % 2], x, y, math.floor(360 * chance(q + 2)), .9 + .25 * chance(q + 3)))
            if i % 2 == (s > 0): out.append((('oak2', 'oak1')[i % 2], s * (50 + 5 * chance(q + 4)), min(y + 5, b + 2), 90 * i, 1.05))
    x, y, w, d = LAKE_AT
    if lake: out += [('willow', x + 7.2, y - 10.4, 0, 1.05), ('oak2', x - 13.5, y + 5, 30, 1.1), ('oak1', x - 9, y + 13.5, 200, 1.0), ('oak1', x - 12, y - 11, 120, 1.05), ('seed', x + 12.6, y + 9.6, 0, 1)]
    return out + [('ring', -8.5, b + 9.5, 12, 1), ('blades', 7.5, b + 14.2, -8, 1), ('chairs', aR - 7.0, b + 2.6, 10, 1), ('chairs', aR - 9.8, b + 5.0, 70, 1), ('chairs', aR - 13.0, b + 2.4, 130, 1), ('oak1', -24.5, b + 17.5, 60, 1.05), ('oak2', 33.5, b + 15.5, 10, 1.1), ('maple', -33.0, b + 9.0, 120, 1.0)]
def belt(info):
    """The wood round the park, which one only ever sees from afar: kind, x, y, turn, scale."""
    b = info['back']; out = []
    for i in range(round(150 * (b + 74) / 138)):
        x, y = 196 * chance(1000 + 3 * i) - 98, -58 + (b + 74) * chance(1001 + 3 * i); a = abs(x)
        if a < 56 + 5 * math.sin(y * .11) and not (y < -34 and a > 13): continue
        if any(math.hypot(x - q[1], y - q[2]) < 6.5 for q in out): continue
        out.append((('oak1', 'oak2')[i % 2], x, y, math.floor(360 * chance(1002 + 3 * i)), .95 + .45 * chance(1500 + i)))
    return out
def lake(k):
    """The lake, and the lawn that is cut round it: a tile of LAKE_AT's size, drawn round the lake's middle."""
    w, d = LAKE_AT[2:]; k.dens = .05
    def rim(u, v):
        a = 2 * np.pi * u; c, s = np.cos(a), np.sin(a); q = shore(a); i = np.stack([11.2 * q * c, 9.6 * q * s]); e = np.maximum(np.abs(c) / w, np.abs(s) / d); o = np.stack([c / e, s / e]); t = np.clip((v - .12) / .88, 0, 1); p = i * (1 - t) + o * t + (i * -.055) * np.clip(1 - v / .12, 0, 1); return (p[0], p[1], LAWN - (.34 * np.clip(1 - v / .12, 0, 1) ** 1.3))
    k.surf('lawn', rim, 128, 12, to=(0, 0, 50)); i = k.parts[-1]; i['UV'] = i['P'][:, :2] / 2.4
    k.surf('pond', lambda u, v: (11.1 * shore(2 * np.pi * u) * np.cos(2 * np.pi * u) * v, 9.5 * shore(2 * np.pi * u) * np.sin(2 * np.pi * u) * v, LAKE + 0 * u), 64, 1, to=(0, 0, 50)); r = np.random.default_rng(9); k.dens = 1
    for i in range(46):
        a = r.random() * 6.283; q = float(shore(a)) * r.uniform(.94, 1.0); p = (11.2 * q * math.cos(a), 9.6 * q * math.sin(a))
        if i % 5 == 0: rock(k, (*p, LAKE + .02), r.uniform(.18, .42), .6, 40 + i, fine=10)
        else: grass(k, (*p, LAKE), r.uniform(.5, .95), 6, seed=300 + i)
def drive(k):
    """Gravel before the villa."""
    k.dens = .2; z = LAWN + .012; k.plane('gravel', (-2.0, -60, z), X, Y, 4.0, 48); k.surf('gravel', lambda u, v: (6.8 * v * np.cos(2 * np.pi * u), -10.6 + 4.6 * v * np.sin(2 * np.pi * u), z + .004 + 0 * u), 48, 1, to=(0, -10, 50)); i = k.parts[-1]; i['UV'] = i['P'][:, :2]; k.dens = 1
def terrace(k):
    """Stone slabs by the hall, drawn from the corner where the hall begins; grasses stand along the side of the sea."""
    x0, x1, d = -15.8, 0, 7.6; k.plane('pave', (x0, 0, .0), X, Y, x1 - x0, d); k.box('granite', (x0 - .12, -.12, LAWN - .1), (x1, d + .12, -.002), faces='xyYZ')
    for i in range(34): grass(k, (x0 + .5 + (x1 - x0 - .8) * i / 33 + .1 * math.sin(i * 5), d + .45 + .18 * math.sin(i * 2.3), LAWN), .55 + .25 * math.sin(i * 1.7) ** 2, 5, seed=500 + i)
def coast(k):
    """The lawn that slopes down to the beach, the jetty, the sea's edge, and two boats: drawn from the line where the slope begins."""
    far = 110; wave = lambda q: 1.6 * np.sin(q * .09 + 1) + .9 * np.sin(q * .23)
    def bank(u, v): q = -far + 2 * far * u; s = v; y = (25 + wave(q)) * s; h = LAWN + (SEA - .5 - LAWN) * (.55 * s + .45 * (3 * s ** 2 - 2 * s ** 3)); return (q, y, h)
    k.dens = .05; k.surf('lawn', lambda u, v: bank(u, v * .78), 64, 10, to=(0, 0, 90)); i = k.parts[-1]; i['UV'] = i['P'][:, :2] / 2.4; k.surf('pebble', lambda u, v: bank(u, .78 + v * .22), 64, 6, to=(0, 0, 90)); i = k.parts[-1]; i['UV'] = i['P'][:, :2] / 1.0; k.dens = 1
    jetty(k, -1.5, 21, 22); sail(k, -46, 150, 1.0); sail(k, 70, 420, 1.1)
GROUND = {'lake': lake, 'drive': drive, 'terrace': terrace, 'coast': coast}
EDGE = 15.5       # how far behind the terrace's beginning the lawn begins to slope
def ribbon(k, curve, n, w, z):
    """A path of gravel along a line."""
    def f(u, v): p = curve(u); d = unit(curve(u + .002) - curve(u - .002) + 1e-9); return (p[..., 0] - d[..., 1] * w * (v - .5), p[..., 1] + d[..., 0] * w * (v - .5), z + 0 * u)
    k.surf('gravel', f, n, 1, to=(0, 0, 500)); i = k.parts[-1]; i['UV'] = i['P'][:, :2]
def ground(k, info):
    """Lawn, lake, gravel, terrace, shore and sea. The page does the same in house/park.js."""
    b, aR, aL = info['back'], info['ends'][1][0], info['ends'][-1][0]; x, y, w, d = LAKE_AT; k.zone = 'lawn'; k.dens = .05; L = lambda x0, y0, x1, y1: k.plane('lawn', (x0, y0, LAWN), X, Y, x1 - x0, y1 - y0)
    if info['rows'] >= 4: L(-110, -60, 110, y - d); L(x + w, y - d, 110, y + d); L(-110, y - d, x - w, y + d); L(-110, y + d, 110, b + EDGE); k.at((x, y, 0)); lake(k); k.home()
    else: L(-110, -60, 110, b + EDGE)
    k.zone = 'things'; drive(k); k.at((aR - 4.2, b, 0)); terrace(k); k.at((0, b + EDGE, 0)); coast(k); k.home(); k.dens = .2; z = LAWN + .012; y0 = VY + 3.9
    def path(u): s = np.asarray(u) * (b - y0 - .1); return np.stack([1.5 * np.sin(s * 2 * np.pi / 28.8) * np.clip(np.minimum(s, b - y0 - s), 0, 5) / 5, y0 + s], -1)
    ribbon(k, path, 8 * info['rows'], 2.2, z)
    g = info['ends'][-1][1] + 3.6; tx = aR - 20; q = np.array([(aL, g), (aL, g + 4), (aL + .6, b - 4), (aL + 5, b + 2.2), (aL + 13, b + 4.4), (tx - 6, b + 4.2), (tx, b + 3.8)], float)
    def curve(t):
        t = np.clip(t, 0, 1) * (len(q) - 1); i = np.minimum(t.astype(int), len(q) - 2); f = (t - i)[..., None]; w = np.vstack([2 * q[0] - q[1], q, 2 * q[-1] - q[-2]]); a, b_, c, d_ = w[i], w[i + 1], w[i + 2], w[i + 3]; return .5 * (2 * b_ + (c - a) * f + (2 * a - 5 * b_ + 4 * c - d_) * f ** 2 + (3 * b_ - a - 3 * c + d_) * f ** 3)
    ribbon(k, curve, 60, 2.2, z + .006); k.dens = .05; e = b + EDGE
    k.plane('sea', (-900, e + 16, SEA), X, Y, 1800, 1500); k.surf('coast', lambda u, v: (-900 + 1800 * u, 1500 + e + 0 * v, SEA + v * (9 + 7 * np.sin(u * 9 + 1) ** 2 + 4 * np.sin(u * 31))), 80, 1, to=(0, 0, 0)); k.dens = 1
def around(k, wood=True):
    info = k.info
    for t, x, y, turn, size in standing(info) + (belt(info) if wood else []): k.zone = 'tree' if t in PLANTS else 'things'; k.at((x, y, LAWN if t in PLANTS else 0), turn, size); KINDS[t](k); k.home()
    ground(k, info)
