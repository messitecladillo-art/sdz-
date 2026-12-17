"""Detached reference sets. Every building connection is provisional.
P017/P065 with V024, V025 in a separate yard, P318 ground units.
V006/V023 service lane plus the independent V005 balcony study.
P093/127/162/168/177 tiled gym alley. No registration to the site map.
"""
from math import pi,cos,sin
import bpy,json,random
from gym_v4 import Unit
from garden_v4 import _oval
from streetlife import Parts
V4_TEXT=''
VIEWS={}
PADS=((690.,920.,-90.),(755.,920.,-90.),(820.,920.,-90.))
def shot(i,key,title,p,q,lens):
    def move(pt):return tuple(a+b for a,b in zip(PADS[i],pt))
    VIEWS[key]=('待定位参考 · '+title,move(p),move(q),lens)
shot(0,'lane_tower','外机排窗与架空转角',(-21.6,13.2,1.9),(-4.0,-.76,8.54),19)
shot(0,'lane_gallery','规则白柱与悬廊',(-14.76,-19.32,1.63),(1.7,-11.71,3.22),23)
shot(1,'lane_service','白墙条窗与排水沟',(16.51,1.68,1.68),(.05,-2.21,3.14),20)
shot(2,'lane_gym','体育馆侧巷与低矮附房',(11.83,.13,1.64),(-1.28,-.82,1.68),22)
def prepare(s):pass

def _palette():
    from classrooms import material
    vals={'white':'ecebe3','tile':'dddcd6','blue':'b0b9c0','line':'878785','steel':'bfc3c4',
     'stone':'9a9892','base':'878176','iron':'494b49','slit':'282c2c','window':'516163',
     'blind':'a8a297','pink':'d6a990','buff':'c19c7d','brown':'6c5440','rust':'8b362f',
     'frost':'919e9c','leaf':'435935','hedge':'657a48','petal':'b95476','tarp':'184c90',
     'rubber':'b53e4b','mint':'2c9565','black':'282e30','light':'f8f9ee','sink':'b9ced0'}
    m={k:material('服务巷 · '+k,v,.28 if k in ('steel','window','stone','sink') else .58,
                  .59 if k in ('steel','iron') else 0) for k,v in vals.items()}
    for k in ('tile','blue','pink'):
        m[k]['sdz_surface']='水洗面砖';m[k]['sdz_square_tile']=.071
    for k in ('stone','base'):m[k]['sdz_surface']='天然石材'
    glass=m['window'].node_tree.nodes.get('Principled BSDF')
    glass.inputs['Metallic'].default_value=.26;glass.inputs['Coat Weight'].default_value=.48
    return m

def _ac(m):
    # Camera looks towards local -Y. Bracket and drain stub belong to each unit.
    b=Parts();box=b.box;t=b.tube
    box(0,.238,0,.844,.334,.566,m['white'])
    box(.297,.413,.155,.142,.012,.046,m['blue'])
    t((-.116,.4,0),(-.116,.42,0),.243,m['iron'],22)
    t((-.116,.429,0),(-.116,.445,0),.049,m['tile'],10)
    for i in range(18):
        a=i*pi/9
        t((-.116,.44,0),(-.116+.245*cos(a),.44,.245*sin(a)),.006,m['steel'],4)
    for q in (-1,1):
        x=.312*q
        box(x,.219,-.312,.046,.461,.04,m['iron'])
        t((x,.017,-.533),(x,.373,-.333),.016,m['iron'],5)
    t((.435,.251,-.092),(.53,.168,-.274),.026,m['iron'])
    t((.53,.168,-.274),(.522,.024,-.365),.023,m['iron'])
    return b.mesh('服务巷 · 圆风扇外机与三角支架')

