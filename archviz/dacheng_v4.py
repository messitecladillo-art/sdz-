"""大成楼。P082、P388、P345、V020。"""
V4_TEXT='大成楼'
from math import cos,sin,pi
import json,random
from streetlife import Parts,mat
from chengda_rooms_v4 import _obj

VIEWS={
    'dc_tower':('大成楼 · 雨后内庭与端塔',(72.41,196.78,1.64),(56.42,189.81,9.06),15.8),
    'dc_porch':('大成楼 · 东向三级台阶',(63.87,196.61,1.60),(55.87,192.65,2.84),25),
    'dc_window':('大成楼 · 沿窗走廊与红管',(54.987,192.17,2.051),(54.773,203.16,1.906),22),
    'dc_court':('大成楼 · 内庭柱廊',(56.72,183.296,1.832),(77.49,183.65,1.719),24)}
def prepare(s):pass

def _materials():
    from terrace_v3 import _cladding
    from details_v2 import terrazzo
    m={k:mat('大成 · '+k,c,a,r) for k,c,a,r in [
        ('栏杆',(.426,.449,.463),.76,.225),('红镶边',(.295,.091,.058),.037,.181),
        ('柱脚',(.339,.333,.312),.05,.38),('乳白',(.797,.793,.741),0,.55),
        ('红管',(.271,.026,.023),.28,.324),('深铝',(.059,.066,.075),.63,.33),
        ('灯罩',(.9,.859,.745),0,.23),('纸',(.75,.829,.771),0,.66),
        ('木纹',(.441,.291,.148),0,.658),('盆土',(.068,.042,.026),0,.92),
        ('墨叶',(.024,.104,.025),0,.66),('嫩叶',(.138,.262,.046),0,.53),
        ('叶',(.046,.181,.042),0,.54),('细缝',(.245,.236,.205),0,.51)]}
    m['白砖']=_cladding('大成 · 象牙小砖',(.703,.69,.629),.10,.10,.0022)
    m['蓝砖']=_cladding('大成 · 蓝灰釉面小砖',(.342,.397,.473),.10,.10,.0023)
    m['石']=terrazzo('大成 · 磨石子踏步')
    m['场地']=_cladding('大成 · 雨后花岗石',(.467,.457,.426),4.45/6,4.45/6,.0026)
    nt=m['场地'].node_tree;bs=nt.nodes.get('Principled BSDF')
    nt.links.remove(bs.inputs['Roughness'].links[0])
    bs.inputs['Roughness'].default_value=.211
    bs.inputs['Coat Weight'].default_value=.26
    bs.inputs['Coat Roughness'].default_value=.14
    return m

def _pot(m):
    # Shared wooden planters; each leaf is a ridged blade.
    b=Parts();rng=random.Random(312)
    b.box(0,0,.181,.354,.354,.35,m['木纹'])
    b.box(0,0,.357,.33,.33,.016,m['盆土'])
    for sign in (-1,1):
        for h in (.04,.339):
            b.box(.19*sign,0,h,.033,.407,.045,m['木纹'])
            b.box(0,.19*sign,h,.349,.033,.045,m['木纹'])
        for j in range(7):
            b.box(.179*sign,.05*(j-3),.191,.013,.004,.257,m['柱脚'])
            b.box(.05*(j-3),.179*sign,.191,.004,.013,.257,m['柱脚'])
    b.tube((0,0,.352),(.019,0,.88),.021,m['木纹'])
    for j in range(29):
        a=2.4*j;r=rng.uniform(.121,.242);z=.789+.467*j/29
        x,y=r*cos(a),r*sin(a)
        b.tube((0,0,.578+.277*j/29),(x,y,z),.006,m['木纹'],5)
        for i in range(8):
            t=i*2.4+a;u,v=cos(t),sin(t);l=rng.uniform(.08,.176)
            X=x+rng.uniform(-.053,.053);Y=y+rng.uniform(-.048,.048);Z=z+rng.uniform(-.033,.039)
            b.add([(X,Y,Z),(X+.51*u*l-.023*v,Y+.51*v*l+.023*u,Z+.016),
                   (X+l*u,Y+l*v,Z+rng.uniform(-.042,.079)),(X+.51*u*l+.023*v,Y+.51*v*l-.023*u,Z+.016),
                   (X+.52*u*l,Y+.52*v*l,Z+.025)],[(0,1,4),(4,1,2),(0,4,3),(3,4,2)],m[rng.choice(('墨叶','叶','嫩叶'))])
    return b.mesh('大成 · 方形木盆与细叶灌木')

