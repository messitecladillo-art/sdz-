"""V4 service details. P016/P234 locate the ramp beside a blue playing surface.
The placement at the arts wing and the connection to the P047/P051/P059/P195
scooter room are hypotheses, independent of the confirmed classroom inventory.
P347/P360 inform the existing cycle-park roof. P147/P279/P342 stay off-site.
"""
from math import pi,cos,sin,radians
import bpy,random,json
from streetlife import Parts,mat
from gym_v4 import Unit

V4_TEXT='垃圾分类收集亭非机动车位'
A=radians(8.5)
X=201.30+9.70*cos(A)+6.45*sin(A)
Y=293.45+9.70*sin(A)-6.45*cos(A)
L=13.55
D=-3.12
def _at(x,y,z):return (X+x*cos(A)-y*sin(A),Y+x*sin(A)+y*cos(A),z)
VIEWS={
 'service_ramp':('球场旁 · 地下坡道（位置推定）',_at(.47,-15.12,1.64),_at(.01,-3.91,-.89),24.4),
 'service_bay':('地下非机动车库 · 梁柱与停车带（位置推定）',_at(-25.11,5.20,-1.52),_at(-8.30,5.68,-1.66),20.6),
 'bike_vault':('北苑车棚 · 蓝色弧顶与自行车（位置推定）',(106.3,82.08,1.55),(115.32,74.95,1.73),22.1),
 'waste_kiosk':('待定位参考 · 楼后分类收集亭',(824.5,855.5,-88.3),(819.31,849.39,-88.67),25),
}

def _clip(ob):
    """Cut the sunken channel out of the survey's flat ground layers only.
    Split the underlying slab interfaces separately from the finish. Retain
    material indices, face winding and all geometry outside the aperture.
    """
    import bmesh
    from mathutils import Vector
    bm=bmesh.new();bm.from_mesh(ob.data)
    M=ob.matrix_world.copy();inv=M.inverted()
    def local(v):
        x,y,z=M@v.co
        x=x+150-X;y=213-y-Y
        return Vector((x*cos(A)+y*sin(A),y*cos(A)-x*sin(A),z))
    def world(p):
        x,y,z=_at(*p)
        return inv@Vector((x-150,213-y,z))
    def split(pts,axis,sgn,k):
        inside=[];outside=[]
        a=pts[-1];da=(a[axis]-k)*sgn
        for b in pts:
            db=(b[axis]-k)*sgn
            if (da<0)!=(db<0):
                p=a.lerp(b,da/(da-db))
                inside.append(p);outside.append(p)
            (inside if db>=0 else outside).append(b)
            a=b;da=db
        return inside,outside
    def difference(vs,rect):
        xmin,xmax,ymin,ymax=rect
        other=[]
        for ax,sg,k in ((0,1,xmin),(0,-1,xmax),(1,1,ymin),(1,-1,ymax)):
            vs,out=split(vs,ax,sg,k)
            if len(vs)<3:return None
            if len(out)>=3:other.append(out)
        return other
    n=0
    for f in list(bm.faces):
        pts=[local(v) for v in f.verts];xs,ys,zs=zip(*pts)
        if max(zs)>.123 or min(zs)<-1.80 or min(ys)>12.4 or max(ys)<-L-.05:continue
        if max(xs)<-33.5 or min(xs)>13:continue
        chunks=[pts]
        openings=[(-1.39,1.39,-L-.015,.06)]
        if max(zs)<-.5:openings.append((-33.25,12.3,-.09,12.22))
        changed=False
        for rect in openings:
            new=[]
            for p in chunks:
                diff=difference(p,rect)
                if diff is not None:new.extend(diff);changed=True
                else:new.append(p)
            chunks=new
        if not changed:continue
        mi=f.material_index
        for pts0 in chunks:
            clean=[]
            for p in pts0:
                if not clean or (p-clean[-1]).length>.00002:clean.append(p)
            if len(clean)>2 and (clean[0]-clean[-1]).length<.00002:clean.pop()
            if len(clean)<3:continue
            face=bm.faces.new([bm.verts.new(world(p)) for p in clean])
            face.material_index=mi
        bm.faces.remove(f);n+=1
    if n:
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS')
        bm.normal_update();bm.to_mesh(ob.data);ob.data.update()
    bm.free()
    return n

