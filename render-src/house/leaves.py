# The twigs on the trees, put together out of scanned leaves (ambientCG LeafSet024 and LeafSet028, CC0). Every leaf hangs its own way: it is seen
# shorter or narrower by that, lies in its own light, and shades the ones behind it. Each twig comes as its colour with the clear ground
# round it, and as the way its leaves are turned (for the light of the moment, houseMaterials.js); both once more at half the size, for phones.
#                                              python leaves.py <folder with one folder for each set>
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../src/assets/house/tex'); SRC = sys.argv[1]
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.clip(c, 0, 1) ** (1 / 2.4) - .055)
LUMA = np.array([.2126, .7152, .0722]); blur = ndimage.gaussian_filter
SIZE = 1024; OVER = 2

def cut(name, stem, flip_out):
    """The single leaves of a scan, each with its tip up: colour, relief, and how much of a point it covers."""
    read = lambda which, mode: np.asarray(Image.open(os.path.join(SRC, name, f'{name}_1K-PNG_{which}.png')).convert(mode), 'f4') / 255
    c, n, a = lin(read('Color', 'RGB')), read('NormalGL', 'RGB') * 2 - 1, read('Opacity', 'L'); which, k = ndimage.label(ndimage.binary_dilation(a > .5, iterations=2)); out = []
    for s in ndimage.find_objects(which):
        if (s[0].stop - s[0].start) * (s[1].stop - s[1].start) < 4000: continue
        C, N, A = c[s], n[s], a[s]
        if stem == 'left': C, A, N = np.rot90(C), np.rot90(A), np.rot90(N); N = np.stack([-N[..., 1], N[..., 0], N[..., 2]], -1)      # its stem is at the left: a quarter round, and its relief with it
        out.append((C.copy(), N.copy(), A.copy()))
    print(name, len(out), 'leaves'); return out

