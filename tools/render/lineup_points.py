"""Positions for src/data/lineup-points.json and the close-up regions for lineup.py crops. usage: lineup_points.py"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import sys; sys.argv = ['x', 'none']
exec(open(os.path.join(_H, 'lineup.py')).read().split("if __name__ == '__main__':")[0])
import numpy as np
SLUG = {'conveyors': 'conveyor-parts', 'wear-parts': 'crusher-screen-earthmoving-parts', 'bearings': 'bearings-drives', 'hydraulics': 'hydraulics-pneumatics', 'pumps': 'pumps', 'valves': 'valves-flanges-gaskets', 'electrical': 'electrical-ex-equipment', 'instruments': 'process-instruments', 'data-centres': 'data-centre-equipment', 'hvac': 'hvac-refrigeration'}
ANCHOR = {'conveyors': (-0.30, 0.50, -0.45), 'hvac': (-0.10, 1.875, 0.0), 'data-centres': (0.0, 2.02, 0.20), 'valves': (0.0, 0.62, 0.0), 'instruments': (0.0, 0.40, 0.0), 'electrical': (0.12, 0.22, 0.09), 'hydraulics': (0.36, 0.115, 0.03), 'pumps': (-0.10, 0.030, 0.262), 'bearings': (0.0, 0.020, 0.262), 'wear-parts': (-0.10, 0.030, 0.16)}
g, cam = scene_all()
sc = bpy.context.scene
def view(o, p):
    w = world_to_camera_view(sc, cam.o, o.matrix_world @ C(p)); return [round(w.x, 4), round(1 - w.y, 4)]
def crop(o, m=1.30):
    x0, y0, x1, y1 = o; w = max(m * (x1 - x0), m * (y1 - y0) * 1.5 * 9 / 16); h = w * 16 / 9 / 1.5
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; a = min(max(0, cx - w / 2), 1 - w); b = min(max(0, cy - h / 2), 1 - h)
    return [round(v, 4) for v in (a, b, a + w, b + h)]
g.pose(1); camera(cam, 1); out = outline(g, cam)
hm = bpy.data.objects['hmi']; c = sum((Vector(v) for v in hm.bound_box), Vector()) / 8; cl = T.inverted() @ (g.ob['hvac'].matrix_world.inverted() @ hm.matrix_world @ c)
HV = [None, (-0.74, 1.93, 0.0), (-0.95, 1.10, 0.640), tuple(cl), (1.80, 1.35, 0.30)]
res = {}
for n, o in g.ob.items():
    pts = HV if n == 'hvac' else json.loads(o['pts'])
    k = crop(out[n]); mid = [round((k[0] + k[2]) / 2, 4), round((k[1] + k[3]) / 2, 4)]
    res[SLUG[n]] = dict(crop=k, label=view(o, ANCHOR[n]), items=[view(o, p) if p else mid for p in pts], marked=[bool(p) for p in pts])
json.dump({SLUG[n]: res[SLUG[n]]['crop'] for n in g.ob}, open(os.path.join(_H, 'lineup-crops.json'), 'w'))
B = []
for i in range(0, 57):
    g.pose(i / 56); camera(cam, i / 56); a = outline(g, cam)['all']; B.append([i / 56, a[0] * 1600, a[1] * 900, a[2] * 1600, a[3] * 900])
np.save(_W + 'flow/bounds-lineup.npy', np.array(B))
ends = [dict(cx=round((b[1] + b[3]) / 3200, 4), cy=round((b[2] + b[4]) / 1800, 4), w=round((b[3] - b[1]) / 1600, 4), h=round((b[4] - b[2]) / 900, 4)) for b in (B[0], B[-1])]
json.dump(dict(groups=res, closed=ends[0], open=ends[1]), open(_W + 'lineup-points.json', 'w'), indent=1)
print(json.dumps(ends)); print({k: v['crop'] for k, v in res.items()}); print(len([o for o in bpy.data.objects if o.type == 'MESH']), 'objects')
