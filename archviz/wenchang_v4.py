"""文昌楼西门。P034、149、152、370、220 定门厅，P070 定圆洞。
P019、058、081、358、378 给出办公室装修。302 楼层和走道长度据号牌推定。
沿用旧楼西门与网架，在两栋相交的教学楼实体中开出三层空间，保留楼上教室。
"""
import json
from math import cos, sin, pi, atan2
from random import Random
import bpy, bmesh
from mathutils import Vector
from streetlife import Parts, mat
from details_v2 import inscription
from sign_shapes import OUTLINES

V4_TEXT='文昌楼楼层示意图学而不厌诲人倦孔子善教语组012345F'
VIEWS={
 'wenchang_steps':('文昌楼 · 青花瓶与大台阶',(153.73,253.17,1.77),(154.13,243.40,2.51),19),
 'wenchang_atrium':('文昌楼 · 垂帘与通高玻璃',(156.89,249.53,1.75),(153.75,254.8,4.18),16),
 'wenchang_round':('文昌楼 · 圆洞连廊',(157.35,250.14,1.68),(165.55,249.95,1.44),18),
 'wenchang_302':('文昌楼 · 语文组门外（楼层推定）',(164.14,249.34,9.09),(168.15,251.31,9.16),19),
}

def prepare(s):
    pass


def _clear(s):
    # Independent components in base and classroom batches. Clip crossing slabs
    # rather than erasing a full storey. All four classes at this corner are
    # placeholders in each of the three affected levels.
    from campus_v2 import _src_parts
    from laixiu import erase
    removed=0
    for ob in list(s.objects):
        if ob.name.startswith(('教室 · 排列课桌椅','教室 · 室内漫射')):
            if 150<ob.location.x+150<169.8 and 236.45<213-ob.location.y<259.6 and ob.location.z<11:
                removed+=int(ob.type=='MESH')
                bpy.data.objects.remove(ob,do_unlink=True)
            continue
        if ob.type!='MESH':continue
        if '文昌楼西入口' in ob.name:
            # Only open two central leaves and their handles in the v2 lobby.
            ids=[]
            for iv,lo,hi in _src_parts(ob.data):
                x,y,z=[(p+q)*.5 for p,q in zip(lo,hi)]
                # Parts from campus_v2 use object-local site x,y (no origin shift).
                if 150.63<x-150<150.79 and z<2.56 and 250.95<y-213<253.4:ids+=iv
            if ids:erase(ob,ids)
            continue
        if '过街廊与文体楼' not in ob.name:continue
        limit=(150.47,236.50,-.03),(169.81,259.58,10.99)
        ids=[]; restore=[]; mi={}
        for f in ob.data.polygons:
            for v in f.vertices:mi[v]=f.material_index
        for iv,lo,hi in _src_parts(ob.data):
            if any(a>=d-.0002 or b<=c+.0002 for a,b,c,d in zip(lo,hi,*limit)):continue
            ids.extend(iv)
            if len(iv)!=8:continue
            # Rectangular remainder is at most six disjoint boxes.
            l=list(lo);h=list(hi)
            for j in range(3):
                for side in (0,1):
                    t=limit[side][j]
                    if (h[j]-t if side else t-l[j])<.002:continue
                    a=l[:];b=h[:]
                    if side:a[j]=h[j]=t
                    else:b[j]=l[j]=t
                    if min(d-c for c,d in zip(a,b))>.001:
                        restore.append((a,b,mi[iv[0]]))
        if not ids:continue
        erase(ob,ids)
        bm=bmesh.new();bm.from_mesh(ob.data)
        for lo,hi,index in restore:
            vs=bmesh.ops.create_cube(bm,size=1.)['verts']
            for v in vs:
                x,y,z=(d if q>0 else c for c,d,q in zip(lo,hi,(v.co.x,-v.co.y,v.co.z)))
                v.co=(x-150,213-y,z)
                for f in v.link_faces:f.material_index=index
        bm.to_mesh(ob.data);bm.free();ob.data.update()
    return removed


