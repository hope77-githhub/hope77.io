# The building: an old white villa, and from it low galleries of white brick that wander through a park to the sea, joined by
# passages of glass. That way of building with a landscape is Jorgen Bo's and Vilhelm Wohlert's, at the Louisiana Museum
# of Modern Art in Humlebaek: a ring that begins and ends at the villa, glass and dark posts between the trees, laminated beams, red clay
# tiles, daylight from raised lanterns, sculptures on the lawn and the water behind. The plan, the sizes, the rooms and the sculptures are its own.
#
#                 ~ ~ ~ ~ ~ ~ ~ the sea ~ ~ ~ ~ ~ ~ ~
#                 [        terrace        ][ hall | garage ]      x: to the right of the front door
#      lake     [ room ]                   [ room ]               y: into the park, one row every 14.4 m
#               [ room ]    the park       [ room ]               z: up
#               [ room ]                   [ room ]
#                  \\______[  villa  ]______/                      the desk and the lounge are in the villa
#
# Everything is built in pieces, each round a middle of its own: a gallery, a passage, the villa. A gallery on the other side of
# the way is the same piece turned half round. So a new project is a gallery and a passage more, and nothing is drawn for it.
import math, os, json
import numpy as np
from kit import Kit, X, Y, Z
P = 7.2                                # a gallery's length along the way, from the middle of one end wall to the other
WALL = .3
XG, XP, XB = -3.6, 2.0, 8.0            # in a gallery: the glass towards the park, where the room begins, its far wall
AX = -2.0                              # where the way leads through a gallery
WIDE, HEAD = 2.4, 2.44                 # a passage: how wide it is inside, and how high
LOW, CEIL = 3.0, 3.6                   # how high a room is furnished, and its ceiling
STEP = 14.4                            # from one gallery to the next
SIDE, SHIFT = 19.2, 4.8                # how far to the side the ring runs, and how far a passage steps aside
LAWN, LAKE, SEA = -.08, -.30, -5.4
ROOMS = ['voice', 'checks', 'telemetry', 'dressing', 'pitch', 'office', 'planets', 'showcase']   # furnished by hand, but for the last: the one every further project gets
SHELL = dict(voice='strips', checks='lantern', telemetry='shed', dressing='lantern', pitch='shed', office='strips', planets='eye', showcase='lantern')   # how the daylight comes in
R = (P - WALL) / 2                     # half a gallery's length inside

# ------------------------------------------------------------------ the plan
def plan(n, flip=False):
    """Where everything stands for n projects: (piece, x, y, turn, what it is). The same is in house/plan.js.
    `flip` turns every gallery round to the other side of the way, to work out how the sun falls into it there."""
    right = (n + 1) // 2; left = n - right; out = [('villa', 0, 0, 0, None), ('armR', 0, 0, 0, None), ('armL', 0, 0, 0, None)]; slots = []; ends = {}
    for s, many in ((1, right), (-1, left)):
        a, y = s * SIDE, 0; row = []
        for r in range(1, many + 1):
            if r > 1:
                d = STEPS[s][(r - 2) % 4]
                out.append((('way.l', 'way.s', 'way.r')[d * s + 1], a, (r - .5) * STEP, 0, None)); a += d * s * SHIFT
            inward = r % 4 == (2 if s > 0 else 3); q = -s if inward else s      # the side its room lies on
            row.append((a, r * STEP, 0 if (q > 0) != flip else 180))
        ends[s] = (a, many * STEP + (P + WALL) / 2)
        slots += row if s > 0 else row[::-1]
    for i, (a, y, turn) in enumerate(slots): out.append(('room.' + ROOMS[min(i, len(ROOMS) - 1)], a + (-AX if turn == 0 else AX), y, turn, f'r{i}'))
    out += [('end', *ends[1], 0, None), ('gate', *ends[-1], 0, None)]
    return out, dict(right=right, left=left, ends=ends, slots=slots, rows=right, back=ends[1][1] + 2.4)
STEPS = {1: (1, 0, -1, 0), -1: (1, 0, -1, 0)}    # how the passages step aside, outwards or back, one after another

# ------------------------------------------------------------------ parts
def seg(a, b): return np.array(b, float) - np.array(a, float)
def rects(pts, w):
    """The straight stretches of a way with right-angled corners, as rectangles that fill it once: (x0, y0, x1, y1, along x?)."""
    out = []
    for i, (a, b) in enumerate(zip(pts, pts[1:])):
        d = seg(a, b); d = d / np.abs(d).sum(); p = np.array(a, float) + d * (w / 2 if i else 0); q = np.array(b, float) + d * (w / 2 if i < len(pts) - 2 else 0); n = np.array([-d[1], d[0]]) * w / 2
        c = np.array([p + n, p - n, q + n, q - n]); out.append((*c.min(0), *c.max(0), abs(d[0]) > .5))
    return out
