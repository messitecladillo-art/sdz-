"""Runs inside Blender. A frame becomes visible to the staging worker only after a full PNG write."""
import sys,os,argparse,uuid,struct
from pathlib import Path
import bpy
root=Path(__file__).resolve().parent
sys.path.insert(0,str(root))
from settings import configure,gpu,compatible,JOB

def complete(p,w,h):
    if not p.is_file() or p.stat().st_size<80:return False
    with p.open('rb') as f:
        start=f.read(24);f.seek(-12,2)
        return (start[:8]==b'\x89PNG\r\n\x1a\n' and start[16:24]==struct.pack('>II',w,h)
                and f.read()==b'\x00\x00\x00\x00IEND\xaeB\x60\x82')

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--frames',required=True)
    ap.add_argument('--sequence',choices=['main','south','chengda'],default='main')
    ap.add_argument('--output',type=Path,required=True)
    ap.add_argument('--mode',choices=('animation','verify','still','preview'),required=True)
    ap.add_argument('--device',choices=('AUTO','CUDA','OPTIX'),default='AUTO')
    args=ap.parse_args(sys.argv[sys.argv.index('--')+1:])
    compatible()
    s=bpy.context.scene
    if s.get('sdz_build')!=JOB['job_id']:raise RuntimeError('Open campus_1640.blend built for this job')
    shots=JOB['shots']
    if args.sequence!='main':
        s.timeline_markers.clear()
        shots=JOB[args.sequence+'_shots']
        for k,spec in enumerate(shots,1):
            name=('S' if args.sequence=='south' else 'C')+f"{k:02} · "+spec['name']
            m=s.timeline_markers.new(name,frame=spec['start']);m.camera=s.objects[name]
    frames=list(dict.fromkeys(map(int,args.frames.split(','))))
    if not all(JOB['frame_start']<=f<=JOB['frame_end'] for f in frames):raise ValueError('Out-of-range frame')
    folder=args.output.resolve();folder.mkdir(parents=True,exist_ok=True)
    configure(s,args.mode);gpu(s,args.device)
    w,h=s.render.resolution_x,s.render.resolution_y
    for frame in frames:
        final=folder/f'f{frame:06d}.png'
        if complete(final,w,h):
            print('SDZ SKIP',final.name,flush=True);continue
        s.frame_set(frame)
        target=max((m for m in s.timeline_markers if m.frame<=frame),key=lambda m:m.frame).camera
        if s.camera!=target:s.camera=target
        shot=next(q for q in shots if q['start']<=frame<=q['end'])
        if s.camera is None or abs(s.camera.data.lens-shot['lens_mm'])>.001:
            raise RuntimeError('Camera lens does not match job at '+str(frame))
        # Scene marker cuts are hard edits. Avoid motion blur crossing a cut.
        s.render.use_motion_blur=args.mode=='animation' and all(frame not in (shot['start'],shot['end']) for shot in shots)
        part=folder/f'.sdz-{frame}-{uuid.uuid4().hex}.png'
        s.render.filepath=str(part)
        print('SDZ START',frame,s.camera.name,flush=True)
        result=bpy.ops.render.render(write_still=True)
        if 'FINISHED' not in result or not complete(part,w,h):
            raise RuntimeError(f'Incomplete frame {frame}')
        os.replace(part,final)
        print('SDZ READY',final.name,final.stat().st_size,flush=True)
if __name__=='__main__':main()
