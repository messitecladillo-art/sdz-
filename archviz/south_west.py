"""南门西庭，依据市融媒 2021 图25、图集_牌坊和带米网格的校舍航图。
园门和圆台的竖向尺寸、树荫下的种植边界为外观推定。保留已有孔子像、
万理澄澈坊、石狮、停车位和过桥，不在树冠遮挡处补造建筑。
"""
from math import cos, sin, pi, hypot, atan2, radians
from random import Random


A=radians(8.5)
C,S=cos(A),sin(A)
TAU=2*pi


def xyz(u,v,z):
    """Plaque axis points east-southeast, from the statue towards the forecourt."""
    return (93.6+C*u-S*v,337+S*u+C*v,z)


def box(b,u,v,z,length,width,height,mat):
    b.box(*xyz(u,v,z),length,width,height,mat,A)


def extrude(b,ring,bottom,top,mat):
    """Closed slab with CCW plan ring."""
    if sum(x*y1-y*x1 for (x,y),(x1,y1) in zip(ring,ring[1:]+ring[:1]))<0:
        ring=list(reversed(ring))
    n=len(ring)
    vs=[(x,y,z) for z in (bottom,top) for x,y in ring]
    fs=[tuple(reversed(range(n))),tuple(range(n,2*n))]
    fs.extend((i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n))
    b.add(vs,fs,mat)


def ring_sector(b,x,y,r0,r1,a0,a1,z,depth,mat,n=8):
    angles=[a0+(a1-a0)*i/n for i in range(n+1)]
    outer=[(x+r1*cos(a),y+r1*sin(a)) for a in angles]
    inner=[(x+r0*cos(a),y+r0*sin(a)) for a in reversed(angles)] if r0 else [(x,y)]
    extrude(b,outer+inner,z-depth,z,mat)


def disk(b,x,y,z,r,height,mat,n=40):
    b.tube((x,y,z-height),(x,y,z),r,mat,n)


def frame(b,m):
    # The rust-red garden frame is seen through the central gate opening behind
    # the statue. The lintel has a shallow crown and the opening remains clear.
    u=-37.55;span=8.42;d=.69;outside=span/2;half_open=3.29
    for side in (-1,1):
        v=side*(outside+half_open)/2;w=outside-half_open
        box(b,u,v,.104,d+.28,w+.27,.166,m['stone'])
        box(b,u,v,.260,d+.11,w+.12,.146,m['plinth'])
        box(b,u,v,1.82,d,w,3.04,m['oxide'])
        box(b,u,v,.353,d+.035,w+.035,.06,m['oxide'])
    # Two face profiles form one closed prismatic lintel. Most of its span is
    # near horizontal, as in the photograph, with no invented tile roof or sign.
    seg=12;vs=[];fs=[]
    for i in range(seg+1):
        v=-outside+2*outside*i/seg
        lift=.14*(1-(v/outside)**2)
        for du,z in ((-.5*d,3.26+lift),(.5*d,3.26+lift),(.5*d,3.98+lift),(-.5*d,3.98+lift)):
            vs.append(xyz(u+du,v,z))
    fs.extend(((0,1,2,3),(seg*4+3,seg*4+2,seg*4+1,seg*4)))
    for i in range(seg):
        for j in range(4):
            k=4*i+j;nn=4*i+(j+1)%4
            fs.append((k,k+4,nn+4,nn))
    b.add(vs,fs,m['oxide'])


def soil_bed(b,world,mat,curb,bottom=.02,top=.118):
    # Thin kerb set up in real 0.85 m curbstones, with visible expansion joints.
    extrude(b,world,bottom,top,mat)
    for p,q in zip(world,world[1:]+world[:1]):
        dx,dy=q[0]-p[0],q[1]-p[1];length=hypot(dx,dy)
        n=max(1,round(length/.87))
        for k in range(n):
            f=(k+.5)/n
            b.box(p[0]+f*dx,p[1]+f*dy,top+.003,length/n-.005,.098,.085,curb,atan2(dy,dx))


