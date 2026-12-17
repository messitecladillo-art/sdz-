"""Archviz foliage for the Danyang school .blend. Blender 4.3+, no add-ons.

apply(scene) replaces each shared crown once. Its Geometry Nodes modifier places
individual leaf meshes, then realizes one crown for all collection instances of
that tree. The original model supplies the root positions, wood and crown envelope.
"""
from bisect import bisect_left
from math import atan2, cos, hypot, pi, sin, sqrt
from random import Random

import bpy
from mathutils import Euler, Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree


TAU = 2*pi
# kind, number of terminal sprays. cam2 supplies the plane-tree treatment.
TREES = {'~cam0':('香樟',1080), '~cam1':('香樟',1110), '~cam2':('法桐',890),
         '~gold':('银杏',990), '~willow':('垂柳',1320), '~cedar':('雪松',1470),
         '~hedge':('绿篱',175)}
COLORS = {'香樟':('233d21','809450'), '法桐':('354421','a1a255'),
          '银杏':('83903c','e0b63a'), '垂柳':('435e2c','a1ac5e'),
          '雪松':('1c3730','64816e'), '绿篱':('243a22','668044'),
          '落叶':('976528','dfad42')}
PREFIX='园林写实 · '


def rgb(code):
    def linear(k):
        v=int(code[k:k+2],16)/255
        return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
    return tuple(linear(i) for i in (0,2,4))+(1.,)


def wood_material(kind):
    name=PREFIX+kind+'树皮'
    if bpy.data.materials.get(name):return bpy.data.materials[name]
    colors={'香樟':('564d3e','78705a','918875'),'法桐':('6d6c56','8b8770','c4b797'),
            '银杏':('504936','73634d','968671'),'垂柳':('474335','665b46','8e8167'),
            '雪松':('534c41','6e6555','8e846f'),'绿篱':('493f31','675842','81705a')}[kind]
    mat=bpy.data.materials.new(name);mat.use_nodes=True;mat.diffuse_color=rgb(colors[1])
    nt=mat.node_tree;nodes=nt.nodes;link=nt.links.new;bs=nodes.get('Principled BSDF')
    bs.inputs['Roughness'].default_value=.87
    coords=nodes.new('ShaderNodeTexCoord')
    scale=nodes.new('ShaderNodeVectorMath');scale.operation='MULTIPLY'
    scale.inputs[1].default_value=(5,5,3.5) if kind=='法桐' else (23,23,3.2)
    link(coords.outputs['Object'],scale.inputs[0])
    noise=nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=1.
    noise.inputs['Detail'].default_value=3.;noise.inputs['Distortion'].default_value=.27
    link(scale.outputs[0],noise.inputs['Vector'])
    ramp=nodes.new('ShaderNodeValToRGB');cr=ramp.color_ramp
    cr.elements[0].position=.27;cr.elements[0].color=rgb(colors[0])
    cr.elements[1].position=.72;cr.elements[1].color=rgb(colors[2])
    cr.elements.new(.50).color=rgb(colors[1])
    if kind=='法桐':
        cr.interpolation='CONSTANT'
        cr.elements.new(.57).color=rgb('a49c7f')
    link(noise.outputs['Fac'],ramp.inputs[0]);link(ramp.outputs[0],bs.inputs['Base Color'])
    bump=nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.17
    bump.inputs['Distance'].default_value=.014 if kind=='法桐' else .021
    link(noise.outputs['Fac'],bump.inputs['Height']);link(bump.outputs['Normal'],bs.inputs['Normal'])
    return mat


