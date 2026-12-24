"""Scene, lights, cameras and render command line for the packaged unit."""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import bpy, json, math, sys, time, os
import kit, unit
from kit import *
from bpy_extras.object_utils import world_to_camera_view

OUT = _W + 'out/'
os.makedirs(OUT, exist_ok=True)


def smooth(x):
    x = max(0.0, min(1.0, x))
    return x * x * x * (x * (6 * x - 15) + 10)


def ease(x):
    """Gentler ends than smooth(), so parts never seem to stop between moves."""
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


class Item:
    def __init__(s, ob, home, away, t=(0.3, 1.0), hr=(0, 0, 0), ar=None, scale=1.0, key=None, arc=(0, 0, 0)):
        s.ob, s.home, s.away, s.t, s.hr, s.ar, s.scale, s.key, s.arc = ob, home, away, t, hr, ar if ar is not None else hr, scale, key, arc

    def matrix(s, p):
        k = ease((p - s.t[0]) / (s.t[1] - s.t[0]))
        lift = math.sin(math.pi * k)
        pos = [a + (b - a) * k + c * lift for a, b, c in zip(s.home, s.away, s.arc)]
        rot = [a + (b - a) * k for a, b in zip(s.hr, s.ar)]
        return M(pos, rot, s.scale)

    def place(s, p):
        s.ob.matrix_world = T @ s.matrix(p) @ T.inverted()


def screen_plane(mats, spec, parent, name):
    path, w, h, pos = spec
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(C((pos[0] + a, pos[1] + b, pos[2]))) for a, b in ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2))], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new(name='uv')
    for l, c in zip(uv.data, ((0, 0), (1, 0), (1, 1), (0, 1))):
        l.uv = c
    me.materials.append(screen_material(path))
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    o.parent = parent
    return o


def wrap_label(spec, parent, name):
    path, R, w, asp, c = spec
    h = w * asp
    ang = h / R
    n = 24
    v, f, uvs = [], [], []
    for i in range(n + 1):
        a = -ang / 2 + ang * i / n + 0.35
        y, z = R * math.sin(a), R * math.cos(a)
        for s in (-1, 1):
            v.append(tuple(C((c[0] + s * w / 2, c[1] + y, c[2] + z))))
            uvs.append(((s + 1) / 2, i / n))
    for i in range(n):
        f.append((i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2))
    me = bpy.data.meshes.new(name)
    me.from_pydata(v, [], f)
    uv = me.uv_layers.new(name='uv')
    for l in me.loops:
        uv.data[l.index].uv = uvs[l.vertex_index]
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    me.materials.append(label_material(path, 0.4, 0.0))
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    o.parent = parent
    return o


