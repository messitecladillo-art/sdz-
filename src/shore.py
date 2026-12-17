"""Pond-margin planting and stones, in survey metres. Call after land.park()."""
from math import atan2, cos, hypot, pi, sin, sqrt
from random import Random

import campus
import land
from grove import CAM0, CAM1, WILLOW, GOLD

TAU = 2*pi
WATER = -1.194
# Dry limestone, sandstone, lower algae-coloured belt, lichen/cracks.
STONE = (
    ('#A59C88','#ABA38E','#9D9583','#B4AC97'),
    ('#A79A84','#AFA28D','#9C907D','#B9AB94'),
    ('#959786','#9C9F8D','#8A8D80','#A5A795'),
)
WET = ('#777B65','#787D68','#6C725F')
LICHEN = ('#B5B4A0','#A8AC90','#8B9278','#797F67','#ABA69A')
SEAM = ('#857E6F','#948C7B','#BDB7A6')
ROCK_COLORS = frozenset(sum(STONE,())+WET+LICHEN+SEAM)
REED = WILLOW[1:]+(GOLD[2],GOLD[3], '#B4A178')
BUSH = CAM1[1:]+CAM0[2:4]
LOTUS = ('#788C70','#83987D','#627C69','#9DAA86')
LEAF_COLORS = frozenset(REED+BUSH+LOTUS)
GOLDEN = 2.39996323

def add(a,b):
    return a[0]+b[0],a[1]+b[1],a[2]+b[2]
def sub(a,b):
    return a[0]-b[0],a[1]-b[1],a[2]-b[2]
def mul(a,k):
    return a[0]*k,a[1]*k,a[2]*k
def cross(a,b):
    return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def unit(a):
    return mul(a,1/max(1e-9,sqrt(sum(k*k for k in a))))
def lerp(a,b,k):
    return add(a,mul(sub(b,a),k))

class Mesh:
    def __init__(self):
        self.v=[]; self.f=[]; self.c=[]

    def patch(self,verts,faces,colors):
        base=len(self.v)
        self.v.extend(verts)
        self.f.extend(tuple(base+i for i in face) for face in faces)
        if isinstance(colors,str):
            self.c.extend([colors]*len(faces))
        else:
            self.c.extend(colors)

    def poly(self,verts,color):
        self.patch(verts,[tuple(range(len(verts)))],color)

    def send(self,name):
        campus.group('06 南苑｜'+name)
        campus.emit(self.v,self.f,self.c)

    def twig(self,start,end,r1,r2,color,n=4):
        axis=unit(sub(end,start))
        axis1=unit(cross(axis,(1,0,0) if abs(axis[0])<.8 else (0,1,0)))
        axis2=cross(axis,axis1)
        verts=[]
        for pt,r in ((start,r1),(end,r2)):
            for j in range(n):
                a=TAU*j/n
                verts.append(add(pt,add(mul(axis1,r*cos(a)),mul(axis2,r*sin(a)))))
        self.patch(verts,[(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)],color)