def _win(b,m,x,y,z,w,h,n=3,q=1,key='window'):
    box=b.box
    box(x,y+q*.046,z,w,.095,h,m['slit'])
    dx=(w-.096)/n
    for i in range(n):
        xp=x+(i-(n-1)/2)*dx
        box(xp,y+q*.099,z,dx-.036,.033,h-.057,m[key])
        box(xp-dx/2,y+q*.121,z,.041,.043,h,m['steel'])
    for j in (-1,1):box(x,y+q*.10,z+j*(h-.027)/2,w+.054,.096,.055,m['white'])
    box(x+w*.5-.037,y+q*.117,z,.056,.067,h,m['steel'])
    box(x,y+q*.116,z+h*.274,w-.05,.058,.037,m['steel'])

def _rail(b,m,x,y,z,width):
    box=b.box;box(x,y,z+.982,width,.055,.051,m['iron'])
    n=round(width/.15)
    for i in range(n+1):box(x-width/2+i*width/n,y,z+.482,.016,.016,.976,m['steel'])

def _tree(u,b,m,x,y,h):
    p=bpy.data.collections.get('园林写实 · cam0 · 香樟')
    if p:
        ob=bpy.data.objects.new('夹道乔木',None);ob.parent=u.root;u.col.objects.link(ob)
        ob.instance_type='COLLECTION';ob.instance_collection=p;ob.location=(x,-y,.13)
        ob.scale=(.092*h,.092*h,.104*h);ob.rotation_euler.z=x
    else:
        b.tube((x,y,.09),(x+.13,y,h*.81),.088,m['brown'])
        for i in range(8):
            _oval(b,(x+.159*h*cos(i*2.1),y+.156*h*sin(i*2.1),h*(.648+.041*i)),.211*h,.213*h,.223*h,m['leaf' if i%2 else 'hedge'],8)

def _tower(u,m,me):
    b=Parts();box=b.box;t=b.tube;n=0
    box(0,0,-.105,54,47,.209,m['stone'])
    box(1.91,-4.7,10.011,31.80,9.43,20.02,m['tile'])
    box(.77,-4.33,20.971,38.31,12.78,.252,m['tile'])
    box(1.9,-4.72,20.382,30.86,8.431,.761,m['white'])
    box(2.3,.221,.463,30.872,.514,.926,m['base'])
    # Paired local condensers, single ones and a few open bays.
    for j in range(6):
        z=.14+3.296*j
        box(2.064,.036,z+.276,31.382,.089,.483,m['blue'])
        box(2.024,.079,z+2.778,31.5,.103,.123,m['line'])
        for i in range(16):
            x=-12.94+1.922*i
            _win(b,m,x,.022,z+1.784,1.187,1.765,2,1,'blind' if (i+3*j)%7==0 else 'window')
            box(x-.913,.184,z+1.598,.466,.363,3.194,m['tile'])
            if (i*3+j*5)%7 in (1,4) and j>0:
                q=1 if (i+j)%3 else 2
                for k in range(q):
                    u.put(me,x-.41,.384,z+.188+k*.602);n+=1
                t((x-.968,.392,z+.45),(x-.968,.392,z+1.76),.021,m['iron'])
    for x in (-14.24,-17.812):
        box(x,-3.567,10.28,.413,7.942,20.56,m['tile'])
        box(x,.427,1.26,.48,.151,2.52,m['base'])
    for i in range(5):
        z=i*3.836
        box(-15.937,-3.731,z+.36,3.743,7.996,.298,m['white'])
        _win(b,m,-15.935,-1.944,z+1.987,3.4,3.16,4)
        if i>0:
            _rail(b,m,-15.926,.284,z+.498,3.31)
            box(-15.928,.245,z+.468,3.31,.131,.528,m['blue'])
    for k in range(6):box(-17.593+k*.636,-2.941,20.624,.076,6.65,.07,m['iron'])
    for i in range(4):box(-15.87,.51+i*.295,.222-i*.052,3.585,.347,.411-i*.102,m['stone'])
    for x in (-10.8,4.23,15.26):t((x,.495,.211),(x,.495,19.766),.056,m['white'])
    box(1.26,1.919,.082,29.165,2.215,.159,m['leaf'])
    for x in (-11,-6.5,-.14,6.93,11.45):_tree(u,b,m,x,1.94,5.41+.611*cos(x))
    # V025: independent white post bridge, viewed across the open court.
    box(0,-13.472,3.743,34.245,3.313,.291,m['white'])
    box(0,-15.061,4.075,34.23,.157,.467,m['tile'])
    for q in (-1,1):
        _rail(b,m,0,-13.481+1.588*q,4.059,34.22)
        for j in range(7):
            x=(j-3)*5.54
            box(x,-13.48+q*1.226,1.794,.437,.431,3.596,m['tile'])
            box(x,-13.48+q*1.226,.34,.461,.461,.681,m['base'])
            box(x,-13.48+q*1.226,3.433,.694,.583,.363,m['white'])
    for i in range(7):
        x=(i-3)*4.23
        _win(b,m,x,-9.445,1.836,3.91,2.227,5,-1)
        box(x,-9.55,2.999,4.144,.251,.088,m['white'])
        box(x,-9.601,.389,3.969,.32,.649,m['blue'])
    for i in range(3):
        x=2.92+i*1.65
        u.put(me,x,-9.832,.611,pi);n+=1
    for i in range(2):
        for j in range(7):
            box(17-i*33.9,-13.39+(j-3)*.318,.289+j*.111,2.024,.326,.179+j*.219,m['stone'])
    # Keep the edge of this detachable study outside the two eye-level frames.
    box(24.17,0,1.14,.23,46.9,2.28,m['white'])
    box(0,-22.41,1.14,48.4,.206,2.28,m['white'])
    box(24.17,0,2.305,.36,46.97,.083,m['line'])
    for y in (-19.36,-15.18,-8.07,-2.22,3.41,8.55,14.093,19.43):
        _tree(u,b,m,22.08,y,6.84+1.3*cos(y))
    for x in (-8.51,-1.84,5.71,11.63,17.51):
        _tree(u,b,m,x,-21.11,5.02+.84*sin(x))
    u.add(b,'外机楼参考 · 端部挑空、排窗与独立白柱过廊')
    return n