def beside(pts, w):
    """The line that runs beside a way, w to its left."""
    p = [np.array(q, float) for q in pts]; d = [(b - a) / np.abs(b - a).sum() for a, b in zip(p, p[1:])]; n = [np.array([-v[1], v[0]]) for v in d]
    return [p[0] + n[0] * w] + [p[i] + (n[i - 1] + n[i]) * w if n[i - 1] @ n[i] < .5 else p[i] + n[i] * w for i in range(1, len(p) - 1)] + [p[-1] + n[-1] * w]
def standing(k, mat, a, b, z0, z1, out):
    """An upright plane over the line from a to b that faces `out`."""
    a, b = np.array([*a, 0.]), np.array([*b, 0.]); d = b - a; l = np.linalg.norm(d); u = d / l
    if np.cross(u, Z) @ np.array([*out, 0.]) < 0: a, u = b, -u
    k.plane(mat, a + Z * z0, u, Z, l, z1 - z0)
def post(k, c, d, w=.07, t=.13, z0=0.0, z1=HEAD, mat='post'):
    """An upright: w along the line d it stands in, t deep."""
    x, y = c; a, b = (w / 2, t / 2) if abs(d[0]) > .5 else (t / 2, w / 2); k.box(mat, (x - a, y - b, z0), (x + a, y + b, z1), faces='xXyY')
def glazing(k, a, b, top=HEAD, door=None, gap=1.15, ends=(True, True), foot=.10):
    """A wall of glass over the line from a to b, with close dark posts, and a door from door[0] to door[1] along it."""
    a, b = np.array(a, float), np.array(b, float); l = np.abs(b - a).sum(); d = (b - a) / l; n = max(1, round(l / gap)); at = [l * i / n for i in range(n + 1)]
    if door: at = sorted([q for q in at if not door[0] - .5 < q < door[1] + .5] + list(door))
    for i, q in enumerate(at):
        if (i == 0 and not ends[0]) or (i == len(at) - 1 and not ends[1]): continue
        post(k, a + d * q, d, z1=top)
    for p, q in ([(0, l)] if not door else [(0, door[0]), (door[1], l)]):
        if q - p < .05: continue
        c0, c1 = a + d * p, a + d * q; w = np.array([-d[1], d[0]]) * .05; k.box('post', (*np.minimum(c0 - w, c1 - w), 0), (*np.maximum(c0 + w, c1 + w), foot), faces='xXyYZ'); k.plane('glass', (*c0, foot), (*d, 0), Z, q - p, top - foot)
    w = np.array([-d[1], d[0]]) * .05; k.box('post', (*np.minimum(a - w, b - w), top - .09), (*np.maximum(a + w, b + w), top), faces='xXyYz')
    if door: k.plane('glass', (*(a + d * door[0]), 2.16), (*d, 0), Z, door[1] - door[0], top - 2.16); c0, c1 = a + d * door[0], a + d * door[1]; k.box('post', (*np.minimum(c0 - w, c1 - w), 2.12), (*np.maximum(c0 + w, c1 + w), 2.18), faces='xXyYzZ')
def slab(k, pts, w, z, over=.38, thick=.30):
    """A flat roof over a way: boards below with the beams across, felt on top, white edges."""
    for x0, y0, x1, y1, along in rects(pts, w + .1):
        k.plane('plank', (x1, y0, z), -X, Y, x1 - x0, y1 - y0, turn=along); l = (x1 - x0) if along else (y1 - y0); n = max(1, round(l / 1.15))
        for i in range(n):
            q = l * (i + .5) / n
            if along: k.box('beam', (x0 + q - .035, y0, z - .15), (x0 + q + .035, y1, z), faces='xXz')
            else: k.box('beam', (x0, y0 + q - .035, z - .15), (x1, y0 + q + .035, z), faces='yYz')
    for x0, y0, x1, y1, along in rects(pts, w + 2 * over): k.dens = .3; k.plane('felt', (x0, y0, z + thick), X, Y, x1 - x0, y1 - y0); k.dens = 1
    for s in (1, -1):
        o, i = beside(pts, s * (w / 2 + over)), beside(pts, s * (w / 2 + .05))
        for a, b, c, d in zip(o, o[1:], i, i[1:]):
            e = b - a; e = e / np.abs(e).sum(); f = np.array([-e[1], e[0]]) * s; standing(k, 'white', a, b, z + .02, z + thick + .03, f); standing(k, 'white', a - f * .06, b - f * .06, z + thick - .01, z + thick + .03, -f)
            lo, hi = np.minimum(np.minimum(a, b), np.minimum(c, d)), np.maximum(np.maximum(a, b), np.maximum(c, d)); k.plane('white', (hi[0], lo[1], z + .02), -X, Y, hi[0] - lo[0], hi[1] - lo[1]); k.plane('white', (min(a[0], b[0], *( - np.sign(f) * .06 + np.minimum(a, b))[:1]), min(a[1], b[1], *(-np.sign(f) * .06 + np.minimum(a, b))[1:]), z + thick + .03), X, Y, abs(b[0] - a[0]) + (.06 if abs(f[0]) > .5 else 0), abs(b[1] - a[1]) + (.06 if abs(f[1]) > .5 else 0))
