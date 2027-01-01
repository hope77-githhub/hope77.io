# Takes pictures of the building without waiting for its light to be worked out: preview2.py views=hero,desk n=32 w=960 projects=7
import sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import blend, museum, props
from layout import sun_at
a = dict(views='hero', share='.36', w='960', h='0', n='32', out='v', lamps='1', ev='.2', sky='1.1', sun='6.5', dome='2.5', projects='7', model='1'); a.update(q.split('=') for q in sys.argv[1:])
t = time.time(); blend.clear(); k = museum.build(int(a['projects'])); k.zone = 'villa'
if a['model'] == '1':
    from kit import Kit
    import numpy as np
    m = Kit(); m.zone = 'villa'; props.model(m, int(a['projects'])); k.parts += [{**p, 'P': p['P']} for p in m.parts]
print('parts', len(k.parts), 'tris', sum(len(p['T']) for p in k.parts), round(time.time() - t, 1), flush=True)
to = sun_at(float(a['share'])); q = float(a['dome']); dome = [q * (float(a['sky']) * s + max(to[2], 0) * float(a['sun']) / 3.1416 * c) for s, c in zip((.95, .98, 1.02), (1, .94, .84))]
import os, bpy, numpy as np
q3 = np.array(museum.piece('villa')[2]['directory']) + [0, -.004, 0]; board = None
if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'board.png')): k.parts.append(dict(zone='villa', mat='slate', P=q3, N=np.tile([0, -1., .1], (4, 1)), UV=np.array([(0, 1), (1, 1), (1, 0), (0, 0)], float), T=np.array([(3, 2, 1), (3, 1, 0)]), size=(1, 1), L=np.zeros((4, 2)), dens=1, lm=np.zeros((4, 2)))); board = k.parts.pop()
mats = {n: blend.material(n, lamps=float(a['lamps']), dome=dome) for n in {p['mat'] for p in k.parts}}; blend.mesh('house', k.parts, mats)
if board:
    m = bpy.data.materials.new('board'); m.use_nodes = True; nt = m.node_tree; im = nt.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'board.png')); u = nt.nodes.new('ShaderNodeUVMap'); u.uv_map = 'uv'; nt.links.new(u.outputs[0], im.inputs[0]); b = nt.nodes['Principled BSDF']; nt.links.new(im.outputs[0], b.inputs['Base Color']); nt.links.new(im.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .35; b.inputs['Roughness'].default_value = .6; blend.mesh('board', [{**board, 'mat': 'board'}], {'board': m})
if float(a['sky']): blend.sky(top=(.09, .23, .62), low=(.50, .69, .95), power=float(a['sky']))
if float(a['sun']): blend.sun(to, float(a['sun']))
if k.lamps and float(a['lamps']): blend.lamps(k.lamps, float(a['lamps']))
P, W, b = museum.P, museum.SIDE, k.info['back']
V = {'t': ((-16, -12, 2.2), (4, 30, 5.5), 70), 't2': ((-4, 32, 1.7), (12, 10, 5), 74), 'h1': ((-33, -13, 1.7), (-9, 5, 4.0), 66), 'h2': ((-29, -17, 1.7), (-5, 3, 4.2), 64), 'h3': ((-36, -18, 7), (-6, 12, 1.0), 62), 'slope': ((-20, b + 3, 1.7), (-2, b + 24, .6), 78), 'c1': ((11.6, 5.3, 1.6), (20, 8.6, 1.62), 86), 'c2': ((-19.0, 18.6, 1.6), (-24.6, 24.5, 1.6), 88), 'c3': ((-24.2, 32.9, 1.6), (-25.4, 44, 1.6), 88), 'sea1': ((-3.5, 30, 1.7), (1.5, b + 10, 1.4), 74), 'sea2': ((1.0, 13.5, 2.2), (-3, b, 1.0), 76), 'sea3': ((-2.5, 41, 1.7), (3.5, b + 18, .6), 76), 'top3': ((-54, -52, 50), (1, 34, -2), 44), 's1': ((-19, b + .5, 1.7), (2, b + 30, -1.2), 76), 's2': ((-13.5, b - 3, 1.75), (4, b + 26, -.4), 74), 'g1': ((-6, 33, 1.7), (10, 9, 4.6), 76), 'g2': ((-2.5, 36.5, 1.75), (7.6, 8, 5.0), 78), 's3': ((-20.5, b - 1.0, 1.9), (1, b + 30, -1.6), 74), 'top4': ((-56, -50, 47), (2, 35, -3), 45), 'hero3': ((-34, -30, 15), (6, 24, 1), 56), 'hero4': ((30, -32, 13), (-3, 26, 0.5), 58), 'top': ((-62, -46, 62), (3, 30, 0), 46), 'top2': ((58, -40, 66), (-2, 32, 0), 48), 'topsea': ((-52, 128, 46), (0, 34, 0), 48), 'plan': ((0.1, 31, 150), (0, 31.1, 0), 40),
    'hero': ((-13, -27, 1.7), (2, 0, 4.2), 64), 'hero2': ((17, -23, 1.7), (6, 2, 4.2), 68), 'park': ((-1.5, 9.5, 1.7), (-1.5, 60, 2.2), 80), 'way': ((19.2, 6.2, 1.6), (19.4, 20, 1.6), 84), 'corridor': ((19.2, 18.4, 1.6), (21.4, 26, 1.7), 86),
    'desk': ((.2, -2.9, 1.6), (.2, 6, 1.75), 84), 'hall': ((-3.6, -2.9, 1.6), (2, 3.4, 1.7), 84), 'sea': ((-16, b + 1.5, 1.65), (2, b + 30, 2.2), 84), 'end': ((k.info['ends'][1][0] + 2.6, b + 1.0, 1.6), (k.info['ends'][1][0] - 2.5, b + 7.4, 1.6), 84), 'room': ((20.2, 12.2, 1.6), (29, 14.9, 1.7), 84), 'lake': ((-30, 36, 1.7), (-60, 52, 1.5), 76)}
for i, (ax, y, turn) in enumerate(k.info['slots']):
    q = lambda p, i=i, ax=ax, y=y, turn=turn: tuple(museum.put(p, turn, np.array([ax + (2 if not turn else -2), y, 0.])))
    V[f'r{i}'] = (q((-3.1, -2.3, 1.6)), q((6.5, 1.2, 1.55)), 84); V[f'w{i}'] = (q((2.4, .6, 1.6)), q((8, -.2, 1.5)), 84)
V['lounge'] = ((3.4, 1.0, 1.6), (10.5, -.2, 1.45), 84); V['garage'] = ((k.info['ends'][1][0], b + .9, 1.6), (k.info['ends'][1][0], b + 9, 1.5), 84); V['veranda'] = ((-2.9, 4.6, 1.6), (9, 5.9, 1.7), 84)
for v in a['views'].split(','):
    eye, look, fov = V[v]; t1 = time.time(); blend.camera(eye, look, fov); w = int(a['w']); blend.look(f"{HERE}/look/{a['out']}_{v}.jpg", w, int(a['h']) or int(w * .5625), int(a['n']), float(a['ev'])); print(v, round(time.time() - t1, 1), flush=True)