def _alley(u,m,me):
    b=Parts();box=b.box;t=b.tube;n=0
    box(0,0,-.093,49.81,41.06,.185,m['stone'])
    box(0,-6.78,8.642,34.51,7.913,17.284,m['white'])
    for j in range(5):
        z=3.423*j
        box(0,-2.78,z+.11,34.448,.131,.174,m['tile'])
        for i in range(8):
            x=(i-3.5)*4.256;_win(b,m,x,-2.801,z+1.849,4.008,1.845,4)
            if (i+2*j)%9!=0:
                u.put(me,x-1.548,-2.712,z+.631);n+=1
    for x in (-15.3,-6.62,6.19,15.138):
        t((x,-2.62,.092),(x,-2.62,17.126),.05,m['white'])
        for j in range(5):box(x,-2.601,.903+j*3.43,.148,.151,.062,m['line'])
    box(0,6.534,3.956,34.51,6.072,7.912,m['tile'])
    for j in range(7):
        x=(j-3)*4.816
        _win(b,m,x,3.502,2.029,4.552,2.446,5,-1)
        box(x,3.017,.761,4.292,.621,.246,m['white'])
        for q in (-1,0,1):box(x+q*1.6,3.041,.422,.176,.453,.701,m['white'])
    box(0,2.901,3.671,34.86,1.276,.221,m['tile'])
    box(0,2.439,.041,34.75,.311,.087,m['black'])
    for i in range(246):box(-17.15+i*.14,2.433,.101,.089,.281,.033,m['line'])
    for z in (.458,1.07):u.put(me,6.967,2.999,z,pi);n+=1
    box(8.537,1.728,.51,.574,.589,.867,m['mint']);box(8.536,1.739,.975,.632,.648,.088,m['mint'])
    for q in (-1,1):b.wheel((8.542+q*.281,1.968,.109),.076,.028,m['black'],12,5)
    box(-17.56,.23,1.612,.417,7.68,3.221,m['white']);box(-17.273,-.439,1.18,.174,1.606,2.314,m['black'])
    box(-17.44,.23,3.28,1.28,7.891,.171,m['base'])
    # Separate V005 drying court on the reverse side. Do not imply it is
    # joined to the long strip-window wing or registered to a particular dorm.
    box(1.,14.386,7.117,27.12,5.759,14.23,m['white'])
    for j in range(4):
        z=j*3.54
        for i in range(6):
            x=(i-2.5)*4.369+1
            _win(b,m,x,17.274,z+1.876,2.993,1.724,3)
            box(x,18.043,z+.112,4.368,1.61,.182,m['tile'])
            box(x,18.79,z+.551,4.372,.14,.782,m['white'])
            _rail(b,m,x,18.794,z+.177,4.362)
            u.put(me,x+1.291,17.352,z+2.762);n+=1
            if (i+j)%3==1:
                t((x-1.891,18.347,z+2.833),(x+1.893,18.347,z+2.833),.016,m['steel'])
                for k in range(4):
                    xx=x-1.491+.635*k;key=('white','iron','window','black')[k]
                    box(xx,18.35,z+2.217,.431,.047,.91,m[key])
                    t((xx,18.347,z+2.836),(xx,18.35,z+2.517),.008,m['iron'])
    u.add(b,'后巷参考 · 连续长窗、绿桶排水篦与独立晾晒院')
    return n

