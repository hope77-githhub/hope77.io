# The car of the garage (src/components/world/garageCar.js) for the room of the race engineer: fewer faces, in the plain colours of the
# room and without anybody's marks. python car.py car.json, which is what cardump.js says of it in a browser. Writes car.json.gz:
# for each colour its points, normals and triangles, and where each point lies when its surfaces are spread out flat (in metres).
# x is across the car, y from its nose to its tail, and z up. Its wheels are put on in props.py.
import bpy, bmesh, json, gzip, math, os, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
HERE = os.path.dirname(os.path.abspath(__file__)); q = json.load(open(sys.argv[1])); bpy.ops.wm.read_factory_settings(use_empty=True); scene = bpy.context.scene
TURN = lambda P: np.stack([P[:, 0], -P[:, 2], P[:, 1]], -1)
# which of its meshes are kept, how many of their faces, and what colour they have (None: as they were painted)
KEEP = {0: (.30, None), 1: (.6, None), 2: (1, 'black'), 4: (1, 'black'), 5: (1, 'car.blue'), 6: (.5, 'carbon'), 7: (1, 'led0'), **{i: (1, 'carbon') for i in range(10, 21)}, 21: (.34, 'car.blue'), 22: (.34, 'carbon'), 23: (.34, 'carbon'), 24: (.34, 'door2'), 25: (.6, 'car.blue'), 27: (.34, 'carbon'), 28: (.34, 'carbon'), 29: (.34, 'door2'), 30: (.6, 'car.blue'),
        32: (.34, 'carbon'), 33: (.34, 'door2'), 34: (.7, 'car.blue'), 36: (.7, 'car.blue'), 38: (1, 'carbon'), 40: (.34, 'carbon'), 41: (.5, 'carbon'), **{i: (1, 'black') for i in (43, 44, 45, 46)}, 47: (1, 'carbon'), 48: (1, 'leather.black'), 49: (1, 'leather.black'), 50: (1, 'led3'), 51: (1, 'yellow'), 52: (1, 'door2'), 53: (.25, 'car.blue'), 54: (1, 'alu'), 55: (1, 'carbon'), 56: (.25, 'car.blue'), 57: (1, 'alu'), 58: (1, 'carbon'), **{i: (.6, 'carbon') for i in range(59, 83)}}
NOSE = (2.222, 2.240, 2.282)       # white, red and then yellow from here to the tip
def colour(c):
    r, g, b = c ** (1 / 2.2)
    return 'yellow' if r > .6 and g > .45 and b < .5 else 'door2' if r > .5 and g < .35 else 'white' if min(r, g, b) > .6 else 'car.blue' if b > .2 and b > r * 1.5 else 'carbon'
made = {}
def give(mat, bm):
    made.setdefault(mat, []).append(bm)
def solid(m, part):
    P = TURN(np.array(m['P'], float).reshape(-1, 3)); T = np.array(m['T']).reshape(-1, 3); me = bpy.data.meshes.new('m'); me.from_pydata(P.tolist(), [], T.tolist()); o = bpy.data.objects.new('m', me); scene.collection.objects.link(o)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-4); bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-4); bm.to_mesh(me); bm.free()
    if part < 1: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = part
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); bm = bmesh.new(); bm.from_mesh(me); return bm, P, T
skin = []
for i, (part, mat) in KEEP.items():
    bm, P, T = solid(q[i], part)
    if mat: give(mat, bm); continue
    mid = P[T].mean(1); n = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12); C = np.array(q[i]['C'])
    if i == 0:
        for z in NOSE: bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, -z, 0), plane_no=(0, 1, 0))
        skin = BVHTree.FromBMesh(bm)
    bm.faces.ensure_lookup_table(); bm.normal_update(); by = {}
    for f in bm.faces:
        c = np.array(f.calc_center_median()); z = -c[1]; d = ((mid - c) ** 2).sum(1) + .004 * (1 - n @ np.array(f.normal)); k = colour(C[int(d.argmin())])
        if i == 0 and z > NOSE[0] - .04: k = 'car.blue' if z < NOSE[0] else 'white' if z < NOSE[1] else 'door2' if z < NOSE[2] else 'yellow'
        elif i == 0 and k in ('white', 'door2'): k = 'car.blue'
        by.setdefault(k, []).append(f.index)
    for k, fs in by.items():
        b = bm.copy(); b.faces.ensure_lookup_table(); keep = set(fs); bmesh.ops.delete(b, geom=[f for f in b.faces if f.index not in keep], context='FACES'); give(k, b)
