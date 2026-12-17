"""影片补证：文昌楼西向门厅、体育馆南向蓝场入口及教学楼小内庭。

内庭原有花坛在此清除，楼上草坪按成达楼照片在 terrace_v3 建设。
设计坐标为校园东、南、上（米）。不替换教学楼的教室、窗洞、家具统计或楼层。
"""
import json
from math import atan2, cos, hypot, pi, sin

# Each pair is camera and aim in campus coordinates, for optional diagnostics.
VIEWS = {
    '文昌楼西向圆窗': ((130.05, 257.92, 2.34), (149.98, 253.55, 8.68)),
    '体育馆南面': ((277.31, 203.60, 2.68), (277.3, 185.6, 7.09)),
}
GLYPHS = '文昌楼爱国勤奋创新体育馆'


def _src_parts(mesh):
    """Original primitives have disjoint vertices. Follow edge-connected components,
    including the canopy, circular discs and return caps, without relying on vertex order.
    """
    parents=list(range(len(mesh.vertices)))
    def root(i):
        while parents[i]!=i:
            parents[i]=parents[parents[i]];i=parents[i]
        return i
    for e in mesh.edges:
        i,j=e.vertices
        parents[root(i)]=root(j)
    groups={}
    for i,v in enumerate(mesh.vertices):
        cs=(v.co.x+150,213-v.co.y,v.co.z)
        k=root(i)
        if k not in groups:
            groups[k]=[[],list(cs),list(cs)]
        ids,lo,hi=groups[k];ids.append(i)
        for axis in range(3):
            lo[axis]=min(lo[axis],cs[axis]);hi[axis]=max(hi[axis],cs[axis])
    return list(groups.values())


def prepare(s):
    """Run before classrooms.apply() and botany.apply(). Leave all classroom shell primitives intact."""
    if s.get('sdz_campus_v2_prepared'):return
    import bpy,bmesh
    from laixiu import erase
    def owner(label):
        return next(o for o in s.objects if o.type=='MESH' and label in o.name)
    removed={}
    west=owner('西端楼翼')
    # An old speculative solid disc and its applied marker. The five supporting forms
    # were appended after the west classroom shell, whose own walls are preserved.
    def wrong_marker(lo,hi):
        cx=(lo[0]+hi[0])/2;cy=(lo[1]+hi[1])/2
        return ((abs(cx-73)<.02 and abs(cy-227)<.02 and
                 (abs((hi[0]-lo[0])-7.4)<.02 or abs((hi[0]-lo[0])-9.1)<.02))
                or (abs(cx-73)<.02 and 227.31<cy<227.73 and 12.35<lo[2]<14.75 and hi[2]<15.6)
                or (abs(abs(cx-73)-2.55)<.02 and abs(cy-227.1)<.02 and abs(hi[2]-20)<.02))
    for ob in (west,owner('通廊网架与外墙分缝')):
        picked=[i for ids,lo,hi in _src_parts(ob.data) if wrong_marker(lo,hi) for i in ids]
        if picked:erase(ob,picked)
        removed[ob.name]=len(picked)
    gym=owner('体育馆与看台');me=gym.data
    # Pop just the southern planar face of the main shell, not the rear wall or the
    # long west-facing grandstand. Keep original roof and its corner pier returns.
    south_face=[]
    for f in me.polygons:
        vs=[me.vertices[i].co for i in f.vertices]
        if (len(vs)==4 and all(abs(213-v.y-183.7)<.004 for v in vs)
                and max(v.x for v in vs)-min(v.x for v in vs)>35.9
                and max(v.z for v in vs)-min(v.z for v in vs)>14.7):
            south_face.append(f.index)
    if len(south_face)!=1:raise ValueError(f'体育馆南侧主体匹配了 {len(south_face)} 个面')
    bm=bmesh.new();bm.from_mesh(me);bm.faces.ensure_lookup_table()
    bmesh.ops.delete(bm,geom=[bm.faces[south_face[0]]],context='FACES_ONLY')
    bm.to_mesh(me);bm.free();me.update()
    def old_front(lo,hi):
        mid=(lo[1]+hi[1])/2
        return (183.68<mid<184.05 and 259.4<lo[0] and hi[0]<295.2 and
                (abs(lo[2]-7.71)<.01 or abs(lo[2]-12.2)<.01 or
                 (abs(lo[2])<.005 and abs(hi[2]-13.8)<.01)))
    picked=[i for ids,lo,hi in _src_parts(me) if old_front(lo,hi) for i in ids]
    if not picked:raise ValueError('体育馆原南侧假窗和遮板未找到')
    erase(gym,picked);removed['体育馆南面']=len(picked)
    # The two raised lawns share a solid occupied base, clear both old planters.
    garden=owner('操场树带与庭园')
    picked=[]
    for ids,lo,hi in _src_parts(garden.data):
        if 107<(lo[0]+hi[0])/2<139 and 100.1<(lo[1]+hi[1])/2<115.6 and hi[2]<.32:
            picked.extend(ids)
    if picked:erase(garden,picked)
    removed['内庭花池']=len(picked)
    trees=[]
    for o in list(s.objects):
        if o.type!='MESH' or not o.data.name.startswith(('~cam','~cedar','~gold')):continue
        x,y=o.location.x+150,213-o.location.y
        # The blue apron and both returns are open in the frontal view at 5.52 s.
        if 264<x<289 and 188.3<y<196:
            o.location.x=(258.7 if x<277.3 else 295.72)-150
            if x>283:o.location.y-=4.6
        if 107<x<139 and 100.04<y<115.63:
            trees.append(o.name);bpy.data.objects.remove(o,do_unlink=True)
    # Keep each original planting collar under its trunk. The clip shows
    # uninterrupted blue paving in front of the glass, with lights to the side.
    verges=owner('行道树、场边绿化与支路').data
    moved=0
    for ids,lo,hi in _src_parts(verges):
        x=(lo[0]+hi[0])/2;y=(lo[1]+hi[1])/2;dx=0.
        if hi[2]<.20 and abs(x-268)<.01 and abs(y-193)<.01:dx=258.7-268
        elif hi[2]<.20 and abs(x-281)<.01 and abs(y-192)<.01:dx=295.72-281
        elif 277.18<x<280.82 and 190.18<y<193.82 and hi[2]>.45:dx=256.2-279
        elif 285.18<x<288.82 and 196.18<y<199.82 and hi[2]>.45:dx=295.55-287
        if dx:
            for i in ids:verges.vertices[i].co.x+=dx
            moved+=1
    verges.update()
    removed['体育馆外随树迁移的树池和场边灯构件']=moved
    removed['内庭旧树']=len(trees)
    s['sdz_campus_v2_cleared']=json.dumps(removed,ensure_ascii=False)
    s['sdz_campus_v2_prepared']=True


