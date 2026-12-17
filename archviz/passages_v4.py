"""Short, unregistered passage sets. Do not infer a storey or a building from repeated tile patterns."""
from math import sin,cos,pi
import bpy
from learning_v4 import Set,palette,PADS
from streetlife import mat

V4_TEXT='女洗手间男盥洗室党务校务公开栏教学成果公示'
VIEWS={}
def unit(key,i,title,refs):
    PADS[key]=(title,refs,(560.+i%5*65,995.+70*(i//5),-90.))
def shot(key,slug,title,a,b,l=21):
    def tr(q):return tuple(x+y for x,y in zip(q,PADS[key][2]))
    VIEWS[slug]=('实拍单元 · '+title,tr(a),tr(b),l)
unit('cross',0,'黑铁交叉栏杆和折返梯','P048 P049 P080 P161 P242 V004 V018 V026')
shot('cross','cross_stair','铁花扶手与高窗',(1.11,3.373,1.42),(.24,-1.38,1.67),22)
unit('stonehall',1,'横纹石材电梯厅','P053 P315 P382 P393')
shot('stonehall','lift','石材厅、双电梯与吊灯',(.74,4.45,1.55),(-.66,-2.38,1.51),22)
shot('stonehall','stone_stair','玻璃栏板和黑扶手',(-.41,.73,1.55),(4.67,1.39,1.76),21)
unit('walk',2,'外走道和展板连廊','P007 P011 P021 P062 P085 P089 P111 P115 P121 P129 P138 P154 P180 P190 P193 P205 P276 P299 P309 P332 P362 V008 V025')
shot('walk','open_walk','白圆柱与不锈钢栏杆',(.49,9.4,1.57),(-.37,-3.07,1.41),22)
shot('walk','notice_walk','水磨石地与宣传窗',(-.25,-8.72,1.56),(.58,-1.9,1.48),23)
unit('grate',3,'楼顶平台和格栅门','P073 P091 P128 P248 P288 P290 P311 P346 P372 P376 V029')
shot('grate','roof_walk','弧檐下的露台与高护栏',(-.48,3.97,1.56),(-.2,-3.5,1.47),21)
shot('grate','third_floor','三楼铁栅门',(.71,9.81,1.54),(-.2,5.11,1.37),22)
unit('wash',4,'木纹隔板与盥洗台','P006 P204 P284 P296 P365 V035')
shot('wash','basins','低窗和木隔间',(-1.32,4.58,1.52),(.2,-.61,1.2),19)
shot('wash','wash_square','独立台盆与不锈钢龙头',(-.64,-2.83,1.477),(.793,-4.226,1.012),22)
unit('old',5,'白墙裙、顶层梯与杂物','P001 P024 P052 P071 P099 P243 P264 P282 P289 P300 P301 P322 P340 P361 P394 V016')
shot('old','old_end','管线和端厅护栏',(-.32,7.45,1.62),(.02,1.66,1.46),21)
shot('old','attic','钢制顶梯与采光窗',(-1.92,-2.01,1.56),(.74,-5,1.74),21)
unit('case',6,'木饰边走廊和文化展览','P031 P074 P075 P142 P199 P211 P224 P231 P294 P316 V009 V028 V035')
shot('case','exhibit','格栅顶与校史展板',(-.69,1.85,1.63),(.93,-3.88,1.53),21)
shot('case','wainscot','木墙裙和挂画',(.5,11.03,1.58),(-.72,5.66,1.49),23)
unit('bridge',7,'封窗连廊与门廊公示窗','P005 P044 P054 P119 P202 P213 P224 P304 V025 V033')
shot('bridge','enclosed','深色窗框与窗下护栏',(-.31,8.71,1.56),(.04,-4.98,1.48),24)
shot('bridge','bulletin','入口、公开栏和白框门',(.23,-8.82,1.58),(-.1,-5.04,1.57),18)
unit('saying',8,'英文踏步与管椅课室','V001 V030 V032')
shot('saying','english_steps','踏步上的英文格言',(.07,2.55,1.251),(.08,-.94,.831),23)
def sayings(u):
    b=u.box;t=u.tube
    u.tile(0,2.19,0,3.6,2.9,'grain')
    lines=['Like a rat in a hole','Fools grow without watering','Like knows like','More haste, less speed','Still waters run deep','Friends must part',"Fool's haste is no speed",'Good wine needs no bush']
    for i,txt in enumerate(lines):
        y=.548-.378*i;z=.173*(i+1)
        b(.094,y,z-.092,2.558,.382,.184,'stone')
        b(.094,y+.191,z-.087,2.451,.011,.138,['sea','teal','blue','mist','pink','yellow','sea','red'][i])
        b(.094,y+.129,z+.002,2.476,.024,.004,'gray')
        if txt:u.word(txt,.094,y+.201,z-.087,1.765,.085,'white' if i not in [3,5,6] else 'black')
        if not i%2:t((-1.118,y,z),(-1.118,y,z+.944),.026,'black')
    t((-1.118,.713,1.034),(-1.118,-2.284,2.407),.048,'black')
    for i in range(4):
        y=.536-.756*i;z=.173*(i*2+1)
        for h in [.054,.819]:t((-1.118,y,z+h),(-1.118,y-.756,z+1.219-h),.015,'black')
    b(.18,-4.911,1.308,6.387,5.33,.152,'grain')
    b(1.463,.567,2.51,.171,6,5.04,'white')
    u.frame(0,-7.512,3.012,6.36,3.224,False,6,'teal')
    b(.002,-1.817,4.866,7.28,12,.171,'white')
    for a in range(4):
        for j in range(2):
            x=-1.227+a*.881;y=-4.07-1.29*j
            b(x,y,2.156,.708,.489,.052,'wood')
            for q in [-1,1]:b(x+.312*q,y,1.76,.038,.461,.751,'cream')
            b(x,y+.468,1.852,.422,.394,.047,'wood')
            for q in [-1,1]:
                t((x+.153*q,y+.584,1.39),(x+.153*q,y+.613,2.178),.023,'mist')
                t((x+.164*q,y+.34,1.39),(x+.163*q,y+.35,1.831),.022,'mist')
            b(x,y+.624,2.124,.389,.044,.224,'cream')
    u.light(0,0,3.891,188,3,4);u.join('双色扶手、格言踏级与排桌')
def prepare(s):pass

def stair(u,marble):
    b=u.box;t=u.tube;k='marble' if marble else 'grain';rail='ink' if marble else 'wood'
    def p(x,y,z):return (-y+1.8,x+.62,z) if marble else (x,y,z)
    def block(x,y,z,w,d,h,col):b(*p(x,y,z),d if marble else w,w if marble else d,h,col)
    def rod(a,c,r,col):t(p(*a),p(*c),r,col)
    if not marble:block(0,2.941,-.108,4.36,2.593,.216,k)
    block(0,-2.682,1.626,4.36,2.196,.20,k)
    for side in [-1,1]:
        for i in range(11):
            y=1.507-.295*i;z=.863+side*((i+1)*.1569-.863)
            block(side*1.103,y,z-.123,2.073,.296,.246,k)
            block(side*1.103,y+.108,z+.002,2.035,.025,.004,'ink')
            for sig in [-1,1]:block(side*1.103+sig*.962,y,z-.099,.113,.296,.21,'oak' if marble else 'line')
            if i%2==0:rod((side*.13,y,z),(side*.13,y,z+.959),.03,'steel' if marble else 'black')
            if i<10:
                y1=y-.295;z1=z+side*.1569
                if marble:block(side*.135,y-.148,z+.467+side*.078,.018,.295,.871,'glass')
                elif i%2==0:
                    for a in [.156,.833]:rod((side*.13,y,z+a),(side*.13,y-.59,z+side*.3138+.989-a),.012,'black')
        for h,c,r in [(.914,rail,.045),(.85,'steel' if marble else 'black',.022),(.139,'black',.018)]:
            rod((side*.13,1.655,.863+side*(-.785)+h),(side*.13,-1.601,.863+side*.943+h),r,c)
    for side in [-1,1]:
        block(side*2.232,-1.984 if marble else .32,2.78,.161,3.822 if marble else 8.11,5.67,'white')
        for i in range(14):
            z=1.311+.26*i
            if z>4.12:break
            if marble and i<6:continue
            block(side*2.135,1.582-i*.323,z-1,.041,.324,1.88,k if marble else 'tile')
    if marble:
        block(0,-3.8,2.49,4.42,.16,5.38,'tile')
    else:
        u.frame(0,-3.79,2.91,4.358,5.81,False,6,'teal')
        for x in range(15):b(-1.95+x*.278,-3.681,2.295,.023,.023,1.14,'steel')
        b(0,-3.685,2.84,4.31,.046,.046,'steel')
        b(0,4.33,2.81,4.55,.154,5.68,'tile');b(0,.262,5.672,4.615,8.31,.184,'white')
        u.light(.16,.06,4.89,144,3,4);u.join('交叉斜杆与双跑踏步')

def elevator(u):
    b=u.box;t=u.tube;u.tile(-.45,.2,0,4.7,9.07,'marble',.872)
    b(-.48,.22,3.573,4.661,9.151,.17,'white')
    for x in [-2.356,1.42]:
        b(x,.21,3.306,.802,9.112,.43,'white')
        for i in range(7):t((x,i*1.224-3.44,3.031),(x,i*1.224-3.44,3.088),.079,'lamp',16)
    for j in range(5):
        b(-2.838,.19,.358+j*.699,.125,9.07,.694,'marble');b(-.5,-4.304,.358+j*.699,4.63,.124,.694,'marble')
        b(1.919,-2.623,.358+j*.699,.131,3.405,.694,'marble')
    b(-.481,4.736,1.797,4.759,.153,3.594,'white')
    for y in [-2.321,1.11]:
        b(-2.628,y,1.285,.307,1.94,2.57,'stone')
        for s in [-1,1]:b(-2.462,y+s*.383,1.149,.053,.753,2.298,'steel')
        b(-2.446,y,2.392,.028,.314,.117,'black')
        b(-2.729,y+1.199,1.152,.091,.119,.371,'steel')
        for s in [-1,1]:t((-2.68,y+1.199,1.15+s*.061),(-2.656,y+1.199,1.15+s*.061),.022,'brass')
        for s in [-1,1]:b(-.382,y+s*1.106,.001,4.291,.168,.008,'oak')
    for s in [-1,1]:
        b(-.581+s*.538,-4.143,1.24,1.071,.15,2.476,'door')
        for z in [.691,1.873]:b(-.581+s*.538,-4.051,z,.836,.054,.928,'ink')
        b(-.58+s*.102,-3.993,1.149,.031,.074,.497,'brass')
    t((-.41,.048,2.55),(-.41,.048,3.519),.022,'brass')
    for j in range(10):
        a=2*pi*j/10;x=-.41+.5*cos(a);y=.048+.5*sin(a)
        t((-.41,.048,2.556),(x,y,2.491),.018,'brass');t((x,y,2.49),(x,y,2.657),.036,'brass')
        t((x,y,2.65),(x,y,2.753),.061,'lamp')
        t((x,y,2.501),(x,y,2.311),.016,'glass')
    u.light(0,1.69,2.914,153,3,3);u.light(-.44,-2.51,3.076,76,2,2);u.light(4.343,1,4,224)
    stair(u,True);b(3.991,.628,5.61,5.31,4.844,.22,'white')
    u.join('双升降机 · 横纹石带、玻璃楼梯与吊灯')

def display(u,x,y,w,z,side=True,red=False):
    b=u.box;sgn=1 if x<0 else -1
    def a(off,h,l,v,k,layer):
        if side:b(x+sgn*.011*layer,y+off,z+h,.013,l,v,k)
        else:b(x+off,y+.011*layer,z+h,l,.013,v,k)
    a(0,0,w,1.25,'brass' if red else 'steel',0);a(0,0,w-.058,1.189,'cream' if red else 'paper',1)
    a(0,.47,w-.071,.219,'red' if red else 'sea',2)
    for i in range(4):
        v=(i-1.5)*w*.23
        a(v,.112,w*.185,.335,['mist','oak','navy','gray'][i],2)
        for j in range(7):a(v,-.14-j*.057,w*(.158 if j%2 else .176),.014,'ink',2)

def corridor(u,enc=False):
    b=u.box;t=u.tube;u.tile(0,0,0,3.47,21,'grain' if enc else 'tile')
    b(0,0,3.427,3.585,21,.213,'white')
    for i in range(7):
        y=(i-3)*3
        b(0,y-1.364,3.155,3.516,.196,.37,'white')
        t((0,y,3.241),(0,y,3.328),.121,'lamp',14)
        if enc:
            u.frame(-1.71,y,1.726,2.995,3.201,True,4,'teal')
            for j in range(14):b(-1.562,y-1.38+j*.211,.54,.027,.026,1.083,'steel')
            t((-1.562,y-1.51,1.095),(-1.562,y+1.51,1.095),.044,'steel')
            t((1.154,y-1.54,2.996),(1.154,y+1.54,2.996),.056,'door')
        else:
            if i%2:t((-1.487,y-1.4,.03),(-1.487,y-1.4,3.15),.241,'white',20)
            else:b(-1.524,y-1.4,1.564,.389,.399,3.128,'tile')
            b(-1.582,y,.411,.283,3,.829,'tile');b(-1.597,y,.866,.331,3,.078,'stone')
            t((-1.61,y-1.509,1.111),(-1.61,y+1.51,1.111),.034,'steel')
            for j in range(3):t((-1.61,y-1.21+j, .861),(-1.61,y-1.21+j,1.115),.023,'steel')
        b(1.763,y,1.679,.113,3,3.36,'white')
        b(1.68,y,.49,.079,3,.982,'tile');b(1.627,y,.071,.032,3,.142,'line')
        if i in (0,2,3):
            display(u,1.651,y,2.53,1.796,True,i==2)
        elif i in (1,5):
            b(1.64,y,1.175,.151,1.186,2.35,'door' if enc else 'teal');b(1.558,y,1.756,.046,.85,.727,'gray')
        else:
            b(1.67,y,1.993,.03,2.951,1.825,'gray');u.frame(1.6,y,1.996,2.926,1.806,True)
    if enc:
        display(u,-.834,-5.022,1.654,1.68,False,True)
        b(-.786,-4.976,1.642,1.803,.087,3.286,'tile')
        u.frame(.882,-4.99,1.632,1.631,3.248,False,2,'white')
        u.word('党务校务公开栏',-.862,-5.16,2.137,1.161,.123,'paper',(0,-1,0))
        b(-.85,-5.091,1.674,1.64,.06,1.258,'brass')
        b(-.85,-5.128,1.674,1.58,.023,1.202,'cream');b(-.85,-5.141,2.136,1.58,.012,.239,'red')
        for i in range(3):
            for j in range(12):b(-1.352+.495*i,-5.152,1.918-.062*j,.4 if j%3 else .31,.008,.018,'ink')
        b(0,-10.51,1.679,3.51,.122,3.356,'white')
    else:u.frame(0,-10.445,1.689,3.48,3.362,False,4)
    for y in [-7.5,-1.5,5.5]:u.light(.196,y,2.889,88,2.56,4)
    b(-7.7,0,-3.81,13,34,.145,'sage')
    for j in range(4):
        h=3.5*j-3.1
        b(-12.14,0,h, .296,33,3.55,'tile')
        for q in range(8):
            y=q*4.12-14.4
            u.frame(-11.894,y,h,3.791,1.873,True,5);b(-11.933,y,h,.071,3.788,1.87,'gray')
        b(-11.67,0,h-1.372,1.69,33,.21,'white')
        b(-10.917,0,h-.973,.16,33,.863,'stone')
    u.join('红管与内封窗廊' if enc else '圆柱外廊、灰色压顶和宣传窗')

def roof(u):
    b=u.box;t=u.tube;u.tile(0,2,0,3.82,17,'tile')
    for s in [-1,1]:
        b(1.824*s,7.57,1.609,.179,5.984,3.235,'white')
        b(1.709*s,7.57,.619,.061,5.984,1.238,'tile')
        b(1.811*s,-5.613,1.841,.248,1.982,3.682,'stone')
    b(0,7.588,3.276,3.82,6,.173,'white')
    for x in [-1.059,1.059]:
        for i in range(11):b(x+(i-5)*.147,4.58,1.57,.022,.039,3.14,'gray')
    for z in [.12,1.296,2.73,3.113]:b(0,4.58,z,3.692,.066,.074,'gray')
    b(-1.66,5.788,2.17,.056,.514,.32,'navy')
    u.word('3F',-1.623,5.786,2.166,.384,.207,'brass',(1,0,0))
    for j in range(55):
        y=4.511-j*.17
        b(-1.788,y,.906,.045,.046,1.828,'steel')
    for z in [.112,1.795]:b(-1.788,-.061,z,.091,9.21,.079,'steel')
    b(1.86,-.07,1.967,.177,9.216,3.934,'mosaic')
    for i in range(2):
        b(1.658,i*3.8-2.,.54,.473,1.421,1.08,'cream')
        for j in range(21):b(1.405,i*3.8-2.,.19+j*.035,.034,1.329,.013,'gray')
    b(0,-6.51,1.942,3.728,.189,3.879,'ink');b(0,-4.76,3.112,3.85,.24,1.942,'mosaic')
    for i in range(46):
        a=(i+.5)*pi/2/46
        b(-4.918+3.36*cos(a),-1.426-3.36*sin(a),2.1,.141,.128,4.2,'mosaic',-a)
    b(-1.802,-4.618,1.612,.184,.58,3.224,'mosaic')
    b(-8.211,-4.781,1.946,6.679,.191,4.567,'mosaic')
    b(-8.489,-1.49,-.781,13.39,19,.147,'evergreen')
    u.light(0,7.23,2.936,106,2,2.9);u.join('3F端窗、金属护栏、弧角白砖墙')

def wash(u):
    b=u.box;t=u.tube;u.tile(0,0,0,5.962,10.22)
    b(0,0,3.186,6.082,10.38,.154,'white')
    for j in [-1,1]:
        b(0,5.092*j,1.55,6.05,.133,3.13,'tile')
        b(j*2.966,0,1.798,.115,10.128,2.583,'tile')
        u.frame(j*2.962,0,.272,10.119,.484,True,11,'black')
    for j in range(5):
        y=-2.423+j*1.439
        for x in [.162,1.854]:
            b(x,y,1.108,.049,1.437,1.999,'wood')
            b(x,y,.044,.051,.043,.088,'steel')
        if j<4:
            b(.988,y+.721,1.101,1.719,.049,1.974,'wood')
            b(.101,y+.617,1.204,.083,.096,.129,'steel')
        b(.993,y,1.07,1.716,.041,2.04,'wood')
    for x in [.405,1.627]:b(x,-4.274,.374,.116,.53,.749,'stone')
    # Different sink types appear in different photographs.
    b(-2.551,.933,.831,.737,6.557,.121,'black')
    for j in range(3):
        y=3.343-j*2.222
        b(-2.87,y,1.625,.068,2.163,.991,'steel')
        t((-2.523,y,.893),(-2.523,y,.918),.263,'paper',28)
        t((-2.523,y,.918),(-2.523,y,.921),.203,'stone',28)
        t((-2.811,y,.885),(-2.811,y,1.124),.025,'steel')
        t((-2.815,y,1.117),(-2.615,y,1.117),.026,'steel')
        t((-2.54,y,.78),(-2.54,y,.015),.034,'steel')
    b(.993,-4.261,.789,2.213,.599,.083,'black')
    for x in [.529,1.472]:
        b(x,-4.282,.85,.752,.548,.103,'white');b(x,-4.282,.908,.665,.461,.023,'stone')
        for i in [-1,1]:
            b(x+.352*i,-4.282,.977,.047,.548,.176,'paper');b(x,-4.282+i*.253,.977,.71,.042,.176,'paper')
        t((x,-4.049,1.062),(x,-4.049,1.267),.022,'steel');t((x,-4.049,1.267),(x,-4.234,1.267),.019,'steel')
    for y in [-3.43,-.309,3.143]:
        b(-.576,y,3.082,.562,.814,.05,'lamp');u.light(-.71,y,2.874,74,2.514,2.5)
    u.join('木隔板、窗下亮带、嵌盆与方形台上洗手盆')

def old(u):
    b=u.box;t=u.tube;u.tile(0,0,0,5.51,18.42,'grain')
    b(0,0,3.688,5.57,18.56,.181,'white')
    for s in [-1,1]:
        b(s*2.756,0,1.836,.144,18.524,3.672,'white')
        b(s*2.658,0,.682,.078,18.45,1.365,'tile')
    b(0,9.19,1.81,5.5,.154,3.626,'white')
    u.frame(0,-9.179,1.809,5.5,3.531,False,7,'steel')
    for x in [-1.941,1.941]:b(x,-.614,1.812,1.464,.162,3.624,'white')
    u.frame(0,-.615,1.72,2.51,3.44,False,3,'teal')
    for i in range(11):
        x=.81+i*.164;b(x,-.452,1.59,.023,.051,3.18,'steel')
    for z in [1.09,2.87]:b(1.649,-.491,z,1.789,.044,.038,'steel')
    b(2.442,3.655,3.173,.206,11.35,.173,'gray')
    for y in [.192,6.164]:
        b(2.442,y,1.717,.205,.19,2.931,'gray');b(.064,y,3.17,4.759,.215,.179,'gray')
    for i in range(5):b(2.381,.603,.213+i*.238,.49,.614,.041,'oak')
    for s in [-1,1]:b(2.157+s*.245,.603,.641,.043,.637,1.062,'oak')
    b(-1.69,.094,.069,2.064,1.35,.136,'line')
    for i in range(10):t((-2.634+i*.211,.67,.142),(-2.634+i*.211,.67,1.092),.017,'steel')
    t((-2.65,.67,1.107),(-.71,.67,1.107),.037,'steel')
    for i in range(13):
        y=-7.1+.216*i;z=.218+.239*i
        b(1.51,y,z,1.504,.242,.037,'gray')
        if i%3==0:t((.798,y,z),(.798,y,z+.86),.024,'black')
    t((.798,-7.1,1.078),(.798,-4.508,3.946),.03,'black')
    for a in [-1,1]:t((1.51+a*.731,-7.29,.04),(1.51+a*.731,-4.295,3.314),.089,'steel',4)
    for i in range(10):
        b(-1.725,3.899+i*.272,.081+i*.164,1.67,.276,.163,'floor')
        t((-.899,3.899+i*.272,.16+i*.164),(-.899,3.899+i*.272,1.12+i*.164),.016,'steel')
    t((-.899,3.899,1.12),(-.899,6.347,2.596),.049,'door')
    b(-1.74,7.966,1.53,1.788,2.99,.217,'floor');b(-2.619,7.079,2.547,.094,.39,.421,'teal')
    u.word('4',-2.565,7.072,2.553,.203,.275,'white',(1,0,0))
    for y in [-5.5,1.22,6.748]:u.light(0,y,3.196,155,4,3)
    u.join('旧楼端厅、灰管、旧木架及采光窗前钢梯')

def case(u):
    b=u.box;t=u.tube;u.tile(0,1.389,0,6,20.2,'tile')
    b(0,1.402,3.28,6.17,20.293,.17,'white')
    for sign in [-1,1]:
        b(sign*3.02,-3.89,1.59,.146,9.593,3.181,'cream')
        b(sign*1.563,6.17,1.59,.183,10.661,3.182,'white')
        b(sign*1.448,6.17,.487,.059,10.68,.974,'wood')
        b(sign*1.39,6.16,.994,.079,10.701,.054,'oak')
        for j in range(6):display(u,sign*2.848,-7.678+j*1.391,1.316,1.54,True,True)
        for y in [2.51,6.38,9.81]:display(u,sign*1.332,y,1.868,1.869,True,False)
    for j in range(33):b(0,.753-j*.285,2.964,5.953,.038,.112,'door')
    for j in range(21):b(-2.9+j*.29,-3.932,2.958,.04,9.454,.104,'door')
    b(0,-8.635,1.56,6.146,.167,3.196,'white')
    b(0,-8.5,1.56,5.534,.178,2.63,'door')
    for i in [-1,0,1]:display(u,i*1.729,-8.323,1.678,1.5,False,True)
    for y in [-6.91,-2.323,.818,4.261,8.611,10.82]:
        t((0,y,2.824),(0,y,2.93),.173,'lamp',14);u.light(0,y,2.69,103,2.571,3)
    u.join('展柜、格栅、横幅与木墙裙')

def build(s):
    root=bpy.data.collections.new('42 实拍待定位 · 走廊、折梯与配套');s.collection.children.link(root)
    m=palette();m['mosaic']=mat('对照 · 白色马赛克',(.67,.663,.61));m['mosaic']['sdz_surface']='水洗面砖';m['mosaic']['sdz_square_tile']=True
    for q,fn in [('saying',sayings),('cross',lambda u:stair(u,False)),('stonehall',elevator),('walk',corridor),('grate',roof),('wash',wash),('old',old),('case',case),('bridge',lambda u:corridor(u,True))]:
        fn(Set(root,q,m))
    return dict(unregistered_spaces=9)
