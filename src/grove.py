"""Instanced woody plants of the Danyang school garden.

build(0) creates the lightweight glTF meshes; build(1) retains the same large
branch structure and adds woody shoots, folded leaves, needle sprays and willow
switches. Each tree has one bark and four foliage materials, all ordinary sRGB.
The points are in metres, with each root centred at the local ground origin.
"""
from math import sin, cos, sqrt, pi, hypot
from random import Random
from campus import group, emit, groups

TAU=2*pi
GOLDEN=2.39996323
# Palette order is bark, shaded foliage, interior, normal green and new/sunlit foliage.
CAM0=('#685f50','#3e5142','#52684c','#6b805d','#8a9870')
CAM1=('#6c6051','#435440','#596d4f','#70815c','#8d996e')
CAM2=('#635c51','#3e5246','#516a50','#6a815e','#84956d')
GOLD=('#706558','#626d49','#7d8752','#9b9c5d','#b4aa72')
CEDAR=('#675f53','#354b44','#4a6257','#61796a','#829383')
WILLOW=('#6c6454','#526044','#6c7d53','#859663','#a1a977')
PALETTES=(CAM0,CAM1,CAM2,GOLD,CEDAR,WILLOW)
LEAF_COLORS=frozenset(c for pal in PALETTES for c in pal[1:])
BARK_COLORS=frozenset(pal[0] for pal in PALETTES)
# Width and height measured on the shared local shooting frame, before scaling.
# Fixing this frame keeps the trunk and primary forks registered across levels;
# the outermost spring shoots can extend beyond the nominal canopy.
_REFERENCE_EXTENT={'~cam0':(8.79,10.62),'~cam1':(8.82,10.63),'~cam2':(8.07,10.63),
                   '~gold':(8.49,10.28),'~cedar':(6.77,11.53),'~willow':(9.16,9.31)}

def _add(a,b):return a[0]+b[0],a[1]+b[1],a[2]+b[2]
def _sub(a,b):return a[0]-b[0],a[1]-b[1],a[2]-b[2]
def _mul(a,k):return a[0]*k,a[1]*k,a[2]*k
def _lerp(a,b,t):return _add(a,_mul(_sub(b,a),t))
def _dot(a,b):return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
def _cross(a,b):return a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]
def _unit(a):
    v=sqrt(_dot(a,a))
    return _mul(a,1/max(v,.000001))
def _polar(a,r,z):return cos(a)*r,sin(a)*r,z
def _polaradd(p,a,r,dz):return _add(p,_polar(a,r,dz))

class _Mesh:
    def __init__(self,colors):
        self.v=[];self.f=[];self.c=[];self.colors=colors
    def part(self,vertices,faces,color):
        ix=len(self.v);self.v.extend(vertices)
        self.f.extend(tuple(ix+u for u in t) for t in faces)
        if isinstance(color,list):self.c.extend(self.colors[j] for j in color)
        else:self.c.extend([self.colors[color]]*len(faces))
    def tube(self,pts,radii,n=6,material=0,phase=.1,rough=.055):
        """Continuous loft rather than capped cylinders at successive junctions."""
        v=[];f=[];last=None
        for j,(p,r) in enumerate(zip(pts,radii)):
            tang=_unit(_sub(pts[min(j+1,len(pts)-1)],pts[max(0,j-1)]))
            ref=(1.,0.,0.) if last is None and abs(tang[0])<.88 else ((0.,1.,0.) if last is None else last)
            u=_unit(_sub(ref,_mul(tang,_dot(ref,tang))));w=_cross(tang,u);last=u
            for k in range(n):
                a=phase+k*TAU/n
                rr=r*(1+rough*(sin(3*a+phase+.31*j)+.55*cos(5*a-.16*j)))
                v.append(_add(p,_add(_mul(u,cos(a)*rr),_mul(w,sin(a)*rr))))
        for j in range(len(pts)-1):
            for k in range(n):
                h=(k+1)%n;A=j*n+k;B=j*n+h;C=B+n;D=A+n
                f.extend(((A,B,C),(A,C,D)))
        # Ends generally disappear inside a larger branch; close root and terminal sections.
        for k in range(1,n-1) if n>3 or radii[0]>.185 else ():
            f.append((0,k+1,k))
            a=(len(pts)-1)*n;f.append((a,a+k,a+k+1))
        self.part(v,f,material)
        return v
    def leaf(self,p,a,length,width,lift,bank,color,kind=0):
        """A doubled lance: asymmetrical blade, raised midrib and drooping/drifting tip."""
        ca,sa=cos(a),sin(a)
        d=(ca,sa,lift);l=(-sa*width,ca*width,bank*width)
        mid=_add(p,_mul(d,length*.48));mid=_add(mid,(0.,0.,width*.21))
        left=_add(_add(p,_mul(d,length*.39)),l)
        right=_sub(_add(p,_mul(d,length*.51)),l)
        tip=_add(_add(p,_mul(d,length)),(l[0]*.13,l[1]*.13,-width*(.35 if kind else .52)))
        self.part([p,right,mid,left,tip],[(0,1,2),(0,2,3),(2,1,4),(3,2,4)],color)
    def twig(self,a,b,r,high):
        self.tube([a,b],[r,r*.25],4 if high else 3,0,rough=.02)
    def finish(self,name,span,height):
        width,top=_REFERENCE_EXTENT[name]
        k=span/width;kz=height/top
        groups.pop(name,None)
        group(name)
        emit([(x*k,y*k,max(0.,z*kz)) for x,y,z in self.v],self.f,self.c)

