"""Blender 4.3.2 Cycles settings shared by the builder, worker and audit."""
import bpy, math, json
from pathlib import Path

ROOT=Path(__file__).resolve().parent
JOB=json.loads((ROOT/'job.json').read_text(encoding='utf-8'))

def compatible():
    ver=tuple(map(int,JOB['blender_version'].split('.')))
    if bpy.app.version!=ver:
        raise RuntimeError(f"Expected Blender {ver}, got {bpy.app.version}")
    assert JOB['resolution']==[1920,1080] and JOB['samples']==384 and JOB['still_samples']==512
    assert len(set(JOB['verify_frames']))==3 and JOB['frame_start']==1 and JOB['frame_end']==288

def gpu(s, backend='AUTO'):
    prefs=bpy.context.preferences.addons['cycles'].preferences
    found={}
    for kind in ('CUDA','OPTIX'):
        try:
            prefs.compute_device_type=kind
            prefs.refresh_devices()
            found[kind]=[d.name for d in prefs.devices if d.type==kind]
        except (TypeError,RuntimeError):
            found[kind]=[]
    if backend=='AUTO':
        order=('CUDA','OPTIX') if any('A100' in d.upper() for d in found['CUDA']) else ('OPTIX','CUDA')
    else:
        order=(backend,)
    kind=next((x for x in order if found.get(x)),None)
    if not kind:
        raise RuntimeError(f'No compatible NVIDIA Cycles device. Requested {backend}. Available {found}. Check the runtime, libcuda and driver.')
    prefs.compute_device_type=kind
    prefs.refresh_devices()
    for dev in prefs.devices:dev.use=dev.type==kind
    s.cycles.device='GPU'
    print('SDZ GPU',kind,found[kind],flush=True)
    return kind

def configure(s,mode='animation'):
    s.unit_settings.system='METRIC'
    s.unit_settings.scale_length=1.
    s.unit_settings.length_unit='METERS'
    r=s.render;r.engine='CYCLES'
    r.resolution_x,r.resolution_y=JOB['preview_resolution'] if mode=='preview' else JOB['resolution']
    r.resolution_percentage=100
    r.pixel_aspect_x=r.pixel_aspect_y=1.
    r.fps=JOB['fps'];r.fps_base=1
    r.image_settings.file_format='PNG';r.image_settings.color_mode='RGB';r.image_settings.color_depth=JOB['bit_depth'].__str__()
    r.image_settings.compression=30
    r.film_transparent=False;r.use_file_extension=True;r.use_overwrite=False;r.use_placeholder=False
    r.use_border=False;r.use_persistent_data=True;r.use_compositing=True;r.use_sequencer=False
    r.use_motion_blur=mode=='animation';r.motion_blur_shutter=.4
    r.filepath='//frames/f######'
    s.view_settings.view_transform='AgX';s.view_settings.look=JOB['look']
    s.view_settings.exposure=JOB['exposure'];s.view_settings.gamma=1
    s.frame_start=JOB['frame_start'];s.frame_end=JOB['frame_end'];s.frame_step=1
    c=s.cycles
    c.device='GPU';c.max_bounces=12;c.diffuse_bounces=4;c.glossy_bounces=4
    c.transmission_bounces=12;c.transparent_max_bounces=16;c.volume_bounces=2
    c.sample_clamp_direct=0.;c.sample_clamp_indirect=10.
    c.use_adaptive_sampling=True;c.adaptive_threshold=.01;c.adaptive_min_samples=8
    c.samples=JOB[dict(animation='samples',verify='still_samples',still='still_samples',preview='preview_samples')[mode]]
    c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.denoising_input_passes='RGB_ALBEDO_NORMAL'
    c.denoising_prefilter='ACCURATE';c.use_auto_tile=False
    c.seed=1408;c.use_animated_seed=False
    if hasattr(c,'denoising_use_gpu'):c.denoising_use_gpu=False
    if hasattr(c,'use_light_tree'):c.use_light_tree=True
    s.view_layers[0].cycles.denoising_store_passes=True
    print('SDZ PROFILE',mode,c.samples,r.resolution_x,r.resolution_y,flush=True)
