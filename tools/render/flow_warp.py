"""Builds the frames between the rendered key frames. usage: flow_warp.py N out_dir [start step] | flow_warp.py check"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import sys, os, time, ctypes
import numpy as np, cv2
F = _W + 'flow/'; SEQ = _W + 'final/seq/'
KEYS = [i for i in range(56) if i <= 16 or i % 2 == 0 or i == 55]
lib = ctypes.CDLL(os.path.join(_H, 'warp.so')); lib.warp.restype = ctypes.c_long
P8 = ctypes.POINTER(ctypes.c_uint8); PF = ctypes.POINTER(ctypes.c_float)
_k = {}
def key(i):
    if i not in _k:
        if len(_k) > 9: _k.pop(next(iter(_k)))
        z = np.load(F + f'key-{i:03d}.npz')
        im = cv2.cvtColor(cv2.imread(SEQ + f'{i:03d}.png'), cv2.COLOR_BGR2RGB)
        idx = np.ascontiguousarray(z['idx']); 
        _k[i] = dict(im=np.ascontiguousarray(im), idx=idx, clean=np.zeros_like(idx), pos=np.ascontiguousarray(z['pos']), P=z['P'], M=z['M'], names=list(z['names']))
    return _k[i]
def frame(p, t, skip=()):
    """p: moment 0..1, t: npz of the target"""
    ks = [k for k in KEYS if k not in skip]; x = p * 55
    lo = max([k for k in ks if k <= x + 1e-6]); hi = min([k for k in ks if k >= x - 1e-6]); d = max(1, hi - lo) if hi != lo else 1
    near = sorted(ks, key=lambda k: abs(k - x))[:4]
    wt = [max(0.0, 1 - abs(k - x) / (1.5 * d)) ** 2 for k in near]
    # keep a small weight on the others, to fill places that the nearest frames do not show
    wt = np.array([max(w, 1e-4) for w in wt], np.float32); K = [key(k) for k in near]
    Mt = np.linalg.inv(t['M']); no = len(Mt)
    A = np.zeros((len(K), no, 3, 4), np.float32); B = np.zeros_like(A)
    for a, k in enumerate(K):
        mv = k['M'] @ Mt; B[a] = mv[:, :3]; A[a] = (k['P'] @ mv)[:, [0, 1, 3]]
        # objects that move together between the two moments count as one, so a shadow at their joint is kept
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
    n = lib.warp(idx.ctypes.data_as(P8), pos.ctypes.data_as(PF), len(K), arr('im', P8), arr('idx', P8), arr('clean', P8), arr('pos', PF), wt.ctypes.data_as(PF), A.ctypes.data_as(PF), B.ctypes.data_as(PF), no, cyc, 0, None, None, None, ctypes.c_float(1), out.ctypes.data_as(PF))
    out = np.clip(out, 0, 255)
    res = np.zeros_like(out); lib.smooth_edges(out.ctypes.data_as(PF), res.ctypes.data_as(PF))
    return res, n
