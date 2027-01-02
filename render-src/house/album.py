# The photographs of every place made ready for the page: a little glow and grain as in the film, and a sheet of small ones that is there before them.
#   python album.py places ../../src/assets/house/places
# And the picture of the front, from which the film sets off:
#   python album.py front ../../src/assets/house/first
import glob, json, os, sys; from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1:3]; P = json.load(open('places.json')); os.makedirs(out, exist_ok=True); ACROSS = 6; SMALL = dict(tall=(96, 160), wide=(128, 60))
grain = np.random.default_rng(3).normal(0, 1, (512, 512)).astype('f4')
def finish(im):
    v = np.asarray(im.convert('RGB'), 'f4') / 255; w = im.width; hot = np.clip(v - .80, 0, 1) / .2; s = Image.fromarray((np.clip(hot * v, 0, 1) * 255).astype('u1')).resize((w // 4, im.height // 4), Image.BILINEAR)
    b = sum(np.asarray(s.filter(ImageFilter.GaussianBlur(w / 4 * r)).resize(im.size, Image.BICUBIC), 'f4') / 255 * m for r, m in ((.006, .07), (.022, .05))); v = 1 - (1 - v) * (1 - b)
    h, w = v.shape[:2]; g = np.tile(grain, (h // 512 + 1, w // 512 + 1))[:h, :w]; v = v + (g * .006 * (1 - .5 * v.mean(2)))[..., None]; return Image.fromarray((np.clip(v, 0, 1) * 255 + .5).astype('u1'))
def sheet(shape, light):
    names = [q['name'] for q in P[shape]]; folder = f'{src}/{shape}-{light}'
    if not all(os.path.exists(f'{folder}/{n}.png') for n in names): return print('not all there:', folder)
    w, h = SMALL[shape]; small = Image.new('RGB', (ACROSS * w, -(-len(names) // ACROSS) * h)); size = 0
    for i, n in enumerate(names):
        im = finish(Image.open(f'{folder}/{n}.png')); path = f'{out}/{n}-{shape}-{light}.webp'; im.save(path, quality=80, method=6); size += os.path.getsize(path); small.paste(im.resize((w, h), Image.LANCZOS), (i % ACROSS * w, i // ACROSS * h))
    path = f'{out}/small-{shape}-{light}.webp'; small.save(path, quality=60, method=6); print(shape, light, len(names), 'pictures', round(size / 1e6, 1), 'MB, the small ones', os.path.getsize(path) // 1000, 'kB')
if __name__ == '__main__':
    for path in glob.glob(f'{src}/hall-*.jpg'): im = finish(Image.open(path)); name = f'{out}/{os.path.basename(path)[:-4]}.webp'; im.save(name, quality=64, method=6); print(name, im.size, os.path.getsize(name) // 1000, 'kB')
    if not os.path.isdir(f'{src}/tall-day'): sys.exit()
    with ThreadPoolExecutor(4) as ex: list(ex.map(lambda a: sheet(*a), [(s, l) for s in SMALL for l in ('day', 'night')]))
