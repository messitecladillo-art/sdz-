"""Reading-gallery ridge, white hill stairs and the winged stone animal.

Survey x increases east, y increases south. The three sculpture coordinates and
hidden sides of the ridge are inferred from adjacent photographs, not surveyed.
"""
from bisect import bisect_right
from collections import defaultdict
from functools import lru_cache
from math import atan2, ceil, cos, dist, floor, hypot, pi, sin, sqrt
from random import Random

Z=7.11
YC=275.50
BEAST=(64.2,270.56)
TAU=2*pi
COL='15 笔架山 · 实拍复原'


def old_ground(x,y):
    d=((x-66)/37.5)**2+((y-YC)/21.65)**2
    return -.015+max(0,1-d)**1.49*(7.6+1.18*cos((x-52)*.212)+.3*sin(y*.37)*cos(x*.194))


def ease(t):
    t=min(1,max(0,t))
    return t*t*(3-2*t)


def spline(points):
    result=[]
    a=[points[0]]+points+[points[-1]]
    for j in range(1,len(a)-2):
        for k in range(12):
            t=k/12
            result.append(tuple(.5*(2*v+(-u+w)*t+(2*u-5*v+4*w-z)*t*t+
                                    (-u+3*v-3*w+z)*t**3) for u,v,w,z in zip(*a[j-1:j+3])))
    return result+[points[-1]]


class Route:
    def __init__(self,name,points,width,levels,rail):
        self.name,self.width,self.levels,self.rail=name,width,levels,rail
        self.points=spline(points);self.s=[0.]
        for p,q in zip(self.points,self.points[1:]):self.s.append(self.s[-1]+dist(p,q))
        self.length=self.s[-1]
        self.feet=.14 if levels else Z
        # Outside the hill ellipse the original bridge abutments sit on flat ground.
        # Place the first rise at the actual toe, then let the terrain set the cadence.
        if levels:
            trace=[];baseline=max(0,old_ground(*self.points[0]));peak=.0
            for x,y in self.points:
                peak=max(peak,old_ground(x,y)-baseline)
                trace.append(peak)
            self.cuts=[0.]
            for i in range(levels):
                target=peak*(i+.46+(.26 if i%5==0 else -.07))/levels
                k=max(0,min(len(trace)-2,bisect_right(trace,target)-1))
                t=(target-trace[k])/max(.0001,trace[k+1]-trace[k])
                self.cuts.append(self.s[k]+t*(self.s[k+1]-self.s[k]))
            self.cuts.append(self.length)

    def at(self,s,side=0.):
        k=min(len(self.s)-2,max(0,bisect_right(self.s,s)-1))
        u=max(0,min(1,(s-self.s[k])/(self.s[k+1]-self.s[k])))
        x,y=self.points[k];x1,y1=self.points[k+1]
        dx,dy=x1-x,y1-y;d=hypot(dx,dy)
        return x+dx*u-dy/d*side,y+dy*u+dx/d*side

    def grade(self,s):
        if self.levels:
            i=max(0,min(self.levels,bisect_right(self.cuts,s)-1))
            return self.feet+(Z-self.feet)*i/self.levels
        t=s/self.length
        x,y=self.at(s)
        reach=hypot((x-BEAST[0])/2.69,(y-BEAST[1])/1.93)
        return Z-.460+(.460-.42*sin(pi*t)**2)*ease((reach-.82)/.68)


ROUTES=[
    Route('北阶',[(80.12,251.65),(80.45,257.45),(79.10,266.3),(79.42,273.81)],2.10,41,True),
    Route('东阶',[(97.65,251.55),(95,258.35),(90.94,266.75),(86.83,272.38),(81.34,275.50)],1.86,42,True),
    Route('西阶',[(33.1,266.72),(38.42,269.85),(44.32,274.58),(49.74,275.50)],1.75,42,True),
    Route('南坡',[(91,295),(82.5,290.3),(69.8,282.66),(61.37,281.16),(51.32,277.24)],1.62,43,True),
    Route('林间弯径',[(51.30,273.76),(55.82,271.65),(60.36,270.85),BEAST,
                 (69.38,270.53),(75.4,271.81),(79.35,273.85)],1.22,0,False)]
GRID=defaultdict(list)
for route in ROUTES:
    for i,(p,q) in enumerate(zip(route.points,route.points[1:])):
        for a in range(floor((min(p[0],q[0])-3.7)/4),floor((max(p[0],q[0])+3.7)/4)+1):
            for b in range(floor((min(p[1],q[1])-3.7)/4),floor((max(p[1],q[1])+3.7)/4)+1):
                GRID[a,b].append((route,i,p,q))


def nearest(x,y):
    best=100.;found=None;at=0.
    for r,i,p,q in GRID.get((floor(x/4),floor(y/4)),()):
        dx,dy=q[0]-p[0],q[1]-p[1];u=max(0.,min(1.,((x-p[0])*dx+(y-p[1])*dy)/(dx*dx+dy*dy)))
        delta=(x-p[0]-u*dx)**2+(y-p[1]-u*dy)**2
        if delta<best:
            best=delta;found=r;at=r.s[i]+u*(r.s[i+1]-r.s[i])
    return sqrt(best),found,at


