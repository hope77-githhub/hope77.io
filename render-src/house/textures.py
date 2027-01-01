# Tileable surfaces for the building, made from nothing but numbers (no photographs): every noise is built in the
# frequency domain, so its left edge meets its right one and its top its bottom.
# Each surface is three maps: colour (sRGB), height -> normal (x, y) and roughness packed in one picture.
import numpy as np, sys, os
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex')
rng = np.random.default_rng(77)

def fnoise(h, w, beta=2.0, sx=1.0, sy=1.0, lo=0, hi=1e9, seed=None):
    """Periodic noise with a power spectrum 1/f^beta; sx, sy stretch it; lo, hi keep a band (cycles per tile)."""
    r = np.random.default_rng(seed) if seed is not None else rng
    fy = np.fft.fftfreq(h)[:, None] * h * sy
    fx = np.fft.rfftfreq(w)[None, :] * w * sx
    f = np.hypot(fx, fy)
    amp = np.where((f >= max(lo, .5)) & (f <= hi), 1 / np.maximum(f, .5) ** (beta / 2), 0)
    spec = amp * np.exp(2j * np.pi * r.random(amp.shape)) * np.sqrt(-np.log(r.random(amp.shape) + 1e-12))
    n = np.fft.irfft2(spec, s=(h, w)); n -= n.mean()
    return n / (n.std() + 1e-9)

def blur(a, s):
    h, w = a.shape[:2]
    fy = np.fft.fftfreq(h)[:, None]; fx = np.fft.rfftfreq(w)[None, :]
    k = np.exp(-2 * (np.pi * s) ** 2 * (fx ** 2 + fy ** 2))
    if a.ndim == 3: return np.stack([blur(a[..., i], s) for i in range(a.shape[2])], -1)
    return np.fft.irfft2(np.fft.rfft2(a) * k, s=(h, w))
S = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def cells(h, w, n, seed, aspect=1.0):
    """Distance to the nearest of n scattered points, periodic, in pixels, and which one it is."""
    from scipy.spatial import cKDTree
    r = np.random.default_rng(seed); p = r.random((n, 2)) * [h, w * 1.0]
    t = cKDTree(p * [1, aspect], boxsize=[h, w * aspect]); yy, xx = np.mgrid[0:h, 0:w]
    d, i = t.query(np.stack([yy + .5, (xx + .5) * aspect], -1).reshape(-1, 2) % [h, w * aspect], k=2)
    return d[:, 0].reshape(h, w), d[:, 1].reshape(h, w), i[:, 0].reshape(h, w)
hexa = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)]) / 255.
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.clip(c, 0, 1) ** (1 / 2.4) - .055)
def ramp(t, stops):
    t = np.clip(t, 0, 1); xs = [s[0] for s in stops]; cs = np.array([hexa(s[1]) for s in stops])
    return np.stack([np.interp(t, xs, cs[:, k]) for k in range(3)], -1)
def save(name, col, height, rough, metres, strength=1.0, cavity=0.0):
    """height is in metres, `metres` the width of the tile. Cavities are darkened in the colour: small shade the light of the room does not reach."""
    h, w = height.shape; px = metres / w
    gx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) / (2 * px); gy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) / (2 * px)
    nx, ny = -gx * strength, gy * strength; l = np.sqrt(nx ** 2 + ny ** 2 + 1)
    if cavity:
        d = height - blur(height, 5); d = d / (np.abs(d).max() + 1e-12)
        occ = 1 - cavity * np.clip(-d * 2.2, 0, 1)
        col = srgb(lin(col) * occ[..., None])
    Image.fromarray((np.clip(col, 0, 1) * 255 + .5).astype('u1')).save(f'{OUT}/{name}_c.png')
    n = np.stack([nx / l * .5 + .5, ny / l * .5 + .5, np.clip(rough, 0, 1)], -1)
    Image.fromarray((np.clip(n, 0, 1) * 255 + .5).astype('u1')).save(f'{OUT}/{name}_n.png')
    print(name, (h, w), 'mean', col.mean((0, 1)).round(3), 'rough', rough.mean().round(3))

