# The way in, as a film: pictures of the building with its light worked out by Blender's path tracer, along the way of filmway.py.
#   CARD=HIP python film.py light=day shape=wide from=0 to=10 step=1 n=64 out=film/day-wide       (or views=<json of poses> for single pictures, and views=front for the one it sets off from)
import gzip, json, math, os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import bpy, numpy as np
import blend, museum
from filmway import SHAPE, night as night_ev, shots
from layout import sun_at
ASSETS = os.environ.get('ASSETS', os.path.join(HERE, '../../src/assets/house'))
a = dict(light='day', shape='wide', n='64', w='1920', out='film/try', views='', share='.74', ev='0', sky='1', sun='9', projects='7'); a.update(q.split('=', 1) for q in sys.argv[1:])

def heaven(name, notes, sun_to, power):
    """The site's own photograph of a real sky as the world round the scene, turned so that its sun stands where the lamp of the sun does."""
    from PIL import Image
    n = notes[name]; code = np.asarray(Image.open(os.path.join(ASSETS, 'sky', name + '.webp')).convert('RGB')).astype('f4') / 255
    h, w, _ = code.shape; W, H = w, w // 2
    el = 90 - (np.arange(H) + .5) * 180 / H; row = h * (1 - np.clip(np.maximum(el, .05) / 90, 0, 1) ** (1 / notes['bend'])) - .5
    y0 = np.clip(np.floor(row).astype(int), 0, h - 2); f = np.clip(row - y0, 0, 1)[:, None, None]; p = code[y0] * (1 - f) + code[y0 + 1] * f
    p = np.exp2(n['from'] + p * n['stops']); p[el < -2] *= .35
    out = np.ones((H, W, 4), 'f4'); out[..., :3] = p[::-1]
    im = bpy.data.images.new('heaven', W, H, float_buffer=True); im.colorspace_settings.name = 'Linear Rec.709'; im.pixels.foreach_set(out.ravel()); im.pack()
    w = bpy.data.worlds.new('sky'); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear(); N, L = nt.nodes.new, nt.links.new
    g, m, t, b, o = N('ShaderNodeTexCoord'), N('ShaderNodeMapping'), N('ShaderNodeTexEnvironment'), N('ShaderNodeBackground'), N('ShaderNodeOutputWorld')
    t.image = im; t.interpolation = 'Cubic'; b.inputs[1].default_value = power
    m.inputs['Rotation'].default_value = (0, 0, -math.atan2(sun_to[1], sun_to[0]))
    L(g.outputs['Generated'], m.inputs[0]); L(m.outputs[0], t.inputs[0]); L(t.outputs[0], b.inputs[0]); L(b.outputs[0], o.inputs[0])

# how often the photographs fit into the places that were measured out for the painted ones, and how deep their relief is (houseMaterials.js)
FITS = dict(brick=(.72, .72), paver=(1.44 / 1.9,) * 2, slates=(1.6 / 1.5,) * 2, oak=(1.2 / 2.1,) * 2, veneer=(1.2 / 1.83,) * 2, carpet=(.64 / 1.7,) * 2, gravel=(1 / 1.2,) * 2, bark=(.6, 1.2), beechbark=(1, .5), concrete=(3.6 / 2.7, 1.8 / 2.7))
RELIEF = dict(brick=1, paver=.9, slates=1, lawn=.8, concrete=.9, oak=.8, veneer=.6, stone=.7, plaster=.6, carpet=1, moss=.9, gravel=1, bark=1.2, beechbark=.9)
TONE = dict(render=(.86, .83, .77), gravel=(.70, .63, .53), plaster=(.96, .94, .90), **{'leaf.creeper': (.74, .68, .66)})
WEATHERED = dict(brick=.8, plaster=.9, concrete=1, slates=1.1, stone=.5)
def picture(name, data=False):
    f = os.path.join(ASSETS, 'tex', name + '.webp'); im = bpy.data.images.get(name + '.photo')
    if not im:
        if not os.path.exists(f): return blend.image(name, data)
        im = bpy.data.images.load(f); im.name = name + '.photo'
        if data: im.colorspace_settings.name = 'Non-Color'
    return im