def ground(x,y):
    h=old_ground(x,y)
    d,r,s=nearest(x,y)
    if r:
        blend=1-ease((d-r.width*.5-.17)/1.63)
        h+=(r.grade(s)-.16-h)*blend
    d=max(abs(y-YC)-1.33,49.7-x,x-81.32)
    h+=(Z-.165-h)*(1-ease((d-.17)/1.46))
    d=hypot((x-BEAST[0])/1.20,y-BEAST[1])
    return h+(Z-.44-.10-h)*(1-ease((d-1.90)/1.43))


def walk_clear(x,y,extra=.25):
    if 49.55-extra<x<81.48+extra and abs(y-YC)<1.52+extra:return True
    if hypot((x-BEAST[0])/1.2,y-BEAST[1])<1.90+extra:return True
    d,r,_=nearest(x,y)
    return r is not None and d<=r.width/2+extra


def collection(scene):
    import bpy
    c=bpy.data.collections.get(COL)
    if c is None:
        c=bpy.data.collections.new(COL);scene.collection.children.link(c)
    return c


def put(col,b,name,smooth=False):
    import bpy
    from mathutils import Matrix
    if not b.verts:return
    name='笔架山 · '+name
    ob=bpy.data.objects.new(name,b.mesh(name));col.objects.link(ob)
    # Botany raycasts these objects in mesh-local space using world-space probes.
    # Bake the campus origin into each mesh instead of translating its object.
    ob.data.transform(Matrix.Translation((-150,213,0)))
    ob['arch_no_bevel']=True
    if smooth:ob.data.polygons.foreach_set('use_smooth',[True]*len(ob.data.polygons))
    return ob


@lru_cache(maxsize=1)
def palette():
    from streetlife import mat
    from details_v2 import terrazzo
    colors={
        'ground':(.103,.127,.057),'moss':(.122,.157,.070),'earth':(.120,.091,.059),
        'pave':(.310,.269,.220),'stoneedge':(.314,.306,.260),'rail':(.51,.486,.412),
        'wood':(.139,.062,.032),'darkwood':(.064,.033,.022),'grain':(.247,.125,.06),
        'slot':(.88,.491,.030),'grille':(.047,.104,.057),
        'roof':(.085,.091,.091),'rooflight':(.149,.151,.141),'crown':(.204,.213,.194),
        'stone':(.425,.397,.343),'relief':(.476,.450,.392),'shade':(.278,.257,.218),
        'brick':(.190,.048,.040),'brickjoint':(.132,.048,.039),'engrave':(.32,.161,.116),'ink':(.68,.61,.448),
        'bark':(.091,.054,.032),'fiber':(.202,.134,.072),'dry':(.260,.170,.074),
        'green':(.043,.112,.047),'leaf':(.080,.188,.066),'leaflit':(.139,.235,.071),
        'palm':(.112,.177,.069),'palmshade':(.059,.121,.056),'vein':(.155,.209,.084)}
    m={k:mat('山景 · '+k,c,0,.49 if k in ('wood','grille','slot','brick') else .80) for k,c in colors.items()}
    for key,role in [('ground','林地'),('earth','天然石材'),('wood','旧木'),('darkwood','旧木'),
                     ('grain','旧木'),('pave','青石铺装'),('stoneedge','天然石材'),('rail','池岸湖石'),
                     ('stone','天然石材'),('relief','天然石材'),('shade','天然石材'),('brick','天然石材')]:
        m[key]['sdz_surface']=role
    m['bench']=terrazzo('山廊 · 米白水磨石长凳')
    return m


def terrain(col,m):
    from streetlife import Parts
    b=Parts();n=152;nr=55;vs=[(66,YC,ground(66,YC))];fs=[]
    # This is the island's existing ellipse, with sightline-height, graded paths.
    for j in range(1,nr+1):
        for k in range(n):
            ang=TAU*k/n;x=66+36.15*cos(ang)*j/nr;y=YC+21.31*sin(ang)*j/nr
            vs.append((x,y,ground(x,y) if j<nr else -.04))
        for k in range(n):
            a=1+(j-1)*n+k;c=1+(j-1)*n+(k+1)%n
            if j==1:fs.append((0,a,c))
            else:fs.extend(((a-n,a,c),(a-n,c,c-n)))
    b.add(vs,fs,m['ground']);put(col,b,'林下山径与原山脊',True)


def stairs(col,m):
    from streetlife import Parts
    for r in ROUTES:
        b=Parts()
        boundaries=(sorted(set(r.cuts+[r.length*j/20 for j in range(1,20)])) if r.levels
                    else [r.length*i/70 for i in range(71)])
        for s,t in zip(boundaries,boundaries[1:]):
            if not r.levels:
                px,py=r.at((s+t)*.5)
                if hypot((px-BEAST[0])/2.69,(py-BEAST[1])/1.93)<.71:continue
            z0=r.grade((s+t)/2) if r.levels else r.grade(s)
            z1=z0 if r.levels else r.grade(t)
            floor_poly=[(*r.at(s,-r.width/2),z0),(*r.at(t,-r.width/2),z1),
                        (*r.at(t,r.width/2),z1),(*r.at(s,r.width/2),z0)]
            verts=[(x,y,min(z-.285,old_ground(x,y)-.07)) for x,y,z in floor_poly]+floor_poly
            b.add(verts,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m['pave'])
            if not r.levels:
                for side in (-1,1):
                    l=side*(r.width/2-.097);h=side*(r.width/2+.012)
                    b.add([(*r.at(s,l),z0+.007),(*r.at(t,l),z1+.007),
                           (*r.at(t,h),z1+.007),(*r.at(s,h),z0+.007)],
                           [(0,1,2,3)] if side==1 else [(3,2,1,0)],m['stoneedge'])
        put(col,b,'林下山径 · '+r.name)
        if not r.rail:continue
        b=Parts();count=max(3,round((r.length-1.75)/1.90))
        for side in (-1,1):
            prev=None
            for j in range(count+1):
                s=.69+(r.length-1.77)*j/count;x,y=r.at(s,side*(r.width/2+.045));z=r.grade(s)
                u,v=r.at(min(s+.03,r.length));a,c=r.at(s)
                ang=atan2(v-c,u-a)
                b.box(x,y,z+.386,.161,.174,.85,m['rail'],ang)
                b.box(x,y,z+.831,.202,.202,.085,m['rail'],ang)
                if prev:
                    b.box((prev[0]+x)/2,(prev[1]+y)/2,(prev[2]+z)/2+.534,.102,.106,.371,m['rail'],ang)
                    for dh in (.076,.36,.707):
                        beam(b,(*prev[:2],prev[2]+dh),(x,y,z+dh),.105,.12,m['rail'])
                prev=x,y,z
        put(col,b,'山径白石双横栏 · '+r.name)