def palette():
    db={}
    for pair in ('stone:dac4ab floor:ebe4d5 white:f3f1ee dark:302929 grout:ae9b87 '
                 'step:cab39c ink:241c20 steel:aeb9ba bronze:a97637 leaf:365a3d bud:588552 '
                 'rim:375254 glass:accad4 frost:b3d1cd vase:f7f7e8 cobalt:174788 '
                 'light:fff7df silk:ede4cb slat:996855 trim:714538 coral:e36771 '
                 'plum:693435 cherry:54292b wall:efe7db blue:263754 screen:371d25 '
                 'ochre:b69163 red:b4222a').split():
        k,h=pair.split(':');rgb=tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))
        db[k]=m=mat('文昌门厅 · '+k+(' @' if k=='glass' else ''),rgb,
                     .58 if k in ('steel','bronze') else .0,
                     .23 if k in ('floor','stone','vase','steel','cobalt') else .49)
        p=m.node_tree.nodes.get('Principled BSDF')
        if k in ('light','frost','glass'):
            p.inputs['Emission Color'].default_value=(*rgb,1)
            p.inputs['Emission Strength'].default_value={'light':3.8,'frost':.31,'glass':.15}[k]
        if k=='glass':p.inputs['Transmission Weight'].default_value=.88
    return db


