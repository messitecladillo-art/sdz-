"""P261 and P137. Detached corner of a tiled exterior stair and a goods trike.
Only the visible two flights are built. Horizontal registration, 14 risers per
flight, a 4.704 m floor interval and the depth of the wing are estimates.
"""
from math import pi,sin,cos,atan2,hypot
import json,bpy
from gym_v4 import Unit
from streetlife import Parts,mat

V4_TEXT=''
PAD=(560.,1375.,-90.)
PADS=(PAD,)
def _at(p):return tuple(x+y for x,y in zip(PAD,p))
VIEWS={
    'side_trike':('待定位参考 · 白砖外梯下的蓝色三轮车',_at((-.07,7.64,1.53)),_at((-.83,1.33,1.585)),23.5),
    'side_stair':('待定位参考 · 弧形平台与山花窗',_at((13.65,15.8,1.74)),_at((4.055,-.53,4.003)),23.),
}
def prepare(s):pass

def _palette():
    colors={'tile':'dadbd4','rim':'b5bfce','white':'edeae1','shade':'bcbcb8',
        'steel':'b2afaa','iron':'555b5a','stone':'c6c0b4','step':'a9a79f',
        'asphalt':'5c5b5a','frame':'294143','glass':'2d444b','dusk':'42555c',
        'coal':'1c2426','frost':'909993','blue':'1766a8','edge':'234464',
        'chrome':'d2d3d1','tyre':'232426','red':'aa3037','cloth':'608359',
        'lamp':'ee9b38','seat':'302e2b','grout':'949590','rubber':'3c3b3d'}
    def srgb(v):
        f=v/255.
        return f/12.92 if f<=.04045 else ((f+.055)/1.055)**2.4
    m={}
    for k,c in colors.items():
        rgb=tuple(srgb(int(c[i:i+2],16)) for i in (0,2,4))
        metal=.81 if k in ('chrome','steel') else .29 if k in ('iron','blue','edge') else 0.
        rough=.215 if k in ('steel','chrome','blue','glass','dusk','frame') else .66
        a=mat('外梯写生 · '+k,rgb,metal,rough);m[k]=a
        nt=a.node_tree;bs=nt.nodes.get('Principled BSDF')
        if k in ('glass','dusk'):
            bs.inputs['Metallic'].default_value=.32
            bs.inputs['Coat Weight'].default_value=.68
            bs.inputs['Coat Roughness'].default_value=.13
        if k not in ('rim','tile','asphalt','stone','step'):continue
        tc=nt.nodes.new('ShaderNodeTexCoord');tc.location=(-900,0)
        bump=nt.nodes.new('ShaderNodeBump');bump.location=(-185,-170)
        if k in ('tile','rim'):
            tile=nt.nodes.new('ShaderNodeTexBrick');tile.location=(-575,70)
            tile.offset=0.;tile.offset_frequency=2
            nt.links.new(tc.outputs['UV'],tile.inputs['Vector'])
            for key,val in [('Scale',1.),('Brick Width',.096),('Row Height',.096),
                            ('Mortar Size',.0026),('Mortar Smooth',.28)]:
                tile.inputs[key].default_value=val
            for key,fac in [('Color1',1.),('Color2',.92),('Mortar',.32)]:
                tile.inputs[key].default_value=(*(v*fac for v in rgb),1.)
            nt.links.new(tile.outputs['Color'],bs.inputs['Base Color'])
            nt.links.new(tile.outputs['Fac'],bump.inputs['Height'])
            bump.invert=True;bump.inputs['Strength'].default_value=.38
            bump.inputs['Distance'].default_value=.002
        else:
            noise=nt.nodes.new('ShaderNodeTexNoise');noise.location=(-635,90)
            noise.inputs['Scale'].default_value=28. if k=='asphalt' else 92.
            noise.inputs['Detail'].default_value=3.
            nt.links.new(tc.outputs['Object'],noise.inputs['Vector'])
            ramp=nt.nodes.new('ShaderNodeValToRGB');ramp.location=(-398,160)
            for e,v in zip(ramp.color_ramp.elements,(.52,1.4)):e.color=(*(w*v for w in rgb),1.)
            nt.links.new(noise.outputs['Fac'],ramp.inputs['Fac'])
            nt.links.new(ramp.outputs[0],bs.inputs['Base Color'])
            nt.links.new(noise.outputs['Fac'],bump.inputs['Height'])
            bump.inputs['Strength'].default_value=.235;bump.inputs['Distance'].default_value=.006
        nt.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
    return m