def passage(k, pts, w=WIDE, open_l=None, open_r=None, ends=(False, False), doors=None):
    """A passage of glass along a way. doors: {('l' or 'r', stretch): (from, to)}."""
    for x0, y0, x1, y1, along in rects(pts, w + .1): k.plane('paver', (x0, y0, 0), X, Y, x1 - x0, y1 - y0, turn=along)
    for x0, y0, x1, y1, along in rects(pts, w + .5): k.box('granite', (x0, y0, LAWN - .2), (x1, y1, -.004), faces='xXyYZ')
    for s, name in ((1, 'l'), (-1, 'r')):
        line = beside(pts, s * w / 2)
        for i, (a, b) in enumerate(zip(line, line[1:])): glazing(k, a, b, door=(doors or {}).get((name, i)), ends=(i > 0 or ends[0], i == len(line) - 2 and ends[1]))
    slab(k, pts, w, HEAD)
    import props
    line = beside(pts, -w / 2 + .12); far = 0
    for a, b in zip(line, line[1:]):
        l = np.abs(b - a).sum(); d = (b - a) / l; n = max(1, round(l / 2.3))
        for i in range(n): c = a + d * l * (i + .5) / n; props.sconce(k, c, np.array([-d[1], d[0]]))

def lantern(k, x0, y0, x1, y1, z0=CEIL + .38, h=.85, rise=0.0):
    """A raised part of the roof with glass all round: the daylight falls in over the boards of its ceiling. Its roof climbs by `rise` towards x1."""
    c = CEIL; top = lambda x: z0 + h + rise * (x - x0) / (x1 - x0)
    for a, u, l, f in (((x0, y0), X, x1 - x0, Y), ((x0, y1), X, x1 - x0, -Y), ((x0, y0), Y, y1 - y0, X), ((x1, y0), Y, y1 - y0, -X)):
        o = np.array([*a, c - .02]); q = u if np.cross(u, Z) @ f > 0 else -u; o = o if q is u else o + u * l; k.plane('white', o, q, Z, l, z0 - c + .06)      # the shaft
        o2 = o - f * .12; k.plane('white', o2 + (q * l), -q, Z, l, z0 - c + .06); n = max(2, round(l / 1.2))
        for i in range(n + 1): p = o + q * l * i / n; w = np.abs(q) * .03 + np.abs(f) * .05; z = top(p[0]); k.box('white', p * [1, 1, 0] - w - f * .05 + Z * z0, p * [1, 1, 0] + w - f * .05 + Z * z, faces='xXyY')
        A, B = (o - f * .05) * [1, 1, 0], (o - f * .05 + q * l) * [1, 1, 0]; k.surf('glass', lambda u, v, A=A, B=B: (A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, z0 + .03 + v * (top(A[0] + (B[0] - A[0]) * u) - z0 - .03)), 1, 1, away=A - f * -5)
        k.box('white', A * 1 - np.abs(f) * .07 + Z * (z0 - .02) + np.minimum(B - A, 0), A * 1 + np.abs(f) * .07 + Z * (z0 + .03) + np.maximum(B - A, 0), faces='xXyYzZ')
    e = .34; a, b, p, q = x0 - e, x1 + e, y0 - e, y1 + e; za, zb = top(a), top(b); s = np.array([b - a, 0, zb - za]); l = np.linalg.norm(s); s /= l; n = np.cross(s, Y)
    k.plane('plank', np.array([b, p, zb]), -s, Y, l, q - p); k.dens = .3; k.plane('felt', np.array([a, p, za]) + n * .2, s, Y, l, q - p); k.dens = 1
    for y, f in ((p, -1), (q, 1)): k.surf('white', lambda u, v, y=y: (a + (b - a) * u, y + 0 * u, za + (zb - za) * u + v * .2), 1, 1, away=(0, y - f, za))
    for x, z, f in ((a, za, -1), (b, zb, 1)): k.surf('white', lambda u, v, x=x, z=z: (x + 0 * u, p + (q - p) * u, z + v * .2), 1, 1, away=(x - f, 0, z))
