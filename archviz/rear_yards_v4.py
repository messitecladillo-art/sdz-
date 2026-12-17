"""Detached yard studies. The short pieces share a movable parent for viewing.
They do not establish a connection to each other or to an identified building.
P243/P269, P326, P337; P280/P336 and V012/V017; P228, P041/P285, P233/P400.
"""
from math import pi,cos,sin
import json,bpy
from gym_v4 import Unit
from lanes_v4 import _palette,_tree,_win,_ac
from streetlife import Parts
V4_TEXT=''
PADS=((755.,1135.,-90.),(820.,1135.,-90.),(560.,1205.,-90.))
VIEWS={}
def shot(i,key,title,eye,target,lens):
    def tr(p):return tuple(a+b for a,b in zip(PADS[i],p))
    VIEWS[key]=('待定位参考 · '+title,tr(eye),tr(target),lens)
shot(0,'yard_grille','粉砖侧廊与草皮窄院',(13.35,.41,1.58),(1.,-.43,1.19),22)
shot(0,'yard_utility','单层设备间与白铁门',(-4.5,14.9,1.63),(.33,6.18,1.59),21)
shot(1,'yard_parking','楼后车位与保温管',(12.81,-5.11,1.73),(-3.19,.18,2.15),22)
shot(1,'yard_booth','树下木亭与绿桶',(-6.31,4.84,1.53),(.72,8.53,1.21),24)
shot(2,'yard_blue','蓝窗树荫小路',(12.69,.12,1.69),(-1.45,-.81,1.83),20.5)
shot(2,'yard_end','浅灰楼翼与分缝端墙',(14.97,15.44,1.76),(5.29,9.24,4.44),19.5)
def prepare(s):pass

def _bin(m,key):
    b=Parts()
    vs=[(i*w,j*d,z) for w,d,z in ((.219,.238,.083),(.289,.293,.931))
        for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]
    b.add(vs,[(0,3,2,1),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)],m[key])
    b.box(0,.013,.946,.621,.658,.071,m[key]);b.box(0,.021,1.001,.527,.503,.051,m[key])
    b.box(0,-.295,.998,.416,.05,.048,m['iron'])
    for q in (-1,1):
        b.wheel((q*.237,-.212,.102),.074,.029,m['black'],12,5)
        b.tube((q*.226,-.212,.102),(q*.261,-.212,.102),.046,m['line'],8)
        b.box(q*.186,.289,.999,.102,.081,.038,m[key])
    return b.mesh('后院 · 翻盖环卫桶 '+key)

