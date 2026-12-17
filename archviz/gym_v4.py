"""Upper hall from P101/120/237/244/252/254/277/333, P009/025/103 table tennis.
Floor at south external landing. Lower room position, seating counts and sizes
are estimated. P120/237 show portable counterweighted, cantilevered baskets.
"""
from math import pi, sin, cos
import random, json, bpy
from streetlife import Parts,mat
V4_TEXT='青春不散场逐梦越山海江苏省丹阳高级中学届高三毕业典礼每天活动一小时健康工作五十年幸福生活辈子体育金陵20246月'
CENTER=(277.3,160.7,5.69)
PONG=(276.6,163.4,.164)
VIEWS={
 'gym_stage':('体育馆 · 毕业典礼与分色看台',(266.95,147.46,7.43),(288.4,162.1,8.1),18.2),
 'gym_diamonds':('体育馆 · 悬臂篮架与菱形吊顶',(278.6,153.5,7.23),(267.85,145.87,9.73),19.4),
 'gym_glass':('体育馆 · 由场内望南侧帷幕',(278.1,147.6,7.44),(277.3,182.6,9.38),24),
 'pingpong':('乒乓球活动室 · 高窗与蓝球台（位置推定）',(269.70,157.15,1.77),(278.1,165.0,1.34),22),
}
def prepare(s):pass

class Unit:
    def __init__(self,s,name,origin,evidence,turn=0):
        self.col=bpy.data.collections.new(name);s.collection.children.link(self.col)
        root=bpy.data.objects.new(name,None);self.col.objects.link(root)
        x,y,z=origin;root.location=(x-150,213-y,z);root.rotation_euler.z=-turn
        root['实拍与推断']=evidence;root.empty_display_size=.4;self.root=root
    def put(self,me,x=0,y=0,z=0,turn=0):
        ob=bpy.data.objects.new(me.name,me);self.col.objects.link(ob)
        ob.parent=self.root;ob.location=(x,-y,z);ob.rotation_euler.z=-turn
        ob['arch_no_bevel']=True
        return ob
    def add(self,b,title):return self.put(b.mesh(title))
    def light(self,x,y,z,power,w,d,color=(1,.94,.85)):
        l=bpy.data.lights.new(self.root.name+' · 柔光','AREA')
        l.energy=power;l.color=color;l.shape='RECTANGLE';l.size=w;l.size_y=d
        return self.put(l,x,y,z)
    def text(self,text,center,w,h,m,n):
        from details_v2 import inscription
        from sign_shapes import OUTLINES
        if not all(c.isspace() or c in OUTLINES for c in text):return
        ob=inscription(self.col,text,center,w,h,m,normal=n,depth=.005)
        ob.parent=self.root;ob.location.x+=150;ob.location.y-=213
        return ob

