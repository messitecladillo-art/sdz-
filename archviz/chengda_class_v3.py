"""成达楼北翼四层 · 两间高三教室。校园东、南、上，单位米。
4bfb5f / 94704b / ca30d6 / d6b70e / e4e464：倒扣椅教室，翻牌取 013 那一次。
8d1b5e / b826b5 / ba2136 / d515a3 / ae0538：木地板教室及同类储物箱。
两间在北翼的具体顺序及尺寸为推定。仅改北翼四层的中间两间，不改其他楼层。
"""
import json
from math import pi, sin, cos, atan2, ceil

F=11.20
C=95.
BAYS=(115.25,123.)
WIDTH=7.75
VIEWS={
 'chengda_desks':('成达楼 · 高三教室与倒扣椅',(116.10,96.12,12.76),(122.78,95.20,12.88),24),
 'chengda_timber':('成达楼 · 露台望向木地板教室',(123.844,100.27,12.74),(126.35,92.34,12.5),23),
 'chengda_countdown':('成达楼 · 高考倒计时',(120.08,97.91,12.58),(122.87,98.03,12.98),34),
 'chengda_cabinets':('成达楼 · 后黑板与储物箱',(127.94,97.07,12.80),(123.28,95.10,12.59),26),
}

def doors():
    for x in BAYS:
        yield x+.23,x+1.26
        yield x+6.49,x+7.52

def windows():
    for x in BAYS:
        yield x+1.45,x+3.756
        yield x+3.994,x+6.30

def prepare(s):
    """Reposition four south panes, retiring the associated projecting sills and AC units.
    classrooms.apply() later cuts these four true window openings in the original envelope.
    """
    if s.get('sdz_cd_class_pre'):return
    from classrooms import cuboids
    from campus_v2 import _src_parts
    from laixiu import erase
    ob=next(o for o in s.objects if o.type=='MESH' and o.name.startswith('01 教学区') and '内庭与北楼' in o.name)
    panes=[]
    for idx,lo,hi,mat in cuboids(ob):
        if ('@' in mat.name and 115.24<150+lo[0] and 150+hi[0]<130.76
                and abs(213-(hi[1]+lo[1])/2-100.05)<.01
                and abs(lo[2]-12.03)<.01 and hi[0]-lo[0]>3):
            panes.append((lo[0],idx,lo,hi))
    if len(panes)!=4:raise ValueError(('成达楼四楼原南窗不符',len(panes)))
    keep={idx for _,idx,lo,hi in panes}
    remove=[]
    for ids,lo,hi in _src_parts(ob.data):
        if (115.24<lo[0] and hi[0]<130.76 and lo[1]>99.95 and hi[1]<100.62
            and lo[2]>11.17 and hi[2]<14.22 and min(ids) not in keep):
            remove.extend(ids)
    for (_,idx,lo,hi),(a,b) in zip(sorted(panes),windows()):
        for k in range(idx,idx+8):
            v=ob.data.vertices[k].co
            v.x=(a-.018 if v.x<(lo[0]+hi[0])/2 else b+.018)-150.
            v.z=F+(.925-.012 if v.z<(lo[2]+hi[2])/2 else 2.925+.012)
    ob.data.update()
    if remove:erase(ob,remove)
    s['sdz_cd_class_pre']=4

def _split(rect,left,right):
    """Subtract one door through a south-facing rectangular masonry segment."""
    a,b,z,t=rect
    h=F+2.656
    if b<=left or right<=a or t<=F or h<=z:return [rect]
    out=[]
    if z<F:out.append((a,b,z,F))
    if t>h:out.append((a,b,h,t))
    if a<left:out.append((a,left,max(z,F),min(t,h)))
    if b>right:out.append((right,b,max(z,F),min(t,h)))
    return out

