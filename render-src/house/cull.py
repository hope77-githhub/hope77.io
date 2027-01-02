# Finds the surfaces that no light reaches in any layer: they lie inside something, like the underside of a cupboard that stands
# on the floor. Nobody can see them, and in the pictures of light they take the room that the others need. Needs a first bake.
# They are remembered by where they are, in hidden.json, and museum.py leaves them out from then on.
#   python cull.py [pieces that were furnished anew]       (their light has to be worked out with nothing of them in hidden.json)
import os, sys, json, glob
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, museum
from mats import M
some = sys.argv[1:]; out = {n: list(v) for n, v in museum.HIDDEN.items()} if some else {}; [museum.HIDDEN.pop(n, None) for n in (some or list(museum.HIDDEN))]
from layout import ATLAS, assemble
assemble(8)
for name in some or ATLAS:
    total = there = None
    for f in glob.glob(f'{HERE}/out/{name}_*.npy') + glob.glob(f'{HERE}/out/{name}-[LR]_*.npy'):
        a = np.nan_to_num(np.load(f).astype('f4')); k = ATLAS[name] // a.shape[0]; a = a.repeat(k, 0).repeat(k, 1); b = a[..., :3].max(-1); c = a[..., 3] > .5; total = b if total is None else np.maximum(total, b); there = c if there is None else there | c
    n = total.shape[0]; gone = []; size = [0, 0]
    for p in museum.piece(name)[0]:
        if not p['bake'] or 'glow' in M[p['mat']]: continue        # what shines by itself is seen without any light
        u = p['lm'] * n; x0, y0 = np.floor(u.min(0)).astype(int) - 1; x1, y1 = np.ceil(u.max(0)).astype(int) + 1; at = np.s_[max(0, y0):y1, max(0, x0):x1]; q = total[at]; s = p['size'][0] * p['size'][1] * p['dens'] ** 2; size[0] += s
        if there[at].any() and q.max() == 0: gone.append(museum.key(p)); size[1] += s
    out[name] = gone; print(name, 'surfaces', len(museum.piece(name)[0]), 'hidden', len(gone), 'share of the picture', round(size[1] / size[0], 2), flush=True)
json.dump(out, open(f'{HERE}/hidden.json', 'w'))