def leaf_material(kind):
    name=PREFIX+kind+'叶'
    if bpy.data.materials.get(name):return bpy.data.materials[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=rgb(COLORS[kind][1])
    nt=m.node_tree;nodes=nt.nodes;link=nt.links.new
    shader=nodes.get('Principled BSDF')
    shader.inputs['Roughness'].default_value=.46 if kind in ('香樟','绿篱') else .61
    shader.inputs['Specular IOR Level'].default_value=.28
    def mathnode(op,a,b):
        n=nodes.new('ShaderNodeMath');n.operation=op
        for index,v in enumerate((a,b)):
            if isinstance(v,(float,int)):n.inputs[index].default_value=v
            else:link(v,n.inputs[index])
        return n.outputs[0]
    uv=nodes.new('ShaderNodeTexCoord')
    split=nodes.new('ShaderNodeSeparateXYZ');link(uv.outputs['UV'],split.inputs[0])
    x,y=split.outputs['X'],split.outputs['Y']
    edge=mathnode('ABSOLUTE',mathnode('SUBTRACT',y,.5),0)
    mid=mathnode('MAXIMUM',0,mathnode('SUBTRACT',1,mathnode('MULTIPLY',edge,49)))
    bands=mathnode('FRACT',mathnode('MULTIPLY',
        mathnode('SUBTRACT',x,mathnode('MULTIPLY',edge,.36)),8),0)
    veins=mathnode('MAXIMUM',0,mathnode('SUBTRACT',1,mathnode('MULTIPLY',bands,10)))
    no=nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=9
    no.inputs['Detail'].default_value=2.4;link(uv.outputs['UV'],no.inputs['Vector'])
    attr=nodes.new('ShaderNodeAttribute');attr.attribute_name='botany_tint'
    info=nodes.new('ShaderNodeObjectInfo')
    fac=mathnode('ADD',mathnode('MULTIPLY',attr.outputs['Fac'],.72),
                 mathnode('MULTIPLY',info.outputs['Random'],.12))
    fac=mathnode('ADD',fac,mathnode('MULTIPLY',no.outputs['Fac'],.22))
    fac=mathnode('ADD',fac,mathnode('ADD',mathnode('MULTIPLY',mid,.22),mathnode('MULTIPLY',veins,.08)))
    ramp=nodes.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].color=rgb(COLORS[kind][0])
    ramp.color_ramp.elements[1].color=rgb(COLORS[kind][1]);link(fac,ramp.inputs[0]);col=ramp.outputs[0]
    link(col,shader.inputs['Base Color'])
    bump=nodes.new('ShaderNodeBump');bump.inputs['Distance'].default_value=.00032
    bump.inputs['Strength'].default_value=.14
    link(mathnode('ADD',mid,mathnode('MULTIPLY',veins,.25)),bump.inputs['Height'])
    link(bump.outputs['Normal'],shader.inputs['Normal'])
    trans=nodes.new('ShaderNodeBsdfTranslucent');link(col,trans.inputs['Color'])
    mix=nodes.new('ShaderNodeMixShader');mix.inputs[0].default_value=.30
    link(shader.outputs[0],mix.inputs[1]);link(trans.outputs[0],mix.inputs[2])
    link(mix.outputs[0],nodes.get('Material Output').inputs['Surface'])
    return m


def make_mesh(name,verts,faces):
    me=bpy.data.meshes.new(PREFIX+name);me.from_pydata(verts,[],faces);me.update()
    return me


