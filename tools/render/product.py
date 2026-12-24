"""One part family on its own, for product pages, and two macro shots.
Usage: product.py test|final name,name"""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import json
from scene import *
F=_W + 'final/'

# slug: item index to show, local rotation, camera direction (y-up), extra options
SHOTS={
 'compressors': dict(i=0, cam=(0.95,0.62,2.6), lens=70),
 'coils-heat-exchangers': dict(i=0, rot=(0,-0.62,0), cam=(0.35,0.55,2.7), lens=70),
 'fans-motors': dict(i=0, cam=(-1.35,0.62,2.6), lens=70),
 'controls-instrumentation': dict(i=0, cam=(0.62,0.30,2.6), lens=75, door=1.0, fill=0.84),
 'refrigeration-components': dict(i=0, cam=(0.42,0.62,2.6), lens=75, extra=(1,(-0.02,-0.435,0.24)), fill=0.86),
 'dampers-airflow': dict(i=0, rot=(0,-0.86,0), cam=(0.10,0.52,2.6), lens=70, blade=0.72),
 'filters-air-quality': dict(i=0, rot=(0,-0.98,0), cam=(0.10,0.46,2.6), lens=70),
 'heaters-electrical': dict(i=0, rot=(0,-0.42,0), cam=(0.45,0.42,2.6), lens=70),
}
# points to mark on the product shot, local to the object
MARKS={
 'compressors':[(-0.118,0.04,0.161),(0.205,0.228,0.088),(0.535,0.05,0.03),(-0.235,-0.065,0.163)],
 'coils-heat-exchangers':[(-0.10,0.18,0.058),(0.548,0.02,0.01),(-0.655,0.41,0.038),(0.521,0.545,0.080)],
 'fans-motors':[(-0.48,0.0,0.150),(-0.178,0.24,0.20),(0.08,0.50,0.40),(-0.568,-0.140,0.125)],
 'controls-instrumentation':[(-0.14,-0.11,0.0),(-0.05,0.05,0.0),(0.0,0.23,0.0),(0.0,-0.42,-0.02)],
 'refrigeration-components':[(-0.314,0.02,0.038),(-0.088,0.0,0.026),(0.094,0.066,0.047),(0.31,0.062,0.040),(0.49,0.19,0.022)],
 'dampers-airflow':[(0,-0.30,0.712),(0.078,0.601,0.0),(0.02,0.10,0.10),(0.0,0.285,0.55)],
 'filters-air-quality':[(0.050,-0.435,0.16),(0.048,0.27,0.10),(-0.012,-0.02,0.55)],
 'heaters-electrical':[(0,0.18,0.690),(0.036,0.23,0.1),(0.1045,-0.255,0.684),(0.0,-0.52,0.60)],
}


def lights_product(r):
    k=(r/1.0)**2
    area('key',(-2.6*r,3.4*r,3.4*r),(0,0.3*r,0),(2.6*r,2.0*r),300*k,(1.0,0.975,0.945))
    area('top',(0.3*r,4.2*r,-0.3*r),(0,0,0),(4.0*r,2.4*r),190*k,(0.97,0.985,1.0))
    area('right',(4.2*r,1.8*r,1.6*r),(0,0.3*r,0),(0.7*r,2.8*r),120*k,(0.94,0.97,1.0))
    area('rimL',(-3.6*r,1.9*r,-2.6*r),(0,0.3*r,0),(0.6*r,2.8*r),190*k,(0.92,0.96,1.0))
    area('rimR',(3.4*r,2.4*r,-2.8*r),(0,0.3*r,0),(2.0*r,0.6*r),150*k)
    area('wall',(0,12.0,-5.0),(0,0,-11.0),(30,5.0),1900)