def _annex(u,m,me):
    b=Parts();box=b.box;t=b.tube
    box(0,0,-.105,37,23,.208,m['stone'])
    # The low left return is clad in large beige panels, the taller right
    # wall in small salmon tiles. Discontinuous canopies almost meet above.
    box(0,5.14,1.948,27.54,5.976,3.896,m['buff'])
    for i in range(24):box(-13.5+i*1.167,2.144,1.936,.015,.019,3.872,m['brown'])
    for i in range(7):box(0,2.138,.352+i*.56,27.491,.022,.016,m['brown'])
    box(0,2.124,3.882,27.76,.184,.146,m['line'])
    _rail(b,m,0,2.137,3.963,27.726)
    for x in (-11.23,-4.38,2.39,9.276):
        _win(b,m,x-1.33,2.1,1.97,1.243,1.777,2,-1)
        box(x+.735,2.123,1.32,1.168,.152,2.625,m['brown'])
        box(x+.735,2.018,1.114,1.024,.104,2.187,m['white'])
        _win(b,m,x+.735,2.024,2.435,1.016,.416,4,-1)
        box(x+.734,1.412,2.87,2.086,1.538,.166,m['buff'])
        box(x+.264,1.926,1.002,.042,.119,.151,m['iron'])
    box(0,-5.327,5.826,29.476,6.046,11.652,m['pink'])
    for x in (-11.567,4.945,10.883):
        box(x,-2.113,1.378,1.781,.277,2.776,m['line'])
        for q in (-1,1):
            box(x+q*.418,-1.926,1.335,.804,.108,2.64,m['white'])
            box(x+q*.418,-1.858,1.685,.708,.025,1.254,m['frost'])
            box(x+q*.418,-1.859,2.478,.708,.025,.263,m['frost'])
            box(x+q*.105,-1.822,1.092,.027,.055,.267,m['iron'])
        box(x,-1.529,.09,3.96,1.659,.184,m['stone'])
    box(-8.91,-1.387,.079,6.95,1.827,.164,m['stone'])
    box(2.01,-1.574,3.916,23.94,1.782,.286,m['pink'])
    box(2.04,-1.585,3.748,23.819,1.766,.056,m['white'])
    for x in (-4.69,-1.924,.842):
        _win(b,m,x,-2.294,2.66,2.672,4.686,5,1,'frost')
        for z in (.923,2.052,3.046,4.01):box(x,-2.119,z,2.69,.048,.052,m['steel'])
    for x in (-13.267,2.564,7.41,13.182):
        t((x,-1.855,.016),(x,-1.855,10.54),.051,m['white'])
        for z in (.617,2.714,5.046):t((x,-1.855,z),(x,-1.855,z+.081),.063,m['line'])
        t((x,-2.24,3.425),(x,-.819,3.425),.029,m['iron'])
    u.put(me,2.729,-1.862,2.678);u.put(me,12.87,-1.894,2.736)
    for x in (2.579,8.32,-6.887):t((x,-2.27,3.346),(x,2.139,3.346),.027,m['iron'])
    box(-14.03,-.076,1.198,.134,4.564,2.387,m['white'])
    for y in (-2.188,.066,2.154):box(-13.941,y,1.208,.078,.071,2.419,m['line'])
    box(-13.947,.006,1.259,.081,4.378,.067,m['line'])
    # Red gym mats with visible hollow cores, folded canvas and a short ladder.
    for i in range(4):
        y=-1.523+.212*(i%2);z=.274+.176*(i//2)
        t((-9.731,y,z),(-8.192,y,z),.106,m['rubber'],16)
        t((-8.193,y,z),(-8.182,y,z),.074,m['rust'],16)
        t((-8.18,y,z),(-8.177,y,z),.029,m['brown'],16)
    for z in (.36,.698):t((-8.021,-1.838,z),(-5.447,-1.838,z),.024,m['steel'])
    for k in range(10):
        x=-7.927+.266*k;t((x,-1.829,.358),(x,-1.829,.696),.017,m['steel'])
    for k in range(6):_oval(b,(-6.371+.113*k,-1.361,.256+.073*cos(k)),.318,.238,.213,m['tarp'],7)
    # Narrow wash trough at the step in P177.
    x=7.86
    box(x,-1.911,.773,2.593,.552,.112,m['sink'])
    for q in (-1,1):
        box(x+q*1.032,-1.90,.371,.197,.449,.735,m['stone'])
        box(x+q*1.272,-1.91,.896,.052,.549,.169,m['sink'])
        box(x,-1.912+q*.244,.885,2.584,.061,.159,m['white'])
    for j in range(4):
        xx=x-.963+.639*j
        t((xx,-2.266,1.168),(xx,-1.939,1.168),.016,m['steel'])
        t((xx,-1.939,1.167),(xx,-1.939,1.105),.016,m['steel'])
    box(14.637,-3.91,.147,3.416,3.077,.29,m['leaf'])
    _tree(u,b,m,15.221,-3.071,4.817)
    for i in range(7):_oval(b,(15.167+.535*cos(i),-5.081+.354*sin(i),.389+.051*i),.62,.54,.264,m['base'],6)
    u.add(b,'场馆附房参考 · 暖砖、错缝条板、白门、洗槽与红垫')
    return 2

def build(s):
    if s.get('sdz_lanes_v4'):return json.loads(s['sdz_lanes_v4'])
    m=_palette();me=_ac(m);count=0
    for i,(title,refs,fn) in enumerate([
        ('多层排窗与转角平台','P017 P065 V024；P318 仅据地面外机。V025 望图书馆白柱桥独立对照，未确认前两者相邻。',_tower),
        ('条窗后巷与阳台院','V006 V023 白墙窄巷；V005 独立白阳台院。未作建筑归属和相邻判断。',_alley),
        ('体育馆侧巷与附房','P093 P127 P162 P168 P177。双侧建筑类型可辨，具体朝向位置和净宽推定。',_annex)]):
        u=Unit(s,'V4 待定位 · '+title,PADS[i],refs)
        count+=fn(u,m,me)
    stat=dict(studies=3,condensers=count,bridge_bays=6,linked_to_campus=False)
    s['sdz_lanes_v4']=json.dumps(stat);return stat