def palette():
    from classrooms import material
    sw={'plaster':'eeeae2','accent':'adaaa6','iron':'424548','chrome':'b3bab9',
        'rubber':'222328','white':'faf9ec','net':'ded7c1','glass':'aac5d1',
        'navy':'142338','blue':'2655a5','aqua':'1685bf','lime':'acca39','steel':'537497',
        'wood':'a25d35','dark':'512e21','red':'b4212c','gold':'ffe2a8','deck':'d4c9b5',
        'yellow':'edb335','rust':'b85538','green':'15785b','azure':'2677b3',
        'indigo':'292d52','ember':'df4818','linen':'f1eede','pad':'206d55','floor':'34587a',
        'roof':'a9aaab','safety':'35904d','lamp':'f9f7f0','plank':'e8c18b','board':'dfd9ce'}
    m={k:material('体育馆内 · '+k,c) for k,c in sw.items()}
    def bs(k):return m[k].node_tree.nodes.get('Principled BSDF').inputs
    for k in ('chrome','iron'):bs(k)['Metallic'].default_value=.55
    bs('glass')['Transmission Weight'].default_value=.82;bs('glass')['Roughness'].default_value=.14
    bs('lamp')['Emission Color'].default_value=(1,.96,.91,1);bs('lamp')['Emission Strength'].default_value=8
    for k in ('blue','aqua','azure','green','lime','yellow','rust','pad','plank'):
        bs(k)['Roughness'].default_value=.31
    for k in ('board','plank'):
        nt=m[k].node_tree;nodes=nt.nodes;link=nt.links.new
        pos=nodes.new('ShaderNodeTexCoord');tex=nodes.new('ShaderNodeTexBrick')
        wood=k=='plank'
        link(pos.outputs['Object'],tex.inputs['Vector'])
        tex.offset=.49 if wood else 0;tex.offset_frequency=2
        for key,value in [('Scale',1.),('Brick Width',1.72 if wood else .31),('Row Height',.095 if wood else .31),('Mortar Size',.0017 if wood else .0045)]:
            tex.inputs[key].default_value=value
        colors=[(.89,.693,.372),(.657,.446,.206),(.24,.112,.063)] if wood else [(.72,.68,.60),(.66,.64,.58),(.95,.92,.88)]
        for name,c in zip(('Color1','Color2','Mortar'),colors):tex.inputs[name].default_value=(*c,1.)
        col=tex.outputs[0]
        if wood:
            vec=nodes.new('ShaderNodeVectorMath');vec.operation='MULTIPLY';vec.inputs[1].default_value=(1,44,2)
            link(pos.outputs['Object'],vec.inputs[0]);noise=nodes.new('ShaderNodeTexNoise')
            noise.inputs['Scale'].default_value=4.5;link(vec.outputs[0],noise.inputs[0])
            mix=nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.26
            link(col,mix.inputs[1]);link(noise.outputs[0],mix.inputs[2]);col=mix.outputs[0]
        link(col,bs(k)['Base Color'])
        bump=nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.24
        bump.inputs['Distance'].default_value=.0012;link(tex.outputs[1],bump.inputs['Height']);link(bump.outputs[0],bs(k)['Normal'])
    return m

def _floor(u,m):
    b=Parts()
    b.box(0,0,-.127,35.86,45.99,.254,m['plank'])
    def rect(x,y,w,d,mat='white',z=.004):
        b.add([(x+i*w/2,y+j*d/2,z) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],[(0,1,2,3)],m[mat])
    def arc(x,y,r,start=0,span=2*pi):
        vs=[];fs=[]
        for i in range(65):
            a=start+span*i/64
            for d in (-.026,.026):vs.append((x+(r+d)*cos(a),y+(r+d)*sin(a),.0045))
            if i:fs.append((i*2-2,i*2-1,i*2+1,i*2))
        b.add(vs,fs,m['white'])
    for q in (-1,1):
        rect(q*8.5,0,2,28,'blue',.001);rect(0,q*15,19,2,'blue',.001)
        for x in (7.5,9.5):rect(q*x,0,.05,32)
        for y in (14,16):rect(0,q*y,19,.05)
        rect(0,q*8.22,4.9,.05);arc(0,q*8.22,1.8)
        arc(0,q*12.425,6.75,pi+.131 if q>0 else .131,pi-.262)
        for side in (-1,1):
            rect(side*2.45,11.11*q,.05,5.78);rect(side*6.692,12.77*q,.05,2.46)
        rect(q*4.5,0,.043,18,'red',.005);rect(0,9*q,9,.043,'red',.005);rect(0,3*q,9,.043,'red',.005)
    rect(0,0,15,.05)
    pts=[(1.8*cos(i*pi/32),1.8*sin(i*pi/32),.002) for i in range(64)]
    b.add(pts,[tuple(range(64))],m['blue']);arc(0,0,1.8)
    rect(-6.18,0,7.23,15.25,'pad',.009)
    for q in (-1,1):
        for x in (2.59,3.05):rect(-6.18+q*x,0,.039,13.4,'white',.011)
        for y in (1.98,5.94,6.70):rect(-6.18,q*y,6.1,.039,'white',.011)
        rect(-6.18,q*4.34,.039,4.72,'white',.011)
    u.add(b,'主场 · 枫木企口板、蓝色场缘、篮排球线与羽毛球垫')

