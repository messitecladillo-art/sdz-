"""Site lettering, aggregate and inset river-pebble rosettes. One scene unit = one metre."""
import bpy, math
from mathutils import Matrix, Vector
from streetlife import mat
from look import Graph
from sign_shapes import OUTLINES


def inscription(col, text, center, width, height, material, normal=(0,1,0),
                up=(0,0,1), depth=.008):
    """Make closed, extruded sign shapes. Transform site east/south to world east/north."""
    def world(v):
        return Vector((v[0],-v[1],v[2]))
    n=world(normal).normalized()
    right=world(up).cross(n).normalized()
    if right.length<.99:raise ValueError("Inscription up vector parallel to normal")
    vert=n.cross(right)
    name='实景题字 · '+text
    cr=bpy.data.curves.new(name,'CURVE')
    cr.dimensions='2D';cr.fill_mode='BOTH';cr.resolution_u=1;cr.extrude=depth*.5
    loops=[];x=0
    for ch in text:
        if ch.isspace():x+=244;continue
        curves=OUTLINES[ch]
        steps=237 if ch.isascii() else 440
        if text=='CHENGDA BUILDING':
            xs=[u for line in curves for u,v in line]
            steps=max(xs)-min(xs)+64
        if ch.isascii():
            off=steps*.5-(max(u for line in curves for u,v in line)+min(u for line in curves for u,v in line))*.5
        else:off=0.
        for p in curves:loops.append([(u+x+off,v) for u,v in p])
        x+=steps
    xx,yy=zip(*(p for path in loops for p in path))
    cx=(max(xx)+min(xx))*.5;cy=(max(yy)+min(yy))*.5
    dx=width/(max(xx)-min(xx));dy=height/(max(yy)-min(yy))
    for path in loops:
        poly=cr.splines.new('POLY');poly.points.add(len(path)-1);poly.use_cyclic_u=True
        poly.points.foreach_set('co',[a for u,v in path for a in ((u-cx)*dx,(v-cy)*dy,0.,1.)])
    tmp=bpy.data.objects.new(name,cr)
    mesh=bpy.data.meshes.new_from_object(tmp)
    bpy.data.objects.remove(tmp);bpy.data.curves.remove(cr)
    if len(mesh.polygons)==0:raise RuntimeError('Blank sign: '+text)
    ob=bpy.data.objects.new(name,mesh);col.objects.link(ob);mesh.materials.append(material)
    ob.matrix_world=Matrix.Translation(world(center)+Vector((-150,213,0))) @ Matrix((right,vert,n)).transposed().to_4x4()
    ob['inscription']=text;ob['arch_no_bevel']=True
    return ob


def terrazzo(name):
    m=mat(name,(.716,.72,.676),0,.39)
    nt=m.node_tree;q=Graph(nt);bs=nt.nodes.get('Principled BSDF')
    v=q.node('NewGeometry','公制空间',-1320,600).outputs['Position']
    grit=q.node('TexVoronoi','浅灰大理石屑',-1050,610)
    q.put(grit,'Vector',v);q.put(grit,'Scale',131.)
    fleck=q.remap(grit.outputs[0],.195,.245,1.,0.,-720)
    shade=q.noise(v,62.,3,.58,-1060,'磨光面')
    mix=q.mix(fleck,(.741,.744,.712,1),(.264,.298,.295,1),-482)
    col=q.mix(1.,mix,q.remap(shade,.18,.8,.75,1.01,-676),-233,'MULTIPLY')
    q.put(bs,'Base Color',col);q.put(bs,'Normal',q.bump(shade,.22,.00042,x=-215))
    m['sdz_finish']='terrazzo'
    return m


