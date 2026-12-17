"""Local heritage meshes for the former Danyang campus. Units are metres.

The 2021 local media photographs M09-M13 and M25 and the hall view S01
are the visual references. All geometry belongs to the caller's active group.
Positive y is the front of inscriptions and statuary.

References (reference-image identifiers match 考证/文庙):
  M09/M10 stone bridge sides and the signed entrance to Huanqing Bridge;
  M11/M13 pavilion and shaded arcade, M12 open timber trellis, M25 gate/statue.
  Danyang Media Center, 3 Oct 2021: https://www.sohu.com/a/493346347_121117475
  S01 school exhibition room, S04 historical lost hall, S02/S03 new campus:
  https://www.sina.cn/news/detail/5345875325094442.html
  Zhi-bao Zhu, Danyang Daily, 4 Mar 2017: https://www.dy001.cn/2017/0304/24086.shtml
  BUCT alumni visit (Chen Qi and Zhang Qian): https://xb.buct.edu.cn/_upload/article/files/53/83/db5684a14d708c1311810ac2e717/2f06d042-6a18-40ec-b3fb-522ac74ff05b.pdf#page=17
  The lions, stele profile and text density are reconstructed from textual descriptions,
  not photographic measurements. Frontal details of the present hall follow S01;
  its ends, depth and rear openings are inferred. No historical palace is instantiated.
"""
from math import sin, cos, pi, sqrt
from campus import box, cyl, rod, poly, slab, ball, sign

TAU=2*pi
ASH='#b9b39e'
LIMESTONE='#c9c0a8'
PALE='#dbd0b8'
RIM='#a69d88'
CUT='#999382'
STONE='#b6ad99'
DARK_WOOD='#483330'
TILE='#454a4b'
TILELIGHT='#656969'

def _quad(a,b,c,d,color):
    poly([a,b,c],color)
    poly([a,c,d],color)

