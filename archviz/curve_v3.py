"""课程基地东侧英文弧厅。实景 P106、P148、P295、P329、P339。

以原双层门厅背面和北翼南面为接驳基准。弧半径、桥接范围、层高及
停车场中的相对位置由照片推定，未对未见的室内空间作实测复原。
"""
from math import atan2, ceil, cos, pi, sin

from south_east import Frame, HALL

F = Frame(201.3, 293.45, 8.5)
BACK = F.local(HALL.x, HALL.y)[0] + 7.10
U, V = -26.80, 24.50
DX, DY = 6.42, 18.16
R = (DX*DX + DY*DY) / (2*DX)
L = R * atan2(DY, R-DX)
VIEWS = {
    'curve': ('英文弧厅与艺术展廊', F.point(-14.92,30.04,2.07), F.point(-24.25,16.41,4.61), 21),
}
UPPER = 'The limits of my language mean the limits of my world.'
LOWER = "As you grow older,you'll find the only things you regret are the things you didn't do."


def prepare(s):
    # The original two-storey wall is the inner partition behind this addition.
    s['sdz_curve_v3_basis'] = 'P106 / P148 / P295 / P329 / P339，弧厅位置与两楼桥接范围推定'


def uv(t, d=0.):
    """t follows the glazing from the ramp to the art wing. d faces the court."""
    a=t/R
    return U+R-(R-d)*cos(a), V-(R-d)*sin(a)


def pt(t,d,z):
    return F.point(*uv(t,d),z)


def lettering(col,text,start,end,z,height,m,italic=False):
    """Fit the natural widths and shared baseline to the actual curved fascia."""
    import bpy
    from sign_shapes import OUTLINES
    name='英文弧厅 · '+text
    paths=[]
    x=0.
    for ch in text:
        if ch==' ':
            x+=115.
            continue
        loops=OUTLINES[ch]
        xs=[u for loop in loops for u,v in loop]
        offset=x-min(xs)
        for loop in loops:
            paths.append([(offset+u+(.19*(v-46) if italic else 0),v) for u,v in loop])
        x+=max(xs)-min(xs)+28.
    h=[v for path in OUTLINES['H'] for u,v in path]
    scale=height/(max(h)-min(h))
    c=bpy.data.curves.new(name,'CURVE')
    c.dimensions='2D';c.fill_mode='BOTH';c.resolution_u=1;c.extrude=.012
    for loop in paths:
        spline=c.splines.new('POLY')
        spline.points.add(len(loop)-1);spline.use_cyclic_u=True
        spline.points.foreach_set('co',[k for u,v in loop for k in
            (u*(end-start)/(x-28.),(v-min(h))*scale,0.,1.)])
    tmp=bpy.data.objects.new(name,c)
    me=bpy.data.meshes.new_from_object(tmp)
    bpy.data.objects.remove(tmp);bpy.data.curves.remove(c)
    if not me.polygons:raise ValueError('Empty sign '+text)
    for v in me.vertices:
        t,y,d=v.co
        a,b,k=pt(start+t,.054+d,z+y)
        v.co=(a-150,213-b,k)
    me.materials.append(m);me.update()
    ob=bpy.data.objects.new(name,me);col.objects.link(ob)
    ob['inscription']=text
    ob['arch_no_bevel']=True
    ob['实景依据']='P295、P148，按实景英文标点排布'


