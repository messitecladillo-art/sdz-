"""Blender 4.5 LTS | blender -b -t 12 -P build.py -- [draft|glb|studio|all|render] [output] [views]"""
from pathlib import Path
import math,os,sys,time
from array import array
import bpy
from mathutils import Vector
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
import campus as c, buildings as a, gate, land, grove, sports, south
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
mode=args[0] if args else 'all'
out=Path(args[1]).resolve() if len(args)>1 else HERE.parent/'out'
out.mkdir(exist_ok=True,parents=True)
def log(*s): print('DANYANG',*s,flush=True)
def rgb(code):
    def f(v):
        v=int(v,16)/255
        return v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4
    return (*(f(code[j:j+2]) for j in [1,3,5]),1)
def vec(x,y,z):return Vector((x-150,213-y,z))
def assemble(quality):
    c.groups.clear();c.instances.clear();c.signs.clear();land.R.seed(2026)
    a.academic();a.dorms();a.east();south.south();gate.build();sports.build();land.terrain_base();land.park()
    import props,forecourt,detail,shore
    props.build();forecourt.build();grove.build(quality);detail.build();shore.build(quality)
    if quality:
        import backdrop
        backdrop.build()
    c.report()
def mat(key):
    if key in mats:return mats[key]
    rgba=rgb(key)
    water=key==land.sea
    glass=key[0]=='@'
    m=bpy.data.materials.new(('砚池 ' if water else '玻璃 ' if glass else '光源 ' if key[0]=='!' else '')+key)
    m.diffuse_color=rgba;m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=rgba
    bs.inputs['Roughness'].default_value=.103 if water else .225 if glass else .68
    bs.inputs['Metallic'].default_value=.29 if water else .41 if glass else .0
    bs.inputs['IOR'].default_value=1.333 if water else 1.52 if glass else 1.45
    if key[0]=='!':
        bs.inputs['Emission Color'].default_value=rgba;bs.inputs['Emission Strength'].default_value=.58
    mats[key]=m
    return m
def col(name):
    cname=name.split('｜')[0]
    if '南门' in cname:cname='00 新民西路 · 南门'
    if cname in ['田径场','球场']:cname='07 体育区'
    if cname not in cols:
        cols[cname]=bpy.data.collections.new(cname)
        sc.collection.children.link(cols[cname])
    return cols[cname]
def obj(name,data,category=None):
    ob=bpy.data.objects.new(name,data)
    col(category or name).objects.link(ob)
    return ob
def geo():
    refs={}
    for name,(v,f,cs) in c.groups.items():
        if not v:continue
        me=bpy.data.meshes.new(name)
        if name.startswith('~'):v=[(x+150,y-213,z) for x,y,z in v]
        me.from_pydata(v,[],f)
        lookup={b:j for j,b in enumerate(dict.fromkeys(cs))}
        for b in lookup:me.materials.append(mat(b))
        me.polygons.foreach_set('material_index',array('i',(lookup[b] for b in cs)))
        me.validate();me.update()
        if name.startswith('~'):refs[name]=me
        else:obj(name,me)
    for name,template,pt,scales,ang in c.instances:
        ob=obj(template[1:],refs[template],name)
        ob.location=pt;ob.scale=scales;ob.rotation_euler.z=math.radians(ang)
    lettering()
    bpy.context.view_layer.update()
    log('Geometry ready',len(mats),'materials',len(sc.objects),'objects')
def lettering():
    fonts=[os.getenv('SDZ_FONT',''),'C:/Windows/Fonts/simkai.ttf','C:/Windows/Fonts/simhei.ttf','/System/Library/Fonts/STKaiti.ttc','/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc']
    p=next((f for f in fonts if Path(f).is_file()),None)
    if not p:raise RuntimeError('Set SDZ_FONT to a CJK .ttf/.otf file')
    ch=bpy.data.fonts.load(p)
    todo=[]
    for category,txt,pt,w,h,key,ang in c.signs:
        cv=bpy.data.curves.new(txt,'FONT')
        if not txt.isascii():cv.font=ch
        cv.body=txt;cv.align_x='CENTER';cv.align_y='CENTER';cv.extrude=.004
        cv.resolution_u=3;cv.materials.append(mat(key))
        ob=obj('字 · '+txt,cv,category);ob.location=pt;ob.rotation_euler=(math.pi/2,0,math.radians(ang))
        todo.append((ob,w,h,category))
    bpy.context.view_layer.update()
    graph=bpy.context.evaluated_depsgraph_get()
    replacements=[]
    for ob,w,h,category in todo:
        b=ob.bound_box
        size=[max(t[j] for t in b)-min(t[j] for t in b) for j in range(2)]
        me=bpy.data.meshes.new_from_object(ob.evaluated_get(graph),depsgraph=graph)
        replacements.append((ob,me,(w/max(size[0],.01),h/max(size[1],.01),.77),category))
    for ob,me,s,category in replacements:
        copy=obj(ob.name,me,category);copy.location=ob.location;copy.rotation_euler=ob.rotation_euler;copy.scale=s
        bpy.data.objects.remove(ob,do_unlink=True)
    for cv in list(bpy.data.curves):
        if not cv.users:bpy.data.curves.remove(cv)
    if not ch.users:bpy.data.fonts.remove(ch)
