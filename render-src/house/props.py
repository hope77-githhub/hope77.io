# What stands in the building. A room is furnished in its own measures: x to the right as one looks in, y into the
# depth (0 a metre behind the edge of the walk, 5 at the wall one looks at), z up. The thing that works hangs or stands at the
# far wall, the board with how it was made on the right, and on the left what the project comes from.
import math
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
    k.lathe('rubber', side, 56, axis, o - e)
    for a, f in ((-.0135, False), (w + .0135, True)):
        for q0, q1, m in ((r * .775, r * .795, band), (r * .865, r * .880, band)):
            base = o - e; zz = a
            def ring(u, v, q0=q0, q1=q1, zz=zz):
                q = q0 + (q1 - q0) * v; t = 2 * np.pi * u; bow = zz; c0, c1 = q * np.cos(t), q * np.sin(t); p = [None] * 3; p[i] = base[i] + bow + 0 * u; p[(i + 1) % 3] = base[(i + 1) % 3] + c0; p[(i + 2) % 3] = base[(i + 2) % 3] + c1; return tuple(p)
            k.surf(m, ring, 56, 1, size=(2, .02), away=o)
    for a, f in ((.045, False), (w - .045, True)):  # the cover of the rim, a shallow dish with a nut
        base = o - e
        def dish(u, v, a=a, f=f):
            q = rim * v; t = 2 * np.pi * u; z = a + (1 if f else -1) * (.028 * (v ** 2) - .004 * np.cos(v * 9)); p = [None] * 3; p[i] = base[i] + z; p[(i + 1) % 3] = base[(i + 1) % 3] + q * np.cos(t); p[(i + 2) % 3] = base[(i + 2) % 3] + q * np.sin(t); return tuple(p)
        k.surf('rim', dish, 40, 8, away=o)
        nut = base.copy(); nut[i] += a + (.0 if f else -.03); k.cyl('door2', nut, .034, .03, 12, axis, bevel=.004)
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
def ball(k, c, r=.11, seed=0):
    """A football: white leather with twelve dark patches, the faces of a dodecahedron."""
    g = (1 + 5 ** .5) / 2; q = np.array([(0, a, b * g) for a in (-1, 1) for b in (-1, 1)] + [(a, b * g, 0) for a in (-1, 1) for b in (-1, 1)] + [(b * g, 0, a) for a in (-1, 1) for b in (-1, 1)], float); q /= np.linalg.norm(q, axis=1, keepdims=True)
    e = np.random.default_rng(seed); ax = e.normal(size=3); ax /= np.linalg.norm(ax); an = e.random() * 6; K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); q = q @ (np.eye(3) + np.sin(an) * K + (1 - np.cos(an)) * K @ K).T
    o = np.array(c, float); k.ball('white', o, r, 32)
    for n in q:
        b = np.cross(n, X if abs(n[0]) < .8 else Y); b /= np.linalg.norm(b); d = np.cross(n, b)
        def patch(u, v, n=n, b=b, d=d):
            t = 2 * np.pi * u; five = np.cos(np.pi / 5) / np.cos((t % (2 * np.pi / 5)) - np.pi / 5); w = .40 * v * five; p = [n[j] + w * (np.cos(t) * b[j] + np.sin(t) * d[j]) for j in range(3)]; l = np.sqrt(sum(x * x for x in p)); return tuple(o[j] + p[j] / l * r * 1.006 for j in range(3))
        k.surf('black', patch, 20, 3, size=(.08, .08), away=o)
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

