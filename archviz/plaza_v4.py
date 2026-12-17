"""孔子广场原址。P028、P247、P263、P208、P258、P303、P375。
保留原孔子像、景框主体、牌坊和苏铁。墙宽、碑石轮廓及铺装分格参照照片推定。
"""
from math import sin,cos,pi,sqrt,hypot
from random import Random
import json,bpy
from mathutils import Vector
from streetlife import Parts,mat
from south_west import xyz,box,A,S,C,ring_sector
from pond_v2 import stone
from details_v2 import inscription
from chengda_rooms_v4 import _obj
V4_TEXT='孔子学而时习之不亦说乎有朋自远方来乐人知愠君吾日三省身为谋忠与朋友交信传论语，？。《》·'
U=(64.6-93.6)*C+(332.68-337)*S
V=(332.68-337)*C-(64.6-93.6)*S
F=-37.55
VIEWS={
 'plaza_kong':('孔子广场 · 石像、题字与围链',xyz(U+6.69,V,1.643),xyz(U,V,2.02),29),
 'plaza_frame':('孔子广场 · 论语景墙与框景石',xyz(U-1.816,-.038,1.624),xyz(F,0,1.584),12.55),
 'plaza_grid':('孔子广场 · 黑石分格与树池',xyz(4.01,4.04,1.77),xyz(13.68,10.06,1.396),23)}
def prepare(s):pass

def _palette():
    m={}
    for k,c,a,r in [('磨光黑石',(.019,.021,.025),.118,.158),('黑铁',(.018,.021,.019),.48,.344),
      ('铜字',(.863,.626,.259),.52,.297),('树皮',(.128,.061,.037),0,.69),
      ('蓝布',(.022,.078,.115),0,.462),('浅蓝',(.076,.151,.191),0,.61),
      ('泥土',(.085,.056,.033),0,.92),('叶片',(.089,.191,.025),0,.566),
      ('常绿',(.022,.069,.013),0,.688),('嫩芽',(.216,.291,.043),0,.573),
      ('灯面',(.47,.464,.362),.17,.264),('缝',(.075,.077,.067),.04,.541),
      ('黛青铺石',(.116,.129,.128),.066,.23)]:
        m[k]=mat('孔子广场 · '+k,c,a,r)
    for k,c,r in [('赭石',(.192,.062,.045),.312),('灰麻',(.481,.475,.437),.566),
                  ('浅铺',(.435,.395,.341),.217),('湖石',(.246,.209,.174),.714),('青灰',(.363,.36,.335),.35)]:
        m[k]=stone('孔子广场 · '+k,[tuple(f*v for v in c) for f in (.52,1.,1.41)],r)
    return m

def _chain(b,a,c,m):
    # Alternating planes are the actual links, not lines painted on a sagging rope.
    a=Vector(a);c=Vector(c);v=c-a;d=v.length;axis=v.normalized()
    lateral=Vector((-axis.y,axis.x,0));up=Vector((0,0,1))
    count=round(d/.056);drop=d*.121
    def center(t):return a+v*t-up*(4*t*(1-t)*drop)
    for i in range(count):
        t=(i+.5)/count;pt=center(t);tangent=(center(t+.01)-center(t-.01)).normalized()
        normal=tangent.cross(lateral).normalized()
        short=normal if i%2 else lateral;other=tangent.cross(short)
        vs=[];fs=[]
        for j in range(12):
            angle=2*pi*j/12
            radial=(tangent*(.38*cos(angle))+short*sin(angle)).normalized()
            p=pt+tangent*(.0365*cos(angle))+short*(.0148*sin(angle))
            for k in range(5):
                vs.append(tuple(p+.0048*(other*cos(2*pi*k/5)+radial*sin(2*pi*k/5))))
                a0=j*5+k;c0=((j+1)%12)*5+k
                fs.append((a0,c0,c0-k+(k+1)%5,a0-k+(k+1)%5))
        b.add(vs,fs,m['黑铁'])
    return count

