# The shape of the clouds: one picture that fits onto itself at every edge, so that the sky can go on drifting. How thick the
# vapour is at a place is put together from two things:
#   soft noise over ever finer noise    the large loose shapes, and the torn rims
#   round cells packed side by side     the cauliflower heads of a summer cloud: bright bulges with a dark crease between them
# Red and blue hold that, green the thin veil high over them. The page (houseMaterials.js) works out the light from how the thickness
# changes towards the sun.
import os, sys
import numpy as np
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'src', 'assets', 'house', 'tex')
N = 1024; r = np.random.default_rng(23); c = (np.arange(N) + .5) / N; X, Y = np.meshgrid(c, c)

def soft(x, y, n, m=None):
    """Noise of slopes (after Perlin), n waves to a side across and m down."""
    m = m or n; a = r.random((m, n)) * 2 * np.pi; g = np.stack([np.cos(a), np.sin(a)], -1); u, v = x * n, y * m; i, j = np.floor(u).astype(int), np.floor(v).astype(int); u, v = u - i, v - j
    at = lambda di, dj: (g[(j + dj) % m, (i + di) % n] * np.stack([u - di, v - dj], -1)).sum(-1)
    e = lambda t: t * t * t * (t * (t * 6 - 15) + 10); a, b = e(u), e(v)
    return (at(0, 0) * (1 - a) + at(1, 0) * a) * (1 - b) + (at(0, 1) * (1 - a) + at(1, 1) * a) * b
def heads(x, y, n):
    """Round heads, n to a side: 1 in the middle of each, and less towards where it meets the next."""
    p = r.random((n, n, 2)); u, v = x * n, y * n; i, j = np.floor(u).astype(int), np.floor(v).astype(int); best = np.full(x.shape, 9.)
    for dj in (-1, 0, 1):
        for di in (-1, 0, 1): q = p[(j + dj) % n, (i + di) % n]; best = np.minimum(best, (i + di + q[..., 0] - u) ** 2 + (j + dj + q[..., 1] - v) ** 2)
    return 1 - np.sqrt(best)
even = lambda a: np.argsort(np.argsort(a.ravel())).reshape(a.shape) / a.size      # every thickness as often as the next

# the rims are pulled about, as the air does
x, y = X + .022 * soft(X, Y, 5) + .008 * soft(X, Y, 17), Y + .022 * soft(X, Y, 5) + .008 * soft(X, Y, 17)
wide = sum(k * soft(x, y, n) for n, k in ((3, 1), (6, .62), (12, .36), (24, .2), (48, .11), (96, .06), (190, .03)))
round_ = sum(k * heads(x, y, n) for n, k in ((13, .5), (27, .28), (55, .16), (111, .08)))
heap = .62 * wide / wide.std() + .5 * (round_ - round_.mean()) / round_.std()
veil = sum(k * soft(x, y, n, m) for n, m, k in ((2, 7, 1), (4, 17, .6), (9, 41, .35), (19, 90, .18)))
a = np.stack([even(heap), even(veil), even(heap)], -1)
Image.fromarray(np.round(a * 255).astype('u1')).save(f'{OUT}/clouds_n.webp', quality=82, method=6); print(os.path.getsize(f'{OUT}/clouds_n.webp'))
