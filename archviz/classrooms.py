"""Perforated classroom envelopes and linked period classroom interiors. Blender 4.3+."""
from array import array
from collections import defaultdict
from math import ceil, cos, pi, sin
import json

import bmesh
import bpy
from mathutils import Vector

# Site survey x/y are east/south. Geometry below is in east/north Blender metres.
BLOCKS = (
    ('来秀楼',111.04,213.27,59.55,9.04,5,3.84),
    ('西端楼翼',59.4,217.4,37.6,19.3,5,3.76),
    ('大成楼',72.6,177.67,58.2,9.34,5,3.84),
    ('大成楼',48.9,196,9.3,23.8,5,3.84),
    ('临操场钟楼',124.45,155.1,29.2,30.2,4,4.05),
    ('内庭与北楼',123,95,32,10,5,3.7),
    ('内庭与北楼',123.1,121.5,32.4,11.65,5,3.7),
    ('过街廊与文体楼',155.6,232.4,9.35,38,5,3.74),
    ('过街廊与文体楼',177.6,253.9,47.7,12.1,5,3.74),
)
FACES = ((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))


class Batch:
    def __init__(self):
        self.v, self.f, self.slots, self.ids = [], [], {}, []

    def add(self, verts, faces, material):
        start = len(self.v)
        self.v.extend(verts)
        self.f.extend(tuple(start+i for i in face) for face in faces)
        self.ids.extend([self.slots.setdefault(material,len(self.slots))]*len(faces))

    def box(self, x,y,z, w,d,h, mat):
        if min(w,d,h) <= .0001:
            return
        uv = ((x-w/2,y-d/2),(x+w/2,y-d/2),(x+w/2,y+d/2),(x-w/2,y+d/2))
        self.add([(u,v,k) for k in (z,z+h) for u,v in uv],FACES,mat)

    def oriented(self,axis,u,n,z,du,dn,h,mat):
        if axis==0:
            self.box(n,u,z,dn,du,h,mat)
        else:
            self.box(u,n,z,du,dn,h,mat)

    def rod(self, p,q,r,mat,sides=8):
        a,b=Vector(p),Vector(q)
        vec=(b-a).normalized()
        axis=Vector((0,0,1)) if abs(vec.z)<.9 else Vector((0,1,0))
        ex=vec.cross(axis).normalized()*r
        ey=vec.cross(ex).normalized()*r
        loop=[ex*cos(i*2*pi/sides)+ey*sin(i*2*pi/sides) for i in range(sides)]
        verts=[tuple(p0+j) for p0 in (a,b) for j in loop]
        fs=[tuple(reversed(range(sides))),tuple(range(sides,2*sides))]
        fs.extend((i,(i+1)%sides,(i+1)%sides+sides,i+sides) for i in range(sides))
        self.add(verts,fs,mat)

    def mesh(self,name):
        me=bpy.data.meshes.new(name)
        me.from_pydata(self.v,[],self.f)
        for mat in self.slots:
            me.materials.append(mat)
        if self.ids:
            me.polygons.foreach_set('material_index',array('i',self.ids))
        me.update()
        return me


