# The materials' pictures, out of photographs of real surfaces (Poly Haven and ambientCG, CC0). Each comes as its colour, its relief (a normal
# map, measured and not guessed), its roughness and the shade in its cracks. The colour is brought to the middle the building was lit with
# (light.json is worked out with it), so the light on the walls stays right. For the browser it becomes two pictures: colour, and
# relief with the roughness in its third channel; and both once more at half the size, for phones.
#                                              python photos.py <folder with one folder for each photograph> [names]
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../src/assets/house/tex'); SRC = sys.argv[1]
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.clip(c, 0, 1) ** (1 / 2.4) - .055)
LUMA = np.array([.2126, .7152, .0722])
# photograph, middle colour (sRGB), how much of its own colour stays, its contrast, middle roughness and how far that goes, strength of the relief, of the cracks' shade, size, quality
SET = {
    'brick': ('whitewashed_brick', '#e0ded9', .10, .36, .72, .5, 1.0, .95, 1024, 76),
    'paver': ('red_brick_floor', '#7a3f2f', .9, 1.2, .34, .6, .8, .7, 1024, 78),
    'slates': ('grey_roof_tiles_02', '#494d54', .3, .9, .55, .8, 1.0, .7, 1024, 74),
    'lawn': ('Grass005', '#57792a', .9, .9, .95, .2, .9, .6, 1024, 72),
    'oak': ('laminate_floor_03', '#b28a5e', .9, 1.15, .50, 1.0, 1.0, .6, 1024, 78),
    'veneer': ('oak_veneer_01', '#b98f63', .9, 1.0, .46, .45, 1.0, .5, 1024, 76),
    'plaster': ('painted_plaster_wall', '#e6e5e0', .1, .55, .82, .3, 1.0, .5, 768, 74),
    'carpet': ('Carpet016', '#b9b8b6', .15, .9, .95, .3, 1.0, .8, 768, 72),
    'gravel': ('Gravel041', '#7d7b76', .55, 1.0, .85, .5, 1.0, .8, 768, 70),
    'concrete': ('rock_face_03', '#a3a19c', .35, 1.0, .78, .6, 1.0, .6, 1024, 72),
    'bark': ('bark_brown_02', '#7b6a5c', .6, 1.0, .88, .5, 1.0, .7, 768, 70),
    'beechbark': ('japanese_sycamore', '#7a7b74', .45, .75, .80, .5, .5, .5, 768, 70),
}
hexa = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)]) / 255.

def load(name, which, mode='RGB'):
    f = os.path.join(SRC, name, which + '.jpg')
    return np.asarray(Image.open(f).convert(mode), 'f4') / 255 if os.path.exists(f) else None

def tone(c, middle, own, contrast):
    c = lin(c); l = c @ LUMA; grey = l[..., None]; want = lin(hexa(middle)); m = c.mean((0, 1))
    hue = c / np.maximum(grey, 1e-4) / (m / (m @ LUMA)); hue = 1 + (hue - 1) * own      # how a point's colour differs from the middle's
    light = (np.maximum(l, 1e-4) / l.mean()) ** contrast; light /= light.mean()
    out = want * hue * light[..., None]; return out * (want / out.mean((0, 1)))