def _root(m,r,height,lean,quality,seed):
    """Buttress flares, a gently leaning trunk and an irregular continuing leader."""
    rr=Random(seed);phase=rr.random()*TAU
    pts=[];rad=[]
    for u,sz in [(0,1.45),(.024,1.11),(.105,.93),(.24,.83),(.41,.71),(.59,.49),(.75,.31),(.89,.16),(1,.045)]:
        x=lean[0]*(u**1.55)+.15*sin(u*6+phase)*u
        y=lean[1]*(u**1.45)+.21*cos(u*6.4+phase)*u
        pts.append((x,y,height*u));rad.append(r*sz)
    side_count=11 if quality else 8
    facets=m.tube(pts,rad,side_count,phase=phase,rough=.09)
    if quality:
        _bark(m,facets,side_count,Random(seed+618),56 if height<8.0 else 88)
    for i in range(6 if quality else 4):
        a=phase+i*TAU/(6 if quality else 4)+rr.uniform(-.18,.18)
        start=_polar(a,.08,.71+rr.random()*.31)
        mid=_polar(a,r*.76,.20)
        end=_polar(a,r*(1.7+rr.random()),.026)
        m.tube([start,mid,end],[r*.30,r*.32,r*.041],5 if quality else 4,phase=a)
    return pts

def _bark(m,rings,ns,rng,count):
    # Elongated, slightly curling bark flakes share the parent bark material.
    # Interpolate directly on the trunk facets to keep them attached to the wood.
    for j in range(count):
        ring=rng.randrange(0,5)
        k=rng.randrange(ns);kn=(k+1)%ns
        a,b=rings[ring*ns+k],rings[ring*ns+kn];c,d=rings[(ring+1)*ns+k],rings[(ring+1)*ns+kn]
        u=rng.uniform(.14,.67);v=rng.uniform(.013,.57)
        w=rng.uniform(.028,.13);he=rng.uniform(.22,.41)
        def surface(s,t):return _lerp(_lerp(a,b,s),_lerp(c,d,s),t)
        base=surface(u,v);end=surface(u+rng.uniform(-.13,.15),v+he)
        right=surface(u+w,v+he*.48);left=surface(u-w*.45,v+he*.35)
        norm=_unit(_cross(_sub(b,a),_sub(c,a)))
        spine=_add(surface(u,v+he*.46),_mul(norm,rng.uniform(.006,.015)))
        m.part((base,right,spine,left,end),[(0,1,2),(0,2,3),(2,1,4),(3,2,4)],0)


def _at_height(pts,z):
    for a,b in zip(pts,pts[1:]):
        if z<=b[2]:return _lerp(a,b,(z-a[2])/(b[2]-a[2]))
    return pts[-1]

def _branch(m,a,b,crank,width,quality,major=True):
    flow=_sub(b,a)
    p1=_add(_lerp(a,b,.32),_mul(crank,.69))
    p2=_add(_lerp(a,b,.66),crank)
    pts=[a,p1,p2,b] if (major or quality) else [a,b]
    rr=[width,width*.82,width*.56,width*.21] if len(pts)==4 else [width,width*.17]
    m.tube(pts,rr,(7 if major else 5) if quality else (5 if major else 3),phase=flow[2],rough=.08)
    return pts

def _shade(z,relative,r):
    # Many leaves on a sunlit shoot share one colour. Neighbouring shoots are correlated.
    q=.52*relative+.32*max(0,min(1,(z-3)/7))+.24*r.random()
    return 1 if q<.32 else 2 if q<.59 else 3 if q<.83 else 4

