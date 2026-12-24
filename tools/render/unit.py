"""Packaged HVAC unit: eight part families, skid, frame and cover. Metres, y-up (see kit.py)."""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import math
from PIL import Image
from mathutils import Matrix, Vector
from kit import *

TEX = _W + 'tex/'


def tex(name):
    im = Image.open(TEX + name + '.png')
    return TEX + name + '.png', im.size[1] / im.size[0]


def lab(b, name, w, pos, rot=(0, 0, 0), **kw):
    p, a = tex(name)
    return b.label(p, w, w * a, pos, rot, **kw)


def rivets(b, w, h, pos, face='z', mat='steel', d=0.0028):
    for sx in (-1, 1):
        p = (pos[0] + sx * w, pos[1], pos[2]) if face == 'z' else (pos[0], pos[1], pos[2] + sx * w)
        b.add(mat, lathe([(0, 0), (d, 0), (d * 0.8, d * 0.45), (0, d * 0.6)], 14), M(p, AXIS[face]))


# ================================================================= dampers
def damper():
    """Frame faces +x. Returns the fixed object and the blades with their pivot height."""
    b = B('damper')
    W, Hh, D = 1.0, 1.14, 0.152          # clear opening and depth
    F = 0.062                            # flange width
    slots = []
    for i in range(7):
        z = -0.48 + i * 0.16
        for s in (-1, 1):
            slots.append((z, s * (Hh / 2 + F / 2)))
    for i in range(7):
        y = -0.48 + i * 0.16
        for s in (-1, 1):
            slots.append((s * (W / 2 + F / 2), y))
    holes = [rect(W, Hh)] + [circle(0.0062, 14, x, y) for x, y in slots]
    for x in (-D / 2, D / 2):
        b.plate('galv', rect(W + 2 * F, Hh + 2 * F, 0.004, 2), 0.003, (x, 0, 0), (0, H, 0), holes)
    for s in (-1, 1):
        b.box('galv', D, 0.003, W + 0.006, (0, s * (Hh / 2), 0), r=0.0008, seg=1)
        b.box('galv', D, Hh, 0.003, (0, 0, s * (W / 2)), r=0.0008, seg=1)
        b.box('galv', 0.018, 0.003, W + 2 * F, (D / 2 - 0.0105, s * (Hh / 2 + F), 0), r=0.0008, seg=1)
        b.box('stainless', 0.05, Hh - 0.02, 0.0015, (0, 0, s * (W / 2 - 0.006)), r=0.0004, seg=1)
    for i, (z, y) in enumerate(slots):
        if i % 2 == 0:
            b.bolt((D / 2 + 0.0015, y, z), 'x', 0.009, 'steel')
    n = 6
    pitch = Hh / n
    ys = [-Hh / 2 + pitch * (i + 0.5) for i in range(n)]
    zf = W / 2 + F * 0.28
    for i, y in enumerate(ys):
        # bearing, shaft end, crank arm and clevis pin
        b.cyl('black', 0.017, 0.012, (0, y, W / 2 + 0.006), 'z', 0.002, 32)
        b.cyl('steel', 0.0075, 0.075, (0, y, W / 2 + 0.034), 'z', 0.001, 24)
        s = 1 if i % 2 == 0 else -1
        arm = [(0.0 + 0.016 * math.cos(a), 0.016 * math.sin(a)) for a in [H + k * math.pi / 10 for k in range(11)]] + [(0.058 + 0.011 * math.cos(a), 0.011 * math.sin(a)) for a in [-H + k * math.pi / 10 for k in range(11)]]
        b.plate('stainless', arm, 0.005, (0, y, W / 2 + 0.050), (0, 0, s * 0.55))
        b.bolt((0, y, W / 2 + 0.0525), 'z', 0.006, 'steel')
        px, py = 0.058 * math.cos(0.55), 0.058 * math.sin(s * 0.55)
        b.bolt((px, y + py, W / 2 + 0.061), 'z', 0.005, 'steel')
        b.cyl('steel', 0.004, 0.02, (px, y + py, W / 2 + 0.054), 'z', 0.0005, 16)
    bx = 0.058 * math.cos(0.55)
    b.box('stainless', 0.02, Hh * 0.86, 0.005, (bx, 0, W / 2 + 0.058), r=0.0012)
    # actuator bracket and body
    ya, za = -0.27, W / 2 + F + 0.105
    b.box('stainless', 0.14, 0.34, 0.005, (0, ya, W / 2 + F + 0.02), r=0.0015)
    for yy in (ya - 0.14, ya + 0.14):
        b.box('stainless', 0.14, 0.005, 0.066, (0, yy, W / 2 + F - 0.012), r=0.0015)
        b.bolt((0.045, yy + 0.003, W / 2 + F - 0.02), 'y', 0.007)
    b.box('gun', 0.118, 0.25, 0.09, (0, ya, za - 0.03), r=0.014, seg=5)
    b.box('gun', 0.126, 0.262, 0.012, (0, ya, za + 0.012), r=0.005, seg=3)
    b.box('gun', 0.112, 0.244, 0.028, (0, ya, za + 0.030), r=0.012, seg=5)
    for sx in (-1, 1):
        for yy in (-0.118, -0.04, 0.04, 0.118):
            b.cap((sx * 0.054, ya + yy, za + 0.018), 'z', 0.006, 'steel')
        for k in range(6):
            b.box('gun', 0.006, 0.012, 0.075, (sx * 0.061, ya - 0.09 + k * 0.036, za - 0.03), r=0.002, seg=2)
    b.cyl('steel', 0.026, 0.02, (0, ya + 0.075, za + 0.052), 'z', 0.002, 40)
    b.cyl('black', 0.034, 0.006, (0, ya + 0.075, za + 0.047), 'z', 0.001, 40)
    b.box('yellow', 0.011, 0.046, 0.006, (0, ya + 0.075, za + 0.065), (0, 0, -0.9), 0.002, 2)
    b.hexhead('steel', 0.016, 0.008, (0, ya + 0.075, za + 0.062), 'z')
    lab(b, 'actuator', 0.088, (0, ya - 0.035, za + 0.0442))
    b.gland((0.028, ya - 0.125, za - 0.03), '-y', 0.018, ([(0.03, ya - 0.29, za - 0.02), (-0.02, ya - 0.36, za - 0.05), (-0.16, ya - 0.375, za - 0.09), (-0.34, ya - 0.375, za - 0.11)], 0.0068))
    b.cyl('nickel', 0.011, 0.012, (-0.03, ya - 0.131, za - 0.03), 'y', 0.001, 6)
    b.bolt((-0.06, ya - 0.10, za - 0.055), '-x', 0.005, 'brass')

    # one blade, pivot at the origin, along z
    c = pitch * 0.5 + 0.006
    prof = []
    N_ = 20
    for i in range(N_ + 1):
        t = -1 + 2 * i / N_
        prof.append((c * t, 0.0135 * (1 - abs(t) ** 2.6) + 0.0022))
    outline = prof + [(x, -y) for x, y in reversed(prof)]
    k = B('blade')
    k.plate('alu', outline, W - 0.022)
    for s in (-1, 1):
        k.cyl('gasket', 0.0042, W - 0.03, (s * c, 0, 0), 'z', 0.0005, 14)
        for t in (-0.55, 0.55):
            k.box('alu', 0.004, 0.0035, W - 0.024, (t * c, 0.0142, 0), r=0.001, seg=1)
            k.box('alu', 0.004, 0.0035, W - 0.024, (t * c, -0.0142, 0), r=0.001, seg=1)
    k.cyl('steel', 0.0075, W, (0, 0, 0), 'z', 0.0005, 18)
    return b, k, ys


# ================================================================= filters
def filters():
    """2 x 2 bank of pleated panel filters in a holding frame. Air moves along -x."""
    b = B('filters')
    S, D = 0.495, 0.096
    P = 0.525
    pleats = 24
    amp = 0.036

    def z_(t):   # rounded pleat
        s = math.sin(t * TAU)
        return amp * math.copysign(abs(s) ** 0.72, s)

    for iy, y in enumerate((-P / 2, P / 2)):
        for iz, z in enumerate((-P / 2, P / 2)):
            for s in (-1, 1):
                b.box('galv', D, 0.0012, S, (0, y + s * S / 2, z), r=0.0003, seg=1)
                b.box('galv', D, S, 0.0012, (0, y, z + s * S / 2), r=0.0003, seg=1)
                for f in (-1, 1):
                    b.box('galv', 0.0012, 0.02, S, (f * D / 2, y + s * (S / 2 - 0.01), z), r=0.0003, seg=1)
                    b.box('galv', 0.0012, S - 0.04, 0.02, (f * D / 2, y, z + s * (S / 2 - 0.01)), r=0.0003, seg=1)
            b.surf('media', pleats * 16, 1, lambda u, v, y=y, z=z: (z_(u * pleats), y + (v - 0.5) * (S - 0.006), z + (u - 0.5) * (S - 0.006)), 0.0011)
            # support wires on the air entry face
            for k in range(9):
                q = (k + 1) / 10 - 0.5
                b.cyl('steel', 0.0011, S - 0.02, (D / 2 - 0.004, y + q * S, z), 'z', 0, 8)
                b.cyl('steel', 0.0011, S - 0.02, (D / 2 - 0.0062, y, z + q * S), 'y', 0, 8)
    # holding frame: galvanised tee sections, gasket and spring clips
    L = 2 * P + 0.05
    for q in (-P, 0, P):
        b.box('galv', 0.052, 0.003, L, (-0.012, q, 0), r=0.0006, seg=1)
        b.box('galv', 0.003, 0.046 if q else 0.05, L, (-0.052, q, 0), r=0.0006, seg=1)
        b.box('galv', 0.052, L, 0.003, (-0.012, 0, q), r=0.0006, seg=1)
        b.box('galv', 0.003, L - 0.004, 0.046 if q else 0.05, (-0.0553, 0, q), r=0.0006, seg=1)
        b.box('foam', 0.004, 0.02, L, (-0.0495, q, 0), r=0.001, seg=1)
    for y in (-P / 2, P / 2):
        for z in (-P / 2, P / 2):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    yy, zz = y + sy * (S / 2 + 0.006), z + sz * 0.16
                    b.pipe('stainless', [(-0.02, yy, zz - 0.014), (0.052, yy, zz - 0.014), (0.056, yy - sy * 0.03, zz - 0.010), (0.056, yy - sy * 0.03, zz + 0.010), (0.052, yy, zz + 0.014), (-0.02, yy, zz + 0.014)], 0.0016, 0.006, 8, 4)
    lab(b, 'filter', 0.15, (D / 2 + 0.0008, -P / 2 - S / 2 + 0.075, P / 2 - 0.10), (0, H, 0))
    return b


