"""四处待定位实景局部。各根节点下以东、南、上为轴，原点落在首层立面中线。
四组分别依据门厅、敞廊、楼号、弧墙取景。背景延伸量和绝对尺寸为推定。
"""
from math import sin,cos,pi,sqrt,atan2
import bpy,random
from learning_v4 import Set,palette
from streetlife import Parts,mat
from terrace_v3 import _cladding

V4_TEXT='3'
PADS={}
VIEWS={}
def pad(key,title,refs,i):
    PADS[key]=(title,refs,(560.+65*i,850.,-90.))
def view(key,slug,title,eye,aim,lens):
    def tr(a):return tuple(x+y for x,y in zip(a,PADS[key][2]))
    VIEWS[slug]=('实拍单元 · '+title,tr(eye),tr(aim),lens)
pad('urns','绿窗双瓶与内凹弧梯','P026 P084 P351 P392 P399',0)
view('urns','west_urns','双瓶、玻璃门与弧面台阶',(-2.20,10.6,1.58),(.23,.15,1.86),24)
view('urns','west_bow','绿窗与弧形外廊',(-16.74,8.86,1.62),(-1.34,.19,5.15),19)
pad('whitebay','六层敞廊白楼','P027 P194 P200 P366',1)
view('whitebay','west_open','敞廊白楼南向立面',(1.04,23.4,1.64),(0,.68,9.69),20)
view('whitebay','west_lane','白楼边巷与绿篱',(22.23,11.42,1.68),(10.6,1.41,5.73),21)
pad('three','三号楼梯井与院落','P135 P379',2)
view('three','west_three','三号楼梯井与蓝底楼牌',(-8.76,11.9,1.64),(-.78,1.11,6.74),19)
pad('roundwest','弧形百叶、架空廊及外梯','P110 P125 P209 P293',3)
view('roundwest','west_round','弧墙与外置回折梯',(-8.38,15.82,1.66),(.89,5.22,5.95),20)
view('roundwest','west_upper','高处望向弧形百叶与圆窗廊',(-5.13,25.98,14.81),(-1.275,3.26,11.87),19)
def prepare(s):pass
class Wing(Set):
    def __init__(self,parent,key,m):
        title,refs,self.xyz=PADS[key]
        self.title=title;self.col=bpy.data.collections.new('实拍单元 · '+title)
        parent.children.link(self.col)
        self.root=bpy.data.objects.new('定位待核 · '+title,None)
        self.col.objects.link(self.root)
        x,y,z=self.xyz;self.root.location=(x-150,213-y,z)
        self.root['reference_ids']=refs;self.root['registration']='外观实拍确认。建筑归属和方位待定，层距和进深从影像估算。'
        self.root['unit_key']=key;self.root.empty_display_size=.4
        self.key=key;self.m=m;self.b=Parts();self.rng=random.Random(307+sum(map(ord,key)))
    def instance(self,me,x,y,z,angle=0,scale=1.):
        ob=bpy.data.objects.new(me.name,me);self.col.objects.link(ob)
        ob.parent=self.root;ob.location=(x,-y,z);ob.rotation_euler.z=-angle
        ob.scale=(scale,)*3;ob['arch_no_bevel']=True;ob['unit_mesh']=self.key
        return ob
def _skin(u):
    # A real recess behind each bay; shuttered ends and rear are extrapolated.
    b=u.box
    b(0,0,-.162,60.5,59.,.311,'paving')
    b(0,-2.23,-.114,60.,36.,.224,'paving')
    for i in (-1,1):
        b(i*26.7,4,.061,4.1,36,.133,'sage')
        for j in range(6):u.instance(u.tree,i*26.7,-11+j*5.95,.13,1.2*j,u.rng.uniform(.94,1.47))
    for i in range(9):u.instance(u.tree,-24.2+6*i,-16,.011,1.1*i,u.rng.uniform(1.21,1.56))
    for i in range(2):
        x=-7.6+i*16.9;y=6.1+i*1.7
        u.tube((x,y,-.013),(x,y,.007),.35,'gray',32)
        u.tube((x,y,.006),(x,y,.011),.315,'line',32)
        for j in range(-4,5):b(x,y+.062*j,.011,.56-.053*abs(j),.011,.004,'gray')