def _spray(m,p,angle,length,width,rise,seed,color,threshold=4):
    """Overlapping, irregular terminal leaf group, built as open lobes along a curved twig.

    Opposing laminas have different lengths and heights. Gaps at the sides expose the
    crown interior, while the bent midribs give changing silhouettes at grazing angles.
    """
    rng=Random(seed);dx,dy=cos(angle),sin(angle);turn=rng.uniform(-.6,.6)
    vs=[];fs=[];cols=[];sgn=1 if rng.random()>.5 else -1
    for j in range(threshold):
        u=(j+.16)/threshold
        a=angle+turn*u;mid=_polaradd(p,a,length*u,length*(u*rise+.19*sin(pi*u)))
        for sg in (-1,1):
            ang=a+sg*(.40+rng.random()*.57)
            size=length*(.31+.25*sin(pi*(.10+u*.82)))*rng.uniform(.80,1.15)
            start=_polaradd(mid,a,-.075*length,-.012)
            c=_polaradd(mid,ang,size*.43,.13*size+rng.uniform(-.02,.06))
            right=_polaradd(c,ang-pi/2,width*(.82+rng.random()*.4),-.06*width)
            left=_polaradd(c,ang+pi/2,width*(.60+rng.random()*.4),-.20*width)
            end=_polaradd(mid,ang,size,size*(rise*.36+rng.uniform(-.22,.12)))
            ix=len(vs);vs.extend((start,right,c,left,end))
            if sg==sgn and j%2==1:
                fs.extend(((ix,ix+1,ix+2),(ix+1,ix+4,ix+2),(ix+2,ix+4,ix+3)))
            else:
                fs.extend(((ix,ix+1,ix+2),(ix,ix+2,ix+3),(ix+1,ix+4,ix+2),(ix+2,ix+4,ix+3)))
            cc=max(1,min(4,color+(1 if rng.random()<.17 else (-1 if rng.random()<.16 else 0))))
            cols.extend([cc]*(len(fs)-len(cols)))
    m.part(vs,fs,cols)

def _broad_anchors(m,variant,quality):
    """Different crowns share branching grammar, without sharing their silhouettes."""
    R=Random(984+variant*1023);off=R.random()*TAU
    lean=[(.22,-.16),(-.87,.28),(.31,.48),(-.29,-.42)][variant]
    trunk=_root(m,.333 if variant!=1 else .348,8.88,lean,quality,839+variant)
    fork=None
    if variant==1:
        fork=[_at_height(trunk,1.28),(.13,-.033,1.71),(.43,-.18,2.67),(.75,-.28,3.75),
              (1.08,-.27,4.81),(1.26,-.22,5.81)]
        m.tube(fork,[.227,.218,.182,.147,.120,.066],8 if quality else 5,phase=.73)
    # Endpoints are arranged in alternating lower, mid and high systems of lateral limbs.
    ends=[];nmain=11
    for i in range(nmain):
        rank=(0,2.7,1.4,3.1,4.9,5.7,3.9,6.6,7.5,8.5,10)[i];u=rank/(nmain-1)
        ang=off+i*GOLDEN+R.uniform(-.28,.28)
        z=2.12+u*3.80+R.uniform(-.20,.20)
        r=(3.09-.94*u*u)*R.uniform(.85,1.08)
        ztip=4.78+3.73*u+R.uniform(-.52,.39)
        # The second tree has two rising co-leaders, the third has a distinctly higher middle.
        if variant==1:r*=1+.24*cos(ang-off);ztip+=.49*cos(ang-off);z-=.65
        if variant==2:r*=.94+.20*cos(ang*2+.7);ztip+=.46*u;z+=.34
        if variant==3:ztip+=.31*sin(2*ang);r*=.96
        A=_at_height(fork,z) if fork and cos(ang)>.28 and z>1.45 else _at_height(trunk,z);B=_polaradd((lean[0]*.35,lean[1]*.35,0),ang,r*.70,ztip-.49)
        tangent=ang+R.choice([-1,1])*pi/2
        crank=_polar(tangent,R.uniform(.07,.33),-.25+R.uniform(-.1,.1))
        main=_branch(m,A,B,crank,.176*(1-.42*u),quality)
        for k in range(5):
            fan=(k-2)*.255+R.uniform(-.16,.16)
            rr=r*(.83+.19*(k%2))*(.92+R.random()*.18)
            dest=_polaradd((lean[0]*u,lean[1]*u,0),ang+fan,rr,ztip+R.uniform(-.69,.72)+(.24 if k==2 else 0))
            start=_lerp(main[1],main[-1],.22+.13*k)
            lateral=_polar(ang+fan+pi/2,R.uniform(-.19,.19),-.127)
            sec=_branch(m,start,dest,lateral,.076*(1-.29*u),quality,False)
            ends.append((dest,ang+fan,r,ztip, R.randrange(1<<30)))
        # Inner shoot above a crook fills the canopy without concealing every branch below it.
        inner=_polaradd(main[2],ang+R.uniform(-.6,.6),.31,1.0+R.random()*.36)
        _branch(m,main[2],inner,(.05,-.07,-.09),.054,quality,False)
        ends.append((inner,ang,r*.48,inner[2],R.randrange(1<<30)))
    for j in range(7):
        ang=off+j*GOLDEN
        end=_polaradd(trunk[-2],ang,.42+.69*(j%3)/2,1.04+R.uniform(-.28,.44))
        _branch(m,trunk[-3],end,(.03,.04,-.16),.061,quality,False)
        ends.append((end,ang,1.65,9.0,R.randrange(1<<30)))
    return ends