# ================================================================= coils
def coil(W, Hh, rows, *, tube=0.0064, py=0.0318, pz=0.0275, fpi=8, finmat='fins', headers=True, tray=True, name='coil'):
    """Finned coil. Fins stacked along x, air moves along z, return bends on +x."""
    b = B(name)
    D = rows * pz
    pitch = 0.0254 / fpi
    n = int(W / pitch)
    v, f = [], []
    zz = [-D / 2, -D / 4, 0, D / 4, D / 2]
    t = 0.00026 if finmat == 'coated' else 0.00042
    for i in range(n):
        x0 = -W / 2 + pitch * (i + 0.5)
        o = len(v)
        for k, z in enumerate(zz):
            off = 0.00045 * (1 if k % 2 else -1)
            for y in (-Hh / 2, Hh / 2):
                v.append((x0 + off - t / 2, y, z))
                v.append((x0 + off + t / 2, y, z))
        m = len(zz)
        for k in range(m - 1):
            a, c = o + k * 4, o + (k + 1) * 4
            f += [(a, a + 2, c + 2, c), (a + 1, c + 1, c + 3, a + 3), (a, c, c + 1, a + 1), (a + 2, a + 3, c + 3, c + 2)]
        a = o
        f.append((a, a + 1, a + 3, a + 2))
        a = o + (m - 1) * 4
        f.append((a, a + 2, a + 3, a + 1))
    b.add(finmat, (v, f))
    nt = int(Hh / py)
    y0 = -(nt - 1) * py / 2
    ex = 0.030   # tube stub beyond the end plate
    e = W / 2 + 0.004
    for r in range(rows):
        z = -D / 2 + pz * (r + 0.5)
        sh = 0.25 if r % 2 else -0.25
        for k in range(nt):
            y = y0 + (k + sh) * py
            b.cyl('copper', tube, W + 2 * ex, (0, y, z), 'x', 0, 14)
        for k in range(0, nt - 1, 2):
            y = y0 + (k + sh + 0.5) * py
            b.ring('copper', py / 2, tube * 1.04, (W / 2 + ex, y, z), (0, 0, -H), math.pi, 14, 14)
            for q in (-0.5, 0.5):
                b.cyl('braze', tube * 1.22, 0.006, (W / 2 + ex - 0.001, y + q * py, z), 'x', 0.0018, 14)
        for k in range(1, nt - 1, 2):
            y = y0 + (k + sh + 0.5) * py
            b.ring('copper', py / 2, tube * 1.04, (-W / 2 - ex, y, z), (0, 0, H), math.pi, 12, 12)
    # casing: flanged end plates and top and bottom channels
    A = Hh + 0.07
    G = D + 0.05
    for s in (-1, 1):
        b.box('galv', 0.002, A, G, (s * e, 0, 0), r=0.0005, seg=1)
        for q in (-1, 1):
            b.box('galv', 0.034, A, 0.002, (s * (e + 0.017), 0, q * G / 2), r=0.0005, seg=1)
            b.box('galv', 0.034, 0.002, G, (s * (e + 0.017), q * A / 2, 0), r=0.0005, seg=1)
            b.box('galv', W + 0.004, 0.03, 0.002, (0, q * (Hh / 2 + 0.0195), s * (G / 2 - 0.0012)), r=0.0005, seg=1)
            if s > 0:
                b.box('galv', W + 0.004, 0.002, G - 0.006, (0, q * (Hh / 2 + 0.0035), 0), r=0.0005, seg=1)
        for q in range(7):
            b.bolt((s * (e + 0.017), A * (q / 7 - 0.43), G / 2 + 0.001), 'z', 0.006, 'steel')
    if headers:
        x = -W / 2 - 0.10
        for z, r, frac in ((D * 0.34, 0.021, 0.9), (-D * 0.34, 0.0145, 0.8)):
            b.cyl('copper', r, Hh * frac, (x, 0, z), 'y', 0.004, 32)
            for q in (-1, 1):
                b.rev('copper', [(r, 0), (r * 0.94, r * 0.35), (r * 0.6, r * 0.75), (0, r * 0.92)], (x, q * Hh * frac / 2, z), 'y' if q > 0 else '-y', 32)
            for k in range(1, nt - 1, 4):
                b.cyl('copper', tube, 0.07, (x + 0.035, (y0 + k * py) * frac, z), 'x', 0, 14)
        b.pipe('copper', [(x, Hh * 0.33, D * 0.34), (x - 0.10, Hh * 0.33, D * 0.34), (x - 0.10, Hh * 0.33 + 0.14, D * 0.34)], 0.0175, 0.045)
        b.pipe('copper', [(x, -Hh * 0.30, -D * 0.34), (x - 0.10, -Hh * 0.30, -D * 0.34), (x - 0.10, -Hh * 0.30 - 0.1, -D * 0.34)], 0.0112, 0.035)
    if tray:
        ty = -A / 2 - 0.03
        b.box('stainlessH', W + 0.22, 0.002, D + 0.22, (0, ty, 0), r=0.0005, seg=1)
        for q in (-1, 1):
            b.box('stainlessH', W + 0.22, 0.05, 0.002, (0, ty + 0.025, q * (D + 0.22) / 2), r=0.0005, seg=1)
            b.box('stainlessH', 0.002, 0.05, D + 0.22, (q * (W + 0.22) / 2, ty + 0.025, 0), r=0.0005, seg=1)
        b.cyl('stainless', 0.0135, 0.07, (W / 2 + 0.13, ty + 0.016, D * 0.3), 'x', 0.001, 28)
    return b


# ================================================================= heater
def heater():
    """Finned tubular duct heater with a bolted flameproof terminal box on +z."""
    b = B('heater')
    W, Hh, D = 1.0, 1.08, 0.14
    for s in (-1, 1):
        b.box('stainlessH', D, 0.003, W + 0.10, (0, s * Hh / 2, 0), r=0.0008, seg=1)
        b.box('stainless', D, Hh, 0.004, (0, 0, s * W / 2), r=0.0008, seg=1)
        for q in (-1, 1):
            b.box('stainlessH', 0.003, 0.045, W + 0.10, (q * D / 2, s * (Hh / 2 + 0.022), 0), r=0.0008, seg=1)
            b.box('stainless', 0.003, Hh - 0.002, 0.045, (q * D / 2, 0, s * (W / 2 + 0.0265)), r=0.0008, seg=1)
            for k in range(6):
                b.bolt((q * D / 2 + 0.0015 * q, s * (Hh / 2 + 0.022), -0.42 + k * 0.168), 'x' if q > 0 else '-x', 0.007)
    L = W - 0.05
    pitch = 0.0052
    n = int(L / pitch)
    prof = [(0.0055, 0)]
    for i in range(n):
        y = i * pitch
        prof += [(0.0055, y + 0.0012), (0.0162, y + 0.0014), (0.0162, y + 0.0020), (0.0055, y + 0.0022)]
    prof += [(0.0055, L)]
    legs = 9
    dy = 0.114
    for x, sh in ((0.032, 0.0), (-0.032, 0.5)):
        for i in range(legs if sh == 0 else legs - 1):
            y = (i - (legs - 1) / 2 + sh) * dy
            b.rev('element', prof, (x, y, -L / 2), 'z', 22)
            b.hexhead('steel', 0.022, 0.012, (x, y, W / 2 - 0.013), '-z', 0.2)
        for i in range(0, legs - 1, 2):
            y = (i - (legs - 1) / 2 + sh + 0.5) * dy
            if sh and i >= legs - 2:
                continue
            b.ring('element', dy / 2, 0.0055, (x, y, -L / 2 + 0.002), (0, H, 0), math.pi, 16, 12) if False else None
    for z in (-0.16, 0.16):
        b.box('stainless', 0.10, Hh - 0.02, 0.0025, (0, 0, z), r=0.0006, seg=1)
    # terminal box: cast body, machined joint, bolted cover
    zc = W / 2 + 0.10
    b.box('slate', 0.20, 0.92, 0.125, (0, 0, zc - 0.018), r=0.018, seg=5)
    b.box('slate', 0.236, 0.956, 0.016, (0, 0, zc + 0.050), r=0.004, seg=3)
    b.box('machined', 0.2352, 0.9552, 0.0016, (0, 0, zc + 0.0588), r=0.0004, seg=1)
    b.box('slate', 0.236, 0.956, 0.018, (0, 0, zc + 0.0686), r=0.005, seg=3)
    b.box('slate', 0.166, 0.886, 0.016, (0, 0, zc + 0.080), r=0.008, seg=4)
    for i in range(10):
        y = -0.459 + i * 0.102
        for s in (-1, 1):
            b.cap((s * 0.1045, y, zc + 0.0776), 'z', 0.009, 'steel')
    for s in (-1, 1):
        for x in (-0.036, 0.036):
            b.cap((x, s * 0.4645, zc + 0.0776), 'z', 0.009, 'steel')
        b.cyl('slate', 0.02, 0.03, (0, s * 0.47, zc - 0.04), 'y', 0.004, 28)
        for k in range(7):
            b.box('slate', 0.012, 0.012, 0.11, (s * 0.104, -0.36 + k * 0.12, zc - 0.018), r=0.003, seg=2)
    lab(b, 'heater', 0.14, (0, 0.18, zc + 0.0885), metal=0.6, rough=0.35)
    rivets(b, 0.064, 0, (0, 0.18, zc + 0.0888), 'z')
    lab(b, 'warn', 0.13, (0, -0.05, zc + 0.0885))
    for i, x in enumerate((-0.05, 0.05)):
        b.gland((x, -0.46, zc - 0.018), '-y', 0.026, ([(x, -0.66, zc - 0.018), (x - 0.03, -0.72, zc - 0.06), (x - 0.20, -0.735, zc - 0.12 - i * 0.04)], 0.0105))
    b.bolt((0.101, -0.42, zc - 0.05), 'x', 0.008, 'brass')
    return b


