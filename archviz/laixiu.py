"""Lai Xiu elevation based on city media photographs 14 and 15 (October 2021).

Replaces inherited coarse street-side topology before window carving. Coordinates are
plan metres. The number and spacing of supports and hidden landings remain estimates.
"""
import bpy,bmesh,math,random
from math import sin,cos,pi
from streetlife import Parts,mat
from classrooms import cuboids

def erase(ob,indices):
    if not indices:raise ValueError('No inherited geometry matched '+ob.name)
    bm=bmesh.new();bm.from_mesh(ob.data);bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm,geom=[bm.verts[i] for i in indices],context='VERTS')
    bm.to_mesh(ob.data);bm.free();ob.data.update()

def prepare(s):
    def owner(label):return next(o for o in s.objects if o.type=='MESH' and label in o.name)
    block=owner('来秀楼 · 南向外廊');boxes=cuboids(block)
    # Identify primitive boundaries by the original slab dimensions, then strip the
    # complete old gallery and entrance. Preserve classroom faces and roof equipment.
    def slab(y,z):
        return next(i for i,lo,hi,m in boxes if hi[0]-lo[0]>58 and
                    abs(213-lo[1]-y)<.002 and abs(lo[2]-z)<.002)
    a,b,c=slab(220.2,0),slab(220.30,19.2),slab(221.475,19.36)
    parapet=slab(220.03,19.38)
    assert 0<a<b<parapet<c<len(block.data.vertices)
    erase(block,list(range(a,b))+list(range(parapet,parapet+8))+list(range(c,len(block.data.vertices))))
    over=owner('跨路过街廊与文体楼')
    first=next(i for i,lo,hi,m in cuboids(over) if abs(hi[0]-lo[0]-9.35)<.005 and
               abs(hi[1]-lo[1]-38)<.005 and abs(lo[2])<.001)
    erase(over,range(first))
    old=owner('通廊网架与外墙分缝')
    erase(old,[v.index for v in old.data.vertices if v.co.x+150>110 and 211.4<213-v.co.y<222.1])
    rails=owner('外廊扶手与排窗细部')
    erase(rails,[v.index for v in rails.data.vertices if 219.95<213-v.co.y<220.2])
    # Shift the three inherited flower boxes and their linked hedges together.
    props=owner('宣传橱窗、花箱与立柱')
    def offset(x,y):
        if not (98.5<x<130 and 222.5<y<224.05):return (0,0)
        k=round((x-102.4)/11.74)
        return ((-5.84,-5.34,-.35)[k],(-.81,-.81,3.59)[k])
    for v in props.data.vertices:
        dx,dy=offset(v.co.x+150,213-v.co.y)
        v.co.x+=dx;v.co.y-=dy
    props.data.update()
    for ob in list(s.objects):
        if ob.type!='MESH' or not ob.data.name.startswith('~'):continue
        x=ob.location.x+150;y=213-ob.location.y
        dx,dy=offset(x,y);ob.location.x+=dx;ob.location.y-=dy
        if 122<x<129 and 229.9<y<230.1:
            ob.location.x-=14.5;ob.location.y-=2.5
        # Image 15 has an uninterrupted view along the curb to the name pier.
        # Keep the cedar at the plaza edge, clear of that sightline.
        if abs(x-134.9)<.1 and abs(y-235.6)<.1:
            ob.location.x-=9.3;ob.location.y-=2.1
    bpy.context.view_layer.update()
    print('SDZ LAIXIU stripped old frontal stair, fascia, frames and bridge',flush=True)