def _cut_doors(s):
    """Cut the four thresholds and lintels directly into the existing numbered wall mesh.
    Both the control strips below this floor and the window headers remain on that mesh.
    """
    import bmesh
    from classrooms import cuboids,FACES
    ob=next(o for o in s.objects if o.type=='MESH' and o.get('classroom_block')==5)
    parts=[];remove=[];hits=[0]*4
    for idx,lo,hi,mat in cuboids(ob):
        if abs(213-lo[1]-100)>.002 or abs(213-hi[1]-99.81)>.002:continue
        rect=(150+lo[0],150+hi[0],lo[2],hi[2])
        segments=[rect]
        for j,(l,r) in enumerate(doors()):
            updated=[piece for q in segments for piece in _split(q,l,r)]
            if updated!=segments:hits[j]+=1
            segments=updated
        if segments==[rect]:continue
        remove.extend(range(idx,idx+8))
        slot=ob.data.materials.find(mat.name)
        for a,b,z,t in segments:
            parts.append(([(x-150,y,k) for k in (z,t) for x,y in
                           ((a,lo[1]),(b,lo[1]),(b,hi[1]),(a,hi[1]))],slot))
    if not min(hits):raise RuntimeError(('成达楼门洞未贯通',hits))
    bm=bmesh.new();bm.from_mesh(ob.data);bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm,geom=[bm.verts[i] for i in remove],context='VERTS')
    for pts,slot in parts:
        verts=[bm.verts.new(co) for co in pts]
        for face in FACES:
            f=bm.faces.new([verts[i] for i in face]);f.material_index=slot
    bm.normal_update();bm.to_mesh(ob.data);bm.free();ob.data.update()
    return hits

def _retire(s):
    from campus_v2 import _src_parts
    from laixiu import erase
    # The north and south teaching blocks have identical base object names.
    # Select by actual coordinates, never by the Blender numeric suffix.
    rooms=[o for o in s.objects if o.type=='MESH' and o.name.startswith('教室 · 窗帘与教室构造 内庭与北楼')]
    ob=next(o for o in rooms if any(v.co.y>112 for v in o.data.vertices))
    ids=[]
    for group,lo,hi in _src_parts(ob.data):
        if lo[2]<11.13 or hi[2]>14.616:continue
        x,y,z=[(a+b)*.5 for a,b in zip(lo,hi)]
        if not 115.255<x<130.745:continue
        # Keep the 140 mm transverse partitions. Their ends are extended below.
        if (97.75<y<99.85 and hi[1]-lo[1]<.88 or
            93.9<y<94.6 and 3.65<hi[1]-lo[1]<3.90 and hi[0]-lo[0]<.20):
            ids.extend(group)
    if not ids:raise RuntimeError('未找出旧走道隔墙')
    erase(ob,ids)
    return len(ids)

def _palette():
    from classrooms import material
    import bpy
    m={key:material('成达楼 · '+spec[0],*spec[1:]) for key,spec in {
        'paint':('白灰粉刷','eeeae1'),'tile':('白瓷墙裙','eeeae5',.28),
        'joint':('灰砖缝','aaa199'),'base':('米灰地砖','d6ccba',.39),
        'edge':('金属嵌条','807466',.33,.47),'frame':('古铜色门窗','453b34',.35,.55),
        'bronze':('香槟铝合金','907e67',.36,.55),'silver':('不锈钢','b5b9b4',.25,.77),
        'dark':('深色门芯','443d39'),'ink':('椅脚胶帽','222328'),
        'green':('磨砂黑板','1e3b35',.86),'green2':('推拉黑板','264740',.85),
        'screen':('教学显示屏','22262b',.30),'brass':('铜色滑轨','937949',.37,.57),
        'oak':('蜂蜜色课桌板','cb995c',.49),'side':('实木桌斗','b58246',.54),
        'worn':('米色旧桌板','cdbe96',.61),'wood':('桦木地板','bd915f',.51),
        'wood2':('暖色地板','ba8753',.54),'leg':('浅灰钢脚','d4d6d2',.38,.36),
        'leg2':('浅绿钢脚','92aba2',.44,.36),'seat':('弯木椅面','c6b890',.61),
        'plastic':('储物格白框','e3e6e6',.28),'door':('半透磨砂格门','9da7af',.42),
        'ribs':('格门细筋','bac4c9',.32),'fan':('米白吊扇','d5d2c7',.38,.19),
        'red':('倒计时红','b33236'),'flag':('旗面红','d82b27'),'gold':('星黄','ffdd36'),
        'paper':('练习册内页','f1e8d4'),'slogan':('墨绿墙字','164f3b'),
        'blue':('书封青蓝','658d9a'),'pink':('公告粉纸','d59786'),
        'violet':('花束包装纸','a07286'),'leaf':('花茎','476747'),
        'bottle':('饮水机水桶','829fb6',.26),'linen':('垂褶遮光帘','c4b5a4',.85)
        }.items()}
    m['glass']=next(ma for ma in bpy.data.materials if '@' in ma.name and '486674' in ma.name)
    m['lamp']=next(ma for ma in bpy.data.materials if '三基色荧光管' in ma.name)
    for k in ('oak','side','wood','wood2'):m[k]['sdz_surface']='旧木'
    return m

