"""砚池、环青桥现场复原。平面坐标 x 东 y 南，z 为米；单独运行 prepare、build。
参照照片 0fa1ba71 / e42452ee / 2aa42843 / 93ccf53d，P312 正面补证桥身长孔，P072 对照南侧学思桥。
"""
import json
import math
from random import Random
from math import sin,cos,pi,atan2,sqrt,hypot,ceil
TAU=pi*2
BX,BY=97.65,246.22
WATER=-1.194
TEXT=('丹阳市文物保护单位','环青桥','年代：','公布日期 1999年','丹阳市人民政府立')
DIAGNOSTICS={
 '桥额、卵石与护栏':((98.72,236.37,1.73),(99.06,240.88,1.05),37),
 '桥身双孔':((105.72,246.70,.03),(97.62,246.14,.83),36),
 '浮岛与东桥':((118.52,241.63,1.60),(103.75,246.06,-.36),34),
 '草丛与救生圈':((99.02,247.75,1.84),(104.58,255.43,.60),48),
}
OUTER=((11,317),(15,304),(20,294),(23,264),(28,247),(34,238),(42,236),(61,237),(70,239),(78,242),(88,241),(98,241.2),(113,237),(122,248),(120,268),(116,289),(109,305),(102,315),(89,316),(68,313),(51,310),(36,310),(23,317))
INNER=((27,269),(34.5,259),(45,261),(57,262),(68,259.6),(76,251.7),(84,251),(98,251.3),(105,257),(102,273),(100,287),(96,297),(78,303),(59,300),(39,299),(26,297),(24,282),(27,269))


def prepare(s):
    """Only remove the superseded east bridge, shore detail, and their old trim."""
    import bpy,bmesh
    if s.get('pond_v2_prepared'):return
    clear=('06 南苑｜环青桥','06 南苑｜池北扶栏与小径','06 南苑｜砚池 · 临水叠石与岩隙',
           '06 南苑｜砚池 · 菖蒲芒苇','06 南苑｜砚池 · 零星荷叶')
    for ob in list(s.objects):
        if ob.name in clear:
            bpy.data.objects.remove(ob,do_unlink=True)
    def filter_faces(name,discard):
        ob=s.objects.get(name)
        if ob is None:return
        bm=bmesh.new();bm.from_mesh(ob.data)
        dead=[f for f in bm.faces if discard(ob.data.materials[f.material_index].name.upper())]
        if dead:bmesh.ops.delete(bm,geom=dead,context='FACES')
        bm.to_mesh(ob.data);bm.free();ob.data.update()
    filter_faces('06 南苑｜砚池 · 岸线与环山水道',lambda m:m in ('#989887','#C6BDAB'))
    # Keep the two existing stone access stairs embedded in this detail group.
    filter_faces('06 南苑｜砚池石岸 · 错缝砌筑',lambda m:m not in ('#9C9B89','#B7B3A4'))
    s['pond_v2_prepared']=True


def stone(label,colors,rough=.72):
    import bpy
    from streetlife import mat
    m=mat('砚池复原 · '+label,colors[1],0,rough)
    nodes=m.node_tree.nodes;links=m.node_tree.links
    bs=nodes.get('Principled BSDF')
    pos=nodes.new('ShaderNodeNewGeometry').outputs['Position']
    noise=nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=2.8
    noise.inputs['Detail'].default_value=5.;noise.inputs['Roughness'].default_value=.74
    links.new(pos,noise.inputs['Vector'])
    ramp=nodes.new('ShaderNodeValToRGB');r=ramp.color_ramp
    for n,(level,color) in enumerate(zip((.22,.55,.77),colors)):
        el=r.elements[0] if n==0 else r.elements[1] if n==1 else r.elements.new(level)
        el.position=level;el.color=(*color,1)
    links.new(noise.outputs['Fac'],ramp.inputs['Fac']);links.new(ramp.outputs[0],bs.inputs['Base Color'])
    grain=nodes.new('ShaderNodeTexNoise');links.new(pos,grain.inputs['Vector'])
    grain.inputs['Scale'].default_value=153.;grain.inputs['Detail'].default_value=2.7
    bump=nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.22;bump.inputs['Distance'].default_value=.0028
    links.new(grain.outputs['Fac'],bump.inputs['Height']);links.new(bump.outputs['Normal'],bs.inputs['Normal'])
    return m