def _blade_pair(m,p,a,l,w,dz,k):
    """Two tilted triangles summarise one small tuft, not a flat horizontal card."""
    sh=_polaradd(p,a,l*.42,dz*.45)
    left=_polaradd(sh,a+1.39,w, .13*w)
    right=_polaradd(sh,a-1.27,w*.77,-.42*w)
    tip=_polaradd(p,a,l,dz-.27*w)
    m.part([p,right,tip,left],[(0,1,2),(0,2,3)],k)

def _leafhood(m,p,a,wx,wy,thick,seed,cc,quality,scallops=8):
    """A leafy inner bough: asymmetric ridgeline, drooping scalloped edge, broken underside.
    Its perimeter alternates long outer twigs and recesses. It is open on the underside
    between shoots and does not use a surface of revolution or a closed ellipsoid.
    """
    r=Random(seed); ca,sa=cos(a),sin(a)
    def coord(x,y,z):
        return (p[0]+ca*x-sa*y,p[1]+sa*x+ca*y,p[2]+z)
    n=scallops
    vs=[];fs=[];colors=[];rim=[]
    turn=r.uniform(0,TAU);peaks=[r.uniform(.75,1.19) for k in range(3)]
    for j in range(n):
        th=TAU*(j+r.uniform(-.17,.17))/n
        scallop=(.91+.19*sin(3*th+turn)+.12*cos(2*th-turn))
        xx=wx*cos(th)*scallop*r.uniform(.90,1.11)
        yy=wy*sin(th)*scallop*r.uniform(.80,1.15)
        h=thick*(.18+.22*sin(th+turn)+r.uniform(-.24,.17))
        top=coord(xx,yy,h)
        tip=coord(xx*(1+r.uniform(.09,.27)),yy*(.97+r.uniform(-.04,.22)),h-thick*r.uniform(.34,.79))
        vs.extend((top,tip));rim.append(tip)
    for k in range(3):
        th=turn/3+k*TAU/3
        vs.append(coord(wx*.33*cos(th),wy*.32*sin(th),thick*peaks[k]))
    # Loft to three offset high twigs, giving the summit several separated normals.
    centers=[2*n+k for k in range(3)]
    fs.append(tuple(centers));colors.append(min(4,cc))
    for j in range(n):
        k=(j+1)%n
        idx=int(((j/n-turn/(TAU*3))*3+.5)%3);nextidx=int(((k/n-turn/(TAU*3))*3+.5)%3)
        v0=2*j;v1=2*k
        fs.append((centers[idx],v0,v1));colors.append(cc if r.random()>.22 else max(1,cc-1))
        if nextidx!=idx:
            fs.append((centers[idx],v1,centers[nextidx]));colors.append(cc)
        fs.append((v0,v0+1,v1));colors.append(cc if j%3 else max(1,cc-1))
        if j%3:
            fs.append((v0+1,v1+1,v1));colors.append(max(1,cc-1) if j%2 else cc)
    m.part(vs,fs,colors)
    if quality:
        for j,tip in enumerate(rim):
            for k in range(2 if j%3 else 1):
                dr=a+TAU*j/n+r.uniform(-.67,.67)
                le=r.uniform(.154,.31)
                m.leaf(_polaradd(tip,dr,-.074*k,k*.055),dr,le,le*r.uniform(.24,.39),r.uniform(-.88,-.15),r.uniform(-.40,.55),cc)


