"""Rebuild the self-contained scene from the campus baseline. Run inside Blender 4.3.2."""
from pathlib import Path
import sys,math,argparse,json,time,os
import bpy
from mathutils import Vector
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT))
from settings import JOB,compatible,configure
import classrooms,botany,look

def vec(x,y,z):return Vector((x-150.,213.-y,z))

def clean(scene):
    # Existing signs are mesh letters. A detached original font can safely be discarded.
    for ob in list(scene.objects):
        if ob.type in ('CAMERA','LIGHT'):
            bpy.data.objects.remove(ob,do_unlink=True)
    scene.timeline_markers.clear()
    for f in list(bpy.data.fonts):
        if f.filepath and f.filepath!='<builtin>':
            assert not any(o.type=='FONT' and o.data.font==f for o in scene.objects)
            bpy.data.fonts.remove(f,do_unlink=True)
    for name in ('cameras','lights','curves'):
        coll=getattr(bpy.data,name)
        for block in list(coll):
            if not block.users:coll.remove(block)
    for col in bpy.data.collections:
        if col.name.startswith('09 '):col.hide_render=False
    scene.render.filepath='//frames/f######'
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.file.pack_all()

def lighting(s,col):
    t=math.radians(JOB['sun_elevation_deg'])
    # Late southwest sun, with a broad disk for leaf penumbras.
    az=math.radians(207)
    if s.world:s.world.node_tree.nodes.clear()
    else:s.world=bpy.data.worlds.new('苏南 · 雨后')
    w=s.world;w.use_nodes=True;w.name='初秋 16时40分 · 雨后晚晴'
    nt=w.node_tree;nt.nodes.clear();q=look.Graph(nt)
    sky=q.node('TexSky','低角度西南天光',-1030,450);sky.sky_type='NISHITA'
    sky.sun_elevation=t;sky.sun_rotation=(az-math.pi/2)%(2*math.pi);sky.sun_disc=False
    sky.altitude=25;sky.air_density=1.15;sky.dust_density=1.68;sky.ozone_density=1.12
    bg=q.node('Background','间接照明',-120,430)
    # Wispy high cloud over the Nishita dome. World-vector coordinates keep it still in camera moves.
    tc=q.node('TexCoord','天球方向',-2240,0)
    vec=q.stretch(tc.outputs['Generated'],(1.95,3.78,9.1),-1930)
    cirrus=q.noise(vec,1.77,7,.64,-1670,'消散中的卷云')
    veil=q.remap(cirrus,.504,.692,0,.57,-1290,'云层厚度')
    filtered=q.mix(veil,sky.outputs[0],(3.7,3.19,2.71,1),-532,label='暖色薄云')
    q.put(bg,'Color',filtered);q.put(bg,'Strength',JOB['world_strength'])
    env=q.node('OutputWorld','',175,400);q.put(env,'Surface',bg.outputs[0])
    data=bpy.data.lights.new('晚照 · 13°','SUN');data.energy=JOB['sun_energy'];data.angle=math.radians(.86)
    data.color=(1.,.601,.291)
    sun=bpy.data.objects.new('斜阳 · 透过枝桠',data);col.objects.link(sun)
    ray=Vector((math.cos(az)*math.cos(t),math.sin(az)*math.cos(t),math.sin(t)))
    sun.location=ray*285;sun.rotation_euler=(-ray).to_track_quat('-Z','Y').to_euler()
    s.use_nodes=True;nt=s.node_tree;nt.nodes.clear()
    def node(name,x):
        a=nt.nodes.new('CompositorNode'+name);a.location=(x,50);return a
    src=node('RLayers',-650)
    glow=node('Glare',-320);glow.glare_type='FOG_GLOW';glow.quality='HIGH'
    glow.threshold=1.8;glow.mix=-.8;glow.size=7
    lens=node('Lensdist',-40);lens.inputs['Dispersion'].default_value=.003;lens.use_fit=True
    out=node('Composite',220)
    for a,b in [(src,glow),(glow,lens),(lens,out)]:nt.links.new(a.outputs['Image'],b.inputs['Image'])