def joints(h, w, ny, nx, width, soft=1.0):
    """1 on the joints of an even grid, 0 on the slabs."""
    yy, xx = np.mgrid[0:h, 0:w] + .5; ch, cw = h / ny, w / nx
    d = np.minimum(np.minimum(yy % ch, ch - yy % ch), np.minimum(xx % cw, cw - xx % cw))
    return 1 - S(d, width / 2, width / 2 + soft)

def travertine(h=2048, w=2048, m=2.4):
    ny, nx = 4, 2; ph, pw = h // ny, w // nx
    col = np.zeros((h, w, 3)); hei = np.zeros((h, w)); ro = np.zeros((h, w))
    wob = fnoise(h, w, 2.6, 1.2, .35, hi=24, seed=3)
    for j in range(ny):
        for i in range(nx):
            s = 100 + j * nx + i; r = np.random.default_rng(s)
            sl = (slice(j * ph, (j + 1) * ph), slice(i * pw, (i + 1) * pw))
            big = fnoise(h, w, 2.4, 2.6, .16, hi=60, seed=s)          # beds of stone, lying flat
            fine = fnoise(h, w, 1.5, 3.4, .07, lo=30, hi=700, seed=s + 50)
            yy = np.mgrid[0:h, 0:w][0] / h
            bed = np.sin((yy * r.uniform(15, 21) + wob * .30 + r.random()) * 2 * np.pi) * .5 + .5
            t = .52 + .12 * big + .08 * fine + .11 * (bed - .5) + r.uniform(-.05, .05)
            c = ramp(t, [(0, '#bba789'), (.25, '#cdbda2'), (.5, '#dacdb6'), (.75, '#e4dac8'), (1, '#ede6d8')])
            # the pores: long holes that follow the beds
            hole = fnoise(h, w, 1.1, 1.5, .30, lo=40, hi=420, seed=s + 90) + .9 * (bed - .55) * 2 + .25 * big
            pit = S(hole, 2.35, 2.9)
            z = -.0022 * pit + .00010 * fine + .00015 * big
            c = c * (1 - .46 * pit[..., None])
            col[sl], hei[sl], ro[sl] = c[sl], z[sl], (.42 + .05 * fine + .42 * pit)[sl]
    g = joints(h, w, ny, nx, 3.2, 2); hei -= .003 * g; col *= (1 - .42 * g)[..., None]; ro = ro + .3 * g
    save('travertine', col, hei, np.clip(ro, .25, .95), m, 1.0, .35)

def concrete(h=1024, w=2048, m=3.6):
    """Smooth cast panels of 1.8 by 0.9 m with the cone holes of their ties."""
    cloud = fnoise(h, w, 2.9, 1, 1, hi=40, seed=11); run = fnoise(h, w, 2.2, 2.2, .35, hi=120, seed=12)
    grain = fnoise(h, w, .6, lo=120, seed=13); mid = fnoise(h, w, 1.8, lo=8, hi=160, seed=14)
    col = np.zeros((h, w)); ny, nx = 2, 2; ph, pw = h // ny, w // nx
    for j in range(ny):
        for i in range(nx): col[j * ph:(j + 1) * ph, i * pw:(i + 1) * pw] = np.random.default_rng(20 + j * 2 + i).uniform(-.028, .028)
    v = .655 + col + .030 * cloud + .020 * run + .011 * mid + .010 * grain
    d1, _, _ = cells(h, w, 1500, 31); r = np.random.default_rng(32)
    size = .8 + 2.1 * r.random(1500) ** 4; _, _, idx = cells(h, w, 1500, 31); bug = 1 - S(d1, size[idx] * .6, size[idx] * .6 + 1.1)  # blow holes
    hei = .00012 * mid + .00003 * grain - .0016 * bug; v = v * (1 - .32 * bug)
    px = m / w; yy, xx = np.mgrid[0:h, 0:w] + .5
    hole = np.zeros((h, w)); lip = np.zeros((h, w))
    for cy in (.225, .675, 1.125, 1.575):
        for cx in (.3, .9, 1.5, 2.1, 2.7, 3.3):
            d = np.hypot((yy * px - cy), (xx * px - cx)); hole = np.maximum(hole, 1 - S(d, .0125, .0155)); lip = np.maximum(lip, (1 - S(d, .016, .034)))
    hei -= .014 * hole; v = v * (1 - .62 * hole) * (1 - .05 * lip)
    g = joints(h, w, ny, nx, 2.4, 2.2); hei -= .0035 * g; v *= (1 - .42 * g)
    stain = S(run + .6 * cloud, .9, 2.6); v *= 1 - .07 * stain
    c = np.stack([v * 1.008, v * .998, v * .978], -1)
    save('concrete', c, hei, np.clip(.58 + .05 * cloud + .03 * mid + .3 * hole + .2 * bug, .3, .95), m, 1.0, .25)