def _shell(u,m):
    b=Parts();box=b.box
    box(0,0,9.04,35.9,45.74,.12,m['roof'])
    def drape(x,y,w,axis,lo=2.4,top=8.55,tie=False):
        vs=[];faces=[];n=round(w/.056)
        for k in range(n+1):
            f=k/n-.5;wave=.056*sin(2*pi*k/4)+.021*cos(2*pi*k/9)
            for z,scale in ([(lo,.105),(lo+.21,.075),(lo+.85,.206),(top,.99)] if tie else [(lo,1),(top,1)]):
                a=f*w*scale;d=wave*(.58+.42*scale)
                vs.append((x+d,y+a,z) if axis else (x+a,y+d,z))
        h=len(vs)//(n+1)
        for k in range(n):
            for j in range(h-1):
                i=k*h+j;faces.append((i,i+h,i+h+1,i+1))
        b.add(vs,faces,m['navy'])
    for side in (-1,1):
        box(17.69*side,0,4.46,.38,45.7,8.92,m['plaster']);box(17.425*side,0,2.37,.17,45.55,.55,m['accent'])
        for j in range(6):
            y=-19+7.60*j
            if j in (0,5):
                for k in range(13):box(17.48*side,y-3.6+k*.6,5.69,.046,.013,6.12,m['accent'])
                for k in range(10):box(17.469*side,y,2.8+.6*k,.047,7.55,.014,m['accent'])
                box(17.4*side,y,5.42,.12,6.82,1.96,m['board'])
            else:drape(17.25*side,y,7.40,True)
        for j in range(7):box(17.16*side,-22.8+7.6*j,4.49,.82,.48,8.98,m['plaster'])
        for y in (-19.72,19.72):
            box(17.41*side,y,1,.21,1.13,2.05,m['iron']);box(17.27*side,y,1,.096,.986,1.94,m['accent'])
            box(17.18*side,y,2.35,.09,.65,.18,m['safety'])
        for y in (-14.92,14.92):
            box(16.61*side,y,3.24,.52,.47,1.26,m['rubber'])
            for z in (2.99,3.47):b.tube((16.36*side,y,z),(16.325*side,y,z),.183,m['iron'],16)
    box(0,-22.75,4.47,35.48,.28,8.94,m['plaster']);box(0,-22.57,2.31,34.91,.128,.62,m['accent'])
    for i in range(5):
        x=(i-2)*7;drape(x,-22.35,6.89,False,2.85)
        box(x,-22.53,1.09,1.88,.19,2.15,m['iron'])
        for q in (-1,1):box(x+q*.45,-22.42,1.05,.861,.082,2.04,m['plaster'])
        box(x,-22.395,2.34,.66,.083,.19,m['safety'])
    for x in (-10.5,-3.5,3.5,10.5):box(x,-22.24,4.45,.5,.87,8.9,m['plaster'])
    box(0,-21.77,6.1,3.61,.25,1.46,m['dark']);box(0,-21.63,6.1,3.47,.05,1.33,m['rubber'])
    for x in (-1.16,-.71,.71,1.16):
        for z in (5.79,6.10,6.41):box(x,-21.601,z,.27,.014,.038,m['dark'])
        for j in (-1,1):
            for h in (-1,1):box(x+j*.134,-21.601,6.10+h*.153,.036,.014,.259,m['dark'])
    for i in range(6):
        x=(i-2.5)*5.27;drape(x,22.47,5.16,False,2.77,8.53,True)
        box(x,22.54,2.52,5.25,.19,.256,m['accent'])
        for j in (-1,0,1):box(x+j*1.71,22.58,1.20,.043,.066,2.4,m['chrome'])
    for x in (-15.8,-5.27,5.27,15.8):
        box(x,22.26,4.46,.58,.62,8.92,m['plaster']);drape(x,21.93,.91,False,.15,2.66)
    box(0,22.51,8.11,34.96,.45,1.52,m['plaster'])
    u.add(b,'主馆 · 大进深边柱、墙带、计分牌与深蓝束帘')
    for text,z in [('每天活动一小时',5.92),('健康工作五十年',5.40),('幸福生活一辈子',4.89)]:
        u.text(text,(-17.303,-19,z),3.65,.35,m['red'],(1,0,0))