def beam(b,p,q,w,h,mat):
    dx,dy=q[0]-p[0],q[1]-p[1];d=hypot(dx,dy)
    if d<.00001:return
    g=(-dy*w/(2*d),dx*w/(2*d))
    vs=[(v[0]+side*g[0],v[1]+side*g[1],v[2]+e*h/2)
        for v in (p,q) for side,e in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    b.add(vs,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],mat)


def prepare(scene):
    import bpy
    if scene.get('sdz_hill_v2_prepared'):return
    old_keys=('笔架山 · 林下山径','东读书亭','西读书亭','山顶读书长廊')
    for ob in list(scene.objects):
        if ob.type!='MESH':continue
        if any(key in ob.name for key in old_keys):
            bpy.data.objects.remove(ob,do_unlink=True);continue
        tp=ob.data.name
        if not tp.startswith(('~cam','~gold','~cedar','~hedge')):continue
        x=ob.location.x+150;y=213-ob.location.y
        if ((x-66)/36.3)**2+((y-YC)/21.4)**2>1.01:continue
        if walk_clear(x,y,.72 if not tp.startswith('~hedge') else 1.35):
            bpy.data.objects.remove(ob,do_unlink=True)
        else:ob.location.z+=ground(x,y)-old_ground(x,y)
    c=collection(scene);m=palette();terrain(c,m);stairs(c,m)
    scene['sdz_hill_v2_prepared']=True


def post(b,x,y,top,m):
    """Square varnished timber with four shallow, rounded marigold inlays."""
    a=.107;r=.046;lo=.19;hi=top-.41
    b.box(x,y,Z+top/2,.194,.194,top,m['wood'])
    b.box(x,y,Z+.053,.237,.237,.106,m['darkwood'])
    for nx,ny in ((1,0),(-1,0),(0,1),(0,-1)):
        def v(u,z,depth=0):
            return (x+nx*(a-depth)-ny*u,y+ny*(a-depth)+nx*u,Z+z)
        rows=[(lo+r-r*cos(i*pi/12),r*sin(i*pi/12)) for i in range(7)]
        rows.extend((hi-r+r*sin(i*pi/12),r*cos(i*pi/12)) for i in range(7))
        wall=[v(-a,0),v(a,0),v(a,lo),v(-a,lo),v(-a,hi),v(a,hi),v(a,top),v(-a,top)]
        faces=[(0,1,2,3),(4,5,6,7)]
        for (z,ra),(zz,rb) in zip(rows,rows[1:]):
            for u0,u1,v0,v1 in [(-a,-ra,-a,-rb),(ra,a,rb,a)]:
                k=len(wall);wall.extend([v(u0,z),v(u1,z),v(v1,zz),v(v0,zz)])
                faces.append((k,k+1,k+2,k+3))
        b.add(wall,faces,m['wood'])
        contour=[(w,z) for z,w in rows]+[(-w,z) for z,w in reversed(rows[1:-1])]
        n=len(contour);vs=[v(u,z,d) for d in (0,.007) for u,z in contour]
        b.add(vs,[(k,(k+1)%n,n+(k+1)%n,n+k) for k in range(n)],m['darkwood'])
        b.add([v(u,z,.0065) for u,z in contour],[tuple(range(n))],m['slot'])


def roof(col,m,x0,x1,width,cap,label):
    from streetlife import Parts
    b=Parts();eave=2.87+cap;rise=.66+cap*.55;mid=(x0+x1)/2
    def surf(x,s,u,h=0):
        return (x,YC+s*width*(1-u),Z+eave+rise*(.67*u+.33*u*u)+h)
    for side in (-1,1):
        for j in range(6):
            pts=[surf(x0,side,j/6),surf(x1,side,j/6),surf(x1,side,(j+1)/6),surf(x0,side,(j+1)/6)]
            face=(3,2,1,0) if side==1 else (0,1,2,3)
            b.add(pts,[face],m['roof'])
            b.add([(x,y,z-.115) for x,y,z in pts],[tuple(reversed(face))],m['darkwood'])
        b.box(mid,YC+side*(width-.012),Z+eave-.06,x1-x0,.082,.145,m['darkwood'])
        for j in range(1,4):
            _,y,z=surf(mid,side,j/4,-.175)
            b.box(mid,y,z,x1-x0,.105,.13,m['wood'])
        n=ceil((x1-x0)/.192)
        for k in range(n):
            x=x0+(k+.5)*(x1-x0)/n
            pts=[surf(x,side,j/4,.016) for j in range(5)]
            for a,c in zip(pts,pts[1:]):b.tube(a,c,.042,m['rooflight'],7)
            b.tube(surf(x,side,.055,-.013),surf(x,side,-.017,-.025),.052,m['crown'],9)
            if not k%2:
                for j in range(2):
                    beam(b,surf(x,side,j*.5,-.135),surf(x,side,(j+1)*.5,-.135),.073,.095,m['wood'])
    b.tube((x0,YC,Z+eave+rise+.045),(x1,YC,Z+eave+rise+.045),.086,m['crown'],10)
    put(col,b,'灰筒瓦与暗木椽 · '+label)