def cast(h=1024, w=2048, m=3.6):
    """The concrete of the roofs: poured against smooth boards, whose joints have left the finest of lines."""
    cloud = fnoise(h, w, 2.9, hi=36, seed=311); run = fnoise(h, w, 2.3, 1.4, .5, hi=110, seed=312); grain = fnoise(h, w, .6, lo=130, seed=313); mid = fnoise(h, w, 1.8, lo=8, hi=170, seed=314)
    v = .785 + .024 * cloud + .014 * run + .010 * mid + .009 * grain; yy, xx = np.mgrid[0:h, 0:w] + .5
    d1, _, idx = cells(h, w, 700, 331); size = .7 + 1.5 * np.random.default_rng(332).random(700) ** 4; bug = 1 - S(d1, size[idx] * .6, size[idx] * .6 + 1.1)
    g = joints(h, w, 3, 1, 1.4, 1.5); v = v * (1 - .24 * bug) * (1 - .16 * g); hei = .00010 * mid + .00003 * grain - .0012 * bug + .0006 * g
    save('cast', np.stack([v * 1.004, v, v * .985], -1), hei, np.clip(.50 + .05 * cloud + .03 * mid + .2 * bug, .3, .95), m, 1.0, .2)

def oak(h=1024, w=1024, m=1.2, n=10, name='oak', stops=None, gap=2.0):
    """Boards that run up the picture."""
    yy, xx = np.mgrid[0:h, 0:w]; pw = w / n; col = np.zeros((h, w, 3)); hei = np.zeros((h, w)); ro = np.zeros((h, w))
    stops = stops or [(0, '#7d5c3c'), (.3, '#a27b52'), (.55, '#b98f63'), (.8, '#c9a377'), (1, '#d7b68d')]
    fine = fnoise(h, w, 1.0, 1, 26, lo=60, seed=5); pores = fnoise(h, w, .5, 1, 14, lo=90, seed=6)
    for k in range(n):
        r = np.random.default_rng(200 + k); a, b = int(round(k * pw)), int(round((k + 1) * pw)); sl = (slice(None), slice(a, b))
        warp = fnoise(h, w, 3.2, 2.2, 9, hi=36, seed=300 + k); x = (xx - (a + b) / 2 + r.uniform(-.9, .9) * pw) / pw
        ring = np.sin(2 * np.pi * (x * r.uniform(3.2, 6.5) + .62 * warp + .8 * np.cos(2 * np.pi * yy / h + r.random() * 6)))
        t = .52 + .13 * ring + .10 * fine + r.uniform(-.13, .13)
        c = ramp(t, stops); p = S(pores, 1.35, 2.3); c = c * (1 - .26 * p[..., None])
        col[sl] = c[sl]; hei[sl] = (-.00022 * p + .00005 * fine + .00005 * ring)[sl]; ro[sl] = (.50 + .05 * ring + .12 * p + r.uniform(-.04, .04))[sl]
    g = joints(h, w, 1, n, gap, 1.6) if gap else np.zeros((h, w)); yyj = np.minimum(yy, h - yy); hei -= .0025 * g; col *= (1 - .50 * g)[..., None]; ro += .25 * g
    save(name, col, hei, np.clip(ro, .2, .95), m, 1.0, .2)