def palette():
    from streetlife import mat
    from details_v2 import pebble,terrazzo
    m={}
    specs={
     'ash':((.12,.126,.099),(.37,.363,.318),(.56,.545,.472)),
     'light':((.27,.263,.223),(.49,.477,.412),(.63,.609,.524)),
     'edge':((.122,.123,.097),(.272,.265,.228),(.40,.390,.332)),
     'mortar':((.104,.113,.084),(.170,.172,.136),(.227,.225,.182)),
     'bank':((.194,.176,.125),(.482,.418,.291),(.624,.563,.422)),
     'bank2':((.185,.180,.139),(.412,.385,.279),(.558,.513,.386)),
     'wet':((.052,.069,.04),(.215,.229,.160),(.390,.375,.275)),
     'agedcap':((.102,.122,.072),(.321,.322,.243),(.518,.503,.413)),
     'script':((.027,.034,.025),(.061,.079,.058),(.114,.125,.083)),
     'engrave':((.150,.149,.128),(.227,.219,.186),(.314,.303,.264)),
    }
    for key,cs in specs.items():m[key]=stone(key,cs)
    for key,rgb,metal,rgh in (
      ('float',(.044,.292,.241),0,.53),('float2',(.036,.224,.202),0,.64),
      ('rope',(.31,.275,.182),0,.78),('wire',(.154,.161,.144),.57,.52),
      ('orange',(.721,.100,.028),0,.52),('tape',(.81,.765,.62),0,.53),
      ('leaf',(.126,.347,.065),0,.71),('leaf2',(.245,.473,.099),0,.65),
      ('reed',(.128,.244,.093),0,.69),('reed2',(.244,.324,.135),0,.69),
      ('stem',(.136,.206,.069),0,.71),('ivy',(.032,.095,.038),0,.78),
      ('ivy2',(.072,.156,.048),0,.69),('mud',(.066,.076,.049),0,.82)):
        m[key]=mat('砚池复原 · '+key,rgb,metal,rgh)
        if key in ('leaf','leaf2','reed','reed2'):
            nt=m[key].node_tree;src=nt.nodes.get('Principled BSDF')
            tr=nt.nodes.new('ShaderNodeBsdfTranslucent');tr.inputs[0].default_value=(*rgb,1.)
            tr.location=(-95,-190)
            mix=nt.nodes.new('ShaderNodeMixShader');mix.inputs[0].default_value=.32
            mix.location=(294,38)
            nt.links.new(src.outputs[0],mix.inputs[1]);nt.links.new(tr.outputs[0],mix.inputs[2])
            nt.links.new(mix.outputs[0],nt.nodes.get('Material Output').inputs[0])
    m['pebble']=pebble('环青桥桥面 · 白卵石与深色拼花',center=(BX,BY),angle=pi/2)
    m['coping']=terrazzo('砚池岸栏 · 浅色水磨石扶手顶')
    return m


def deck(t):
    return .122+.39*max(0,1-(t/5.18)**2)**1.6


def rectpost(b,x,y,z,w,d,levels,mat,angle=0):
    # Chamfered corner plan plus stepped, rounded shoulders, without a sharp box finial.
    vs=[];faces=[]
    for h,scale,bev in levels:
        a=w*scale/2;c=d*scale/2;k=min(a,c,bev)
        ring=[(-a+k,-c),(a-k,-c),(a,-c+k),(a,c-k),(a-k,c),(-a+k,c),(-a,c-k),(-a,-c+k)]
        vs.extend((x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle),z+h) for u,v in ring)
    faces.append(tuple(reversed(range(8))))
    for j in range(len(levels)-1):
        for i in range(8):
            k=8*j+i;n=8*j+(i+1)%8;faces.append((k,n,n+8,k+8))
    faces.append(tuple(range(len(vs)-8,len(vs))))
    b.add(vs,faces,mat)


