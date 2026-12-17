"""Read-only audit: blender -b campus_1640.blend --python-exit-code 1 -P audit_scene.py.

Reads only the loaded file and the adjacent job.json. Prints one SDZ AUDIT JSON line
even when a section fails, and raises on failure. Does not render or save the file.
"""
import json
import math
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree


class Audit:
    def __init__(self):
        self.failed, self.metrics, self.sections = [], {}, {}
        self.section = ''

    def check(self, name, valid, detail=None):
        if not valid:
            self.failed.append(dict(section=self.section, check=name, detail=detail))
        self.sections[self.section] += 1

    def values(self, group, owner, expected):
        values = {}
        for key, want in expected.items():
            got = getattr(owner,key,None)
            values[key] = got
            equal = math.isclose(got,want,abs_tol=.00001) if type(want) is float and isinstance(got,(float,int)) else got == want
            self.check(group+'.'+key, equal, {'actual':got,'expected':want})
        self.metrics[group] = values


def used_nodes(socket):
    active=set()
    def walk(s):
        for link in s.links:
            n=link.from_node
            if n in active or n.mute or not link.is_valid:continue
            active.add(n)
            for src in n.inputs:walk(src)
    if socket is not None:walk(socket)
    return active


def incoming(socket,kind):
    return next((n for n in used_nodes(socket) if n.bl_idname==kind),None)


def output_node(nt,kind):
    if not nt:return None
    return next((n for n in nt.nodes if n.bl_idname==kind and not n.mute and getattr(n,'is_active_output',True)),None)


def dataset(a,s,j):
    a.check('runtime_version',bpy.app.version_string==j['blender_version'],bpy.app.version_string)
    a.check('file_format_version',tuple(bpy.data.version[:2])==(4,3),list(bpy.data.version))
    a.check('job_id',s.get('sdz_build')==j['job_id'],s.get('sdz_build'))
    a.values('units',s.unit_settings,{'system':'METRIC','length_unit':'METERS','scale_length':1.})
    outside=sorted(set(p for p in bpy.utils.blend_paths(absolute=False,packed=False) if p))
    libs=[x.name for x in bpy.data.libraries]
    imgs=[im for im in bpy.data.images if im.source in ('FILE','MOVIE','SEQUENCE','TILED') and im.filepath]
    missing=[im.name for im in imgs if not im.packed_file]
    a.check('no_unpacked_external_paths',not outside,outside)
    a.check('no_linked_libraries',not libs,libs)
    a.check('every_file_image_is_embedded',not missing,missing)
    a.metrics['packed_files']={'externals':outside,'packed_images':len(imgs)-len(missing),'libraries':libs}


def rendering(a,s,j):
    r=s.render
    a.values('timeline',s,dict(frame_start=j['frame_start'],frame_end=j['frame_end'],frame_step=1))
    a.values('output',r,dict(engine=j['engine'],resolution_x=j['resolution'][0],resolution_y=j['resolution'][1],
        resolution_percentage=100,pixel_aspect_x=1.,pixel_aspect_y=1.,fps=j['fps'],fps_base=1.,
        use_compositing=True,use_sequencer=False,film_transparent=False,use_overwrite=False,
        use_border=False,use_file_extension=True,use_persistent_data=True,use_placeholder=False,
        use_motion_blur=True,motion_blur_shutter=.4))
    a.values('image',r.image_settings,dict(file_format=j['format'],color_depth=str(j['bit_depth']),color_mode='RGB',compression=30))
    a.values('color_management',s.view_settings,dict(view_transform='AgX',look=j['look'],exposure=j['exposure'],gamma=1.))
    a.values('cycles',s.cycles,dict(device='GPU',samples=j['samples'],max_bounces=12,diffuse_bounces=4,
        glossy_bounces=4,transmission_bounces=12,transparent_max_bounces=16,volume_bounces=2,
        sample_clamp_direct=0.,sample_clamp_indirect=10.,use_adaptive_sampling=True,
        adaptive_threshold=.01,adaptive_min_samples=8,use_denoising=True,denoiser='OPENIMAGEDENOISE',
        denoising_input_passes='RGB_ALBEDO_NORMAL',denoising_prefilter='ACCURATE',denoising_use_gpu=False,
        use_light_tree=True,seed=1408,use_animated_seed=False,use_auto_tile=False))
    a.check('denoising_passes',all(v.cycles.denoising_store_passes for v in s.view_layers))
    a.metrics['sample_profiles']={'saved_animation':s.cycles.samples,'job_verification':j['still_samples'],'job_preview':j['preview_samples']}