def veneer(): oak(name='veneer', n=3, gap=0)

def stone(h=2048, w=2048, m=2.4):
    """The floor: honed limestone in slabs of 1.2 m, with shells and a little speck in it."""
    cloud = fnoise(h, w, 2.8, hi=30, seed=41); mid = fnoise(h, w, 1.7, lo=10, hi=260, seed=42); fine = fnoise(h, w, .7, lo=200, seed=43)
    v = .60 + .030 * cloud + .028 * mid + .014 * fine
    for j in range(2):
        for i in range(2): v[j * h // 2:(j + 1) * h // 2, i * w // 2:(i + 1) * w // 2] += np.random.default_rng(60 + j * 2 + i).uniform(-.022, .022)
    c = ramp(v, [(0, '#8d8578'), (.35, '#b0a89a'), (.6, '#c6bfb2'), (.85, '#d8d2c6'), (1, '#e6e1d7')])
    d1, d2, idx = cells(h, w, 9000, 44); r = np.random.default_rng(45); size = 1.2 + 4.6 * r.random(9000) ** 3; tone = r.uniform(-.17, .14, 9000)
    chip = 1 - S(d1, size[idx], size[idx] + 1.4); c = np.clip(c + (chip * tone[idx])[..., None], 0, 1)
    vein = np.abs(fnoise(h, w, 2.4, hi=70, seed=47)); vein = (1 - S(vein, .0, .035)) * S(cloud, .2, 1.4); c *= (1 - .12 * vein)[..., None]
    g = joints(h, w, 2, 2, 4.0, 1.6); hei = .00004 * mid - .0014 * g; c *= (1 - .48 * g)[..., None]
    save('stone', c, hei, np.clip(.30 + .05 * cloud + .05 * mid + .02 * fine + .5 * g, .14, .9), m, 1.0, 0)

def plaster(h=1024, w=1024, m=2.0):
    cloud = fnoise(h, w, 2.6, hi=40, seed=51); tro = fnoise(h, w, 2.0, .6, 1.3, lo=6, hi=120, seed=52); fine = fnoise(h, w, .6, lo=150, seed=53)
    v = .90 + .010 * cloud + .009 * tro + .006 * fine
    save('plaster', np.stack([v, v * .995, v * .98], -1), .00022 * tro + .00005 * fine, np.clip(.80 + .03 * tro, 0, 1), m)

def carpet(h=512, w=512, m=.64):
    yy, xx = np.mgrid[0:h, 0:w]; n = 64; u, v = xx / w * n, yy / h * n
    a = np.abs(np.sin(np.pi * u)) ; b = np.abs(np.sin(np.pi * v)); weave = np.where((np.floor(u) + np.floor(v)) % 2 == 0, a * (1 - .5 * b), b * (1 - .5 * a))
    f = fnoise(h, w, .5, lo=40, seed=61); g = fnoise(h, w, 2, hi=12, seed=62); t = .74 + .20 * (weave - .5) + .07 * f + .03 * g
    save('carpet', np.stack([t] * 3, -1), .0011 * weave + .0002 * f, np.clip(.95 - .05 * weave, 0, 1), m, 1, .3)

def moss(h=1024, w=1024, m=2.0):
    a = fnoise(h, w, 2.0, hi=60, seed=71); b = fnoise(h, w, 1.1, lo=40, seed=72); d1, _, _ = cells(h, w, 5200, 73); bump = 1 - S(d1, 0, 11)
    t = .42 + .12 * a + .12 * b + .20 * (bump - .4)
    save('moss', ramp(t, [(0, '#1f2a12'), (.3, '#3a4a1f'), (.55, '#566a2d'), (.8, '#7a8a45'), (1, '#a3a869')]), .006 * bump + .0016 * b + .004 * a, np.full((h, w), .95), m, .8, .5)

def gravel(h=1024, w=1024, m=1.0):
    d1, d2, idx = cells(h, w, 5600, 81); r = np.random.default_rng(82); tone = r.normal(0, .075, 5600); edge = S(d2 - d1, .4, 4.5)
    dome = np.sqrt(np.clip(1 - (d1 / 11) ** 2, 0, 1)) * edge; f = fnoise(h, w, 1.2, lo=60, seed=83)
    t = (.60 + tone[idx] + .03 * f) * (.28 + .72 * edge)
    save('gravel', np.stack([t * 1.01, t * .99, t * .95], -1), .006 * dome, np.full((h, w), .9), m, .7, .4)

def leaves():
    """Twigs with leaves on a clear ground: the maple's with their pointed fingers, a broad green one, and blades of grass."""
    from PIL import ImageDraw
    def sheet(name, draw, seed, n=512, over=4):
        r = np.random.default_rng(seed); c = Image.new('RGBA', (n * over // 2, n * over // 2), (0, 0, 0, 0)); d = ImageDraw.Draw(c); draw(d, r, n * over // 2); c = c.resize((n, n), Image.LANCZOS)
        a = np.asarray(c).astype(float) / 255; w = a[..., 3:]; rgb = a[..., :3]
        # the colour goes on under the clear parts, so that no dark rim shows
        for s in (2, 5, 12, 30): b = blur(rgb * w, s); bw = blur(w, s); f = np.where(bw > 1e-3, b / np.maximum(bw, 1e-3), 0); rgb = np.where(w > .5, rgb, f); w = np.maximum(w, (bw > 1e-3) * .6)
        Image.fromarray((np.concatenate([np.clip(rgb, 0, 1), a[..., 3:]], -1) * 255 + .5).astype('u1'), 'RGBA').save(f'{OUT}/{name}_c.png'); print(name, a[..., 3].mean().round(2))
    def sprig(d, r, n, leaf, tones, wood, size, pairs, reach):
        """A twig with side twigs to the left and the right, and on each of them leaves by turns, the dark ones of the shade first."""
        bend = lambda t: np.array([n * (.5 + .035 * np.sin(t * 4.2 + .6)), n * (.995 - .74 * t)]); out = []; twigs = [[bend(t) for t in np.linspace(0, 1, 12)]]
        for i in range(pairs):
            t = .10 + .80 * i / (pairs - 1); side = 1 if i % 2 else -1; o = bend(t); a = side * r.uniform(.95, 1.25); l = n * reach * (1 - .48 * t) * r.uniform(.86, 1.05); pts = []
            for q in np.linspace(0, 1, 7): w = a * (1 - .28 * q); pts.append(o + np.array([np.sin(w), -np.cos(w)]) * l * q)
            twigs.append(pts)
        for k, pts in enumerate(twigs): d.line([tuple(p) for p in pts], fill=wood + (255,), width=max(2, n // (150 if k == 0 else 260)), joint='curve')
        for k, pts in enumerate(twigs):
            l = sum(np.hypot(*(q - p)) for p, q in zip(pts, pts[1:])); m = max(3, round(l / (size * n * .40)))
            for i in range(m + 1):
                t = (.16 if k else .05) + (1.0 - (.16 if k else .05)) * i / m; j = min(len(pts) - 2, int(t * (len(pts) - 1))); f = t * (len(pts) - 1) - j; o = pts[j] * (1 - f) + pts[j + 1] * f; u = pts[j + 1] - pts[j]; along = np.arctan2(u[0], -u[1]); out.append((r.random(), o, along + (0 if i == m else (1 if i % 2 else -1) * r.uniform(.55, 1.0)), size * n * r.uniform(.78, 1.12)))
        for g, o, t, l in sorted(out, key=lambda q: q[0]): leaf(d, r, n, o, t, l, tones(np.clip(g * .85 + r.uniform(0, .15), 0, 1)))
    def between(*c): return lambda g: tuple(int(np.interp(g, np.linspace(0, 1, len(c)), [q[i] for q in c])) for i in range(3))
    def oval(d, r, n, o, t, l, col):
        q = np.linspace(0, 1, 12); w = .27 * np.sin(np.pi * q ** .82) ** .9; ax, sd = np.array([np.sin(t), -np.cos(t)]), np.array([np.cos(t), np.sin(t)]); fold = r.uniform(.80, .94)
        for e, k in ((1, 1.0), (-1, fold)): d.polygon([tuple(o + ax * l * a + sd * l * b * e) for a, b in zip(q, w)] + [tuple(o + ax * l * a) for a in q[::-1]], fill=tuple(int(v * k) for v in col) + (255,))       # the two halves lie in different light
        d.line([tuple(o), tuple(o + ax * l * .94)], fill=tuple(min(255, int(v * 1.16 + 8)) for v in col) + (255,), width=max(1, n // 560))
    def fingers(d, r, n, o, t, l, col):
        c = o + np.array([np.sin(t), -np.cos(t)]) * l * .30; at = lambda w, k: tuple(c + np.array([np.sin(t + w), -np.cos(t + w)]) * l * .62 * k); pts = []; d.line([tuple(o), tuple(c)], fill=(96, 30, 24, 255), width=max(1, n // 420))
        for f, k in zip((-2.25, -1.45, -.72, 0, .72, 1.45, 2.25), (.46, .76, .95, 1.08, .95, .76, .46)): pts += [at(f + w, k * q) for w, q in ((-.33, .30), (-.15, .62), (0, 1), (.15, .62), (.33, .30))]
        d.polygon(pts + [at(3.14, .1)], fill=col + (255,)); d.polygon([at(3.14, .1)] + pts[17:], fill=tuple(int(v * .86) for v in col) + (255,))
        for f, k in zip((-1.45, -.72, 0, .72, 1.45), (.66, .84, .98, .84, .66)): d.line([tuple(c), at(f, k)], fill=tuple(int(v * .74) for v in col) + (255,), width=max(1, n // 600))
    def maple(d, r, n): sprig(d, r, n, fingers, between((92, 14, 12), (158, 26, 16), (204, 58, 24)), (70, 34, 24), .15, 7, .46)
    def broad(d, r, n): sprig(d, r, n, oval, between((30, 52, 20), (58, 88, 32), (88, 118, 44), (122, 144, 62)), (74, 64, 46), .098, 11, .50)
    def blades(d, r, n):
        for i in range(46):
            x, h, b, w = r.uniform(.28, .72) * n, r.uniform(.55, .98) * n, r.normal(0, .20) * n, r.uniform(.006, .011) * n; g = r.uniform(0, 1); col = tuple(int(a + (c - a) * g) for a, c in zip((74, 92, 40), (176, 170, 96))) + (255,); q = np.linspace(0, 1, 12); cx = x + b * q ** 2; cy = n - h * q; ww = w * (1 - q ** 2)
            d.polygon(list(zip(cx - ww, cy)) + list(zip((cx + ww)[::-1], cy[::-1])), fill=col)
    def hang(d, r, n):
        for j in range(5):
            x0 = n * (.14 + .18 * j + r.uniform(-.04, .04)); sway = r.uniform(-.05, .05) * n; d.line([(x0, 0), (x0 + sway, n)], fill=(96, 92, 48, 255), width=n // 190)
            for i in range(26):
                t = i / 25; x, y, s, side = x0 + sway * t, n * (t * .97), r.uniform(.085, .13) * n, 1 if i % 2 else -1; g = r.uniform(0, 1); col = tuple(int(a + (c - a) * g) for a, c in zip((70, 96, 34), (150, 172, 84))) + (255,); a = side * r.uniform(.35, .75); u = np.array([np.sin(a), np.cos(a)]); v = np.array([u[1], -u[0]]); q = np.linspace(0, 1, 8); w = .085 * np.sin(np.pi * q ** .7)
                o = np.array([x, y]); d.polygon([tuple(o + u * s * p + v * s * b) for p, b in zip(q, w)] + [tuple(o + u * s * p - v * s * b) for p, b in zip(q[::-1], w[::-1])], fill=col)
    sheet('willow', hang, 4); sheet('maple', maple, 1); sheet('broad', broad, 2, 768); sheet('blades', blades, 3)

def courses(h, w, rows, cols, half=True):
    """Bricks in running bond: how far each pixel is from the nearest joint, and a number for every brick."""
    yy, xx = np.mgrid[0:h, 0:w] + .5; ch, cw = h / rows, w / cols; r = np.floor(yy / ch).astype(int); x = xx + (r % 2) * (cw / 2 if half else 0); c = np.floor(x / cw).astype(int) % cols
    return np.minimum(yy % ch, ch - yy % ch), np.minimum(x % cw, cw - x % cw), r * cols + c

def brick(h=1152, w=1152, m=1.44):
    """A wall of bricks under many coats of white paint: 24 cm long, 12 courses to 80 cm."""
    rows, cols = 21, 6; dy, dx, i = courses(h, w, rows, cols); px = m / w; wob = fnoise(h, w, 2.2, lo=6, hi=90, seed=402) * 1.1; d = np.minimum(dy, dx) + wob
    r = np.random.default_rng(401); tone, lean = r.normal(0, 1, rows * cols), r.normal(0, 1, rows * cols); face = S(d, 2.0, 8.5); rough = fnoise(h, w, 1.5, lo=12, hi=260, seed=403); cloud = fnoise(h, w, 2.8, hi=14, seed=404); pit = S(fnoise(h, w, 1.1, lo=40, hi=260, seed=405), 2.5, 3.2) * face
    hei = .0042 * face + .00038 * rough + .0009 * lean[i] * face - .0016 * pit
    v = .895 + .012 * cloud + .010 * tone[i] * face + .007 * rough - .055 * (1 - face) - .05 * pit
    save('brick', np.stack([v * 1.004, v, v * .982], -1), hei, np.clip(.62 + .05 * rough + .12 * (1 - face), .3, .95), m, 1.0, .22)

def paver(h=1152, w=1152, m=1.44):
    """The floor: red brown clay tiles of 24 by 12 cm, worn smooth and waxed."""
    rows, cols = 12, 6; dy, dx, i = courses(h, w, rows, cols); r = np.random.default_rng(411); tone = r.normal(0, 1, rows * cols); warm = r.normal(0, 1, rows * cols); wob = fnoise(h, w, 2.0, lo=10, hi=120, seed=412) * .5; d = np.minimum(dy, dx) + wob
    face = S(d, 1.6, 4.4); cloud = fnoise(h, w, 2.2, lo=3, hi=80, seed=413); fine = fnoise(h, w, .8, lo=80, seed=414); speck = S(fnoise(h, w, .7, lo=90, seed=415), 2.1, 2.9)
    c = ramp(.5 + .17 * tone[i] + .05 * cloud + .03 * fine, [(0, '#4a211a'), (.3, '#6b3226'), (.55, '#84402f'), (.8, '#9a5540'), (1, '#ae6b52')]); c = c * (1 + .035 * warm[i])[..., None]; c = c * (1 - .35 * speck)[..., None]
    c = c * face[..., None] + np.array([.33, .28, .25]) * (1 - face[..., None])
    save('paver', c, .0016 * face + .00006 * cloud + .0003 * tone[i] * face, np.clip(.36 + .05 * cloud + .04 * fine + .4 * (1 - face), .18, .95), m, 1.0, .15)

def slates(h=1024, w=1024, m=1.6):
    """A roof of slates, each row lying over the one below it."""
    rows, cols = 8, 6; yy, xx = np.mgrid[0:h, 0:w] + .5; dy, dx, i = courses(h, w, rows, cols); r = np.random.default_rng(421); tone = r.normal(0, 1, rows * cols); up = (yy % (h / rows)) / (h / rows); grain = fnoise(h, w, 1.7, 1.0, .5, lo=8, hi=300, seed=422); cloud = fnoise(h, w, 2.6, hi=20, seed=423)
    gap = S(dx, 1.0, 3.0); edge = S(1 - up, .0, .03); v = .30 + .030 * tone[i] + .016 * grain + .014 * cloud; c = np.stack([v * .96, v * 1.0, v * 1.07], -1) * (.45 + .55 * gap * edge)[..., None]
    save('slates', c, .010 * up * gap + .0005 * grain + .0006 * tone[i], np.clip(.58 + .05 * grain, .3, .95), m, 1.0, .2)

def lawn(h=1024, w=1024, m=2.4):
    """Cut grass: thousands of short blades, seen from above."""
    a = fnoise(h, w, 2.2, hi=30, seed=431); b = fnoise(h, w, 1.2, lo=30, hi=400, seed=432); r = np.random.default_rng(433); blades = np.zeros((h, w)); n = 15000; y, x, t, l = r.random(n) * h, r.random(n) * w, r.random(n) * 6.283, r.uniform(7, 17, n); z = r.random(n)
    order = np.argsort(z)
    for q in np.linspace(0, 1, 18): blades[(y + np.sin(t) * l * q)[order].astype(int) % h, (x + np.cos(t) * l * q)[order].astype(int) % w] = (z * (.45 + .55 * q))[order]
    g = blur(blades, .7); g = (g - g.mean()) / g.std(); v = .47 + .085 * g + .035 * b + .035 * a
    save('lawn', ramp(v, [(0, '#27380f'), (.3, '#41581c'), (.5, '#5b7529'), (.72, '#7d9440'), (1, '#a9b465')]), .0030 * g + .0008 * b, np.full((h, w), .92), m, .7, .2)


def bark(h=1024, w=512, m=.9):
    """The bark of an old oak: long ridges with deep furrows between them."""
    a = fnoise(h, w, 1.6, .22, 1.0, lo=2, hi=16, seed=441); b = fnoise(h, w, 1.3, .4, 1.0, lo=12, hi=120, seed=442); f = fnoise(h, w, .9, lo=60, seed=443); ridge = np.clip(1 - np.abs(a + .35 * b) * 1.15, 0, 1) ** 1.3; furrow = 1 - ridge; moss = S(fnoise(h, w, 2.4, lo=2, hi=40, seed=444), .9, 2.2) * S(furrow, .35, .9)
    c = ramp(.20 + .62 * furrow + .05 * f + .05 * b, [(0, '#241d17'), (.35, '#4b3f33'), (.65, '#75675a'), (1, '#a1968a')]); c = c * (1 - .45 * moss[..., None]) + np.array([.23, .27, .14]) * .45 * moss[..., None]
    save('bark', c, .010 * furrow + .0008 * f, np.full((h, w), .92), m, 1.0, .5)

def beechbark(h=768, w=768, m=1.0):
    """The bark of a beech: smooth and grey, with fine lines across it and patches of lichen."""
    a = fnoise(h, w, 2.2, lo=2, hi=40, seed=451); b = fnoise(h, w, 1.4, 1.0, .18, lo=18, hi=240, seed=452); f = fnoise(h, w, .8, lo=80, seed=453); line = S(b, 1.25, 2.1); lichen = S(fnoise(h, w, 1.7, lo=5, hi=120, seed=454), 1.0, 1.7)
    v = .42 + .045 * a + .018 * f - .10 * line; c = np.stack([v * 1.02, v, v * .945], -1); c = c * (1 - .5 * lichen[..., None]) + np.array([.56, .58, .50]) * .5 * lichen[..., None]
    save('beechbark', c, .0011 * a + .0006 * f - .0016 * line, np.full((h, w), .84), m, 1.0, .4)


if __name__ == '__main__':
    todo = sys.argv[1:] or ['travertine', 'concrete', 'cast', 'oak', 'veneer', 'stone', 'plaster', 'carpet', 'moss', 'gravel', 'leaves', 'brick', 'paver', 'slates', 'lawn']
    for n in todo: globals()[n]()
