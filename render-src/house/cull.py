# Finds the surfaces that no light reaches in any layer: they lie inside something, like the underside of a cupboard that stands
# on the floor. Nobody can see them, and in the pictures of light they take the room that the others need. Needs a first bake.
# They are remembered by where they are, in hidden.json, and museum.py leaves them out from then on.
import os, sys, json, glob
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, museum
museum.HIDDEN.clear()
from layout import ATLAS, assemble
assemble(8); out = {}
for name in ATLAS:
    total = None
    for f in glob.glob(f'{HERE}/out/{name}_*.npy') + glob.glob(f'{HERE}/out/{name}-[LR]_*.npy'):
        a = np.nan_to_num(np.load(f)[..., :3].astype('f4')).max(-1); k = ATLAS[name] // a.shape[0]; a = a.repeat(k, 0).repeat(k, 1); total = a if total is None else np.maximum(total, a)
    n = total.shape[0]; gone = []; size = [0, 0]
    for p in museum.piece(name)[0]:
        if not p['bake']: continue
        u = p['lm'] * n; x0, y0 = np.floor(u.min(0)).astype(int) - 1; x1, y1 = np.ceil(u.max(0)).astype(int) + 1; q = total[max(0, y0):y1, max(0, x0):x1]; s = p['size'][0] * p['size'][1] * p['dens'] ** 2; size[0] += s
        if q.size and q.max() == 0: gone.append(museum.key(p)); size[1] += s
    out[name] = gone; print(name, 'surfaces', len(museum.piece(name)[0]), 'hidden', len(gone), 'share of the picture', round(size[1] / size[0], 2), flush=True)
json.dump(out, open(f'{HERE}/hidden.json', 'w'))