FLOWS = []      # what goes on with the time: water
class Net:
    """A material's nodes, written as sums: every method adds one and hands on what comes out of it."""
    def __init__(s, name): s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.t = s.m.node_tree; s.t.nodes.clear()
    def n(s, kind, out=0, _set=None, **inp):
        q = s.t.nodes.new('ShaderNode' + kind)
        for k, v in (_set or {}).items(): setattr(q, k, v)
        for k, v in inp.items():
            i = q.inputs[int(k[1:])] if k[0] == '_' and k[1:].isdigit() else q.inputs[k.replace('_', ' ')]
            if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, i)
            else: i.default_value = v
        return q.outputs[out]
    def math(s, op, a, b=0., c=0.): return s.n('Math', _set=dict(operation=op), _0=a, _1=b, _2=c)
    def vec(s, op, a, b=(0, 0, 0)): return s.n('VectorMath', _set=dict(operation=op), _0=a, _1=b)
    def noise(s, at, scale, detail=2., flows=0.):
        if not flows: return s.n('TexNoise', Vector=at, Scale=scale, Detail=detail)
        v = s.t.nodes.new('ShaderNodeValue'); FLOWS.append((v, flows)); return s.n('TexNoise', _set=dict(noise_dimensions='4D'), Vector=at, W=v.outputs[0], Scale=scale, Detail=detail)
    def ramp(s, v, a, b, lo=0., hi=1.): return s.n('MapRange', _set=dict(interpolation_type='SMOOTHSTEP'), _0=v, _1=a, _2=b, _3=lo, _4=hi)
    def blend(s, f, a, b, how='MIX'):
        q = s.t.nodes.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = how
        for i, v in ((0, f), (6, a), (7, b)):
            if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, q.inputs[i])
            else: q.inputs[i].default_value = v if i == 0 else (*v, 1) if len(v) == 3 else v
        return q.outputs[2]
POWER = dict(day=1.5, night=3.4); MOON = (.25, .93, .27); NOTES = json.load(open(os.path.join(ASSETS, 'sky.json')))
def veil(k, surface, clear=None):
    """What lies between the eye and something far off: a little of the sky's own light."""
    far = 5200 if a['light'] == 'day' else 3000; colour = [v * POWER[a['light']] * .93 for v in NOTES[a['light']]['low']]; p = k.t.nodes.new('ShaderNodeLightPath'); d = k.t.nodes.new('ShaderNodeCameraData')
    f = k.math('MULTIPLY', k.math('SUBTRACT', 1., k.math('EXPONENT', k.math('DIVIDE', d.outputs['View Distance'], -far))), p.outputs['Is Camera Ray'])
    e = k.n('Emission', Color=(*colour, 1), Strength=1.); o = k.t.nodes.new('ShaderNodeOutputMaterial'); s = k.n('MixShader', _0=f, _1=surface, _2=e)
    if clear is not None: s = k.n('MixShader', _0=clear, _1=k.n('BsdfTransparent'), _2=s)
    k.t.links.new(s, o.inputs[0]); return k.m
def lawn_colour(k, at):
    """No lawn is one green: tufts, dry patches, damp ones, and the stripes of the mower."""
    near = k.n('TexImage', _set=dict(image=picture('lawn_c')), Vector=k.vec('DIVIDE', at, (2.4, 2.4, 1))); wide = k.n('TexImage', _set=dict(image=picture('lawn_c')), Vector=k.vec('MULTIPLY', at, (.079, .079, 1)))
    c = k.blend(.42, near, wide); c = k.blend(1., c, (.60, .56, .36), 'MULTIPLY'); dry = k.ramp(k.noise(at, .16, 3.), .50, .72); damp = k.ramp(k.noise(k.vec('ADD', at, (31, 7, 0)), .23, 3.), .52, .70)
    c = k.blend(dry, c, k.blend(1., c, (1.34, 1.10, .80), 'MULTIPLY')); c = k.blend(damp, c, k.blend(1., c, (.62, .78, .66), 'MULTIPLY')); f = k.ramp(k.noise(at, .55, 4.), .3, .75, .72, 1.28)
    c = k.blend(1., c, k.n('CombineColor', _0=f, _1=f, _2=f), 'MULTIPLY'); grey = k.n('RGBToBW', Color=c); return k.blend(.22, c, k.n('CombineColor', _0=k.math('MULTIPLY', grey, 1.10), _1=grey, _2=k.math('MULTIPLY', grey, .62)))