def shoot(s,col):
    # Coordinates use the same north-up local plan as the source. The last
    # number on each eye is the walking surface, not the camera elevation.
    routes=[
     ((116.28,399.58,.008),(119.16,398.21,.008),(123.3,370.7,5.46)),
     ((122.87,248.68,.013),(122.75,250.87,.013),(97.65,245.96,.47)),
     ((146.66,249.5,.068),(145.37,246.81,.068),(128.51,221.77,8.78))]
    def camera(title,eye,target,lens,stop):
        data=bpy.data.cameras.new(title);ob=bpy.data.objects.new(title,data);col.objects.link(ob)
        data.sensor_fit='HORIZONTAL';data.sensor_width=36;data.lens=lens;data.clip_start=.075;data.clip_end=1800
        data.dof.use_dof=True;data.dof.aperture_fstop=stop;data.dof.aperture_blades=9
        focus=bpy.data.objects.new('焦点 · '+title,None);col.objects.link(focus)
        focus.empty_display_type='CROSS' if 'CROSS' in bpy.types.Object.bl_rna.properties['empty_display_type'].enum_items.keys() else 'PLAIN_AXES'
        focus.empty_display_size=.25;focus.location=vec(*target);focus.hide_render=True
        data.dof.focus_object=focus;ob['eye_above_grade_m']=1.65;ob['grade_m']=eye[2]
        ob.location=vec(*eye)+Vector((0,0,1.65))
        ob.rotation_euler=(focus.location-ob.location).to_track_quat('-Z','Y').to_euler()
        lock=ob.constraints.new('TRACK_TO');lock.track_axis='TRACK_NEGATIVE_Z';lock.up_axis='UP_Y';lock.target=focus
        return ob
    for idx,(spec,route) in enumerate(zip(JOB['shots'],routes),1):
        a,b,target=route
        name=f"{idx:02} · "+spec['name']
        cam=camera(name,a,target,spec['lens_mm'],spec['f_stop'])
        marker=s.timeline_markers.new(name,frame=spec['start']);marker.camera=cam
        for p,frame in ((a,spec['start']),(b,spec['end'])):
            cam.location=vec(*p)+Vector((0,0,1.65));cam.keyframe_insert('location',frame=frame)
        for fc in cam.animation_data.action.fcurves:
            for k in fc.keyframe_points:k.interpolation='LINEAR'
        if idx==1:s.camera=cam
    for title,p,target,lens in [
       ('来秀楼 · 按校庆图14核对正面',(117.5,233.02,.124),(116.95,221.4,6.04),28),
       ('大成楼 · 金字与挑台',(71.1,204.27,.121),(55.9,187.8,10.8),28),
       ('锁翠桥 · 北堤',(83.3,239.3,.013),(96.2,246.6,1.47),28),
       ('山上读书长廊',(72.2,275.5,7.111),(53.5,275.5,8.54),28),
       ('万理澄澈坊',(115.9,341.6,.124),(93.6,337,4.21),50),
       ('校史馆旧檐',(60.6,172.1,.068),(56.84,150.6,3.2),28),
       ('学生食堂',(106.3,119.35,.008),(89.1,119.7,5.5),28),
       ('体育场西侧钟楼',(199.2,174.1,.13),(139.3,154.7,9.71),50),
       ('文昌楼 · 圆窗与玻璃雨棚',(128.8,266.2,.068),(151.4,253.1,9.5),28)]:
        camera('补充机位 · '+title,p,target,lens,3.5)
    import south_route
    south_route.shoot(s,camera)
    import chengda
    chengda.shoot(s,camera)
    import views_v2
    views_v2.install(s,col)
    s.frame_set(48)

def checkpaths():
    for image in bpy.data.images:
        if image.source=='FILE' and image.filepath and image.packed_file:
            image.filepath='//packed/'+Path(image.filepath).name
    outside=[p for p in bpy.utils.blend_paths(absolute=False,packed=False) if p]
    if outside:raise RuntimeError('Unpacked paths: '+repr(outside))

def main():
    compatible()
    ap=argparse.ArgumentParser()
    ap.add_argument('--source',type=Path,default=next((q for q in [ROOT/JOB['source'],ROOT.parent/JOB['source']] if q.exists()),ROOT/JOB['source']))
    ap.add_argument('--output',type=Path,default=ROOT/JOB['scene'])
    ap.add_argument('--portable-source',type=Path,help='Also save the cleaned 4.3.2 base for a standalone ZIP')
    opts=ap.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    src=opts.source.resolve();dest=opts.output.resolve()
    if dest==src or (opts.portable_source and opts.portable_source.resolve() in (src,dest)):raise ValueError('Input and output must differ')
    dest.parent.mkdir(parents=True,exist_ok=True)
    bpy.ops.wm.open_mainfile(filepath=str(src),load_ui=False)
    s=bpy.context.scene
    if 'sdz_build' in s:raise RuntimeError('Supply a baseline, not the final scene')
    clean(s);checkpaths()
    if opts.portable_source:
        path=opts.portable_source.resolve();path.parent.mkdir(parents=True,exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=str(path),compress=True,relative_remap=False)
    camcol=bpy.data.collections.new('10 光学 · 16时40分');s.collection.children.link(camcol)
    s['sdz_build']=JOB['job_id'];s['scale_note']='1 unit = 1 m. Image-derived exterior layout; not a cadastral survey.'
    s['bridge_note']='北岸东环青、西锁翠。南向牌坊为学思桥，题名见 P012，方位据 P072、P079、P083。'
    import laixiu
    laixiu.prepare(s)
    import south_route
    south_route.prepare(s)
    import streetlife,pond_v2,hill_v2,campus_v2,south_v2
    import xuesi_v3,library_v3,rooms_v3,site_v3
    import arts_block,curve_v3,chengda,foyer_v3,terrace_v3,chengda_class_v3
    import extension_v4
    stages=(pond_v2,hill_v2,campus_v2,south_v2,xuesi_v3,library_v3,rooms_v3,site_v3,
            arts_block,curve_v3,chengda,foyer_v3,terrace_v3,chengda_class_v3,extension_v4)
    streetlife.joints(s)
    for module in stages:module.prepare(s)
    print('SDZ CLASSROOMS',classrooms.apply(s),flush=True)
    for ob in s.objects:
        if ob.type=='LIGHT' and ob.data.type=='AREA':
            ob.visible_transmission=False;ob.visible_glossy=False
    print('SDZ BOTANY',botany.apply(s),flush=True)
    streetlife.apply(s)
    laixiu.build(s)
    south_route.build(s)
    for module in stages:
        print('SDZ MODULE',module.__name__,module.build(s),flush=True)
    for ob in s.objects:
        if 'classroom_block' in ob:ob['arch_no_bevel']=False;ob['sdz_bevel']=True
    look.finish(s);lighting(s,camcol);configure(s);shoot(s,camcol)
    import finish_v4
    finish_v4.install(s,camcol)
    bpy.ops.file.pack_all();checkpaths()
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                area.spaces.active.region_3d.view_perspective='CAMERA'
                area.spaces.active.shading.type='SOLID'
                area.spaces.active.overlay.show_overlays=False
    bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True,relative_remap=False)
    print('SDZ BUILT',dest.name,dest.stat().st_size,'bytes',flush=True)
if __name__=='__main__':main()
