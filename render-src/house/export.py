# Writes the building for the browser: house.bin.gz holds every mesh, house.json what they are, where the live screens hang
# . Every piece of the building is written round its own middle, because the page puts it up where
# the list of projects has it. Surfaces of one part that share a picture become one mesh, and so do all the plain ones: what
# tints each of them is kept with its points. Numbers are 16 bits between a mesh's own limits, each as the step from the
# one before it, which packs to about a third.
import sys, json, gzip, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np
from kit import Kit
from layout import assemble
from mats import M
import museum, park, props
OUT = sys.argv[1] if len(sys.argv) > 1 else f'{HERE}/web'; os.makedirs(OUT, exist_ok=True)
assemble(); parts = [p for n in museum.PIECES for p in museum.piece(n)[0] if p['mat'] != 'glow.star']     # the small stars on a ceiling give light in the bake, and on a screen they only look like specks
for p in parts: p['atlas'] = p['zone'] if p['bake'] else None
for n, draw in [*((f'tree.{a}', b) for a, b in park.KINDS.items()), *((f'ground.{a}', b) for a, b in park.GROUND.items())]:
    t = Kit(); t.zone = n; draw(t)
    for p in t.parts: p['atlas'] = None
    parts += t.parts
lifted = 0
# A wall that ends exactly where a ceiling of many boards begins leaves pinholes between them: it goes on a little behind the boards
for p in parts:
    if 'brick' in M[p['mat']].get('tex', '') and abs(p['N'][:, 2]).max() < .1:
        high = abs(p['P'][:, 2] - museum.CEIL) < 1e-4
        if high.any(): p['P'] = p['P'].copy(); p['P'][high, 2] += .03; lifted += 1
def kind(mat):
    """What a surface is drawn as (the picture it wears, or one of the plain kinds), its tint and roughness, and how much of a metal it is."""
    d = M[mat]
    if mat in ('glass', 'pond'): return mat, (1, 1, 1), 1, 0
    if mat == 'own': return mat, d.get('col', (1, 1, 1)), d.get('rough', 1), 0
    if 'glow' in d: q = max(d['glow']); return 'glow', [v / q for v in d['glow']], 1, d['power'] * q / 10
    if 'alpha' in d: return 'leaf.' + d['tex'], d.get('tint', (1, 1, 1)), 1, 0
    if mat == 'plank': return 'plank', d['tint'], 1, 0      # a ceiling of boards: apart from the floors, which mirror it
    if 'tex' in d: return ('own.' if d.get('own') else '') + d['tex'], d.get('tint', (1, 1, 1)), 1, 0
    return 'plain', d['col'], d['rough'], d.get('metal', 0)
groups = {}
for p in parts: p['kind'] = kind(p['mat']); groups.setdefault((p['zone'], p['kind'][0]), []).append(p)
blob = bytearray(); meshes = []
def put(a):
    """A list of whole numbers: steps, then all low bytes, then all high ones."""
    a = np.asarray(a).astype('<u2'); d = np.diff(a, prepend=np.uint16(0)).astype('<u2'); b = d.view('u1').reshape(-1, 2); at = len(blob); blob.extend(b[:, 0].tobytes()); blob.extend(b[:, 1].tobytes()); return at
def squeeze(a):
    lo, hi = a.min(0), a.max(0); s = np.maximum(hi - lo, 1e-9); return np.round((a - lo) / s * 65535).astype('u2'), lo.tolist(), s.tolist()
web = lambda P: np.stack([P[:, 0], P[:, 2], -P[:, 1]], -1)   # in the browser up is y, and the walk leads to -z
TINT = 1.5                                                   # the strongest tint there is
for (zone, name), ps in sorted(groups.items()):
    P = web(np.concatenate([p['P'] for p in ps])); N = web(np.concatenate([p['N'] for p in ps])); base = np.cumsum([0] + [len(p['P']) for p in ps]); T = np.concatenate([p['T'] + b for p, b in zip(ps, base)]); atlas = ps[0]['atlas']
    flat = name in ('plain', 'glow', 'own', 'glass', 'pond'); UV = np.concatenate([np.tile([p['kind'][3], 0], (len(p['P']), 1)) if flat else p['UV'] for p in ps])   # plain surfaces need no place in a picture: how metallic they are, or how bright, stands there
    L = np.concatenate([p['lm'] if p['atlas'] else p['L'] for p in ps])
    C = np.concatenate([np.tile([*(np.sqrt(np.clip(np.array(p['kind'][1]) / TINT, 0, 1))), p['kind'][2]], (len(p['P']), 1)) for p in ps]); C = np.round(C * 255).astype('u2')
    key = np.concatenate([np.round(P * 4000), np.round(N * 60), np.round(UV * 8000), np.round(L * 16384), C], 1).astype('i8'); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); order = np.argsort(first); rank = np.empty_like(order); rank[order] = np.arange(len(order)); T = rank[inv.ravel()][T]; f = first[order]; P, N, UV, L, C = P[f], N[f], UV[f], L[f], C[f]
    q, lo, s = squeeze(P); u, ulo, us = squeeze(UV); big = len(P) > 65535; idx = T.ravel(); r = lambda l: [round(v, 5) for v in l]
    n8 = np.round(N * 127).astype('i1').view('u1').astype('u2')
    m = dict(zone=zone, kind=name, atlas=atlas, n=len(P), t=len(idx), p=[put(q[:, i]) for i in range(3)], lo=r(lo), s=r(s), nrm=[put(n8[:, 0] | n8[:, 1] << 8), put(n8[:, 2])], uv=[put(u[:, 0]), put(u[:, 1])], ulo=r(ulo), us=r(us), lm=[put(np.round(np.clip(L[:, i], 0, 1) * 65535)) for i in range(2)], col=[put(C[:, 0] | C[:, 1] << 8), put(C[:, 2] | C[:, 3] << 8)], i=[put(idx & 0xffff)] + ([put(idx >> 16)] if big else []))
    meshes.append(m)
surfaces = {n: {q: web(np.array(c)).round(4).tolist() for q, c in museum.piece(n)[2].items()} for n in museum.PIECES if museum.piece(n)[2]}
# where the small building on the desk stands: its place in the hall's picture of light
top = np.array([props.DESK[0] - props.LENGTH / 2 + .5, props.DESK[1] + .45, props.TOP + .17]); stand = min((p for p in museum.piece('villa')[0] if p['mat'] == 'veneer.dark' and p['N'].mean(0)[2] > .7), key=lambda p: np.linalg.norm(p['P'].mean(0) - top))['lm'].mean(0)
head = dict(tint=TINT, meshes=meshes, surfaces=surfaces, stand=[round(float(v), 5) for v in stand])
with open(f'{OUT}/house.bin.gz', 'wb') as f: f.write(gzip.compress(bytes(blob), 9, mtime=0))
json.dump(head, open(f'{OUT}/house.json', 'w'), separators=(',', ':'))
print('lifted', lifted, 'meshes', len(meshes), 'verts', sum(m['n'] for m in meshes), 'tris', sum(m['t'] for m in meshes) // 3, 'raw', len(blob), 'gz', os.path.getsize(f'{OUT}/house.bin.gz'), 'json', os.path.getsize(f'{OUT}/house.json'))
for z in sorted({m['zone'] for m in meshes}): print(z, sum(m['t'] for m in meshes if m['zone'] == z) // 3, [m['kind'] for m in meshes if m['zone'] == z])