def _south(b,m):
    for i,(l,r) in enumerate(doors()):
        sign=1 if i%2==0 else -1
        color=m['frame' if i<2 else 'bronze']
        for x in (l+.026,r-.026):b.box(x,99.94,F+1.325,.054,.137,2.65,color)
        for z in (2.225,2.627):b.box((l+r)/2,99.94,F+z,r-l,.135,.058,color)
        b.box((l+r)/2,99.94,F+2.427,r-l-.086,.006,.361,m['glass'])
        # 86 degrees inward, real glass and knob. An unobstructed passage
        # remains between the partly open leaf and the opposite door stop.
        pivot=l+.064 if sign==1 else r-.064
        phi=-pi/2+sign*.07
        def leaf(u,z,w,h,d,ma):
            b.box(pivot+u*cos(phi),99.91+u*sin(phi),F+z,w,d,h,ma,phi)
        leaf(.449,.482,.898,.927,.041,m['dark' if i<2 else 'bronze'])
        for k in range(15):leaf(.058+k*.055,.489,.006,.824,.048,color)
        for v in (.024,.874):leaf(v,1.548,.048,1.282,.045,color)
        for z in (.94,2.159):leaf(.449,z,.898,.056,.047,color)
        leaf(.449,1.548,.815,1.183,.006,m['glass'])
        a=pivot+.809*cos(phi);y=99.91+.809*sin(phi)
        b.tube((a-.089,y,F+.986),(a+.089,y,F+.986),.017,m['silver'])
        for k in (-1,1):b.tube((a+k*.062,y,F+.986),(a+k*.106,y,F+.986),.038,m['silver'],12)
        b.box((l+r)/2,99.941,F-.002,r-l,.31,.011,m['edge'])
    for i,(l,r) in enumerate(windows()):
        w=r-l;color=m['frame' if i<2 else 'bronze']
        for x in (l+.022,(l+r)/2,r-.022):
            b.box(x,100.027,F+1.923,.047,.085,2.025,color)
        for z in (.941,2.387,2.907):
            b.box((l+r)/2,100.026,F+z,w,.086,.054,color)
        b.box((l+r)/2,99.949,F+.914,w+.069,.297,.044,m['tile'])
        b.tube((l-.07,99.65,F+3.028),(r+.07,99.65,F+3.028),.017,m['silver'])
        # Gathered curtain along the mullion, inside of the glazing.
        vs=[]
        for zz,amp in ((.88,1.2),(1.66,.78),(3.023,1.0)):
            for k in range(17):
                x=(l+.008+k*.021*amp if i%2==0 else r-.008-k*.021*amp)
                vs.append((x,99.657+.045*cos(k*pi/2),F+zz+.009*sin(k)))
        b.add(vs,[(k,k+1,k+18,k+17) for k in list(range(16))+list(range(17,33))],m['linen'])
    for left in BAYS:
        for y in (99.802,100.009):
            b.box(left+3.875,y,F+.452,5.23,.015,.904,m['tile'])
            for j in range(1,13):
                b.box(left+1.26+j*5.23/13,y+(.009 if y>100 else -.009),F+.45,.0028,.003,.896,m['joint'])
            for z in (.301,.602):
                b.box(left+3.875,y+(.009 if y>100 else -.009),F+z,5.22,.003,.0025,m['joint'])
    for x in (115.25,123.,130.75):b.box(x,99.09,F+1.679,.14,1.44,3.358,m['paint'])

