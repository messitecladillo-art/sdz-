"""South-entry campus court, municipal photos 08, 21, 26 and georeferenced roof image.

prepare(scene) runs on the original scene before botany.apply. make(parts, mats)
adds the surveyed exterior details in map coordinates. The park outside the east
boundary and the two high-rise tower footprints belong to the baseline model.
"""
from math import atan2, ceil, cos, degrees, dist, pi, radians, sin


class Frame:
    def __init__(self,x,y,angle):
        self.x,self.y,self.ang=x,y,radians(angle)
        self.c,self.s=cos(self.ang),sin(self.ang)

    def point(self,u,v,z=0):
        return (self.x+self.c*u-self.s*v,self.y+self.s*u+self.c*v,z)

    def local(self,x,y):
        x,y=x-self.x,y-self.y
        return x*self.c+y*self.s,-x*self.s+y*self.c

    def box(self,b,u,v,z,w,d,h,m):
        b.box(*self.point(u,v,z),w,d,h,m,self.ang)


HALL=Frame(162.75,306.8,98.5)
DINING=Frame(187.2,370.4,8.5)
BRIDGE=Frame(161.2,342.1,95.4)
COURT=Frame(199.5,315.,8.5)
FENCE=[(135,374.3),(149,376.7),(153,387.3),(215,396.5)]
PARKED=[(-20.0,-12.78,1),(-16.5,-12.85,3),(-11.95,-12.85,0),
        (13.65,-12.67,3),(-13.7,-1.55,3),(-13.59,4.95,2),
        (-2.08,-.64,0),(.08,-.60,2),(3.29,-.55,0),(-5.35,4.56,0)]