def material(name, lamps=1., dome=(0, 0, 0)):
    from mats import M
    d = M[name]; k = Net(name); g = k.t.nodes.new('ShaderNodeNewGeometry'); at = g.outputs['Position']
    if name == 'coast': return veil(k, k.n('BsdfDiffuse', Color=(.05, .07, .06, 1)))
    if 'glow' in d: return blend.material(name, lamps=lamps, dome=dome)
    if d.get('clear'):
        f = k.n('Fresnel', IOR=1.5); f = k.math('MULTIPLY', f, 1.); s = k.n('MixShader', _0=f, _1=k.n('BsdfTransparent', Color=(.94, .965, .955, 1)), _2=k.n('BsdfGlossy', Roughness=0.))
        o = k.t.nodes.new('ShaderNodeOutputMaterial'); k.t.links.new(s, o.inputs[0]); return k.m
    uv = k.n('UVMap', _set=dict(uv_map='uv')); tint = tuple(np.multiply(d.get('tint', (1, 1, 1)), TONE.get(name, (1, 1, 1))))
    if 'alpha' in d:
        q = k.t.nodes.new('ShaderNodeTexImage'); q.image = picture(d['tex'] + '_c'); q.image.alpha_mode = 'CHANNEL_PACKED'; k.t.links.new(k.vec('MULTIPLY', uv, (1, 1, 1)), q.inputs[0]); own = k.t.nodes.new('ShaderNodeObjectInfo').outputs['Random']
        c = k.blend(1., q.outputs[0], tint, 'MULTIPLY'); v = k.ramp(k.noise(at, 1.1, 2.), .3, .7, .78, 1.2); c = k.blend(1., c, k.n('CombineColor', _0=v, _1=v, _2=v), 'MULTIPLY')
        s = k.n('MixShader', _0=.38, _1=k.n('BsdfPrincipled', Base_Color=c, Roughness=.62, Specular_IOR_Level=.16), _2=k.n('BsdfTranslucent', Color=k.blend(1., c, (1.25, 1.35, .6), 'MULTIPLY')))
        return veil(k, s, k.math('GREATER_THAN', q.outputs[1], .42))
    if name == 'sea':
        w = k.math('ADD', k.math('MULTIPLY', k.noise(k.vec('MULTIPLY', at, (.10, .28, 1)), 1., 5., .22), 1.), k.math('MULTIPLY', k.noise(k.vec('MULTIPLY', at, (.9, 1.7, 1)), 1., 5., .5), .16)); far = k.t.nodes.new('ShaderNodeCameraData').outputs['View Distance']
        n = k.n('Bump', Strength=1., Distance=1.5, Height=w); return veil(k, k.n('BsdfPrincipled', Base_Color=(.008, .060, .105, 1), Roughness=k.ramp(far, 30., 900., .12, .42), IOR=1.333, Specular_IOR_Level=.34, Normal=n))
    if 'tex' in d:
        t = d['tex']; at2 = k.vec('MULTIPLY', uv, (*FITS.get(t, (1, 1)), 1)); c = lawn_colour(k, at) if t == 'lawn' else k.blend(1., k.n('TexImage', _set=dict(image=picture(t + '_c')), Vector=at2), tint, 'MULTIPLY')
        r = k.t.nodes.new('ShaderNodeSeparateColor'); k.t.links.new(k.n('TexImage', _set=dict(image=picture(t + '_n', True)), Vector=at2), r.inputs[0])
        n = k.n('NormalMap', _set=dict(uv_map='uv'), Strength=RELIEF.get(t, 1), Color=k.n('CombineColor', _0=r.outputs[0], _1=r.outputs[1], _2=1.)); rough = r.outputs[2] if t != 'lawn' else 1.
        if t in WEATHERED:      # rain leaves streaks under every edge, and the ground its damp
            p = k.t.nodes.new('ShaderNodeSeparateXYZ'); k.t.links.new(at, p.inputs[0]); streak = k.noise(k.vec('MULTIPLY', at, (2.6, 2.6, .16)), 1., 4.); broad = k.noise(at, .35, 4.); foot = k.ramp(k.math('ADD', p.outputs[2], k.math('MULTIPLY', broad, .5)), .15, .95, .80, 1.)
            f = k.math('MULTIPLY', k.math('SUBTRACT', 1., k.math('MULTIPLY', k.ramp(streak, .5, .78), .17 * WEATHERED[t])), k.ramp(broad, .3, .7, 1 - .10 * WEATHERED[t], 1.03)); f = k.math('MULTIPLY', f, foot) if t != 'slates' else f
            c = k.blend(1., c, k.n('CombineColor', _0=f, _1=k.math('MULTIPLY', f, .995), _2=k.math('MULTIPLY', f, .98)), 'MULTIPLY')
        return veil(k, k.n('BsdfPrincipled', Base_Color=c, Roughness=rough, Normal=n, Specular_IOR_Level=.5 if t != 'lawn' else .15))
    return veil(k, k.n('BsdfPrincipled', Base_Color=(*d['col'], 1), Roughness=d.get('rough', .5), Metallic=d.get('metal', 0)))