def _crown_sprigs(m,p,a,span,seed,col,quality):
    """An assemblage of crooked foliar fans. Each fan has its own dip and twist;
    triangles nearer the ground turn downwards, while a few new shoots reach up.
    """
    r=Random(seed);nb=(3 if seed%3==1 else 2) if quality else (3 if seed%6==2 else 2)
    for b in range(nb):
        theta=a+GOLDEN*b+r.uniform(-.54,.54);yaw=theta+r.uniform(-.28,.25)
        droop=r.uniform(-.34,.40) if b%3==0 else r.uniform(-1.04,.61)
        length=span*r.uniform(.78,1.24)
        start=_polaradd(p,theta+pi,length*r.uniform(.21,.46),r.uniform(-.30,.39))
        tiers=3 if not quality else 4
        for j in range(tiers):
            v=(j+r.uniform(.16,.34))/tiers
            ang=yaw+r.uniform(-.12,.11)+.26*sin(v*pi)
            at=_polaradd(start,ang,length*v, length*(droop*v+.25*sin(pi*v)))
            for sg in (-1,1):
                orient=ang+sg*r.uniform(.37,1.30)
                le=length*r.uniform(.32,.55)*(1-.16*v)
                width=le*r.uniform(.25,.45)
                h=le*(droop+r.uniform(-.77,.36))
                sh=_polaradd(at,orient,le*.47, h*.48)
                left=_polaradd(sh,orient+1.31,width,width*r.uniform(.20,.96))
                right=_polaradd(sh,orient-1.49,width*.68,-width*r.uniform(.23,1.30))
                tip=_polaradd(at,orient,le,h-width*.23)
                col2=max(1,min(4,col+(1 if r.random()<.20 else (-1 if r.random()<.30 else 0))))
                if quality:
                    # The coarse lobe splits at its fork into overlapping individual oval
                    # leaves. Their stems and pointed tips never coincide along a straight cut.
                    stem=_lerp(at,tip,.15)
                    for sub in (-1,1):
                        ob=orient+sub*r.uniform(.30,.77)
                        size=le*r.uniform(.49,.73)
                        m.leaf(stem,ob,size,size*r.uniform(.22,.31),
                               droop+r.uniform(-.77,.35),r.uniform(-.83,.78),col2)
                        stem=_lerp(at,tip,.49)
                elif (j+b+int(sg==1))%3==0:
                    m.part([at,right,tip,left],[(0,1,2),(0,2,3)],col2)
                else:
                    # Single folded side of the innermost spray, with the shaded side open.
                    m.part([at,right,tip] if sg>0 else [at,tip,left],[(0,1,2)],col2)


def _broad(name,variant,quality):
    m=_Mesh((CAM0,CAM1,CAM2,GOLD)[variant]);ends=_broad_anchors(m,variant,quality)
    for i,(p,a,radial,z,seed) in enumerate(ends):
        R=Random(seed);cc=_shade(p[2],min(1,radial/3.5),R)
        span=R.uniform(1.17,1.63)
        _crown_sprigs(m,p,a,span,seed+771,cc,quality)
        if i%3==0:
            core=_polaradd(p,a,-span*(.52 if quality else .40),-.16)
            envelope=.69 if quality else .86
            _leafhood(m,core,a,span*.52*envelope,span*.45*envelope,span*.38*envelope,seed+921,max(1,cc-1),False,6)
        if i%17==5:
            # More foliage grows in the crotch of a spreading bough, visible only
            # through the peripheral leaves. This hangs below rather than at its tip.
            inside=_polaradd(p,a+pi,span*.83,-.41)
            _leafhood(m,inside,a,span*.62,span*.45,span*.38,seed+19,max(1,cc-1),False,6)
        if not quality:continue
        # Alternating leaves grow along a crooked shoot. Buds near the growing tip
        # are smaller and lighter; leaves on the shaded underside are sparse.
        for b in range(4):
            ori=a+GOLDEN*b+R.uniform(-.31,.31)
            base=_polaradd(p,ori,R.uniform(-.14,.13),R.uniform(-.24,.16))
            forward=span*R.uniform(.54,1.15);rise=R.uniform(.14,.90)*span
            if b%4==1:rise=-.18*span
            mid=_polaradd(base,ori,forward*.49,rise*.64+R.uniform(-.04,.06))
            end=_polaradd(base,ori+R.uniform(-.19,.19),forward,rise*.74)
            m.tube([base,mid,end],[.0135,.0086,.0028],3,cc if b%3 else 0,rough=0)
            nl=7+(b%3)
            for k in range(nl):
                u=(k+.65)/(nl+.20)
                at=_lerp(base,mid,u*2) if u<.5 else _lerp(mid,end,(u-.5)*2)
                sg=1 if k%2 else -1
                direction=ori+sg*R.uniform(.72,1.54)
                le=R.uniform(.175,.292)*(1-.29*u)
                leafcol=min(4,max(1,cc+(1 if u>.69 and R.random()<.6 else (-1 if b%4==1 and R.random()<.46 else 0))))
                m.leaf(at,direction,le,le*R.uniform(.24,.37),R.uniform(-.81,.72),R.uniform(-.65,.72),leafcol)
            if b==0:
                twig=_polaradd(mid,ori+1.18*sg,.24*span,.15)
                m.twig(mid,twig,.007,False)
                for k in range(3):
                    u=(k+.37)/3
                    at=_lerp(mid,twig,u)
                    m.leaf(at,ori+sg*(1.23+(-1)**k*.56),.17+R.random()*.06,.054,R.uniform(-.43,.7),R.uniform(-.6,.5),cc)
    m.finish(name,[8.28,8.05,7.60,8.10][variant],[10.05,9.72,10.35,9.8][variant])