def build(s):
    if s.get('sdz_curve_v3'):return
    import bpy
    from streetlife import Parts,mat
    col=bpy.data.collections.new('英文弧厅 · 课程基地后侧（桥接与位置推定）')
    s.collection.children.link(col)
    def material(title,rgb,metal=0,rough=.46,finish=None):
        m=mat('英文弧厅 · '+title,rgb,metal,rough)
        if finish:m['sdz_surface']=finish
        return m
    white=material('珍珠白饰面',(.82,.809,.773),.055,.38)
    tile=material('暖白小方砖',(.70,.659,.568),finish='水洗面砖')
    tile['sdz_square_tile']=.093
    cream=material('米黄圆柱',(.644,.483,.335),finish='天然石材')
    stone=material('浅色阶石',(.528,.492,.437),finish='天然石材')
    joint=material('灰缝',(.129,.128,.121))
    frame=material('深青铝框',(.023,.098,.089),.49,.33)
    silver=material('拉丝不锈钢',(.501,.501,.460),.82,.26)
    glass=material('庭院玻璃 @',(.37,.586,.544),0,.074)
    shade=material('内侧阴影',(.047,.073,.067))
    cloth=material('月白布帘',(.626,.73,.712),0,.81)
    roof=material('灰色平屋面',(.242,.253,.26),0,.76)
    navy=material('深蓝立体字',(.015,.036,.136),.23,.36)
    blue=material('海蓝立体字',(.018,.133,.322),.22,.34)
    aqua=material('天蓝图案',(.016,.328,.606),.12,.36)
    gold=material('金色图案',(.845,.358,.045),.15,.42)
    b=Parts()
    def emit(label):
        nonlocal b
        ob=bpy.data.objects.new('英文弧厅 · '+label,b.mesh(label))
        col.objects.link(ob);ob.location=(-150,213,0)
        ob['arch_no_bevel']=True;ob['实景依据']='P106、P148、P295、P329、P339'
        ob['定位']='两楼转接及弧形平面位置推定'
        b=Parts()
    def solid(points,z0,z1,m):
        # All plan loops are counterclockwise before Parts reflects north.
        n=len(points)
        if sum(p[0]*q[1]-p[1]*q[0] for p,q in zip(points,points[1:]+points[:1]))<0:
            points=points[::-1]
        vs=[F.point(u,v,z(v) if callable(z) else z) for z in (z0,z1) for u,v in points]
        b.add(vs,[tuple(reversed(range(n))),tuple(range(n,2*n))]+
            [(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],m)
    def band(a,c,inside,outside,z0,z1,m):
        # Continuous section without coincident radial caps at intermediate bays.
        n=max(1,ceil((c-a)/.36))
        ts=[a+(c-a)*i/n for i in range(n+1)]
        solid([uv(t,outside) for t in ts]+[uv(t,inside) for t in ts[::-1]],z0,z1,m)
    def floor(z0,z1,d,m,a=0,c=L):
        line=[uv(a+(c-a)*i/64,d) for i in range(65)]
        solid([(BACK,line[0][1])]+line+[(BACK,line[-1][1])],z0,z1,m)
    def post(t,d,z0,z1,r,m,n=10):
        b.tube(pt(t,d,z0),pt(t,d,z1),r,m,n)
    def rail(a,c,d,z,r,m):
        n=ceil((c-a)/.46)
        for i in range(n):
            b.tube(pt(a+i*(c-a)/n,d,z),pt(a+(i+1)*(c-a)/n,d,z),r,m,10)

    # Slab edges follow the arc. At the north end only the upper floor projects
    # over the open passage. At the south end a short glazed return meets HALL.
    # Inferred sloping connection to the lower gallery floor (P339).
    v_start=uv(14.38,.025)[1]
    v_end=uv(L,.025)[1]
    def level(v):
        return .704+.491*max(0.,min(1.,(v-v_end)/(v_start-v_end)))
    floor(.127,1.195,.025,stone,0,14.38)
    floor(.127,level,.025,stone,14.38,L)
    floor(4.305,4.675,-.115,white)
    floor(8.764,9.066,-.124,roof)
    for z0,z1 in ((4.29,5.78),(8.245,10.12)):
        band(0,L,-.185,0,z0,z1,white)
        F.box(b,(BACK+U)/2,V-.094,(z0+z1)/2,U-BACK,.188,z1-z0,tile)
    band(0,L,-.205,.018,10.12,10.174,silver)
    for i in range(25):post(L*i/24,-.105,10.165,10.36,.019,silver)
    rail(0,L,-.105,10.36,.033,silver)
    for a,z,dist in ((.66,5.036,.436),(5.09,9.152,.489)):
        for j in (-1,0,1):band(a,L-.32,.003,.016,z+dist*j-.013,z+dist*j+.013,joint)
    for t in (3.26,14.54):
        post(t,-.79,1.185,4.316,.339,cream,44)
        post(t,-.79,1.192,1.29,.36,cream,44)
        post(t,-.79,4.237,4.3,.362,silver,44)
    for t in (1.3,4.21,7.12,10.03,12.94,16.7,18.84):
        post(t,-.46,4.28,4.307,.077,silver,20)
    emit('上下两道题字带、圆柱和屋面栏杆')

    def grid(a,c,n,base,top,transom,d=-.125):
        for i in range(n):
            start=a+(c-a)*i/n;end=a+(c-a)*(i+1)/n
            band(start+.019,end-.019,d-.024,d,base+.014,top-.014,glass)
        for i in range(n+1):
            t=a+(c-a)*i/n
            band(t-.031,t+.031,d-.061,d+.053,base,top,frame)
        for z in (base+.032,transom,top-.032):
            band(a,c,d-.072,d+.051,z-.032,z+.032,frame)
    grid(0,L,22,5.78,8.245,7.557)
    # Pleats behind the upper panes, with partial openings in front of the tower.
    w=L/22
    for j in range(22):
        a=j*w+.025
        count=(2,10,10,9,2,1,10,10,10,3,1,7,10,10,3,2,8,9,1,1,2,1)[j]
        for k in range(count):
            lo=a+k*(w-.05)/10
            hi=lo+(w-.05)/10
            d1=-.333+.033*(-1)**k;d2=-.333-.033*(-1)**k
            solid([uv(lo,d1),uv(hi,d2),uv(hi,d2-.015),uv(lo,d1-.015)],
                  5.841+.016*sin(k*2+j),8.202,cloth)
    band(0,L,-.971,-.949,5.735,8.338,shade)
    grid(0,5.22,6,1.194,4.287,3.331,-.28)
    grid(9.37,13.78,5,1.194,4.287,3.331,-.28)
    grid(5.22,9.37,4,1.194,4.287,3.733,-.346)
    for t in (5.239,9.351):band(t-.107,t+.107,-.477,-.165,1.19,4.291,silver)
    band(5.22,9.37,-.476,-.164,3.782,4.294,silver)
    for mid in (6.2575,8.3325):
        for sign in (-1,1):
            t=mid+sign*.112
            post(t,-.197,1.878,3.121,.02,silver,12)
            for z in (1.973,3.026):b.tube(pt(t,-.346,z),pt(t,-.197,z),.017,silver)
    for z0,z1,zt in ((1.19,4.29,3.331),(5.78,8.245,7.557)):
        depth=.28 if z0<2 else .125
        width=U-depth-BACK
        F.box(b,BACK+width/2,V-.066,(z0+z1)/2,width,.032,z1-z0,glass)
        for i in range(4):F.box(b,BACK+width*i/3,V-.05,(z0+z1)/2,.059,.102,z1-z0,frame)
        for z in (z0+.032,zt,z1-.032):
            F.box(b,BACK+width/2,V-.05,z,width,.102,.064,frame)
    # Glass return beside the sheltered walk to the art wing.
    u,v=uv(13.78,-.29)
    F.box(b,(u+BACK)/2,v,2.739,u-BACK,.031,3.09,glass)
    for i in range(7):F.box(b,BACK+(u-BACK)*i/6,v,2.739,.066,.105,3.09,frame)
    for z in (1.23,3.33,4.25):F.box(b,(u+BACK)/2,v,z,u-BACK,.103,.067,frame)
    emit('玻璃门、分格窗与折帘')

    # Six risers across the main doorway. The short paved ramp occupies the
    # two leftmost panes in P148, and the open outer rail continues right in P339.
    nose=.372
    band(0,14.38,-.006,nose,.141,1.194,stone)
    for i in range(6):
        d=nose+.304*i;top=1.195-i*(1.195-.174)/6
        band(1.93,14.38,d,d+.304,.133,top-.037,stone)
        band(1.93,14.38,d,d+.316,top-.037,top,stone)
        band(1.93,14.38,d+.303,d+.306,top-.055,top-.037,joint)
        for j in range(1,13):
            t=1.93+(14.38-1.93)*(j+.33*(i%2))/13
            band(t-.005,t+.005,d+.01,d+.312,top,top+.0019,joint)
    # Planar tessellation so individual ramp panels remain flush across the slope.
    for j in range(3):
        for k in range(10):
            vs=[]
            for cap in (0,1):
                for r,q in ((0,0),(1,0),(1,1),(0,1)):
                    f=(k+q)/10
                    z=(1.195-(1.195-.174)*f) if cap else .133
                    vs.append(pt((j+r)*1.93/3,nose+5.4*f,z))
            b.add(vs,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),
                      (2,3,7,6),(3,0,4,7)],stone)
    for j in (1,2):
        t=j*1.93/3
        b.tube(pt(t,nose,1.195),pt(t,nose+5.4,.174),.004,joint,6)
    for i in range(1,10):
        d=nose+5.4*i/10;z=1.195-(1.195-.174)*i/10
        rail(0,1.93,d,z,.0035,joint)
    ts=[14.38+(L-.15-14.38)*i/40 for i in range(41)]
    for dz in (.071,.951):
        pairs=[pt(t,-.095,level(uv(t,-.095)[1])+dz) for t in ts[::4]]
        for p,q in zip(pairs,pairs[1:]):b.tube(p,q,.034,silver,12)
        b.tube(pt(14.38,-.095,1.195+dz),pt(14.38,-.91,1.195+dz),.034,silver,12)
    for i,t in enumerate(ts):
        z=level(uv(t,-.095)[1])
        post(t,-.095,z-.015,z+.952,.032 if i%10==0 else .013,silver)
    for i in range(1,7):post(14.38,-.095-.815*i/6,1.18,2.15,.016,silver)
    emit('入口六级踏步、左坡道与右缘不锈钢栏杆')

    # Reconstruct the coloured open-book and runner motif from P148.
    def line(points,r,m,d=.051):
        for p,q in zip(points,points[1:]):
            b.tube(pt(p[0],d,p[1]),pt(q[0],d,q[1]),r,m,10)
    def ribbon(points,width,m,d):
        for i,(p,q) in enumerate(zip(points,points[1:])):
            vs=[pt(t,off,z) for off in (d-.014,d+.014)
                for t,z in (p,q,(q[0],q[1]-width[i+1]),(p[0],p[1]-width[i]))]
            b.add(vs,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),
                      (2,3,7,6),(3,0,4,7)],m)
    wave=[]
    for i in range(49):
        a=i/48
        wave.append((.85+3.55*a,8.931+.092*sin(4.1*pi*a+.22)-.09*a))
    for shift,m,width,d in ((-.12,gold,.048,.041),(-.053,blue,.097,.059),(.016,aqua,.09,.069)):
        ribbon([(u,v+shift) for u,v in wave],
               [.012+width*sin(pi*k/48)**.55 for k in range(49)],m,d)
    line([(1.23,9.031),(1.62,9.142),(1.98,9.334),(2.31,9.648)],.041,gold,.047)
    line([(2.122,9.595),(2.31,9.648),(2.263,9.47)],.037,gold,.047)
    post(1.816,.073,9.702,9.852,.077,aqua,16)
    for path,r in (([(1.53,9.392),(1.652,9.577),(1.752,9.687)],.076),
                   ([(1.35,9.694),(1.571,9.766),(1.72,9.649),(1.916,9.528),(2.065,9.696)],.036),
                   ([(1.098,8.992),(1.349,9.256),(1.53,9.392),(1.798,9.377),(1.606,9.196)],.048)):
        line(path,r,aqua,.099)
    emit('蓝金书页与奔跑图案（据照片简化）')
    lettering(col,'YOU CAN DO IT!',2.398,4.164,9.152,.19,navy,True)
    lettering(col,UPPER,5.51,L-.56,8.981,.405,blue)
    lettering(col,LOWER,.862,L-.56,4.912,.342,navy)
    s['sdz_curve_v3']='双层东弧厅及北翼桥接位置推定。原始依据 P106、P148、P295、P329、P339。'
