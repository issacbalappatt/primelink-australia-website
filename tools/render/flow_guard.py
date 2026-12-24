"""True renders of the wire guard for the first part of the film. The wires are thinner than a pixel,
so colours moved from the key frames break them into dashes. usage: flow_guard.py N"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
from flow_passes import *
import cv2
import unit as U
n = int(sys.argv[1]); D = _W + f'flow/f{n}e/'; G = _W + f'flow/g{n}/'; os.makedirs(G, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
mats = kit.materials(); u = Unit(mats); studio(); world(); lights(); cam = Cam(); obs = meshes()
names = [o.name for o in obs]; cover = names.index('cover')
setup(1600, 900, 16); bpy.context.scene.cycles.adaptive_threshold = 0.03
Z = float(sys.argv[2])
# corners of the guard in the unit's own axes (x along, y up, z to the front)
box = np.array([[x, -z, y, 1] for x in (-1.48, 0.03) for y in (0.20, 1.83) for z in (Z - .02, Z + .03)])
for i in range(1, n):
    p = i / n; P, Ms = matrices(u, cam, p, obs)
    c = (P @ Ms[cover] @ box.T).T; c = c[:, :2] / c[:, 3:4]
    x0, y0 = np.floor(c.min(0) - 14).astype(int); x1, y1 = np.ceil(c.max(0) + 14).astype(int)
    x0, y0, x1, y1 = max(0, x0), max(0, y0), min(1600, x1), min(900, y1)
    if i == 1: print('first region', x0, y0, x1, y1, flush=True)
    if y1 < 20: print('the guard is out of the picture at', i, flush=True); break
    q = G + f'{i:03d}.png'
    if not os.path.exists(q):
        t = time.time(); shoot(q, (x0 / 1600, y0 / 900, x1 / 1600, y1 / 900))
        np.save(G + f'{i:03d}.npy', np.array([x0, y0, x1, y1]))
        print('guard', i, x1 - x0, y1 - y0, cv2.imread(q).shape, round(time.time() - t, 1), 's', flush=True)
print('ALL-DONE', flush=True)