def _desks(m,tidied):
    from streetlife import Parts
    b=Parts();up=0
    for j,y in enumerate((-3.47,-2.793,-1.425,-.748,.748,1.425,2.793,3.47)):
        for i in range(4):
            x=-1.99+i*1.174
            top=m['oak' if tidied else 'worn']
            b.box(x,y,.755,.475,.657,.032,top)
            for k in (-1,1):
                b.box(x+.013,y+k*.305,.386,.414,.025,.736,m['side'])
                b.box(x+.013,y+k*.305,.014,.428,.029,.028,m['edge'])
            b.box(x+.209,y,.457,.024,.611,.556,m['oak'])
            b.box(x+.006,y,.566,.385,.604,.021,m['side'])
            for v in (-.183,0,.183):
                b.tube((x+.215,y+v,.637),(x+.243,y+v,.61),.007,m['brass'],6)
            if (2*i+j)%3==1:
                for n in range(3+(j%3)):
                    b.box(x-.011,y-.076+n*.004,.587+n*.025,.27,.209,.023,m['paper'],n*.019)
                    b.box(x-.011,y-.076+n*.004,.599+n*.025,.271,.212,.002,m['blue'],n*.019)
            if tidied and (i,j) not in ((0,3),(0,4),(2,1),(3,5),(3,6)):
                # Seat rests on the desktop. Back hangs over the edge, feet point up.
                up+=1;cx=x-.032
                b.box(cx,y,.786,.372,.395,.029,m['seat'])
                for v in (-.15,.15):
                    b.box(cx,y+v,.822,.396,.027,.043,m['leg'])
                    for u in (-.149,.149):
                        b.box(cx+u,y+v,1.02,.031,.031,.388,m['leg'])
                    b.box(cx,y+v,1.224,.402,.039,.041,m['leg'])
                    for u in (-.197,.197):
                        b.box(cx+u,y+v,1.224,.056,.054,.054,m['ink'])
                    b.box(cx-.219,y+v,.69,.026,.027,.308,m['leg'])
                b.box(cx-.234,y,.586,.021,.393,.168,m['seat'])
                for z in (1.01,1.125):b.box(cx+.15,y,z,.026,.317,.026,m['leg'])
            else:
                cx=x-.451-((3*i+j)%4)*.037
                b.box(cx,y,.423,.363,.396,.028,m['seat'])
                b.box(cx-.178,y,.734,.022,.379,.172,m['seat'])
                for side in (-1,1):
                    v=y+side*.158
                    steel=m['leg' if tidied else 'leg2']
                    for a,d in (((-.177,.021),(-.122,.334)),((-.122,.334),(-.193,.776)),
                                ((-.156,.41),(.129,.41)),((.129,.41),(.179,.021)),
                                ((-.169,.037),(.166,.037))):
                        b.tube((cx+a[0],v,a[1]),(cx+d[0],v,d[1]),.014,steel,6)
                    for u in (-.174,.177):b.box(cx+u,v,.016,.055,.034,.032,m['ink'])
                b.tube((cx-.193,y-.158,.776),(cx-.193,y+.158,.776),.015,m['leg2'],8)
                if (i+j)%4==0:
                    b.box(x,y,.783,.286,.188,.023,m['paper'],.092)
                    b.box(x,y,.795,.288,.191,.002,m['blue'],.092)
    return b.mesh('成达楼 · '+('倒扣椅与黄木课桌' if tidied else '木桌与绿漆弯腿椅')),up

def _floor(b,m,left,tiled):
    x=left+WIDTH/2
    b.box(x,C,F-.032,7.607,9.618,.035,m['joint' if tiled else 'edge'])
    if tiled:
        for i in range(13):
            for j in range(16):
                b.box(x+(i-6)*.585,C+(j-7.5)*.601,F-.007,.5825,.5985,.014,m['base'])
        # Shallow tiled teaching platform, bounded by the front doorway.
        b.box(left+6.945,C,F+.073,1.452,5.74,.145,m['joint'])
        for i in range(2):
            for j in range(9):
                b.box(left+6.945+(i-.5)*.725,C+(j-4)*.636,F+.15,.723,.633,.016,m['base'])
        b.box(left+6.216,C,F+.139,.017,5.733,.037,m['edge'])
    else:
        for i in range(48):
            y=C+(i-23.5)*.2003
            start=left+.072;end=left+7.678
            length=.46+(i%3)*.383
            j=0
            while start<end-.004:
                right=min(end,start+length)
                b.box((start+right)/2,y,F-.007,right-start-.002,.1988,.014,
                      m['wood2' if (i+2*j)%5==1 else 'wood'])
                start=right;length=1.29;j+=1
        for x0 in (left+1.373,left+6.21):b.box(x0,C,F+.0018,.024,9.596,.004,m['edge'])
    for xx in (left+.08,left+WIDTH-.08):
        b.box(xx,C,F+.541,.025,9.619,1.082,m['joint'])
        for j in range(24):
            for k in range(3):b.box(xx,C+(j-11.5)*.4008,F+.18+k*.36,.031,.398,.357,m['tile'])
        b.box(xx,C,F+.046,.052,9.611,.092,m['base'])