def prepare(s):
    if s.get('sdz_service_v4_cut'):return
    bpy.context.view_layer.update()
    stats={}
    for ob in list(s.objects):
        if ob.type=='MESH' and any(k in ob.name for k in ('总图｜场地与街廓','球场｜蓝底小场及球网')):
            stats[ob.name]=_clip(ob)
    s['sdz_service_v4_cut']=json.dumps(stats,ensure_ascii=False)

def _materials():
    from classrooms import material
    m={}
    for key,c in {'white':'e3e1d8','plinth':'c5c5bb','gray':'898985','wall':'dedbd5',
            'duct':'4c5052','wet':'565846','rubber':'26272a','rail':'858d8e','tread':'645c54',
            'dark':'36383a','red':'a3332d','bike':'2c454a','blue':'467fa3','leaf':'547337',
            'parking':'575c58','paving':'347fbe','roof':'548ab0','zinc':'afb2a8','teal':'278572',
            'amber':'edb831','slate':'48515a','lens':'eee3bd','line':'e9e6cd','light':'eeeeed',
            'wood':'a97547','wash':'ada99d','porcelain':'e5ded1','black':'212323'}.items():
        m[key]=material('后勤区 · '+key,c,.32 if key in ('rail','wet','bike','roof','zinc') else .64,
                        .57 if key in ('rail','zinc','duct') else 0.)
    for key in ('plinth','porcelain'):
        m[key]['sdz_surface']='水洗面砖';m[key]['sdz_square_tile']=.08
    for key in ('wash','tread'):m[key]['sdz_surface']='天然石材'
    bs=m['light'].node_tree.nodes.get('Principled BSDF')
    bs.inputs['Emission Color'].default_value=(.86,.915,1,1);bs.inputs['Emission Strength'].default_value=3.15
    return m

def _ramp(u,m):
    b=Parts();box=b.box;t=b.tube
    # Clear width 2.60 m. Bottom flattens at the half-raised shutter.
    v0,v1=-L,-.63
    def height(y):return .101+(D-.101)*(y-v0)/(v1-v0)
    def slope(x,w,y0,y1,za,zb,h,k):
        vs=[(x+q*w/2,y,z-d) for d in (h,0) for y,z in [(y0,za),(y1,zb)] for q in (-1,1)]
        b.add(vs,[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)],m[k])
    slope(0,2.67,v0,v1,.101,D,.176,'tread')
    box(0,-.29,D-.067,2.67,.72,.134,m['wash'])
    for k in range(141):
        y=v0+.071+k*.091
        slope(0,2.583,y,y+.031,height(y)+.011,height(y+.031)+.011,.029,'gray')
    for q in (-1,1):
        x=q*1.424
        box(x,-L*.5,-1.34,.228,L,3.72,m['porcelain'])
        box(x,-L*.5,.539,.24,L,.043,m['porcelain'])
        box(q*1.447,-.153,-1.207,.302,.38,3.942,m['porcelain'])
        box(q*1.286,-.104,-1.66,.047,.1,2.915,m['duct'])
    box(0,-.151,.564,3.19,.38,.405,m['porcelain'])
    box(0,-.141,.033,2.635,.281,.659,m['tread'])
    for k in range(8):box(0,-.18,-.25-.077*k,2.566,.079,.07,m['duct' if k%2 else 'gray'])
    box(0,-.19,-.862,2.577,.099,.062,m['rubber'])
    box(2.022,-.29,1.038,.895,.42,.553,m['white'])
    t((2.152,-.51,1.047),(2.152,-.536,1.047),.225,m['duct'],24)
    for i in range(10):box(2.151,-.553,.854+.043*i,.451,.018,.01,m['zinc'])
    for q in (-1,1):
        for a in (-.359,.358):box(2.022+a,-.314,.732,.033,.44,.055,m['rail'])
    t((2.491,-.362,1.01),(2.68,-.19,.818),.032,m['plinth']);t((2.68,-.19,.818),(2.68,-.19,.045),.032,m['plinth'])
    box(3.964,-7.774,.082,4.834,11.583,.024,m['paving'])
    box(.38,-13.732,.087,3.85,.358,.027,m['paving'])
    box(-2.26,-3.802,.122,1.396,7.4,.113,m['leaf'])
    box(-2.29,-3.755,.42,1.17,7.12,.54,m['leaf'])
    for i in range(22):box(-2.27,-.45-i*.321,.728+.06*cos(i*3.31),1+.052*sin(i),.37,.246,m['leaf'],.055*cos(i))
    u.add(b,'球场坡道 · 止滑横槽、小方砖矮墙、卷帘与空调机')