def rock(mesh,pos,rx,ry,height,angle,seed,quality,featured=False,palette=0):
    """Fractured stratified block with undercuts, exposed facets and chipped arrises."""
    rng=Random(seed)
    tex=Random(seed+2147)
    detail=Random(seed+9793)
    n=rng.choice((7,8,9))
    az=[(j+rng.uniform(-.24,.24))*TAU/n for j in range(n)]
    outline=[rng.uniform(.78,1.18) for _ in az]
    shear=rng.uniform(-.21,.21)
    slopex,slopey=rng.uniform(-.19,.19),rng.uniform(-.19,.19)
    wear=[rng.uniform(-.1,.11) for _ in az]
    upper=[rng.uniform(.53,.87) for _ in az]
    ca,sa=cos(angle),sin(angle)
    def world(x,y,z):
        return (pos[0]+x*rx*ca-y*ry*sa,pos[1]+x*rx*sa+y*ry*ca,pos[2]+z*height)
    verts=[world(0,0,-.06)]
    faces=[]
    for level,(scale,z) in enumerate(((.68,.02),(1,.22),(.96,.77),(1,.95))):
        for j,a in enumerate(az):
            r=outline[j]*(upper[j] if level==3 else scale)
            k=(.76 if level==2 and j==seed%n else 1)
            x=cos(a)*r*k + shear*z
            y=sin(a)*r*k + .10*z*sin(seed)
            h=z+wear[j]*(.45 if level==0 else .92)+slopex*x*(.3+.7*z)+slopey*y*(.3+.7*z)
            verts.append(world(x,y,h))
    verts.append(world(shear,.035,1.02))
    for j in range(n):
        k=(j+1)%n
        faces.append((0,1+k,1+j))
        for row in range(3):
            a,b=1+row*n+j,1+row*n+k
            if (j+row)%3:
                faces.extend(((a,b,b+n),(a,b+n,a+n)))
            else:
                faces.extend(((a,b,a+n),(b,b+n,a+n)))
        faces.append((1+3*n+j,1+3*n+k,len(verts)-1))
    # Shared displaced midpoint vertices retain contact across hard fracture facets.
    divisions=2 if quality and featured else (1 if quality and rx>.34 else 0)
    long=min(rx,ry,height)
    for level in range(divisions):
        shared={}; new=[]
        def midpoint(i,j):
            key=(min(i,j),max(i,j))
            if key not in shared:
                m=lerp(verts[i],verts[j],.5)
                ray=unit(sub(m,(pos[0],pos[1],pos[2]+.53*height)))
                gx,gy,gz=m
                rip=.58*sin(gx*5.4+gy*2.8+gz*9)+.26*sin(gx*11.3-gy*8.1+gz*14.7)
                m=add(m,mul(ray,long*.060*rip/(level+1)))
                shared[key]=len(verts);verts.append(m)
            return shared[key]
        for a,b,c in faces:
            x,y,z=midpoint(a,b),midpoint(b,c),midpoint(c,a)
            new.extend(((a,x,z),(x,b,y),(z,y,c),(x,y,z)))
        faces=new
    colors=[]
    for t in faces:
        a,b,c=[verts[k] for k in t]
        center=mul(add(add(a,b),c),1/3)
        nx,ny,nz=unit(cross(sub(b,a),sub(c,a)))
        if center[2]<WATER+.24:
            colors.append(WET[(palette+int(tex.random()<.17))%3])
        else:
            value=.28*sin(center[0]*2+center[1]*1.4)+.21*nz+.09*tex.uniform(-1,1)
            tone=3 if value>.45 else 2 if value<-.20 else 1 if value>.15 else 0
            colors.append(STONE[palette][tone])
    mesh.patch(verts,faces,colors)
    # Broken lichen plates and little quartz seams follow the actual sloped rock faces.
    target=round((30 if quality else 5)*(2.6 if featured else .37)*min(2,rx*ry))
    if not target:return
    upperfaces=[];areas=[]
    for ids in faces:
        a,b,c=[verts[k] for k in ids]
        v=cross(sub(b,a),sub(c,a)); area=sqrt(sum(k*k for k in v))
        if area>.0002 and v[2]/area>.20 and sum(k[2] for k in (a,b,c))/3>WATER+.12:
            upperfaces.append((a,b,c,unit(v)));areas.append(area)
    if not areas:return
    for a,b,c,normal in detail.choices(upperfaces,weights=areas,k=target):
        u,v=detail.uniform(.14,.77),detail.uniform(.12,.60)
        if u+v>.80:v=.81-u
        center=add(add(a,mul(sub(b,a),u)),mul(sub(c,a),v))
        center=add(center,mul(normal,.0022 if not featured else .0033))
        tangent=unit(sub(b,a));across=cross(normal,tangent)
        scale=detail.uniform(.012,.051)*min(1.7,max(.16,rx))
        if detail.random()<.33:
            delta=mul(tangent,scale*detail.uniform(1.4,3.8));deep=mul(across,scale*.17)
            mesh.poly((sub(center,delta),add(center,deep),add(center,delta),sub(center,deep)),detail.choice(SEAM))
        else:
            count=detail.randint(5,8)
            pts=[]
            for k in range(count):
                ang=TAU*k/count;radius=scale*detail.uniform(.61,1.14)
                pts.append(add(center,add(mul(tangent,radius*cos(ang)*1.45),mul(across,radius*sin(ang)))))
            mesh.poly(pts,detail.choice(LICHEN))