# ================================================================= motor
def motor(b, at=(0, 0, 0), R=0.128, L=0.30, shaft=True, box_side=1):
    """IEC foot-mounted TEFC motor. Shaft along +x, drive end at x = +L/2."""
    ox, oy, oz = at

    def P(x, y, z):
        return (ox + x, oy + y, oz + z)

    b.cyl('motor', R - 0.012, L, P(0, 0, 0), 'x', 0.003, 64)
    nf = 44
    for i in range(nf):
        a = TAU * i / nf
        if 0.28 < (a / TAU) % 1 < 0.0:
            continue
        # leave room for the terminal box on top and the feet below
        up = math.sin(a)
        if up > 0.93 or up < -0.90:
            continue
        r = R + 0.004
        b.box('motor', L - 0.012, 0.030, 0.0042, P(0, r * math.sin(a), r * math.cos(a)), (-a + H, 0, 0), 0.0012, 2)
    # end shields
    for s, x in ((1, L / 2), (-1, -L / 2)):
        ax = 'x' if s > 0 else '-x'
        b.rev('motor', [(0, 0), (R + 0.012, 0), (R + 0.014, 0.004), (R + 0.014, 0.018), (R + 0.006, 0.026), (R * 0.72, 0.036), (R * 0.5, 0.050), (R * 0.36, 0.054), (0, 0.054)], P(x - s * 0.004, 0, 0), ax, 64)
        for k in range(4):
            a = TAU * (k + 0.5) / 4
            b.rev('motor', [(0, 0), (0.016, 0), (0.016, 0.024), (0.013, 0.027), (0, 0.027)], P(x, (R + 0.004) * math.sin(a), (R + 0.004) * math.cos(a)), ax, 20)
            b.bolt(P(x + s * 0.027, (R + 0.004) * math.sin(a), (R + 0.004) * math.cos(a)), ax, 0.009)
        for k in range(8):
            a = TAU * (k + 0.25) / 8
            b.box('motor', 0.022, R * 0.42, 0.006, P(x + s * 0.026, R * 0.66 * math.sin(a), R * 0.66 * math.cos(a)), (-a + H, 0, 0), 0.002, 2)
    # fan cowl with grille
    x0 = -L / 2 - 0.030
    b.rev('motor', [(R + 0.014, 0), (R + 0.016, 0.002), (R + 0.016, 0.085), (R + 0.010, 0.096), (R - 0.004, 0.100), (R * 0.90, 0.101)], P(x0, 0, 0), '-x', 64)
    b.rev('motor', [(R * 0.90, 0.0985), (R + 0.012, 0.083), (R + 0.0125, 0.002)], P(x0, 0, 0), '-x', 64)
    for k in range(7):
        b.ring('motor', R * (0.18 + 0.115 * k), 0.0021, P(x0 - 0.100, 0, 0), (0, H, 0), TAU, 48, 8)
    for k in range(4):
        b.box('motor', 0.003, R * 1.8, 0.005, P(x0 - 0.099, 0, 0), (k * math.pi / 4, 0, 0), 0.001, 1)
    b.cyl('dark', R * 0.9, 0.004, P(x0 - 0.05, 0, 0), 'x', 0, 40)
    for k in range(3):
        a = TAU * k / 3 + 0.5
        b.screw(P(x0 - 0.02, (R + 0.016) * math.sin(a), (R + 0.016) * math.cos(a)), 'y', 0.005)
    # terminal box on top
    yb = R + 0.052
    b.box('motor', 0.115, 0.05, 0.10, P(0.03, R + 0.012, 0), r=0.008, seg=3)
    b.box('motor', 0.165, 0.066, 0.150, P(0.03, yb, 0), r=0.012, seg=5)
    b.box('motor', 0.172, 0.008, 0.157, P(0.03, yb + 0.036, 0), r=0.003, seg=2)
    b.box('motor', 0.168, 0.026, 0.153, P(0.03, yb + 0.053, 0), r=0.012, seg=5)
    for sx in (-1, 0, 1):
        for sz in (-1, 1):
            b.cap(P(0.03 + sx * 0.071, yb + 0.066, sz * 0.064), 'y', 0.007)
    # feet
    for x in (-0.088, 0.088):
        for s in (-1, 1):
            b.box('motor', 0.052, 0.018, 0.074, P(x, -R - 0.012, s * 0.112), r=0.004, seg=3)
            b.box('motor', 0.030, 0.062, 0.016, P(x, -R + 0.018, s * 0.092), (s * 0.35, 0, 0), 0.004, 3)
            b.bolt(P(x, -R - 0.003, s * 0.122), 'y', 0.011)
    if shaft:
        b.cyl('machined', 0.019, 0.085, P(L / 2 + 0.085, 0, 0), 'x', 0.0015, 40)
        b.box('machined', 0.055, 0.008, 0.010, P(L / 2 + 0.092, 0.0185, 0), r=0.003, seg=3)
    # lifting eye
    b.ring('steel', 0.016, 0.005, P(-0.115, R + 0.036, 0), (0, H, 0), TAU, 28, 12)
    b.cyl('steel', 0.011, 0.018, P(-0.115, R + 0.013, 0), 'y', 0.002, 24)


# ================================================================= supply fan
def supply_fan():
    b = B('fan')
    # inlet plate with rolled copper inlet cone
    b.plate('galv', rect(1.02, 1.14, 0.004, 2), 0.004, (0.10, 0, 0), (0, H, 0), [circle(0.292, 72)])
    for s in (-1, 1):
        b.box('galv', 0.035, 0.003, 1.02, (0.084, s * 0.5695, 0), r=0.0008, seg=1)
        b.box('galv', 0.035, 1.14, 0.003, (0.084, 0, s * 0.5085), r=0.0008, seg=1)
        for k in range(8):
            b.bolt((0.102, s * 0.548, -0.44 + k * 0.1257), 'x', 0.007)
    cone = [(0.322, 0.0), (0.322, 0.003), (0.300, 0.005), (0.280, 0.013), (0.262, 0.032), (0.251, 0.062), (0.246, 0.100), (0.247, 0.128)]
    inner = [(r - 0.0022, y - 0.0006) for r, y in cone]
    b.rev('copper', cone, (0.104, 0, 0), '-x', 96)
    b.rev('copper', list(reversed(inner)), (0.104, 0, 0), '-x', 96)
    for i in range(12):
        a = TAU * i / 12
        b.bolt((0.104, 0.311 * math.sin(a), 0.311 * math.cos(a)), 'x', 0.006)
    # base frame, pedestal and spring mounts
    yb = -0.52
    for s in (-1, 1):
        b.box('galv', 0.86, 0.004, 0.09, (-0.37, yb, s * 0.30), r=0.001, seg=1)
        for q in (-1, 1):
            b.box('galv', 0.86, 0.05, 0.004, (-0.37, yb + 0.023, s * 0.30 + q * 0.043), r=0.001, seg=1)
    for x in (-0.60, -0.36):
        b.box('galv', 0.10, 0.05, 0.60, (x, yb + 0.030, 0), r=0.003, seg=2)
        for s in (-1, 1):
            b.box('galv', 0.10, 0.30, 0.004, (x, yb + 0.20, s * 0.105), r=0.001, seg=1)
            b.box('galv', 0.10, 0.004, 0.09, (x, yb + 0.35, s * 0.125), r=0.001, seg=1)
    b.box('galv', 0.40, 0.006, 0.29, (-0.48, yb + 0.355, 0), r=0.0015, seg=1)
    for x in (-0.76, 0.0):
        for s in (-1, 1):
            z = s * 0.30
            b.cyl('black', 0.03, 0.006, (x, yb - 0.066, z), 'y', 0.001, 32)
            coilp = [(x + 0.021 * math.cos(t), yb - 0.062 + 0.056 * (t / (TAU * 5.5)), z + 0.021 * math.sin(t)) for t in [TAU * 5.5 * k / 110 for k in range(111)]]
            b.add('red', sweep(coilp, 0.0036, 10))
            b.cyl('steel', 0.027, 0.005, (x, yb - 0.004, z), 'y', 0.001, 32)
            b.nut((x, yb + 0.002, z), 'y', 0.010)
    # motor on the pedestal
    ym = 0.0
    motor(b, (-0.48, ym, 0))
    # nameplate on the visible side
    b.box('motor', 0.115, 0.075, 0.018, (-0.48, 0.0, 0.140), r=0.002, seg=2)
    lab(b, 'motor', 0.104, (-0.48, 0.0, 0.1492), metal=0.6, rough=0.33)
    # cable from the terminal box
    b.gland((-0.45, 0.182, 0.076), 'z', 0.020, ([(-0.47, 0.168, 0.205), (-0.575, 0.10, 0.235), (-0.650, -0.10, 0.225), (-0.672, -0.32, 0.215), (-0.672, -0.455, 0.215)], 0.0085))

    # wheel, separate so that it can turn
    w = B('wheel')
    back = -0.175
    w.rev('gun', [(0.0, 0.0), (0.374, 0.0), (0.375, 0.001), (0.375, 0.004), (0.374, 0.005), (0.0, 0.005)], (back - 0.0025, 0, 0), 'x', 96)
    sh = [(0.254, 0.146), (0.256, 0.128), (0.266, 0.108), (0.288, 0.090), (0.322, 0.078), (0.375, 0.069)]
    w.rev('gun', sh, (back, 0, 0), 'x', 96)
    w.rev('gun', [(r, y - 0.0028) for r, y in reversed(sh)], (back, 0, 0), 'x', 96)
    w.rev('gun', [(0.254, 0.146), (0.254, 0.1432)], (back, 0, 0), 'x', 96)
    w.rev('gun', [(0.375, 0.0662), (0.375, 0.069)], (back, 0, 0), 'x', 96)
    n = 9
    for i in range(n):
        a0 = TAU * i / n

        def blade(u, v, a0=a0):
            r = 0.172 + 0.196 * u
            a = a0 - 0.98 * u ** 0.9
            rr = min(max(r, 0.254), 0.375)
            top = 0.143
            for (r0, y0), (r1, y1) in zip(sh, sh[1:]):
                if r0 <= rr <= r1:
                    top = y0 + (y1 - y0) * (rr - r0) / (r1 - r0)
            top -= 0.002
            if r < 0.254:
                top = 0.10 + 0.034 * ((r - 0.172) / 0.082)
            return (back + 0.0025 + (top - 0.0025) * v, r * math.sin(a), r * math.cos(a))

        w.surf('gun', 22, 3, blade, 0.0032)
    w.rev('steel', [(0, 0), (0.078, 0), (0.078, 0.010), (0.056, 0.014), (0.052, 0.050), (0.049, 0.053), (0.022, 0.053), (0.0195, 0.050), (0.0195, 0.030), (0, 0.030)], (back, 0, 0), 'x', 56)
    for i in range(6):
        a = TAU * i / 6
        w.bolt((back + 0.010, 0.066 * math.sin(a), 0.066 * math.cos(a)), 'x', 0.007)
    for i in range(3):
        a = TAU * i / 3 + 0.3
        w.cap((back + 0.053, 0.036 * math.sin(a), 0.036 * math.cos(a)), 'x', 0.007)
    return b, w