def hole_radius(a,kind,hw,hh):
    dx,dy=cos(a),sin(a)
    if kind=='slot':
        # A rounded rectangular slot, as seen in the long single-opening waterside panels.
        return (abs(dx/hw)**4+abs(dy/hh)**4)**(-.25)
    r=0
    for cx,rx,ry in ((0,.665*hw,hh),(-.48*hw,.52*hw,.716*hh),(.48*hw,.52*hw,.716*hh)):
        aa=(dx/rx)**2+(dy/ry)**2;bb=-2*cx*dx/(rx*rx);cc=(cx/rx)**2-1
        det=bb*bb-4*aa*cc
        if det>=0:r=max(r,(-bb+sqrt(det))/(2*aa))
    return r


def panel_cell(b,pt,start,end,zmid,halfheight,hw,hh,kind,m,sides):
    middle=(start+end)*.5;half=(end-start)*.5;depth=.152
    angles=sorted(set([TAU*i/sides for i in range(sides)]+
        [atan2(v,u)%TAU for u in (-half,half) for v in (-halfheight,halfheight)]))
    vs=[];faces=[];edgefs=[]
    for a in angles:
        dx,dy=cos(a),sin(a);out=min(half/max(abs(dx),1e-9),halfheight/max(abs(dy),1e-9))
        r=hole_radius(a,kind,hw,hh)
        for normal,rad in ((-depth/2,out),(-depth/2,r+.012),(-depth/2+.015,r),
                           (depth/2-.015,r),(depth/2,r+.012),(depth/2,out)):
            vs.append(pt(middle+rad*dx,normal,zmid+rad*dy))
    for i in range(len(angles)):
        q=i*6;k=(i+1)%len(angles)*6
        # Front ring, inner bevel, full-depth reveal, back bevel and return face.
        for j in range(5):
            quad=(q+j,k+j,k+j+1,q+j+1)
            (edgefs if j in (1,2,3) else faces).append(quad)
        faces.append((q+5,k+5,k,q))
    # q->k follows CCW in local (run,z); outward face at -lateral is CCW.
    for polygons,mat in ((faces,m['ash']),(edgefs,m['light'])):
        used=sorted({i for f in polygons for i in f});remap={p:i for i,p in enumerate(used)}
        b.add([vs[i] for i in used],[tuple(remap[i] for i in f) for f in polygons],mat)


def guard(b,p,q,zp,zq,bays,kind,m,carved=False,include_last=True):
    dx,dy=q[0]-p[0],q[1]-p[1];length=hypot(dx,dy);ux,uy=dx/length,dy/length
    def pt(along,lateral,h):
        return (p[0]+along*ux-lateral*uy,p[1]+along*uy+lateral*ux,zp+(zq-zp)*along/length+h)
    def beam(a,c,lateral,bottom,top,width,mat):
        vs=[pt(s,lateral+t,h) for h in (bottom,top) for s,t in ((a,-width/2),(c,-width/2),(c,width/2),(a,width/2))]
        faces=((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))
        b.add(vs,faces,mat)
    pitch=length/bays
    for j in range(bays+int(include_last)):
        t=j*pitch;x,y,z=pt(t,0,0)
        rectpost(b,x,y,z,.193,.211,[(0,1,.014),(.69,1,.012),(.728,.91,.014),
               (.744,.91,.015),(.762,1.04,.023),(.922,1.05,.032),(.948,.91,.035)],
               m['ash'],atan2(uy,ux))
        if carved:
            # Shallow feather pattern on the shaft and the rounded carved head.
            for side in (-1,1):
                for k in range(3):
                    c=.25+.14*k
                    for sx in (-1,1):
                        b.tube(pt(t,.109*side,c-.052),pt(t+sx*.043,.109*side,c+.003),.005,m['edge'],5)
            ring=[pt(t+.061*sin(i*TAU/12),.102,.851+.039*cos(i*TAU/12)) for i in range(13)]
            for a,c in zip(ring,ring[1:]):b.tube(a,c,.005,m['edge'],5)
    for j in range(bays):
        a=j*pitch+.088;c=(j+1)*pitch-.088;mid=(a+c)/2
        cells=2 if kind=='cloud' else 1
        for i in range(cells):
            left=a+(c-a)*i/cells;right=a+(c-a)*(i+1)/cells
            hwidth=min(.230,(right-left)*.34) if kind=='cloud' else (right-left)*.39
            panel_cell(b,pt,left,right,.319,.223,hwidth,.132 if kind=='cloud' else .102,kind,m,56 if carved else 32)
        beam(a,c,0,.034,.096,.183,m['edge'])
        beam(a,c,0,.525,.559,.164,m['light'])
        beam(a,c,0,.674,.763,.193,m['ash' if carved else 'coping'])
        beam(a,c,0,.755,.779,.205,m['agedcap'])
        beam(mid-.062,mid+.062,0,.55,.677,.108,m['ash'])
        if carved:
            # Carved shadow border contained by the panel, leaving both holes open.
            for side in (-1,1):
                for h in (.128,.500):
                    b.tube(pt(a+.030,side*.079,h),pt(c-.030,side*.079,h),.004,m['edge'],5)