def gallery(col,m):
    from streetlife import Parts
    from details_v2 import pebble
    b=Parts();main0,main1=52.86,78.14
    for x0,x1,w in [(49.73,main0,1.76),(main0,main1,1.25),(main1,81.31,1.76)]:
        b.box((x0+x1)/2,YC,Z-.46,x1-x0,2*w,.91,m['stoneedge'])
    # Use continuous world-aligned coordinate fields so the border does not restart per bay.
    pattern=pebble('笔架山 · 卵石折枝花心',center=(65.5,YC),angle=0.)
    b.box(65.52,YC,Z-.004,31.58,2.45,.021,pattern)
    for x in (51.29,79.72):b.box(x,YC,Z-.001,3.11,3.49,.023,pattern)
    put(col,b,'读书长廊 · 拼花卵石与亭基')
    axes=[main0+(main1-main0)*j/8 for j in range(9)]
    b=Parts()
    for x in axes:
        for side in (-1,1):
            y=YC+side*1.117
            post(b,x,y,2.63,m)
            for sg in (-1,1):
                beam(b,(x+sg*.055,y,Z+2.25),(x+sg*.40,y,Z+2.59),.114,.12,m['darkwood'])
            b.box(x,y,Z+2.60,.36,.31,.12,m['wood'])
        b.box(x,YC,Z+2.67,.144,2.72,.21,m['darkwood'])
        for z,width in ((2.84,1.93),(3.06,.91)):
            b.box(x,YC,Z+z,.127,width,.12,m['wood'])
        b.box(x,YC,Z+3.02,.089,.097,.65,m['darkwood'])
    for s in (-1,1):
        y=YC+s*1.117
        b.box(65.5,y,Z+2.644,25.53,.187,.221,m['wood'])
        b.box(65.5,y,Z+.490,25.31,.375,.082,m['bench'])
        for l,r in zip(axes,axes[1:]):
            left=l+.11;right=r-.11
            for z in (.101,.403):b.box((l+r)/2,y,Z+z,right-left,.054,.055,m['grille'])
            count=round((right-left)/.34)
            for j in range(count):
                a=left+(right-left)*j/count;c=left+(right-left)*(j+1)/count;q=(a+c)*.5
                for p,nxt in [((a,y,Z+.252),(q,y,Z+.396)),((q,y,Z+.396),(c,y,Z+.252)),
                              ((c,y,Z+.252),(q,y,Z+.109)),((q,y,Z+.109),(a,y,Z+.252))]:
                    beam(b,p,nxt,.037,.039,m['grille'])
            b.box((l+r)/2,y,Z+.242,.075,.109,.42,m['wood'])
    # Both end bays give the stairs and contour path an unobstructed arrival.
    for x in (50.03,81.00):
        for side in (-1,1):post(b,x,YC+side*1.46,2.77,m)
    put(col,b,'方柱金槽、榫架与绿格坐凳')
    roof(col,m,main0-.08,main1+.08,1.59,0.,'八开间')
    roof(col,m,49.52,main0+.08,1.93,.235,'西亭')
    roof(col,m,main1-.08,81.52,1.93,.235,'东亭')


def loft(b,rows,m,n=22):
    """Horizontal elliptic sections; positions/radii are in a local sculpture frame."""
    vs=[]
    for x,y,z,rx,ry in rows:
        for j in range(n):
            a=TAU*j/n
            vs.append((x+rx*cos(a),y+ry*sin(a),z))
    faces=[tuple(reversed(range(n))),tuple(range(len(vs)-n,len(vs)))]
    for i in range(len(rows)-1):
        for j in range(n):
            k=i*n+j;v=i*n+(j+1)%n
            faces.append((k,v,v+n,k+n))
    b.add(vs,faces,m)


class Statue:
    def __init__(self,b,z):
        self.b=b;self.z=z;self.ang=.46
    def pt(self,p):
        u,v,z=p;c,s=cos(self.ang),sin(self.ang)
        return (BEAST[0]+u*c-v*s,BEAST[1]+u*s+v*c,self.z+z)
    def add(self,vs,faces,m):self.b.add([self.pt(v) for v in vs],faces,m)
    def box(self,x,y,z,w,d,h,m):self.b.box(*self.pt((x,y,z)),w,d,h,m,self.ang)
    def tube(self,p,q,r,m,n=8):self.b.tube(self.pt(p),self.pt(q),r,m,n)


def ellipsoid(b,x,y,z,rx,ry,rz,m):
    loft(b,[(x,y,z-rz*cos(pi*j/10),max(.001,rx*sin(pi*j/10)),max(.001,ry*sin(pi*j/10)))
            for j in range(11)],m,22)