def blade(mesh,base,theta,reach,height,drop,width,color,segments,fold=.23,twist=0):
    """Folded grass blade; arching tip bends beyond the rising lower lamina."""
    verts=[]; faces=[]
    for i in range(segments):
        t=i/segments
        a=theta+twist*t
        x=base[0]+reach*(.16*t+.84*t*t)*cos(a)
        y=base[1]+reach*(.16*t+.84*t*t)*sin(a)
        z=base[2]+height*(1.66*t-.66*t*t)-drop*t**3
        w=width*(.12+.88*sin(pi*(.16+.84*t))**.72)*(1-.32*t)
        dx,dy=-sin(a)*w,cos(a)*w
        verts.extend(((x+dx,y+dy,z-w*fold),(x,y,z),(x-dx,y-dy,z-w*fold)))
        if i:
            j=3*(i-1)
            faces.extend(((j,j+1,j+4,j+3),(j+1,j+2,j+5,j+4)))
    a=theta+twist
    verts.append((base[0]+reach*cos(a),base[1]+reach*sin(a),base[2]+height-drop))
    j=len(verts)-4
    faces.extend(((j,j+1,j+3),(j+1,j+2,j+3)))
    mesh.patch(verts,faces,color)

def tuft(mesh,center,scale,seed,quality,broad=False,flower=False):
    rng=Random(seed)
    n=(16 if broad else 13) if not quality else (38 if broad else 40)
    for i in range(n):
        a=GOLDEN*i+rng.uniform(-.45,.45)
        radial=rng.random()**.60
        b=(center[0]+scale*.22*radial*cos(a), center[1]+scale*.22*radial*sin(a),center[2])
        h=scale*rng.uniform(.66,1.25)*(1-.22*radial)
        reach=scale*(.14+radial*rng.uniform(.33,.83))
        width=h*rng.uniform(.040,.089) if broad else h*rng.uniform(.012,.028)
        drop=h*rng.uniform(.34,.72)*radial
        color=rng.choices(REED,k=1,weights=(7,24,24,14,6,5,2))[0]
        blade(mesh,b,a,reach,h,drop,width,color,5 if quality else 3,.42 if broad else .32,rng.uniform(-.34,.34))
    if flower:
        rng=Random(seed+1151)
        for i in range(3 if quality else 2):
            a=rng.random()*TAU; h=scale*rng.uniform(.85,1.23);x,y,z=center
            foot=(x+.15*scale*cos(a),y+.15*scale*sin(a),z)
            joint=(x+.24*scale*cos(a),y+.24*scale*sin(a),z+h*.69)
            head=(x+.48*scale*cos(a),y+.48*scale*sin(a),z+h)
            mesh.twig(foot,joint,.013*scale,.009*scale,REED[2])
            mesh.twig(joint,head,.010*scale,.006*scale,REED[5])
            for k in range(9 if quality else 4):
                t=k/(9 if quality else 4); ax=a+(-1 if k%2 else 1)*(.7+.8*t)
                start=lerp(joint,head,.39+.60*t)
                blade(mesh,start,ax,scale*(.15-.065*t),scale*(.18-.09*t),scale*.15,scale*.012,REED[6],3)