def setup():
    global sc,mats,cols
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene;sc.name='江苏省丹阳高级中学 · 旧校区'
    sc.unit_settings.system='METRIC'
    mats={};cols={}
    bpy.context.preferences.filepaths.save_version=0
def export():
    log('Exporting glTF')
    bpy.ops.export_scene.gltf(filepath=str(out/'campus.glb'),export_format='GLB',
        export_cameras=False,export_lights=False,export_yup=True,export_extras=True,
        export_normals=True,export_texcoords=False,export_materials='EXPORT')
    log('Saved GLB', (out/'campus.glb').stat().st_size)
def configure():
    device()
    shading()
def device():
    sc.render.engine='CYCLES'
    prefs=bpy.context.preferences.addons['cycles'].preferences
    for kind in ['OPTIX','CUDA','METAL','HIP']:
        try:prefs.compute_device_type=kind;prefs.refresh_devices()
        except Exception:continue
        if any(d.type==kind for d in prefs.devices):
            for d in prefs.devices:d.use=(d.type==kind)
            sc.cycles.device='GPU';log('GPU',kind);break
def shading():
    sc.cycles.max_bounces=5;sc.cycles.diffuse_bounces=2;sc.cycles.glossy_bounces=3
    sc.cycles.use_denoising=True;sc.cycles.samples=32;sc.cycles.sample_clamp_indirect=3.0
    sc.cycles.use_adaptive_sampling=True;sc.cycles.adaptive_threshold=.032
    sc.render.resolution_percentage=100;sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=96
    sc.render.film_transparent=False
    sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=-.96
    world=bpy.data.worlds.new('丹阳 · 秋晴');sc.world=world;world.use_nodes=True
    n=world.node_tree.nodes;L=world.node_tree.links
    bg=n.get('Background');bg.inputs['Strength'].default_value=.253
    sky=n.new('ShaderNodeTexSky');sky.sky_type='NISHITA';sky.sun_disc=False
    sky.sun_elevation=math.radians(34);sky.sun_rotation=math.radians(222);sky.altitude=95
    sky.air_density=1;sky.dust_density=1.3;sky.ozone_density=1.15
    sky.location=(-360,290)
    L.new(sky.outputs[0],bg.inputs[0])
    light=bpy.data.lights.new('太阳 · 西南','SUN');light.energy=6.25;light.angle=math.radians(1.3);light.color=(1,.834,.665)
    sun=obj('太阳',light,'08 影像');sun.location=(-160,-180,200)
    sun.rotation_euler=Vector((-.68,.64,-.83)).to_track_quat('-Z','Y').to_euler()
    # A neutral studio floor is only visible in the architectural stills.
    me=bpy.data.meshes.new('摄影棚地面');me.from_pydata([(-3000,-3000,-6.035),(3000,-3000,-6.035),(3000,3000,-6.035),(-3000,3000,-6.035)],[],[[0,1,2,3]])
    me.materials.append(mat('#C7CFCC'))
    floor=obj('底景 · 仅渲染',me,'08 影像');floor.hide_select=True;floor.display_type='WIRE'
    import finish
    finish.apply(mats,sc)
def camset():
    cams={}
    for id,desc,o,t,lens,scale,ratio in views:
        d=bpy.data.cameras.new(desc);ob=obj(id+' · '+desc,d,'08 影像');ob.location=vec(*o)
        d.clip_start=.12;d.clip_end=4500;d.lens=lens;d.sensor_fit='HORIZONTAL'
        if scale:d.type='ORTHO';d.ortho_scale=scale
        ob.rotation_euler=(vec(*t)-ob.location).to_track_quat('-Z','Y').to_euler()
        ob['aspect']=ratio;cams[id]=ob
    sc.camera=cams['aerial']
    return cams
