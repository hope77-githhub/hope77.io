# What stands in the building. A room is furnished in its own measures: x to the right as one looks in, y into the
# depth (0 a metre behind the edge of the walk, 5 at the wall one looks at), z up. The thing that works hangs or stands at the
# far wall, the board with how it was made on the right, and on the left what the project comes from.
import gzip, json, math, os
import numpy as np
import museum
from kit import X, Y, Z
from museum import P as PITCH, WALL, LOW, CEIL, HEAD, XG, XB, XP, AX, VX, VY, BACK, ROOMS, LAWN, LAKE, STEP, SIDE
R, RD, RH = (PITCH - WALL) / 2, 5.0, LOW      # half a room's width, its depth, and how high its side walls are
SPINE = 3.24                           # the track under the beams; the spots hang on it
surfaces = {}   # name of the room -> name of the surface -> its corners: top left, top right, bottom right, bottom left
lamps = []      # dict(kind, at, to, size, power, colour)
over = lambda x: CEIL      # how high the ceiling is at x
def world(k, p):
    M, t = k.move if k.move is not None else (np.eye(3), np.zeros(3)); return np.array(p, float) @ M.T + t
def screen(k, name, c, w, h, face='y', lean=0, glow=None):
    """A live surface of w by h round its middle c, that looks to -y (or to -x on the wall on the right)."""
    a = np.radians(lean); up = np.array([0, np.sin(a), np.cos(a)]); right = X
    if face == 'x': right, up = -Y, Z
    c = np.array(c, float); q = [c - right * w / 2 + up * h / 2, c + right * w / 2 + up * h / 2, c + right * w / 2 - up * h / 2, c - right * w / 2 - up * h / 2]
    surfaces.setdefault(k.zone, {})[name] = [world(k, p).round(4).tolist() for p in q]
    k.plane(glow or f'screen.{k.zone.removeprefix("room.")}.{name}', q[3], right, up, w, h)
def lamp(k, kind, at, to=None, size=.1, power=30, colour=(1, .86, .68), angle=70, blend=.6):
    lamps.append(dict(kind=kind, at=world(k, at).tolist(), to=None if to is None else world(k, to).tolist(), size=size, power=power, colour=colour, angle=angle, blend=blend, zone=k.zone))

# ------------------------------------------------------------------ things
def desk(k, c, w=1.9, d=.78, h=.74, top='veneer', legs='bronze'):
    x, y = c; k.box(top, (x - w / 2, y - d / 2, h - .035), (x + w / 2, y + d / 2, h), r=.006, turn=True)
    for sx in (-1, 1):
        a = x + sx * (w / 2 - .09)
        for sy in (-1, 1): k.box(legs, (a - .022, y + sy * (d / 2 - .07) - .022, 0), (a + .022, y + sy * (d / 2 - .07) + .022, h - .035), faces='xXyY')
        k.box(legs, (a - .022, y - d / 2 + .09, .0), (a + .022, y + d / 2 - .09, .035), faces='xXyYZ')
def stool(k, c, h=.62, seat='leather'):
    x, y = c; k.cyl('bronze', (x, y, 0), .21, .018, 32, bevel=.006); k.cyl('steel', (x, y, .018), .022, h - .07, 16); k.cyl(seat, (x, y, h - .06), .18, .06, 32, bevel=.018)
def monitor(k, name, c, w, h, stand=.74, lean=0):
    """c is the middle of the picture."""
    x, y, z = c; k.box('black', (x - w / 2 - .012, y, z - h / 2 - .014), (x + w / 2 + .012, y + .03, z + h / 2 + .012), r=.006); screen(k, name, (x, y - .0015, z), w, h)
    if stand is not None: k.box('black', (x - .035, y + .032, stand), (x + .035, y + .05, z), faces='xXyY'); k.box('black', (x - .13, y - .04, stand), (x + .13, y + .14, stand + .012), r=.004)
def board(k, frame='bronze', slate='slate'):
    """The board on the right wall, 1.70 by 1.203 m."""
    y, z = 2.35, 1.5; w, h = 1.70, 1.203; x = R - .035
    screen(k, 'wall', (x, y, z), w, h, face='x', glow=slate); e = .035
    for a, b in (((y - w / 2 - e, z - h / 2 - e), (y + w / 2 + e, z - h / 2)), ((y - w / 2 - e, z + h / 2), (y + w / 2 + e, z + h / 2 + e)), ((y - w / 2 - e, z - h / 2), (y - w / 2, z + h / 2)), ((y + w / 2, z - h / 2), (y + w / 2 + e, z + h / 2))): k.box(frame, (x - .022, a[0], a[1]), (R, b[0], b[1]), r=.003, faces='xyYzZ')
    spot(k, (R - 1.05, y, RH), (R, y, 1.35), 46, 95)
def spot(k, at, to, power=40, angle=50, colour=(1, .90, .77)):
    """A small spotlight on the track under the beams; `at` says how far into the room it hangs."""
    at, to = np.array((0, at[1] + at[0] * .35, SPINE), float), np.array(to, float); d = (to - at) / np.linalg.norm(to - at); p = at - Z * .13; k.cyl('black', (at[0], at[1], at[2] - .05), .022, .05, 12)
    k.tube('black', [p - d * .075, p + d * .075], .040, 14)
    b = np.cross(d, X if abs(d[0]) < .9 else Y); b /= np.linalg.norm(b); c = np.cross(d, b)
    k.surf('glow.warm', lambda u, v: tuple((p + d * .0765)[i] + .034 * v * (np.cos(2 * np.pi * u) * b[i] + np.sin(2 * np.pi * u) * c[i]) for i in range(3)), 14, 1, size=(.05, .05), away=p)
    lamp(k, 'spot', p + d * .095, to, .03, power * 1.7, colour, angle * .72)
def binders(k, x0, x1, y, z, colours, h=.31, d=.27, seed=0, gap=0.0):
    """Files side by side from x0 to x1, their backs to -y."""
    r = np.random.default_rng(seed); x = x0
    while x < x1 - .05:
        w = r.choice([.05, .062, .075]); hh = h * r.uniform(.94, 1.0)
        if x + w > x1: break
        if r.random() > gap:
            m = colours[r.integers(len(colours))]; k.box(m, (x + .002, y, z), (x + w - .002, y + d, z + hh), r=.004, faces='xXyZ'); k.plane('paper', (x + w * .22, y - .0008, z + hh * .55), X, Z, w * .56, hh * .30)
        x += w
def tyre(k, c, r=.345, w=.33, axis='x', band='yellow'):
    """A slick on its rim; the band of colour on its side says how soft it is."""
    i = {'x': 0, 'y': 1, 'z': 2}[axis]; o = np.array(c, float); e = np.zeros(3); e[i] = w / 2
    s = .038; rim = r * .63; side = [(rim, 0), (r * .70, -.006), (r * .84, -.012), (r - .035, .004), (r - .010, .020), (r, s + .018), (r, w - s - .018), (r - .010, w - .020), (r - .035, w - .004), (r * .84, w + .012), (r * .70, w + .006), (rim, w)]
    k.lathe('rubber', side, 44, axis, o - e)
    for a, f in ((-.0135, False), (w + .0135, True)):
        for q0, q1, m in ((r * .775, r * .795, band), (r * .865, r * .880, band)):
            base = o - e; zz = a
            def ring(u, v, q0=q0, q1=q1, zz=zz):
                q = q0 + (q1 - q0) * v; t = 2 * np.pi * u; bow = zz; c0, c1 = q * np.cos(t), q * np.sin(t); p = [None] * 3; p[i] = base[i] + bow + 0 * u; p[(i + 1) % 3] = base[(i + 1) % 3] + c0; p[(i + 2) % 3] = base[(i + 2) % 3] + c1; return tuple(p)
            k.surf(m, ring, 44, 1, size=(2, .02), away=o)
    for a, f in ((.045, False), (w - .045, True)):  # the cover of the rim, a shallow dish with a nut
        base = o - e
        def dish(u, v, a=a, f=f):
            q = rim * v; t = 2 * np.pi * u; z = a + (1 if f else -1) * (.028 * (v ** 2) - .004 * np.cos(v * 9)); p = [None] * 3; p[i] = base[i] + z; p[(i + 1) % 3] = base[(i + 1) % 3] + q * np.cos(t); p[(i + 2) % 3] = base[(i + 2) % 3] + q * np.sin(t); return tuple(p)
        k.surf('rim', dish, 28, 6, away=o)
        nut = base.copy(); nut[i] += a + (.0 if f else -.03); k.cyl('door2', nut, .034, .03, 8, axis, bevel=.004)
def headset(k, c, turn=0, ring='door0', hang=True):
    """Two cups and a bow; c is the middle between the cups."""
    M = k.move; o = np.array(c, float); a = np.radians(turn); ux, uy = np.array([np.cos(a), np.sin(a), 0]), np.array([-np.sin(a), np.cos(a), 0]); g = .082
    for s in (-1, 1):
        p = o + ux * s * g
        for r0, r1, t0, t1, m in ((.046, .046, .000, .026, 'black'), (.043, .038, .026, .044, 'black'), (.030, .030, .0435, .0455, ring), (.025, .024, .0450, .0470, 'black')):
            k.tube(m, [p + ux * s * (t0 - .02), p + ux * s * (t1 - .02)], [r0, r1], 24)
            e = p + ux * s * (t1 - .02); b = uy; cz = Z
            k.surf(m, lambda u, v, e=e, r1=r1: tuple(e[j] + r1 * v * (np.cos(2 * np.pi * u) * b[j] + np.sin(2 * np.pi * u) * cz[j]) for j in range(3)), 24, 1, size=(.05, .05), away=o)
    t = np.linspace(0, np.pi, 17); arc = [o + ux * np.cos(q) * (g + .018) + Z * (np.sin(q) * .115 + .035) for q in t]; arc = [o + ux * (g + .018)] + arc + [o - ux * (g + .018)]
    k.tube('black', arc, .0085, 10); k.tube('leather', arc[4:-4], .0125, 10)
    k.tube('black', [o - ux * (g + .01) - Z * .02, o - ux * (g - .005) + uy * -.06 - Z * .055, o - ux * .045 - uy * .105 - Z * .07], .0028, 6, n=5); k.ball('black', o - ux * .04 - uy * .108 - Z * .071, .009, 10)
def ball(k, c, r=.11, seed=0, fine=True):
    """A football: white leather with twelve dark patches, the faces of a dodecahedron."""
    g = (1 + 5 ** .5) / 2; q = np.array([(0, a, b * g) for a in (-1, 1) for b in (-1, 1)] + [(a, b * g, 0) for a in (-1, 1) for b in (-1, 1)] + [(b * g, 0, a) for a in (-1, 1) for b in (-1, 1)], float); q /= np.linalg.norm(q, axis=1, keepdims=True)
    e = np.random.default_rng(seed); ax = e.normal(size=3); ax /= np.linalg.norm(ax); an = e.random() * 6; K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); q = q @ (np.eye(3) + np.sin(an) * K + (1 - np.cos(an)) * K @ K).T
    o = np.array(c, float); k.ball('white', o, r, 32 if fine else 18)
    for n in q:
        b = np.cross(n, X if abs(n[0]) < .8 else Y); b /= np.linalg.norm(b); d = np.cross(n, b)
        def patch(u, v, n=n, b=b, d=d):
            t = 2 * np.pi * u; five = np.cos(np.pi / 5) / np.cos((t % (2 * np.pi / 5)) - np.pi / 5); w = .40 * v * five; p = [n[j] + w * (np.cos(t) * b[j] + np.sin(t) * d[j]) for j in range(3)]; l = np.sqrt(sum(x * x for x in p)); return tuple(o[j] + p[j] / l * r * 1.006 for j in range(3))
        k.surf('black', patch, 20 if fine else 10, 3 if fine else 2, size=(.08, .08), away=o)
def lampstand(k, c, colour='door4', turn=0):
    """A jointed desk lamp."""
    o = np.array(c, float); a = np.radians(turn); u = np.array([np.cos(a), np.sin(a), 0]); k.cyl(colour, o, .075, .02, 24, bevel=.006); p1, p2, p3 = o + Z * .02, o + Z * .24 - u * .10, o + Z * .44 + u * .05
    for s in (-.012, .012): k.tube(colour, [p1 + np.cross(Z, u) * s, p2 + np.cross(Z, u) * s], .0045, 8); k.tube(colour, [p2 + np.cross(Z, u) * s, p3 + np.cross(Z, u) * s], .0045, 8)
    k.ball(colour, p2, .014, 10); d = (u * .55 - Z * .84); k.tube(colour, [p3 - d * .03, p3 + d * .03, p3 + d * .11], [.022, .034, .068], 20); k.ball('glow.warm', p3 + d * .085, .03, 12); lamp(k, 'spot', p3 + d * .12, p3 + d, .05, 9, (1, .8, .58), 110)
def mug(k, c, m='door1'):
    k.lathe(m, [(0, 0), (.036, 0), (.04, .004), (.04, .092), (.036, .092), (.034, .01), (0, .01)], 24, 'z', c); o = np.array(c, float); k.tube(m, [o + X * .038 + Z * .075, o + X * .066 + Z * .066, o + X * .066 + Z * .032, o + X * .038 + Z * .022], .005, 8, n=4)
