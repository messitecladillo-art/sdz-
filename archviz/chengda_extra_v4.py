"""成达楼的独立实拍单元。照片给出楼栋归属，楼层和两段廊道的接合方式未实测。
P187 门牌为“活动室（13）”。P096 只用于金属门及门锁，其室内是另一间木地板课室。
"""
from math import sin,cos,pi
from random import Random
import bpy
from learning_v4 import Set,palette
from streetlife import Parts,mat
from terrace_v3 import _cladding

V4_TEXT='活动室（13）勤学善思进取'
PADS={
    'cd_blk':('成达楼 · 黑窗内廊和活动室（13）','P338 P387 P187 P096 P256 P298',(560.,1135.,-90.)),
    'cd_bal':('成达楼 · 露天外廊与转角清扫处','P043 P095 P113 P139 P169 P287',(625.,1135.,-90.))}
VIEWS={}
def view(key,slug,name,eye,aim,lens):
    def tr(v):return tuple(a+b for a,b in zip(PADS[key][2],v))
    VIEWS[slug]=('成达楼实拍 · '+name,tr(eye),tr(aim),lens)
view('cd_blk','cd_black_windows','黑框廊窗与墙柱',(.045,3.864,1.596),(-.061,-4.326,1.357),22)
view('cd_blk','cd_activity13','活动室门边望向浅木教桌',(.666,4.383,1.575),(5.647,.757,1.045),20)
view('cd_bal','cd_open_tile','条砖矮墙和敞廊',(-.145,-7.462,1.582),(-.052,5.928,1.416),22)
view('cd_bal','cd_broom','外廊转角的扫帚与簸箕',(.593,-6.054,1.564),(.112,-11.294,1.15),22)

def prepare(s):pass

class Segment(Set):
    def __init__(self,parent,key,m):
        title,refs,self.xyz=PADS[key]
        self.col=bpy.data.collections.new('实拍单元 · '+title)
        parent.children.link(self.col)
        self.root=bpy.data.objects.new('层位待核 · '+title,None)
        self.col.objects.link(self.root)
        x,y,z=self.xyz
        self.root.location=(x-150,213-y,z)
        self.root['reference_ids']=refs;self.root['unit_key']=key
        self.root['registration']='用户提供的成达楼实拍。楼层、朝向、开间尺度及窗外建筑相对位置为推定，工作台坐标不代表校内位置。'
        self.title=title;self.root.empty_display_size=.35
        self.key=key;self.m=m;self.b=Parts();self.rng=Random(312)
    def ref(self,me,x,y,z,angle=0):
        ob=bpy.data.objects.new(me.name,me);self.col.objects.link(ob)
        ob.parent=self.root;ob.location=(x,-y,z);ob.rotation_euler.z=-angle
        ob['unit_mesh']=self.key;ob['arch_no_bevel']=True
        return ob
    def span(self,x,a,d,z0,z1,w,k):
        self.box(x,(a+d)/2,(z0+z1)/2,w,d-a,z1-z0,k)
    def pane(self,x,a,d,z0=.963,z1=2.927,k='ebony',n=2):
        # Split transom, narrow return, paired lower casements and a small metal latch.
        b=self.box;y=(a+d)/2;h=z1-z0;w=d-a
        for v in (a+.022,d-.022):b(x,v,(z0+z1)/2,.107,.046,h,k)
        for z in (z0+.021,z0+h*.741,z1-.021):b(x,y,z,.105,w,.046,k)
        for i in range(1,n):
            v=a+w*i/n
            b(x,v,z0+h*.37,.078,.045,h*.733,k)
            if n>2:b(x,v,z0+.87*h,.078,.045,.234*h,k)
            b(x+.054,v+.016,z0+.516,.03,.023,.092,'steel')
        b(x,y,(z0+z1)/2,.008,w-.069,h-.061,'glass')
        b(x,y,z0-.014,.215,w+.036,.029,'ledge')
    def door(self,x,a,d,opened=True):
        b=self.box;t=self.tube;y=(a+d)/2
        for v in (a+.024,d-.024):b(x,v,1.468,.177,.056,2.936,'bronze')
        for z in (2.311,2.922):b(x,y,z,.151,d-a,.049,'bronze')
        b(x,y,2.621,.007,d-a-.064,.552,'glass')
        b(x,y,.011,.183,d-a,.023,'steel')
        # Separate hinged leaf. Its opaque bottom has the narrow vertical fluting of P096.
        w=d-a-.104
        def piece(s,z,along,deep,h,k):
            if opened:b(x+s,d-.062,z,along,deep,h,k)
            else:b(x,d-.054-s,z,deep,along,h,k)
        for s in (.024,w-.024):piece(s,1.152,.049,.048,2.273,'bronze')
        for z in (.057,.869,2.256):piece(w/2,z,w,.053,.059,'bronze')
        piece(w/2,.462,w-.074,.034,.766,'umber')
        for i in range(34):piece(.064+(w-.128)*i/33,.462,.007,.041,.754,'bronze')
        piece(w/2,1.563,w-.066,.006,1.339,'glass')
        if opened:
            t((x+w-.079,d-.158,.951),(x+w-.079,d+.019,.951),.029,'steel',12)
            t((x+w-.079,d-.175,.951),(x+w-.079,d-.136,.951),.046,'steel',14)
        else:
            t((x-.096,a+.135,.951),(x+.099,a+.135,.951),.029,'steel',12)
            t((x-.126,a+.135,.951),(x-.085,a+.135,.951),.047,'steel',14)
    def ceiling(self,a,d,lo,hi):
        b=self.box;t=self.tube
        b((lo+hi)/2,(a+d)*.5,3.555,hi-lo,d-a,.19,'white')
        for j in range(int((d-a)/3.35)+1):
            y=a+.15+j*3.35
            b((lo+hi)/2,y,3.361,hi-lo,.215,.213,'white')
            if y+1.61<d:
                t((0,y+1.61,3.399),(0,y+1.61,3.464),.128,'ledge',18)
                t((0,y+1.61,3.368),(0,y+1.61,3.402),.117,'milk',18)