def light_and_post(a,s,j):
    nt=s.world.node_tree if s.world and s.world.use_nodes else None
    worldout=output_node(nt,'ShaderNodeOutputWorld')
    bg=incoming(worldout.inputs['Surface'],'ShaderNodeBackground') if worldout else None
    sky=incoming(bg.inputs['Color'],'ShaderNodeTexSky') if bg else None
    a.check('world_output_connected_to_nishita',bool(sky and sky.sky_type=='NISHITA'))
    if sky:
        a.check('sky_elevation',abs(math.degrees(sky.sun_elevation)-j['sun_elevation_deg'])<.02,math.degrees(sky.sun_elevation))
        a.check('sky_supplies_indirect_only',not sky.sun_disc)
        a.check('world_strength',abs(bg.inputs['Strength'].default_value-j['world_strength'])<.001)
    suns=[o for o in s.objects if o.type=='LIGHT' and o.data.type=='SUN' and not o.hide_render and o.data.energy>0]
    a.check('one_renderable_sun',len(suns)==1,[o.name for o in suns])
    if len(suns)==1:
        sun=suns[0]
        direction=sun.matrix_world.to_quaternion()@Vector((0,0,1))
        el=math.degrees(math.asin(direction.z));az=math.degrees(math.atan2(direction.y,direction.x))%360
        a.check('physical_sun_elevation',abs(el-j['sun_elevation_deg'])<.05,el)
        a.check('physical_sun_from_southwest',190<=az<=235,az)
        a.values('sun',sun.data,dict(energy=j['sun_energy'],angle=math.radians(.86)))
        if sky:
            sky_heading=(math.degrees(sky.sun_rotation)+90)%360
            a.check('sun_matches_world_heading',abs((az-sky_heading+180)%360-180)<.1,[az,sky_heading])
        a.metrics['sun_vector']={'elevation_deg':round(el,3),'azimuth_deg':round(az,3)}
    out=output_node(s.node_tree,'CompositorNodeComposite') if s.use_nodes else None
    def direct(sock,kind):
        return next((l.from_node for l in sock.links if l.is_valid and not l.from_node.mute and l.from_node.bl_idname==kind),None)
    lens=direct(out.inputs['Image'],'CompositorNodeLensdist') if out else None
    glow=direct(lens.inputs['Image'],'CompositorNodeGlare') if lens else None
    src=direct(glow.inputs['Image'],'CompositorNodeRLayers') if glow else None
    a.check('renderlayers_glare_lens_composite_chain',bool(src and (src.scene is None or src.scene==s)))
    if lens and glow:
        a.values('glare',glow,dict(glare_type='FOG_GLOW',quality='HIGH',threshold=1.8,mix=-.8,size=7))
        a.check('lens_dispersion',abs(lens.inputs['Dispersion'].default_value-.003)<.00001 and lens.use_fit)


def raw_tree(obj):
    mesh=obj.data; mat=obj.matrix_world
    return BVHTree.FromPolygons([mat@v.co for v in mesh.vertices],[p.vertices[:] for p in mesh.polygons])


def camera_cuts(a,s,j):
    shots=j['shots'];markers=sorted(s.timeline_markers,key=lambda m:m.frame)
    a.check('three_bound_markers',len(markers)==len(shots)==3 and all(m.camera for m in markers),
            [[m.frame,m.name] for m in markers])
    if len(markers)!=len(shots) or not all(m.camera for m in markers):return
    a.check('three_distinct_cameras',len({m.camera for m in markers})==3)
    a.check('ordered_cover_of_timeline',shots[0]['start']==s.frame_start and shots[-1]['end']==s.frame_end
        and all(b['start']==f['end']+1 for f,b in zip(shots,shots[1:])))
    titles=('场地与街廓','主路','广场','岸线与环山水道','环池步道','林下山径','地面','路面',
            '人行道','路缘石','石阶','堤岸','桥面','石桥','环青桥','锁翠桥','山体','山坡','看台','操场跑道')
    ground=[]
    for ob in s.objects:
        if ob.type!='MESH' or ob.hide_render or not any(t in ob.name for t in titles):continue
        corners=[ob.matrix_world@Vector(pt) for pt in ob.bound_box]
        ground.append((ob,tuple((min(pt[k] for pt in corners),max(pt[k] for pt in corners)) for k in (0,1))))
    trees={}
    records=[];initial=s.frame_current
    try:
        for idx,(marker,spec,verify) in enumerate(zip(markers,shots,j['verify_frames']),1):
            cam=marker.camera
            a.check(f'shot_{idx}_marker',marker.frame==spec['start'] and spec['name'] in marker.name and spec['start']<=verify<=spec['end'])
            record={'camera':cam.name,'frames':[]}
            poses=[]
            for frame in sorted({spec['start'],verify,spec['end']}):
                s.frame_set(frame)
                ev=cam.evaluated_get(bpy.context.evaluated_depsgraph_get());d=ev.data;eye=ev.matrix_world.translation
                hits=[]
                for ob,bounds in ground:
                    if any(not (low<=eye[k]<=high) for k,(low,high) in enumerate(bounds)):continue
                    if ob not in trees:trees[ob]=raw_tree(ob)
                    loc,norm,face,_=trees[ob].ray_cast(eye,(0,0,-1),4.)
                    if loc is None or norm.z<=.5:continue
                    slot=ob.data.polygons[face].material_index
                    mat=ob.data.materials[slot] if slot<len(ob.data.materials) else None
                    if mat and ('375845' in mat.name or mat.get('sdz_role')=='pond'):continue
                    hits.append((loc.z,ob.name))
                grade=max(hits,default=(None,''));above=eye.z-grade[0] if grade[0] is not None else None
                tag=f'shot_{idx}_f{frame}'
                a.check(tag+'_marker_switch',s.camera==cam,s.camera.name if s.camera else None)
                a.check(tag+'_renderable_camera',not cam.hide_render and d.type=='PERSP')
                a.check(tag+'_focal_length',abs(d.lens-spec['lens_mm'])<.001,d.lens)
                a.check(tag+'_eye_height_above_surface',above is not None and abs(above-1.65)<=.025,above)
                dof=d.dof
                a.check(tag+'_dof_aperture',dof.use_dof and abs(dof.aperture_fstop-spec['f_stop'])<.001 and dof.aperture_blades==9)
                focus=dof.focus_object
                if focus:
                    target=focus.evaluated_get(bpy.context.evaluated_depsgraph_get()).matrix_world.translation
                    delta=target-eye;dist=delta.length;forward=ev.matrix_world.to_quaternion()@Vector((0,0,-1))
                    projected=forward.dot(delta.normalized())
                else:dist=0;projected=0
                a.check(tag+'_focus_on_subject',focus is not None and d.clip_start<dist<d.clip_end and projected>.995)
                poses.append(eye.copy())
                record['frames'].append(dict(f=frame,lens_mm=d.lens,f_stop=round(dof.aperture_fstop,2),
                    eye_xyz=[round(k,3) for k in eye],ground_surface=grade[1],
                    above_grade_m=round(above,3) if above is not None else None,focus_distance_m=round(dist,3)))
            a.check(f'shot_{idx}_camera_moves', (poses[-1]-poses[0]).length>.15)
            records.append(record)
    finally:s.frame_set(initial)
    a.metrics['shots']=records


