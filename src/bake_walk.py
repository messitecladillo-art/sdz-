"""Derive high detail tree LODs and a ground contact layer from the authored .blend.
blender -b --factory-startup --python-exit-code 1 -P src/bake_walk.py -- Danyang.blend src/viewer/assets
"""
import sys,bpy,os
from pathlib import Path
from array import array
args=sys.argv[sys.argv.index('--')+1:]
blend=Path(args[0]).resolve();dest=Path(args[1]).resolve()
dest.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=str(blend),load_ui=False)
sc=bpy.context.scene
def forest():
    import struct
    with (dest/'canopy.bin').open('wb') as sink:
        sink.write(b'SDZ1')
        for key in ['cam0','cam1','cam2','cedar','gold','willow']:
            me=bpy.data.meshes['~'+key];me.calc_loop_triangles()
            assert len(me.vertices)<65536
            sink.write(struct.pack('<8sII',key.encode(),len(me.vertices),len(me.loop_triangles)))
            for v in me.vertices:
                x,y,z=v.co
                sink.write(struct.pack('<3h',round(2048*x),round(2048*z),round(-2048*y)))
            colors=[tuple(round(255*c) for c in mat.diffuse_color[:3]) for mat in me.materials]
            for face in me.loop_triangles:
                sink.write(struct.pack('<3H3B',*face.vertices,*colors[face.material_index]))
    print('LOD', (dest/'canopy.bin').stat().st_size,flush=True)
    plan=blend.parent/'images/plan.jpg'
    if plan.exists():
        image=bpy.data.images.load(str(plan))
        image.scale(864,1080)
        image.filepath_raw=str(dest/'map.jpg');image.file_format='JPEG';image.save()
        bpy.data.images.remove(image)
def ambient():
    sc.render.engine='CYCLES';sc.use_nodes=False
    for obj in sc.objects:
        if obj.type=='MESH':
            obj.visible_camera=False
            if '底景' in obj.name or '09 街景' in obj.name:obj.hide_render=True
        if obj.type=='LIGHT':obj.hide_render=True
    pref=bpy.context.preferences.addons['cycles'].preferences
    for kind in ['OPTIX','CUDA','HIP','METAL']:
        try:pref.compute_device_type=kind;pref.refresh_devices()
        except Exception:continue
        if any(d.type==kind for d in pref.devices):
            for d in pref.devices:d.use=d.type==kind
            sc.cycles.device='GPU'
            if kind=='OPTIX':sc.cycles.denoiser='OPTIX'
            break
    # Fixed footprint and camera axes allow the atlas to be reused by every ground mesh.
    width=360;height=432
    me=bpy.data.meshes.new('Receiver')
    me.from_pydata([(-180,-221,.216),(180,-221,.216),(180,211,.216),(-180,211,.216)],[],[(0,1,2,3)])
    receiver=bpy.data.objects.new('Occlusion',me);sc.collection.objects.link(receiver)
    mat=bpy.data.materials.new('Contact');me.materials.append(mat);mat.use_nodes=True
    nn=mat.node_tree.nodes;nn.clear();l=mat.node_tree.links
    oc=nn.new('ShaderNodeAmbientOcclusion');oc.inputs['Distance'].default_value=8.75;oc.samples=3
    soft=nn.new('ShaderNodeAmbientOcclusion');soft.inputs['Distance'].default_value=1.74;soft.samples=3
    mx=nn.new('ShaderNodeMixRGB');mx.inputs[0].default_value=.37
    l.new(oc.outputs['AO'],mx.inputs[1]);l.new(soft.outputs['AO'],mx.inputs[2])
    em=nn.new('ShaderNodeEmission');l.new(mx.outputs[0],em.inputs[0])
    op=nn.new('ShaderNodeOutputMaterial');l.new(em.outputs[0],op.inputs[0])
    cam=bpy.data.cameras.new('Orthographic');obs=bpy.data.objects.new('Overhead',cam);sc.collection.objects.link(obs)
    cam.type='ORTHO';cam.sensor_fit='HORIZONTAL';cam.ortho_scale=width
    obs.location=(0,-5,96);sc.camera=obs
    sc.render.resolution_x=3000;sc.render.resolution_y=3600;sc.render.resolution_percentage=100
    sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=94;sc.render.image_settings.color_mode='BW'
    sc.view_settings.view_transform='Raw';sc.view_settings.look='None';sc.view_settings.exposure=0
    sc.render.dither_intensity=0;sc.cycles.max_bounces=1;sc.cycles.samples=18
    sc.cycles.use_adaptive_sampling=False;sc.cycles.use_denoising=True;sc.cycles.use_auto_tile=False
    sc.render.filepath=str(dest/'contact.jpg')
    bpy.ops.render.render(write_still=True)
forest()
if 'trees' not in args[2:]:ambient()
