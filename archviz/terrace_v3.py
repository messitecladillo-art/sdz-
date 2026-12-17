"""成达楼四层露台及五层中廊。

0dca276、eb1c1 从银色网架方向看体育馆，bb4271 从另一端俯视食堂。
f25aa8、7d9384 对应西侧划线草坪，98d37 是抬高收边的东侧草坪。
地面标高与相邻楼层对齐。柱距、方台暗面、草皮接缝和栏板厚度按照片估计。
坐标为东、南、上（米）。两翼主体及窗墙由调用方保留。
"""
import json
from math import sin,cos,pi,hypot
from random import Random

X0,X1=106.95,139.15
Y0,Y1=100.04,115.63
N,S=102.26,113.41
W,E=121.36,124.64
FLOOR,TURF,UPPER,ROOF=11.20,11.10,14.90,18.60
CENTRE=123.
POSTS=(105.96,109.71)
COURTS=((107.24,W),(E,138.86))
GLYPHS='立志向勇拼搏笃行超越自我静下来师生同心夺胜利天道酬勤扬帆正当时十年磨砺焚膏继晷不负凌云志有梦的地方再苦也是天堂信心来自于实力实力来自于勤奋'
VIEWS={
    'court':('成达楼 · 西草坪与励志横幅',(111.11,101.76,12.85),(115.32,112.86,13.94),19.0),
    'truss':('成达楼 · 东草坪与银色护网',(124.98,102.04,12.85),(135.23,108.99,12.84),19.5),
}
ROUTE=((110.85,101.72,11.20),(114.65,101.72,11.20),(114.95,113.37,14.08))


def prepare(s):
    # Removal of the speculative ground courtyard and three old bridge
    # shells belongs to the caller. Nothing on the existing wings is cut here.
    s['sdz_terrace_v3_prepared']=True


def _cladding(name,colour,w,h,edge=.0025):
    """World-scale running vertical tiles, with a return over the wall cap."""
    from streetlife import mat
    from look import Graph
    t=mat(name,colour,0,.47)
    nt=t.node_tree;q=Graph(nt);bs=nt.nodes.get('Principled BSDF')
    pos=q.node('NewGeometry','面砖世界坐标',-2400,90)
    point=pos.outputs['Position']
    uv=q.node('SeparateXYZ','方向',-2180,140);q.put(uv,0,point)
    normal=q.node('SeparateXYZ','表面方向',-2180,-178);q.put(normal,0,pos.outputs['True Normal'])
    nx=q.math('ABSOLUTE',normal.outputs[0],0.,-1970)
    nz=q.math('ABSOLUTE',normal.outputs[2],0.,-1970)
    def select(k,a,b,x):
        return q.add(q.mul(k,a,x-160),q.mul(q.math('SUBTRACT',1.,k,x-350),b,x-160),x)
    v=q.node('CombineXYZ','直贴釉面砖',-1350,290)
    q.put(v,0,select(nx,uv.outputs[1],uv.outputs[0],-1560))
    q.put(v,1,select(nz,uv.outputs[1],uv.outputs[2],-1560))
    brick=q.node('TexBrick','立砖与勾缝',-1090,190);brick.offset=0.
    for k,val in [('Scale',1.),('Vector',v.outputs[0]),('Brick Width',w),('Row Height',h),
                  ('Mortar Size',edge),('Mortar Smooth',.46)]:q.put(brick,k,val)
    wash=q.noise(q.stretch(point,(3.6,3.6,.35),-1520),1.45,5,.59,-1110,'雨痕')
    fleck=q.noise(point,61.,3,.61,-1090,'釉面微粒')
    tint=q.mix(1.,(*colour,1),q.remap(wash,.21,.71,.75,1.05,-832),-625,'MULTIPLY')
    final=q.mix(q.mul(brick.outputs['Fac'],.78,-680),tint,(.207,.181,.15,1),-373)
    q.put(bs,'Base Color',final)
    q.put(bs,'Roughness',q.remap(fleck,.2,.8,.32,.56,-627))
    q.put(bs,'Normal',q.bump(q.math('SUBTRACT',q.mul(fleck,.12,-643),brick.outputs['Fac'],-448),.30,.0047,x=-252))
    return t


