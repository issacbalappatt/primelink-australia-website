"""Machines and parts for the ranges beyond HVAC. Same conventions as unit.py: metres, x right, y up, z to the viewer.
Every machine stands on y = 0. No maker's product is copied; plates and numbers are invented."""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
from kit import *
from kit import _rbox
import unit
from unit import lab, motor


def rot2(p, a):
    return (p[0] * math.cos(a) - p[1] * math.sin(a), p[0] * math.sin(a) + p[1] * math.cos(a))


def merge(b, other, m):
    """Add everything from another builder, moved by m."""
    o = len(b.v)
    b.v.extend(tuple(m @ Vector(p)) for p in other.v)
    for q, mi in zip(other.f, other.mi):
        name = other.mats[mi]
        if name not in b.mats:
            b.mats.append(name)
        b.f.append(tuple(i + o for i in q))
        b.mi.append(b.mats.index(name))
    for tex, w, h, lm, t, rough, metal in other.labels:
        b.labels.append((tex, w, h, m @ lm, t, rough, metal))


def ring_bolts(b, n, R, pos, axis='x', d=0.012, kind='nut', phase=0.0, mat='steel', stud=0.012):
    """n fasteners on a pitch circle R about an axis through pos."""
    for k in range(n):
        a = TAU * (k + phase) / n
        u, v = R * math.sin(a), R * math.cos(a)
        x, y, z = pos
        p = (x, y + u, z + v) if axis[-1] == 'x' else ((x + u, y, z + v) if axis[-1] == 'y' else (x + u, y + v, z))
        if kind == 'nut':
            b.nut(p, axis, d, mat, stud)
        elif kind == 'cap':
            b.cap(p, axis, d, mat)
        else:
            b.bolt(p, axis, d, mat)


def flange(b, mat, R, t, bore, pos, axis='x', holes=8, pcd=None, hole=0.018, face=0.0016, hub=None):
    """Raised-face pipe flange with open bolt holes. axis points out of the face."""
    pcd = pcd or (R + bore) / 2 * 1.08
    m = M(pos, AXIS[axis]) @ Matrix.Rotation(H, 4, 'X')
    hs = [circle(hole / 2, 20, pcd * math.cos(TAU * (k + 0.5) / holes), pcd * math.sin(TAU * (k + 0.5) / holes)) for k in range(holes)]
    c = 0.0015
    b.add(mat, extrude(circle(R, 96), t - 2 * c, [circle(bore, 64)] + hs), m)
    b.add(mat, extrude(circle(R - c, 96), t, [circle(bore, 64)] + hs), m)
    b.rev('machined', [(bore, t / 2), (pcd - hole * 0.95, t / 2), (pcd - hole * 0.95, t / 2 + face), (pcd - hole * 1.0, t / 2 + face + 0.0004), (bore + 0.001, t / 2 + face + 0.0004), (bore, t / 2 + face - 0.0006), (bore, t / 2 - 0.004)], pos, axis, 96)
    if hub:
        r1, r2, L = hub
        b.rev(mat, [(r1, -t / 2), (r1, -t / 2 - L * 0.25), (r2, -t / 2 - L), (r2 * 0.96, -t / 2 - L)], pos, axis, 72)