def garden_and_paving(b,m):
    # Two grass panels flank the statue approach. An opening on each side
    # continues the short transverse path to the existing monument/benches.
    for side in (-1,1):
        for u0,u1 in ((-36.80,-25.6),(-23.35,-8.65)):
            ring=[xyz(u0,side*2.81,0)[:2],xyz(u1-.31,side*2.81,0)[:2],
                  xyz(u1,side*3.11,0)[:2],xyz(u1,side*5.56,0)[:2],
                  xyz(u0,side*5.56,0)[:2]]
            soil_bed(b,ring,m['grass'],m['edge'],top=.112)
    # Granite approach behind the gate: its central dark line leads to the black
    # statue plinth, stopping before it and leaving every sculpture unobstructed.
    box(b,-14.22,0,.147,26.35,.22,.010,m['charcoal'])
    for u in (-28.06,-24.38,-16.55,-8.75,-1.47):
        box(b,u,0,.149,.09,5.54,.009,m['charcoal'])
    # Front centre strip. The existing wide grey flanking panels are retained.
    # Separate gold disks alternate on the light stone, clearly visible in image 25.
    start=2.0;length=18.38;cols=6;rows=20;width=4.13
    for i in range(rows):
        for j in range(cols):
            u=start+(i+.5)*length/rows;v=(j+.5)*width/cols-width/2
            box(b,u,v,.146,length/rows-.005,width/cols-.005,.016,m['pale' if (i+2*j)%4 else 'pale2'])
    for k in range(6):
        u=4.93+k*2.76;v=(-1 if k%2==0 else 1)*.656
        x,y,z=xyz(u,v,.155)
        disk(b,x,y,z+.0008,.326,.0025,m['rim'],48)
        disk(b,x,y,z+.0019,.315,.0016,m['disk'],48)
        for a in range(10):
            t=a*TAU/10+.14*k
            ax,ay=x+.289*cos(t),y+.289*sin(t)
            bx,by=x+.297*cos(t),y+.297*sin(t)
            b.tube((ax,ay,z+.0028),(bx,by,z+.0028),.002,m['rim'],5)


def cycad(b,m,u,v,size,seed):
    rng=Random(seed);x,y,_=xyz(u,v,0);ground=.14
    # Brown-glazed tapered ceramic tubs and flared rim; an exposed inner lip
    # shades the soil so the vessel remains visibly hollow in a low camera view.
    n=40;vs=[];fs=[]
    profile=((.30,.0),(.33,.045),(.385,.13),(.453,.395),(.466,.46),
             (.481,.488),(.478,.524),(.423,.524),(.419,.473),(.404,.423))
    for r,h in profile:
        for i in range(n):
            a=i*TAU/n;vs.append((x+size*r*cos(a),y+size*r*sin(a),ground+size*h))
    for k in range(len(profile)-1):
        for i in range(n):
            nxt=(i+1)%n
            fs.append((k*n+i,k*n+nxt,(k+1)*n+nxt,(k+1)*n+i))
    fs.append(tuple(reversed(range(n))))
    b.add(vs,fs,m['ceramic'])
    disk(b,x,y,ground+.444*size,.416*size,.018*size,m['soil'])
    for j in range(4):
        a=TAU*j/4+.24
        # Gold arcs echo the small pale decorative marks visible on the pots.
        for k in range(8):
            t0=a-.19+k*.047;t1=t0+.047
            points=[]
            for t in (t0,t1):
                h=.247+.045*cos((t-a)*16)
                r=.385+(.453-.385)*(h-.13)/.265+.006
                points.append((x+size*r*cos(t),y+size*r*sin(t),ground+size*h))
            b.tube(*points,.006*size,m['rim'],6)
    top=ground+.67*size
    b.tube((x,y,ground+.44*size),(x,y,top),.117*size,m['bark'],12)
    leafverts=[[],[]];leaffaces=[[],[]]
    for j in range(22):
        a=j*2.39996+rng.uniform(-.12,.12)
        reach=size*(.67 if j<13 else .43)*rng.uniform(.84,1.17)
        rise=size*(.57 if j<13 else .76)*rng.uniform(.85,1.08)
        bend=.67 if j<13 else .38
        def center(t):
            return (x+reach*t*cos(a),y+reach*t*sin(a),top+rise*(1.95*t-(.95+bend)*t*t))
        for k in range(5):
            b.tube(center(k/5),center((k+1)/5),size*(.012-.0016*k),m['stalk'],6)
        for k in range(13):
            t=.13+.064*k;px,py,pz=center(t)
            spread=reach*(.084+.16*sin(pi*t))*(1.18 if j<13 else .87)
            for sign in (-1,1):
                sa=a+sign*(.99-.26*t);wx=-sin(sa)*.010*size;wy=cos(sa)*.010*size
                tip=(px+cos(sa)*spread,py+sin(sa)*spread,pz+.066*size*(1-t))
                idx=(j+k)%2;verts=leafverts[idx];fs=leaffaces[idx];i=len(verts)
                verts.extend([(px,py,pz),(px+.45*(tip[0]-px)+wx,py+.45*(tip[1]-py)+wy,pz+.036*size),
                              tip,(px+.45*(tip[0]-px)-wx,py+.45*(tip[1]-py)-wy,pz+.023*size)])
                fs.extend(((i,i+1,i+2),(i,i+2,i+3)))
    for k in (0,1):b.add(leafverts[k],leaffaces[k],m['fern' if not k else 'tops'])