# ================================================================= condenser fan
def condenser_fan():
    b = B('cfan')
    b.plate('panel', rect(1.44, 1.16, 0.008, 3), 0.003, (0, 0.03, 0), (H, 0, 0), [circle(0.488, 96)])
    for s in (-1, 1):
        b.box('panel', 1.44, 0.05, 0.003, (0, 0.006, s * 0.5785), r=0.001, seg=1)
        b.box('panel', 0.003, 0.05, 1.16, (s * 0.7185, 0.006, 0), r=0.001, seg=1)
        for k in range(8):
            b.screw((-0.64 + k * 0.183, 0.0315, s * 0.55), 'y', 0.005)
    bell = [(0.488, -0.13), (0.488, 0.045), (0.494, 0.070), (0.508, 0.090), (0.530, 0.102), (0.556, 0.104), (0.562, 0.098), (0.562, 0.031)]
    b.rev('panel', bell, (0, 0, 0), 'y', 128)
    b.rev('panel', [(r - 0.003 if r < 0.5 else r, y) for r, y in reversed(bell[:3])], (0, 0, 0), 'y', 128)
    # wire guard
    R = 0.535

    def dome(r):
        return 0.108 + 0.045 * (1 - (r / R) ** 2)

    k = 0
    r = 0.055
    while r < R + 0.001:
        b.ring('steel', r, 0.0017, (0, dome(r), 0), (H, 0, 0), TAU, 96 if r > 0.2 else 48, 8)
        r += 0.0245
        k += 1
    for i in range(8):
        a = TAU * i / 8 + 0.12
        pts = [(q * math.cos(a), dome(q) - 0.0034, q * math.sin(a)) for q in [0.03 + (R + 0.012 - 0.03) * t / 14 for t in range(15)]]
        pts.append((pts[-1][0] * 1.004, 0.106, pts[-1][2] * 1.004))
        b.add('steel', sweep(pts, 0.0026, 10))
        b.bolt((0.549 * math.cos(a), 0.104, 0.549 * math.sin(a)), 'y', 0.006)
    b.cyl('steel', 0.034, 0.004, (0, dome(0) - 0.001, 0), 'y', 0.001, 32)
    # motor below the impeller on a spider
    b.cyl('motor', 0.082, 0.17, (0, -0.135, 0), 'y', 0.004, 48)
    for i in range(30):
        a = TAU * i / 30
        b.box('motor', 0.022, 0.15, 0.003, (0.092 * math.cos(a), -0.135, 0.092 * math.sin(a)), (0, -a, 0), 0.0008, 1)
    b.rev('motor', [(0, 0), (0.094, 0), (0.096, 0.004), (0.094, 0.014), (0.05, 0.03), (0, 0.032)], (0, -0.05, 0), 'y', 48)
    b.box('motor', 0.09, 0.075, 0.06, (0.125, -0.15, 0), r=0.008, seg=3)
    for i in range(4):
        a = TAU * i / 4 + 0.4
        b.box('galv', 0.42, 0.034, 0.004, (0.285 * math.cos(a), -0.165, 0.285 * math.sin(a)), (0, -a, 0), 0.001, 1)
    w = B('cwheel')
    w.rev('black', [(0, -0.040), (0.098, -0.040), (0.105, -0.034), (0.105, 0.030), (0.100, 0.040), (0.070, 0.052), (0, 0.058)], (0, 0.012, 0), 'y', 56)
    n = 7
    for i in range(n):
        a0 = TAU * i / n

        def blade(u, v, a0=a0):
            r = 0.095 + 0.385 * u
            chord = 0.175 + 0.045 * math.sin(u * math.pi * 0.9)
            pit = 0.80 - 0.42 * u
            c = (v - 0.42) * chord
            camber = 0.016 * (1 - (2 * v - 1) ** 2)
            tang = c * math.cos(pit) - camber * math.sin(pit)
            y = c * math.sin(pit) + camber * math.cos(pit)
            a = a0 + tang / r + 0.16 * u * u
            return (r * math.cos(a), y + 0.012, r * math.sin(a))

        def solid(u, v, f=blade):
            # aerofoil: go round the section
            t = v * 2
            side = 1 if t <= 1 else -1
            q = t if t <= 1 else 2 - t
            p = Vector(f(u, q))
            th = 0.0085 * (1 - 0.45 * u) * math.sqrt(max(0, q * (1 - q))) * 1.9 * (1.2 - 0.6 * q)
            e = 1e-3
            du = Vector(f(min(1, u + e), q)) - Vector(f(max(0, u - e), q))
            dv = Vector(f(u, min(1, q + e))) - Vector(f(u, max(0, q - e)))
            nn = du.cross(dv).normalized()
            return tuple(p + nn * th * side * 0.5)

        w.surf('black', 22, 36, solid)
        w.box('black', 0.05, 0.03, 0.05, (0.108 * math.cos(a0), 0.006, 0.108 * math.sin(a0)), (0, -a0, 0.0), 0.008, 3)
    return b, w


# ================================================================= compressor
def compressor():
    """Four-cylinder semi-hermetic reciprocating compressor. Shaft along x, motor at +x."""
    b = B('compressor')
    s_ = 'slate'
    # motor housing
    b.cyl(s_, 0.150, 0.36, (0.20, 0, 0), 'x', 0.004, 72)
    for i in range(7):
        b.rev(s_, [(0.149, -0.006), (0.157, -0.004), (0.158, 0), (0.157, 0.004), (0.149, 0.006)], (0.075 + i * 0.044, 0, 0), 'x', 72)
    for x in (0.036, 0.372):
        b.rev(s_, [(0.148, -0.016), (0.171, -0.014), (0.173, -0.010), (0.173, 0.010), (0.171, 0.014), (0.148, 0.016)], (x, 0, 0), 'x', 72)
    b.rev('machined', [(0.1715, -0.0008), (0.1735, -0.0008), (0.1735, 0.0008), (0.1715, 0.0008)], (0.388, 0, 0), 'x', 72)
    b.rev(s_, [(0.173, 0), (0.173, 0.018), (0.170, 0.022), (0.150, 0.026), (0.140, 0.040), (0.105, 0.058), (0.060, 0.066), (0, 0.068)], (0.390, 0, 0), 'x', 72)
    for i in range(12):
        a = TAU * i / 12 + 0.12
        b.bolt((0.412, 0.158 * math.sin(a), 0.158 * math.cos(a)), 'x', 0.010)
    for i in range(6):
        a = TAU * i / 6
        b.box(s_, 0.032, 0.062, 0.009, (0.436, 0.098 * math.sin(a), 0.098 * math.cos(a)), (-a + H, 0, 0), 0.003, 3)
    # crankcase
    b.box(s_, 0.37, 0.285, 0.31, (-0.145, -0.005, 0), r=0.052, seg=8)
    b.box(s_, 0.41, 0.034, 0.36, (-0.135, -0.148, 0), r=0.010, seg=4)
    b.box(s_, 0.38, 0.022, 0.335, (-0.135, -0.118, 0), r=0.010, seg=3)
    for x in (-0.30, -0.19, -0.08, 0.03):
        for z in (-0.165, 0.165):
            b.bolt((x, -0.131, z), 'y', 0.009)
    # front bearing cover
    b.rev(s_, [(0, 0), (0.118, 0), (0.120, 0.003), (0.120, 0.016), (0.116, 0.020), (0.070, 0.024), (0.060, 0.036), (0, 0.040)], (-0.326, 0.0, 0), '-x', 64)
    for i in range(8):
        a = TAU * i / 8 + 0.2
        b.bolt((-0.346, 0.102 * math.sin(a), 0.102 * math.cos(a)), '-x', 0.009)
    # cylinder banks
    for s in (-1, 1):
        t = s * 0.64
        R = Matrix.Translation((-0.145, 0, 0)) @ Matrix.Rotation(t, 4, 'X')

        def add_box(mat, w, h, d, y, z=0, x=0, r=0.004, seg=3):
            b.add(mat, __import__('kit')._rbox(round(w, 6), round(h, 6), round(d, 6), r, seg), R @ Matrix.Translation((x, y, z)))

        add_box(s_, 0.285, 0.13, 0.150, 0.165, r=0.016, seg=4)
        add_box(s_, 0.300, 0.022, 0.172, 0.226, r=0.005)
        add_box('gasket', 0.302, 0.0016, 0.174, 0.2378, r=0.0003, seg=1)
        add_box('machined', 0.304, 0.011, 0.176, 0.2442, r=0.0015, seg=2)
        add_box('gasket', 0.302, 0.0016, 0.174, 0.2505, r=0.0003, seg=1)
        add_box(s_, 0.302, 0.034, 0.174, 0.2683, r=0.006, seg=3)
        add_box(s_, 0.256, 0.034, 0.128, 0.2985, r=0.016, seg=5)
        for k in range(8):
            add_box(s_, 0.0075, 0.022, 0.136, 0.314, x=-0.112 + k * 0.032, r=0.003, seg=2)
        for x in (-0.134, -0.045, 0.045, 0.134):
            for z in (-0.074, 0.074):
                m = R @ Matrix.Translation((x, 0.2853, z))
                d = 0.010
                b.add('steel', lathe([(0, 0), (d * 1.05, 0), (d * 1.05, d * 0.18), (0, d * 0.18)], 26), m)
                rr = d * 1.6 / math.sqrt(3)
                b.add('steel', lathe([(0, 0), (rr, 0), (rr, d * 0.56), (rr * 0.9, d * 0.68), (rr * 0.5, d * 0.68), (rr * 0.47, d * 0.62), (0, d * 0.62)], 6), m @ Matrix.Translation((0, d * 0.18, 0)) @ Matrix.Rotation(rnd.uniform(0, 1), 4, 'Y'))
        # pressure plugs
        m = R @ Matrix.Translation((0.06 * s, 0.322, 0))
        b.add('steel', lathe([(0, 0), (0.0125, 0), (0.0125, 0.010), (0.011, 0.012), (0, 0.012)], 6), m)
    # terminal box
    b.box(s_, 0.13, 0.05, 0.11, (0.205, 0.160, 0), r=0.010, seg=4)
    b.box('black', 0.205, 0.105, 0.175, (0.205, 0.228, 0), r=0.013, seg=5)
    b.box('black', 0.214, 0.018, 0.184, (0.205, 0.284, 0), r=0.006, seg=4)
    for sx in (-1, 1):
        for sz in (-1, 1):
            b.screw((0.205 + sx * 0.092, 0.293, sz * 0.077), 'y', 0.006)
    lab(b, 'danger', 0.066, (0.205, 0.228, 0.0882))
    b.gland((0.3075, 0.225, 0.045), 'x', 0.022, ([(0.44, 0.215, 0.060), (0.475, 0.06, 0.13), (0.47, -0.16, 0.185), (0.40, -0.245, 0.20)], 0.0095))
    b.gland((0.3075, 0.225, -0.045), 'x', 0.016, ([(0.42, 0.21, -0.06), (0.46, 0.05, -0.12), (0.46, -0.18, -0.16)], 0.006))
    # suction service valve with flange, brass body and cap
    b.box(s_, 0.05, 0.085, 0.085, (0.462, 0.040, 0), r=0.012, seg=4)
    b.box('steel', 0.016, 0.092, 0.092, (0.492, 0.040, 0), r=0.006, seg=3)
    for sy in (-1, 1):
        for sz in (-1, 1):
            b.bolt((0.500, 0.040 + sy * 0.033, sz * 0.033), 'x', 0.009)
    b.cyl('brass', 0.030, 0.075, (0.535, 0.040, 0), 'x', 0.004, 36)
    b.hexhead('brass', 0.050, 0.030, (0.535, 0.060, 0), 'y', 0.2)
    b.cyl('brass', 0.017, 0.030, (0.535, 0.100, 0), 'y', 0.002, 28)
    b.hexhead('brass', 0.032, 0.030, (0.535, 0.112, 0), 'y', 0.6)
    b.hexhead('brass', 0.058, 0.026, (0.570, 0.040, 0), 'x', 0.3)
    b.cyl('copper', 0.0285, 0.030, (0.606, 0.040, 0), 'x', 0.002, 36)
    b.pipe('copper', [(0.60, 0.040, 0), (0.70, 0.040, 0), (0.70, 0.42, 0), (0.88, 0.42, 0)], 0.0250, 0.075, 28)
    b.cyl('braze', 0.0272, 0.006, (0.622, 0.040, 0), 'x', 0.002, 32)
    # discharge service valve between the banks
    b.box(s_, 0.075, 0.09, 0.075, (-0.145, 0.205, 0), r=0.012, seg=4)
    b.box('steel', 0.080, 0.013, 0.080, (-0.145, 0.257, 0), r=0.005, seg=3)
    for sx in (-1, 1):
        for sz in (-1, 1):
            b.bolt((-0.145 + sx * 0.029, 0.2635, sz * 0.029), 'y', 0.008)
    b.cyl('brass', 0.022, 0.070, (-0.145, 0.298, 0), 'y', 0.003, 32)
    b.cyl('brass', 0.014, 0.040, (-0.118, 0.300, 0.012), 'x', 0.002, 24)
    b.hexhead('brass', 0.026, 0.026, (-0.104, 0.300, 0.012), 'x', 0.1)
    b.hexhead('brass', 0.046, 0.024, (-0.145, 0.330, 0), 'y', 0.4)
    b.pipe('copper', [(-0.145, 0.350, 0), (-0.145, 0.50, 0), (-0.48, 0.50, 0), (-0.48, 0.70, 0)], 0.0175, 0.060, 24)
    b.cyl('braze', 0.0192, 0.006, (-0.145, 0.366, 0), 'y', 0.002, 28)
    # oil sight glass
    b.rev('steel', [(0.019, 0), (0.036, 0), (0.037, 0.002), (0.037, 0.010), (0.034, 0.013), (0.021, 0.013), (0.019, 0.010)], (-0.235, -0.065, 0.150), 'z', 44)
    b.cyl('oil', 0.0195, 0.004, (-0.235, -0.065, 0.1540), 'z', 0, 36)
    b.cyl('glass', 0.0195, 0.005, (-0.235, -0.065, 0.1590), 'z', 0.0008, 36)
    for i in range(3):
        a = TAU * i / 3 + H
        b.cap((-0.235 + 0.029 * math.cos(a), -0.065 + 0.029 * math.sin(a), 0.163), 'z', 0.004)
    # plugs, oil drain and crankcase heater lead
    b.hexhead('brass', 0.020, 0.012, (-0.06, -0.085, 0.154), 'z', 0.1)
    b.hexhead('steel', 0.024, 0.012, (-0.145, -0.090, 0.154), 'z', 0.5)
    b.cable('rubber', [(-0.06, -0.085, 0.166), (-0.06, -0.10, 0.20), (-0.02, -0.17, 0.215), (0.10, -0.225, 0.21), (0.30, -0.235, 0.205)], 0.0042)
    # nameplate
    b.box(s_, 0.135, 0.086, 0.010, (-0.118, 0.040, 0.155), r=0.003, seg=2)
    lab(b, 'comp', 0.126, (-0.118, 0.040, 0.1602), metal=0.6, rough=0.33)
    # feet, rubber mounts and rails
    for x in (-0.29, 0.31):
        for s in (-1, 1):
            z = s * 0.150
            b.box(s_, 0.085, 0.026, 0.085, (x, -0.168, z), r=0.007, seg=4)
            if x > 0:
                b.box(s_, 0.050, 0.080, 0.018, (x, -0.128, s * 0.122), (s * 0.3, 0, 0), 0.005, 3)
            b.rev('rubber', [(0, 0), (0.030, 0), (0.033, 0.006), (0.028, 0.020), (0.033, 0.034), (0.030, 0.040), (0, 0.040)], (x, -0.222, z), 'y', 36)
            b.nut((x, -0.155, z), 'y', 0.012, 'steel', 0.010)
    for s in (-1, 1):
        z = s * 0.150
        b.box('galv', 0.86, 0.004, 0.060, (0.01, -0.224, z), r=0.001, seg=1)
        for q in (-1, 1):
            b.box('galv', 0.86, 0.045, 0.004, (0.01, -0.246, z + q * 0.028), r=0.001, seg=1)
    return b