def _tower(b,m):
    # The original raised letters stand proud of the new skin by 31 mm.
    for lo,hi,key in ((.139,1.301,'柱脚'),(1.301,5.301,'蓝砖'),(5.301,21.878,'白砖')):
        z=(lo+hi)*.5
        b.box(57.382,188.25,z,.025,5.899,hi-lo,m[key])
        for y in (185.292,190.528):
            top=min(19.19,hi)
            if top>lo:b.box(55.328,y,(lo+top)/2,3.443,.027,top-lo,m[key])
    for z in (2.199,5.202,7.596,11.396,15.295,19.097):
        c=m['白砖' if z<5.3 else '蓝砖']
        b.box(57.408,188.25,z,.012,5.897,.099,c)
        for y in (185.272,190.546):b.box(55.331,y,z,3.451,.018,.098,c)
    for j in range(6):b.box(57.398,185.8+j*.98,.729,.009,.007,1.141,m['细缝'])
    # Notice cases on the south-facing wall beneath the first balcony.
    for i in range(3):
        x=54.222+i*1.027
        b.box(x,190.589,1.965,.975,.089,.794,m['木纹'])
        b.box(x,190.638,1.965,.888,.024,.709,m['纸'])
        b.box(x,190.652,2.238,.888,.008,.106,m['红管'])
        for k in range(3):
            u=x+(k-1)*.282
            b.box(u,190.652,2.116,.237,.009,.066,m['蓝砖'])
            for r in range(5):b.box(u,190.653,2.016-.067*r,.208-.018*((k+r)%3),.008,.009,m['柱脚'])
    for x in (53.825,56.913):
        b.tube((x,190.684,.50),(x,190.684,3.622),.062,m['深铝'],12)
        for h in (.861,2.732):b.box(x,190.603,h,.157,.189,.037,m['深铝'])
    # Three granite risers at the break in the open gallery.
    for i in range(3):
        x=56.224+(2.5-i)*.329;top=.145+(i+1)*.122
        b.box(x,193.125,(top+.143)*.5,.329,3.14,top-.143,m['石'])
        b.box(x+.011,193.125,top-.017,.348,3.148,.04,m['石'])
        for k in (.103,.133):b.box(x+k,193.125,top+.003,.009,3.108,.002,m['细缝'])
    b.box(54.887,191.421,.375,2.674,1.76,.273,m['石'])
    b.box(54.887,191.421,.268,2.674,1.76,.262,m['石'])

def _plaza(b,m):
    # Replace only the west field of the pre-existing 4.45 m grid. Keep the border aligned.
    a=53.81;e=a+4.45*6;c=184.52;d=207.32
    b.box((a+e)/2,(c+d)/2,.139,e-a,d-c,.009,m['场地'])
    for j in range(7):
        b.box(a+j*4.45,(c+d)/2,.144,.174,d-c,.003,m['红镶边'])
    for j in range(6):
        b.box((a+e)/2,c+j*4.45,.145,e-a,.173,.003,m['红镶边'])

def _gallery(b,m):
    # Attached to x=53.55. Existing five short balconies end at y=192.29.
    a=192.30;e=207.88;mid=(a+e)*.5
    b.box(54.887,mid,.322,2.674,e-a,.378,m['石'])
    for j in range(26):b.box(54.887,a+.599*j,.5115,2.671,.003,.001,m['细缝'])
    for j in range(4):b.box(53.876+.671*j,mid,.5116,.003,e-a,.001,m['细缝'])
    for j in range(5):
        y=a+.241+3.774*j
        for lo,hi,key in ((.139,1.329,'柱脚'),(1.329,5.301,'蓝砖'),(5.301,19.2,'白砖')):
            b.box(56.004,y,(lo+hi)/2,.44,.467,hi-lo,m[key])
        for z in (2.205,5.21,7.601,11.405,15.3):
            b.box(56.004,y,z,.45,.479,.095,m['白砖' if z<5.3 else '蓝砖'])
        b.box(54.883,y,3.483,2.653,.259,.319,m['乳白'])
    for j in range(1,6):
        h=3.84*j
        b.box(54.885,mid,h-.066,2.67,e-a,.288,m['乳白'])
        b.box(55.974,mid,h-.28,.49,e-a,.236,m['白砖'])
        b.box(54.888,mid,h+.083,2.66,e-a,.012,m['石'])
        for k in range(4):
            y=a+.241+3.774*(k+.5)
            b.tube((54.813,y,h-.288),(54.813,y,h-.207),.123,m['灯罩'],16)
            b.tube((54.813,y,h-.241),(54.813,y,h-.204),.148,m['柱脚'],16)
    # P345 and V020 show the continuous burgundy pipe and rectangular hangers.
    for x in (55.535,):
        b.tube((x,190.59,3.066),(x,e,3.066),.051,m['红管'],12)
        b.tube((53.695,191.729,3.066),(x,191.729,3.066),.055,m['红管'],12)
        b.tube((53.732,191.729,.511),(53.732,191.729,3.066),.055,m['红管'],12)
        for j in range(13):
            y=191.811+j*1.317
            for u in (-.104,.104):b.box(x+u,y,3.316,.016,.035,.762,m['深铝'])
            b.box(x,y,2.963,.231,.051,.029,m['红管'])
            b.tube((x,y-.042,3.066),(x,y+.042,3.066),.064,m['红管'],10)
    # A thin lining at sill level leaves the long existing windows clear.
    b.box(53.579,mid,.722,.057,e-a,.419,m['白砖'])
    b.box(53.628,mid,.926,.125,e-a,.036,m['深铝'])
    b.box(53.588,mid,3.217,.104,e-a,.266,m['白砖'])
    for k in range(4):
        y=194.10+3.8*k
        b.box(53.619,y,2.597,.051,3.761,.045,m['深铝'])
        for i in (-1,0,1):b.box(53.62,y+1.041*i,2.007,.047,.045,2.093,m['深铝'])
    # Low white fascias, thin metal rails and balusters, one mesh shared by four levels.
    r=Parts()
    for k in range(4):
        y=a+.241+3.774*(k+.5)
        r.box(56.056,y,.238,.193,3.312,.295,m['乳白'])
        for h,radius in ((.434,.017),(1.164,.029)):
            r.tube((56.061,y-1.662,h),(56.061,y+1.662,h),radius,m['栏杆'])
        for i in range(23):
            v=y+(i-11)*.146
            r.tube((56.061,v,.381),(56.061,v,1.156),.013 if i%11 else .023,m['栏杆'],6)
    for h in (.384,1.164):r.tube((53.606,e-.138,h),(56.03,e-.138,h),.026,m['栏杆'])
    for i in range(17):
        x=53.666+i*.145
        r.tube((x,e-.138,.092),(x,e-.138,1.16),.016,m['栏杆'],6)
    return r.mesh('大成 · 轻栏与白裙')