def shrub(mesh,origin,radius,height,seed,quality):
    """Open twig fans carry pairs of small drooping, keeled leaves."""
    rng=Random(seed)
    x,y,z=origin
    for j in range(8 if quality else 6):
        a=GOLDEN*j+rng.uniform(-.35,.35)
        h=height*rng.uniform(.62,1.06);r=radius*rng.uniform(.55,1.03)
        start=(x+.08*r*cos(a),y+.08*r*sin(a),z)
        joint=(x+.42*r*cos(a),y+.42*r*sin(a),z+h*.49)
        end=(x+r*cos(a),y+r*sin(a),z+h*.82)
        mesh.twig(start,joint,.023*height,.010*height,CAM1[0])
        for k in range(7 if quality else 4):
            turn=a+rng.uniform(-1.21,1.21)
            b=lerp(joint,end,k/(7 if quality else 4))
            length=.30*radius*(1.27-.51*k/(7 if quality else 4))
            tip=add(b,(length*cos(turn),length*sin(turn),.21*h))
            mesh.twig(b,tip,.009*height,.0026*height,CAM1[0],3)
            for l in range(6 if quality else 4):
                s=(l+.68)/(6 if quality else 4)
                p=lerp(b,tip,s)
                for side in (-1,1):
                    direction=turn+side*rng.uniform(.37,1.47)
                    reach=rng.uniform(.074,.153)*max(.75,height)
                    w=reach*rng.uniform(.185,.31);vx,vy=cos(direction),sin(direction)
                    mid=add(p,(vx*reach*.49,vy*reach*.49,rng.uniform(.015,.045)))
                    top=add(p,(vx*reach,vy*reach,rng.uniform(-.039,.031)))
                    rib=add(mid,(0,0,w*.32))
                    lft=add(mid,(-vy*w,vx*w,0));rgt=add(mid,(vy*w,-vx*w,0))
                    co=rng.choices(BUSH,(3,7,11,4,6,7))[0]
                    if quality:
                        mesh.patch([p,lft,rib,rgt,top],[(0,1,2),(0,2,3),(1,4,2),(2,4,3)],co)
                    else:
                        mesh.patch([p,lft,top,rgt],[(0,1,3),(1,2,3)],co)


def pad(mesh,x,y,r,raised,seed,quality):
    """Shallow peltate water leaf with radial folds and a few weather-torn margins."""
    rng=Random(seed)
    n=27 if quality else 13
    phase=rng.random()*TAU
    center=(x,y,WATER+.009+raised)
    mesh.twig((x-.12*r,y+.2*r,WATER-.24),center,.012,.007,LOTUS[2],4)
    pts=[center]; fs=[]; colors=[]
    angle=rng.random()*TAU
    direction=[angle+TAU*(i+rng.uniform(-.13,.13))/n for i in range(n)]
    radius=[rng.uniform(.96,1.04)*(rng.uniform(.59,.77) if i==seed%n and seed%3 else 1) for i in range(n)]
    shade=LOTUS[rng.choice((0,0,1,2))]
    for level in (.45,1):
        for i,a in enumerate(direction):
            rr=r*level*radius[i]
            z=center[2]+r*(.12*level**2+.075*level*sin(3*a+phase)+.045*cos(7*a-phase)*level**2)
            pts.append((x+rr*cos(a),y+rr*.86*sin(a),max(WATER+.005,z)))
    for i in range(n):
        j=(i+1)%n
        fs.extend(((0,1+i,1+j),(1+i,1+n+i,1+n+j,1+j)))
        colors.extend((shade,shade))
        if quality and i%3==seed%3:
            v=pts[1+n+i];w=pts[1+n+j];q=lerp(v,w,.035)
            mesh.poly([add(center,(0,0,.0018)),add(v,(0,0,.002)),add(q,(0,0,.002))],LOTUS[3])
    mesh.patch(pts,fs,colors)