def twig(name, leaves, seed, size, pairs, reach, step, wood, colour, open_=.42):
    r = np.random.default_rng(seed); n = SIZE * OVER; rgb, way, cover = np.zeros((n, n, 3), 'f4'), np.zeros((n, n, 2), 'f4'), np.zeros((n, n), 'f4')
    bend = lambda t: np.array([n * (.5 + .035 * np.sin(t * 4.2 + .6)), n * (.995 - .76 * t)]); twigs = [[bend(t) for t in np.linspace(0, 1, 14)]]
    for i in range(pairs):
        t = .08 + .86 * i / (pairs - 1); side = 1 if i % 2 else -1; o = bend(t); a = side * r.uniform(.8, 1.25); l = n * reach * (1 - .55 * t) * r.uniform(.8, 1.08)
        twigs.append([o + np.array([np.sin(a * (1 - .3 * q)), -np.cos(a * (1 - .3 * q))]) * l * q for q in np.linspace(0, 1, 8)])
    from PIL import ImageDraw
    im = Image.new('L', (n, n)); d = ImageDraw.Draw(im)
    for k, pts in enumerate(twigs): d.line([tuple(p) for p in pts], fill=255, width=n // (150 if k == 0 else 300), joint='curve')
    bark = np.asarray(im, 'f4') / 255; rgb += lin(np.array(wood))[None, None] * bark[..., None]; cover = np.maximum(cover, bark); put = []
    for k, pts in enumerate(twigs):
        l = sum(np.hypot(*(q - p)) for p, q in zip(pts, pts[1:])); m = max(3, round(l / (size * n * step)))
        for i in range(m + 1):
            t = .1 + .9 * i / m; j = min(len(pts) - 2, int(t * (len(pts) - 1))); f = t * (len(pts) - 1) - j; o = pts[j] * (1 - f) + pts[j + 1] * f; u = pts[j + 1] - pts[j]
            put.append((r.random(), o, np.arctan2(u[0], -u[1]) + (0 if i == m else (1 if i % 2 else -1) * r.uniform(.45, 1.15)), size * n * r.uniform(.66, 1.15)))
    # no twig is full everywhere: between its sprays one sees through it, or the whole of it would look like one large leaf
    holes = blur(r.random((40, 40)), 1.7); holes = (holes - holes.min()) / np.ptp(holes)
    put = [p for p in put if holes[int(np.clip(p[1][1] / n, 0, .999) * 40), int(np.clip(p[1][0] / n, 0, .999) * 40)] > open_ + r.normal(0, .05)]
    for g, o, turn, long in sorted(put, key=lambda p: p[0]):
        C, N, A = leaves[r.integers(len(leaves))]; h, w = A.shape
        if r.random() < .5: C, A, N = C[:, ::-1], A[:, ::-1], N[:, ::-1] * [-1, 1, 1]
        pitch, roll = r.normal(0, .55), r.normal(0, .6); sy, sx = long / h * np.cos(np.clip(pitch, -1.15, 1.15)), long / h * np.cos(np.clip(roll, -1.1, 1.1))      # what is tilted is seen shorter
        c, s = np.cos(turn), np.sin(turn); half = int(long * .75) + 3; mid = o + np.array([s, -c]) * h * sy / 2; x0, y0 = int(mid[0]) - half, int(mid[1]) - half; side = 2 * half
        # from a point of the picture to one of the leaf
        M = np.array([[c / sy, -s / sy], [s / sx, c / sx]]); off = np.array([h / 2, w / 2]) - M @ np.array([mid[1] - y0, mid[0] - x0])
        move = lambda p: ndimage.affine_transform(p, M, off, (side, side), order=1, mode='constant')
        pre = max(.01, .32 / max(sy, sx)); a = np.clip(move(blur(A, pre)) * 1.15, 0, 1)
        if a.max() < .05: continue
        ys, xs = slice(max(0, y0), min(n, y0 + side)), slice(max(0, x0), min(n, x0 + side))
        if ys.start >= ys.stop or xs.start >= xs.stop: continue
        inn = (slice(ys.start - y0, ys.stop - y0), slice(xs.start - x0, xs.stop - x0)); a = a[inn][..., None]; col = np.stack([move(blur(C[..., i] * A, pre)) / np.maximum(move(blur(A, pre)), .05) for i in range(3)], -1)[inn]
        rel = np.stack([move(blur(N[..., i], pre)) for i in range(2)], -1)[inn]
        # what lies behind it is in its shade, most so close by
        shade = blur(np.pad(a[..., 0], 0), long * .07)[..., None] * .55; rgb[ys, xs] *= 1 - shade
        depth = .42 + .62 * g; yellow = r.normal(0, .07); col = colour(col, r) * depth * np.exp(r.normal(0, .12)) * [1 + yellow, 1, 1 - yellow]
        lean = np.array([np.sin(roll), np.sin(pitch)]); rx, ry = rel[..., 0] * .9 + lean[0], rel[..., 1] * .9 + lean[1]; turned = np.stack([rx * c + ry * s, -rx * s + ry * c], -1)
        rgb[ys, xs] = rgb[ys, xs] * (1 - a) + col * a; way[ys, xs] = way[ys, xs] * (1 - a) + turned * a; cover[ys, xs] = np.maximum(cover[ys, xs], a[..., 0])
    less = lambda p: p.reshape(SIZE, OVER, SIZE, OVER, -1).mean((1, 3)); cover = less(cover)[..., 0]; w = np.maximum(cover, 1e-4)[..., None]; rgb, way = less(rgb) / w * (cover > .004)[..., None], less(way) / w * (cover > .004)[..., None]
    # the colour goes on under the clear parts, so that no dark rim shows
    full = np.clip(cover * 1.0, 0, 1)[..., None]; c, v, k = rgb.copy(), way.copy(), full.copy()
    for s in (2, 5, 12, 30, 80):
        bw = blur(full[..., 0], s)[..., None]; f = lambda p: np.stack([blur(p[..., i] * full[..., 0], s) for i in range(p.shape[-1])], -1) / np.maximum(bw, 1e-4); take = (k < .5) & (bw > 2e-3); c, v, k = np.where(take, f(rgb), c), np.where(take, f(way), v), np.where(take, 1, k)
    mean = (rgb * full).sum((0, 1)) / full.sum(); print(name, len(put), 'set down, covers', cover.mean().round(3), 'middle', (srgb(mean) * 255).round())
    colour8 = Image.fromarray((np.concatenate([srgb(np.clip(c, 0, 1)), cover[..., None]], -1) * 255 + .5).astype('u1'), 'RGBA'); way8 = Image.fromarray((np.concatenate([np.clip(v * .5 + .5, 0, 1), np.full((SIZE, SIZE, 1), .5)], -1) * 255 + .5).astype('u1'))
    for tail, s in (('', 1), ('-s', 2)):
        for what, im, q in (('c', colour8.resize((SIZE // s,) * 2, Image.LANCZOS), 76), ('n', way8.resize((SIZE // (2 * s),) * 2, Image.LANCZOS), 70)):
            f = os.path.join(OUT, f'{name}_{what}{tail}.webp'); im.save(f, quality=q, method=6, exact=True); print(' ', os.path.basename(f), im.size, os.path.getsize(f) // 1024, 'KB')

def green(c, r): return c * [.62, .58, .60]
def red(c, r):
    """A maple in the autumn: from dark wine to orange, with the veins and spots of the scan."""
    l = (c @ LUMA)[..., None]; l = l / max(float(np.median(l[l > .002])) if (l > .002).any() else 1, .01); t = r.random(); k = np.array([.20, .012, .012]) * (1 - t) + np.array([.47, .055, .018]) * t
    return k * np.clip(l, .2, 2.2) ** .55

if __name__ == '__main__':
    only = sys.argv[2:]
    if not only or 'broad' in only: twig('broad', cut('LeafSet024', 'down', 0), 2, .062, 19, .60, .20, (.30, .25, .18), green, .47)
    if not only or 'maple' in only: twig('maple', cut('LeafSet028', 'left', 0), 1, .105, 14, .55, .20, (.27, .14, .10), red, .36)