def keyboard(k, c, w=.44, d=.14):
    x, y, z = c; k.box('black', (x - w / 2, y - d / 2, z), (x + w / 2, y + d / 2, z + .012), r=.004)
    for j in range(4):
        for i in range(14): a = x - w / 2 + .012 + i * (w - .024) / 14; b = y - d / 2 + .012 + j * (d - .024) / 4; k.plane('key', (a + .002, b + .002, z + .0155), X, Y, (w - .024) / 14 - .004, (d - .024) / 4 - .004)
def mouse(k, c): k.surf('black', lambda u, v: (c[0] + .03 * np.cos(2 * np.pi * u) * np.sin(np.pi * v / 2), c[1] + .052 * np.sin(2 * np.pi * u) * np.sin(np.pi * v / 2), c[2] + .032 * np.cos(np.pi * v / 2)), 16, 6, away=(c[0], c[1], c[2] - .05))
def line(k, a, b, m='glow.cool', size=.018, power=40, colour=(.86, .92, 1)):
    """A thin line of light along the ceiling or a wall, from a to b."""
    a, b = np.array(a, float), np.array(b, float); k.box(m, np.minimum(a, b) - size / 2, np.maximum(a, b) + size / 2); lamps.append(dict(kind='line', at=world(k, a).tolist(), to=world(k, b).tolist(), size=size, power=power, colour=colour, zone=k.zone))

# ------------------------------------------------------------------ what a room's project is shown with
HERE = os.path.dirname(os.path.abspath(__file__)); SHAPES = json.load(open(f'{HERE}/shapes.json', encoding='utf-8'))     # letters, an emblem, cut-out players (shapes.py)
def relief(k, mat, o, u, v, items, dens=.3, sides=True):
    """Many small blocks of one material on a wall (or the floor) at o, facing u x v: each (a, b, w, h, from, to), the last two how far it
    stands out. All of them share one place in the picture of light, as wide as the wall they are on: their sides wear the light of their fronts."""
    o, u, v = (np.array(q, float) for q in (o, u, v)); n = np.cross(u, v); P, N, L, T = [], [], [], []
    def quad(p, m, l): i = len(P); P.extend(p); N.extend([m] * 4); L.extend(l); T.extend([(i, i + 1, i + 2), (i, i + 2, i + 3)])
    for a, b, w, h, d0, d1 in items:
        q = [(a, b), (a + w, b), (a + w, b + h), (a, b + h)]; up = [o + u * x + v * y + n * d1 for x, y in q]; quad(up, n, q)
        if sides:
            low = [p - n * (d1 - d0) for p in up]
            for i, m in enumerate((-v, u, v, -u)): j = (i + 1) % 4; quad([low[i], low[j], up[j], up[i]], m, [q[i], q[j], q[j], q[i]])
    L = np.array(L); lo = L.min(0); size = L.max(0) - lo; P = np.array(P); was, k.dens = k.dens, dens; k.add(mat, P, N, k.tile(mat, P, u, v), T, size, L - lo); k.dens = was
def cut(k, mat, shape, o, u, v, s=1, d=0.0, thick=.01, dens=.4):
    """A flat shape {P, T} cut out of a sheet: s times as large, from d to d + thick before the point o, facing u x v."""
    o, u, v = (np.array(q, float) for q in (o, u, v)); n = np.cross(u, v); p = np.array(shape['P'], float) * s; t = np.array(shape['T'], int); at = lambda q, z: o + np.outer(q[:, 0], u) + np.outer(q[:, 1], v) + n * z
    P, N, L, T = [at(p, d + thick)], [np.tile(n, (len(p), 1))], [p], [t]
    if thick:
        e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); have = {tuple(q) for q in e.tolist()}; e = np.array([q for q in have if q[::-1] not in have]); a, b = p[e[:, 0]], p[e[:, 1]]; w = (b - a) / np.maximum(np.linalg.norm(b - a, axis=1, keepdims=True), 1e-9); m = np.outer(w[:, 1], u) - np.outer(w[:, 0], v); i = len(p); c = len(e)
        P += [at(a, d), at(b, d), at(b, d + thick), at(a, d + thick)]; N += [m] * 4; L += [a, b, b, a]; j = i + np.arange(c); T += [np.stack([j, j + c, j + 2 * c], 1), np.stack([j, j + 2 * c, j + 3 * c], 1)]
    L = np.concatenate(L); lo = L.min(0); P = np.concatenate(P); was, k.dens = k.dens, dens; k.add(mat, P, np.concatenate(N), k.tile(mat, P, u, v), np.concatenate(T), L.max(0) - lo, L - lo); k.dens = was
def sheet(points):
    """A shape of its own from the corners of something without hollows, against the clock."""
    return dict(P=points, T=[(0, i, i + 1) for i in range(1, len(points) - 1)])
def word(k, mat, name, o, u, v, s, d=0.0, thick=.008, mid=True):
    """Letters cut out of a sheet, `s` the size of the type, with their middle (or their left end) at o."""
    q = SHAPES['cut'][name]; p = np.array(q['P']); p = p - [(p[:, 0].max() + p[:, 0].min()) / 2 if mid else p[:, 0].min(), (p[:, 1].max() + p[:, 1].min()) / 2]; cut(k, mat, dict(P=p, T=q['T']), o, u, v, s, d, thick)
def floor(k, mat, edge='bronze'):
    """What covers the whole floor of a room, and the strip it ends with at the way."""
    k.box(mat, (-R, .1, 0), (R, RD, .012), faces='yZ'); k.box(edge, (-R, .08, 0), (R, .1, .014), faces='yYZ')
def band(k, mat, h, side, y0=.1, trim=None):
    """The foot of a side wall (-1 the left one) painted in a colour of the room."""
    x = side * (R - .004); u = -Y * side; o = (x, RD if side > 0 else y0, 0); k.plane(mat, o, u, Z, RD - y0, h)
    if trim: relief(k, trim, (side * R, o[1], 0), u, Z, [(0, h, RD - y0, .022, 0, .016)])
def chair(k, x, y, turn, colour):
    """A player's chair, seen from every side; it looks to -y before it is turned."""
    def draw():
        for i in range(5): a = 2 * np.pi * i / 5 + .3; c, s = np.cos(a), np.sin(a); k.tube('black', [(.03 * c, .03 * s, .10), (.29 * c, .29 * s, .062)], [.026, .017], 7); k.ball('rubber', (.29 * c, .29 * s, .032), .032, 8)
        k.cyl('black', (0, 0, .08), .032, .32, 12); k.box('black', (-.15, -.14, .385), (.15, .14, .41), faces='xXyYz'); k.box('seat', (-.255, -.27, .405), (.255, .24, .505), r=.045); k.box(colour, (-.13, -.272, .50), (.13, .20, .512), r=.005, faces='xXyYZ')
        wide = lambda v: .255 + .035 * np.exp(-((v - .68) / .16) ** 2) - .11 * np.clip((v - .74) / .26, 0, 1) ** 1.5
        def back(u, v): c, s = np.cos(2 * np.pi * u), np.sin(2 * np.pi * u); w = wide(v); t = .052 * (1 - .25 * v); x = w * np.sign(c) * np.abs(c) ** .55; return x, .23 + .20 * v + t * np.sign(s) * np.abs(s) ** .8 - .10 * (x / .29) ** 2, .47 + .83 * v
        k.surf('seat', back, 28, 12, away=(0, .33, .9)); k.surf('seat', lambda u, v: (back(u, 1 + 0 * v)[0] * v, .43 + (back(u, 1 + 0 * v)[1] - .43) * v, 1.30 + .012 * (1 - v)), 28, 2, to=(0, .4, 3))
        for s in (-1, 1): k.tube(colour, [(s * (wide(v) + .004), .23 + .20 * v - .095, .47 + .83 * v) for v in np.linspace(.04, .98, 9)], .011, 7, n=2)
        k.surf(colour, lambda u, v: ((u - .5) * .20, .23 + .20 * (.1 + .8 * v) + .050 * (1 - .25 * v) + .006 - .10 * ((u - .5) * .2 / .29) ** 2, .47 + .83 * (.1 + .8 * v)), 4, 8, away=(0, 0, .9)); k.box(colour, (-.12, .30, 1.10), (.12, .36, 1.22), r=.022)
        for s in (-1, 1): k.tube('black', [(s * .25, .02, .42), (s * .30, .02, .44), (s * .30, .02, .66)], .014, 7); k.box('black', (s * .30 - .035, -.16, .655), (s * .30 + .035, .12, .685), r=.01)
    sub(k, (x, y, 0), turn, draw)
def shelf_of(k, x0, z, many, pitch, seed):
    """A row of cartridges far enough off that each of them can do with a few blocks."""
    r = np.random.default_rng(seed); w, h, o = .17, .22, (0, RD - .07, z); at = [x0 + i * pitch for i in range(many)]; relief(k, 'black', o, X, Z, [(x, 0, w, h, -.03, 0) for x in at]); relief(k, 'paper', o, X, Z, [(x + w * .09, h * .765, w * .82, h * .17, 0, .001) for x in at], sides=False); pix, eyes, s = [], [], .0125
    by = {}
    for i, x in enumerate(at): by.setdefault((i * 4 + seed) % 9, []).append((x + w * .09, h * .20, w * .82, h * .565, 0, .001))
    for c, q in by.items(): relief(k, f'cart.{c}', o, X, Z, q, sides=False)
    for x in at:
        for j in range(6):
            for i in range(4):
                if r.random() < (.85 if 1 <= j <= 4 and i < 3 else .42):
                    for t in ((-1, 1) if i else (1,)): (eyes if j == 3 and i == 1 else pix).append((x + w / 2 + t * i * s - s / 2, h * .28 + j * s * 1.1, s * 1.08, s * 1.08, 0, .002))
    relief(k, 'slate.night', o, X, Z, pix, sides=False); relief(k, 'paper', o, X, Z, eyes, sides=False)

def whiteboard(k, name, x, m, y=RD - .05, w=1.02, h=1.53, z=1.56):
    screen(k, name, (x, y, z), w, h, glow=m); e = .028
    for a, b in (((x - w / 2 - e, z - h / 2 - e), (x + w / 2 + e, z - h / 2)), ((x - w / 2 - e, z + h / 2), (x + w / 2 + e, z + h / 2 + e)), ((x - w / 2 - e, z - h / 2), (x - w / 2, z + h / 2)), ((x + w / 2, z - h / 2), (x + w / 2 + e, z + h / 2))): k.box('steel', (a[0], y - .012, a[1]), (b[0], RD, b[1]), r=.004, faces='xXyzZ')
    k.box('steel', (x - .34, y - .07, z - h / 2 - .05), (x + .34, y, z - h / 2 - .036), faces='xXyzZ')
    for i, c in enumerate(('door2', 'door1', 'black')): k.tube(c, [(x - .24 + i * .15, y - .035, z - h / 2 - .026), (x - .13 + i * .15, y - .035, z - h / 2 - .026)], .009, 10)
def sub(k, t, turn, draw, s=1):
    """Draws something in a place of its own within the room, s times as large."""
    M, o = k.move; a = np.radians(turn); q = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]]) * s; k.move = (M @ q, np.array(t, float) @ M.T + o); draw(); k.move = (M, o)