def _ceiling(b,m,left):
    cx=left+WIDTH/2
    b.box(cx,C,F+3.214,7.62,.307,.29,m['paint'])
    for j in (-1,1):
        x=cx+1.646*j
        for a,r,z,h in [('fan',.080,3.039,.064),('silver',.017,2.70,.361),
                         ('fan',.112,2.63,.091),('edge',.087,2.607,.035)]:
            b.tube((x,C,F+z),(x,C,F+z+h),r,m[a],16)
        for i in range(3):
            a=i*2*pi/3+1.1*j
            b.box(x+.393*cos(a),C+.393*sin(a),F+2.677,.599,.111,.012,m['fan'],a)
            b.box(x+.145*cos(a),C+.145*sin(a),F+2.681,.113,.068,.024,m['silver'],a)
    for y in (C-1.39,C+1.39):
        x=left+7.036
        b.box(x,y,F+3.278,.165,1.294,.085,m['leg'])
        for dx in (-.043,.043):
            b.tube((x+dx,y-.588,F+3.224),(x+dx,y+.588,F+3.224),.018,m['lamp'])

def _sign(col,word,x,y,z,w,h,mat,side=-1):
    from details_v2 import inscription
    from sign_shapes import OUTLINES
    if all(ch in OUTLINES for ch in word):
        ob=inscription(col,word,(x,y,F+z),w,h,mat,normal=(side,0,0),depth=.003)
        ob['成达楼展贴']=True