def _arcade(b,m):
    # Existing north wing has 11 columns, 5.748 m on centre.
    for j in range(11):
        x=43.86+5.748*j
        for lo,hi,key in ((.131,1.24,'柱脚'),(1.24,5.3,'蓝砖'),(5.3,19.2,'白砖')):
            b.box(x,184.43,(lo+hi)/2,.489,.504,hi-lo,m[key])
        for z in (2.2,5.2,7.6,11.4,15.3):b.box(x,184.43,z,.502,.521,.094,m['白砖' if z<5.3 else '蓝砖'])
        if j==10:continue
        for z in (3.411,7.251,11.091,14.931,18.771):
            b.tube((x+2.874,183.305,z-.036),(x+2.874,183.305,z+.421),.121,m['灯罩'],12)
        for j in range(1,5):
            z=3.84*j
            b.tube((x+.23,184.55,z+1.317),(x+5.52,184.55,z+1.317),.032,m['栏杆'])
            for k in range(7):b.tube((x+.58+k*.764,184.55,z+1.165),(x+.58+k*.764,184.55,z+1.313),.016,m['栏杆'])
    b.tube((43.69,183.91,3.165),(101.31,183.91,3.165),.055,m['红管'],12)
    for j in range(35):
        x=44.43+j*1.649
        b.box(x,183.91,3.076,.029,.254,.026,m['深铝'])
        for y in (183.804,184.016):b.box(x,y,3.452,.027,.021,.747,m['深铝'])
    b.box(72.6,183.323,.235,58.182,1.715,.009,m['石'])

def build(s):
    import bpy
    if 'sdz_dacheng_v4' in s:return json.loads(s['sdz_dacheng_v4'])
    col=bpy.data.collections.new('大成楼 · 端塔和回廊');s.collection.children.link(col)
    col['来源']='P082、P388、P345，V020 1.6至37.3秒。保留原楼名、圆洞山墙及转角挑台。'
    col['复原推定']='西翼廊柱位置、走廊纵深、广场网格、花盆及告示栏细节参照既有轴线和照片估算。'
    m=_materials();b=Parts();_tower(b,m);_plaza(b,m);rail=_gallery(b,m);_arcade(b,m)
    _obj(col,b,'大成 · 小方砖端塔、外廊与红线广场')
    for j in range(1,5):_obj(col,rail,'大成 · 西翼栏杆 %d 层'%(j+1),(0,0,j*3.84))
    pot=_pot(m)
    for j,(x,y) in enumerate([(57.717,186.42),(57.717,187.985),(57.717,189.561),(56.465,195.356),(56.465,195.915),(56.465,196.46)]):
        ob=_obj(col,pot,'大成 · 庭院木盆栽',(x,y,.146));ob.rotation_euler.z=(j%3)*pi/2
        ob.scale.z=(.918,1.111,.843,.623,.741,.691)[j]
    info=dict(portico_bays=4,porch_risers=3,balustrade_levels=4,court_columns=11,planters=6,notice_cases=3)
    s['sdz_dacheng_v4']=json.dumps(info)
    return info