def _bush(m,tree):
    b=Parts();rng=random.Random(75 if tree else 28)
    def clump(x,y,z,r,k):
        ring=7;vs=[];fs=[]
        for j in range(4):
            for i in range(ring):
                a=2*pi*i/ring+.19*(j%2);q=r*(.465 if j in (0,3) else 1.)*rng.uniform(.82,1.1)
                vs.append((x+q*cos(a),y+q*sin(a),z+r*((j-1.5)*.525+rng.uniform(-.107,.122))))
                if j:
                    p=(j-1)*ring+i;l=(j-1)*ring+(i+1)%ring
                    fs.append((p,l,l+ring,p+ring))
        fs.extend((tuple(range(ring-1,-1,-1)),tuple(range(ring*3,ring*4))))
        b.add(vs,fs,m[k])
    if tree:b.tube((0,0,0),(.064,0,3.2),.132,m['bark'],10)
    for j in range(21 if tree else 12):
        a=j*2.4
        r=rng.uniform(.27,1.45) if tree else rng.uniform(.15,.646)
        z=rng.uniform(3.22,4.97) if tree else rng.uniform(.407,.851)
        x=r*cos(a);y=r*sin(a)
        b.tube((.042,0,1.85 if tree else .028),(x,y,z),.049 if tree else .023,m['bark'],6)
        radius=rng.uniform(.743,1.276) if tree else rng.uniform(.313,.504)
        key=rng.choice(('evergreen','evergreen','moss','holly','holly'))
        clump(x,y,z,radius,key)
        for i in range(86 if tree else 27):
            t=2.4*i;h=rng.uniform(-.81,.81);v=radius*sqrt(1-h*h)
            X=x+v*cos(t);Y=y+v*sin(t);Z=z+h*radius
            d=.209 if tree else .094
            b.add([(X-d*cos(t),Y-d*sin(t),Z-.027),(X-.36*d*sin(t),Y+.36*d*cos(t),Z+.023),
                   (X+d*cos(t),Y+d*sin(t),Z-.021),(X+.36*d*sin(t),Y-.36*d*cos(t),Z+.022)],[(0,1,2),(0,2,3)],m[rng.choice(('evergreen','olive','moss'))])
    return b.mesh('外廊 · 常绿乔木' if tree else '外廊 · 修剪灌木')
def _lathe(u,x,y,h,profile,k,n=30):
    vs=[];fs=[]
    for j,(z,r) in enumerate(profile):
        for i in range(n):
            angle=i*2*pi/n
            vs.append((x+r*cos(angle),y+r*sin(angle),h+z))
            if j:
                a=(j-1)*n+i;c=(j-1)*n+(i+1)%n
                fs.append((a,c,c+n,a+n))
    fs.extend([tuple(range(n-1,-1,-1)),tuple(range((len(profile)-1)*n,len(profile)*n))])
    u.b.add(vs,fs,u.m[k])
def _bow(u,x0,x1,fn,width,lo,hi,k,n=26):
    # Watertight extrusion between front curve fn and back curve width.
    vs=[];fs=[]
    for i in range(n+1):
        x=x0+(x1-x0)*i/n;y=fn(x);a=width(x) if callable(width) else y-width
        v=i*4
        vs.extend([(x,a,lo),(x,y,lo),(x,y,hi),(x,a,hi)])
        if i:
            for j in range(4):
                p=v-4+j;q=v-4+(j+1)%4
                fs.append((p,q,q+4,p+4))
    fs.extend([(3,2,1,0),(4*n,4*n+1,4*n+2,4*n+3)])
    u.b.add(vs,fs,u.m[k])
def _rod(u,fn,a,c,h,r,k,n=27):
    for i in range(n):
        x=a+(c-a)*i/n;y=a+(c-a)*(i+1)/n
        u.tube((x,fn(x),h),(y,fn(y),h),r,k,8)