def _pink(u,m,ac,bins):
    b=Parts();box=b.box;t=b.tube
    box(0,0,-.085,38.6,34.6,.167,m['stone'])
    # P269. Court is seen through the dark double-leaf gate.
    box(-1,-5.08,4.236,27.7,5.66,8.47,m['pink'])
    box(-2.5,1.763,1.178,26.947,.205,2.368,m['white'])
    box(-12.617,.146,1.15,.161,3.281,2.29,m['white'])
    box(-.874,-.222,.031,23.814,3.735,.067,m['turf'])
    box(-4.21,-1.203,3.282,16.61,2.026,.217,m['tile'])
    box(-4.21,-.232,3.488,16.61,.157,.499,m['pink'])
    for x in (-11.57,-7.92,-4.27,-.62,3.03):
        box(x,-.396,1.695,.348,.348,3.184,m['pink'])
        box(x,-.396,.233,.411,.414,.34,m['stone'])
        _win(b,m,x+1.128,-2.233,2.454,1.923,.744,3)
        if x<1:u.put(ac,x+.78,-2.22,2.741)
    _win(b,m,7.429,-2.243,2.493,5.71,.728,6)
    for x in (5.321,9.641,-8.92):
        t((x,-2.091,.135),(x,-2.091,7.93),.048,m['white'])
    box(1.44,-2.131,1.137,1.243,.159,2.217,m['blue'])
    _win(b,m,1.43,-2.028,1.71,1.094,.916,2,1,'frost')
    for x in (-10.38,-6.9,-2.211):
        box(x,-1.819,.498,.988,.548,.054,m['white'])
        for q in (-1,1):box(x+.387*q,-1.799,.271,.039,.456,.41,m['steel'])
    for x in (3.06,9.64):
        for y in (-1.893,1.709):box(x,y,1.228,.082,.078,2.417,m['black'])
    for q in (-1,1):
        y0=-.086+.88*q
        for h in (.122,2.321):box(9.65,y0,h,.062,1.756,.064,m['black'])
        for j in range(8):
            y=y0+(j-3.5)*.242
            box(9.65,y,1.211,.047,.039,2.21,m['black'])
            if j<7:box(9.65,y+.121,.574+.387*(j%4),.038,.243,.041,m['black'])
    box(9.705,-.096,1.033,.075,.284,.062,m['iron'])
    t((9.75,-.086,.917),(9.75,-.086,.992),.033,m['rust'])
    box(7.35,-1.869,.224,4.095,.651,.347,m['pink'])
    box(7.35,-1.883,.423,4.008,.567,.123,m['hedge'])
    u.put(bins[0],7.16,-1.051,.066,-.25)
    st=Parts();st.box(0,0,.387,.32,.31,.034,m['stool'])
    for q in (-1,1):
        st.box(q*.131,0,.134,.033,.294,.047,m['stool'])
        for k in (-1,1):st.box(q*.131,k*.126,.192,.038,.036,.367,m['stool'])
    stool=st.mesh('后院 · 蓝色塑料方凳')
    for j,x in enumerate((-9.542,-6.236,-4.421,-2.972,-2.891,-2.964,1.113,.47)):
        u.put(stool,x,-1.255,.068+max(0,min(j-3,5-j))*0.114+(.21 if j==5 else 0),.07*(j%2))
    # P326. Separate equipment shed; rust seams in the white panel gate follow P337.
    box(-3.48,4.088,1.861,18.31,4.127,3.722,m['pink'])
    box(-3.48,4.106,3.742,18.539,4.309,.124,m['line'])
    for x in (-10.404,-6.823,1.644,4.035):
        _win(b,m,x,6.156,1.763,1.041,1.486,2)
        for k in range(6):box(x+(k-2.5)*.157,6.333,1.761,.023,.035,1.487,m['iron'])
    for q in (-1,1):
        box(-2.91+.427*q,6.189,1.142,.842,.133,2.284,m['iron'])
        box(-2.91+.427*q,6.273,1.833,.247,.038,.154,m['white'])
        box(-2.91+.073*q,6.305,1.024,.126,.091,.056,m['black'])
    box(-2.91,6.365,.085,1.871,.56,.167,m['base'])
    for x in (-12.48,5.589):t((x,6.318,.079),(x,6.318,3.807),.036,m['rust'])
    for k in range(20):
        def cable(j):return (-12.48+.89*j,6.359,3.494-.349*abs(sin(j*pi/7)))
        t(cable(k),cable(k+1),.015,m['black'],5)
    for q in (-1,1):
        box(-11.832+.303*q,6.58,1.052,.034,.047,2.081,m['rust'])
    for j in range(7):box(-11.829,6.574,.201+.294*j,.619,.044,.034,m['rust'])
    box(8.515,6.134,1.18,5.381,.129,2.372,m['white'])
    for j in range(7):
        x=5.826+.897*j
        box(x,6.205,1.18,.019,.019,2.354,m['rust'])
        for h in (.488,1.751):box(x+.042,6.225,h-.114,.014,.012,.227,m['rust'])
    for h in (.494,1.764,2.367):box(8.512,6.222,h,5.392,.025,.031,m['brown'])
    for x in (5.761,11.344):
        box(x,6.124,1.458,.449,.484,2.903,m['white']);box(x,6.125,2.961,.554,.577,.15,m['tile'])
    box(8.53,6.264,1.163,.528,.067,.057,m['rust'])
    box(8.54,6.301,1.074,.113,.073,.145,m['black'])
    for x in (-15.02,-8.211,4.428,12.097):_tree(u,b,m,x,1.948 if abs(x)<11 else 3.19,7.16)
    u.add(b,'独立参考 · 草皮窄院、铁栅、单层附房和白铁门')