def _roof(u,m):
    b=Parts();t=b.tube
    for i in range(9):b.box((i-4)*4.25,0,8.77,.072,45.6,.095,m['iron'])
    for j in range(11):b.box(0,(j-5)*4.45,8.74,35.1,.076,.086,m['iron'])
    for i in range(8):
        for j in range(10):
            x=(i-3.5)*4.25;y=(j-4.5)*4.45
            for p in (-1,1):
                for q in (-1,1):t((x,y,8.22),(x+p*2.125,y+q*2.225,8.79),.023,m['iron'],5)
            if i<7:t((x,y,8.22),(x+4.25,y,8.22),.028,m['iron'],6)
            if j<9:t((x,y,8.22),(x,y+4.45,8.22),.028,m['iron'],6)
    u.add(b,'馆顶 · 双层钢网架')
    b=Parts();b.box(0,0,0,2.70,2.7,.064,m['board'])
    for i in (-1,1):
        for j in (-1,1):b.tube((i*.62,j*.62,.032),(i*.62,j*.62,.92),.007,m['chrome'],4)
    panel=b.mesh('悬吊吸声板 · 菱形')
    b=Parts()
    for z,r,h,key in ((.46,.018,.78,'iron'),(.14,.117,.19,'chrome'),(.018,.208,.076,'plaster'),(-.036,.176,.034,'lamp')):
        b.tube((0,0,z-h/2),(0,0,z+h/2),r,m[key],24)
    lamp=b.mesh('主场 · 圆形吊灯')
    for i in range(8):
        for j in range(10):
            u.put(panel,(i-3.5)*4.25,(j-4.5)*4.45,7.944,pi/4)
            if i<7 and j<9 and (i+j)%2==0:u.put(lamp,(i-3)*4.25,(j-4)*4.45,7.86)
    for x in (-10,0,10):
        for y in (-14,0,14):u.light(x,y,7.73,1050,8,9,(1,.965,.926))

def _stands(u,m):
    b=Parts()
    for side in (-1,1):
        for j in range(8):
            x=side*(11.31+j*.742);h=.305+j*.29
            for y,w in ([(0,29.4)] if side<0 else [(-10.12,9.16),(10.12,9.16)]):
                b.box(x,y,h/2,.742,w,h,m['deck'])
                b.box(x-side*.348,y,h-.025,.055,w,.047,m['accent'])
        for y in ([-14.3,-5.06,5.06,14.3] if side<0 else [-14.3,-5.96,5.96,14.3]):
            for j in range(8):b.box(side*(10.81+j*.742),y,.16+j*.29,.295,.79,.145,m['deck'])
        for y in (-14.58,14.58):
            b.tube((10.71*side,y,.94),(16.68*side,y,3.28),.031,m['chrome'])
            for i in range(19):
                x=10.71+i*.331;z=.94+i*.13
                b.tube((x*side,y,z-.88),(x*side,y,z),.014,m['iron'],6)
    u.add(b,'馆内看台 · 两侧八排与走道')
    count=0
    for side,y,n,key in [(-1,-9.69,15,'azure'),(-1,0,16,'rust'),(-1,9.69,15,'yellow'),(1,-10.15,14,'yellow'),(1,10.15,14,'green')]:
        b=Parts()
        for k in range(n):
            yy=(k-(n-1)/2)*.527
            b.box(0,yy,.082,.325,.315,.164,m['iron'])
            # continuous rounded seat pan and shaped back
            profile=[(-.249,.205),(-.238,.238),(-.167,.23),(.079,.185),(.157,.213),(.198,.295),(.23,.486),(.259,.506),(.268,.477),(.218,.243),(.154,.179),(-.19,.183)]
            vs=[(x*side,yy+d*.23,z) for d in (-1,1) for x,z in profile];a=len(profile)
            faces=[tuple(range(a)),tuple(range(2*a-1,a-1,-1))]+[(i,i+a,(i+1)%a+a,(i+1)%a) for i in range(a)]
            b.add(vs,faces if side==1 else [f[::-1] for f in faces],m[key])
        me=b.mesh('馆内看台 · 吹塑联椅 '+key)
        for j in range(8):u.put(me,side*(11.31+j*.742),y,.305+j*.29)
        count+=8*n
    return count