class Unit:
    def __init__(s, mats, families=None):
        s.items, s.fam = [], {}
        s.blades, s.wheels = [], []
        want = lambda k: families is None or k in families
        before = set(bpy.data.objects)
        q = H

        def add(key, it):
            it.key = key
            s.items.append(it)
            s.fam.setdefault(key, []).append(it)
            return it

        if want('dampers-airflow'):
            b, k, ys = unit.damper()
            o = b.build(mats)
            add('dampers-airflow', Item(o, (1.545, 1.03, 0), (3.74, 1.00, 0), (0.13, 0.80)))
            kb = k.build(mats)
            for i, y in enumerate(ys):
                bl = kb if i == 0 else bpy.data.objects.new(f'blade{i}', kb.data)
                if i:
                    bpy.context.scene.collection.objects.link(bl)
                bl.parent = o
                s.blades.append((bl, y, 1 if i % 2 == 0 else -1))
        if want('filters-air-quality'):
            o = unit.filters().build(mats)
            add('filters-air-quality', Item(o, (1.18, 0.99, 0), (3.06, 1.00, 0), (0.17, 0.83)))
        if want('coils-heat-exchangers'):
            o = unit.coil(1.0, 1.08, 4).build(mats)
            add('coils-heat-exchangers', Item(o, (1.00, 0.98, 0), (2.36, 1.00, 0), (0.21, 0.86), (0, -q, 0)))
            c = unit.coil(1.34, 1.45, 2, finmat='coated', headers=False, tray=False, name='condenser')
            o2 = c.build(mats)
            add('coils-heat-exchangers', Item(o2, (-0.74, 1.0, 0.50), (-2.46, 1.05, -0.55), (0.19, 0.86), (0, 0, 0), (0, 0.42, 0)))
        if want('heaters-electrical'):
            o = unit.heater().build(mats, angle=40)
            add('heaters-electrical', Item(o, (0.80, 0.98, -0.12), (1.66, 1.00, 0), (0.25, 0.89)))
        if want('fans-motors'):
            f, w = unit.supply_fan()
            o = f.build(mats)
            wo = w.build(mats)
            wo.parent = o
            s.wheels.append((wo, 'x'))
            add('fans-motors', Item(o, (0.62, 0.98, 0), (0.92, 2.56, 0.0), (0.20, 0.88)))
            f, w = unit.condenser_fan()
            o = f.build(mats)
            wo = w.build(mats)
            wo.parent = o
            s.wheels.append((wo, 'y'))
            add('fans-motors', Item(o, (-0.74, 1.862, 0), (-0.74, 2.74, 0.0), (0.15, 0.80)))
        if want('compressors'):
            o = unit.compressor().build(mats)
            add('compressors', Item(o, (-0.92, 0.42, -0.10), (-1.35, 0.268, 1.95), (0.27, 0.93), scale=1.0))
        if want('refrigeration-components'):
            ls = unit.line_set()
            o = ls.build(mats)
            wrap_label(ls.wrap, o, 'drier-label')
            add('refrigeration-components', Item(o, (-0.72, 0.98, 0.18), (0.62, 0.60, 2.05), (0.31, 0.96), scale=1.0))
            o = unit.receiver().build(mats)
            add('refrigeration-components', Item(o, (-0.80, 0.30, -0.40), (0.22, 0.165, 2.35), (0.34, 1.0)))
        if want('controls-instrumentation'):
            b, d, hinge = unit.controls()
            o = b.build(mats)
            do = d.build(mats)
            screen_plane(mats, d.screen, do, 'hmi')
            do.parent = o
            s.door = (do, hinge)
            add('controls-instrumentation', Item(o, (0.375, 1.16, 0.765), (-2.72, 1.30, 1.30), (0.16, 0.86), (0, 0, 0), (0, 0.36, 0)))
        if families is None:
            s.skid = unit.skid().build(mats)
            s.cover = unit.cover().build(mats)
        else:
            s.skid = s.cover = None
        c = bpy.data.collections.new('unit')
        bpy.context.scene.collection.children.link(c)
        for o in set(bpy.data.objects) - before:
            for k in list(o.users_collection):
                k.objects.unlink(o)
            c.objects.link(o)

    def pose(s, p, run=0.0, spin=0.0, door=None, blade=None):
        for it in s.items:
            it.place(p)
        if s.cover:
            k = ease(p / 0.36)
            s.cover.matrix_world = T @ M((0, 4.6 * k, 0)) @ T.inverted()
            s.cover.hide_render = k > 0.999
        open_ = smooth((p - 0.25) / 0.6) if blade is None else blade
        for bl, y, sg in s.blades:
            a = H + sg * (0.10 + 0.95 * open_) if True else 0
            bl.matrix_local = T @ M((0, y, 0), (0, 0, a)) @ T.inverted()
        for w, ax in s.wheels:
            r = (spin, 0, 0) if ax == 'x' else (0, spin, 0)
            w.matrix_local = T @ M((0, 0, 0), r) @ T.inverted()
        if hasattr(s, 'door'):
            do, h = s.door
            dk = ease((p - 0.58) / 0.42) if door is None else door
            do.matrix_local = T @ M(h, (0, -2.02 * dk, 0)) @ T.inverted()
        bpy.context.view_layer.update()


