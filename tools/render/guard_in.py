"""Puts the true renders of the guard into the film pictures, with a soft border. usage: guard_in.py N"""
import sys, glob, os, cv2, numpy as np
n = int(sys.argv[1]); D = f'flow/f{n}e/'; G = f'flow/g{n}/'; O = f'flow/f{n}g/'
import shutil; shutil.copytree(D, O, dirs_exist_ok=True)
fs = sorted(glob.glob(G + '*.png')); last = len(fs)
for f in fs:
    k = os.path.basename(f)[:3]; i = int(k)
    x0, y0, x1, y1 = np.load(G + k + '.npy'); g = cv2.imread(f).astype(np.float32) * 257
    p = cv2.imread(D + k + '.png', -1).astype(np.float32)
    # Blender cuts the region at whole pixels, so it can sit one pixel off: find the best place
    gh, gw = g.shape[:2]; best = min(((float(np.median(np.abs(cv2.blur(p[y:y + gh, x:x + gw] - g, (3, 3))))), x, y) for x in (x0 - 1, x0, x0 + 1) for y in (y0 - 1, y0, y0 + 1) if x >= 0 and y >= 0 and x + gw <= 1600 and y + gh <= 900))
    err = float(np.mean(np.abs(p[best[2]:best[2] + gh, best[1]:best[1] + gw] - g))) / 257
    print(k, 'moved', best[1] - x0, best[2] - y0, 'mean difference', round(err, 2))
    x0, y0 = best[1], best[2]; x1, y1 = x0 + gw, y0 + gh; r = p[y0:y1, x0:x1]
    h, w = r.shape[:2]; F = 10
    d = lambda m, a, b: np.clip(np.minimum(np.arange(m) + 1 if a else np.full(m, 99), np.arange(m)[::-1] + 1 if b else np.full(m, 99)) / F, 0, 1)
    m = (d(h, y0 > 0, y1 < 900)[:, None] * d(w, x0 > 0, x1 < 1600)[None])[..., None]
    p[y0:y1, x0:x1] = g * m + r * (1 - m)
    cv2.imwrite(O + k + '.png', np.clip(p + .5, 0, 65535).astype(np.uint16), [cv2.IMWRITE_PNG_COMPRESSION, 1])
print(last, 'pictures')
# Below the guard, thin marks of its wires stay on the black coil. Take them out: they are bright, and thinner than the filter.
c = 0
for i in range(3, 75):
    q = O + f'{i:03d}.png'; p = cv2.imread(q, -1)
    b = G + f'{i:03d}.npy'; y = int(np.load(b)[3]) - 16 if os.path.exists(b) else 0
    r = p[max(0, y):720, 735:950]; m = cv2.medianBlur(r, 5); m = cv2.medianBlur(m, 5)
    bad = ((r.max(-1).astype(int) - m.max(-1).astype(int)) > 3 * 257) & (m.max(-1) < 42 * 257)
    bad = cv2.dilate(bad.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & (m.max(-1) < 42 * 257)
    c += int(bad.sum()); r[bad] = m[bad]
    cv2.imwrite(q, p, [cv2.IMWRITE_PNG_COMPRESSION, 1])
print(c, 'pixels cleaned')