# its number on the nose, and its name along both sides, laid on the paint
CUT = json.load(open(f'{HERE}/shapes.json', encoding='utf-8'))['cut']
def lay(name, mat, size, at, u, v, way, off=.004):
    p = np.array(CUT[name]['P']); p = (p - (p.max(0) + p.min(0)) / 2) * size; at, u, v, way = (np.array(a, float) for a in (at, u, v, way)); b = bmesh.new(); hit = []
    for x, y in p: s = at + u * x + v * y; h = skin.ray_cast(Vector(s), Vector(way), 2.)[0]; hit.append(None if h is None else np.array(h) - way * off)
    vs = [b.verts.new(h if h is not None else (0, 0, 0)) for h in hit]
    for t in CUT[name]['T']:
        if all(hit[j] is not None for j in t):
            try: b.faces.new([vs[j] for j in t])
            except ValueError: pass
    bmesh.ops.delete(b, geom=[w for w in b.verts if not w.link_faces], context='VERTS'); give(mat, b)
lay('n77', 'yellow', .26, (0, -1.66, 2), (1, 0, 0), (0, .82, 0), (0, 0, -1))
for s in (-1, 1): lay('hope', 'white', .19, (s * 2, -.02, .44), (0, s, 0), (0, 0, 1), (-s, 0, 0))
out = []
for mat, bms in made.items():
    me = bpy.data.meshes.new(mat); all_ = bmesh.new()
    for b in bms: t = bpy.data.meshes.new('t'); b.to_mesh(t); all_.from_mesh(t)
    bmesh.ops.triangulate(all_, faces=all_.faces); all_.to_mesh(me); me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(38)); o = bpy.data.objects.new(mat, me); scene.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.004, area_weight=0, correct_aspect=True, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT'); o.select_set(False)
    n = len(me.loops); uv = np.empty(n * 2); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); N = np.empty(n * 3); me.corner_normals.foreach_get('vector', N); N = N.reshape(-1, 3); vi = np.empty(n, int); me.loops.foreach_get('vertex_index', vi); V = np.array([v.co[:] for v in me.vertices])[vi]
    a = uv.reshape(-1, 3, 2); b, c = a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]; flat = np.abs(b[:, 0] * c[:, 1] - b[:, 1] * c[:, 0]).sum(); w = V.reshape(-1, 3, 3); real = np.linalg.norm(np.cross(w[:, 1] - w[:, 0], w[:, 2] - w[:, 0]), axis=1).sum(); L = uv * math.sqrt(real / max(flat, 1e-9))
    key = np.concatenate([np.round(V * 2000), np.round(N * 40), np.round(L * 1000)], 1).astype(int); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); r = lambda a, k: np.round(a[first], k).tolist(); T = inv.reshape(-1, 3); T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; T = T[np.sort(np.unique(np.sort(T, 1), axis=0, return_index=True)[1])]
    out.append(dict(mat=mat, P=r(V, 4), N=r(N, 2), L=r(L, 3), T=T.tolist())); print(f'{mat:14}', len(T), 'faces', len(first), 'points', round(real, 2), 'm2')
with gzip.GzipFile(f'{HERE}/car.json.gz', 'wb', 9, mtime=0) as f: f.write(json.dumps(out, separators=(',', ':')).encode())
print('faces', sum(len(p['T']) for p in out), os.path.getsize(f'{HERE}/car.json.gz') // 1024, 'KB')