def _synthetic(name,rgb):
    from streetlife import mat
    from look import Graph
    t=mat(name,rgb,0,.835)
    nt=t.node_tree;bs=nt.nodes.get('Principled BSDF');q=Graph(nt)
    pos=q.node('NewGeometry','草丝方向',-1550,340).outputs['Position']
    fine=q.noise(q.stretch(pos,(.84,1.95,1.),-1340),193.,3,.56,-1050,'短人造草丝')
    broad=q.noise(pos,.96,5,.57,-1050,'倒伏和磨损')
    shade=q.mul(q.remap(fine,.17,.83,.54,1.48,-720),q.remap(broad,.28,.75,.77,1.09,-730),-514)
    q.put(bs,'Base Color',q.mix(1.,(*rgb,1.),shade,-294,'MULTIPLY'))
    q.put(bs,'Normal',q.bump(fine,.53,.0067,x=-254));q.put(bs,'Sheen Weight',.149)
    return t


def _materials():
    from streetlife import mat
    from details_v2 import terrazzo
    m={}
    def add(key,name,rgb,met=0.,rough=.5):
        m[key]=mat('成达露台 · '+name,rgb,met,rough)
    m['chip']=terrazzo('成达楼 · 乳白预制方台')
    m['clay']=_cladding('成达露台 · 米黄竖条砖',(.664,.53,.395),.055,.214,.0022)
    m['wall']=_cladding('成达露台 · 白釉内墙砖',(.68,.663,.621),.269,.279,.00178)
    add('grout','填缝灰',(.23,.21,.183))
    add('rim','磨损收边',(.43,.40,.352))
    add('tile','米白防滑地砖',(.702,.66,.583),0,.386)
    add('tile2','走廊地砖浅色',(.732,.691,.616),0,.38)
    add('tile3','走廊地砖旧色',(.635,.603,.536),0,.445)
    add('paint','粉刷天棚',(.746,.731,.691))
    add('black','暗面及排风口',(.022,.026,.026),0,.73)
    add('iron','黑钢框',(.035,.045,.045),.52,.37)
    add('al','银灰色网架',(.459,.494,.493),.63,.32)
    add('wire','网架细丝',(.277,.297,.287),.52,.52)
    add('glass','南侧排窗蓝灰玻璃',(.148,.208,.204),.24,.155)
    bs=m['glass'].node_tree.nodes.get('Principled BSDF')
    bs.inputs['Transmission Weight'].default_value=.53
    bs.inputs['Coat Weight'].default_value=.38
    add('pipe','红色立管及横管',(.247,.035,.024),.4,.39)
    add('board','吊式桥架',(.116,.127,.125),.45,.39)
    add('disk','磨砂灯罩',(.891,.865,.784),.08,.35)
    bs=m['disk'].node_tree.nodes.get('Principled BSDF')
    bs.inputs['Emission Color'].default_value=(.81,.84,.80,1.);bs.inputs['Emission Strength'].default_value=.35
    add('scarlet','红色横幅布',(.68,.032,.032),0,.71)
    add('stitch','布边与缝线',(.434,.023,.019),0,.66)
    add('milk','横幅丝印白',(.879,.864,.804),0,.72)
    add('poster','立柱标牌',(.765,.807,.779),.06,.41)
    add('posteredge','标牌水绿色边框',(.342,.521,.503),.14,.37)
    add('ink','标牌深褐字',(.078,.036,.031))
    add('chalk','磨旧场线',(.57,.633,.615),0,.76)
    add('seam','草皮拼缝',(.043,.079,.043),0,.88)
    add('pot','黑褐花盆',(.048,.041,.036),.09,.54)
    add('stem','小灌木茎',(.17,.101,.051),0,.67)
    add('leaf','常绿叶片',(.044,.106,.036),0,.62)
    add('leaf2','叶尖',(.112,.213,.066),0,.56)
    for i,rgb in enumerate(((.086,.195,.074),(.071,.159,.061),(.102,.239,.089),(.061,.128,.049))):
        m['mat'+str(i)]=_synthetic('成达露台 · 拼接人造草坪 '+str(i+1),rgb)
    return m


def _paved(b,m,x0,x1,y0,y1,z,seed):
    """Floor joints remain below the walk surface by 4 mm."""
    dx,dy=x1-x0,y1-y0
    nx,ny=round(dx/.544),round(dy/.546)
    w=dx/nx;d=dy/ny
    b.box((x0+x1)/2,(y0+y1)/2,z-.066,dx,dy,.124,m['grout'])
    rng=Random(seed)
    for i in range(nx):
        for j in range(ny):
            k=rng.random()
            b.box(x0+w*(i+.5),y0+d*(j+.5),z-.011,w-.0036,d-.0036,.022,
                  m['tile' if k<.76 else 'tile2' if k<.91 else 'tile3'])