# ================================================================= refrigerant line parts
def line_set():
    b = B('valves')
    r = 0.0079
    r2 = 0.0095
    cu = lambda x0, x1, y=0: b.cyl('copper', r2, x1 - x0, ((x0 + x1) / 2, y, 0), 'x', 0, 28)
    b.pipe('copper', [(-0.80, 0.40, 0), (-0.80, 0, 0), (-0.66, 0, 0)], r2, 0.05, 24)

    def joint(x, y=0, ax='x'):
        b.cyl('copper', r2 * 1.16, 0.020, (x, y, 0), ax, 0.0015, 28)
        b.cyl('braze', r2 * 1.24, 0.005, (x + 0.011, y, 0) if ax == 'x' else (x, y + 0.011, 0), ax, 0.0018, 28)

    # ball valve
    joint(-0.668)
    b.hexhead('brass', 0.038, 0.034, (-0.655, 0, 0), 'x', 0.1)
    b.cyl('brass', 0.0245, 0.062, (-0.592, 0, 0), 'x', 0.003, 40)
    b.hexhead('brass', 0.038, 0.034, (-0.528, 0, 0), '-x', 0.1)
    b.cyl('brass', 0.013, 0.036, (-0.592, 0.034, 0), 'y', 0.001, 28)
    b.hexhead('brass', 0.030, 0.034, (-0.592, 0.046, 0), 'y', 0.3)
    b.cyl('brass', 0.0045, 0.030, (-0.560, 0.030, 0), 'y', 0.0005, 16)
    b.hexhead('brass', 0.012, 0.010, (-0.560, 0.042, 0), 'y', 0.3)
    joint(-0.508)
    cu(-0.50, -0.44)
    # filter drier
    R = 0.0385
    b.rev('blue', [(r2, 0), (r2 * 1.5, 0.004), (0.016, 0.016), (0.031, 0.030), (0.0365, 0.037), (R, 0.046), (R, 0.196), (0.0365, 0.205), (0.031, 0.212), (0.016, 0.226), (r2 * 1.5, 0.238), (r2, 0.242)], (-0.435, 0, 0), 'x', 72)
    # wrap label round the shell, facing the viewer
    img, asp = tex('drier')
    b.wrap = (img, R + 0.0003, 0.130, asp, (-0.314, 0, 0))
    joint(-0.440)
    joint(-0.190)
    cu(-0.20, -0.12)
    # sight glass and moisture indicator
    joint(-0.128)
    b.hexhead('brass', 0.030, 0.060, (-0.118, 0, 0), 'x', 0.0)
    b.rev('brass', [(0, 0), (0.0215, 0), (0.0225, 0.002), (0.0225, 0.018), (0.0205, 0.021), (0.0145, 0.021)], (-0.088, 0, 0.004), 'z', 44)
    b.cyl('white', 0.0145, 0.002, (-0.088, 0, 0.0205), 'z', 0, 36)
    b.cyl('indicator', 0.0052, 0.0014, (-0.088, 0, 0.0220), 'z', 0, 28)
    b.cyl('glass', 0.0145, 0.004, (-0.088, 0, 0.0240), 'z', 0.0008, 36)
    joint(-0.046)
    cu(-0.05, 0.05)
    # solenoid valve
    joint(0.046)
    b.box('brass', 0.074, 0.040, 0.044, (0.094, -0.002, 0), r=0.009, seg=5)
    b.cyl('brass', 0.027, 0.016, (0.094, 0.024, 0), 'y', 0.002, 40)
    for sx in (-1, 1):
        for sz in (-1, 1):
            b.cap((0.094 + sx * 0.0165, 0.032, sz * 0.0165), 'y', 0.004)
    b.cyl('steel', 0.0085, 0.080, (0.094, 0.072, 0), 'y', 0.0008, 28)
    b.box('black', 0.046, 0.046, 0.044, (0.094, 0.066, 0), r=0.007, seg=5)
    b.box('steel', 0.050, 0.0025, 0.048, (0.094, 0.0905, 0), r=0.0008, seg=1)
    b.box('steel', 0.050, 0.0025, 0.048, (0.094, 0.0415, 0), r=0.0008, seg=1)
    b.box('black', 0.030, 0.030, 0.026, (0.094, 0.066, 0.034), r=0.004, seg=4)
    b.cyl('black', 0.0085, 0.016, (0.094, 0.047, 0.036), 'y', 0.001, 24)
    b.screw((0.094, 0.066, 0.047), 'z', 0.0032)
    b.cable('rubber', [(0.094, 0.040, 0.036), (0.094, -0.01, 0.052), (0.10, -0.09, 0.060), (0.03, -0.14, 0.055), (-0.10, -0.145, 0.03)], 0.0036)
    b.nut((0.094, 0.092, 0), 'y', 0.006)
    joint(0.142)
    cu(0.14, 0.27)
    # thermostatic expansion valve
    x = 0.310
    joint(0.266)
    b.box('brass', 0.052, 0.062, 0.042, (x, 0.002, 0), r=0.009, seg=5)
    b.hexhead('brass', 0.034, 0.026, (x, -0.029, 0), '-y', 0.2)
    b.cyl('brass', 0.010, 0.016, (x, -0.060, 0), 'y', 0.001, 24)
    b.hexhead('brass', 0.024, 0.024, (x, -0.066, 0), '-y', 0.6)
    b.cyl('stainless', 0.0165, 0.018, (x, 0.040, 0), 'y', 0.0015, 36)
    b.rev('stainless', [(0.0165, 0), (0.030, 0.004), (0.041, 0.011), (0.0425, 0.0135), (0.0425, 0.0165), (0.041, 0.019), (0.031, 0.028), (0.018, 0.032), (0, 0.033)], (x, 0.047, 0), 'y', 64)
    lab(b, 'refr', 0.0, (0, 0, 0)) if False else None
    b.cyl('stainless', 0.0035, 0.010, (x, 0.084, 0), 'y', 0.0005, 14)
    joint(0.352)
    b.pipe('copper', [(0.34, 0, 0), (0.49, 0, 0), (0.49, 0.16, 0)], r2, 0.04, 24)
    # external equaliser
    b.cable('copper', [(x, 0.028, -0.022), (x, 0.03, -0.05), (0.37, 0.10, -0.06), (0.40, 0.24, -0.055), (0.40, 0.345, -0.05)], 0.0032)
    # liquid distributor and capillaries
    b.rev('brass', [(0.0108, 0), (0.0135, 0.004), (0.0135, 0.014), (0.0235, 0.040), (0.0245, 0.044), (0.0245, 0.062), (0.0225, 0.065), (0, 0.065)], (0.49, 0.152, 0), 'y', 44)
    for i in range(8):
        a = TAU * i / 8 + 0.2
        c, s = math.cos(a), math.sin(a)
        b.cable('copper', [(0.49 + 0.016 * c, 0.214, 0.016 * s), (0.49 + 0.019 * c, 0.245, 0.019 * s), (0.49 + 0.050 * c, 0.315, 0.050 * s), (0.545 + 0.055 * c, 0.385 + 0.014 * i, 0.055 * s), (0.70, 0.400 + 0.022 * i, 0.028 * s)], 0.0032, 10, 48)
    # suction line with sensing bulb
    b.pipe('copper', [(-0.34, 0.50, -0.05), (0.28, 0.50, -0.05), (0.28, 0.36, -0.05), (0.74, 0.36, -0.05)], 0.0210, 0.060, 28)
    b.cyl('copper', 0.0072, 0.090, (0.10, 0.5278, -0.05), 'x', 0.003, 24)
    for q in (0.075, 0.125):
        b.rev('stainless', [(0.0222, -0.004), (0.0228, -0.004), (0.0228, 0.004), (0.0222, 0.004)], (q, 0.50, -0.05), 'x', 40)
        b.box('stainless', 0.008, 0.012, 0.016, (q, 0.5335, -0.05), r=0.002, seg=2)
    b.cable('copper', [(x, 0.088, 0), (x, 0.13, 0.004), (0.26, 0.19, 0.03), (0.20, 0.25, 0.02), (0.235, 0.31, 0.02), (0.18, 0.36, 0.03), (0.215, 0.42, 0.01), (0.19, 0.50, -0.02), (0.146, 0.5278, -0.05)], 0.0017, 10, 110)
    return b


