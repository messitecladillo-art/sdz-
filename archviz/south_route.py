"""Supplementary human-eye tour of the south entrance and the east and west courts."""
import bpy,math,random
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from streetlife import Parts,mat
from laixiu import palette
from settings import JOB

def ground_at(scene):
    # Use the height of the top physical paving instead of an assumed global datum.
    surfaces=[]
    for o in scene.objects:
        if o.type!='MESH' or o.hide_render or not any(k in o.name for k in
                ('场地与街廓','主路与校前广场','消防车道','环池步道','南区广场','广场铺装')):continue
        mesh=o.data
        surfaces.append(BVHTree.FromPolygons([o.matrix_world@v.co for v in mesh.vertices],
                           [p.vertices[:] for p in mesh.polygons]))
    def height(x,y):
        hits=[]
        for tree in surfaces:
            pt,n,face,d=tree.ray_cast((x-150,213-y,.44),(0,0,-1),.63)
            if pt is not None and n.z>.4:hits.append(pt.z)
        if not hits:raise RuntimeError(f'No south pavement at {x},{y}')
        return max(hits)
    return height

def shoot(s,cam):
    poses=[
        ((108.78,396.52),(110.45,396.86),(126.42,370.16,5.95)),
        ((126.36,373.98),(125.41,372.08),(118.99,370.34,1.73)),
        ((125.14,361.11),(125.49,358.54),(134.38,300.1,6.24)),
        ((118.81,340.83),(116.15,340.42),(93.6,337.,4.04)),
        ((132.43,364.63),(133.74,362.84),(158.98,363.34,6.42)),
        ((131.51,301.15),(132.12,303.39),(158.03,305.16,6.66))]
    s.frame_set(1);height=ground_at(s)
    for idx,(spec,(a,b,focus)) in enumerate(zip(JOB['south_shots'],poses),1):
        eye=(*a,height(*a))
        c=cam(f"S{idx:02} · "+spec['name'],eye,focus,spec['lens_mm'],spec['f_stop'])
        c['sequence']='south';c['range']=[spec['start'],spec['end']]
        for pt,frame in [(a,spec['start']),(b,spec['end'])]:
            c.location=Vector((pt[0]-150,213-pt[1],1.65+height(*pt)))
            c.keyframe_insert('location',frame=frame)
        for fc in c.animation_data.action.fcurves:
            for k in fc.keyframe_points:k.interpolation='LINEAR'

def avenue(b,m):
    # Tree pits are aligned to the two existing rows, clear of the asphalt.
    a=math.radians(8.5);co,si=math.cos(a),math.sin(a)
    def xy(x,y):return (123+co*x-si*y,370.8+si*x+co*y)
    def panel(x,y,z,w,d,h,col):b.box(*xy(x,y),z,w,d,h,col,a)
    soil=mat('香樟树池 · 湿壤',(.059,.039,.023),0,.87)
    granite=m['stone']
    joints=mat('收边 · 麻石深缝',(.171,.166,.148),0,.67)
    for x,y in [(-7.8,-18.85),(-7.45,-27.4),(-7.55,-38.5),(-7.18,-48.3),(-7.52,-58.9),
                (8.49,-18.22),(8.75,-28.2),(8.46,-39.96),(8.72,-50.57),(8.12,-62.38),
                (-8.24,-72.7),(8.25,-75.1),(-14.56,-6.6),(-17.4,-3.71),(-23,-4.34)]:
        panel(x,y,.069,1.61,1.63,.106,soil)
        for d in (-1,1):
            panel(x+.86*d,y,.098,.117,1.83,.159,granite)
            panel(x,y+.86*d,.098,1.60,.117,.159,granite)
        for j in range(8):
            t=math.pi*j/4
            p=xy(x+.482*math.sin(t),y+.482*math.cos(t))
            b.tube((*p,.113),(*p,.135),.066,joints,7)
    # Individual basalt kerbs and inlaid drainage slots, with open side streets.
    for side in (-1,1):
        for i in range(67):
            y=-13.75-i*.997
            if side<0 and (-13.7<y or -19.5<y<-10 or -45<y<-23):continue
            if side>0 and -28<y<-17:continue
            x=.43+side*4.85
            panel(x,y,.085,.142,.986,.098,granite)
            if i%6==1:
                panel(x,y,.136,.108,.521,.009,m['dark'])
                for k in range(-5,6):panel(x,y+k*.045,.141,.103,.016,.007,m['steel'])
    for x,y in ((-2.94,-14.6),(3.92,-17.84),(-2.87,-40.5),(2.51,-53.2)):
        for r,z,c in ((.365,.073,m['dark']),(.338,.077,m['steel']),(.326,.081,joints)):
            b.tube((*xy(x,y),z-.013),(*xy(x,y),z),r,c,40)
        for k in range(-5,6):
            half=math.sqrt(.299**2-(k*.051)**2)
            panel(x,y+k*.051,.083,2*half,.011,.004,m['dark'])

def prepare(s):
    import south_gate,south_east,south_west
    for module in (south_gate,south_east,south_west):
        if hasattr(module,'prepare'):module.prepare(s)
    bpy.context.view_layer.update()

def build(s):
    import south_gate,south_east,south_west
    c=bpy.data.collections.new('13 南门片区 · 校前街道至东西两院');s.collection.children.link(c)
    for name,func in [('值班室内外',south_gate.make),('文昌苑 · 国际部 · 东庭',south_east.make),
                      ('南苑 · 牌坊与广场',south_west.make),('林荫道 · 树池与排水',avenue)]:
        b=Parts();m=palette();func(b,m)
        if not b.verts:raise ValueError('Missing south geometry for '+name)
        ob=bpy.data.objects.new('南门区 · '+name,b.mesh(name));c.objects.link(ob)
        ob.location=(-150,213,0);ob['sdz_bevel']=True
        print('SDZ SOUTH',name,len(b.verts),len(b.faces),flush=True)
