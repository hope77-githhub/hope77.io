# The flat shapes that props.py cuts out of metal and card: the letters in the rooms, the emblem of the proposed trait, and the
# outline of the circuit. They are worked out once and kept in shapes.json, as points and triangles.
#   python shapes.py <folder with NanumPenScript-Regular.ttf and BarlowCondensed-Bold.ttf (Google Fonts, SIL Open Font License)> <circuit.json>
# circuit.json: a list of [x, z] along the track of src/components/landing/lapModel.js
import json, os, sys
import bpy, numpy as np
from PIL import Image, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); FONTS, TRACK = sys.argv[1:3]
bpy.ops.wm.read_factory_settings(use_empty=True)
WRITTEN = '모둠 활동에서 친구의 의견을 끝까지 듣고 차분하게 정리함. 맡은 역할을 성실히 하며 질문이 많음. 수업 시간에 배운 내용을 스스로 정리하고 발표함.'
CUT = {'linker': 'BLIND LINKER', 'box': 'BOX', 'p1': 'P1', 'gap': '+1.3', 'n77': '77', 'hope': 'HOPE77', 'live': 'LIVE BOOST', 'half': '180°', 'plus0': '0', 'plus1': '+1', 'plus2': '+2', **{f'n{i}': str(i) for i in (4, 9, 10, 103, 104, 111, 112, 117, 119)}}

def flat(o):
    """A filled curve as points and triangles."""
    d = bpy.context.evaluated_depsgraph_get(); bpy.context.view_layer.update(); m = o.evaluated_get(d).to_mesh(); m.calc_loop_triangles()
    P = np.array([v.co[:2] for v in m.vertices]); T = np.array([t.vertices[:] for t in m.loop_triangles]); a, b, c = (P[T[:, i]] for i in range(3)); cross = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (b[:, 1] - a[:, 1]) * (c[:, 0] - a[:, 0]); T[cross < 0] = T[cross < 0][:, ::-1]; T = T[np.abs(cross) > 1e-9]
    # points that lie on one another become one, so that an edge belongs to the two triangles beside it
    q, first, inv = np.unique(np.round(P, 5), axis=0, return_index=True, return_inverse=True); T = inv.ravel()[T]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; bpy.data.objects.remove(o); return dict(P=np.round(P[first], 4).tolist(), T=T.tolist())
def letters(text, font, fine):
    c = bpy.data.curves.new('t', 'FONT'); c.body = text; c.font = font; c.resolution_u = fine; c.fill_mode = 'FRONT'; c.size = 1; o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); return flat(o)
def outlines(f):
    """The lines along which the field f is nought, as closed rings (marching squares)."""
    h, w = f.shape; step = {}
    at = lambda a, b: tuple(np.round(np.array(a) + (np.array(b) - a) * (f[a] / (f[a] - f[b])), 4))
    for y in range(h - 1):
        row = f[y:y + 2] > 0
        for x in np.nonzero((row.sum(0)[:-1] + row.sum(0)[1:]) % 4)[0]:
            c = [(y, x), (y, x + 1), (y + 1, x + 1), (y + 1, x)]; s = [f[p] > 0 for p in c]; cuts = [(i, at(min(c[i], c[(i + 1) % 4]), max(c[i], c[(i + 1) % 4]))) for i in range(4) if s[i] != s[(i + 1) % 4]]
            for i in range(0, len(cuts), 2):
                a, b = cuts[i], cuts[i + 1]; a, b = (a[1], b[1]) if s[a[0]] else (b[1], a[1]); step[a] = b
    rings = []
    while step:
        a = next(iter(step)); ring = [a]
        while a in step: a = step.pop(a); ring.append(a)
        rings.append(np.array(ring[:-1]))
    return rings
def fewer(p, off):
    """A ring with the points left out that lie within `off` of the line past them."""
    def cut(a):
        if len(a) < 3: return [a[0]]
        d = a[-1] - a[0]; l = np.hypot(*d); e = np.abs(d[0] * (a[:, 1] - a[0, 1]) - d[1] * (a[:, 0] - a[0, 0])) / l if l > 1e-9 else np.hypot(*(a - a[0]).T); i = int(e.argmax()); return cut(a[:i + 1]) + cut(a[i:]) if e[i] > off else [a[0]]
    k = int(np.hypot(*(p - p[0]).T).argmax()); return np.array(cut(p[:k + 1]) + cut(np.vstack([p[k:], p[:1]])))