def area(name, pos, look, size, power, col=(1, 1, 1), spread=180, cam=False):
    l = bpy.data.lights.new(name, 'AREA')
    l.shape = 'RECTANGLE'
    l.size, l.size_y = size
    l.energy = power
    l.color = col
    l.spread = math.radians(spread)
    o = bpy.data.objects.new(name, l)
    bpy.context.scene.collection.objects.link(o)
    a, b = C(pos), C(look)
    o.location = a
    o.rotation_euler = (b - a).to_track_quat('-Z', 'Y').to_euler()
    o.visible_camera = cam
    if name.startswith('rim') or name == 'right':
        c = bpy.data.collections.get('unit')
        if c:
            o.light_linking.receiver_collection = c
    return o


def studio(tone=0.74, floor_rough=0.46):
    # floor sweeping up into the back wall
    R = 9.0
    zb = -7.0
    prof = [(26, 0), (12, 0), (6, 0), (2, 0), (-2, 0), (-6, 0), (zb, 0)] + [(zb - R * math.sin(a), R - R * math.cos(a)) for a in [H * k / 16 for k in range(1, 17)]] + [(zb - R, 24)]
    v, f = [], []
    for z, y in prof:
        for x in (-40, 40):
            v.append(tuple(C((x, y, z))))
    for i in range(len(prof) - 1):
        f.append((i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2))
    me = bpy.data.meshes.new('cyc')
    me.from_pydata(v, [], f)
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    m, n = kit.mat('cyc')
    c = n.coords()
    r = n.ramp(n.noise(c, 1.3, 5, 0.6), floor_rough - 0.05, floor_rough + 0.09)
    n.principled(Base_Color=(tone * 0.965, tone * 0.99, tone), Roughness=r, Specular_IOR_Level=0.35, Normal=n.bump(n.noise(c, 55, 3), 0.00012))
    me.materials.append(m)
    o = bpy.data.objects.new('cyc', me)
    bpy.context.scene.collection.objects.link(o)
    return o


def world(strength=0.42, col=(0.86, 0.92, 1.0)):
    w = bpy.data.worlds.new('w')
    bpy.context.scene.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes['Background'] if 'Background' in w.node_tree.nodes else w.node_tree.nodes.new('ShaderNodeBackground')
    bg.inputs[0].default_value = (*col, 1)
    bg.inputs[1].default_value = strength


def lights(k=1.0):
    area('key', (-4.6, 6.4, 6.2), (0.2, 0.9, 0), (4.6, 3.4), 560 * k, (1.0, 0.975, 0.945))
    area('top', (0.6, 7.6, -0.4), (0.6, 0, 0), (9.0, 4.0), 430 * k, (0.97, 0.985, 1.0))
    area('right', (8.6, 3.4, 3.0), (1.0, 0.9, 0), (1.1, 5.0), 230 * k, (0.94, 0.97, 1.0))
    area('rimL', (-7.4, 3.4, -4.6), (-0.4, 1.0, 0), (0.9, 5.0), 330 * k, (0.92, 0.96, 1.0))
    area('rimR', (6.6, 4.6, -5.2), (0.8, 1.0, 0), (3.6, 0.9), 260 * k, (1, 1, 1))
    area('wall', (0, 12.0, -5.0), (0, 0.0, -11.0), (30, 5.0), 1900 * k, (0.97, 0.985, 1.0))


