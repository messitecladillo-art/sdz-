"""Four-storey teaching wing seen through the sports courts and the arts corridor."""
import bpy
from streetlife import Parts,mat
from south_east import Frame

FRAME=Frame(201.3,293.45,8.5)
VIEWS={
    'art_north':('音美教学翼 · 球场一侧', FRAME.point(8.9,-46.7,2.61),FRAME.point(.58,-6.4,8.48),22),
    'art_glazing':('音美教学翼 · 一楼外窗与墙面',FRAME.point(5.21,14.49,2.2),FRAME.point(1.53,6.04,2.47),27)
}


def prepare(s):
    # One-to-one replacement of the generic opaque block. Retain the old
    # cross-street building, now restored to normal classroom use.
    original=next(o for o in s.objects if o.type=='MESH' and '国际部 · 北翼' in o.name)
    bpy.data.objects.remove(original,do_unlink=True)


def finishes():
    m={}
    for key,col in {'tile':(.691,.681,.612),'band':(.393,.44,.488),
            'dark':(.025,.078,.074),'glass':(.215,.356,.338),
            'white':(.737,.741,.685),'metal':(.382,.409,.404),
            'base':(.296,.313,.313),'shade':(.068,.077,.080),
            'wood':(.293,.156,.075),'warm':(.55,.525,.445)}.items():
        m[key]=mat('音美楼 · '+key,col,.52 if key in ('dark','metal') else 0,.42)
    for key in ('tile','band'):
        m[key]['sdz_surface']='水洗面砖';m[key]['sdz_square_tile']=.074
    glass=m['glass'].node_tree.nodes.get('Principled BSDF')
    glass.inputs['Roughness'].default_value=.094
    glass.inputs['IOR'].default_value=1.465
    glass.inputs['Transmission Weight'].default_value=.94
    return m


def slab(b,m):
    b.box(0,0,.325,59.745,12.777,.646,m['base'])
    # Ground floor: leave the raised, display-lined part to art_v3.
    b.box(0,-1.55,.674,59.30,9.70,.06,m['warm'])
    for side in (-1,1):
        b.box(19.965*side,4.81,.679,18.93,3.02,.05,m['warm'])
        b.box(29.767*side,0,8.786,.266,12.28,16.336,m['tile'])
        for i in range(4):
            b.box(29.916*side,0,.704+4.05*i,.054,12.71,.241,m['band'])
    for i in (1,2,3,4):
        z=.704+4.05*i
        b.box(0,0,z-.092,59.41,12.391,.184,m['warm'])
    b.box(0,0,16.942,59.78,12.722,.076,m['base'])
    b.box(0,6.27,17.181,59.84,.175,.414,m['tile'])
    for i in range(4):
        z=.704+4.05*i
        for x in (-26,-18,-10,-2,6,14,22):
            if not i and abs(x)<11:continue
            b.box(x,-1.40,z+1.914,.111,9.14,3.828,m['white'])
        if i:b.box(0,3.20,z+1.914,59.36,.138,3.828,m['white'])
        for j in range(-6,7):
            x=j*4.15
            if not i and abs(x)<11:continue
            b.box(x,4.58,z+3.723,1.3,.134,.066,m['white'])
    # Long two-person worktables in the studios behind the exhibition wall.
    for x0 in (-7.,0.,7.):
        for j in range(3):
            for k in range(2):
                x=x0+(k-.5)*2.45;y=-3.93+j*2.22
                b.box(x,y,1.472,2.05,.91,.053,m['wood'])
                for a in (-.861,.861):
                    for c in (-.308,.308):b.box(x+a,y+c,1.076,.048,.048,.744,m['metal'])
                for a in (-.51,.51):
                    b.box(x+a,y+.64,1.173,.45,.435,.047,m['wood'])
                    for u in (-.175,.175):
                        b.box(x+a+u,y+.64,.929,.039,.326,.45,m['dark'])


def court(b,m):
    # P106/P329 and P178–P061: continuous clerestory, paired rain pipes
    # and alternating piers. Do not apply portraits or text as textures.
    count=13;pitch=54.6/count
    for j in range(4):
        z=.704+j*4.05
        left=-27.30
        for side in (-1,1):
            b.box(side*28.6,6.265,z+2.025,2.60,.270,4.05,m['tile'])
            b.box(side*28.60,6.406,z+.141,2.57,.035,.282,m['band'])
        for i in range(count):
            x=left+(i+.5)*pitch
            def rect(off,a,d,width,key,y=6.306,th=.098):
                b.box(x+off,y,z+(a+d)*.5,width,th,d-a,m[key])
            sill=.046 if not j else .965
            head=2.769 if not j else 2.901
            rect(0,0,sill,pitch-.008,'tile',6.278,.245)
            rect(0,3.485,4.05,pitch-.008,'tile',6.278,.245)
            rect(0,head,head+.17,pitch-.008,'band',6.286,.245)
            for a,d in ((sill,head),(head+.17,3.485)):
                for k in range(6):
                    w=(pitch-.25)/6;xc=(k-2.5)*w
                    rect(xc,a+.024,d-.024,w-.034,'glass',6.296,.011)
                    rect(xc+.5*w,a,d,.043,'dark')
                for h in (a,d):rect(0,h-.026,h+.026,pitch-.208,'dark')
                rect(-(pitch-.25)*.5,a,d,.043,'dark')
            # The band of opening lights on the upper corridors is visibly shorter.
            if j:rect(0,2.281,2.325,pitch-.238,'dark')
        for i in range(count+1):
            x=left+pitch*i
            b.box(x,6.292,z+2.025,.246,.252,4.05,m['tile'])
            if i%2==1:
                for dx in (-.064,.064):
                    b.tube((x+dx,6.50,z+.008),(x+dx,6.50,z+4.058),.044,m['white'],10)
                    for h in (.542,3.16):b.tube((x+dx,6.50,z+h),(x+dx,6.50,z+h+.049),.058,m['metal'],10)
    for i in range(4):
        b.box(.04,6.551+i*.307,.394-.134*i,36.41,.307,.482,m['warm'])
        b.box(.04,6.673+i*.307,.639-.134*i,36.416,.041,.011,m['base'])
    b.box(0,6.376,16.963,59.924,1.14,.164,m['white'])


def build(s):
    import art_north_v3,art_v3
    c=bpy.data.collections.new('24 音美教学翼 · 球场和课程基地之间');s.collection.children.link(c)
    s['音美教学翼定位说明']='P353 球场侧、P106 与 P329 内院侧、P155 与 V007 音美展墙相互比对，楼名未作推定。'
    m=finishes()
    for fn,label in [(slab,'四层楼板、工作室与内走廊'),(court,'内院南面绿框连窗与四级石阶'),(art_north_v3.make,'球场侧横窗、灰柱和屋面挑架')]:
        b=Parts();fn(b,m)
        ob=bpy.data.objects.new('音美教学翼 · '+label,b.mesh(label));c.objects.link(ob)
        ob.location=(FRAME.x-150,213-FRAME.y,0);ob.rotation_euler.z=-FRAME.ang
        ob['arch_no_bevel']=True;ob['楼层']=4
    art_v3.build(s)
    bpy.context.view_layer.update()