HOLES = {'lantern': [(2.55, -2.75, 7.45, 2.75, 1.0, 0)], 'shed': [(2.3, -3.0, 7.5, 3.0, .55, 1.35)], 'strips': [(2.3, -3.0, 4.1, 3.0, .85, 0), (5.3, -3.0, 7.1, 3.0, .85, 0)], 'eye': [(4.2, -1.1, 6.4, 1.1, .7, 0)]}

def gallery(k, how='lantern'):
    """A gallery of white brick: on one side a wall of glass, and the way leads past it from end to end; on the other the room."""
    a, b = AX - WIDE / 2, AX + WIDE / 2; far, o = XB + .05, XB + .35; y1 = R + WALL
    for s in (-1, 1):
        for y, f, x0, x1 in ((s * R, -s, XG, far), (s * y1, s, XG - .15, o)):
            base = 0 if f == -s else LAWN - .2; h = CEIL - base if f == -s else CEIL + .1 - base; u = X if f < 0 else -X; hole = (a - x0, -1, b - x0, HEAD - base) if f < 0 else (x1 - b, -1, x1 - a, HEAD - base)
            k.dens = 1 if f == -s else .6; k.plane('brick', (x0 if f < 0 else x1, y, base), u, Z, x1 - x0, h, [hole]); k.dens = 1
        lo, hi = sorted((s * R, s * y1)); k.plane('brick', (a, lo, 0), Y, Z, WALL, HEAD); k.plane('brick', (b, hi, 0), -Y, Z, WALL, HEAD); k.plane('plank', (b, lo, HEAD), -X, Y, WIDE, WALL); k.plane('paver', (a, lo, 0), X, Y, WIDE, WALL)
        k.plane('brick', (XG - .15, hi, LAWN - .2), -Y, Z, WALL, CEIL + .3)
    k.plane('brick', (far, R, 0), -Y, Z, 2 * R, CEIL); k.dens = .6; k.plane('brick', (o, -y1, LAWN - .2), Y, Z, 2 * y1, CEIL + .3 - LAWN); k.dens = 1
    k.plane('paver', (XG, -R, 0), X, Y, far - XG, 2 * R); k.box('granite', (XG - .5, -y1 - .02, LAWN - .2), (XG, y1 + .02, -.004), faces='xyYZ')
    glazing(k, (XG, -R), (XG, R), top=3.1, ends=(False, False)); k.box('beam', (XG - .09, -R, 3.1), (XG + .09, R, CEIL), faces='xXz')
    holes = HOLES[how]; k.plane('plank', (far, -R, CEIL), -X, Y, far - XG, 2 * R, [(far - h[2], h[1] + R, far - h[0], h[3] + R) for h in holes])
    n = 10
    for i in range(1, n):
        x = XG + (far - XG) * i / n
        if i % 2 and any(h[0] - .1 < x < h[2] + .1 and h[2] - h[0] > 1.9 for h in holes): continue      # under a wide lantern every other one is left out
        k.box('beam', (x - .055, -R, CEIL - .32), (x + .055, R, CEIL - (0 if not any(h[0] - .1 < x < h[2] + .1 for h in holes) else .0)), faces='xXz' + ('Z' if any(h[0] < x < h[2] for h in holes) else ''))
    # the roof
    e, f, z = .55, .16, CEIL + .38; x0, x1, w = XG - .15 - e, o + f, y1 + f; k.dens = .3; k.plane('felt', (x0, -w, z), X, Y, x1 - x0, 2 * w, [(h[0] - .06 - x0, h[1] - .06 + w, h[2] + .06 - x0, h[3] + .06 + w) for h in holes]); k.dens = 1
    k.box('white', (x0, -w, CEIL + .04), (x1, w, z + .05), faces='xXyY'); k.plane('white', (XG - .1, -w, CEIL + .04), -X, Y, XG - .1 - x0, 2 * w); [k.plane('white', (x1, yy, CEIL + .04), -X, Y, x1 - XG + .1, f + .02) for yy in (-w, w - f - .02)]; k.plane('white', (x1, -w, CEIL + .04), -X, Y, f + .02, 2 * w)
    for h in holes: lantern(k, *h[:4], h=h[4], rise=h[5])

def way(k, d=0):
    """Between two galleries: straight on, or a step to the side, so that the view keeps turning."""
    h = (STEP - P - WALL) / 2; passage(k, [(0, -h), (0, h)] if not d else [(0, -h), (0, 0), (d * SHIFT, 0), (d * SHIFT, h)])