# Rubbing of the two very shallow lines on the actual front tile. Retain the
# faint, broken strokes instead of guessing at a modern typeface or signature.
RUBBING='eNrtkz9r3DAYxl9XwVqCBZ2NfR8hW4eGuB+mezxeocSCKylZ6oxdSr9Gt8jc4PG+QOAUbvBoHYFGR5R7+jpZim7rUgp9QUL80PP+eYSI/m4kMESnz0fB6/j5pGBk12mavcC8zHmvYBS2hrawCRwJ7Ce10ArSJAO2V3jSAoHhftByGDWN9107JFp6x3I/ml4XpPrxUt4wvJwzfD98ai0Rlj3XhE5Lz/I7tAVZ33ADqpWcs56KY5828NUC4VzhOp2zrAHCa4RarOHfADP5wPK6abU6veD+4CTSmbp74gmd0uotSPxoSVZ1ka3GCUqtvn95lyzWmrKTPGugKWGYqTObLFeWpM3zbqNJsDzL51asNp8NOR+w4tEtQ+GMXAvOVe0CRp6EWC5aI29THrq8/+lKooLkZKpmLz+yo2Yi7PRk7avfnuKY/se/FIlZ6AMooWJ4guvdTXyvgiv6WQy7B8DHGW/bQ6gCergIlhb9Li505r8RxYUENgH2oHX+0zEsl/gqTQQvjnaPiGF99GF/fmgIhT+w9hfN7M05'


def plinth_rubbing(s,m):
    import base64,zlib
    bits=zlib.decompress(base64.b64decode(RUBBING))
    vs=[];fs=[]
    for j in range(62):
        row=int.from_bytes(bits[j*21:(j+1)*21],'big')
        start=None
        for k in range(169):
            on=k<168 and (row>>(167-k))&1
            if on and start is None:start=k
            if not on and start is not None:
                a=(.5-(78+start)/310)*1.165;b=(.5-(78+k)/310)*1.165
                z1=.705-(27+j)*.665/152;z0=z1-.665/152
                i=len(vs);vs.extend([(1.1066,a,z0),(1.1066,a,z1),(1.1066,b,z1),(1.1066,b,z0)])
                fs.append((i,i+1,i+2,i+3));start=None
    s.add(vs,fs,m['engrave'])


def sculpture(col,m):
    from streetlife import Parts
    b=Parts();s=Statue(b,Z-.446)
    # Tiled oxblood plinth, thin pale stone bedding and exposed grout.
    s.box(0,0,.357,2.19,1.18,.714,m['brickjoint'])
    for side in (-1,1):
        for j in range(4):
            for row,(z,h) in enumerate(((.155,.292),(.497,.377))):
                s.box(-.817+j*.545,side*.592,z,.536,.022,h,m['brick'])
        for j in range(2):
            s.box(side*1.097,-.292+j*.584,.36,.018,.574,.68,m['brick'])
    s.box(0,0,.73,2.23,1.21,.075,m['relief'])
    plinth_rubbing(s,m)
    put(col,b,'天禄 · 暗红釉砖基座')
    b=Parts();s=Statue(b,Z-.446+.768)
    # Feet carry body weight. The open space below its belly is visible in photo 021665.
    for side in (-1,1):
        for front in (-1,1):
            u=(.43 if front==1 else -.60)+side*.038;v=side*.244
            loft(s,[(u+.015,v,.00,.169,.122),(u+.02,v,.094,.207,.14),
                    (u-.022,v,.19,.151,.113),(u-.047 if front>0 else u-.095,v,.37,.122,.103),
                    (u+.017 if front>0 else u-.117,v*.97,.54,.147,.13),
                    (u+.034,v*.85,.78,.226,.172),(u+.018,v*.79,.96,.22,.174)],m['stone'],18)
            for j in (-1,0,1):ellipsoid(s,u+.142,v+j*.065,.080,.094,.042,.052,m['relief'])
    loft(s,[(-.06,0,.58,.49,.21),(-.08,0,.69,.73,.294),(-.08,0,.89,.83,.357),
            (-.11,0,1.12,.810,.357),(-.15,0,1.28,.73,.293),(-.18,0,1.39,.49,.221),
            (-.18,0,1.41,.25,.12)],m['stone'],32)
    loft(s,[(.42,0,.78,.342,.266),(.49,0,.99,.431,.318),(.47,0,1.20,.415,.336),
            (.41,0,1.390,.337,.293),(.377,0,1.56,.265,.245),(.39,0,1.73,.237,.223),
            (.43,0,1.85,.201,.201)],m['stone'],28)
    # Upturned muzzle with a real gap between jaws; the underside is shadowed stone.
    loft(s,[(.42,0,1.58,.225,.204),(.515,0,1.645,.319,.229),(.56,0,1.694,.330,.213),
            (.576,0,1.733,.286,.173)],m['relief'])
    loft(s,[(.38,0,1.69,.215,.185),(.45,0,1.78,.300,.236),(.54,0,1.845,.361,.25),
            (.60,0,1.936,.392,.220),(.59,0,2.035,.346,.188),(.47,0,2.105,.257,.184),
            (.4,0,2.125,.172,.127)],m['stone'],28)
    for side in (-1,1):
        ellipsoid(s,.649,side*.203,1.993,.086,.032,.052,m['relief'])
        ellipsoid(s,.676,side*.228,1.995,.030,.015,.018,m['shade'])
        ellipsoid(s,.927,side*.123,1.980,.037,.020,.028,m['shade'])
        for j in range(3):
            x=.40-j*.084;v=side*(.148+.026*j)
            loft(s,[(x,v,2.033,.114,.062),(x-.023,v,2.114,.097,.067),
                    (x-.1,v*.92,2.169-.021*j,.087,.039),(x-.16,v*.85,2.145-.022*j,.014,.014)],m['relief'],12)
        # Broad relief wing with decorative scrolls following the old carving.
        wing=[(.44,1.13),(.32,1.36),(.13,1.44),(-.12,1.37),(-.35,1.29),(-.62,1.35),
              (-.54,1.18),(-.77,1.22),(-.65,1.05),(-.71,1.02),(-.48,.94),(-.22,.94),(.08,1.00)]
        vs=[(u,side*.350,z) for u,z in wing]+[(.005,side*.417,1.166)]
        s.add(vs,[(len(wing),k,(k+1)%len(wing)) for k in range(len(wing))],m['relief'])
        for j in range(3):
            pts=[(.32,1.224-j*.024),(.16,1.314-j*.060),(-.04,1.291-j*.077),
                 (-.24,1.22-j*.065),(-.44,1.186-j*.057),(-.58,1.22-j*.067)]
            for a,c in zip(pts,pts[1:]):s.tube((a[0],side*.399,a[1]),(c[0],side*.397,c[1]),.013,m['stone'],7)
        for j in range(3):
            u=.566+j*.056
            s.tube((u,side*.309,1.15),(u-.073,side*.312,1.01-j*.044),.026,m['relief'],8)
        # Relief curls over the cheek, fan shoulder and flank. A narrow dark
        # fillet below the stone bead represents the chisel cut in grazing light.
        for cx,cz,rx,rz,depth,start,turn in [
                (.18,1.137,.191,.218,.415,-1.81,5.72),
                (-.392,1.164,.210,.135,.398,1.04,5.22),
                (.629,2.015,.157,.077,.199,-.21,3.74)]:
            line=[]
            for j in range(34):
                a=start+turn*j/33;scale=1-.76*j/33
                line.append((cx+rx*scale*cos(a),side*depth,cz+rz*scale*sin(a)))
            for p,q in zip(line,line[1:]):
                s.tube(p,q,.012,m['relief'],8)
                s.tube((p[0],p[1],p[2]-.014),(q[0],q[1],q[2]-.014),.006,m['shade'],6)
        for j in range(4):
            path=[(.272,.175,1.722),(.348,.215,1.758),(.471,.233,1.789),(.546,.215,1.861)]
            for a,c in zip(path,path[1:]):
                s.tube((a[0]-.011*j,a[1]*side,a[2]+j*.042),
                       (c[0]-.011*j,c[1]*side,c[2]+j*.042),.014,m['relief'],8)
    ob=put(col,b,'天禄 · 昂首张口、翼饰与四足',True)
    ob['位置依据']='实拍长廊可见石兽；具体坐标和石兽背侧轮廓为推定'


