"""Makes the film begin and end exactly like the sharp still pictures. usage: flow_ends.py N [frames of change]
The first frames take their colours from closed.png and the last frames from open.png, and change to the film in between."""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
from flow_passes import *
import cv2, shutil
import flow_warp
from flow_warp import key, _k, lib, P8, PF
n = int(sys.argv[1]); span = int(sys.argv[2]) if len(sys.argv) > 2 else 12
SRC = _W + f'flow/f{n}/'; D = _W + f'flow/f{n}e/'
shutil.copytree(SRC, D, dirs_exist_ok=True)
stills = {}
for name, k in (('closed', 0), ('open', 55)):
    im = cv2.imread(_W + f'final/{name}.png')
    stills[k] = cv2.resize(im, (1600, 900), interpolation=cv2.INTER_AREA)

def from_still(k, t):
    """Frame made from one still picture. The nearest key frames fill the places that the still does not show."""
    near = [k, 1, 2] if k == 0 else [k, 54, 52]
    K = [dict(key(q)) for q in near]
    K[0]['im'] = np.ascontiguousarray(cv2.cvtColor(stills[k], cv2.COLOR_BGR2RGB))
    keep = flow_warp.key; flow_warp.key = lambda q: K[near.index(q)] if q in near else keep(q)
    ks = flow_warp.KEYS; flow_warp.KEYS = near
    try:
        # moment of the still itself: it gets all the weight, the others almost none
        out, _ = frame_at(t, K)
    finally:
        flow_warp.key = keep; flow_warp.KEYS = ks
    return out

def frame_at(t, K):
    import ctypes
    wt = np.array([1.0] + [1e-4] * (len(K) - 1), np.float32)
    Mt = np.linalg.inv(t['M']); no = len(Mt)
    A = np.zeros((len(K), no, 3, 4), np.float32); B = np.zeros_like(A)
    for a, k in enumerate(K):
        mv = k['M'] @ Mt; B[a] = mv[:, :3]; A[a] = (k['P'] @ mv)[:, [0, 1, 3]]
        lab = np.zeros(256, np.uint8); reps = []
        for o in range(no):
            g = next((i for i, r in enumerate(reps) if np.abs(r - mv[o]).max() < 2e-4), None)
            if g is None: reps.append(mv[o]); g = len(reps) - 1
            lab[o + 1] = g + 1
        lib.clean_map(k['idx'].ctypes.data_as(P8), lab.ctypes.data_as(P8), k['pos'].ctypes.data_as(PF), k['clean'].ctypes.data_as(P8))
    cyc = K[0]['names'].index('cyc') + 1
    arr = lambda f, T: (T * len(K))(*[k[f].ctypes.data_as(T) for k in K])
    out = np.zeros((900, 1600, 3), np.float32)
    idx = np.ascontiguousarray(t['idx']); pos = np.ascontiguousarray(t['pos'])
    c = lib.warp(idx.ctypes.data_as(P8), pos.ctypes.data_as(PF), len(K), arr('im', P8), arr('idx', P8), arr('clean', P8), arr('pos', PF), wt.ctypes.data_as(PF), A.ctypes.data_as(PF), B.ctypes.data_as(PF), no, cyc, out.ctypes.data_as(PF))
    out = np.clip(out, 0, 255); res = np.zeros_like(out); lib.smooth_edges(out.ctypes.data_as(PF), res.ctypes.data_as(PF))
    return res, c

soft = lambda k: k * k * (3 - 2 * k)
bpy.ops.wm.read_factory_settings(use_empty=True)
mats = kit.materials(); u = Unit(mats); studio(); cam = Cam(); obs = meshes()
for i, o in enumerate(obs, 1): o.pass_index = i
pass_setup(W * 2, HH * 2)
for i in list(range(span)) + list(range(n - span + 1, n + 1)):
    t = time.time(); k = 0 if i < span else 55
    far = i if k == 0 else n - i
    w = 1 - soft(far / span)
    if far == 0:
        out = stills[k][:, :, ::-1].astype(np.float32)
    else:
        P, Ms = matrices(u, cam, i / n, obs); idx, pos = passes('ends')
        new = from_still(k, dict(idx=idx, pos=pos, P=P, M=Ms))
        old = cv2.imread(SRC + f'{i:03d}.png', -1)[:, :, ::-1].astype(np.float32) / 257
        out = new * w + old * (1 - w)
    cv2.imwrite(D + f'{i:03d}.png', np.rint(np.clip(out, 0, 255)[:, :, ::-1] * 257).astype(np.uint16), [cv2.IMWRITE_PNG_COMPRESSION, 1])
    print('frame', i, round(w, 2), round(time.time() - t, 1), 's', flush=True)
print('ALL-DONE', flush=True)
