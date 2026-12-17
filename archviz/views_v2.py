"""Optional stills for parts of the campus outside the three timed sequences.
blender -b campus_1640.blend --python-exit-code 1 -P views_v2.py -- --output ./details
"""
from pathlib import Path
import sys,argparse
import bpy
from mathutils import Vector
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT))
from settings import JOB,configure,compatible,gpu


def views(extra=True):
    import hill_v2
    v={
        'stele':('环青桥 · 碑与莲花座',(98.25,236.34,1.66),(98.77,240.24,1.026),35),
        'stone':('桥面 · 长圆孔栏与拼花',(98.74,241.39,1.72),(98.52,244.31,.633),29),
        'pond':('砚池 · 栏板与浮床',(114.11,238.35,1.91),(106.64,247.45,-.645),30),
        'gate':('南门 · 消防标线与东院',(136.2,462.,37.5),(142.2,347.1,6.5),26),
        'wenchang':('文昌楼 · 圆洞和挑棚',(130.05,257.92,2.34),(149.98,253.55,8.68),20.5),
        'gym':('体育馆 · 幕墙与双梯',(277.31,203.60,2.68),(277.3,185.6,7.09),15.6),
        'tiles':('来秀楼 · 方砖与管栏',(125.62,232.53,2.6),(129.2,224.55,3.36),36),
    }
    for key,data in zip(('gallery','beast','steps','sign'),hill_v2.VIEWS):
        v[key]=data
    # Show both seating rails and the pebble surface below the camera.
    v['gallery']=('笔架山 · 金槽廊柱和长凳',(75.78,275.51,8.744),(60.31,275.50,6.83),23)
    import xuesi_v3,library_v3,rooms_v3,site_v3
    import arts_block,art_v3,curve_v3,chengda,terrace_v3,chengda_class_v3
    for module in (xuesi_v3,library_v3,rooms_v3,site_v3,arts_block,art_v3,curve_v3,
                   chengda,terrace_v3,chengda_class_v3):
        if set(v).intersection(module.VIEWS):raise RuntimeError('Duplicate preview name')
        v.update(module.VIEWS)
    import extension_v4
    if set(v).intersection(extension_v4.VIEWS):raise RuntimeError('Duplicate field view')
    v.update(extension_v4.VIEWS)
    if extra:
        import finish_v4
        if set(v).intersection(finish_v4.VIEWS):raise RuntimeError('Duplicate detail key')
        v.update(finish_v4.VIEWS)
    return v


def install(s,col,entries=None):
    if entries is None:entries=views(extra=False)
    for key,(name,xyz,aim,lens) in entries.items():
        data=bpy.data.cameras.new(name);ob=bpy.data.objects.new('实景核对 · '+name,data);col.objects.link(ob)
        data.sensor_fit='HORIZONTAL';data.sensor_width=36.;data.lens=lens
        data.clip_start=.055;data.clip_end=1800
        ob.location=Vector((xyz[0]-150,213-xyz[1],xyz[2]))
        ray=Vector((aim[0]-150,213-aim[1],aim[2]))-ob.location
        ob.rotation_euler=ray.to_track_quat('-Z','Y').to_euler()
        data.dof.use_dof=True;data.dof.focus_distance=ray.length;data.dof.aperture_fstop=6.3
        ob['detail_key']=key
        if xyz[0]>500:
            data.clip_end=42.
            roots=[r for r in s.objects if r.type=='EMPTY' and r.get('workbench_root')]
            if roots:
                anchor=min(roots,key=lambda r:(r.matrix_world.translation-ob.location).length)
                if (anchor.matrix_world.translation-ob.location).length<36:
                    ob.parent=anchor
                    ob.matrix_parent_inverse=anchor.matrix_world.inverted()
                    ob['registration']='独立工作台 · 跟随局部原点移动'
    bpy.context.view_layer.update()


def render():
    compatible()
    p=argparse.ArgumentParser()
    p.add_argument('--output',type=Path,default=ROOT/'details')
    p.add_argument('--views',nargs='+',choices=tuple(views()),default=list(views()))
    p.add_argument('--device',choices=['AUTO','CUDA','OPTIX'],default='AUTO')
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    s=bpy.context.scene
    if s.get('sdz_build')!=JOB['job_id']:raise ValueError('Expected '+JOB['job_id'])
    s.timeline_markers.clear()
    configure(s,'preview');gpu(s,args.device)
    args.output.mkdir(exist_ok=True,parents=True)
    cams={o.get('detail_key'):o for o in s.objects if o.get('detail_key')}
    for i,key in enumerate(args.views,1):
        cut=s.timeline_markers.new(key,frame=i)
        cut.camera=cams[key]
    for i,key in enumerate(args.views,1):
        s.frame_set(i)
        if s.camera!=cams[key]:s.camera=cams[key]
        s.render.filepath=str(args.output.resolve()/(key+'.png'))
        print('SDZ DETAIL',key,flush=True)
        if 'FINISHED' not in bpy.ops.render.render(write_still=True):raise RuntimeError('Render failed: '+key)


if __name__=='__main__':render()