def _front(b,m,col,left,tiled):
    R=left+WIDTH
    def p(x,y,z):return R-x,C+y,F+z
    def box(x,y,z,w,d,h,k):b.box(*p(x,y,z),w,d,h,m[k])
    box(.129,0,1.779,.097,5.265,1.472,'brass')
    box(.188,0,1.773,.037,5.145,1.368,'ink')
    if tiled:
        box(.211,0,1.773,.016,2.286,1.269,'screen')
        box(.226,0,1.125,.018,2.369,.033,'ink')
        for k in (-1,1):
            box(.243,k*1.882,1.777,.044,1.436,1.379,'brass')
            box(.273,k*1.882,1.777,.016,1.389,1.337,'green')
    else:
        for j in range(4):
            y=(j-1.5)*1.288;x=.232+(.033 if j in (0,3) else 0)
            box(x,y,1.776,.033,1.291,1.364,'brass')
            box(x+.02,y,1.776,.014,1.242,1.321,'green2' if j%2 else 'green')
    box(.239,0,1.043,.221,5.336,.031,'bronze')
    box(.341,0,1.064,.018,5.328,.027,'brass')
    for i in range(4):b.tube(p(.289,-1.465+i*.12,1.068),p(.289,-1.386+i*.12,1.068),.007,m['paper'])
    box(.287,1.62,1.085,.087,.161,.046,'edge')
    for side in (-1,1):
        box(.158,side*2.806,2.419,.172,.26,.147,'ink')
        for dy in (-.051,.051):
            b.tube(p(.24,side*2.806+dy,2.421),p(.251,side*2.806+dy,2.421),.047,m['dark'],12)
        b.tube(p(.12,side*2.83,2.557),p(.12,side*3.691,2.557),.009,m['ink'])
    box(.16,3.189,2.531,.174,.189,.318,'ink')
    # Square classroom clock set to the same hour as the scene.
    y=-1.162 if tiled else -.906
    box(.121,y,2.862,.082,.427,.427,'dark')
    box(.168,y,2.862,.018,.381,.381,'paper')
    for i in range(12):
        a=i*pi/6
        b.tube(p(.18,y+.135*sin(a),2.862+.135*cos(a)),p(.18,y+.169*sin(a),2.862+.169*cos(a)),.005,m['ink'])
    for hr,rl in ((8,.142),(4+2/3,.098)):
        a=hr*pi/6
        b.tube(p(.19,y,2.862),p(.19,y+rl*sin(a),2.862+rl*cos(a)),.008,m['ink'])
    zflag=2.891 if tiled else 2.943
    box(.087,0,zflag,.019,.72,.48,'flag')
    for X,Y,r in ((5,5,3),(10,2,1),(12,4,1),(12,7,1),(10,9,1)):
        alpha=-pi/2 if r==3 else atan2(5-Y,5-X)
        vs=[]
        for j in range(10):
            a=alpha+j*pi/5;rad=r*(.382 if j%2 else 1)
            vs.append(p(.098,(X-15+rad*cos(a))*.024,zflag-(Y-10+rad*sin(a))*.024))
        b.add(vs,[tuple(range(10))],m['gold'])
    if tiled:
        # The two references show 038 and 013 on different days. Use the latter.
        box(.114,3.665,1.854,.029,.752,.917,'red')
        _sign(col,'高考倒计时',R-.135,C+3.665,2.179,.634,.116,m['paper'])
        _sign(col,'2024',R-.135,C+3.665,2.047,.211,.068,m['paper'])
        for j,num in enumerate('013'):
            y=3.665+(j-1)*.221
            box(.134,y,1.819,.013,.205,.317,'paper')
            box(.145,y,1.819,.006,.205,.006,'joint')
            _sign(col,num,R-.154,C+y,1.826,.109 if num=='1' else .152,.231,m['ink'])
        _sign(col,'天',R-.135,C+3.907,1.546,.087,.087,m['paper'])
        box(.128,2.939,2.031,.023,.56,.476,'paper')
        for i in range(9):
            for j in (-1,1):box(.144,2.939+.129*j,1.867+.035*i,.004,.212,.007,'edge')
        # Drinking-water station below the red countdown sheet.
        box(.335,3.429,.477,.424,.393,.954,'plastic')
        box(.548,3.429,.726,.012,.306,.223,'joint')
        for dy in (-.076,.076):box(.569,3.429+dy,.789,.05,.044,.056,'red' if dy>0 else 'blue')
        b.tube(p(.34,3.429,.942),p(.34,3.429,1.054),.075,m['bottle'],16)
        b.tube(p(.34,3.429,1.048),p(.34,3.429,1.457),.156,m['bottle'],20)
        for zz in (1.101,1.378):b.tube(p(.34,3.429,zz),p(.34,3.429,zz+.027),.165,m['ribs'],20)
    else:
        for i,word in enumerate(('今朝比勤奋','明日论英雄')):
            _sign(col,word,R-.095,C+.641+i*1.255,2.629,1.182,.173,m['ink'])
        box(.095,3.27,2.031,.018,1.104,1.126,'paper')
        # d515a3: reproduce the rounded values printed on the classroom poster.
        for j,(base,result) in enumerate((('1.01','37.8'),('0.99','0.03'),
                                         ('1.02','1377.4'),('0.98','0.0006'))):
            z=2.351-.177*j-(.087 if j>=2 else 0.)
            tone='ink' if j%2 else 'red'
            if j==2:box(.11,3.269,2.04,.009,.992,.011,'red')
            for digits,y in ((base,2.827),(result,3.342)):
                for part in digits.split('.'):
                    w=.063*len(part)
                    _sign(col,part,R-.118,C+y+w/2,z,w,.087,m[tone])
                    y+=w+.02
                box(.117,y-.047-.063*len(digits.split('.')[1]),z-.036,
                    .011,.014,.014,tone)
            _sign(col,'365',R-.118,C+3.081,z+.042,.079,.032,m[tone])
            for dz in (-.013,.013):box(.116,3.223,z+dz,.012,.095,.008,tone)
    # Teaching desk and low front storage.
    h=.159 if tiled else 0.
    box(.879,0,.493+h,.627,1.673,.948,'side')
    box(.879,0,.992+h,.713,1.74,.06,'oak')
    box(1.183,0,.846+h,.084,1.741,.57,'worn')
    for j in range(3):box(1.236,0,.223+h+.042*j,.013,1.483,.016,'edge')

