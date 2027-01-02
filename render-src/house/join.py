# The frames of the film joined: one shot goes over into the next, a little glow round what is bright, a little grain, and a file that begins at once.
#   python join.py film/day-wide ../../src/assets/video/entry/entry-wide-day.mp4 5500        (kbit/s; 3200 for the upright ones)
import glob, os, struct, sys, time
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageFilter
from filmway import FPS, OVER
src, out = sys.argv[1], sys.argv[2]; rate = int(sys.argv[3]) if len(sys.argv) > 3 else 7000
shots = [sorted(glob.glob(f'{src}/{i}-*.jpg')) for i in range(3)]; n = round(OVER * FPS); plan = []      # every frame of the film as [(file, share), ...]
for i, s in enumerate(shots):
    for f, p in enumerate(s):
        if i and f < n: u = (f + 1) / (n + 1); u = u * u * (3 - 2 * u); plan[len(plan) - n + f].append((p, u))
        else: plan.append([(p, 1.)])
tmp = out + '.frames'; os.makedirs(tmp, exist_ok=True); grain = np.random.default_rng(3).normal(0, 1, (8, 512, 512)).astype('f4')
def one(k):
    path = f'{tmp}/{k:04d}.png'
    def glow(p):
        im = Image.open(p).convert('RGB'); v = np.asarray(im, 'f4') / 255; w = im.width; hot = np.clip(v - .80, 0, 1) / .2; s = Image.fromarray((np.clip(hot * v, 0, 1) * 255).astype('u1')).resize((w // 4, im.height // 4), Image.BILINEAR)
        b = sum(np.asarray(s.filter(ImageFilter.GaussianBlur(w / 4 * r)).resize(im.size, Image.BICUBIC), 'f4') / 255 * m for r, m in ((.006, .07), (.022, .05))); return 1 - (1 - v) * (1 - b)
    a = glow(plan[k][0][0])
    for p, u in plan[k][1:]: a = np.sqrt(a * a * (1 - u) + glow(p) ** 2 * u)
    h, w = a.shape[:2]; g = np.tile(grain[k % 8], (h // 512 + 1, w // 512 + 1))[:h, :w]; g = np.roll(g, (k * 131 % 512, k * 77 % 512), (0, 1)); lum = a.mean(2); a = a + (g * .0075 * (1 - .5 * lum))[..., None]
    Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype('u1')).save(path, compress_level=1)
t = time.time()
with ThreadPoolExecutor(6) as ex: list(ex.map(one, range(len(plan))))
print(len(plan), 'frames', round(time.time() - t, 1), 's')
import bpy
s = bpy.context.scene; w, h = Image.open(f'{tmp}/0000.png').size; s.sequence_editor_create(); strip = s.sequence_editor.strips.new_image('f', os.path.abspath(f'{tmp}/0000.png'), 1, 1)
for k in range(1, len(plan)): strip.elements.append(f'{k:04d}.png')
s.frame_start, s.frame_end = 1, len(plan); s.render.fps = FPS; s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100; s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'; s.render.use_sequencer = True
i = s.render.image_settings; i.media_type = 'VIDEO'; i.file_format = 'FFMPEG'; f = s.render.ffmpeg; f.format = 'MPEG4'; f.codec = 'H264'; f.constant_rate_factor = 'NONE'; f.video_bitrate = rate; f.maxrate = round(rate * 1.6); f.minrate = 0; f.buffersize = rate * 2; f.gopsize = FPS * 2; f.ffmpeg_preset = 'BEST'; f.audio_codec = 'NONE'
s.render.filepath = os.path.abspath(out); bpy.ops.render.render(animation=True); print('written', os.path.getsize(out) / 1e6, 'MB', round(time.time() - t, 1), 's')

# the table of the film in front of its pictures, so that it can begin while it is still being fetched
def atoms(b, a, e):
    while a < e:
        n, k = struct.unpack('>I4s', b[a:a + 8]); head = 8
        if n == 1: n = struct.unpack('>Q', b[a + 8:a + 16])[0]; head = 16
        yield k.decode('latin1'), a, n or e - a, head; a += n or e - a
def shift(b, a, e, by):
    for k, s, n, h in atoms(b, a, e):
        if k in ('moov', 'trak', 'mdia', 'minf', 'stbl'): shift(b, s + h, s + n, by)
        elif k == 'stco':
            c = struct.unpack('>I', b[s + 12:s + 16])[0]; v = struct.unpack(f'>{c}I', b[s + 16:s + 16 + 4 * c]); b[s + 16:s + 16 + 4 * c] = struct.pack(f'>{c}I', *[x + by for x in v])
        elif k == 'co64':
            c = struct.unpack('>I', b[s + 12:s + 16])[0]; v = struct.unpack(f'>{c}Q', b[s + 16:s + 16 + 8 * c]); b[s + 16:s + 16 + 8 * c] = struct.pack(f'>{c}Q', *[x + by for x in v])
def faststart(path):
    b = open(path, 'rb').read(); parts = {k: (s, n) for k, s, n, _ in atoms(b, 0, len(b))}; order = [k for k, *_ in atoms(b, 0, len(b))]
    if order.index('moov') > order.index('mdat'):
        s, n = parts['moov']; moov = bytearray(b[s:s + n]); shift(moov, 0, n, n); f, m = parts['ftyp']; rest = b''.join(b[a:a + l] for k, a, l, _ in atoms(b, 0, len(b)) if k not in ('moov', 'ftyp', 'free'))
        cut = sum(l for k, a, l, _ in atoms(b, 0, len(b)) if k == 'free' and a < parts['mdat'][0])
        if cut: moov = bytearray(b[s:s + n]); shift(moov, 0, n, n - cut)
        b = b[f:f + m] + bytes(moov) + rest; open(path, 'wb').write(b)
    print(path, order, '->', [k for k, *_ in atoms(b, 0, len(b))], round(len(b) / 1e6, 2), 'MB')
faststart(out)