def _scooter(m,key,cover):
    b=Parts();box=b.box;t=b.tube
    def cowl(prof,k):
        vs=[];fs=[]
        for j,(y,z,w,h) in enumerate(prof):
            for i in range(12):
                a=i*pi/6;vs.append((w*cos(a),y,z+h*sin(a)))
                if j:
                    d=12*j+i;e=12*j+(i+1)%12
                    fs.append((d-12,d,e,e-12))
        fs.extend([tuple(range(12)),tuple(range(len(vs)-1,len(vs)-13,-1))])
        b.add(vs,fs,m[k])
    for q in (-1,1):
        y=q*.536
        b.wheel((0,y,.241),.192,.052,m['rubber'],22,6)
        b.wheel((0,y,.241),.137,.016,m['rail'],20,5)
        t((-.061,y,.241),(.061,y,.241),.069,m['duct'],8)
        for i in range(5):t((0,y,.241),(0,y+.133*cos(i*2*pi/5),.241+.133*sin(i*2*pi/5)),.013,m['rail'],5)
        b.wheel((0,y,.241),.267,.024,m[key],15,5,.53,2.1)
        t((q*.063,-.536,.241),(q*.063,-.39,.725),.025,m['rail'])
        t((q*.088,.536,.241),(q*.083,.14,.291),.032,m['duct'])
        t((q*.235,-.419,.935),(q*.305,-.47,1.18),.009,m['rail'])
        t((q*.297,-.48,1.178),(q*.297,-.447,1.178),.061,m['dark'],10)
        t((q*.293,-.073,.038),(q*.167,.065,.248),.014,m['rail'])
    box(0,-.046,.278,.39,.672,.078,m['rubber'])
    cowl([(-.075,.418,.112,.123),(.135,.48,.206,.209),(.48,.565,.253,.156),(.792,.584,.17,.069)],key)
    cowl([(-.092,.687,.111,.05),(.094,.707,.196,.068),(.49,.734,.194,.064),(.61,.746,.131,.033)],'rubber')
    cowl([(-.584,.68,.082,.079),(-.476,.604,.211,.259),(-.316,.581,.185,.287),(-.22,.395,.161,.129)],key)
    t((0,-.373,.578),(0,-.401,.933),.026,m['rail'])
    t((-.303,-.412,.93),(.303,-.412,.93),.023,m['rubber'])
    box(0,-.44,.937,.281,.145,.135,m[key]);box(0,-.518,.935,.2,.021,.096,m['lens'])
    box(0,.753,.547,.237,.101,.067,m['red']);box(0,.783,.437,.188,.03,.121,m['teal'])
    box(0,.649,.779,.379,.288,.052,m['rail'])
    if cover:
        cowl([(-.626,.72,.243,.166),(-.51,.795,.355,.32),(-.16,.716,.379,.278),(.20,.663,.323,.235)],'blue' if key=='bike' else 'slate')
    elif key=='red':
        cowl([(.54,.929,.189,.117),(.709,.938,.236,.168),(.95,.929,.146,.105)],key)
    return b.mesh('非机动车库 · 踏板车 '+key)