def emblem():
    """The boot and the ball of the trait's picture, as large as its hexagon is one unit high."""
    im = Image.open(f'{HERE}/../../src/assets/images/fco-trait/01_icon_heel_impact.png').convert('RGBA').resize((1200, 1200), Image.LANCZOS); a = np.asarray(im, float); dark = (a[..., 3] > 128) & (a[..., :3].mean(-1) < 110); f = np.asarray(Image.fromarray((dark * 255).astype('u1')).filter(ImageFilter.GaussianBlur(3)), float) / 255 - .5
    ys = np.nonzero(a[..., 3].max(1) > 128)[0]; tall, mid = ys[-1] - ys[0], (ys[-1] + ys[0]) / 2
    c = bpy.data.curves.new('e', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'FRONT'
    for r in outlines(f):
        if len(r) < 40: continue
        r = fewer(r, 1.0); s = c.splines.new('POLY'); s.points.add(len(r) - 1); s.use_cyclic_u = True
        for p, (y, x) in zip(s.points, r): p.co = ((x - 600) / tall, (mid - y) / tall, 0, 1)
    o = bpy.data.objects.new('e', c); bpy.context.scene.collection.objects.link(o); return flat(o)
def figure(*limbs):
    """Somebody as the signs of the Olympic games show him, cut from sheet metal: each limb is a list of (x, z, half its width), in metres."""
    from PIL import ImageDraw
    n = 400; im = Image.new('L', (int(1.9 * n), int(2.0 * n))); g = ImageDraw.Draw(im); at = lambda x, z: (x * n + .95 * n, 1.9 * n - z * n)
    for l in limbs:
        for (x0, z0, r0), (x1, z1, r1) in zip(l, l[1:] or l):
            for t in np.linspace(0, 1, 80): x, y = at(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t); r = (r0 + (r1 - r0) * t) * n; g.ellipse((x - r, y - r, x + r, y + r), fill=255)
    f = np.asarray(im.filter(ImageFilter.GaussianBlur(4)), float) / 255 - .5; c = bpy.data.curves.new('f', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'FRONT'
    for r in outlines(f):
        r = fewer(r, .8); q = c.splines.new('POLY'); q.points.add(len(r) - 1); q.use_cyclic_u = True
        for p, (y, x) in zip(q.points, r): p.co = (x / n - .95, 1.9 - y / n, 0, 1)
    o = bpy.data.objects.new('f', c); bpy.context.scene.collection.objects.link(o); return flat(o)
def player(head, torso, legs, arms):
    """A footballer, and what he wears over himself: each leg goes from the hip over the knee and the ankle to the toes, each arm from the shoulder to the hand."""
    part = lambda a, b, t: tuple(a[i] + (b[i] - a[i]) * t for i in range(2)); wide = lambda p, r: (*p[:2], r); n = torso[0]
    body = [[wide(head, .098)], [(head[0] * .45 + n[0] * .55, head[1] * .45 + n[1] * .55, .05), wide(n, .05)], [wide(n, .134), wide(torso[1], .104), wide(torso[2], .106)]]
    body += [[wide(h, .086), wide(k, .056), wide(a, .040)] for h, k, a, t in legs] + [[wide(s, .052), wide(e, .040), wide(h, .032)] for s, e, h in arms]; shoes = [[wide(a, .044), wide(t, .032)] for h, k, a, t in legs]
    shirt = [[wide(n, .142), wide(torso[1], .116), wide(torso[2], .116)]] + [[wide(s, .064), wide(part(s, e, .62), .058)] for s, e, h in arms]
    return dict(body=figure(*body, *shoes), shirt=figure(*shirt), shorts=figure([wide(part(torso[2], torso[1], .1), .112), wide(torso[2], .114)], *[[wide(h, .100), wide(part(h, k, .60), .086)] for h, k, a, t in legs]), socks=figure(*[[wide(part(k, a, .22), .060), wide(part(k, a, .92), .047)] for h, k, a, t in legs]))
# The goal is to the left. The striker has his back to it, and the ball leaves from his heel; a defender stands behind him, and a team-mate runs on
FIGURES = dict(
    striker=player((.21, 1.66), [(.14, 1.41), (.04, 1.07), (.01, .96)], [[(.04, .93), (.20, .52), (.13, .09), (.33, .045)], [(-.02, .93), (.04, .51), (-.36, .37), (-.33, .15)]], [[(.16, 1.41), (.43, 1.21), (.60, 1.38)], [(.11, 1.41), (-.18, 1.25), (-.35, 1.42)]]),
    defender=player((.07, 1.69), [(.02, 1.43), (-.02, 1.07), (-.02, .96)], [[(.02, .94), (.18, .52), (.10, .09), (.29, .045)], [(-.05, .94), (-.16, .52), (-.34, .10), (-.15, .045)]], [[(.05, 1.43), (.30, 1.31), (.46, 1.45)], [(-.02, 1.43), (-.22, 1.17), (-.14, .95)]]),
    runner=player((-.25, 1.62), [(-.15, 1.37), (.0, 1.04), (.03, .95)], [[(-.01, .93), (-.34, .78), (-.30, .36), (-.48, .28)], [(.05, .93), (.20, .52), (.56, .35), (.66, .18)]], [[(-.12, 1.37), (-.40, 1.15), (-.55, 1.37)], [(-.15, 1.37), (.14, 1.17), (.08, .93)]]))
pen, bold = (bpy.data.fonts.load(os.path.abspath(f'{FONTS}/{n}.ttf')) for n in ('NanumPenScript-Regular', 'BarlowCondensed-Bold'))
out = dict(written={c: letters(c, pen, 1) for c in sorted(set(WRITTEN) - {' '})}, cut={n: letters(t, bold, 3) for n, t in CUT.items()}, emblem=emblem(), figures=FIGURES); t = np.array(json.load(open(TRACK))); t[:, 1] *= -1; t -= (t.max(0) + t.min(0)) / 2; out['circuit'] = np.round(t / np.ptp(t[:, 0]), 4).tolist()
json.dump(out, open(f'{HERE}/shapes.json', 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
print('written', len(out['written']), sum(len(v['P']) for v in out['written'].values()), 'points; cut', {n: len(v['P']) for n, v in out['cut'].items()}, 'emblem', len(out['emblem']['P']), 'figures', [[len(q['P']) for q in f.values()] for f in out['figures'].values()], os.path.getsize(f'{HERE}/shapes.json') // 1024, 'KB')