def _floor(b,m):
    b.box((X0+X1)/2,(Y0+Y1)/2,10.956,X1-X0,Y1-Y0,.232,m['paint'])
    for j,(ya,yb) in enumerate(((Y0,N),(S,Y1))):
        _paved(b,m,X0,X1,ya,yb,FLOOR,21+j)
    _paved(b,m,W,E,N,S,FLOOR,11)
    for i,(a,d) in enumerate(COURTS):
        b.box((a+d)/2,(N+S)/2,11.08,d-a,S-N,.016,m['seam'])
        strips=(N,N+1.277,N+3.34,N+5.69,N+8.33,S)
        shades=((2,1,0,1,0),(1,0,1,0,1))[i]
        for k,(p,q) in enumerate(zip(strips,strips[1:])):
            b.box((a+d)/2,(p+q)/2,11.093,d-a,q-p-.006,.014,m['mat'+str(shades[k])])
    # The broad repairs and chalk lines belong only to the west court (7d9384).
    for x,y,w,d,key in ((114.29,103.81,9.34,3.09,'mat2'),(112.42,106.41,2.96,1.38,'mat2'),
                         (109.96,106.53,1.54,1.94,'mat0'),(120.22,104.28,1.97,3.55,'mat1')):
        b.box(x,y,11.1009,w,d,.0016,m[key])
    for k in range(4):
        length=(9.17,10.22,9.26,8.29)[k]
        b.box(113.56,108.21+k*1.21,11.103,length,.052,.002,m['chalk'])
    b.box(114.35,109.26,11.104,.071,3.71,.002,m['chalk'])
    for x in (109.34,117.87):
        b.box(x,N+.065,11.151,.705,.172,.096,m['tile'])
    # The east grass is contained by a narrow tile upstand on three sides.
    for edge in (N+.087,S-.087):
        b.box((E+138.86)/2,edge,11.318,138.86-E,.174,.469,m['clay'])
    b.box(E+.086,(N+S)/2,11.316,.172,S-N-.34,.468,m['clay'])


def _vents(b,m):
    for east,xs,ys in ((False,(109.37,113.60,117.83),(106.91,111.46)),
                       (True,(128.27,135.29),(105.26,110.53))):
        for x in xs:
            for y in ys:
                a=.574 if east else .64
                b.box(x,y,11.127,a-.015,a-.034,.055,m['rim'])
                b.box(x,y,11.248,a-.034,a-.042,.228,m['clay'] if east else m['tile3'])
                b.box(x,y,11.393,a-.028,a-.039,.066,m['black'])
                for side in (-1,1):
                    b.box(x+side*(a/2-.072),y,11.394,.093,a-.038,.073,m['rim'])
                    b.box(x,y+side*(a/2-.033),11.421,a-.029,.041,.026,m['rim'])
                    b.box(x+side*(a/2-.011),y,11.363,.029,.127,.073,m['black'])
                b.box(x,y,11.46,a+.092,a+.087,.069,m['chip'])
                if east:
                    b.box(x,y,11.187,a-.017,a-.026,.032,m['grout'])