def _bay(u,m,vehicles):
    b=Parts();box=b.box;t=b.tube
    box(-10.5,6.05,D-.092,45.25,12.16,.184,m['wash'])
    box(-10.5,6.05,-.112,45.26,12.08,.164,m['plinth'])
    for x,w,y in ((-17.19,31.75,.055),(6.66,10.71,.055),(-10.5,45.18,12.013)):
        box(x,y,D+1.452,w,.137,2.905,m['white'])
        box(x,y,D+.633,w,.167,1.266,m['plinth'])
    for x in (-33.009,11.956):box(x,6.052,-1.638,.224,12.124,2.965,m['white'])
    for y in (3.49,8.61):
        box(-10.5,y,-.325,45.13,.46,.269,m['white'])
        for x in (-28,-22.4,-16.8,-11.2,-5.6,0,5.6):
            box(x,y,-1.756,.483,.512,2.728,m['white'])
            box(x,y,D+.645,.509,.539,1.29,m['plinth'])
            box(x,y,-.493,.777,.782,.289,m['white'])
            box(x-.253,y,D+1.321,.017,.512,.08,m['red'])
    for j in range(15):
        x=-30.66+2.81*j
        box(x,6.05,-.306,.215,12.02,.218,m['white'])
        if j%2==0:
            box(x,6.17,-.442,1.186,.149,.053,m['gray'])
            box(x,6.17,-.483,1.08,.119,.035,m['light'])
            for y in (1.36,9.83):
                box(x,y,-.716,.083,1.6,.061,m['red'])
                for dy in (-.754,.753):t((x,y+dy,-.712),(x,y+dy,-.181),.013,m['duct'],6)
        if j%3==0:
            box(x,11.858,-.659,2.63,.099,.54,m['dark'])
            for q in (-1,1):box(x+q*.648,11.793,-.658,1.233,.03,.471,m['light'])
    for y,r,k in ((.48,.061,'red'),(1.04,.091,'duct'),(1.49,.095,'duct'),(1.873,.074,'rail'),(9.56,.047,'red'),(10.07,.045,'red')):
        t((-32.85,y,-.576),(11.83,y,-.576),r,m[k],10)
    for x in (-29.13,-18.37,-10.41,4.19):
        for y in (.261,11.756):
            box(x,y,-1.761,.73,.275,1.199,m['red'])
            box(x,y+(.151 if y<1 else -.151),-1.752,.58,.041,.863,m['dark'])
            box(x,y+(.179 if y<1 else -.179),-1.522,.357,.021,.092,m['line'])
        t((x,.478,-.55),(x,9.559,-.55),.038,m['red'])
    box(11.77,5.96,-2.058,.058,2.06,2.137,m['dark'])
    for q in (-1,1):
        box(11.731,5.96+q*.49,-2.069,.034,.973,2.089,m['porcelain'])
        box(11.686,5.96+q*.109,-2.126,.088,.145,.061,m['duct'])
    # P047: a narrow damp trace winds down the drive aisle.
    pts=[]
    for j in range(81):
        x=-30+j*.48;y=5.37+.271*sin(j*.71)+.718*cos(j*.27);w=.139+.096*cos(j*.61)+.064*sin(j*.32)
        pts.extend([(x,y-p*w,D+.004) for p in (-1,1)])
    b.add(pts,[(k,k+1,k+3,k+2) for k in range(0,160,2)],m['wet'])
    for x in (-22.4,-11.2,5.6):
        box(x-.263,3.49,-1.664,.022,.491,.18,m['bike'])
        u.text('非机动车位',(x-.28,3.49,-1.664),.431,.089,m['line'],(-1,0,0))
    u.add(b,'半地下车库 · 双排柱、上翻窗、消防横管与吊托')
    for x in (-29,-21,-13,-5,3,9):
        u.light(x,6.13,-.646,131,4.15,3.8,(.947,.959,1))
        u.light(x,10.52,-.694,74,2.77,1.95)
    rng=random.Random(312);n=0
    for i in range(46):
        x=-30.8+.87*i
        for y in (1.56,10.61):
            if y<3 and abs(x)<1.98 or rng.random()<.291:continue
            u.put(rng.choice(vehicles),x,y+rng.uniform(-.29,.28),D,(pi if y<3 else 0)+rng.uniform(-.272,.253));n+=1
    return n