# ================================================================= process pump on a base with motor
def pump():
    b = B('pump')
    yc = 0.36                      # shaft height
    body = 'blue'
    # volute: a round section that grows towards the outlet
    x0 = -0.30

    def vol(u, v):
        th = TAU * (0.04 + 0.96 * u)
        r = 0.026 + 0.040 * u
        ph = TAU * v
        R = 0.118 + r * (1 + 0.92 * math.sin(ph))
        return (x0 + r * 1.12 * math.cos(ph), yc + R * math.sin(th), R * math.cos(th))
    b.surf(body, 120, 28, vol)
    # casing drum between the volute sides
    b.rev(body, [(0, -0.052), (0.120, -0.052), (0.150, -0.040), (0.166, -0.018), (0.166, 0.018), (0.150, 0.040), (0.120, 0.052), (0, 0.052)], (x0, yc, 0), 'x', 96)
    # outlet: leaves the volute upwards on the viewer's side
    zo = 0.118 + 0.066
    b.add(body, sweep([(x0, yc - 0.01, zo), (x0, yc + 0.06, zo), (x0, yc + 0.13, zo * 0.98), (x0, yc + 0.215, zo * 0.96)], 0.062, 40, True, lambda t: 0.066 - 0.013 * t))
    flange(b, body, 0.100, 0.020, 0.040, (x0, yc + 0.232, zo * 0.96), 'y', 8, 0.080, 0.016, hub=(0.060, 0.053, 0.03))
    # splitter rib and cast lifting lug
    b.box(body, 0.016, 0.10, 0.10, (x0, yc + 0.115, zo - 0.075), (0, 0, 0), 0.006, 3)
    b.ring(body, 0.020, 0.008, (x0 + 0.0, yc + 0.196, 0.02), (0, H, 0), TAU, 36, 14)
    # inlet with flange, towards the left
    b.rev(body, [(0.122, 0.0), (0.112, 0.022), (0.086, 0.040), (0.070, 0.055), (0.066, 0.085), (0.066, 0.120)], (x0 - 0.045, yc, 0), '-x', 72)
    flange(b, body, 0.112, 0.022, 0.050, (x0 - 0.172, yc, 0), '-x', 8, 0.091, 0.018)
    ring_bolts(b, 12, 0.137, (x0 - 0.051, yc, 0), '-x', 0.011, 'nut', 0.5)
    b.rev(body, [(0.100, 0), (0.154, 0), (0.156, 0.003), (0.156, 0.014), (0.153, 0.017), (0.100, 0.017)], (x0 - 0.040, yc, 0), '-x', 96)
    # gauge and drain plugs
    for p, ax in (((x0 - 0.13, yc + 0.066, 0), 'y'), ((x0, yc - 0.184, 0.0), '-y')):
        b.hexhead('steel', 0.020, 0.012, p, ax)
    # back cover, seal chamber and adapter
    b.rev(body, [(0.08, 0), (0.168, 0), (0.170, 0.003), (0.170, 0.018), (0.167, 0.021), (0.08, 0.021)], (x0 + 0.044, yc, 0), 'x', 96)
    ring_bolts(b, 12, 0.150, (x0 + 0.065, yc, 0), 'x', 0.012, 'nut', 0.0)
    b.rev(body, [(0.066, 0), (0.092, 0.0), (0.086, 0.022), (0.066, 0.030)], (x0 + 0.064, yc, 0), 'x', 72)
    # open lantern: four posts, so the seal and shaft can be seen
    for k in range(4):
        a = TAU * (k + 0.5) / 4
        b.box(body, 0.125, 0.020, 0.044, (x0 + 0.13, yc + 0.082 * math.sin(a), 0.082 * math.cos(a)), (-a + H, 0, 0), 0.005, 3)
    # mechanical seal gland and flush line
    b.rev('stainless', [(0.020, 0), (0.050, 0), (0.052, 0.002), (0.052, 0.014), (0.050, 0.016), (0.034, 0.016), (0.034, 0.028), (0.032, 0.030), (0.020, 0.030)], (x0 + 0.094, yc, 0), 'x', 64)
    ring_bolts(b, 4, 0.043, (x0 + 0.110, yc, 0), 'x', 0.007, 'nut', 0.0, stud=0.006)
    b.cyl('machined', 0.0195, 0.30, (x0 + 0.20, yc, 0), 'x', 0.001, 48)
    b.pipe('stainless', [(x0 - 0.02, yc + 0.158, 0.05), (x0 - 0.02, yc + 0.19, 0.05), (x0 + 0.104, yc + 0.19, 0.05), (x0 + 0.104, yc + 0.045, 0.012)], 0.0048, 0.018, 14)
    for p, ax in (((x0 - 0.02, yc + 0.158, 0.05), 'y'), ((x0 + 0.104, yc + 0.060, 0.016), 'y')):
        b.hexhead('stainless', 0.016, 0.016, p, ax)
    # bearing frame
    x1 = x0 + 0.19
    b.rev(body, [(0.045, 0), (0.108, 0), (0.110, 0.003), (0.110, 0.016), (0.104, 0.021), (0.084, 0.030), (0.076, 0.045), (0.076, 0.200), (0.082, 0.206), (0.092, 0.208), (0.094, 0.211), (0.094, 0.224), (0.091, 0.227), (0.045, 0.227)], (x1, yc, 0), 'x', 80)
    ring_bolts(b, 8, 0.096, (x1 + 0.019, yc, 0), 'x', 0.009, 'bolt', 0.25)
    for a in (0.55, 1.15, 2.0, 2.6, 3.7, 5.75):
        b.box(body, 0.158, 0.022, 0.007, (x1 + 0.124, yc + 0.084 * math.sin(a), 0.084 * math.cos(a)), (-a + H, 0, 0), 0.002, 2)
    b.rev('steel', [(0.022, 0), (0.078, 0), (0.080, 0.002), (0.080, 0.010), (0.077, 0.013), (0.040, 0.013), (0.038, 0.020), (0.022, 0.020)], (x1 + 0.226, yc, 0), 'x', 72)
    ring_bolts(b, 6, 0.066, (x1 + 0.239, yc, 0), 'x', 0.008, 'cap', 0.0)
    # oil level glass, breather, fill plug
    b.rev('brass', [(0, 0), (0.019, 0), (0.019, 0.006), (0.017, 0.009), (0.0135, 0.010), (0.0135, 0.007), (0, 0.007)], (x1 + 0.115, yc - 0.026, 0.070), 'z', 40)
    b.rev('oil', [(0, 0), (0.0134, 0), (0.0134, 0.0008), (0, 0.0012)], (x1 + 0.115, yc - 0.026, 0.077), 'z', 40)
    b.rev('black', [(0, 0), (0.013, 0), (0.013, 0.008), (0.019, 0.012), (0.019, 0.024), (0.015, 0.030), (0, 0.031)], (x1 + 0.12, yc + 0.074, 0), 'y', 36)
    # frame foot
    b.box(body, 0.040, 0.16, 0.10, (x1 + 0.19, yc - 0.14, 0), r=0.008)
    b.box(body, 0.075, 0.018, 0.20, (x1 + 0.19, yc - 0.236, 0), r=0.004)
    for s in (-1, 1):
        b.bolt((x1 + 0.19, yc - 0.227, s * 0.082), 'y', 0.012)
        b.box(body, 0.060, 0.170, 0.018, (x0 - 0.0, yc - 0.170, s * 0.085), (s * 0.12, 0, 0), 0.005)
        b.box(body, 0.085, 0.018, 0.075, (x0 - 0.0, yc - 0.236, s * 0.100), r=0.004)
        b.bolt((x0 - 0.0, yc - 0.227, s * 0.115), 'y', 0.014)
    # coupling under a yellow guard with slots
    x2 = x1 + 0.27
    W = 0.115
    for x in (-0.030, 0.030):
        b.cyl('gun', 0.048, 0.040, (x2 + 0.075 + x, yc, 0), 'x', 0.004, 56)
    b.cyl('orange', 0.044, 0.018, (x2 + 0.075, yc, 0), 'x', 0.002, 48)
    # guard: folded yellow sheet with slots on both sides, so that the coupling can be seen
    gx, gw, gr, gt = x2 + 0.079, W + 0.036, 0.080, 0.0022
    arc = [0.0, 0.012] + [math.pi * j / 24 for j in range(1, 24)] + [math.pi - 0.012, math.pi]
    def strip(x0_, x1_, angs):
        """Part of the round top between two places along the shaft."""
        out = [(gr * math.cos(a), gr * math.sin(a)) for a in angs] + [((gr - gt) * math.cos(a), (gr - gt) * math.sin(a)) for a in reversed(angs)]
        b.add('yellow', extrude([(-u, v) for u, v in out], x1_ - x0_), M(((x0_ + x1_) / 2, yc, 0), (0, H, 0)))
    for e in (-1, 1):
        c0 = gx + e * (gw / 2 - 0.011)
        strip(c0 - 0.011, c0 + 0.011, arc)
    strip(gx - 0.006, gx + 0.006, arc)
    strip(gx - gw / 2 + 0.001, gx + gw / 2 - 0.001, [1.04, 1.055] + [a for a in arc if 1.10 <= a <= math.pi - 1.10] + [math.pi - 1.055, math.pi - 1.04])
    for s in (-1, 1):
        b.box('yellow', gw, 0.060, gt, (gx, yc - 0.205, s * (gr - gt / 2)), r=0.0006, seg=1)
        for x in (-gw / 2 + 0.011, 0.0, gw / 2 - 0.011):
            b.box('yellow', 0.022 if x else 0.012, 0.178, gt, (gx + x, yc - 0.088, s * (gr - gt / 2)), r=0.0006, seg=1)
        b.box('yellow', gw, 0.026, gt, (gx, yc - 0.012, s * (gr - gt / 2)), r=0.0006, seg=1)
        b.box('yellow', W + 0.045, 0.030, 0.003, (x2 + 0.079, yc - 0.226, s * 0.079), r=0.0008, seg=1)
    # motor
    mx = x2 + 0.155 + 0.24
    mb = B('m')
    motor(mb, (0, 0, 0), 0.142, 0.34, True)
    merge(b, mb, M((mx, yc, 0), (0, math.pi, 0)))
    lab(b, 'motor', 0.104, (mx - 0.01, yc + 0.0, 0.1595), (0, 0, 0))
    b.box('motor', 0.115, 0.066, 0.012, (mx - 0.01, yc, 0.1525), r=0.003)
    # base: folded steel with a rolled edge, grout hole and holding bolts
    L = 1.42
    cx = 0.115
    b.box('skid', L, 0.012, 0.52, (cx, 0.107, 0), r=0.003)
    for s in (-1, 1):
        b.box('skid', L, 0.100, 0.012, (cx, 0.056, s * 0.254), r=0.003)
        b.box('skid', L, 0.010, 0.070, (cx, 0.005, s * 0.285), r=0.002)
        b.box('skid', 0.012, 0.100, 0.52, (cx + s * (L / 2 - 0.006), 0.056, 0), r=0.003)
        for x in (-0.60, 0.0, 0.60):
            b.nut((cx + x, 0.010, s * 0.298), 'y', 0.016, 'steel', 0.022)
            b.box('skid', 0.008, 0.088, 0.055, (cx + x + 0.05, 0.054, s * 0.279), r=0.002, seg=2)
    b.box('skid', 0.33, 0.020, 0.30, (mx, 0.123, 0), r=0.003)
    b.box('skid', 0.22, 0.008, 0.26, (x0, 0.117, 0), r=0.002)
    b.box('skid', 0.10, 0.008, 0.24, (x1 + 0.19, 0.117, 0), r=0.002)
    # motor feet sit on the pad
    b.box('skid', 0.30, 0.066, 0.05, (mx, 0.166, 0.115), r=0.003)
    b.box('skid', 0.30, 0.066, 0.05, (mx, 0.166, -0.115), r=0.003)
    b.nut((cx + L / 2 - 0.05, 0.113, 0.20), 'y', 0.010, 'brass', 0.014)
    lab(b, 'pump', 0.082, (x1 + 0.052, yc + 0.030, 0.0905), (-0.35, 0, 0))
    b.pts = [(x0, yc - 0.02, 0.20), (x0 + 0.110, yc + 0.02, 0.045), (x2 + 0.075, yc + 0.02, 0.085), (mx + 0.03, yc + 0.07, 0.150), (x1 + 0.150, yc + 0.03, 0.080)]
    b.look = [(x1 + 0.052, yc + 0.030, 0.092), (x0 + 0.050, yc + 0.250, 0.215), (x0 + 0.108, yc + 0.020, 0.045), (x2 + 0.075, yc + 0.020, 0.085), (mx - 0.010, yc + 0.070, 0.150)]
    return b