def bounds(u,it,cam):
    sc=bpy.context.scene; xs=[];ys=[]
    for o in [it.ob]+list(it.ob.children_recursive):
        if o.type!='MESH': continue
        n=len(o.data.vertices)
        for i in range(0,n,max(1,n//900)):
            q=world_to_camera_view(sc,cam.o,o.matrix_world@o.data.vertices[i].co); xs.append(q.x); ys.append(q.y)
    return min(xs),max(xs),min(ys),max(ys)


def cloud(it,limit=4000):
    """World-space sample of the visible vertices."""
    import numpy as np
    out=[]
    for o in [it.ob]+list(it.ob.children_recursive):
        if o.type!='MESH': continue
        n=len(o.data.vertices); a=np.empty(n*3); o.data.vertices.foreach_get('co',a); a=a.reshape(-1,3)[::max(1,n//limit)]
        m=np.array(o.matrix_world); out.append(a@m[:3,:3].T+m[:3,3])
    return np.concatenate(out)


def floor_y(it):
    return float(cloud(it,200000)[:,2].min())


def shot(slug,w,h,spp,out,aspect=4/3,fill=0.80,thr=0.012):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    d=SHOTS[slug]; mats=kit.materials(); u=Unit(mats,{slug}); it=u.fam[slug][d['i']]
    ex=d.get('extra'); keep=[it]+([u.fam[slug][ex[0]]] if ex else [])
    for other in u.items:
        if other not in keep:
            for o in [other.ob]+list(other.ob.children_recursive): o.hide_render=True
    studio(); world(0.42)
    # put the part on the floor
    it.home=it.away=(0,0,0); it.hr=it.ar=d.get('rot',(0,0,0))
    u.pose(1,spin=0.5,door=d.get('door'),blade=d.get('blade'))
    if ex:
        k=keep[1]; k.home=k.away=ex[1]; k.hr=k.ar=(0,0,0); u.pose(1,spin=0.5)
    lift=-min(floor_y(k) for k in keep)+0.0015
    if slug=='controls-instrumentation': lift+=0.10
    it.home=it.away=(0,lift,0)
    if ex: keep[1].home=keep[1].away=(ex[1][0],ex[1][1]+lift,ex[1][2])
    u.pose(1,spin=0.5,door=d.get('door'),blade=d.get('blade'))
    fill=d.get('fill',fill); cam=Cam(d['lens']); setup(w,h,spp); bpy.context.scene.cycles.adaptive_threshold=thr
    # frame it
    import numpy as np; ps=np.concatenate([cloud(k,200000) for k in keep]); lo=ps.min(0).tolist(); hi=ps.max(0).tolist()
    c=((lo[0]+hi[0])/2,(lo[2]+hi[2])/2,-(lo[1]+hi[1])/2)
    n=Vector(d['cam']).normalized(); dist=4.0; sx=sy=0
    for _ in range(8):
        cam.look(tuple(Vector(c)+n*dist),c,(sx,sy)); bpy.context.view_layer.update()
        bb=[bounds(u,k,cam) for k in keep]; x0,x1,y0,y1=min(b[0] for b in bb),max(b[1] for b in bb),min(b[2] for b in bb),max(b[3] for b in bb)
        m=max((x1-x0)/fill,(y1-y0)/(fill*0.96)); dist*=m
        sx+=((x0+x1)/2-0.5); sy+=((y0+y1)/2-0.485)*h/w
    cam.look(tuple(Vector(c)+n*dist),c,(sx,sy)); bpy.context.view_layer.update()
    lights_product(max(hi[0]-lo[0],hi[2]-lo[2],0.8)*0.95)
    pts=[]
    for p in MARKS[slug]:
        q=world_to_camera_view(bpy.context.scene,cam.o,it.ob.matrix_world@C(p)); pts.append([round(q.x,4),round(1-q.y,4)])
    fn=F+'product-points.json'; D=json.load(open(fn)) if os.path.exists(fn) else {}
    D[slug]=pts; json.dump(D,open(fn,'w'),indent=1)
    shoot(out)


def macro(name,w,h,spp,out):
    """Close-ups with shallow focus: motor nameplate, and the bolted Ex heater box."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    unit.TEX=_W + 'texhi/'
    mats=kit.materials(); studio(); world(0.40)
    if name=='nameplate':
        u=Unit(mats,{'fans-motors'}); it,ot=u.fam['fans-motors']; ot.ob.hide_render=True
        for o in ot.ob.children_recursive: o.hide_render=True
        it.home=it.away=(0,1.0,0); u.pose(1,spin=0.3)
        at=(-0.462,0.996,0.150); pos=(-0.60,1.075,0.62)
        lights_product(0.75)
        cam=Cam(85); setup(w,h,spp); cam.look(pos,at,(0,0),dof=((Vector(pos)-Vector((-0.48,1.0,0.150))).length,7.0))
        marks=[(-0.5130,0.0220),(-0.4545,-0.0265),(-0.5130,0.0025),(-0.4690,0.0220)]
    else:
        u=Unit(mats,{'heaters-electrical'}); it=u.fam['heaters-electrical'][0]
        it.home=it.away=(0,1.0,0); u.pose(1)
        at=(0.050,1.066,0.690); pos=(0.66,1.30,1.60)
        lights_product(0.85)
        cam=Cam(70); setup(w,h,spp); cam.look(pos,at,(0,0),dof=((Vector(pos)-Vector((0.02,1.05,0.690))).length,7.0))
    bpy.context.scene.cycles.adaptive_threshold=0.012
    bpy.context.view_layer.update()
    if name=='nameplate':
        W=0.104; A=0.51266; cx,cy,cz=-0.48,0.0,0.1500
        cells={'frame':(0.755,0.095,0.938,0.225),'output':(0.0697,0.2438,0.5154,0.4066),'supply':(0.5154,0.2438,0.7725,0.4066),'mounting':(0.0697,0.4066,0.2518,0.5693),'ex':(0.0697,0.5693,0.5154,0.732),'serial':(0.5154,0.732,0.9303,0.8948)}
        out_={}
        for k,(a,b,c,d) in cells.items():
            poly=[]
            for fx,fy in ((a,b),(c,b),(c,d),(a,d)):
                q=world_to_camera_view(bpy.context.scene,cam.o,it.ob.matrix_world@C((cx+(fx-0.5)*W,cy+(0.5-fy)*W*A,cz)))
                poly.append([round(q.x,4),round(1-q.y,4)])
            out_[k]=poly
        json.dump(out_,open(F+'nameplate-fields.json','w')); print(out_)
    shoot(out)


if __name__=='__main__':
    mode,names=sys.argv[1],sys.argv[2].split(',')
    for n in names:
        if n in SHOTS:
            if mode=='test': shot(n,560,420,14,OUT+f'p_{n}.png',thr=0.05)
            elif not os.path.exists(F+f'part-{n}.png'): shot(n,1800,1350,30,F+f'part-{n}.png',thr=0.015)
        else:
            if mode=='test': macro(n,800,500,20,OUT+f'p_{n}.png')
            elif not os.path.exists(F+f'macro-{n}.png'): macro(n,2000,1250,40,F+f'macro-{n}.png')
