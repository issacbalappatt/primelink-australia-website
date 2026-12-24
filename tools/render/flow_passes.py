"""Exact geometry for any moment of the opening: which object each pixel shows and where in space it is.
flow_warp.py then moves the colours of the rendered key frames to that moment.
usage: flow_passes.py keys | flow_passes.py frames N [start step]"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import sys, time, json
import numpy as np
import OpenEXR
from scene import *

OUTP = _W + 'flow/'
W, HH = 1600, 900
KEYS = [i for i in range(56) if i <= 16 or i % 2 == 0 or i == 55]


def meshes():
    return sorted([o for o in bpy.data.objects if o.type == 'MESH'], key=lambda o: o.name)


def pass_setup(w, h):
    s = bpy.context.scene
    setup(w, h, 1)
    cy = s.cycles
    cy.use_adaptive_sampling = False
    cy.use_denoising = False
    cy.max_bounces = 0
    cy.pixel_filter_type = 'BOX'
    cy.filter_width = 0.01
    vl = bpy.context.view_layer
    vl.use_pass_position = True
    vl.use_pass_object_index = True
    m = bpy.data.materials.new('flat')
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    e, o = nt.nodes.new('ShaderNodeEmission'), nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(e.outputs[0], o.inputs[0])
    vl.material_override = m
    im = s.render.image_settings
    im.media_type = 'MULTI_LAYER_IMAGE'
    im.file_format = 'OPEN_EXR_MULTILAYER'
    im.color_depth = '32'
    im.exr_codec = 'NONE'


def passes(tag):
    tmp = f'/dev/shm/flow-{tag}.exr'
    bpy.context.scene.render.filepath = tmp
    bpy.ops.render.render(write_still=True)
    f = OpenEXR.File(tmp, separate_channels=True)
    ch = {}
    for part in f.parts:
        for k, v in part.channels.items():
            ch[k] = v.pixels
    os.remove(tmp)
    pos = np.stack([ch[f'ViewLayer.Position.{a}'] for a in 'XYZ'], -1).astype(np.float32)
    idx = np.rint(ch['ViewLayer.Object Index.X']).astype(np.uint8)
    return idx, pos


def matrices(u, cam, p, obs):
    """Every object's place and the camera projection (world to pixels of a 1600 x 900 frame) at moment p."""
    u.pose(p, spin=p * 2.2)
    camera(cam, p)
    dg = bpy.context.evaluated_depsgraph_get()
    pr = np.array(cam.o.calc_matrix_camera(dg, x=W, y=HH, scale_x=1, scale_y=1))
    vw = np.linalg.inv(np.array(cam.o.matrix_world))
    ndc = np.array([[W / 2, 0, 0, W / 2], [0, -HH / 2, 0, HH / 2], [0, 0, 1, 0], [0, 0, 0, 1]])
    return ndc @ pr @ vw, np.stack([np.array(o.matrix_world) for o in obs])


if __name__ == '__main__':
    os.makedirs(OUTP, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = kit.materials()
    u = Unit(mats)
    studio()
    cam = Cam()
    obs = meshes()
    for i, o in enumerate(obs, 1):
        o.pass_index = i
    if sys.argv[1] == 'keys':
        pass_setup(W, HH)
        for i in KEYS:
            q = OUTP + f'key-{i:03d}.npz'
            if os.path.exists(q):
                continue
            t = time.time()
            P, Ms = matrices(u, cam, i / 55, obs)
            idx, pos = passes('key')
            np.savez(q, idx=idx, pos=pos, P=P, M=Ms, names=[o.name for o in obs])
            print('key', i, round(time.time() - t, 1), 's', flush=True)
    elif sys.argv[1] == 'probe':
        pass_setup(W * 2, HH * 2)
        for x in sys.argv[2].split(','):
            t = time.time()
            P, Ms = matrices(u, cam, float(x) / 55, obs)
            idx, pos = passes('probe')
            np.savez(OUTP + f'probe-{x}.npz', idx=idx, pos=pos, P=P, M=Ms)
            print('probe', x, round(time.time() - t, 1), 's', flush=True)
    else:
        n = int(sys.argv[2])
        a, st = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (0, 1)
        pass_setup(W * 2, HH * 2)
        for i in range(a, n + 1, st):
            q = OUTP + f'at-{n}-{i:03d}.npz'
            if os.path.exists(q):
                continue
            t = time.time()
            P, Ms = matrices(u, cam, i / n, obs)
            idx, pos = passes('at')
            np.savez(q, idx=idx, pos=pos, P=P, M=Ms)
            print('at', i, round(time.time() - t, 1), 's', flush=True)