def bridge(b,m):
    half=1.86;span=3.34
    samples=sorted(set([-5.18,-4.45,-3.85,-span]+[-span*cos(i*pi/36) for i in range(37)]+[span,3.85,4.45,5.18]))
    def inner(t):return -1.40+1.56*sqrt(max(0,1-(t/span)**2)) if abs(t)<=span else -1.40
    def v(x,t,z):return BX+x,BY+t,z
    for n,(a,c) in enumerate(zip(samples,samples[1:])):
        za,zc=deck(a),deck(c);ia,ic=inner(a),inner(c)
        b.add([v(-half,a,za),v(half,a,za),v(half,c,zc),v(-half,c,zc)],[(0,1,2,3)],m['pebble'])
        b.add([v(-half,a,ia),v(-half,c,ic),v(half,c,ic),v(half,a,ia)],[(0,1,2,3)],m['edge'])
        for side in (-1,1):
            x=side*half
            b.add([v(x,a,ia),v(x,c,ic),v(x,c,zc),v(x,a,za)],[(0,1,2,3) if side>0 else (3,2,1,0)],m['light' if n%5==0 else 'ash'])
            # A narrow lip protects both the pebble bed and outer spandrel.
            b.add([v(x+side*.017,a,za-.069),v(x+side*.017,c,zc-.069),v(x+side*.017,c,zc),v(x+side*.017,a,za)],[(0,1,2,3) if side>0 else (3,2,1,0)],m['light'])
    for t in (-5.18,5.18):
        b.add([v(-half,t,-1.4),v(half,t,-1.4),v(half,t,deck(t)),v(-half,t,deck(t))],[(0,1,2,3) if t<0 else (3,2,1,0)],m['bank'])
    for side in (-1,1):
        x=side*(half+.021)
        for j in range(27):
            a=j*pi/27+.0023;c=(j+1)*pi/27-.0023
            rr=[]
            for rad,hh,t in ((span,1.56,a),(span,1.56,c),(span+.16,1.76,c),(span+.16,1.76,a)):
                rr.append(v(x,-rad*cos(t),-1.4+hh*sin(t)))
            b.add(rr,[(0,1,2,3) if side>0 else (3,2,1,0)],m['bank2' if j%4==0 else 'light'])
        for j in range(6):
            a=-5.08+j*10.16/6;c=a+10.16/6
            guard(b,(BX+side*1.71,BY+a),(BX+side*1.71,BY+c),deck(a),deck(c),1,'slot',m,True,j==5)
    # Flat approach, wider under the tablet. The paving on the bridge curves with its crown.
    b.box(BX+.39,BY-7.37,.081,4.52,4.65,.081,m['pebble'])
    b.box(BX,BY+5.74,.089,3.67,1.21,.065,m['pebble'])


