"""Gives the film soft edges, so that the website can show it without a mask.
usage: feather.py <folder with 000.png ...> <output folder> [soft part left and right, share of the width]
Keep the soft part smaller than the space between the machines and the edge, or a machine fades at the edge.
The outer part of each picture changes into the plain studio backdrop. The backdrop comes from
the edges of the first and the last picture, in the same way as src/scripts/stage.ts does it.
"""
import sys, os, glob
import cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
src, out = sys.argv[1:3]
SIDE = float(sys.argv[3]) if len(sys.argv) > 3 else .045
os.makedirs(out, exist_ok=True)
files = sorted(glob.glob(os.path.join(src, '[0-9]*.png')))
N, S = len(files), 48
first, last = (cv2.imread(files[i], -1).astype(np.float32) for i in (0, -1))
H, W = first.shape[:2]
x, y = (np.arange(W) + .5) / W, (np.arange(H) + .5) / H

def edges(p):
    """Top, bottom, left, right: 48 colours each, stretched to the size of the picture."""
    n = max(2, round(H * .012))
    bins = lambda row: np.stack([c.mean(0) for c in np.array_split(row, S)])
    at = (np.arange(S) + .5) / S
    line = lambda b, q: np.stack([np.interp(q, at, b[:, c]) for c in range(3)], -1)
    return [line(bins(p[:n].mean(0)), x), line(bins(p[-n:].mean(0)), x), line(bins(p[:, :n].mean(1)), y), line(bins(p[:, -n:].mean(1)), y)]

def patch(p):
    """A smooth surface that has the four edges as its border (a Coons patch)."""
    t, b, l, r = edges(p)
    X, Y = x[None, :, None], y[:, None, None]
    tl, tr, bl, br = (t[0] + l[0]) / 2, (t[-1] + r[0]) / 2, (b[0] + l[-1]) / 2, (b[-1] + r[-1]) / 2
    return (l[:, None] * (1 - X) + r[:, None] * X + t[None] * (1 - Y) + b[None] * Y
            - (tl * (1 - X) * (1 - Y) + tr * X * (1 - Y) + bl * (1 - X) * Y + br * X * Y)).astype(np.float32)

a, z = patch(first), patch(last)
soft = lambda v: v * v * (3 - 2 * v)
mx = soft(np.clip(np.minimum(x, 1 - x) / SIDE, 0, 1))
my = soft(np.clip(np.minimum(y / .06, (1 - y) / .05), 0, 1))
m = (my[:, None] * mx[None])[..., None].astype(np.float32)

def one(i):
    f = cv2.imread(files[i], -1).astype(np.float32)
    k = i / (N - 1)
    cv2.imwrite(os.path.join(out, f'{i:03d}.png'), np.clip(f * m + (a * (1 - k) + z * k) * (1 - m) + .5, 0, 65535).astype(np.uint16), [cv2.IMWRITE_PNG_COMPRESSION, 1])
with ThreadPoolExecutor(2) as ex:
    list(ex.map(one, range(N)))
print(N, 'pictures with soft edges')