def _rear(b,m,col,left,tiled):
    # Green noticeboard (clean-up group) / high blackboard with clear storage bins.
    def box(x,y,z,w,d,h,k):b.box(left+x,C-y,F+z,w,d,h,m[k])
    box(.109,0,1.831,.056,5.656,1.427,'brass')
    box(.149,0,1.831,.029,5.587,1.369,'green' if tiled else 'screen')
    for j,word in enumerate(('勤学','善思','进取')):
        _sign(col,word,left+.091,C+1.714-j*1.714,2.925,1.116,.414,m['slogan'],1)
    if tiled:
        # A pinned class display with a calendar, paper slips and drawings.
        for j in range(9):
            y=(j-4)*.59
            for i in range(2):
                z=1.568+.523*i+sin(i+j)*.048
                box(.171,y,z,.012,.479,.386,('paper','blue','pink')[(j+i)%3])
                box(.181,y,z+.119,.007,.333,.024,'red' if i else 'green')
                for k in range(4):
                    box(.18,y,z+.047-k*.049,.004,.364-(k%2)*.067,.007,'edge')
                b.tube((left+.178,C-y,F+z+.161),(left+.198,C-y,F+z+.161),.015,m['gold'])
        for j in range(6):
            box(.173,-1.75+j*.428,2.396,.017,.35,.132,'paper')
        for v in (-3.607,-3.026):
            box(.107,v,1.856,.039,.517,1.033,'bronze')
            box(.134,v,1.856,.022,.477,.992,'paper')
            box(.152,v,2.191,.007,.432,.093,'red')
            for i in range(9):box(.149,v,1.498+i*.062,.006,.407-.021*(i%3),.009,'joint')
    else:
        # ae0538: transparent fluted fronts, vertical lock tabs, books inside.
        for j in range(8):
            y=(j-3.5)*.653
            for k in range(4):
                z=.174+k*.346
                box(.355,y,z,.474,.641,.339,'plastic')
                box(.597,y,z,.017,.582,.282,'door')
                for i in range(4):
                    box(.610,y+.075,z-.09+i*.046,.012,.337+.024*(i%3),.034,
                        ('ink','edge','blue','paper')[(j+k+i)%4])
                for q in range(17):
                    box(.622,y+(q-8)*.032,z,.009,.005,.258,'ribs')
                for yy in (-.263,.263):
                    box(.628,y+yy,z+.086,.018,.039,.049,'plastic')
                box(.636,y-.127,z+.062,.011,.091,.041,'paper')
        for i in range(3):
            b.box(left+.732,C+2.357+i*.114,F+.003,.289,.198,.003,m['paper'],.27*i)
    # Standing AC against the north wall and a vent grille.
    box(.444,4.137,.932,.577,.527,1.863,'plastic')
    box(.745,4.137,1.53,.029,.48,.467,'ribs')
    for k in range(10):box(.767,4.137,1.34+k*.041,.021,.459,.018,'leg')

def _still_life(b,m):
    # ca30d6: a wrapped bunch of flowers on the front demonstration table.
    x,y=122.163,96.815
    b.box(x,y,F+.547,.534,.656,.779,m['side'])
    b.box(x,y,F+.953,.559,.694,.042,m['oak'])
    vs=[];n=16
    for k,(z,r) in enumerate(((.974,.089),(1.132,.064),(1.409,.243))):
        for i in range(n):
            a=i*pi*2/n
            vs.append((x+r*cos(a),y+r*sin(a),F+z+.037*sin(i*2.8)*int(k==2)))
    fs=[(i+k*n,(i+1)%n+k*n,(i+1)%n+(k+1)*n,i+(k+1)*n) for k in range(2) for i in range(n)]
    b.add(vs,fs,m['violet'])
    for j in range(11):
        a=j*2.4;r=.049+.014*(j%7)
        xp,yp,zp=x+r*cos(a),y+r*sin(a),F+1.441+.026*(j%4)
        b.tube((x,y,F+1.086),(xp,yp,zp),.004,m['leaf'],6)
        for i in range(5):
            q=i*pi*.4
            b.tube((xp,yp,zp),(xp+.036*cos(q),yp+.036*sin(q),zp+.019),.018,
                   m['paper' if j%3 else 'pink'],6)
    # b826b5: steel kettle, spare chair, revision notes and low stool at the entrance.
    x,y=123.546,97.89
    for cx,cy in ((x,y),(x,98.691),(123.995,93.647)):
        b.box(cx,cy,F+.44,.39,.382,.03,m['seat'])
        for dy in (-.156,.156):
            for dx in (-.151,.151):
                b.tube((cx+dx,cy+dy,F+.012),(cx+dx*.85,cy+dy,F+.433),.014,m['leg2'])
            if cy>97:b.tube((cx-.144,cy+dy,F+.43),(cx-.174,cy+dy,F+.771),.014,m['leg2'])
        if cy>97:b.box(cx-.169,cy,F+.734,.026,.369,.16,m['seat'])
    for lo,t,r,k in ((.456,.492,.133,'ink'),(.492,.791,.125,'silver'),(.791,.812,.113,'ink')):
        b.tube((x,y,F+lo),(x,y,F+t),r,m[k],24)
    b.tube((x,y+.155,F+.565),(x,y+.155,F+.761),.021,m['ink'])
    for z in (.565,.761):b.tube((x,y+.099,F+z),(x,y+.156,F+z),.016,m['ink'])
    for i in range(5):
        b.box(123.743,98.353,F+.021+i*.04,.277,.202,.036,m['paper'],i*.027)
        b.box(123.743,98.353,F+.039+i*.04,.279,.204,.003,m['blue'],i*.027)

