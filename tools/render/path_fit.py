"""Smooth outline of the scene over the film, for the camera path on the website. usage: path_fit.py bounds.npy closed(cx,cy,w,h) open(cx,cy,w,h) [knots]"""
import sys, json, numpy as np
def fit(B, C, O, K=13, sig=.055):
    k = B[:, 0]; cx = (B[:, 1] + B[:, 3]) / 3200; w = (B[:, 3] - B[:, 1]) / 1600; cy = (B[:, 2] + B[:, 4]) / 1800; h = (B[:, 4] - B[:, 2]) / 900
    g = np.linspace(0, 1, 401); V = np.stack([np.interp(g, k, v) for v in (cx, cy, w, h)])
    # start and end exactly at the outlines that the page uses for the still pictures
    a = np.array(C) - V[:, 0]; b = np.array(O) - V[:, -1]; e = g * g * (3 - 2 * g); V = V + a[:, None] * (1 - e) + b[:, None] * e
    n = 400; ext = np.concatenate([2 * V[:, :1] - V[:, n:0:-1], V, 2 * V[:, -1:] - V[:, -2:-n - 2:-1]], 1)
    x = np.arange(-n, n + 1) / 400; ker = np.exp(-.5 * (x / sig) ** 2); ker /= ker.sum()
    S = np.stack([np.convolve(r, ker, 'same') for r in ext])[:, n:n + 401]
    S[:, 0] = C; S[:, -1] = O
    t = np.linspace(0, 400, K).round().astype(int)
    return S[:, t].T.round(4)
def at(P, k):
    """Same curve as stage.ts: Catmull-Rom through the knots."""
    n = len(P) - 1; x = min(max(k, 0), 1) * n; i = min(int(x), n - 1); f = x - i
    p0, p1, p2, p3 = P[max(0, i - 1)], P[i], P[i + 1], P[min(n, i + 2)]
    return .5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f ** 3)
def rect(P, k, W, H, phone):
    c = at(P, k); e = k * k * (3 - 2 * k); m = lambda a, b: a + (b - a) * e
    if phone: s = min(m(.92, .97) * W / (c[2] * 1600), m(.92, .94) * H / (c[3] * 900)); px, py = W / 2, m(.51 * H, H / 2)
    else: s = min(m(.49, .95) * W / (c[2] * 1600), m(.84 * H, H - 84) / (c[3] * 900)); px, py = m(.735, .5) * W, m(.51 * H, H / 2 + 14)
    return s, px - c[0] * 1600 * s, py - c[1] * 900 * s
if __name__ == '__main__':
    B = np.load(sys.argv[1]); C, O = (list(map(float, a.split(','))) for a in sys.argv[2:4])
    P = fit(B, C, O); print(json.dumps(P.tolist()))
    wins = [(1440, 828, 0), (1920, 1008, 0), (1366, 696, 0), (1280, 648, 0), (1024, 696, 0), (2560, 1368, 0), (1600, 828, 0), (390, 338, 1), (430, 373, 1), (360, 288, 1), (768, 384, 1)]
    for W, H, ph in wins:
        l = r = tp = bt = 1e9; prev = None; acc = 0; ss = []
        for i in range(len(B)):
            k, x0, y0, x1, y1 = B[i]; s, x, y = rect(P, k, W, H, ph); l = min(l, x + x0 * s); r = min(r, W - x - x1 * s); tp = min(tp, y + y0 * s); bt = min(bt, H - y - y1 * s); ss.append(s)
        d = np.diff(ss); print(W, H, 'free space left', round(l), 'right', round(r), 'top', round(tp), 'bottom', round(bt), ' scale', np.round(ss[::6], 3))
    print('--- with an even zoom')
    ks = np.linspace(0, 1, 85)
    for W, H, ph in wins:
        F = [rect(P, k, W, H, ph) for k in ks]; s = np.array([f[0] for f in F]); full = s.copy()
        if s[-1] >= s[0]: s = np.minimum.accumulate(s[::-1])[::-1]
        else: s = np.minimum.accumulate(s)
        e = np.array([s[i - min(6, i, 84 - i):i + min(6, i, 84 - i) + 1].mean() for i in range(85)])
        R = []
        for i, k in enumerate(ks):
            c = at(P, k); px = F[i][1] + c[0] * 1600 * full[i]; py = F[i][2] + c[1] * 900 * full[i]; R.append((e[i], px - c[0] * 1600 * e[i], py - c[1] * 900 * e[i]))
        R = np.array(R); l = r = tp = bt = 1e9
        for k, x0, y0, x1, y1 in B:
            q = [np.interp(k, ks, R[:, j]) for j in range(3)]; l = min(l, q[1] + x0 * q[0]); r = min(r, W - q[1] - x1 * q[0]); tp = min(tp, q[2] + y0 * q[0]); bt = min(bt, H - q[2] - y1 * q[0])
        print(W, H, 'left', round(l), 'right', round(r), 'top', round(tp), 'bottom', round(bt), 'scale', np.round(R[::12, 0], 3), 'fastest pan px a picture', round(np.abs(np.diff(R[:, 1])).max() / 2, 1), 'gap above the film', round(R[:, 2].max()))