def _air(u,x,y,z):
    b=u.box
    b(x,y,z,.868,.362,.58,'paper')
    u.tube((x-.105,y+.181,z),(x-.105,y+.212,z),.242,'gray',20)
    for j in range(-4,5):
        b(x-.105,y+.218,z+j*.049,.425-.016*j*j,.016,.015,'steel')
    b(x+.294,y+.185,z+.165,.133,.014,.055,'sea')
    for i in (-1,1):
        b(x+i*.316,y,z-.326,.047,.445,.06,'steel')
    u.tube((x+.44,y,z),(x+.63,y-.22,z+.42),.031,'white')
def _wall(u,w,h,d=7.):
    b=u.box
    b(0,-d,h/2,w,.21,h,'ivory')
    for s in (-1,1):b((w/2-.1)*s,-d/2,h/2,.20,d,h,'ivory')
    b(0,-d/2,h-.103,w,d,.206,'ivory')
def _panel(u,x,y,z,w,h,n=4,k='teal'):
    u.frame(x,y,z,w,h,n=n,k=k,glass=False)
    u.box(x,y-.049,z,w-.031,.015,h-.043,'green_glass')
def urns(u):
    b=u.box;t=u.tube;_wall(u,29,16.393)
    b(0,-3.483,.257,28.938,7.101,.615,'sky')
    for j in range(4):
        z=.674+j*3.89
        b(0,-3.5,z-.08,28.87,7,.16,'stone')
        b(0,.01,z+3.5,29,.22,.78,'ivory')
        for i in range(-4,5):
            x=i*3.2
            if j==0 and abs(i)<2:continue
            b(x,.0,z+.396,3.20,.235,.792,'sky' if not j else 'ivory')
            _panel(u,x,0,z+1.941,2.977,2.305,4,'teal' if not j else 'gray')
            for s in (-1,1):b(x+s*1.548,0,z+1.933,.11,.257,2.344,'ivory')
            for k in (-1,1):b(x+k*1.29,-.109,z+1.877,.316,.037,2.216,'cloth')
        if j:
            for side in (-1,1):
                b(side*5.1,.976,z+1.922,.246,2.17,3.844,'ivory')
    for x in (-4.64,-1.54,1.54,4.64):
        b(x,.31,2.527,.39,.666,3.765,'velvet')
    for i in range(3):
        x=(i-1)*3.09
        _panel(u,x,.314,2.45,2.704,3.537,2,'black')
        for v in (-1,1):t((x+.124*v,.45,1.339),(x+.124*v,.45,2.481),.019,'steel')
        b(x,.394,1.723,2.652,.045,.107,'line')
    for j in range(5):
        d=(4-j)*.31;z=.136*(j+1)
        fn=lambda x:2.625+.0314*x*x+d
        _bow(u,-5.32-d*.362,5.32+d*.362,fn,lambda x:.11,.0,z,'stone')
        _bow(u,-5.32-d*.362,5.32+d*.362,lambda x:fn(x)+.02,.332 if j!=4 else lambda x:.317,z-.026,z+.005,'grain')
        for i in range(-8,9):
            x=i*.615;b(x,fn(x)-.14,z+.006,.005,.273,.002,'line')
    for x in (-4.648,4.648):
        y=1.038;h=.686
        _lathe(u,x,y,h,[(0,.266),(.043,.297),(.099,.278),(.224,.205),(.29,.259)],'oak')
        _lathe(u,x,y,h,[(.292,.204),(.383,.253),(.756,.332),(1.22,.337),(1.38,.3),(1.46,.21),(1.625,.159),(1.7,.206),(1.756,.181)],'porcelain')
        _lathe(u,x,y,h,[(.735,.339),(1.154,.344)],'cream')
        for i in range(14):
            a=i*2*pi/14
            t((x+.341*cos(a),y+.341*sin(a),h+.878),(x+.344*cos(a+.293),y+.344*sin(a+.293),h+1.068),.011,'teal')
        for i in (0,1.57,3.14,4.71):t((x+.214*cos(i),y+.214*sin(i),h+1.462),(x+.314*cos(i),y+.314*sin(i),h+1.275),.041,'porcelain')
    for j in range(1,5):
        z=.674+j*3.89;f=lambda x:2.18+.0165*x*x
        _bow(u,-9.78,9.78,f,lambda x:.074,z-.243,z,'white')
        _bow(u,-9.78,9.78,f,.151,z-.254,z+(.822 if j!=4 else .372),'ivory')
        if j!=4:
            _rod(u,lambda x:f(x)-.067,-9.78,9.78,z+1.077,.034,'steel')
            for i in range(-9,10):t((i,f(i)-.067,z+.817),(i,f(i)-.067,z+1.078),.018,'steel')
        for i in range(-3,4):
            x=i*2.912
            b(x,f(x)*.50,z-.327,.176,f(x)-.064,.177,'white')
            t((x+1.27,1.41,z-.311),(x+1.27,1.41,z-.241),.139,'whiteboard',16)
    for side in (-1,1):
        b(side*9.64,1.354,.614,.221,2.788,1.232,'sky')
        b(side*7.58,2.691,.614,4.343,.207,1.232,'sky')
        for x in (5.194,9.566):b(side*x,2.248,2.194,.309,.335,4.398,'velvet')
        _air(u,side*12.49,.328,.871)
        u.instance(u.tree,side*19,6,.0,side*1.67,1.503)
        for i in range(4):u.instance(u.shrub,side*18,2.8+i*2,0,i*.4,1.38)
    u.join('P351 · 弧形五级台阶、双瓶黑柱和绿窗')