# ------------------------------------------------------------------ the rooms
def voice(k):       # Team Communication: a studio that hears five voices. The five sit in a row, and what they say runs along the wall
    r = np.random.default_rng(3); floor(k, 'floor.voice'); at = [.80 + i * .82 for i in range(5)]
    def foam(o, u, n, side):
        """A panel of foam with seven ridges, .5 by .5 m."""
        o, u, n = (np.array(v, float) for v in (o, u, n)); a, b = (u, Z) if side else (Z, u); m = ('foam.a', 'foam.b', 'foam.c')[r.choice(3, p=[.42, .36, .22])]; g = .495 / 6
        for i in range(6):
            p0, p1, p2 = o + a * g * i, o + a * g * (i + .5) + n * .062, o + a * g * (i + 1)
            for p, q in ((p0, p1), (p1, p2)):
                d = q - p; l = np.linalg.norm(d); d = d / l; f = np.cross(d, b); k.plane(m, p if f @ n > 0 else p + b * .495, d, b if f @ n > 0 else -b, l, .495)
    for i in range(9):
        for j in range(3): foam((-R + .002, .35 + i * .5, 1.40 + j * .5), Y, X, (i + j) % 2)
    # their places: a long desk, and for each a screen, a headset on its hook and a chair in the colour of his part
    band(k, 'felt.violet', 1.38, -1); k.box('veneer.dark', (-R, .34, .70), (-R + .64, 4.52, .74), r=.005, faces='XyYzZ'); [k.box('black', (-R + .04, y - .02, 0), (-R + .58, y + .02, .70), faces='XyY') for y in (.40, 2.02, 2.84, 4.46)]
    for i, y in enumerate(at):
        k.box('black', (-R + .12, y - .29, .86), (-R + .15, y + .29, 1.21), r=.006); k.box('black', (-R + .09, y - .03, .74), (-R + .12, y + .03, 1.0), faces='XyY'); k.box('black', (-R + .07, y - .11, .74), (-R + .24, y + .11, .75), r=.003); k.plane('pane.dark', (-R + .1508, y - .278, .872), Y, Z, .556, .326)
        t = np.arange(34); loud = np.abs(np.sin(t * (.9 + i * .17) + i)) * (.25 + .75 * np.exp(-((t - 6 - 5.5 * ((i * 2) % 5)) / 4.0) ** 2)); relief(k, f'led{i}', (-R + .1512, y - .25, 1.035), Y, Z, [(q * .0148, -.005 - .10 * a, .008, .01 + .20 * a, 0, .0004) for q, a in zip(t, loud)], sides=False)
        k.box('black', (-R + .30, y - .19, .74), (-R + .43, y + .19, .752), r=.004); k.box(f'role{i}', (-R + .02, y - .41, .7405), (-R + .622, y - .398, .7425), faces='Z')
        k.tube('black', [(-R + .05, y, 1.74), (-R + .19, y, 1.74)], .010, 10); headset(k, (-R + .15, y, 1.615), 90, f'led{i}'); chair(k, -R + 1.02, y + .02, -90 + (9, -6, 4, -12, 7)[i], f'role{i}')
    # the talk of one match: a bar for every moment, as tall as it was loud, in the colour of whoever spoke
    n = 86; pitch_ = 5.28 / n; t = np.arange(n); amp = .035 + .05 * r.random(n); who = np.full(n, -1)
    for c, mid, w, a in ((0, 5, 3.4, .55), (3, 13, 3.0, .42), (1, 20, 3.8, .85), (2, 29, 3.2, .60), (4, 36, 3.0, .50), (1, 43, 3.0, .74), (2, 50, 2.6, .95), (3, 56, 2.8, 1.0), (0, 62, 2.8, .92), (1, 68, 2.6, .80), (4, 75, 3.4, .46), (2, 82, 2.6, .34)):
        q = a * np.exp(-((t - mid) / w) ** 2) * (.45 + .55 * np.abs(np.sin(t * 1.9 + mid))); who[q > np.maximum(amp, .06)] = c; amp = np.maximum(amp, q)
    for c in range(-1, 5): relief(k, 'bar' if c < 0 else f'role{c}', (-2.64, RD, 1.92), X, Z, [(i * pitch_ + .008, -amp[i], pitch_ - .020, 2 * amp[i], 0, .03 + .05 * amp[i]) for i in t[who == c]])
    desk(k, (.1, 4.35), 2.3, .8, top='veneer.dark'); monitor(k, 'voice', (.1, 4.42, 1.13), .88, .495)
    for i in range(5): x = -.42 + i * .26; k.box('black', (x - .055, 3.99, .74), (x + .055, 4.10, .785), r=.008); k.cyl(f'led{i}', (x, 4.045, .785), .026, .003, 24); k.cyl('black', (x, 4.045, .787), .020, .003, 24)
    # a microphone on its arm
    k.cyl('black', (-.82, 4.6, .74), .035, .03, 16); k.tube('black', [(-.82, 4.6, .77), (-.86, 4.6, 1.15)], .009, 8); k.tube('black', [(-.86, 4.6, 1.15), (-1.0, 4.55, 1.52)], .009, 8); k.tube('black', [(-1.0, 4.55, 1.52), (-.72, 4.2, 1.28)], .009, 8); k.tube('black', [(-.84, 4.10, 1.20), (-.66, 4.02, 1.20)], .036, 24); k.ball('foam.d', (-.86, 4.11, 1.20), .041, 20); k.ball('black', (-.64, 4.01, 1.20), .036, 16)
    headset(k, (-.72, 4.12, .80), 25, 'led0'); k.cyl('black', (.92, 4.5, .74), .07, .012, 24); k.tube('black', [(.92, 4.5, .75), (.92, 4.5, 1.0)], .007, 8); headset(k, (.92, 4.5, .93), 5, 'led2')
    # who speaks to whom: five of them and the bars between, the thicker the more was said
    o = np.array((2.42, 3.95, 2.42)); p = [o + np.array([.52 * np.sin(a), .16 * np.cos(2 * a + 1), .50 * np.cos(a)]) for a in np.arange(5) * 2 * np.pi / 5]
    for i, j, w in ((0, 1, .016), (0, 2, .005), (0, 3, .005), (0, 4, .011), (1, 2, .026), (1, 3, .020), (1, 4, .006), (2, 3, .010), (2, 4, .004), (3, 4, .024)): k.tube('brass', [p[i], p[j]], w, 10)
    for i, q in enumerate(p): k.ball(f'role{i}', q, (.105, .165, .13, .135, .115)[i], 28)
    for i in (0, 1, 4): k.tube('steel', [p[i], (p[i][0], p[i][1], CEIL - .02)], .0016, 4)
    band(k, 'felt.violet', .86, 1); stool(k, (.45, 3.35)); line(k, (-2.6, RD - .09, 3.06), (2.6, RD - .09, 3.06), 'glow.violet', power=30, colour=(.72, .62, 1)); spot(k, (.1, 3.0, RH), (.1, 4.5, .74), 30, 70); spot(k, (-1.0, 3.0, RH), (-R + .4, 2.6, 1.0), 44, 90); spot(k, (.6, 2.0, RH), (2.42, 3.95, 2.3), 26, 44); board(k)