def _writing_table(m):
    b=Parts()
    # Scuffed box desk and a separate tubular chair. One shared mesh per finish.
    b.box(0,0,.757,.817,.501,.043,m['beech'])
    b.box(0,.119,.555,.735,.216,.11,m['honey'])
    b.box(0,.194,.418,.75,.038,.584,m['honey'])
    b.box(0,-.067,.598,.742,.326,.033,m['beech'])
    for sign in (-1,1):
        x=.374*sign
        b.box(x,0,.373,.032,.453,.727,m['honey'])
        b.box(x,0,.034,.046,.465,.042,m['ledge'])
        for y in (-.154,.149):
            for z in (.105,.641):b.tube((x+.01*sign,y,z),(x+.022*sign,y,z),.009,m['bolt'],7)
        X=.183*sign
        for p,q in [((-.701,.036),(-.344,.036)),((-.344,.036),(-.348,.374)),
                    ((-.348,.374),(-.392,.428)),((-.392,.428),(-.61,.428)),
                    ((-.61,.428),(-.671,.367)),((-.671,.367),(-.701,.036)),
                    ((-.661,.26),(-.716,.804))]:
            b.tube((X,p[0],p[1]),(X,q[0],q[1]),.016,m['enamel'])
        for y in (-.703,-.345):
            b.tube((X,y,.007),(X,y,.062),.022,m['bolt'])
    b.box(0,-.516,.458,.427,.369,.035,m['beech'])
    b.box(0,-.708,.756,.437,.042,.187,m['beech'])
    for x in (-.181,.181):b.tube((x,-.736,.742),(x,-.684,.742),.009,m['bolt'],8)
    return b.mesh('活动室 · 浅木单人桌和搪漆钢椅')