def leaf_object(kind,variant=0):
    """Actual boundaries, including the ginkgo notch and plane-tree lobes."""
    name=PREFIX+kind+'单叶'+str(variant)
    if bpy.data.objects.get(name):return bpy.data.objects[name]
    form='银杏' if kind=='落叶' and variant==0 else '法桐' if kind=='落叶' else kind
    dims={'香樟':(.146,.056),'法桐':(.182,.168),'银杏':(.101,.109),
          '垂柳':(.151,.027),'绿篱':(.068,.035),'雪松':(.142,.085)}
    length,width=dims[form];verts=[];faces=[]
    if form=='雪松':
        # A needle-bearing shoot: slender separate needles meet the real central axis.
        verts=[(0,-.0015,0),(length,-.0006,.006),(length,.0006,.006),(0,.0015,0)]
        faces=[(0,1,2,3)]
        for i in range(12):
            x=length*(.045+.87*i/12)
            for side in (-1,1):
                h=width*(.25+.28*sin((i+1)*pi/14));k=len(verts)
                verts.extend([(x-.0015,0,.004),(x+.026,side*h,.013+.005*sin(i)),
                              (x+.0025,0,.005)])
                faces.append((k,k+1,k+2))
    elif form in ('法桐','银杏'):
        if form=='法桐':
            outline=[(.12,0),(.08,-.13),(.18,-.16),(.14,-.29),(.28,-.27),
                     (.37,-.45),(.47,-.39),(.56,-.50),(.58,-.33),(.52,-.19),
                     (.65,-.24),(.79,-.36),(.80,-.20),(.74,-.10),(.88,-.09),(1,0)]
        else:
            outline=[(.20,0),(.36,-.10),(.62,-.38),(.74,-.50),
                     (.88,-.44),(.93,-.35),(.95,-.29),(.95,-.25),(.99,-.17),
                     (1,-.13),(.98,-.07),(.99,-.045),(.80,0)]
        rim=outline+[(x,-y*.98) for x,y in reversed(outline[1:-1])]
        verts=[(.34*length,0,.009)]+[(x*length,y*width,.012*sin(pi*x)-.012*abs(y)+.0025*sin(y*21+x*7)) for x,y in rim]
        faces=[(0,k+1,1+(k+1)%len(rim)) for k in range(len(rim))]
        k=len(verts);verts.extend([(0,-.0014,0),(.34*length,-.001,.008),(.34*length,.001,.008),(0,.0014,0)])
        faces.append((k,k+1,k+2,k+3))
    else:
        outline={'香樟':[.01,.17,.37,.49,.48,.35,.16,.01],
                 '垂柳':[.02,.18,.38,.48,.49,.42,.27,.10,.008],
                 '绿篱':[.014,.26,.44,.50,.45,.35,.15,.012]}[form]
        for j,w in enumerate(outline):
            u=j/(len(outline)-1);x=length*u;z=length*(.13*sin(pi*u)-.075*u*u)
            sway=.035*width*sin(4*u)
            verts.extend([(x,sway-width*w,z-width*.10*sin(pi*u)),(x,sway,z),
                          (x,sway+width*w*(1+.045*sin(u*5)),z-width*.13*sin(pi*u))])
        for k in range(0,len(verts)-3,3):
            faces.extend([(k,k+3,k+4,k+1),(k+1,k+4,k+5,k+2)])
    me=make_mesh(kind+'叶形',verts,faces);me.materials.append(leaf_material(kind))
    uv=me.uv_layers.new(name='叶脉')
    for loop in me.loops:
        x,y,_=verts[loop.vertex_index];uv.data[loop.index].uv=(x/length,.5+y/width)
    for f in me.polygons:f.use_smooth=True
    # A node references the prototype datablock. It need not be linked visibly in the scene.
    return bpy.data.objects.new(name,me)


def point_emitter(name,positions,rotations,scales,tints,leaf,collection):
    me=make_mesh(name+'着生点',positions,[])
    for label,typ,values,key in [('叶向','FLOAT_VECTOR',rotations,'vector'),
                                 ('叶幅','FLOAT',scales,'value'),('botany_tint','FLOAT',tints,'value')]:
        a=me.attributes.new(label,typ,'POINT')
        flat=[c for vec in values for c in vec] if key=='vector' else values
        a.data.foreach_set(key,flat)
    obj=bpy.data.objects.new(PREFIX+name,me);collection.objects.link(obj)
    group_name=PREFIX+'叶片散布 '+leaf.name
    nt=bpy.data.node_groups.get(group_name)
    if not nt:
        nt=bpy.data.node_groups.new(group_name,'GeometryNodeTree')
        for io in ('INPUT','OUTPUT'):nt.interface.new_socket(name='Geometry',in_out=io,socket_type='NodeSocketGeometry')
        nodes=nt.nodes;link=nt.links.new;inp=nodes.new('NodeGroupInput');out=nodes.new('NodeGroupOutput')
        points=nodes.new('GeometryNodeInstanceOnPoints');link(inp.outputs['Geometry'],points.inputs['Points'])
        info=nodes.new('GeometryNodeObjectInfo');info.inputs['Object'].default_value=leaf
        link(info.outputs['Geometry'],points.inputs['Instance'])
        for label,dtype,sock in [('叶向','FLOAT_VECTOR','Rotation'),('叶幅','FLOAT','Scale')]:
            attr=nodes.new('GeometryNodeInputNamedAttribute');attr.data_type=dtype;attr.inputs['Name'].default_value=label
            link(attr.outputs['Attribute'],points.inputs[sock])
        # Only the one shared tree prototype is realized, never each placed tree.
        real=nodes.new('GeometryNodeRealizeInstances');link(points.outputs['Instances'],real.inputs['Geometry'])
        link(real.outputs['Geometry'],out.inputs['Geometry'])
    obj.modifiers.new('着叶 · 几何节点','NODES').node_group=nt
    return obj


