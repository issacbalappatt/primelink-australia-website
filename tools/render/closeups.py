"""Two extra close-ups for the topic pages: the TX valve and the damper actuator.
Usage: closeups.py test|final"""
from product import *

def cut(it,x0):
    """Shorten the pipes: remove everything left of x0, so the line set ends in a clean pipe end."""
    import bmesh
    for o in [it.ob]+list(it.ob.children_recursive):
        if o.type!='MESH': continue
        bm=bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(x0,0,0),plane_no=(-1,0,0),clear_outer=True)
        bm.to_mesh(o.data); bm.free()

def one(name,w,h,spp,out,thr):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    unit.TEX=unit.TEX.replace(os.sep+'tex'+os.sep, os.sep+'texhi'+os.sep)
    mats=kit.materials(); studio(); world(0.42)
    if name=='tx-valves':
        u=Unit(mats,{'refrigeration-components'}); it,ot=u.fam['refrigeration-components'][:2]
        for o in [ot.ob]+list(ot.ob.children_recursive): o.hide_render=True
        it.home=it.away=(0,1.0,0); u.pose(1)
        cut(it,0.030)
        at=(0.262,1.052,0.0); pos=(0.80,1.30,1.02); foc=(0.315,1.03,0.03); lens=72; f=8.0; r=0.62
    else:
        u=Unit(mats,{'dampers-airflow'}); it=u.fam['dampers-airflow'][0]
        it.home=it.away=(0,1.0,0); u.pose(1,blade=0.72)
        W=0.0; at=(0.0,0.775,0.68); pos=(0.98,1.12,1.78); foc=(0.02,0.76,0.74); lens=68; f=9.0; r=0.95
    lights_product(r)
    cam=Cam(lens); setup(w,h,spp); cam.look(pos,at,(0,0),dof=((Vector(pos)-Vector(foc)).length,f))
    bpy.context.scene.cycles.adaptive_threshold=thr
    bpy.context.view_layer.update()
    shoot(out)

if __name__=='__main__':
    for n in ('tx-valves','damper-actuators'):
        if len(sys.argv)>2 and n not in sys.argv[2].split(','): continue
        if sys.argv[1]=='test': one(n,560,420,14,OUT+f'p_{n}.png',0.05)
        elif not os.path.exists(F+f'part-{n}.png'): one(n,1800,1350,44,F+f'part-{n}.png',0.012)