def receiver():
    """Horizontal liquid receiver with rotalock valves, sight glasses and relief valve."""
    b = B('receiver')
    R, L = 0.110, 0.62
    prof = [(0, 0), (R * 0.45, 0.006), (R * 0.78, 0.022), (R * 0.95, 0.044), (R, 0.066), (R, 0.066 + L), (R * 0.95, 0.088 + L), (R * 0.78, 0.110 + L), (R * 0.45, 0.126 + L), (0, 0.132 + L)]
    b.rev('slate', prof, (-0.376, 0, 0), 'x', 80)
    for x in (-0.310, 0.310):
        b.rev('slate', [(R, -0.007), (R + 0.0022, -0.004), (R + 0.0026, 0), (R + 0.0022, 0.004), (R, 0.007)], (x, 0, 0), 'x', 80)
    for x in (-0.21, 0.21):
        b.box('slate', 0.050, 0.075, 0.150, (x, -R - 0.012, 0), r=0.004, seg=2)
        b.box('slate', 0.075, 0.008, 0.190, (x, -R - 0.050, 0), r=0.002, seg=2)
        for s in (-1, 1):
            b.bolt((x, -R - 0.046, s * 0.082), 'y', 0.009)
    for x in (-0.24, 0.24):
        b.cyl('slate', 0.022, 0.030, (x, R + 0.008, 0), 'y', 0.002, 32)
        b.hexhead('brass', 0.046, 0.024, (x, R + 0.022, 0), 'y', 0.3)
        b.cyl('brass', 0.019, 0.054, (x, R + 0.072, 0), 'y', 0.003, 32)
        b.cyl('brass', 0.013, 0.05, (x + (0.028 if x > 0 else -0.028), R + 0.074, 0), 'x', 0.001, 24)
        b.hexhead('brass', 0.030, 0.030, (x, R + 0.098, 0), 'y', 0.5)
    b.pipe('copper', [(0.285, R + 0.074, 0), (0.42, R + 0.074, 0), (0.42, R + 0.30, 0)], 0.0095, 0.045, 24)
    b.pipe('copper', [(-0.285, R + 0.074, 0), (-0.42, R + 0.074, 0), (-0.42, R + 0.24, 0)], 0.0127, 0.045, 24)
    for y in (-0.040, 0.040):
        z = math.sqrt(R * R - y * y)
        a = math.asin(y / R)
        m = M((-0.05, y, z), (-a, 0, 0))
        b.add('brass', lathe([(0.012, 0), (0.021, 0), (0.021, 0.010), (0.019, 0.013), (0.012, 0.013)], 40), m @ Matrix.Rotation(H, 4, 'X'))
        b.add('oil' if y < 0 else 'white', cylp(0.012, 0.004, 0, 30), m @ Matrix.Rotation(H, 4, 'X') @ Matrix.Translation((0, 0.006, 0)))
        b.add('glass', cylp(0.012, 0.004, 0.0006, 30), m @ Matrix.Rotation(H, 4, 'X') @ Matrix.Translation((0, 0.0105, 0)))
    b.cyl('brass', 0.013, 0.07, (0.02, R + 0.034, 0), 'y', 0.001, 28)
    b.hexhead('brass', 0.034, 0.024, (0.02, R + 0.030, 0), 'y', 0.2)
    b.cyl('brass', 0.017, 0.055, (0.02, R + 0.082, 0), 'y', 0.002, 32)
    b.hexhead('red', 0.024, 0.014, (0.02, R + 0.108, 0), 'y', 0.2)
    lab(b, 'refr', 0.075, (0.115, 0.0, R + 0.0006), rough=0.4)
    return b