def tablet(b,m,col):
    from details_v2 import inscription
    # On one's left entering from the north bank; the face is directed northward.
    x,y,z=99.30,240.24,.122
    def block(h,w,d,th,mat):b.box(x,y,z+h+th/2,w,d,th,mat)
    for h,w,d,th,mat in ((0,1.46,.64,.084,'ash'),(.084,1.42,.62,.053,'edge'),
            (.137,1.41,.61,.111,'light'),(.248,1.34,.553,.049,'ash'),(.297,1.276,.505,.47,'ash'),
            (.767,1.32,.54,.052,'light'),(.819,1.415,.60,.107,'ash'),(.926,1.459,.63,.112,'light'),
            (1.038,1.365,.515,.025,'edge'),(1.063,1.245,.249,.796,'ash')):
        block(h,w,d,th,m[mat])
    # Each lotus petal is a convex, keeled stone leaf with a sharp tip and
    # a raised central rib. Upper and lower courses face in opposite directions.
    for row,(h,flip) in enumerate(((.14,False),(.818,True))):
        for side in (-1,1):
            for i in range(12):
                xc=x-.641+i*.116;yf=y+side*(.298 if row else .294);w=.066;hh=.125 if row==0 else .096
                def v(u,level,out):
                    return (xc+u,yf+side*out,z+h+(hh*(1-level) if flip else hh*level))
                vs=[v(0,0,.032),v(-w,.28,.014),v(-w*.79,.75,.006),v(0,1.00,0),v(w*.79,.75,.006),
                    v(w,.28,.014),v(0,.42,.047)]
                fs=[(6,i,(i+1)%6) for i in range(6)]
                b.add(vs,fs if (side<0)^flip else [f[::-1] for f in fs],m['light'])
    face=y-.1258
    rows=((TEXT[0],x,1.740,.94,.072,'engrave'),(TEXT[1],x,1.508,.97,.268,'script'),
          (TEXT[2],x+.398,1.301,.147,.043,'engrave'),(TEXT[3],x+.312,1.218,.486,.050,'engrave'),
          (TEXT[4],x-.273,1.207,.562,.048,'engrave'))
    for text,cx,cz,w,h,k in rows:
        ob=inscription(col,text,(cx,face,z+cz),w,h,m[k],normal=(0,-1,0),up=(0,0,1),depth=.0021)
        if ob:ob['pond_v2_inscription']=text


def smooth(points,div):
    path=[points[0]]+list(points)+[points[-1]]
    result=[]
    for j in range(1,len(path)-2):
        for k in range(div):
            t=k/div
            result.append(tuple(.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3)
                         for a,b,c,d in zip(*path[j-1:j+3])))
    return result+[points[-1]]


def resample(path):
    lengths=[0.]
    for a,c in zip(path,path[1:]):lengths.append(lengths[-1]+hypot(c[0]-a[0],c[1]-a[1]))
    from bisect import bisect_right
    def point(t):
        j=min(len(path)-2,max(0,bisect_right(lengths,t)-1))
        f=max(0,min(1,(t-lengths[j])/max(.00001,lengths[j+1]-lengths[j])))
        return tuple(a+(c-a)*f for a,c in zip(path[j],path[j+1]))
    return lengths[-1],point


def pond_edges(b,m):
    rng=Random(8701);courses=0;rails=0;slots=0
    def crossing(idx,p,q):
        x=(p[0]+q[0])*.5;y=(p[1]+q[1])*.5
        if any(min(p[0],q[0])<cx+2.17 and max(p[0],q[0])>cx-2.17 and y<255 for cx in (80.12,BX)):return True
        if idx==0 and any(abs(x-t)<1.2 and y<243 for t in (54,102.4)):return True
        return abs(x-91)<2.30 and (idx==0 and 312<y<322 or idx==1 and 297<y<307)
    for idx,path in enumerate((smooth(OUTER,5),smooth(INNER,4))):
        total,point=resample(path)
        # Facing is thin ashlar in staggered courses. Long sides bridge the metres
        # used in the former block model while leaving a shallow recessed mortar joint.
        n=ceil(total/1.10)
        for course in range(5):
            z=-1.48+course*.320
            marks=[0]+[total*(j+(.5 if course%2 else 0))/n for j in range(1 if not course%2 else 0,n)]+[total]
            for a,c in zip(marks,marks[1:]):
                if c-a<.03:continue
                p=point(a+.007);q=point(c-.007);dx=q[0]-p[0];dy=q[1]-p[1]
                # The arch now enters the recessed court, below the inherited coping.
                hh=.313
                if idx==0 and 314<(p[1]+q[1])*.5<319 and min(p[0],q[0])<94.7 and max(p[0],q[0])>87.3:
                    hh=min(hh,-.691-z)
                    if hh<.001:continue
                b.box((p[0]+q[0])/2,(p[1]+q[1])/2,z+hh/2,hypot(dx,dy),.573,hh,
                      m['wet' if course==0 else rng.choice(('bank','bank','bank2'))],atan2(dy,dx))
                courses+=1
        caps=ceil(total/1.33)
        for j in range(caps):
            p=point(total*j/caps+.005);q=point(total*(j+1)/caps-.005);dx=q[0]-p[0];dy=q[1]-p[1]
            if crossing(idx,p,q) or (idx==0 and 314<p[1]<319 and 86.8<p[0]<95.2):continue
            b.box((p[0]+q[0])/2,(p[1]+q[1])/2,.154,hypot(dx,dy),.644,.067,m['bank2'],atan2(dy,dx))
        n=ceil(total/1.69)
        stations=[point(total*j/n) for j in range(n+1)]
        keep=[not crossing(idx,p,q) for p,q in zip(stations,stations[1:])]
        for j in range(n):
            if not keep[j]:continue
            p,q=stations[j:j+2]
            endpost=not keep[(j+1)%n] or (idx==0 and j==n-1)
            # The inner run has single rounded openings, the outer panels retain their paired motif.
            kind='slot' if idx==1 else 'cloud'
            guard(b,p,q,.153,.153,1,kind,m,False,endpost);rails+=1
            if idx==1:slots+=1
    return courses,rails,slots


