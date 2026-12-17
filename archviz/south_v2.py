"""South-gate approach, English course base and Wenchang Yuan above the refectory.

The annexe and tower share the existing rotated building footprints. The drone
photo resolves the number of window bands, but not individual room dimensions.
"""
import bpy,bmesh,math
from mathutils import Vector
from streetlife import Parts,mat
from details_v2 import inscription
from south_gate import _plan,C,S
from south_east import DINING,HALL


def delete_vertices(ob,ids):
    bm=bmesh.new();bm.from_mesh(ob.data);bm.verts.ensure_lookup_table()
    if not ids:raise RuntimeError('Baseline mismatch: '+ob.name)
    bmesh.ops.delete(bm,geom=[bm.verts[i] for i in ids],context='VERTS')
    bm.to_mesh(ob.data);bm.free();ob.data.update()


def prepare(s):
    def mesh(tag):
        return next(o for o in s.objects if tag in o.name and o.type=='MESH')
    # The winged stone creature was inferred at the plaza in the base. The new
    # gallery photograph locates it beside the hill path. Strip just its five stones.
    park=mesh('孔子广场 · 万里澄澈坊')
    park.name=park.name.replace('万里','万理')
    # P144 and P395 show the right-to-left inscription 萬理澄澈.
    label=next(o for o in s.objects if o.name.startswith('字 · 澈澄里萬'))
    mat0=label.data.materials[0]
    pts=[label.matrix_world @ Vector(p) for p in label.bound_box]
    center=sum(pts,Vector())/8
    n=label.matrix_world.to_quaternion() @ Vector((0,0,1))
    inscription(label.users_collection[0],'澈澄理萬',(center.x+150,213-center.y,center.z),
                2.25,.31,mat0,normal=(n.x,-n.y,n.z),depth=.007)
    bpy.data.objects.remove(label,do_unlink=True)
    old={'#B9B6A5','#C9C4B0','#AAA998','#878C80','#A49F90'}
    ids={i for p in park.data.polygons if park.data.materials[p.material_index].name.upper() in old
         and all(abs(park.data.vertices[k].co.x+150-75.16)<1.9 and
                 abs(213-park.data.vertices[k].co.y-339.1)<1.9 for k in p.vertices) for i in p.vertices}
    delete_vertices(park,ids)
    a=mesh('消防车道与禁停黄格')
    # The base contains a 32-pixel stencil with one part per horizontal scan line.
    delete_vertices(a,{i for p in a.data.polygons if a.data.materials[p.material_index].name.upper()=='#E0B957' for i in p.vertices})
    for m in a.data.materials:
        if m.name.upper()=='#DAAF53':
            m.diffuse_color=(.654,.404,.038,1)
            if m.use_nodes:m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color
    # Only replace the repetitive upper block, leaving the two original podium levels.
    tower=mesh('文昌苑 · 高层与裙房')
    delete_vertices(tower,{v.index for v in tower.data.vertices if v.co.z>8.14})
    hall=mesh('国际部 · 西立面玻璃门厅')
    # Remove inherited three-storey rear window rows, all unwelded primitives.
    ids=set()
    for f in hall.data.polygons:
        if all(HALL.local(hall.data.vertices[i].co.x+150,213-hall.data.vertices[i].co.y)[1] < -6.84 for i in f.vertices):
            ids.update(f.vertices)
    # Protect the full-width plinth whose rear face also lies behind this plane.
    groups=set()
    for i in ids:
        k=(i//8)*8
        if k+7>=len(hall.data.vertices):continue
        if all(HALL.local(v.co.x+150,213-v.co.y)[1]<-6.84 for v in (hall.data.vertices[j] for j in range(k,k+8))):
            groups.update(range(k,k+8))
    if groups:delete_vertices(hall,groups)
    for v in hall.data.vertices:
        v.co.z=annex_z(v.co.z)
    hall.data.update()
    for ob in s.objects:
        if ob.name.startswith(('字 · 智慧英语课程基地','字 · Smart English Course Base')) and ob.location.y < -65:
            ob.location.z=annex_z(ob.location.z)
    bpy.context.view_layer.update()


def annex_z(z):
    # Keep the entrance stairs, transom and second-floor connecting bridge level.
    return z if z<=4.75 else 4.75+(z-4.75)*.617


def corrected_lobby(b,materials,make_lobby):
    k=len(b.verts)
    make_lobby(b,materials)
    for j in range(k,len(b.verts)):
        x,y,z=b.verts[j];b.verts[j]=(x,y,annex_z(z))


def build(s):
    col=bpy.data.collections.new('15 南门 · 俯视实拍修订');s.collection.children.link(col)
    def save(b,name):
        ob=bpy.data.objects.new(name,b.mesh(name));col.objects.link(ob);ob.location=(-150,213,0)
        ob['sdz_bevel']=True;return ob
    pigment=mat('消防字 · 铬黄道路热熔漆',(.997,.632,.029),0,.49)
    for idx,word in enumerate(('消防','通道')):
        for row,ch in enumerate(word):
            ob=inscription(col,ch,_plan(-2.42+idx*6.68,9.48+6.01*row,.0785),1.98,3.39,
                pigment,normal=(0,0,1),up=(S,-C,0),depth=.0038)
            ob['fire_stencil']=idx*2+row
    tile=mat('东高层 · 米灰小方砖',(.698,.686,.615))
    milk=mat('附楼 · 暖白釉面砖',(.831,.822,.768))
    for m in (tile,milk):m['sdz_surface']='水洗面砖';m['sdz_square_tile']=.093
    strip=mat('东高层 · 银灰腰带',(.422,.458,.463),.15,.411)
    seal=mat('东高层 · 胶条',(.055,.074,.073),.36,.387)
    # The frames have tinted vision panels with a shaded backing behind the glass.
    teal=mat('东高层 · 内侧绿帘',(.062,.147,.139))
    grey=mat('东高层 · 帘后暗面',(.047,.064,.069))
    pane=mat('东高层 @ 连排窗',(.47,.771,.681))
    alum=mat('附楼 · 屋面折边',(.365,.387,.403),.55,.36)
    felt=mat('附楼 · 深色屋面防水层',(.113,.121,.132),.08,.79)
    b=Parts();f=DINING
    def box(x,y,z,w,d,h,m):f.box(b,x-1.2,y-1.,z,w,d,h,m)
    # Nine ribbon-window levels stand on the existing two-storey podium.
    bottom=8.15;pitch=3.34;top=bottom+pitch*9
    box(0,0,(bottom+top)/2,49.78,15.03,top-bottom,tile)
    for sign in (-1,1):
        for k in range(9):
            z=bottom+pitch*k
            for i in range(12):
                x=-22.33+4.06*i
                box(x,sign*7.548,z+1.731,3.959,.051,1.983,teal if (i+2*k)%5 in (0,2) else grey)
                box(x,sign*7.604,z+1.731,3.953,.022,1.971,pane)
                for offset in (-1.967,-1.1,.0,1.1,1.967):
                    box(x+offset,sign*7.644,z+1.738,.057,.083,2.03,seal)
                box(x,sign*7.652,z+1.26,3.964,.062,.055,seal)
            box(0,sign*7.645,z+.677,49.88,.32,.151,strip)
            box(0,sign*7.623,z+2.91,49.89,.31,.316,milk)
            box(sign*24.938,0,z+.715,.125,15.166,.192,strip)
            box(sign*24.937,-.60,z+1.82,.115,1.188,1.61,teal)
            box(sign*25.001,-.6,z+1.853,.062,.047,1.66,seal)
        for i in range(13):box(-24.36+i*4.06,sign*7.795,(bottom+top)/2,.256,.436,top-bottom,milk)
        for x in (-15.6,8.79):
            box(x,sign*7.963,(bottom+top)/2,1.13,.613,top-bottom,tile)
            for j in range(76):box(x,sign*8.29,bottom+.207+j*.39,.963,.096,.062,strip)
        box(0,sign*7.663,top+.124,49.984,.726,.32,milk)
    box(0,0,top+.125,50.041,15.905,.234,strip)
    # Open roof pergola as seen beyond the flag canopy, without another glazed floor.
    for x in (-24.35,-20.3,-16.25,-12.2,-8.15,-4.1,0,4.1,8.15,12.2,16.25,20.3,24.35):
        for v in (-7.51,7.51):box(x,v,top+1.42,.266,.314,2.466,milk)
        box(x,0,top+2.61,.286,15.5,.192,milk)
    for v in (-7.45,7.45):box(0,v,top+2.745,49.75,.495,.426,tile)
    box(0,-.3,top+1.431,8.35,5.64,2.412,tile)
    tower=save(b,'文昌苑 · 米灰横窗与屋顶透空构架')
    tower['podium_storeys']=2;tower['ribbon_storeys']=9
    b=Parts();f=HALL
    bronze=mat('濂溪楼 · 紫铜门楣',(.283,.125,.056),.61,.34)
    inscription(col,'濂  溪  楼',f.point(-.04,3.835,4.913),4.35,.79,bronze,
                normal=(-f.s,f.c,0),depth=.062)
    # Two levels, white parapet, dark roof border and four rooflights.
    for z in (2.915,7.013):
        f.box(b,0,-7.185,z,46.83,.119,2.457,teal)
        for i in range(33):f.box(b,-23.36+1.46*i,-7.288,z,.048,.124,2.50,seal)
        f.box(b,0,-7.3,z+.524,46.85,.108,.057,seal)
        f.box(b,0,-7.296,z-1.33,47.21,.32,.18,milk)
    roof=annex_z(13.51)
    f.box(b,0,-1.922,roof+.029,49.834,11.47,.07,felt)
    for u in (-24.83,24.83):f.box(b,u,0,roof+.129,.22,15.62,.26,milk)
    for v in (-7.619,7.875):f.box(b,0,v,roof+.129,49.92,.225,.26,milk)
    for i in range(4):
        u=-17.61+11.7*i
        f.box(b,u,-1.46,roof+.167,9.43,7.056,.21,alum)
        f.box(b,u,-1.46,roof+.302,9.17,6.835,.104,milk)
        for j in range(7):f.box(b,u-3.87+1.29*j,-1.46,roof+.369,.032,6.844,.041,strip)
    # Glazed service tower at the far side of the flat roof, its proportions inferred.
    u,v=-13.13,-5.11
    f.box(b,u,v,roof+2.741,4.77,4.06,5.35,teal)
    for i in (-1,1):
        for j in range(7):
            f.box(b,u-2.41+j*.805,v+2.08*i,roof+2.756,.047,.099,5.46,seal)
            f.box(b,u+2.425*i,v-2.07+j*.687,roof+2.756,.095,.051,5.46,seal)
    for j in range(5):f.box(b,u,v,roof+.192+j*1.323,4.96,4.285,.08,seal)
    f.box(b,u,v,roof+5.564,5.022,4.32,.116,alum)
    ann=save(b,'白色平顶附楼 · 双层排窗与四扇天窗')
    ann['storeys']=2;ann['rooflights']=4;ann['roof_m']=roof
    s['south_v2']='依据南门航拍对齐双层白色附楼和带两层深色基座的十一层高楼，层高为照片估测。'