def _parking(u,m,ac,bins):
    b=Parts();box=b.box;t=b.tube
    box(0,0,-.087,41,36,.173,m['stone'])
    box(0,-10.36,5.02,33.27,5.874,10.05,m['tile'])
    box(0,-7.406,1.329,33.24,.121,2.665,m['blue'])
    for j in range(7):
        x=(j-3)*4.49
        _win(b,m,x,-7.337,2.351,3.584,1.861,4)
        _win(b,m,x,-7.337,6.635,3.584,1.861,4)
        if j%2:u.put(ac,x-.976,-7.346,3.826)
    box(0,-6.544,.092,30.371,1.426,.164,m['leaf'])
    for q in (-1,1):
        x=-6.142+.488*q;y=-5.386;q2=.236*q
        pts=[(x,y,.24),(x,y,3.963),(x,y-.336,4.247),(x,-7.487,4.247)]
        for p,r in zip(pts,pts[1:]):t(p,r,.177,m['steel'],10)
        for h in (.76,1.681,2.898,3.788):t((x,y,h),(x,y,h+.058),.201,m['iron'],10)
    for j in range(6):u.put(bins[0],9.06-1.022*j,-5.398,.011,.071*cos(j*4.11))
    for j in range(3):u.put(bins[int(j==2)],3.318+.719*j,8.423,.023,pi+.095*(j-1))
    # P280. Slatted kiosk with a dark glazed front and broad thin eaves.
    x=.312;y=8.861
    box(x,y,.118,1.44,1.229,.216,m['base'])
    box(x,y,1.223,1.285,1.091,2.026,m['brown'])
    for k in range(21):
        for q in (-1,1):box(x+q*.658,y,.261+k*.093,.041,1.108,.075,m['plank'])
        box(x,y-.549,.263+k*.093,1.318,.043,.077,m['plank'])
    box(x,y-.593,1.33,1.124,.042,1.427,m['window'])
    for q in (-1,1):
        box(x+q*.571,y-.641,1.332,.064,.088,1.529,m['brown'])
        box(x,y-.642,1.328+q*.731,1.194,.085,.065,m['brown'])
    box(x,y,2.263,1.819,1.726,.157,m['brown']);box(x,y,2.363,1.869,1.76,.046,m['iron'])
    box(x,y-.768,2.15,.646,.062,.044,m['buff'])
    box(0,10.876,.106,34.5,1.218,.208,m['leaf'])
    for i in range(7):_tree(u,b,m,-13.41+i*4.399,10.887,6.512+1.287*sin(i))
    # P336. Shared car meshes are already packaged in the source scene.
    cars=[me for me in bpy.data.meshes if me.name.startswith('~car') and len(me.polygons)]
    for j in range(6):
        x=-11.656+j*2.806
        box(x,3.119,.007,.086,5.354,.012,m['white'])
        if j<5 and j!=2 and cars:u.put(cars[j%len(cars)],x+1.384,3.168,.016,pi/2+.031*cos(j))
    for x in (8.689,11.473,14.257):
        box(x,3.12,.007,.078,5.346,.012,m['white'])
    if cars:u.put(cars[0],10.038,3.294,.016,-pi/2)
    for x in (-16.358,16.359):
        box(x,.186,1.262,.211,20.816,2.549,m['tile'])
        for y in (-5,0,5):box(x,y,1.303,.436,.417,2.638,m['white'])
    # Rear service walk from the video samples, behind the study wall.
    for i in range(6):
        x=(i-2.5)*4.38
        _win(b,m,x,-13.326,1.67,2.63,1.674,3,-1,'frost')
        u.put(ac,x-1.342,-13.384,2.61,pi)
    t((-15.6,-13.634,.419),(15.64,-13.634,.419),.065,m['iron'])
    box(0,-16.793,.181,32.821,1.965,.291,m['hedge'])
    box(0,-15.807,.188,32.885,.114,.375,m['white'])
    u.add(b,'独立参考 · 楼后车位、保温管、条板木亭与小道')
    return 5 if cars else 0