def blade_group(b,m,points,seed,low=False):
    rng=Random(seed);verts=[[],[]];faces=[[],[]]
    for x,y,z,scale in points:
        count=16 if low else 10
        for j in range(count):
            a=rng.uniform(0,TAU);h=scale*rng.uniform(.60,1.06);lean=h*rng.uniform(.18,.66);w=h*(.048 if low else .026)
            cs,ss=cos(a),sin(a);k=rng.randrange(2);vs=verts[k];fs=faces[k];start=len(vs)
            for t in (0.,.28,.60,.84,1.):
                reach=lean*t**1.72;px=x+cs*reach;py=y+ss*reach
                zz=z+h*(t-.22*t**4);ww=w*((1-t)**.65)*(.65+.44*sin(t*pi))
                vs.extend(((px-ss*ww,py+cs*ww,zz),(px+cs*.14*ww,py+ss*.14*ww,zz+ww*.27),
                           (px+ss*ww,py-cs*ww,zz)))
            for l in range(3):
                f=start+l*3;fs.extend(((f,f+3,f+4,f+1),(f+1,f+4,f+5,f+2)))
            f=start+9;fs.extend(((f,start+12,f+1),(f+1,start+12,f+2)))
    for k in range(2):
        b.add(verts[k],faces[k],m[('leaf','leaf2')[k] if low else ('reed','reed2')[k]])


def float_garden(b,m):
    # Circular floating net with individual productive planting cups and actual
    # negative space through the grid. Reeds at the bank form separate taller clumps.
    cx,cy,r=106.86,246.56,2.94;zz=WATER+.068
    rng=Random(2201);vs=[];fs=[];alt=[];plant=[];pitch=.308
    lim=math.ceil(r/pitch);n=0
    for i in range(-lim,lim+1):
        for j in range(-lim,lim+1):
            u=i*pitch;v=j*pitch
            if hypot(u,v)>r-.17:continue
            x,y=cx+u,cy+v;start=len(vs);count=16
            for k in range(count):
                a=k*TAU/count;dx=cos(a);dy=sin(a)
                out=.496*pitch/max(abs(dx),abs(dy));hole=.068+rng.uniform(-.002,.002)
                vs.extend(((x+dx*out,y+dy*out,zz),(x+dx*hole,y+dy*hole,zz+.003),
                           (x+dx*(hole-.009),y+dy*(hole-.009),zz-.033)))
            for k in range(count):
                t=start+k*3;s=start+(k+1)%count*3
                (alt if (i+j)%5==0 else fs).append((t,s,s+1,t+1));fs.append((t+1,s+1,s+2,t+2))
            if rng.random()<.89:plant.append((x,y,zz-.026,rng.uniform(.295,.59)))
            n+=1
    b.add(vs,fs,m['float']);b.add(vs,alt,m['float2'])
    for k in range(96):
        a=k*TAU/96;c=(k+1)*TAU/96
        p=(cx+r*cos(a),cy+r*sin(a),zz-.014);q=(cx+r*cos(c),cy+r*sin(c),zz-.014)
        b.tube(p,q,.042,m['float2'],8)
        if k%8==0:
            b.tube((cx+(r-.19)*cos(a),cy+(r-.19)*sin(a),zz),p,.019,m['rope'],6)
    blade_group(b,m,plant,8401,True)
    reeds=[]
    for x,y,rx,ry in ((106.1,252.48,1.16,.52),(112.0,239.28,1.26,.54),(117.9,244.90,.64,1.18),
          (102.21,249.47,.95,.48),(89.7,250.07,1.34,.40),(85.0,242.17,.94,.47)):
        for _ in range(48):
            a=rng.uniform(0,TAU);t=sqrt(rng.random())
            reeds.append((x+rx*t*cos(a),y+ry*t*sin(a),WATER-.056,rng.uniform(.58,1.22)*(1-.20*t)))
    blade_group(b,m,reeds,902)
    return n,len(plant),len(reeds)