def _add_tiled(u,b,title,m):
    # UV distances are metres. Continue the grid around both round ends.
    me=b.mesh(title);uv=me.uv_layers.new(name='立面与弧长')
    for p in me.polygons:
        if b.slots[p.material_index] not in (m['tile'],m['rim']):continue
        nx,ny,nz=p.normal
        arc=None
        if abs(nz)<.1:
            for cx,sign in ((-1.95,-1),(2.25,1)):
                pts=[me.vertices[i].co for i in p.vertices]
                if all((v.x-cx)*sign>=-.0001 for v in pts):
                    radius=hypot(pts[0].x-cx,pts[0].y)
                    if 1.48<radius<2.01 and all(abs(hypot(v.x-cx,v.y)-radius)<.001 for v in pts):
                        arc=(cx,sign,radius);break
        for i in p.loop_indices:
            x,y,z=me.vertices[me.loops[i].vertex_index].co
            if arc:
                cx,sign,r=arc
                coord=(cx+sign*r*atan2(sign*(x-cx),y),z)
            elif abs(nz)>.58:coord=(x,y)
            else:coord=(x if abs(ny)>abs(nx) else y,z)
            uv.data[i].uv=coord
    u.put(me)

def _xz(b,pts,y,d,m):
    n=len(pts)
    if sum(x*v-u*z for (x,z),(u,v) in zip(pts,pts[1:]+pts[:1]))<0:pts=pts[::-1]
    v=[(x,a,z) for a in (y-d/2,y+d/2) for x,z in pts]
    b.add(v,[tuple(range(n)),tuple(reversed(range(n,n*2)))]+[
        (j,j+n,(j+1)%n+n,(j+1)%n) for j in range(n)],m)

def _arc(b,cx,s,r0,r1,z0,z1,m,n=36,opening=0.):
    # Closed annular strip or half disc, with smooth concentric footprint.
    a=(-pi/2 if s==1 else pi/2)+opening
    rings=[(cx+r*cos(a+(pi-opening)*j/n),r*sin(a+(pi-opening)*j/n),z)
           for j in range(n+1) for r,z in ((r0,z0),(r1,z0),(r1,z1),(r0,z1))]
    faces=[(0,1,2,3),tuple(range(4*n+3,4*n-1,-1))]
    for j in range(n):
        k=j*4
        for i in range(4):
            t=(i+1)%4
            faces.append((k+i,k+i+4,k+t+4,k+t))
    b.add(rings,faces,m)

def _stairs(u,m):
    b=Parts();box=b.box;rod=b.tube
    L=-1.95;R=2.25;rise=.168;Z=.12
    # P261. The lowest part is walled off. The open upper run clears the cab.
    box(1.786,.905,.317,.935,1.81,.59,m['rim'])
    box(1.71,.96,.061,1.107,2.021,.122,m['stone'])
    _arc(b,R,1,.001,1.956,.001,.12,m['stone'])
    for x,r,h,k in ((L,.287,2.472,'tile'),(R,.179,8.83,'white')):
        rod((x,0,0),(x,0,h),r,m[k],32)
    for i in range(2):
        sx=R if not i else L;sgn=-1 if not i else 1
        y=.924 if not i else -.924
        x1=sx+4.2*sgn;h=Z+14*rise*i;z1=h+14*rise
        def slope(a,b1,cy,w,k):
            _xz(b,[(sx,h+a),(x1,z1+a),(x1,z1+b1),(sx,h+b1)],cy,w,m[k])
        slope(-.158,.016,y,1.766,'shade')
        for j in range(14):
            x=sx+sgn*(j+.5)*.3;z=h+(j+1)*rise
            box(x,y,z-rise*.5,.3,1.769,rise,m['step'])
            box(x-.011*sgn,y,z-.017,.315,1.77,.034,m['stone'])
        for q in (-1,1):
            yy=y+q*.852
            if abs(yy)>1.:
                slope(-.192,.907,yy,.138,'rim')
                slope(.903,.928,yy,.157,'white')
            else:slope(-.174,.139,yy,.098,'white')
            rod((sx,yy,h+1.064),(x1,yy,z1+1.064),.032,m['steel'],10)
            for j in range(8):
                x=sx+sgn*.6*j;z=h+rise*2*j
                rod((x,yy,z+(.916 if abs(yy)>1 else .116)),(x,yy,z+1.064),.017,m['steel'],7)
        cx=x1
        _arc(b,cx,sgn,.001,1.844,z1-.196,z1,m['white'])
        _arc(b,cx,sgn,1.706,1.844,z1-.198,z1+.91,m['rim'],opening=i*pi*10/32)
        _arc(b,cx,sgn,1.698,1.853,z1+.91,z1+.93,m['white'],opening=i*pi*10/32)
        for j in range(32-i*10):
            def pt(k):return (cx+sgn*1.776*sin(k*pi/32),1.776*cos(k*pi/32),z1+1.064)
            rod(pt(j),pt(j+1),.032,m['steel'],8)
            if j%4==0:
                x,y0,z=pt(j);rod((x,y0,z-.145),(x,y0,z),.017,m['steel'],7)
    # Narrow access bridge and upper rain hood. The full upper storey is inferred.
    box(1.847,-2.183,4.727,3.906,.963,.194,m['white'])
    box(3.073,-1.34,4.727,1.58,.789,.194,m['white'])
    box(3.806,-1.791,5.285,.158,1.684,.994,m['rim'])
    box(.88,-.332,8.742,2.74,4.367,.182,m['white'])
    _arc(b,R,1,.001,1.844,8.65,8.833,m['white'])
    _arc(b,R,1,1.694,1.845,8.652,9.11,m['tile'])
    _arc(b,R,1,1.697,1.848,8.805,8.938,m['rim'])
    box(.88,1.776,8.882,2.746,.146,.461,m['tile'])
    box(.88,1.853,8.871,2.746,.018,.137,m['rim'])
    box(1.63,-.265,8.47,.211,4.058,.364,m['white'])
    _add_tiled(u,b,'外梯 · 十四级双跑、弧形转台与钢管扶手',m)