# ================================================================= control panel
def controls():
    """Stainless enclosure with hinged door. Returns enclosure and door (hinge line at the door origin)."""
    b = B('panel')
    W, Hh, D = 0.60, 0.76, 0.21
    t = 0.002
    b.box('stainless', W, Hh, t, (0, 0, -D / 2), r=0.0006, seg=1)
    for s in (-1, 1):
        b.box('stainless', t, Hh, D, (s * W / 2, 0, 0), r=0.0006, seg=1)
        b.box('stainlessH', W, t, D, (0, s * Hh / 2, 0), r=0.0006, seg=1)
        b.box('stainless', 0.016, Hh, t, (s * (W / 2 - 0.008), 0, D / 2), r=0.0006, seg=1)
        b.box('stainlessH', W - 0.0335, 0.016, t, (0, s * (Hh / 2 - 0.008), D / 2), r=0.0006, seg=1)
        for q in (-1, 1):
            b.box('stainless', 0.036, 0.070, 0.003, (s * (W / 2 - 0.05), q * (Hh / 2 + 0.030), -D / 2 - 0.001), r=0.001, seg=1)
            b.bolt((s * (W / 2 - 0.05), q * (Hh / 2 + 0.045), -D / 2 + 0.001), 'z', 0.008)
    # mounting plate
    b.box('white', W - 0.05, Hh - 0.05, 0.0025, (0, 0, -D / 2 + 0.022), r=0.0008, seg=1)
    z0 = -D / 2 + 0.0235
    # wiring duct, slotted
    def duct(x, y, w, h):
        vertical = h > w
        b.box('greyplastic', w, h, 0.004, (x, y, z0 + 0.002), r=0.0006, seg=1)
        b.box('greyplastic', w * (0.98 if vertical else 1), h, 0.0022, (x, y, z0 + 0.060), r=0.0008, seg=1)
        L = h if vertical else w
        n = int(L / 0.0125)
        for i in range(n):
            q = -L / 2 + (i + 0.5) * L / n
            for s in (-1, 1):
                if vertical:
                    b.box('greyplastic', 0.0018, 0.0078, 0.056, (x + s * (w / 2 - 0.001), y + q, z0 + 0.030), r=0.0004, seg=1)
                else:
                    b.box('greyplastic', 0.0078, 0.0018, 0.056, (x + q, y + s * (h / 2 - 0.001), z0 + 0.030), r=0.0004, seg=1)

    xs = 0.245
    duct(-xs, 0, 0.040, 0.68)
    duct(xs, 0, 0.040, 0.68)
    for y in (0.320, 0.130, -0.050, -0.200):
        duct(0, y, 2 * xs - 0.044, 0.034)

    def rail(y):
        b.box('galv', 0.44, 0.035, 0.0015, (0, y, z0 + 0.008), r=0.0004, seg=1)
        b.box('galv', 0.44, 0.0055, 0.0012, (0, y + 0.0148, z0 + 0.0140), r=0.0003, seg=1)
        b.box('galv', 0.44, 0.0055, 0.0012, (0, y - 0.0148, z0 + 0.0140), r=0.0003, seg=1)

    # row 1: circuit breakers
    y = 0.226
    rail(y)
    for i in range(20):
        x = -0.196 + i * 0.0182
        if i in (3, 8):
            continue
        b.box('plastic', 0.0174, 0.084, 0.046, (x, y, z0 + 0.036), r=0.0014, seg=2)
        b.box('plastic', 0.0174, 0.044, 0.022, (x, y, z0 + 0.066), r=0.0014, seg=2)
        b.box('black' if i < 9 else 'blue', 0.009, 0.013, 0.013, (x, y + 0.006, z0 + 0.081), (-0.5, 0, 0), 0.002, 2)
        for q in (-1, 1):
            b.screw((x, y + q * 0.032, z0 + 0.0585), 'z', 0.0036)
    b.box('greyplastic', 0.044, 0.084, 0.060, (0.196, y, z0 + 0.044), r=0.002, seg=2)
    # row 2: contactors with overloads
    y = 0.040
    rail(y + 0.022)
    for i in range(6):
        x = -0.186 + i * 0.054
        b.box('black', 0.045, 0.062, 0.066, (x, y + 0.026, z0 + 0.046), r=0.002, seg=2)
        b.box('greyplastic', 0.045, 0.030, 0.016, (x, y + 0.026, z0 + 0.084), r=0.002, seg=2)
        b.box('black', 0.045, 0.050, 0.060, (x, y - 0.034, z0 + 0.042), r=0.002, seg=2)
        b.cyl('red', 0.0042, 0.006, (x - 0.011, y - 0.034, z0 + 0.074), 'z', 0.0006, 18)
        b.cyl('blue', 0.0055, 0.006, (x + 0.009, y - 0.034, z0 + 0.074), 'z', 0.0006, 18)
        for q in (-0.014, 0, 0.014):
            b.screw((x + q, y + 0.050, z0 + 0.079), 'z', 0.0040)
            b.screw((x + q, y - 0.054, z0 + 0.0725), 'z', 0.0036)
    # row 2 right: safety relay
    b.box('yellow', 0.045, 0.100, 0.105, (0.168, y + 0.004, z0 + 0.060), r=0.002, seg=2)
    b.box('black', 0.041, 0.030, 0.004, (0.168, y + 0.006, z0 + 0.1135), r=0.001, seg=1)
    # row 3: controller and modules
    y = -0.125
    rail(y)
    b.box('greyplastic', 0.125, 0.100, 0.070, (-0.140, y, z0 + 0.044), r=0.003, seg=3)
    b.box('black', 0.110, 0.034, 0.004, (-0.140, y + 0.016, z0 + 0.0800), r=0.001, seg=1)
    for i in range(12):
        b.box('green', 0.0075, 0.012, 0.014, (-0.193 + i * 0.0096, y + 0.043, z0 + 0.0735), r=0.001, seg=1)
        b.box('green', 0.0075, 0.012, 0.014, (-0.193 + i * 0.0096, y - 0.043, z0 + 0.0735), r=0.001, seg=1)
    for i in range(4):
        b.cyl('ledgreen' if i < 2 else 'white', 0.0016, 0.002, (-0.186 + i * 0.008, y - 0.012, z0 + 0.0800), 'z', 0, 12)
    for k in range(3):
        x = -0.046 + k * 0.052
        b.box('plastic', 0.048, 0.100, 0.062, (x, y, z0 + 0.040), r=0.002, seg=2)
        for i in range(8):
            b.box('orange', 0.0040, 0.010, 0.010, (x - 0.0175 + i * 0.005, y + 0.036, z0 + 0.0725), r=0.0008, seg=1)
            b.cyl('ledgreen' if (i * k) % 3 == 0 else 'white', 0.0012, 0.002, (x - 0.0175 + i * 0.005, y + 0.016, z0 + 0.0718), 'z', 0, 10)
    b.box('gun', 0.060, 0.110, 0.095, (0.152, y, z0 + 0.056), r=0.002, seg=2)
    for i in range(7):
        b.box('dark', 0.046, 0.0035, 0.002, (0.152, y - 0.02 + i * 0.008, z0 + 0.1036), r=0, seg=1)
    # row 4: terminals
    y = -0.262
    rail(y)
    for i in range(46):
        x = -0.205 + i * 0.0088
        col = 'yellow' if i in (10, 21, 32, 45) else 'blue' if i in (9, 20, 31) else 'greyplastic'
        b.box(col, 0.0080, 0.056, 0.040, (x, y, z0 + 0.034), r=0.0010, seg=1)
        for q in (-1, 1):
            b.cyl('steel', 0.0026, 0.002, (x, y + q * 0.014, z0 + 0.0542), 'z', 0, 10)
    # wires between the rows and the ducts
    wr = rnd
    def wires(x0, n, dx, y0, y1, zz, cols):
        for i in range(n):
            x = x0 + i * dx
            c = cols[i % len(cols)]
            j = wr.uniform(-0.002, 0.002)
            b.cable(c, [(x, y0, zz), (x, y0 + (y1 - y0) * 0.35, zz + 0.010), (x + j, y1, z0 + 0.045)], 0.0014, 8, 14)
    wires(-0.196, 20, 0.0182, 0.226 - 0.040, 0.146, z0 + 0.054, ['black'])
    wires(-0.196, 20, 0.0182, 0.226 + 0.040, 0.304, z0 + 0.054, ['black', 'red', 'white'])
    for i in range(6):
        wires(-0.200 + i * 0.054, 3, 0.014, 0.092, 0.114, z0 + 0.070, ['red', 'white', 'blue'])
        wires(-0.200 + i * 0.054, 3, 0.014, -0.018, -0.034, z0 + 0.062, ['red', 'white', 'blue'])
    wires(-0.193, 12, 0.0096, -0.125 + 0.050, -0.066, z0 + 0.074, ['orange', 'blue', 'white'])
    wires(-0.193, 12, 0.0096, -0.125 - 0.050, -0.184, z0 + 0.074, ['orange', 'blue'])
    wires(-0.205, 46, 0.0088, -0.262 + 0.028, -0.217, z0 + 0.046, ['black', 'orange', 'white', 'blue'])
    wires(-0.205, 46, 0.0088, -0.262 - 0.028, -0.335, z0 + 0.046, ['black', 'white', 'red'])
    # glands and armoured cables below
    for i in range(5):
        x = -0.20 + i * 0.10
        d = 0.028 if i < 2 else 0.021
        rr = d * 0.42
        b.gland((x, -Hh / 2 - 0.001, -0.02), '-y', d, ([(x, -Hh / 2 - 0.150, -0.022), (x, -Hh / 2 - 0.215, -0.045), (x, -Hh / 2 - 0.245, -0.085), (x, -Hh / 2 - 0.250, -0.122)], rr))
    b.bolt((-W / 2 - 0.001, -0.34, 0.03), '-x', 0.008, 'brass')
    # hinges on the left edge
    for q in (-0.26, 0.26):
        b.cyl('steel', 0.006, 0.055, (-W / 2 - 0.002, q, D / 2 + 0.010), 'y', 0.001, 20)

    # door, hinge line at x = 0
    d = B('door')
    dz = 0.012
    d.box('stainless', W + 0.004, Hh + 0.004, 0.002, (W / 2, 0, dz + 0.010), r=0.0006, seg=1)
    for s in (0, 1):
        d.box('stainless', 0.002, Hh + 0.004, 0.020, (s * (W + 0.004) - 0.001 + (0.001 if s == 0 else -0.001), 0, dz), r=0.0005, seg=1)
    for s in (-1, 1):
        d.box('stainlessH', W + 0.004, 0.002, 0.020, (W / 2, s * (Hh / 2 + 0.001), dz), r=0.0005, seg=1)
        d.box('foam', W - 0.02, 0.012, 0.009, (W / 2, s * (Hh / 2 - 0.010), dz + 0.004), r=0.002, seg=1)
        d.box('foam', 0.012, Hh - 0.02, 0.009, (W / 2 + s * (W / 2 - 0.010), 0, dz + 0.004), r=0.002, seg=1)
    f = dz + 0.0112
    cx = W / 2
    d.box('black', 0.310, 0.205, 0.008, (cx, 0.170, f + 0.003), r=0.004, seg=3)
    d.box('black', 0.290, 0.186, 0.055, (cx, 0.170, dz - 0.022), r=0.004, seg=2)
    d.screen = (TEX + 'hmi.png', 0.274, 0.171, (cx, 0.170, f + 0.0073))
    for i, k in enumerate(('ledgreen', 'ledamber', 'ledred')):
        x = cx - 0.09 + i * 0.09
        d.rev('steel', [(0.0105, 0), (0.0148, 0), (0.0150, 0.001), (0.0150, 0.005), (0.0135, 0.007), (0.0105, 0.007)], (x, -0.005, f), 'z', 36)
        d.rev(k, [(0.0108, 0), (0.0108, 0.008), (0.0095, 0.011), (0.005, 0.0128), (0, 0.0132)], (x, -0.005, f), 'z', 32)
        d.cyl('black', 0.013, 0.04, (x, -0.005, dz - 0.018), 'z', 0.001, 24)
    # selector switch, reset button and rotary isolator
    d.rev('steel', [(0.010, 0), (0.0148, 0), (0.0150, 0.001), (0.0150, 0.006), (0.0135, 0.008), (0, 0.008)], (cx - 0.09, -0.095, f), 'z', 36)
    d.box('black', 0.0075, 0.025, 0.014, (cx - 0.09, -0.095, f + 0.014), (0, 0, -0.7), 0.002, 3)
    d.rev('steel', [(0.010, 0), (0.0148, 0), (0.0150, 0.001), (0.0150, 0.006), (0.0135, 0.008), (0.0105, 0.008)], (cx, -0.095, f), 'z', 36)
    d.cyl('blue', 0.0105, 0.008, (cx, -0.095, f + 0.007), 'z', 0.0012, 32)
    d.box('yellow', 0.068, 0.068, 0.006, (cx + 0.10, -0.110, f + 0.002), r=0.004, seg=3)
    d.cyl('red', 0.024, 0.010, (cx + 0.10, -0.110, f + 0.009), 'z', 0.002, 40)
    d.box('red', 0.016, 0.050, 0.022, (cx + 0.10, -0.110, f + 0.021), (0, 0, 0.0), 0.005, 4)
    lab(d, 'traffo', 0.075, (cx + 0.10, -0.160, f - 0.0004))
    lab(d, 'panelTag', 0.21, (cx, 0.310, f - 0.0004))
    lab(d, 'danger', 0.085, (cx - 0.13, -0.235, f - 0.0004))
    lab(d, 'warn', 0.170, (cx + 0.06, -0.235, f - 0.0004))
    for q in (-0.27, 0.0, 0.27):
        d.cyl('steel', 0.0135, 0.007, (W - 0.026, q, f + 0.002), 'z', 0.0015, 32)
        d.box('dark', 0.004, 0.012, 0.002, (W - 0.026, q, f + 0.0055), (0, 0, 0.3), 0, 1)
    for q in (-0.26, 0.26):
        d.box('steel', 0.040, 0.055, 0.003, (0.020, q, f + 0.0004), r=0.001, seg=1)
    # wiring loom on the inside of the door
    d.cable('rubber', [(cx, 0.09, dz - 0.045), (cx - 0.05, 0.03, dz - 0.05), (cx - 0.16, -0.03, dz - 0.045), (0.05, -0.06, dz - 0.04), (0.0, -0.06, dz - 0.05)], 0.0075)
    return b, d, (-W / 2 - 0.002, 0, D / 2)


# ================================================================= skid, frame and cover
GUARD = 'wire'
W_, TOP, ZD = 3.0, 1.86, 0.62