def _materials():
    from streetlife import mat
    from details_v2 import terrazzo
    m={}
    def setmat(key,title,rgb,metal=0,rough=.45):
        m[key]=mat('视频校勘 · '+title,rgb,metal,rough)
    setmat('wall','灰白小面砖',(.664,.64,.604),0,.40)
    m['wall']['sdz_surface']='水洗面砖';m['wall']['sdz_square_tile']=.06
    setmat('edge','白铝包板',(.71,.71,.64),.30,.32)
    setmat('band','灰砖水平饰带',(.37,.42,.43),.05,.53)
    setmat('silver','旧银铝框',(.42,.51,.48),.74,.30)
    setmat('dark','烟青窗框',(.035,.062,.064),.57,.33)
    setmat('gold','旧金题字',(.58,.335,.075),.72,.29)
    setmat('type','浅灰凸字',(.38,.395,.39),.52,.36)
    setmat('face','体育馆藕红面砖',(.455,.249,.273),.04,.49)
    setmat('step','褐红马赛克',(.46,.298,.225),0,.53)
    setmat('rim','体育馆白字',(.77,.76,.686),.26,.29)
    setmat('glass','体育馆湖绿镀膜玻璃',(.031,.323,.337),.30,.092)
    setmat('smoke','雨篷与烟色窗片',(.376,.51,.491),.05,.085)
    setmat('low','体育馆首层深玻',(.114,.18,.188),.23,.105)
    for k,weight in [('glass',.46),('smoke',.91),('low',.77)]:
        bs=m[k].node_tree.nodes.get('Principled BSDF')
        bs.inputs['Transmission Weight'].default_value=weight;bs.inputs['IOR'].default_value=1.47
        bs.inputs['Coat Weight'].default_value=.4
    setmat('lobby','下层大厅灰白',(.47,.48,.43),0,.65)
    setmat('blue','体育馆前蓝色铺地',(.046,.271,.392),0,.68)
    m['walk']=terrazzo('教学中庭 · 原色细石水磨石')
    return m


def _panel(b,points,m):
    b.add(list(points),[tuple(range(len(points)))],m)