# ================================================================= gate valve with flange, gasket and studs
def valve():
    b = B('valve')
    body = 'gun'
    yc = 0.165
    Rf = 0.150
    # body: a barrel along x that meets an oval neck
    b.rev(body, [(0.090, -0.170), (0.096, -0.160), (0.098, -0.110), (0.112, -0.060), (0.120, 0.0), (0.112, 0.060), (0.098, 0.110), (0.096, 0.160), (0.090, 0.170)], (0, yc, 0), 'x', 96)

    def neck(u, v):
        a = TAU * v
        rx = 0.078 + 0.018 * (1 - u) ** 2
        rz = 0.112 - 0.004 * u
        return (rx * math.sin(a), yc + 0.02 + 0.165 * u, rz * math.cos(a))
    b.surf(body, 18, 72, neck)
    for s in (-1, 1):
        flange(b, body, Rf, 0.026, 0.076, (s * 0.188, yc, 0), 'x' if s > 0 else '-x', 8, 0.121, 0.022, hub=(0.108, 0.097, 0.03))
        b.rev('machined', [(0.076, 0.012), (0.076, -0.10)], (s * 0.188, yc, 0), 'x' if s > 0 else '-x', 72)
    # wedge that can be seen in the bore
    b.cyl('stainless', 0.0755, 0.030, (0, yc, 0), 'x', 0.002, 64)

    def oval(rx, rz, n=96):
        return [(rx * math.cos(TAU * i / n), rz * math.sin(TAU * i / n)) for i in range(n)]
    # bonnet joint: two oval flanges with a gasket and studs
    y1 = yc + 0.185
    lay = [(0.118, 0.150, 0.022, body, 0.0), (0.108, 0.140, 0.003, 'stainless', 0.0125), (0.118, 0.150, 0.022, body, 0.025)]
    for rx, rz, t, m_, dy in lay:
        b.add(m_, extrude(oval(rx, rz), t), M((0, y1 + dy, 0), (H, 0, 0)))
        if m_ == body:
            b.add(m_, extrude(oval(rx - 0.002, rz - 0.002), t + 0.003), M((0, y1 + dy, 0), (H, 0, 0)))
    for k in range(8):
        a = TAU * (k + 0.5) / 8
        p = (0.099 * math.cos(a), y1, 0.130 * math.sin(a))
        b.nut((p[0], y1 + 0.0375, p[2]), 'y', 0.014, 'steel', 0.014)
        b.nut((p[0], y1 - 0.0125, p[2]), '-y', 0.014, 'steel', 0.010)
    # bonnet dome, stuffing box, gland follower
    b.rev(body, [(0.090, 0), (0.086, 0.020), (0.066, 0.048), (0.048, 0.062), (0.040, 0.080), (0.040, 0.120), (0.044, 0.124), (0.044, 0.134), (0, 0.134)], (0, y1 + 0.035, 0), 'y', 72)
    y2 = y1 + 0.035 + 0.134
    b.box('steel', 0.034, 0.012, 0.120, (0, y2 + 0.016, 0), r=0.005)
    b.cyl('steel', 0.024, 0.026, (0, y2 + 0.010, 0), 'y', 0.002, 40)
    for s in (-1, 1):
        b.nut((0, y2 + 0.022, s * 0.047), 'y', 0.010, 'steel', 0.020)
        b.cyl('steel', 0.005, 0.10, (0, y2 - 0.02, s * 0.047), 'y', 0.0005, 20)
    # yoke arms and top
    for s in (-1, 1):
        b.pipe(body, [(s * 0.052, y1 + 0.075, 0), (s * 0.066, y2 + 0.01, 0), (s * 0.062, y2 + 0.12, 0), (s * 0.030, y2 + 0.165, 0)], 0.013, 0.05, 20)
        b.box(body, 0.020, 0.10, 0.030, (s * 0.063, y2 + 0.045, 0), (0, 0, -s * 0.02), 0.006, 3)
    b.rev(body, [(0.016, 0), (0.038, 0), (0.044, 0.006), (0.044, 0.030), (0.040, 0.036), (0.016, 0.036)], (0, y2 + 0.150, 0), 'y', 60)
    b.rev('brass', [(0.015, 0), (0.028, 0), (0.030, 0.003), (0.030, 0.022), (0.028, 0.025), (0.015, 0.025)], (0, y2 + 0.186, 0), 'y', 48)
    # rising stem with thread
    b.cyl('stainless', 0.0125, 0.22, (0, y2 + 0.06, 0), 'y', 0.001, 40)
    y3 = y2 + 0.150
    b.cyl('stainless', 0.0118, 0.245, (0, y3 + 0.11, 0), 'y', 0.003, 40)
    turns = 46
    b.add('stainless', sweep([(0.0118 * math.cos(TAU * i / 24), y3 + 0.002 + 0.215 * i / (turns * 24), 0.0118 * math.sin(TAU * i / 24)) for i in range(turns * 24)], 0.00165, 6))
    # handwheel
    yh = y2 + 0.215
    b.ring('skid', 0.150, 0.0125, (0, yh, 0), (H, 0, 0), TAU, 96, 18)
    b.rev('skid', [(0.014, -0.012), (0.034, -0.012), (0.036, -0.008), (0.036, 0.010), (0.032, 0.014), (0.014, 0.014)], (0, yh, 0), 'y', 48)
    for k in range(5):
        a = TAU * k / 5 + 0.3
        c, s_ = math.cos(a), math.sin(a)
        b.add('skid', sweep([(0.030 * c, yh, 0.030 * s_), (0.070 * c, yh + 0.010, 0.070 * s_), (0.115 * c, yh + 0.008, 0.115 * s_), (0.148 * c, yh, 0.148 * s_)], 0.0085, 14))
    b.nut((0, yh + 0.014, 0), 'y', 0.022, 'steel', 0.0)
    lab(b, 'valve', 0.075, (0, yc + 0.085, 0.1105), (0, 0, 0))
    # weld neck flange lying on the floor, gasket leaning on it, two studs
    fx, fz = 0.36, 0.17
    m = M((fx, 0.013, fz))
    b2 = B('x')
    flange(b, 'machined', 0.140, 0.024, 0.058, (fx, 0.0125, fz), 'y', 8, 0.112, 0.022)
    b.rev('machined', [(0.086, 0.012), (0.080, 0.020), (0.064, 0.055), (0.062, 0.075), (0.057, 0.080), (0.057, 0.012)], (fx, 0.012, fz), 'y', 80)
    # spiral wound gasket: outer ring, winding, inner ring
    g = M((fx + 0.17, 0.108, fz + 0.005), (0, 0, 0)) @ M((0, 0, 0), (0.0, -0.45, 0.0)) @ Matrix.Rotation(-0.30, 4, 'X')
    b.add('yellow', extrude(circle(0.108, 110), 0.0030, [circle(0.086, 96)]), g)
    for k in range(9):
        R = 0.0855 - 0.0021 * k
        b.add('stainless' if k % 2 == 0 else 'dark', torus(R, 0.0017, TAU, 110, 8), g)
    b.add('stainless', extrude(circle(0.0675, 96), 0.0030, [circle(0.058, 90)]), g)
    for x, z, a in ((0.12, 0.30, 0.30), (0.17, 0.345, 0.12)):
        L = 0.17
        d = Vector((math.cos(a), 0, -math.sin(a)))
        c0 = Vector((x, 0.0095, z))
        b.add('steel', sweep([c0 - d * L / 2, c0 + d * L / 2], 0.0078, 24))
        w = d.cross(Vector((0, 1, 0)))
        N_ = 78
        b.add('steel', sweep([c0 - d * L / 2 * 0.98 + d * (L * 0.98 * i / (N_ * 14)) + (w * math.cos(TAU * i / 14) + Vector((0, 1, 0)) * math.sin(TAU * i / 14)) * 0.0080 for i in range(N_ * 14)], 0.00085, 5))
        for e in (-0.32, 0.36):
            q = c0 + d * L * e
            R = 0.0145
            mm = Matrix.Translation(q) @ d.to_track_quat('Y', 'Z').to_matrix().to_4x4()
            b.add('steel', lathe([(0.008, -0.007), (R * 0.93, -0.007), (R, -0.006), (R, 0.006), (R * 0.93, 0.007), (0.008, 0.007)], 6), mm)
    b.pts = [(0.0, yc + 0.01, 0.105), (fx, 0.040, fz + 0.08), (fx + 0.170, 0.196, fz - 0.020), (0.145, 0.018, 0.325), None]
    b.look = [(0.0, yc + 0.085, 0.112), (0.205, yc - 0.085, 0.070), (0.060, yh, 0.140), (fx + 0.240, 0.150, fz + 0.030), (0.145, 0.018, 0.325)]
    return b


# ================================================================= bearing, housing and shaft
def roller_bearing(b, m, D=0.250, d=0.140, w=0.068):
    """Double-row spherical roller bearing. Axis along x of m."""
    R, r = D / 2, d / 2
    mx = m @ M((0, 0, 0), AXIS['x'])
    Rs = R * 0.905   # radius of the spherical raceway
    prof = [(Rs * math.cos(a), Rs * math.sin(a)) for a in [(-0.29 + 0.58 * k / 16) for k in range(17)]]
    h = w / 2
    prof = [(p, y * h / prof[-1][1] * 0.985) for p, y in prof]
    outer = [(R - 0.003, -h), (R, -h + 0.003), (R, -0.006), (R - 0.0035, -0.0035), (R - 0.0035, 0.0035), (R, 0.006), (R, h - 0.003), (R - 0.003, h), (prof[-1][0], h)] + prof[::-1] + [(prof[0][0], -h), (R - 0.003, -h)]
    b.add('machined', lathe(outer, 128), mx)
    inner = [(r, -h + 0.003), (r + 0.003, -h), (r + 0.017, -h), (r + 0.018, -h + 0.003), (r + 0.018, -h + 0.006), (r + 0.0135, -h + 0.009)]
    for k in range(9):
        t = k / 8
        inner.append((r + 0.0135 + 0.006 * t - 0.0035 * math.sin(math.pi * t), -h + 0.009 + (h - 0.012) * t))
    inner += [(r + 0.022, -0.002), (r + 0.022, 0.002)]
    inner += [(p, -y) for p, y in inner[:-2][::-1]]
    b.add('machined', lathe(inner + [(r, h - 0.003), (r, -h + 0.003)], 128), mx)
    n = 19
    pr = (Rs + r + 0.0135) / 2 - 0.001
    rl = 0.0128
    for row in (-1, 1):
        for k in range(n):
            a = TAU * (k + (0.5 if row > 0 else 0)) / n
            L = 0.026
            barrel = [(0, -L / 2), (rl * 0.80, -L / 2), (rl * 0.90, -L / 2 + 0.0015)] + [(rl * (1 - 0.10 * (2 * t / 8 - 1) ** 2), -L / 2 + 0.002 + (L - 0.004) * t / 8) for t in range(9)] + [(rl * 0.90, L / 2 - 0.0015), (rl * 0.80, L / 2), (0, L / 2)]
            q = mx @ Matrix.Rotation(a, 4, 'Y') @ Matrix.Translation((0, row * 0.0163, pr)) @ Matrix.Rotation(-row * 0.17, 4, 'X')
            b.add('machined', lathe(barrel, 28), q)
        # brass cage: side ring and bars between the rollers
        yy = row * 0.0312
        b.add('brass', lathe([(pr - 0.0118, yy - 0.0030), (pr - 0.0052, yy - 0.0030), (pr - 0.0048, yy), (pr - 0.0052, yy + 0.0014), (pr - 0.0118, yy + 0.0014), (pr - 0.0122, yy), (pr - 0.0118, yy - 0.0030)], 128), mx)
        for k in range(n):
            a = TAU * (k + 0.5 + (0.5 if row > 0 else 0)) / n
            b.add('brass', _rbox(0.0052, 0.030, 0.0130, 0.0012, 2), mx @ Matrix.Rotation(a, 4, 'Y') @ Matrix.Translation((0, row * 0.0163, pr)))