def palette():
    m={}
    for key,title,rgb,metal,rgh in [
        ('blue','雾蓝方砖',(.336,.453,.575),0,.34),
        ('ivory','象牙白面砖',(.761,.728,.642),0,.37),
        ('base','米黄石材',(.516,.44,.34),0,.39),
        ('steel','钝银栏杆',(.371,.414,.42),.75,.26),
        ('stone','磨砂花岗石',(.325,.33,.316),0,.53),
        ('dark','深灰铝材',(.061,.071,.081),.61,.34),
        ('paper','海报纸',(.785,.786,.708),0,.62),
        ('red','宣传红',(.522,.043,.028),0,.41),
        ('cyan','橱窗蓝',(.021,.23,.424),0,.39),
        ('glass','连桥 @ 幕墙玻璃',(.14,.29,.31),0,.04),
        ('gold','黄铜金字',(.384,.173,.031),.83,.412),
        ('joint','瓷砖分格槽',(.165,.207,.224),0,.43),
        ('black','信息带',(.018,.022,.025),.09,.42)]:
        m[key]=mat('来秀楼 · '+title,rgb,metal,rgh)
    m['blue']['sdz_surface']='水洗面砖';m['ivory']['sdz_surface']='水洗面砖'
    m['base']['sdz_surface']='池岸湖石';m['stone']['sdz_surface']='池岸湖石'
    m['blue']['sdz_square_tile']=.098
    return m

def entrance(b,m):
    # Independent front plane, hung above a long sideways stair. The silver
    # horizontal strip is far above the level of the first gallery.
    x=116.95;y=224.55
    b.box(x,y,6.562,5.10,1.136,12.90,m['blue'])
    b.box(x,y,1.014,5.153,1.175,1.80,m['base'])
    for j in range(7):b.box(x-2.167+j*.7223,225.141,1.011,.009,.009,1.79,m['joint'])
    for z in (3.62,7.76,11.76):
        b.box(x,y,z,5.126,1.156,.174,m['ivory'])
        b.box(x,225.132,z-.114,5.12,.012,.025,m['joint'])
    for j in range(4):
        b.box(x-1.91+j*1.273,225.122,7.42,.014,.011,10.99,m['joint'])
    b.box(129.45,y,12.38,20.,1.136,1.26,m['blue'])
    b.box(127.0,222.036,11.864,24.99,4.04,.229,m['ivory'])
    for k in range(8):
        b.box(120.1+k*2.61,225.131,12.375,.018,.018,1.24,m['joint'])
    b.box(126.94,y,13.055,25.27,1.167,.082,m['ivory'])
    for j in range(31):
        x=114.52+j*.829
        b.tube((x,224.948,13.081),(x,224.948,13.42),.019,m['steel'],10)
        b.box(x,224.948,13.1,.083,.074,.018,m['steel'])
    b.tube((114.49,224.948,13.42),(139.42,224.948,13.42),.032,m['steel'],12)
    # Round end column and rectangular secondary support to the lower entry canopy.
    b.tube((139,y,.065),(139,y,12.99),.554,m['base'],48)
    for i in range(15):
        z=.82*i+.28
        b.tube((139,y,z),(139,y,z+.017),.557,m['stone'],48)
    b.box(124.47,221.68,7.788,10.10,3.89,.248,m['ivory'])
    b.box(124.47,223.627,7.639,10.10,.246,.558,m['blue'])
    b.box(125.56,220.88,4.19,.59,.60,6.93,m['ivory'])
    b.box(125.56,220.88,.657,.648,.653,1.10,m['base'])
    for x in (120.7,123.8,126.9):
        b.tube((x,222.52,7.632),(x,222.52,7.69),.106,m['steel'],18)
    for x in (114.66,119.23):
        b.box(x,222.07,9.5,.25,4.294,.38,m['blue'])
    # Roofed walkway to the east teaching wing. Two thin decks, glazing set
    # back behind the sign beam and a separate, open upper steel pergola.
    x0=140.70;x1=151.20;w=x1-x0;mid=(x0+x1)/2
    b.box(mid,219.27,7.54,w,5.63,.714,m['ivory'])
    b.box(mid,222.098,7.99,w,.183,.95,m['blue'])
    b.box(mid,222.206,7.502,w,.071,.063,m['steel'])
    for yy in (216.57,221.94):
        b.box(mid,yy,8.36,w,.208,.925,m['ivory'])
        b.box(mid,yy,10.14,w,.014,2.623,m['glass'])
        for z in (8.862,10.802,11.43):
            b.box(mid,yy,z,w,.091,.073,m['steel'])
        for j in range(12):
            b.box(x0+j*w/11,yy,10.17,.059,.103,2.635,m['dark'])
    b.box(mid,219.33,11.615,w,5.71,.336,m['ivory'])
    b.box(145.15,223.246,12.358,12.193,2.911,1.306,m['blue'])
    b.box(145.15,221.11,11.654,12.193,6.07,.211,m['ivory'])
    for i in range(6):
        x=x0+.5+i*1.88
        for yy in (218.38,220.35):b.tube((x,yy,7.149),(x,yy,7.198),.083,m['steel'],14)
    b.box(mid,218.92,15.572,w,5.698,.326,m['ivory'])
    b.box(mid,221.77,15.894,w,.345,1.012,m['ivory'])
    b.box(mid,218.22,13.467,w,.016,3.607,m['glass'])
    for i in range(14):b.box(x0+i*w/13,218.22,13.52,.071,.122,3.582,m['steel'])
    for z in (12,14.83,15.242):b.box(mid,218.22,z,w,.14,.078,m['steel'])
    for j in range(5):
        x=x0+w*(j+.5)/5
        for side in (-1,1):
            b.tube((x,224.02,13.05),(x+side*.915,221.87,16.37),.024,m['steel'])
            b.tube((x+side*.915,221.87,16.37),(x+side*.915,221.87,19.43),.024,m['steel'])
    for k in range(18):b.box(x0+w*k/17,216.09,19.432,.084,11.67,.114,m['steel'])
    for k in range(18):b.box(mid,210.39+k*.671,19.503,w+.27,.056,.066,m['steel'])
    for x in [x0,mid,x1]:b.box(x,216.06,19.361,.254,11.85,.24,m['ivory'])
    b.box(mid,221.93,19.381,w+.26,.49,.254,m['ivory'])