PALMS=[(72.2,278.47,5.12), (67.7,279.20,4.54), (63.2,277.77,4.73),
       (59.80,278.63,3.72),(58.20,278.36,5.31),(54.12,280.12,4.45),
       (59.41,268.81,5.54),(66.0,266.72,4.58),(62.35,267.04,4.92),
       (71.1,268.71,3.64),(75.84,262.29,4.57),(84.01,266.13,4.81),
       (88.57,277.45,4.00),(45.25,268.55,3.55)]


def palms(col,m):
    from streetlife import Parts
    rng=Random(26710)
    for serial,(x,y,ht) in enumerate(PALMS):
        z=ground(x,y)-.10;b=Parts()
        bendx,bendy=rng.uniform(-.33,.33),rng.uniform(-.30,.30)
        def trunk(h,a,r):
            u=h/ht
            return x+bendx*u+r*cos(a),y+bendy*u+r*sin(a),z+h
        n=13;rows=[]
        for j in range(18):
            t=j/17;rad=.167+.021*sin(j*1.60)+.052*t**5
            rows.extend(trunk(t*ht,TAU*k/n,rad*(1+.053*sin(3*k+.48*j))) for k in range(n))
        b.add(rows,[(j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k)
                    for j in range(17) for k in range(n)],m['bark'])
        for k in range(95):
            h=rng.uniform(.18,ht-.13);a=rng.uniform(0,TAU);span=rng.uniform(.16,.49)
            for d in (-1,1):
                p=trunk(h,a,.172);q=trunk(h+span,a+d*.56,.186)
                b.tube(p,q,rng.uniform(.008,.015),m['fiber'] if k%3 else m['bark'],5)
        for k in range(19):
            a=TAU*k/19+rng.uniform(-.15,.15);h=ht-rng.uniform(.11,.88)
            drop=rng.uniform(.60,1.63);base=trunk(h,a,.11)
            # Torn skirt of old brown palm leaves, split into hanging straps.
            for j in range(7):
                theta=a+(j-3)*.071;rr=.36+rng.uniform(-.09,.1)
                pts=[]
                for t,rad,zz,w in [(0,.06,.015,.014),(.26,rr,.05,.053),
                                      (.62,rr+.016,-.49*drop,.035),(1,.235,-drop,.003)]:
                    px=base[0]+rad*cos(theta);py=base[1]+rad*sin(theta)
                    pts.extend([(px-sin(theta)*w,py+cos(theta)*w,base[2]+zz),
                                (px+sin(theta)*w,py-cos(theta)*w,base[2]+zz)])
                b.add(pts,[(0,1,3,2),(2,3,5,4),(4,5,7,6)],m['dry'] if k%3 else m['fiber'])
        for k in range(23):
            a=k*2.399963+.17*serial
            elevation=rng.uniform(-.12,1.03);run=rng.uniform(.65,1.34)
            base=trunk(ht-.11+rng.uniform(-.17,.14),a,.10)
            hub=(base[0]+run*cos(a),base[1]+run*sin(a),base[2]+elevation)
            b.tube(base,hub,.022,m['palm'],6)
            reach=rng.uniform(.79,1.23);segments=rng.randint(22,28)
            for j in range(segments):
                t0=j/segments;t1=(j+1)/segments;tm=(t0+t1)*.5
                lng=reach*(.65+.35*sin(pi*tm))*(1+.043*sin(5*j+.8*k))
                def blade(u,t,delta=0.):
                    theta=a+(u-.5)*2.65
                    return (hub[0]+cos(theta)*lng*t,hub[1]+sin(theta)*lng*t,
                            hub[2]+(.17+elevation*.50)*lng*t-(.44+.24*(k%3))*t**3+delta)
                leaf=[hub,blade(t0,.52),blade(tm,.61,.037),blade(t1,.52),
                      blade(t0+.004,.94),blade(tm,1.,.012),blade(t1-.004,.937)]
                b.add(leaf,[(0,1,2),(0,2,3),(1,4,5,2),(2,5,6,3)],
                      m['palmshade'] if (k+j)%5==0 else m['palm'])
        put(col,b,'棕榈须干与掌状叶 %02d'%(serial+1))