def _garden(u,x,y,w,d):
    b=u.box;b(x,y,.078,w,d,.171,'moss')
    for j in (-1,1):
        b(x+j*(w/2-.068),y,.12,.136,d,.248,'ivory')
        b(x,y+j*(d/2-.068),.12,w,.136,.248,'ivory')
    for i in range(int(w/1.35)):
        xx=x-w/2+.838+i*1.35
        u.instance(u.shrub,xx,y+u.rng.uniform(-.468,.468),.159,.74*i,u.rng.uniform(.727,1.195))
def whitebay(u):
    b=u.box;t=u.tube;w=35.2;step=3.42
    _wall(u,w,20.76)
    b(0,1.176,20.633,w,2.671,.245,'ivory')
    for j in range(6):
        z=j*step
        b(0,-2.365,z+.051,w,9.275,.17,'floor')
        b(0,2.202,z+3.296,w,.284,.254,'ivory')
        for i in range(-5,6):
            x=i*3.2
            if i==0:
                if not j:
                    _panel(u,0,1.975,z+1.416,2.923,2.677,4,'stone')
                    b(0,2.052,z+.518,2.884,.076,.807,'whiteboard')
                    b(0,2.358,.066,3.19,.688,.133,'stone')
                    for k in [-1,1]:t((k*.103,2.143,1.089),(k*.103,2.143,1.44),.02,'steel')
                else:
                    b(0,-.716,z+.797,3.2,.198,1.453,'ivory')
                    b(0,-.716,z+2.877,3.2,.198,1.09,'ivory')
                    _panel(u,0,-.712,z+1.925,1.672,.824,2,'steel')
                    for k in (-1,1):b(k*1.222,-.721,z+1.917,.776,.199,.851,'ivory')
                continue
            y=2.118 if not j else -.036
            b(x,y,z+.702,3.2,.214,1.257,'cream' if not j else 'white')
            b(x,y,z+3.196,3.2,.219,.457,'ivory')
            _panel(u,x,y,z+2.133,2.687,1.684,4,'steel')
            for k in (-1,1):b(x+k*1.47,y,z+2.167,.268,.234,1.733,'ivory')
            if j:
                b(x,2.211,z+.624,3.2,.24,1.2,'ivory')
                b(x-1.57,2.211,z+2.204,.244,.277,1.98,'ivory')
                if abs(i)%2:
                    _air(u,x+1.109,.255,z+2.45)
                    for k in range(2):
                        t((x-1.34,.732+k*.436,z+2.826),(x+1.356,.732+k*.436,z+2.826),.017,'red')
                if j in (1,2) and i in (1,-3,4):b(x+.59,2.36,z+1.174,.442,.083,.513,'navy')
            elif abs(i)%2:_air(u,x-.702,2.431,.941)
        for i in range(-3,4):
            x=(i-.5)*6.4
            if abs(x)<w/2:b(x,2.324,z+1.76,.28,.388,3.536,'ivory')
        for i in (-1,1):
            b(i*1.623,2.178,z+1.711,.203,.614,3.422,'ivory')
            b(i*17.462,1.014,z+1.71,.265,2.61,3.416,'ivory')
            b(i*17.432,2.287,z+1.72,.32,.415,3.448,'ivory')
    for j in (-1,1):
        _garden(u,j*9.874,4.208,15.186,3.024)
        for i in (4.91,11.55,15.713):
            u.instance(u.tree,i*j,4.29,.159,j*i,.827 if i<6 else 1.147)
        t((17.71*j,-.283,0),(17.71*j,-.283,20.616),.075,'white')
    u.join('P194 · 五层悬廊、底层窗组与空调机位')
