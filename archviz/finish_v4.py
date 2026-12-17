"""Last field studies. New study geometry is detached. The underground garage
also needs a cut through a buried background plate at z = -0.87."""
import bpy, json, random
from math import sin,cos,pi
from streetlife import Parts,mat
import side_stair_v4,water_lane_v4,inside_turn_v4
from extension_v4 import SHIFT

MODULES=(side_stair_v4,water_lane_v4,inside_turn_v4)
VIEWS={
 'cd_exit':('成达楼 · 科创中心回望双柱玻璃门',(132.72,107.68,2.334),(137.69,107.84,2.658),20.),
 'sill_red':('白砖外廊 · 俯看红格内院',(625+SHIFT-6.956,1205+3.263,-90+15.91),
             (625+SHIFT+6.42,1205+11.82,-90+4.68),21.)}
for module in MODULES:
    for k,(title,p,q,f) in module.VIEWS.items():
        assert k not in VIEWS and p[2]<-40 and p[0]>500
        VIEWS[k]=(title,(p[0]+SHIFT,*p[1:]),(q[0]+SHIFT,*q[1:]),f)

def clipped_trees(s):
    # Drooping foliage along the lobes of each clipped crown in P108/P363.
    root=next(o for o in s.objects if o.get('unit_key')=='dstone')
    rng=random.Random(363)
    m=[mat('垂枝 · '+str(j),rgb,0,.53) for j,rgb in enumerate(
        ((.024,.072,.014),(.021,.112,.023),(.031,.14,.021),(.054,.189,.031),(.099,.231,.043)))]
    b=Parts()
    for j in range(18):
        a=j*2.4;l=.222+.25*j/18
        x,y,z=l*cos(a),l*sin(a),.94-.37*j/18
        for strand in range(18 if j<10 else 28):
            theta=a+rng.uniform(-1.97,1.97)
            dx,dy=cos(theta),sin(theta)
            top=z+(.153+j*.007)*rng.uniform(.94,1.19)
            length=rng.uniform(.27,.49) if j<10 else rng.uniform(.44,.68)
            bend=rng.uniform(.207,.284)
            for leaf in range(10):
                f=(leaf+rng.random())/10
                reach=sin(min(1.,f*1.988)*pi/2)*bend+rng.uniform(-.027,.025)
                xx=x+dx*reach;yy=y+dy*reach;zz=top-f*length
                k=rng.choice(m[1:] if leaf<4 else m)
                r=.052-.022*f
                b.add([(xx-dy*r,yy+dx*r,zz),(xx,yy,zz+.028),
                       (xx+dy*r,yy-dx*r,zz),(xx+.046*dx,yy+.046*dy,zz-.068),
                       (xx+.019*dx,yy+.019*dy,zz-.021)],
                      [(0,1,4),(1,2,4),(2,3,4),(3,0,4)],k)
    me=b.mesh('英语课程基地 · 修剪树冠的垂枝')
    for i,(x,y,h) in enumerate([(-2.43,6.1,2.09),(-1.48,3.48,2.31),(-6.62,2.99,2.48),(-3.81,8.64,.72)]):
        o=bpy.data.objects.new(me.name,me);root.users_collection[0].objects.link(o);o.parent=root
        o.location=(x,-y,0);o.scale=(h,h,h);o['arch_no_bevel']=True;o['revision_module']='corners_v4'
    return 4,len(me.polygons)*4

def install(s,col):
    import views_v2
    inv=json.loads(s['sdz_field_v4'])
    existing=set(json.loads(s['sdz_field_views']))
    assert not existing.intersection(VIEWS)
    for mod in MODULES:
        before={o.as_pointer() for o in s.objects}
        features=mod.build(s);meshes=[]
        for o in s.objects:
            if o.as_pointer() in before:continue
            o['revision_module']=mod.__name__
            if not o.parent:
                assert o.location.z<-40 and o.location.x>340,(o.name,tuple(o.location))
                o.location.x+=SHIFT;o['workbench_root']=True
            if o.type=='MESH':meshes.append(o)
        inv[mod.__name__]=dict(features=features,meshes=len(meshes),faces=sum(len(o.data.polygons) for o in meshes))
    # The eastern city plate passes through the service garage between its
    # ceiling lights and the camera. Remove just the underground overlap.
    import service_v4
    bg=next(o for o in s.objects if o.type=='MESH' and '周边城市衬景' in o.name)
    area=sum(p.area for p in bg.data.polygons)
    cuts=service_v4._clip(bg)
    removed=area-sum(p.area for p in bg.data.polygons)
    if cuts!=1 or abs(removed-598.18)>.35:
        raise ValueError(('Unexpected background cut',cuts,removed))
    inv['service_v4']['features']['backdrop_cut_m2']=round(removed,2)
    nm,nf=clipped_trees(s)
    inv['corners_v4']['meshes']+=nm;inv['corners_v4']['faces']+=nf
    inv['corners_v4']['features']['clipped_crowns']=nm
    s['sdz_field_v4']=json.dumps(inv,ensure_ascii=False,sort_keys=True)
    s['sdz_field_views']=json.dumps(sorted(existing.union(VIEWS)))
    bpy.context.view_layer.update()
    views_v2.install(s,col,entries=VIEWS)
    print('SDZ SUPPLEMENT',len(inv),sorted(VIEWS),flush=True)