def flag(pos, look, size):
    """Black card that only shows up in reflections, to draw dark edges on metal."""
    me = bpy.data.meshes.new('flag')
    w, h = size
    me.from_pydata([(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [], [(0, 1, 2, 3)])
    m, n = kit.mat('flag')
    n.principled(Base_Color=(0.004, 0.004, 0.005), Roughness=1.0, Specular_IOR_Level=0.0)
    me.materials.append(m)
    o = bpy.data.objects.new('flag', me)
    bpy.context.scene.collection.objects.link(o)
    a, b = C(pos), C(look)
    o.location = a
    o.rotation_euler = (b - a).to_track_quat('-Z', 'Y').to_euler()
    o.visible_camera = o.visible_diffuse = o.visible_shadow = False
    return o


class Cam:
    def __init__(s, lens=62):
        c = bpy.data.cameras.new('cam')
        c.lens = lens
        c.sensor_width = 36
        c.clip_end = 200
        s.d = c
        s.o = bpy.data.objects.new('cam', c)
        bpy.context.scene.collection.objects.link(s.o)
        bpy.context.scene.camera = s.o

    def look(s, pos, at, shift=(0, 0), lens=None, dof=None):
        a, b = C(pos), C(at)
        s.o.location = a
        s.o.rotation_euler = (b - a).to_track_quat('-Z', 'Y').to_euler()
        s.d.shift_x, s.d.shift_y = shift
        if lens:
            s.d.lens = lens
        s.d.dof.use_dof = bool(dof)
        if dof:
            s.d.dof.focus_distance = dof[0]
            s.d.dof.aperture_fstop = dof[1]


def setup(w, h, spp, look='AgX - Medium High Contrast', exposure=0.0, transparent=False):
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    cy = s.cycles
    cy.device = 'CPU'
    cy.samples = spp
    cy.use_adaptive_sampling = True
    cy.adaptive_threshold = 0.02
    cy.adaptive_min_samples = max(8, spp // 4)
    cy.use_denoising = True
    cy.denoiser = 'OPENIMAGEDENOISE'
    cy.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    cy.denoising_prefilter = 'ACCURATE'
    cy.max_bounces = 9
    cy.diffuse_bounces = 4
    cy.glossy_bounces = 6
    cy.transmission_bounces = 6
    cy.sample_clamp_indirect = 6
    cy.caustics_reflective = False
    cy.caustics_refractive = False
    cy.blur_glossy = 0.6
    s.render.use_persistent_data = True
    s.render.threads_mode = 'AUTO'
    s.render.resolution_x, s.render.resolution_y = w, h
    s.render.resolution_percentage = 100
    s.render.film_transparent = transparent
    s.render.image_settings.file_format = 'PNG'
    s.render.image_settings.color_mode = 'RGBA' if transparent else 'RGB'
    s.view_settings.view_transform = 'AgX'
    try:
        s.view_settings.look = look
    except Exception as e:
        print('look', e, [i for i in s.view_settings.bl_rna.properties['look'].enum_items.keys()])
    s.view_settings.exposure = exposure


def shoot(path, crop=None):
    s = bpy.context.scene
    r = s.render
    if crop:
        r.use_border = True
        r.use_crop_to_border = True
        r.border_min_x, r.border_max_x = crop[0], crop[2]
        r.border_min_y, r.border_max_y = 1 - crop[3], 1 - crop[1]
    else:
        r.use_border = False
    r.filepath = path
    t = time.time()
    bpy.ops.render.render(write_still=True)
    print('rendered', os.path.basename(path), round(time.time() - t, 1), 's', flush=True)


# closed and open camera positions; everything between is interpolated
CAM0 = dict(pos=(6.9, 2.85, 9.4), at=(0.14, 0.98, 0), lens=60, shift=(-0.185, 0.0))
CAM1 = dict(pos=(6.9, 5.2, 13.0), at=(0.44, 1.36, 0.62), lens=60, shift=(0.0, 0.0))


def camera(cam, p):
    k = ease(p)
    mix = lambda a, b: tuple(x + (y - x) * k for x, y in zip(a, b))
    cam.look(mix(CAM0['pos'], CAM1['pos']), mix(CAM0['at'], CAM1['at']), mix(CAM0['shift'], CAM1['shift']), CAM0['lens'] + (CAM1['lens'] - CAM0['lens']) * k)
    bpy.context.view_layer.update()


def boxes(u, cam):
    """2D bounds of every item in the frame, for layout."""
    sc = bpy.context.scene
    for it in u.items:
        pts = []
        for o in [it.ob] + list(it.ob.children):
            if o.type == 'MESH':
                n = len(o.data.vertices)
                for i in range(0, n, max(1, n // 400)):
                    q = world_to_camera_view(sc, cam.o, o.matrix_world @ o.data.vertices[i].co)
                    pts.append((q.x, 1 - q.y))
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        print(f"{it.key[:14]:15s}{it.ob.name:11s} x {min(xs):.3f}-{max(xs):.3f}  y {min(ys):.3f}-{max(ys):.3f}")
