# Takes the grain out of the baked light with Blender's denoiser, fills the gaps between the surfaces, and packs every layer
# into a picture: the root of the light, as a share of the layer's brightest. usage: denoise.py <piece, or piece-side> ... [layers=a,b]
import sys, os, json, glob
try: import fcntl
except ImportError: fcntl = None      # on Windows: clean one piece after the other there
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, bpy
from PIL import Image
from scipy import ndimage
D = f'{HERE}/out'; WEB = f'{HERE}/web'
def clean(a, turned):
    """a: size x size x 3, already without holes. turned: a direction of its own for each surface, which tells the denoiser where one ends and the next begins."""
    n = a.shape[0]; bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = 1; s.render.compositor_device = 'CPU'; s.render.resolution_x = s.render.resolution_y = n; s.render.resolution_percentage = 100
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(c); s.camera = c
    def given(name, a):
        im = bpy.data.images.new(name, n, n, float_buffer=True, alpha=False, is_data=True); q = np.ones((n, n, 4), 'f'); q[..., :3] = a; im.pixels.foreach_set(q.ravel()); im.filepath_raw = f'{D}/_{name}{os.getpid()}.exr'; im.file_format = 'OPEN_EXR'; im.save()
        im = bpy.data.images.load(f'{D}/_{name}{os.getpid()}.exr'); im.colorspace_settings.name = 'Non-Color'; return im
    g = bpy.data.node_groups.new('g', 'CompositorNodeTree'); s.compositing_node_group = g; g.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    d = g.nodes.new('CompositorNodeDenoise'); o = g.nodes.new('NodeGroupOutput')
    for name, a_, to in (('in', a, 'Image'), ('grey', np.full_like(a, .5), 'Albedo'), ('turned', turned, 'Normal')): i = g.nodes.new('CompositorNodeImage'); i.image = given(name, a_); g.links.new(i.outputs[0], d.inputs[to])
    d.inputs['HDR'].default_value = True; g.links.new(d.outputs[0], o.inputs[0])
    s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_depth = '32'; s.render.filepath = f'{D}/_out{os.getpid()}.exr'; s.view_settings.view_transform = 'Raw'; bpy.ops.render.render(write_still=True)
    r = bpy.data.images.load(f'{D}/_out{os.getpid()}.exr'); r.colorspace_settings.name = 'Non-Color'; b = np.empty(n * n * 4, 'f'); r.pixels.foreach_get(b); return b.reshape(n, n, 4)[..., :3]
def fill(a, have):
    i = ndimage.distance_transform_edt(~have, return_distances=False, return_indices=True); return a[i[0], i[1]]
def grainy(a, have):
    """The same for the picture that goes to the denoiser: a gap takes the light of any near point of the surface beside it, not of the
    nearest alone, which would draw the grain at an edge out into stripes that the denoiser takes for a pattern and keeps."""
    n = a.shape[0]; i = ndimage.distance_transform_edt(~have, return_distances=False, return_indices=True); r = np.random.default_rng(3)
    j = [np.clip(i[k] + r.integers(-5, 6, (n, n)), 0, n - 1) for k in (0, 1)]; y, x = i[0][j[0], j[1]], i[1][j[0], j[1]]; out = a[y, x]; out[have] = a[have]; return out
def turns(have):
    """A direction for every surface."""
    at, n = ndimage.label(have); d = np.random.default_rng(5).normal(size=(n + 1, 3)).astype('f4'); d /= np.linalg.norm(d, axis=1, keepdims=True); i = ndimage.distance_transform_edt(~have, return_distances=False, return_indices=True); return d[at[i[0], i[1]]]
def buried(part, have):
    """Points that no light reaches in any layer lie inside another thing, like the end of a bar that runs into its frame. Left as they
    are, their black would show at the edge of what is in sight: so they take the light of the nearest point that has some. have: the
    points that belong to a surface. The gaps between them are as dark, and must not eat into a thin one from both sides."""
    n = len(have)
    base = part[:-2] if part[-2:] in ('-L', '-R') else part; total = None
    for f in sorted(glob.glob(f'{D}/{base}_*.npy')) + sorted(glob.glob(f'{D}/{base}-R_*.npy')):
        a = np.nan_to_num(np.load(f)[..., :3].astype('f4')).max(-1); m = a.shape[0]
        if m < n: a = a.repeat(n // m, 0).repeat(n // m, 1)
        elif m > n: a = a.reshape(n, m // n, n, m // n).max((1, 3))
        total = a if total is None else np.maximum(total, a)
    # a single dark point is only grain; a patch of them is a place inside something
    return ndimage.binary_dilation(ndimage.binary_opening(total < 1e-6, np.ones((3, 3))) & have, iterations=1)
if __name__ == '__main__':
    p = f'{WEB}/light.json'; only = [q[7:].split(',') for q in sys.argv if q.startswith('layers=')]
    for part in [q for q in sys.argv[1:] if '=' not in q]:
        for f in sorted(glob.glob(f'{D}/{part}_*.npy')):
            layer = f.rsplit('_', 1)[1][:-4]
            if only and layer not in only[0]: continue
            a = np.load(f).astype('f4'); have = a[..., 3] > .5; rgb = np.nan_to_num(grainy(a[..., :3], have)); lim = np.percentile(rgb[have], 99.95); rgb = np.minimum(rgb, lim * 2)
            out = np.maximum(clean(rgb, turns(have)), 0); have &= ~buried(part, have); out = fill(out, have);      # only now: before it, single dark points are grain that the denoiser needs to see
            top = float(np.percentile(out[have].max(-1), 99.9))
            v = np.sqrt(np.clip(out / top, 0, 1)) * 255; v = np.floor(v + np.random.default_rng(1).random(v.shape)).clip(0, 255).astype('u1')
            Image.fromarray(v[::-1]).save(f'{WEB}/{part}-{layer}.webp', quality=80, method=6)
            with open(f'{D}/lock', 'w') as lock:      # several of these may run side by side
                if fcntl: fcntl.flock(lock, fcntl.LOCK_EX)
                info = json.load(open(p)) if os.path.exists(p) else {}; info[f'{part}-{layer}'] = round(top, 4); json.dump(info, open(p, 'w'), indent=0, sort_keys=True)
            print(part, layer, 'top', round(top, 3), 'KB', os.path.getsize(f'{WEB}/{part}-{layer}.webp') // 1024, flush=True)