# ------------------------------------------------------------------ the rooms
def voice(k):       # Team Communication: a studio that hears five voices
    r = np.random.default_rng(3)
    def foam(o, u, n, side):
        """A panel of foam with seven ridges, .5 by .5 m."""
        o, u, n = (np.array(v, float) for v in (o, u, n)); a, b = (u, Z) if side else (Z, u); m = ('foam.a', 'foam.b', 'foam.c')[r.choice(3, p=[.42, .36, .22])]; g = .495 / 6
        for i in range(6):
            p0, p1, p2 = o + a * g * i, o + a * g * (i + .5) + n * .062, o + a * g * (i + 1)
            for p, q in ((p0, p1), (p1, p2)):
                d = q - p; l = np.linalg.norm(d); d = d / l; f = np.cross(d, b); k.plane(m, p if f @ n > 0 else p + b * .495, d, b if f @ n > 0 else -b, l, .495)
    for i in range(6):
        for j in range(4): foam((-1.5 + i * .5, RD - .002, .95 + j * .5), X, -Y, (i + j) % 2)
    for i in range(9):
        for j in range(5): foam((-R + .002, .35 + i * .5, .45 + j * .5), Y, X, (i + j) % 2)
    desk(k, (.1, 4.35), 2.3, .8, top='veneer.pale'); monitor(k, 'voice', (.1, 4.42, 1.13), .88, .495)
    for i in range(5): x = -.42 + i * .26; k.box('black', (x - .055, 3.99, .74), (x + .055, 4.10, .785), r=.008); k.cyl(f'led{i}', (x, 4.045, .785), .026, .003, 24); k.cyl('black', (x, 4.045, .787), .020, .003, 24)
    # a microphone on its arm
    k.cyl('black', (-.82, 4.6, .74), .035, .03, 16); k.tube('black', [(-.82, 4.6, .77), (-.86, 4.6, 1.15)], .009, 8); k.tube('black', [(-.86, 4.6, 1.15), (-1.0, 4.55, 1.52)], .009, 8); k.tube('black', [(-1.0, 4.55, 1.52), (-.72, 4.2, 1.28)], .009, 8); k.tube('black', [(-.84, 4.10, 1.20), (-.66, 4.02, 1.20)], .036, 24); k.ball('foam.d', (-.86, 4.11, 1.20), .041, 20); k.ball('black', (-.64, 4.01, 1.20), .036, 16)
    headset(k, (-.72, 4.12, .80), 25, 'led0'); k.cyl('black', (.92, 4.5, .74), .07, .012, 24); k.tube('black', [(.92, 4.5, .75), (.92, 4.5, 1.0)], .007, 8); headset(k, (.92, 4.5, .93), 5, 'led2')
    for i in range(5): y = .9 + i * .62; k.tube('black', [(-R + .05, y, 1.78), (-R + .19, y, 1.78)], .010, 10); headset(k, (-R + .15, y, 1.655), 90, f'led{i}')
    stool(k, (.45, 3.35)); stool(k, (-.55, 3.2)); line(k, (-1.5, RD - .09, 3.06), (1.5, RD - .09, 3.06), 'glow.violet', power=26, colour=(.72, .62, 1)); spot(k, (.1, 3.0, RH), (.1, 4.5, .74), 30, 70); spot(k, (-1.0, 3.0, RH), (-R, 2.2, 1.5), 34, 80); board(k)
def checks(k):      # the validation tool: an archive, and the pitch on a board
    for z in (.10, .66, 1.22, 1.78, 2.34): k.box('steel', (-R, .5, z - .018), (-R + .36, 4.5, z), faces='XyYzZ')
    for y in (.5, 1.82, 3.16, 4.48): k.box('steel', (-R, y, 0), (-R + .36, y + .022, 2.72), faces='XyY')
    M = k.move
    for j, z in enumerate((.10, .66, 1.22, 1.78, 2.34)):
        for i, y in enumerate((.53, 1.85, 3.19)):
            # the files stand with their backs to the room: the same row, turned a quarter
            sub(k, (-R + .33, y, z), -90 + 180, lambda: binders(k, 0, 1.26, 0, 0, ['file.a', 'file.b', 'file.c', 'file.d'], h=.36, seed=j * 7 + i, gap=.06 if (i + j) % 4 else .3))
    whiteboard(k, 'board', 0, 'pitch.white'); k.box('white', (-.95, 4.55, .70), (.95, 5, .74), r=.005); [k.box('white', (x - .02, 4.55, 0), (x + .02, 5, .70), faces='xXy') for x in (-.9, .9)]
    for i, x in enumerate((-.62, .05, .5)): k.box(('leather', 'bronze', 'file.a')[i], (x, 4.66, .74), (x + .26, 4.86, .765 + .012 * i), r=.004)
    stool(k, (.9, 3.3)); spot(k, (-.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (-1.2, 2.4, RH), (-R, 2.4, 1.2), 34, 90); board(k, 'steel', 'slate.blue')
def whiteboard(k, name, x, m, y=RD - .05, w=1.02, h=1.53, z=1.56):
    screen(k, name, (x, y, z), w, h, glow=m); e = .028
    for a, b in (((x - w / 2 - e, z - h / 2 - e), (x + w / 2 + e, z - h / 2)), ((x - w / 2 - e, z + h / 2), (x + w / 2 + e, z + h / 2 + e)), ((x - w / 2 - e, z - h / 2), (x - w / 2, z + h / 2)), ((x + w / 2, z - h / 2), (x + w / 2 + e, z + h / 2))): k.box('steel', (a[0], y - .012, a[1]), (b[0], RD, b[1]), r=.004, faces='xXyzZ')
    k.box('steel', (x - .34, y - .07, z - h / 2 - .05), (x + .34, y, z - h / 2 - .036), faces='xXyzZ')
    for i, c in enumerate(('door2', 'door1', 'black')): k.tube(c, [(x - .24 + i * .15, y - .035, z - h / 2 - .026), (x - .13 + i * .15, y - .035, z - h / 2 - .026)], .009, 10)
def sub(k, t, turn, draw):
    """Draws something in a place of its own within the room."""
    M, o = k.move; a = np.radians(turn); q = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]]); k.move = (M @ q, np.array(t, float) @ M.T + o); draw(); k.move = (M, o)