def _base(col,b,m):
    # Baseline stone top is 1.355. The new black skin ends 92 mm below the foot slab.
    box(b,U,V,.707,1.642,1.875,1.112,m['磨光黑石'])
    box(b,U,V,1.249,1.655,1.881,.033,m['磨光黑石'])
    box(b,U+.825,V,.584,.009,1.873,.004,m['缝'])
    for i,ch in enumerate('孔子'):
        inscription(col,ch,xyz(U+.831,V+(.5-i)*.568,.919),.259,.297,m['铜字'],normal=(C,S,0),depth=.013)
    corners=[]
    for k,l in ((1,1),(-1,1),(-1,-1),(1,-1)):
        u=U+1.231*k;v=V+1.395*l
        for z,h,w,key in ((.454,.615,.153,'灰麻'),(.764,.054,.177,'青灰'),(.872,.166,.155,'灰麻')):
            box(b,u,v,z,w,w,h,m[key])
        corners.append(xyz(u,v,.667))
    return sum(_chain(b,a,c,m) for a,c in zip(corners,corners[1:]+corners[:1]))

def _lettering(col,b,m):
    # Lines and line breaks transcribed from the two halves of P028.
    rows=(('学而时习之，不亦说乎？','有朋自远方来，不亦乐乎？','人不知而不愠，不亦君子乎？','《论语·学而》'),
          ('吾日三省吾身。','为人谋而不忠乎？','与朋友交而不信乎？','传不习乎？','《论语·学而》'))
    for side,lines in zip((1,-1),rows):
        v=side*6.584
        box(b,F,v,1.843,.375,4.748,3.455,m['灰麻'])
        box(b,F,v,3.583,.421,4.781,.072,m['黑铁'])
        for j in range(5):box(b,F+.189,v,.713+j*.605,.005,4.736,.006,m['缝'])
        for j in range(1,4):box(b,F+.189,v+(j-2)*1.188,1.846,.005,.005,3.416,m['缝'])
        for j,line in enumerate(lines):
            foot=j==len(lines)-1
            width=2.152 if foot else .277*len(line)
            h=2.483-j*.336+(.057 if side<0 else -.092)
            off=1.787-width*.5 if not foot else -.727
            if foot:box(b,F+.209,v+.787,h,.024,.543,.024,m['黑铁'])
            inscription(col,line,xyz(F+.208,v+off,h),width,.213,m['黑铁'],normal=(C,S,0),depth=.026)
        # Thin ashlar skins follow the original rust-red frame. The central opening remains clear.
        for j in range(5):
            box(b,F+.361,side*3.751,.596+.594*j,.041,.925,.588,m['赭石'])
        box(b,F+.363,side*3.273,1.771,.053,.053,3.117,m['黑铁'])
        box(b,F+.363,side*4.227,2.054,.055,.052,3.832,m['黑铁'])
        box(b,F+.672,side*6.597,.351,.955,4.826,.431,m['磨光黑石'])
        box(b,F+.762,side*6.488,.571,1.015,4.594,.057,m['磨光黑石'])
        box(b,F+1.248,side*3.709,.237,1.567,1.248,.208,m['磨光黑石'])
        box(b,F+1.245,side*3.709,.346,1.318,1.091,.028,m['泥土'])
        box(b,F+1.061,side*4.678,.708,.336,.414,.223,m['黑铁'])
        box(b,F+.888,side*4.678,.745,.023,.343,.127,m['灯面'])
    for j in range(10):
        v=(j-4.5)*.841;h=.14*(1-(v/4.21)**2)
        box(b,F+.361,v,3.616+h,.041,.836,.715,m['赭石'])
        box(b,F+.37,v,3.983+h,.064,.846,.047,m['黑铁'])
        box(b,F+.37,v,3.259+h,.064,.846,.051,m['黑铁'])