def bearings():
    b = B('bearings')
    yc = 0.170
    body = 'gun'
    # split housing: upper and lower half, base with slots
    def shell(u, v):
        a = math.pi * u
        return ((-0.075 + 0.15 * v), yc + 0.150 * math.sin(a), 0.150 * math.cos(a))
    prof = [(0.05, -0.080), (0.118, -0.080), (0.124, -0.076), (0.140, -0.070), (0.150, -0.060), (0.152, -0.050), (0.152, 0.050), (0.150, 0.060), (0.140, 0.070), (0.124, 0.076), (0.118, 0.080), (0.05, 0.080)]
    b.rev(body, prof, (0, yc, 0), 'x', 120)
    b.box(body, 0.150, 0.150, 0.262, (0, yc - 0.085, 0), r=0.014)
    b.box(body, 0.155, 0.040, 0.520, (0, 0.020, 0), r=0.009, seg=4)
    b.box(body, 0.172, 0.0035, 0.352, (0, yc, 0), r=0.001, seg=2)
    for s in (-1, 1):
        b.box(body, 0.125, 0.060, 0.050, (0, yc + 0.030, s * 0.150), r=0.012, seg=4)
        b.box(body, 0.125, 0.110, 0.050, (0, yc - 0.057, s * 0.150), r=0.012, seg=4)
        for x in (-0.036, 0.036):
            b.bolt((x, yc + 0.060, s * 0.153), 'y', 0.016)
        b.bolt((0, 0.040, s * 0.216), 'y', 0.022)
        for x in (-0.048, 0.048):
            b.box(body, 0.012, 0.085, 0.085, (x, 0.072, s * 0.168), (s * 0.0, 0, 0), 0.004, 2)
    for a in (0.9, H, math.pi - 0.9):
        b.box(body, 0.128, 0.026, 0.012, (0, yc + 0.156 * math.sin(a), 0.156 * math.cos(a)), (-a + H, 0, 0), 0.004, 3)
    b.ring('steel', 0.018, 0.0062, (0, yc + 0.186, 0), (0, H, 0), TAU, 40, 14)
    b.cyl('steel', 0.014, 0.020, (0, yc + 0.160, 0), 'y', 0.002, 32)
    # grease nipples and seals
    for x in (-0.050, 0.050):
        b.hexhead('brass', 0.012, 0.008, (x, yc + 0.1515, 0.0), 'y')
        b.rev('brass', [(0, 0), (0.0036, 0), (0.0036, 0.008), (0.0050, 0.011), (0.0036, 0.015), (0, 0.016)], (x, yc + 0.1595, 0.0), 'y', 20)
    for s in (-1, 1):
        ax = 'x' if s > 0 else '-x'
        b.rev('dark', [(0.052, 0), (0.092, 0), (0.093, 0.002), (0.090, 0.008), (0.052, 0.010)], (s * 0.080, yc, 0), ax, 72)
        b.rev('rubber', [(0.050, 0), (0.066, 0), (0.063, 0.010), (0.052, 0.014), (0.050, 0.014)], (s * 0.088, yc, 0), ax, 72)
    # shaft with key and a flexible coupling half
    b.cyl('machined', 0.050, 0.56, (0.05, yc, 0), 'x', 0.003, 80)
    b.cyl('machined', 0.042, 0.12, (-0.285, yc, 0), 'x', 0.002, 80)
    b.box('machined', 0.085, 0.012, 0.018, (-0.290, yc + 0.041, 0), r=0.007, seg=5)
    b.rev('slate', [(0.050, 0), (0.088, 0), (0.090, 0.003), (0.090, 0.060), (0.130, 0.066), (0.134, 0.070), (0.134, 0.094), (0.130, 0.098), (0.050, 0.098)], (0.225, yc, 0), 'x', 96)
    ring_bolts(b, 8, 0.112, (0.323, yc, 0), 'x', 0.012, 'cap', 0.0)
    b.rev('rubber', [(0.092, 0), (0.137, 0), (0.140, 0.004), (0.140, 0.020), (0.137, 0.024), (0.092, 0.024)], (0.292, yc, 0), 'x', 96)
    lab(b, 'bearing', 0.070, (0, yc - 0.078, 0.1318), (0, 0, 0))
    # loose bearing in front, turned to the viewer
    roller_bearing(b, M((-0.105, 0.125, 0.385), (0, 1.02, 0)) @ Matrix.Rotation(0.13, 4, 'Z'))
    b.pts = [(-0.105, 0.225, 0.42), (0.0, yc + 0.06, 0.150), (0.095, yc - 0.03, 0.085), (0.275, yc + 0.07, 0.060), None]
    b.look = [tuple(M((-0.105, 0.125, 0.385), (0, 1.02, 0)) @ Vector((-0.034, 0.112, 0.0))), (0.0, yc + 0.105, 0.120), (0.155, yc + 0.034, 0.036), (0.275, yc + 0.060, 0.068)]
    return b


# ================================================================= conveyor: trough rollers and belt
def roll(b, a, c, R=0.066, mat='slate'):
    """Conveyor roller between the points a and c (ends of its shaft)."""
    a, c = Vector(a), Vector(c)
    d = (c - a).normalized()
    m = Matrix.Translation((a + c) / 2) @ d.to_track_quat('Y', 'Z').to_matrix().to_4x4()
    L = (c - a).length - 0.052
    h = L / 2
    b.add(mat, lathe([(R - 0.007, -h + 0.006), (R - 0.003, -h), (R, -h + 0.003), (R, h - 0.003), (R - 0.003, h), (R - 0.007, h - 0.006)], 72), m)
    for s in (-1, 1):
        q = m @ Matrix.Translation((0, s * h, 0)) @ (Matrix.Identity(4) if s > 0 else Matrix.Rotation(math.pi, 4, 'X'))
        b.add('black', lathe([(0.012, 0.004), (0.022, 0.004), (0.026, 0.001), (0.032, -0.003), (0.044, -0.005), (R - 0.010, -0.005), (R - 0.006, -0.001), (R - 0.0045, 0.0005), (R - 0.0035, -0.004)][::-1], 72), q)
        b.add('steel', lathe([(0.0095, 0.002), (0.0145, 0.002), (0.0145, 0.006), (0.0095, 0.006)][::-1], 40), q)
        b.add('machined', cylp(0.0095, 0.040, 0.001, 28), q @ Matrix.Translation((0, 0.014, 0)))


def conveyor():
    b = B('conveyor')
    ang = math.radians(35)
    Lr = 0.42
    y0 = 0.330
    R = 0.066
    half = Lr / 2 + 0.012
    ex = half + Lr * math.cos(ang)
    ey = y0 + Lr * math.sin(ang)
    zs = (-0.34, 0.34)
    for z in zs:
        roll(b, (-Lr / 2, y0, z), (Lr / 2, y0, z), R)
        for s in (-1, 1):
            roll(b, (s * half, y0 - 0.0255, z), (s * ex, ey - 0.0315, z), R)
        # frame: angle across, brackets with slots, feet
        b.box('galv', 1.34, 0.008, 0.075, (0, 0.196, z), r=0.002, seg=2)
        b.box('galv', 1.34, 0.070, 0.008, (0, 0.165, z - 0.034), r=0.002, seg=2)
        for x, h1, tilt in ((-half + 0.004, 0.150, 0), (half - 0.004, 0.150, 0)):
            b.box('galv', 0.008, h1, 0.070, (x, 0.196 + h1 / 2, z), r=0.002, seg=2)
        for s in (-1, 1):
            hh = ey - 0.196 + 0.02
            b.box('galv', 0.008, hh, 0.070, (s * (ex + 0.004), 0.196 + hh / 2, z), (0, 0, 0), 0.002, 2)
            b.add('galv', extrude([(0, 0), (0.12, 0), (0, 0.22)], 0.006), M((s * (ex + 0.000), 0.200, z - 0.030)) @ Matrix.Diagonal((-s, 1, 1, 1)))
            b.nut((s * (ex + 0.008), ey - 0.0315, z), 'x' if s > 0 else '-x', 0.016, 'steel', 0.010)
            b.nut((s * 0.600, 0.200, z + 0.012), 'y', 0.016, 'steel', 0.012)
    # stringers on legs
    for s in (-1, 1):
        x = s * 0.600
        b.box('galv', 0.075, 0.008, 1.30, (x, 0.126, 0), r=0.002, seg=2)
        b.box('galv', 0.075, 0.008, 1.30, (x, 0.008, 0), r=0.002, seg=2)
        b.box('galv', 0.008, 0.118, 1.30, (x - s * 0.0335, 0.067, 0), r=0.002, seg=2)
        for z in (-0.45, 0.0, 0.45):
            b.bolt((x + s * 0.010, 0.012, z), 'y', 0.016)
    # belt: cut piece that follows the trough
    t = 0.014
    def line(u):
        """Point and normal on the belt's lower face, u from -1 to 1."""
        s = 1 if u >= 0 else -1
        a = abs(u) * 0.70
        flat = 0.185
        rad = 0.16
        arc = rad * ang
        yb = y0 + R + 0.001
        if a <= flat:
            return s * a, yb, 0.0
        if a <= flat + arc:
            q = (a - flat) / rad
            return s * (flat + rad * math.sin(q)), yb + rad * (1 - math.cos(q)), s * q
        k = a - flat - arc
        return s * (flat + rad * math.sin(ang) + k * math.cos(ang)), yb + rad * (1 - math.cos(ang)) + k * math.sin(ang), s * ang
    def belt(z0, z1, off, thick, mat, e=1.0):
        def top(i, j):
            x, y, q = line((2 * i - 1) * e)
            return (x - math.sin(q) * (off + thick), y + math.cos(q) * (off + thick), z1 + (z0 - z1) * j)
        b.surf(mat, 90, 3, top, thick)
    belt(-0.62, 0.50, 0.0, 0.0045, 'beltrubber')
    belt(-0.62, 0.52, 0.0045, 0.0050, 'greyplastic', 0.985)
    belt(-0.62, 0.50, 0.0095, 0.0055, 'beltrubber')
    lab(b, 'conveyor', 0.080, (0.36, 0.1655, zs[1] - 0.0375 + 0.0085), (0, 0, 0))
    b.pts = [(0.04, y0 - 0.045, zs[1] + 0.055), (-0.40, 0.165, zs[1] - 0.030), (0.45, 0.560, 0.12), None, None]
    b.look = [(0.02, y0 - 0.030, zs[1] + 0.060), (ex + 0.014, ey - 0.0315, zs[1]), (half + 0.050, y0 - 0.010, zs[1] + 0.055), (0.600, 0.140, zs[1] + 0.020), (-0.300, 0.452, 0.500)]
    return b