def _outer(b,m):
    for side,x in ((-1,107.095),(1,139.005)):
        b.box(x,(Y0+Y1)/2,11.674,.29,Y1-Y0,1.204,m['clay'])
        b.box(x,(Y0+Y1)/2,12.298,.357,Y1-Y0,.079,m['clay'])
        b.box(x-side*.123,(N+S)/2,11.19,.157,S-N,.161,m['clay'])
        for k in range(4):
            b.box(x-side*.147,(N+S)/2,11.393+.215*k,.009,S-N,.009,m['grout'])
        for start,end in ((Y0,N),(S,Y1)):
            if side>0:b.box(x,(start+end)/2,13.321,.281,end-start,2.402,m['paint'])
            b.box(x,(start+end)/2,15.373,.264,end-start,1.135,m['wall'])
        if side<0:
            for edge in (N,S):
                b.box(x+1.002,edge,11.749,1.91,.275,1.079,m['clay'])
                b.box(x+1.007,edge,12.308,1.938,.315,.077,m['clay'])
    # East rail: sloping aluminium sections, paired horizontal chords and fine wire mesh.
    lo,hi=12.514,13.732
    x=139.005;length=S-N;n=6
    def beam(a,z,beta,h,w,d):
        dy=beta-a;dz=h-z;r=hypot(dy,dz)
        u=-dz*d/(2*r);v=dy*d/(2*r)
        points=[(a-u,z-v),(beta-u,h-v),(beta+u,h+v),(a+u,z+v)]
        b.add([(xx,y,zz) for xx in (x-w/2,x+w/2) for y,zz in points],
              [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m['al'])
    for z in (lo,hi):beam(N-.05,z,S+.05,z,.135,.106)
    for k in range(n+1):
        y=N+length*k/n
        b.box(x,y,(hi+12.32)/2,.106,.091,hi-12.32,m['al'])
        b.box(x,y,12.364,.219,.215,.056,m['wire'])
        if k<n:
            mid=y+length/n/2
            beam(y,lo,mid,hi,.088,.089)
            beam(mid,hi,y+length/n,lo,.088,.089)
    for k in range(1,168):
        y=N+length*k/168
        b.tube((x+.056,y,lo),(x+.056,y,hi),.00335,m['wire'],4)
    for k in range(1,18):
        z=lo+(hi-lo)*k/18
        b.tube((x+.056,N,z),(x+.056,S,z),.00335,m['wire'],4)

def _gallery(b,m):
    # The upper bridge is open to both courts, with a continuous roof.
    # Its north and south landings meet the existing classroom walkways.
    for z in (UPPER,ROOF):
        for p,q in ((Y0,N),(S,Y1)):
            b.box((X0+X1)/2,(p+q)/2,z-.188,X1-X0,q-p,.283,m['paint'])
            if z==UPPER:_paved(b,m,X0,X1,p,q,z,18+int(p))
            else:b.box((X0+X1)/2,(p+q)/2,z-.022,X1-X0,q-p,.056,m['rim'])
        b.box(CENTRE,(N+S)/2,z-.184,E-W,S-N,.286,m['paint'])
        if z==UPPER:_paved(b,m,W,E,N,S,z,126)
        else:b.box(CENTRE,(N+S)/2,z-.02,E-W,S-N,.048,m['rim'])
        for edge,sgn in ((N,-1),(S,1)):
            y=edge+sgn*.108
            for a,d in ((X0,W),(E,X1)):
                mid=(a+d)/2;length=d-a
                b.box(mid,y,z-.264,length,.248,.530,m['clay'])
                b.box(mid,y,z+.496,length,.234,1.002,m['clay'])
                b.box(mid,y+sgn*.102,z+.506,length,.027,.998,m['wall'])
                b.box(mid,y,z+1.024,length+.006,.259,.063,m['clay'])
                for k in range(4):
                    xx=a+(.5+k)*length/4
                    b.box(xx,edge+sgn*1.115,z-.389,.175,2.19,.153,m['paint'])
            for xx in (X0+.11,X1-.11):
                if z==ROOF:b.box(xx,edge+sgn*1.11,z+.419,.202,2.209,.827,m['clay'])
        for x,sgn in ((W,1),(E,-1)):
            xx=x+sgn*.108
            b.box(xx,(N+S)/2,z-.264,.248,S-N,.530,m['clay'])
            b.box(xx,(N+S)/2,z+.495,.234,S-N,1.002,m['clay'])
            b.box(xx+sgn*.111,(N+S)/2,z+.502,.021,S-N,.994,m['wall'])
            b.box(xx,(N+S)/2,z+1.02,.261,S-N,.059,m['clay'])
            if z==ROOF:
                b.box(xx,(N+S)/2,z+1.064,.231,S-N,.039,m['al'])
        for y in (N+.21,*POSTS,S-.21):
            b.box(CENTRE,y,z-.375,E-W,.213,.119,m['paint'])
            for x in (W+.272,E-.272):
                b.box(x,y,z-2.012,.544,.554,3.393,m['clay'])
    # High-level strip of dark windows on the SE arm, clearly shown in 98d37.
    width=X1-E-.18
    for j in range(8):
        x=E+.09+width*(j+.5)/8
        b.box(x,S+.111,16.934,width/8-.044,.011,1.886,m['glass'])
        b.box(x,S+.072,16.73,.045,.089,1.448,m['iron'])
    for j in range(9):
        b.box(E+.09+width*j/8,S+.073,17.00,.061,.093,2.07,m['iron'])
    for z in (15.971,17.46,17.995):
        b.box((E+X1)/2,S+.063,z,width+.061,.094,.072,m['iron'])
    b.box((E+X1)/2,S+.089,18.071,width+.061,.158,.128,m['clay'])
    # Front fascia of the open upper west walk, with partial faded sign grounds.
    for x,length in ((109.74,3.76),(114.40,3.01),(119.39,2.06)):
        b.box(x,S-.009,18.869,length,.024,.325,m['tile3'])


def _services(b,m):
    # f4e6f / a609f: flush circular lights down the centre,
    # suspended rectangular tray to the west and red pipe above the east side.
    for z in (UPPER,ROOF):
        under=z-.326
        for i in range(7):
            y=Y0+1.441+i*2.165
            b.tube((123.,y,under-.036),(123.,y,under+.008),.154,m['board'],20)
            b.tube((123.,y,under-.052),(123.,y,under-.035),.135,m['disk'],20)
        for x in (109.28,113.43,117.50,128.2,132.21,136.54):
            for y in (Y0+1.11,Y1-1.11):
                b.tube((x,y,under-.049),(x,y,under+.007),.139,m['disk'],16)
        b.box(122.14,(Y0+Y1)/2,under-.268,.188,Y1-Y0,.155,m['board'])
        b.tube((123.91,Y0,under-.25),(123.91,Y1,under-.25),.07,m['pipe'],12)
        for j in range(10):
            y=Y0+.826+j*1.537
            for x in (122.14,123.91):
                for side in (-1,1):
                    b.tube((x+.113*side,y,under+.004),(x+.113*side,y,under-.356),.008,m['iron'],5)
                b.box(x,y,under-.353,.258,.038,.027,m['iron'])
        for y in (Y0+.404,Y1-.404):
            b.box(123.05,y,under-.165,31.79,.18,.179,m['board'])
            b.tube((X0+.28,y+.177,under-.17),(X1-.19,y+.177,under-.17),.054,m['pipe'],9)
    # Downspout and a tap recess on the short eastern return.
    for y in (Y0+.398,Y1-.411):
        b.tube((138.72,y,FLOOR),(138.72,y,ROOF-.48),.061,m['pipe'],10)
        for z in (11.48,13.05,14.70,16.45,17.83):
            b.tube((138.72,y,z),(138.72,y,z+.046),.078,m['iron'],8)
        for j in range(3):
            yy=y+(.54+j*.34)*(1 if y<107 else -1)
            b.tube((138.876,yy,12.301),(138.658,yy,12.301),.021,m['al'],8)
            b.tube((138.658,yy,12.301),(138.658,yy,12.218),.019,m['al'],8)


def _pots(b,m):
    rng=Random(207)
    for x,y in ((107.624,104.07),(107.592,109.01),(107.66,112.28),
                (138.48,103.10),(138.44,106.84),(138.476,112.21)):
        mat=m['pot'] if y<112 else m['tile3']
        for k in range(7):
            a=TURF+.053*k
            b.tube((x,y,a),(x,y,a+.054),.144+.009*k,mat,12)
        b.tube((x,y,11.473),(x,y,11.484),.18,m['black'],14)
        b.tube((x,y,11.471),(x+.026,y-.018,12.022),.024,m['stem'],7)
        for k in range(10):
            angle=2*pi*k/10+.6
            tx=x+.25*cos(angle);ty=y+.25*sin(angle)
            z=11.921+rng.uniform(-.09,.12)
            b.tube((x,y,11.74),(tx,ty,z),.009,m['stem'],5)
            for j in range(24):
                a=angle+rng.uniform(-1.7,1.7)
                xx=tx+rng.uniform(-.116,.116); yy=ty+rng.uniform(-.116,.116)
                zz=z+rng.uniform(-.071,.158)
                dx,dy=.063*cos(a),.063*sin(a)
                b.add([(xx-dx,yy-dy,zz),(xx-dy*.537,yy+dx*.537,zz+.03),
                       (xx+dx,yy+dy,zz+.057),(xx+dy*.537,yy-dx*.537,zz+.013)],
                      [(0,1,2),(0,2,3)],m['leaf' if rng.random()<.72 else 'leaf2'])


def _banners(b,m):
    # The long cloth is mounted on the railing across the WEST lawn.
    # Its vertical companions wrap the west-facing central bridge piers.
    for k in range(68):
        x=108.14+(k+.5)*12.2/68
        b.box(x,S-.049,15.46,12.2/68+.0005,.032, .825+.006*sin(k*.34),m['scarlet'])
    for z in (15.054,15.862):b.box(114.24,S-.069,z,12.20,.011,.014,m['stitch'])
    for x in (108.16,120.32):
        for z in (15.08,15.84):
            b.tube((x,S-.074,z),(x,S+.044,z),.017,m['al'],8)
    for y in POSTS:
        b.box(W-.057,y,15.132,.039,.656,6.979,m['scarlet'])
        for off in (-.324,.324):b.box(W-.082,y+off,15.132,.012,.012,6.98,m['stitch'])
        for z in (11.657,18.607):
            b.tube((W-.067,y-.366,z),(W-.067,y+.366,z),.016,m['iron'],8)
        for off in (-.248,.248):
            b.tube((W-.062,y+off,11.651),(W+.007,y+off,11.35),.005,m['iron'],5)
    # Quiet blue-green metal-edged pillar notices, as in 98d37 and a609f.
    for x,z in ((E-.272,13.08),(E-.272,16.82),(W+.272,16.82)):
        y=POSTS[0]-.292
        b.box(x,y,z,.477,.042,1.188,m['posteredge'])
        b.box(x,y-.024,z,.43,.016,1.132,m['poster'])
        for side in (-1,1):
            for v in (-1,1):
                xx=x+side*.211;zz=z+v*.552
                b.tube((xx,y-.049,zz),(xx,y-.028,zz),.011,m['iron'],7)
        for i in range(7):
            xx=x-.174+.057*i
            hh=(.083,.108,.127,.164,.086,.108,.125)[i]
            b.box(xx,y-.035,z-.497+hh/2,.059,.006,hh,m['posteredge'])


def _letters(col,m):
    from details_v2 import inscription
    from sign_shapes import OUTLINES
    missing=sorted(set(GLYPHS)-set(OUTLINES))
    if missing:raise ValueError('成达楼标语缺字 '+''.join(missing))
    total=0
    def ink(word,xyz,w,h,colour='milk',normal=(0,-1,0)):
        nonlocal total
        o=inscription(col,word,xyz,w,h,m[colour],normal=normal,depth=.003)
        o['sdz_terrace_sign']=True
        total+=1
    ink('立志向  勇拼搏  笃行超越自我',(114.24,S-.076,15.46),10.858,.633)
    for idx,text in enumerate(('十年磨砺 焚膏继晷不负凌云志','天道酬勤扬帆正当时')):
        z=18.19 if idx==0 else 17.968
        for ch in text:
            if ch==' ':
                z-=.169
                continue
            ink(ch,(W-.092,POSTS[idx],z),.438,.396 if idx==0 else .442,normal=(-1,0,0))
            z-=.494 if idx==0 else .709
    # Looking south, the right column of each vertical placard is on map west.
    for x,z,words in ((E-.272,13.08,('静下来','师生同心夺胜利')),
                      (E-.272,16.82,('有梦的地方','再苦也是天堂')),
                      (W+.272,16.82,('信心来自于实力','实力来自于勤奋'))):
        for k,line in enumerate(words):
            for i,c in enumerate(line):
                size=.086 if len(line)<5 else .066
                ink(c,(x+(-.078 if k==0 else .078),POSTS[0]-.336,
                       z+.329-i*(.136 if size>.08 else .098)),size,size,'ink')
    return total


def build(s):
    if s.get('sdz_terrace_v3'):return
    import bpy
    from streetlife import Parts
    m=_materials()
    col=bpy.data.collections.new('成达楼 · 双露台与上层连廊')
    s.collection.children.link(col)
    counts={}
    for title,fn in (('四层露台地面 · 双草坪与瓷砖路',_floor),
                     ('乳白通风方台 · 东四西六',_vents),
                     ('临操场三角斜撑网架与栏墙',_outer),
                     ('中部双层连廊与两翼挑檐',_gallery),
                     ('明装管槽与吸顶灯',_services),
                     ('栏墙下的盆栽',_pots),
                     ('横幅与竖联',_banners)):
        b=Parts();fn(b,m)
        name='成达楼 · '+title;me=b.mesh(name)
        ob=bpy.data.objects.new(name,me);col.objects.link(ob);ob.location=(-150,213,0)
        ob['sdz_terrace_v3']=fn.__name__;ob['arch_no_bevel']=True
        counts[fn.__name__]=len(me.polygons)
    counts['标语网格']=_letters(col,m)
    s['sdz_terrace_v3']=json.dumps(counts,ensure_ascii=False)
    s['成达楼露台依据']=('bb4271 朝食堂，0dca276、eb1c1 朝体育馆，f25aa8、7d9384 西草坪，'
                    '98d37 东草坪，f4e6f、a609f 中廊上下层，b0ca795、23604 横幅竖联。'
                    '护墙厚度、通风方台数量与间距、层高按照片及相邻楼层估计。')
    return counts