def _circle_wall(b,m):
    x,back=149.83,150.15
    cy,cz,r=252.01,13.50,1.44
    y0,y1=248.80,255.66
    z0,z1=9.48,17.04
    # Four extra angles guarantee square panel corners on the circular fan.
    angles=sorted(set([2*pi*i/64 for i in range(64)]+
                      [atan2(z-cz,y-cy)%(2*pi) for y in (y0,y1) for z in (z0,z1)]))
    def pt(x0,rad,a):return (x0,cy+rad*cos(a),cz+rad*sin(a))
    def outer(a):
        c,s=cos(a),sin(a)
        return min((y1-cy if c>0 else cy-y0)/max(abs(c),1e-9),
                   (z1-cz if s>0 else cz-z0)/max(abs(s),1e-9))
    for i,a in enumerate(angles):
        h=angles[(i+1)%len(angles)]
        _panel(b,[pt(x,outer(h),h),pt(x,outer(a),a),pt(x,r,a),pt(x,r,h)],m['wall'])
        _panel(b,[pt(x,r,h),pt(x,r,a),pt(back,r-.057,a),pt(back,r-.057,h)],m['band'])
        _panel(b,[pt(x-.018,r+.071,h),pt(x-.018,r+.071,a),pt(x-.019,r,a),pt(x-.019,r,h)],m['edge'])
    radius=r-.060
    b.tube((back+.010,cy,cz),(back+.017,cy,cz),radius,m['smoke'],64)
    b.tube((back-.011,cy-radius+.012,cz+.33),(back-.011,cy+radius-.012,cz+.33),.035,m['dark'],8)
    for dy in (-.68,0,.68):
        half=(radius**2-dy**2)**.5
        b.tube((back-.014,cy+dy,cz-half),(back-.014,cy+dy,cz+.32),.031,m['dark'],8)
    # Horizontal inlaid stone joints stop at the opening.
    for z in (10.18,11.66,12.85,14.80,16.16):
        dz=abs(z-cz)
        gap=(max(0,(r+.084)**2-dz**2))**.5
        intervals=[(y0,cy-gap),(cy+gap,y1)] if gap else [(y0,y1)]
        for a,d in intervals:b.box(x-.007,(a+d)/2,z,.014,d-a,.022,m['band'])


def _wings(b,m):
    _circle_wall(b,m)
    # Two asymmetric end walls preserve the view of the long classroom wing.
    b.box(150.15,257.53,9.49,.67,3.74,18.80,m['wall'])
    b.box(149.58,248.54,10.24,2.61,.52,20.38,m['wall'])
    b.box(150.03,252.94,19.03,1.54,9.06,.283,m['edge'])
    b.box(149.11,248.46,20.50,2.92,.80,.19,m['edge'])
    for z in (1.40,3.85,5.98,7.52,9.44,11.66,13.15,15.08,17.05,18.55):
        b.box(149.806,257.53,z,.020,3.72,.040,m['band'])
        b.box(149.58,248.811,z,2.60,.018,.038,m['band'])
    for y in (249.0,255.50):
        b.box(150.5,y,17.94,.13,.13,1.80,m['silver'])
    for i in range(8):
        b.box(149.49,249.05+i*.897,18.54,2.75,.038,.043,m['silver'])
    for x in (148.20,149.12,150.02,150.81):
        b.box(x,252.13,18.54,.038,6.91,.045,m['silver'])
    # Real translucent front with a separate visible window plane behind the oculus.
    for za,zb in ((4.85,9.46),(16.98,17.80)):
        b.box(150.72,252.24,(za+zb)/2,.008,6.84,zb-za,m['smoke'])
        for i in range(9):b.box(150.706,248.82+.855*i,(za+zb)/2,.039,.033,zb-za,m['dark'])
        for z in (za+.04,zb-.04,(za+zb)/2):
            b.box(150.706,252.24,z,.039,6.84,.039,m['dark'])
    # Canopy is a shallow space truss, visible from below the main entrance.
    x0,x1,y0,y1=147.93,150.68,248.81,255.64
    for i in range(4):
        for j in range(8):
            dx,dy=(x1-x0)/4,(y1-y0)/8
            x,y=x0+(i+.5)*dx,y0+(j+.5)*dy
            b.box(x,y,4.796,dx-.010,dy-.010,.014,m['smoke'])
            for px,py in ((x-dx/2,y-dy/2),(x+dx/2,y-dy/2),(x-dx/2,y+dy/2),(x+dx/2,y+dy/2)):
                b.tube((x,y,4.43),(px,py,4.77),.016,m['silver'],7)
            if j<7:b.tube((x,y,4.43),(x,y+dy,4.43),.022,m['silver'])
            if i<3:b.tube((x,y,4.43),(x+dx,y,4.43),.022,m['silver'])
    for xx in (x0,x1):b.box(xx,(y0+y1)/2,4.77,.082,y1-y0,.102,m['edge'])
    for yy in (y0,y1):b.box((x0+x1)/2,yy,4.77,x1-x0,.079,.102,m['edge'])
    # Vestibule doors inboard from the street, with room between canopy and handles.
    b.box(150.765,252.21,2.22,.010,6.72,4.15,m['smoke'])
    for i in range(7):b.box(150.748,248.89+i*1.11,2.24,.052,.056,4.17,m['dark'])
    b.box(150.75,252.22,2.69,.068,6.68,.071,m['dark'])
    for y in (251.96,252.32):
        b.tube((150.67,y,1.14),(150.67,y,1.55),.017,m['silver'])