def lifering(b,m):
    # The rescue ring hangs on the bank railing near the east end, not afloat.
    total,point=resample(smooth(INNER,4));target=(104.04,253.88)
    n=ceil(total/1.69)
    spots=[(hypot(point(j*total/n)[0]-target[0],point(j*total/n)[1]-target[1]),j) for j in range(n)]
    _,j=min(spots);a=point(j*total/n);c=point((j+1)*total/n)
    ln=hypot(c[0]-a[0],c[1]-a[1]);ux,uy=(c[0]-a[0])/ln,(c[1]-a[1])/ln
    # Waterward right normal of the island shoreline.
    nx,ny=uy,-ux
    x=(a[0]+c[0])*.5+.175*nx;y=(a[1]+c[1])*.5+.175*ny;z=.636
    def loc(along,normal,h):
        return (x+along*ux+normal*nx,y+along*uy+normal*ny,z+h)
    def pt(a,f):
        rr=.281+.057*cos(f)
        return loc(rr*cos(a),.057*sin(f),rr*sin(a))
    vs=[pt(i*TAU/64,j*TAU/10) for i in range(64) for j in range(10)];groups=[[],[]]
    for i in range(64):
        for j in range(10):
            a=i*10+j;c=((i+1)%64)*10+j
            groups[(i+1)%16<3].append((a,i*10+(j+1)%10,((i+1)%64)*10+(j+1)%10,c))
    for k,fs in enumerate(groups):b.add(vs,fs,m['tape' if k else 'orange'])
    for j in range(32):
        a=j*TAU/32;c=(j+1)*TAU/32
        def rope(t):
            r=.36-.023*cos(4*t);return loc(r*cos(t),.006,r*sin(t))
        b.tube(rope(a),rope(c),.006,m['rope'],6)
    b.tube(loc(0,0,.26),loc(0,-.062,.304),.011,m['wire'],8)
    b.tube(loc(0,-.062,.304),loc(0,-.267,.304),.011,m['wire'],8)
    b.tube(loc(0,-.267,.304),loc(0,-.267,.235),.011,m['wire'],8)
    return [round(x,3),round(y,3),z]