def _wing(u,m):
    b=Parts();box=b.box;rod=b.tube
    box(1.,0,-.093,43.,36.,.185,m['asphalt'])
    box(1.,7.271,.048,42.,7.004,.098,m['stone'])
    box(1.,3.773,.067,42.,.216,.142,m['step'])
    for j in range(8):
        box(1,4.02+j*.911,.097,42.,.011,.003,m['grout'])
        for k in range(-11,12):
            box(k*1.8+.9*(j%2),4.475+j*.911,.097,.011,.91,.003,m['grout'])
    for x,y in ((4.812,2.775),(-5.816,2.392),(12.04,1.15)):
        box(x,y,.003,.692,.498,.009,m['step']);box(x,y,.009,.621,.434,.006,m['iron'])
        for j in range(11):box(x+(j-5)*.054,y,.014,.023,.422,.006,m['steel'])
    box(3.,-6.151,2.337,30.,6.90,4.674,m['rim'])
    box(3.,-5.951,6.773,30.,7.64,4.33,m['tile'])
    box(3.,-5.89,4.567,30.176,7.667,.212,m['rim'])
    box(3.,-5.923,8.791,30.116,7.687,.21,m['rim'])
    box(3.,-5.94,9.045,30.28,7.811,.145,m['tile'])
    # Three worn stone treads turn into shallow landings in front of the glass.
    for j in range(3):
        d=2.01-.335*j;z=.156*j
        box(3.,-2.727+d/2,z+.074,30.31,d,.148,m['step'])
        box(3.,-2.727+d-.172,z+.145,30.405,.394,.034,m['stone'])
    box(3.,-2.143,.469,30.43,1.178,.034,m['stone'])
    for x in (-10.7,-8.71,-5.985,-3.375,-.25,2.063):
        w=1.53 if x!= -5.985 else 1.92
        for z,h in ((2.491,1.714),(6.889,1.838)):
            door=(z<4 and x==-8.71)
            if door:z=1.859;h=2.734
            box(x,-2.652 if z<4 else -2.094,z,w,.123,h,m['frame'])
            yy=-2.571 if z<4 else -2.022
            for q in (-1,1):
                box(x+q*w*.244,yy,z,w*.466,.04,h-.102,m['glass' if q>0 else 'dusk'])
                if door:box(x+q*w*.244,yy+.036,1.027,w*.47,.055,1.049,m['frame'])
            box(x,yy+.022,z+h*.278,w,.033,.046,m['frame'])
            if z<4 and x==-5.985:
                for k in range(12):box(x+(k-5.5)*.156,yy+.101,z,.022,.034,h,m['steel'])
                for k in range(4):box(x,yy+.123,z+(k-1.5)*.417,w,.031,.027,m['steel'])
    # Dark green steel transoms and an inset access door off the upper landing.
    box(1.074,-2.078,6.121,1.728,.162,2.677,m['iron'])
    for q in (-1,1):
        box(1.074+q*.407,-1.987,6.094,.763,.043,2.425,m['glass'])
        rod((1.074+q*.072,-1.936,5.785),(1.074+q*.072,-1.936,6.31),.017,m['steel'])
    box(10.651,-2.025,7.537,14.668,.176,.13,m['rim'])
    for j in range(5):
        x=4.706+2.962*j
        def gable(y,w,z,h,pk,k):
            _xz(b,[(x-w,z),(x+w,z),(x+w,h),(x,pk),(x-w,h)],y,.089,m[k])
        gable(-1.958,.681,5.782,7.562,8.225,'step')
        gable(-1.901,.595,5.854,7.539,8.118,'frame')
        gable(-1.842,.535,5.913,7.51,8.019,'dusk')
        for q in (-1,1):
            rod((x+q*.702,-1.804,7.562),(x,-1.804,8.238),.051,m['step'],6)
            box(x+q*.275,-1.785,6.483,.521,.031,1.115,m['glass' if j%3!=q else 'coal'])
        for z in (7.039,7.541):box(x,-1.764,z,1.16,.056,.051,m['frame'])
        box(x,-1.761,6.464,.046,.034,1.12,m['frame'])
    for j in range(4):
        x=4.384+3.89*j
        box(x,-2.613,2.724,3.781,.209,2.806,m['frame'])
        for k in range(4):
            xx=x+(k-1.5)*.919
            box(xx,-2.484,3.668,.872,.047,.775,m['coal' if (j+k)%2 else 'glass'])
            box(xx,-2.478,2.318,.861,.052,1.794,m['glass' if (j-k)%3 else 'dusk'])
            if k%3==1:box(xx,-2.449,2.099,.814,.028,1.287,m['frost'])
        box(x-1.943,-2.454,2.54,.162,.394,4.107,m['rim'])
        box(x-1.943,-2.236,4.291,.2,.698,.278,m['white'])
    box(9.617,-2.353,1.944,1.651,.185,2.916,m['iron'])
    for q in (-1,1):
        box(9.617+q*.39,-2.246,1.94,.717,.044,2.744,m['frost'])
        for z in (.576,1.456,3.237):box(9.617+q*.39,-2.193,z,.788,.045,.041,m['steel'])
        rod((9.617+q*.085,-2.179,1.373),(9.617+q*.085,-2.179,2.089),.018,m['steel'])
    for x,w in ((5.72,5.492),(13.932,6.388),(-.17,2.942)):
        box(x,-2.095,1.197,w,.672,.177,m['white'])
        n=round(w/1.14)
        for j in range(n+1):box(x+(w-.119)*(j/n-.5),-2.1,.799,.113,.636,.634,m['white'])
    for x in (-4.537,3.152,14.28):
        rod((x,-2.304,.489),(x,-2.304,4.447),.044,m['white'])
        rod((x,-2.304,4.447),(x,-1.865,4.973),.044,m['white'])
        rod((x,-1.865,4.973),(x,-1.865,9.046),.044,m['white'])
    for x in (-3.98,7.735,12.86):
        box(x,-1.807,1.116,.902,.45,1.24,m['white'])
        for z in (.835,1.398):
            rod((x-.103,-1.571,z),(x-.103,-1.544,z),.238,m['iron'],22)
            rod((x-.103,-1.543,z),(x-.103,-1.528,z),.042,m['chrome'],10)
            for j in range(14):
                a=j*pi/7
                rod((x-.103,-1.517,z),(x-.103+.232*cos(a),-1.517,z+.232*sin(a)),.008,m['steel'],4)
    _add_tiled(u,b,'实拍参考 · 白砖山花窗、墨绿玻璃与条凳',m)