def _step_geom(b,m,c0,c1,z0,z1,width):
    """One wedge tread on the curved centreline. Back/front cross-sections meet precisely."""
    def corners(c,z):
        x,y,tx,ty=c
        return [(x-ty*width/2,y+tx*width/2,z),(x+ty*width/2,y-tx*width/2,z)]
    top=corners(c0,z1)+corners(c1,z1)
    bottom=corners(c0,z0-.205)+corners(c1,z1-.205)
    b.add(bottom+top,[(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(3,2,6,7),(2,0,4,6)],m['step'])
    b.tube(top[0],top[1],.013,m['edge'],6)


def _flight(b,m,side,inner,outer,z0,z1,front):
    n=18;w=1.37;scope=[]
    def path(q):
        # The quarter-bow is shallow, matching the photographed splay in the returns.
        x=277.3+side*(inner+(outer-inner)*q)
        y=front+.42*sin(pi*q)
        dx=side*(outer-inner);dy=.42*pi*cos(pi*q);k=hypot(dx,dy)
        return x,y,dx/k,dy/k
    for i in range(n+1):
        q=i/n;scope.append((path(q),z0+(z1-z0)*q))
    for (a,za),(c,zc) in zip(scope,scope[1:]):
        _step_geom(b,m,a,c,za,zc,w)
    for edge in (-1,1):
        def point(c,z,off):
            x,y,tx,ty=c
            return x-edge*ty*w/2,y+edge*tx*w/2,z+off
        for i,((a,za),(c,zc)) in enumerate(zip(scope,scope[1:])):
            p1,p2=point(a,za,.035),point(c,zc,.035)
            p3,p4=point(a,za,.56),point(c,zc,.56)
            b.add([p1,p2,p4,p3],[(0,1,2,3)],m['step'])
            for z,r in ((.578,.027),(.80,.014),(.985,.027)):
                b.tube(point(a,za,z),point(c,zc,z),r,m['silver'],8)
        for i in range(0,n+1,3):
            c,z=scope[i];b.tube(point(c,z,.53),point(c,z,.985),.015,m['silver'],8)


def _gym(b,m):
    b.box(277.3,194.88,.115,33.8,10.21,.03,m['blue'])
    cx,cy=277.3,183.72; left,right=cx-16.18,cx+16.18
    # A continuous, shaded return behind the glass gives the entrance real depth.
    b.box(cx,179.84,2.45,32.4,.16,4.68,m['lobby'])
    b.box(cx,181.77,4.14,32.5,4.26,.19,m['lobby'])
    b.box(cx,181.73,.096,32.49,4.40,.10,m['walk'])
    for x in (left-.60,right+.60):
        b.box(x,cy,7.68,1.21,.43,15.15,m['face'])
    b.box(cx,cy+.19,14.17,34.55,.73,2.53,m['face'])
    for j,z in enumerate((.16,1.68,3.20,4.80,6.36,7.92,9.52,11.12,12.88)):
        b.box(cx,cy+.077,z,right-left,.092,.048,m['silver'])
    # Frames are separate from glazing. Deep upper transom and green middle bands.
    breaks=(.16,1.68,3.20,4.80,6.36,7.92,9.52,11.12,12.88)
    for i in range(28):
        x0=left+(right-left)*i/28;x1=left+(right-left)*(i+1)/28
        for j,(a,d) in enumerate(zip(breaks,breaks[1:])):
            if j<2 and 14<=i<=16:continue
            tint='low' if j<3 or j==7 else 'glass'
            b.box((x0+x1)/2,cy+.011,(a+d)/2,x1-x0-.028,.009,d-a-.023,m[tint])
    for i in range(29):
        b.box(left+(right-left)*i/28,cy+.077,6.52,.037,.081,12.74,m['silver'])
    for k in range(4):
        x=cx+k*1.1557
        b.box(x,cy+.113,1.51,.057,.075,2.70,m['edge'])
        if k<3:
            b.box(x+.575,cy+.054,1.51,1.08,.010,2.63,m['smoke'])
    for z in (.15,2.89,3.17):b.box(cx+1.73,cy+.105,z,3.46,.077,.061,m['edge'])
    for y in (181.32,182.9):b.box(cx,y,.22,8.22,1.35,.18,m['walk'])
    # Elevated central landing; upper end meets the actual green-glass wall.
    b.box(cx,184.88,5.55,14.0,2.24,.28,m['step'])
    b.box(cx,186.02,5.68,14.13,.19,.48,m['step'])
    for x in (cx-6.75,cx-2.4,cx+2.4,cx+6.75):
        b.box(x,185.08,2.80,.30,.49,5.51,m['step'])
    for i in range(11):
        xx=cx-6.88+i*1.376
        b.tube((xx,186.05,5.87),(xx,186.05,6.58),.019,m['silver'])
    for z in (6.14,6.56):
        b.tube((cx-6.93,186.05,z),(cx+6.93,186.05,z),.027,m['silver'])
    for side in (-1,1):
        _flight(b,m,side,7.12,15.09,.16,2.92,187.41)
        _flight(b,m,side,15.09,7.00,2.92,5.69,185.33)
        b.box(cx+side*15.41,186.37,2.795,2.10,3.65,.25,m['step'])
        b.box(cx+side*16.42,186.37,3.12,.15,3.65,.65,m['step'])
        for z in (3.59,3.91):
            b.tube((cx+side*16.43,184.62,z),(cx+side*16.43,188.12,z),.025,m['silver'])
        for y in (184.72,186.34,188.03):
            b.tube((cx+side*16.43,y,3.37),(cx+side*16.43,y,3.94),.015,m['silver'])
    for x in (left+1.5,cx-3.7,right-1.9):
        b.box(x,cy+.18,.83,.95,.31,.58,m['edge'])
        for j in range(9):b.box(x-.375+j*.094,cy+.342,.83,.016,.012,.441,m['silver'])


def build(s):
    if s.get('sdz_campus_v2_built'):return
    import bpy
    from streetlife import Parts
    from details_v2 import inscription
    if not s.get('sdz_campus_v2_prepared'):raise RuntimeError('请先调用 campus_v2.prepare(scene)')
    col=bpy.data.collections.new('16 视频校勘 · 文昌楼体育馆教学内庭');s.collection.children.link(col)
    m=_materials()
    counts={}
    for name,fn in [('文昌楼西入口 · 圆窗与空间网架雨篷',_wings),
                    ('体育馆南入口 · 绿幕墙折返双梯',_gym)]:
        batch=Parts();fn(batch,m);mesh=batch.mesh(name)
        obj=bpy.data.objects.new(name,mesh);col.objects.link(obj)
        obj.location=(-150,213,0);obj['视频校勘']=True;obj['sdz_bevel']=False
        counts[name]=len(batch.faces)
    for i,ch in enumerate('文昌楼'):
        inscription(col,ch,(149.797,257.58,14.22-i*1.35),.79,.94,m['gold'],normal=(-1,0,0))
    for i,ch in enumerate('爱国勤奋创新'):
        inscription(col,ch,(149.22,248.826,15.99-i*1.385-(i//2)*.39),.70,.81,
                    m['type'],normal=(0,1,0))
    for i,ch in enumerate('体育馆'):
        inscription(col,ch,(269.1+i*8.20,184.296,14.24),1.66,1.42,m['rim'],normal=(0,1,0))
    s['sdz_campus_v2_built']=True
    s['sdz_campus_v2_metrics']=json.dumps({'窗洞直径_m':2.88,'网架雨篷格':32,
        '原位体育馆南门幕墙列':28,'对称折返梯道':4,'每梯级数':18,'字形':GLYPHS,
        '构件面数':counts,'检查机位':VIEWS},ensure_ascii=False)
    s['sdz_campus_v2_evidence']='文昌楼据短片2.78秒、A11、W01；体育馆5.52/15.5秒、场南蓝铺地；草地改由成达楼露台单独构建。'
    print('SDZ CAMPUS V2',s['sdz_campus_v2_metrics'],flush=True)
