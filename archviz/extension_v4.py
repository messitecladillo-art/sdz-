"""Fourth field pass. Everything is rebuilt from the portable legacy base."""
import json
import bpy
import chengda_rooms_v4,dacheng_v4,wenchang_v4,dining_v4,gym_v4,service_v4,learning_v4,passages_v4,garden_v4,west_wings_v4,plaza_v4,woodland_v4,lanes_v4,chengda_extra_v4,library_side_v4,rear_yards_v4,corners_v4

STAGES=(chengda_rooms_v4,dacheng_v4,wenchang_v4,dining_v4,gym_v4,service_v4,learning_v4,passages_v4,garden_v4,west_wings_v4,plaza_v4,woodland_v4,lanes_v4,chengda_extra_v4,library_side_v4,rear_yards_v4,corners_v4)
# Keep these studies in daylight beyond the 6 km-wide render-only ground.
# Camera offsets are applied in the same coordinate space as the empty roots.
SHIFT=4200.
VIEWS={}
for module in STAGES:
    if VIEWS.keys() & module.VIEWS.keys():raise RuntimeError(module.__name__+' duplicate camera')
    for key,(title,p,q,f) in module.VIEWS.items():
        if p[2]<-40:
            assert p[0]>500 and q[2]<-40
            p=(p[0]+SHIFT,*p[1:]);q=(q[0]+SHIFT,*q[1:])
        VIEWS[key]=(title,p,q,f)

def prepare(s):
    for module in STAGES:module.prepare(s)

def build(s):
    metrics={}
    for module in STAGES:
        before={o.as_pointer() for o in s.objects}
        d=module.build(s)
        meshes=[]
        for o in s.objects:
            if o.as_pointer() in before:continue
            o['revision_module']=module.__name__
            if not o.parent and o.location.z<-40 and o.location.x>340:
                o.location.x+=SHIFT
                o['workbench_root']=True
            if o.type=='MESH':meshes.append(o)
        metrics[module.__name__]=dict(features=d,meshes=len(meshes),faces=sum(len(o.data.polygons) for o in meshes))
        print('SDZ V4',module.__name__,metrics[module.__name__],flush=True)
    s['sdz_field_v4']=json.dumps(metrics,ensure_ascii=False,sort_keys=True)
    s['sdz_field_views']=json.dumps(sorted(VIEWS))
    s['实拍对照']='工作台单元以各自空物体为原点。位置只用于分隔构件，独立机位可按名称切换。'
    bpy.context.view_layer.update()
    return len(metrics)