VX, VY = 11.1, 3.9                     # half the villa's length and depth
BACK = VY + .1 + WIDE / 2              # the passage along its back
def arm(k, s):
    """From the villa's back to the first gallery."""
    passage(k, [(s * VX, BACK), (s * SIDE, BACK), (s * SIDE, STEP - (P + WALL) / 2)])
def gate(k):
    """The end of the left side: a door to the terrace and the park."""
    passage(k, [(0, 0), (0, 2.4)]); standing(k, 'post', (-1.25, 2.4), (-1.16, 2.4), 0, HEAD, (0, 1)); glazing(k, (-WIDE / 2, 2.4), (WIDE / 2, 2.4), door=(.55, 1.85), ends=(True, True)); k.box('granite', (-1.6, 2.4, LAWN - .2), (1.6, 3.6, -.02), faces='xXYZ')
def end(k):
    """The end of the right side: a hall of glass by the terrace, and behind its far wall the garage."""
    passage(k, [(0, 0), (0, 2.4)]); w, a, b = 4.2, 2.4, 9.6; k.plane('paver', (-w, a, 0), X, Y, 2 * w, b - a); k.box('granite', (-w - .25, a - .05, LAWN - .2), (w + .25, b, -.004), faces='xXyZ'); h = 3.1
    for s in (-1, 1): standing(k, 'brick', (s * (WIDE / 2 + .05), a), (s * w, a), 0, h, (0, 1)); standing(k, 'brick', (s * (WIDE / 2 + .05), a - .2), (s * (w + .1), a - .2), LAWN - .2, h, (0, -1)); standing(k, 'brick', (s * w, a - .2), (s * w, a), LAWN - .2, h, (s, 0))
    standing(k, 'brick', (-WIDE / 2 - .05, a), (WIDE / 2 + .05, a), HEAD, h, (0, 1)); standing(k, 'brick', (-WIDE / 2 - .05, a - .2), (WIDE / 2 + .05, a - .2), HEAD, h, (0, -1))
    glazing(k, (-w, a), (-w, b), top=h, door=(2.3, 4.9)); glazing(k, (w, a), (w, b), top=h); slab(k, [(0, a - .1), (0, b + .2)], 2 * w, h, .45, .36)
    g = 3.15; y = b - .1; k.plane('brick', (-w, y, 0), X, Z, w - g, h); k.plane('brick', (g, y, 0), X, Z, w - g, h); k.plane('brick', (-g, y, 2.8), X, Z, 2 * g, h - 2.8)
    for p, q in (((-g, 0), (-g + .06, 2.8)), ((g - .06, 0), (g, 2.8)), ((-g, 2.74), (g, 2.8)), ((-g, 0), (g, .05)), ((-.025, 0), (.025, 2.8))): k.box('post', (p[0], y - .03, p[1]), (q[0], y + .08, q[1]))
    k.plane('glass', (-g, y + .03, 0), X, Z, 2 * g, 2.8)
    k.dens = .5; k.box('brick', (-w - .1, b, LAWN - .2), (w + .1, b + 7.6, 3.5), faces='xXY'); k.dens = .3; k.plane('felt', (-w - .25, b - .1, 3.62), X, Y, 2 * w + .5, 7.9); k.dens = 1; k.box('white', (-w - .25, b - .1, 3.42), (w + .25, b + 7.8, 3.67), faces='xXyYz')

# ------------------------------------------------------------------ the villa
def window(k, x, y, z, w, h, s, real=False, door=False):
    """A tall window with white bars in a wall that faces s along y; its middle at x, its foot at z."""
    f = .09; d = .05
    for a, b in (((x - w / 2, z), (x - w / 2 + f, z + h)), ((x + w / 2 - f, z), (x + w / 2, z + h)), ((x - w / 2, z + h - f), (x + w / 2, z + h)), ((x - w / 2, z), (x + w / 2, z + (f if not door else .55))), ((x - .035, z), (x + .035, z + h)), ((x - w / 2, z + h * .68), (x + w / 2, z + h * .68 + .06))): k.box('white', (a[0], y - d, a[1]), (b[0], y + d, b[1]), faces='xXyYzZ' if real else ('xXzZ' + ('y' if s < 0 else 'Y')))
    if real: k.plane('glass', (x - w / 2, y, z), X, Z, w, h)
    else: k.plane('pane.dark', (x - w / 2 if s < 0 else x + w / 2, y - s * .03, z), X if s < 0 else -X, Z, w, h)