# ================================================================= hydraulic cylinder with hoses
def cylinder():
    b = B('cylinder')
    yc = 0.150
    Rb = 0.062
    body = 'slate'
    # barrel, end cap and clevis
    b.cyl(body, Rb, 0.62, (-0.12, yc, 0), 'x', 0.003, 80)
    b.rev(body, [(0, 0), (Rb + 0.006, 0), (Rb + 0.008, 0.003), (Rb + 0.008, 0.040), (Rb, 0.050), (0.052, 0.062), (0, 0.062)], (-0.425, yc, 0), '-x', 80)
    outer = [(0.045 * math.cos(a), 0.052 * math.sin(a)) for a in [H + math.pi * k / 24 for k in range(25)]]
    outer = [(-0.060 + p[0], p[1]) for p in outer] + [(0.02, -0.052), (0.02, 0.052)]
    b.add(body, extrude(outer, 0.052, [circle(0.026, 48, -0.060, 0)]), M((-0.485, yc, 0)))
    # spherical plain bearing in the eye
    def eye(x):
        b.rev('machined', [(0.0155, -0.022), (0.021, -0.022), (0.025, -0.012), (0.0258, 0), (0.025, 0.012), (0.021, 0.022), (0.0155, 0.022), (0.0155, -0.022)], (x, yc, 0), 'z', 56)
    eye(-0.545)
    # gland, wiper and chrome rod
    x0 = 0.19
    b.rev('steel', [(0.036, 0), (Rb + 0.010, 0), (Rb + 0.012, 0.003), (Rb + 0.012, 0.045), (Rb + 0.008, 0.050), (0.052, 0.052), (0.050, 0.058), (0.036, 0.058)], (x0, yc, 0), 'x', 80)
    ring_bolts(b, 8, 0.060, (x0 + 0.051, yc, 0), 'x', 0.009, 'cap', 0.5)
    b.rev('orange', [(0.0355, 0), (0.046, 0), (0.044, 0.006), (0.037, 0.008), (0.0355, 0.008)], (x0 + 0.058, yc, 0), 'x', 64)
    b.cyl('chrome', 0.035, 0.36, (x0 + 0.20, yc, 0), 'x', 0.002, 96)
    xe = x0 + 0.38
    b.rev('steel', [(0, 0), (0.044, 0), (0.046, 0.003), (0.046, 0.030), (0.040, 0.036), (0, 0.036)], (xe - 0.012, yc, 0), 'x', 64)
    o2 = [(0.045 * math.cos(a), 0.050 * math.sin(a)) for a in [-H + math.pi * k / 24 for k in range(25)]]
    o2 = [(0.055 + p[0], p[1]) for p in o2] + [(0, 0.050), (0, -0.050)]
    b.add('steel', extrude(o2, 0.046, [circle(0.026, 48, 0.055, 0)]), M((xe + 0.016, yc, 0)))
    eye(xe + 0.071)
    # ports with flange fittings and hoses
    ends = []
    for x in (-0.36, 0.135):
        b.box(body, 0.062, 0.030, 0.056, (x, yc + Rb + 0.006, 0), r=0.006)
        b.box('steel', 0.056, 0.014, 0.050, (x, yc + Rb + 0.0285, 0), r=0.004)
        for sx in (-1, 1):
            for sz in (-1, 1):
                b.cap((x + sx * 0.020, yc + Rb + 0.0355, sz * 0.017), 'y', 0.006)
        b.cyl('nickel', 0.013, 0.030, (x, yc + Rb + 0.048, 0), 'y', 0.001, 32)
    def hose(x, pts):
        p0 = Vector((x, yc + Rb + 0.060, 0))
        path = [p0] + [Vector(p) for p in pts]
        P = smooth_path(path, 160)
        # crimped ferrule, then the hose with its cover
        b.add('nickel', sweep(P[:12], 0.0135, 28))
        L = 0
        k = 0
        while L < 0.052:
            L += (P[k + 1] - P[k]).length
            k += 1
        n0 = k
        while L < 0.115:
            L += (P[k + 1] - P[k]).length
            k += 1
        b.add('nickel', sweep(P[n0 // 2:k + 1], 0.0175, 32))
        for j in range(4):
            i = n0 // 2 + 2 + j * max(1, (k - n0 // 2 - 4) // 4)
            b.add('nickel', sweep(P[i:i + 2], 0.0186, 32))
        b.add('rubber', sweep(P[k - 1:], 0.0128, 28))
        return P
    hose(-0.36, [(-0.36, yc + 0.16, 0.0), (-0.33, yc + 0.25, 0.04), (-0.20, yc + 0.28, 0.13), (-0.02, yc + 0.17, 0.235), (0.12, 0.045, 0.30), (0.30, 0.0132, 0.335), (0.52, 0.0132, 0.32)])
    hose(0.135, [(0.135, yc + 0.16, 0.0), (0.165, yc + 0.22, 0.03), (0.27, yc + 0.20, 0.11), (0.37, 0.10, 0.20), (0.47, 0.0132, 0.255), (0.62, 0.0132, 0.25)])
    # timber-free supports: two V blocks
    for x in (-0.30, 0.06):
        v = [(-0.085, 0), (0.085, 0), (0.085, 0.075), (0.062, 0.110), (0, 0.062), (-0.062, 0.110), (-0.085, 0.075)]
        b.add('skid', extrude(v, 0.055), M((x, 0.0, 0), (0, H, 0)))
    lab(b, 'cylinder', 0.075, (-0.14, yc - 0.004, 0.0632), (0, 0, 0))
    b.pts = [(-0.08, yc + 0.02, Rb), (x0 + 0.045, yc + 0.01, 0.075), (0.16, 0.36, 0.02), None, None]
    b.look = [(-0.095, yc + 0.004, 0.0625), (x0 + 0.230, yc + 0.022, 0.024), (0.135, yc + Rb + 0.030, 0.026), (xe + 0.071, yc, 0.026), (-0.02, yc + 0.180, 0.235)]
    return b


# ================================================================= Ex junction box
def exbox():
    b = B('exbox')
    W, Hh, D = 0.46, 0.34, 0.17
    yc = 0.34
    # legs of slotted channel
    for s in (-1, 1):
        b.box('galv', 0.041, 0.62, 0.021, (s * 0.15, 0.31, -D / 2 - 0.013), r=0.002, seg=2)
        b.box('galv', 0.10, 0.008, 0.12, (s * 0.15, 0.004, -D / 2 - 0.02), r=0.001, seg=1)
        for z in (-0.045, 0.015):
            b.bolt((s * 0.15 + 0.032 * s, 0.008, -D / 2 - 0.01 + z), 'y', 0.009)
    b.box('stainless', W, Hh, D, (0, yc + 0.06, 0), r=0.005, seg=3)
    b.box('gasket', W - 0.012, Hh - 0.012, 0.006, (0, yc + 0.06, D / 2 + 0.003), r=0.002, seg=1)
    b.box('stainless', W + 0.010, Hh + 0.010, 0.022, (0, yc + 0.06, D / 2 + 0.016), r=0.0045, seg=3)
    for sx in (-1, 0, 1):
        for sy in (-1, 1):
            b.cyl('stainless', 0.009, 0.006, (sx * (W / 2 - 0.020), yc + 0.06 + sy * (Hh / 2 - 0.018), D / 2 + 0.030), 'z', 0.001, 32)
            b.cap((sx * (W / 2 - 0.020), yc + 0.06 + sy * (Hh / 2 - 0.018), D / 2 + 0.032), 'z', 0.008, 'stainless')
    for sy in (-1, 1):
        b.cyl('stainless', 0.008, 0.060, (-W / 2 - 0.008, yc + 0.06 + sy * 0.095, D / 2 + 0.010), 'y', 0.001, 28)
        b.box('stainless', 0.020, 0.050, 0.004, (-W / 2 - 0.001, yc + 0.06 + sy * 0.095, D / 2 + 0.003), r=0.001, seg=1)
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.plate('stainless', rect(0.040, 0.050, 0.010, 5), 0.004, (sx * (W / 2 - 0.05), yc + 0.06 + sy * (Hh / 2 + 0.020), -D / 2 + 0.002), (0, 0, 0), [circle(0.006, 20)])
    # gland plate, glands and cables
    b.box('stainless', W - 0.04, 0.006, D - 0.035, (0, yc + 0.06 - Hh / 2 - 0.003, 0), r=0.001, seg=1)
    for sx in (-1, 1):
        for sz in (-1, 1):
            b.bolt((sx * (W / 2 - 0.034), yc + 0.06 - Hh / 2 - 0.006, sz * (D / 2 - 0.030)), '-y', 0.006, 'stainless')
    yg = yc + 0.06 - Hh / 2 - 0.006
    xs = (-0.150, -0.075, 0.0, 0.075, 0.150)
    for i, x in enumerate(xs):
        d = (0.024, 0.019, 0.019, 0.019, 0.024)[i]
        r = (0.0105, 0.0082, 0.0082, 0.0082, 0.0105)[i]
        zf = 0.10 + 0.05 * i
        b.gland((x, yg, 0.012), '-y', d, ([(x + 0.002, 0.10, 0.018), (x + 0.02, 0.030, 0.050), (x + 0.075, r, 0.100 + 0.024 * i), (x + 0.17, r, 0.125 + 0.028 * i), (0.42, r, 0.135 + 0.030 * i)], r), 'nickel' if i % 4 else 'brass')
    # earth studs at the side
    for y in (0.0, 0.035):
        b.nut((W / 2, yc - 0.055 + y, 0.02), 'x', 0.009, 'brass', 0.014)
    lab(b, 'exbox', 0.155, (0.0, yc + 0.085, D / 2 + 0.0272), (0, 0, 0))
    lab(b, 'warn', 0.110, (0.0, yc - 0.022, D / 2 + 0.0272), (0, 0, 0))
    lab(b, 'tag', 0.10, (0.0, yc + 0.175, D / 2 + 0.0272), (0, 0, 0))
    b.pts = [(-0.14, yc + 0.13, D / 2 + 0.028), (0.0, yg - 0.03, 0.03), None, None, None]
    b.look = [(0.0, yc + 0.085, D / 2 + 0.028), (0.165, yc + 0.165, D / 2 + 0.028), (0.0, yg - 0.020, 0.025), (W / 2 + 0.012, yc - 0.038, 0.020)]
    return b


# ================================================================= pressure transmitter on a manifold
def transmitter():
    b = B('transmitter')
    yc = 0.335
    body = 'blue'
    # housing: two round compartments back to back, axis along z
    b.rev(body, [(0, -0.070), (0.050, -0.070), (0.056, -0.066), (0.058, -0.058), (0.058, -0.046), (0.054, -0.042), (0.054, 0.042), (0.058, 0.046), (0.058, 0.058), (0.056, 0.066), (0.050, 0.070), (0.044, 0.071), (0.0430, 0.069), (0.0425, 0.0585), (0, 0.0585)], (0, yc, 0), 'z', 96)
    for k in range(20):
        a = TAU * k / 20
        for z in (0.056, -0.056):
            b.box(body, 0.0075, 0.0048, 0.018, (0.0585 * math.cos(a), yc + 0.0585 * math.sin(a), z), (0, 0, a + H), 0.0018, 2)
    b.rev('black', [(0, 0), (0.0424, 0), (0.0424, 0.0010), (0.0335, 0.0010), (0.0325, 0.0022), (0.0305, 0.0022), (0.0300, 0.0012), (0, 0.0012)], (0, yc, 0.0586), 'z', 96)
    # cable entries left and right
    for s in (-1, 1):
        b.rev(body, [(0.024, 0), (0.021, 0.026), (0.019, 0.034), (0.013, 0.034)], (s * 0.046, yc - 0.004, 0), 'x' if s > 0 else '-x', 48)
    b.gland((0.080, yc - 0.004, 0), 'x', 0.017, ([(0.205, yc - 0.030, -0.010), (0.228, yc - 0.105, -0.030), (0.212, 0.130, -0.060), (0.170, 0.034, -0.115), (0.105, 0.0085, -0.205), (0.03, 0.008, -0.33)], 0.0076), 'nickel')
    b.hexhead('stainless', 0.024, 0.010, (-0.080, yc - 0.004, 0), '-x')
    # neck and sensor body
    b.rev(body, [(0.030, 0), (0.026, 0.010), (0.022, 0.016), (0.022, 0.028)], (0, yc - 0.050, 0), '-y', 56)
    b.rev('stainless', [(0.018, 0), (0.024, 0.0), (0.024, 0.014), (0.040, 0.020), (0.042, 0.024), (0.042, 0.040), (0, 0.040)], (0, yc - 0.076, 0), '-y', 64)
    ys = yc - 0.150
    for s in (-1, 1):
        o = rect(0.098, 0.088, 0.012, 6)
        b.add('stainless', extrude(o, 0.026), M((0, ys, s * 0.0215)))
        b.add('stainless', extrude(rect(0.094, 0.084, 0.012, 6), 0.028), M((0, ys, s * 0.0215)))
        for sx in (-1, 1):
            for sy in (-1, 1):
                b.nut((sx * 0.037, ys + sy * 0.032, s * 0.0355), 'z' if s > 0 else '-z', 0.009, 'steel', 0.006)
        b.hexhead('stainless', 0.014, 0.010, (0.0, ys + 0.006, s * 0.0355), 'z' if s > 0 else '-z')
    b.rev('stainless', [(0, -0.0085), (0.050, -0.0085), (0.050, 0.0085), (0, 0.0085)], (0, ys, 0), 'z', 72)
    # five-valve manifold below
    ym = ys - 0.088
    b.box('stainless', 0.130, 0.066, 0.070, (0, ym + 0.010, 0), r=0.0035)
    for x, y, r_ in ((-0.045, 0.018, 0.0), (0.0, 0.018, 0.0), (0.045, 0.018, 0.0), (-0.023, -0.006, 0.0), (0.023, -0.006, 0.0)):
        z0 = 0.035
        b.hexhead('stainless', 0.018, 0.012, (x, ym + y, z0), 'z')
        b.cyl('stainless', 0.0062, 0.018, (x, ym + y, z0 + 0.020), 'z', 0.001, 24)
        b.cyl('steel', 0.0034, 0.026, (x, ym + y, z0 + 0.034), 'z', 0.0006, 18)
        b.box('stainless', 0.036, 0.0052, 0.0052, (x, ym + y, z0 + 0.044), (0, 0, 0.5 + x * 14), 0.002, 2)
    for x in (-0.030, 0.030):
        b.hexhead('stainless', 0.020, 0.014, (x, ym - 0.023, 0), '-y')
        b.cyl('stainless', 0.0062, 0.05, (x, ym - 0.056, 0), 'y', 0.001, 24)
        b.pipe('stainless', [(x, ym - 0.04, 0), (x, 0.020, 0), (x - 0.02, 0.0095, -0.10), (x - 0.30, 0.0095, -0.14)], 0.0062, 0.022, 18)
        b.hexhead('stainless', 0.017, 0.013, (x, ym - 0.040, 0), '-y')
    # stand
    b.cyl('galv', 0.030, 0.17, (0, 0.085, -0.085), 'y', 0.002, 56)
    b.box('galv', 0.17, 0.008, 0.17, (0, 0.004, -0.085), r=0.002, seg=2)
    for sx in (-1, 1):
        for sz in (-1, 1):
            b.bolt((sx * 0.066, 0.008, -0.085 + sz * 0.066), 'y', 0.009)
    b.box('galv', 0.10, 0.050, 0.008, (0, ym + 0.01, -0.044), r=0.002, seg=2)
    lab(b, 'transmitter', 0.060, (0, yc + 0.0545, 0.0), (-H, 0, 0))
    b.dial = (yc, 0.0602)
    b.pts = [(0.0, yc + 0.035, 0.068), (0.045, ym + 0.030, 0.036), (-0.030, ym - 0.045, 0.012), None, None]
    b.look = [(0.0, yc + 0.056, 0.010), (0.0, yc - 0.018, 0.066), (0.078, yc - 0.004, 0.012), (-0.030, ym - 0.034, 0.012)]
    return b


# ================================================================= server rack with power strip and UPS
def rack():
    b = B('rack')
    W, Hh, D = 0.62, 2.02, 1.05
    k = 'black'
    # frame
    for sx in (-1, 1):
        for sz in (-1, 1):
            b.box(k, 0.045, Hh - 0.09, 0.045, (sx * (W / 2 - 0.0225), Hh / 2 + 0.01, sz * (D / 2 - 0.0225)), r=0.004)
        b.box(k, 0.0015, Hh - 0.17, D - 0.09, (sx * (W / 2 - 0.004), Hh / 2 + 0.01, 0), r=0, seg=1)
        b.box(k, 0.045, 0.045, D, (sx * (W / 2 - 0.0225), Hh - 0.0225, 0), r=0.004)
        b.box(k, 0.045, 0.060, D, (sx * (W / 2 - 0.0225), 0.065, 0), r=0.004)
    b.box(k, W, 0.030, D, (0, Hh - 0.012, 0), r=0.006)
    b.box(k, W - 0.08, 0.045, 0.030, (0, Hh - 0.050, D / 2 - 0.020), r=0.003)
    b.box(k, W - 0.08, 0.060, 0.030, (0, 0.065, D / 2 - 0.020), r=0.003)
    b.box('dark', W - 0.10, Hh - 0.20, 0.004, (0, Hh / 2, -D / 2 + 0.10), r=0, seg=1)
    for sx in (-1, 1):
        for sz in (-1, 1):
            b.cyl('steel', 0.016, 0.030, (sx * 0.25, 0.017, sz * 0.45), 'y', 0.003, 28)
            b.cyl('black', 0.030, 0.010, (sx * 0.25, 0.005, sz * 0.45), 'y', 0.002, 32)
    # mounting rails with square holes
    zf = D / 2 - 0.115
    U = 0.04445
    y0 = 0.125
    for sx in (-1, 1):
        x = sx * 0.2415
        b.box('steel', 0.018, 41 * U, 0.0025, (x, y0 + 20.5 * U, zf), r=0, seg=1)
        for i in range(41):
            for q in (0.17, 0.5, 0.83):
                b.box('dark', 0.0088, 0.0088, 0.0006, (x, y0 + (i + q) * U, zf + 0.0014), r=0, seg=1)
    r_ = random.Random(3)
    leds = ('ledgreen', 'ledgreen', 'ledblue', 'ledgreen')

    def server(u, n, kind):
        yb = y0 + u * U
        h = n * U - 0.0014
        yc = yb + h / 2
        z = zf + 0.004
        b.box('dark', 0.440, h, 0.70, (0, yc, z - 0.352), r=0, seg=1)
        for sx in (-1, 1):
            b.box('gun', 0.021, h, 0.014, (sx * 0.2305, yc, z + 0.004), r=0.002, seg=2)
            b.box('steel', 0.006, min(0.03, h * 0.7), 0.010, (sx * 0.2315, yc, z + 0.014), r=0.002, seg=2)
        if kind == 'store':
            cols, rows = 4, n
            for i in range(cols):
                for j in range(rows * 1):
                    cx = -0.165 + 0.110 * i
                    cy = yb + (j + 0.5) * U - 0.0007
                    b.box('greyplastic', 0.1065, U - 0.0045, 0.012, (cx, cy, z + 0.004), r=0.0015, seg=2)
                    b.box('dark', 0.070, 0.022, 0.002, (cx + 0.010, cy, z + 0.0102), r=0.001, seg=1)
                    for g in range(9):
                        b.box('gun', 0.0035, 0.020, 0.0022, (cx - 0.018 + g * 0.0072, cy, z + 0.0108), r=0, seg=1)
                    b.box('orange' if (i + j) % 7 == 3 else 'black', 0.010, 0.026, 0.004, (cx - 0.041, cy, z + 0.0112), r=0.0012, seg=2)
                    b.cyl(leds[r_.randrange(4)], 0.0015, 0.0014, (cx - 0.041, cy + 0.0165, z + 0.0108), 'z', 0, 12)
        elif kind == 'blade':
            for i in range(8):
                cx = -0.1925 + 0.055 * i
                b.box('gun', 0.0528, h - 0.004, 0.014, (cx, yc, z + 0.004), r=0.002, seg=2)
                b.box('dark', 0.036, h * 0.55, 0.002, (cx, yc + h * 0.12, z + 0.0112), r=0.001, seg=1)
                for g in range(int(h * 0.55 / 0.007)):
                    b.box('gun', 0.034, 0.0030, 0.002, (cx, yc + h * 0.12 - h * 0.26 + g * 0.007, z + 0.0120), r=0, seg=1)
                b.box('steel', 0.030, 0.006, 0.012, (cx, yc - h * 0.36, z + 0.016), r=0.002, seg=2)
                b.cyl(leds[r_.randrange(4)], 0.0017, 0.0016, (cx - 0.012, yc - h * 0.245, z + 0.0116), 'z', 0, 12)
                b.cyl('ledblue', 0.0017, 0.0016, (cx - 0.004, yc - h * 0.245, z + 0.0116), 'z', 0, 12)
        elif kind == 'switch':
            b.box('slate', 0.440, h, 0.010, (0, yc, z + 0.002), r=0.0015, seg=2)
            for i in range(24):
                for j in range(2):
                    cx = -0.196 + 0.0148 * i + 0.004 * (i // 6)
                    cy = yc + (0.5 - j) * 0.0165
                    b.box('dark', 0.0125, 0.0125, 0.0012, (cx, cy, z + 0.0074), r=0, seg=1)
                    if r_.random() < 0.62:
                        b.cyl('ledgreen', 0.0011, 0.001, (cx + 0.004, cy + (0.0076 if j == 0 else -0.0076), z + 0.0074), 'z', 0, 8)
            for i in range(4):
                b.box('steel', 0.0165, 0.012, 0.005, (0.180 - (i % 2) * 0.020, yc + (0.5 - i // 2) * 0.0165, z + 0.008), r=0.001, seg=1)
        elif kind == 'blank':
            b.box(k, 0.440, h, 0.006, (0, yc, z + 0.001), r=0.0015, seg=2)
            for i in range(26):
                b.box('dark', 0.011, h * 0.52, 0.0012, (-0.19 + i * 0.0152, yc, z + 0.0040), r=0, seg=1)
        elif kind == 'ups':
            b.box('gun', 0.440, h, 0.012, (0, yc, z + 0.003), r=0.003, seg=3)
            for i in range(int(h / 0.0085) - 3):
                b.box('dark', 0.250, 0.0036, 0.001, (-0.075, yb + 0.016 + i * 0.0085, z + 0.0094), r=0, seg=1)
            b.box('black', 0.108, 0.060, 0.004, (0.135, yc + h * 0.16, z + 0.0100), r=0.003, seg=2)
            b.upsscreen = getattr(b, 'upsscreen', []) + [(0.135, yc + h * 0.16, z + 0.0126)]
            for i, c in enumerate(('ledgreen', 'greyplastic', 'greyplastic')):
                b.cyl(c, 0.0052, 0.004, (0.110 + i * 0.024, yc - h * 0.24, z + 0.010), 'z', 0.0008, 24)
    plan = [(0, 4, 'ups'), (4, 4, 'ups'), (8, 1, 'blank'), (9, 2, 'store'), (11, 2, 'store'), (13, 2, 'store'), (15, 1, 'blank'), (16, 6, 'blade'), (22, 1, 'blank'), (23, 2, 'store'), (25, 2, 'store'), (27, 1, 'blank'), (28, 6, 'blade'), (34, 1, 'blank'), (35, 1, 'switch'), (36, 1, 'switch'), (37, 2, 'store'), (39, 2, 'blank')]
    for u, n, kd in plan:
        server(u, n, kd)
    # patch leads from the switches down the side
    for i in range(12):
        x0 = -0.19 + 0.0148 * (i * 2) + 0.004 * ((i * 2) // 6)
        yy = y0 + (35.5 + (i % 2)) * U
        xs_ = 0.262 + 0.004 * (i % 4)
        b.cable(('blue', 'yellow', 'white')[i % 3], [(x0, yy, zf + 0.012), (x0 + 0.01, yy - 0.012, zf + 0.045), (x0 * 0.4 + 0.12, yy - 0.045 - 0.004 * i, zf + 0.060), (xs_ - 0.03, yy - 0.09 - 0.008 * i, zf + 0.045), (xs_, yy - 0.20, zf + 0.022 + 0.003 * (i % 3)), (xs_, 1.05 - 0.03 * i, zf + 0.020 + 0.003 * (i % 3))], 0.0026, 8, 40)
    # vertical power strip on the left post
    b.box(k, 0.045, 1.62, 0.040, (-0.283, 1.02, zf + 0.030), r=0.004, seg=3)
    for i in range(24):
        yy = 0.30 + i * 0.062
        b.box('greyplastic', 0.028, 0.032, 0.002, (-0.283, yy, zf + 0.0508), r=0.002, seg=2)
        for dx, dy in ((-0.0065, 0.004), (0.0065, 0.004), (0, -0.007)):
            b.box('dark', 0.0022, 0.0066, 0.001, (-0.283 + dx, yy + dy, zf + 0.0520), r=0, seg=1)
        if i % 6 == 0:
            b.cyl('ledgreen', 0.0018, 0.002, (-0.283, yy + 0.028, zf + 0.0505), 'z', 0, 12)
    # mesh door, open to the left
    door = B('rackdoor')
    dw, dh = W - 0.01, Hh - 0.07
    door.box(k, 0.040, dh, 0.022, (0.020, dh / 2, 0), r=0.004)
    door.box(k, 0.055, dh, 0.022, (dw - 0.0275, dh / 2, 0), r=0.004)
    door.box(k, dw, 0.045, 0.022, (dw / 2, 0.0225, 0), r=0.004)
    door.box(k, dw, 0.045, 0.022, (dw / 2, dh - 0.0225, 0), r=0.004)
    s = 0.0125
    nx, ny = int((dw - 0.10) / s), int((dh - 0.09) / s)
    for i in range(nx + 1):
        door.box(k, 0.0030, dh - 0.085, 0.0014, (0.040 + (dw - 0.095) * i / nx, dh / 2, 0.004), r=0, seg=1)
    for j in range(ny + 1):
        door.box(k, dw - 0.09, 0.0030, 0.0014, (dw / 2 - 0.006, 0.045 + (dh - 0.09) * j / ny, 0.004), r=0, seg=1)
    door.box('steel', 0.020, 0.15, 0.018, (dw - 0.028, dh * 0.52, 0.018), r=0.006, seg=3)
    b.door = (door, (-W / 2 + 0.004, 0.045, D / 2 + 0.012))
    b.pts = [(-0.080, y0 + 6 * U, zf + 0.014), (-0.283, 1.20, zf + 0.052), (0.080, y0 + 22.5 * U, zf + 0.010), None, None]
    b.look = [(-0.283, 1.20, zf + 0.052), (-0.080, y0 + 6 * U, zf + 0.014), (0.050, y0 + 40 * U, zf + 0.010), ('door', dw * 0.50, dh * 0.55, 0.010)]
    return b


# ================================================================= wear parts: bucket tooth, track roller, screen panel
def wear():
    b = B('wear')
    # track roller: two flanges, shaft and end collars, on its side
    R = 0.098
    m0 = M((0.215, 0.112, -0.10), (0, 0.52, 0))
    half = [(0.026, 0.0), (0.075, 0.0), (0.078, 0.004), (0.080, 0.030), (0.088, 0.040), (R, 0.043), (R, 0.052)]
    prof = [(0.040, -0.128), (0.086, -0.128), (0.092, -0.124), (0.112, -0.118), (0.114, -0.112), (0.114, -0.098), (0.110, -0.092), (0.092, -0.086), (0.090, -0.080), (0.090, -0.030), (0.092, -0.026), (0.104, -0.020), (0.106, -0.015), (0.106, 0.015), (0.104, 0.020), (0.092, 0.026), (0.090, 0.030), (0.090, 0.080), (0.092, 0.086), (0.110, 0.092), (0.114, 0.098), (0.114, 0.112), (0.112, 0.118), (0.092, 0.124), (0.086, 0.128), (0.040, 0.128)]
    b.add('cast', lathe(prof, 96), m0 @ M((0, 0, 0), AXIS['x']))
    for s in (-1, 1):
        q = m0 @ M((s * 0.128, 0, 0), AXIS['x' if s > 0 else '-x'])
        b.add('cast', lathe([(0.020, 0), (0.060, 0), (0.064, 0.004), (0.064, 0.016), (0.052, 0.022), (0.048, 0.050), (0.044, 0.054), (0, 0.054)], 72), q)
        b.add('machined', lathe([(0.066, -0.0005), (0.084, -0.0005), (0.084, 0.0012), (0.066, 0.0012)], 80), q)
        b.add('cast', _rbox(0.090, 0.040, 0.046, 0.006, 3), q @ Matrix.Translation((0, 0.040, 0)))
        b.add('steel', lathe([(0, 0), (0.0095, 0), (0.0095, 0.006), (0, 0.006)], 6), q @ Matrix.Translation((0, 0.054, 0)))
    # bucket tooth on its adapter
    def tooth(u, v):
        """Section along the tooth: a rounded box that narrows to the tip."""
        a = TAU * v
        c, s = math.cos(a), math.sin(a)
        k = 0.34
        cx = math.copysign(abs(c) ** k, c)
        cy = math.copysign(abs(s) ** k, s)
        L = 0.300
        w = 0.060 - 0.008 * u - 0.010 * max(0, u - 0.7) / 0.3
        h = 0.066 * (1 - u) ** 0.80 + 0.0085
        return (-L * u, 0.075 - 0.030 * u + h * cy, w * cx)
    mt = M((-0.115, 0.002, 0.120), (0, -0.42, 0))
    b.surf('cast', 60, 72, tooth, m=mt)
    b.add('cast', extrude([(0.056 * math.copysign(abs(math.cos(TAU * i / 72)) ** 0.34, math.cos(TAU * i / 72)), 0.0745 * math.copysign(abs(math.sin(TAU * i / 72)) ** 0.34, math.sin(TAU * i / 72))) for i in range(72)], 0.004), mt @ M((0.001, 0.075, 0), (0, H, 0)))
    for s in (-1, 1):
        b.add('cast', extrude([(-0.020, -0.010), (-0.150, -0.004), (-0.150, 0.004), (-0.020, 0.010)], 0.007), mt @ M((0.0, 0.072 , s * 0.0565), (0, 0, 0.09)))
        b.add('cast', lathe([(0, 0), (0.024, 0), (0.024, 0.010), (0.020, 0.013), (0, 0.013)], 48), mt @ M((-0.052, 0.074, s * 0.052), AXIS['z' if s > 0 else '-z']))
        b.add('steel', lathe([(0, 0), (0.0135, 0), (0.0135, 0.0025), (0.011, 0.004), (0, 0.004)], 40), mt @ M((-0.052, 0.074, s * 0.0645), AXIS['z' if s > 0 else '-z']))
    ad = [(0.0, 0.012), (0.075, 0.008), (0.175, 0.0), (0.215, 0.0), (0.215, 0.040), (0.120, 0.058), (0.120, 0.090), (0.215, 0.112), (0.215, 0.150), (0.160, 0.150), (0.060, 0.146), (0.0, 0.136)]
    b.add('cast', extrude(ad, 0.104), mt @ M((0.004, 0.0, 0)))
    b.add('cast', extrude([(x * 0.985 + 0.0015, y * 0.97 + 0.002) for x, y in ad], 0.110), mt @ M((0.004, 0.0, 0)))
    # polyurethane screen panel standing behind
    P = M((-0.20, 0.0, -0.265), (0, 0.16, 0)) @ Matrix.Rotation(-0.17, 4, 'X')
    w, h = 0.60, 0.305
    slots = []
    for i in range(12):
        for j in range(5):
            slots.append(rect(0.034, 0.030, 0.006, 4, -0.264 + 0.048 * i, -0.112 + 0.056 * j))
    b.add('pu', extrude(rect(w, h, 0.008, 4), 0.030, slots), P @ Matrix.Translation((0, h / 2, 0)))
    b.add('pu', extrude(rect(w - 0.006, h - 0.006, 0.008, 4), 0.034, slots), P @ Matrix.Translation((0, h / 2, 0)))
    b.pts = [tuple(mt @ Vector((-0.115, 0.085, 0.050))), (0.225, 0.190, -0.030), (-0.300, 0.240, -0.262), None, None]
    b.look = [tuple(mt @ Vector((-0.170, 0.072, 0.045))), tuple(mt @ Vector((-0.052, 0.074, 0.068))), (0.225, 0.190, -0.030), (-0.300, 0.240, -0.262)]
    return b


EXTRA = ('chrome', 'cast', 'pu', 'ledblue')


def more_materials(out):
    """Materials that the HVAC unit does not need."""
    m, n = mat('chrome')
    c = n.coords()
    n.principled(Base_Color=(0.72, 0.725, 0.735), Metallic=1.0, Roughness=n.ramp(n.noise(c, 60, 3), 0.045, 0.085))
    out['chrome'] = m
    # cast steel with a thin dark scale
    m, n = mat('cast')
    c = n.coords()
    nr = n.bump(n.noise(c, 210, 4, 0.62), 0.00035)
    nr = n.bump(n.noise(c, 34, 3), 0.0006, nr)
    d = n.noise(c, 7, 6, 0.62)
    n.principled(Base_Color=n.mixc(n.ramp(d, 0, 1, 0.40, 0.70), (0.105, 0.103, 0.100), (0.215, 0.205, 0.195)), Metallic=0.75, Roughness=n.ramp(n.noise(c, 45, 4), 0.42, 0.60), Normal=nr)
    out['cast'] = m
    m, n = mat('beltrubber')
    c = n.coords()
    n.principled(Base_Color=n.mixc(n.noise(c, 9, 5, 0.6), (0.020, 0.020, 0.021), (0.034, 0.033, 0.032)), Roughness=0.88, Specular_IOR_Level=0.18, Normal=n.bump(n.noise(c, 420, 4, 0.6), 0.00012))
    out['beltrubber'] = m
    m, n = mat('pu')
    c = n.coords()
    n.principled(Base_Color=srgb('#d8571d'), Roughness=0.42, Normal=n.bump(n.noise(c, 240, 3), 0.00005), Subsurface_Weight=0.12, Subsurface_Radius=(0.012, 0.004, 0.002), Coat_Weight=0.08)
    out['pu'] = m
    m, n = mat('ledblue')
    n.principled(Base_Color=(0.05, 0.25, 0.9), Roughness=0.18, Coat_Weight=1.0, Emission_Color=(0.05, 0.30, 1.0), Emission_Strength=2.2)
    out['ledblue'] = m
    return out


ALL = {'pumps': pump, 'valves': valve, 'bearings': bearings, 'conveyors': conveyor, 'hydraulics': cylinder, 'electrical': exbox, 'instruments': transmitter, 'data-centres': rack, 'wear-parts': wear}
