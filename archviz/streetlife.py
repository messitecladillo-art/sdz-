"""Small-scale objects in plan coordinates. One shared cycle mesh per enamel colour."""
import bpy, math, random
from mathutils import Vector
from math import pi, sin, cos

def mat(name,rgb,metal=0.,rough=.45):
    m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*rgb,1)
    bs=m.node_tree.nodes.get('Principled BSDF')
    for k,v in [('Base Color',m.diffuse_color),('Roughness',rough),('Metallic',metal)]:
        bs.inputs[k].default_value=v
    return m

class Parts:
    def __init__(self):
        self.verts=[];self.faces=[];self.slots=[];self.ids=[]

    def add(self,vs,faces,m):
        start=len(self.verts);self.verts.extend(vs)
        if m not in self.slots:self.slots.append(m)
        slot=self.slots.index(m)
        for f in faces:
            self.faces.append(tuple(start+i for i in reversed(f)));self.ids.append(slot)

    def box(self,x,y,z,w,d,h,m,angle=0):
        vs=[(x+a*w*cos(angle)/2-b*d*sin(angle)/2,
             y+a*w*sin(angle)/2+b*d*cos(angle)/2,z+c*h/2)
             for c in (-1,1) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]]
        self.add(vs,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)

    def tube(self,a,b,r,m,n=8):
        a,b=Vector(a),Vector(b);v=(b-a).normalized()
        p=v.orthogonal().normalized()*r;q=v.cross(p)
        ring=[p*cos(2*pi*i/n)+q*sin(2*pi*i/n) for i in range(n)]
        self.add([k+u for k in (a,b) for u in ring],
          [tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m)

    def wheel(self,pt,r,wire,m,n=52,facets=7,start=0,arc=2*pi):
        # Continuous swept cross section avoids faceted joints and doubled caps.
        vs=[];faces=[];closed=(arc==2*pi)
        for j in range(n+int(not closed)):
            t=start+arc*j/n
            for k in range(facets):
                f=2*pi*k/facets;rho=r+wire*cos(f)
                vs.append((pt[0]+wire*sin(f),pt[1]+rho*cos(t),pt[2]+rho*sin(t)))
        for j in range(n):
            for k in range(facets):
                a=j*facets;b=((j+1)%n if closed else j+1)*facets;l=(k+1)%facets
                faces.append((a+k,b+k,b+l,a+l))
        self.add(vs,faces,m)

    def mesh(self,title):
        me=bpy.data.meshes.new(title)
        me.from_pydata([(x,-y,z) for x,y,z in self.verts],[],self.faces)
        for m in self.slots:me.materials.append(m)
        me.polygons.foreach_set('material_index',self.ids);me.update()
        return me

def joints(scene):
    # CUDA may intersect both coplanar face sets at the south approach.
    # Drop the minor street surfaces by 2–3 mm into the crown of the main road.
    road=next(o.data for o in scene.objects if '南北主路与校前广场' in o.name and o.type=='MESH')
    n=0
    for poly in road.polygons:
        if len(poly.vertices)!=4 or road.materials[poly.material_index].name.upper()!='#777D80':continue
        vs=[road.vertices[i] for i in poly.vertices]
        if not all(abs(v.co.z-.068)<.0001 for v in vs):continue
        x=sum(v.co.x for v in vs)/4+150;y=213-sum(v.co.y for v in vs)/4
        if x<122 and y>350:
            for v in vs:v.co.z-=.002 if x<110 else .003
            n+=1
    road.update()
    # Keep the stone tread overhang, inset the supports so adjacent side
    # planes stop at a narrow mortar joint. The step profile remains unchanged.
    from classrooms import cuboids
    edging=next(o for o in scene.objects if '砚池石岸 · 错缝砌筑' in o.name and o.type=='MESH')
    count=0
    for i,lo,hi,m in cuboids(edging):
        if m.name.upper()!='#9C9B89' or abs(hi[1]-lo[1]-.351)>.002:continue
        cy=(lo[1]+hi[1])/2
        for k in range(i,i+8):
            v=edging.data.vertices[k];v.co.y=cy+(v.co.y-cy)*.2699/.351
        count+=1
    edging.data.update()
    print('SDZ JOINTS',n,'asphalt faces and',count,'shore steps',flush=True)

def apply(scene):
    col=bpy.data.collections.new('11 雨后日常 · 车棚与街道家具');scene.collection.children.link(col)
    rng=random.Random(1024)
    def put(mesh,x=0,y=0,z=0,turn=0):
        ob=bpy.data.objects.new(mesh.name,mesh);col.objects.link(ob)
        ob.location=(x-150,213-y,z);ob.rotation_euler.z=turn
        return ob
    rubber=mat('老化橡胶',(.013,.016,.018),0,.77)
    inox=mat('细拉丝不锈钢',(.49,.51,.49),.84,.28)
    iron=mat('铸铁灰',(.062,.072,.068),.68,.46)
    chrome=mat('旧电镀',(.29,.31,.32),.81,.19)
    amber=mat('琥珀色反光片',(.72,.314,.018),.19,.24)
    red=mat('车尾红反光片',(.55,.018,.009),.21,.23)
    yellow=mat('磨损的硫化黄',(.64,.409,.037),0,.57)
    case=mat('展柜 @钢化玻璃',(.88,.93,.95))
    silt=mat('砚池 · 浅绿灰淤砂',(.238,.539,.421))
    silt['sdz_surface']='天然石材'
    bed=Parts();bed.box(65.5,277.5,-1.608,120.95,94.95,.018,silt)
    put(bed.mesh('砚池 · 浅灰绿池床'))
    board=Parts()
    for j in range(5):
        y=224.1+4.97*j
        board.box(150.298,y,2.015,.008,4.567,1.397,case)
        for z in (1.31,2.72):
            board.box(150.286,y,z,.044,4.623,.034,inox)
        for offset in (-2.282,-.74,.74,2.282):
            board.box(150.284,y+offset,2.015,.044,.034,1.4,iron)
        for side in (-1,1):
            for z in (1.52,2.53):
                board.tube((150.25,y+side*2.26,z),(150.25,y+side*2.26,z+.081),.014,inox)
        board.tube((150.24,y+.742,1.89),(150.274,y+.742,1.89),.038,chrome,16)
    put(board.mesh('宣传窗 · 五联玻璃及铰链'))
    # Backing of the existing gold mesh letters above the archive entrance.
    trim=Parts();ink=mat('黑髹漆匾',(.011,.009,.008),0.,.29)
    gold=mat('旧金箔压边',(.53,.314,.083),.66,.35)
    trim.box(57.05,155.489,2.72,1.636,.008,.303,ink)
    for side in (-1,1):
        trim.box(57.05,155.495,2.72+side*.138,1.61,.003,.008,gold)
        trim.box(57.05+side*.801,155.495,2.72,.009,.003,.28,gold)
    put(trim.mesh('校史陈列室 · 髹漆金边'))
    road=Parts();a=.146
    for x,y,w in [(125.42,364.0,8.),(144.19,235.18,7.)]:
        def loc(u,v,z):return (x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),z)
        count=int(w/.5)
        for i in range(count):
            u=(i-(count-1)/2)*.5
            profile=[(-.192,0),(-.165,.017),(-.078,.041),(0,.048),(.078,.041),(.165,.017),(.192,0)]
            verts=[loc(u+side*.247,v,.068+h) for side in (-1,1) for v,h in profile]
            road.add(verts,[tuple(range(7)),tuple(reversed(range(7,14)))]+[
                (j,j+7,(j+1)%7+7,(j+1)%7) for j in range(7)],yellow if i%2 else rubber)
            for sign in (-1,1):
                road.tube(loc(u+sign*.167,0,.115),loc(u+sign*.167,0,.118),.019,iron,6)
                road.box(*loc(u,sign*.121,.104),.113,.039,.008,amber,a)
    for k in range(11):
        y=224+13.1*k;x=143.6+(240-y)*.1464
        for side in (-1,1):
            cx=x+side*3.923
            road.box(cx,y,.071,.38,.71,.019,rubber,a)
            for j in range(-6,7):road.box(cx-.05*j*sin(a),y+.05*j*cos(a),.084,.379,.026,.017,iron,a)
            for j in (-.175,0,.175):road.box(cx+j*cos(a),y+j*sin(a),.085,.022,.693,.018,iron,a)
    put(road.mesh('西侧车道 · 排水铸铁篦子与减速带'))
    rack=Parts()
    for y in (73.32,76.68):
        rack.box(117,y,2.673,28.86,.061,.092,iron)
        rack.box(117,y,.21,28.76,.054,.053,chrome)
    for i in range(31):
        x=103.2+.913*i
        rack.tube((x,73.18,2.64),(x,76.78,2.64),.027,inox)
        for y in (73.35,76.65):
            for dx in (-.07,.07):
                rack.tube((x+dx,y,.13),(x+dx,y,.44),.016,iron)
            rack.tube((x-.07,y,.44),(x+.07,y,.44),.016,iron)
    put(rack.mesh('北侧自行车棚 · 横梁和驻车架'))
    cycles=[]
    for i,rgb in enumerate([(.068,.164,.154),(.21,.033,.026),(.034,.052,.081),(.232,.24,.209)]):
        b=Parts();paint=mat('单车烤漆 '+str(i+1),rgb,.63,.265)
        for side in (-1,1):
            h=side*.533;hub=(0,h,.342)
            b.wheel(hub,.322,.0195,rubber);b.wheel(hub,.299,.0095,inox,48,6)
            b.wheel(hub,.359,.011,paint,32,6,.21,2.69)
            b.tube((-.084,h,.342),(.084,h,.342),.018,chrome)
            for j in range(24):
                t=j*pi/12
                b.tube(((-1)**j*.039,h,.342),(0,h+.294*cos(t),.342+.294*sin(t)),.0017,inox,4)
            b.box(0,h+.17,.344,.014,.068,.018,amber)
            x=side*.051
            for p,q in [((x,.533,.342),(0,.042,.306)),((x,.533,.342),(0,.145,.743)),
                        ((x,-.533,.342),(0,-.393,.727)),((x,.533,.342),(x,.63,.738))]:
                b.tube(p,q,.011,paint)
            b.tube((side*.064,.042,.306),(side*.064,.042+side*.164,.306),.012,chrome)
            b.box(side*.118,.042+side*.164,.306,.107,.064,.028,rubber)
            b.tube((0,-.332,1.037),(.203*side,-.276,1.044),.013,inox)
            b.tube((.203*side,-.276,1.044),(.266*side,-.172,1.062),.018,rubber)
        b.tube((0,-.396,.706),(0,-.33,1.043),.017,chrome)
        b.tube((0,.042,.306),(0,.182,.877),.016,paint)
        b.tube((0,.042,.306),(0,-.38,.702),.021,paint)
        b.tube((0,.145,.731 if i%2 else .46),(0,-.364,.779),.014,paint)
        b.box(0,.179,.891,.154,.201,.044,rubber);b.box(0,.064,.897,.063,.081,.031,rubber)
        b.box(0,.493,.743,.136,.406,.018,chrome);b.box(0,.697,.729,.077,.012,.04,red)
        b.wheel((.058,.042,.306),.091,.009,chrome,32,5)
        b.box(.049,.294,.366,.019,.523,.063,paint)
        b.tube((.04,.193,.354),(.167,.267,.008),.009,iron)
        if i!=2:
            b.box(0,-.556,.743,.287,.208,.007,iron)
            for j in range(11):
                u=(j-5)*.027
                for side in (-1,1):
                    b.tube((u,-.556+side*.1,.743),(u*1.16,-.556+side*.138,.965),.0028,iron,4)
                    b.tube((side*.138,-.556+u*.717,.743),(side*.157,-.556+u,.965),.0028,iron,4)
            for side in (-1,1):
                b.box(0,-.556+side*.137,.965,.318,.009,.01,iron)
                b.box(side*.157,-.556,.965,.009,.28,.01,iron)
        cycles.append(b.mesh('二六自行车 · '+str(i+1)))
    count=0
    for side in (-1,1):
        for j in range(31):
            if rng.random()<.32:continue
            put(rng.choice(cycles),103.2+.913*j,75+side*(1.046+rng.uniform(-.096,.096)),.102,
                (pi if side==1 else 0)+rng.uniform(-.094,.094));count+=1
    scene['bicycle_count']=count
    print('SDZ STREET',count,'cycles, 5 glazed display cases, 22 grates, 2 speed humps',flush=True)