def at_bank(path,target,which):
    best=None
    for (x,y),(u,v) in zip(path,path[1:]):
        dx,dy=u-x,v-y
        d=hypot(dx,dy)
        if d<.001:continue
        t=max(0,min(1,((target[0]-x)*dx+(target[1]-y)*dy)/(d*d)))
        xx,yy=x+dx*t,y+dy*t
        dist=hypot(target[0]-xx,target[1]-yy)
        if best is None or dist<best[0]:
            tx,ty=dx/d,dy/d
            f=1 if which==0 else -1
            best=(dist,(xx,yy),(tx,ty),(-f*ty,f*tx))
    return best[1:]

def bankpoint(frame,along,waterward):
    (x,y),(tx,ty),(nx,ny)=frame
    return x+tx*along+nx*waterward,y+ty*along+ny*waterward

def bridge_clear(x,y):
    # Surveyed bridge decks and landings. The two arch spans stay clear of the rocks.
    return all(abs(x-u)>2.62 or abs(y-v)>6.22 for u,v in ((80.12,246.76),(97.65,246.22)))

# A broken sequence rather than a continuous riprap edging. The empty stretches
# show the masonry between tufts. Fourth column is whether low shrubs fit ashore.
SITES = (
    ((28,247,1,1),(34,238,2,1),(45,236,1,0),(58,237,2,1),
     (68,239,1,0),(73,240,2,1),(84.5,241,1,0),(91.,241,2,1),
     (103,240,1,0),(108.4,238,2,1),(115.8,237.5,1,0)),
    ((32,260,2,1),(44,261,1,1),(54,262,2,0),(66,260,2,1),(73.5,254,2,0),
     (85,251,2,1),(91.2,251,2,1),(101.7,253,1,0),(104.8,258,2,1),(104.4,263,1,0)),
)
# Large foreground blocks touch both banks through lower, partly submerged scree.
# Rows are centre, horizontal half-axes, total height above z=-1.52 and orientation.
OUTCROPS = (
    (107.47,241.51,1.84,1.16,1.86,.14,1),
    (106.75,240.13,.98,.77,1.34,-.39,1),
    (109.12,240.04,.91,.74,1.27,.41,1),
    (109.34,238.97,.83,.89,1.37,-.52,1),
    (108.19,238.91,.78,.61,1.52,.08,1),
    (107.77,242.00,.56,.40,.53,-.23,1),
    (106.83,249.77,1.39,.96,1.44,-.55,0),
    (105.53,249.83,.88,.66,1.24,.46,0),
    (106.27,250.53,.75,1.13,1.29,-.27,0),
    (105.76,251.71,.92,1.14,1.01,.82,2),
    (105.05,252.79,.72,1.02,.97,-.31,2),
    (104.55,253.92,.79,.88,1.27,.56,2),
    (107.72,249.98,.65,.65,.81,.66,0),
    (107.35,248.49,.55,.38,.58,-.37,0),
)
# Rock garden on the island. Leaning angular uprights leave small shadow pockets.
GROTTO = (
    (88.25,251.92,.96,.80,1.08,-.41),(87.31,251.58,.79,.55,.85,.15),
    (89.39,251.72,1.05,.69,1.24,-.82),(90.02,251.38,.60,.57,.94,.31),
    (89.24,251.62,.50,.42,1.59,-.60),(88.51,251.77,.57,.39,1.30,.32),
)