def checks(k):      # the validation tool: every value of a match is a tile, and the few that do not agree stand out red
    floor(k, 'floor.checks', 'steel'); relief(k, 'file.b', (-R, .1, .012), X, Y, [(i * 1.15 - .006, 0, .012, RD - .1, 0, .0012) for i in range(1, 6)] + [(0, j * .98 - .006, 2 * R, .012, 0, .0012) for j in range(1, 5)], sides=False)
    r = np.random.default_rng(11); g = .18; tiles, bad = {}, {(3, 11): 'r', (7, 4): 'r', (22, 12): 'l', (25, 5): 'l', (20, 7): 'l'}
    for i in range(30):
        for j in range(15):
            x, z = -2.7 + i * g, .22 + j * g
            if (abs(x + g / 2) < .65 and .68 < z + g / 2 < 2.44) or (abs(x + g / 2) < 1.02 and z < .74): continue
            if (i, j) in bad: tiles.setdefault('tile.bad', []).append((x + .007, z + .007, g - .014, g - .014, 0, .085)); continue
            v = .5 + .30 * np.sin(i * .42 + .8 * np.sin(j * .5)) + .22 * np.sin(j * .73 + i * .19 + 2) + r.uniform(-.24, .24); c = int(np.clip(v * 5, 0, 4)); tiles.setdefault(f'tile{c}', []).append((x + .007, z + .007, g - .014, g - .014, 0, .014 + .036 * np.clip(v, 0, 1)))
    for m, q in tiles.items(): relief(k, m, (0, RD, 0), X, Z, q)
    # from every one of them a line leads to the board, where the place on the pitch is looked at
    for (i, j), to in bad.items():
        x, z = -2.7 + (i + .5) * g, .22 + (j + .5) * g; s = 1 if to == 'r' else -1; end = -s * .56; z1 = float(np.clip(z, .95, 2.15)); xm = end - s * .22; q = [(x + s * .09, z), (xm, z), (xm, z1), (end, z1)]; k.tube('tile.bad', [(a, RD - .07, b) for a, b in q], .0075, 6)
        for a in (-1, 1): relief(k, 'tile.bad', (x, RD, z), X, Z, [(a * .112 - .006, -.118, .012, .236, 0, .062), (-.118, a * .112 - .006, .236, .012, 0, .062)])
    # the records themselves, in their racks
    for n, y in enumerate((1.62, 2.34, 3.06, 3.78)):
        k.box('rack', (-R, y, 0), (-R + .74, y + .70, 2.12), r=.008, faces='XyYZ'); o = (-R + .74, y + .05, .10); plain, dark, lit = [], [], {}
        for u in range(24):
            z = u * .081; (plain if (u * 7 + n * 5) % 11 else dark).append((0, z, .60, .073, 0, .014))
            if (u * 7 + n * 5) % 11:
                dark += [(.02, z + .018 + .020 * q, .36, .010, .014, .0146) for q in range(2)]
                for q in range(6): c = 'led0' if (n, u, q) in ((1, 15, 2), (2, 8, 4)) else ('led3', 'led3', 'led2')[r.integers(3)]; lit.setdefault(c, []).append((.415 + q * .027, z + .030, .011, .013, .014, .016))
        relief(k, 'rack.face', o, Y, Z, plain); relief(k, 'black', o, Y, Z, dark, sides=False); [relief(k, c, o, Y, Z, q, sides=False) for c, q in lit.items()]
    k.box('rack', (-R, 1.62, 2.12), (-R + .74, 4.48, 2.20), r=.006, faces='XyYZ'); line(k, (-R + .76, 1.64, 2.16), (-R + .76, 4.46, 2.16), 'glow.blue', .016, 14, (.45, .68, 1))
    # a table of light with the match on it: where the record has a player, and where he is in the picture
    def table():
        w, d = 1.56, 1.06; k.box('white', (-w / 2, -d / 2, .80), (w / 2, d / 2, .88), r=.008); k.plane('light.table', (-w / 2 + .05, -d / 2 + .05, .8806), X, Y, w - .1, d - .1)
        for sx in (-1, 1):
            for sy in (-1, 1): k.box('steel', (sx * (w / 2 - .08) - .02, sy * (d / 2 - .08) - .02, 0), (sx * (w / 2 - .08) + .02, sy * (d / 2 - .08) + .02, .80), faces='xXyY')
        L, B, e = 1.36, .88, .006; o = (-L / 2, -B / 2, .8806); box = lambda a, b, c, h: [(a, b, c, e, 0, .001), (a, b + h - e, c, e, 0, .001), (a, b, e, h, 0, .001), (a + c - e, b, e, h, 0, .001)]
        relief(k, 'file.a', o, X, Y, box(0, 0, L, B) + [(L / 2 - e / 2, 0, e, B, 0, .001)] + box(0, B * .2, L * .157, B * .6) + box(L * .843, B * .2, L * .157, B * .6) + box(0, B * .365, L * .052, B * .27) + box(L * .948, B * .365, L * .052, B * .27), sides=False); ring = lambda m, x, y, a, b, z=.8818: k.surf(m, lambda u, v: (x + (a + (b - a) * v) * np.cos(2 * np.pi * u), y + (a + (b - a) * v) * np.sin(2 * np.pi * u), z + 0 * u), 40, 1, size=(.3, .02), away=(x, y, -5)); ring('file.a', 0, 0, .116, .122)
        def man(x, y, m): k.cyl(m, (x, y, .8806), .017, .055, 14, r2=.010); k.ball(m, (x, y, .948), .016, 12)
        for x, y in ((-.62, 0), (-.46, -.28), (-.48, -.09), (-.47, .10), (-.44, .29), (-.24, -.20), (-.27, .02), (-.22, .22), (.02, -.27), (.06, .05), (.05, .30)): man(x, y, 'navy')
        for x, y in ((.62, .01), (.42, .30), (.47, .11), (.45, -.10), (.40, -.30), (.24, .17), (.20, -.07), (-.06, -.14), (-.34, -.14), (-.10, .33)): man(x, y, 'white')
        ring('tile.bad', .30, -.24, .030, .037, .8822); man(.30, -.24, 'glass.red'); man(.13, -.32, 'tile.bad'); k.tube('tile.bad', [(.30, -.24, .886), (.13, -.32, .886)], .0035, 6)
        k.tube('file.a', [(-.34, -.14, .90), (-.14, -.24, 1.02), (.13, -.32, .90)], .004, 6, n=10); k.ball('white', (-.14, -.24, 1.03), .016, 14)
    sub(k, (1.62, 3.30, 0), -10, table)
    whiteboard(k, 'board', 0, 'pitch.white'); k.box('white', (-.95, 4.55, .70), (.95, 5, .74), r=.005); [k.box('white', (x - .02, 4.55, 0), (x + .02, 5, .70), faces='xXy') for x in (-.9, .9)]; band(k, 'tile2', .86, 1, trim='steel'); band(k, 'tile2', .86, -1, trim='steel')
    spot(k, (-.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (1.0, 2.6, RH), (1.62, 3.30, .88), 24, 60); board(k, 'steel', 'slate.blue')
def racer(k, s):
    """Car 77 of the garage (car.py), s times as large. Its nose looks to -y."""
    for p in json.load(gzip.open(f'{HERE}/car.json.gz')): L = np.array(p['L']) * s; was, k.dens = k.dens, .34; k.add(p['mat'], np.array(p['P']) * s, p['N'], L * 0, p['T'], L.max(0), L); k.dens = was
    for x, y, w in ((.76, -1.7, .28), (.736, 1.7, .375)): [tyre(k, (d * x * s, y * s, .358 * s), .358 * s, w * s, 'x', 'yellow') for d in (-1, 1)]
def wheel(k, c, lean=24):
    """The wheel of a formula car on its stand: flat, with a dark middle full of knobs. Who drives looks to y."""
    c = np.array(c, float); a = np.radians(lean); up, n = np.array([0, np.sin(a), np.cos(a)]), np.array([0, -np.cos(a), np.sin(a)]); M, t = k.move; k.box('black', c + (-.11, .10, -.15), c + (.11, .34, .04), r=.012); k.move = (M @ np.stack([X, -n, up], 1), c @ M.T + t)
    k.tube('black', [(0, .01, 0), (0, .16, 0)], .03, 14); k.box('carbon', (-.115, -.012, -.062), (.115, .012, .070), r=.014)
    for s in (-1, 1): k.tube('leather.black', [(s * .09, 0, .078), (s * .135, 0, .082), (s * .150, 0, .03), (s * .142, 0, -.05), (s * .105, 0, -.082), (s * .06, 0, -.066)], .016, 10, n=4)
    k.plane('led3', (-.046, -.0125, .005), X, Z, .092, .046)
    for i, (x, z, m) in enumerate(((-.085, .045, 'led0'), (.085, .045, 'led2'), (-.085, .01, 'led1'), (.085, .01, 'led3'), (-.06, -.035, 'yellow'), (0, -.035, 'door2'), (.06, -.035, 'yellow'))): k.cyl(m, (x, -.020, z), .010 if i < 4 else .014, .009, 12, 'y', bevel=.002)
    k.move = (M, t)
def telemetry(k):   # the race engineer: car 77 in its box, the screens its numbers run over, what is said to it on the radio, and the five red lights
    floor(k, 'asphalt', 'white')
    for side in (-1, 1): band(k, 'navy', 1.0, side, 0); u = -Y * side; o = (side * R, RD if side > 0 else 0, 0); relief(k, 'door2', o, u, Z, [(0, 1.0, RD, .10, 0, .005)]); relief(k, 'yellow', o, u, Z, [(0, 1.14, RD, .06, 0, .005)])
    for z0, z1, m in ((0, 1.0, 'navy'), (1.0, 1.10, 'door2'), (1.14, 1.20, 'yellow')): k.plane(m, (-PANEL, RD - .004, z0), X, Z, 2 * PANEL, z1 - z0)
    n = 14; kerb = 2 * R / n
    for m, q in (('door2', 0), ('white', 1)): relief(k, m, (-R, .14, .012), X, Y, [(i * kerb, 0, kerb, .34, 0, .018) for i in range(q, n, 2)], dens=.6)      # the kerb at the way in
    # a strip of the flag along the top of the wall
    c = .11; k.plane('black', (-PANEL, RD - .004, RH - 2 * c), X, Z, 2 * PANEL, 2 * c); relief(k, 'white', (-PANEL, RD - .0045, RH - 2 * c), X, Z, [(i * c, (i % 2) * c, c, c, 0, .001) for i in range(int(2 * PANEL / c))], sides=False)
    desk(k, (0, 4.4), 2.5, .8, top='carbon', legs='steel'); k.tube('black', [(-.3, 4.78, .74), (-.3, 4.78, 2.16)], .024, 14)
    monitor(k, 'high', (-.3, 4.70, 1.745), .88, .495, None); monitor(k, 'low', (-.3, 4.70, 1.225), .88, .495, None); monitor(k, 'order', (.44, 4.70, 1.34), .445, .765, .74)
    keyboard(k, (-.20, 4.22, .74)); mouse(k, (.17, 4.20, .74)); keyboard(k, (.5, 4.24, .74), .36, .12); mug(k, (.80, 4.48, .74), 'door1'); headset(k, (1.02, 4.22, .80), -30, 'yellow'); wheel(k, (-.86, 4.22, .895)); stool(k, (-.55, 3.4))
    # what the engineer says to the driver: over the monitors, where a narrow window has it too
    x, z, w, h = -.05, 2.44, 1.30, .65; k.box('black', (x - w / 2 - .02, RD - .05, z - h / 2 - .02), (x + w / 2 + .02, RD, z + h / 2 + .02), r=.008, faces='xXyzZ'); screen(k, 'radio', (x, RD - .0515, z), w, h)
    # the five lights of the start
    k.box('black', (-2.52, RD - .05, 2.20), (-1.04, RD, 2.24), faces='xXyzZ')
    for i in range(5):
        x = -1.78 + (i - 2) * .31; k.box('black', (x - .12, RD - .11, 1.98), (x + .12, RD - .02, 2.46), r=.012, faces='xXyzZ')
        for z in (2.10, 2.34): k.tube('black', [(x, RD - .11, z), (x, RD - .15, z)], .100, 20); k.surf('lit.red', lambda u, v, x=x, z=z: (x + .088 * v * np.cos(2 * np.pi * u), RD - .128 + 0 * u, z + .088 * v * np.sin(2 * np.pi * u)), 20, 1, size=(.05, .05), away=(x, RD, z))
    lamps.append(dict(kind='area', at=world(k, (-1.78, RD - .24, 2.22)).tolist(), to=world(k, (-1.2, 2.2, 1.0)).tolist(), size=[1.4, .44], power=5, colour=(1, .12, .07), zone=k.zone))
    # the circuit of Shanghai, bent from a tube of light
    c = np.array(SHAPES['circuit']) * 1.66; o = np.array((1.80, RD - .075, 2.02)); k.tube('glow.red', [o + X * a + Z * b for a, b in c], .0135, 8, closed=True); [k.tube('black', [o + X * c[i][0] + Z * c[i][1], (o[0] + c[i][0], RD, o[2] + c[i][1])], .006, 6) for i in range(4, 150, 18)]; i = 139; d = c[i + 1] - c[i - 1]; d = np.array([-d[1], d[0]]) / np.hypot(*d); k.tube('glow.cool', [o + X * (c[i][0] - .07 * d[0]) + Z * (c[i][1] - .07 * d[1]), o + X * (c[i][0] + .07 * d[0]) + Z * (c[i][1] + .07 * d[1])], .009, 8)
    lamps.append(dict(kind='area', at=world(k, (1.8, RD - .25, 2.0)).tolist(), to=world(k, (1.8, 0, 1.6)).tolist(), size=[1.5, 1.2], power=8, colour=(1, .14, .08), zone=k.zone))
    # the car stands in its box
    def box(): racer(k, .74); relief(k, 'yellow', (-.95, -2.30, .0005), X, Y, [(0, 0, 1.9, .07, 0, .0012), (0, .07, .07, 3.6, 0, .0012), (1.83, .07, .07, 3.2, 0, .0012)], sides=False)
    sub(k, (1.78, 3.10, .012), -33, box)
    # the board that is held out to the driver
    k.box('black', (R - .05, 3.60, 1.26), (R, 4.56, 2.36), r=.006, faces='xyYzZ'); q = lambda y, z: (R - .0502, y, z)
    for j, w in enumerate(('p1', 'gap', 'box')): word(k, ('yellow', 'chalk', 'door2')[j], w, q(4.08, 2.175 - j * .36), -Y, Z, .42, thick=.006)
    relief(k, 'chalk', (R - .05, 4.49, 0), -Y, Z, [(0, 1.991, .82, .008, 0, .002), (0, 1.631, .82, .008, 0, .002)], sides=False)
    for i in range(3): tyre(k, (-R + .52, 1.15, .175 + i * .345), .36, .33, 'z', ('yellow', 'white', 'door2')[i])
    for i in range(2): tyre(k, (-R + .52, 2.1, .175 + i * .345), .36, .33, 'z', ('door2', 'yellow')[i])
    for j, y in enumerate((1.25, 2.15, 3.05)): tyre(k, (-R + .22, y, 1.95), .345, .30, 'x', ('door2', 'yellow', 'white')[j]); k.tube('black', [(-R, y, 1.95), (-R + .1, y, 1.95)], .03, 10)
    line(k, (-R + .05, .3, 2.72), (-R + .05, 4.7, 2.72), 'glow.red', power=11, colour=(1, .16, .10)); spot(k, (0, 3.0, RH), (.0, 4.5, .74), 30, 80); spot(k, (-.9, 2.0, RH), (-R + .3, 1.7, 1.2), 50, 80); spot(k, (-.6, .4, RH), (.9, 1.8, .3), 66, 70); spot(k, (1.0, 2.2, RH), (2.0, 3.3, .5), 60, 66); board(k, 'steel', 'slate.navy')
def jersey(k, c, m, num=None, seed=0):
    """A shirt on its hanger, seen from -y: two sheets of cloth that fall in folds."""
    o = np.array(c, float); r = np.random.default_rng(seed); ph = r.random(4) * 6
    def half(u): return .5 * np.abs(u)
    def sheet(u, v, s):
        x = (u - .5) * 2; t = v; w = .25 + .018 * np.sin(t * 5 + ph[0]) ; sleeve = np.clip((t - .70) / .30, 0, 1); reach = w + .20 * np.sin(np.pi * np.clip((t - .62) / .38, 0, 1)) ** .8 * (t > .62)
        px = x * reach; drop = .13 * np.clip(np.abs(x) - .45, 0, 1) ** 1.2 * (t > .6) * 1.35 + .05 * np.exp(-(x / .30) ** 2) * (t > .9) * 1.0
        z = -.70 + .70 * t - drop * np.clip((t - .6) / .2, 0, 1); body = np.sqrt(np.clip(1 - np.abs(x) ** 3.2, 0, 1))
        fold = .016 * np.sin(x * 9 + ph[1] + 1.5 * np.sin(t * 3)) * (1 - t) + .009 * np.sin(x * 17 + ph[2] + t * 3) * (1 - .6 * t)
        return (o[0] + px, o[1] + s * (.062 * body * (.75 + .25 * (1 - t)) + .004) + fold, o[2] + z)
    for s in (-1, 1): k.surf(m, lambda u, v, s=s: sheet(u, v, s), 36, 26, size=(.6, .7), away=o - Z * .35)
    k.tube('steel', [o + Z * .10 + X * .02, o + Z * .135, o + Z * .10 - X * .02, o + Z * .055, o + Z * .02], .003, 6, n=5); k.tube('veneer', [o - X * .2 - Z * .05, o + Z * .018, o + X * .2 - Z * .05], .010, 8, n=6)
# the ten of a line-up as BoostLab foresaw them: what each was worth, by how much he was to rise, how likely that was in a hundred, and what his card is made of
TEN = [(103, 0, 47, 'bronze'), (104, 1, 70, 'silver'), (112, 1, 70, 'silver'), (117, 1, 74, 'silver'), (111, 1, 76, 'silver'), (119, 1, 88, 'gold'), (112, 2, 89, 'gold'), (112, 2, 90, 'gold'), (117, 2, 90, 'gold'), (112, 2, 98, 'mint')]
RIM = lambda e, w=.70: sheet([(-w / 2 + e + .07, e), (w / 2 - e - .07, e), (w / 2 - e, e + .07), (w / 2 - e, .86 - e * .4), (w / 2 - e - .13, 1 - e), (-w / 2 + e + .13, 1 - e), (-w / 2 + e, .86 - e * .4), (-w / 2 + e, e + .07)])
def card(k, one, o, u, s):
    """A player's card of its own design, s high, standing on o and facing u x up."""
    worth, rise, chance, m = one; m = f'card.{m}'; u, o = np.array(u, float), np.array(o, float); dark = 'card.dark'
    cut(k, m, RIM(0), o, u, Z, s, 0, .030 * s); cut(k, dark, RIM(.030), o, u, Z, s, .030 * s, .004 * s); d = .034 * s
    a = np.linspace(0, 2 * np.pi, 25)[:-1]; head = sheet([(.10 + .092 * np.cos(t), .600 + .110 * np.sin(t)) for t in a]); t = np.linspace(0, np.pi, 19); bust = sheet([(.10 + .20 * np.sign(np.cos(q)) * np.abs(np.cos(q)) ** .62, .27 + .215 * np.sin(q) ** .8) for q in t])
    cut(k, m, head, o, u, Z, s, d, .012 * s); cut(k, m, bust, o, u, Z, s, d, .012 * s); at = lambda x, z: o + u * x * s + Z * z * s
    word(k, 'paper', f'n{worth}', at(-.255, .825), u, Z, .24 * s, d, .006 * s, False); word(k, 'lit.green' if rise else 'paper', f'plus{rise}', at(-.255, .44), u, Z, .19 * s, d, .006 * s, False)
    if rise: cut(k, 'lit.green', sheet([(-.255, .56), (-.125, .56), (-.19, .66)]), o, u, Z, s, d, .006 * s)
    relief(k, 'slate', o + np.cross(u, Z) * d, u, Z, [(-.27 * s, .115 * s, .54 * s, .07 * s, 0, .002)], dens=1); relief(k, 'lit.green', o + np.cross(u, Z) * (d + .002), u, Z, [(-.27 * s, .115 * s, .54 * s * chance / 100, .07 * s, 0, .002)], dens=1)
def dressing(k):    # BoostLab: whose card will rise? The ten of a line-up climb the wall the likelier it is, and one of them stands there alive
    floor(k, 'floor.dressing'); z = .0135
    # the floor is the pitch of its screen
    for i in range(0, 7, 2): k.plane('floor.stripe', (-R, .1 + i * .7, z), X, Y, 2 * R, .7)
    chalk = lambda q, e=.0006: relief(k, 'chalk', (0, 0, z + e), X, Y, q, sides=False); chalk([(-R + .95, .32, .05, RD - .32, 0, .0005), (R - .35, .32, .05, RD - .32, 0, .0005), (-R + 1.0, .32, 2 * R - 1.35, .05, 0, .0005), (-R + 1.0, 2.58, 2 * R - 1.35, .05, 0, .0005)])
    for r in (.92, .06): k.surf('chalk', lambda u, v: (.30 + (r - .05 * v) * np.cos(2 * np.pi * u), 2.605 + (r - .05 * v) * np.sin(2 * np.pi * u), z + .0016 + 0 * u), 56, 1, away=(0, 0, -5))
    x0, x1 = -R, -R + .62
    for i, y in enumerate((.35, 1.25, 2.15, 3.05, 3.95)): k.box('veneer.pale', (x0, y - .02, 0), (x1, y + .02, 2.45), r=.004, faces='XyYZ')
    for q, h in ((.42, .05), (2.45, .05)): k.box('veneer.pale', (x0, .33, q), (x1 + (.10 if q < 1 else 0), 3.97, q + h), r=.005, faces='XyYzZ')
    k.plane('veneer.pale', (x0 + .01, .35, 0), Y, Z, 3.6, 2.45); k.box('veneer.dark', (x0, .35, 0), (x1 - .06, 3.95, .42), faces='X')
    for i, y in enumerate((.8, 1.7, 2.6, 3.5)):
        k.tube('steel', [(x0 + .30, y - .43, 2.12), (x0 + .30, y + .43, 2.12)], .011, 10); sub(k, (x0 + .33, y, 1.98), 90, lambda i=i: jersey(k, (0, 0, 0), ('cloth.red', 'cloth.green', 'cloth.blue', 'cloth.red')[i], seed=i)); k.plane('glow.warm', (x0 + .5, y + .40, 2.446), X, -Y, .02, .8); lamps.append(dict(kind='line', at=world(k, (x0 + .52, y - .4, 2.43)).tolist(), to=world(k, (x0 + .52, y + .4, 2.43)).tolist(), size=.02, power=7, colour=(1, .84, .64), zone=k.zone))
        for s in (-.13, .13): k.surf('black' if i % 2 else 'white', lambda u, v, s=s, y=y: (x0 + .36 + .135 * np.cos(2 * np.pi * u) * np.sin(np.pi * v) * (1 + .1 * np.cos(2 * np.pi * u)), y + s + .048 * np.sin(2 * np.pi * u) * np.sin(np.pi * v), .07 + .47 + .055 * -np.cos(np.pi * v) * (1 - .35 * np.cos(2 * np.pi * u) * np.sin(np.pi * v)) - .015), 18, 9, away=(x0 + .36, y + s, .52))
    # five cards on either side of the board, each a step higher than the last, on a line of green light
    w, s, up = .405, .54, .10; x = lambda i: (-2.47 + i * w) if i < 5 else (.88 + (i - 5) * w); z = lambda i: 1.20 + i * up; line_ = []
    for i in range(10):
        card(k, TEN[i], (x(i), RD - .06, z(i)), X, s); k.box('bronze', (x(i) - w / 2 + .01, RD - .13, z(i) - .016), (x(i) + w / 2 - .01, RD, z(i)), r=.003, faces='xXyzZ'); line_.append((x(i) - w / 2, z(i) - .036, w, .014, 0, .136))
        if i not in (0, 5): line_.append((x(i) - w / 2 - .007, z(i - 1) - .036, .014, up + .014, 0, .136))
    relief(k, 'glow.green', (0, RD, 0), X, Z, line_)
    for a, b in ((0, 4), (5, 9)): lamps.append(dict(kind='line', at=world(k, (x(a) - .2, RD - .16, z(a) - .05)).tolist(), to=world(k, (x(b) + .2, RD - .16, z(b) - .05)).tolist(), size=.03, power=8, colour=(.25, 1, .55), zone=k.zone))
    # what it is about, in light over the board
    word(k, 'sign.green', 'live', (.07, RD - .05, 2.80), X, Z, .36, 0, .02); k.surf('lit.red', lambda u, v: (-.80 + .055 * v * np.cos(2 * np.pi * u), RD - .05 + 0 * u, 2.80 + .055 * v * np.sin(2 * np.pi * u)), 20, 1, size=(.05, .05), away=(-.8, RD, 2.8))
    lamps.append(dict(kind='line', at=world(k, (-.75, RD - .12, 2.80)).tolist(), to=world(k, (.80, RD - .12, 2.80)).tolist(), size=.03, power=7, colour=(.25, 1, .55), zone=k.zone))
    # and the likeliest of them as large as life: his card is alive (house and page: BoostCard.jsx)
    def best():
        s = 1.46; k.box('card.deep', (-.56, -.30, 0), (.56, .30, .26), r=.008, faces='xXyYZ'); relief(k, 'glow.green', (-.56, -.30, 0), X, Z, [(.02, .222, 1.08, .012, 0, .002)], sides=False); k.box('bronze', (-.42, -.05, .26), (.42, .09, .285), r=.003)
        o = np.array((0, 0, .28)); cut(k, 'card.mint', RIM(0), o, X, Z, s, 0, .05); cut(k, 'card.deep', RIM(.022), o, X, Z, s, .05, .004); screen(k, 'card', (0, -.056, .28 + .4875 * s), .54 * s, .865 * s); cut(k, 'card.mint', RIM(0), o + Y * .002, -X, Z, s, 0, 0)
    sub(k, (1.74, 3.72, .012), -18, best); ball(k, (.88, 3.45, .122), seed=4); lamps.append(dict(kind='area', at=world(k, (1.60, 3.26, .32)).tolist(), to=world(k, (1.74, 3.7, 1.4)).tolist(), size=[.9, .12], power=5, colour=(.3, 1, .6), zone=k.zone))
    whiteboard(k, 'board', 0, 'pitch.green'); band(k, 'card.deep', .86, 1, trim='bronze'); spot(k, (-.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (-.3, 3.0, RH), (-1.7, 5, 1.7), 44, 62); spot(k, (.3, 3.0, RH), (1.7, 5, 2.1), 40, 62); spot(k, (.5, 2.2, RH), (1.74, 3.72, 1.0), 44, 52); board(k, 'bronze', 'slate.green')
def pitch(k):       # the new trait: with his back to the goal the striker sends the ball on with his heel, and it finds the one who runs behind him
    floor(k, 'moss.turf', 'white'); n = 9; gy0, gy1, gh, x = .55, 3.35, 1.55, -R + .95
    for p in ([(x, gy0, 0), (x, gy0, gh)], [(x, gy1, 0), (x, gy1, gh)], [(x, gy0 - .03, gh), (x, gy1 + .03, gh)]): k.tube('white', p, .035, 16)
    for y in (gy0, gy1): k.tube('white', [(x, y, gh), (x - .45, y, gh - .05), (-R + .12, y, .02)], .016, 10); k.tube('white', [(x, y, .02), (-R + .12, y, .02)], .016, 10)
    k.tube('white', [(-R + .12, gy0, .02), (-R + .12, gy1, .02)], .016, 10)
    for i in range(20): y = gy0 + (gy1 - gy0) * i / 19; k.tube('net', [(x, y, gh), (x - .45, y, gh - .05), (-R + .12, y, .02)], .0032, 4)
    for i in range(13): t = i / 12; p = np.array([x, 0, gh]) * (1 - t * 3) + np.array([x - .45, 0, gh - .05]) * t * 3 if t < 1 / 3 else np.array([x - .45, 0, gh - .05]) * (1 - (t - 1 / 3) * 1.5) + np.array([-R + .12, 0, .02]) * (t - 1 / 3) * 1.5; k.tube('net', [p + Y * gy0, p + Y * gy1], .0032, 4)
    relief(k, 'chalk', (-R, .1, .0145), X, Y, [(.55, 0, .06, RD - .1, 0, .0005), (2 * R - .6, 0, .06, RD - .1, 0, .0005)] + [(.61, .1, 2 * R - 1.21, .06, 0, .0005)], sides=False)
    stands, f = np.array((1.97, 3.85, 0)), .84      # where he stands, and how large all of it is: so that a narrow window has all three
    def scene():
        at = np.array((2.42, 3.62, .0)); z, far = .0135, 1.30
        # the half round behind him, as on its drawing: only from here the trait comes off
        a = np.linspace(0, np.pi, 49); cut(k, 'zone', sheet([(-far * np.sin(q), far * np.cos(q)) for q in a]), (at[0], at[1], z), X, Y, thick=0, dens=.8); edge = lambda a, b, q0, q1, m='chalk', n=40: k.surf(m, lambda u, v: (at[0] - (a + (b - a) * v) * np.sin(q0 + (q1 - q0) * u), at[1] + (a + (b - a) * v) * np.cos(q0 + (q1 - q0) * u), z + .001 + 0 * u), n, 1, away=(at[0], at[1], -5)); edge(far - .03, far + .03, 0, np.pi)
        for i in range(1, 12): q = np.pi * i / 12; edge(far - (.16 if i % 3 else .28), far - .04, q - .008, q + .008, n=1)
        relief(k, 'chalk', (at[0] - .03, at[1] - far, z + .0012), X, Y, [(0, 0, .05, 2 * far, 0, .0005)], sides=False)
        word(k, 'sheet.dark', 'half', (at[0] - .60, at[1] - .70, z + .0012), X, Y, .52, 0, 0)
        def man(name, c, turn, shirt, num, x, h):
            def draw():
                q = SHAPES['figures'][name]; cut(k, 'sheet.dark', q['body'], (0, 0, .012), X, Z, 1, -.007, .014, .8); k.box('steel.dark', (-.42, -.13, 0), (.42, .13, .012), r=.003, faces='xXyYZ')
                for l, m, d in (('socks', shirt, .007), ('shorts', 'white', .007), ('shirt', shirt, .009)): cut(k, m, q[l], (0, 0, .012), X, Z, 1, d, .003, .8)
                word(k, 'white', num, (x, 0, h), X, Z, .27, .012, .002)
            sub(k, c, turn, draw)
        man('striker', (at[0], at[1], .012), 4, 'shirt.red', 'n9', .09, 1.27); man('runner', (at[0] - 1.27, at[1] + .10, .012), -6, 'shirt.red', 'n10', -.08, 1.24); man('defender', (at[0] - .66, at[1] + .86, .012), 4, 'shirt.blue', 'n4', .0, 1.28)
        # from his heel the ball goes back to the one who runs
        p0, p1, p2 = np.array((at[0] - .56, .34)), np.array((at[0] - 1.10, 1.28)), np.array((at[0] - 1.74, .36)); t = np.linspace(.08, .90, 25)[:, None]; p = p0 * (1 - t) ** 2 + 2 * p1 * t * (1 - t) + p2 * t * t; d = np.gradient(p, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); n = np.stack([-d[:, 1], d[:, 0]], 1); w = np.linspace(.030, .062, 25)[:, None]
        tip = sheet([p[-1] + n[-1] * .15, p[-1] - n[-1] * .15, p[-1] + d[-1] * .24]); tip['P'] = np.array(tip['P']); q = np.cross(*(np.r_[e, 0] for e in (tip['P'][1] - tip['P'][0], tip['P'][2] - tip['P'][0])))[2]; tip['T'] = tip['T'] if q > 0 else [(0, 2, 1)]
        o = (0, at[1] - .22, 0); i = np.arange(24); T = np.concatenate([np.stack([i + 25, i, i + 1], 1), np.stack([i + 25, i + 1, i + 26], 1)]); P = np.concatenate([p + n * w, p - n * w]); g = lambda t: np.cross(np.r_[P[t[1]] - P[t[0]], 0], np.r_[P[t[2]] - P[t[0]], 0])[2]; T = T if g(T[0]) > 0 else T[:, ::-1]
        cut(k, 'white', dict(P=P, T=T), o, X, Z, 1, 0, .012, .8); cut(k, 'white', tip, o, X, Z, 1, 0, .012, .8)
        for j in (4, 20): k.tube('steel', [(p[j][0], at[1] - .228, .012), (p[j][0], at[1] - .228, p[j][1] - .04)], .004, 6)
        ball(k, (at[0] - .55, at[1] - .03, .335), .11, seed=3); k.tube('steel', [(at[0] - .55, at[1] - .03, .012), (at[0] - .55, at[1] - .03, .24)], .004, 6); ball(k, (at[0] - 1.86, at[1] - .22, .122), .11, seed=6)
    at = np.array((2.42, 3.62, 0)); sub(k, stands - f * at + Z * .012 * (1 - f), 0, scene, f)
    # the emblem of the trait, in brass, among the seventeen there were
    hexa = lambda s: sheet([(s * np.sin(-q), s * np.cos(q)) for q in np.arange(6) * np.pi / 3]); o = np.array((1.73, RD, 2.20)); cut(k, 'bronze', hexa(.50), o, X, Z, 1, 0, .03); cut(k, 'gold', hexa(.465), o, X, Z, 1, .03, .03); cut(k, 'gold.pale', hexa(.43), o, X, Z, 1, .06, .004); cut(k, 'sheet.dark', SHAPES['emblem'], o + X * .02, X, Z, .87, .064, .016, .8)
    r = .168; far_ = lambda p: max(abs(p[0]), abs(p[0] * .5 + p[1] * .866), abs(p[0] * .5 - p[1] * .866)); cells = [np.array((i * r * 1.9 + (j % 2) * r * .95, j * r * 1.645)) for j in range(-4, 5) for i in range(-4, 5)]; cells = sorted((c for c in cells if far_(c) > .433 + r * .866 + .012 and abs(c[0]) < .86 and -.66 < c[1] < .68), key=lambda c: (round(float(np.hypot(*c)), 3), -c[1], c[0]))[:17]; cells.sort(key=lambda c: (-c[1], c[0]))
    # what each of them is for: getting past, finishing, strength, passing, defending, keeping
    a = np.linspace(0, 2 * np.pi, 17)[:-1]; dot = lambda x, y, r: sheet([(x + r * np.cos(q), y + r * np.sin(q)) for q in a]); rect = lambda x, y, w, h: sheet([(x - w / 2, y - h / 2), (x + w / 2, y - h / 2), (x + w / 2, y + h / 2), (x - w / 2, y + h / 2)]); arrow = lambda x: sheet([(x - .30, -.34), (x + .02, 0), (x - .30, .34), (x - .12, .34), (x + .20, 0), (x - .12, -.34)])
    past = [dict(P=[(x - .28, -.36), (x - .06, -.36), (x + .22, 0), (x - .06, 0)], T=[(0, 1, 2), (0, 2, 3)]) for x in (-.14, .20)] + [dict(P=[(x - .06, 0), (x + .22, 0), (x - .06, .36), (x - .28, .36)], T=[(0, 1, 2), (0, 2, 3)]) for x in (-.14, .20)]
    SIGN = dict(past=past, finish=[rect(-.36, -.02, .09, .62), rect(.36, -.02, .09, .62), rect(0, .29, .81, .09), dot(0, -.17, .15)], strong=[sheet([(-.06, .46), (-.26, -.06), (.06, -.06)]), sheet([(.06, -.46), (.26, .06), (-.06, .06)])], give=[dot(-.28, -.16, .15), rect(.06, .10, .34, .12), sheet([(.18, -.12), (.46, .10), (.18, .32)])], guard=[sheet([(-.34, .36), (-.34, .0), (-.22, -.26), (0, -.44), (.22, -.26), (.34, .0), (.34, .36)])], keep=[rect(0, -.14, .46, .44), *[rect(-.18 + .12 * i, .22 + (.05 if 0 < i < 3 else 0), .095, .34) for i in range(4)], rect(.31, -.04, .12, .26)])
    for c, kind in zip(cells, ['past'] * 3 + ['finish'] * 3 + ['strong'] * 2 + ['give'] + ['guard'] * 5 + ['keep'] * 3):
        q = o + X * c[0] + Z * c[1]; cut(k, 'bronze', hexa(r), q, X, Z, 1, 0, .018); cut(k, 'badge', hexa(r - .018), q, X, Z, 1, .018, .003)
        for g in SIGN[kind]: cut(k, 'sheet.dark', g, q, X, Z, r, .021, .002)
    # the proposal itself: its fifteen pages on the wall
    w, h, gap = .58, .326, .055; page = lambda i: (-2.62 + (i % 3) * (w + gap), 2.60 - (i // 3) * (h + gap)); by = {}
    def on(i, m, x, y, a, b, d=.0005): X0, Z0 = page(i); by.setdefault((m, d), []).append((X0 + x * w, Z0 + y * h, a * w, b * h, .008, .008 + d))
    relief(k, 'slide', (0, RD - .004, 0), X, Z, [(*page(i), w, h, 0, .008) for i in range(15)])
    for i in range(15):
        if i == 0: on(i, 'zone', .08, .42, .50, .13); on(i, 'sheet.pale', .08, .26, .34, .05); continue
        on(i, 'zone', .08, .80, .22 + .07 * (i * 5 % 4), .075)
        if i % 5 == 1: [on(i, 'sheet.pale' if j else 'zone', .10 + .16 * j, .14, .10, (.52, .38, .30, .22, .16)[j]) for j in range(5)]
        elif i % 5 == 3: on(i, 'moss.turf', .08, .12, .40, .58); [on(i, 'sheet.pale', .54, .60 - .17 * j, .36, .06) for j in range(4)]; on(i, 'chalk', .20, .58, .16, .02, .001); on(i, 'chalk', .27, .36, .02, .03, .001)
        elif i % 5 == 4: [on(i, 'night.band', .08 + .29 * j, .14, .26, .52) for j in range(3)]; [on(i, 'sheet.pale', .11 + .29 * j, .48 - .12 * l, .20 - .05 * (l == 2), .04, .001) for j in range(3) for l in range(3)]
        else: [on(i, 'sheet.pale', .08, .62 - .13 * j, (.80, .68, .76, .42)[(j + i) % 4], .05) for j in range(4)]
    for (m, d), q in by.items(): relief(k, m, (0, RD - .004, 0), X, Z, q, dens=.3, sides=False)
    X0, Z0 = page(0); cut(k, 'gold', hexa(.085), (X0 + w * .78, RD - .012, Z0 + h * .48), X, Z, 1, 0, .002)
    # the boards at the touchline
    k.box('black', (R - .26, .30, 0), (R - .20, 4.70, .86), r=.006, faces='xXyYZ'); relief(k, 'zone', (R - .26, 4.70, 0), -Y, Z, [(.03, .03, 4.34, .05, 0, .002), (.03, .78, 4.34, .05, 0, .002)], sides=False)
    for y in (3.55, 1.45): word(k, 'zone', 'linker', (R - .2605, y, .43), -Y, Z, .50, thick=.005)
    for y in (.9, 2.5, 4.1): k.box('steel', (R - .20, y - .02, 0), (R - .02, y + .02, .03), faces='xXyYZ')
    whiteboard(k, 'board', 0, 'pitch.white'); spot(k, (-.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (.9, 3.3, RH), (1.73, 5, 2.2), 36, 54); spot(k, (-.9, 3.3, RH), (-1.7, 5, 1.9), 34, 56); spot(k, (.3, 2.0, RH), (stands[0] - .45, stands[1], .7), 58, 70); board(k, 'white', 'slate.turf')
def office(k):      # the school record tool: a teacher's desk before a sheet of squared paper as large as the wall
    floor(k, 'oak.floor', 'brass')
    for z in (1.42, 1.92):
        k.box('veneer', (-R, .5, z - .035), (-R + .32, 3.9, z), r=.005, faces='XyYzZ')
        for i, y in enumerate((.55, 1.65, 2.75)): sub(k, (-R + .30, y, z), 90, lambda i=i, z=z: binders(k, 0, 1.04, 0, 0, ['book.a', 'book.b', 'book.c', 'book.d'], h=.33, seed=int(z * 10) + i, gap=.05))
    k.box('veneer', (-R, .5, .0), (-R + .46, 4.1, .80), r=.005, faces='XyYZ')
    for y in (1.4, 2.3, 3.2): k.box('black', (-R + .458, y - .004, .03), (-R + .462, y + .004, .77), faces='XyY')
    for y in (1.32, 2.22, 3.12): k.box('bronze', (-R + .46, y - .005, .5), (-R + .478, y + .005, .62))
    k.cyl('white', (-R, 4.45, 2.35), .17, .03, 40, axis='x', bevel=.006); k.tube('black', [(-R + .034, 4.45, 2.35), (-R + .034, 4.52, 2.42)], .005, 6); k.tube('black', [(-R + .034, 4.45, 2.35), (-R + .034, 4.43, 2.47)], .0035, 6)
    # the sheet: two pupils' records, in which one sentence stands twice, and the squares past the limit are red
    g, gap, x0, top = .25, .045, -2.5, 2.90; row = lambda j: top - .13 - (j + 1) * (g + gap) + gap; k.box('paper.sheet', (-2.62, RD - .022, .46), (2.62, RD, top), r=.002, faces='xXyzZ'); o = (x0, RD - .0222, 0); twice = '모둠 활동에서 친구의 의견을 끝까지 듣고 차분하게 정리함.'
    text = [' ' + twice + ' 맡은 역할을 성실히 하며 질문이 많음.', ' 수업 시간에 배운 내용을 스스로 정리하고 발표함. ' + twice]; cells, j0 = [], 0
    for t in text:
        a = t.index(twice)
        for i, ch in enumerate(t): cells.append((i % 20, j0 + i // 20, ch, a <= i < a + len(twice)))
        j0 += -(-len(t) // 20)
    rows = 8; over_ = 5 * 20 + 13; relief(k, 'mark.pink', o, X, Z, [(i * g, row(j), g, g, 0, .0006) for i, j, ch, twin in cells if twin and j * 20 + i < over_], sides=False); relief(k, 'mark.red', o, X, Z, [(i * g, row(j), g, g, 0, .0006) for j in range(rows) for i in range(20) if j * 20 + i >= over_], sides=False)
    relief(k, 'squares', o, X, Z, [q for j in range(rows) for q in [(0, row(j) - .003, 20 * g, .006, 0, .0011), (0, row(j) + g - .003, 20 * g, .006, 0, .0011)] + [(i * g - .003, row(j), .006, g, 0, .0011) for i in range(21)]], dens=.2, sides=False)
    P, T, m = [], [], 0
    for i, j, ch, _ in cells:
        if ch == ' ': continue
        q = SHAPES['written'][ch]; p = np.array(q['P']); s = .30; mid = (p.max(0) + p.min(0)) / 2 if ch != '.' else np.array([.35, .30]); P.append((p - mid) * s + [(i + .5) * g, row(j) + g / 2]); T.append(np.array(q['T']) + m); m += len(p)
    cut(k, 'ink', dict(P=np.concatenate(P), T=np.concatenate(T)), o, X, Z, 1, .0017, 0, .2)
    i, j = over_ % 20, over_ // 20; relief(k, 'pencil', o, X, Z, [(i * g - .012, row(j) - .03, .024, g + .06, 0, .006)]); [k.cyl('brass', (sx * 2.5, RD - .03, top - .07), .022, .012, 16, 'y', bevel=.004) for sx in (-1, 1)]
    # the red pencil it is corrected with
    a, b = np.array((2.28, 4.02, .03)), np.array((3.12, 4.80, 2.74)); d = (b - a) / np.linalg.norm(b - a); l = np.linalg.norm(b - a); k.tube('graphite', [a, a + d * .09], [.004, .030], 12); k.tube('veneer.pale', [a + d * .09, a + d * .33], [.030, .105], 12); k.tube('pencil', [a + d * .33, a + d * (l - .34)], .105, 6); k.tube('brass', [a + d * (l - .34), a + d * (l - .29), a + d * (l - .28), a + d * (l - .17)], [.107, .110, .106, .110], 20); k.tube('mark.pink', [a + d * (l - .17), a + d * (l - .03), a + d * l], [.103, .101, .06], 20); k.surf('mark.pink', lambda u, v: tuple(b[i] + .06 * v * (np.cos(2 * np.pi * u) * X[i] + np.sin(2 * np.pi * u) * np.cross(d, X)[i]) for i in range(3)), 20, 1, away=a)
    desk(k, (0, 4.35), 2.1, .85, top='veneer.pale')
    # the laptop: its screen leans back a little
    a = np.radians(14); y0 = 4.42; k.box('steel', (-.175, y0 - .25, .74), (.175, y0, .754), r=.005); k.plane('black', (-.15, y0 - .125, .7548), X, Y, .30, .105); k.plane('steel', (-.05, y0 - .24, .7548), X, Y, .1, .07)
    for j in range(5):
        for i in range(13): k.plane('key', (-.147 + i * .0228, y0 - .121 + j * .0205, .7556), X, Y, .0195, .0172)
    w, h = .332, .2075; up = np.array([0, np.sin(a), np.cos(a)]); c = np.array([0, y0 + .006, .762]) + up * (h / 2 + .008); n = np.array([0, np.cos(a), -np.sin(a)])
    M, o = k.move; q = np.stack([X, n, up], 1); k.move = (M @ q, c @ M.T + o); k.box('black', (-.175, 0, -h / 2 - .01), (.175, .006, h / 2 + .01), r=.0025); k.move = (M, o); screen(k, 'laptop', c - n * .0008, w, h, lean=14)
    r = np.random.default_rng(8)
    for i in range(14): k.box('paper', (-.78 + r.uniform(-.006, .006), 4.18 + r.uniform(-.006, .006), .74 + i * .0062), (-.48 + r.uniform(-.006, .006), 4.60, .745 + i * .0062), faces='xXyYZ')
    mug(k, (.42, 4.5, .74), 'white'); lampstand(k, (.78, 4.55, .74), 'cone', 200); stool(k, (.0, 3.4)); k.box('book.a', (.50, 4.14, .74), (.72, 4.34, .752), r=.003)
    band(k, 'board.green', .86, 1, trim='veneer'); spot(k, (-.9, 2.6, RH), (-R + .2, 2.4, 1.3), 40, 90); spot(k, (.2, 3.0, RH), (.1, 4.4, .74), 24, 80); spot(k, (-.5, 2.5, RH), (-1.3, 5, 2.0), 40, 64); spot(k, (.5, 2.5, RH), (1.3, 5, 2.0), 40, 64); board(k, 'veneer', 'slate.green')
def cartridge(k, c, m, seed, lean=0):
    """A game cartridge that stands at c: its label with a name, and a small creature of squares on it, each one different."""
    w, h, d = .178, .232, .026; x, y, z = c
    a = np.radians(lean); up = np.array([0, np.sin(a), np.cos(a)]); n = np.array([0, np.cos(a), -np.sin(a)]); M, o = k.move; q = np.stack([X, n, up], 1); k.move = (M @ q, np.array(c, float) @ M.T + o)
    k.box('black', (-w / 2, 0, 0), (w / 2, d, h), r=.008); k.plane('paper', (-w * .41, -.0008, h * .765), X, Z, w * .82, h * .17); k.plane(m, (-w * .41, -.0008, h * .20), X, Z, w * .82, h * .565)
    k.plane('file.d', (-w * .26, -.0014, h * .828), X, Z, w * .52, h * .04)
    r = np.random.default_rng(seed); s = .0135
    for j in range(6):
        for i in range(4):
            if r.random() < (.85 if 1 <= j <= 4 and i < 3 else .42):
                eye = j == 3 and i == 1
                for t in ((-1, 1) if i else (1,)): k.plane('paper' if eye else 'slate.night', (t * i * s - s / 2, -.0016, h * .30 + j * s * 1.1), X, Z, s * 1.09, s * 1.09)
    k.box('rubber', (-w * .16, -.003, h * .09), (w * .16, 0, h * .15), r=.001, faces='xXyzZ'); k.move = (M, o)
def console(k, c, w=1.64, h=.70, d=.075):
    """A hand-held game console as large as a picture: its screen, a cross and a stick on the left, two buttons and a row of holes for the sound on the right."""
    x, y, z = c; sw, sh = .92, .575; g = (w - sw) / 2
    k.box('console', (x - w / 2, y, z - h / 2), (x + w / 2, y + d, z + h / 2), r=.05); k.box('black', (x - sw / 2 - .045, y - .006, z - sh / 2 - .04), (x + sw / 2 + .045, y + .02, z + sh / 2 + .04), r=.012, faces='xXyzZ')
    screen(k, 'laptop', (x, y - .0075, z), sw, sh)
    l, r_ = x - sw / 2 - .045 - (g - .045) / 2, x + sw / 2 + .045 + (g - .045) / 2; f = y - .012
    for a, b in ((.032, .096), (.096, .032)): k.box('black', (l - a, f, z + .10 - b), (l + a, y + .01, z + .10 + b), r=.008, faces='xXyzZ')
    k.cyl('black', (l, f - .012, z - .15), .062, .03, 40, axis='y', bevel=.012); k.cyl('rubber', (l, f - .018, z - .15), .040, .01, 32, axis='y', bevel=.004)
    for dx, dz, m in ((.052, .135, 'button.a'), (-.052, .055, 'button.b')): k.cyl(m, (r_ + dx, f - .006, z + dz), .050, .03, 40, axis='y', bevel=.009)
    for i in range(3): k.box('black', (r_ - .07 + i * .052, f + .006, z - .20), (r_ - .05 + i * .052, y + .01, z - .09), r=.004, faces='xXyzZ')
    for s in (-1, 1): k.box('steel', (x + s * .42 - .03, y + d, z - .12), (x + s * .42 + .03, RD, z + .12), faces='xXzZ')
def planets(k):     # the skill collection, as it was and as it is: on the left its planets, and on the wall one looks at the console its skills are played on
    floor(k, 'floor.planets', 'steel')
    for q in (.62, 1.08, 1.56): k.surf('orbit', lambda u, v, q=q: (-1.75 + (q + .012 * v) * np.cos(2 * np.pi * u), 3.10 + (q + .012 * v) * np.sin(2 * np.pi * u), .0134 + 0 * u), 72, 1, size=(4, .02), away=(-1.75, 3.1, -5))
    for c, r, m in (((-1.75, 3.75, 2.38), .40, 'planet.sand'), ((-2.55, 4.35, 1.62), .17, 'planet.blue'), ((-2.75, .55, 2.35), .22, 'planet.teal'), ((-.72, 4.3, 2.72), .10, 'planet.violet'), ((-2.2, 1.9, 2.78), .15, 'planet.red'), ((-2.85, 3.3, 2.72), .12, 'planet.grey')):
        k.ball(m, c, r, 48, uvs=(1, 1)); k.tube('steel', [(c[0], c[1], c[2] + r), (c[0], c[1], over(c[0]))], .0015, 4)
    o = np.array((-1.75, 3.75, 2.38)); e1, e2 = np.array([.94, .30, .16]), np.array([-.28, .92, -.28]); e1 /= np.linalg.norm(e1); e2 = e2 - e1 * (e2 @ e1); e2 /= np.linalg.norm(e2)
    for q0, q1, m in ((.52, .63, 'planet.ring'), (.65, .73, 'planet.ring')):
        for f in (False, True): k.surf(m, lambda u, v: tuple(o[j] + (q0 + (q1 - q0) * v) * (np.cos(2 * np.pi * u) * e1[j] + np.sin(2 * np.pi * u) * e2[j]) + (.001 if f else -.001) * np.cross(e1, e2)[j] for j in range(3)), 72, 1, away=o - np.cross(e1, e2) * (5 if f else -5))
    # a telescope on three legs
    p = np.array((-2.05, 4.05, 1.18)); d = np.array((-.52, .42, .74)); d /= np.linalg.norm(d)
    for a in (0, 2.1, 4.2): k.tube('veneer', [p - Z * .03, (p[0] + .34 * np.cos(a), p[1] + .34 * np.sin(a), 0)], [.018, .012], 8)
    k.ball('bronze', p, .04, 14); k.tube('white', [p - d * .30, p + d * .45], .055, 24); k.tube('black', [p + d * .45, p + d * .56], .062, 24); k.tube('black', [p - d * .38, p - d * .30], .04, 20); k.tube('bronze', [p - d * .46, p - d * .38], .02, 14)
    # the console, its cartridges on a ledge over it, and a few more on the low chest under it
    console(k, (.62, 4.84, 1.38)); k.box('white', (-.62, RD - .11, 1.935), (1.86, RD, 1.965), r=.004, faces='xXyzZ')
    for i in range(9): cartridge(k, (-.47 + i * .2725, RD - .085, 1.965), f'cart.{i}', 20 + i, 7)
    for z, x0, many, seed in ((2.32, -.70, 13, 3), (2.64, -.70, 13, 8)): k.box('white', (x0 - .06, RD - .11, z - .03), (x0 + many * .262 - .03, RD, z), r=.004, faces='xXyzZ'); shelf_of(k, x0, z, many, .262, seed)
    for z, seed in ((.62, 15), (.96, 22), (1.30, 31), (1.64, 40)): k.box('white', (1.78, RD - .11, z - .03), (2.70, RD, z), r=.004, faces='xXyzZ'); shelf_of(k, 1.83, z, 4, .222, seed)
    k.box('white', (-.38, RD - .46, .06), (1.62, RD - .01, .50), r=.008, faces='xXyZ'); k.box('black', (-.33, RD - .41, 0), (1.57, RD - .03, .06), faces='xXy')
    for q in (.287, .953): k.plane('black', (q - .002, RD - .4604, .08), X, Z, .004, .40)
    for i, (x, t) in enumerate(((.02, 9), (.30, -6), (1.30, 14))): sub(k, (x, RD - .25, .50), t, lambda: cartridge(k, (0, 0, 0), f'cart.{(3, 6, 4)[i]}', 40 + i, 12))
    stool(k, (.35, 3.2)); stool(k, (1.05, 3.35)); band(k, 'night.band', .86, 1, trim='steel'); band(k, 'night.band', .86, -1, trim='steel')
    line(k, (-R + .1, RD - .03, .80), (-.42, RD - .03, .80), 'glow.teal', power=12, colour=(.16, .78, .95)); r = np.random.default_rng(5)
    for i in range(60): x, y = -r.uniform(.9, 2.8), r.uniform(-.6, RD - .2); s = .007 + .012 * r.random() ** 3; k.plane('glow.star', (x, y, over(x) - .03), -X, Y, s, s)
    spot(k, (-.6, 2.6, RH), (-1.75, 3.75, 2.38), 26, 50); spot(k, (.5, 2.6, RH), (.62, 4.9, 1.75), 34, 74); spot(k, (-.5, 2.3, RH), (-R, 2.35, 1.5), 22, 80); board(k, 'bronze', 'slate.night')

def showcase(k):    # the room of every project that has no furnishing of its own: a large screen, and three plain solids in its colour
    k.box('black', (-.88, RD - .05, .98), (.88, RD, 2.10), r=.006); screen(k, 'main', (0, RD - .052, 1.54), 1.70, 1.0625)
    k.box('veneer', (-1.25, RD - .42, .42), (1.25, RD, .47), r=.005, faces='xXyzZ'); binders(k, -1.15, -.35, RD - .33, .47, ['book.c', 'file.d', 'paper'], h=.24, d=.2, seed=61)
    for i, (y, h) in enumerate(((.9, .95), (2.3, .70), (3.7, 1.15))):
        x = -R + .62; k.box('white', (x - .24, y - .24, 0), (x + .24, y + .24, h), r=.006, faces='xXyYZ')
        if i == 0: k.ball('own', (x, y, h + .19), .19, 40)
        elif i == 1: sub(k, (x, y, h), 28, lambda: k.box('own', (-.16, -.16, 0), (.16, .16, .32), r=.008))
        else: k.lathe('own', [(0, 0), (.18, 0), (.18, .004), (.004, .38), (0, .38)], 48, 'z', (x, y, h))
        spot(k, (0, y - .4, 0), (x, y, h), 34, 42)
    k.box('veneer', (-.75, 2.9, .38), (.75, 3.3, .44), r=.008); [k.box('bronze', (q - .03, 2.95, 0), (q + .03, 3.25, .38), r=.004, faces='xXyY') for q in (-.6, .6)]
    spot(k, (-.45, 2.4, RH), (0, 5, 1.55), 30, 62); spot(k, (.45, 2.4, RH), (0, 5, 1.0), 30, 62); board(k, 'bronze', 'slate')
FURNISH = [voice, checks, telemetry, dressing, pitch, office, planets, showcase]

PANEL = 2.75        # half the width of the painted wall a room's work hangs on
def sitting(k, off=0):     # the lounge: the career on the far wall, the certificates in frames, and who lives here
    x0, far, y = 2.4 + off, XB + off, 0; a, b = y - R, y + R
    k.box('rug', (x0 + 1.0, y - 1.75, 0), (x0 + 4.2, y + 1.75, .014), faces='xXyYZ')
    def sofa(c, turn, w=2.3, m='linen'):
        k.at((c[0], c[1], 0), turn); d = .88; k.box('bronze', (-w / 2 + .05, -d / 2 + .05, .06), (w / 2 - .05, d / 2 - .05, .10), faces='xXyYz')
        n = int(round(w / 1.0))
        for i in range(n): q = (w - .3) / n; k.box(m, (-w / 2 + .15 + q * i + .004, -d / 2, .20), (-w / 2 + .15 + q * (i + 1) - .004, d / 2 - .22, .42), r=.045); k.box(m, (-w / 2 + .15 + q * i + .006, d / 2 - .30, .40), (-w / 2 + .15 + q * (i + 1) - .006, d / 2 - .10, .74), r=.05)
        k.box(m, (-w / 2, -d / 2 + .02, .10), (w / 2, d / 2, .22), r=.03); k.box(m, (-w / 2, d / 2 - .14, .12), (w / 2, d / 2, .66), r=.04)
        for s in (-1, 1): k.box(m, (s * w / 2 - (.15 if s > 0 else 0), -d / 2 + .01, .12), (s * w / 2 + (.15 if s < 0 else 0), d / 2, .55), r=.04)
        k.home()
    sofa((x0 + 3.9, y), -90, 2.9); sofa((x0 + 2.25, y + 1.85), 0, 1.7, 'leather')
    k.box('granite', (x0 + 1.75, y - .75, .10), (x0 + 2.75, y + .55, .33), r=.012); k.box('bronze', (x0 + 1.9, y - .6, 0), (x0 + 2.6, y + .4, .10), faces='xXyY')
    k.box('book.b', (x0 + 2.0, y - .35, .33), (x0 + 2.3, y - .12, .352), r=.003); k.box('white', (x0 + 2.02, y - .34, .352), (x0 + 2.29, y - .13, .37), r=.003); k.lathe('black', [(0, 0), (.09, 0), (.15, .05), (.14, .05), (.085, .01), (0, .01)], 32, 'z', (x0 + 2.35, y + .2, .33))
    # a shelf the length of the wall, with what has been worked at
    k.box('veneer.dark', (far - .42, a + .5, .42), (far, b - .5, .48), r=.004, faces='xyYzZ')
    k.move = (np.array([[0, 1, 0], [-1, 0, 0], [0, 0, 1]], float), np.array((far - .34, b - .7, .48)))
    for i, x in enumerate((0.0, 2.2, 4.3)): binders(k, x, x + 1.15, 0, 0, ['book.b', 'file.d', 'file.c', 'leather', 'book.d'], h=.28, d=.24, seed=40 + i, gap=.04)
    k.home(); ball(k, (far - .2, y + 1.1, .59), seed=9); k.lathe('steel', [(0, 0), (.07, 0), (.07, .02), (.02, .04), (.018, .10), (.07, .16), (.085, .27), (.078, .27), (0, .15)], 32, 'z', (far - .2, y - .82, .48)); tyre(k, (far - .22, y - 1.25, .48 + .165), .165, .15, 'y', 'yellow')
    # frames on the walls at either end
    for i in range(4): w, h = .52, .70; c = np.array((x0 + 1.45 + i * .72, b - .03, 1.72)); k.box('veneer.dark', c - (w / 2 + .02, .0, h / 2 + .02), c + (w / 2 + .02, .03, h / 2 + .02), faces='xXyzZ'); k.plane(f'frame.cert{i}', c - (w / 2, .001, h / 2), X, Z, w, h)
    c = np.array((x0 + 2.0, a + .03, 1.70)); w, h = .84, 1.05; k.box('veneer.dark', c - (w / 2 + .02, .03, h / 2 + .02), c + (w / 2 + .02, .0, h / 2 + .02), faces='xXYzZ'); k.plane('frame.about', c + (w / 2, .001, -h / 2), -X, Z, w, h)
    k.at((3.0 + off, y, 0), -90)
    for at, to in (((-.3, 1.9), (-R, 1.9, 1.6)), ((.3, 1.4), (R - .05, 1.4, 1.6)), ((-.4, 3.4), (-1.8, RD, 1.0)), ((.4, 3.4), (1.8, RD, 1.0)), ((0, 3.2), (0, RD, 1.0)), ((0, 1.3), (-.1, 1.65, .33))): spot(k, (*at, 0), to, 40, 70)
    k.home()

DESK, LENGTH = (1.35, .55), 4.0     # where the desk begins (to the right, and into the hall), and how long it is
TOP = .98
PLAN = (1.34, 1.06, 42)     # the board with the ground plan on it: how wide it is, how long its slope, and how far it is tilted towards one
def leaflets(k, x0, y0, z0, many, first):
    """A tray of dark wood with a pile of leaflets for each of so many projects, leaning back a little."""
    x1 = x0 + many * .1235 + .025; k.box('veneer.dark', (x0, y0, z0), (x1, y0 + .13, z0 + .018), r=.004); k.box('veneer.dark', (x0, y0, z0 + .018), (x1, y0 + .012, z0 + .06), r=.003)
    b = np.radians(16); tilt = np.array([[1, 0, 0], [0, np.cos(b), np.sin(b)], [0, -np.sin(b), np.cos(b)]]); M, t = k.move; k.move = (M @ tilt, np.array([0, y0 + .022, z0 + .020]) @ M.T + t); k.box('veneer.dark', (x0, .050, 0), (x1, .060, .19), r=.003)
    for j in range(many):
        i = first + j; x = x0 + .021 + j * .1235; d = .018 + .004 * (i * 5 % 3); k.box(f'door{i}', (x, .046 - d, .0), (x + .105, .046, .225 - .004 * (i % 2)), r=.001, faces='xXyzZ')
        k.plane('paper', (x + .012, .0452 - d, .028), X, Z, .081, .085); k.plane('paper', (x + .012, .0452 - d, .175), X, Z, .05 + .006 * (i % 3), .012)
    k.move = (M, t)
def desk_hall(k):   # the hall: a counter of oak on a base of brick, and on it what stands at the desk of a museum. The houses on the plan are put up in the browser (house/houseDesk.js)
    k.at((*DESK, 0), 0); w, h = LENGTH / 2, TOP     # here x is to the right as one stands before it, and y away from one
    k.box('bronze', (-w + .08, .08, 0), (w - .08, .84, .09), faces='xXyY'); k.box('brick', (-w, 0, .09), (w, .40, h - .05), faces='xXyYz'); k.box('veneer', (-w - .03, -.03, h - .05), (w + .03, .92, h), r=.006, faces='xXyYzZ', turn=False)
    k.box('veneer', (-w, .40, .70), (w, 1.15, .74), r=.005, faces='xXYzZ')
    for x in (-w, w - .04): k.box('veneer', (x, .40, .09), (x + .04, 1.1, h - .05), faces='xXY')
    # the plan: a board of walnut on a wedge, with a rim round it
    pw, deep, lean = PLAN; a = np.radians(lean); foot = .05; y0 = .05; up, n = np.array([0, np.cos(a), np.sin(a)]), np.array([0, -np.sin(a), np.cos(a)]); o = np.array([0, y0, h + foot]); far = o + up * deep; q = pw / 2 + .008
    screen(k, 'directory', o + up * deep / 2, pw, deep, lean=90 - lean, glow='walnut')
    for s in (-1, 1):
        P = np.array([(s * q, y0, h), (s * q, far[1], h), (s * q, far[1], far[2] - .004), (s * q, y0, h + foot - .004)]); L = P[:, 1:] - P[0, 1:]
        k.add('veneer.dark', P, np.tile(X * s, (4, 1)), L / 1.2, [(0, 1, 2), (0, 2, 3)] if s > 0 else [(0, 2, 1), (0, 3, 2)], (far[1] - y0, far[2] - h), L)
    k.plane('veneer.dark', (q, far[1], h), -X, Z, 2 * q, far[2] - h - .004); k.plane('veneer.dark', (-q, y0, h), X, Z, 2 * q, foot - .004)
    M, t = k.move; k.move = (M @ np.stack([X, up, n], 1), o @ M.T + t); e = .022; z0, z1 = -.02, .012
    for a0, b0, a1, b1 in ((-pw / 2 - e, -e, pw / 2 + e, 0), (-pw / 2 - e, deep, pw / 2 + e, deep + e), (-pw / 2 - e, 0, -pw / 2, deep), (pw / 2, 0, pw / 2 + e, deep)): k.box('veneer.dark', (a0, b0, z0), (a1, b1, z1), r=.003)
    k.move = (M, t)
    # on the left a lamp over the plan, and a leaflet for every project
    lampstand(k, (-.90, .60, h), 'brass', -18)
    k.box('veneer.dark', (-1.47, .30, h), (-.951, .43, h + .085), r=.004); leaflets(k, -1.47, .30, h + .085, 4, 0); leaflets(k, -1.41, .15, h, 3, 4)
    # on the right the bell, the screen of whoever works there, and a few twigs
    c = (.87, .29, h); k.cyl('black', c, .046, .014, 32, bevel=.004); k.lathe('brass', [(.040, .014), (.041, .020), (.038, .034), (.028, .047), (.012, .054), (.006, .055), (.006, .062), (.009, .064), (.008, .069), (0, .070)], 36, 'z', c)
    k.box('black', (.87, .56, h + .125), (1.37, .580, h + .420), r=.008); k.box('alu', (1.08, .584, h + .006), (1.16, .60, h + .25), r=.003); k.box('alu', (.99, .50, h), (1.25, .70, h + .008), r=.003); k.plane('screen.voice.voice', (1.36, .5815, h + .135), -X, Z, .48, .275); keyboard(k, (1.12, .80, h), .40, .12)
    for i in range(7): k.box('paper', (1.14 + .003 * (i % 3), .08, h + i * .004), (1.35 + .003 * (i % 3), .23, h + .0036 + i * .004), faces='xXyYZ')
    c = np.array((1.66, .44, h)); k.lathe('white', [(0, 0), (.046, 0), (.058, .01), (.078, .07), (.080, .12), (.060, .19), (.036, .235), (.034, .262), (.040, .270), (.035, .270), (.029, .258), (.029, .20), (0, .20)], 40, 'z', c); r = np.random.default_rng(12)
    for i in range(8):
        g = i * 2.4 + r.uniform(-.3, .3); out = np.array([np.cos(g), np.sin(g) * .7, 0]); tall, wide = r.uniform(.46, .72), r.uniform(.08, .24); pts = [c + Z * .2 + out * .012, c + Z * .27 + out * .024, c + Z * (.27 + tall * .45) + out * wide * .42, c + Z * (.27 + tall) + out * wide]; k.tube('post', pts, [.0034, .0032, .0025, .0013], 6, n=5)
        for j in range(7): v = .22 + j * .125; p = c + Z * (.27 + tall * v) + out * (.024 + (wide - .024) * v ** 1.3); k.ball('linen.bud', p + np.array([r.uniform(-.006, .006), r.uniform(-.006, .006), 0]), .0085 - .0005 * j, 7)
    stool(k, (.2, 1.75), .66); stool(k, (1.35, 1.7), .66)
    for at, to, power in (((0, -1.7), (-.34, .42, 1.3), 15), ((0, -1.5), (.34, .48, 1.34), 15), ((0, -.5), (-1.45, .46, h), 20), ((0, -.3), (1.45, .46, h), 20), ((0, -1.9), (-1.0, 0, .5), 40)): spot(k, (*at, 0), to, power, 60)
    k.home(); bench(k, -4.1, .6)

def sconce(k, c, n, z=1.78):
    """A small lamp of brass beside a post; n says which way it stands off."""
    o = np.array([*c, z]); n = np.array([*n, 0.]); k.box('brass', o - .018 - np.abs(n) * .03, o + .018 + np.abs(n) * .03); p = o + n * .09; k.tube('brass', [o, p, p + Z * .05], .007, 6); k.lathe('brass', [(.006, 0), (.045, .02), (.05, .05), (.047, .05), (0, .03)], 18, 'z', p + Z * .05); k.ball('glow.brass', p + Z * .125, .042, 14); lamps.append(dict(kind='point', at=(p + Z * .14).tolist(), to=None, size=.05, power=9, colour=(1, .78, .50), zone=k.zone))
def pendants(k, pts, z=2.05, drop=1.5, power=26):
    """White enamel shades on a cord."""
    for x, y in pts: k.tube('black', [(x, y, z + .2), (x, y, z + drop)], .004, 5); k.lathe('white', [(.03, .22), (.05, .20), (.10, .13), (.20, .02), (.205, 0), (.198, 0), (.095, .12), (.03, .19)], 32, 'z', (x, y, z)); k.ball('glow.brass', (x, y, z + .07), .045, 14); lamps.append(dict(kind='spot', at=(x, y, z - .005), to=(x, y, 0), size=.1, power=power, colour=(1, .82, .58), angle=150, blend=.9, zone=k.zone))
def wash(k, x0, x1, y, to, z=CEIL - .36, power=8):
    """A line of light along a wall, high up."""
    lamps.append(dict(kind='line', at=(x0, y, z), to=(x1, y, z), size=.05, power=power * abs(x1 - x0), colour=(1, .86, .66), zone=k.zone, dir=to))
def bench(k, x, y):
    """A seat of oak on two blocks."""
    k.box('veneer', (x - .22, y - .9, .38), (x + .22, y + .9, .45), r=.008); [k.box('bronze', (x - .18, y + q - .03, 0), (x + .18, y + q + .03, .38), faces='xXyY') for q in (-.7, .7)]

def furnish(k, name):
    """What stands in a piece of the building, and its lamps."""
    if name.startswith('room.'):
        i = ROOMS.index(name[5:]); k.at((XB - RD, 0, 0), -90); k.box('own.wall' if i == 7 else f'plaster.w{i}', (-PANEL, RD, 0), (PANEL, RD + .05, RH), faces='xXyZ'); k.box('bronze', (-.025, -1.2, SPINE - .03), (.025, RD - .2, SPINE), faces='xXyYzZ')
        if i == 7: k.box('own.rug', (-1.6, 1.9, 0), (1.6, 4.3, .012), faces='xXyYZ')
        else:       # the room has a floor of its own, and the one of the gallery ends where it begins
            k.parts = [p for p in k.parts if not (p['mat'] == 'paver' and p['size'][0] > 10)]; move, k.move = k.move, None; k.plane('paver', (XG, -R, 0), X, Y, XB - RD + .1 - XG, 2 * R); k.move = move
        FURNISH[i](k); k.home(); bench(k, .55, -2.3 if i % 2 else 2.3)
        for x in (XG + .9, .9): lamps.append(dict(kind='spot', at=(x, 0, CEIL - .4), to=(x, 0, 0), size=.08, power=46, colour=(1, .84, .62), angle=120, blend=.9, zone=k.zone))
        # light between the beams: on the far wall, and up to the ceiling, from where it comes down softly
        lamps.append(dict(kind='area', at=(XB - 1.5, 0, CEIL - .42), to=(XB + .1, 0, 1.1), size=[5.6, .2], power=34, colour=(1, .90, .78), zone=k.zone))
        lamps.append(dict(kind='area', at=(2.6, 0, CEIL - .5), to=(2.6, 0, 9), size=[5, 4], power=26, colour=(1, .92, .82), zone=k.zone))
    elif name == 'villa':
        import park
        free = lambda x, z: not any(a - .08 < x < b + .08 and c - .08 < z < d + .08 for a, c, b, d in museum.OPENINGS)
        def front(u, v): x = -VX + 7.6 * u; z = 6.6 * v; top = 6.4 - 1.1 * abs(math.sin(x * 1.1)) - .55 * (x + VX) * .7; return (x, -VY, z), (0, -1, 0), (1 if free(x, z) else 0) * min(1, max(0, (top - z) / 1.1 + .15))
        def side(u, v): y = -VY + 5.2 * u; z = 6.6 * v; top = 6.2 - .8 * (y + VY) + .6 * math.sin(y * 2); return (-VX, y, z), (-1, 0, 0), (0 if abs(abs(y) - 1.9) < .68 and 4.1 < z < 6.15 else 1) * min(1, max(0, (top - z) / 1.1 + .15))
        park.climb(k, front, 620, 5); park.climb(k, side, 360, 6)
        for p in k.parts:
            if p['mat'] == 'leaf.creeper': p['bake'] = False
        for x, w, p in ((0, 6.5, 60), (7.6, 4, 40)): lamps.append(dict(kind='area', at=(x, 0, 2.55), to=(x, 0, 9), size=[w, 4.4], power=p, colour=(1, .92, .82), zone=k.zone))     # up to the ceiling, from where it comes down softly
        for x in (-3.2, 3.2): lamps.append(dict(kind='area', at=(x, 2.0, 3.1), to=(x, 3.5, 1.3), size=[2.2, .15], power=12, colour=(1, .90, .78), zone=k.zone))
        sitting(k, 2.6); desk_hall(k); pendants(k, ((-2.9, -.6),), 2.15, 1.15)
        for x in (-2.4, 2.4): pendants(k, ((x, 2.55),), 2.3, 1.0, 16) if x < 0 else None
        wall = dict(size=.06, colour=(1, .76, .50), zone=k.zone)
        for x in (-1.3, 1.3): k.ball('glow.brass', (x, -VY - .16, 2.3), .07, 14); lamps.append(dict(kind='point', at=(x, -VY - .22, 2.3), to=None, power=16, **wall))
        for i in range(8): x = -VX + 1.4 + i * (2 * VX - 2.8) / 7; sconce(k, (x, VY + .02), (0, 1), 1.9) if min(abs(x - q) for q in (-2.95, 0, 2.95)) > 1.35 else None
    elif name == 'end': pendants(k, ((-2.0, 4.4), (0, 4.4), (2.0, 4.4)), 2.2, .85, 20); bench(k, 3.3, 7.2); lamps.append(dict(kind='area', at=(0, 9.3, 1.5), to=(0, 6, .6), size=[5.8, 2.6], power=70, colour=(.90, .94, 1), zone=k.zone))