def fired(c, height, seed=5):
    """Every brick out of another corner of the kiln: each is a little lighter, darker or redder than the next. They are found as what stands out of the joints."""
    h, w = height.shape; level = ndimage.gaussian_filter(height, 1.2, mode='wrap'); stone = level > ndimage.uniform_filter(level, 41, mode='wrap') - .01
    which, n = ndimage.label(ndimage.binary_erosion(np.tile(stone, (2, 2)), iterations=3)); size = ndimage.sum_labels(np.ones_like(which), which, np.arange(n + 1))
    which = np.where(size[which] > 300, which, 0); near = ndimage.distance_transform_edt(which == 0, return_distances=False, return_indices=True); which = which[tuple(near)][h // 2:h // 2 + h, w // 2:w // 2 + w]
    # one that goes over the edge of the picture is the same one on the other side
    mid = np.array(ndimage.center_of_mass(np.ones_like(which), which, np.arange(n + 1))); key = {}; one = np.array([key.setdefault((round(y % h / 6), round(x % w / 6)), i) for i, (y, x) in enumerate(np.nan_to_num(mid))]); which = one[which]
    r = np.random.default_rng(seed); light = np.exp(r.normal(0, .15, n + 1)) * np.where(r.random(n + 1) < .07, .72, 1); warm = r.normal(0, .06, n + 1)
    k = np.stack([light * (1 + warm), light, light * (1 - warm * .6)], -1)[which]; k = np.where(np.roll(stone, (-h // 2, -w // 2), (0, 1))[..., None], k, 1); c = np.roll(c, (-h // 2, -w // 2), (0, 1)) * ndimage.gaussian_filter(k, (.8, .8, 0))
    print(name, 'bricks', len(np.unique(which))); return np.roll(c, (h // 2, w // 2), (0, 1))

def marble(n=2048):
    """Four slabs of 1.2 m cut out of one polished block of white marble, each turned its own way, with the finest of joints."""
    c, z, r = load('Marble012', 'c'), load('Marble012', 'n'), load('Marble012', 'r', 'L'); s = n // 2; C, N, R = np.zeros((n, n, 3), 'f4'), np.zeros((n, n, 3), 'f4'), np.zeros((n, n), 'f4')
    for k, (j, i) in enumerate(((0, 0), (0, 1), (1, 0), (1, 1))):
        cut = lambda a: np.asarray(Image.fromarray((np.rot90(a, k) * 255).astype('u1')).resize((s, s), Image.LANCZOS), 'f4') / 255
        sl = (slice(j * s, (j + 1) * s), slice(i * s, (i + 1) * s)); C[sl], R[sl] = cut(c) * (1 + .03 * (k - 1.5)), cut(r); N[sl] = [.5, .5, 1]
    y, x = np.mgrid[0:n, 0:n] + .5; d = np.minimum(np.minimum(x % s, s - x % s), np.minimum(y % s, s - y % s)); g = np.clip(1 - (d - 1.6) / 1.6, 0, 1)
    C = np.clip(C, 0, 1) * (1 - .5 * g[..., None]); R = np.clip(R, 0, 1) * (1 - g) + .8 * g
    return C, N, R

def save(name, c, n, r, size, q):
    """`c` in linear light, `n` from 0 to 1."""
    total = 0
    for tail, w in (('', size), ('-s', size // 2)):
        h = round(w * c.shape[0] / c.shape[1]); down = lambda a: np.stack([np.asarray(Image.fromarray(a[..., k].astype('f4')).resize((w, h), Image.LANCZOS)) for k in range(a.shape[2])], -1)
        C = srgb(np.clip(down(c), 0, 1)); N = down(np.concatenate([n, r[..., None]], -1))
        for s, a, qq in (('c', C, q), ('n', N[..., [0, 1, 3]], q + 2)):
            f = os.path.join(OUT, f'{name}_{s}{tail}.webp'); Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype('u1')).save(f, quality=qq, method=6, exact=True); total += os.path.getsize(f); print(f'{name}_{s}{tail}', (w, h), os.path.getsize(f) // 1024, 'KB', end='  ')
    print(); return total

if __name__ == '__main__':
    todo = sys.argv[2:] or [*SET, 'stone']; total = 0
    for name in todo:
        if name == 'stone':
            c, n, r = marble(); c = tone(c, '#c9c2b5', .45, .85); r = np.clip(.13 + (r - r.min()) * .8, .1, .9); total += save(name, c, n, r, 1024, 78); continue
        photo, middle, own, contrast, rough, far, relief, cracks, size, q = SET[name]
        c, n, r, a = load(photo, 'c'), load(photo, 'n'), load(photo, 'r', 'L'), load(photo, 'a', 'L')
        c = tone(c, middle, own, contrast)
        if name == 'paver': c = fired(c, load(photo, 'd', 'L')); c = c * (lin(hexa(middle)) / c.mean((0, 1)))
        if a is not None: k = 1 - cracks * (1 - a / max(np.percentile(a, 90), .01)).clip(0, 1); c = c * (k / k.mean())[..., None]
        xy = (n[..., :2] * 2 - 1); xy = (xy - xy.mean((0, 1))) * relief; n = np.concatenate([xy * .5 + .5, n[..., 2:]], -1)
        r = np.clip(rough + (r - r.mean()) * far, .08, 1); total += save(name, c, n, r, size, q)
    print(total // 1024, 'KB')