def border_planting(b,m):
    # Tree positions to the west of the gate already exist. The former bare slab
    # between their trunks is the long planted verge seen inside the boundary.
    for x0,x1 in ((13.15,47.0),(50.8,76.0)):
        def south(x):return 357.1+(x-10)*.147
        def north(x):return 346+(x-12.4)*.138+4.88
        ring=[(x0+.60,north(x0+.60)),(x1-.5,north(x1-.5)),(x1,north(x1)+.45),
              (x1,south(x1)-.76),(x0,south(x0)-.76),(x0,north(x0)+.53)]
        soil_bed(b,ring,m['litter'],m['edge'],top=.106)
    # The low yellow border is visible on the north edge of the paved forecourt.
    a=(97.78,321.74);c=(110.83,323.67);angle=atan2(c[1]-a[1],c[0]-a[0])
    nx,ny=-sin(angle),cos(angle);rng=Random(251025)
    ring=[(a[0]-.45*nx,a[1]-.45*ny),(c[0]-.45*nx,c[1]-.45*ny),
          (c[0]+.45*nx,c[1]+.45*ny),(a[0]+.45*nx,a[1]+.45*ny)]
    soil_bed(b,ring,m['grass'],m['edge'])
    verts=[[],[],[]];faces=[[],[],[]]
    for j in range(280):
        t=rng.random();s=rng.uniform(-.36,.36);x=a[0]+(c[0]-a[0])*t+s*nx;y=a[1]+(c[1]-a[1])*t+s*ny
        z=rng.uniform(.202,.321);rad=rng.uniform(.038,.067)
        k=0 if rng.random()<.32 else rng.choice((1,2));base=len(verts[k])
        verts[k].append((x,y,z+.025));phase=rng.random()*TAU
        for i in range(6):verts[k].append((x+rad*cos(phase+i*pi/3),y+rad*sin(phase+i*pi/3),z-.011*(i%2)))
        faces[k].extend((base,base+1+i,base+1+(i+1)%6) for i in range(6))
    for k in range(3):b.add(verts[k],faces[k],m[('tops','floret','amber')[k]])


def make(b,m):
    """Append western south-gate landscape in campus coordinates to Parts."""
    from streetlife import mat
    m=dict(m)
    for key,label,rgb,metal,rough in (
        ('oxide','深赭景框',(.156,.044,.031),.17,.63),('plinth','景框基石',(.177,.156,.132),0,.68),
        ('pale','浅灰广场石',(.578,.574,.531),0,.55),('pale2','灰白铺石',(.478,.488,.462),0,.54),
        ('edge','灰白缘石',(.345,.354,.316),0,.68),('charcoal','嵌条',(.149,.168,.159),0,.62),
        ('grass','修剪草坪',(.109,.150,.054),0,.91),('litter','林下土被',(.107,.111,.054),0,.94),
        ('disk','嵌铜',(.589,.429,.172),.43,.57),('rim','旧铜纹',(.377,.251,.086),.46,.56),
        ('ceramic','酱釉陶盆',(.146,.087,.039),.08,.38),('soil','盆土',(.054,.044,.031),0,.92),
        ('bark','苏铁老茎',(.129,.095,.049),0,.86),('stalk','叶轴',(.132,.175,.059),0,.63),
        ('fern','苏铁叶阴面',(.041,.104,.043),0,.63),('tops','苏铁叶亮面',(.083,.171,.049),0,.55),
        ('floret','金黄花簇',(.647,.407,.047),0,.73),('amber','琥珀花簇',(.43,.235,.025),0,.75)):
        m[key]=mat('南门西庭 · '+label,rgb,metal,rough)
    for k in ('pale','pale2','edge','charcoal'):m[k]['sdz_surface']='青石铺装'
    for k in ('grass','litter'):m[k]['sdz_surface']='林地'
    frame(b,m)
    garden_and_paving(b,m)
    # The stepped landing is built with the bridge in xuesi_v3.
    for n,s in enumerate((-1,1)):cycad(b,m,.11,5.09*s,1.,130+n)
    border_planting(b,m)
