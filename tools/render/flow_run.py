"""All frames of the opening at 60 per second, from the 37 rendered key frames. usage: flow_run.py N"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
from flow_passes import *
import cv2
import flow_warp
n = int(sys.argv[1]); D = _W + f'flow/f{n}/'; os.makedirs(D, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
mats = kit.materials(); u = Unit(mats); studio(); cam = Cam(); obs = meshes()
for i, o in enumerate(obs, 1): o.pass_index = i
pass_setup(W * 2, HH * 2)
for i in range(n + 1):
    q = D + f'{i:03d}.png'
    if os.path.exists(q): continue
    t = time.time(); P, Ms = matrices(u, cam, i / n, obs); idx, pos = passes('run')
    out, holes = flow_warp.frame(i / n, dict(idx=idx, pos=pos, P=P, M=Ms))
    cv2.imwrite(D + 'tmp.png', np.rint(out[:, :, ::-1] * 257).astype(np.uint16), [cv2.IMWRITE_PNG_COMPRESSION, 1]); os.replace(D + 'tmp.png', q)
    print('frame', i, holes, round(time.time() - t, 1), 's', flush=True)
print('ALL-DONE', flush=True)