def extras(day):
    """What only the page knows: the wooden plan on the desk and the lamps of the park (extras.json.gz, taken from the running page by extras.js)."""
    import base64
    q = json.load(gzip.open(os.path.join(HERE, 'extras.json.gz'))); f4 = lambda s: np.frombuffer(base64.b64decode(s), 'f4'); turn = lambda p: np.stack([p[..., 0], -p[..., 2], p[..., 1]], -1)
    for i, o in enumerate(q['out']):
        if not (o['plan'] or o['n'] in (16, 32, 48)) or (o['plan'] and o['kind'] == 'other'): continue
        P, N = f4(o['P']).reshape(-1, 3), f4(o['N']).reshape(-1, 3); C = f4(o['C']).reshape(-1, 4) if o['C'] else None; I = np.frombuffer(base64.b64decode(o['I']), 'u4') if o['I'] else np.arange(len(P)); m = np.array(o['m']).reshape(4, 4).T; at = f4(o['at']).reshape(-1, 4, 4).transpose(0, 2, 1) if o['at'] else [np.eye(4)]
        k = Net(f'extra{i}')
        if o['kind'] == 'lamp': s = k.n('Emission', Color=(1, .80, .55, 1), Strength=.9 if day else 14.); k.t.links.new(s, k.t.nodes.new('ShaderNodeOutputMaterial').inputs[0])
        else:
            c = k.n('Attribute', _set=dict(attribute_name='paint')); c = k.blend(1., k.blend(1., c, c, 'MULTIPLY'), (1.5, 1.5, 1.5), 'MULTIPLY'); r = k.n('Attribute', 3, _set=dict(attribute_name='paint'))
            if o['kind'] == 'veneer': c = k.blend(1., c, k.n('TexImage', _set=dict(image=picture('veneer_c'), projection='BOX', projection_blend=.2), Vector=k.vec('MULTIPLY', k.n('TexCoord', 3), (1.6, 1.6, 1.6))), 'MULTIPLY')
            s = k.n('BsdfPrincipled', Base_Color=c, Roughness=r); k.t.links.new(s, k.t.nodes.new('ShaderNodeOutputMaterial').inputs[0])
        for w in at:
            w = m @ w; p = turn(P @ w[:3, :3].T + w[:3, 3]); n = turn(N @ np.linalg.inv(w[:3, :3])); n = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
            me = bpy.data.meshes.new('extra'); me.from_pydata(p.tolist(), [], I.reshape(-1, 3).tolist()); me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.normals_split_custom_set_from_vertices(n.tolist())
            if C is not None: me.color_attributes.new('paint', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', C.ravel())
            me.materials.append(k.m); b = bpy.data.objects.new('extra', me); b.visible_shadow = o['kind'] != 'lamp'; bpy.context.scene.collection.objects.link(b)

def lit(kind, at, power, colour=(1, .72, .44), to=None, wide=70, soft=.07):
    from mathutils import Vector
    l = bpy.data.lights.new('lit', 'SPOT' if to is not None else 'POINT'); l.energy = power; l.color = colour; l.shadow_soft_size = soft; b = bpy.data.objects.new('lit', l); b.location = at
    if to is not None: l.spot_size = math.radians(wide); l.spot_blend = .8; b.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.collection.objects.link(b)
def night(mats):
    """After sunset: the moon over the sea, the lamps of the park where the page has them (lamps.json), and somebody at home behind a few of the upper windows."""
    from museum import LAWN, VY
    blend.sun(MOON, .55, (.62, .76, 1), wide=.6)
    for kind, x, z, *aim in json.load(open(os.path.join(HERE, 'lamps.json'))):
        if kind == 'post': lit(kind, (x, -z, LAWN + 2.80), 250 if abs(z - 7.4) < .1 else 640)
        elif kind == 'low': lit(kind, (x, -z, LAWN + .66), 34)
        else: q = aim[0]; lit(kind, (x, -z, LAWN + .2), dict(tree=330, up=90, wall=75)[kind], to=(q[0], -q[1], dict(tree=3.6, up=1.3, wall=2.6)[kind]), wide=dict(tree=95, up=60, wall=100)[kind])
    far = 20000; d = np.array(MOON) / np.linalg.norm(MOON); k = Net('moon'); uv = k.n('TexCoord', 3); dark = k.ramp(k.noise(k.vec('MULTIPLY', uv, (.0075,) * 3), 1., 5.), .44, .62, 1., .52)
    e = k.n('Emission', Color=(1, .95, .86, 1), Strength=k.math('MULTIPLY', dark, 3.2)); k.t.links.new(e, k.t.nodes.new('ShaderNodeOutputMaterial').inputs[0])
    from mathutils import Vector
    r = far * math.tan(math.radians(.72)); me = bpy.data.meshes.new('moon'); me.from_pydata([(r * math.cos(t), r * math.sin(t), 0) for t in np.linspace(0, 2 * np.pi, 96, endpoint=False)], [], [tuple(range(96))]); me.materials.append(k.m); o = bpy.data.objects.new('moon', me); o.location = d * far; o.rotation_euler = Vector(-d).to_track_quat('Z', 'Y').to_euler(); o.visible_diffuse = o.visible_glossy = False; bpy.context.scene.collection.objects.link(o)
    k = Net('home'); uv = k.t.nodes.new('ShaderNodeSeparateXYZ'); k.t.links.new(k.n('UVMap', _set=dict(uv_map='uv')), uv.inputs[0]); how = k.n('Attribute', 2, _set=dict(attribute_name='how')); aside = k.math('MULTIPLY', k.math('ABSOLUTE', k.math('SUBTRACT', uv.outputs[0], .5)), 2.); fold = k.math('ADD', k.math('MULTIPLY', k.math('SINE', k.math('MULTIPLY', uv.outputs[0], 46.)), .14), .86)
    f = k.math('MULTIPLY', k.math('ADD', k.math('MULTIPLY', uv.outputs[1], .5), .6), how); c = k.ramp(aside, .26, .34, 1., .62); e = k.n('Emission', Color=(1, .60, .29, 1), Strength=k.math('MULTIPLY', k.math('MULTIPLY', f, k.math('MULTIPLY', c, fold)), 1.5)); k.t.links.new(e, k.t.nodes.new('ShaderNodeOutputMaterial').inputs[0])
    for s, rows in ((1, [(-6.3, 4.25, 1.75, .9), (-3.1, 4.25, 1.75, .35), (0, 3.72, 2.33, 1), (3.1, 4.25, 1.75, .8), (9.3, 4.25, 1.75, .5), (-6.3, .75, 2, .7), (6.3, .75, 2, 1)]), (-1, [(-9.3, 4.25, 1.75, .5), (-3.1, 4.25, 1.75, 1), (0, 4.25, 1.75, .6), (6.3, 4.25, 1.75, .9)])):
        for x, z, h, how in rows:
            y = -s * (VY - .115); me = bpy.data.meshes.new('home'); me.from_pydata([(x + s * (u - .5) * 1.16, y, z + v * h) for u, v in ((0, 0), (1, 0), (1, 1), (0, 1))], [], [(0, 1, 2, 3)]); me.uv_layers.new(name='uv').data.foreach_set('uv', [0, 0, 1, 0, 1, 1, 0, 1]); me.attributes.new('how', 'FLOAT', 'POINT').data.foreach_set('value', [how] * 4); me.materials.append(k.m); bpy.context.scene.collection.objects.link(bpy.data.objects.new('home', me))

def beyond(k, mats):
    """The land goes on to both sides of the park, with a wood on it, down to the same shore."""
    from museum import LAWN, SEA
    import park
    b = k.info['back']; e = b + park.EDGE; r = np.random.default_rng(11); made = {}
    for s in (-1, 1):
        x0, x1 = sorted((s * 109.9, s * 1500)); rows = [(-500, LAWN), (e, LAWN), (e + 9, LAWN - 1.3), (e + 24, SEA - .5)]; n = 60; X = np.linspace(x0, x1, n); w = 9 * np.sin(X * .021) + 5 * np.sin(X * .057 + 1); w = w * np.clip((np.abs(X) - 110) / 60, 0, 1)
        V = [(x, y + (w[i] if j else 0), z) for j, (y, z) in enumerate(rows) for i, x in enumerate(X)]; F = [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(len(rows) - 1) for i in range(n - 1)]
        me = bpy.data.meshes.new('land'); me.from_pydata(V, [], F); me.uv_layers.new(name='uv'); me.materials.append(mats['lawn']); bpy.context.scene.collection.objects.link(bpy.data.objects.new('land', me))
    for kind in ('oak1', 'oak2', 'beech'):
        q = type(k)(); q.zone = 'tree'; park.KINDS[kind](q); made[kind] = blend.mesh(kind, q.parts, mats); made[kind].location = (0, -900, 0)
    for i in range(420):
        s = 1 if i % 2 else -1; far = 70 + 330 * r.random() ** 1.4; x, y = s * far, r.uniform(-130, e - 6)
        if abs(x) < 112 and y > -62 and r.random() < .55: continue
        o = bpy.data.objects.new('wood', made[('oak1', 'oak2', 'beech')[i % 3]].data); o.location = (x, y, LAWN - .1); o.rotation_euler = (0, 0, r.uniform(0, 6.28)); o.scale = [r.uniform(.85, 1.5)] * 3; bpy.context.scene.collection.objects.link(o)

def grass(around):
    """Real blades: a few tufts of them, set down all over the lawn near the way."""
    r = np.random.default_rng(5); sc = bpy.context.scene; dg = bpy.context.evaluated_depsgraph_get(); tufts = bpy.data.collections.new('tufts'); k = Net('blade'); info = k.t.nodes.new('ShaderNodeNewGeometry')
    c = k.blend(1., lawn_colour(k, info.outputs['Position']), (2.5, 2.3, 1.7), 'MULTIPLY'); h = k.n('Attribute', 2, _set=dict(attribute_name='high')); own = k.ramp(k.n('Attribute', 2, _set=dict(attribute_name='own')), 0., 1., .65, 1.35)
    c = k.blend(h, k.blend(1., c, (.35, .38, .30), 'MULTIPLY'), c); c = k.blend(1., c, k.n('CombineColor', _0=own, _1=own, _2=own), 'MULTIPLY')
    veil(k, k.n('MixShader', _0=.42, _1=k.n('BsdfPrincipled', Base_Color=c, Roughness=.5, Specular_IOR_Level=.3), _2=k.n('BsdfTranslucent', Color=k.blend(1., c, (1.25, 1.2, .55), 'MULTIPLY'))))
    for j in range(5):
        m = 620; R = .30; a0 = r.random(m) * 2 * np.pi; rr = R * np.sqrt(r.random(m)); base = np.stack([rr * np.cos(a0), rr * np.sin(a0), 0 * rr], -1); H = r.normal(.050, .014, m).clip(.02, .095); w = r.normal(.0021, .0005, m).clip(.001, .004); t = r.random(m) * 2 * np.pi; lean = r.normal(.35, .25, m) * H
        side = np.stack([np.cos(t), np.sin(t), 0 * t], -1); out = np.stack([-np.sin(t), np.cos(t), 0 * t], -1); up = np.array([0, 0, 1.]); V = []; F = []; hi = []
        rows = [(0, 1.), (.55, .8), (1., .0)]; V = np.concatenate([np.stack([base + up * (H * f)[:, None] + out * (lean * f * f)[:, None] + s * side * (w * g)[:, None] for s in ((-1, 1) if g else (0,))], 1) for f, g in rows], 1)
        for i in range(m): b = i * 5; F += [(b, b + 1, b + 3, b + 2), (b + 2, b + 3, b + 4)]
        me = bpy.data.meshes.new('tuft'); me.from_pydata(V.reshape(-1, 3).tolist(), [], F); me.attributes.new('high', 'FLOAT', 'POINT').data.foreach_set('value', np.tile([0, 0, .6, .6, 1.], m).astype('f4')); me.attributes.new('own', 'FLOAT', 'POINT').data.foreach_set('value', np.repeat(r.random(m), 5).astype('f4'))
        me.materials.append(k.m); o = bpy.data.objects.new('tuft', me); tufts.objects.link(o)
    x0, y0, x1, y1 = around; step = .34; X, Y = np.meshgrid(np.arange(x0, x1, step), np.arange(y0, y1, step)); q = np.stack([X.ravel(), Y.ravel()], -1); q += r.uniform(-.17, .17, q.shape)
    from mathutils import Vector
    house = bpy.data.objects['house']; names = [m.name for m in house.data.materials]; down = Vector((0, 0, -1)); keep = []; from mathutils.bvhtree import BVHTree
    me = house.data; co = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); tri = np.empty(len(me.polygons) * 3, 'i4'); me.polygons.foreach_get('vertices', tri); tri = tri.reshape(-1, 3); mi = np.empty(len(me.polygons), 'i4'); me.polygons.foreach_get('material_index', mi)
    low = co[tri][:, :, 2].min(1) < .9; leaf = np.array([n.startswith('leaf') or n == 'grass' for n in names])[mi]; pick = np.nonzero(low & ~leaf)[0]; tree = BVHTree.FromPolygons(co.tolist(), tri[pick].tolist()); lawn = np.array([n == 'lawn' for n in names])[mi[pick]]
    for x, y in q:
        hit = tree.ray_cast(Vector((x, y, .8)), down, 30)
        if hit[2] is not None and lawn[hit[2]]: keep.append((x, y, hit[0][2]))
    pts = bpy.data.meshes.new('spots'); pts.from_pydata(keep, [], []); spots = bpy.data.objects.new('spots', pts); sc.collection.objects.link(spots); g = bpy.data.node_groups.new('plant', 'GeometryNodeTree'); g.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry'); g.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
    N, L = g.nodes.new, g.links.new; i, o, p, col, rt, sc_ = N('NodeGroupInput'), N('NodeGroupOutput'), N('GeometryNodeInstanceOnPoints'), N('GeometryNodeCollectionInfo'), N('FunctionNodeRandomValue'), N('FunctionNodeRandomValue'); col.inputs[0].default_value = tufts; col.inputs[1].default_value = True; col.inputs[2].default_value = True
    def between(node, kind, lo, hi):      # of a node for chance only the places of the kind in use are open: by their type, for their numbers change from one Blender to the next
        node.data_type = kind; t = 'VECTOR' if kind == 'FLOAT_VECTOR' else 'VALUE'; q = [i for i in node.inputs if i.type == t and i.name in ('Min', 'Max')]; q[0].default_value, q[1].default_value = lo, hi
        return next(o for o in node.outputs if o.type == t)
    turned, sized = between(rt, 'FLOAT_VECTOR', (-.06, -.06, 0), (.06, .06, 6.283)), between(sc_, 'FLOAT', .8, 1.25)
    p.inputs['Pick Instance'].default_value = True; L(i.outputs[0], p.inputs['Points']); L(col.outputs[0], p.inputs['Instance']); L(turned, p.inputs['Rotation']); L(sized, p.inputs['Scale']); L(p.outputs[0], o.inputs[0]); md = spots.modifiers.new('plant', 'NODES'); md.node_group = g
    print('grass', len(keep), 'tufts', flush=True)