def _blue(u,m,ac):
    b=Parts();box=b.box;t=b.tube
    box(0,0,-.092,43,40,.181,m['stone'])
    box(0,-6.696,3.742,32.536,7.384,7.481,m['white'])
    for j in range(6):
        x=(j-2.5)*5.059
        for z in (2.087,5.835):_win(b,m,x,-2.987,z,4.682,1.824,5,1,'cobalt')
    for z in (3.666,7.416):box(0,-2.923,z,32.681,.263,.164,m['blue'])
    box(0,-2.018,.123,31.947,1.436,.22,m['soil'])
    box(0,-1.319,.16,32.04,.117,.308,m['tile'])
    box(0,3.451,.103,32.63,4.092,.204,m['soil'])
    box(0,1.393,.143,32.71,.104,.284,m['tile'])
    for x in (-13.69,-7.21,-2.82,6.3,11.87):
        _tree(u,b,m,x,2.829,7.883+1.23*sin(x))
    for x in (-10.532,8.771):_tree(u,b,m,x,-1.913,7.58)
    # P228. Stacked slats and pipe ends remain at the edge of the path.
    for j in range(6):
        box(6.718,-1.961,.254+j*.091,2.126,.421,.074,m['frost' if j%2 else 'line'],j*.019)
    for j in range(3):
        y=-1.562-.282*j
        t((8.978,y,.327),(11.546,y,.327),.116,m['sink'],10)
        t((11.544,y,.327),(11.553,y,.327),.091,m['iron'],10)
    t((1.017,1.914,.283),(1.017,1.914,3.859),.046,m['steel'])
    t((1.017,1.914,3.859),(1.017,1.365,4.133),.042,m['steel'])
    box(1.017,1.35,4.119,.456,.183,.091,m['iron'])
    # P233 and P400: pale square tiles, set-back gable, projecting glazed room.
    box(-1.864,7.294,6.81,22.37,4.9,13.626,m['tile'])
    box(9.56,6.649,6.798,1.67,3.664,13.617,m['tile'])
    for j in range(4):
        z=3.366*j
        box(-1.859,9.784,z+.471,22.386,.117,.394,m['blue'])
        box(9.583,8.497,z+.481,1.646,.099,.386,m['blue'])
        for k in range(6):
            x=-11.21+3.651*k
            _win(b,m,x,9.79,z+1.956,2.791,1.909,3)
            if j==0 and k in (0,2):u.put(ac,x+.47,9.849,.512)
        _win(b,m,9.569,8.506,z+1.941,1.211,1.933,2)
    box(4.168,10.605,1.621,7.351,1.617,3.244,m['blue'])
    for x in (1.762,4.176,6.579):_win(b,m,x,11.421,1.968,2.213,1.993,3)
    box(4.16,10.658,3.319,7.641,2.027,.179,m['tile'])
    u.put(ac,6.017,11.582,.643)
    box(3.611,11.991,.087,15.295,1.108,.17,m['leaf'])
    box(3.611,12.593,.097,15.487,.108,.203,m['white'])
    for x in (-10.355,-2.674,10.921):_tree(u,b,m,x,11.835,5.615 if x>5 else 8.021)
    # P041/285 show an aluminium slider and deep ceramic sill. The remote
    # town roofscape has no measured relation to these two elevations.
    _win(b,m,-10.626,-10.366,1.739,2.398,1.557,3,-1,'frost')
    box(-10.63,-10.556,.933,2.589,.408,.094,m['tile'])
    u.put(ac,-10.017,-10.587,.56,pi)
    u.add(b,'独立参考 · 蓝窗树径与灰砖端墙院落')

def build(s):
    if s.get('sdz_yards_v4'):return json.loads(s['sdz_yards_v4'])
    from classrooms import material
    m=_palette()
    for key,v in [('stool','2182b4'),('turf','396638'),('plank','7a4c38'),('cobalt','245885'),('soil','685344')]:
        m[key]=material('院落 · '+key,v,.3 if key=='cobalt' else .52)
    m['plank']['sdz_surface']='旧木'
    ac=bpy.data.meshes.get('服务巷 · 圆风扇外机与三角支架') or _ac(m)
    bins=(_bin(m,'mint'),_bin(m,'iron'))
    pink=Unit(s,'V4 待定位 · 粉砖窄院与设备间',PADS[0],'P243 P269、P326、P337。不同片段并置，未证实在同一处。')
    _pink(pink,m,ac,bins)
    parking=Unit(s,'V4 待定位 · 楼后木亭与停车地',PADS[1],'P280 P336，V012 V017 仅补证后巷构造。具体楼名和相邻关系未定。')
    cars=_parking(parking,m,ac,bins)
    blue=Unit(s,'V4 待定位 · 蓝窗小路与端墙',PADS[2],'P228、P041 P285、P233 P400。条窗与树道分段建模，朝向待定。')
    _blue(blue,m,ac)
    out=dict(yards=3,bins=10,stools=8,cars=cars,linked_to_campus=False)
    s['sdz_yards_v4']=json.dumps(out)
    return out
