"""Local right/down map coordinates in metres. Blender receives x right, y north, z up."""
import math, contextlib, random, json
from collections import OrderedDict
from math import pi,tau,sin,cos,radians,sqrt,atan2
from functools import lru_cache
groups=OrderedDict()
signs=[]
instances=[]
trans=(0,0,0,0,1,0)
origin=(150,213)
current=None
def group(name):
    global current,name0
    name0=name
    current=groups.setdefault(name, [[],[],[]])
def tf(x,y,z):
    a,b,c,ang,cc,ss=trans
    return x*cc-y*ss+a,x*ss+y*cc+b,z+c
@contextlib.contextmanager
def at(x,y,z=0,ang=0):
    global trans
    old=trans
    t=old[3]+ang
    trans=(*tf(x,y,z),t,cos(radians(t)),sin(radians(t)))
    try:yield
    finally:trans=old
def emit(v,f,col):
    if not v or not f:return
    vs,fs,cs=current
    base=len(vs);a,b,c,angle,cc,ss=trans
    a-=origin[0];b=origin[1]-b
    vs.extend((x*cc-y*ss+a,b-x*ss-y*cc,z+c) for x,y,z in v)
    fs.extend(tuple(base+j for j in reversed(face)) for face in f)
    if isinstance(col,(list,tuple)):cs.extend(col)
    else:cs.extend([col]*len(f))
def poly(pts,col):
    pts=list(pts)
    if len(pts)>1 and pts[-1]==pts[0]:pts=pts[:-1]
    if len(pts)>2:emit(pts,[tuple(range(len(pts)))],col)
def slab(pts,z,h,col):
    pts=list(pts)
    if pts and pts[-1]==pts[0]:pts.pop()
    n=len(pts)
    if n<3:return
    if sum(pts[j][0]*pts[(j+1)%n][1]-pts[j][1]*pts[(j+1)%n][0] for j in range(n))<0:pts.reverse()
    vs=[(x,y,zz) for zz in (z,z+h) for x,y in pts]
    fs=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)]
    emit(vs,fs,col)
def quad(pts,col):poly(pts,col)
bf=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
def box(x,y,z,w,d,h,col,ang=0):
    u,v=abs(w)*.5,abs(d)*.5
    if ang:
        a=radians(ang);c,s=cos(a),sin(a)
        dx,dy=u*c,u*s;ex,ey=-v*s,v*c
    else:dx,dy,ex,ey=u,0,0,v
    pts=[(x-dx-ex,y-dy-ey),(x+dx-ex,y+dy-ey),(x+dx+ex,y+dy+ey),(x-dx+ex,y-dy+ey)]
    emit([(a,b,l) for l in (z,z+max(.0002,h)) for a,b in pts],bf,col)
@lru_cache(64)
def ring(n):return tuple((cos(tau*i/n),sin(tau*i/n)) for i in range(n))
@lru_cache(64)
def tube(n):
    return [tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
def cyl(x,y,z,r,h,col,n=12,r2=None):
    n=int(n);r2=r if r2 is None else max(.0001,r2)
    emit([(x+rr*a,y+rr*b,zz) for rr,zz in [(r,z),(r2,z+h)] for a,b in ring(n)],tube(n),col)
def rod(p,q,r,col,n=8,r2=None):
    n=int(n);x,y,z=p;u,v,w=q
    dx,dy,dz=u-x,v-y,w-z
    a=sqrt(dx*dx+dy*dy);b=sqrt(a*a+dz*dz)
    if b<.0001:return
    if a<1e-6:
        if dz>0:cyl(x,y,z,r,dz,col,n,r2)
        else:cyl(x,y,w,r2 if r2 is not None else r,-dz,col,n,r)
        return
    x1,y1=-dy/a,dx/a
    x2,y2,z2=-dz*y1/b,dz*x1/b,a/b
    v2=[(s*x1+t*x2,s*y1+t*y2,t*z2) for s,t in ring(n)]
    emit([(i+rr*s,j+rr*t,k+rr*l) for i,j,k,rr in [(x,y,z,r),(u,v,w,max(.0002,r if r2 is None else r2))] for s,t,l in v2],tube(n),col)
@lru_cache(32)
def sphere(n):
    m=max(3,n//2)
    v=[(0.,0.,-1.)]+[(cos(b)*x,cos(b)*y,sin(b))for j in range(1,m) for b in [pi*j/m-pi*.5] for x,y in ring(n)]+[(0.,0.,1.)]
    f=[]
    for i in range(n):
        j=(i+1)%n
        f.append((0,1+j,1+i))
        for k in range(m-2):
            a=1+n*k;f.append((a+i,a+j,a+n+j,a+n+i))
        a=1+n*(m-2);f.append((a+i,a+j,len(v)-1))
    return v,f
def ball(x,y,z,rx,ry,rz,col,n=10):
    v,f=sphere(int(n));emit([(x+u*rx,y+v*ry,z+w*rz)for u,v,w in v],f,col)
def path(pts,w,col,z=.03,h=.025):
    pts=list(pts)
    for (x,y),(u,v) in zip(pts,pts[1:]):
        le=math.hypot(u-x,v-y)
        if le>1.e-5:box((x+u)*.5,(y+v)*.5,z,le+.006,w,h,col,math.degrees(atan2(v-y,u-x)))
def sign(s,x,y,z,width,height,col,ang=0):
    x,y,z=tf(x,y,z)
    signs.append((name0,s,(x-150,213-y,z),width,height,col,-ang-trans[3]))
def place(template,x,y,z,sx=1,sy=1,sz=1,ang=0):
    x,y,z=tf(x,y,z)
    instances.append((name0,template,(x-150,213-y,z),(sx,sy,sz),-ang-trans[3]))
def report():
    vs=sum(len(b[0]) for b in groups.values())
    fs=sum(len(b[1]) for b in groups.values())
    print(len(groups),'groups',len(instances),'instances',len(signs),'inscriptions',vs,'vertices',fs,'polygons',flush=True)
    for name,(v,f,c) in groups.items():
        if not v:continue
        assert len(f)==len(c),(name,len(f),len(c))
        assert all(isinstance(a,str) and a[0] in '#@!' and len(a)==7 for a in set(c)),(name,set(c))

