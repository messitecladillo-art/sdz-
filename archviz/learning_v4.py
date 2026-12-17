"""Measured in metres. Detached sets retain the geometry we can see without
inventing a connection to a named building. Each has a single portable root.
Their offsets are a workbench, not an extension of the campus survey."""
from math import pi,cos,sin
import bpy,random
from streetlife import Parts,mat
from details_v2 import inscription,terrazzo

V4_TEXT='胸藏文墨虚若谷腹有诗书气自华基础实验室数码显微镜室生态教育课程基地江苏省探索科学奥秘造就创新人才沉浸实验空间提高创新能力教师办公室勤学善思进取用双文具思考书展青春华阅读书香科学活动室资料室'
VIEWS={}
PADS={}
def pad(key,title,refs,i):
    PADS[key]=(title,refs,(560+(i%5)*65,640+(i//5)*70,-90.))
def view(key,slug,title,eye,at,lens=22):
    def tr(a):return tuple(x+y for x,y in zip(a,PADS[key][2]))
    VIEWS[slug]=('实拍单元 · '+title,tr(eye),tr(at),lens)
pad('lab','实验室走廊及三种工位','P122 P145 P185 P189 P212 P222 P267 P306 P367 P369 V022',0)
view('lab','lab_walk','格栅吊顶和实验室门牌',(.065,11.99,1.47),(.57,5.42,1.58),21)
view('lab','lab_benches','实验台与水槽',(2.70,10.99,1.67),(6.4,7.85,.98),21)
view('lab','microscopy','显微镜、显示器与圆凳',(2.63,-5.01,1.62),(6.84,-8.22,1.16),22)
view('lab','lab_stair','白瓷砖与红扶手梯间',(.7,-12.6,1.64),(-1.15,-16.5,.88),21)
pad('eco','生态教育展墙','P130 P320 P356 P390',1)
view('eco','ecology','生态课程基地与蓝色展带',(-.91,4.16,1.58),(1.07,-2.9,1.49),19)
pad('office','旧教室改教研办公室','P032 P102 P105 P116 P170 P249 P255 P262 P305',2)
view('office','workroom','保留黑板的木地板办公室',(2.76,3.72,1.64),(-.6,-1.68,1.12),21)
pad('green','浅绿墙活动室','P022 P076 P357',3)
view('green','leaf_lamps','叶片灯与组合桌',(-3.26,3.98,1.47),(.16,-1.38,1.42),18)
pad('blue','双投影活动室','P334 P343',4)
view('blue','dual_projectors','双投影和环形吊顶',(-2.95,3.85,1.56),(.45,-2.0,1.55),19)
pad('reading','开放书角与玻璃拉门','P104 P167 P223 P245 P331',5)
view('reading','reading_corner','书柜、皮沙发和茶几',(-1.16,.54,1.43),(.1,-2.71,1.29),15.9)
pad('class','水磨石旧课室','P033 P056 P088 P308',6)
view('class','green_board','绿门课室和红色电子钟',(-2.8,3.94,1.55),(.35,-2.44,1.22),21)
pad('hall','长桌自习或集会空间','P314',7)
view('hall','study_hall','柱间连排长桌',(-6.56,5.13,1.62),(1.8,-2.1,1.17),22)
pad('archives','资料柜与办公用房','P010 P036 P321 P385',8)
view('archives','archive','资料室、一层办公室外',(-.24,5.72,1.45),(-.24,-.6,1.56),19)
view('reading','reading_glass','玻璃隔断外的阅览室',(-2.93,2.78,1.58),(.61,-2.71,1.2),22)
view('class','rear_motto','后板绿字与吊扇',(1.23,-2.9,1.63),(0,4.36,1.62),22)
view('archives','archive_rows','密集柜与玻璃柜门',(-1.96,4.65,1.57),(-5.57,-1.36,1.1),21)
def prepare(s):pass

def palette():
    classes={
    'white':(.75,.77,.756),'cream':(.69,.64,.52),'tile':(.72,.705,.64),'floor':(.352,.396,.39),'line':(.153,.152,.151),
    'black':(.015,.022,.024),'grille':(.052,.088,.132),'board':(.012,.083,.061),'wood':(.455,.247,.10),
    'oak':(.27,.16,.084),'door':(.234,.055,.027),'teal':(.032,.128,.119),'steel':(.41,.435,.439),'blue':(.011,.043,.29),
    'navy':(.012,.077,.155),'sea':(.034,.275,.427),'mist':(.46,.61,.65),'paper':(.858,.864,.821),'leaf':(.165,.366,.03),
    'green':(.314,.531,.091),'yellow':(.86,.396,.036),'red':(.58,.021,.012),'pink':(.797,.274,.223),'lamp':(.89,.932,1.),
    'stone':(.544,.526,.435),'brass':(.484,.288,.081),'cloth':(.33,.34,.306),'ink':(.053,.04,.031),'lcd':(.019,.054,.086),
    'bark':(.15,.09,.064),'velvet':(.027,.031,.04),'whiteboard':(.8,.792,.739),'marble':(.492,.404,.294),
    'sage':(.266,.356,.188),'evergreen':(.042,.158,.034),'gray':(.176,.222,.246),'glass':(.724,.83,.819)}
    m={k:mat('对照 · '+k,v,.72 if k in ('steel','brass') else 0,.23 if k in ('steel','floor','tile','teal','brass','velvet') else .52) for k,v in classes.items()}
    m['glass']['is_school_glass']=True
    for k in ('wood','oak','door','bark'):m[k]['sdz_surface']='旧木'
    for k in ('stone','marble'):m[k]['sdz_surface']='天然石材'
    m['grain']=terrazzo('对照 · 白水磨石')
    for k,p in [('lamp',5.),('lcd',.85)]:
        bs=m[k].node_tree.nodes.get('Principled BSDF')
        bs.inputs['Emission Color'].default_value=m[k].diffuse_color;bs.inputs['Emission Strength'].default_value=p
    return m

class Set:
    def __init__(self,parent,key,m):
        title,refs,self.xyz=PADS[key]
        root=bpy.data.objects.new('定位待核 · '+title,None)
        self.col=bpy.data.collections.new('实拍单元 · '+title);parent.children.link(self.col)
        self.col.objects.link(root)
        x,y,z=self.xyz;root.location=(x-150,213-y,z)
        root['reference_ids']=refs;root['registration']='局部相对尺度，场外工作台坐标不表示校内位置'
        root['unit_key']=key;root.empty_display_type='PLAIN_AXES';root.empty_display_size=.35
        self.root=root;self.m=m;self.key=key;self.b=Parts();self.title=title
        self.rng=random.Random(156+sum(map(ord,key)))
    def join(self,name,bevel=False):
        ob=bpy.data.objects.new(name,self.b.mesh(name));self.col.objects.link(ob)
        ob.parent=self.root;ob['unit_mesh']=self.key
        ob['arch_no_bevel']=not bevel;ob['sdz_bevel']=bevel
        self.b=Parts()
        return ob
    def box(self,x,y,z,w,d,h,k,a=0):self.b.box(x,y,z,w,d,h,self.m[k],a)
    def tube(self,p,q,r,k,n=9):self.b.tube(p,q,r,self.m[k],n)
    def word(self,txt,x,y,z,w,h,k='blue',normal=(0,1,0)):
        o=inscription(self.col,txt,(x+150,y+213,z),w,h,self.m[k],normal,depth=.004)
        o.parent=self.root
    def light(self,x,y,z,watts=190,w=4,d=3):
        a=bpy.data.lights.new('反射光 · '+self.title,'AREA')
        a.shape='RECTANGLE';a.size=w;a.size_y=d;a.energy=watts;a.color=(1.,.938,.84)
        o=bpy.data.objects.new(a.name,a);self.col.objects.link(o);o.location=(x,-y,z)
        o.parent=self.root;o.visible_transmission=False;o.visible_glossy=False
    def tile(self,x,y,z,w,d,k='tile',sz=.6):
        b=self.box;b(x,y,z-.077,w,d,.15,k)
        for i in range(1,round(w/sz)):b(x-w/2+i*sz,y,z-.001,.0035,d,.002,'line')
        for i in range(1,round(d/sz)):b(x,y-d/2+i*sz,z-.001,w,.0035,.002,'line')
    def frame(self,x,y,z,w,h,side=False,n=4,k='teal',glass=True):
        def sl(dx,dz,l,d,t,col):self.box(x if side else x+dx,y+dx if side else y,z+dz,d if side else l,l if side else d,t,col)
        for sign in [-1,1]:sl(0,sign*h/2,w,.104,.056,k)
        for i in range(n+1):sl((i/n-.5)*w,0,.052,.082,h,k)
        sl(0,h*.244,w,.078,.045,k)
        if glass:sl(0,0,w-.012,.011,h-.024,'glass')
    def drape(self,x,y,k='cloth'):
        for i in range(15):
            self.box(x+.042*sin(i*pi*.5),y+i*.052,1.95,.026,.086,2.59,k,.9 if i%2 else -.9)
    def shell(self,kind='grain',w=8,d=9,h=3.55,curtain='cream',wall='white',double=False):
        b=self.box
        if kind=='timber':
            for i in range(40):b((i-19.5)*w/40,0,-.047,w/40-.002,d,.094,'wood')
        else:self.tile(0,0,0,w,d,kind,1.2 if kind=='grain' else .6)
        b(0,0,h+.072,w,d,.144,'white')
        for sign in [-1,1]:
            b(0,sign*(d/2+.08),h*.5,w+.3,.16,h,wall if sign<0 else 'white')
            b(0,sign*(d/2-.014),.06,w,.028,.12,'ink')
            x=sign*(w*.5+.068)
            if sign<0 and not double:
                b(x,0,h/2,.136,d,h,wall);b(x+.092,d*.33,1.13,.054,1.16,2.26,'door')
                b(x+.13,d*.33,1.65,.024,.77,.65,'teal');b(x+.17,d*.33-.42,1.03,.095,.15,.034,'steel')
                continue
            b(x,0,.419,.136,d,.838,'tile');b(x,0,h-.155,.136,d,.31,'white')
            for i in range(3):
                y=d*(i-1)/3
                for t in [-1,1]:b(x,y+t*(d/6-.067),2,.14,.134,2.34,'white')
                self.frame(x,y,(h+.53)*.5,d/3-.265,h-1.15,True)
                if curtain:self.drape(x-sign*.25,y-d/6+.08,curtain)
            b(x-sign*.19,0,.858,.19,d,.043,'stone')
            b(sign*(w/2+8),0,-.64,15.8,42,.4,'sage')
            for i in range(7):
                ax=sign*(w/2+self.rng.uniform(4.5,10));ay=self.rng.uniform(-10,10)
                self.tube((ax,ay,-.55),(ax+.12,ay,3.2),.117,'bark')
                for j in range(20):
                    a=self.rng.random()*6.28;l=self.rng.uniform(.3,1.8);z=self.rng.uniform(1.8,5)
                    self.tube((ax+l*cos(a),ay+l*sin(a),z),(ax+.6*l*cos(a),ay+.6*l*sin(a),z+.97),.68,self.rng.choice(['leaf','sage','evergreen']),6)
        self.light(-1.66,0,h-.33,265,4,d*.75)
        self.light(1.86,-.8,h-.34,118,2,4)
    def tubes(self,w=8,d=9):
        for x in [-w*.32,0,w*.32]:
            for y in [-d*.33,0,d*.33]:
                self.box(x,y,3.468,1.37,.2,.068,'steel')
                for t in [-.052,.052]:self.box(x,y+t,3.422,1.26,.038,.036,'lamp')
    def board(self,y=-4.5):
        b=self.box;b(0,y+.065,1.82,5.46,.122,1.49,'ink')
        for i in range(4):b((i-1.5)*1.34,y+.137,1.82,1.323,.052,1.38,'board')
        b(0,y+.184,1.1,5.48,.118,.044,'steel')
        for n in range(12):b(self.rng.uniform(-2,2),y+.226,1.13,.042,.01,.01,'paper')
    def pc(self,x,y,z):
        b=self.box
        b(x,y,z+.016,.264,.175,.032,'black');b(x,y,z+.165,.057,.056,.30,'steel')
        b(x,y-.022,z+.332,.535,.058,.334,'black');b(x,y+.009,z+.337,.501,.008,.29,'lcd')
        b(x,y+.24,z+.017,.437,.159,.028,'black')
        for j in range(5):b(x,y+.18+.026*j,z+.034,.412,.021,.009,'gray')
        b(x+.327,y+.22,z+.027,.064,.104,.05,'black')
    def stool(self,x,y,k='teal'):
        self.tube((x,y,.435),(x,y,.47),.164,k,18)
        for j in [-1,1]:
            for v in [-1,1]:self.tube((x+j*.118,y+v*.12,.015),(x+j*.082,y+v*.084,.44),.016,'steel')
    def pile(self,x,y,z,n=5):
        for i in range(n):
            a=self.rng.uniform(-.18,.18)
            self.box(x,y,z+.009+i*.018,.217,.29,.016,'paper',a)
            self.box(x,y,z+.017+i*.018,.223,.292,.003,self.rng.choice(['cream','blue','pink','teal','paper']),a)
    def plant(self,x,y,z,r=.1):
        self.tube((x,y,z),(x,y,z+r*1.52),r,'white',16)
        for i in range(11):
            t=2*pi*i/11;l=r*self.rng.uniform(1.03,2.37)
            self.tube((x,y,z+1.46*r),(x+l*cos(t),y+l*sin(t),z+self.rng.uniform(2.1,4.1)*r),r*.265,'evergreen' if i%3 else 'leaf',5)

def lab(u):
    b=u.box;t=u.tube
    u.tile(4.6,0,0,12.25,24.45,'floor',1.2)
    b(4.6,0,3.69,12.25,24.56,.20,'white')
    for i in range(11):b(-1.48+i*.296,0,3.131,.038,24.2,.138,'grille')
    for i in range(59):b(0,-12+i*.414,3.15,3.,.035,.10,'grille')
    b(0,0,3.358,3,24.2,.105,'black')
    for i in range(9):
        y=(i-4)*2.84;t((0,y,3),(0,y,3.08),.122,'lamp',20)
        if i%2==0:u.light(0,y,2.88,68,1.51,2.6)
    for i in range(3):
        y=8-i*8
        for j in (-1,1):
            x=1.5*j
            a=.889 if j==1 else 0
            for cy,leny in [(y-.535,6.93),(y+3.982,.035)] if a else [(y,7.98)]:
                for h,z,k in ((1.42,.71,'tile'),(2.172,2.506,'white')):
                    if j<0 and k=='white':
                        for v in [-1,1]:b(x,cy+v*2.8,z,.153,2.385,h,k)
                        b(x,cy,3.218,.154,3.224,.745,k);u.frame(x,cy,2.13,3.2,1.42,True,3,'steel')
                    else:b(x,cy,z,.15,leny,h,k)
            if j==1:
                b(x,y+3.47,2.946,.17,1.053,1.293,'white')
                for off in [2.953,3.958]:b(x,y+off,1.145,.227,.072,2.29,'door')
                b(x,y+3.45,2.26,.227,1.08,.086,'door')
                b(x+.45,y+2.997,1.11,.93,.068,2.21,'door',.032)
                b(x+.834,y+3.085,.978,.133,.094,.035,'brass')
                b(1.261,y+3.035,2.14,.286,.058,.68,'blue')
                b(1.26,y+3.068,2.076,.24,.014,.501,'paper')
                u.word(str(301+2*i),1.261,y+3.069,2.405,.208,.071,'white')
                tag=('基础实验室','实验室','数码显微镜室')[i]
                for ix,c in enumerate(tag):u.word(c,1.26,y+3.078,2.27-ix*.076,.062,.065)
            else:
                yy=y+2.89;b(x+.094,yy,2.034,.056,2.014,1.07,'teal');b(x+.13,yy,2.034,.028,1.956,.999,'paper')
                b(x+.146,yy,2.399,.011,1.866,.10,'board')
                for ix in range(5):b(x+.15,yy-.42,2.22-ix*.098,.011,.78,.022,'gray')
                for ix in range(4):b(x+.15,yy+.253+ix*.186,1.906+ix*.076,.016,.153,.46,'mist' if ix%2 else 'sea')
        for sy in [-1,1]:b(6.144,y+sy*3.966,1.83,9.12,.068,3.67,'white')
        for z,h in [(.43,.86),(3.34,.48)]:b(10.61,y,z,.168,8,h,'tile')
        for j in range(3):
            v=y+(j-1)*2.625
            u.frame(10.61,v,1.98,2.618,2.24,True,3,'steel');u.drape(10.29,v-1.22,'cloth')
            b(6.11,v,3.514,8.85,.055,.075,'steel')
            for ax in [3.63,6.12,8.62]:b(ax,v,3.461,1.22,.306,.058,'lamp')
        b(6.18,y-3.861,1.882,4.62,.106,1.51,'board')
        u.light(5.48,y,3.28,322,5.51,5)
    b(0,12.144,1.7,3.143,.15,3.4,'white')
    for k in range(24):
        x=14.8+u.rng.random()*3.6;y=u.rng.uniform(-14,14)
        t((x,y,-2.6),(x,y,3.3),.126,'bark')
        for i in range(8):
            a=2*pi*i/8; z=u.rng.uniform(.3,4.2);t((x,y,z),(x+1.32*cos(a),y+1.32*sin(a),z+.68),.752,u.rng.choice(['leaf','sage','evergreen']),6)
    u.join('蓝格栅 · 三间门牌与侧窗')
    for ri,y in enumerate([8,0,-8]):
        for j in range(3):
            cy=y+(j-1)*2.203
            for i in [-1,1]:
                x=6.13+i*1.756
                b(x,cy,.401,2.74,.873,.77,'white');b(x,cy,.812,2.85,.997,.062,'teal' if ri!=1 else 'gray')
                b(x,cy+.446,.432,2.72,.03,.617,'cream')
                b(x,cy+.462,.523,2.65,.02,.013,'steel')
                if ri==0:
                    sx=x+.911
                    b(sx,cy,.846,.591,.393,.017,'steel');b(sx,cy,.856,.486,.328,.015,'black')
                    t((sx,cy-.249,.838),(sx,cy-.249,1.228),.017,'black')
                    for l in range(12):
                        def arc(j):return (sx,cy-.137-.112*cos(j*pi/12),1.228+.112*sin(j*pi/12))
                        t(arc(l),arc(l+1),.016,'black')
                    t(arc(12),(sx,cy-.025,1.145),.017,'black')
                    b(x,cy-.409,.995,2.788,.137,.302,'white')
                    for off in [-.92,-.44,.03,.53]:b(x+off,cy-.33,1.004,.114,.038,.084,'steel')
                if ri==2:
                    for px in (x-.65,x+.71):
                        u.pc(px+.166,cy-.157,.843)
                        a=px-.341;b(a,cy+.111,.885,.242,.271,.081,'black')
                        t((a,cy,.891),(a,cy,1.229),.042,'cream')
                        b(a,cy+.104,1.064,.233,.157,.033,'black')
                        t((a,cy+.13,1.138),(a,cy+.13,1.27),.059,'ink')
                        t((a,cy,1.22),(a,cy+.151,1.366),.05,'gray')
                        for sig in [-1,1]:t((a+.035*sig,cy+.14,1.36),(a+.051*sig,cy+.221,1.395),.019,'black')
                for off in [-.69,.69]:u.stool(x+off,cy+.772,'teal' if ri else 'ink')
    u.join('六组水槽高颈龙头 · 计算机显微镜与实验凳',True)
    u.tile(0,-13.24,0,5.2,2.03,'floor')
    b(-2.66,-16.47,.89,.166,8.62,5.52,'white');b(2.66,-16.47,.89,.166,8.62,5.52,'white')
    b(0,-16.47,3.683,5.31,8.62,.155,'white')
    b(0,-19.61,-1.83,5.24,2.318,.18,'floor');u.frame(0,-20.73,.896,5.18,5.14,False,6,'steel')
    for sx in [-1,1]:
        for j in range(12):
            cy=-14.46-j*.344;z=(j+1)*.145*sx
            b(sx*1.29,cy,z-.11,2.49,.346,.22,'floor')
            b(sx*1.29,cy+.165,z-.018,2.49,.02,.033,'line')
            t((sx*.137,cy,z),(sx*.137,cy,z+.916),.021,'steel')
        t((sx*.137,-14.27,.92+.07*sx),(sx*.137,-18.405,.92+1.811*sx),.051,'door')
    u.light(0,-15.3,3.22,151)
    u.join('实验梯间 · 双跑红扶手与通高窗')

def ecology(u):
    b=u.box;t=u.tube;u.shell('tile',13.8,9,3.8,None)
    for a in [-1,1]:
        x=a*2.778
        b(x,-3.96,1.86,.434,1.05,3.719,'brass')
        b(x,-3.427,1.86,.312,.024,3.712,'steel')
        for i in range(4):b(x,-3.403,.4+i*.89,.408,.016,.016,'line')
    b(0,-4.389,1.856,5.27,.182,3.68,'stone');b(0,-4.282,3.364,4.67,.126,.04,'black')
    for x in [-1.82,0,1.82]:t((x,-4.214,3.34),(x,-4.102,3.064),.071,'black')
    for i in range(67):
        x=(i-33)*.078
        b(x,-4.274,1.124+.21*sin(x*1.234),.079,.053,.32,'sea')
        b(x,-4.268,.912+.21*sin(x*1.234),.079,.035,.109,'navy')
    t((-1.53,-4.255,2.03),(-1.53,-4.185,2.03),.701,'sea',44)
    for j in range(4):
        for i in range(29):
            def pt(i):return (-1.53+(.78+j*.054)*cos(i*.159+.41),-4.152,1.84+.17*cos(i*.159+.41)+(.232+j*.043)*sin(i*.159+.41))
            t(pt(i),pt(i+1),.014,'mist',5)
    u.word('ECOLOGICAL',.738,-4.227,2.65,2.49,.224,'white')
    u.word('江苏省生态教育',.738,-4.227,2.194,2.752,.344,'ink')
    u.word('课程基地',1.221,-4.227,1.725,1.692,.331,'ink')
    for sig in [-1,1]:
        x=4.894*sig
        for i in range(14):b(x-1.63+i*.247,-4.446,1.68,.035,.058,2.636,'wood')
        for i in range(36):b(x+(i-17.5)*.106,-4.39,.51+.174*sin(.153*i),.109,.077,.423,'navy')
        if sig==1:
            for i in range(5):
                px=x+(i-2)*.729
                b(px,-4.344,1.739,.639,.058,1.54,'blue');b(px,-4.305,1.739,.602,.026,1.481,'paper')
                for j in range(19):b(px,-4.288,2.341-j*.061,.48 if j%4 else .393,.012,.017,'gray')
        else:
            for i in range(5):
                px=x+(i-2)*.713;z=1.821+.411*sin(1.54*i)
                t((px,-4.4,z),(px,-4.257,z),.352,'navy',6);t((px,-4.246,z),(px,-4.225,z),.304,'mist',6)
                for q in range(4):b(px-.135+q*.089,-4.211,z,.069,.016,.32-.041*q,'teal',.18)
        for i,txt in enumerate(('沉浸实验空间','提高创新能力') if sig==1 else ('探索科学奥秘','造就创新人才')):
            u.word(txt,x+1.808*(i-.5),-4.35,2.964,1.64,.217,'navy')
    u.join('玻璃覆面课程标识 · 镜柱、波浪展带和六角相框')

def chair(u,x,y,k='velvet',base=0):
    b=u.box;t=u.tube
    b(x,y,.45,.401,.419,.054,k);b(x,y+.199,.678,.401,.044,.403,k)
    for a in [-1,1]:
        if base:
            t((x+a*.157,y+.154,.772),(x+a*.157,y+.154,.427),.017,'steel')
            for v in [-1,1]:t((x+a*.188,y+v*.179,0),(x+a*.161,y+v*.14,.43),.018,'steel')
        else:
            t((x+a*.221,y-.13,.39),(x+a*.221,y-.13,.645),.014,'steel')
            b(x+a*.221,y,.645,.044,.314,.033,'black')
    if not base:
        t((x,y,.051),(x,y,.43),.039,'steel')
        for j in range(5):
            v=j*2*pi/5;ax=x+.302*cos(v);ay=y+.302*sin(v)
            t((x,y,.115),(ax,ay,.056),.017,'black');t((ax,ay,.025),(ax,ay,.065),.031,'black')

def clock(u,y,z):
    t=u.tube;t((0,y,z),(0,y+.073,z),.194,'ink',24);t((0,y+.073,z),(0,y+.084,z),.169,'paper',24)
    for h in range(12):
        a=h*pi/6;t((.137*cos(a),y+.091,z+.137*sin(a)),(.156*cos(a),y+.091,z+.156*sin(a)),.005,'ink',5)
    t((0,y+.095,z),(-.112,y+.095,z-.069),.007,'black');t((0,y+.095,z),(.078,y+.095,z-.044),.009,'black')

def fan(u,x,y):
    t=u.tube;t((x,y,3.54),(x,y,3.026),.024,'steel');t((x,y,2.946),(x,y,3.046),.157,'cream',16)
    for j in range(3):
        a=2*pi*j/3;u.box(x+.467*cos(a),y+.467*sin(a),2.993,.68,.137,.026,'steel',a)

def office(u):
    b=u.box;u.shell('timber');u.tubes();u.board();clock(u,-4.48,2.914)
    for yy in [-2.27,2.27]:fan(u,0,yy)
    u.join('旧教室 · 板墙、木地面和吊扇')
    for j in range(3):
        y=2.164*(j-1)
        for i in range(4):
            x=(i-1.5)*1.404+(-.24 if i<2 else .24)
            b(x,y,.756,1.378,.763,.053,'white')
            for a in [-1,1]:b(x+.642*a,y,.374,.055,.712,.727,'oak')
            b(x-.408,y+.085,.354,.376,.508,.68,'ink')
            for q in range(3):
                b(x-.408,y+.354,.147+q*.212,.351,.046,.195,'oak');b(x-.408,y+.386,.184+q*.212,.13,.034,.012,'steel')
            for axis in (0,1):
                px=x if axis==0 else x-.692
                py=y-.412 if axis==0 else y
                def part(z,w,h,k):
                    b(px,py,z,w if axis==0 else .035,.035 if axis==0 else w,h,k)
                width=.817 if axis else 1.378
                part(.555,width,.611,'gray');part(1.095,width,.458,'glass')
                for n in range(7):
                    dx=.027 if axis==0 else 0
                    b(px+(.022 if axis else 0),py+dx,.906+n*.061,.008 if axis else width,.009 if not axis else width,.023,'mist')
                for z in [.84,1.337]:part(z,width,.049,'steel')
                b(px-(0 if axis else width*.49),py+(.405 if axis else 0),1.08,.046,.046,.543,'steel')
            u.pc(x-.052,y-.126,.782);chair(u,x+.122,y+u.rng.uniform(.571,.869))
            u.pile(x+.438,y+.173,.782,u.rng.randrange(4,13))
            if i==j or i==j+1:u.plant(x-.501,y-.215,.788,.077)
            for q in range(6):
                h=u.rng.uniform(.251,.345)
                b(x+.336+q*.044,y-.226,.783+h/2,.041,.239,h,u.rng.choice(['red','navy','mist','paper','cream']))
    for j in range(6):
        x=u.rng.choice([-3.447,3.443]);y=j*1.193-3.31
        b(x,y,.238,.561,.5,.476,'wood');b(x,y+.257,.26,.26,.012,.112,'paper');u.pile(x,y,.478,8)
    u.join('铝框条纹玻璃工位 · 十二张办公桌及书册')

def activity(u,blue):
    b=u.box;t=u.tube;u.shell('floor' if blue else 'timber',wall='navy' if blue else 'green')
    for i in range(49):b(0,(i-24)*.184,3.437,8,.114,.213,'black')
    if blue:
        for r in [2.45,2.68,3.217]:
            for i in range(52):
                a=2*pi*i/52;b(r*cos(a),r*sin(a),3.214,.146,r*.125,.102,'white',a)
        for x in [-1.014,1.014]:
            b(x,-4.429,1.914,2.028,.102,1.504,'ink');b(x,-4.358,1.914,1.958,.056,1.412,'whiteboard')
            b(x,-4.185,2.97,.448,.551,.173,'steel');b(x,-3.902,2.93,.197,.038,.107,'black')
        for i in range(25):b((i-12)*.318,-4.454,.52,.314,.046,1.04,'wood')
    else:u.board();clock(u,-4.44,2.884)
    for x in [-1.93,1.93]:
        for y in [-2.415,0,2.415]:
            t((x,y,3.057),(x,y,3.276),.732,'white',36);t((x,y,3.043),(x,y,3.056),.676,'lamp',36)
            for i in range(3):
                a=i*2*pi/3
                for q in range(15):
                    l=(q+1)*.031;w=.147*sin((q+1)*pi/16)**.7
                    b(x+l*cos(a),y+l*sin(a),3.035,.033,w,.01,'yellow' if blue else 'leaf',a)
    for i in range(3):
        for j in range(3):
            x=(i-1)*2.328;y=.37+(j-1)*2.431
            for v in [-1,1]:
                cy=y+v*.314
                b(x,cy,.748,1.65,.617,.047,'tile' if blue else 'cream')
                for a in [-1,1]:
                    for c in [-1,1]:t((x+a*.734,cy+c*.236,.02),(x+a*.734,cy+c*.236,.729),.033,'white')
                chair(u,x+(.232 if j%2 else -.26),y+v*.943,'yellow' if (j+i+v)%3==0 else 'red',True) if v==1 else None
            if blue and i!=1:u.pile(x,y+.17,.772)
            if i!=2:chair(u,x+1.,y,'yellow' if j%2 else 'red',True)
    u.join('环带吊顶、成对投影与移动课桌' if blue else '叶片圆灯、条栅和双色组合桌')

def reading(u):
    b=u.box;u.shell('stone',8,9,3.55,None);u.tubes()
    u.frame(-.57,.811,2.15,6.801,2.572,False,7,'black')
    b(-.57,.811,.43,6.84,.104,.86,'tile')
    # An open bay in front of the camera looks in through real panes.
    for side in [0,1]:
        def cabinet(x,y,z,w,d,h,k):
            if side:b(y+.5,x-.61,z,d,w,h,k)
            else:b(x,y,z,w,d,h,k)
        cabinet(0,-4.422,1.105,6.692,.102,2.21,'oak')
        for i in range(10):cabinet((i-4.5)*.73,-4.173,1.105,.041,.44,2.21,'oak')
        for q in range(6):
            z=.352+q*.367
            cabinet(0,-4.178,z,6.63,.429,.038,'oak')
            if q==5:break
            for i in range(9):
                for j in range(u.rng.randrange(1,12)):
                    h=u.rng.uniform(.209,.312)
                    cabinet((i-4)*.73-.28+j*.056,-4.113,z+.017+h/2,.052,.226,h,u.rng.choice(['paper','cream','wood','red','mist','navy','board','gray']))
        cabinet(0,-4.149,.158,6.623,.37,.314,'oak')
    u.word('胸藏文墨虚若谷 腹有诗书气自华',0,-4.466,2.654,5.97,.26,'black')
    for x,y,w,a in [(0,-3.404,2.144,0),(-2.08,-1.811,1.51,-pi/2),(2.08,-1.811,1.51,pi/2)]:
        def sofa(dx,dy,z,w,d,h,k):
            b(x+dx*cos(a)-dy*sin(a),y+dx*sin(a)+dy*cos(a),z,w,d,h,k,a)
        sofa(0,0,.246,w,.783,.312,'oak');sofa(0,0,.407,w-.1,.714,.15,'velvet')
        sofa(0,-.352,.602,w,.152,.619,'velvet')
        for j in [-1,1]:sofa(j*(w*.5-.074),0,.511,.146,.822,.47,'velvet')
    for z in [.139,.483]:b(0,-1.693,z,1.535,.83,.077,'ink')
    for v in [-1,1]:b(v*.696,-1.693,.29,.124,.815,.34,'oak')
    u.plant(0,-1.683,.521,.117);u.pile(.511,-1.614,.524,2)
    u.join('开放书架 · 沙发组与黑框分格窗',True)

def seating(u,hall=False):
    b=u.box;t=u.tube
    if hall:
        u.shell('timber',15,12,3.55,None,double=True);u.tubes(14,12)
        for x in [-3.61,3.61]:
            for y in [-3.65,.12,3.65]:
                b(x,y,1.752,.531,.531,3.508,'white');b(x,y,.57,.55,.55,1.14,'wood')
            u.light(x,0,3.13,273,4,7)
            b(x,0,3.379,.531,12,.342,'white')
    else:
        u.shell('grain',double=True,curtain=None);u.tubes();u.board()
        b(0,-4.39,2.878,.918,.126,.358,'black');u.word('16：40',0,-4.307,2.882,.712,.21,'red')
        b(0,-3.584,.525,1.72,.741,1.05,'wood')
        b(0,-3.584,1.08,1.85,.827,.067,'cream')
        for y in [-1.84,2.08]:fan(u,0,y)
        for i in range(3):u.word(('勤学','善思','进取')[i],(i-1)*1.36,4.467,2.81,.77,.303,'board',(0,-1,0))
        b(0,4.391,1.68,5.43,.15,1.39,'board')
    for j in range(7 if hall else 6):
        for i in range(6):
            x=((i-2.5)*2.108 if hall else (i-2.5)*.958+(.149 if i%2==0 else -.149))
            y=(j-3)*1.426 if hall else j*1.002-2.112
            w=1.954 if hall else .631
            b(x,y,.768,w,.49,.049,'wood');b(x,y-.214,.499,w-.046,.048,.52,'oak')
            for a in [-1,1]:
                b(x+a*(w/2-.028),y,.377,.043,.454,.753,'wood')
            b(x,y,.538,w,.441,.032,'wood')
            for a in ([-.536,.536] if hall else [0]):
                chair(u,x+a,y+.409+u.rng.uniform(-.041,.063),'wood',True)
    u.join('梁跨与长条木桌' if hall else '四联绿板 · 五金管椅与电子钟')

def archives(u):
    b=u.box;u.tile(0,0,0,16,12)
    b(0,0,3.376,16,12,.152,'white')
    for x in [-8.,8.]:u.frame(x,0,1.69,12,3.318,True,9,'teal')
    b(0,6,1.682,16,.134,3.36,'white')
    for sig in [-1,1]:b(sig*4.55,-6,1.682,6.9,.134,3.36,'white')
    u.frame(0,-6,1.681,2.26,3.36,False,3,'steel')
    for x in [-1.371,1.371]:
        for y,l in [(-4.95,2.1),(0,5.4),(4.948,2.104)]:
            b(x,y,.605,.166,l,1.21,'tile');b(x,y,2.239,.166,l,2.07,'white')
        for y in [-3.3,3.3]:
            b(x,y,2.778,.154,1.2,1.043,'white')
            u.frame(x,y,1.125,1.209,2.261,True,1,'white',False)
            b(x*.879,y+.56,2.157,.281,.069,.614,'blue');b(x*.879,y+.599,2.081,.269,.014,.452,'paper')
            u.word('105' if x<0 else '106',x*.879,y+.6,2.373,.218,.1,'paper')
            for i,c in enumerate('教师办公室' if x<0 else '资料室'):u.word(c,x*.879,y+.608,2.249-.08*i,.068,.074)
    for i in range(6):
        x=-7.34+i*.937;b(x,-.41,1.214,.654,4.162,2.42,'steel' if i<4 else 'oak')
        for j in range(4):
            y=-1.925+j*1.015;b(x+.343,y,1.32,.026,.966,1.88,'glass')
            for n in range(5):b(x+.359,y,.504+.347*n,.032,.936,.017,'black')
        b(x,1.71,1.384,.369,.058,.143,'paper')
    b(4.719,0,.012,6.524,11.98,.02,'navy')
    for i in range(4):u.drape(7.843,i*2.28-4.72,'navy')
    for i in [-1,1]:
        for j in [-1,0,1]:
            x=4.728+i*1.363;y=j*2.946
            b(x,y,.749,1.988,.84,.062,'oak')
            for q in [-1,1]:b(x+q*.904,y,.372,.112,.771,.74,'oak')
            u.pc(x,y,.782);u.pile(x+.619,y,.782,10);chair(u,x,y+.719)
    for x in [-4.73,0,4.73]:
        u.light(x,0,3.087,194,2.38,8)
        for y in [-4,-2,0,2,4]:u.tube((x,y,3.202),(x,y,3.286),.146,'lamp',14)
    u.join('排柜、蓝地办公用房及白瓷墙裙')

def build(s):
    parent=bpy.data.collections.new('41 实拍待定位 · 实验、教研与阅读');s.collection.children.link(parent)
    m=palette()
    for key,fn in [('lab',lab),('eco',ecology),('office',office),('green',lambda u:activity(u,False)),('blue',lambda u:activity(u,True)),('reading',reading),('class',seating),('hall',lambda u:seating(u,True)),('archives',archives)]:
        fn(Set(parent,key,m))
    return dict(suites=9,lab_taps=6,microscopes=12,office_desks=12,linked_to_campus=False)
