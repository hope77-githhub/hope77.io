# Reads a Radiance picture (.hdr): light as it was measured, far beyond what a screen can show.
import numpy as np, re

def read(path):
    b = open(path, 'rb').read(); m = re.search(rb'\n\n-Y (\d+) \+X (\d+)\n', b); h, w = int(m[1]), int(m[2]); d = np.frombuffer(b, 'u1', offset=m.end()); at = 0
    out = np.zeros((h, w, 4), 'u1')
    for y in range(h):
        assert d[at] == 2 and d[at + 1] == 2 and (int(d[at + 2]) << 8 | int(d[at + 3])) == w, 'only pictures packed line by line'
        at += 4
        for c in range(4):
            x = 0
            while x < w:
                n = int(d[at])
                if n > 128: out[y, x:x + n - 128, c] = d[at + 1]; x += n - 128; at += 2
                else: out[y, x:x + n, c] = d[at + 1:at + 1 + n]; x += n; at += 1 + n
    f = np.where(out[..., 3] > 0, np.exp2(out[..., 3].astype('f4') - 136), 0)
    return out[..., :3].astype('f4') * f[..., None]