def _cedar(quality):
    m=_Mesh(CEDAR);R=Random(8192);off=.49
    trunk=_root(m,.308,11.41,(.14,-.19),quality,917)
    buds=[]
    # Advancing whorls avoid rows of aligned branches. The lower branches are heavier.
    for level in range(10):
        u=level/10
        z=1.77+level*.86
        count=6 if level<7 else 5
        rotation=off+level*GOLDEN*.63+R.uniform(-.18,.13)
        for j in range(count):
            a=rotation+TAU*j/count+R.uniform(-.16,.16)
            reach=(3.11*(1-u)**.76+.13)*R.uniform(.83,1.12)
            at=_at_height(trunk,z+R.uniform(-.26,.23))
            drop=-.29*(1-u)+R.uniform(-.13,.07)
            p1=_polaradd(at,a,reach*.39,drop)
            p2=_polaradd(at,a+R.uniform(-.08,.08),reach*.74,drop*.95+.13)
            tip=_polaradd(at,a+R.uniform(-.055,.055),reach,.10+u*.41+R.uniform(-.26,.15))
            if quality:m.tube([at,p1,p2,tip],[.085*(1-.60*u),.059*(1-.53*u),.025,.007],5,phase=a)
            else:m.tube([at,p1,tip],[.085*(1-.60*u),.052,.007],3,phase=a)
            for side in (-1,1):
                for k in range(4 if level<8 else 3):
                    v=.15+.187*k
                    start=_lerp(at,p1,v/.39) if v<.39 else (_lerp(p1,p2,(v-.39)/.35) if v<.74 else _lerp(p2,tip,(v-.74)/.26))
                    ang=a+side*(.88-.28*v+R.uniform(-.16,.16))
                    le=reach*(.35+.14*sin(pi*v))*(1-.43*v)*R.uniform(.82,1.17)
                    color=1 if level<2 and k<2 else 2 if k%3 or level<6 else 3
                    # Fishtailed needle cushions, slender triangle edges split by small gaps.
                    ac=_polaradd(start,ang,le*.54,.19*le+R.uniform(-.08,.11))
                    end=_polaradd(start,ang,le,.035*le+R.uniform(-.17,.11))
                    wing=le*(.31+.15*(1-v))
                    left=_polaradd(ac,ang+pi/2,wing,-.18*le)
                    right=_polaradd(ac,ang-pi/2,wing*.86,-.30*le)
                    budseed=R.randrange(1<<30)
                    if quality or level<5 or k<3:
                        m.part([start,right,ac,left,end],[(0,1,2),(0,2,3),(2,1,4),(3,2,4)],color)
                    if quality:buds.append((start,ac,end,ang,le,color,budseed))
            # Deodar leaders and the soft tips of its mature lateral boughs
            # droop beyond the heavier horizontal scaffold.
            sway=Random(7729+level*83+j*151)
            over=(.16+.185*(1-u))*sway.uniform(.71,1.24)
            endtip=_polaradd(tip,a+.15,over,-over*(.69+.30*sway.random()))
            l=_polaradd(tip,a+1.2,over*.42,-over*.18)
            r=_polaradd(tip,a-1.0,over*.35,-over*.21)
            center=_polaradd(tip,a,over*.49,-over*.30)
            m.part([tip,r,endtip,l,center],[(0,1,4),(1,2,4),(4,2,3),(3,0,4)],3 if level>5 else 2)
            if quality:
                for k in range(5):
                    pt=_lerp(tip,endtip,(k+.2)/6)
                    _blade_pair(m,pt,a+(-1)**k*.84,over*.61,over*.15,-over*.33,3)
            if level>=6:
                _blade_pair(m,p2,a,reach*.39,reach*.13,.20,3)
    # Wind-bent solitary leader.
    at=trunk[-2]
    lead=[at,_lerp(at,trunk[-1],.50),trunk[-1],_polaradd(trunk[-1],.42,.38,-.12),_polaradd(trunk[-1],.49,.62,-.39)]
    m.tube(lead,[.079,.052,.024,.012,.004],5 if quality else 3)
    for k in range(31):
        u=(k+.6)/32;at=_lerp(lead[0],lead[2],u)
        ang=k*GOLDEN;dist=.13+.68*(1-u)**.70
        _blade_pair(m,at,ang,dist,dist*.24,.045+.15*u,3)
        if quality:
            for j in range(3):
                base=_polaradd(at,ang,dist*j/4,.03*j)
                _blade_pair(m,base,ang+(-1)**j*.65,dist*.35,.04,.05,4)
    for k in range(8):
        at=_lerp(lead[2],lead[-1],(k+.15)/8)
        _blade_pair(m,at,.49+(-1)**k*.93,.19-.07*k/8,.043,-.080,3)
    if quality:
        for start,ac,end,ang,le,cc,seed in buds:
            gen=Random(seed)
            for j in range(5):
                u=.08+.18*j
                at=_lerp(start,ac,2*u) if u<.5 else _lerp(ac,end,2*u-1)
                for side in (-1,1):
                    ori=ang+side*gen.uniform(.65,1.32)
                    length=le*(.19+.15*sin(pi*u))*gen.uniform(.82,1.30)+.05
                    center=_polaradd(at,ori,length*.40,.045)
                    tip=_polaradd(at,ori,length,.055+.045*gen.random())
                    width=max(.032,length*.24)
                    # One sharp, 3-D four-needle spray. Its lower face is open to transmission.
                    verts=[at, _polaradd(center,ori-1.47,width,-.014), tip,
                           _polaradd(center,ori+1.30,width*1.1,.006),
                           _polaradd(center,ori+1.65,width*.50,.082)]
                    col=cc+(1 if gen.random()<.43 else 0)
                    m.part(verts,[(0,1,2),(0,2,4),(0,4,3),(3,4,2)],min(4,col))
    m.finish('~cedar',6.0,12.0)


