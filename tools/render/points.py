"""Project item anchors into the open frame and write them for the website."""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import json
from final import *
bpy.ops.wm.read_factory_settings(use_empty=True)
mats = kit.materials(); u = Unit(mats); cam = Cam()
setup(1600,900,1); u.pose(1); camera(cam,1)
# (object index, local point) for the family label and each item
P={
 'dampers-airflow':[(0,(0,0.632,0.1)),(0,(0.03,0.23,-0.05)),(0,(0.01,-0.30,0.712)),(0,(0.0,0.30,0.545))],
 'filters-air-quality':[(0,(0,0.53,0.1)),(0,(0.048,0.27,0.05)),(0,(-0.012,-0.02,0.55))],
 'coils-heat-exchangers':[(0,(0.1,0.58,0)),(0,(-0.02,0.22,-0.056)),(0,(0.545,0.10,0.0)),(1,(0.30,0.34,0.03))],
 'heaters-electrical':[(0,(0,0.565,0.1)),(0,(0.05,0.17,-0.05)),(0,(0.0,0.02,0.686)),(0,(0.0,-0.49,0.60))],
 'fans-motors':[(0,(0.10,0.57,0.1)),(0,(-0.10,0.27,0.26)),(0,(-0.50,0.02,0.149)),(0,(0.10,-0.19,0.18)),(1,(0.0,0.115,0.52))],
 'compressors':[(0,(-0.02,0.30,0.05)),(0,(-0.118,0.04,0.161)),(0,(-0.05,0.143,0.216)),(0,(0.25,0.24,0.088)),(0,(-0.235,-0.065,0.163))],
 'refrigeration-components':[(1,(0.12,-0.03,0.105)),(0,(-0.30,0.024,0.033)),(0,(-0.088,0.0,0.026)),(0,(0.094,0.060,0.047)),(0,(0.31,0.062,0.040)),(1,(-0.20,0.04,0.104))],
 'controls-instrumentation':[(0,(0.02,0.38,0.0)),(0,(-0.14,-0.11,0.0)),(0,(-0.02,0.05,0.0)),(0,(0.02,0.23,0.0)),(0,(0.0,-0.42,-0.02))],
}
sc=bpy.context.scene; out={}
for k,pts in P.items():
    its=u.fam[k]; r=[]
    for oi,p in pts:
        w=its[oi].ob.matrix_world @ C(p)
        q=world_to_camera_view(sc,cam.o,w); r.append([round(q.x,4),round(1-q.y,4)])
    out[k]={'crop':[round(x,4) for x in CROPS[k]],'label':r[0],'items':r[1:]}
json.dump(out,open(_W + 'final/points.json','w'),indent=1)
for k,v in out.items(): print(k,v)
