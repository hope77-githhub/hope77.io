# Works out how much light every point of the building gets, and keeps it as pictures of numbers (one .npy for every piece and layer):
#   sky    the open sky alone            sunA, sunB, sunC   the sun of the morning, noon and evening, only what it throws on from surface to surface
#   lamps  the building's own lights
# Every layer holds the bounces, and with them the soft dark of corners and gaps (ambient occlusion).
# usage: bake.py <samples> <layers, by commas> <projects> <flip: 0 or 1> <scale> <piece> ...
# A gallery lies on the one side of the way or, turned half round, on the other. Only the sun tells the two apart, so its layers
# are worked out for both: in the building as it is, and with every gallery turned to its other side (flip).
import os, sys, time, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, bpy, blend
from layout import ATLAS, SUNS, sun_at, assemble
n, layers, count, flip, scale, parts = int(sys.argv[1]), sys.argv[2].split(','), int(sys.argv[3]), sys.argv[4] == '1', float(sys.argv[5]), sys.argv[6:]
t = time.time(); s = blend.clear(); k = assemble(count, trees='near', flip=flip); lamps = k.lamps; mats = {}
k.parts = [p for p in k.parts if p['mat'] not in ('glass',)]   # the glass lets all of it through
for p in k.parts: p.setdefault('atlas', None); p.setdefault('lm', np.zeros((len(p['P']), 2)))     # the plants: in the way of the light, but without a picture of their own
for name in {p['mat'] for p in k.parts}: mats[name] = blend.material(name, lamps=1, bumps=False, dome=(0, 0, 0))
glow = {}                       # what shines by itself, and how strongly: it is put out for the layers that are not its own
for name, m in mats.items():
    for q in m.node_tree.nodes:
        if q.type == 'BSDF_PRINCIPLED': q.inputs['Metallic'].default_value = 0; q.inputs['Specular IOR Level'].default_value = .25
        if q.type == 'EMISSION': glow[name] = (q.inputs[1], 0 if name == 'coast' else q.inputs[1].default_value)
objs = {a: blend.mesh(a, [p for p in k.parts if p['atlas'] == a], mats) for a in parts}; blend.mesh('rest', [p for p in k.parts if p['atlas'] not in parts], mats)
s.cycles.samples = n; s.cycles.use_denoising = False; s.cycles.max_bounces = 10; s.cycles.diffuse_bounces = 6; s.cycles.glossy_bounces = 2; s.cycles.transparent_max_bounces = 24; s.cycles.caustics_reflective = False; s.cycles.caustics_refractive = False; s.cycles.sample_clamp_indirect = 6; s.cycles.use_adaptive_sampling = False; s.render.use_persistent_data = True
b = s.render.bake; b.use_pass_indirect = True; b.use_pass_color = False; b.margin = 0; b.use_clear = True
print('ready', round(time.time() - t, 1), flush=True)
for layer in layers:
    for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    for name, (socket, power) in glow.items(): socket.default_value = power if layer == 'lamps' else 0
    blend.sky(power=1 if layer == 'sky' else 0); b.use_pass_direct = not layer.startswith('sun')
    if layer.startswith('sun'): blend.sun(sun_at(SUNS[layer]), math.pi)     # a sun that gives 1 on a surface facing it
    if layer == 'lamps': blend.lamps(lamps)
    for atlas in parts:
        t = time.time(); size = int(ATLAS[atlas] * scale); name = f'{atlas}-{k.sides[atlas]}' if layer.startswith('sun') and atlas in k.sides else atlas; im = bpy.data.images.new('light', size, size, float_buffer=True, alpha=True); im.generated_color = (0, 0, 0, 0)
        for m in mats.values():
            nt = m.node_tree; x = nt.nodes.get('light') or nt.nodes.new('ShaderNodeTexImage'); x.name = 'light'; x.image = im; nt.nodes.active = x
        o = objs[atlas]; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; o.data.uv_layers.active = o.data.uv_layers['lm']
        bpy.ops.object.bake(type='DIFFUSE', margin=0, use_clear=True)
        a = np.empty(size * size * 4, 'f'); im.pixels.foreach_get(a); a = a.reshape(size, size, 4); np.save(f'{HERE}/out/{name}_{layer}.npy', a.astype('f2')); bpy.data.images.remove(im)
        print(name, layer, 'secs', round(time.time() - t, 1), 'mean', a[a[..., 3] > .5][:, :3].mean(0).round(3), 'cover', round(float((a[..., 3] > .5).mean()), 2), flush=True)