def ivy(col,m):
    from streetlife import Parts
    rng=Random(4836)
    # Creeping vines follow the soil; the lobed leaves fold along the central vein.
    for band in range(5):
        b=Parts()
        for j in range(445):
            x=34.+band*12.8+rng.uniform(0,12.8);y=rng.uniform(256.0,294.6)
            if ((x-66)/35.6)**2+((y-YC)/20.65)**2>=1:continue
            if walk_clear(x,y,.27):continue
            size=rng.uniform(.46,1.0);direction=rng.uniform(0,TAU);length=rng.uniform(.4,.86)
            natural=(.67+.27*sin(1.45*x+.54*y)+.22*cos(y*.93-x*.46))
            if rng.random()>natural:continue
            first=None
            for k in range(rng.randrange(9,24)):
                exp=rng.random();xx=x+length*exp*cos(direction)+rng.uniform(-.26,.26)
                yy=y+length*exp*sin(direction)+rng.uniform(-.26,.26)
                if walk_clear(xx,yy,-.018):continue
                g=ground(xx,yy);ang=direction+(-1 if k%2 else 1)*rng.uniform(.6,2.1)
                dx,dy=cos(ang),sin(ang);w=rng.uniform(.072,.151)*size;le=rng.uniform(.11,.245)*size
                sx=(ground(xx+.10,yy)-g)*10;sy=(ground(xx,yy+.10)-g)*10
                def pt(u,v,zz):
                    xx1=u*le*dx-v*w*dy;yy1=u*le*dy+v*w*dx
                    return xx+xx1,yy+yy1,g+.039+sx*xx1+sy*yy1+zz
                outline=[(0,0),(-.08,.42),(.19,.37),(.19,.90),(.49,.63),(.63,.36),
                         (1,0),(.66,-.32),(.51,-.60),(.20,-.92),(.19,-.35),(-.08,-.39)]
                vs=[pt(u,v,.011+.010*sin(pi*u)) for u,v in outline]+[pt(.42,0,.045)]
                b.add(vs,[(12,(i+1)%12,i) for i in range(12)],m[rng.choice(('green','leaf','leaf','leaflit'))])
                if not k%7:
                    p=pt(.04,0,.018);q=pt(.65,0,.036)
                    b.tube(p,q,.0033,m['vein'],4)
                    if first and dist(first,p)<.75:b.tube(first,p,.005,m['fiber'],4)
                    first=p
        put(col,b,'常青藤地被 %02d'%(band+1))


def marker(col,m):
    from streetlife import Parts
    from details_v2 import inscription
    b=Parts()
    x,y=77.12,265.68;z=ground(x,y)+.433
    normal=(.962,-.136,.237)
    up=(-.235,.033,.971)
    right=(-.140,-.990,0.)
    def surface(u,v,front=0):
        # A shallow V at the spine of the open-book sign.
        d=front+.025*abs(u)/.45
        return tuple(base+u*r+v*h+d*n for base,r,h,n in zip((x,y,z),right,up,normal))
    for side in (-1,1):
        outline=[(0,-.261),(side*.22,-.230),(side*.433,-.238),
                 (side*.433,.232),(side*.22,.260),(0,.232)]
        vs=[surface(u,v,d) for d in (-.053,0.) for u,v in outline]
        fs=[tuple(range(6)),tuple(reversed(range(6,12)))]+[(i,(i+1)%6,6+(i+1)%6,6+i) for i in range(6)]
        if side<0:fs=[tuple(reversed(f)) for f in fs]
        b.add(vs,fs,m['wood'])
        for i,(u,v) in enumerate(outline):
            a,c=outline[(i+1)%6]
            if abs(u)+abs(a)>.0001:
                b.tube(surface(u*.96,v*.94,.004),surface(a*.96,c*.94,.004),.0044,m['ink'],7)
        p=surface(side*.28,-.2,-.032)
        b.tube((p[0],p[1],ground(p[0],p[1])-.04),p,.018,m['darkwood'],8)
    put(col,b,'木纹书页标牌')
    for text,w,h,u,v in [('江苏省丹阳高级中学',.37,.025,0.,.177),
                         ('笔架山',.51,.104,0.,.05),('火源不入山',.262,.033,-.198,-.075),
                         ('在林不吸烟',.262,.033,.194,-.075),
                         ('讲文明',.171,.031,-.151,-.166),('树新风',.171,.031,.151,-.166)]:
        inscription(col,text,surface(u,v,.002+w*.025/.90),w,h,m['ink'],normal=normal,up=up,depth=.0015)
    for u in (-.355,.039):
        pts=[surface(u+.021*cos(TAU*i/14),-.074+.021*sin(TAU*i/14),.031) for i in range(14)]
        bb=Parts()
        for a,c in zip(pts,pts[1:]+pts[:1]):bb.tube(a,c,.0026,m['ink'],5)
        bb.tube(pts[5],pts[12],.0026,m['ink'],5)
        put(col,bb,'书牌防火图标')