def pebble(name,center=(0,0),angle=0.):
    """Approx. 22–55 mm pebbles, double inlaid border and eight-petal repeats."""
    m=mat(name,(.45,.411,.32),0,.61)
    nt=m.node_tree;nt.nodes.clear();q=Graph(nt)
    geo=q.node('NewGeometry','按园路桩号定位',-3450,430)
    vv=q.node('VectorMath','铺地区域原点',-3230,430);vv.operation='SUBTRACT'
    q.put(vv,0,geo.outputs['Position']);q.put(vv,1,(center[0]-150.,213.-center[1],0.))
    rot=q.node('VectorRotate','拼花长轴',-2960,430);rot.rotation_type='Z_AXIS'
    q.put(rot,'Vector',vv.outputs[0]);q.put(rot,'Angle',angle)
    uv=q.stretch(rot.outputs[0],(1.,1.18,0.),-2720)
    stone=q.node('TexVoronoi','浅滩卵石 • 独立色相与片心',-2440,410)
    seam=q.node('TexVoronoi','灰浆嵌缝',-2440,-122);seam.feature='DISTANCE_TO_EDGE'
    for a in (stone,seam):
        a.voronoi_dimensions='2D';q.put(a,'Vector',uv);q.put(a,'Scale',23.4);q.put(a,'Randomness',.91)
    # Evaluate the inlay on the stone's centre, never paint across a pebble.
    sep=q.node('SeparateXYZ','各片中心',-2180,823);q.put(sep,0,stone.outputs['Position'])
    add=q.add;mul=q.mul;op=q.math
    def ab(v):return op('ABSOLUTE',v,0.)
    def band(t,k,w):return op('LESS_THAN',ab(add(t,-k)),w)
    xx=add(op('FLOORED_MODULO',add(sep.outputs[0],.54),1.08),-.54)
    yy=sep.outputs[1]
    rho=op('SQRT',add(mul(xx,xx),mul(yy,yy)),0.)
    theta=op('ARCTAN2',yy,xx)
    petals=op('COSINE',mul(theta,8.),0.)
    flower=band(add(rho,mul(petals,.067)),.193,.027)
    ring=op('MAXIMUM',band(rho,.351,.018),band(rho,.082,.018))
    line=op('MAXIMUM',band(ab(yy),.477,.027),band(ab(yy),.545,.015))
    wave=band(add(ab(yy),mul(op('SINE',mul(xx,11.6355),0),.037)),.672,.019)
    inlay=op('MAXIMUM',op('MAXIMUM',line,wave),op('MAXIMUM',flower,ring))
    shade=q.node('SeparateXYZ','杂色砾石',-1830,460);q.put(shade,0,stone.outputs['Color'])
    rock=q.mix(shade.outputs[0],(.215,.193,.166,1),(.721,.658,.509,1),-1220)
    coal=q.mix(shade.outputs[1],(.051,.047,.045,1),(.194,.159,.111,1),-1210)
    edge=q.remap(seam.outputs['Distance'],.033,.076,0,1,-1530)
    mix=q.mix(edge,(.302,.274,.232,1),q.mix(inlay,rock,coal,380),597)
    sand=q.noise(uv,267.,3,.62,-1330,'细砂与气孔')
    crown=q.remap(stone.outputs['Distance'],.045,.71,1.,.19,-1140)
    rel=mul(edge,add(.45,mul(.55,crown)),624)
    bs=q.node('BsdfPrincipled','卵石拼花',1640,421)
    q.put(bs,'Base Color',q.mix(1.,mix,q.remap(sand,.24,.75,.71,1.09),1100,'MULTIPLY'))
    q.put(bs,'Roughness',q.remap(edge,.02,.91,.812,.417))
    q.put(bs,'Normal',q.bump(rel,.52,.0046,q.bump(sand,.3,.00128,x=991),x=1346))
    dp=q.node('Displacement','卵石凸面 • 3.6 mm',1650,-297)
    q.put(dp,'Height',rel);q.put(dp,'Midlevel',.34);q.put(dp,'Scale',.0036)
    out=q.node('OutputMaterial','实体起伏及微法线',2010,408)
    q.put(out,'Surface',bs.outputs[0]);q.put(out,'Displacement',dp.outputs[0])
    m.displacement_method='BOTH'
    m['sdz_finish']='flower_pebble';m['sdz_period_m']=1.08
    return m
