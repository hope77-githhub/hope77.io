# Hands the building to Blender, whose path tracer works out the light. `scene()` builds it, `look()` takes a picture.
import bpy, numpy as np, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mats import M
TEX = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex')
def image(name, data=False):
    im = bpy.data.images.get(name) or bpy.data.images.load(f'{TEX}/{name}.png'); im.name = name
    if data: im.colorspace_settings.name = 'Non-Color'
    return im
def material(name, lamps=1.0, bumps=True, dome=(0, 0, 0)):
    d = M[name]; m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N, L = nt.nodes.new, nt.links.new
    out = N('ShaderNodeOutputMaterial')
    if 'glow' in d:
        e = N('ShaderNodeEmission'); e.inputs[0].default_value = (*d['glow'], 1); e.inputs[1].default_value = d['power'] * lamps
        if name == 'dome': e.inputs[0].default_value = (*dome, 1); e.inputs[1].default_value = 1
        L(e.outputs[0], out.inputs[0]); return m
    if d.get('clear'):
        q, z, g, f = N('ShaderNodeMixShader'), N('ShaderNodeBsdfTransparent'), N('ShaderNodeBsdfGlossy'), N('ShaderNodeFresnel'); g.inputs['Roughness'].default_value = 0; f.inputs[0].default_value = 1.45; geo = N('ShaderNodeNewGeometry'); L(f.outputs[0], q.inputs[0]); L(z.outputs[0], q.inputs[1]); L(g.outputs[0], q.inputs[2]); L(q.outputs[0], out.inputs[0]); return m
    if 'alpha' in d:
        uv = N('ShaderNodeUVMap'); uv.uv_map = 'uv'; fl = N('ShaderNodeVectorMath'); fl.operation = 'MULTIPLY_ADD'; fl.inputs[1].default_value = (1, -1, 1); fl.inputs[2].default_value = (0, 1, 0); L(uv.outputs[0], fl.inputs[0]); c = N('ShaderNodeTexImage'); c.image = image(d['tex'] + '_c'); L(fl.outputs[0], c.inputs[0])
        a, t, q, z, y = N('ShaderNodeBsdfDiffuse'), N('ShaderNodeBsdfTranslucent'), N('ShaderNodeMixShader'), N('ShaderNodeBsdfTransparent'), N('ShaderNodeMixShader'); L(c.outputs[0], a.inputs[0]); L(c.outputs[0], t.inputs[0]); q.inputs[0].default_value = .4; L(a.outputs[0], q.inputs[1]); L(t.outputs[0], q.inputs[2]); L(c.outputs[1], y.inputs[0]); L(z.outputs[0], y.inputs[1]); L(q.outputs[0], y.inputs[2]); L(y.outputs[0], out.inputs[0]); return m
    b = N('ShaderNodeBsdfPrincipled'); L(b.outputs[0], out.inputs[0]); b.inputs['Metallic'].default_value = d.get('metal', 0); b.inputs['Roughness'].default_value = d.get('rough', .5)
    if 'tex' in d:
        uv = N('ShaderNodeUVMap'); uv.uv_map = 'uv'
        c = N('ShaderNodeTexImage'); c.image = image(d['tex'] + '_c'); L(uv.outputs[0], c.inputs[0]); mix = N('ShaderNodeVectorMath'); mix.operation = 'MULTIPLY'; mix.inputs[1].default_value = d.get('tint', (1, 1, 1)); L(c.outputs[0], mix.inputs[0]); L(mix.outputs[0], b.inputs['Base Color'])
        if bumps:
            n = N('ShaderNodeTexImage'); n.image = image(d['tex'] + '_n', True); L(uv.outputs[0], n.inputs[0]); sep = N('ShaderNodeSeparateColor'); L(n.outputs[0], sep.inputs[0]); L(sep.outputs[2], b.inputs['Roughness'])
            com = N('ShaderNodeCombineColor'); L(sep.outputs[0], com.inputs[0]); L(sep.outputs[1], com.inputs[1]); com.inputs[2].default_value = 1; nm = N('ShaderNodeNormalMap'); nm.uv_map = 'uv'; L(com.outputs[0], nm.inputs[1]); L(nm.outputs[0], b.inputs['Normal'])
    else: b.inputs['Base Color'].default_value = (*d['col'], 1)
    if name == 'sea':       # waves
        g, a, c, u = N('ShaderNodeNewGeometry'), N('ShaderNodeTexNoise'), N('ShaderNodeBump'), N('ShaderNodeVectorMath'); u.operation = 'MULTIPLY'; u.inputs[1].default_value = (.35, .9, 1); L(g.outputs[0], u.inputs[0]); L(u.outputs[0], a.inputs['Vector']); a.inputs['Scale'].default_value = 1.0; a.inputs['Detail'].default_value = 6; c.inputs['Strength'].default_value = .5; c.inputs['Distance'].default_value = .35; L(a.outputs[0], c.inputs['Height']); L(c.outputs[0], b.inputs['Normal'])
    if name == 'lead':      # seams between the sheets
        g, q, w, c, r = N('ShaderNodeNewGeometry'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeMath'), N('ShaderNodeMath'), N('ShaderNodeMix'); L(g.outputs[0], q.inputs[0]); w.operation = 'PINGPONG'; w.inputs[1].default_value = .31; L(q.outputs[0], w.inputs[0]); c.operation = 'LESS_THAN'; c.inputs[1].default_value = .022; L(w.outputs[0], c.inputs[0]); r.data_type = 'RGBA'; r.inputs[6].default_value = (*d['col'], 1); r.inputs[7].default_value = (.07, .075, .08, 1); L(c.outputs[0], r.inputs[0]); L(r.outputs[2], b.inputs['Base Color'])
    return m
def mesh(name, parts, mats):
    """One object of many surfaces; each keeps its material, its own normals and its two sets of places."""
    names = sorted({p['mat'] for p in parts}); P = np.concatenate([p['P'] for p in parts]); base = np.cumsum([0] + [len(p['P']) for p in parts]); T = np.concatenate([p['T'] + b for p, b in zip(parts, base)])
    me = bpy.data.meshes.new(name); me.vertices.add(len(P)); me.vertices.foreach_set('co', P.astype('f').ravel()); me.loops.add(len(T) * 3); me.loops.foreach_set('vertex_index', T.ravel().astype('i')); me.polygons.add(len(T))
    me.polygons.foreach_set('loop_start', np.arange(len(T), dtype='i') * 3); me.polygons.foreach_set('material_index', np.concatenate([np.full(len(p['T']), names.index(p['mat']), 'i') for p in parts]))
    idx = T.ravel()
    for layer, key in (('uv', 'UV'), ('lm', 'lm')):
        if key not in parts[0]: continue
        l = me.uv_layers.new(name=layer); l.data.foreach_set('uv', np.concatenate([p[key] for p in parts])[idx].astype('f').ravel())
    me.update(); me.validate(clean_customdata=False); me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.normals_split_custom_set(np.concatenate([p['N'] for p in parts])[idx].astype('f'))
    for n in names: me.materials.append(mats[n])
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('THREADS', 4))
    if os.environ.get('CARD'):      # with a graphics card: CARD=HIP, OPTIX, CUDA, ONEAPI or METAL
        p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = os.environ['CARD']; p.get_devices(); s.cycles.device = 'GPU'; big = [d for d in p.devices if d.type == os.environ['CARD']]
        for d in p.devices: d.use = d in big[:1]
    return s