views=[
    ('aerial','全校鸟瞰',(394,697,547),(150,217,4),48,535,1.295),
    ('plan','正投影总图',(150,218,720),(150,218,0),50,375,.8),
    ('gate','新民西路校门',(114,400.1,2.24),(122.4,370.8,5.13),27,0,1.83),
    ('lake','环青桥与锁翠桥',(115.3,243.3,2.04),(88.5,248.2,1.68),31,0,1.82),
    ('garden','笔架山与来秀楼',(115.8,317.1,54.1),(83.7,253.2,4.8),32,0,1.66),
    ('field','运动场与钟楼',(249.1,210,10.6),(153,136.9,8.2),29,0,2.04),
    ('hall','单檐馆舍',(60.6,172.1,1.94),(56.84,150.6,3.15),26,0,1.87),
    ('gatearch','万里澄澈坊',(118.41,342.1,1.79),(92,336.8,4.23),39,0,1.79),
    ('court','教学楼与跨街廊',(146.1,238.4,1.87),(139.2,214.4,7.3),20,0,1.87),
    ('south','文昌苑和国际部',(68,349,45),(169,323,13),28,0,1.78),
    ('study','来秀楼南立面',(103.9,238.33,1.92),(111,217.9,8.3),17,0,1.87),
    ('bridge','砚池与山径',(84.4,240.31,2.65),(98.2,249.31,1.73),32,0,1.89),
    ('ball','八道跑道与体育馆',(187.5,227.2,9.18),(254.8,148.5,6.72),31,0,1.85),
    ('panorama','南门至操场',(221,482,178),(142,216,4),26,0,1.64),
    ('wing','东侧宿舍与体育馆',(191,168.4,4.88),(275,134.1,9.41),28.5,0,1.92),
    ('dusk','暮光里的南门',(110.8,395.2,1.64),(120.59,369.21,4.67),24,0,1.95),
    ('campus','沿砚池北望',(35,478,234),(149,180,5),25,0,1.60)]
def selectcam(cams,key,width):
    sc.camera=cams[key];sc.render.resolution_x=width;sc.render.resolution_y=round(width/sc.camera['aspect'])
    stage=cols.get('09 街景远景')
    if stage:
        stage.hide_render=key in ('aerial','plan');stage.hide_viewport=True
    sc.view_settings.exposure={'aerial':-.68,'plan':-.67,'lake':-.62,'bridge':-.48,'hall':-.42,'gate':-.68,'court':-.58,'field':-.79}.get(key,-.7)
def save(cams):
    selectcam(cams,'aerial',3200)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                space=area.spaces.active;space.clip_end=5000;space.clip_start=.2
                space.shading.type='SOLID';space.shading.color_type='MATERIAL'
                space.shading.light='STUDIO';space.shading.show_cavity=True;space.shading.cavity_type='WORLD'
                space.overlay.show_overlays=False
                v=space.region_3d;v.view_location=Vector((0,-5,5));v.view_distance=355
                v.view_rotation=cams['aerial'].rotation_euler.to_quaternion();v.view_perspective='ORTHO'
    sc.cycles.samples=64;sc.cycles.adaptive_threshold=.019
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'Danyang.blend'),compress=True)
def render(cams):
    folder=out/'images';folder.mkdir(parents=True,exist_ok=True)
    chosen=args[2].split(',') if len(args)>2 else ('aerial,gate,garden,field,lake,gatearch,plan'.split(',') if mode!='draft' else list(cams))
    if chosen==['none']:return
    sc.render.use_persistent_data=True
    if os.environ.get('SDZ_DENOISE')=='OPTIX':
        sc.cycles.denoiser='OPTIX';sc.cycles.use_auto_tile=False
    for key in chosen:
        width=int(os.environ.get('SDZ_WIDTH',0)) or (980 if mode=='draft' else {'aerial':3500,'plan':2600,'gate':3000,'lake':3000,'garden':3000,'court':2600}.get(key,2400))
        selectcam(cams,key,width);sc.render.filepath=str(folder/(key+'.jpg'))
        sc.cycles.samples=int(os.environ.get('SDZ_SAMPLES',0)) or (5 if mode=='draft' else 22 if key in ('aerial','plan','campus') else 36)
        if key=='dusk':
            sun=bpy.data.objects['太阳'];sun.rotation_euler=Vector((.87,.51,-.33)).to_track_quat('-Z','Y').to_euler()
            sun.data.color=(1,.56,.27);sun.data.energy=9.1
            sc.world.node_tree.nodes['Background'].inputs[1].default_value=.184
        log('Rendering',key,width);bpy.ops.render.render(write_still=True)
        if key=='dusk':
            sun.rotation_euler=Vector((-.68,.64,-.83)).to_track_quat('-Z','Y').to_euler()
            sun.data.color=(1,.834,.665);sun.data.energy=6.25
            sc.world.node_tree.nodes['Background'].inputs[1].default_value=.253
if mode in ('glb','all'):
    setup();assemble(0);geo();export()
if mode in ('draft','studio','all'):
    setup();assemble(1);geo();configure();cams=camset()
    if mode!='draft':save(cams)
    render(cams)
if mode=='render':
    bpy.ops.wm.open_mainfile(filepath=str(out/'Danyang.blend'),load_ui=False)
    sc=bpy.context.scene;cols={col.name:col for col in sc.collection.children}
    cams={o.name.split(' · ')[0]:o for o in sc.objects if o.type=='CAMERA'}
    device();render(cams)
log('Done')

