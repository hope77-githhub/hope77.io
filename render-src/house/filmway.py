# The camera's way in the film: a few shots one after another, each a handful of places with their times, and smooth in between.
import numpy as np
SHAPE = dict(wide=2560 / 1191, tall=1200 / 2000); FPS = 30
# time, place (x, up, towards the front), yaw (0 into the building, 90 to the right), half the width of the window one metre ahead, the share of it below the eye, exposure
WAY = dict(
    wide=[
        [(0, (-38, 21.5, 44), 38, .74, .70, 0), (3.3, (-32.5, 19.5, 44.8), 32.5, .74, .70, 0)],
        [(0, (-2.9, 2.15, -19.6), -11, .74, .46, 0), (3.1, (-2.0, 2.0, -24.6), -4, .74, .46, 0)],
        [(0, (-15, 5.6, 35), 24, .74, .46, 0), (1.5, (-9.0, 3.6, 27.5), 17, .74, .45, 0), (2.8, (-3.4, 2.15, 18.5), 8, .74, .44, 0), (4.0, (-.6, 1.74, 10.2), 2, .74, .44, .15), (4.9, (-.25, 1.70, 5.3), 1, .76, .46, .8), (5.7, (.15, 1.74, 2.9), 2, .79, .54, 1.6), (6.7, (1.05, 1.86, 1.35), 1, .83, .70, 2.1), (7.5, (1.35, 1.90, .956), 0, .84, .76, 2.1)],
    ],
    tall=[
        [(0, (-38, 22, 41), 38, .38, .66, 0), (3.3, (-32.5, 20, 41.8), 32.5, .38, .66, 0)],
        [(0, (-2.9, 2.15, -19.6), 2, .38, .46, 0), (3.1, (-2.0, 2.0, -24.6), 5, .38, .46, 0)],
        [(0, (-12, 5.6, 36), 19, .38, .48, 0), (1.5, (-7.0, 3.6, 28.5), 14, .38, .47, 0), (2.8, (-2.8, 2.15, 19), 7, .38, .46, 0), (4.0, (-.5, 1.74, 10.2), 2, .36, .46, .15), (4.9, (-.1, 1.70, 5.3), 2, .33, .48, .8), (5.7, (.35, 1.76, 3.1), 3, .28, .54, 1.6), (6.7, (1.15, 1.93, 1.6), 1, .24, .68, 2.1), (7.5, (1.35, 1.98, 1.206), 0, .226, .72, 2.1)],
    ])
OVER = .7       # one shot goes over into the next within so many seconds
def spline(t, y, q):
    """Through all the points, and bent evenly; it sets off and comes to rest gently only where `t` ends (clamped at both)."""
    n = len(t); h = np.diff(t); A = np.zeros((n, n)); r = np.zeros((n, y.shape[1])); d = np.diff(y, axis=0) / h[:, None]
    A[0, 0], A[-1, -1] = 1, 1
    for i in range(1, n - 1): A[i, i - 1:i + 2] = h[i - 1], 2 * (h[i - 1] + h[i]), h[i]; r[i] = 6 * (d[i] - d[i - 1])
    if n > 2: A[-1, -2:] = h[-1], 2 * h[-1]; r[-1] = 6 * (0 - d[-1])      # at rest at the end
    m = np.linalg.solve(A, r); i = np.clip(np.searchsorted(t, q, 'right') - 1, 0, n - 2); a, b = (t[i + 1] - q)[:, None], (q - t[i])[:, None]; w = h[i][:, None]
    return (m[i] * a ** 3 + m[i + 1] * b ** 3) / (6 * w) + (y[i] / w - m[i] * w / 6) * a + (y[i + 1] / w - m[i + 1] * w / 6) * b
def night(ev): return .9 + .15 * ev
def shots(shape):
    """Every shot as its poses, one a frame: p, yaw, win, ev."""
    out = []
    for keys in WAY[shape]:
        t = np.array([k[0] for k in keys], float); v = np.array([[*k[1], k[2], k[3], k[4], k[5]] for k in keys], float); q = np.arange(round(t[-1] * FPS) + 1) / FPS
        if len(t) > 2: y = spline(t, v, q)
        else: u = np.where(q < 1, q * q / 2, q - .5) / (t[-1] - .5) if not out else q / t[-1]; y = v[0] + (v[1] - v[0]) * u[:, None]      # the very first shot sets off from a still picture
        y[:, 6] = np.interp(q, t, v[:, 6]); rows = []
        for x in y: w = 2 * x[4]; h = w / SHAPE[shape]; rows.append(dict(p=[float(c) for c in x[:3]], yaw=float(x[3]), win=[-w / 2, w / 2, -h * x[5], h * (1 - x[5])], ev=float(x[6])))
        out.append(rows)
    return out