def build(s):
    if 'sdz_chengda_class_v3' in s:return json.loads(s['sdz_chengda_class_v3'])
    if s.get('sdz_cd_class_pre')!=4:raise RuntimeError('成达楼四层需要先处理南窗')
    import bpy
    from streetlife import Parts
    from classrooms import object_for
    hits=_cut_doors(s)
    removed=_retire(s)
    col=bpy.data.collections.new('成达楼 · 四层南露台高三教室');s.collection.children.link(col)
    def add(b,name,source):
        ob=object_for(col,b.mesh(name),'成达四层 · '+name)
        ob.location=(-150,213,0)
        ob['成达实拍']=source
        ob['定位说明']='同楼教室实拍，具体开间及朝向推定'
    m=_palette()
    win=Parts();_south(win,m)
    add(win,'南露台四樘内开玻璃门与高窗','8d1b5e / b826b5 / 73ea91 / bb45e7')
    total=0;inverted=0
    for i,left in enumerate(BAYS):
        tiled=i==0;x=left+WIDTH/2
        old=next(o for o in s.objects if o.name.startswith('教室 · 排列课桌椅')
                 and abs(o.location.x+150-x)<.01 and abs(213-o.location.y-94.28)<.02
                 and abs(o.location.z-11.148)<.005)
        count=sum(abs(v.co.z-.771)<.0001 for v in old.data.vertices)//4
        if count!=32:raise RuntimeError(('成达教室原桌数异常',i,count))
        mesh,up=_desks(m,tiled)
        old.data=mesh;old.location.y=213-C;old.location.z=F
        old['倒扣椅数']=up;old['座位数']=count
        total+=count;inverted+=up
        for lamp in s.objects:
            if (lamp.type=='LIGHT' and lamp.name.startswith('教室 ·') and
                abs(lamp.location.x+150-x)<.01 and abs(213-lamp.location.y-94.28)<.02 and
                abs(lamp.location.z-14.368)<.01):
                lamp.location.y=213-C
        room=Parts()
        _floor(room,m,left,tiled);_ceiling(room,m,left)
        _front(room,m,col,left,tiled);_rear(room,m,col,left,tiled)
        if tiled:add(room,'翻牌倒计时、教学屏与班级园地','4bfb5f / 94704b / ca30d6 / e4e464 / d6b70e')
        else:add(room,'木地板、四联黑板与储物箱','8d1b5e / b826b5 / ba2136 / d515a3 / ae0538')
    props=Parts();_still_life(props,m)
    add(props,'花束、钢壶与备用椅','ca30d6 / b826b5')
    info=dict(floor=4,rooms=2,seats=total,inverted_chairs=inverted,doors=4,
              glazing=4,removed_vertices=removed,cut_pieces=hits,locker_bins=32,
              ceiling_fans=4,countdown='013',other_reference='038')
    s['sdz_chengda_class_v3']=json.dumps(info)
    return info