def optical_materials(a,s,j):
    glass=[m for m in bpy.data.materials if ('@' in m.name or m.get('is_school_glass')) and m.users>0]
    water=[m for m in glass if '375845' in m.name or m.get('sdz_role')=='pond']
    dry=[m for m in glass if m not in water]
    a.check('used_glass_and_single_pond',len(dry)>0 and len(water)==1,[len(dry),len(water)])
    for mat in glass:
        wet=mat in water
        out=output_node(mat.node_tree,'ShaderNodeOutputMaterial') if mat.use_nodes else None
        p=incoming(out.inputs['Surface'],'ShaderNodeBsdfPrincipled') if out else None
        normal=used_nodes(p.inputs['Normal']) if p else set()
        gloss=used_nodes(p.inputs['Roughness']) if p else set()
        a.check('active_optical_shader '+mat.name,bool(p and p.inputs['Transmission Weight'].default_value>=.999
            and p.inputs['Metallic'].default_value<.001 and abs(p.inputs['IOR'].default_value-(1.333 if wet else 1.52))<.001
            and any(n.type=='BUMP' for n in normal) and any(n.type=='TEX_NOISE' for n in normal)
            and any(n.type=='TEX_NOISE' for n in gloss)))
        if wet:
            volume=incoming(out.inputs['Volume'],'ShaderNodeVolumeAbsorption') if out else None
            a.check('pond_volume_absorption',bool(volume and volume.inputs['Density'].default_value>0))
            a.check('two_water_wave_scales',len([n for n in normal if n.type=='TEX_NOISE'])>=2)
    a.metrics['optics']={'glass_materials':len(dry),'water_materials':[m.name for m in water]}


def finishes(a,s,j):
    roles=('雨后柏油','水洗面砖','青石铺装','林地','旧木','池岸湖石','天然石材')
    result={}
    for role in roles:
        mats=[m for m in bpy.data.materials if m.users>0 and m.get('sdz_role')==role]
        problems=[]
        for m in mats:
            out=output_node(m.node_tree,'ShaderNodeOutputMaterial') if m.use_nodes else None
            shader=incoming(out.inputs['Surface'],'ShaderNodeBsdfPrincipled') if out else None
            if not shader or not all(incoming(shader.inputs[k],'ShaderNodeGroup') for k in ('Base Color','Roughness','Normal')):
                problems.append(m.name)
        a.check('procedural_weathering '+role,bool(mats) and not problems,problems)
        result[role]=len(mats)
    bevels=[m for ob in s.objects if ob.type=='MESH' and not ob.hide_render and ob.name.startswith(('01 ','02 ','03 ','04 ','南门'))
            for m in ob.modifiers if m.type=='BEVEL' and m.show_render]
    a.check('architectural_bevels',bool(bevels) and all(m.width>0 and m.segments>=3 for m in bevels))
    a.metrics['finishes']={'material_counts':result,'renderable_building_bevels':len(bevels)}


# Original footprints constrain the check to the actual teaching envelopes,
# excluding the exterior gallery, skylight, and the adjacent covered walkways.
CORES=(('来秀楼',111.04,213.27,59.55,9.04),('西端楼翼',59.4,217.4,37.6,19.3),
    ('大成楼',72.6,177.67,58.2,9.34),('大成楼',48.9,196,9.3,23.8),
    ('临操场钟楼',124.45,155.1,29.2,30.2),('内庭与北楼',123,95,32,10),
    ('内庭与北楼',123.1,121.5,32.4,11.65),('过街廊与文体楼',155.6,232.4,9.35,38),
    ('过街廊与文体楼',177.6,253.9,47.7,12.1))


def openings(a,s,j):
    wallobjs=[o for o in s.objects if o.type=='MESH' and 'classroom_block' in o and not o.hide_render]
    a.check('nine_visible_envelopes',sorted(o['classroom_block'] for o in wallobjs)==list(range(9)))
    kept={};counts=[];blocked=[]
    dg=bpy.context.evaluated_depsgraph_get()
    for i,(name,x,y,w,d) in enumerate(CORES):
        owner=next(o for o in s.objects if o.type=='MESH' and o.name.startswith('01 教学区') and name in o.name)
        wall=next((o for o in wallobjs if o['classroom_block']==i),None)
        if not wall:continue
        if owner not in kept:kept[owner]=BVHTree.FromObject(owner,dg)
        shell=BVHTree.FromObject(wall,dg)
        mesh=owner.data;center=(x-150,213-y);size=(w,d);samples=set()
        for poly in mesh.polygons:
            m=mesh.materials[poly.material_index]
            if m is None or '@' not in m.name or len(poly.vertices)!=4:continue
            coords=[mesh.vertices[k].co for k in poly.vertices]
            lo=min(v.z for v in coords);hi=max(v.z for v in coords)
            if not 1.<hi-lo<3.5:continue
            for axis in (0,1):
                sign=1 if poly.normal[axis]>0 else -1;u=1-axis
                if poly.normal[axis]*sign<.999:continue
                n=center[axis]+sign*size[axis]*.5
                if abs(poly.center[axis]-n)>.075 or abs(poly.center[u]-center[u])>size[u]*.5:continue
                left=min(v[u] for v in coords);right=max(v[u] for v in coords)
                if right-left<.7:continue
                samples.add((axis,sign,round(left,3),round(right,3),round(lo,3),round(hi,3)))
        for axis,sign,left,right,z0,z1 in sorted(samples):
            n=center[axis]+sign*size[axis]*.5;u=left+.419*(right-left)
            def pt(value,z):return (value,u,z) if axis==0 else (u,value,z)
            inward=((-sign,0,0) if axis==0 else (0,-sign,0))
            p=pt(n-sign*.014,z0+.468*(z1-z0))
            clear=all(bvh.ray_cast(p,inward,.65)[0] is None for bvh in (kept[owner],shell))
            solid=shell.ray_cast(pt(n+sign*.35,z1+.20),inward,.70)[0] is not None
            if not clear or not solid:blocked.append([i,axis,sign,round(u,2),round(z0,2),clear,solid])
        counts.append(len(samples))
    a.check('through_windows_and_positive_masonry_controls',len(counts)==9 and min(counts)>=40 and not blocked,
        {'failed_count':len(blocked),'first_ten':blocked[:10]})
    a.metrics['openings']={'count_by_building':counts,'tested':sum(counts),'failed':len(blocked)}