def build(s):
    import laixiu_steps,laixiu_facade
    col=bpy.data.collections.new('12 来秀楼 · 夕照立面与挑檐');s.collection.children.link(col)
    pal=palette()
    for key,label,rgb in [('blue','银灰釉面小方砖',(.543,.565,.584)),
                          ('ivory','暖白小方砖',(.786,.749,.661))]:
        tile=pal[key]=mat('来秀楼 · '+label,rgb,0,.34)
        tile['sdz_surface']='水洗面砖';tile['sdz_square_tile']=.093
    pal['floor']=__import__('details_v2').terrazzo('来秀楼 · 走廊水磨石')
    pal['steel']=mat('来秀楼 · 拉丝不锈钢细管',(.628,.654,.66),.865,.223)
    for label,fn in [('南廊与西侧开敞楼梯间',laixiu_facade.make),
                     ('横向大阶与石压顶',laixiu_steps.make),('银灰砖门架与跨路通廊',entrance)]:
        batch=Parts();fn(batch,pal)
        name='来秀楼 · '+label
        ob=bpy.data.objects.new(name,batch.mesh(name));col.objects.link(ob)
        ob.location=(-150,213,0);ob['sdz_bevel']=True
        ob['依据']='丹阳融媒校庆照片 14 / 15。遮挡部分按入口接续关系推定。'
    letters=[]
    for ob in list(s.objects):
        if ob.name.startswith(('字 · 来','字 · 秀','字 · 楼')) and abs(ob.location.x+33.06)<.06:
            i='来秀楼'.index(ob.name[4]);ob.location=(-33.05,213-225.166,11.202-i*1.446)
            ob.scale.x*=.831;ob.scale.y*=.783;ob.scale.z*=5.35
            ob.data=ob.data.copy();ob.data.materials.clear();ob.data.materials.append(pal['gold'])
            letters.append(ob.name)
    if len(letters)!=3:raise RuntimeError(letters)
    s['laixiu_revision']='实拍及校庆图 14/15。沿外墙分段上行，东圆柱、高挑梁、独立连廊。'
    print('SDZ LAIXIU completed',letters,flush=True)