def telemetry(k):   # the race engineer: three screens, and the tyres of car 77
    for p, u, l in (((-R + .004, 0, 0), Y, RD), ((-PANEL, RD - .004, 0), X, 2 * PANEL)):
        u = np.array(u)
        for z0, z1, m in ((0, 1.0, 'navy'), (1.0, 1.10, 'door2'), (1.14, 1.20, 'yellow')): k.plane(m, np.array(p, float) + Z * z0, u, Z, l, z1 - z0)
    desk(k, (0, 4.4), 2.5, .8, top='veneer.pale'); k.tube('black', [(-.3, 4.78, .74), (-.3, 4.78, 2.16)], .024, 14)
    monitor(k, 'high', (-.3, 4.70, 1.745), .88, .495, None); monitor(k, 'low', (-.3, 4.70, 1.225), .88, .495, None); monitor(k, 'order', (.44, 4.70, 1.34), .445, .765, .74)
    keyboard(k, (-.35, 4.22, .74)); mouse(k, (.02, 4.20, .74)); keyboard(k, (.5, 4.24, .74), .36, .12); mug(k, (.93, 4.45, .74), 'door1'); headset(k, (1.06, 4.22, .80), -30, 'yellow'); stool(k, (-.3, 3.35)); stool(k, (.75, 3.25))
    for i in range(3): tyre(k, (-R + .52, 1.15, .175 + i * .345), .36, .33, 'z', ('yellow', 'white', 'door2')[i])
    for i in range(2): tyre(k, (-R + .52, 2.1, .175 + i * .345), .36, .33, 'z', ('door2', 'yellow')[i])
    for i, z in enumerate((1.95,)):
        for j, y in enumerate((1.25, 2.15, 3.05)): tyre(k, (-R + .22, y, z), .345, .30, 'x', ('door2', 'yellow', 'white')[j]); k.tube('black', [(-R, y, z), (-R + .1, y, z)], .03, 10)
    line(k, (-R + .05, .3, 2.72), (-R + .05, 4.7, 2.72), 'glow.red', power=22, colour=(1, .16, .10)); spot(k, (0, 3.0, RH), (.1, 4.5, .74), 30, 80); spot(k, (-.9, 2.0, RH), (-R + .3, 1.7, 1.2), 50, 80); board(k, 'steel', 'slate.navy')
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
def dressing(k):    # BoostLab: a dressing room with the team's shirts
    x0, x1 = -R, -R + .62
    for i, y in enumerate((.35, 1.25, 2.15, 3.05, 3.95)): k.box('veneer.pale', (x0, y - .02, 0), (x1, y + .02, 2.45), r=.004, faces='XyYZ')
    for z, h in ((.42, .05), (2.45, .05)): k.box('veneer.pale', (x0, .33, z), (x1 + (.10 if z < 1 else 0), 3.97, z + h), r=.005, faces='XyYzZ')
    k.plane('veneer.pale', (x0 + .01, .35, 0), Y, Z, 3.6, 2.45); k.box('veneer.dark', (x0, .35, 0), (x1 - .06, 3.95, .42), faces='X')
    for i, y in enumerate((.8, 1.7, 2.6, 3.5)):
        k.tube('steel', [(x0 + .30, y - .43, 2.12), (x0 + .30, y + .43, 2.12)], .011, 10); sub(k, (x0 + .33, y, 1.98), 90, lambda i=i: jersey(k, (0, 0, 0), ('cloth.red', 'cloth.green', 'cloth.blue', 'cloth.red')[i], seed=i)); k.plane('glow.warm', (x0 + .5, y + .40, 2.446), X, -Y, .02, .8); lamps.append(dict(kind='line', at=world(k, (x0 + .52, y - .4, 2.43)).tolist(), to=world(k, (x0 + .52, y + .4, 2.43)).tolist(), size=.02, power=7, colour=(1, .84, .64), zone=k.zone))
        for s in (-.13, .13): k.surf('black' if i % 2 else 'white', lambda u, v, s=s, y=y: (x0 + .36 + .135 * np.cos(2 * np.pi * u) * np.sin(np.pi * v) * (1 + .1 * np.cos(2 * np.pi * u)), y + s + .048 * np.sin(2 * np.pi * u) * np.sin(np.pi * v), .07 + .47 + .055 * -np.cos(np.pi * v) * (1 - .35 * np.cos(2 * np.pi * u) * np.sin(np.pi * v)) - .015), 18, 9, away=(x0 + .36, y + s, .52))
    whiteboard(k, 'board', 0, 'pitch.green'); k.box('veneer.pale', (.95, 4.4, .0), (2.3, 4.78, .44), r=.006); ball(k, (1.9, 4.05, .11), seed=4); spot(k, (-.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (.45, 3.6, RH), (0, 5, 1.55), 40, 62); board(k, 'bronze', 'slate.green')
def pitch(k):       # the new trait: a piece of pitch, a goal and balls
    n = 9; gy0, gy1, gh, x = .55, 3.35, 1.55, -R + .95
    for p in ([(x, gy0, 0), (x, gy0, gh)], [(x, gy1, 0), (x, gy1, gh)], [(x, gy0 - .03, gh), (x, gy1 + .03, gh)]): k.tube('white', p, .035, 16)
    for y in (gy0, gy1): k.tube('white', [(x, y, gh), (x - .45, y, gh - .05), (-R + .12, y, .02)], .016, 10); k.tube('white', [(x, y, .02), (-R + .12, y, .02)], .016, 10)
    k.tube('white', [(-R + .12, gy0, .02), (-R + .12, gy1, .02)], .016, 10)
    for i in range(20): y = gy0 + (gy1 - gy0) * i / 19; k.tube('net', [(x, y, gh), (x - .45, y, gh - .05), (-R + .12, y, .02)], .0032, 4)
    for i in range(13): t = i / 12; p = np.array([x, 0, gh]) * (1 - t * 3) + np.array([x - .45, 0, gh - .05]) * t * 3 if t < 1 / 3 else np.array([x - .45, 0, gh - .05]) * (1 - (t - 1 / 3) * 1.5) + np.array([-R + .12, 0, .02]) * (t - 1 / 3) * 1.5; k.tube('net', [p + Y * gy0, p + Y * gy1], .0032, 4)
    for c, s in (((-.95, 3.9, .11), 1), ((.55, 4.1, .11), 2), ((1.25, 3.5, .11), 3), ((-1.35, 2.2, .11), 5)): ball(k, c, seed=s)
    for i, (x, y) in enumerate(((1.75, 4.35), (1.75, 4.35))): k.lathe('cone', [(.14, 0), (.14, .012), (.095, .02), (.022, .30), (0, .30)], 28, 'z', (x, y, i * .055)); 
    k.plane('chalk', (-R + .1, 2.9, .021), X, Y, 2 * R - 1.3, .06); k.surf('chalk', lambda u, v: ((.95 + .06 * v) * np.cos(np.pi * u), 2.96 + (.95 + .06 * v) * np.sin(np.pi * u), .021 + 0 * u), 48, 1, away=(0, 3, -5))
    whiteboard(k, 'board', 0, 'pitch.white'); spot(k, (-.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (.45, 3.6, RH), (0, 5, 1.55), 40, 62); spot(k, (-.6, 1.9, RH), (-R + .5, 2, .6), 44, 90); board(k, 'white', 'slate.turf')
def office(k):      # the school record tool: a teacher's desk
    for z in (1.42, 1.92):
        k.box('veneer', (-R, .5, z - .035), (-R + .32, 3.9, z), r=.005, faces='XyYzZ')
        for i, y in enumerate((.55, 1.65, 2.75)): sub(k, (-R + .30, y, z), 90, lambda i=i, z=z: binders(k, 0, 1.04, 0, 0, ['book.a', 'book.b', 'book.c', 'book.d'], h=.33, seed=int(z * 10) + i, gap=.05))
    k.box('veneer', (-R, .5, .0), (-R + .46, 4.1, .80), r=.005, faces='XyYZ')
    for y in (1.4, 2.3, 3.2): k.box('black', (-R + .458, y - .004, .03), (-R + .462, y + .004, .77), faces='XyY')
    for y in (1.32, 2.22, 3.12): k.box('bronze', (-R + .46, y - .005, .5), (-R + .478, y + .005, .62))
    k.cyl('white', (-R, 4.45, 2.35), .17, .03, 40, axis='x', bevel=.006); k.tube('black', [(-R + .034, 4.45, 2.35), (-R + .034, 4.52, 2.42)], .005, 6); k.tube('black', [(-R + .034, 4.45, 2.35), (-R + .034, 4.43, 2.47)], .0035, 6)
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
    # a window with a blind over the desk
    k.plane('pane', (-.95, RD - .012, 1.35), X, Z, 1.9, 1.15); lamps.append(dict(kind='area', at=world(k, (0, RD - .06, 1.92)).tolist(), to=world(k, (0, 0, 1.2)).tolist(), size=[1.9, 1.15], power=30, colour=(1, .97, .92), zone=k.zone, day=1))
    for a, b in (((-1.0, 1.30), (1.0, 1.35)), ((-1.0, 2.5), (1.0, 2.55)), ((-1.0, 1.35), (-.95, 2.5)), ((.95, 1.35), (1.0, 2.5)), ((-.02, 1.35), (.02, 2.5))): k.box('white', (a[0], RD - .05, a[1]), (b[0], RD, b[1]), faces='xXyzZ')
    for i in range(9): k.box('white', (-.95, RD - .075, 2.46 - i * .055), (.95, RD - .03, 2.463 - i * .055), faces='yzZ')
    spot(k, (-.9, 2.6, RH), (-R + .2, 2.4, 1.3), 40, 90); spot(k, (.2, 3.0, RH), (.1, 4.4, .74), 24, 80); board(k, 'veneer', 'slate.green')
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
    k.box('white', (-.38, RD - .46, .06), (1.62, RD - .01, .50), r=.008, faces='xXyZ'); k.box('black', (-.33, RD - .41, 0), (1.57, RD - .03, .06), faces='xXy')
    for q in (.287, .953): k.plane('black', (q - .002, RD - .4604, .08), X, Z, .004, .40)
    for i, (x, t) in enumerate(((.02, 9), (.30, -6), (1.30, 14))): sub(k, (x, RD - .25, .50), t, lambda: cartridge(k, (0, 0, 0), f'cart.{(3, 6, 4)[i]}', 40 + i, 12))
    stool(k, (.35, 3.2)); stool(k, (1.05, 3.35))
    line(k, (-R + .1, RD - .03, .80), (-.42, RD - .03, .80), 'glow.teal', power=12, colour=(.16, .78, .95)); line(k, (1.66, RD - .03, .80), (R - .1, RD - .03, .80), 'glow.teal', power=9, colour=(.16, .78, .95)); r = np.random.default_rng(5)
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
        if i == 4: k.box('moss.turf', (-R + .05, .2, 0), (R - 1.1, RD, .02), faces='xXyZ')
        elif i not in (1, 3): k.box('own.rug' if i == 7 else f'rug.{i}', (-1.6, 1.9, 0), (1.6, 4.3, .012), faces='xXyYZ')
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