def interiors(a,s,j):
    # Verify the linked mesh objects themselves, not only the build report.
    desks=[o for o in s.objects if o.type=='MESH' and o.name.startswith('教室 · 排列课桌椅') and not o.hide_render]
    bulbs=[o for o in s.objects if o.type=='LIGHT' and o.name.startswith('教室 ·') and not o.hide_render and o.data.type=='AREA']
    roomdetail=[o for o in s.objects if o.type=='MESH' and o.name.startswith('教室 · 窗帘与教室构造') and not o.hide_render]
    a.check('every_desk_room_is_lit',len(desks)>0 and len(desks)==len(bulbs))
    a.check('linked_desks_with_wood_seat_and_steel',0<len({o.data for o in desks})<len(desks) and all(
        all(any(key in m.name for m in o.data.materials if m) for key in ('桌板','钢脚','椅面'))
        and len(o.data.polygons)>100 for o in desks))
    mats={mat for o in roomdetail for mat in o.data.materials if mat}
    a.check('nine_fitted_buildings_with_rooms_and_curtains',len(roomdetail)==9 and all(
        any(p in m.name for m in mats) for p in ('窗帘','地面','黑板','荧光管','顶棚')))
    tubes=[m for m in mats if '荧光管' in m.name]
    for m in tubes:
        out=output_node(m.node_tree,'ShaderNodeOutputMaterial')
        bs=incoming(out.inputs['Surface'],'ShaderNodeBsdfPrincipled') if out else None
        bb=incoming(bs.inputs['Emission Color'],'ShaderNodeBlackbody') if bs else None
        a.check('fluorescent_4500K_emission',bool(bb and abs(bb.inputs['Temperature'].default_value-4500)<1 and bs.inputs['Emission Strength'].default_value>0))
    lmodes=[]
    for light in {ob.data for ob in bulbs}:
        out=output_node(light.node_tree,'ShaderNodeOutputLight') if light.use_nodes else None
        em=incoming(out.inputs['Surface'],'ShaderNodeEmission') if out else None
        bb=incoming(em.inputs['Color'],'ShaderNodeBlackbody') if em else None
        if bb is not None:
            mode='blackbody';valid=abs(bb.inputs['Temperature'].default_value-4000)<1
        else:
            mode='linear_rgb';valid=all(abs(actual-nom)<.035 for actual,nom in zip(light.color,(1.,.66,.40))) and light.get('color_temperature_K')==4000
        a.check('illuminant_4000K '+light.name,valid and light.energy>0)
        lmodes.append(mode)
    a.metrics['interior']={'furnished_rooms':len(desks),'area_lights':len(bulbs),'tube_materials':len(tubes),'area_spectrum':lmodes}


def vegetation(a,s,j):
    # Follow collection instances to the actual renderable modifiers and leaf meshes.
    collections=set()
    def visit(col):
        if col is None or col in collections or col.hide_render:return
        collections.add(col)
        for child in col.children:visit(child)
        for ob in col.objects:
            if not ob.hide_render and ob.instance_type=='COLLECTION':visit(ob.instance_collection)
    visit(s.collection)
    objects={o for c in collections for o in c.objects if not o.hide_render}
    groups={m.node_group for o in objects for m in o.modifiers if m.type=='NODES' and m.show_render and m.node_group}
    palettes=set();leafgroups=set();pointcounts=[];leaves=0
    for group in groups:
        out=output_node(group,'NodeGroupOutput')
        inst=incoming(out.inputs['Geometry'],'GeometryNodeInstanceOnPoints') if out and out.inputs.get('Geometry') else None
        if not inst:continue
        info=incoming(inst.inputs['Instance'],'GeometryNodeObjectInfo');ob=info.inputs['Object'].default_value if info else None
        a.check('leaf_instance_source '+group.name,bool(ob and ob.type=='MESH' and len(ob.data.polygons)>4 and len(ob.data.uv_layers)>0))
        a.check('leaf_orientation_scale_fields '+group.name,all(incoming(inst.inputs[k],'GeometryNodeInputNamedAttribute') for k in ('Rotation','Scale')))
        if ob and ob.type=='MESH':palettes.update(m for m in ob.data.materials if m)
        leafgroups.add(group)
    for ob in objects:
        if ob.type!='MESH' or not any(m.type=='NODES' and m.node_group in leafgroups for m in ob.modifiers):continue
        if '落叶' in ob.name:leaves+=len(ob.data.vertices)
        pointcounts.append(len(ob.data.vertices))
    for m in palettes:
        out=output_node(m.node_tree,'ShaderNodeOutputMaterial')
        nodes=used_nodes(out.inputs['Surface']) if out else set()
        a.check('translucent_veined_leaf '+m.name,all(any(n.bl_idname==k for n in nodes) for k in
            ('ShaderNodeBsdfTranslucent','ShaderNodeBump','ShaderNodeValToRGB')))
    a.check('instanced_species_and_ground_leaves',len(leafgroups)>=5 and len(palettes)>=5 and leaves>0 and sum(pointcounts)>1000)
    a.metrics['botany']={'rendered_leaf_graphs':len(leafgroups),'leaf_materials':len(palettes),
        'prototype_points':sum(pointcounts),'fallen_leaf_points':leaves}