def envelope(me,leaf_slots):
    me.calc_loop_triangles();tris=[];cumulative=[];total=0.
    coords=[v.co.copy() for v in me.vertices]
    for t in me.loop_triangles:
        if t.material_index not in leaf_slots or t.area<1e-9:continue
        a,b,c=(coords[i] for i in t.vertices);total+=t.area
        cumulative.append(total);tris.append((a,b-a,c-a))
    return tris,cumulative


def scaffold(original,leaf_slots,collection=None,wood_kind=None):
    me=original.data;ids={};verts=[];faces=[];slots=[];smooth=[]
    for f in me.polygons:
        if f.material_index in leaf_slots:continue
        face=[]
        for i in f.vertices:
            if i not in ids:ids[i]=len(verts);verts.append(tuple(me.vertices[i].co))
            face.append(ids[i])
        faces.append(face);slots.append(f.material_index);smooth.append(True if wood_kind else f.use_smooth)
    if not faces:return
    wood=make_mesh(original.name+' 原枝干与基座',verts,faces)
    for j,mat in enumerate(me.materials):
        wood.materials.append(wood_material(wood_kind) if wood_kind and j not in leaf_slots else mat)
    wood.polygons.foreach_set('material_index',slots);wood.polygons.foreach_set('use_smooth',smooth)
    if collection:
        ob=bpy.data.objects.new(wood.name,wood);collection.objects.link(ob)
    return wood


def sprigs(name,source,leaf_slots,kind,count,collection,seed,mixed=False):
    rng=Random(seed);tri,area=envelope(source.data,leaf_slots)
    if not tri:return 0
    positions=[];rot=[];scale=[];tint=[];woodv=[];woodf=[]
    # Find the original woody twigs underneath the former leaf clusters. Tie
    # new shoots to these instead of leaving detached sprays in the outer crown.
    wood_ids=set()
    for face in source.data.polygons:
        mat=source.data.materials[face.material_index]
        if face.material_index not in leaf_slots and (not mixed or mat.name.lower()=='#6c6051'):
            wood_ids.update(face.vertices)
    support=KDTree(len(wood_ids)) if wood_ids else None
    if support:
        for i in wood_ids:support.insert(source.data.vertices[i].co,i)
        support.balance()
    hedge_forks=set()
    def twig(a,b,r):
        side=Vector((-(b.y-a.y),b.x-a.x,0))
        if side.length<.00001:side=Vector((1,0,0))
        side.normalize();up=(b-a).cross(side).normalized();i=len(woodv)
        for center,rr in ((a,r),(b,r*.39)):
            for k in range(3):
                ang=k*TAU/3;woodv.append(center+rr*(side*cos(ang)+up*sin(ang)))
        woodf.extend([(i+k,i+(k+1)%3,i+3+(k+1)%3,i+3+k) for k in range(3)])
    for j in range(count):
        a,b,c=tri[bisect_left(area,rng.random()*area[-1])]
        bu=sqrt(rng.random());t=rng.random();p=a+bu*(1-t)*b+bu*t*c
        azi=(rng.random()*TAU if mixed else atan2(p.y,p.x))+rng.uniform(-1.16,1.16)
        tone=rng.uniform(.16,.81)
        if name=='hedge':
            sector=round(atan2(p.y,p.x)*8/TAU)%8; tier=int(p.z>.58)
            yaw=sector*TAU/8;anchor=Vector((cos(yaw)*.16,sin(yaw)*.16,.27+.16*tier))
            if (sector,tier) not in hedge_forks:
                twig(Vector((0,0,.11)),anchor,.007);hedge_forks.add((sector,tier))
            twig(anchor,p,.0038)
        elif support:
            anchor,_,distance=support.find(p)
            if .025<distance<1.50:
                elbow=p.lerp(anchor,.5)+Vector((.02*cos(azi),.02*sin(azi),-.04))
                twig(anchor,elbow,min(.014,.004+distance*.01));twig(elbow,p,.0048)
        nstems=3 if kind in ('香樟','法桐','银杏') else 2
        for stem in range(nstems):
            ang=azi+stem*2.1+rng.uniform(-.30,.30)
            reach=rng.uniform(.25,.52) if kind not in ('绿篱','雪松') else rng.uniform(.065,.15)
            rise=(rng.uniform(-.62,-.29) if kind=='垂柳' else
                  rng.uniform(-.10,.22) if kind!='绿篱' else rng.uniform(-.03,.105))
            if kind=='垂柳':reach*=.55
            delta=Vector((cos(ang)*reach,sin(ang)*reach,rise))
            start=p-delta*.32;center=start+delta*.5+Vector((.019,-.016,.035 if kind!='绿篱' else .009))
            end=start+delta;twig(p,start,.0025 if kind=='绿篱' else .0045)
            twig(start,center,.003 if kind=='绿篱' else .0055)
            twig(center,end,.0022 if kind=='绿篱' else .0035)
            blades=9 if kind in ('香樟','法桐','银杏','垂柳') else 6
            for k in range(blades):
                u=(k+rng.uniform(.20,.78))/blades
                at=start.lerp(center,u*2) if u<.5 else center.lerp(end,u*2-1)
                yaw=ang+(1 if k%2 else -1)*rng.uniform(.55,1.65)
                pitch=rng.uniform(.44,1.38) if kind=='垂柳' else rng.uniform(-.71,.73)
                positions.append(tuple(at));rot.append((rng.uniform(-.77,.77),pitch,yaw))
                scale.append(rng.uniform(.68,1.28)*(1.14-.23*u))
                tint.append(max(.04,min(.98,tone+rng.uniform(-.23,.24))))
    twigmesh=make_mesh(name+'末梢',woodv,woodf)
    twigmesh.materials.append(wood_material(kind));collection.objects.link(bpy.data.objects.new(twigmesh.name,twigmesh))
    point_emitter(name,positions,rot,scale,tint,leaf_object(kind),collection)
    return len(positions)