# Target is absolute. Camera eye is also absolute, not an offset above grade.
VIEWS=[
    ('廊下金槽与拼花',(75.75,275.52,Z+1.50),(55.66,275.50,Z+1.42),29),
    ('石兽翼饰与棕榈',(69.35,268.75,8.63),(64.20,270.56,8.12),27.5),
    ('东上山阶',(*ROUTES[1].at(11.8),ROUTES[1].grade(11.8)+1.66),(*ROUTES[1].at(17.5),ROUTES[1].grade(17.5)+.33),24),
    ('林下指路牌',(78.004,265.46,ground(77.12,265.68)+.991),
     (77.12,265.68,ground(77.12,265.68)+.426),25.5)]


def build(scene):
    from streetlife import Parts
    if scene.get('sdz_hill_v2_built'):return
    c=collection(scene);m=palette()
    gallery(c,m)
    # Broad reflected skylight at the open sides of the deeply shaded corridor.
    import bpy
    from mathutils import Vector
    for side in (-1,1):
        light=bpy.data.lights.new('山廊 · 林间漫射','AREA')
        light.shape='RECTANGLE';light.size=26;light.size_y=3.6;light.energy=820
        light.color=(.96,.977,1.)
        ob=bpy.data.objects.new(light.name,light);c.objects.link(ob)
        ob.location=(65.5-150,213-(YC+side*1.96),Z+1.97)
        ob.rotation_euler=Vector((0,side,-.31)).to_track_quat('-Z','Y').to_euler()
        ob.visible_glossy=False;ob.visible_transmission=False
    for name,where,aim,size,watts in [
        ('石兽',(66.3,268.12,11.5),(64.2,270.56,8.2),4.5,285),
        ('书牌',(78.13,265.55,ground(77.12,265.68)+2.1),(77.12,265.68,ground(77.12,265.68)+.43),2.2,68),
        ('山阶',(91.7,266.22,11.05),(89.1,269.4,4.3),9.2,1050)]:
        light=bpy.data.lights.new('林下天光 · '+name,'AREA')
        light.size=size;light.energy=watts;light.color=(.918,.96,1.)
        ob=bpy.data.objects.new(light.name,light);c.objects.link(ob)
        ob.location=(where[0]-150,213-where[1],where[2])
        ob.rotation_euler=Vector((aim[0]-where[0],where[1]-aim[1],aim[2]-where[2])).to_track_quat('-Z','Y').to_euler()
        ob.visible_glossy=False;ob.visible_transmission=False
    # Strap-leaf groundcover in the clear soil below each line of seats.
    rng=Random(792);blades=Parts()
    for side in (-1,1):
        for j in range(435):
            x=rng.uniform(51.6,79.2);y=YC+side*rng.uniform(1.68,3.12)
            if walk_clear(x,y,.04):continue
            g=ground(x,y)
            for k in range(8):
                a=rng.uniform(0,TAU);u,v=cos(a),sin(a);w=rng.uniform(.011,.033)
                le=rng.uniform(.12,.32);h=rng.uniform(.16,.39)
                blades.add([(x-v*w,y+u*w,g-.014),(x+v*w,y-u*w,g-.014),
                            (x+.5*le*u+v*w,y+.5*le*v-u*w,g+h*.82),
                            (x+.5*le*u-v*w,y+.5*le*v+u*w,g+h*.82),
                            (x+le*u,y+le*v,g+h*.94)],
                           [(0,1,2,3),(3,2,4)],m[rng.choice(('green','leaf','leaflit'))])
    put(c,blades,'长廊两侧 · 沿阶草')
    # A compact, earthen viewing pad around the plinth. Both sides remain walkable.
    p=Parts();ring=[];z=Z-.447
    for k in range(44):
        a=TAU*k/44
        ring.append((BEAST[0]+2.69*cos(a),BEAST[1]+1.93*sin(a),z))
    p.add([(x,y,ground(x,y)-.12) for x,y,_ in ring]+ring,
          [tuple(range(44,88))]+[(k,(k+1)%44,44+(k+1)%44,44+k) for k in range(44)],m['earth'])
    put(c,p,'石兽前回游土坪')
    sculpture(c,m);palms(c,m);ivy(c,m);marker(c,m)
    scene['sdz_hill_v2_built']=True
    scene['山脊核查']='门廊8间，双侧连续水磨石坐板，14株棕榈，4登山线路及一条林下支径，天禄及书本形木牌各1处'
