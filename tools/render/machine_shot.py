"""One machine on its own. usage: machine_shot.py test|final name,name"""
from product import *
import machines
SLUG = {'conveyors': 'conveyor-parts', 'wear-parts': 'crusher-screen-earthmoving-parts', 'bearings': 'bearings-drives', 'hydraulics': 'hydraulics-pneumatics', 'pumps': 'pumps', 'valves': 'valves-flanges-gaskets', 'electrical': 'electrical-ex-equipment', 'instruments': 'process-instruments', 'data-centres': 'data-centre-equipment'}
CAM = {
 'pumps':        dict(cam=(-0.55, 0.42, 2.6), lens=70, fill=0.90, rot=(0, 0.0, 0)),
 'valves':       dict(cam=(0.55, 0.50, 2.6), lens=75, fill=0.86, rot=(0, -0.10, 0)),
 'bearings':     dict(cam=(0.75, 0.62, 2.6), lens=75, fill=0.84, rot=(0, 0.0, 0)),
 'conveyors':    dict(cam=(0.95, 0.78, 2.6), lens=70, fill=0.88, rot=(0, 0.0, 0)),
 'hydraulics':   dict(cam=(0.40, 0.75, 2.6), lens=75, fill=0.90, rot=(0, 0.0, 0)),
 'electrical':   dict(cam=(0.75, 0.38, 2.6), lens=75, fill=0.86, rot=(0, 0.0, 0)),
 'instruments':  dict(cam=(0.85, 0.42, 2.6), lens=75, fill=0.86, rot=(0, 0.0, 0)),
 'data-centres': dict(cam=(0.95, 0.26, 2.6), lens=60, fill=0.90, rot=(0, 0.0, 0)),
 'wear-parts':   dict(cam=(0.15, 0.70, 2.6), lens=75, fill=0.88, rot=(0, 0.0, 0)),
}


def quad(mat_, pos, w, h, parent, name, rot=None):
    """Flat picture that faces the viewer, for screens."""
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(C((pos[0] + a, pos[1] + b, pos[2]))) for a, b in ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2))], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new(name='uv')
    for l, c in zip(uv.data, ((0, 0), (1, 0), (1, 1), (0, 1))):
        l.uv = c
    me.materials.append(mat_)
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    o.parent = parent
    return o


def disc(mat_, pos, r, parent, name, n=64):
    me = bpy.data.meshes.new(name)
    v = [tuple(C((pos[0] + r * math.cos(TAU * i / n), pos[1] + r * math.sin(TAU * i / n), pos[2]))) for i in range(n)]
    me.from_pydata(v, [], [tuple(range(n))])
    uv = me.uv_layers.new(name='uv')
    for i, l in enumerate(uv.data):
        l.uv = (0.5 + 0.5 * math.cos(TAU * i / n), 0.5 + 0.5 * math.sin(TAU * i / n))
    me.materials.append(mat_)
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    o.parent = parent
    return o


def make(name, mats, door=1.9):
    """Build one machine with its screens and door. Returns the main object."""
    b = machines.ALL[name]()
    o = b.build(mats)
    o['pts'] = json.dumps(getattr(b, 'pts', []))
    o['look'] = json.dumps(getattr(b, 'look', []))
    if hasattr(b, 'dial'):
        disc(label_material(unit.TEX + 'lcd.png', 0.25, 0.0), (0, b.dial[0], b.dial[1]), 0.0305, o, name + '-dial')
    for i, p in enumerate(getattr(b, 'upsscreen', [])):
        quad(screen_material(unit.TEX + 'ups.png', 1.0), p, 0.096, 0.0533, o, f'{name}-screen{i}')
    if hasattr(b, 'door') and door is not None:
        d, hinge = b.door
        do = d.build(mats)
        do.parent = o
        do.matrix_local = T @ M(hinge, (0, -door, 0)) @ T.inverted()
        o['door'] = do.name
    return o


class It:
    def __init__(s, ob): s.ob = ob


def one(name, w, h, spp, out, thr):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    d = CAM[name]; mats = machines.more_materials(kit.materials()); o = make(name, mats); it = It(o)
    studio(); world(0.42)
    o.matrix_world = T @ M((0, 0.0012, 0), d['rot']) @ T.inverted()
    bpy.context.view_layer.update()
    cam = Cam(d['lens']); setup(w, h, spp); bpy.context.scene.cycles.adaptive_threshold = thr
    ps = cloud(it, 200000); lo = ps.min(0).tolist(); hi = ps.max(0).tolist()
    c = ((lo[0] + hi[0]) / 2, (lo[2] + hi[2]) / 2, -(lo[1] + hi[1]) / 2)
    n = Vector(d['cam']).normalized(); dist = 4.0; sx = sy = 0
    for _ in range(9):
        cam.look(tuple(Vector(c) + n * dist), c, (sx, sy)); bpy.context.view_layer.update()
        x0, x1, y0, y1 = bounds(None, it, cam); m = max((x1 - x0) / d['fill'], (y1 - y0) / (d['fill'] * 0.96)); dist *= m
        sx += ((x0 + x1) / 2 - 0.5); sy += ((y0 + y1) / 2 - 0.485) * h / w
    cam.look(tuple(Vector(c) + n * dist), c, (sx, sy)); bpy.context.view_layer.update()
    lights_product(max(hi[0] - lo[0], hi[2] - lo[2], 0.55) * 0.95)
    if 'part-' in out:
        pts = []
        for q in json.loads(o['look']):
            ob, q = (bpy.data.objects[o['door']], q[1:]) if q[0] == 'door' else (o, q)
            v = world_to_camera_view(bpy.context.scene, cam.o, ob.matrix_world @ C(q)); pts.append([round(v.x, 4), round(1 - v.y, 4)])
        fn = F + 'product-points.json'; D = json.load(open(fn)) if os.path.exists(fn) else {}
        D[SLUG[name]] = pts; json.dump(D, open(fn, 'w'), indent=1)
    shoot(out)


if __name__ == '__main__':
    mode, names = sys.argv[1], sys.argv[2].split(',')
    for n in (machines.ALL if names == ['all'] else names):
        if mode == 'test': one(n, 640, 480, 12, OUT + f'm_{n}.png', 0.06)
        elif not os.path.exists(F + f'part-{SLUG[n]}.png'): one(n, 1800, 1350, 24, F + f'part-{SLUG[n]}.png', 0.020)