def replace_placements(originals,prototype):
    for old in originals:
        cols=list(old.users_collection);mat=old.matrix_world.copy();name=old.name
        new=bpy.data.objects.new(name+' · 树位',None);new.empty_display_size=.12
        new.instance_type='COLLECTION';new.instance_collection=prototype
        for col in cols:col.objects.link(new)
        new.parent=old.parent;new.matrix_world=mat;new.hide_render=old.hide_render
        bpy.data.objects.remove(old,do_unlink=True);new.name=name


def fallen_leaves(scene,collection):
    # Use the actual treads and paving mesh. Ray hits carry height and normal,
    # so the sheets stay on the hillside steps and slope of the garden footpaths.
    deps=bpy.context.evaluated_depsgraph_get()
    ground=[o for o in scene.objects if o.type=='MESH' and
            any(s in o.name for s in ('林下山径','南北主路与校前广场','环池步道与花架','场地与街廓'))]
    trees=[BVHTree.FromObject(o,deps) for o in ground]
    if not trees:return 0
    routes=[([(123.5,376.5),(127.2,352),(143.6,240)],4.49,360),
            ([(143.6,179),(143.6,50)],4.05,260),
            ([(35,232),(64,231.8),(84,234),(116,233)],1.45,210),
            ([(80,251),(80,256),(79,265),(79,273)],.87,145),
            ([(97,251.1),(94,259),(89.1,266),(81,275.5)],.86,145),
            ([(33,267),(40,270),(46,276),(52,275.5)],.86,125),
            ([(91,295),(84,289),(76,280),(68,276.6)],.86,125)]
    rng=Random(42417);sets=[[[],[],[],[]],[[],[],[],[]]]
    for route,offset,count in routes:
        seg=[];weights=[];total=0.
        for a,b in zip(route,route[1:]):
            dx=b[0]-a[0];dy=b[1]-a[1];length=hypot(dx,dy)
            total+=length;weights.append(total);seg.append((a,dx,dy,length))
        for j in range(count//4):
            a,dx,dy,length=seg[bisect_left(weights,rng.random()*total)]
            u=rng.random();side=rng.choice((-1,1));gap=side*offset
            for k in range(rng.randint(2,6)):
                v=u+rng.gauss(0,.49)/length;band=gap+rng.gauss(0,.19)
                x=a[0]+v*dx-dy/length*band-150;y=213-(a[1]+v*dy+dx/length*band)
                hits=[h for tree in trees for h in [tree.ray_cast((x,y,15),(0,0,-1),16)]
                      if h[0] is not None and h[1].z>.65 and h[0].z<9]
                if not hits:continue
                h=max(hits,key=lambda hit:hit[0].z);normal=h[1]
                quat=normal.to_track_quat('Z','Y')@Euler((0,0,rng.random()*TAU)).to_quaternion()
                group=sets[0 if rng.random()<.64 else 1]
                group[0].append((x,y,h[0].z+.009+rng.random()*.004))
                group[1].append(tuple(quat.to_euler()));group[2].append(rng.uniform(.65,1.07));group[3].append(rng.uniform(.1,.99))
    for i,group in enumerate(sets):
        if group[0]:point_emitter('路缘与山径落叶'+str(i),*group,leaf_object('落叶',i),collection)
    return sum(len(g[0]) for g in sets)


def apply(scene):
    if scene.get('sdz_botany_43'):return dict(scene['sdz_botany_43'])
    placements={key:[] for key in TREES};report={}
    for obj in scene.objects:
        if obj.type=='MESH' and obj.data.name in placements:
            placements[obj.data.name].append(obj)
    for index,(name,(kind,count)) in enumerate(TREES.items()):
        group=placements[name]
        if not group:continue
        src=group[0]
        bark='#6d6450' if name=='~hedge' else src.data.materials[0].name.lower()
        leaves={j for j,m in enumerate(src.data.materials) if m.name.lower()!=bark}
        proto=bpy.data.collections.new(PREFIX+name[1:]+' · '+kind)
        scaffold(src,leaves,proto,wood_kind=kind)
        n=sprigs(name[1:],src,leaves,kind,count,proto,1280+index)
        replace_placements(group,proto);report[name]=[len(group),n]
    # Stone planters share meshes with trimmed foliage; preserve all their stone,
    # soil and woody limbs. The shoreline plants are a separate mixed mesh too.
    for index,(match,count) in enumerate((('路边石砌花池和修剪绿篱',1250),('岸坡低灌',1470))):
        obj=next((o for o in scene.objects if o.type=='MESH' and match in o.name),None)
        if obj is None:continue
        slots=set()
        for j,m in enumerate(obj.data.materials):
            code=m.name.lstrip('#')
            if len(code)==6 and all(c in '0123456789abcdefABCDEF' for c in code):
                r,g,b=[int(code[i:i+2],16) for i in (0,2,4)]
                if g>r+3 and g>b+9:slots.add(j)
        if not slots:continue
        proto=bpy.data.collections.new(PREFIX+match);fixed=scaffold(obj,slots)
        n=sprigs(match,obj,slots,'绿篱',count,proto,3942+index,mixed=True)
        # The stone/material pass can still find the original, named planter mesh.
        if fixed is not None:obj.data=fixed
        foliage=bpy.data.objects.new(PREFIX+match+'枝叶',None);foliage.empty_display_size=.1
        foliage.instance_type='COLLECTION';foliage.instance_collection=proto
        for col in obj.users_collection:col.objects.link(foliage)
        foliage.matrix_world=obj.matrix_world.copy();report[match]=[1,n]
    for obj in scene.objects:
        if obj.type=='MESH' and '操场树带与庭园' in obj.name:
            # Each old hedge row had an opaque green rectangular filling behind
            # the separate clipped shrubs. Its dedicated paint occurs only here.
            slots={i for i,m in enumerate(obj.data.materials) if m.name.lower()=='#516f36'}
            if slots:
                geometry=scaffold(obj,slots)
                if geometry is not None:obj.data=geometry
    fallen=bpy.data.collections.new(PREFIX+'金秋落叶');scene.collection.children.link(fallen)
    report['落叶']=fallen_leaves(scene,fallen);scene['sdz_botany_43']=report
    return report