OPENINGS = []      # the windows of the villa's front, which the creeper leaves free
def villa(k):
    """Two storeys of white render under slates, a porch with a balcony, and along the back the glass passage with the doors to the park."""
    top, t, hall, h = 6.9, VY - R, 4.55, 3.3; zs = ((.75, 2.0), (4.25, 1.75)); bays = (3.1, 6.3, 9.3); real = lambda x: abs(x) < hall or x == 9.3
    def outer(y, s, holes):
        base = LAWN - .2; u = X if s < 0 else -X; x0 = -VX if s < 0 else VX; k.dens = .8; k.plane('render', (x0, y, base), u, Z, 2 * VX, top - base, [(q[0] + VX, q[1] - base, q[2] + VX, q[3] - base) if s < 0 else (VX - q[2], q[1] - base, VX - q[0], q[3] - base) for q in holes]); k.dens = 1
        for q in holes:   # the sides of every opening
            d = .12 if not q[4] else t; yy = sorted((y, y - s * d))
            for x, f in ((q[0], 1), (q[2], -1)): k.plane('render', (x, yy[0] if f > 0 else yy[1], q[1]), Y if f > 0 else -Y, Z, yy[1] - yy[0], q[3] - q[1])
            k.plane('render', (q[2], yy[0], q[3]), -X, Y, q[2] - q[0], yy[1] - yy[0]); q[1] and k.plane('white', (q[0], yy[0], q[1]), X, Y, q[2] - q[0], yy[1] - yy[0])
    front = [(-.75, 0, .75, 2.55, 1), (-.6, 3.72, .6, 6.05, 0)] + [(s * x - .58, z, s * x + .58, z + hh, 1 if z < 1 and real(s * x) else 0) for x in bays for s in (-1, 1) for z, hh in zs]
    doors = (-2.95, 0, 2.95); back = [(x - 1.2, 0, x + 1.2, 2.72, 1) for x in doors] + [(s * x - .58, 4.25, s * x + .58, 6.0, 0) for x in (0, *bays) for s in ((1,) if x == 0 else (-1, 1))]
    OPENINGS[:] = [q[:4] for q in front]; outer(-VY, -1, front); outer(VY, 1, back)
    for q in front[2:]: window(k, (q[0] + q[2]) / 2, -VY + (.30 if q[4] else .09), q[1], 1.16, q[3] - q[1], -1, bool(q[4]))
    for q in back[3:]: window(k, (q[0] + q[2]) / 2, VY - .09, q[1], 1.16, q[3] - q[1], 1)
    window(k, 0, -VY + .09, 3.72, 1.2, 2.33, -1, door=True)
    for s in (-1, 1): k.dens = .8; k.plane('render', (s * VX, VY if s < 0 else -VY, LAWN - .2), -Y if s < 0 else Y, Z, 2 * VY, top + .2 - LAWN, [] ); k.dens = 1; [k.box('white', (min(s * VX, s * VX + s * .06), y - .6, 4.2), (max(s * VX, s * VX + s * .06), y + .6, 6.05), faces='xXyYzZ') for y in (-1.9, 1.9)]; [k.plane('pane.dark', (s * (VX + .065), y + .5 * (1 if s < 0 else -1), 4.3), -Y if s < 0 else Y, Z, 1.0, 1.65) for y in (-1.9, 1.9)]
    # the front door stands open
    for s in (-1, 1): k.box('door', (s * .75 - .03, -VY + t, 0), (s * .75 + .03, -VY + t + .72, 2.5), faces='xXyYZ')
    # bands and eaves, the roof and its chimneys
    def hoop(x, y, z0, z1, w, faces):     # a band round the house: its outside, and only so much of its top and underside as sticks out
        k.box('white', (-x, -y, z0), (x, y, z1), faces='xXyY')
        for f in faces:
            z = z1 if f == 'Z' else z0; u = X if f == 'Z' else -X
            for x0, y0, x1, y1 in ((-x, -y, x, -y + w), (-x, y - w, x, y), (-x, -y + w, -x + w, y - w), (x - w, -y + w, x, y - w)): k.plane('white', (x0 if f == 'Z' else x1, y0, z), u, Y, x1 - x0, y1 - y0)
    for z, a, b in ((3.45, .07, .16), (top - .18, .12, .22)): hoop(VX + a, VY + a, z, z + b, a, 'zZ')
    e = .55; ex, ey, zt = VX + e, VY + e, top + .04; r = math.tan(math.radians(36)); up = ey * r; rx = ex - ey * .96
    hoop(ex, ey, zt, zt + .14, e, 'z'); z0 = zt + .14; k.dens = .4
    for s in (-1, 1):
        k.surf('slates', lambda u, v, s=s: ((-ex + 2 * ex * u) * (1 - v) + (-rx + 2 * rx * u) * v, s * ey * (1 - v), z0 + up * v), 8, 4, uvs=(2 * ex / 1.6, math.hypot(ey, up) / 1.6), away=(0, 0, 0)); k.surf('slates', lambda u, v, s=s: (s * (ex * (1 - v) + rx * v), (-ey + 2 * ey * u) * (1 - v), z0 + up * v), 6, 4, uvs=(2 * ey / 1.6, math.hypot(ex - rx, up) / 1.6), away=(0, 0, 0))
    k.dens = 1; k.tube('lead', [(-rx, 0, z0 + up), (rx, 0, z0 + up)], .07, 8)
    for x in (-5.2, 5.2): k.box('render', (x - .75, -.42, z0 + up - 1.0), (x + .75, .42, z0 + up + 1.15), faces='xXyYZ'); k.box('white', (x - .83, -.5, z0 + up + .95), (x + .83, .5, z0 + up + 1.1), faces='xXyYzZ'); [k.cyl('cone', (x + q, 0, z0 + up + 1.1), .14, .42, 14) for q in (-.4, .4)]
    # the porch
    px, py = 2.15, VY + 2.3; k.box('granite', (-px - .25, -py - .25, LAWN - .2), (px + .25, -VY, -.01), faces='xXyZ'); [k.box('granite', (-1.5, -py - .25 - .34 * (i + 1), LAWN - .2), (1.5, -py - .25 - .34 * i, -.01 - .09 * (i + 1) + .05), faces='xXyZ') for i in range(1)]
    for x in (-px, px):
        for y in (-py, -VY - .16): k.box('white', (x - .15, y - .15, 0), (x + .15, y + .15, 3.25), r=.01, faces='xXyY'); k.box('white', (x - .2, y - .2, 0), (x + .2, y + .2, .22), faces='xXyYZ')
    k.box('white', (-px - .32, -py - .32, 3.25), (px + .32, -VY, 3.62), faces='xXyzZ')
    for p, q in (((-px - .2, -py - .2), (px + .2, -py - .2)), ((-px - .2, -py - .2), (-px - .2, -VY)), ((px + .2, -py - .2), (px + .2, -VY))):
        k.tube('white', [(*p, 4.5), (*q, 4.5)], .035, 8); k.tube('white', [(*p, 3.74), (*q, 3.74)], .02, 6); l = math.dist(p, q); n = round(l / .14)
        for i in range(n + 1): c = [p[j] + (q[j] - p[j]) * i / n for j in (0, 1)]; k.tube('white', [(*c, 3.64), (*c, 4.5)], .035 if i in (0, n) else .012, 5)
    # inside: the hall, and beside it the lounge
    lounge = 2.6; lx0, lx1 = lounge + XP, lounge + XB; d = R; w = 2.1
    k.plane('oak.floor', (-hall, -d, 0), X, Y, 2 * hall, 2 * d); k.plane('plaster', (hall, -d, h), -X, Y, 2 * hall, 2 * d); k.plane('oak.floor', (hall, -d, 0), X, Y, lx1 - hall, 2 * d); k.plane('plaster', (lx1, -d, h), -X, Y, lx1 - hall, 2 * d)
    k.plane('plaster', (hall, -d, 0), -X, Z, 2 * hall, h, [(hall - x - .58, .75, hall - x + .58, 2.75) for x in (-3.1, 3.1)] + [(hall - .75, -1, hall + .75, 2.55)]); k.plane('plaster', (-hall, d, 0), X, Z, 2 * hall, h, [(x + hall - 1.2, -1, x + hall + 1.2, 2.72) for x in doors])
    k.plane('plaster', (-hall, -d, 0), Y, Z, 2 * d, h)
    for x, s in ((hall, -1), (lx0, 1)): k.plane('plaster', (x, d if s < 0 else -d, 0), -Y if s < 0 else Y, Z, 2 * d, h, [(d - w, -1, d + w, 2.7)])
    for y, s in ((-w, 1), (w, -1)): k.plane('plaster', (hall if s < 0 else lx0, y, 0), X if s < 0 else -X, Z, lx0 - hall, 2.7)
    k.plane('plaster', (lx0, -w, 2.7), -X, Y, lx0 - hall, 2 * w)
    k.plane('plaster', (lx1, -d, 0), -X, Z, lx1 - lx0, h, [(lx1 - 9.3 - .58, .75, lx1 - 9.3 + .58, 2.75)]); k.plane('plaster', (lx0, d, 0), X, Z, lx1 - lx0, h); k.plane('plaster', (lx1 + .0, d, 0), -Y, Z, 2 * d, h)
    for x0, x1 in ((-hall, hall), (lx0, lx1)): [k.box('white', *c, faces=f) for c, f in ((((x0, -d, h - .11), (x1, -d + .09, h)), 'Yz'), (((x0, d - .09, h - .11), (x1, d, h)), 'yz'), (((x0, -d, h - .11), (x0 + .09, d, h)), 'Xz'), (((x1 - .09, -d, h - .11), (x1, d, h)), 'xz'))]
    # along the back: the passage, with a door to the park
    k.plane('paver', (-VX, VY, 0), X, Y, 2 * VX, WIDE + .2); [k.plane('paver', (x - 1.2, VY - t, .001), X, Y, 2.4, t) for x in doors]; k.plane('granite', (-.75, -VY, .001), X, Y, 1.5, t); k.box('granite', (-VX, VY, LAWN - .2), (VX, BACK + WIDE / 2 + .25, -.004), faces='YZ'); glazing(k, (-VX, BACK + WIDE / 2), (VX, BACK + WIDE / 2), door=(VX - .9, VX + .9), ends=(True, True)); slab(k, [(-VX, BACK), (VX, BACK)], WIDE, HEAD + .32)
    k.box('beam', (-VX, BACK + WIDE / 2 - .05, HEAD), (VX, BACK + WIDE / 2 + .05, HEAD + .32), faces='yYz'); k.box('granite', (-1.6, BACK + WIDE / 2 + .25, LAWN - .2), (1.6, BACK + WIDE / 2 + 1.4, -.03), faces='xXYZ')
    for s in (-1, 1): standing(k, 'white', (s * VX, BACK - WIDE / 2), (s * VX, BACK + WIDE / 2), HEAD, HEAD + .36, (-s, 0)); standing(k, 'white', (s * VX, BACK - WIDE / 2), (s * VX, BACK + WIDE / 2 + .38), HEAD, HEAD + .66, (s, 0))

