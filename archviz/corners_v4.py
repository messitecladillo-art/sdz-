"""Unplaced close studies of P107, P108/363 and the high tiled passages.
The two inscriptions are kept separate. Similar cladding does not establish
a building identity. The exterior sill views use a short context model."""
from math import pi,sin,cos
import bpy
from learning_v4 import Set,palette,PADS
from gym_v4 import Unit
from lanes_v4 import _tree,_palette,_ac
from garden_v4 import _oval
from streetlife import mat

V4_TEXT='文昌大成正谊明道成德达材智慧英语课程基地'
VIEWS={}
def pad(i,key,title,refs):
    PADS[key]=(title,refs,(625+65*i,1205,-90.))
def shot(key,name,title,p,q,f=23):
    def tr(v):return tuple(a+b for a,b in zip(v,PADS[key][2]))
    VIEWS[name]=('局部实拍 · '+title,tr(p),tr(q),f)
pad(0,'sills','外廊栏杆与院落视线','P003 P050 P069 P099 P100 P126 P134 P153 P182 P214 P216 P300 P302 P383 P386 P394 P397 V029')
pad(1,'wstone','文昌题石与转角玻璃窗','P107')
pad(2,'dstone','大成题石与英语课程基地','P108 P363')
pad(3,'parksteps','林下小径、池岸和车位台阶','P131 P226 P389 V014')
shot('wstone','stone_wen','文昌石、浅灰墙脚与绿窗转角',(-5.55,11.43,1.73),(.01,.65,3.298),26)
shot('dstone','stone_da','大成题石和智慧英语课程基地',(1.21,14.33,1.68),(-.55,1.44,2.53),26)
shot('parksteps','grove_steps','树下四级折角台阶',(-2.73,4.71,1.45),(.08,-2.03,1.09),24)
shot('parksteps','grove_bank','林下园路与临水石岸',(5.43,4.86,1.92),(6.31,9.94,-.46),23)
shot('sills','sill_walk','挑檐与银色栏杆',(9.91,1.25,15.74),(-4.38,1.84,15.67),22)
shot('sills','sill_court','红格铺地、外机和绿窗',(-7.52,3.06,15.94),(11.62,12.39,10.43),25)
shot('sills','sill_end','过门与栏墙端头',(-7.93,2.08,15.67),(-12.28,2.19,15.31),21)
shot('sills','sill_ac','机组、管线和灰框门',(8.21,2.29,15.56),(10.85,.15,15.13),22)
shot('sills','sill_steps','水磨石台阶与门槛',(1.98,-4.48,15.12),(2.12,-.16,14.48),21)
shot('sills','sill_panel','绿窗边的配电盒',(-9.93,-2.42,15.73),(-8.64,.08,15.57),25)
def prepare(s):pass
def pine(u,x,y,h):
    u.tube((x,y,.015),(x,y,h*.8),.073*h,'bark',9)
    for i in range(18):
        a=i*2.4;l=h*(.222+.25*i/18)
        px=x+l*cos(a);py=y+l*sin(a)
        u.tube((x,y,h*.58),(px,py,h*.693),.015*h,'bark',6)
        _oval(u.b,(px,py,h*(.94-.37*i/18)),.214*h,.209*h,h*(.153+i*.007),u.m['evergreen' if i%3 else 'hedge'],8)
def marker(u,x,y,title):
    vs=[];fs=[]
    for i,(w,d,h,dx) in enumerate([(.87,.48,.022,0),(.792,.43,.31,.01),(.69,.41,1.93,-.07),(.63,.373,2.38,-.145),(.43,.277,2.586,-.18)]):
        for j,(a,c) in enumerate([(-.79,-1),(.75,-1),(1,-.37),(.91,.65),(.63,1),(-.69,1),(-1,.56),(-.95,-.46)]):
            vs.append((x+dx+a*w+.053*sin(i*7+j),y+c*d+(0 if j in (4,5) else .072*cos(j*i+3)),h+(.123*sin(2*j+i) if i>2 else 0)))
            if i:
                k=(j+1)%8;r=(i-1)*8
                fs.extend([(r+j,r+k,r+k+8),(r+j,r+k+8,r+j+8)])
    fs.extend([tuple(reversed(range(8))),tuple(range(32,40))])
    u.b.add(vs,fs,u.m['rock'])
    for j,ch in enumerate(title):u.word(ch,x-.095,y+.429,2.05-j*.541,.383,.436,'cinnabar')
