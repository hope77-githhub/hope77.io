# The sky over the building, out of three photographs of a whole real one (HDRI, Poly Haven, CC0): by day, as the sun sets, and with the
# moon up. Each is turned so that its sun stands in the middle, its blinding disc is taken out (houseMaterials.js draws the sun where it
# stands at the hour), and what is left is kept as the logarithm of the light: eight bits then hold it from the darkest blue to the glow.
# More rows are spent on what is low over the horizon, where one looks.        python sky.py <folder with the .hdr files>
import json, os, sys
import numpy as np
from PIL import Image
import hdr
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../src/assets/house/sky')
LUMA = np.array([.2126, .7152, .0722]); W, H, BEND = 4096, 768, 1.5
# photograph, how bright its middle sky is to be, how far round the sun the disc is taken out (degrees), and the most that is left, as a multiple
# of the middle; then the light it was balanced for (a camera makes an evening and a moonlit night almost white), and how strong its colours are
SKIES = {'day': ('kloofendal_48d_partly_cloudy_puresky_4k', .46, 3.2, 6, (.96, 1, 1.05), 1.22), 'dusk': ('qwantani_sunset_puresky_4k', .17, 2.2, 15, (1.10, .96, .96), 1.34), 'night': ('qwantani_moonrise_puresky_4k', .0125, 3.0, 9, (.74, .96, 1.42), 1.0)}

def sample(a, x, y):
    h, w, _ = a.shape; x0, y0 = np.floor(x).astype(int), np.clip(np.floor(y).astype(int), 0, h - 2); fx, fy = (x - x0)[..., None], np.clip(y - y0, 0, 1)[..., None]
    g = lambda i, j: a[j, i % w]
    return (g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx) * fy

os.makedirs(OUT, exist_ok=True); notes = {}
for name, (file, middle, disc, most, white, strong) in SKIES.items():
    a = hdr.read(os.path.join(sys.argv[1], file + '.hdr')); h, w, _ = a.shape; L = a[:h // 2] @ LUMA
    # where the sun is: the middle of its brightest points
    yy, xx = np.nonzero(L > L.max() * .5); cx, cy = xx.mean() + .5, yy.mean() + .5; high = 90 - cy * 180 / h
    el = 90 * ((H - .5 - np.arange(H)) / H) ** BEND; az = (np.arange(W) + .5) / W - .5
    AZ, EL = np.meshgrid(az, el); p = sample(a, (AZ + cx / w) * w - .5, (90 - EL) * h / 180 - .5)
    # the disc: what lies round it goes on over it
    r, e = np.radians(AZ * 360), np.radians(EL); s = np.radians(high); far = np.degrees(np.arccos(np.clip(np.sin(e) * np.sin(s) + np.cos(e) * np.cos(s) * np.cos(r), -1, 1)))
    ring = (far > disc) & (far < disc * 1.5); edge = p[ring].mean(0); t = np.clip((far - disc * .55) / (disc * .75), 0, 1)[..., None]; t = t * t * (3 - 2 * t); p = edge * (1 - t) + p * t
    p = p * np.array(white); lum = (p @ LUMA)[..., None]; p = np.maximum(lum + (p - lum) * strong, lum * .04)
    lum = p @ LUMA; p = p * (middle / np.median(lum[EL > 4])); lum = p @ LUMA
    cap = middle * most; over = lum > cap * .6; k = np.where(over, cap * (.6 + .4 * (1 - np.exp(-(lum / cap - .6) / .4))), lum) / np.maximum(lum, 1e-9); p = p * k[..., None]
    lo = np.log2(max(np.percentile(p, .05) * .8, 1e-4)); hi = np.log2(p.max()); code = np.clip((np.log2(np.maximum(p, 1e-6)) - lo) / (hi - lo), 0, 1)
    # a little noise of less than one step, so that the slow changes of the sky do not come out in bands
    im = Image.fromarray((code * 255 + np.random.default_rng(3).random(code.shape[:2])[..., None]).clip(0, 255).astype('u1'))
    for tail, size, q in (('', (W, H), 93), ('-s', (W // 2, H // 2), 90)):
        f = os.path.join(OUT, f'{name}{tail}.webp'); im.resize(size, Image.LANCZOS).save(f, quality=q, method=6); print(name + tail, size, os.path.getsize(f) // 1024, 'KB')
    # what it gives to the ground, what the ground sees at the horizon, and overhead
    solid = np.cos(e) * np.gradient(-np.radians(el))[:, None]; up = (p * (np.sin(e) * solid)[..., None]).sum((0, 1)) / (np.sin(e) * solid).sum()
    low = p[(EL > 1) & (EL < 6)].mean(0); top = p[EL > 55].mean(0)
    notes[name] = dict(from_=round(float(lo), 4), stops=round(float(hi - lo), 4), high=round(float(high), 2), gives=[round(float(v), 4) for v in up], low=[round(float(v), 4) for v in low], top=[round(float(v), 4) for v in top]); print(notes[name])
json.dump({'bend': BEND, **{k: {('from' if n == 'from_' else n): x for n, x in v.items()} for k, v in notes.items()}}, open(os.path.join(HERE, '../../src/assets/house/sky.json'), 'w'), separators=(',', ':'))