def numberthree(u):
    b=u.box;t=u.tube
    _wall(u,23.94,16.717)
    for j in range(5):
        z=j*3.32
        b(0,-3.45,z+.082,23.94,6.941,.164,'floor')
        for side in (-1,1):
            for i in range(3):
                x=(3.46+i*3.378)*side
                b(x,.001,z+.648,3.38,.248,1.287,'plaster')
                b(x,.001,z+2.926,3.38,.248,.788,'plaster')
                for k in [-1,1]:b(x+.5*k*2.598,.0,z+1.916,.782,.248,1.254,'plaster')
                _panel(u,x,.046,z+1.916,1.851,1.335,3,'gray')
                b(x,.188,z+1.242,1.972,.30,.071,'stone')
                if i<2 or j%2:_air(u,x+.415,.374,z+.893)
            b(side*6.902,.136,z+3.151,10.21,.045,.182,'sky')
            b(side*1.601,1.013,z+1.677,.431,2.24,3.352,'plaster')
            b(side*1.405,2.029,z+1.673,.253,.493,3.347,'whiteboard')
        if j:
            b(0,1.787,z+1.122,2.991,.253,2.243,'plaster')
            b(0,1.787,z+3.223,2.991,.253,.192,'plaster')
            _panel(u,0,1.766,z+2.683,2.654,.875,3,'gray')
            for i in range(-9,10):b(i*.133,1.915,z+2.692,.017,.042,.831,'steel')
        else:
            _panel(u,0,1.615,1.308,2.693,2.621,2,'steel')
            for i in range(-11,12):b(i*.111,1.785,1.288,.026,.026,2.554,'gray')
            b(0,1.803,3.039,2.927,.315,.908,'plaster')
            b(0,2.386,2.887,3.539,1.421,.276,'white')
            b(0,1.909,.089,3.23,1.125,.178,'stone')
            for i in (-1,1):b(.515*i,1.817,.892,.952,.046,1.456,'paper')
    z=7.565
    t((0,1.901,z),(0,1.997,z),.461,'navy',40)
    u.word('3',0,2.009,z,.493,.627,'yellow')
    for j in (-1,1):
        _garden(u,7.055*j,2.478,9.788,3.62)
        for i in (5.226,10.43):u.instance(u.tree,i*j,2.204,.161,i,1.148)
        b(1.909*j,.121,8.265,.188,.204,16.53,'sky')
    u.join('P135 · 三号蓝圆牌、外凸梯井和遮雨板')