def south_cameras(a,s,j):
    import sys
    sys.path.insert(0,str(Path(__file__).resolve().parent))
    from south_route import ground_at
    height=ground_at(s);records=[];initial=s.frame_current
    a.check('south_components',sum(o.name.startswith('南门区 · ') and o.type=='MESH' for o in s.objects)>=4)
    a.check('south_ranges',len(j['south_shots'])==6 and len(j['south_preview_frames'])==6)
    try:
        for i,(spec,mid) in enumerate(zip(j['south_shots'],j['south_preview_frames']),1):
            key=f"S{i:02} · "+spec['name']
            camera=s.objects[key];d=camera.data
            a.check(key+' optics',d.lens==spec['lens_mm'] and d.lens in (28,50)
                    and d.dof.use_dof and 2.8<=d.dof.aperture_fstop<=4 and d.dof.focus_object is not None)
            heights=[]
            for f in (spec['start'],mid,spec['end']):
                s.frame_set(f);p=camera.matrix_world.translation
                h=p.z-height(p.x+150,213-p.y)
                heights.append(round(h,4))
                a.check(key+' grade '+str(f),abs(h-1.65)<.025,round(h,4))
            records.append(dict(shot=key,frame=mid,height_m=heights))
    finally:s.frame_set(initial)
    a.metrics['south']=records

def chengda(a,s,j):
    a.check('auditorium seats',sum(o.name.startswith('成达楼 · 折椅') for o in s.objects)==168)
    a.check('auditorium lights',sum(o.type=='LIGHT' and o.name.startswith('报告厅 · 嵌灯') for o in s.objects)==10)
    # Sample three clear vertical paths below the coffered ceiling. A thin web
    # model slab across the room is enough to block all of its lights.
    world=bpy.context.evaluated_depsgraph_get()
    root=s.objects['成达楼 · 报告厅定位点']
    for x,y in ((-1.4,-.1),(5.6,1.9),(-8.4,-1.1)):
        source=root.matrix_world@Vector((x,y,2.326))
        hit,pt,n,i,o,m=s.ray_cast(world,source,Vector((0,0,1)),distance=4.3)
        z=pt.z-root.matrix_world.translation.z
        a.check('clear auditorium volume '+str(x),hit and 5.45<z<6.08,[o.name if hit else '',round(z,3)])
    metrics=[];initial=s.frame_current
    try:
        for i,spec in enumerate(j['chengda_shots'],1):
            name=f"C{i:02} · "+spec['name']
            ob=s.objects[name];d=ob.data
            a.check(name+' optics',d.lens==spec['lens_mm'] and d.dof.use_dof and 2.8<=d.dof.aperture_fstop<=4)
            heights=[]
            for frame in (spec['start'],j['verify_frames'][i-1],spec['end']):
                s.frame_set(frame);pt=ob.matrix_world.translation
                hit,point,n,face,surface,mat=s.ray_cast(world,pt,Vector((0,0,-1)),distance=1.98)
                heights.append(round(pt.z-point.z,4) if hit else -1.)
                a.check(name+' surface '+str(frame),hit and n.z>.82 and abs(heights[-1]-1.65)<.025,
                        [surface.name if hit else '',heights[-1]])
            a.check(name+' eye height',all(abs(h-1.65)<.025 for h in heights),heights)
            metrics.append(dict(name=name,above_grade_m=heights))
    finally:s.frame_set(initial)
    a.metrics['chengda_study']=metrics