def eye(pose, w, h):
    """A pose of the site: p in its measures (x, up, towards the front), yaw 0 into the building and 90 to the right, and the window [left, right, foot, top] one metre ahead."""
    x, y, z = pose['p']; l, r, f, t = pose['win']; cam = bpy.context.scene.camera
    if not cam:
        c = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(cam); bpy.context.scene.camera = cam
    c = cam.data; c.sensor_fit = 'HORIZONTAL'; c.sensor_width = 36; c.clip_start = .05; c.clip_end = 60000
    c.lens = 36 / (r - l); c.shift_x = (l + r) / 2 / (r - l); c.shift_y = (f + t) / 2 / (r - l)
    cam.location = (x, -z, y); cam.rotation_euler = (math.radians(90 + pose.get('pitch', 0)), 0, -math.radians(pose['yaw']))

def ready(n):
    s = bpy.context.scene; c = s.cycles; c.samples = n; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_use_gpu = True
    c.max_bounces = 8; c.diffuse_bounces = 4; c.glossy_bounces = 4; c.transmission_bounces = 6; c.transparent_max_bounces = 48; c.sample_clamp_indirect = 6; c.caustics_reflective = c.caustics_refractive = False
    s.render.use_persistent_data = True; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'

def build():
    t = time.time(); blend.clear(); k = museum.build(int(a['projects'])); day = a['light'] == 'day'; share = float(a['share']); to = sun_at(share)
    notes = json.load(open(os.path.join(ASSETS, 'sky.json')))
    low = notes['day' if day else 'night']['gives']; dome = [2.5 * v for v in low]
    mats = {n: material(n, lamps=1.0 if not day else .5, dome=dome) for n in {p['mat'] for p in k.parts}}; blend.mesh('house', k.parts, mats); extras(day)
    from park import SEA
    me = bpy.data.meshes.new('ocean'); q = 30000; me.from_pydata([(-q, 75, SEA - .06), (q, 75, SEA - .06), (q, q, SEA - .06), (-q, q, SEA - .06)], [], [(0, 1, 2, 3)]); me.materials.append(mats['sea']); bpy.context.scene.collection.objects.link(bpy.data.objects.new('ocean', me))
    beyond(k, mats)
    if a.get('grass', '1') == '1': grass([float(v) for v in a.get('field', '-58,-62,58,84').split(',')])
    heaven('day' if day else 'night', notes, to if day else MOON, float(a['sky']) * POWER[a['light']]); ready(int(a['n']))
    if day: blend.sun(to, float(a['sun']), (1, .88, .70), wide=.53)
    if not day: night(mats)
    if k.lamps: blend.lamps(k.lamps, 1.0 if not day else .35)
    print('built', round(time.time() - t, 1), 's', sum(len(p['T']) for p in k.parts), 'triangles', flush=True); return k

