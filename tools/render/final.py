"""Final renders. Usage: final.py closed|open|crops|seq [start step]. Skips files that exist."""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import sys
from scene import *
F=_W + 'final/'
os.makedirs(F+'seq',exist_ok=True)
def crop(cx, cy, w):
    """1.5:1 region of the open frame, kept inside it."""
    h = w * 16 / 9 / 1.5
    x0 = min(max(0, cx - w / 2), 1 - w)
    y0 = min(max(0, cy - h / 2), 1 - h)
    return (x0, y0, x0 + w, y0 + h)


CROPS = {
    'dampers-airflow': crop(0.8765, 0.643, 0.317),
    'filters-air-quality': crop(0.810, 0.612, 0.285),
    'coils-heat-exchangers': crop(0.735, 0.603, 0.290),
    'heaters-electrical': crop(0.648, 0.592, 0.300),
    'fans-motors': crop(0.470, 0.252, 0.366),
    'compressors': crop(0.266, 0.708, 0.200),
    'refrigeration-components': crop(0.430, 0.757, 0.262),
    'controls-instrumentation': crop(0.137, 0.482, 0.215),
}


def todo(p): return not os.path.exists(p)
if __name__=='__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = kit.materials(); u = Unit(mats); studio(); world(); lights(); cam = Cam()
    for job in sys.argv[1].split(','):
        if job=='closed' and todo(F+'closed.png'):
            setup(2880,1620,80); bpy.context.scene.cycles.adaptive_threshold=0.012
            u.pose(0); camera(cam,0); shoot(F+'closed.png')
        if job=='open' and todo(F+'open.png'):
            setup(2880,1620,40); bpy.context.scene.cycles.adaptive_threshold=0.015
            u.pose(1,spin=2.2); camera(cam,1); shoot(F+'open.png')
        if job=='crops':
            for k,c in CROPS.items():
                if todo(F+f'crop-{k}.png'):
                    W=int(1800/(c[2]-c[0])); setup(W,int(W*9/16),34); bpy.context.scene.cycles.adaptive_threshold=0.015
                    u.pose(1,spin=2.2); camera(cam,1); shoot(F+f'crop-{k}.png',c)
        if job=='seq':
            n=56; a,st=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (0,1)
            setup(1600,900,16); bpy.context.scene.cycles.adaptive_threshold=0.03
            for i in range(a,n,st):
                q=F+f'seq/{i:03d}.png'
                if todo(q):
                    p=i/(n-1); u.pose(p,spin=p*2.2); camera(cam,p); shoot(q)