def build(s):
    if s.get('sdz_wenchang_v4'):return json.loads(s['sdz_wenchang_v4'])
    bpy.context.view_layer.update()
    removed=_clear(s)
    col=bpy.data.collections.new('文昌楼 · 西门挑空厅和语文组（位置推定）')
    s.collection.children.link(col)
    m=palette();b=Parts()
    def box(x,y,z,w,d,h,k,ang=0):b.box(x,y,z,w,d,h,m[k],ang)
    def rod(a,c,r,k,n=7):b.tube(a,c,r,m[k],n)
    def span(x,X,y,Y,z,Z,k):
        box((x+X)/2,(y+Y)/2,(z+Z)/2,X-x,Y-y,Z-z,k)
    def put(title):
        nonlocal b
        ob=bpy.data.objects.new('文昌西厅 · '+title,b.mesh(title));col.objects.link(ob)
        ob.location=(-150,213,0);ob['arch_no_bevel']=True
        ob['依据']='P034、149、152、370、070、058。开间与各层位置推定'
        b=Parts()
        return ob
    def text(t,p,w,h,k,n=(-1,0,0)):
        if all(i in OUTLINES or i.isspace() for i in t):
            inscription(col,t,p,w,h,m[k],normal=n,depth=.004 if h<.13 else .019)
    def light(name,a,q,w,d,power):
        data=bpy.data.lights.new('文昌 · '+name,'AREA')
        data.shape='RECTANGLE';data.size=w;data.size_y=d;data.energy=power
        data.color=(1.,.932,.84)
        ob=bpy.data.objects.new(data.name,data);col.objects.link(ob)
        ob.location=(a[0]-150,213-a[1],a[2])
        ob.rotation_euler=Vector((q[0]-a[0],a[1]-q[1],q[2]-a[2])).to_track_quat('-Z','Y').to_euler()
        ob.visible_glossy=False;ob.visible_transmission=False
    # 3.74 m inherited from the two intersecting wings.
    f=.155;u=f+3.74;v=f+7.48
    span(150.77,160.24,236.5,247.94,.025,f,'floor')
    span(150.77,169.81,247.94,255.67,.025,f,'floor')
    span(153.75,169.81,255.67,259.76,.025,f,'floor')
    span(150.77,160.27,236.50,236.72,f,10.98,'stone')
    span(150.77,160.27,236.5,247.94,10.81,10.997,'white')
    span(150.77,169.81,247.94,255.67,10.81,10.997,'white')
    span(153.75,169.81,255.67,259.76,10.81,10.997,'white')
    span(160.02,160.26,236.5,247.94,f,10.81,'white')
    span(169.59,169.81,247.94,259.75,f,10.81,'white')
    span(153.75,153.95,255.67,259.76,f,10.81,'wall')
    # Keep v2 entrance truss. Side lights, central opening and fixed transom.
    for a,c,z,Z in [(248.88,251.11,.16,2.65),(253.32,255.55,.16,2.65),(248.88,255.55,2.72,4.36)]:
        span(150.771,150.779,a,c,z,Z,'glass')
    for y in (251.11,253.32):box(150.755,y,1.41,.093,.092,2.52,'bronze')
    box(150.77,252.21,2.702,.213,6.75,.19,'bronze')
    span(150.72,150.84,248.79,255.62,4.35,4.82,'rim')
    span(150.74,150.87,248.8,255.67,9.47,10.82,'white')
    # Stair curtain wall and broad glazed south return behind the pleated blind.
    for a,c in [(236.68,248.28)]:
        span(150.846,150.86,a,c,.18,10.80,'glass')
        for j in range(11):box(150.90,a+j*(c-a)/10,5.485,.128,.072,10.65,'rim')
        for z in (.24,2.75,4.21,5.63,7.35,8.9,10.72):box(150.90,(a+c)/2,z,.138,c-a,.077,'rim')
    span(150.81,157.73,255.57,255.59,.18,10.81,'glass')
    for i in range(9):box(150.86+i*.85,255.54,5.48,.064,.123,10.65,'rim')
    for z in (.22,2.7,5.2,7.62,10.7):box(154.29,255.54,z,6.95,.14,.084,'rim')
    for low,high in ((.82,7.46),(7.82,10.74)):
        for i in range(120):
            x=150.94+i*.0558
            a=pi*(i%15+.5)/15
            y=255.315
            l=low-.308*sin(a)
            box(x,y,(high+l)/2,.056,.016,high-l,'slat',.402*(-1)**i)
            for j in range(3):box(x,y-.019,l+.036+j*.045,.054,.018,.019,'trim')
        box(154.29,255.306,high-.065,6.76,.16,.155,'trim')
    box(154.29,255.29,7.63,6.85,.34,.285,'white')
    for i in range(35):box(150.99+.194*i,255.11,.60,.023,.029,.89,'steel')
    box(154.29,255.11,1.05,6.75,.055,.051,'steel')
    # Upper walk and eastern wall. Open passage at x=157.8 to adjacent offices.
    span(157.65,157.89,251.67,255.69,f,10.81,'stone')
    span(157.65,157.89,236.69,248.72,f,u,'stone')
    span(157.65,157.89,238.88,248.72,u,6.52,'stone')
    span(157.65,157.89,248.72,251.67,3.37,7.52,'stone')
    span(157.65,157.89,248.72,251.67,10.66,10.81,'stone')
    span(157.64,157.90,236.68,248.72,7.64,8.61,'stone')
    for i in range(4):box(157.77,236.83+3.91*i,8.675,.27,.26,4.27,'white')
    for z in (6.55,8.65):box(157.75,242.73,z,.31,12.11,.052,'steel')
    span(150.86,157.65,248.82,250.21,3.28,3.88,'white')
    span(150.86,157.65,250.21,250.41,3.28,4.85,'stone')
    text('学   善教',(154.63,250.439,4.04),2.74,.373,'steel',(0,1,0))
    span(150.88,157.91,236.64,238.96,u-.23,u,'floor')
    span(157.87,160.04,236.64,239.58,u-.23,u,'floor')
    # Opening from grand landing to the return stair.
    # The central part of the wall is rebuilt below to keep this route clear.
    span(157.815,160.025,247.16,248.86,v-.22,v,'floor')
    for x,y in [(154,248.61),(152.5,253.14),(155.6,253.14)]:
        rod((x,y,10.754),(x,y,10.814),.125,'light',14)
    # Back-lit unlettered display, with a thin graphite edge.
    box(157.575,253.65,3.355,.134,3.54,1.96,'dark')
    box(157.5,253.65,3.355,.019,3.46,1.88,'screen')
    for y in (247.77,251.725,255.26):box(157.614,y,1.777,.097,.18,3.24,'stone')
    for j in range(7):box(154.22,249.02+j*.92,f+.001,6.7,.003,.002,'grout')
    for j in range(7):box(151.55+j*.92,251.7,f+.001,.003,7.37,.002,'grout')
    put('三层挑空、两段垂帘和网架下门洞')
    # A six-riser start, broad rest and second run. Dark end stones read as
    # separate strips on each step. The return rises from level two to three.
    for i in range(22):
        y=247.16-(i+.5)*.32-(1.16 if i>=6 else 0)
        z=f+(i+1)*.17
        span(151.31,155.95,y-.16,y+.16,f-.02,z,'step')
        for x in (151.41,155.85):box(x,y,z+.002,.19,.316,.005,'dark')
        for t in (.101,.13):box(153.63,y+t,z+.003,4.2,.009,.005,'white')
        y2=239.58+(i+.5)*(7.58/22)
        box(158.96,y2,u+(i+1)*.17-.12,2.1,7.58/22,.24,'step')
        if i%2==0:
            rod((158,y2,u+(i+1)*.17),(158,y2,u+(i+1)*.17+.96),.021,'dark')
    rod((158,239.6,u+1.06),(158,247.16,v+1.06),.043,'cherry')
    span(151.31,155.95,244.08,245.24,f,f+1.02,'step')
    for x0,x1 in ((150.98,151.31),(155.95,157.645)):
        for a,c,z in ((244.08,247.16,1.5),(241.52,244.08,2.94),(238.96,241.52,4.23)):
            span(x0,x1,a,c,f,z,'stone')
    box(153.53,247.90,f+.007,3.2,1.09,.014,'blue')
    for i in range(27):box(152.05+.113*i,247.9,f+.015,.016,1.06,.003,'rim')
    text('学而不厌',(157.626,243.08,4.31),2.58,.359,'bronze')
    text('诲人不倦',(157.626,244.47,3.60),2.58,.359,'bronze')
    text('孔子',(157.623,246.39,3.14),.625,.232,'bronze')
    box(157.625,245.83,3.14,.021,.256,.027,'bronze')
    box(157.416,246.01,1.78,.434,1.226,1.5,'red')
    for y in (245.74,246.28):box(157.188,y,1.89,.032,.482,.899,'screen')
    # Embroidered standing screen, tree and clustered peonies.
    rng=Random(149)
    sx,sy=156.57,247.49
    box(sx,sy,1.38,.104,2.13,1.93,'plum')
    box(sx-.06,sy,1.548,.022,1.956,1.372,'silk')
    for a in (-1,1):
        box(sx,sy+a*1.08,1.24,.135,.092,2.15,'cherry')
        box(sx,sy+a*1.08,.23,.678,.146,.147,'plum')
        rod((sx-.296,sy+a*1.08,.23),(sx,sy+a*1.08,.81),.041,'plum')
    for j in range(8):
        y=sy-.51+.121*j;h=.99
        for i in range(5):
            t=y+rng.uniform(-.145,.212);z=h+rng.uniform(.089,.218)
            rod((sx-.08,y,h),(sx-.08,t,z),.009,'leaf',5)
            rod((sx-.091,t,z),(sx-.091,t-.113,z+.066),.036,'bud',5)
            y,h=t,z
        for a in range(7):
            t=y+.062*cos(a*2*pi/7);z=h+.062*sin(a*2*pi/7)
            rod((sx-.1,t,z),(sx-.107,t,z),.044,'coral',8)
        rod((sx-.114,y,h),(sx-.12,y,h),.041,'ochre',8)
    # Elevator and floor directory at the return of the lobby.
    span(151.09,151.31,247.18,248.16,f,3.42,'stone')
    box(151.548,248.12,1.46,1.45,.105,2.61,'dark')
    for x in (151.231,151.858):box(x,248.182,1.415,.618,.038,2.493,'steel')
    box(152.39,248.19,1.69,.13,.045,.48,'dark')
    box(152.57,248.19,2.34,.77,.04,.55,'rim')
    text('文昌楼楼层示意图',(152.57,248.217,2.547),.481,.043,'white',(0,1,0))
    for i in range(5):
        z=2.447-.083*i
        box(152.62,248.215,z,.601,.008,.071,'silk')
        text(str(5-i)+'F',(152.246,248.226,z),.056,.041,'white',(0,1,0))
        for j in range(3):box(152.393+.18*j,248.221,z,.107+.01*((j+i)%4),.004,.015,'trim')
    box(153.74,236.78,4.8,2.22,.097,1.44,'cherry')
    box(153.74,236.836,4.82,2.03,.024,1.20,'silk')
    for i in range(16):
        for j in range(7):
            box(152.845+i*.119,236.853,4.392+.14*j,.041+.025*rng.random(),.006,.072*rng.random()+.018,'trim')
    put('大台阶、孔子题字、楼层牌和花鸟屏')
    # Turned porcelain profile with cobalt bands and wraparound leaf motifs.
    def lathe(rows,k,N=32):
        pts=[(r*cos(i*2*pi/N),r*sin(i*2*pi/N),z) for r,z in rows for i in range(N)]
        faces=[]
        for j in range(len(rows)-1):
            for i in range(N):
                t=j*N+i;h=j*N+(i+1)%N
                faces.append((t,h,h+N,t+N))
        b.add(pts,faces,m[k])
    profile=[(.194,0),(.213,.05),(.178,.148),(.219,.55),(.287,1.124),(.284,1.407),
             (.268,1.507),(.18,1.584),(.109,1.717),(.103,1.949),(.146,2.102),(.216,2.19),
             (.213,2.211),(.192,2.211),(.09,1.95)]
    lathe(profile,'vase')
    for j in (0,2,6,8,11):
        (r,h),(t,k)=profile[j:j+2]
        lathe([(r+.002,h),(t+.002,k)],'cobalt')
    for j in range(35):
        a=j*2.39996;z=.624+(j%6)*.151
        def rim(h,t):
            r=.222+min(.067,.112*(h-.54))
            return (r*cos(t),r*sin(t),h)
        b.add([rim(z-.081,a-.12),rim(z+.022,a-.14),rim(z+.099,a+.119),
               rim(z-.009,a+.159),rim(z,a)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],m['cobalt'])
    def clone(name,points):
        nonlocal b
        me=b.mesh(name);b=Parts()
        for p in points:
            ob=bpy.data.objects.new('文昌西厅 · '+name,me);col.objects.link(ob)
            ob.location=(p[0]-150,213-p[1],p[2]);ob['arch_no_bevel']=True
    clone('青花落地瓶',[(151.3,247.62,f),(151.25,254.68,f),(157.11,254.65,f),(151.27,249.72,f)])
    lathe([(.131,0),(.19,.374),(.204,.388),(.20,.421),(.177,.422)],'plum',14)
    rod((0,0,.39),(0,0,1.249),.033,'trim')
    for j in range(22):
        a=2.39996*j
        z=1+.431*rng.random()
        x=.308*cos(a);y=.311*sin(a)
        rod((0,0,z-.32),(x,y,z),.009,'leaf',5)
        for i in range(8):
            t=i*2.4+a;dx=.182*cos(t);dy=.182*sin(t)
            h=z+.083*i/8
            b.add([(x,y,h),(x+dx*.50-dy*.235,y+dy*.5+dx*.235,h+.059),
                   (x+dx,y+dy,h-.029),(x+dx*.5+dy*.235,y+dy*.5-dx*.235,h+.038)],
                  [(0,1,2),(2,3,0)],m['bud' if j%4==0 else 'leaf'])
    clone('盆栽',[(x,y,z) for x in (151.66,155.62) for y,z in ((244.66,f+1.02),(238.48,u))]+
          [(157.12,252.16,f),(152.46,254.65,f),(155.73,254.65,f)])
    # The two office routes share the same dado and picture-rail levels.
    for j,z in enumerate((f,u,v)):
        if j:
            span(157.89,169.63,248.86,259.76,z-.199,z,'floor')
            span(160.02,169.63,247.83,248.86,z-.199,z,'floor')
            span(153.94,157.89,255.73,259.76,z-.199,z,'floor')
        span(157.89,169.64,248.84,259.73,z+3.116,z+3.165,'white')
        if j==1:
            span(157.81,169.63,248.68,248.86,z,z+3.116,'wall')
            continue
        # Perforated wall. Four exact corner samples prevent triangular gaps.
        cx,cz,r=160.66,z+1.76,.806
        low,high=(159.58 if j==2 else 157.89),162.14
        angles=sorted([2*pi*i/48 for i in range(48)]+
                      [atan2(d-cz,x-cx)%(2*pi) for x in (low,high) for d in (z+.9,z+3.115)])
        def point(a,rad,y):return (cx+rad*cos(a),y,cz+rad*sin(a))
        def lim(a):
            return min((high-cx if cos(a)>0 else cx-low)/max(1e-7,abs(cos(a))),
                       (z+3.115-cz if sin(a)>0 else cz-z-.9)/max(1e-7,abs(sin(a))))
        for a,c in zip(angles,angles[1:]+angles[:1]):
            pts=[point(t,d,y) for y in (248.68,248.857)
                 for t,d in ((a,r),(a,lim(a)),(c,lim(c)),(c,r))]
            b.add(pts,[(0,1,2,3),(7,6,5,4),(0,3,7,4),(1,5,6,2)],m['white'])
        span(low,high,248.68,248.857,z,z+.90,'wall')
        # A cased opening left of the circular reveal leads onto the return.
        if j==2:
            # Keep the third-floor stair exit west of the reveal.
            span(157.89,159.58,248.68,248.857,z+2.59,z+3.115,'white')
        for i in range(3):
            x=162.14+2.49*i
            span(x,x+2.49,248.72,248.86,z,z+.96,'wall')
            span(x,x+2.49,248.72,248.86,z+2.88,z+3.115,'white')
            span(x,x+.49,248.72,248.86,z+.96,z+2.88,'white')
            span(x+.49,x+2.49,248.76,248.782,z+.96,z+2.88,'glass')
            for d in (.49,1.49,2.455):box(x+d,248.795,z+1.92,.049,.09,1.94,'rim')
            for h in (.98,2.48,2.868):box(x+1.49,248.79,z+h,2.04,.096,.059,'rim')
            box(x+.22,248.886,z+1.784,.403,.05,.44,'cherry')
            box(x+.22,248.917,z+1.784,.349,.021,.39,'silk')
            for q in range(5):box(x+.12+q*.049,248.93,z+1.752,.053,.008,.071+.05*sin(q+2),'leaf')
        for i in range(4):
            x=160.1+i*2.63
            rod((x,250.19,z+3.084),(x,250.19,z+3.118),.086,'light',14)
        for y in (248.949,251.54):box(163.725,y,z+.002,11.89,.141,.004,'ink')
        for i in range(13):box(158.14+i*.9,250.19,z+.001, .003,2.5,.002,'grout')
        for y in (249.73,250.63):box(163.73,y,z+.001,11.68,.003,.002,'grout')
        for x,X in ((157.89,161.1),(162.78,166.23),(167.88,169.6)):
            span(x,X,251.621,251.675,z,z+3.114,'frost')
            n=round((X-x)/.97)
            for i in range(n+1):box(x+(X-x)*i/n,251.631,z+1.56,.058,.097,3.12,'dark')
        box(163.71,251.621,z+.074,11.733,.15,.144,'dark')
        box(163.71,251.621,z+3.07,11.733,.15,.085,'dark')
        def door(x,y,turn,word):
            def make(t,w,h,d,k,dep=0.,depth=.088):
                box(x+(-dep if turn else t),y+(t if turn else -dep),z+h,
                    depth if turn else w,w if turn else depth,d,k)
            make(0,1.68,1.554,3.103,'cherry')
            for sg in (-1,1):
                make(sg*.399,.783,1.13,2.26,'plum',.055,.044)
                make(sg*.04,.049,1.055,.17,'steel',.085,.029)
                make(sg*.094,.132,1.063,.025,'steel',.124,.025)
            make(0,.42,2.44,.215,'dark',.074,.033)
            make(0,.421,2.537,.025,'steel',.097,.012)
            if word:
                p=(x-.099,y,z+2.402) if turn else (x,y-.099,z+2.402)
                n=(-1,0,0) if turn else (0,-1,0)
                text(word,p,.261,.069,'white',n)
                if not turn:text('302',(x+.114,y-.105,z+2.498),.08,.029,'white',n)
        door(161.94,251.63,False,'')
        door(167.055,251.63,False,'语文组' if j==2 else '')
        door(169.535,249.886,True,'语文组' if j==2 else '')
        for x in (165.3,168.44) if j==2 else (162.99,):
            y=251.22
            for a in (-.164,.164):
                for c in (-.166,.166):
                    rod((x+a,y+c,z),(x+a,y+c,z+(.81 if c>0 else .454)),.014,'steel')
            box(x,y,z+.455,.408,.391,.032,'ochre')
            box(x,y+.177,z+.746,.404,.027,.152,'ochre')
        for i in range(3):
            a=159.83+i*.158
            rod((a,249.12,z+.02),(a+.046,248.95,z+.766),.008,'dark')
            rod((a,249.12,z+.043),(a+.026,249.015,z+.452),.073,'blue' if i==1 else 'dark',8)
    put('实开圆洞、磨砂隔断、302语文组和走廊')
    light('楼梯上方',(153.4,242.5,8.91),(154.1,242.6,1.1),4.4,7.8,744)
    light('挑空厅',(154.1,253.14,7.66),(154.26,251.4,1.),5.2,4.8,604)
    for i in (f,v):light('廊内补光',(163.19,250.2,i+3.01),(163.58,250.12,i),10.6,2.27,339)
    r=dict(risers=44,oculi=2,vases=4,levels=3,office_plate=302,
           placeholder_rooms_removed=removed,area_lights=4)
    s['sdz_wenchang_v4']=json.dumps(r)
    return r
