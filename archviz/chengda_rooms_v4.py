"""成达楼北翼东端。P004/P143 办公室；24c7aa/40db3c/P324 楼梯；P187 门外。
实拍确认属于成达楼。办公室安在四层东端、楼梯跨五层及朝向均为复原推定。
真实切除三层楼板构造与两处露台门槛。东端余下四层的通用大班改作小型自习室。
"""
from math import sin,cos,pi
import json
from streetlife import Parts
V4_TEXT='2F高三集备室'
VIEWS={
 'cd_office':('成达楼 · 集备室门外',(136.98,100.46,12.68),(136.67,92.16,12.48),22),
 'cd_iron':('成达楼 · 黑铁卷花与木扶手',(133.66,98.63,5.15),(133.16,92.45,5.89),22),
 'cd_landing':('成达楼 · 楼梯望向草坪廊',(131.72,92.22,10.97),(131.98,99.99,12.51),21),
 'cd_threshold':('成达楼 · 露台与高三教室',(131.32,101.33,12.70),(129.81,99.28,12.60),22)}
L,M,R=130.84,132.74,134.63
A,B=92.42,96.16
D=134.72
def prepare(s):pass
def _obj(col,b,name,p=(0,0,0)):
    import bpy
    me=b.mesh(name) if isinstance(b,Parts) else b
    ob=bpy.data.objects.new(name,me);col.objects.link(ob)
    ob.location=(p[0]-150,213-p[1],p[2]);ob['arch_no_bevel']=True
    return ob