def _rock(b,m):
    rng=Random(247)
    # Weathered limestone with a steep peak, lower spur and inset pockets for small plants.
    for u,v,w,d,H,lean in [(-41.56,-.364,.865,.955,3.106,-.316),(-41.24,.716,.726,.628,1.684,.067),
                           (-40.87,.312,.467,.697,1.73,-.13),(-41.438,-.889,.76,.532,1.942,.026)]:
        vs=[];fs=[];n=18
        for i,(k,rad) in enumerate(((0,.958),(.18,1.042),(.426,.958),(.595,1.015),(.723,.87),(.892,.612),(1,.291))):
            for j in range(n):
                t=2*pi*j/n;r=rad*rng.uniform(.864,1.131)
                vs.append(xyz(u+r*w*cos(t)-.248*k,v+lean*k+d*r*sin(t),.138+H*(k+rng.uniform(-.058,.05))))
                if i:
                    a=(i-1)*n+j;c=(i-1)*n+(j+1)%n
                    fs.extend(((a,c,c+n),(a,c+n,a+n)))
        fs.extend([tuple(range(n-1,-1,-1)),tuple(range(6*n,7*n))])
        b.add(vs,fs,m['湖石'])
def _foliage(col,m):
    rng=Random(1903);leaf=Parts()
    for j in range(174):
        a=j*2.39996;q=rng.uniform(-.876,1);r=.483*sqrt(1-q*q)*rng.uniform(.87,1.136)
        x,y,z=r*cos(a),r*sin(a),q*.493+.508
        if j%6==0:leaf.tube((0,0,.01),(x,y,z),.013,m['树皮'],5)
        for i in range(4):
            t=a+1.53*i
            X=x+.096*cos(t);Y=y+.096*sin(t);h=z+rng.uniform(-.046,.097)
            leaf.add([(x,y,z),(x+.044*cos(t)-.032*sin(t),y+.044*sin(t)+.032*cos(t),z+.048),
                      (X,Y,h),(x+.044*cos(t)+.032*sin(t),y+.044*sin(t)-.032*cos(t),z+.028)],
                     [(0,1,2),(0,2,3)],m[rng.choice(['常绿','叶片','常绿','嫩芽'])])
    leaf.tube((0,0,.18),(0,0,.817),.311,m['常绿'],9)
    me=leaf.mesh('孔子广场 · 修剪灌木')
    def one(u,v,z,r):
        ob=_obj(col,me,'论语景墙 · 小叶灌木',xyz(u,v,z))
        ob.rotation_euler.z=rng.uniform(-pi,pi);ob.scale=(r,r,r*rng.uniform(.755,1.008))
    for side in (-1,1):
        one(F+1.221,side*3.692,.334,1.11)
        for j in range(10):one(F+.752,side*(4.621+j*.435),.587,.759)
        for j in range(9):one(F+1.934+.595*j,side*(5.115+.255*sin(j)),.09,.885)
    for u,v,h,r in [(-40.765,.097,1.411,.683),(-40.701,-.277,1.243,.493),(-41.21,-1.347,.129,.539)]:one(u,v,h,r)