def _vault(u,m,vehicles):
    b=Parts();box=b.box;t=b.tube
    # Original canopy is kept as a thin ceiling below three curved caps.
    for c in (-9.94,0,9.94):
        def roof(i):return (c+4.97*(i/28-1),2.952+.949*(1-(i/28-1)**2))
        for j in range(56):
            x,z=roof(j);x1,z1=roof(j+1)
            b.add([(x,-2.36,z),(x1,-2.36,z1),(x1,2.36,z1),(x,2.36,z)],[(0,1,2,3)],m['roof'])
            t((x,-2.37,z),(x,2.37,z),.013,m['blue'],5)
            for y in (-2.36,2.36):
                b.add([(x,y,2.886),(x1,y,2.886),(x1,y,z1),(x,y,z)],[(0,1,2,3)],m['roof'])
                t((x,y,z),(x1,y,z1),.024,m['rail'],6)
                box(x,y,.5*(z+2.88),.014,.034,z-2.874,m['blue'])
        for y in (-2.19,2.19):
            box(c,y,2.84,9.944,.083,.172,m['duct'])
            box(c,y,2.598,.57,.165,.083,m['light'])
    for x in (-14.91,-4.97,4.97,14.91):
        for y in (-2.245,2.245):
            box(x,y,1.485,.107,.107,2.847,m['zinc']);box(x,y,.189,.22,.22,.278,m['duct'])
            t((x,y,2.06),(x,y*.53,2.693),.031,m['duct'])
    for q in (-1,1):
        box(0,2.638*q,.031,29.9,.252,.042,m['dark'])
        for j in range(173):box(-14.8+j*.172,2.638*q,.067,.079,.229,.027,m['rail'])
    u.add(b,'北苑 · 三跨蓝色拱棚、波纹封檐与格栅排水沟')
    # Only place additional bikes in measured gaps in the existing racks.
    occupied=[(o.location.x+150-117,213-o.location.y-75) for o in bpy.context.scene.objects if o.type=='MESH' and o.data.name.startswith('二六自行车')]
    n=0
    for side in (-1,1):
        for i in range(31):
            x=-13.8+.913*i
            if not any(abs(x-a)<.77 and side*y>0 for a,y in occupied) and (i+side)%3==0:
                u.put(vehicles[i%len(vehicles)],x,side*1.08,.102,pi if side==1 else 0);n+=1
    return n