def sky(top=(.20, .36, .72), low=(.72, .82, .95), power=1.0):
    w = bpy.data.worlds.new('sky'); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear(); N, L = nt.nodes.new, nt.links.new
    g = N('ShaderNodeTexCoord'); s = N('ShaderNodeSeparateXYZ'); r = N('ShaderNodeValToRGB'); b = N('ShaderNodeBackground'); o = N('ShaderNodeOutputWorld'); L(g.outputs['Generated'], s.inputs[0]); L(s.outputs[2], r.inputs[0]); L(r.outputs[0], b.inputs[0]); L(b.outputs[0], o.inputs[0]); b.inputs[1].default_value = power
    r.color_ramp.elements[0].color = (*low, 1); r.color_ramp.elements[1].color = (*top, 1); r.color_ramp.elements[0].position = .0; r.color_ramp.elements[1].position = .7
def sun(to, power=5.0, colour=(1, .94, .84), wide=.9):
    from mathutils import Vector
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = power; l.color = colour; l.angle = math.radians(wide); o = bpy.data.objects.new('sun', l); o.rotation_euler = Vector(to).to_track_quat('Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o
def camera(eye, to, fov=62, shift=(0, 0)):
    from mathutils import Vector
    c = bpy.data.cameras.new('c'); c.sensor_fit = 'HORIZONTAL'; c.angle = math.radians(fov); c.shift_x, c.shift_y = shift; c.clip_start = .05; c.clip_end = 2500; o = bpy.data.objects.new('c', c); o.location = eye; o.rotation_euler = (Vector(to) - Vector(eye)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o; return o
def look(path, w=960, h=540, n=48, exposure=0.0, view='AgX'):
    s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100; s.cycles.samples = n; s.cycles.use_denoising = True; s.cycles.denoiser = 'OPENIMAGEDENOISE'; s.cycles.use_adaptive_sampling = True; s.cycles.max_bounces = 8; s.cycles.diffuse_bounces = 5; s.cycles.transparent_max_bounces = 64
    s.view_settings.view_transform = view; s.view_settings.exposure = exposure; s.render.image_settings.file_format = 'JPEG'; s.render.filepath = path; bpy.ops.render.render(write_still=True)

def lamps(all, scale=1.0):
    """The building's lamps as lights: spots, lines and areas. Powers are in watts of light."""
    from mathutils import Vector
    for i, q in enumerate(all):
        a = Vector(q['at']); col = q['colour']
        if q['kind'] == 'spot':
            l = bpy.data.lights.new(f'l{i}', 'SPOT'); l.spot_size = math.radians(q['angle']); l.spot_blend = q['blend']; l.shadow_soft_size = q['size']; o = bpy.data.objects.new(f'l{i}', l); o.location = a; d = Vector(q['to']) - a; l.energy = q['power'] * scale
        elif q['kind'] == 'point': l = bpy.data.lights.new(f'l{i}', 'POINT'); l.shadow_soft_size = q['size']; l.energy = q['power'] * scale; o = bpy.data.objects.new(f'l{i}', l); o.location = a; d = None
        elif q['kind'] == 'line':
            b = Vector(q['to']); l = bpy.data.lights.new(f'l{i}', 'AREA'); l.shape = 'RECTANGLE'; l.size = (b - a).length; l.size_y = q['size']; o = bpy.data.objects.new(f'l{i}', l); o.location = (a + b) / 2; l.energy = q['power'] * scale
            x = (b - a).normalized(); z = -Vector(q.get('dir', (0, 0, -1))).normalized(); y = z.cross(x).normalized(); z = x.cross(y); from mathutils import Matrix; o.rotation_euler = Matrix((x, y, z)).transposed().to_euler(); d = None
        else:
            l = bpy.data.lights.new(f'l{i}', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = q['size']; o = bpy.data.objects.new(f'l{i}', l); o.location = a; d = Vector(q['to']) - a; l.energy = q['power'] * scale
        l.color = col
        if d is not None: o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        bpy.context.scene.collection.objects.link(o)