def wall_parts():
    keys=set()
    for p,q in zip(FENCE,FENCE[1:]):
        count=int(dist(p,q)//5)+1
        for z in (.05,1.78):
            keys.add((round((p[0]+q[0])/2,3),round((p[1]+q[1])/2,3),z))
        for j in range(count):
            u=j/count
            for z in (0.,1.98):
                keys.add((round(p[0]+u*(q[0]-p[0]),3),round(p[1]+u*(q[1]-p[1]),3),z))
    return keys


def _erase_boxes(ob,predicate):
    """Each original, unwelded box has two opposite four-vertex cap faces."""
    import bmesh
    me=ob.data
    idx=set()
    for face in me.polygons:
        k=face.index
        if len(face.vertices)!=4 or k+1>=len(me.polygons):continue
        i=min(face.vertices)
        if set(face.vertices)!=set(range(i,i+4)):continue
        if set(me.polygons[k+1].vertices)!=set(range(i+4,i+8)):continue
        a=[me.vertices[n].co for n in range(i,i+8)]
        low,top=a[0].z,a[4].z
        if top<=low or any(abs(p.z-low)>.0002 for p in a[:4]):continue
        if any(abs(p.z-top)>.0002 for p in a[4:]):continue
        x=150+sum(p.x for p in a[:4])/4
        y=213-sum(p.y for p in a[:4])/4
        if predicate(x,y,low,top):idx.update(range(i,i+8))
    if not idx:raise ValueError('South replacement did not match '+ob.name)
    mesh=bmesh.new();mesh.from_mesh(me);mesh.verts.ensure_lookup_table()
    bmesh.ops.delete(mesh,geom=[mesh.verts[i] for i in sorted(idx)],context='VERTS')
    mesh.to_mesh(me);mesh.free();me.update()
    return len(idx)//8


def _hall_old(x,y,z,top):
    u,v=HALL.local(x,y)
    return (12.84<z<13.58 or (abs(u)<.02 and abs(v+1.75)<.02 and top>12.) or
            (3.64<v<4.27 and z>=1.08 and abs(u)<14 and top<12))


def _dining_old(x,y,z,top):
    u,v=DINING.local(x,y)
    return ((abs(u)<.01 and abs(v)<.01 and .04<z<.06 and 7.69<top<7.73)
            or (-29.19<u<-28.20 and abs(v)<10.94 and z<7.70))


def _bridge_old(x,y,z,top):
    u,v=BRIDGE.local(x,y)
    return abs(u)<12.61 and abs(v)<2.92 and 4.47<z<8.42


def prepare(scene):
    import bpy
    if scene.get('sdz_southeast_prepared'):return
    def owner(tag):return next(o for o in scene.objects if o.type=='MESH' and tag in o.name)
    keys=wall_parts()
    def old_wall(x,y,z,top):
        return (round(x,3),round(y,3),round(z,3)) in keys
    results={}
    for label,check in [('场地与街廓',old_wall),('西立面玻璃门厅',_hall_old),
                        ('高层与裙房',_dining_old),('玻璃连桥与辅房',_bridge_old)]:
        results[label]=_erase_boxes(owner(label),check)
    group=bpy.data.collections.new('南门东部 · 内庭车辆与种植')
    scene.collection.children.link(group)
    def put(kind,name,u,v,z,size,ang):
        me=bpy.data.meshes[kind]
        ob=bpy.data.objects.new(name,me);group.objects.link(ob)
        x,y,_=COURT.point(u,v)
        ob.location=(x-150,213-y,z);ob.rotation_euler.z=-radians(8.5+ang)
        ob.scale=(size,)*3
    for i,(u,v,k) in enumerate(PARKED):
        put('~car'+str(k),'内庭停车 · %02d'%i,u,v,.172,1.,90 if i%3 else 270)
    for i,(u,v,scale) in enumerate([(22.8,-5.25,.53),(23.9,.6,.61),(23.5,7.,.55)]):
        put('~cam'+str(i%3),'内庭绿岛 · %02d'%i,u,v,.325,scale,53*i)
    scene['sdz_southeast_prepared']=True
    print('SDZ SOUTH EAST original boxes replaced',results,flush=True)
    return results


def _court(b,m):
    f=COURT
    # Orthogonal bays on the pale tiled court. Sparse occupancy follows the aerial.
    for v in (-13.,-.65,4.7):
        for j in range(12):
            u=-21.+2.55*j
            for edge in (-1,1):
                f.box(b,u,v+edge*1.79,.171,.065,.86,.016,m['paper'])
        for j in range(11):
            u=-19.725+2.55*j
            for edge in (-1,1):
                f.box(b,u,v+edge*2.19,.172,2.52,.064,.014,m['paper'])
    # An elongated planting island with a rounded return at both ends.
    poly=[]
    for v,base_angle in [(-5.05,pi),(6.55,0.)]:
        for j in range(17):
            ang=base_angle+j*pi/16
            poly.append((24.3+3.45*cos(ang),v+3.45*sin(ang)))
    n=len(poly)
    ring=[f.point(u,v,z) for z in (.166,.32) for u,v in poly]
    b.add(ring,[tuple(range(n,2*n)),tuple(reversed(range(n)))]+
          [(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)],m['stone'])
    soil=[f.point(24.3+(u-24.3)*.929,.75+(v-.75)*.975,.324) for u,v in poly]
    b.add(soil,[tuple(range(n))],m['earth'])
    for k in range(3):
        v=-4.8+5.4*k
        f.box(b,26.68,v,.324,.205,4.85,.02,m['stone'])
    # Paired stone wheel stops only at the outside row.
    for j in range(11):
        for dx in (-.69,.69):
            f.box(b,-19.72+j*2.55+dx,-15.04,.238,.46,.205,.145,m['stone'])


def _fence(b,m):
    for index,(p,q) in enumerate(zip(FENCE,FENCE[1:])):
        length=dist(p,q)
        f=Frame(*p,degrees(atan2(q[1]-p[1],q[0]-p[0])))
        bays=ceil(length/2.7);pitch=length/bays
        f.box(b,length/2,0,.148,length,.265,.168,m['stone'])
        for j in range(bays):
            u=j*pitch
            f.box(b,u,0,.897,.085,.085,1.42,m['steel'])
            f.box(b,u,0,1.618,.108,.108,.046,m['steel'])
            for z in (.36,1.455):
                f.box(b,u+pitch/2,0,z,pitch,.052,.049,m['steel'])
            bars=ceil(pitch/.145)
            for k in range(1,bars):
                f.box(b,u+pitch*k/bars,0,.94,.026,.033,1.32,m['steel'])


def _gallery(b,m):
    f=BRIDGE
    # The bridge in photo 21 has clear glazing over a narrow sill. Keep clear
    # pedestrian height and a drive between the two intermediate column bents.
    f.box(b,.57,0,4.605,26.32,5.22,.27,m['ivory'])
    f.box(b,.57,0,8.03,26.40,5.54,.32,m['ivory'])
    f.box(b,.57,0,8.215,26.30,5.39,.056,m['stone'])
    for u in (-9.05,1.9,11.74):
        f.box(b,u,0,4.365,.41,5.22,.31,m['ivory'])
        for v in (-1.91,1.91):
            f.box(b,u,v,2.23,.39,.42,4.31,m['ivory'])
            f.box(b,u,v,.223,.48,.51,.29,m['stone'])
            f.box(b,u,v,4.242,.54,.57,.31,m['ivory'])
    left,right=-12.46,13.65
    for v in (-2.48,2.48):
        f.box(b,(left+right)/2,v,4.9,right-left,.20,.35,m['ivory'])
        for k in range(15):
            u=left+(right-left)*k/14
            f.box(b,u,v,6.49,.067,.112,2.84,m['dark'])
            if k<14:
                pitch=(right-left)/14
                f.box(b,u+pitch/2,v,6.495,pitch-.071,.014,2.832,m['glass'])
        for z in (5.095,6.02,7.34,7.88):
            f.box(b,(left+right)/2,v,z,right-left,.108,.061,m['dark'])
        vin=v*.908
        for z in (5.43,5.78):
            b.tube(f.point(left,vin,z),f.point(right,vin,z),.024,m['steel'],8)
        for k in range(30):
            u=left+(right-left)*k/29
            b.tube(f.point(u,vin,4.75),f.point(u,vin,5.78),.017,m['steel'],7)


def _lobby(b,m):
    f=HALL
    def box(x0,x1,y0,y1,z0,z1,mat):
        f.box(b,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,mat)
    # Recess the solid core behind the doors, with daylight at its far exit.
    for x0,x1 in [(-23.85,-9.55),(7.72,23.85)]:
        box(x0,x1,-7.125,3.625,1.10,13.03,m['ivory'])
    box(-9.55,7.72,-7.1,3.64,1.1,1.245,m['stone'])
    box(-9.55,7.72,-7.1,-3.82,4.59,4.86,m['ivory'])
    box(-9.55,7.72,-7.1,-4.31,8.2,8.41,m['ivory'])
    for u in (-8.4,-3.49,2.2,6.64):
        f.box(b,u,-3.97,7.92,.23,.25,6.15,m['ivory'])
    for z in (5.87,9.43):
        b.tube(f.point(-9.5,-3.94,z),f.point(7.67,-3.94,z),.03,m['steel'])
    # White outer ring and recessed roof slats over the curtain wall.
    for x0,x1,y0,y1 in [(-25,-9.55,-7.765,8.025),(7.72,25,-7.765,8.025),
                           (-9.55,7.72,-7.765,3.08),(-9.55,7.72,7.10,8.025)]:
        box(x0,x1,y0,y1,12.86,13.31,m['ivory'])
        box(x0+.013,x1-.013,y0+.013,y1-.013,13.31,13.51,m['stone'])
    for i in range(44):
        u=-9.43+17.03*i/43
        f.box(b,u,5.09,13.255,.094,4.09,.145,m['ivory'])
    for v in (3.20,6.98):
        f.box(b,-.915,v,13.23,17.37,.113,.16,m['steel'])
    # Faceted glazing separated by dark aluminium and a genuinely open doorway.
    cuts=[-9.55,-7.83,-6.1,-4.36,-2.63,-.91,.82,2.55,4.28,6.01,7.72]
    rows=[1.245,4.16,6.57,8.96,11.41]
    for j,(za,zb) in enumerate(zip(rows,rows[1:])):
        for i,(l,r) in enumerate(zip(cuts,cuts[1:])):
            if j==0 and 4<=i<=6:continue
            box(l+.027,r-.027,3.693,3.707,za+.025,zb-.025,m['glass'])
    for i,u in enumerate(cuts):
        lo=4.16 if i in (5,6) else 1.24
        f.box(b,u,3.72,(11.44+lo)/2,.064,.121,11.44-lo,m['dark'])
    for z in rows[1:]:
        f.box(b,-.915,3.72,z,17.30,.126,.065,m['dark'])
    for u,direction in [(-2.63,1),(2.55,-1)]:
        hinge=f.point(u,3.72);g=Frame(hinge[0],hinge[1],98.5-25*direction)
        g.box(b,direction*.73,0,2.69,1.46,.018,2.83,m['glass'])
        for x in (0.,1.46*direction):
            g.box(b,x,0,2.69,.055,.085,2.9,m['dark'])
        for z in (1.255,4.131):
            g.box(b,direction*.73,0,z,1.49,.080,.064,m['dark'])
        b.tube(g.point(1.28*direction,.088,2.04),g.point(1.28*direction,.088,2.6),.023,m['steel'])
    for i in range(8):
        u=-8.75+2.12*i
        f.box(b,u,7.33,12.85,.135,.135,.029,m['paper'])


def _podium(b,m):
    f=DINING
    def box(x0,x1,y0,y1,z0,z1,mat):
        f.box(b,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,mat)
    box(-24.72,28.30,-11.,11.,.05,7.71,m['dark'])
    box(-28.30,-24.72,-11.,-6.72,.05,7.71,m['dark'])
    box(-28.30,-24.72,8.77,11.,.05,7.71,m['dark'])
    box(-28.67,-24.69,-7.28,9.1,.093,.194,m['stone'])
    box(-28.63,-24.7,-7.35,9.1,3.50,3.82,m['dark'])
    # Recessed solid corner, subdivided coating and graphite fascia of the refectory.
    for i in range(4):
        for j in range(5):
            box(-28.48,-28.30,-10.99+i*1.09,-9.92+i*1.09,
                .13+j*1.50,1.608+j*1.5,m['graphite'])
    for z0,z1 in [(3.18,4.10),(7.18,7.69)]:
        box(-29.16,-28.26,-6.74,11.06,z0,z1,m['graphite'])
    for z0,z1 in [(.15,.41),(3.12,3.19),(7.11,7.19)]:
        box(-28.92,-28.36,-6.74,11.05,z0,z1,m['dark'])
    widths=[-6.72,-5.06,-3.42,-1.77,-.12,1.53,3.18,4.83,6.48,8.13,9.78,11.03]
    for i,(a,c) in enumerate(zip(widths,widths[1:])):
        for lo,hi in [(.42,3.12),(4.10,7.12)]:
            if lo<1 and -3.5<a<1.6:continue
            box(-28.84,-28.822,a+.035,c-.035,lo,hi,m['glass'])
        box(-28.875,-28.758,a-.029,a+.029,4.10,7.12,m['dark'])
        if not -3.2<a<2.0:box(-28.875,-28.758,a-.029,a+.029,.41,3.11,m['dark'])
        for z in (5.29,6.28):
            box(-28.88,-28.75,a,c,z-.028,z+.028,m['dark'])
        if i in (1,4,8):
            # Shallow projected top-hung lights; dark metal side stays.
            q=[f.point(-28.87,a+.08,6.25),f.point(-28.87,c-.08,6.25),
               f.point(-29.09,c-.08,5.73),f.point(-29.09,a+.08,5.73)]
            b.add(q,[(0,1,2,3)],m['glass'])
            for j in range(4):b.tube(q[j],q[(j+1)%4],.017,m['dark'],7)
    for z in (4.34,4.90):
        b.tube(f.point(-28.893,-6.68,z),f.point(-28.893,10.95,z),.02,m['steel'])
    for k in range(83):
        y=-6.62+17.48*k/82
        b.tube(f.point(-28.89,y,4.33),f.point(-28.89,y,4.90),.009,m['steel'],6)
    # Entry doors sit in the shaded second plane below the existing gilt name.
    for a,c in [(-3.42,-1.78),(-1.72,-.11),(.00,1.53),(1.59,3.15)]:
        box(-26.93,-26.91,a,c,.22,3.08,m['glass'])
        for y in (a,c):box(-26.96,-26.89,y-.023,y+.023,.21,3.10,m['dark'])
        b.tube(f.point(-27.02,c-.14,.94),f.point(-27.02,c-.14,1.48),.018,m['steel'])
    for y in (-6.05,8.19):
        f.box(b,-29.00,y,.53,.61,1.14,.76,m['ivory'])
        for k in range(12):
            f.box(b,-29.315,y-.415+k*.075,.55,.018,.024,.48,m['stone'])
        f.box(b,-28.94,y,.124,.79,1.37,.14,m['stone'])
def make(b,m):
    """Fill one streetlife.Parts. No object is created by this geometry pass."""
    from streetlife import mat
    m=dict(m)
    m['earth']=mat('南院 · 绿岛树下土壤',(.092,.105,.049),0,.96)
    m['graphite']=mat('文昌苑 · 深灰铝板',(.083,.098,.106),.42,.34)
    from south_v2 import corrected_lobby
    _gallery(b,m);_fence(b,m);_court(b,m);corrected_lobby(b,m,_lobby);_podium(b,m)