def _waste(u,m):
    b=Parts();box=b.box;t=b.tube
    box(0,1.77,-.095,22,10.8,.192,m['wash'])
    box(0,-2.87,7.9,21,.31,15.8,m['plinth'])
    box(-4.988,-2.414,7.866,5.53,1.071,15.73,m['porcelain'])
    for j in range(5):
        z=j*3.02
        for x in (-.985,1.47,3.923,6.376,8.83):
            box(x,-2.687,z+1.78,2.154,.121,1.828,m['bike'])
            for dx in (-.766,-.269,.269,.766):box(x+dx,-2.603,z+1.71,.457,.052,1.56,m['gray'])
            box(x,-2.581,z+2.39,2.11,.055,.045,m['rail'])
        box(-4.149,-1.34,z+.276,2.12,1.52,.265,m['porcelain'])
        for x in (-5.101,-3.197):
            for i in range(9):box(x,-2.05+i*.167,z+.791,.021,.025,.838,m['duct'])
            box(x,-1.379,z+1.231,.044,1.42,.043,m['duct'])
        for i in range(15):box(-5.097+i*.136,-.667,z+.788,.021,.025,.84,m['duct'])
        box(-4.15,-.667,z+1.23,1.953,.048,.048,m['duct'])
    for x in (-2.44,2.44):
        for y in (-1.456,.264):box(x,y,1.103,.058,.058,2.194,m['zinc'])
        for j in range(4):box(x,-.594,.43+j*.465,.041,1.735,.041,m['rail'])
    box(0,-.619,2.242,5.17,1.975,.058,m['zinc'])
    for z in (2.13,2.328):box(0,.371,z,5.199,.051,.039,m['zinc'])
    box(0,.397,2.228,5.201,.031,.198,m['white'])
    box(-3.277,-.547,1.064,1.495,.26,2.133,m['plinth'])
    box(-3.285,-.377,1.40,1.281,.048,.812,m['white'])
    for j in range(4):box(-3.766+j*.322,-.344,1.364,.274,.031,.404,m[('red','teal','slate','blue')[j]])
    u.add(b,'待定位参考 · 多层外挑平台、分类亭与公示栏')
    u.text('垃圾分类收集亭',(0,.424,2.239),2.45,.22,m['red'],(0,1,0))
    for key in ('slate','teal'):
        b=Parts();box=b.box
        box(0,0,.504,.494,.499,.897,m[key]);box(0,.006,.968,.566,.59,.074,m[key])
        box(0,-.194,1.027,.377,.045,.063,m['dark'])
        box(0,.258,.681,.164,.009,.213,m['blue'])
        for i in range(3):
            a=i*pi*2/3
            b.tube((.052*cos(a),.269,.685+.052*sin(a)),(.052*cos(a+1.5),.269,.685+.052*sin(a+1.5)),.009,m['line'],5)
        for q in (-1,1):b.wheel((q*.248,-.175,.099),.068,.029,m['rubber'],16,6)
        me=b.mesh('分类亭 · 脚轮翻盖桶 '+key)
        for i,x in enumerate((-4.68,-4.043,-2.82,-1.846,-1.19,-.258,.797,1.64)):
            if (i in (1,7))==(key=='teal'):u.put(me,x,.05+.57*cos(7*i),.009,.18*sin(i*6.97))

def build(s):
    if s.get('sdz_service_v4'):return json.loads(s['sdz_service_v4'])
    if not s.get('sdz_service_v4_cut'):prepare(s)
    m=_materials()
    u=Unit(s,'V4 后勤 · 坡道及车库（位置推定）',(X,Y,0),'P016 P234 蓝场边小砖墙；P047 P051 P059 P195 非机动车位。是否同一座车库、朝向、层高、连接均推定。',A)
    vehicles=[_scooter(m,key,cover) for key,cover in [('bike',True),('red',False),('black',False),('teal',False),('gray',True)]]
    _ramp(u,m);n=_bay(u,m,vehicles)
    v=Unit(s,'V4 北苑 · 车棚屋面（位置推定）',(117,75,0),'P347 P360 蓝色拱顶类型补证。沿原总图车棚放置，未确认实拍同址。')
    added=_vault(v,m,vehicles)
    w=Unit(s,'V4 待定位 · 分类收集亭参考单元',(820,850,-90),'P147 P279 P342 楼后多层挑台，楼名与场地位置待定。不占用校园实测地块。')
    _waste(w,m)
    out=dict(garage_scooters=n,shed_scooters=added,roof_bays=3,bins=8,grade_cuts=sum(json.loads(s['sdz_service_v4_cut']).values()))
    s['sdz_service_v4']=json.dumps(out)
    return out
