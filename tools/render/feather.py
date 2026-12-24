"""Gives the film soft edges, so that the website can show it without a mask.
usage: feather.py <folder with 000.png ...> <output folder> [soft part left and right, share of the width]
Keep the soft part smaller than the space between the machines and the edge, or a machine fades at the edge.
The outer part of each picture changes into the plain studio backdrop. The backdrop comes from
the edges of the first and the last picture, in the same way as src/scripts/stage.ts does it.
The light in the studio changes a little while the machines move. So each picture first gets the brightness
of the backdrop at its edges, over a wide part (WIDE). Without that, the narrow soft part shows as a frame.
"""
import sys, os, glob
import cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
src, out = sys.argv[1:3]
SIDE = float(sys.argv[3]) if len(sys.argv) > 3 else .045
WIDE = .3
os.makedirs(out, exist_ok=True)
files = sorted(glob.glob(os.path.join(src, '[0-9]*.png')))
N, S = len(files), 48
first, last = (cv2.imread(files[i], -1).astype(np.float32) for i in (0, -1))
H, W = first.shape[:2]
x, y = (np.arange(W) + .5) / W, (np.arange(H) + .5) / H

def bins(p):
    """Top, bottom, left, right: 48 colours each."""
    n = max(2, round(H * .012))
    cut = lambda row: np.stack([c.mean(0) for c in np.array_split(row, S)])
    return [cut(p[:n].mean(0)), cut(p[-n:].mean(0)), cut(p[:, :n].mean(1)), cut(p[:, -n:].mean(1))]

def surface(e, near):
    """A smooth surface that has four edges as its border (a Coons patch). near: weight of an edge, 1 at the edge and 0 far away."""
    at = (np.arange(S) + .5) / S
    line = lambda b, q: np.stack([np.interp(q, at, b[:, c]) for c in range(3)], -1)
    t, b, l, r = line(e[0], x), line(e[1], x), line(e[2], y), line(e[3], y)
    X0, X1, Y0, Y1 = near(x)[None, :, None], near(1 - x)[None, :, None], near(y)[:, None, None], near(1 - y)[:, None, None]
    tl, tr, bl, br = (t[0] + l[0]) / 2, (t[-1] + r[0]) / 2, (b[0] + l[-1]) / 2, (b[-1] + r[-1]) / 2
    return (l[:, None] * X0 + r[:, None] * X1 + t[None] * Y0 + b[None] * Y1
            - (tl * X0 * Y0 + tr * X1 * Y0 + bl * X0 * Y1 + br * X1 * Y1)).astype(np.float32)

patch = lambda p: surface(bins(p), lambda v: 1 - v)

def calm(d):
    """Keeps only the wide part of a difference along an edge, not the shade of one machine."""
    wide = np.stack([np.median(d[max(0, i - 6):i + 7], 0) for i in range(S)])
    k = np.exp(-.5 * (np.arange(-12, 13) / 4.) ** 2); k /= k.sum()
    return np.stack([np.convolve(np.pad(wide[:, c], 12, 'edge'), k, 'valid') for c in range(3)], -1)

a, z = patch(first), patch(last)
ea, ez = bins(first), bins(last)
soft = lambda v: v * v * (3 - 2 * v)
mx = soft(np.clip(np.minimum(x, 1 - x) / SIDE, 0, 1))
my = soft(np.clip(np.minimum(y / .06, (1 - y) / .05), 0, 1))
m = (my[:, None] * mx[None])[..., None].astype(np.float32)

def one(i):
    f = cv2.imread(files[i], -1).astype(np.float32)
    k = i / (N - 1)
    f += surface([calm(p * (1 - k) + q * k - o) for p, q, o in zip(ea, ez, bins(f))], lambda v: 1 - soft(np.clip(v / WIDE, 0, 1)))
    cv2.imwrite(os.path.join(out, f'{i:03d}.png'), np.clip(f * m + (a * (1 - k) + z * k) * (1 - m) + .5, 0, 65535).astype(np.uint16), [cv2.IMWRITE_PNG_COMPRESSION, 1])
with ThreadPoolExecutor(2) as ex:
    list(ex.map(one, range(N)))
print(N, 'pictures with soft edges')