def build(quality=0):
    """Construct both banks at their surveyed locations in the existing campus scene."""
    quality=bool(quality)
    rocks,reeds,shrubs,lotus=Mesh(),Mesh(),Mesh(),Mesh()
    for k,(x,y,rx,ry,h,a,pal) in enumerate(OUTCROPS):
        rock(rocks,(x,y,-1.52),rx,ry,h,a,9061+k*43,quality,True,pal)
    for k,(x,y,rx,ry,h,a) in enumerate(GROTTO):
        rock(rocks,(x,y,-.20),rx,ry,h,a,9181+k*81,quality,True,2)
    for which,sites in enumerate(SITES):
        for i,(cx,cy,amount,bush) in enumerate(sites):
            frame=at_bank(land.banks[which],(cx,cy),which)
            seed=10041+2039*which+73*i
            rng=Random(seed)
            for j in range(amount*2+1):
                along=rng.uniform(-1.56,1.56)
                offset=rng.uniform(.32,1.23)
                x,y=bankpoint(frame,along,offset)
                size=rng.uniform(.24,.64)*(1.2 if j==0 and amount==2 else 1)
                if not bridge_clear(x,y):continue
                rock(rocks,(x,y,-1.51),size,size*rng.uniform(.53,.96),
                     rng.uniform(.59,1.28),rng.uniform(0,TAU),seed+5*j,
                     quality,x>100 and size>.45,rng.choice((0,0,1,2)))
                # A few finer blocks around the heel of each pocket.
                if j%2==0:
                    px,py=bankpoint(frame,along+rng.uniform(-.55,.55),offset+rng.uniform(.34,.73))
                    rock(rocks,(px,py,-1.39),size*.48,size*.32,rng.uniform(.28,.51),
                         rng.uniform(0,TAU),seed+239+j,quality,False,2)
            for j in range(amount+int(i%3==0)):
                x,y=bankpoint(frame,rng.uniform(-1.20,1.20),rng.uniform(.60,1.53))
                if not bridge_clear(x,y):continue
                tuft(reeds,(x,y,WATER-.15),rng.uniform(.44,.84),
                     seed+417+j*31,quality,broad=(i+j)%6==1,flower=(i+j)%4==0)
            if bush:
                x,y=bankpoint(frame,rng.uniform(-.61,.61),-rng.uniform(.63,1.08))
                if bridge_clear(x,y):
                    ground=max(.027,land.mound(x,y)) if which else .018
                    shrub(shrubs,(x,y,ground-.018),rng.uniform(.55,.95),
                          rng.uniform(.39,.69),seed+163,quality)
    # A single compact stand of emergent broad leaves beyond the nearer arch.
    for j,(x,y,s) in enumerate(((88.2,249.01,1.15),(88.63,248.84,1.09),
                                 (87.91,249.36,.90),(88.92,249.14,.78),(87.64,248.88,.71))):
        tuft(reeds,(x,y,WATER-.18),s,14841+j*43,quality,broad=j<3,flower=j in (0,3))
    # Low, irregular rushes in joints on the foreground rock tips.
    for j,(x,y,z,s) in enumerate(((109.04,239.62,-.51,.58),(107.84,239.90,-.42,.47),
                                   (105.93,250.78,-.60,.57),(105.63,251.46,-.68,.69),
                                   (106.74,250.32,-.52,.43),(106.56,241.17,-.34,.67),
                                   (106.33,241.32,-.39,.46),(102.74,240.51,WATER-.18,.86),
                                   (102.39,240.83,WATER-.15,.61),(101.90,250.91,WATER-.16,.85),
                                   (102.31,250.71,WATER-.18,.63))):
        tuft(reeds,(x,y,z),s,24001+j*37,quality,flower=j in (0,3))
    # Restrict floating leaves to sheltered pockets well clear of the bridge openings.
    for j,(cx,cy,count) in enumerate(((67.6,257.67,6),(92.1,249.21,5),(104.2,250.39,4))):
        rng=Random(17063+j*108)
        for k in range(count):
            a=k*GOLDEN+rng.uniform(-.22,.22)
            d=.31*sqrt(k)
            pad(lotus,cx+d*cos(a),cy+.68*d*sin(a),rng.uniform(.14,.25),
                rng.choice((.008,.018,.053,.11)),14610+j*113+k,quality)
    for mesh,name in ((rocks,'砚池 · 临水叠石与岩隙'),(reeds,'砚池 · 菖蒲芒苇'),
                      (shrubs,'砚池 · 岸坡低灌'),(lotus,'砚池 · 零星荷叶')):
        mesh.send(name)