PIECES = {'villa': villa, 'armR': lambda k: arm(k, 1), 'armL': lambda k: arm(k, -1), 'way.s': way, 'way.r': lambda k: way(k, 1), 'way.l': lambda k: way(k, -1), 'end': end, 'gate': gate, **{f'room.{r}': (lambda k, r=r: gallery(k, SHELL[r])) for r in ROOMS}}
_made = {}
_hidden = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hidden.json'); HIDDEN = {k: set(v) for k, v in json.load(open(_hidden)).items()} if os.path.exists(_hidden) else {}     # what cull.py found
def key(p): return p['mat'] + ' ' + ' '.join(str(int(round(v * 1000))) for v in (*p['P'].min(0), *p['P'].max(0), *p['N'].mean(0)))
def piece(name):
    """A piece round its own middle, furnished: (its surfaces, its lamps, where its live screens hang)."""
    if name not in _made:
        import props
        k = Kit(); k.zone = name; props.lamps.clear(); props.surfaces.clear(); PIECES[name](k); props.furnish(k, name); gone = HIDDEN.get(name, ()); k.parts = [p for p in k.parts if key(p) not in gone]; _made[name] = (k.parts, [dict(q) for q in props.lamps], dict(props.surfaces.get(name, {})))
    return _made[name]