def facade(u,da):
    b=u.box;t=u.tube
    u.tile(0,1,-.01,38.4,28.8,'stone',.8)
    for x in [2.31,4.94,7.57,10.2]:b(x,6,.001,.175,11.5,.015,'gray')
    for y in [2,5,8,11]:b(6.12,y,.001,9.34,.156,.016,'gray')
    if da:
        b(-7,-3.55,4.38,18,7.,8.77,'mosaic');b(-7,-.037,.804,18.03,.083,1.608,'cold')
        b(.47,-3.61,8.769,31.28,8.16,.327,'cold')
        for z in (3.36,3.62,6.31,6.62):b(-7,-.003,z,17.94,.109,.033,'steel')
        u.word('智慧英语课程基地',-1.969,.024,5.911,5.813,.522,'bronze')
        u.word('Smart English Course Base',-1.969,.024,5.295,5.711,.323,'bronze')
        u.frame(7.3,-1.53,4.03,10.53,6.79,n=9,k='gray',glass=False)
        b(7.32,-1.61,3.85,10.61,.087,7.46,'window')
        for z in (2.7,3.8,4.94):b(7.29,-1.428,z,10.6,.103,.055,'gray')
        for k in range(4):
            u.frame(5.641+1.04*k,-1.31,1.884,1.031,2.558,n=1,k='steel')
            t((5.957+1.04*k,-1.178,1.219),(5.957+1.04*k,-1.178,2.106),.026,'steel')
        for i in range(5):b(7.35,-.328-.303*i,.063+i*.12,10.71,2.42-i*.425,.126,'marble')
        b(-6.95,5.204,.041,16.59,10.28,.087,'lawn')
        marker(u,-5.07,5.12,'大成')
        for x,y,h in [(-2.43,6.1,2.09),(-1.48,3.48,2.31),(-6.62,2.99,2.48),(-3.81,8.64,.72)]:pine(u,x,y,h)
        t((-.05,8.79,.078),(-.05,8.79,.094),.347,'steel',32)
    else:
        b(3,-4.7,4.28,10.65,8.58,8.55,'mosaic')
        b(-1.298,-.384,4.357,2.82,1.07,8.715,'mosaic')
        b(-1.302,-.381,.831,2.858,1.098,1.664,'cold')
        for x,txt in [(-.683,'正谊明道'),(-1.77,'成德达材')]:
            for i,ch in enumerate(txt):u.word(ch,x,.18,7.039-i*.864,.514,.558,'teal')
        for z in (2.05,5.99):
            u.frame(1.74,.628,z,3.21,2.907,n=4,glass=False)
            u.frame(.132,.013,z,1.231,2.909,True,2,glass=False)
            b(1.74,.547,z,3.213,.067,2.92,'window');b(.186,.008,z,.061,1.207,2.938,'window')
            b(1.74,.092,z-.06,3.34,1.27,.054,'teal')
            b(1.74,.089,z+1.952,3.34,1.27,.946,'mosaic')
        b(1.74,.19,.31,3.316,1.116,.619,'cold')
        b(-4.3,-4.55,8.705,9.67,9.752,.397,'cold')
        for j in range(4):
            b(-8.63,-1.47-j*2.22,4.231,.533,.581,8.421,'white')
        for j in range(23):b(-4.55,-.108,1.107+.262*j,3.69,.199,.125,'oak')
        b(5.66,-.348,4.99,3.81,.104,3.372,'paper')
        for i in (1,-1):b(5.66,-.274,4.99+1.574*i,3.75,.025,.142,'red')
        for j in range(10):
            for i in (0,1):b(4.81+i*1.727,-.273,6.04-j*.229,1.321-.209*sin(j+i),.023,.034,'door' if i else 'line')
        b(-2.34,2.074,.117,17.84,3.074,.232,'tile')
        b(-2.34,2.074,.237,17.655,2.965,.088,'lawn')
        marker(u,-1.333,1.824,'文昌')
        for j in range(43):_oval(u.b,(-10.96+j*.41,3.212,.451+.092*sin(j)),.391,.345,.273,u.m['hedge' if j%3 else 'leaf'],7)
        for x in [-6,-8,-4.5,4.95]:_tree(u,u.b,u.m,x,1.57,3.72)
        b(0,8.41,.002,32,8.04,.012,'road')
        b(0,6.31,.015,32,.114,.015,'yellow')
    for i in range(6):_tree(u,u.b,u.m,-7.3-i*1.61,7.37-i*1.359,7.16+i*.86)
    u.join('英语课程基地门前草坪、题石与垂枝' if da else '转角题石与双排校训')