def _facing(pts,normal,color):
    p,q,r=pts[:3]
    a=[q[i]-p[i] for i in range(3)]
    b=[r[i]-p[i] for i in range(3)]
    n=(a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
    if sum(u*v for u,v in zip(n,normal))<0:pts=pts[::-1]
    poly(pts,color)

def _up(a,b,c,d,col):
    _facing([a,b,c],(0,0,1),col)
    _facing([a,c,d],(0,0,1),col)

def _strip(s0,s1,col):
    for i in range(len(s0)-1):
        _quad(s0[i],s0[i+1],s1[i+1],s1[i],col)

def _line(points,r,col,n=5):
    for a,b in zip(points,points[1:]):rod(a,b,r,col,n)

def _loft(layers,col,n=12):
    """Elliptical sections (cx,cy,z,rx,ry)."""
    rings=[[(x+rx*cos(TAU*i/n),y+ry*sin(TAU*i/n),z) for i in range(n)] for x,y,z,rx,ry in layers]
    for a,b in zip(rings,rings[1:]):
        _strip(a+[a[0]],b+[b[0]],col)
    poly(rings[0][::-1],col)
    poly(rings[-1],col)

def _bead(x,y,z,s):
    cyl(x,y,z-.055*s,.19*s,.15*s,ASH,8,.14*s)
    ball(x,y-.008*s,z+.085*s,.115*s,.14*s,.145*s,STONE,8)
    ball(x,y+.055*s,z+.19*s,.10*s,.105*s,.101*s,LIMESTONE,7)
    for k in (-1,1):
        ball(x+k*.077*s,y+.024*s,z+.235*s,.038*s,.035*s,.041*s,ASH,6)
    ball(x,y+.132*s,z+.165*s,.072*s,.05*s,.043*s,ASH,6)

def _deck(y):
    return .055+1.03*(max(0.,1-(y/5)**2))**1.45

def _arch(y):
    return -1.20+1.69*sqrt(max(0.,1-(y/3.28)**2))

def bridge():
    """10.0 x 4.0 m single-span bridge, chord on y; shore z=0, water z=-1.20."""
    br=2.;span=3.28
    ys=[-5,-4.6,-4.1,-3.75,-3.5,-span]
    ys+=sorted(span*cos(pi*i/24) for i in range(1,24))
    ys +=[span,3.5,3.75,4.1,4.6,5]
    masonry=['#a59f8e','#b4ad9a','#aaa494','#b6ad98']
    for j,(a,b) in enumerate(zip(ys,ys[1:])):
        inside=a>=-span-.0001 and b<=span+.0001
        z0,z1=(_arch(a),_arch(b)) if inside else (-1.48,-1.48)
        d0,d1=_deck(a),_deck(b)
        col=masonry[(j*3)%4]
        _quad((-br,a,d0),(br,a,d0),(br,b,d1),(-br,b,d1),LIMESTONE if j%4 else '#c4bba6')
        for x in (-br,br):
            _facing([(x,a,z0),(x,b,z1),(x,b,d1),(x,a,d0)],(x,0,0),col)
            _facing([(x*1.012,a,d0-.12),(x*1.012,b,d1-.12),(x*1.012,b,d1),(x*1.012,a,d0)],(x,0,0),ASH)
        _quad((-br,a,z0),(-br,b,z1),(br,b,z1),(br,a,z0),'#948f81')
        if inside:
            for x in (-2.014,2.014):
                aa=pi*(ys.index(a)-5)/24;bb=pi*(ys.index(b)-5)/24
                pts=[(x,-span*cos(aa),-1.2+1.69*sin(aa)),
                     (x,-span*cos(bb-.009),-1.2+1.69*sin(bb-.009)),
                     (x,-(span+.25)*cos(bb-.009),-1.2+1.96*sin(bb-.009)),
                     (x,-(span+.25)*cos(aa),-1.2+1.96*sin(aa))]
                _facing(pts,(x,0,0),['#c7bea7','#b6ad98','#c3bba4','#cfc3aa'][j%4])
    for end in (-5,5):
        _facing([(-br,end,-1.48),(br,end,-1.48),(br,end,_deck(end)),(-br,end,_deck(end))],(0,end,0),ASH)
    # Tightly jointed slabs, staggered like a stone-paved lane.
    for j in range(16):
        y=-4.7+j*.60;z=_deck(y)+.009
        rod((-1.78,y,z),(1.78,y,z),.009,CUT,4)
        xx=(-.84 if j%2 else .04)
        for x in (xx,xx+1.55):
            if x<1.75:rod((x,y,z),(x,min(4.99,y+.57),_deck(min(4.99,y+.57))+.008),.008,CUT,4)
    for ss in (-1,1):
        x=ss*1.86
        posts=[-4.86,-3.48,-2.10,-.70,.70,2.10,3.48,4.86]
        for j,y in enumerate(posts):
            z=_deck(y)
            box(x,y,z,.31,.34,1.00,STONE)
            box(x,y,z+.90,.36,.37,.08,LIMESTONE)
            _bead(x,y,z+1.02,.95)
        for j,(a,b) in enumerate(zip(posts,posts[1:])):
            a+=.14;b-=.14;za=_deck(a);zb=_deck(b)
            for side in (-1,1):
                xx=x+side*.10
                _facing([(xx,a,za+.05),(xx,b,zb+.05),(xx,b,zb+.55),(xx,a,za+.55)],(side,0,0),ASH)
                _facing([(xx,a,za+.73),(xx,b,zb+.73),(xx,b,zb+.83),(xx,a,za+.83)],(side,0,0),LIMESTONE)
                _line([(xx+side*.006,a,za+.12),(xx+side*.006,b,zb+.12)],.015,RIM,4)
            _quad((x-.10,a,za+.55),(x+.10,a,za+.55),(x+.10,b,zb+.55),(x-.10,b,zb+.55),LIMESTONE)
            _quad((x-.105,a,za+.83),(x+.105,a,za+.83),(x+.105,b,zb+.83),(x-.105,b,zb+.83),PALE)
            # Stylised branch relief within each field, narrow carved balusters over it.
            y=(a+b)/2;z=_deck(y)
            for u in (.21,.53,.81):
                yy=a+(b-a)*u;zz=_deck(yy)
                cyl(x,yy,zz+.53,.081,.22,STONE,6,.062)
            X=x+ss*.12
            _line([(X,a+.10,za+.21),(X,y,z+.32),(X,b-.15,zb+.39)],.018,RIM,4)
            for u in (.27,.48,.68):
                yy=a+(b-a)*u;zz=_deck(yy)+.28+.10*u
                rod((X,yy,zz),(X,yy+.11,zz+.11),.018,RIM,4)
        # Dragon-head waterspout at the crown of the stone arch.
        box(ss*2.09,0,.60,.28,.26,.22,STONE)
        ball(ss*2.23,.01,.68,.20,.15,.125,ASH,8)
        ball(ss*2.38,0,.64,.15,.105,.073,LIMESTONE,7)
        for yy in (-.077,.077):ball(ss*2.28,yy,.755,.045,.036,.033,CUT,6)

def _hip_edge(u,v,R,N):
    a=TAU*(u%N)/N+pi/6;b=a+TAU/N
    return ((1-v)*R*cos(a)+v*R*cos(b),(1-v)*R*sin(a)+v*R*sin(b))

def pavilion():
    """Single-eave, six-sided reading pavilion; eave diameter 5.55 m, ridge apex 4.82 m."""
    n=6;R=2.78
    slab([_hip_edge(i,0,2.35,n) for i in range(n)],-.01,.18,'#afa798')
    slab([_hip_edge(i,0,2.32,n) for i in range(n)],.17,.055,'#c6bcac')
    for i in range(n):
        a=TAU*i/n+pi/6
        x,y=2.03*cos(a),2.03*sin(a)
        nx,ny=2.03*cos(a+TAU/n),2.03*sin(a+TAU/n)
        cyl(x,y,.225,.169,.14,'#958a7e',10)
        cyl(x,y,.365,.128,2.43,'#703e3d',12,.116)
        cyl(x,y,2.73,.178,.16,'#4e3637',8)
        rod((x,y,2.8),(nx,ny,2.8),.105,'#573832',6)
        rod((x,y,2.64),(x*.80+nx*.20,y*.80+ny*.20,2.80),.059,'#714c42',6)
    slab([_hip_edge(i,0,2.31,n) for i in range(n)],2.84,.105,'#d1c7b0')
    cyl(0,0,2.82,.26,.035,'#77634d',n)
    def pt(i,u,v,drop=0):
        r=R*(1-u)+.08*u
        x,y=_hip_edge(i,v,r,n)
        curl=(abs(2*v-1)**2.4)
        z=3.00+.40*curl*(1-u)**2+1.55*(u**1.52)+drop
        return x,y,z
    for i in range(n):
        nu,nv=5,9
        for j in range(nv):
            v0=j/nv;v1=(j+1)/nv
            _quad(pt(i,0,v0,-.12),pt(i,0,v1,-.12),pt(i,0,v1),pt(i,0,v0),'#373839')
            for k in range(nu):
                u0=k/nu;u1=(k+1)/nu
                _quad(pt(i,u0,v0),pt(i,u0,v1),pt(i,u1,v1),pt(i,u1,v0),[TILE,'#4d5050','#515451'][(j+i)%3])
            _line([pt(i,k/nu,v0,.013) for k in range(nu+1)],.025,TILELIGHT,5)
            a=pt(i,.10,v0,-.13);b=pt(i,0,v0,-.13)
            rod(a,b,.042,'#735c4e',5)
        _line([pt(i,k/7,0,.042) for k in range(8)],.061,'#5d5955',6)
        tip=pt(i,0,0)
        rod((tip[0],tip[1],tip[2]),(tip[0]*1.022,tip[1]*1.022,tip[2]+.18),.070,'#655a53',7,.023)
    cyl(0,0,4.52,.16,.14,'#80695a',10,.12)
    ball(0,0,4.72,.098,.098,.115,'#9b7b68',8)


def pergola():
    """22.0 x 4.02 m open timber walkway, including deep benches on either side."""
    oak='#96603c';timber='#a16a3c';sun='#b07a49';shade='#765038'
    for x in (-1.65,1.65):
        for j in range(10):
            y=-10.4+j*20.8/9
            box(x,y,.0,.25,.25,.11,'#756453')
            box(x,y,.11,.206,.205,2.92,timber)
            if j<9:rod((x,y+.10,2.62),(x,y+.47,2.95),.047,oak,4)
            if j>0:rod((x,y-.10,2.62),(x,y-.47,2.95),.047,oak,4)
        box(x,0,2.94,.18,21.73,.22,oak)
        xi=x-(.19 if x>0 else -.19)
        for j in range(9):
            y=-10.4+(j+.5)*20.8/9
            box(xi,y,.11,.30,.16,.31,shade)
        for h in range(3):
            bx=xi+(h-1)*.14
            box(bx,0,.44,.126,20.62,.09,sun)
        box(x,0,.73,.083,20.65,.12,oak)
        box(x,0,.88,.084,20.65,.105,timber)
    for j in range(32):
        y=-10.82+j*21.64/31
        box(0,y,3.15,4.02,.11,.14,sun if j%3 else timber)

def _hallroof():
    halfx,halfy=10.16,5.47
    # The photo records a shallow single roof with a long horizontal dark-tile edge.
    # Front and back roofs continue across the short, slightly upturned hips.
    ridge=7.45;hi=5.75
    def roofpt(side,u,v):
        x=(v*2-1)*(halfx*(1-u)+ridge*u)
        y=side*halfy*(1-u)
        z=3.48+(hi-3.48)*(.48*u+.52*u*u)+.29*(abs(2*v-1)**5)*(1-u)**2
        return (x,y,z)
    for side in (-1,1):
        nx=34;steps=5
        for j in range(nx):
            v0=j/nx;v1=(j+1)/nx
            a=roofpt(side,0,v0);b=roofpt(side,0,v1)
            _quad((a[0],a[1],a[2]-.14),(b[0],b[1],b[2]-.14),b,a,'#353b3c')
            for k in range(steps):
                u0=k/steps;u1=(k+1)/steps
                _up(roofpt(side,u0,v0),roofpt(side,u0,v1),roofpt(side,u1,v1),roofpt(side,u1,v0),
                      ('#484b4e','#4d5052','#545453','#474a4c')[(j+2*int(side>0))%4])
            _line([roofpt(side,k/steps,v0) for k in range(steps+1)],.027,'#616362',5)
            if j%2==0:
                for off in (.07,.21):
                    xx=a[0]+off
                    box(xx,side*5.20,3.33+abs(2*v0-1)**5*.25,.055,.59,.075,'#d7d3c0')
        _line([roofpt(side,0,j/24) for j in range(25)],.053,'#55575a',6)
    for signx in (-1,1):
        def ends(u,v):
            y=(2*v-1)*halfy*(1-u)
            return signx*(halfx*(1-u)+ridge*u), y,3.48+(hi-3.48)*(.48*u+.52*u*u)+.29*(abs(2*v-1)**2.5)*(1-u)**2
        for j in range(12):
            for k in range(5):
                a,b=ends(k/5,j/12),ends(k/5,(j+1)/12)
                c,d=ends((k+1)/5,(j+1)/12),ends((k+1)/5,j/12)
                if k==4:_facing([a,b,c],(0,0,1),TILE)
                else:_up(a,b,c,d,('#494c4d','#515453')[j%2])
            _line([ends(k/5,j/12) for k in range(6)],.025,TILELIGHT,5)
        for side in (-1,1):
            _line([ends(k/8,1 if side>0 else 0) for k in range(9)],.072,'#5d5b58',7)
    rod((-ridge,0,hi),(ridge,0,hi),.115,'#5a5754',8)
    for x in (-ridge,ridge):
        cyl(x,0,hi,.11,.15,'#68625d',8,.07)

def _window(x,face,z,w,h):
    """Deep brown lattice window. Bright ochre rails and lower carved panels."""
    y=face*4.72;sg=face;wood='#694d3e';frame='#564238'
    box(x,y,z,w,.095,h,frame)
    box(x,y+sg*.058,z+.075,w-.15,.030,h-.14,'#3f4038')
    for k in range(4):
        xx=x-w*.45+k*w*.30
        box(xx,y+sg*.10,z+.06,.065,.065,h-.11,wood)
    for v in (.13,.40,h-.45,h-.34,h-.08):
        box(x,y+sg*.10,z+v,w-.07,.065,.055,wood)
    for q in (-1,0,1):
        cx=x+q*w*.30
        box(cx,y+sg*.09,z+.16,w*.235,.040,.18,'#7c5b44')
        for hgt in (.59,.83,1.07):
            offset=.09 if int(hgt*100)%2 else -.09
            X=cx+offset
            box(X,y+sg*.102,z+hgt,.25,.030,.023,wood)
            box(X-.115,y+sg*.102,z+hgt,.024,.030,.17,wood)
            box(X+.116,y+sg*.102,z+hgt-.12,.024,.030,.14,wood)
        box(cx,y+sg*.10,z+h-.27,w*.23,.055,.033,wood)
        box(cx,y+sg*.10,z+h-.20,.026,.05,.11,wood)

def _drum(x,y):
    # Semicircular door rests, vertical in the yz plane.
    shape=[(y-.028,0),(y+.71,0),(y+.71,.13)]
    for i in range(13):
        a=pi*i/12
        shape.append((y+.34+.35*cos(a),.14+.41*sin(a)))
    shape.append((y-.028,.12))
    for side in (-1,1):
        pts=[(x+side*.115,yy,zz+.075) for yy,zz in shape]
        poly(pts if side>0 else pts[::-1],'#a7a296')
    for j in range(len(shape)):
        a,b=shape[j],shape[(j+1)%len(shape)]
        _quad((x-.115,a[0],a[1]+.075),(x-.115,b[0],b[1]+.075),(x+.115,b[0],b[1]+.075),(x+.115,a[0],a[1]+.075),'#b5ad9a')

def hall():
    """Single-storey school exhibition hall. Front +y, roof 20.32 x 10.94, top 5.9 m."""
    wall='#e0d7b7';red='#a27972';base='#98776e'
    box(0,0,-.035,19.35,9.66,.15,'#b6afa2')
    box(0,0,.115,19.02,9.36,3.18,wall)
    box(0,0,.10,19.12,9.46,.225,base)
    for x in (-9.46,-1.53,1.53,9.46):
        for y in (-4.62,4.62):
            box(x,y,.125,.35,.35,3.21,red)
            box(x,y,.125,.39,.39,.26,base)
    for y in (-4.68,4.68):
        box(0,y,3.13,19.19,.18,.23,'#8d6760')
        box(0,y,3.32,19.18,.19,.13,'#a27d73')
    for x in (-9.47,9.47):
        box(x,0,3.16,.19,9.47,.255,'#9c766b')
    for face in (-1,1):
        for x in (-7.22,-3.87,3.87,7.22):
            _window(x,face,1.00,2.02 if abs(x)<5 else 2.25,1.78)
    box(0,4.74,.125,1.89,.13,2.75,'#4f3e33')
    for x in (-.431,.431):
        box(x,4.828,.18,.827,.065,2.37,'#634d3a')
        box(x,4.873,1.15,.62,.032,1.07,'#43443c')
        for j in range(5):
            xx=x-.25+.121*j;box(xx,4.892,1.16,.025,.024,1.05,'#775e48')
        for j in range(4):
            box(x,4.899,1.21+j*.23,.61,.025,.026,'#715640')
        box(x,4.881,.39,.55,.02,.5,'#72543d')
        box(x+(.29 if x<0 else -.29),4.91,1.10,.035,.055,.19,'#b4afa1')
    box(0,4.878,2.52,1.66,.05,.32,'#4e4940')
    sign('校史陈列室',0,4.913,2.685,1.34,.185,'#d9ba7a')
    for x in (-1.59,1.59):_drum(x,4.72)
    _hallroof()


def _sitting_lion(x,y,z,sc):
    """Small seated guardians set against central paifang jambs."""
    def sph(a,b,c,u,v,w,col=ASH,n=8):
        ball(x+a*sc,y+b*sc,z+c*sc,u*sc,v*sc,w*sc,col,n)
    box(x,y,z,.57*sc,.72*sc,.12*sc,'#b6aa98')
    sph(0,-.05,.39,.24,.29,.33,LIMESTONE,9)
    sph(0,.035,.62,.225,.20,.27,ASH,9)
    for k in (-1,1):
        sph(k*.135,.16,.325,.076,.092,.22,PALE)
        sph(k*.145,.23,.157,.095,.128,.061,LIMESTONE)
        sph(k*.176,-.13,.265,.113,.17,.145,STONE)
    sph(0,.049,.831,.205,.174,.203,STONE,10)
    sph(0,.13,.855,.162,.14,.138,LIMESTONE,9)
    for k in (-1,1):
        sph(k*.169,.018,.94,.065,.07,.062)
        sph(k*.098,.228,.875,.035,.021,.022,RIM,6)
        sph(k*.14,.04,.682,.078,.065,.075,PALE,7)
    sph(0,.233,.811,.122,.079,.060,ASH)
    sph(0,.270,.826,.048,.037,.027,RIM,7)

def _archcap(x,z,w):
    for side in (-1,1):
        X=w*.5
        _quad((x-X,0,z+.16),(x+X,0,z+.16),(x+X,side*.382,z),(x-X,side*.382,z),'#b8ac98')
        for j in range(max(5,round(w/.155))):
            xx=x-X+.09+j*.153
            if xx>=x+X:break
            rod((xx,0,z+.172),(xx,side*.390,z+.015),.021,'#d1c4ac',5)
    rod((x-w*.52,0,z+.155),(x+w*.52,0,z+.155),.057,'#b3a894',6)

def paifang():
    """Photographed four-post/three-opening gateway. Faces +y. Footprint 10.0 x 2.60 m."""
    rock='#c1b5a1'; shade='#afa28f';ink='#687769'
    for w,d,h,z,col in [(10,2.60,.085,0,'#aaa495'),(9.76,2.39,.095,.085,'#c4baaa')]:
        box(0,0,z,w,d,h,col)
    for idx,x in enumerate((-4.07,-1.79,1.79,4.07)):
        middle=idx in (1,2);cap=5.13 if middle else 4.36
        box(x,0,.18,.59,.58,cap-.18,rock)
        box(x,0,.18,.70,.69,.19,'#cdbfa9')
        box(x,0,cap-.07,.64,.64,.10,'#c4b7a2')
        cyl(x,0,cap+.03,.183,.12,shade,12,.198)
        cyl(x,0,cap+.15,.198,.91 if middle else .76,rock,12,.183)
        for k in range(5):
            zz=cap+.20+k*(.15 if middle else .12)
            for face in (-1,1):
                _line([(x-.13,face*.126,zz+.06),(x,face*.20,zz-.015),(x+.13,face*.126,zz+.04)],.014,'#aea18f',4)
        cyl(x,0,cap+(1.08 if middle else .92),.195,.095,shade,12,.17)
        if middle:_sitting_lion(x,.55,.19,1.06)
        else:
            for side in (-1,1):
                yz=[(side*.06,.19),(side*.96,.19),(side*.96,.38),(side*.80,.48),(side*.73,.70),
                    (side*.50,.85),(side*.36,1.13),(side*.11,1.13)]
                for off in (-.21,.21):
                    poly([(x+off,y,z) for y,z in yz],LIMESTONE)
                for a,b in zip(yz,yz[1:]+yz[:1]):
                    _quad((x-.21,a[0],a[1]),(x+.21,a[0],a[1]),(x+.21,b[0],b[1]),(x-.21,b[0],b[1]),rock)
                for sg in (-1,1):
                    pts=[(x+sg*.222,side*(.45+.21*cos(t*pi/9)),.57+.21*sin(t*pi/9)) for t in range(19)]
                    _line(pts,.025,shade,5)
    for cx,width,z0,middle in [(0,3.62,3.53,True),(-2.93,2.29,3.07,False),(2.93,2.29,3.07,False)]:
        box(cx,0,z0,width,.48,.12,shade)
        box(cx,0,z0+.12,width,.43,.16,rock)
        box(cx,0,z0+.28,width,.48,.10,'#cabea8')
        if middle:
            box(cx,0,z0+.38,width,.465,.58,rock)
            box(cx,0,z0+.96,width,.50,.09,shade)
            box(cx,0,z0+1.05,width,.43,.105,rock)
            for k in (-1,0,1):box(cx+k*width*.36,0,z0+1.155,.16,.37,.135,rock)
            box(cx,0,z0+1.29,width+.12,.56,.16,rock)
            _archcap(cx,z0+1.45,width+.18)
            for face,chars,ang in [(1,'澈澄里萬',0),(-1,'翠鎖青環',180)]:
                sign(chars,cx,face*.242,z0+.664,2.25,.31,ink,ang)
        else:
            box(cx,0,z0+.37,width,.44,.07,shade)
            for sx in (-1,1):box(cx+sx*width*.43,0,z0+.44,.20,.40,.18,rock)
            box(cx,0,z0+.625,width,.48,.19,rock)
            box(cx,0,z0+.815,width+.25,.57,.12,shade)
            _archcap(cx,z0+.935,width+.26)
    # Faint, vertically arranged inscriptions visible on the two inner piers.
    # The reading on the front stone gate is documented in the alumni field account.
    for x,line in [(-1.79,'砚池何浅吐千秋地韵谱就时代华章'),(1.79,'笔架虽小聚九霄天润秀成神州栋梁')]:
        for j,ch in enumerate(line):
            sign(ch,x,.304,3.97-.159*j,.125,.137,'#857f6d')

def confucius():
    """White standing statue, stacked black stone pedestal. Face +y; height 4.18 m."""
    basalt='#3b4040';edge='#565c59';ivory='#dedcd0';lit='#e9e6d8';ash='#c8c6bd';fold='#c7c5ba'
    box(0,0,0,1.86,1.62,.12,'#aaa99d')
    box(0,0,.12,1.68,1.42,.14,edge)
    box(0,0,.26,1.45,1.22,.76,basalt)
    box(0,0,1.02,1.56,1.36,.105,edge)
    box(0,0,1.125,1.40,1.20,.10,'#c6c4b6')
    # Two feet peep from the floor-length robe; layered cloth has unequal fronts.
    for sg in (-1,1):
        ball(.21*sg,.13,1.30,.168,.28,.080,ash,9)
    _loft([(0,-.04,1.27,.60,.40),(-.016,-.05,1.45,.59,.367),
           (.012,-.066,1.96,.48,.335),(0,-.055,2.42,.415,.295),
           (0,0,2.69,.46,.30),(-.02,-.035,3.11,.56,.319),
           (-.01,-.065,3.29,.425,.275),(0,-.025,3.39,.205,.17)],ivory,14)
    for j in range(9):
        th=.18+j*(pi-.36)/8
        pts=[]
        for k,(z,rx,ry) in enumerate(((1.31,.59,.40),(1.61,.546,.362),(1.95,.487,.334),(2.22,.445,.307),(2.65,.44,.292))):
            tt=th+.10*sin(j+k*.62)
            pts.append((rx*cos(tt),-.048+ry*sin(tt)+.008,z))
        _line(pts,.017,'#c6c4b9' if j%2 else '#e3e0d2',5)
    # Right-over-left front lapels meet at the sash and disappear beneath the sleeves.
    _line([(-.12,.16,3.37),(-.29,.224,3.22),(-.05,.304,2.99),(.234,.256,2.66)],.052,lit,7)
    _line([(.123,.16,3.36),(.211,.236,3.23),(.041,.30,3.031)],.042,ash,7)
    _loft([(0,-.016,2.55,.455,.307),(0,-.015,2.63,.46,.308)],ash,12)
    for sg in (-1,1):
        # Broad scholar sleeves hang by their elbows, turn inward across the chest.
        _loft([(sg*.48,.09,2.39,.177,.21),(sg*.47,.09,2.57,.239,.235),
               (sg*.479,0,2.83,.198,.215),(sg*.43,-.036,3.13,.19,.176),
               (sg*.34,-.025,3.245,.14,.141)],ivory,10)
        rod((sg*.552,.15,2.53),(sg*.145,.385,2.84),.177,ivory,11,.21)
        rod((sg*.279,.312,2.74),(sg*.14,.395,2.85),.196,lit,12,.193)
        _line([(sg*.51,.274,2.51),(sg*.38,.311,2.56),(sg*.25,.404,2.73)],.019,fold,6)
    ball(.045,.427,2.914,.137,.103,.084,'#d4d0c0',10)
    ball(-.074,.42,2.899,.128,.086,.073,lit,9)
    for k in range(3):
        _line([(-.02,.499,2.914-k*.022),(.049,.511,2.911-k*.022),(.118,.478,2.899-k*.019)],.011,ash,5)
    cyl(0,-.008,3.32,.145,.20,ash,10,.156)
    # Cheekbones, bent nose, brows, tied hair and pendant forked beard are carved in pale stone.
    _loft([(0,.036,3.389,.134,.149),(-.004,.049,3.475,.181,.185),
           (0,.045,3.627,.226,.199),(0,.005,3.806,.22,.177),
           (0,-.019,3.91,.164,.145)],ivory,12)
    for sg in (-1,1):
        ball(sg*.203,.019,3.627,.053,.074,.091,ash,8)
        _line([(sg*.041,.218,3.731),(sg*.103,.223,3.753),(sg*.178,.178,3.735)],.023,ash,6)
        _line([(sg*.059,.23,3.675),(sg*.108,.228,3.685),(sg*.155,.202,3.673)],.012,'#9c9e97',5)
        _line([(sg*.03,.246,3.557),(sg*.093,.224,3.534),(sg*.165,.161,3.48)],.029,ash,6)
    ball(0,.228,3.645,.056,.088,.092,lit,9)
    _loft([(0,.205,3.10,.028,.037),(-.017,.230,3.18,.099,.062),
           (0,.222,3.321,.140,.092),(0,.186,3.477,.165,.100),
           (0,.176,3.563,.134,.087)],ash,12)
    for k in (-1,0,1):
        _line([(k*.086,.255,3.46),(k*.071,.296,3.36),(k*.043,.282,3.24),(k*.015,.237,3.17)],.012,'#d6d3c7',5)
    _loft([(0,-.065,3.733,.193,.163),(0,-.042,3.843,.225,.204),
           (0,-.068,3.987,.185,.154),(0,-.080,4.015,.115,.104)],ash,12)
    ball(0,-.085,4.071,.145,.130,.113,ash,10)
    rod((-.185,-.09,4.052),(.19,-.09,4.078),.016,'#b2b3aa',6)


def stele():
    """Freestanding Manchu-Chinese stone tablet. Outline and 2.53 m height are approximations."""
    slab([(-.64,-.42),(.64,-.42),(.70,-.35),(.70,.35),(.64,.42),(-.64,.42),(-.70,.35),(-.70,-.35)],.0,.16,'#9c9a8f')
    box(0,0,.16,1.20,.65,.14,'#b2afa2')
    r=.50;th=.20;arc=[(.51,.27),(.51,2.07)]
    for j in range(15):
        a=j*pi/14
        arc.append((r*cos(a),2.09+.44*sin(a)))
    arc+=[(-.51,2.07),(-.51,.27)]
    for face in (-1,1):_facing([(x,face*th*.5,z) for x,z in arc],(0,face,0),'#a9aa9e')
    for a,b in zip(arc,arc[1:]+arc[:1]):
        _quad((a[0],-th/2,a[1]),(b[0],-th/2,b[1]),(b[0],th/2,b[1]),(a[0],th/2,a[1]),'#999e95')
    for face in (-1,1):
        Y=face*.108
        for sx in (-1,1):
            _line([(sx*.437,Y,.38),(sx*.437,Y,2.025),(sx*.36,Y,2.23)],.014,'#8d938b',4)
            _line([(sx*.40,Y,2.143),(sx*.31,Y,2.22),(sx*.31,Y,2.37),(sx*.18,Y,2.357),(sx*.12,Y,2.25)],.019,'#b5b6a9',5)
            _line([(sx*.07,Y,2.38),(sx*.19,Y,2.41),(sx*.26,Y,2.36)],.017,'#8f968f',5)
        rod((-.416,Y,.398),(.416,Y,.398),.015,'#91978c',4)
        # Deliberately recessed columns of text at viewing distance.
        # No invented historical transcription: these strokes encode density and vertical direction.
        for j in range(10):
            xx=-.337+j*.074
            if j<4:
                for k in range(12):
                    h=1.94-k*.114;length=.064+.012*((j+k*3)%3)
                    rod((xx,Y,h),(xx,Y,h-length),.004,'#7e877e',4)
                    for w in range(3):
                        z=h-w*.020;sg=1 if (w+k)%3 else -1
                        rod((xx,Y,z),(xx+.017*sg,Y,z-.014),.004,'#828b82',4)
            else:
                for k in range(15):
                    h=1.94-k*.094
                    rod((xx-.013,Y,h),(xx+.013,Y,h),.0045,'#869086',4)
                    rod((xx+.002,Y,h+.007),(xx-.003,Y,h-.028),.0045,'#869086',4)
                    if (k+j)%3:
                        rod((xx-.011,Y,h-.018),(xx+.014,Y,h-.022),.004,'#869086',4)

def lion():
    """Stylised Danyang stone tianlu, a standing winged quadruped, facing +y."""
    stone='#b9b6a5';light='#c9c4b0';lo='#aaa998';dark='#878c80'
    slab([(-.58,-1.30),(.58,-1.30),(.68,-1.19),(.68,1.16),(.53,1.30),(-.53,1.30),(-.68,1.16),(-.68,-1.19)],0,.13,'#a49f90')
    box(0,-.02,.13,1.21,2.48,.13,lo)
    ball(0,-.10,1.01,.405,.862,.443,stone,14)
    ball(0,-.56,1.01,.407,.495,.46,stone,12)
    ball(0,.45,1.139,.384,.382,.463,light,12)
    for sg in (-1,1):
        # Each knee has a slightly different fore-aft placement; flattened, weight-bearing paws.
        for front in (False,True):
            y=.50 if front else -.62;xf=sg*.282
            sy=(.10*sg if front else -.09*sg)
            if front:
                _loft([(xf,.56+sy,.31,.103,.145),(xf,.52+sy,.48,.093,.12),
                       (xf*.98,.51+sy,.72,.141,.126),(xf*.92,.46,.96,.180,.181),
                       (xf*.77,.43,1.22,.168,.148)],stone,10)
            else:
                _loft([(xf,-.69+sy,.31,.105,.135),(xf,-.73+sy,.50,.106,.118),
                       (xf,-.79+sy,.65,.135,.145),(xf*.96,-.63,.83,.189,.19),
                       (xf*.87,-.54,1.064,.209,.25)],stone,10)
            py=(.56+sy if front else -.69+sy)
            ball(xf,py+.071,.302,.145,.204,.071,lo,9)
            for digit in (-1,0,1):
                ball(xf+digit*.078,py+.191,.303,.046,.073,.042,light,7)
        # Wing feathers are carved along the flank, rather than freestanding bird wings.
        # They taper towards the rump in three rhythmic, hooked sweeps.
        x=sg*.389
        contour=[(x,.54,1.24),(x,.33,1.392),(x,.057,1.37),(x,-.23,1.29),
                 (x,-.53,1.23),(x,-.80,1.26),(x,-.64,1.09),(x,-.40,1.08),
                 (x,-.62,.997),(x,-.39,.965),(x,-.119,1.007),(x,-.20,.902),(x,.05,.932),(x,.34,1.045)]
        # Fan triangulation around an interior fan centre preserves the outline.
        for a,b in zip(contour,contour[1:]+contour[:1]):
            poly([(sg*.431,.014,1.138),a,b],light)
        for k in range(3):
            _line([(sg*.444,.40,1.236-k*.035),(sg*.447,.27,1.289-k*.084),
                   (sg*.438,-.03,1.272-k*.087),(sg*.429,-.34,1.21-k*.077),
                   (sg*.408,-.56+.06*k,1.20-k*.093)],.018,lo,5)
        _line([(sg*.26,.72,1.42),(sg*.36,.54,1.38),(sg*.408,.40,1.24)],.035,lo,6)
    # Up-curved tail, curled tightly above the rump.
    _line([(0,-.87,1.08),(.10,-1.06,1.16),(.135,-1.17,1.33),(.13,-1.12,1.53),(.09,-.99,1.57),(.06,-.93,1.49)],.055,stone,8)
    ball(.06,-.92,1.45,.086,.089,.091,light,8)
    _loft([(0,.50,1.25,.265,.28),(0,.54,1.399,.303,.28),
           (0,.62,1.57,.267,.269),(0,.70,1.69,.225,.203)],stone,12)
    ball(0,.743,1.706,.258,.295,.287,light,12)
    ball(0,.917,1.626,.204,.188,.116,stone,10)
    ball(0,.987,1.626,.163,.197,.082,light,10)
    ball(0,.986,1.524,.13,.167,.052,lo,9)
    ball(0,1.059,1.57,.122,.131,.026,dark,8)
    ball(0,1.105,1.672,.112,.094,.056,lo,9)
    for sg in (-1,1):
        ball(sg*.174,.891,1.758,.052,.078,.050,lo,8)
        ball(sg*.175,.938,1.759,.025,.027,.023,dark,7)
        _line([(sg*.10,.928,1.797),(sg*.173,.901,1.818),(sg*.218,.834,1.792)],.031,light,7)
        rod((sg*.110,1.075,1.623),(sg*.110,1.078,1.558),.020,'#d3cfba',6,.005)
        ball(sg*.196,.64,1.85,.082,.083,.12,stone,9)
        for k in range(4):
            y=.61-.060*k
            _line([(sg*.19,y,1.81-k*.04),(sg*.26,y-.043,1.69-k*.081),
                   (sg*.24,y-.073,1.54-k*.078)],.042,lo,7)
    rod((0,.70,1.933),(0,.619,2.055),.078,stone,9,.049)
    rod((0,.619,2.055),(0,.504,2.154),.049,stone,8,.009)


def gallery(length=18.0):
    """M13 tile-covered colonnade, separate from the M12 roofless wooden trellis.
    Local y follows its length, the 2.42 m wide eaves sit 2.62 m above the terrain.
    Pass the photographically/satellite-derived length when placing between pavilions.
    """
    length=max(2.5,float(length));span=length-.75
    count=max(2,int(round(span/2.65))+1)
    box(0,0,-.025,2.11,length-.38,.105,'#a4a192')
    box(0,0,.080,2.1,length-.37,.036,'#bcb3a0')
    for side in (-1,1):
        x=side*.84
        for j in range(count):
            y=-span*.5+span*j/(count-1)
            cyl(x,y,.115,.12,.14,'#9c9380',10)
            cyl(x,y,.255,.083,2.11,'#895f42',10,.077)
            box(x,y,2.295,.235,.27,.16,'#705039')
            if j and j<count-1:
                for v in (-1,1):
                    rod((x,y+v*.055,2.11),(x,y+v*.30,2.34),.034,'#7b573d',5)
        box(x,0,2.365,.14,span+.36,.16,'#654936')
        box(x,0,.53,.095,span,.086,'#7e5e48')
        box(x-side*.09,0,.41,.26,span,.073,'#8d7157')
    # Gentle cylindrical tile profile, pitched across x.
    def pt(side,u,y):
        return side*1.21*(1-u),y,2.56+.50*u+.12*u*u
    cols=('#474e4e','#4d5252','#525653')
    ntiles=round(length/.28)
    for side in (-1,1):
        for k in range(ntiles):
            y0=-length/2+k*length/ntiles;y1=-length/2+(k+1)*length/ntiles
            for j in range(3):
                _up(pt(side,j/3,y0),pt(side,j/3,y1),pt(side,(j+1)/3,y1),pt(side,(j+1)/3,y0),cols[k%3])
            _line([pt(side,i/3,y0) for i in range(4)],.024,'#5a6060',5)
        box(side*1.19,0,2.45,.09,length,.105,'#494747')
    rod((0,-length/2,3.175),(0,length/2,3.175),.065,'#656460',8)