def _steel_stair(u):
    # Two offset flights return to an intermediate bridge. The stair foot faces south.
    b=u.box;t=u.tube
    for i in range(2):
        x=2.611+i*1.736;y=10.62 if not i else 6.694;z=.047+i*1.974;pitch=(-1 if not i else 1)*3.926/12
        for j in range(12):
            a=y+(j+.5)*pitch;h=z+(j+1)*1.974/12
            b(x,a,h-.033,1.676,abs(pitch)+.006,.065,'gray')
            b(x,a-.5*pitch,h-.073,1.676,.034,.146,'steel')
        for sign in (-1,1):
            v=x+sign*.787
            for h,r,k in ((-.073,.082,'gray'),(.39,.018,'steel'),(1.06,.041,'steel')):
                t((v,y,z+h),(v,y+12*pitch,z+1.974+h),r,k)
            for j in range(25):
                a=y+.5*j*pitch;h=z+j*1.974/24
                t((v,a,h-.021),(v,a,h+1.06),.014 if j%6 else .026,'steel',6)
    for x in (1.99,4.94):t((x,5.897,0),(x,5.897,1.935),.192,'stone',16)
    b(3.48,5.862,1.92,3.406,1.664,.202,'steel')
    b(2.419,11.493,3.871,5.523,1.756,.245,'floor')
    for x in (.006,4.889):t((x,11.559,0),(x,11.559,3.766),.153,'stone',16)
    b(-.943,9.141,3.871,1.66,6.452,.246,'floor')
    def fence(a,c,z):
        X,Y=a;dx=c[0]-X;dy=c[1]-Y;n=round(sqrt(dx*dx+dy*dy)/.126)
        for f in (.235,1.032):t((X,Y,z+f),(X+dx,Y+dy,z+f),.034,'steel')
        for j in range(n+1):
            x=X+j*dx/n;y=Y+j*dy/n
            t((x,y,z),(x,y,z+1.03),.017,'steel',6)
    fence((1.807,5.064),(5.124,5.064),2.02)
    for x in (1.807,5.124):fence((x,5.064),(x,6.695),2.02)
    fence((-1.734,12.333),(5.126,12.333),3.994)
    fence((-1.734,12.333),(-1.734,5.883),3.994)
    fence((-.156,5.95),(-.156,10.665),3.994)
    fence((-.156,10.665),(3.556,10.665),3.994)
    fence((5.126,10.665),(5.126,12.333),3.994)
def _oculus(u,x,y,z):
    # Through-opening with polygon-to-circle reveals in the adjoining spandrel.
    vs=[];fs=[];n=32
    for i in range(n):
        a=i*2*pi/n;v,w=cos(a),sin(a)
        for dx,r in ((.091,1.01/max(abs(v),abs(w))),(.091,.685),(-.091,.685),(-.091,1.01/max(abs(v),abs(w)))):
            vs.append((x+dx,y+r*v,z+r*w))
    for i in range(n):
        a=4*i;b=(i+1)%n*4
        for j in range(3):fs.append((a+j,b+j,b+j+1,a+j+1))
    u.b.add(vs,fs,u.m['ivory'])