def put(a, turn, t):
    """Points (or, with t None, directions) of a piece that stands at t, turned half round or not."""
    s = -1 if turn else 1; a = np.asarray(a, float) * [s, s, 1]; return a if t is None else a + t

def build(n=7, trees=True, flip=False):
    """The whole building for n projects. The first of every piece is the one whose light is worked out (`atlas`)."""
    k = Kit(); k.lamps = []; k.plan, k.info = plan(n, flip); seen = {}
    for name, x, y, turn, _ in k.plan: seen.setdefault(name, (x, y))
    k.sides = {name: 'L' if turn else 'R' for name, x, y, turn, _ in k.plan if name.startswith('room.')}
    for name, x, y, turn, _ in k.plan:
        parts, lamps, _s = piece(name); t = np.array([x, y, 0.]); first = seen[name] == (x, y)
        for p in parts: k.parts.append({**p, 'P': put(p['P'], turn, t), 'N': put(p['N'], turn, None), 'zone': name, 'atlas': name if first and p.get('bake', 1) else None})
        for q in lamps: k.lamps.append({**q, 'at': put(q['at'], turn, t).tolist(), 'to': None if q['to'] is None else put(q['to'], turn, t).tolist(), **({'dir': put(q['dir'], turn, None).tolist()} if 'dir' in q else {})})
    if trees: import park; park.around(k, trees != 'near')
    return k