def _room(u):
    b=u.box;t=u.tube;w=u.span
    # Local room envelope x=1.47..9.48 y=-5.42..4.92, with the platform at the front.
    u.tile(5.477,-.25,0,8.028,10.35,'warm',.55)
    b(5.472,-.246,3.567,8.036,10.363,.211,'white')
    for y in (-5.505,5.013):
        b(5.476,y,1.747,8.026,.183,3.494,'white')
    for i in range(4):
        y=-4.139+i*2.585
        w(9.574,y-1.2925,y+1.2925,0,.877,.184,'white')
        w(9.574,y-1.2925,y+1.2925,2.985,3.481,.184,'white')
        for d in (-1,1):
            x=y+1.157*d
            w(9.574,x-.136,x+.136,.877,2.985,.184,'white')
        u.pane(9.55,y-1.03,y+1.03,.877,2.985)
        t((9.26,y-1.24,3.09),(9.26,y+1.24,3.09),.018,'bronze')
        for j in range(10):
            v=y-1.136+j*.054
            b(9.235+.046*sin(j*pi*.5),v,1.789,.033,.094,2.608,'linen',.842*(-1)**j)
    for y in (-3.54,-.12,3.12):
        b(5.461,y,3.329,8.011,.239,.314,'white')
        for x in (3.318,5.364,7.553):
            b(x,y+.74,3.401,1.251,.146,.081,'steel')
            for dy in (-.048,.048):t((x-.6,y+.74+dy,3.346),(x+.60,y+.74+dy,3.346),.019,'milk')
    # Pale raised dais, clipped corner, and lectern at the blackboard.
    outline=[(2.809,3.813),(3.183,3.422),(8.57,3.422),(8.57,4.902),(2.809,4.902)]
    vs=[(x,y,z) for z in (-.04,.15) for x,y in outline]
    u.b.add(vs,[(4,3,2,1,0),(5,6,7,8,9)]+[(j,(j+1)%5,(j+1)%5+5,j+5) for j in range(5)],u.m['warm'])
    for j in range(8):b(3.213+.712*j,3.424,.081,.005,.014,.133,'gray')
    b(5.539,4.825,1.856,5.197,.113,1.396,'steel')
    for j in range(4):b(3.595+j*1.294,4.744,1.86,1.272,.055,1.316,'board')
    b(5.531,4.694,1.167,5.229,.163,.036,'ledge')
    b(5.172,3.939,.639,1.145,.558,.971,'honey')
    b(5.172,3.939,1.139,1.224,.648,.046,'beech')
    for i in range(4):b(5.189,3.948,1.168+i*.009,.232,.309,.008,'paper',.095*i)
    b(8.693,-4.922,.967,.698,.611,1.936,'oldac')
    b(8.693,-4.592,1.485,.551,.037,.192,'bolt')
    for j in range(5):b(8.693,-4.569,1.409+j*.038,.531,.039,.009,'gray')
    for j in range(11):b(8.693,-4.61,.126+.037*j,.519,.031,.013,'stone')
    desk=_writing_table(u.m)
    for i in range(6):
        y=2.752-1.283*i
        for j in range(6):
            x=2.882+.911*j+.414*(j//2)
            dx=u.rng.uniform(-.034,.034);dy=u.rng.uniform(-.036,.036)
            u.ref(desk,x+dx,y+dy,0,u.rng.uniform(-.034,.034))
            if (i*6+j)%7==4:u.pile(x+dx,y+dy,.781,3)
    b(2.636,2.181,.004,.224,.297,.005,'paper',.53)
    u.light(4.491,1.272,3.064,221,5.26,4.306)
    u.light(6.279,-2.809,3.054,174,4.243,3.097)
    u.join('P256 · 浅木课桌、空调与瓷砖讲台')

def _indoor(u):
    b=u.box;t=u.tube;w=u.span
    u.tile(.003,.601,0,2.757,12.079,'warm',.521)
    u.ceiling(-5.438,6.661,-1.49,1.472)
    b(0,-5.503,1.734,2.921,.162,3.488,'white')
    b(-.005,-5.402,.554,2.71,.037,1.118,'wall')
    w(-1.429,-5.43,6.627,0,.952,.148,'wall')
    w(-1.429,-5.43,6.627,3.159,3.49,.148,'white')
    for i in range(5):
        a=-5.423+2.409*i
        u.pane(-1.426,a,a+2.409,.953,3.16,'ebony',3)
    # Doorjambs and small punched window openings are modelled independently.
    windows=[(-3.909,-2.667),(-2.368,-1.132),(-.211,1.098),(1.397,2.846)]
    doorways=[(-5.284,-4.208),(3.316,4.697)]
    p=-5.44
    for a,d in sorted(windows+doorways):
        w(1.38,p,a,0,3.462,.179,'white')
        w(1.279,p,a,0,.108,.026,'oak')
        w(1.38,a,d,2.94,3.462,.179,'white')
        if (a,d) in windows:
            w(1.38,a,d,0,.93,.179,'white');w(1.279,a,d,0,.108,.026,'oak')
            u.pane(1.397,a,d,.93,2.94)
        else:u.door(1.375,a,d,a>0)
        p=d
    w(1.38,p,5.059,0,3.461,.179,'white')
    b(1.222,-.687,1.735,.185,.409,3.469,'white')
    b(1.118,-.687,1.814,.035,.299,1.161,'steel')
    b(1.091,-.687,1.814,.023,.271,1.129,'paper')
    for i,ch in enumerate('勤学善思进取'):u.word(ch,1.076,-.694,2.215-.133*i,.091,.097,'gray',(-1,0,0))
    b(1.071,-.69,1.395,.011,.225,.124,'sage')
    t((1.033,-.68,.018),(1.033,-.68,.492),.086,'wine',20)
    for z in (.055,.324,.478):t((1.033,-.68,z),(1.033,-.68,z+.023),.088,'red')
    t((1.033,-.68,.492),(1.033,-.68,.577),.039,'black')
    t((1.024,-.768,.549),(1.023,-.626,.549),.015,'black')
    w(1.249,-5.424,5.044,3.19,3.22,.034,'whiteboard')
    b(.0,-2.663,3.207,2.52,.028,.033,'whiteboard')
    # Lower stair threshold at the side of the room, including the existing red pipe in P187.
    u.tile(2.753,5.871,0,2.751,1.616,'grain',.579)
    b(1.442,5.857,.003,.127,1.615,.009,'black')
    t((1.666,5.156,0),(1.666,5.156,3.42),.066,'wine',14)
    for z in (.197,1.011,2.59,3.06):t((1.666,5.156,z),(1.666,5.156,z+.047),.086,'wine')
    b(1.235,4.855,2.233,.069,.189,.554,'stone')
    b(1.195,4.855,2.233,.018,.159,.524,'paper')
    for j,ch in enumerate(('活','动','室','（13）')):
        u.word(ch,1.18,4.855,2.411-.117*j,.092 if j<3 else .144,.089 if j<3 else .071,'wine',(-1,0,0))
    b(1.269,4.829,1.302,.026,.085,.115,'milk')
    for z in (.196,.886,1.004):t((4.012,5.087,z),(4.012,6.629,z),.019 if z<1 else .042,'ebony' if z<1 else 'oak')
    for i in range(10):t((4.012,5.09+.168*i,.011),(4.012,5.09+.168*i,1.0),.012,'ebony')
    u.light(.024,.632,3.068,108,2.251,8.712)
    u.join('P387 · 黑框廊窗、搪瓷牌、钢框玻璃门与小型灭火器')
    _room(u)
def _outside(u):
    b=u.box;t=u.tube;w=u.span
    u.tile(-.03,-1.248,0,2.863,20.924,'warm',.528)
    u.ceiling(-11.69,9.187,-1.741,1.507)
    # Rain-streaked parapet. The gap at the branch is the clear passage of P113.
    for a,d in ((-11.726,-7.926),(-5.416,9.228)):
        w(-1.493,a,d,-.194,1.075,.182,'rain')
        w(-1.493,a,d,1.076,1.121,.196,'cap')
        for j in range(int((d-a)/.213)):
            b(-1.493,a+.213*j,1.121,.194,.003,.002,'line')
        for i in range(int((d-a)*3.2)):
            y=u.rng.uniform(a,d);l=u.rng.uniform(.09,.704)
            b(-1.399,y,1.05-l/2,.006,u.rng.uniform(.003,.011),l,'stain')
    for y in (-11.676,9.162):
        b(-.024,y,.455,2.96,.158,1.259,'rain')
        b(-.024,y,1.098,2.983,.181,.052,'cap')
    # The full-height wall recedes around the corner, leaving a sheltered cleaning recess.
    w(1.873,-11.749,-8.341,0,3.464,.182,'white')
    w(1.76,-11.748,-8.371,0,1.118,.057,'wall')
    u.tile(1.608,-10.047,0,.352,3.316,'warm',.539)
    b(1.566,-8.392,1.722,.775,.257,3.452,'white')
    b(1.156,-8.392,.554,.047,.259,1.139,'wall')
    b(1.611,-11.68,.532,.545,.168,1.127,'wall')
    b(1.717,-6.685,3.56,1.034,3.384,.213,'white')
    # Opposite stair hall with beige vertical tiles and a passage to the second wing.
    u.tile(-6.877,-6.665,0,10.94,2.505,'warm',.523)
    for y in (-7.985,-5.347):
        b(-6.877,y,.444,10.908,.173,1.26,'rain')
        b(-6.877,y,1.103,10.92,.188,.057,'cap')
    u.tile(2.775,-6.682,0,2.812,3.258,'grain',.801)
    for x in (1.451,4.058):b(x,-6.682,.004,.131,3.248,.012,'black')
    for i in range(19):t((4.044,-8.16+.172*i,.0),(4.044,-8.16+.172*i,1.044),.013,'ebony')
    for h in (.169,.887,1.046):t((4.044,-8.2,h),(4.044,-5.066,h),.017 if h<1 else .038,'ebony' if h<1 else 'oak')
    w(1.464,-5.06,-4.862,0,3.472,.179,'white')
    w(1.464,-5.065,-4.862,0,1.116,.197,'wall')
    b(1.536,-5.127,1.718,.306,.157,3.44,'white')
    t((1.813,-5.273,0),(1.813,-5.273,3.414),.067,'wine',14)
    # Long suspended box conduit, tied through the supporting beams.
    w(1.104,-5.223,9.102,2.984,3.14,.272,'ebony')
    for i in range(9):
        y=-4.975+i*1.702
        t((1.027,y,3.127),(1.027,y,3.478),.007,'steel')
        b(1.266,y,2.958,.432,.046,.045,'ebony')
    # Paired real glass doors plus large side lights and ribbed kick panels.
    holes=[(-4.854,-3.694),(-3.401,-1.325),(-1.104,.975),(1.162,2.361),(2.689,5.172),(5.546,8.354)]
    p=-4.862
    for a,d in holes:
        if a>p+.003:
            w(1.464,p,a,0,3.453,.179,'white')
            w(1.359,p,a,0,1.119,.044,'wall')
        w(1.464,a,d,2.944,3.467,.182,'white')
        if d-a<1.27:u.door(1.46,a,d,False)
        else:
            w(1.464,a,d,0,.941,.181,'wall');u.pane(1.452,a,d,.94,2.945,'ebony',3)
        p=d
    w(1.464,p,9.244,0,3.47,.177,'white')
    w(1.355,p,9.246,0,1.117,.048,'wall')
    b(4.091,2.093,3.583,5.407,14.222,.208,'white')
    for j in range(23):b(4.118,-4.728+j*.604,-.026,5.314,.602,.053,'honey')
    b(6.897,2.07,1.741,.177,14.178,3.489,'white')
    b(4.176,-5.104,1.738,5.661,.184,3.477,'white')
    for y in (-3.798,-1.716,.357,2.428,4.512,6.61):
        for x in (2.77,4.09,5.396):
            b(x,y,.731,.839,.496,.052,'beech')
            for k in (-1,1):
                b(x+.37*k,y,.354,.036,.419,.708,'honey')
            b(x,y,.562,.753,.392,.212,'beech')
    b(1.321,-3.539,2.264,.061,.191,.415,'milk')
    for j,ch in enumerate('活动室'):u.word(ch,1.28,-3.541,2.393-.123*j,.102,.103,'wine',(-1,0,0))
    # Old red broom and matching long-handled dustpan from P169, with individual bristle bundles.
    t((.733,-11.111,.164),(1.376,-11.558,1.447),.016,'wine',10)
    b(.728,-11.144,.137,.303,.054,.059,'red',-.12)
    for i in range(20):
        x=.728+(i-9.5)*.015
        t((x,-11.142,.132),(x+(i-9.5)*.003,-11.105+u.rng.uniform(-.018,.018),.005),.009,'red',5)
    t((1.073,-11.376,.132),(1.291,-11.551,1.108),.017,'gray')
    b(1.063,-11.295,.023,.348,.224,.04,'gray')
    b(1.063,-11.399,.089,.354,.032,.137,'gray')
    for dx in (-.159,.159):b(1.063+dx,-11.305,.07,.024,.187,.112,'gray')
    for x,y in ((.974,-3.339),(-1.067,8.64)):
        t((x,y,.0),(x,y,.336),.144,'ebony',18)
        t((x,y,.297),(x,y,.346),.159,'black',18)
        t((x,y,.347),(x,y,.354),.127,'ink',18)
    u.light(.512,1.48,3.188,91,2.76,8.16)
    u.join('P139 · 小砖矮墙、悬吊线槽、连廊和清扫角')

def _context(u,outdoor):
    # Separate low-detail courtyard masses, never used to infer a position on the site plan.
    b=u.box
    b(0,0,-13.11,52,56,.182,'sage')
    if outdoor:
        for a,d in ((-14.8,-7.94),(-5.39,12.8)):
            for z in (-11.7,-7.81,-3.92,-.03):
                u.span(-12.599,a,d,z-.192,z+.065,1.54,'buff')
                u.span(-12.22,a,d,z+.06,z+1.052,.176,'buff')
                u.span(-12.184,a,d,z+3.0,z+3.809,.218,'buff')
                u.span(-13.368,a,d,z+1.,z+3.014,.137,'skyglass')
                for j in range(int((d-a)/2.51)+1):
                    b(-12.217,a+.07+2.503*j,z+2.021,.265,.245,2.173,'buff')
            u.span(-12.093,a,d,.203,.846,.031,'banner')
        for y in (-7.828,-5.49):b(-12.266,y,1.691,.514,.341,3.44,'buff')
        b(-12.917,-6.645,3.448,2.142,2.468,.264,'buff')
        b(-13.589,-6.671,-.035,2.647,2.514,.141,'stone')
        u.pane(-14.895,-7.849,-5.436,1.,2.998,'ebony',3)
    for j in range(16):
        k=j%8
        x=-21+k*5.644;y=-24.8 if j<8 else 25.85
        h=u.rng.uniform(10.215,16.3)
        b(x,y,-13+h/2,4.836,3.97,h,'buff' if j%3 else 'stone')
        for i in range(1,int(h/2.776)+1):
            b(x,y+(1.992 if j<8 else -1.992),-13+i*2.686,4.13,.025,.811,'skyglass')
    for side in (-1,1):
        x=-19.71 if side<0 else 18.288
        for i in range(5):
            z=-12.926+i*3.25
            b(x,.5,z+1.611,4.06,27.71,3.221,'white')
            for k in range(10):
                b(x-side*2.052,-11.922+k*2.711,z+1.566,.04,2.173,1.483,'skyglass')
                b(x-side*2.214,-11.375+k*2.711,z+.478,.341,.773,.532,'stone')
    u.join('成达楼 · 窗外远楼与内院对景（位置推定）')

def build(s):
    parent=bpy.data.collections.new('补录 · 成达楼活动室与两段走廊')
    s.collection.children.link(parent)
    m=palette()
    for k,c,a,r in [
        ('beech',(.641,.497,.279),0,.368),('honey',(.405,.251,.101),0,.411),
        ('enamel',(.165,.269,.237),.338,.436),('ebony',(.027,.026,.025),.387,.317),
        ('bronze',(.133,.103,.069),.498,.348),('wine',(.241,.019,.017),.287,.384),
        ('bolt',(.036,.041,.043),.659,.262),('linen',(.351,.271,.206),0,.892),
        ('ledge',(.395,.37,.324),.116,.32),('oldac',(.623,.48,.239),0,.51),
        ('milk',(.846,.824,.774),.054,.28),('warm',(.591,.548,.461),.01,.311),
        ('umber',(.214,.16,.103),.316,.413),('cap',(.419,.418,.385),0,.474),
        ('stain',(.199,.181,.15),0,.67),('banner',(.517,.046,.026),0,.64),
        ('skyglass',(.119,.176,.195),.092,.35)]:
        m[k]=mat('成达楼补录 · '+k,c,a,r)
    for key in ('beech','honey'):m[key]['sdz_surface']='旧木'
    m['rain']=_cladding('成达 · 露台风化瓷砖',(.465,.44,.392),.212,.214,.0032)
    m['wall']=_cladding('成达 · 廊内浅瓷砖',(.75,.715,.676),.206,.209,.0018)
    m['buff']=_cladding('成达 · 内院淡赭条砖',(.619,.481,.341),.067,.197,.0021)
    for key,fn in [('cd_blk',_indoor),('cd_bal',_outside)]:
        u=Segment(parent,key,m)
        fn(u);_context(u,key=='cd_bal')
    return dict(suites=2,activity_room=13,student_desks=36,glazed_doors=4,linked_to_campus=False)