def material(name,hexval,rough=.65,metal=0):
    mat=bpy.data.materials.get('教室 · '+name)
    if mat:return mat
    mat=bpy.data.materials.new('教室 · '+name)
    rgb=[int(hexval[j:j+2],16)/255 for j in (0,2,4)]
    rgb=[v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
    color=(*rgb,1)
    mat.diffuse_color=color; mat.use_nodes=True
    bs=mat.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=color
    bs.inputs['Roughness'].default_value=rough
    bs.inputs['Metallic'].default_value=metal
    return mat


def object_for(col,mesh,name):
    ob=bpy.data.objects.new(name,mesh);col.objects.link(ob)
    ob['arch_no_bevel']=True
    return ob


def cuboids(ob):
    """The source exporter preserves independent, consecutive eight-vertex boxes."""
    me=ob.data
    cs=[tuple(v.co) for v in me.vertices]
    result=[]
    for face in me.polygons:
        ix=tuple(face.vertices)
        if len(ix)!=4:continue
        i=min(ix)
        if max(ix)!=i+3 or i+7>=len(cs):continue
        if face.index+1>=len(me.polygons):continue
        if set(me.polygons[face.index+1].vertices)!=set(range(i+4,i+8)):continue
        # Only the bottom of a source box passes these tests, never its top.
        vs=cs[i:i+8]
        if any(abs(v[2]-vs[0][2])>.0003 for v in vs[1:4]):continue
        if vs[4][2]-vs[0][2]<.012:continue
        if any(abs(vs[j][k]-vs[j+4][k])>.0003 for j in range(4) for k in (0,1)):continue
        if any(abs(v[2]-vs[4][2])>.0003 for v in vs[5:]):continue
        lo=tuple(min(v[k] for v in vs) for k in range(3))
        hi=tuple(max(v[k] for v in vs) for k in range(3))
        if not all(all(min(abs(v[k]-lo[k]),abs(v[k]-hi[k]))<.001 for k in (0,1)) for v in vs):continue
        result.append((i,lo,hi,me.materials[face.material_index]))
    return result


def get_block(block,ob,boxes):
    name,mx,my,w,d,count,storey=block
    center=(mx-150,213-my); dims=(w,d); h=count*storey
    remove=set();faces=defaultdict(list);walls=[]
    for i,lo,hi,mat in boxes:
        size=tuple(hi[k]-lo[k] for k in range(3))
        mid=tuple((hi[k]+lo[k])/2 for k in range(2))
        if all(abs(a-b)<.015 for a,b in zip(mid,center)) and abs(lo[2])<.01:
            is_core=all(abs(a-b)<.015 for a,b in zip(size,(w,d,h)))
            is_base=all(abs(a-b)<.015 for a,b in zip(size,(w+.12,d+.12,.54)))
            if is_core or is_base:
                remove.update(range(i,i+8))
                if is_core:walls.append(mat)
        if '@' not in mat.name:continue
        for axis in (0,1):
            u=1-axis
            if size[axis]>.18 or size[u]<.6:continue
            for sign in (-1,1):
                normal=center[axis]+sign*dims[axis]*.5
                if abs(mid[axis]-normal)>.15 or lo[u]<center[u]-dims[u]/2-.02 or hi[u]>center[u]+dims[u]/2+.02:continue
                if lo[2]<-.005 or hi[2]>h+.01:continue
                if size[2]<.60 and size[axis]<.07:
                    remove.update(range(i,i+8));continue
                if not 1.<size[2]<=storey*.85:continue
                faces[axis,sign].append((lo[u]+.018,hi[u]-.018,lo[2]+.012,hi[2]-.012))
                for k in range(i,i+8):
                    vert=ob.data.vertices[k]
                    vert.co[axis]=mid[axis]+(.003 if vert.co[axis]>mid[axis] else -.003)
    if len(walls)!=1 or len(remove)<16 or not faces:
        raise ValueError(f'Envelope mismatch {name} {center} walls={len(walls)} deletions={len(remove)}')
    return center,dims,h,faces,remove,walls[0]


def strips(batch,axis,umin,umax,n,depth,h,holes,wall,plinth):
    holes=[(max(umin,a),min(umax,b),low,high) for a,b,low,high in holes if b>umin and a<umax]
    zs=sorted(set([0.,.6,h]+[round(v,4) for box in holes for v in box[2:]]))
    for z0,z1 in zip(zs,zs[1:]):
        z=(z0+z1)/2;start=umin
        openings=sorted((a,b) for a,b,low,high in holes if low<z<high)
        for a,b in openings+[(umax,umax)]:
            if a>start:
                batch.oriented(axis,(start+a)/2,n,z0,a-start,depth,z1-z0,plinth if z<.6 else wall)
            start=max(start,b)


def outer(batch,center,dims,h,panes,wall,plinth):
    for axis in (0,1):
        u=1-axis
        for sign in (-1,1):
            holes=panes.get((axis,sign),[])
            n=center[axis]+sign*(dims[axis]/2-.095)
            umin=center[u]-dims[u]/2; umax=center[u]+dims[u]/2
            strips(batch,axis,umin,umax,n,.19,h,holes,wall,plinth)


def facade_joints(batch,index,boxes,ob,panes,remove):
    """Keep applied masonry and the arcade end posts out of the rooms."""
    for i,lo,hi,mat in boxes:
        if index==1 and abs(lo[0]+80.7)<.01 and abs(hi[2]-19.82)<.01:
            remove.update(range(i,i+8))
            strips(batch,1,lo[0],hi[0],(lo[1]+hi[1])/2,hi[1]-lo[1],hi[2],panes[1,-1],mat,mat)
        elif index==3 and abs(lo[0]+96.6)<.01 and abs(hi[2]-19.22)<.01 and abs(lo[1]-22.48)<.01:
            # The title bay is an enclosed hollow return sharing the classroom wall.
            # Keep its two end walls and the original separately modelled front and roof.
            remove.update(range(i,i+8))
            for y in (lo[1]+.082,hi[1]-.082):
                batch.box((lo[0]+hi[0])/2,y,0,hi[0]-lo[0],.164,hi[2],mat)
            batch.box(hi[0]-.082,(lo[1]+hi[1])/2,0,.164,hi[1]-lo[1],hi[2],mat)


def dress_window(b,axis,sign,n,op,seed,pal):
    lo,hi,z1,z2=op
    if z1%3.6<.40 and z2-z1>2.65:return
    wid=hi-lo; inn=n-sign*.26
    def xyz(u,v,z):return (v,u,z) if axis==0 else (u,v,z)
    b.oriented(axis,(lo+hi)/2,inn,z2+.065,wid+.18,.037,.041,pal['rail'])
    for end in (0,1):
        side=1 if not end else -1
        anchor=lo-.035 if end==0 else hi+.035
        coverage=(.095+((seed+end*7)%9)*.012)*wid
        fixed=[(1.0,z2+.08),(.78,z1+(z2-z1)*.38),(1.12,z1+.02)]
        verts=[]
        for amp,z in fixed:
            for k in range(11):
                t=k/10
                verts.append(xyz(anchor+side*t*coverage*amp,inn-sign*(.011+.042*cos(5*pi*t*2)),z+.018*sin(t*5*pi)))
        fs=[(11*r+k,11*r+k+1,11*(r+1)+k+1,11*(r+1)+k) for r in range(2) for k in range(10)]
        b.add(verts,fs,pal['linen' if seed%4 else 'greencloth'])


def desk_group(width,depth,pal):
    # Local +x points towards the blackboard. The first row leaves a teaching aisle.
    nx=max(1,min(6,int((width-2.15)/1.20)))
    ny=max(2,min(8,int((depth-1.35)/.83)))
    sx=min(1.30,(width-2.0)/nx)
    sy=min(.93,(depth-1.0)/ny)
    batch=Batch()
    for ix in range(nx):
        for iy in range(ny):
            x=(ix-(nx-1)*.5)*sx-.37
            y=(iy-(ny-1)*.5)*sy+(.095 if iy>=ny/2 else -.095)
            batch.box(x,y,.735,.46,.63,.036,pal['wood'])
            batch.box(x+.05,y,.56,.30,.52,.026,pal['shelf'])
            for v in (-.249,.249):
                for u in (-.158,.158):
                    batch.box(x+u,y+v,.016,.028,.028,.72,pal['steel'])
                batch.box(x,y+v,.534,.35,.024,.027,pal['steel'])
            bx=x-.46
            batch.box(bx,y,.412,.32,.37,.036,pal['seat'])
            batch.box(bx-.168,y,.596,.026,.355,.138,pal['seat'])
            for v in (-.143,.143):
                batch.box(bx+.112,y+v,.013,.023,.023,.40,pal['steel'])
                batch.box(bx-.151,y+v,.013,.023,.023,.66,pal['steel'])
    return batch.mesh(f'课桌组合 {nx} × {ny}'),nx*ny


def furniture(col,inner,center,dims,levels,storey,pal,light,cache,stats,panes):
    # Local long axis u is the direction pupils face; v is across their classroom.
    along=0 if dims[0]>=dims[1] else 1
    axis=1-along
    def xyz(u,v,z):return (u,v,z) if along==0 else (v,u,z)
    def box(u,v,z,l,w,h,mat):inner.oriented(axis,u,v,z,l,w,h,mat)
    U,V=center[along],center[axis]; length,width=dims[along],dims[axis]
    nc=max(1,round(length/8))
    low,high=U-length/2+.19,U+length/2-.19
    candidates=[]
    for s in (-1,1):
        row=sorted((a,b) for a,b,l,h in panes.get((axis,s),[]) if storey+.6<l<storey+1.25)
        candidates.extend((r[1]+n[0])/2 for r,n in zip(row,row[1:]) if n[0]-r[1]>.24)
    cuts=[low]
    for i in range(1,nc):
        a=low+(high-low)*i/nc
        best=min(candidates,key=lambda k:abs(a-k)) if candidates else a
        cuts.append(best if abs(best-a)<1.0 else a)
    cuts.append(high)
    va,vb=V-width/2+.19,V+width/2-.19
    if width>15:rows=[(va,V-.99),(V+.99,vb)]
    else:rows=[(va+1.44,vb)]
    for floor in range(levels):
        z=storey*floor+.048
        box(U,V,z-.042,length-.36,width-.36,.042,pal['floor'])
        box(U,V,z+storey-.29,high-low,width-.39,.047,pal['ceiling'])
        for l,r in zip(cuts,cuts[1:]):
            for j,(a,b) in enumerate(rows):
                mid=(l+r)/2; cross=(a+b)/2; span=r-l
                if r<high-.01:
                    box(r,cross,z,.14,b-a,storey-.25,pal['paint'])
                # A real door opening in the corridor wall or partition.
                v=b if len(rows)>1 and j==0 else a
                box((l+r-1.40)/2,v,z,span-1.40,.13,storey-.25,pal['paint'])
                box(r-.18,v,z,.36,.13,storey-.25,pal['paint'])
                box(r-.89,v,z+2.16,1.05,.13,storey-2.41,pal['paint'])
                for u in (r-1.375,r-.375):
                    box(u,v,z,.05,.16,2.16,pal['wood'])
                box(r-.875,v,z+2.12,1.05,.16,.055,pal['wood'])
                # Open inward. The top light is physically glazed and the leaf has solid stiles.
                inward=1 if v==a else -1
                hinge=r-.40
                for u0,u1,z0,z1,mat in ((0,.95,0,1.08,'wood'),(0,.95,1.86,2.09,'wood'),
                        (0,.16,1.08,1.86,'wood'),(.79,.95,1.08,1.86,'wood'),(.16,.79,1.08,1.86,'door_glass')):
                    thick=.004 if mat=='door_glass' else .033
                    verts=[xyz(hinge-k*.84-inward*dy*.543,v+inward*k*.543-dy*.84,z+zz)
                           for zz in (z0,z1) for k,dy in ((u0,-thick/2),(u1,-thick/2),(u1,thick/2),(u0,thick/2))]
                    inner.add(verts,FACES,pal[mat])
                # Interior board fixed against the partition, with anodised chalk tray.
                boardw=min(3.7,(b-a)*.60)
                # At the gable, face back towards the interior partition so the board
                # never covers a genuine exterior window in the short elevation.
                reverse=abs(r-high)<.01
                edge,side=(l,1) if reverse else (r,-1)
                box(edge+side*.065,cross,z+1.08,.132,boardw+.09,1.20,pal['rail'])
                box(edge+side*.139,cross,z+1.12,.017,boardw,1.12,pal['board'])
                box(edge+side*.18,cross,z+1.055,.115,boardw+.12,.035,pal['rail'])
                key=(round(span,2),round(b-a,2))
                if key not in cache:cache[key]=desk_group(span,b-a,pal)
                mesh,count=cache[key]
                obj=object_for(col,mesh,'教室 · 排列课桌椅')
                obj.location=xyz(mid,cross,z)
                obj.rotation_euler.z=along*pi/2+reverse*pi
                stats['classrooms']+=1;stats['desk_chair_sets']+=count
                for k in (-1,1):
                    lu=mid+k*span*.22
                    for jj in (-1,1):
                        lv=cross+jj*(b-a)*.22
                        box(lu,lv,z+storey-.42,1.32,.21,.085,pal['rail'])
                        for off in (-.064,.064):
                            inner.rod(xyz(lu-.594,lv+off,z+storey-.431),xyz(lu+.594,lv+off,z+storey-.431),.018,pal['tube'])
                            stats['fluorescent_tubes']+=1
                lightobj=object_for(col,light,'教室 · 室内漫射 4000K')
                lightobj.location=xyz(mid,cross,z+storey-.48)
                stats['area_lights']+=1


def services(batch,center,dims,h,panes,pal,blockindex,storey):
    axis=0 if dims[1]>dims[0] else 1
    if blockindex not in (0,1,2,3,4,6,7,8):return
    sign=1;u=1-axis;normal=center[axis]+sign*dims[axis]/2
    def pt(v,n,z):return (n,v,z) if axis==0 else (v,n,z)
    for uu in (center[u]-dims[u]*.5+.39,center[u]+dims[u]*.5-.39):
        batch.rod(pt(uu,normal+.20,.35),pt(uu,normal+.20,h-.05),.066,pal['pipe'],12)
        batch.rod(pt(uu,normal+.20,.36),pt(uu,normal+.36,.18),.066,pal['pipe'],12)
        for j in range(ceil(h/2.85)):
            batch.oriented(axis,uu,normal+.12,j*2.85+.67,.19,.22,.057,pal['rail'])
    for j,(a,b,z0,z1) in enumerate(sorted(panes.get((axis,sign),[]),key=lambda q:(q[2],q[0]))):
        if z0<storey or j%3!=1:continue
        uu=(a+b)/2-.36;zz=z0-.74
        batch.oriented(axis,uu,normal+.263,zz,.86,.43,.52,pal['ac'])
        for v in (-.29,.29):
            batch.oriented(axis,uu+v,normal+.22,zz-.044,.043,.46,.046,pal['steel'])
        for k in range(7):
            batch.oriented(axis,uu,normal+.482,zz+.09+k*.054,.67,.015,.018,pal['rail'])


def apply(scene):
    """Modify the loaded original campus in place. Repeated calls return the first report."""
    key='archviz_classrooms_v1'
    if key in scene:return json.loads(scene[key])
    col=bpy.data.collections.new('教学楼 · 开窗与教室');scene.collection.children.link(col)
    pal={k:material(*args) for k,args in {
        'paint':('内墙粉刷','e4e1cf'), 'plinth':('六十公分水泥勒脚','a4a9a4'),
        'floor':('水磨石地面','b8b5a6'), 'ceiling':('白灰顶棚','ede8d9'),
        'wood':('桦木覆面桌板','b28b60',.50), 'shelf':('桌斗','8d7964',.62),
        'seat':('压木椅面','946e48',.63),'steel':('灰绿烤漆钢脚','53635e',.44,.42),
        'rail':('哑光铝饰条','a4aaa4',.41,.54),'board':('黑板绿','2d4941',.88),
        'linen':('米灰斜纹窗帘','d1cdb3',.88),'greencloth':('浅灰绿窗帘','b7bdab',.91),
        'tube':('三基色荧光管 4500K','f2ead8',.34),'ac':('空调钢板','d4d4c8',.54,.20),
        'pipe':('浅灰落水管','b9bcb1',.69),}.items()}
    pal['door_glass']=next(m for m in bpy.data.materials if '@' in m.name and '486674' in m.name)
    pal['door_glass']['is_school_glass']=True
    tube=pal['tube']; nt=tube.node_tree; bs=nt.nodes.get('Principled BSDF')
    bb=nt.nodes.new('ShaderNodeBlackbody'); bb.inputs[0].default_value=4500
    nt.links.new(bb.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=5
    tube['color_temperature_K']=4500
    light=bpy.data.lights.new('教室 · 室内反射光 4000K','AREA')
    light.shape='RECTANGLE';light.size=4.5;light.size_y=3.0
    light.energy=140;light['color_temperature_K']=4000
    light.use_nodes=True
    lnt=light.node_tree;em=next(n for n in lnt.nodes if n.type=='EMISSION')
    emitter=lnt.nodes.new('ShaderNodeBlackbody');emitter.inputs[0].default_value=4000
    lnt.links.new(emitter.outputs[0],em.inputs['Color'])
    stats=dict(blocks=0,openings=0,classrooms=0,desk_chair_sets=0,fluorescent_tubes=0,area_lights=0)
    owners={};deletions=defaultdict(set);cache={}
    for index,block in enumerate(BLOCKS):
        name=block[0]
        if name not in owners:
            ob=next(o for o in scene.objects if o.type=='MESH' and o.name.startswith('01 教学区') and name in o.name)
            owners[name]=ob,cuboids(ob)
            for mat in ob.data.materials:
                if mat and '@' in mat.name and '水' not in mat.name:mat['is_school_glass']=True
        ob,boxes=owners[name]
        center,dims,h,panes,remove,wall=get_block(block,ob,boxes)
        masonry=Batch();detail=Batch()
        outer(masonry,center,dims,h,panes,wall,pal['plinth'])
        facade_joints(masonry,index,boxes,ob,panes,remove)
        deletions[ob].update(remove)
        obwall=object_for(col,masonry.mesh('洞口、窗侧与内外墙面'),'教室 · 真洞口 '+name)
        obwall['classroom_block']=index
        for (axis,sign),ops in panes.items():
            n=center[axis]+sign*dims[axis]/2
            for i,op in enumerate(ops):
                dress_window(detail,axis,sign,n,op,i+index,pal)
        furniture(col,detail,center,dims,block[-2],block[-1],pal,light,cache,stats,panes)
        services(detail,center,dims,h,panes,pal,index,block[-1])
        object_for(col,detail.mesh('教学楼室内构件'),'教室 · 窗帘与教室构造 '+name)
        stats['blocks']+=1;stats['openings']+=sum(map(len,panes.values()))
    for ob,ids in deletions.items():
        bm=bmesh.new();bm.from_mesh(ob.data);bm.verts.ensure_lookup_table()
        bmesh.ops.delete(bm,geom=[bm.verts[i] for i in ids],context='VERTS')
        bm.to_mesh(ob.data);bm.free();ob.data.update()
    scene[key]=json.dumps(stats);return stats
