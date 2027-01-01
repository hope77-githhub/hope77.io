# The two oaks as seen from the side, for the wood round the park: one picture each, lit evenly from the sky, so that the page
# can light them itself. A tree far off is then two triangles instead of five thousand.
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, bpy, blend, park
from kit import Kit
from PIL import Image
OUT = os.path.join(HERE, '../../src/assets/house/tex'); WIDE = 13.6       # metres across, and as many up
sheets = []
for kind in ('oak1', 'oak2'):
    s = blend.clear(); k = Kit(); k.zone = 'tree'; park.KINDS[kind](k); mats = {n: blend.material(n, bumps=False) for n in {p['mat'] for p in k.parts}}; blend.mesh('tree', k.parts, mats); blend.sky(top=(1, 1, 1), low=(.72, .74, .72), power=1.25)
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = WIDE; c.clip_end = 200; o = bpy.data.objects.new('c', c); o.location = (0, -60, WIDE / 2); o.rotation_euler = (np.pi / 2, 0, 0); s.collection.objects.link(o); s.camera = o
    s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = 1024; s.cycles.samples = 40; s.cycles.use_denoising = True; s.cycles.transparent_max_bounces = 64; s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.filepath = f'/tmp/{kind}.png'; bpy.ops.render.render(write_still=True)
    im = Image.open(f'/tmp/{kind}.png').convert('RGBA'); a = np.asarray(im).astype(float) / 255
    from scipy import ndimage
    solid = a[..., 3] > .5; i = ndimage.distance_transform_edt(~solid, return_distances=False, return_indices=True); rgb = np.where(solid[..., None], a[..., :3], a[i[0], i[1], :3]); sheets.append(Image.fromarray((np.dstack([rgb, a[..., 3]]) * 255 + .5).astype('u1')).resize((512, 512), Image.LANCZOS))
both = Image.new('RGBA', (1024, 512)); [both.paste(q, (512 * j, 0)) for j, q in enumerate(sheets)]; both.save(f'{OUT}/wood_c.webp', quality=82, method=6, exact=True); import os; print('wood', both.size, os.path.getsize(f'{OUT}/wood_c.webp') // 1024, 'KB')