def _assembly(u,m):
    b=Parts();box=b.box
    box(14.045,0,.32,5.8,10.51,.64,m['wood'])
    for i in range(61):box(11.139,(i-30)*.17,.313,.019,.006,.58,m['dark'])
    for q in (-1,1):
        for j in range(4):box(11.16+j*.33,q*5.07,.08+j*.08,.33,.78,.16+j*.16,m['wood'])
    box(16.05,0,2.88,.105,11.12,4.52,m['red'])
    for i in range(3):
        for k in range(16):
            y=(k-7.5)*.69;z=1.03+i*.071+.32*sin(y*.48)
            b.tube((15.989,y-.346,z-.053*cos(y*.48)),(15.989,y+.346,z+.053*cos(y*.48)),.018,m['gold'],5)
    for z,w,d,h in ((.698,.61,.68,.086),(1.18,.44,.50,.93),(1.677,.56,.74,.122)):
        box(12.26,-3.64,z,w,d,h,m['dark'])
    b.tube((12.02,-3.64,1.36),(12.005,-3.64,1.36),.106,m['gold'],24)
    for y in (-1.73,0,1.73):
        box(13,y,.96,.56,.52,.104,m['rubber']);box(13.24,y,1.27,.10,.52,.63,m['rubber'])
        for i in (-1,1):
            for j in (-1,1):box(13+i*.23,y+j*.21,.79,.047,.045,.30,m['dark'])
    u.add(b,'毕业典礼 · 木台、讲台与红色背景')
    for txt,z,w,h in [('青春不散场  逐梦越山海',3.98,9.55,.73),('江苏省丹阳高级中学2024届高三毕业典礼',2.91,7.4,.293),('2024年6月',2.16,1.53,.16)]:
        u.text(txt,(15.982,0,z),w,h,m['gold'],(-1,0,0))
    stool={}
    for key in ('aqua','lime','steel'):
        b=Parts()
        for q in (-1,1):
            for j in (-1,1):
                b.tube((q*.147,j*.147,.007),(q*.116,j*.116,.398),.028,m[key],4)
            b.box(.138*q,0,.096,.021,.283,.039,m[key]);b.box(0,.138*q,.096,.276,.022,.04,m[key])
        b.box(0,0,.396,.308,.302,.045,m[key]);b.box(0,0,.419,.071,.021,.001,m['iron'])
        stool[key]=b.mesh('活动布置 · 塑料凳 '+key)
    rng=random.Random(134)
    for i in range(11):
        for j in range(28):
            x=-1.88+i*.78+(i>=5)*.81;y=(j-13.5)*.568+(j//7-1.5)*1.18
            key=rng.choices(['aqua','lime','steel'],[.78,.075,.145])[0]
            u.put(stool[key],x,y+rng.uniform(-.029,.029),.006,rng.uniform(-.06,.06))
    return 308

def _hoops(u,m):
    b=Parts();box=b.box;t=b.tube
    box(0,-.05,.24,1.16,2.22,.46,m['indigo'])
    profile=[(-.53,.234),(-.53,.91),(-.286,1.53),(-.286,2.45),(.213,2.45),(.213,1.53),(.53,.91),(.53,.234)]
    b.add([(x,y,z) for y in (.32,.98) for x,z in profile],[(i,(i+1)%8,(i+1)%8+8,i+8) for i in range(8)]+[tuple(range(7,-1,-1)),tuple(range(8,16))],m['indigo'])
    for q in (-1,1):
        t((q*.173,.581,2.32),(q*.173,.79,3.07),.097,m['chrome'])
        t((q*.173,.79,3.07),(q*.173,2.58,3.53),.093,m['chrome'])
        t((q*.173,.69,2.62),(q*.173,1.93,3.36),.031,m['iron'])
        t((q*.153,1.78,3.28),(q*.71,2.59,3.17),.024,m['iron'])
        box(q*.895,2.63,3.437,.042,.047,1.06,m['chrome'])
        box(q*.299,2.672,3.267,.037,.025,.452,m['white'])
    box(0,2.63,3.436,1.784,.026,1.034,m['glass'])
    for z in (2.91,3.963):box(0,2.63,z,1.828,.067,.044,m['indigo'])
    for z in (3.05,3.49):box(0,2.673,z,.621,.025,.035,m['white'])
    box(0,2.743,3.014,.156,.193,.076,m['ember'])
    def ring(k,h=0):
        r=.227-.097*h
        return (r*cos(pi*k/12),3.044+r*sin(pi*k/12),3.05-h*.417)
    for k in range(24):
        t(ring(k),ring(k+1),.013,m['ember'],7)
        if k%2==0:
            for i in range(4):
                for q in (-1,1):t(ring(k+i%2,i/4),ring(k+i%2+q,(i+1)/4),.0038,m['net'],4)
    me=b.mesh('配重篮球架 · 折臂、透明板和白绳网')
    for q in (-1,1):u.put(me,-7.65,q*18.65,0,pi if q>0 else 0)
    for i,ch in enumerate('金陵体育'):u.text(ch,(-7.65,-17.659,2.23-.186*i),.15,.156,m['white'],(0,1,0))

def _pingpong(u,m):
    b=Parts();box=b.box
    box(0,0,-.039,16.5,14.3,.078,m['floor']);box(0,0,4.95,16.55,14.31,.18,m['plaster'])
    for q in (-1,1):
        for z,h,k in ((.69,1.38,'board'),(3.14,3.52,'plaster')):
            box(8.16*q,0,z,.18,14.27,h,m[k]);box(0,q*7.06,z,16.45,.18,h,m[k])
        for x in (-5.88,-2,2,5.88):
            box(x,q*6.941,3.518,2.86,.086,.794,m['chrome'])
            for j in (-1,1):
                box(x+.682*j,q*6.883,3.518,1.309,.046,.684,m['lamp' if q==1 else 'iron'])
        for y in (-4.63,0,4.63):
            box(8.01*q,y,3.51,.091,2.59,.773,m['chrome'])
            for j in (-1,1):box(7.946*q,y+j*.615,3.51,.057,1.187,.643,m['iron'])
            box(0,y,4.675,16.18,.346,.392,m['plaster'])
            for x in (-5.4,0,5.4):
                b.tube((x,y,4.425),(x,y,4.483),.16,m['lamp'],16)
                b.tube((x,y,4.476),(x,y,4.525),.102,m['iron'],12)
        box(q*7.86,.02,2.255,.43,.49,4.51,m['plaster'])
        box(q*7.765,.02,.774,.697,.657,1.549,m['safety'])
        for y in (-5.35,5.35):
            for i in range(23):
                box(q*(7.805+.051*cos(i*pi*.5)),y+(i-11)*.045,2.37,.079,.051,4.55,m['navy'])
    for x in (-5.35,.05,5.35):
        for q in (-1,1):box(x+q*1.605,0,.587,.042,.042,1.174,m['chrome'])
        box(x,0,.601,3.228,.033,1.148,m['indigo']);box(x,0,1.18,3.277,.051,.037,m['white'])
    for x in (6.85,-7.15):
        box(x,6.39,.929,.571,.479,1.857,m['plaster'])
        for j in range(8):box(x,6.13,1.405+.032*j,.488,.023,.016,m['accent'])
    u.add(b,'乒乓球室 · 蓝胶地、高窗、折帘、挡板与立柜空调')
    b=Parts();box=b.box
    box(0,0,.733,1.525,2.74,.054,m['indigo'])
    for q in (-1,1):
        box(q*.754,0,.761,.018,2.74,.002,m['white']);box(0,q*1.36,.761,1.511,.019,.002,m['white'])
        box(q*.731,0,.689,.047,2.744,.049,m['rubber'])
        box(q*.804,0,.806,.03,.03,.241,m['iron'])
        box(0,q*.89,.119,1.43,.046,.066,m['rubber'])
        box(0,q*.89,.644,1.43,.047,.066,m['rubber'])
        for sign in (-1,1):
            x=sign*.604;y=.89*q
            b.wheel((x,y,.05),.038,.012,m['rubber'],14,5)
            box(x,y,.363,.042,.042,.603,m['rubber'])
            b.tube((x,y,.215),(x,.15*q,.668),.017,m['iron'],6)
    box(0,0,.762,.004,2.717,.002,m['white'])
    for k in range(101):box(-.8+.016*k,0,.836,.0025,.003,.151,m['rubber'])
    for k in range(12):box(0,0,.768+.012*k,1.616,.003,.002,m['rubber'])
    box(0,0,.915,1.64,.01,.013,m['white'])
    me=b.mesh('乒乓球桌 · 折叠带轮支架与球网')
    for x in (-5.4,0,5.4):
        for y in (-3.45,3.45):u.put(me,x,y,0,pi/2 if x>1 else 0)
    b=Parts()
    for x,y,key in ((-.41,-4.18,'red'),(.29,-3.97,'rubber'),(-5.13,2.56,'red')):
        b.tube((x,y,.765),(x,y,.782),.082,m[key],28)
        b.box(x+.092,y+.042,.772,.14,.028,.016,m['wood'],.45)
    u.add(b,'乒乓球室 · 散放的三支球拍')
    for x in (-4,4):
        for y in (-3.6,3.6):u.light(x,y,4.36,285,5,4,(.94,.963,1))

def build(s):
    if s.get('sdz_gym_v4'):return json.loads(s['sdz_gym_v4'])
    m=palette()
    u=Unit(s,'V4 体育馆 · 主比赛场',CENTER,'P101 P120 P237 P244 P252 P254 P277 P333，二层地坪接南门上平台。座位数及场地尺寸推定。')
    _floor(u,m);_shell(u,m);_roof(u,m);seats=_stands(u,m);_hoops(u,m)
    event=Unit(s,'V4 体育馆 · 2024届毕业典礼布置',CENTER,'P237 P254 所见临时布置，可整组关闭')
    stools=_assembly(event,m)
    ping=Unit(s,'V4 乒乓球活动室 · 位置推定',PONG,'P009 P025 P103。馆内层位、球台数量与相邻关系推定，可整体调整。')
    _pingpong(ping,m)
    out=dict(fixed_seats=seats,stools=stools,boards=2,acoustic_panels=80,pendants=32,table_tennis=6)
    s['sdz_gym_v4']=json.dumps(out)
    return out