def photographic_revision(a,s,j):
    objs=[o for o in s.objects if o.type=='MESH' and not o.hide_render]
    def find(name):return next(o for o in objs if name in o.name)
    def mats(o):return [m for m in o.data.materials if m]
    def used(o):return {o.data.materials[p.material_index].name for p in o.data.polygons}
    def count(o,name):
        slots={i for i,m in enumerate(o.data.materials) if m and name in m.name}
        return sum(p.material_index in slots for p in o.data.polygons)
    pond=json.loads(s['pond_v2'])
    hill=[o for o in objs if '棕榈须干与掌状叶' in o.name]
    text=[o.get('inscription') for o in objs if len(o.data.polygons)>12 and o.get('inscription')]
    data={'cloud_spans':{},'raft':{k:v for k,v in pond.items() if k.startswith('raft')},
          'ashlars':pond['bank_ashlars'],'reeds':pond['bank_reed_clumps'],'palms':len(hill),
          'campus':json.loads(s['sdz_campus_v2_metrics'])}
    a.metrics['photo_revision']=data
    # Test actual saved holes, independently of the builder. Take the longest
    # edge of each coping top as its tangent and cast through both reveals.
    for label,expected in [('卵石拱桥与长圆孔栏',12),('米色条石驳岸',312)]:
        ob=find(label);me=ob.data;tree=raw_tree(ob);spans=clear=positive=0
        slots={i for i,m in enumerate(me.materials) if m and 'agedcap' in m.name}
        for face in me.polygons:
            if face.material_index not in slots or face.normal.z<.89:continue
            pts=[ob.matrix_world@me.vertices[i].co for i in face.vertices]
            edge=max((p-q for p,q in zip(pts,pts[1:]+pts[:1])),key=lambda v:v.length)
            side=Vector((-edge.y,edge.x,0)).normalized()
            centre=sum(pts,Vector())*.25-Vector((0,0,.460))
            spans+=1
            for sign in (-1,1):
                hit=tree.ray_cast(centre+edge*(.25*sign)-side*.147,side,.294)[0]
                clear+=hit is None
            positive+=tree.ray_cast(centre-side*.147,side,.294)[0] is not None
        data['cloud_spans'][label]=dict(spans=spans,clear_probe_rays=clear,solid_centres=positive,apertures=spans+positive)
        a.check(label+' physical openings',spans==expected and clear==expected*2 and positive==(0 if expected==12 else 184),data['cloud_spans'][label])
    a.check('no inherited boulders or old east bridge',not any('临水叠石与岩隙' in o.name or o.name=='06 南苑｜环青桥' for o in objs))
    a.check('five stone inscription meshes',all(t in text for t in ('丹阳市文物保护单位','环青桥','年代：','公布日期 1999年','丹阳市人民政府立')))
    a.check('lotus pedestal carved faces',len(find('莲瓣须弥座').data.polygons)>250)
    raft=find('青蓝网格植生浮岛')
    a.check('planted floating bed',count(raft,'float')>=2500 and count(raft,'leaf')>18000 and count(raft,'reed')>15000)
    a.check('life ring alternate colours',all(count(find('岸栏救生圈'),k)>15 for k in ('orange','tape')))
    water=next(m for m in bpy.data.materials if m.get('sdz_role')=='pond' and m.users)
    vol=output_node(water.node_tree,'ShaderNodeOutputMaterial').inputs['Volume']
    scatter=incoming(vol,'ShaderNodeVolumeScatter')
    a.check('additive pond media',bool(incoming(vol,'ShaderNodeAddShader') and incoming(vol,'ShaderNodeVolumeAbsorption') and scatter))
    a.check('depth-varying scatter',bool(scatter and incoming(scatter.inputs['Density'],'ShaderNodeMapRange')))
    for key in ('卵石拱桥与长圆孔栏','拼花卵石与亭基'):
        o=find(key);m=next(m for m in mats(o) if m.get('sdz_finish')=='flower_pebble')
        out=output_node(m.node_tree,'ShaderNodeOutputMaterial')
        a.check('mosaic bump and displacement '+key,bool(m.displacement_method=='BOTH'
            and incoming(out.inputs['Surface'],'ShaderNodeBump') and incoming(out.inputs['Displacement'],'ShaderNodeDisplacement')
            and incoming(out.inputs['Surface'],'ShaderNodeTexVoronoi') and m.name in used(o)))
    gallery=find('方柱金槽、榫架与绿格坐凳')
    a.check('inlaid gallery posts',count(gallery,'山景 · slot')>=72 and count(gallery,'山景 · grille')>100)
    a.check('terrazzo seats and corridor',all(any(m.get('sdz_finish')=='terrazzo' and m.name in used(o) for m in mats(o))
        for o in [gallery,find('南廊与西侧开敞楼梯间'),find('乳白通风方台')]))
    a.check('dark tiled roofs',sum('灰筒瓦与暗木椽' in o.name for o in objs)==3)
    a.check('winged stone and red tile base',len(find('昂首张口、翼饰').data.polygons)>800 and count(find('暗红釉砖基座'),'山景 · brick')>=24)
    a.check('palm skirts and trunk fibres',len(hill)==14 and all(count(o,'山景 · dry')>16 and count(o,'山景 · fiber')>16 for o in hill))
    a.check('white stair guards and hill sign',sum('山径白石双横栏' in o.name for o in objs)>=4 and '笔架山' in text)
    stair=find('横向大阶与石压顶');portal=find('银灰砖门架与跨路通廊')
    a.check('uninterrupted stair cheek',not any(t in n for n in used(stair) for t in ('宣传红','橱窗蓝','海报纸'))
            and count(stair,'米黄石材')>5)
    for ob,part in ((stair,'银灰釉面'),(portal,'银灰釉面'),(find('南廊与西侧开敞楼梯间'),'暖白小方砖')):
        tile=next(m for m in mats(ob) if part in m.name)
        group=next(n.node_tree for n in tile.node_tree.nodes if n.type=='GROUP')
        brick=next(n for n in group.nodes if n.type=='TEX_BRICK')
        bs=next(n for n in tile.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
        w,h=[brick.inputs[k].default_value for k in ('Brick Width','Row Height')]
        a.check('small glazed square tiles '+ob.name,.05<w<.11 and abs(w-h)<1.e-6 and tile.name in used(ob)
                and bs.inputs['Coat Weight'].default_value>.10 and any(n.type=='BUMP' for n in group.nodes))
    a.check('stainless top rail over portal',sum(13.378<v.co.z<13.466 and -225.05<v.co.y<-224.85 for v in portal.data.vertices)>220)
    words=sorted((o.get('fire_stencil'),o['inscription']) for o in objs if 'fire_stencil' in o)
    a.check('four road stencil meshes',''.join(ch for _,ch in words)=='消防通道')
    tower=find('米灰横窗与屋顶透空');annex=find('白色平顶附楼')
    a.check('9 upper storeys above two-storey base',tower['ribbon_storeys']+tower['podium_storeys']==11 and 39<tower.dimensions.z+8.15<43)
    a.check('white annexe two levels and rooflights',annex['storeys']==2 and annex['rooflights']==4 and 9.5<annex['roof_m']<11)
    for title in ['文昌楼','体育馆']:a.check('letters '+title,all(ch in text for ch in title))
    wall=find('文昌楼西入口');tube=raw_tree(wall)
    def hit(y,z):return tube.ray_cast((149.61-150,213-y,z),(1,0,0),.41)[0] is not None
    a.check('open round reveal in tiled wall',not hit(252.25,13.81) and hit(253.69,13.77))
    gym=find('体育馆南入口')
    a.check('gym divided green glass and steps',count(gym,'湖绿镀膜玻璃')>=200 and count(gym,'褐红马赛克')>210)
    a.check('courtyard terrazzo platforms',count(find('乳白通风方台'),'乳白预制方台')>=36)
    a.check('reproducible reference cameras',len({o.get('detail_key') for o in s.objects if o.type=='CAMERA' and o.get('detail_key')})>=12)
    a.check('unobserved hall position disclosed','待确认' in s.get('成达楼定位说明',''))


def field_revision(a,s,j):
    objs=[o for o in s.objects if o.type=='MESH' and not o.hide_render]
    def find(text):return next(o for o in objs if text in o.name)
    def polygons(o,key):
        slots={i for i,m in enumerate(o.data.materials) if m and key in m.name}
        return sum(f.material_index in slots for f in o.data.polygons)
    def ztest(tree,x,y,origin=20.):
        p=tree.ray_cast((x-150,213-y,origin),(0,0,-1),origin+2)[0]
        return round(p.z,4) if p is not None else -99.
    keys=sorted(o['detail_key'] for o in s.objects if o.type=='CAMERA' and o.get('detail_key'))
    a.metrics['details']=keys
    a.check('v3 reference views',len(keys)==len(set(keys)) and
            set('court truss canteen chengda_desks chengda_timber theatre curve art_wall art_north grandstand library xuesi sunken'.split())<=set(keys),keys)
    letters={o.get('inscription','').replace(' ','') for o in objs if len(o.data.polygons)>10}
    a.check('independent campus inscriptions',{'學思橋','图书馆','彩色梦想','音你而精彩','濂溪楼','澈澄理萬'}<=letters)
    deck=raw_tree(find('单拱、分道踏步和花心坡道'))
    ramp=[ztest(deck,91.33,y) for y in (301.42,305.70,306.99,310.15,313.76,316.33)]
    a.check('Xuesi rises then descends',ramp[0]<ramp[1]<ramp[2] and ramp[2]>1.04 and ramp[2]>ramp[3]>ramp[4]>ramp[5]>-.66,ramp)
    a.check('Xuesi arch clear below spring',deck.ray_cast((-62.41,213-308.4,.16),(1,0,0),6.)[0] is None)
    t=raw_tree(find('下沉扇台和弧阶'))
    stairs=[ztest(t,91.083,320.504+.391*i) for i in range(6)]
    a.check('six physical radial steps',all(abs(v-(-.533+.12*i))<.004 for i,v in enumerate(stairs)),stairs)
    a.check('recessed lights',polygons(find('下沉扇台和弧阶'),'学思 · lamp')==180)
    site={o['sdz_site_v3']:o for o in objs if 'sdz_site_v3' in o}
    a.check('stand including paired staircases',len(site['_stand'].data.polygons)>8000)
    a.check('stand steelwork',polygons(site['_canopy'],'网架钢管')>1000)
    a.check('fourteen basketball boards',polygons(site['_racks'],'白色篮板')==84)
    a.check('flags track and practice goals',all(len(site[k].data.polygons)>400 for k in ('_paint','_border','_minigoals')))
    a.check('independent library entry',s.get('sdz_library_v3_front',0)>10 and
            all(len(find(k).data.polygons)>1000 for k in ('双圆弧门墩','阅览桌与分格雨')))
    seats=[o['样段座位'] for o in objs if '样段座位' in o]
    a.check('Laixiu seven room fitout',len(seats)==7 and sum(seats)==245,seats)
    art=[o for o in objs if o.name.startswith('音美教学翼 ·')]
    a.check('separate four storey wing',len(art)==3 and all(o.get('楼层')==4 and o.location.x>40 and o.location.y<-70 for o in art))
    a.check('arts gallery and two-storey curved lobby',len(find('六边形展框').data.polygons)>800 and
            len(find('线槽与六张木桌').data.polygons)>2500 and sum('英文弧厅' in o.name for o in objs)==7)
    a.check('Chengda bilingual entrance',{'成达楼','CHENGDABUILDING','科创中心'}<=letters)
    a.check('Chengda facade and classroom section',s.get('成达楼替换旧连桥')==3 and
            sum(bool(o.get('chengda_facade')) for o in objs)==2)
    face=find('双柱门廊与格栅灯');ft=raw_tree(face)
    a.check('five recessed grilles',polygons(face,'格栅乳白灯')==5*16*6)
    a.check('stone drums flank entrance',all(ft.ray_cast((-8.,213-y,4.64),(-1,0,0),4.)[0] is not None
            for y in (103.35,112.33)) and ft.ray_cast((-8.,213-107.84,4.64),(-1,0,0),4.)[0] is None)
    thresholds=[ztest(ft,x,107.842,2.33) for x in (140.36,140.68,140.99,141.30)]
    a.check('four stone entrance risers',all(abs(z-(.704-.159*i))<.003 for i,z in enumerate(thresholds)),thresholds)
    glazing=raw_tree(find('黑框幕墙与对开门'))
    a.check('open doorway in curtain wall',glazing.ray_cast((-10.36,213-107.84,2.),(-1,0,0),3.)[0] is None and
            glazing.ray_cast((-10.36,213-104.23,2.),(-1,0,0),3.)[0] is not None)
    for k in ['借阅机','金鼎浮雕','卷铁栏杆','科创中心双扇木门']:
        a.check('foyer '+k,len(find(k).data.polygons)>80)
    floor=raw_tree(find('四层露台地面'))
    levels=[ztest(floor,x,107.813) for x in (115.57,123.,132.26)]
    a.check('paired turf decks and central aisle',all(abs(h-w)<.009 for h,w in zip(levels,[11.1,11.2,11.1])),levels)
    a.check('ten ventilated stone caps',polygons(find('乳白通风方台'),'乳白预制方台')==60)
    a.check('banner opposite west lawn','立志向勇拼搏笃行超越自我' in letters)
    a.check('terrace brace and guardrails',len(find('临操场三角斜撑').data.polygons)>400)
    a.check('two Chengda classroom meshes',sum(o.get('座位数',0)==32 and '倒扣椅数' in o for o in objs)==2)
    a.check('chairs up and storage bins',sum(o.get('倒扣椅数',0) for o in objs)>=20 and
            len(find('木地板、四联黑板与储物箱').data.polygons)>800)
    a.metrics['v3']={k:json.loads(s['sdz_'+k]) for k in
        ('library_v3_metrics','rooms_v3','art_v3','site_v3_built','terrace_v3','chengda_class_v3')}
    a.metrics['v3']['measured_m']=dict(xuesi=ramp,steps=stairs,entrance=thresholds,terrace=levels)


def extension_revision(a,s,j):
    # Measured on re-open, independent of builder state and source Python files.
    inventory=json.loads(s['sdz_field_v4'])
    modules='chengda_rooms dacheng wenchang dining gym service learning passages garden west_wings plaza woodland lanes chengda_extra library_side rear_yards corners side_stair water_lane inside_turn'.split()
    required={name+'_v4' for name in modules}
    a.check('all field modules',set(inventory)==required,sorted(inventory))
    garage=next(o for o in s.objects if o.type=='EMPTY' and 'V4 后勤' in o.name)
    lamps=[o for o in s.objects if o.type=='LIGHT' and o.parent==garage and not o.hide_render and o.data.energy>0]
    a.check('garage lamps present',len(lamps)==12,len(lamps))
    plates=[o for o in s.objects if o.type=='MESH' and any(n in o.name for n in ('周边城市衬景','总图｜场地与街廓','蓝底小场及球网'))]
    obstructions=[]
    for obj in plates:
        tree=raw_tree(obj)
        for lamp in lamps:
            p=lamp.matrix_world.translation
            if tree.ray_cast(p,(0,0,-1),2.3)[0] is not None:obstructions.append((obj.name,lamp.name))
        del tree
    a.check('clear from garage lights to parking strips',len(plates)>=3 and not obstructions,obstructions)
    obs=[o for o in s.objects if o.type=='MESH' and not o.hide_render and o.get('revision_module')]
    for name,record in inventory.items():
        group=[o for o in obs if o['revision_module']==name]
        totals=len(group),sum(len(o.data.polygons) for o in group)
        a.check('built geometry '+name,totals==(record['meshes'],record['faces']) and totals[1]>500,totals)
        a.check('materials and transforms '+name,all(o.data.materials and all(m for m in o.data.materials)
                and all(math.isfinite(v) for row in o.matrix_world for v in row)
                and abs(o.matrix_world.determinant())>1.e-9 for o in group))
    text={o.get('inscription') for o in obs if len(o.data.polygons)>6}
    for word in ['301','303','305','105','3F','4','ECOLOGICAL','胸藏文墨虚若谷 腹有诗书气自华','孔','子','许杏虎','智慧英语课程基地','Smart English Course Base','Like knows like']:
        a.check('legible field sign '+word,word in text)
    keys=json.loads(s['sdz_field_views'])
    cameras={o['detail_key']:o for o in s.objects if o.type=='CAMERA' and 'detail_key' in o}
    a.check('field coverage',len(keys)>=110 and len(cameras)==38+len(keys) and set(keys)<=set(cameras))
    for k in keys:
        o=cameras[k]
        if o.matrix_world.translation.z<-40:
            a.check('workbench sky and anchor '+k,o.matrix_world.translation.x>3800 and o.parent is not None
                    and o.parent.get('workbench_root') and (o.matrix_world.translation-o.parent.matrix_world.translation).length<36,k)
    close={}
    # Check for near obstructions with raw-mesh ray queries, including the
    # existing buildings behind the new work. No render-time data are changed.
    meshes=[o for o in s.objects if o.type=='MESH' and not o.hide_render and o.visible_camera and o.data.polygons]
    boxes=[]
    for o in meshes:
        pts=[o.matrix_world@Vector(p) for p in o.bound_box]
        boxes.append((o,[(min(r)-.46,max(r)+.46) for r in zip(*pts)]))
    for mesh,limits in boxes:
        nearby=[k for k in keys if all(lo<=v<=hi for v,(lo,hi) in zip(cameras[k].matrix_world.translation,limits))]
        if not nearby:continue
        tree=raw_tree(mesh)
        for k in nearby:
            o=cameras[k];loc=o.matrix_world.translation
            ray=o.matrix_world.to_quaternion()@Vector((0.,0.,-1.))
            p,_,_,dist=tree.ray_cast(loc,ray,.39)
            if p is not None:close[k]=(mesh.name,round(dist,3))
        del tree
    for k in keys:
        o=cameras[k]
        a.check('camera clearance '+k,k not in close and o.data.dof.focus_distance>.5 and o.data.clip_start<.1,close.get(k))
    roots=[o for o in s.objects if o.type=='EMPTY' and o.get('unit_key')]
    a.check('detached study roots',len(roots)>=18 and all(o.matrix_world.translation.z<-60 for o in roots),len(roots))
    a.metrics['v4']=dict(modules=inventory,views=keys,detached_views=sorted(k for k in keys if cameras[k].matrix_world.translation.z<-40),
                         camera_clearance_m=.39)


def main():
    audit=Audit()
    try:
        path=Path(__file__).resolve().with_name('job.json')
        job=json.loads(path.read_text(encoding='utf-8-sig'))
        scene=bpy.context.scene
        for section in (dataset,rendering,camera_cuts,light_and_post,optical_materials,finishes,openings,interiors,vegetation,south_cameras,chengda,photographic_revision,field_revision,extension_revision):
            audit.section=section.__name__;audit.sections[audit.section]=0
            try:section(audit,scene,job)
            except Exception as exc:audit.failed.append({'section':audit.section,'error':f'{type(exc).__name__}: {exc}'})
    except Exception as exc:audit.failed.append({'section':'load','error':str(exc)})
    report={'ok':not audit.failed,'file':Path(bpy.data.filepath).name,'checks':audit.sections,
            'failed':audit.failed,'metrics':audit.metrics}
    print('SDZ AUDIT '+json.dumps(report,ensure_ascii=True,separators=(',',':')),flush=True)
    if audit.failed:raise RuntimeError(f'Scene audit failed ({len(audit.failed)} checks); see SDZ AUDIT JSON above.')


if __name__=='__main__':main()
