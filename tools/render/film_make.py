"""Film of a scene at 60 pictures a second, from a few rendered key pictures.
usage: film_make.py lineup keys | frames N | ends N [span]
keys:   renders the key pictures and stores which object each dot shows and where in space it is
frames: calculates every picture of the film: exact geometry, colours moved from the nearest key pictures
ends:   makes the first and the last pictures equal to closed.png and open.png"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import sys, os, json, time, ctypes
job, args = sys.argv[2], sys.argv[3:]
sys.argv = ['x', 'none']
import numpy as np, cv2
exec(open(os.path.join(_H, 'lineup.py')).read().split("if __name__ == '__main__':")[0])
import flow_passes
from flow_passes import passes, pass_setup
from flow_warp import lib, P8, PF
ROOT = _W + 'flow-lineup/'
STEPS = 18
W, HH = 1600, 900
g, cam = scene_all()
obs = sorted([o for o in bpy.data.objects if o.type == 'MESH'], key=lambda o: o.name)
assert len(obs) < 255
NAMES = [o.name for o in obs]
for i, o in enumerate(obs, 1): o.pass_index = i
for d in ('key', 'pics', 'final'): os.makedirs(ROOT + d, exist_ok=True)

def matrices(p):
    g.pose(p); camera(cam, p)
    dg = bpy.context.evaluated_depsgraph_get()
    pr = np.array(cam.o.calc_matrix_camera(dg, x=W, y=HH, scale_x=1, scale_y=1)); vw = np.linalg.inv(np.array(cam.o.matrix_world))
    ndc = np.array([[W / 2, 0, 0, W / 2], [0, -HH / 2, 0, HH / 2], [0, 0, 1, 0], [0, 0, 0, 1]])
    return ndc @ pr @ vw, np.stack([np.array(o.matrix_world) for o in obs])

# The shade on the floor near a machine moves with that machine. For each machine: one of its objects, and a plan with the
# distance to its footprint (everything lower than 0.25 m), in the position of the first picture.
GN, REACH, plans = 320, 1.3, []
g.pose(0)
def top(o):
    while o.parent: o = o.parent
    return o
for n, root in g.ob.items():
    mine = [o for o in obs if top(o) == top(root)]
    polys = []
    for o in mine:
        me = o.data; V = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); Mw = np.array(o.matrix_world); V = V @ Mw[:3, :3].T + Mw[:3, 3]
        polys += [V[list(f.vertices)][:, :2] for f in me.polygons if V[f.vertices[0], 2] < 0.25 and V[list(f.vertices)][:, 2].min() < 0.25]
    lo = np.min([q.min(0) for q in polys], 0) - REACH; hi = np.max([q.max(0) for q in polys], 0) + REACH; cell = (hi - lo).max() / (GN - 1)
    mask = np.zeros((GN, GN), np.uint8)
    for q in polys: cv2.fillPoly(mask, [np.rint((q - lo) / cell * 16).astype(np.int32)], 1, shift=4)
    far_ = cv2.distanceTransform(1 - mask, cv2.DIST_L2, 5).astype(np.float32) * cell
    G = np.array([[1 / cell, 0, 0, -lo[0] / cell], [0, 1 / cell, 0, -lo[1] / cell], [0, 0, 1, 0], [0, 0, 0, 1]])
    plans.append(dict(root=root, rep=obs.index(mine[0]) + 1, to=G @ np.array(root.matrix_world), dist=far_))
    print('plan', n, len(polys), 'faces,', round(mask.mean() * 100, 1), '% covered', flush=True)

_k = {}
def key(i, pic=None):
    q = (i, pic is not None)
    if q not in _k:
        if len(_k) > 9: _k.pop(next(iter(_k)))
        z = np.load(ROOT + f'key/{i:03d}.npz')
        im = pic if pic is not None else cv2.imread(ROOT + f'key/{i:03d}.png')
        idx = np.ascontiguousarray(z['idx'])
        _k[q] = dict(im=np.ascontiguousarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB)), idx=idx, clean=np.zeros_like(idx), pos=np.ascontiguousarray(z['pos']), P=z['P'], M=z['M'])
    return _k[q]

def warp(K, wt, t):
    Mt = np.linalg.inv(t['M']); no = len(Mt)
    A = np.zeros((len(K), no, 3, 4), np.float32); B = np.zeros_like(A)
    for a, k in enumerate(K):
        mv = k['M'] @ Mt; B[a] = mv[:, :3]; A[a] = (k['P'] @ mv)[:, [0, 1, 3]]
        # objects that move together between the two moments count as one, so a shadow at their joint is kept
        lab = np.zeros(256, np.uint8); reps = []
        for o in range(no):
            m = next((i for i, r in enumerate(reps) if np.abs(r - mv[o]).max() < 2e-4), None)
            if m is None: reps.append(mv[o]); m = len(reps) - 1
            lab[o + 1] = m + 1
        lib.clean_map(k['idx'].ctypes.data_as(P8), lab.ctypes.data_as(P8), k['pos'].ctypes.data_as(PF), k['clean'].ctypes.data_as(P8))
    arr = lambda f, T_: (T_ * len(K))(*[k[f].ctypes.data_as(T_) for k in K])
    out = np.zeros((900, 1600, 3), np.float32); idx = np.ascontiguousarray(t['idx']); pos = np.ascontiguousarray(t['pos']); wt = np.array(wt, np.float32)
    near = np.stack([(p['to'] @ t['inv'][i])[:2] for i, p in enumerate(plans)]).astype(np.float32); dist = np.stack([p['dist'] for p in plans]).astype(np.float32); rep = np.array([p['rep'] for p in plans], np.int32)
    n = lib.warp(idx.ctypes.data_as(P8), pos.ctypes.data_as(PF), len(K), arr('im', P8), arr('idx', P8), arr('clean', P8), arr('pos', PF), wt.ctypes.data_as(PF), A.ctypes.data_as(PF), B.ctypes.data_as(PF), no, NAMES.index('cyc') + 1, len(plans), rep.ctypes.data_as(ctypes.POINTER(ctypes.c_int)), near.ctypes.data_as(PF), dist.ctypes.data_as(PF), ctypes.c_float(REACH), out.ctypes.data_as(PF))
    out = np.clip(out, 0, 255); res = np.zeros_like(out); lib.smooth_edges(out.ctypes.data_as(PF), res.ctypes.data_as(PF))
    return res, n

def save(q, rgb):
    cv2.imwrite(q + '.tmp.png', np.rint(np.clip(rgb, 0, 255)[:, :, ::-1] * 257).astype(np.uint16), [cv2.IMWRITE_PNG_COMPRESSION, 1]); os.replace(q + '.tmp.png', q)

if job == 'keys':
    setup(W, HH, 14); bpy.context.scene.cycles.adaptive_threshold = 0.034
    for i in range(STEPS + 1):
        q = ROOT + f'key/{i:03d}.png'
        if not os.path.exists(q): g.pose(i / STEPS); camera(cam, i / STEPS); shoot(q)
    pass_setup(W, HH)
    for i in range(STEPS + 1):
        q = ROOT + f'key/{i:03d}.npz'
        if not os.path.exists(q):
            P, M_ = matrices(i / STEPS); idx, pos = passes('lk'); np.savez(q, idx=idx, pos=pos, P=P, M=M_); print('key data', i, flush=True)
if job == 'frames':
    n = int(args[0]); pass_setup(W * 2, HH * 2)
    for i in (map(int, args[1].split(',')) if len(args) > 1 else range(n + 1)):
        q = ROOT + f'pics/{i:03d}.png'
        if os.path.exists(q): continue
        t0 = time.time(); p = i / n; x = p * STEPS
        P, M_ = matrices(p); inv = [np.linalg.inv(np.array(q['root'].matrix_world)) for q in plans]; idx, pos = passes('lf')
        near = sorted(range(STEPS + 1), key=lambda k: abs(k - x))[:4]
        wt = [max(max(0.0, 1 - abs(k - x) / 1.5) ** 2, 1e-4) for k in near]
        out, holes = warp([key(k) for k in near], wt, dict(idx=idx, pos=pos, P=P, M=M_, inv=inv)); save(q, out)
        print('frame', i, holes, round(time.time() - t0, 1), 's', flush=True)
if job == 'ends':
    n = int(args[0]); span = int(args[1]) if len(args) > 1 else 14; pass_setup(W * 2, HH * 2)
    import shutil; shutil.copytree(ROOT + 'pics', ROOT + 'final', dirs_exist_ok=True)
    still = {k: cv2.resize(cv2.imread(LF + f'{name}.png'), (1600, 900), interpolation=cv2.INTER_AREA) for name, k in (('closed', 0), ('open', STEPS))}
    soft = lambda k: k * k * (3 - 2 * k)
    for i in list(range(span)) + list(range(n - span + 1, n + 1)):
        k = 0 if i < span else STEPS; far = i if k == 0 else n - i; w = 1 - soft(far / span)
        if far == 0: out = still[k][:, :, ::-1].astype(np.float32)
        else:
            P, M_ = matrices(i / n); inv = [np.linalg.inv(np.array(q['root'].matrix_world)) for q in plans]; idx, pos = passes('le')
            new, _ = warp([key(k, still[k]), key(1 if k == 0 else STEPS - 1), key(2 if k == 0 else STEPS - 2)], [1.0, 1e-4, 1e-4], dict(idx=idx, pos=pos, P=P, M=M_, inv=inv))
            old = cv2.imread(ROOT + f'pics/{i:03d}.png', -1)[:, :, ::-1].astype(np.float32) / 257
            out = new * w + old * (1 - w)
        save(ROOT + f'final/{i:03d}.png', out); print('end', i, round(w, 2), flush=True)
print('ALL-DONE', job, flush=True)