def sills(u):
    b=u.box;t=u.tube;ac=_ac(u.m)
    def post(x,lo,hi,y):
        t((x,y,lo),(x,y,hi),.023,'steel',9)
        t((x,y,lo),(x,y,lo+.022),.049,'steel',10)
    b(0,0,-.13,56.,51.,.252,'road')
    b(-2,10,.003,30.5,14.76,.018,'tile')
    for j in range(11):b(-17+j*3,10,.017,.115,14.766,.014,'terracotta')
    for j in range(6):b(-2,2.75+j*2.9,.018,30.21,.13,.014,'terracotta')
    b(-3,20.91,.03,40,6.87,.046,'court')
    for k in [-.92,.92]:b(-3,20+2*k,.063,39.929,.072,.016,'paper')
    for x in range(-20,21,4):
        _tree(u,u.b,u.m,x,18.32,11+3.2*sin(x))
    for y in range(1,16,4):_tree(u,u.b,u.m,-15.61,y,12+y/3)
    b(18.09,1.8,9.02,7.8,31,18.05,'mosaic')
    b(.31,-4.2,6.974,27.55,8.212,13.948,'cold')
    for i in range(5):
        z=.21+3.49*i
        for j in range(8):
            y=-10.7+j*3.53
            u.frame(14.165,y,z+1.828,3.01,1.91,True,4,'teal',False)
            b(14.145,y,z+1.833,.02,2.99,1.896,'window')
            if j%2:Unit.put(u,ac,14.151,y-1,z+.577,pi/2)
            if i<4:
                x=-11.97+j*3.44
                u.frame(x,-.04,z+1.83,2.971,1.921,n=4,glass=False)
                b(x,-.071,z+1.83,2.964,.027,1.91,'window')
        if i<4:
            b(.22,1.65,z-.113,27.58,3.52,.224,'mosaic')
            b(.22,3.41,z+.43,27.56,.144,.86,'mosaic')
            t((-13.54,3.41,z+1.15),(14.,3.41,z+1.15),.033,'steel')
            for j in range(39):post(-13.49+.719*j,z+.84,z+1.15,3.41)
            for j in range(7):b(-13.08+4.453*j,3.241,z+1.72,.41,.41,3.48,'mosaic')
    for y in [-7.64,1.688,11.46]:t((13.86,y,.111),(13.86,y,17.98),.076,'white')
    z=14.17
    b(-1.21,1.761,z-.117,25.8,3.653,.231,'grain')
    b(0,-.83,z+3.394,28.82,9.553,.233,'white')
    b(.1,3.521,z+3.16,28.702,.314,.366,'mosaic')
    for j in range(7):
        x=-13.44+4.494*j
        b(x,3.268,z+1.626,.369,.465,3.255,'mosaic')
        t((x+1.51,1.46,z+3.213),(x+1.51,1.46,z+3.273),.154,'white',18)
    b(-.82,3.44,z+.394,25.613,.184,.784,'mosaic')
    b(-.82,3.44,z+.807,25.67,.241,.055,'mosaic')
    t((-13.59,3.438,z+1.116),(11.96,3.438,z+1.116),.036,'steel',12)
    for i in range(40):post(-13.5+.65*i,z+.822,z+1.116,3.44)
    for x in (-11.614,-7.673,-3.731,.211,4.153,8.095,12.037):
        b(x,-.026,z+1.585,.67,.197,3.252,'white')
        if x<10 and x!=.211:
            u.frame(x+1.965,-.03,z+1.839,3.297,1.898,n=4,k='teal')
            b(x+1.965,-.026,z+.439,3.296,.189,.885,'mosaic')
            b(x+1.965,-.026,z+3.024,3.296,.189,.473,'white')
            if x>-7:b(x+1.965,-1.285,z+1.514,3.66,.103,3.292,'cloth')
    b(-10.17,-1.74,z-.123,4.45,3.478,.24,'grain')
    b(-7.709,-.168,z+1.634,.431,.117,.691,'cream')
    for i in (-1,1):
        b(-7.709,-.236,z+1.634+i*.147,.379,.062,.168,'navy')
        for k in range(9):b(-7.857+.036*k,-.267,z+1.61+.147*i,.019,.013,.073,'white')
    u.frame(-11.625,1.693,z+1.422,3.173,2.857,True,4,'teal')
    for k in [-1,1]:b(-11.626,1.69+k*.798,z+.41,.098,1.545,.813,'teal')
    t((-11.742,1.605,z+.914),(-11.507,1.605,z+.914),.041,'steel')
    for j in range(21):post(-13.327,z,z+1.1,.145+.151*j)
    t((-13.327,.142,z+1.1),(-13.327,3.19,z+1.1),.04,'steel')
    b(11.645,1.711,z+1.592,.171,3.174,3.235,'white')
    u.frame(11.54,1.62,z+1.131,1.42,2.258,True,2,'steel')
    for i in (-1,1):b(11.465,1.618+i*.352,z+.443,.036,.638,.842,'steel')
    Unit.put(u,ac,10.011,.147,z+.328)
    for j in range(25):
        def p(k):return 10.576+.49*cos(.25*k),.391+.036*sin(.5*k),z+.424+.374*sin(.25*k)
        t(p(j),p(j+1),.014,'cream',5)
    b(2.172,-2.79,z-.807,3.266,5.622,.225,'grain')
    for i in (-1,1):b(2.175+i*1.584,-2.706,z+1.116,.203,5.402,4.118,'mosaic')
    for j in range(5):
        y=-1.87+.376*j
        b(2.177,y,z-.707+.14*(j+.5),2.96,.375,.14*(j+1),'grain')
        b(2.177,y-.173,z-.715+.14*(j+1),2.96,.051,.022,'line')
    u.light(2,-2.16,z+3.05,146,2,3);u.light(-9.87,-1.66,z+3.05,83,2,2)
    u.join('高层外廊 · 转角、下沉地面和红格小院')

