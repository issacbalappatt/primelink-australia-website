"""Modelling and material helpers for the packaged HVAC unit.

Parts are modelled in a y-up frame in metres (x right, y up, z towards the viewer).
Vertices are converted to Blender's z-up frame when an object is built.
"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import math
import random
import bpy
import bmesh
import numpy as np
from functools import lru_cache
from mathutils import Matrix, Vector, Euler
from mathutils.geometry import tessellate_polygon

TAU = math.tau
H = math.pi / 2
rnd = random.Random(7)


def C(p):
    """y-up point to Blender."""
    return Vector((p[0], -p[2], p[1]))


T = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))


def M(pos=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1)):
    if isinstance(scale, (int, float)):
        scale = (scale,) * 3
    # three.js style XYZ euler: R = Rx * Ry * Rz
    r = Matrix.Rotation(rot[0], 4, 'X') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[2], 4, 'Z')
    s = Matrix.Diagonal((*scale, 1))
    return Matrix.Translation(pos) @ r @ s


AXIS = {'y': (0, 0, 0), 'x': (0, 0, -H), 'z': (H, 0, 0), '-y': (math.pi, 0, 0), '-x': (0, 0, H), '-z': (-H, 0, 0)}


# ------------------------------------------------------------------ primitives (return verts, faces)
@lru_cache(maxsize=4096)
def _rbox(w, h, d, r, seg):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        v.co = (v.co.x * w, v.co.y * h, v.co.z * d)
    r = min(r, w * 0.49, h * 0.49, d * 0.49)
    if r > 1e-6:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=r, offset_type='OFFSET', segments=seg, profile=0.5, affect='EDGES', clamp_overlap=True)
    bm.verts.index_update()
    v = [tuple(x.co) for x in bm.verts]
    f = [tuple(a.index for a in p.verts) for p in bm.faces]
    bm.free()
    return v, f


def lathe(profile, seg=48, arc=TAU):
    """Revolve [(r, y)] about y. Points with r = 0 collapse to one vertex."""
    v, f, rows = [], [], []
    closed = arc >= TAU - 1e-6
    n = seg if closed else seg + 1
    for r, y in profile:
        if r < 1e-7:
            rows.append([len(v)])
            v.append((0, y, 0))
        else:
            rows.append(list(range(len(v), len(v) + n)))
            for i in range(n):
                a = arc * i / seg
                v.append((r * math.sin(a), y, r * math.cos(a)))
    for a, b in zip(rows, rows[1:]):
        for i in range(seg):
            j = (i + 1) % n if closed else i + 1
            if len(a) == 1 and len(b) == 1:
                continue
            if len(a) == 1:
                f.append((a[0], b[j], b[i]))
            elif len(b) == 1:
                f.append((a[i], a[j], b[0]))
            else:
                f.append((a[i], a[j], b[j], b[i]))
    return v, f


def cylp(r, L, ch=None, seg=40):
    ch = min(r, L) * 0.08 if ch is None else ch
    ch = min(ch, r * 0.49, L * 0.49)
    if ch <= 0:
        prof = [(0, -L / 2), (r, -L / 2), (r, L / 2), (0, L / 2)]
    else:
        k = 0.3
        prof = [(0, -L / 2), (r - ch, -L / 2), (r - ch * k, -L / 2 + ch * k), (r, -L / 2 + ch), (r, L / 2 - ch), (r - ch * k, L / 2 - ch * k), (r - ch, L / 2), (0, L / 2)]
    return lathe(prof, seg)


def torus(R, r, arc=TAU, sR=40, sr=12):
    """Ring in the xy plane."""
    v, f = [], []
    closed = arc >= TAU - 1e-6
    n = sR if closed else sR + 1
    for i in range(n):
        a = arc * i / sR
        for j in range(sr):
            b = TAU * j / sr
            v.append(((R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a), r * math.sin(b)))
    for i in range(sR):
        i2 = (i + 1) % n if closed else i + 1
        for j in range(sr):
            j2 = (j + 1) % sr
            f.append((i * sr + j, i2 * sr + j, i2 * sr + j2, i * sr + j2))
    return v, f


def fillet(points, bend, res=8):
    """Polyline with rounded corners."""
    P = [Vector(p) for p in points]
    out = [P[0]]
    for a, b, c in zip(P, P[1:], P[2:]):
        u, w = (a - b), (c - b)
        lu, lw = u.length, w.length
        u.normalize()
        w.normalize()
        ang = u.angle(w)
        if ang > math.pi - 0.03:
            out.append(b)
            continue
        t = min(bend / math.tan(ang / 2), lu * 0.49, lw * 0.49)
        rr = t * math.tan(ang / 2)
        p0, p1 = b + u * t, b + w * t
        centre = b + (u + w).normalized() * (rr / math.sin(ang / 2))
        v0, v1 = p0 - centre, p1 - centre
        sweep = v0.angle(v1)
        ax = v0.cross(v1).normalized()
        for k in range(res + 1):
            out.append(centre + Matrix.Rotation(sweep * k / res, 3, ax) @ v0)
    out.append(P[-1])
    return out


def smooth_path(points, n=60):
    """Catmull-Rom curve through the points, for cables."""
    P = [Vector(p) for p in points]
    P = [P[0] * 2 - P[1]] + P + [P[-1] * 2 - P[-2]]
    out = []
    segs = len(P) - 3
    per = max(4, n // segs)
    for i in range(segs):
        p0, p1, p2, p3 = P[i:i + 4]
        for k in range(per):
            t = k / per
            out.append(0.5 * ((2 * p1) + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    out.append(P[-2])
    return out


def sweep(path, r, seg=16, cap=True, rfun=None):
    path = [Vector(p) for p in path]
    clean = [path[0]]
    for p in path[1:]:
        if (p - clean[-1]).length > 1e-6:
            clean.append(p)
    path = clean
    n = len(path)
    tang = []
    for i in range(n):
        a, b = path[max(0, i - 1)], path[min(n - 1, i + 1)]
        tang.append((b - a).normalized())
    ref = Vector((0, 0, 1)) if abs(tang[0].z) < 0.9 else Vector((1, 0, 0))
    u = tang[0].cross(ref).normalized()
    v, f = [], []
    for i in range(n):
        if i:
            q = tang[i - 1].rotation_difference(tang[i])
            u = (q @ u).normalized()
        w = tang[i].cross(u)
        rr = r if rfun is None else rfun(i / (n - 1))
        for j in range(seg):
            a = TAU * j / seg
            v.append(tuple(path[i] + (u * math.cos(a) + w * math.sin(a)) * rr))
    for i in range(n - 1):
        for j in range(seg):
            j2 = (j + 1) % seg
            f.append((i * seg + j, i * seg + j2, (i + 1) * seg + j2, (i + 1) * seg + j))
    if cap:
        f.append(tuple(reversed(range(seg))))
        f.append(tuple(range((n - 1) * seg, n * seg)))
    return v, f


def circle(r, n=48, cx=0, cy=0, start=0):
    return [(cx + r * math.cos(start + TAU * i / n), cy + r * math.sin(start + TAU * i / n)) for i in range(n)]


def rect(w, h, r=0, n=6, cx=0, cy=0):
    if r <= 0:
        return [(cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2), (cx - w / 2, cy + h / 2)]
    out = []
    for sx, sy, a0 in ((1, -1, -H), (1, 1, 0), (-1, 1, H), (-1, -1, math.pi)):
        ox, oy = cx + sx * (w / 2 - r), cy + sy * (h / 2 - r)
        for k in range(n + 1):
            a = a0 + H * k / n
            out.append((ox + r * math.cos(a), oy + r * math.sin(a)))
    return out


def extrude(outer, depth, holes=()):
    """2D outline in xy, extruded along z from -depth/2 to depth/2."""
    loops = [list(outer)] + [list(h) for h in holes]
    flat = [p for l in loops for p in l]
    tris = tessellate_polygon([[Vector((x, y, 0)) for x, y in l] for l in loops])
    n = len(flat)
    v = [(x, y, depth / 2) for x, y in flat] + [(x, y, -depth / 2) for x, y in flat]

    def area(t):
        (x0, y0), (x1, y1), (x2, y2) = (flat[i] for i in t)
        return (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)

    f = []
    for t in tris:
        t = t if area(t) > 0 else tuple(reversed(t))
        f.append(tuple(t))
        f.append(tuple(i + n for i in reversed(t)))
    base = 0
    for k, l in enumerate(loops):
        m = len(l)
        a = sum(l[i][0] * l[(i + 1) % m][1] - l[(i + 1) % m][0] * l[i][1] for i in range(m))
        ccw = a > 0
        for i in range(m):
            p, q = base + i, base + (i + 1) % m
            out_dir = (ccw and k == 0) or (not ccw and k > 0)
            f.append((p + n, q + n, q, p) if out_dir else (q + n, p + n, p, q))
        base += m
    return v, f


def surface(nu, nv, fn, thick=0.0):
    """Parametric sheet, optionally with thickness (offset along vertex normals)."""
    P = [[Vector(fn(i / nu, j / nv)) for j in range(nv + 1)] for i in range(nu + 1)]
    w = nv + 1
    v = [tuple(P[i][j]) for i in range(nu + 1) for j in range(nv + 1)]
    f = [(i * w + j, (i + 1) * w + j, (i + 1) * w + j + 1, i * w + j + 1) for i in range(nu) for j in range(nv)]
    if not thick:
        return v, f
    N = []
    for i in range(nu + 1):
        for j in range(nv + 1):
            du = P[min(nu, i + 1)][j] - P[max(0, i - 1)][j]
            dv = P[i][min(nv, j + 1)] - P[i][max(0, j - 1)]
            nn = du.cross(dv)
            N.append(nn.normalized() if nn.length > 1e-12 else Vector((0, 0, 1)))
    n = len(v)
    v2 = [tuple(Vector(p) - q * thick) for p, q in zip(v, N)]
    f2 = [tuple(x + n for x in reversed(q)) for q in f]
    side = []
    for i in range(nu):
        side.append((i * w, i * w + n, (i + 1) * w + n, (i + 1) * w))
        side.append(((i + 1) * w + nv, (i + 1) * w + nv + n, i * w + nv + n, i * w + nv))
    for j in range(nv):
        side.append((j + 1, j + 1 + n, j + n, j))
        side.append((nu * w + j, nu * w + j + n, nu * w + j + 1 + n, nu * w + j + 1))
    return v + v2, f + f2 + side


# ------------------------------------------------------------------ builder
class B:
    """Collects geometry by material and builds one object."""

    def __init__(self, name):
        self.name = name
        self.v, self.f, self.mi, self.mats = [], [], [], []
        self.labels = []

    def add(self, mat, geo, m=None):
        v, f = geo
        if mat not in self.mats:
            self.mats.append(mat)
        k = self.mats.index(mat)
        o = len(self.v)
        if m is None:
            self.v.extend(tuple(p) for p in v)
        else:
            self.v.extend(tuple(m @ Vector(p)) for p in v)
        flip = m is not None and m.determinant() < 0
        for q in f:
            q = tuple(i + o for i in q)
            self.f.append(tuple(reversed(q)) if flip else q)
            self.mi.append(k)
        return self

    def box(self, mat, w, h, d, pos=(0, 0, 0), rot=(0, 0, 0), r=0.004, seg=3):
        return self.add(mat, _rbox(round(w, 6), round(h, 6), round(d, 6), r, seg), M(pos, rot))

    def cyl(self, mat, r, L, pos=(0, 0, 0), axis='y', ch=None, seg=40):
        return self.add(mat, cylp(r, L, ch, seg), M(pos, AXIS[axis]))

    def rev(self, mat, prof, pos=(0, 0, 0), axis='y', seg=56, rot=None):
        return self.add(mat, lathe(prof, seg), M(pos, rot if rot is not None else AXIS[axis]))

    def ring(self, mat, R, r, pos=(0, 0, 0), rot=(0, 0, 0), arc=TAU, sR=48, sr=12):
        return self.add(mat, torus(R, r, arc, sR, sr), M(pos, rot))

    def pipe(self, mat, pts, r, bend=0.05, seg=20, res=9):
        return self.add(mat, sweep(fillet(pts, bend, res), r, seg))

    def cable(self, mat, pts, r, seg=14, n=60):
        return self.add(mat, sweep(smooth_path(pts, n), r, seg))

    def plate(self, mat, outer, t, pos=(0, 0, 0), rot=(0, 0, 0), holes=()):
        return self.add(mat, extrude(outer, t, holes), M(pos, rot))

    def surf(self, mat, nu, nv, fn, thick=0.0, m=None):
        return self.add(mat, surface(nu, nv, fn, thick), m)

    # ---- fasteners
    def hexhead(self, mat, af, h, pos, axis='y', turn=None):
        R = af / math.sqrt(3)
        turn = rnd.uniform(0, TAU) if turn is None else turn
        prof = [(0, 0), (R, 0), (R, h * 0.84), (R * 0.9, h), (R * 0.45, h), (R * 0.42, h * 0.95), (0, h * 0.95)]
        return self.add(mat, lathe(prof, 6), M(pos, AXIS[axis]) @ Matrix.Rotation(turn, 4, 'Y'))

    def bolt(self, pos, axis='y', d=0.008, mat='steel', washer=True):
        """Hex bolt, axis points out of the surface. d is the thread size."""
        m = M(pos, AXIS[axis])
        t = 0
        if washer:
            t = d * 0.2
            self.add(mat, lathe([(0, 0), (d * 1.08, 0), (d * 1.12, t * 0.3), (d * 1.12, t * 0.8), (d * 1.06, t), (0, t)], 28), m)
        R = d * 1.6 / math.sqrt(3)
        hh = d * 0.68
        prof = [(0, 0), (R * 0.97, 0), (R, hh * 0.05), (R, hh * 0.82), (R * 0.9, hh), (R * 0.5, hh), (R * 0.47, hh * 0.94), (0, hh * 0.94)]
        self.add(mat, lathe(prof, 6), m @ Matrix.Translation((0, t, 0)) @ Matrix.Rotation(rnd.uniform(0, TAU), 4, 'Y'))
        return self

    def nut(self, pos, axis='y', d=0.01, mat='steel', stud=0.006):
        m = M(pos, AXIS[axis])
        R = d * 1.6 / math.sqrt(3)
        hh = d * 0.85
        self.add(mat, lathe([(0, 0), (d * 1.1, 0), (d * 1.1, d * 0.18), (0, d * 0.18)], 28), m)
        self.add(mat, lathe([(0, 0), (R * 0.95, 0), (R, hh * 0.08), (R, hh * 0.9), (R * 0.93, hh), (0, hh)], 6), m @ Matrix.Translation((0, d * 0.18, 0)) @ Matrix.Rotation(rnd.uniform(0, TAU), 4, 'Y'))
        self.add(mat, cylp(d / 2, hh + stud, d * 0.08, 20), m @ Matrix.Translation((0, d * 0.18 + (hh + stud) / 2, 0)))
        return self

    def cap(self, pos, axis='y', d=0.008, mat='steel'):
        """Socket head cap screw, the fastener used on flameproof covers."""
        m = M(pos, AXIS[axis])
        R, hh, s = d * 0.78, d * 0.95, d * 0.46
        self.add(mat, lathe([(s, hh * 0.45), (s, hh), (R * 0.93, hh), (R, hh * 0.92), (R, 0), (0, 0)][::-1], 28), m)
        self.add('dark', lathe([(0, hh * 0.45), (s, hh * 0.45)][::-1], 6), m)
        return self

    def screw(self, pos, axis='z', d=0.005, mat='steel'):
        """Pan head screw."""
        m = M(pos, AXIS[axis])
        R = d * 0.95
        self.add(mat, lathe([(0, 0), (R, 0), (R * 0.98, d * 0.2), (R * 0.75, d * 0.45), (R * 0.4, d * 0.56), (0, d * 0.58)], 20), m)
        for a in (0, H):
            self.add('dark', _rbox(round(R * 0.95, 6), round(d * 0.1, 6), round(d * 0.16, 6), 0, 1), m @ Matrix.Translation((0, d * 0.55, 0)) @ Matrix.Rotation(a + 0.4, 4, 'Y'))
        return self

    def gland(self, pos, axis='-y', d=0.02, cable=None, mat='nickel'):
        """Cable gland for armoured cable. axis is the direction the cable leaves."""
        m = M(pos, AXIS[axis])
        self.add('black', cylp(d * 0.92, 0.003, 0.0006, 32), m @ Matrix.Translation((0, 0.0015, 0)))

        def hx(y, af, h):
            R = af / math.sqrt(3)
            self.add(mat, lathe([(0, 0), (R * 0.93, 0), (R, h * 0.1), (R, h * 0.9), (R * 0.93, h), (0, h)], 6), m @ Matrix.Translation((0, y, 0)) @ Matrix.Rotation(rnd.uniform(0, 1), 4, 'Y'))

        def cy(y, r, h):
            self.add(mat, cylp(r, h, r * 0.08, 32), m @ Matrix.Translation((0, y + h / 2, 0)))

        hx(0.003, d * 1.7, d * 0.42)
        cy(0.003 + d * 0.42, d * 0.72, d * 0.3)
        hx(0.003 + d * 0.72, d * 1.62, d * 0.55)
        cy(0.003 + d * 1.27, d * 0.74, d * 0.2)
        hx(0.003 + d * 1.47, d * 1.5, d * 0.42)
        self.add(mat, lathe([(d * 0.66, 0), (d * 0.6, d * 0.2), (d * 0.45, d * 0.26), (0, d * 0.26)], 32), m @ Matrix.Translation((0, 0.003 + d * 1.89, 0)))
        if cable:
            pts, r = cable
            start = m @ Vector((0, 0.003 + d * 1.9, 0))
            near = m @ Vector((0, 0.003 + d * 1.9 + r * 6, 0))
            self.cable('rubber', [start, near] + [Vector(p) for p in pts], r)
        return self

    def label(self, tex, w, h, pos, rot=(0, 0, 0), t=0.0008, rough=0.4, metal=0.0):
        self.labels.append((tex, w, h, M(pos, rot), t, rough, metal))
        return self

    def build(self, mats, coll=None, angle=34):
        me = bpy.data.meshes.new(self.name)
        v = np.array(self.v, dtype=np.float64).reshape(-1, 3)
        vb = np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)
        me.from_pydata(vb.tolist(), [], self.f)
        for m in self.mats:
            me.materials.append(mats[m])
        me.polygons.foreach_set('material_index', np.array(self.mi, dtype=np.int32))
        me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), dtype=bool))
        me.set_sharp_from_angle(angle=math.radians(angle))
        me.validate()
        me.update()
        ob = bpy.data.objects.new(self.name, me)
        (coll or bpy.context.scene.collection).objects.link(ob)
        for i, (tex, w, h, m, t, rough, metal) in enumerate(self.labels):
            lm = bpy.data.meshes.new(f'{self.name}-label{i}')
            pts = [(-w / 2, -h / 2, t), (w / 2, -h / 2, t), (w / 2, h / 2, t), (-w / 2, h / 2, t)]
            lm.from_pydata([tuple(C(m @ Vector(p))) for p in pts], [], [(0, 1, 2, 3)])
            uv = lm.uv_layers.new(name='uv')
            for l, c in zip(uv.data, ((0, 0), (1, 0), (1, 1), (0, 1))):
                l.uv = c
            lm.materials.append(label_material(tex, rough, metal))
            lo = bpy.data.objects.new(lm.name, lm)
            (coll or bpy.context.scene.collection).objects.link(lo)
            lo.parent = ob
        return ob


# ------------------------------------------------------------------ materials
class N:
    """Small node helper."""

    def __init__(self, mat):
        mat.use_nodes = True
        self.t = mat.node_tree
        self.t.nodes.clear()
        self.out = self.n('ShaderNodeOutputMaterial')

    def n(self, kind, **kw):
        node = self.t.nodes.new(kind)
        for k, v in kw.items():
            if k.startswith('in_'):
                node.inputs[k[3:].replace('_', ' ')].default_value = v
            else:
                setattr(node, k, v)
        return node

    def link(self, a, b):
        self.t.links.new(a, b)

    def noise(self, vec, scale, detail=2.0, rough=0.5, dims='3D'):
        n = self.n('ShaderNodeTexNoise')
        n.noise_dimensions = dims
        n.inputs['Scale'].default_value = scale
        n.inputs['Detail'].default_value = detail
        n.inputs['Roughness'].default_value = rough
        self.link(vec, n.inputs['Vector'])
        return n.outputs[0]

    def coords(self, scale=(1, 1, 1)):
        c = self.n('ShaderNodeTexCoord')
        if scale == (1, 1, 1):
            return c.outputs['Object']
        m = self.n('ShaderNodeMapping')
        m.inputs['Scale'].default_value = scale
        self.link(c.outputs['Object'], m.inputs['Vector'])
        return m.outputs['Vector']

    def ramp(self, fac, a, b, lo=0.3, hi=0.7):
        """Map fac from [lo, hi] to [a, b] (floats)."""
        m = self.n('ShaderNodeMapRange')
        m.inputs['From Min'].default_value = lo
        m.inputs['From Max'].default_value = hi
        m.inputs['To Min'].default_value = a
        m.inputs['To Max'].default_value = b
        self.link(fac, m.inputs['Value'])
        return m.outputs[0]

    def mixc(self, fac, a, b):
        m = self.n('ShaderNodeMix')
        m.data_type = 'RGBA'
        self.link(fac, m.inputs[0])
        m.inputs[6].default_value = (*a, 1)
        m.inputs[7].default_value = (*b, 1)
        return m.outputs[2]

    def bump(self, height, dist, normal=None, strength=1.0):
        b = self.n('ShaderNodeBump')
        b.inputs['Strength'].default_value = strength
        b.inputs['Distance'].default_value = dist
        self.link(height, b.inputs['Height'])
        if normal is not None:
            self.link(normal, b.inputs['Normal'])
        return b.outputs[0]

    def principled(self, **kw):
        p = self.n('ShaderNodeBsdfPrincipled')
        for k, v in kw.items():
            s = p.inputs[k.replace('_', ' ')]
            if hasattr(v, 'is_linked') or isinstance(v, bpy.types.NodeSocket):
                self.link(v, s)
            elif isinstance(v, tuple) and len(v) == 3:
                s.default_value = (*v, 1) if len(s.default_value) == 4 else v
            else:
                s.default_value = v
        self.link(p.outputs[0], self.out.inputs[0])
        return p


def mat(name):
    m = bpy.data.materials.new(name)
    return m, N(m)


def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


_label_cache = {}


def label_material(path, rough, metal):
    key = (path, rough, metal)
    if key in _label_cache:
        return _label_cache[key]
    m, n = mat('label')
    img = n.n('ShaderNodeTexImage')
    img.image = bpy.data.images.load(path, check_existing=True)
    img.interpolation = 'Cubic'
    uv = n.n('ShaderNodeUVMap')
    n.link(uv.outputs[0], img.inputs[0])
    n.principled(Base_Color=img.outputs[0], Roughness=rough, Metallic=metal, Coat_Weight=0.2, Coat_Roughness=0.2)
    _label_cache[key] = m
    return m


def materials():
    _label_cache.clear()
    out = {}

    def paint(name, col, rough, peel=0.00003, wave=0.0, coat=0.2, cast=0.0, vary=0.03):
        m, n = mat(name)
        c = n.coords()
        big = n.noise(c, 1.7, 3)
        nrm = None
        if wave:
            nrm = n.bump(n.noise(c, 1.9, 1), wave)
        if cast:
            nrm = n.bump(n.noise(c, 170, 4, 0.6), cast, nrm)
            nrm = n.bump(n.noise(c, 620, 3, 0.6), cast * 0.35, nrm)
        nrm = n.bump(n.noise(c, 430, 2), peel, nrm)
        a = tuple(x * (1 - vary) for x in col)
        b = tuple(min(1, x * (1 + vary)) for x in col)
        rn = n.noise(c, 14, 5, 0.6)
        n.principled(Base_Color=n.mixc(big, a, b), Roughness=n.ramp(rn, rough - 0.05, rough + 0.07), Normal=nrm, Coat_Weight=coat, Coat_Roughness=0.18)
        out[name] = m

    paint('panel', srgb('#cfd4d5'), 0.40, 0.00002, 0.0007, 0.25, vary=0.01)
    paint('skid', srgb('#2b343b'), 0.42, 0.00003, 0.0, 0.2)
    paint('slate', srgb('#46545f'), 0.40, 0.00002, 0.0, 0.3, cast=0.00022)
    paint('motor', srgb('#5d6d79'), 0.38, 0.00002, 0.0, 0.3, cast=0.00012)
    paint('gun', srgb('#6f7a82'), 0.40, 0.00002, 0.0, 0.25, cast=0.00015)
    paint('white', srgb('#eceeee'), 0.42, 0.00001)
    paint('yellow', srgb('#e6a800'), 0.42, 0.00001)
    paint('red', srgb('#b3221b'), 0.38, 0.00001)
    paint('orange', srgb('#d9531e'), 0.42, 0.00001)
    paint('blue', srgb('#23618f'), 0.36, 0.00001, 0, 0.3)
    paint('green', srgb('#2f7d46'), 0.4, 0.00001)
    paint('plastic', srgb('#d9dcdc'), 0.45, 0.00001, 0, 0.05)
    paint('greyplastic', srgb('#8d979d'), 0.5, 0.00001, 0, 0.05)

    def metal(name, col, rough, streak=None, spread=0.06, bump=0.0, dirt=0.0, dark=None):
        m, n = mat(name)
        c = n.coords()
        if streak:
            s = n.noise(n.coords(streak), 1, 3, 0.65)
        else:
            s = n.noise(c, 90, 4, 0.6)
        r = n.ramp(s, rough - spread, rough + spread)
        kw = {}
        if bump:
            kw['Normal'] = n.bump(s, bump)
        if dirt:
            d = n.noise(c, 9, 6, 0.62)
            base = n.mixc(n.ramp(d, 0, dirt, 0.42, 0.72), col, dark or tuple(x * 0.4 for x in col))
        else:
            base = n.mixc(s, tuple(x * 0.95 for x in col), tuple(min(1, x * 1.05) for x in col))
        n.principled(Base_Color=base, Metallic=1.0, Roughness=r, **kw)
        out[name] = m

    metal('steel', (0.56, 0.56, 0.565), 0.30, spread=0.07)
    metal('stainless', (0.52, 0.525, 0.53), 0.33, streak=(5, 5, 2600), spread=0.028, bump=0.0000012)
    metal('stainlessH', (0.52, 0.525, 0.53), 0.33, streak=(5, 2600, 2600), spread=0.028, bump=0.0000012)
    metal('machined', (0.60, 0.60, 0.61), 0.22, spread=0.05)
    metal('alu', (0.60, 0.61, 0.62), 0.36, streak=(1500, 1500, 6), spread=0.03, bump=0.000001)
    metal('fins', (0.86, 0.87, 0.88), 0.42, spread=0.05)
    metal('copper', (0.78, 0.315, 0.155), 0.25, spread=0.05, dirt=0.7, dark=(0.40, 0.14, 0.065))
    metal('brass', (0.76, 0.555, 0.25), 0.27, spread=0.06, dirt=0.35, dark=(0.45, 0.30, 0.12))
    metal('nickel', (0.66, 0.63, 0.57), 0.24, spread=0.05)
    metal('braze', (0.68, 0.56, 0.38), 0.34, spread=0.08)
    metal('element', (0.42, 0.40, 0.385), 0.36, spread=0.08, dirt=0.6, dark=(0.17, 0.145, 0.13))
    metal('dark', (0.03, 0.03, 0.032), 0.5)

    # hot-dip galvanised: crystal pattern
    m, n = mat('galv')
    c = n.coords()
    vor = n.n('ShaderNodeTexVoronoi')
    vor.inputs['Scale'].default_value = 75
    n.link(c, vor.inputs['Vector'])
    sep = n.n('ShaderNodeSeparateColor')
    n.link(vor.outputs['Color'], sep.inputs[0])
    n.principled(Base_Color=n.mixc(sep.outputs[0], (0.44, 0.455, 0.47), (0.60, 0.615, 0.63)), Metallic=1.0, Roughness=n.ramp(sep.outputs[1], 0.33, 0.47, 0, 1), Normal=n.bump(n.noise(c, 60, 3), 0.00006))
    out['galv'] = m

    # epoxy coated condenser fins
    paint('coated', srgb('#3a4147'), 0.38, 0.0)

    def soft(name, col, rough, scale, dist, **kw):
        m, n = mat(name)
        c = n.coords()
        n.principled(Base_Color=col, Roughness=rough, Normal=n.bump(n.noise(c, scale, 3, 0.6), dist), **kw)
        out[name] = m

    soft('black', (0.016, 0.017, 0.018), 0.46, 700, 0.00004)
    soft('rubber', (0.013, 0.013, 0.014), 0.58, 900, 0.00003)
    soft('gasket', (0.010, 0.010, 0.010), 0.8, 900, 0.00005)
    soft('media', (0.80, 0.80, 0.775), 1.0, 1300, 0.00025, Sheen_Weight=0.2)
    soft('foam', (0.018, 0.018, 0.019), 0.92, 500, 0.0002)

    m, n = mat('glass')
    n.principled(Base_Color=(0.96, 1.0, 0.98), Roughness=0.02, Transmission_Weight=1.0, IOR=1.47)
    out['glass'] = m
    m, n = mat('oil')
    n.principled(Base_Color=(0.62, 0.42, 0.10), Roughness=0.08, Coat_Weight=1.0)
    out['oil'] = m
    m, n = mat('indicator')
    n.principled(Base_Color=(0.03, 0.30, 0.08), Roughness=0.3, Coat_Weight=1.0)
    out['indicator'] = m
    for name, col, e in (('ledgreen', (0.05, 0.75, 0.22), 1.6), ('ledamber', (1.0, 0.42, 0.03), 0.0), ('ledred', (0.8, 0.03, 0.02), 0.0)):
        m, n = mat(name)
        n.principled(Base_Color=col, Roughness=0.18, Coat_Weight=1.0, Emission_Color=col, Emission_Strength=e)
        out[name] = m
    return out


def screen_material(path, strength=1.1):
    m, n = mat('screen')
    img = n.n('ShaderNodeTexImage')
    img.image = bpy.data.images.load(path, check_existing=True)
    uv = n.n('ShaderNodeUVMap')
    n.link(uv.outputs[0], img.inputs[0])
    n.principled(Base_Color=(0.01, 0.01, 0.01), Roughness=0.12, Coat_Weight=1.0, Emission_Color=img.outputs[0], Emission_Strength=strength)
    return m
