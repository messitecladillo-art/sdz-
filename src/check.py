"""Reopen both files in a separate Blender process. Run blender -b -t 8 -P check.py -- OUTPUT."""
import sys,bpy,struct,json
from pathlib import Path
from mathutils import Vector
from math import isfinite
d=Path(sys.argv[sys.argv.index('--')+1]).resolve()
def check_scene(mode):
    sc=bpy.context.scene
    objects=[o for o in sc.objects if o.type=='MESH' and not o.name.startswith(('底景','09 街景远景'))]
    meshes={o.data for o in objects}
    names=' '.join(o.name for o in objects)
    for label in ('来秀楼','大成楼','校史陈列室','钟楼','体育馆','笔架山','砚池','锁翠桥','环青桥','南门','球场','文昌苑','国际部','田径场','食堂'):
        assert label in names,label
    assert len(objects)>700 and len(meshes)>50
    pts=[o.matrix_world@Vector(v) for o in objects for v in o.bound_box]
    assert all(isfinite(q) for p in pts for q in p)
    dims=[round(max(p[i] for p in pts)-min(p[i] for p in pts),3) for i in range(3)]
    assert 343<dims[0]<365 and 405<dims[1]<425 and 41<dims[2]<62,dims
    assert not any(img.source=='FILE' and img.filepath and not img.packed_file for img in bpy.data.images)
    triangles={m:sum(max(0,p.loop_total-2) for p in m.polygons) for m in meshes}
    data=dict(objects=len(objects),unique_meshes=len(meshes),materials=len(bpy.data.materials),bounds_m=dims,
              original_triangles=sum(triangles.values()),triangles_with_instances=sum(triangles[o.data] for o in objects),
              cameras=len([o for o in sc.objects if o.type=='CAMERA']))
    if mode=='blend':
        assert not bpy.data.libraries and data['cameras']>=10
        assert all(not f.users or f.filepath=='<builtin>' or f.packed_file for f in bpy.data.fonts)
    print(mode,data,flush=True)
    return data
bpy.ops.wm.open_mainfile(filepath=str(d/'Danyang.blend'),load_ui=False)
s=check_scene('blend')
with (d/'campus.glb').open('rb') as f:
    magic,v,total,n,fmt=struct.unpack('<4s4I',f.read(20))
    assert magic==b'glTF' and v==2 and total==(d/'campus.glb').stat().st_size and fmt==0x4E4F534A
    doc=json.loads(f.read(n))
    assert not any('uri' in u for u in doc.get('buffers',[])+doc.get('images',[]))
    assert all(p['attributes'].get('NORMAL') is not None for m in doc['meshes'] for p in m['primitives'])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(d/'campus.glb'))
g=check_scene('glb')
assert max(abs(a-b) for a,b in zip(s['bounds_m'],g['bounds_m']))<2.0
assert s['triangles_with_instances']>g['triangles_with_instances']>1000000
print('Inspection passed',flush=True)

