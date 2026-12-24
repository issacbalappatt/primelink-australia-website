"""Home page scene: one machine for every range, first as a group, then spread out.
usage: lineup.py test 0,0.5,1 | closed | open | crops | seq N | points"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import json
from machine_shot import *

def todo(p): return not os.path.exists(p)


LF = _W + 'final/lineup/'
os.makedirs(LF + 'seq', exist_ok=True)
# name: scale, place in the group (x, z, turn), place in the line-up (x, z, turn), moves between these moments
PLACES = {
    'hvac':         dict(s=0.86, home=(-0.42, -1.75, 0.36), away=(-1.42, -1.75, 0.34), t=(0.00, 0.86)),
    'data-centres': dict(s=1.04, home=(1.18, -1.35, -0.30), away=(1.18, -1.85, -0.34), t=(0.04, 0.90)),
    'conveyors':    dict(s=1.28, home=(-1.42, -0.12, 0.48), away=(-3.72, -1.20, 0.50), t=(0.00, 0.84)),
    'valves':       dict(s=1.90, home=(1.72, -0.20, -0.36), away=(2.52, -1.40, -0.40), t=(0.06, 0.90)),
    'pumps':        dict(s=1.18, home=(0.40, 0.28, -0.20), away=(0.06, 0.62, -0.20), t=(0.08, 0.92)),
    'bearings':     dict(s=1.55, home=(-0.72, 1.02, 0.34), away=(-1.86, 0.80, 0.40), t=(0.05, 0.90)),
    'wear-parts':   dict(s=1.30, home=(-1.62, 1.55, 0.28), away=(-3.40, 1.05, 0.34), t=(0.02, 0.88)),
    'hydraulics':   dict(s=1.12, home=(0.42, 1.72, -0.10), away=(1.72, 1.62, -0.14), t=(0.10, 0.96)),
    'electrical':   dict(s=1.65, home=(1.62, 0.95, -0.36), away=(3.10, 0.46, -0.40), t=(0.08, 0.94)),
    'instruments':  dict(s=2.55, home=(1.46, 1.98, -0.40), away=(4.20, 0.18, -0.46), t=(0.03, 0.90)),
}
CAM0 = dict(pos=(0.0, 4.60, 11.8), at=(0.05, 0.72, 0.1), lens=47, shift=(-0.185, 0.030))
CAM1 = dict(pos=(0.0, 5.20, 12.6), at=(0.10, 0.58, 0), lens=50, shift=(0.0150, 0.020))

class Group:
    def __init__(s, mats, only=None):
        s.ob = {}
        for n in PLACES:
            if only and n not in only:
                continue
            if n == 'hvac':
                unit.GUARD = 'slats'
                u = Unit(mats)
                u.pose(0)
                e = bpy.data.objects.new('hvac', None)
                bpy.context.scene.collection.objects.link(e)
                for o in [it.ob for it in u.items] + [u.skid, u.cover]:
                    o.parent = e
                s.unit = u
                s.ob[n] = e
            else:
                s.ob[n] = make(n, mats, door=None)

    def pose(s, p, spin=0.0):
        for n, o in s.ob.items():
            d = PLACES[n]
            k = ease((p - d['t'][0]) / (d['t'][1] - d['t'][0]))
            a, b = d['home'], d['away']
            x, z, r = (u + (v - u) * k for u, v in zip(a, b))
            o.matrix_world = T @ M((x, 0.0012, z), (0, r, 0), d['s']) @ T.inverted()
        bpy.context.view_layer.update()


def camera(cam, p):
    k = ease(p)
    mix = lambda a, b: tuple(x + (y - x) * k for x, y in zip(a, b))
    cam.look(mix(CAM0['pos'], CAM1['pos']), mix(CAM0['at'], CAM1['at']), mix(CAM0['shift'], CAM1['shift']), CAM0['lens'] + (CAM1['lens'] - CAM0['lens']) * k)
    bpy.context.view_layer.update()


def lights_group():
    area('key', (-5.6, 7.4, 7.6), (0.0, 0.8, 0), (5.6, 4.0), 900, (1.0, 0.975, 0.945))
    area('top', (0.0, 8.6, -0.4), (0.0, 0, 0), (12.0, 5.0), 640, (0.97, 0.985, 1.0))
    area('right', (9.6, 3.8, 4.0), (1.0, 0.9, 0), (1.3, 6.0), 330, (0.94, 0.97, 1.0))
    area('rimR', (8.6, 5.0, -5.2), (0.8, 1.0, 0), (4.4, 1.0), 380, (1, 1, 1))
    area('wall', (0, 12.0, -5.0), (0, 0.0, -11.0), (30, 5.0), 900, (0.97, 0.985, 1.0))


def scene_all():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = machines.more_materials(kit.materials())
    g = Group(mats)
    # the lights that draw edges light only the machines
    c = bpy.data.collections.new('unit')
    bpy.context.scene.collection.children.link(c)
    for o in list(bpy.data.objects):
        for k in list(o.users_collection):
            k.objects.unlink(o)
        c.objects.link(o)
    studio(); world(0.34); lights_group()
    return g, Cam()


def outline(g, cam):
    """Bounds of every machine and of the whole group in the frame."""
    out = {}
    for n, o in g.ob.items():
        xs, ys = [], []
        for q in o.children_recursive if o.type != 'MESH' else [o] + list(o.children_recursive):
            if q.type != 'MESH' or q.hide_render:
                continue
            nv = len(q.data.vertices)
            for i in range(0, nv, max(1, nv // 500)):
                w = world_to_camera_view(bpy.context.scene, cam.o, q.matrix_world @ q.data.vertices[i].co)
                xs.append(w.x); ys.append(1 - w.y)
        out[n] = [round(v, 4) for v in (min(xs), min(ys), max(xs), max(ys))]
    b = list(out.values())
    out['all'] = [min(v[0] for v in b), min(v[1] for v in b), max(v[2] for v in b), max(v[3] for v in b)]
    return out


if __name__ == '__main__':
    job = sys.argv[1]
    g, cam = scene_all()
    if job == 'bounds':
        for p in map(float, sys.argv[2].split(',')):
            g.pose(p); camera(cam, p); o = outline(g, cam); print(p, 'all', o['all'], 'centre', round((o['all'][0] + o['all'][2]) / 2, 4), round((o['all'][1] + o['all'][3]) / 2, 4), 'size', round(o['all'][2] - o['all'][0], 3), round(o['all'][3] - o['all'][1], 3)); print('   ', json.dumps(o))
    if job == 'test':
        setup(960, 540, 10); bpy.context.scene.cycles.adaptive_threshold = 0.08
        for p in map(float, sys.argv[2].split(',')):
            g.pose(p); camera(cam, p); print(p, json.dumps(outline(g, cam)))
            shoot(OUT + f'lineup-{p}.png')
    if job in ('closed', 'stills') and todo(LF + 'closed.png'):
        setup(2880, 1620, 48); bpy.context.scene.cycles.adaptive_threshold = 0.013
        g.pose(0); camera(cam, 0); shoot(LF + 'closed.png')
    if job in ('open', 'stills') and todo(LF + 'open.png'):
        setup(2880, 1620, 32); bpy.context.scene.cycles.adaptive_threshold = 0.019
        g.pose(1); camera(cam, 1); shoot(LF + 'open.png')
    if job == 'seq':
        n = int(sys.argv[2]); st = int(sys.argv[3]) if len(sys.argv) > 3 else 1
        setup(1600, 900, 16); bpy.context.scene.cycles.adaptive_threshold = 0.03
        for i in range(0, n + 1, st):
            q = LF + f'seq/{i:03d}.png'
            if todo(q):
                g.pose(i / n); camera(cam, i / n); shoot(q)
    if job == 'crops':
        C_ = json.load(open(os.path.join(_H, 'lineup-crops.json')))
        g.pose(1); camera(cam, 1)
        for k, c in C_.items():
            if todo(LF + f'crop-{k}.png'):
                W = int(1800 / (c[2] - c[0])); setup(W, int(W * 9 / 16), 22); bpy.context.scene.cycles.adaptive_threshold = 0.022
                shoot(LF + f'crop-{k}.png', c)