def _replace(s,b):
    from campus_v2 import _src_parts
    from laixiu import erase
    owner=next(o for o in s.objects if o.type=='MESH' and o.name.startswith('01 教学区') and '内庭与北楼' in o.name)
    detail=next(o for o in s.objects if o.type=='MESH' and o.name.startswith('教室 · 窗帘与教室构造 内庭与北楼') and any(v.co.y>112 for v in o.data.vertices))
    wall=next(o for o in s.objects if o.type=='MESH' and o.get('classroom_block')==5)
    removed=[];slabs=cuts=0
    for ob in (owner,detail,wall):
        mat={int(f.vertices[0]):ob.data.materials[f.material_index] for f in ob.data.polygons}
        dead=[]
        for ids,lo,hi in _src_parts(ob.data):
            a,c,z=lo;e,d,t=hi;x=(a+e)/2;y=(c+d)/2
            if d<89.6 or c>100.66 or e<130.76 or a>139.5:continue
            def box(x0,x1,y0,y1,z0,z1):
                if min(x1-x0,y1-y0,z1-z0)>.00005:
                    ma=next(mat[i] for i in ids if i in mat)
                    b.box((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,ma)
            if ob!=wall and a<120 and e>138 and c<90.3 and d>99.66 and 3.4<z<15.0:
                # Full slab, ceiling board or floor screed. Close the cut edges around the shaft.
                box(a,L,c,d,z,t);box(R,e,c,d,z,t);box(L,R,c,90.207,z,t);box(L,R,B,d,z,t)
                dead.extend(ids);slabs+=1
            elif ob==detail:
                # Preserve transverse west partition and all outside walls.
                if 130.822<x<138.83 and (90.33<y<99.55 or (y>99.55 and 11.17<z<14.4) or (y<90.33 and x<134.6)):
                    dead.extend(ids)
            elif ob==owner and a>130.80 and 99.945<c<100.62 and 11.17<z<14.32:
                dead.extend(ids)
            elif ob==wall and abs(c-99.81)<.003 and abs(d-100)<.003 and t>11.2 and z<12.044:
                # Existing window aperture begins at 12.042. Lower it only under the two entrances.
                spans=[(a,e)]
                for l,r in ((131.097,134.278),(136.39,137.59)):
                    spans=[v for u,w in spans for v in ([(u,w)] if u>=r or w<=l else [(u,l),(r,w)]) if v[1]>v[0]+.0001]
                if spans!=[(a,e)]:
                    box(a,e,c,d,z,min(t,11.2))
                    for l,r in spans:box(l,r,c,d,max(z,11.2),t)
                    dead.extend(ids);cuts+=1
        if dead:erase(ob,dead)
        removed.append(len(dead))
    if slabs!=12 or not cuts:raise ValueError(('北翼梯间原板或外墙不符',slabs,cuts))
    return dict(slab_layers=slabs,removed_vertices=removed,threshold_cuts=cuts)
def _metal(b,m,x,a,z,end,t,n):
    # Continuous twisted S's between square posts. Geometry follows each flight's slope.
    h=t-z;w=end-a
    def pt(k,f):return (x,a+k*w,z+h*k+f)
    for f,r,key in ((.144,.014,'ink'),(.232,.012,'ink'),(.797,.013,'ink'),(.882,.014,'ink'),(.933,.042,'side')):
        b.tube(pt(0,f),pt(1,f),r,m[key],10)
    for j in range(n+1):
        k=j/n;b.tube(pt(k,.003 if j%3==0 or j==n else .142),pt(k,.92),.021 if j%3==0 else .011,m['ink'],6)
        if j==n:continue
        # Two tapered scroll ends connected through a diagonal centre.
        def curl(i,v):
            r=.025+.090*i/11;angle=i*.51-.70
            return pt((j+.5+v*(r*cos(angle)/abs(w/n)))/n,.514+v*(.153+r*sin(angle)))
        for v in (-1,1):
            for i in range(11):b.tube(curl(i,v),curl(i+1,v),.008,m['ink'],5)
        b.tube(curl(11,-1),curl(11,1),.008,m['ink'],5)
def _flight(b,m):
    for k in (0,1):
        x=(M+R)/2 if not k else (L+M)/2
        a,end=(B,A) if not k else (A,B)
        z=k*1.85;run=(end-a)/11;rise=1.85/11
        for j in range(11):
            y=a+(j+.5)*run;h=z+(j+1)*rise
            b.box(x,y,h-.159,1.85,abs(run)+.001,.268,m['paint'])
            for dx,w,key in ((0,1.522,'stone'),(-.845,.167,'ink'),(.845,.167,'ink')):
                b.box(x+dx,y,h-.017,w,abs(run)+.007,.034,m[key])
                b.box(x+dx,y-run/2,h-.099,w,.014,.136,m[key])
            for f in (.09,.145):b.box(x,y+run*(f-.5),h+.0007,1.516,.006,.0015,m['edge'])
        # Inclined waist slab instead of a stack of supports to the floor.
        vs=[(xx,yy,zz) for xx in (x-.925,x+.925) for yy,zz in ((a,z-.249),(end,z+1.601),(end,z+1.776),(a,z-.074))]
        fs=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
        b.add(vs,fs if end>a else [tuple(reversed(f)) for f in fs],m['paint'])
        _metal(b,m,M+(.064 if not k else -.064),a,z+.071,end,z+1.921,13)
    b.box(M,(A+90.205)/2,1.762,R-L,A-90.205,.176,m['stone'])
    for x in (L+.083,R-.083):b.box(x,(A+90.205)/2,1.851,.165,A-90.207,.004,m['ink'])
    for x in (L+.012,R-.012):
        b.box(x,(A+90.205)/2,2.389,.024,A-90.205,1.086,m['tile4'])
        b.box(x,(A+B)/2,1.755,.024,B-A,3.51,m['tile4'])
    # The two vertical grilles are on the inside face of the existing north window.
    for j in range(17):
        x=131.155+j*.191
        b.tube((x,90.272,1.86),(x,90.272,2.975),.011,m['edge'])
    for h in (1.914,2.856):b.box(M,90.272,h,3.285,.034,.034,m['frame'])
def _office(m):
    b=Parts()
    # Local x=0..4.04, y=0..9.55. The wide central aisle is seen from the terrace door.
    for i in range(20):
        x=.101+i*.201
        for j in range(6):
            v=1.595*j
            b.box(x,v+.796,.032,.1994,1.591,.040,m['wood2' if (i+j)%4==0 else 'wood'])
    for x in (.017,4.005):b.box(x,4.783,.602,.032,9.54,1.098,m['tile4'])
    for side in (-1,1):
        for j in range(2):
            x=2.018+1.215*side;y=3.07+3.27*j
            b.box(x,y,.817,1.426,.713,.057,m['side'])
            for dx in (-.627,.627):b.box(x+dx,y,.421,.054,.661,.747,m['side'])
            b.box(x,y+.249,.507,1.271,.046,.498,m['side'])
            for k in range(3):b.box(x+side*.403,y-.292,.232+.19*k,.397,.08,.169,m['oak'])
            cx=x-.197*side;cy=y-.667
            b.box(cx,cy,.495,.434,.404,.073,m['seat4'])
            b.box(cx,cy-.196,.762,.439,.059,.481,m['seat4'])
            for dx in (-.192,.192):
                for a,c in [((-.183,.077),(.184,.077)),((.184,.077),(.153,.622)),((.153,.622),(-.153,.622)),((-.153,.622),(-.186,.823))]:
                    b.tube((cx+dx,cy+a[0],a[1]),(cx+dx,cy+c[0],c[1]),.016,m['leg4'])
            for n in range(8+j):
                b.box(x+.362*side+.008*cos(n),y+.014,.857+.022*n,.234,.323,.021,m['paper'],.08*sin(n))
                b.box(x+.362*side+.008*cos(n),y+.014,.869+.022*n,.237,.324,.002,m[['blue','red','paper'][n%3]],.08*sin(n))
            x-=.16*side
            b.box(x,y+.131,.861,.254,.15,.031,m['ink'])
            b.box(x,y+.131,.972,.045,.041,.196,m['ink'])
            b.box(x,y+.153,1.141,.482,.052,.313,m['screen'])
            b.box(x,y-.138,.857,.359,.128,.018,m['dark'])
    # Bookcases on the far wall and just inside the door.
    for x,y,rot in ((1.905,.388,0),(3.75,8.135,-pi/2)):
        def bx(u,v,h,w,d,t,key):
            b.box(x+u*cos(rot)-v*sin(rot),y+u*sin(rot)+v*cos(rot),h,w,d,t,m[key],rot)
        for i in (-1,1):bx(i*.662,0,.963,.035,.379,1.821,'side')
        bx(0,-.173,.965,1.332,.035,1.798,'dark')
        for i in range(5):bx(0,0,.124+i*.426,1.331,.366,.036,'side')
        for i in range(4):
            for j in range(17):
                h=.208+.123*(.5+.5*cos(j*.82+i))
                bx((j-8)*.071,.039,.144+i*.426+h/2,.064,.231,h,('paper','blue','dark','red','worn')[j%5])
    for x,y,h in ((1.346,5.982,.85),(2.521,.934,.058),(.562,3.577,.056)):
        b.tube((x,y,h),(x,y,h+.204),.122,m['worn'],14)
        for n in range(11):
            a=n*2.4;r=.16+.096*sin(n);q=(x+r*cos(a),y+r*sin(a),h+.471+.123*cos(3*n))
            b.tube((x,y,h+.152),q,.006,m['leaf'],5)
            b.box(*q,.218,.096,.012,m['leaf'],a)
    b.box(3.594,.428,.994,.548,.429,1.88,m['plastic'])
    for j in range(8):b.box(3.594,.649,1.44+j*.044,.456,.029,.018,m['ribs'])
    b.box(.59,8.902,.505,1.074,.465,.911,m['worn'])
    b.box(2.012,4.178,3.216,4.011,.289,.294,m['paint'])
    for y in (2.664,6.711):
        b.tube((2.023,y,2.745),(2.023,y,3.384),.022,m['silver'])
        b.tube((2.023,y,2.688),(2.023,y,2.803),.096,m['fan'],16)
        for i in range(3):
            a=i*2*pi/3+y;b.box(2.023+.358*cos(a),y+.358*sin(a),2.753,.568,.121,.016,m['fan'],a)
    return b
def _make(s,m,col,b):
    import bpy
    from classrooms import desk_group
    from details_v2 import inscription
    office=_office(m).mesh('P143 · 书架、四席、绿植与风扇')
    study,n=desk_group(8.04,4.03,dict(wood=m['oak'],seat=m['seat'],shelf=m['side'],steel=m['leg']))
    stair=Parts();_flight(stair,m);me=stair.mesh('成达 · 两跑踏步与锻铁卷花｜共用')
    lamp=bpy.data.lights.new('成达 · 楼梯采光','AREA');lamp.energy=76;lamp.shape='DISK';lamp.size=2.6
    lamp.color=(1.,.921,.832)
    for j in range(5):
        z=.10+j*3.70
        if j<4:_obj(col,me,'成达 · 花岗石楼梯 %d–%d 层'%(j+1,j+2),(0,0,z))
        old=next(o for o in s.objects if o.name.startswith('教室 · 排列课桌椅') and abs(o.location.x+150-134.78)<.02 and abs(213-o.location.y-94.28)<.03 and abs(o.location.z-z+.052)<.008)
        light=next(o for o in s.objects if o.name.startswith('教室 · 室内漫射') and abs(o.location.x+150-134.78)<.02 and abs(213-o.location.y-94.28)<.03 and abs(o.location.z-z-3.168)<.008)
        old.data=office if j==3 else study
        old.location=(-15.21,122.799,z-.052) if j==3 else (-13.192,118.75,z-.052)
        old.rotation_euler.z=0 if j==3 else pi/2
        old['用途']='集备室' if j==3 else '小型自习室（推定）'
        old['座位数']=4 if j==3 else n
        old['复原依据']='P004、P143。四层东端具体开间与朝向为推定。' if j==3 else '楼梯东侧余下开间，小班摆位推定。'
        light.location.x=-13.192
        # The shaft shares a wall with the two photographed classroom bays.
        b.box(D,94.281,z+1.654,.139,8.184,3.417,m['paint'])
        b.box(L-.014,94.28,z+1.654,.025,8.185,3.417,m['paint'])
        b.box(M,(B+99.81)/2,z-.026,R-L,99.81-B,.052,m['stone'])
        for x in (L+.081,R-.081):
            b.box(x,(B+99.81)/2,z+.001,.163,99.81-B,.004,m['ink'])
            b.box(x+(-.066 if x<M else .066),97.263,z+.535,.03,2.202,1.07,m['tile4'])
        for y in (B+.026,99.755):
            b.box(M,y,z+.002,R-L,.051,.004,m['ink'])
        if j==4:
            rail=Parts();_metal(rail,m,0,0,0,R-M,0,7)
            ob=_obj(col,rail,'成达 · 顶层平台栏杆',(M,B, z));ob.rotation_euler.z=pi/2

        if j==0:
            # Dark stone edging along the floor beneath the first flight.
            b.box(L+.091,93.18,z-.025,.162,5.98,.05,m['ink'])
        if j!=3:
            b.box(136.34,98.367,z+1.651,3.10,.129,3.404,m['paint'])
            b.box(138.362,98.367,z+2.804,.933,.129,1.087,m['paint'])
            for x in (137.896,138.778):b.box(x,98.367,z+1.106,.048,.129,2.309,m['frame'])
            b.box(134.828,94.825,z+1.525,.069,2.859,1.307,m['brass'])
            b.box(134.868,94.825,z+1.525,.018,2.804,1.251,m['green'])
        else:
            b.box(D,99.086,z+1.65,.139,1.457,3.405,m['paint'])
            # The wall lining stops at the clear door opening.
            for a,e in ((134.79,136.39),(137.59,138.807)):
                b.box((a+e)/2,99.791,z+.404,e-a,.027,.907,m['tile4'])
        for y in (92.05,96.12):
            b.box(136.805,y,z+3.301,1.261,.153,.063,m['leg'])
            for dy in (-.046,.046):b.tube((136.235,y+dy,z+3.252),(137.375,y+dy,z+3.252),.018,m['lamp'])
        # White globe at landing, wall panel and burgundy sprinkler main as in P324.
        b.tube((M,97.26,z+3.257),(M,97.26,z+3.364),.125,m['lamp'],16)
        o=_obj(col,lamp,'成达 · 梯间漫反射',(M,96.42,z+3.164));o.visible_glossy=False;o.visible_transmission=False
        b.tube((L+.164,98.09,z-.046),(L+.164,98.09,z+3.646),.062,m['red'],12)
        b.tube((L+.164,98.09,z+3.018),(R-.026,98.09,z+3.018),.059,m['red'],12)
        for y in (97.28,):
            b.box(L+.035,y,z+1.613,.054,.629,.871,m['silver'])
            b.box(L+.066,y,z+1.613,.015,.577,.823,m['paper'])
            b.box(L+.079,y,z+1.917,.012,.545,.123,m['red'])
            for i in range(5):b.box(L+.084,y,z+1.378+i*.086,.013,.477,.026,m['blue' if i%2 else 'red'])
        if j==1:
            b.box(M,90.225,z+1.08,.535,.057,.35,m['blue4'])
            inscription(col,'2F',(M,90.262,z+1.08),.32,.19,m['gold'],depth=.005)
    # The office door opens away from the centreline. South side lights flank the opening.
    z=11.2
    for x in (134.982,136.414,137.565,138.158):
        b.box(x,99.935,z+(1.42 if 135<x<138 else 1.871),.053,.141,2.845 if 135<x<138 else 1.95,m['bronze'])
    for h in (2.33,2.827):b.box(136.57,99.935,z+h,3.226,.135,.056,m['bronze'])
    for a,c in ((134.99,136.392),(137.59,138.153)):
        b.box((a+c)/2,99.939,z+1.866,c-a,.006,1.93,m['glass'])
        b.box((a+c)/2,99.935,z+.889,c-a,.185,.045,m['bronze'])
    b.box(136.994,99.938,z+2.574,1.127,.006,.438,m['glass'])
    b.box(137.534,99.36,z+.46,.048,1.077,.907,m['bronze'])
    for yy in (98.841,99.876):b.box(137.534,yy,z+1.602,.049,.045,1.397,m['bronze'])
    b.box(137.534,99.36,z+2.28,.049,1.077,.05,m['bronze'])
    b.box(137.534,99.36,z+1.577,.006,1.021,1.376,m['glass'])
    b.tube((137.414,98.95,z+.978),(137.652,98.95,z+.978),.036,m['silver'])
    b.box(138.431,100.021,z+1.85,.202,.042,.759,m['paper'])
    for j,ch in enumerate('高三集备室'):inscription(col,ch,(138.431,100.047,z+2.118-j*.134),.106,.109,m['red'],depth=.004)
    for x,w in ((132.687,3.181),(136.993,1.189)):
        b.box(x,99.96,z-.005,w,.342,.014,m['edge'])
    return n

def build(s):
    if 'sdz_chengda_rooms_v4' in s:return json.loads(s['sdz_chengda_rooms_v4'])
    import bpy
    from chengda_class_v3 import _palette
    from classrooms import material
    from details_v2 import terrazzo
    from terrace_v3 import _cladding
    col=bpy.data.collections.new('成达楼 · 北翼东端梯间与集备室');s.collection.children.link(col)
    col['定位依据']='P004、P143、P324、24c7aa、40db3c。四层位置、梯间跨度和方向未实测，属复原推定。'
    b=Parts();info=_replace(s,b);m=_palette()
    m.update(tile4=_cladding('成达 · 梯间小白砖',(.767,.769,.745),.203,.203,.0014),
             stone=terrazzo('成达 · 花岗岩踏步'),seat4=material('集备室黑色软包椅面','252729'),
             leg4=material('集备室钢脚','acb2b5',.21,.85),blue4=material('层数牌','202a44'))
    n=_make(s,m,col,b);_obj(col,b,'成达 · 楼梯洞收口、窗格和办公室门')
    info.update(office=1,office_seats=4,study_rooms=4,study_seats=4*n,original_seats=160,
                flights=8,risers=88,shaft_cuts=4,doors_to_terrace=2)
    s['sdz_chengda_rooms_v4']=json.dumps(info)
    return info