def roundwing(u):
    b=u.box;t=u.tube
    r=7.55
    f=lambda x:sqrt(r*r-x*x)-1.51
    _steel_stair(u)
    for x in (-7.421,7.421):
        b(x,-3.871,10.25,.35,7.26,20.51,'ivory')
    b(0,-7.409,10.242,15.1,.295,20.48,'ivory')
    for j in range(6):
        z=3.982*j
        _bow(u,-7.427,7.427,f,lambda x:-7.3,z-.239,z,'ivory',36)
        if j<2:
            for x in (-6.53,-3.991,.913,5.946):
                t((x,f(x)-.24,z),(x,f(x)-.24,z+3.766),.244,'stone' if not j else 'white',16)
            if j:
                for a,c in [(-7.376,-1.779),(-.086,7.376)]:
                    for h in (.137,1.072):_rod(u,f,a,c,z+h,.032,'steel')
                    for i in range(41):
                        x=a+(c-a)*i/40
                        t((x,f(x),z),(x,f(x),z+1.069),.016,'steel',6)
            b(0,-.822,z+1.832,14.36,.154,3.648,'ivory')
            for i in range(-2,3):_panel(u,i*2.803,-.682,z+1.704,2.74,2.912,4,'teal')
            continue
        if j==5:
            _bow(u,-7.43,7.43,f,.241,z,z+1.209,'ivory',36)
            continue
        for low,hi in ((0,1.009),(2.843,3.751)):_bow(u,-7.427,7.427,f,.231,z+low,z+hi,'ivory',36)
        _bow(u,-7.427,7.427,lambda x:f(x)-.104,.062,z+1.008,z+2.846,'green_glass',36)
        for i in range(18):
            h=z+1.066+.099*i
            _bow(u,-7.427,7.427,lambda x:f(x)-.022,.108,h,h+.038,'louver',36)
        for i in range(-8,9):
            a=1.343*i/8;x=r*sin(a)
            b(x,f(x)-.046,z+1.928,.055,.129,1.865,'steel',-a)
    for x in (-4.03,3.992):
        t((x,f(x)+.084,7.702),(x,f(x)+.084,21.232),.189,'white',16)
    for side in (-1,1):
        x=side*11.518
        for j in range(5):
            z=j*3.98
            b(x,-.691,z+.041,8.138,3.20,.171,'stone')
            if j:
                b(x,.82,z+.58,8.102,.158,1.079,'ivory')
                _panel(u,x,.813,z+2.337,7.94,2.362,9,'steel')
        b(x,-.691,19.95,8.155,3.2,.294,'ivory')
    # West return, five open balconies under the row of genuine circular apertures.
    for j in range(5):
        z=j*3.98
        b(-18.274,10.451,z+.041,6.807,22.75,.201,'stone')
        b(-15.091,10.451,z+.628,.257,22.706,1.18,'ivory')
        b(-15.091,10.451,z+3.741,.417,22.706,.463,'ivory')
        b(-21.625,10.451,z+1.947,.26,22.706,3.908,'ivory')
        for i in range(8):b(-15.102,-.79+i*3.2,z+1.902,.382,.359,3.75,'ivory')
        t((-15.024,-.877,z+1.424),(-15.024,21.742,z+1.424),.036,'steel')
    b(-18.274,10.448,19.946,6.806,22.75,.213,'stone')
    for i in range(11):_oculus(u,-15.065,.283+i*2.02,21.061)
    b(-18.259,10.446,22.158,7.525,23.397,.209,'white')
    b(17.928,-.19,10.31,7.09,12.425,20.62,'ivory')
    for i in range(5):
        z=3.99*i
        _panel(u,17.916,6.125,z+1.975,5.991,2.325,7,'teal')
        b(17.928,6.147,z+.582,7.136,.084,.232,'sky')
    for x,y,s in [(-9.78,6.69,1.05),(9.997,8.922,1.332),(5.4,16.183,1.346),(-11.276,17.806,1.183)]:
        _garden(u,x,y,4.13,3.749)
        u.instance(u.tree,x,y,.153,.411*y,s)
    for x,y in ((-3.769,8.481),(6.332,6.476),(6.782,10.379),(-3.824,11.79)):
        u.instance(u.shrub,x,y,0,y,1.22)
    u.join('P125 · 双跑钢梯与架空连廊、弧形百叶和圆洞墙')

def build(s):
    parent=bpy.data.collections.new('实拍待定位 · 校舍外观四组');s.collection.children.link(parent)
    m=palette()
    for k,c in [('porcelain',(.036,.048,.046)),('moss',(.067,.152,.036)),('holly',(.026,.087,.022)),
                ('olive',(.199,.267,.062)),('plaster',(.603,.581,.512)),('green_glass',(.049,.105,.108)),
                ('louver',(.067,.185,.166))]:
        m[k]=mat('外廊 · '+k,c,.29 if k in ('louver','green_glass') else 0.,.14 if k in ('porcelain','green_glass') else .56)
    m['ivory']=_cladding('外廊 · 乳白方砖',(.71,.696,.647),.104,.104,.002)
    m['sky']=_cladding('外廊 · 雾蓝瓷砖',(.374,.439,.518),.103,.103,.002)
    m['paving']=_cladding('外廊 · 石板路',(.436,.419,.375),.742,.742,.0031)
    tree=_bush(m,True);shrub=_bush(m,False)
    for key,fn in [('urns',urns),('whitebay',whitebay),('three',numberthree),('roundwest',roundwing)]:
        u=Wing(parent,key,m);u.tree=tree;u.shrub=shrub;_skin(u);fn(u)
    return dict(suites=4,urns=2,curved_risers=5,round_windows=11,steel_risers=24,linked_to_campus=False)
