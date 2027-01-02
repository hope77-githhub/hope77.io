# Photographs of every place the walk comes to, for the building in pictures (src/components/landing/house/housePhotos.js). Each is exposed for itself, as a camera does.
#   CARD=HIP python places.py light=day shape=tall w=1080 n=96 out=places/tall-day       (names=hall-desk,r0-main for only some)
import json, math, os, sys, time
import bpy, numpy as np
import film
from film import a, Net, eye, HERE
from filmway import SHAPE
P = json.load(open(os.path.join(HERE, 'places.json')))
# how bright the middle of a picture is to be, as it is seen
AIM = dict(day=.52, night=.42); LIMITS = dict(day=(-.6, 4.5), night=(-.5, 4.5))
OWN = {('hall-living', 'night'): .50, ('hall-window', 'night'): .30}      # a lamp hangs right over the floor there, and the garage behind the glass is what one looks at
DESK = dict(day=2.1, night=1.215)      # as the film ends (filmway.py)

def box(name, P4, mat):
    me = bpy.data.meshes.new(name); me.from_pydata([(x, -z, y) for x, y, z in P4], [], [(0, 1, 2, 3)]); me.uv_layers.new(name='uv')
    for loop, uv in zip(me.uv_layers['uv'].data, [(0, 1), (1, 1), (1, 0), (0, 0)]): loop.uv = uv
    me.materials.append(mat); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o
def dark():
    k = Net('hung'); s = k.n('BsdfPrincipled', Base_Color=(.016, .016, .018, 1), Roughness=.35); k.t.links.new(s, k.t.nodes.new('ShaderNodeOutputMaterial').inputs[0]); return k.m
def hang(q, mat):
    """The frame on the wall for how a project looked before: a flat dark box a little larger than what hangs in it."""
    a_, b, c, d = [np.array(p, float) for p in q]; across, up = b - a_, a_ - d; u, v = across / np.linalg.norm(across), up / np.linalg.norm(up); out = np.cross(u, v)
    front = [a_ + (-u + v) * .035, b + (u + v) * .035, c + (u - v) * .035, d + (-u - v) * .035]; back = [p - out * .046 for p in front]
    box('hung', front, mat)
    for i in range(4): box('edge', [back[i], back[(i + 1) % 4], front[(i + 1) % 4], front[i]], mat)
def garage(g, day):
    k = Net('garage'); i = bpy.data.images.load(os.path.join(film.ASSETS, f"garage-{'day' if day else 'night'}.webp")); i.pack()
    t = k.n('TexImage', _set=dict(image=i), Vector=k.n('UVMap', _set=dict(uv_map='uv'))); s = k.n('Emission', Color=t, Strength=float(a.get('garage', .10 if day else .30))); k.t.links.new(s, k.t.nodes.new('ShaderNodeOutputMaterial').inputs[0])
    x, y, z, w, h = (g[n] for n in 'xyzwh'); box('garage', [(x - w / 2, y + h / 2, z), (x + w / 2, y + h / 2, z), (x + w / 2, y - h / 2, z), (x - w / 2, y - h / 2, z)], k.m)

def quiet():
    """The screens are part of the page, which lies over them: in the picture they are off."""
    for m in bpy.data.materials:
        if not m.name.startswith('screen.') or not m.node_tree: continue
        for n in m.node_tree.nodes:
            if n.type == 'EMISSION': n.inputs['Strength'].default_value = .002
            if n.type == 'BSDF_PRINCIPLED': n.inputs['Emission Strength'].default_value = .002

def luma(path):
    i = bpy.data.images.load(path); v = np.empty(len(i.pixels), 'f4'); i.pixels.foreach_get(v); w, h = i.size; bpy.data.images.remove(i); v = v.reshape(h, w, 4)[..., :3] @ [.2126, .7152, .0722]
    y, x = np.mgrid[0:h, 0:w]; much = np.exp(-(((x / w - .5) / .42) ** 2 + ((y / h - .5) / .42) ** 2)); return float((np.clip(v, 0, .97) * much).sum() / much.sum())
def expose(s, q, w, h, light):
    """Tries it small until the middle of the picture is as bright as it is to be."""
    aim = OWN.get((q['name'], light), AIM[light])
    s.render.resolution_x, s.render.resolution_y = w // 8, h // 8; s.cycles.samples = 24; path = os.path.join(bpy.app.tempdir, 'expose.png'); ev = 1.5; seen = []
    for _ in range(5):
        s.view_settings.exposure = ev; s.render.filepath = path; bpy.ops.render.render(write_still=True); v = luma(path); seen.append((ev, v))
        if abs(v - aim) < .012: break
        (e0, v0) = min((p for p in seen[:-1]), key=lambda p: abs(p[1] - aim), default=(ev - 1, v - .16)); steep = max(.06, (v - v0) / (ev - e0)) if ev != e0 else .16
        ev = float(np.clip(ev + np.clip((aim - v) / steep, -1.6, 1.6), *LIMITS[light]))
        if any(abs(ev - e) < .02 for e, _ in seen): break
    return ev, seen[-1][1]

if __name__ == '__main__':
    film.build(); s = bpy.context.scene; day = a['light'] == 'day'; mat = dark(); [hang(q, mat) for q in P['thens']]; garage(P['garage'], day); quiet()
    w = int(a['w']); h = 2 * round(w / SHAPE[a['shape']] / 2); s.render.resolution_percentage = 100; out = os.path.join(HERE, a['out']); os.makedirs(out, exist_ok=True); names = a['names'].split(',') if a.get('names') else None
    s.render.image_settings.file_format = 'PNG'; n = int(a['n']); notes = os.path.join(out, 'light.json'); light = json.load(open(notes)) if os.path.exists(notes) else {}
    for q in P[a['shape']]:
        path = os.path.join(out, q['name'] + '.png')
        if (names and q['name'] not in names) or (not names and os.path.exists(path)): continue
        t = time.time(); eye(q, w, h); ev, v = (DESK[a['light']], 0.) if q['name'] == 'hall-desk' else expose(s, q, w, h, a['light']); ev += float(a['ev'])
        s.render.resolution_x, s.render.resolution_y = w, h; s.cycles.samples = n; s.view_settings.exposure = ev; s.render.filepath = path; bpy.ops.render.render(write_still=True)
        light[q['name']] = round(ev, 2); json.dump(light, open(notes, 'w')); print(q['name'], 'ev', round(ev, 2), 'seen', round(v, 3), round(time.time() - t, 1), 's', flush=True)
