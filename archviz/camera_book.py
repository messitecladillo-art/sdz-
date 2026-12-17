"""Optional, session-only Blender 4.3 camera picker. Run after loading the job.
Reading the book never imports media, modifies keyframes or changes timeline markers.
"""
from pathlib import Path
import bpy,json
from bpy.props import EnumProperty,IntProperty
from bpy.types import Operator,Panel

ROOT=Path(__file__).resolve().parent
BOOK=json.loads((ROOT/'camera_book.json').read_text(encoding='utf8'))
ROWS={a['key']:a for a in BOOK}
KEYS=tuple(ROWS)
ITEMS=[(a['key'],a['title']+'   '+a['key']+'   '+' '.join(a['refs']),a['kind']) for a in BOOK]

def cameras(s):
    result={o['detail_key']:o for o in s.objects if o.type=='CAMERA' and 'detail_key' in o}
    for data in BOOK:
        if data.get('camera'):result[data['key']]=s.objects[data['camera']]
    return result

def choose(ctx,key):
    s=ctx.scene;row=ROWS[key]
    cam=cameras(s)[key]
    if row.get('frame'):s.frame_set(row['frame'])
    s.camera=cam
    if ctx.screen:
        for a in ctx.screen.areas:
            if a.type!='VIEW_3D':continue
            sp=a.spaces.active
            sp.camera=cam;sp.lock_camera=False
            sp.region_3d.view_perspective='CAMERA'
            sp.region_3d.view_camera_offset=(0,0);sp.region_3d.view_camera_zoom=0.
            a.tag_redraw()
    return cam

def active(s):
    if not s or not s.camera:return None
    return s.camera.get('detail_key') or next((q['key'] for q in BOOK if q.get('camera')==s.camera.name),None)

class SDZ_OT_view(Operator):
    bl_idname='sdz.find_view'
    bl_label='搜索校园机位'
    bl_description='输入楼名、照片编号、视频编号或英文机位键'
    bl_property='view'
    view:EnumProperty(items=ITEMS,name='楼栋、素材编号或机位')
    @classmethod
    def poll(cls,ctx):return ctx.scene is not None and ctx.scene.get('sdz_build')=='danyang-1640-v4'
    def invoke(self,ctx,event):
        ctx.window_manager.invoke_search_popup(self);return {'FINISHED'}
    def execute(self,ctx):
        choose(ctx,self.view)
        self.report({'INFO'},ROWS[self.view]['title']+'  ·  '+ROWS[self.view]['kind'])
        return {'FINISHED'}

class SDZ_OT_next(Operator):
    bl_idname='sdz.step_view'
    bl_label='切换校园机位'
    delta:IntProperty(default=1)
    @classmethod
    def poll(cls,ctx):return SDZ_OT_view.poll(ctx)
    def execute(self,ctx):
        current=active(ctx.scene)
        i=KEYS.index(current) if current in ROWS else -1
        choose(ctx,KEYS[(i+self.delta)%len(KEYS)])
        return {'FINISHED'}

class SDZ_PT_book(Panel):
    bl_space_type='VIEW_3D';bl_region_type='UI'
    bl_category='校园';bl_label='省丹中旧校区'
    @classmethod
    def poll(cls,ctx):return SDZ_OT_view.poll(ctx)
    def draw(self,ctx):
        ui=self.layout;current=active(ctx.scene)
        ui.operator('sdz.find_view',icon='VIEWZOOM')
        row=ui.row(align=True)
        row.operator('sdz.step_view',text='上一个',icon='TRIA_LEFT').delta=-1
        row.operator('sdz.step_view',text='下一个',icon='TRIA_RIGHT').delta=1
        if current in ROWS:
            item=ROWS[current];ui.separator()
            ui.label(text=str(KEYS.index(current)+1)+' / '+str(len(KEYS))+'     '+current)
            for tag in item['title'].split(' · '):ui.label(text=tag)
            ui.label(text=item['kind'],icon='INFO')
            if item['refs']:
                ui.label(text='实拍参照')
                for i in range(0,len(item['refs']),3):
                    ui.label(text='   '.join(item['refs'][i:i+3]))
        ui.separator();ui.label(text='切换帧会恢复时间轴相机。')

def menu(self,ctx):
    if SDZ_OT_view.poll(ctx):self.layout.operator('sdz.find_view',text='校园机位',icon='VIEWZOOM')
def register():
    s=bpy.context.scene
    if s.get('sdz_build')!='danyang-1640-v4':raise RuntimeError('请先打开对应版本的校园工程')
    missing=set(ROWS)-set(cameras(s))
    if missing:raise RuntimeError('未找到机位 '+str(sorted(missing)))
    for cls in (SDZ_OT_view,SDZ_OT_next,SDZ_PT_book):bpy.utils.register_class(cls)
    bpy.types.VIEW3D_MT_editor_menus.append(menu)
    print('SDZ CAMERA BOOK',len(BOOK),'views loaded',flush=True)

if __name__=='__main__':register()