if __name__ == '__main__':
    build(); s = bpy.context.scene; w = int(a['w']); h = 2 * round(w / SHAPE[a['shape']] / 2); s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100
    s.view_settings.exposure = float(a['ev']); s.render.image_settings.file_format = 'JPEG'; s.render.image_settings.quality = 95; os.makedirs(os.path.join(HERE, a['out']), exist_ok=True)
    if a['views']:
        first = shots(a['shape'])[0][0]; front = [dict(first, name=f"hall-{a['shape']}-{a['light']}", ev=first['ev'] if a['light'] == 'day' else night_ev(first['ev']))]
        for q in front if a['views'] == 'front' else json.load(open(a['views'])):
            t = time.time(); eye(q, w, h); s.view_settings.exposure = q.get('ev', float(a['ev'])); s.render.filepath = os.path.join(HERE, a['out'], q['name'] + '.jpg'); bpy.ops.render.render(write_still=True); print(q['name'], round(time.time() - t, 1), 's', flush=True)
    else:
        # the film: every pose is a frame of the scene, so that the camera's own movement blurs the picture as a shutter that is open for two fifths of a frame does
        poses = [(f'{i}-{f:03d}', q, f) for i, rows in enumerate(shots(a['shape'])) for f, q in enumerate([rows[0], *rows, rows[-1]])]; cam = None
        for n, (_, q, _) in enumerate(poses):
            eye(q, w, h); cam = s.camera; [cam.keyframe_insert(p, frame=n) for p in ('location', 'rotation_euler')]; [cam.data.keyframe_insert(p, frame=n) for p in ('lens', 'shift_x', 'shift_y')]
        for block in (cam, cam.data):
            for layer in block.animation_data.action.layers:
                for strip in layer.strips:
                    for bag in strip.channelbags:
                        for c in bag.fcurves:
                            for p in c.keyframe_points: p.interpolation = 'LINEAR'
        s.render.use_motion_blur = True; s.render.motion_blur_shutter = .4; only = a.get('only'); names = only.split(',') if only else None
        for n, (name, q, f) in enumerate(poses):
            last = n + 1 == len(poses) or poses[n + 1][2] == 0
            if f == 0 or last: continue      # only there for the blur of the first and the last
            name = f'{name[0]}-{f - 1:03d}'; path = os.path.join(HERE, a['out'], name + '.jpg')
            if (names and name not in names) or (not names and os.path.exists(path)): continue
            t = time.time(); s.frame_set(n); s.view_settings.exposure = (q['ev'] if a['light'] == 'day' else night_ev(q['ev'])) + float(a['ev'])
            for v, pace in FLOWS: v.outputs[0].default_value = n / 30 * pace
            s.render.filepath = path; bpy.ops.render.render(write_still=True); print(name, round(time.time() - t, 1), 's', flush=True)