def _trike(u,m):
    b=Parts();box=b.box;rod=b.tube
    def axle(x,z,y,r,k,n=14):
        rod((x,y-.067,z),(x,y+.067,z),r,m[k],n)
    def wheel(x,y,z,r):
        first=len(b.verts)
        for radius,tread,k,polys in ((r-.043,.043,'tyre',7),(r-.092,.014,'steel',5)):
            b.wheel((0.,0.,0.),radius,tread,m[k],28,polys)
        b.verts[first:]=[(x+v,y-a,z+w) for a,v,w in b.verts[first:]]
        axle(x,z,y,r-.092,'step',20)
        axle(x,z,y,.047,'iron',10)
        for q in (-1,1):
            for j in range(5):
                a=j*.4*pi
                rod((x+.063*cos(a),y+.066*q,z+.063*sin(a)),
                    (x+.063*cos(a),y+.077*q,z+.063*sin(a)),.012,m['iron'],6)
    wheel(-1.312,0,.222,.222)
    for q in (-1,1):
        y=q*.509
        wheel(.946,y,.25,.25)
        rod((-.98,.363*q,.265),(1.487,.363*q,.265),.043,m['iron'],8)
        box(.946,y,.527,.711,.181,.047,m['edge'])
    rod((.946,-.531,.25),(.946,.531,.25),.066,m['coal'])
    box(.171,0,.342,2.769,.827,.094,m['steel'])
    box(.377,0,.264,.545,.66,.202,m['coal'])
    # P261. Narrow rounded cab with an arched nose and an open cargo bed.
    shell=[(-1.092,.127),(-.101,.127),(-.101,1.647),(-1.064,1.647),
           (-1.286,1.449),(-1.456,1.167),(-1.51,.877),(-1.464,.59),(-1.332,.36)]
    _xz(b,shell,0.,1.006,m['blue'])
    for q in (-1,1):
        y=.512*q
        _xz(b,[(-1.456,.815),(-1.126,.815),(-1.126,1.499),(-1.252,1.39),(-1.396,1.148)],y,.023,m['glass'])
        box(-.707,y,.869,.784,.028,1.441,m['edge'])
        box(-.707,y*1.033,.548,.744,.021,.746,m['blue'])
        box(-.707,y*1.035,1.291,.73,.022,.582,m['coal'])
        box(-.707,y*1.06,1.346,.66,.013,.425,m['dusk'])
        box(-.195,y*1.021,1.303,.162,.026,.517,m['glass'])
        for h in (1.094,1.56):box(-.707,y*1.079,h,.723,.024,.031,m['iron'])
        rod((-.983,.571*q,.89),(-.803,.571*q,.89),.021,m['chrome'],9)
        rod((-1.259,.517*q,1.173),(-1.317,.673*q,1.253),.015,m['iron'])
        box(-1.322,.681*q,1.26,.041,.152,.202,m['coal'])
        box(-1.295,.681*q,1.26,.017,.141,.164,m['steel'])
        axle(-1.37,.659,.457*q,.037,'lamp',9)
        rod((-1.312,.065*q,.243),(-1.146,.081*q,.669),.024,m['iron'])
    for p,r in zip(shell[3:6],shell[4:7]):
        a,h=p;c,z=r
        _xz(b,[(a-.014,h),(c-.014,z),(c-.033,z),(a-.033,h)],0,.897,m['glass'])
    box(-.694,0,1.672,1.331,1.105,.077,m['blue'])
    box(-.69,0,1.724,1.227,1.021,.035,m['blue'])
    box(-1.456,0,.627,.09,.619,.144,m['chrome'])
    box(-1.51,0,.627,.036,.296,.103,m['white'])
    box(.837,0,.516,1.83,1.123,.078,m['edge'])
    for q in (-1,1):
        y=.588*q
        box(.832,y,.69,1.833,.057,.345,m['blue'])
        for z in (.547,.852,.99):box(.832,y,z,1.844,.052,.039,m['edge'])
        for j in range(4):box(-.059+.595*j,y,.924,.028,.037,.143,m['edge'])
        for j in range(3):
            for l in range(2):
                box(.092+.616*j+.139*l,q*.622,.789,.139,.016,.053,m['red' if not l else 'white'])
        for j in range(2):box(.194+j*1.168,y,.553,.137,.083,.035,m['steel'])
    box(1.721,0,.692,.067,1.18,.379,m['blue'])
    for y in (-.476,.476):box(1.756,y,.433,.062,.21,.103,m['red'])
    box(.394,0,.766,.91,.914,.317,m['cloth'])
    flap=[(-.048,.566,.99),(.569,.574,.987),(.334,.622,.93),(.034,.648,.787)]
    b.add(flap,[(0,1,2,3)],m['cloth'])
    ob=u.put(b.mesh('梯下 · 蓝色三轮货车'),-1.477,1.608,.002,-.022)
    ob['reference_ids']='P261 P137'

def build(s):
    key='sdz_side_stair_v4'
    if s.get(key):return json.loads(s[key])
    m=_palette()
    u=Unit(s,'V4 待定位 · 白砖外梯和三轮车',PAD,
        'P261 梯下蓝色货车、瓷砖回折外梯、平台与管栏。P137 远侧山花窗与玻璃外墙。层高约 4.70 米、每跑 14 级为推算，楼名与地理位置未定。')
    u.root['reference_ids']='P261 P137'
    u.root['registration']='独立参考，坐标仅用于陈列，建筑关系与楼层高度均待核。'
    _stairs(u,m);_wing(u,m);_trike(u,m)
    for ob in u.col.objects:ob['revision_module']=__name__
    out=dict(flights=2,steps=28,landings=2,trikes=1,gables=5,linked_to_campus=False)
    s[key]=json.dumps(out)
    return out