def _switch(p,a,l,wind,t,seed):
    # A drooping twig initially travels outward, then bends almost vertically.
    rng=seed*.00001
    proj=.19+.31*l
    rr=(1-(1-t)**3)*proj+sin(TAU*t*.85+rng)*.063*t
    dx=cos(a)*rr+wind*(.05+.10*t)*t
    dy=sin(a)*rr+.083*sin(t*4+rng)*t
    z=-l*(.16*t+.84*t**1.55)+sin(pi*t)*.055
    return p[0]+dx,p[1]+dy,p[2]+z

def _willow(quality):
    m=_Mesh(WILLOW);R=Random(16815);trunk=_root(m,.366,7.45,(.48,-.28),quality,483)
    heads=[]
    for i in range(10):
        a=.34+i*GOLDEN+R.uniform(-.22,.22);u=((i*3)%10)/9
        z0=2.0+u*2.46
        radius=1.67+.94*(1-u)+R.uniform(-.20,.18)
        top=6.67+u*1.72+R.uniform(-.29,.32)
        at=_at_height(trunk,z0);end=_polaradd((u*.28,-u*.12,0),a,radius*.64,top-.45)
        main=_branch(m,at,end,_polar(a+.94,.31,-.17),.189*(1-.32*u),quality)
        for j in range(4):
            ag=a+(j-1.5)*.36+R.uniform(-.13,.13)
            r=radius*R.uniform(.89,1.17)
            start=_lerp(main[1],main[-1],.26+.16*j)
            apex=_polaradd((u*.22,-u*.29,0),ag,r,top+R.uniform(-.47,.42))
            crotch=_lerp(start,apex,.57)
            crotch=(crotch[0],crotch[1],crotch[2]+.32)
            m.tube([start,crotch,apex],[.080,.054,.017],5 if quality else 3)
            heads.append((apex,ag,min(1.,r/2.88),R.randrange(1<<27)))
    for i in range(6):
        a=i*GOLDEN;at=trunk[-2]
        pos=_polaradd(trunk[-1],a,R.uniform(.41,1.12),R.uniform(.68,1.10))
        _branch(m,at,pos,_polar(a+.7,.17,.14),.073,quality,False)
        heads.append((pos,a,.49,R.randrange(1<<26)))
    for j,(head,a,outer,seed) in enumerate(heads):
        G=Random(seed);color=_shade(head[2],outer*.89,G)
        if j%3==0:_leafhood(m,_polaradd(head,a,-.10,-.08),a,G.uniform(.50,.73),G.uniform(.40,.63),G.uniform(.34,.56),seed+782,max(1,color-1),False,6)
        if quality:
            for j2 in range(2):
                theta=a+j2*2.17+.3
                _spray(m,head,theta,G.uniform(.76,1.10),.09,G.uniform(-.46,.24),seed+19+j2,color,threshold=2)
        else:
            for j2 in range(5):
                theta=a+j2*GOLDEN+G.uniform(-.24,.24)
                _blade_pair(m,_polaradd(head,theta,-.21,.09),theta,G.uniform(.6,1.08),G.uniform(.11,.23),G.uniform(-.46,.25),color)
        n=6 if quality else 2
        for k in range(n):
            t=(k+.3+.4*G.random())/n
            aa=a+(2*t-1)*1.40+G.uniform(-.38,.32)
            inward=(k%3==0 and (quality or j%3==1))
            p=_polaradd(head,aa,(-.68+G.random()*.22) if inward else (.23+G.random()*.43),
                        G.uniform(-.83,-.64) if inward else G.uniform(-.24,.22))
            length=(1.58+3.28*outer)*G.uniform(.47,1.08)+.51*max(0,sin(j*.48))
            # Long and short curtains coexist in one tree, with the ground visible below.
            length=min(p[2]-1.44,length)
            cc=max(1,min(4,color+(1 if G.random()<.24 else (-1 if G.random()<.20 else 0))))
            if quality:
                points=[_switch(p,aa,length,.48,h/3,seed+k) for h in range(4)]
                m.tube(([head]+points) if inward or k%2==0 else points,([.024] if inward or k%2==0 else [])+[.0158,.0108,.0062,.0019],3,cc if k%4 else 0)
                for h in range(12):
                    u=(h+.18+G.random()*.54)/12
                    base=_switch(p,aa,length,.48,u,seed+k)
                    ang=aa+(1 if h%2 else -1)*G.uniform(.66,2.25)
                    le=G.uniform(.189,.307)*(1-.24*u)
                    m.leaf(base,ang,le,le*G.uniform(.125,.216),G.uniform(-1.45,-.43),G.uniform(-.60,.6),cc,kind=1)
                    if h%4==0:
                        m.leaf(base,ang+2.0,le*.88,le*.124,-.93,-.2,cc,kind=1)
                    if k%2==0 and h%2==0:
                        # A second pendulous side shoot provides visible drapery in the
                        # middle distance while leaving cracks of light between the ranks.
                        hi=_switch(p,aa,length,.48,min(1,u+.19),seed+k)
                        xx=aa+(.8 if h%4 else -.82)
                        blade=G.uniform(.18,.30)*(1-.33*u)
                        jbase=_polaradd(base,xx,.105,-.030)
                        side1=_polaradd(jbase,xx,blade*.7,-blade*.75)
                        side2=_polaradd(jbase,xx-1.2,blade*.48,-blade*.62)
                        lo=_polaradd(hi,xx,blade,-.04)
                        m.part([jbase,side1,lo,side2],[(0,1,2),(0,2,3)],cc)
            else:
                # Parallel feathered switches create narrow strands through which
                # one can see the opposite bank. Their tips fall to different levels.
                for g in range(2):
                    zlen=length*(.69+.28*g+.10*G.random())
                    ori=aa+(.17 if g else -.27);drift=1 if g else -1
                    sp=_polaradd(p,ori+pi/2,.063*drift,G.uniform(-.15,.07))
                    verts=[];faces=[]
                    for h in range(4):
                        u=h/3;base=_switch(sp,ori,zlen,.48,u,seed+k+g*31)
                        width=(.095+.069*G.random())*(1-.77*u)
                        sideways=ori+pi/2+.57*sin(u*5+j+g)
                        verts.extend((_polaradd(base,sideways,width,-.08*(1-u)),
                                      _polaradd(base,sideways+pi,width*.65,-.18*(1-u))))
                    for h in range(3):
                        ix=2*h
                        faces.extend(((ix,ix+1,ix+2),(ix+1,ix+3,ix+2)))
                    m.part(verts,faces,cc)
    m.finish('~willow',8.27,10.0)

def build(quality=0):
    """Register all six local-space foliage templates in the active campus mesh registry."""
    high=bool(quality)
    for idx,name in enumerate(('~cam0','~cam1','~cam2','~gold')):
        _broad(name,idx,high)
    _cedar(high)
    _willow(high)