def _pavement(b,m):
    # Local axis u points toward the paifang. Preserve the inlaid bronze disks on its east side.
    lo=-44.085;hi=-.716
    box(b,(lo+hi)/2,0,.146,hi-lo,5.527,.013,m['浅铺'])
    for j in range(59):
        u=lo+.60*(j+1)
        box(b,u,0,.153,.004,5.516,.0014,m['缝'])
    for j in range(-4,5):box(b,(lo+hi)/2,.6*j,.1533,hi-lo,.004,.0014,m['缝'])
    for sign in (-1,1):
        for a,c,w in ((lo,U-2.124,1.97),(U+2.121,-8.65,2.683)):
            box(b,(a+c)/2,w*sign,.155,c-a,.135,.004,m['磨光黑石'])
            box(b,(a+c)/2,(w+.107)*sign,.181,c-a,.083,.094,m['青灰'])
    box(b,(U-1.105)/2+.687,0,.155,-U-2.461,.179,.004,m['磨光黑石'])
    for u in (-24.38,-20.479,-16.55,-12.674,-8.75,-4.972,-1.47):
        box(b,u,0,.1557,.096,5.53,.004,m['磨光黑石'])
    # Original 29.15 x 31.4 m square and 4.5 m stone bays in land.grid.
    center=(107.21-93.6)*C+(339.62-337)*S
    lat=(339.62-337)*C-(107.21-93.6)*S
    a=center-14.575;c=lat-15.70
    box(b,center,lat,.1416,29.149,31.399,.0025,m['浅铺'])
    for i in range(1,39):box(b,a+.75*i,lat,.143,.004,31.39,.001,m['缝'])
    for i in range(1,42):box(b,center,c+.75*i,.1433,29.145,.004,.001,m['缝'])
    for i in range(1,7):
        box(b,a+4.5*i,lat,.145,.188,31.395,.003,m['磨光黑石'])
        box(b,center,c+4.5*i,.1457,29.144,.192,.003,m['磨光黑石'])
    for side in (-1,1):
        box(b,13.383,side*2.176,.147,23.99,.14,.003,m['磨光黑石'])
        box(b,14.21,side*7.368,.148,16.566,.121,.002,m['磨光黑石'])
        # Match the original pair of 16.7 m rotated flanking panels without paving over the bronze disks.
        x=109.;y=339.4+4.71*side
        b.box(x,y,.172,16.693,4.844,.003,m['黛青铺石'],A)
        for i in range(1,8):
            v=(i-4)*.605
            b.box(x-S*v,y+C*v,.174,16.688,.005,.001,m['缝'],A)
        for j in range(8):
            v=(j-3.5)*.605
            for i in range(17):
                u=(i-8)*.973+(.324 if j%2 else -.162)
                b.box(x+C*u-S*v,y+S*u+C*v,.174,.005,.601,.001,m['缝'],A)

def _pits(b,m):
    for x,y in ((95,323.9),(104,325.1),(114,327.2),(98,348.4),(107,350),(114,351.1)):
        ring_sector(b,x,y,1.302,1.451,0,2*pi,.433,.074,m['磨光黑石'],44)
        for j in range(4):
            a=j*pi/2+.33
            def pt(r,h):return (x+cos(a)*r,y+sin(a)*r,h)
            b.tube(pt(1.824,.143),pt(.118,3.127),.045,m['树皮'],9)
            b.tube(pt(1.824,.145),pt(1.733,.304),.054,m['黑铁'],8)
        for j in range(19):
            z=.41+.121*j
            b.tube((x,y,z),(x,y,z+.116),.182-.0019*j,m['蓝布' if j%3 else '浅蓝'],14)
        for h in (.547,2.519,2.818,3.032):b.tube((x,y,h),(x,y,h+.06),.205,m['黑铁'],14)

def build(s):
    if 'sdz_plaza_v4' in s:return json.loads(s['sdz_plaza_v4'])
    col=bpy.data.collections.new('南苑 · 孔子像和论语景墙');s.collection.children.link(col)
    col['参考']='P263 金字墨黑座和围链，P028 两面题字及赭色景框，P247 框景石，P208/258/303/375 铺石、树池及支撑。'
    col['推定']='基座及石像沿用原轴线。墙面题字按照片排版，字形替代。尺寸、石形、叶形及地砖分缝为估计。'
    m=_palette();b=Parts()
    n=_base(col,b,m);_lettering(col,b,m);_rock(b,m);_foliage(col,m)
    _obj(col,b,'孔子 · 题名石座、围链、景框及两侧论语墙')
    b=Parts();_pavement(b,m);_pits(b,m)
    _obj(col,b,'南苑 · 广场铺装和树池撑杆')
    info=dict(chain_links=n,inscription_walls=2,trees_braced=6,rock_groups=1)
    s['sdz_plaza_v4']=json.dumps(info)
    return info