def grove(u):
    b=u.box;t=u.tube
    b(0,-3.34,-.151,39,20.01,.291,'lawn')
    b(0,-9.94,.219,39,12.41,.552,'road')
    b(0,1.78,-.047,3.94,8.68,.12,'stone')
    for i in range(4):
        b(0,-3.148-i*.276,.063*(i+1),4.81-.472*i,1.553-.347*i,.126*(i+1),'stone')
        b(0,-2.416-.515*i,.126*(i+1),4.85-.472*i,.044,.015,'line')
    for k in [-1,1]:
        b(k*7.614,-2.77,.198,10.619,.256,.415,'stone')
        b(k*7.614,-4.122,.507,10.018,2.335,.078,'lawn')
        for x in range(4,13,4):_tree(u,u.b,u.m,k*x,-3.985,7.98+1.14*cos(x))
    t((-2.963,-2.56,.36),(-2.963,-2.56,3.62),.049,'black')
    t((-2.963,-2.56,3.62),(-2.963,-2.56,3.827),.234,'lamp',12)
    cars=[me for me in bpy.data.meshes if me.name.startswith('~car') and len(me.polygons)]
    for i in range(8):
        b(-11.25+3*i,-10.98,.502,.046,5.651,.012,'white')
        if cars and i!=3:Unit.put(u,cars[i%len(cars)],-9.84+3*i,-11,.506,pi/2)
    b(4,3.721,-.056,14.625,1.61,.137,'stone',-.31)
    b(0,11.585,-.81,38.02,10.59,.159,'water')
    b(0,18.113,-.341,38.01,4.85,.715,'lawn')
    for i in range(32):
        x=-14.53+.913*i
        b(x,15.81,-.276,.91,.412,.668,'stone')
        if i%3==0:_tree(u,u.b,u.m,x,17.32,7.7)
        for j in range(2):
            _oval(u.b,(x,6.303+.621*j,-.174+u.rng.uniform(-.31,.143)),.67,.614,.679,u.m['rock'],7)
        if i%4==0:_tree(u,u.b,u.m,x,5.763,8.935+.992*sin(x))
    u.join('临水林地 · 碎石、台阶和树池')
def build(s):
    parent=bpy.data.collections.new('49 实拍待定位 · 题石、白砖廊和林地');s.collection.children.link(parent)
    m=palette();base=_palette()
    for k in ('window','hedge','iron','brown'):m[k]=base[k]
    m['mosaic']=base['tile'];m['cold']=base['blue']
    for k,v in {'rock':(.292,.254,.219),'lawn':(.145,.223,.057),'road':(.195,.186,.181),'water':(.028,.096,.069),
                'court':(.054,.296,.206),'terracotta':(.407,.145,.099),'cinnabar':(.476,.029,.017),'bronze':(.218,.084,.041)}.items():
        m[k]=mat('题石与院落 · '+k,v,.43 if k=='bronze' else .0,.171 if k=='water' else .5)
    for k,v in [('rock','池岸湖石'),('lawn','林地'),('road','雨后柏油')]:m[k]['sdz_surface']=v
    for key,fn in [('wstone',lambda u:facade(u,False)),('dstone',lambda u:facade(u,True)),('sills',sills),('parksteps',grove)]:
        fn(Set(parent,key,m))
    return dict(unplaced_units=4,rocks=2,linked_to_campus=False)