def skid():
    b = B('skid')
    # channel section rails
    def rail(L, pos, along='x', flip=1):
        h, w, t = 0.150, 0.065, 0.0085
        c = [(0, -h / 2), (w, -h / 2), (w, -h / 2 + t), (t, -h / 2 + t * 1.4), (t, h / 2 - t * 1.4), (w, h / 2 - t), (w, h / 2), (0, h / 2)]
        if flip < 0:
            c = [(-x, y) for x, y in reversed(c)]
        rot = (0, H, 0) if along == 'x' else (0, 0, 0)
        b.plate('skid', c, L, pos, rot)
    for s in (-1, 1):
        rail(W_ + 0.12, (0, 0.075, s * (ZD + 0.012)), 'x', s)
    for x in (-1.5, -0.9, -0.3, 0.3, 0.9, 1.5):
        rail(2 * ZD - 0.01, (x + (0.055 if x < 0 else -0.055), 0.075, 0), 'z', -1 if x < 0 else 1)
    # lifting lugs
    for x in (-1.30, 1.30):
        for s in (-1, 1):
            z = s * (ZD + 0.024)
            pts = [(-0.075, -0.055), (0.075, -0.055), (0.062, 0.02)] + [(0.045 * math.cos(a), 0.035 + 0.045 * math.sin(a)) for a in [k * math.pi / 12 for k in range(13)]] + [(-0.062, 0.02)]
            b.plate('skid', pts, 0.020, (x, 0.080, z + s * 0.004), (0, 0, 0), [circle(0.019, 28, 0, 0.032)])
            b.ring('skid', 0.082, 0.003, (x, 0.05, z - s * 0.004), (0, 0, 0), 0.01, 2, 6)
    # floor plate and earth stud
    b.box('galv', W_, 0.004, 2 * ZD - 0.02, (0, 0.152, 0), r=0.001, seg=1)
    b.box('steel', 0.06, 0.04, 0.006, (1.05, 0.075, ZD + 0.022), r=0.001, seg=1)
    b.nut((1.05, 0.075, ZD + 0.025), 'z', 0.010, 'brass')
    # posts and rails: brushed aluminium section with groove
    def post(L, pos, axis):
        s, g = 0.048, 0.006
        o = [(-s / 2, -s / 2), (s / 2, -s / 2), (s / 2, -g), (s / 2 - 0.004, -g), (s / 2 - 0.004, g), (s / 2, g), (s / 2, s / 2), (-s / 2, s / 2)]
        b.plate('alu', o, L, pos, {'y': (H, 0, 0), 'x': (0, H, 0), 'z': (0, 0, 0)}[axis])
    for x in (-1.476, 0.02, 1.476):
        for s in (-1, 1):
            post(TOP - 0.178, (x, (TOP + 0.130) / 2, s * (ZD - 0.030)), 'y')
    for s in (-1, 1):
        post(W_ - 0.05, (0, TOP - 0.024, s * (ZD - 0.030)), 'x')
        post(W_ - 0.05, (0, 0.178, s * (ZD - 0.030)), 'x')
    for x in (-1.476, 0.02, 1.476):
        post(2 * ZD - 0.12, (x, TOP - 0.024, 0), 'z')
        post(2 * ZD - 0.12, (x, 0.178, 0), 'z')
        for s in (-1, 1):
            for y in (0.178, TOP - 0.024):
                b.box('black', 0.052, 0.052, 0.052, (x, y, s * (ZD - 0.030)), r=0.008, seg=4)
    # bulkhead between the condensing and air handling sections
    b.box('galv', 0.0025, TOP - 0.24, 2 * ZD - 0.11, (0.02, (TOP + 0.154) / 2, 0), r=0.0006, seg=1)
    return b


def latch(b, x, y, z):
    b.box('steel', 0.040, 0.118, 0.004, (x, y, z + 0.002), r=0.003, seg=3)
    b.cyl('steel', 0.0135, 0.010, (x, y + 0.036, z + 0.008), 'z', 0.0015, 32)
    b.box('black', 0.022, 0.100, 0.016, (x, y - 0.004, z + 0.018), r=0.006, seg=5)
    b.cyl('dark', 0.004, 0.002, (x, y + 0.036, z + 0.0265), 'z', 0, 16)


def hinge(b, x, y, z):
    b.cyl('steel', 0.0085, 0.088, (x, y, z + 0.0095), 'y', 0.001, 24)
    for s in (-1, 1):
        b.box('steel', 0.036, 0.080, 0.0035, (x + s * 0.021, y, z + 0.0018), r=0.001, seg=2)
        for q in (-0.026, 0.026):
            b.screw((x + s * 0.025, y + q, z + 0.0035), 'z', 0.0042)


def cover():
    """Doors, end panels, roof, duct collar and intake hood. Lifts off as one piece."""
    b = B('cover')
    zf = ZD + 0.004
    t = 0.045

    def door(cx, w, handles, hinges, h=1.606, cy=1.007):
        b.box('panel', w, h, t, (cx, cy, zf), r=0.0045, seg=4)
        b.box('gasket', w + 0.006, h + 0.006, 0.008, (cx, cy, zf - t / 2 + 0.002), r=0.002, seg=1)
        for y in (0.42, 1.0, 1.60):
            if handles is not None:
                latch(b, cx + handles * (w / 2 - 0.034), y, zf + t / 2)
        for y in (0.36, 1.66):
            if hinges is not None:
                hinge(b, cx + hinges * (w / 2 + 0.003), y, zf + t / 2)
    door(0.395, 0.690, None, None)
    for k in range(9):
        for sx in (-1, 1):
            b.screw((0.395 + sx * 0.328, 0.232 + k * 0.1938, zf + t / 2), 'z', 0.0055)
    for k in range(1, 4):
        for y in (0.232, 1.782):
            b.screw((0.395 - 0.328 + k * 0.164, y, zf + t / 2), 'z', 0.0055)
    # gland plate where the control cables enter
    b.box('stainlessH', 0.50, 0.105, 0.003, (0.375, 0.530, zf + t / 2 + 0.0012), r=0.001, seg=1)
    for i in range(5):
        b.rev('rubber', [(0.010, 0), (0.021, 0), (0.021, 0.004), (0.016, 0.010), (0.010, 0.011)], (0.175 + i * 0.10, 0.530, zf + t / 2 + 0.002), 'z', 28)
        for sy in (-1, 1):
            if i < 4:
                b.bolt((0.225 + i * 0.10, 0.530 + sy * 0.040, zf + t / 2 + 0.0026), 'z', 0.005)
    door(1.105, 0.690, -1, 1)
    lab(b, 'tag', 0.20, (1.17, 1.50, zf + t / 2 + 0.0002))
    lab(b, 'danger', 0.135, (1.17, 1.20, zf + t / 2 + 0.0002))
    lab(b, 'warn', 0.20, (1.17, 1.045, zf + t / 2 + 0.0002))
    lab(b, 'unit', 0.215, (1.17, 0.62, zf + t / 2 + 0.0006), metal=0.6, rough=0.33)
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.add('steel', lathe([(0, 0), (0.0032, 0), (0.0026, 0.0014), (0, 0.0018)], 14), M((1.17 + sx * 0.1005, 0.62 + sy * 0.068, zf + t / 2 + 0.0012), AXIS['z']))
    # back
    for cx in (-0.74, 0.76):
        b.box('panel', 1.42, 1.606, t, (cx, 1.007, -zf), r=0.0045, seg=4)
    # left end: louvred panel
    xl = -W_ / 2 - 0.004
    b.box('panel', t, 1.606, 2 * ZD - 0.13, (xl, 1.007, 0), r=0.0045, seg=4)
    # right end surround
    xr = W_ / 2 + 0.004
    b.box('panel', t, 0.23, 2 * ZD - 0.110, (xr, 0.319, 0), r=0.0045, seg=4)
    b.box('panel', t, 0.17, 2 * ZD - 0.13, (xr, 1.725, 0), r=0.0045, seg=4)
    # intake hood
    hd = 0.47
    b.box('panel', hd * 1.12, 0.003, 1.16, (xr + 0.02 + hd / 2, 1.655, 0), (0, 0, -0.42), 0.001, 1)
    b.box('panel', 0.03, 0.003, 1.16, (xr + 0.012, 1.768, 0), r=0.001, seg=1)
    side = [(0, 1.76), (hd + 0.012, 1.548), (hd + 0.012, 1.44), (0, 0.72)]
    for s in (-1, 1):
        b.plate('panel', side, 0.003, (xr + 0.02, 0, s * 0.580))
        for k in range(5):
            b.screw((xr + 0.034, 0.86 + k * 0.19, s * 0.5815), 'z' if s > 0 else '-z', 0.005)
        b.box('panel', 0.003, 1.05, 0.03, (xr + 0.022, 1.24, s * 0.596), r=0.001, seg=1)
    b.box('panel', 0.003, 0.108, 1.16, (xr + 0.02 + hd + 0.012, 1.494, 0), r=0.001, seg=1)
    # bird mesh in the hood opening
    # roof over the air handling half
    b.box('panel', 1.46, 0.045, 2 * ZD - 0.03, (0.755, TOP + 0.022, 0), r=0.0045, seg=4)
    for s in (-1, 1):
        b.box('panel', 1.50, 0.030, 0.003, (0.755, TOP + 0.030, s * (ZD + 0.018)), r=0.001, seg=1)
    # supply duct collar
    col = [(0.250, 0), (0.250, 0.135), (0.253, 0.138), (0.300, 0.138), (0.302, 0.140), (0.302, 0.145), (0.300, 0.147), (0.246, 0.147), (0.246, 0.0)]
    b.rev('galv', col, (0.52, TOP + 0.044, 0), 'y', 96)
    b.rev('gasket', [(0.250, 0), (0.262, 0), (0.262, 0.006), (0.250, 0.008)], (0.52, TOP + 0.044, 0), 'y', 96)
    b.cyl('dark', 0.246, 0.002, (0.52, TOP + 0.050, 0), 'y', 0, 64)
    for i in range(16):
        a = TAU * i / 16
        b.add('dark', lathe([(0, 0), (0.0055, 0), (0.0055, 0.0004), (0, 0.0004)], 14), M((0.52 + 0.278 * math.cos(a), TOP + 0.191, 0.278 * math.sin(a))))
    # front guard over the condenser coil
    x0, x1, y0, y1 = -1.440, -0.012, 0.235, 1.790
    for x in (x0, x1):
        b.box('panel', 0.040, y1 - y0 + 0.04, 0.030, (x, (y0 + y1) / 2, zf + 0.004), r=0.003, seg=3)
    for y in (y0, y1):
        b.box('panel', x1 - x0 + 0.04, 0.040, 0.030, ((x0 + x1) / 2, y, zf + 0.004), r=0.003, seg=3)
    if GUARD == 'slats':
        # louvred guard: strong enough for a picture where a wire would be thinner than a dot
        for i in range(24):
            y = y0 + 0.055 + (y1 - y0 - 0.11) * i / 23
            b.box('panel', x1 - x0 - 0.03, 0.034, 0.0022, ((x0 + x1) / 2, y, zf + 0.004), (-0.72, 0, 0), 0.0008, 1)
        b.box('panel', 0.022, y1 - y0, 0.004, ((x0 + x1) / 2, (y0 + y1) / 2, zf + 0.0165), r=0.001, seg=1)
    else:
        n = 30
        for i in range(1, n):
            x = x0 + (x1 - x0) * i / n
            b.cyl('stainless', 0.0015, y1 - y0 - 0.03, (x, (y0 + y1) / 2, zf + 0.0145), 'y', 0, 8)
        for i in range(1, 20):
            y = y0 + (y1 - y0) * i / 20
            b.cyl('stainless', 0.0018, x1 - x0 - 0.03, ((x0 + x1) / 2, y, zf + 0.0115), 'x', 0, 8)
    for x in (x0, x1):
        for k in range(5):
            b.screw((x, y0 + 0.08 + k * 0.348, zf + 0.0190), 'z', 0.005)
    return b