def bank_ivy(b,m):
    # Patchy trailing vegetation is draped over actual masonry, allowing the
    # off-white running bond to remain visible between colonies.
    rng=Random(971);v=[[],[]];f=[[],[]];count=0
    for idx,path in enumerate((smooth(OUTER,5),smooth(INNER,4))):
        total,point=resample(path);waterward=1 if idx==0 else -1
        for j in range(int(total/.53)):
            t=j*.53+rng.uniform(-.14,.14);x,y=point(t)
            if not (55<x<125 and 235<y<265):continue
            if any(abs(x-cx)<2.23 and y<254 for cx in (80.12,BX)):continue
            if sin(t*.45)+.75*sin(t*.89+2.4)<-.20:continue
            a=point(t-.16);c=point(t+.16);ln=hypot(c[0]-a[0],c[1]-a[1]);ux,uy=(c[0]-a[0])/ln,(c[1]-a[1])/ln
            nx,ny=-uy*waterward,ux*waterward
            def leafpt(u,n,h):return (x+ux*u+nx*n,y+uy*u+ny*n,h)
            for vine in range(3):
                length=rng.uniform(.18,.84);off=rng.uniform(-.22,.22);last=None
                for k in range(7):
                    q=k/6;n=.298+.042*(1-q);u=off+.058*sin(k+vine);z=.19-length*q
                    pp=leafpt(u,n,z)
                    if last:b.tube(last,pp,.0045,m['stem'],5)
                    last=pp
                    for side in (-1,1):
                        size=rng.uniform(.032,.069);shade=rng.randrange(2);vs=v[shade];fs=f[shade];l=len(vs)
                        us=u+size*side
                        pts=[(0,-.58),(-.94,-.25),(-.59,.12),(-.69,.54),(-.21,.38),
                             (0,1.0),(.36,.42),(.73,.53),(.59,.26),(.87,-.27)]
                        vs.append(leafpt(us,n+.015,z))
                        vs.extend(leafpt(us+du*size,n+.006+.007*sin(dv*3),z+dv*size) for du,dv in pts)
                        fs.extend((l,l+1+i,l+1+(i+1)%len(pts)) for i in range(len(pts)));count+=1
    for k in range(2):
        if f[k]:b.add(v[k],f[k],m['ivy' if k==0 else 'ivy2'])
    return count


def build(s):
    import bpy
    from streetlife import Parts
    if not s.get('pond_v2_prepared'):prepare(s)
    if s.get('pond_v2'):return json.loads(s['pond_v2'])
    col=bpy.data.collections.new('06 砚池与环青桥 · 现场复原');s.collection.children.link(col)
    m=palette()
    def deposit(b,name):
        me=b.mesh(name);ob=bpy.data.objects.new(name,me);col.objects.link(ob)
        ob.location=(-150,213,0);ob['arch_no_bevel']=True;return ob
    b=Parts();bridge(b,m)
    ob=deposit(b,'环青桥 · 卵石拱桥与长圆孔栏');ob['pier_stations']=7;ob['long_openings']=12
    b=Parts();tablet(b,m,col);deposit(b,'环青桥 · 莲瓣须弥座与文保碑')
    from mathutils import Vector
    light=bpy.data.lights.new('桥头 · 水面漫反射','AREA')
    light.size=3.2;light.energy=173;light.color=(.96,.991,1.)
    bounce=bpy.data.objects.new(light.name,light);col.objects.link(bounce)
    bounce.location=(99.5-150,213-236.8,3.35)
    bounce.rotation_euler=Vector((-.2,-3.44,-2.21)).to_track_quat('-Z','Y').to_euler()
    bounce.visible_glossy=False;bounce.visible_transmission=False
    b=Parts();courses,rails,slots=pond_edges(b,m);shore=deposit(b,'砚池 · 米色条石驳岸与双如意外栏、长孔内栏')
    shore['inner_slots']=slots;shore['cloud_panels']=rails-slots;shore['actual_cloud_apertures']=2*(rails-slots)
    b=Parts();cells,planted,reeds=float_garden(b,m);deposit(b,'砚池 · 青蓝网格植生浮岛与岸苇')
    b=Parts();ring=lifering(b,m);deposit(b,'砚池 · 岸栏救生圈')
    b=Parts();ivies=bank_ivy(b,m);deposit(b,'砚池 · 石缝垂藤')
    report={'bridge_length_m':10.36,'clear_width_m':3.22,'arch_clear_span_m':6.68,
            'bridge_long_holes':12,'bridge_guard_posts':14,'bank_ashlars':courses,'bank_rail_panels':rails,'bank_inner_slots':slots,
            'bank_cloud_holes':2*(rails-slots),'total_cloud_holes':2*(rails-slots),
            'raft_diameter_m':5.88,'raft_cells':cells,'raft_plant_clumps':planted,'bank_reed_clumps':reeds,
            'wall_ivy_leaves':ivies,'life_ring_center':ring,'stele_lines':list(TEXT),'diagnostic_plan_cameras':DIAGNOSTICS,
            'mesh_triangles_including_inscriptions':sum(len(p.vertices)-2 for ob in col.objects if ob.type=='MESH' for p in ob.data.polygons)}
    s['pond_v2']=json.dumps(report,ensure_ascii=False);return report
