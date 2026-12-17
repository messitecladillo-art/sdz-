"""West sports stand, rubber track and ball courts, from the December reference set.

P039/055/092/229/286 establish the west stand, P109/286/368 fix the flag
on the EAST grass margin. The survey footprint and the occupied-school
programme are retained. Depths, tread count and the small goal stations
are estimates. Coordinates use metres east, south, up.
"""
from math import sin, cos, pi, hypot
import json

Y = 160.70
VIEWS = {
    'grandstand': ('体育馆西面 · 主席台与双侧阶梯',(230.4,160.15,1.62),(258.35,160.7,7.58),20.5),
    'trackside': ('东直道 · 旗杆与弯道',(251.93,189.1,2.04),(236.85,148.12,8.18),20.3),
    'backboard': ('篮球场 · 绿架白板',(251.79,258.25,1.65),(245.85,263.1,2.0),23.5),
    'canopy': ('主席台 · 悬挑网架',(250.59,175.29,2.1),(254.66,162.05,5.18),19.2),
}
RACKS = [(x,250.9) for x in (213.8,229.8,245.8,261.8,277.8)] + [(x,218.9) for x in (261.8,277.8)]
FLAG = (239.02,171.05)


def front(t):
    return 258.11+.78*(t/16.5)**2


def prepare(s):
    """Strip only the former west canopy and stands, retaining the south v2 entry."""
    if s.get('sdz_site_v3_prepared'): return
    from campus_v2 import _src_parts
    from laixiu import erase
    def get(key):
        return next(o for o in s.objects if o.type=='MESH' and key in o.name)
    def trim(key,pick):
        ob=get(key)
        ids=[k for part,a,b in _src_parts(ob.data) if pick(a,b) for k in part]
        if not ids: raise ValueError('未匹配旧构件 '+key)
        erase(ob,ids)
        return len(ids)
    removed={}
    removed['馆西原看台、假窗、雨篷']=trim('体育馆与看台',lambda a,b:
        247.9<a[0]<259.16 and b[0]<260.03 and a[1]>137.50 and b[1]<183.90)
    removed['旧球架']=trim('七片篮球场与钢制球架',lambda a,b:b[2]>.19)
    removed['南弯道旧实线']=trim('跑道和两端延伸直道',lambda a,b:
        a[0]>240.45 and abs(a[1]-187.55)<.002 and abs(b[1]-219.25)<.002 and b[0]-a[0]<.12)
    removed['旧短栏']=trim('环冠高杆灯与栏杆',lambda a,b:b[2]<1.32 and
        (a[1]>232.32 or a[0]>252.08))
    # The clock building appears *behind* the pole when looking west from
    # the grandstand. P055 places its base south of the stage centreline.
    ob=get('田径场｜升旗设施')
    ob.location.x+=FLAG[0]-171.45
    ob.location.y-=FLAG[1]-143.0
    # Keep the existing English raised lettering and bend it to the shallow
    # convex face. The mesh local X axis runs south and Z projects west.
    sign=get('GYMNASIUM')
    sign.scale.x*=26.2/31.7
    sign.scale.y*=1.02/.89
    sign.location.x=front(0)-150-.067
    sign.location.z=14.45
    for v in sign.data.vertices:
        v.co.z-=(front(v.co.x*sign.scale.x)-front(0))/sign.scale.z
    sign.data.update()
    s['sdz_site_v3_prepared']=json.dumps(removed,ensure_ascii=False)


def _palette():
    from streetlife import mat
    m={}
    def add(key,name,rgb,metal=0.,rough=.52):
        m[key]=mat('体育区实拍 · '+name,rgb,metal,rough)
    add('tile','浅杏小面砖',(.499,.329,.246))
    add('step','看台立面小砖',(.51,.344,.259))
    add('stone','磨砂混凝土踏面',(.355,.31,.268))
    add('al','旧铝合金',(.492,.508,.491),.65,.31)
    add('steel','不锈钢细栏',(.456,.467,.45),.81,.225)
    add('iron','黑漆栏杆',(.026,.033,.033),.60,.41)
    add('truss','网架钢管',(.368,.252,.199),.42,.47)
    add('pane','西面排窗',(.105,.153,.182),.21,.24)
    add('slat','垂帘暗格',(.161,.187,.193),.12,.31)
    add('dark','门洞暗部',(.026,.031,.032))
    add('ivory','旧白铝板',(.641,.661,.68),.38,.38)
    add('jade','球架绿漆',(.047,.284,.091),.36,.358)
    add('board','白色篮板',(.799,.817,.78),.13,.35)
    add('red','篮圈红漆',(.575,.079,.027),.42,.34)
    add('net','篮网红绳',(.213,.033,.022))
    add('cord','球门网绳',(.464,.49,.395))
    add('line','直道白漆',(.79,.756,.655))
    add('ochre','直道黄漆',(.761,.475,.095))
    add('sign','金铜奖牌',(.537,.342,.113),.56,.347)
    for key in ('tile','step'):
        m[key]['sdz_surface']='水洗面砖'
        m[key]['sdz_square_tile']=.06
    m['stone']['sdz_surface']='天然石材'
    return m


def _finish_fields(s,m):
    """Local material slots only. Keep the 2018/19 red aprons and shot sectors."""
    from streetlife import mat
    def rubber(name,rgb,scale=13.0,contrast=.78):
        a=mat('体育区实拍 · '+name,rgb,0,.61)
        nt=a.node_tree
        bs=nt.nodes.get('Principled BSDF')
        pos=nt.nodes.new('ShaderNodeNewGeometry');pos.location=(-800,120)
        n=nt.nodes.new('ShaderNodeTexNoise');n.location=(-585,120)
        n.inputs['Scale'].default_value=scale
        n.inputs['Detail'].default_value=5.
        nt.links.new(pos.outputs['Position'],n.inputs['Vector'])
        ramp=nt.nodes.new('ShaderNodeValToRGB');ramp.location=(-327,180)
        for el,at,fac in zip(ramp.color_ramp.elements,(.265,.735),(contrast,2-contrast)):
            el.position=at;el.color=(*(v*fac for v in rgb),1.)
        nt.links.new(n.outputs[0],ramp.inputs[0])
        nt.links.new(ramp.outputs[0],bs.inputs['Base Color'])
        grain=nt.nodes.new('ShaderNodeTexNoise');grain.location=(-565,-160)
        grain.inputs['Scale'].default_value=235. if scale>1 else 49.
        nt.links.new(pos.outputs['Position'],grain.inputs['Vector'])
        bump=nt.nodes.new('ShaderNodeBump');bump.location=(-282,-138)
        bump.inputs['Strength'].default_value=.27
        bump.inputs['Distance'].default_value=.002 if scale>1 else .011
        nt.links.new(grain.outputs[0],bump.inputs['Height'])
        nt.links.new(bump.outputs[0],bs.inputs['Normal'])
        return a
    red=rubber('红色塑胶面层',(.405,.108,.075),7.6)
    green=rubber('球场绿色面层',(.113,.249,.122),2.8)
    blue=rubber('球场蓝色缓冲带',(.028,.136,.334),4.8)
    peripheral=rubber('外围青绿塑胶',(.065,.209,.161),4.4)
    lawn=rubber('天然草坪斑驳',(.236,.283,.081),.245,.35)
    slots={'#B86457':red,'#B16053':red,'#719882':green,'#C57C72':red,
           '#BA7F73':red,'#B17B70':red,'#6F778B':blue,'#627B70':peripheral}
    for k in ('91A074','96A477','8D9B70','99A679','9CA87D','87986C'):
        slots['#'+k]=lawn
    for o in s.objects:
        if o.type!='MESH' or not o.name.startswith(('球场｜','田径场｜')): continue
        me=o.data
        for i,old in enumerate(me.materials):
            if old and old.name.upper() in slots: me.materials[i]=slots[old.name.upper()]
        if '草地足球场' in o.name:
            # The outer zone beyond the south long-jump strip is green in P203/P232.
            me.materials.append(peripheral)
            for f in me.polygons:
                if me.materials[f.material_index]==red and len(f.vertices)>35 and all(
                        213-me.vertices[j].co.y>187.4 for j in f.vertices):
                    f.material_index=len(me.materials)-1
        if '跑道和两端延伸直道' in o.name:
            # Keep paint close to the rubber so eye-height views have no
            # visible air gap under the dashed prolongation of each lane.
            levels={.092:.100,.103:.102,.118:.104,.119:.104,.122:.1045,.125:.105}
            for v in me.vertices:
                v.co.z=levels.get(round(v.co.z,3),v.co.z)
        if '七片篮球场' in o.name:
            # P275, P353. The red keys project over the blue perimeter strip.
            heights={.09:.134,.116:.137,.131:.139,.152:.141}
            for v in me.vertices:
                if abs(v.co.z-.09)<.001 and 213-v.co.y>267.15: v.co.y+=1.76
                v.co.z=heights.get(round(v.co.z,3),v.co.z)
        me.update()
    m['blue']=blue
    m['outer']=peripheral


def _rail(b,m,x0,y0,z0,x1,y1,z1,h=.98,gap=.135):
    length=hypot(x1-x0,y1-y0); n=max(2,round(length/gap))
    for i in range(n+1):
        t=i/n;x=x0+t*(x1-x0);y=y0+t*(y1-y0);z=z0+t*(z1-z0)
        b.tube((x,y,z-.015),(x,y,z+h),.023 if i in (0,n) or i%11==0 else .012,m['steel'],6)
    b.tube((x0,y0,z0+h),(x1,y1,z1+h),.034,m['steel'],9)


def _west(b,m):
    # 16 bays with 3 horizontal courses. P092 shows recessed glazed ends
    # and broad unbroken corner piers either side of the shallow bow.
    for k in range(16):
        a=-16.5+33*k/16;d=a+33/16
        xa,xd=front(a),front(d)
        def segment(x0,x1,z,depth,height,material):
            # Plan winding east then south, with the western face nearest the field.
            pts=[(x0,Y+a),(x0+depth,Y+a),(x1+depth,Y+d),(x1,Y+d)]
            b.add([(x,y,h) for h in (z,z+height) for x,y in pts],
                  [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],material)
        segment(xa,xd,3.45,1.19,5.27,m['tile'])
        segment(xa,xd,12.66,1.2,3.54,m['tile'])
        for j in range(3):
            segment(xa+.061,xd+.061,8.72+j*1.313,.12,1.312,m['pane' if (j+k)%3 else 'slat'])
        for j in range(4):
            segment(xa-.027,xd-.027,8.675+j*1.313,.147,.059,m['al'])
        if k%4 in (1,2):
            b.box((xa+xd)/2-.014,Y+(a+d)/2,9.38,.089,.054,1.30,m['al'])
        b.box(xa-.023,Y+a,10.69,.131,.061,3.98,m['al'])
    b.box(front(16.5)-.023,Y+16.5,10.69,.131,.061,3.98,m['al'])
    for side in (-1,1):
        b.box(258.83,Y+side*19.72,9.55,1.09,6.44,12.92,m['tile'])
        y=Y+side*12.69
        b.box(258.45,y,5.87,.105,2.07,.794,m['dark'])
        for q in (-1,0,1):b.box(258.39,y+q*1.017,5.87,.061,.048,.83,m['al'])
        for z in (5.479,6.265):b.box(258.39,y,z,.076,2.12,.046,m['al'])
        b.box(259.11,Y+side*10.84,2.41,.235,12.37,2.57,m['dark'])
        for j in range(12): b.box(258.974,Y+side*(5.1+j*1.04),2.58,.082,.05,1.94,m['al'])
    b.box(258.38,Y,4.33,1.98,9.81,4.57,m['tile'])


def _stand(b,m):
    # P039/P229. The only approaches to the rostrum run along its flanks.
    b.box(254.83,Y,1.29,7.43,11.30,2.43,m['step'])
    b.box(254.83,Y,2.539,7.46,11.37,.083,m['stone'])
    _rail(b,m,251.22,Y-5.61,2.577,251.22,Y+5.61,2.577)
    for side in (-1,1):
        win=Y+side*2.71
        b.box(251.102,win,1.426,.047,1.61,1.12,m['dark'])
        for i in range(11): b.box(251.064,win, .917+i*.102,.042,1.61,.023,m['al'])
        for i in range(6): b.box(251.044,win-.79+i*.316,1.428,.043,.022,1.12,m['al'])
        y=Y+side*6.37
        for j in range(16):
            h=(j+1)*.155
            b.box(251.205+(j+.5)*.305,y,.1+h/2,.305,1.439,h,m['stone'])
        b.box(257.31,y,1.328,2.45,1.44,2.46,m['stone'])
        _rail(b,m,251.25,Y+side*7.06,.22,256.07,Y+side*7.06,2.579,.96,.128)
        _rail(b,m,251.22,Y+side*5.57,2.577,254.09,Y+side*5.57,2.577)
        end=Y+side*29.34;start=Y+side*7.12
        mid=(start+end)/2;span=abs(end-start)
        for j in range(8):
            h=.69+j*.376
            x=250.68+j*.909
            b.box(x+.4545,mid,(h+.06)/2,.909,span,h-.06,m['step'])
            b.box(x+.439,mid,h+.025,.937,span+.019,.05,m['stone'])
        _rail(b,m,250.777,start,.74,250.777,end,.74)
        _rail(b,m,257.887,start,3.372,257.887,end,3.372)
        _rail(b,m,250.777,end,.74,257.887,end,3.372,.98,.13)
        # Low service-room enclosure behind the return, visible through the
        # opening below the external staircase in P398.
        b.box(258.43,Y+side*26.21,1.714,1.047,6.26,3.32,m['tile'])
        for j in (-1,1):
            b.box(258.964,Y+side*26.21+j*1.21,1.22,.044,1.03,2.27,m['ivory'])


def _canopy(b,m):
    # P039 shows a square-on-square space frame with offset chords,
    # no posts between the running track and front edge of the stage.
    x=251.08;y=Y-7.56;dx=1.85;dy=2.16
    b.box(x+3.74,Y,8.26,7.55,15.16,.32,m['al'])
    for j in range(14):
        b.box(x-.008,y+(j+.5)*dy/2,8.29,.076,dy/2-.012,.76,m['ivory'])
    for side in (-1,1):
        for i in range(7):
            b.box(x+.53+i*1.06,Y+side*7.576,8.29,1.047,.055,.76,m['ivory'])
        b.box(x+.41,Y+side*7.05,8.76,.34,.52,.23,m['iron'])
        b.box(x+.235,Y+side*7.05,8.76,.021,.407,.144,m['dark'])
        b.box(x+.42,Y+side*7.05,8.545,.127,.202,.30,m['iron'])
    for i in range(4):
        for j in range(7):
            node=(x+(i+.5)*dx,y+(j+.5)*dy,6.91)
            for u in (i,i+1):
                for v in (j,j+1):
                    b.tube(node,(x+u*dx,y+v*dy,8.135),.029,m['truss'],7)
            if i<3:b.tube(node,(node[0]+dx,node[1],node[2]),.031,m['truss'],7)
            if j<6:b.tube(node,(node[0],node[1]+dy,node[2]),.031,m['truss'],7)
            b.tube((node[0],node[1],6.847),(node[0],node[1],6.979),.066,m['al'],9)
            if i==3:b.tube(node,(258.81,node[1],6.91),.057,m['truss'],8)
    for k in range(8):b.tube((x,y+k*dy,8.093),(x+7.4,y+k*dy,8.093),.037,m['truss'],7)
    for k in range(5):b.tube((x+dx*k,y,8.093),(x+dx*k,y+15.12,8.093),.037,m['truss'],7)


def _racks(b,m):
    for cx,cy in RACKS:
        for side in (-1,1):
            base=cy-side*13.70
            post=base-.8*side;board=base+1.18*side
            rim=base+1.56*side
            b.box(cx,post,.152,.395,.434,.115,m['jade'])
            b.box(cx,post,1.988,.197,.229,3.63,m['jade'])
            b.box(cx,post-.085*side,3.813,.20,.90,.115,m['jade'])
            b.box(cx,(post+board)/2,3.018,.157,2.008,.141,m['jade'])
            b.tube((cx,post+.17*side,3.79),(cx,board-.53*side,3.066),.035,m['jade'])
            for sg in (-1,1):
                xx=cx+sg*.58
                p=(cx+sg*.06,board-.30*side,3.088)
                b.tube(p,(xx,board-.21*side,3.78),.027,m['jade'])
                b.tube((xx,board-.21*side,3.78),(xx,board,3.78),.027,m['jade'])
                b.tube(p,(xx,board-.06*side,3.10),.029,m['jade'])
                for sy in (-1,1):
                    b.tube((cx+sg*.15,post+.157*sy,.193),(cx+sg*.15,post+.157*sy,.23),.022,m['steel'],6)
            # P275/P348 all boards opaque, thin black border and square.
            b.box(cx,board,3.544,1.814,.081,1.078,m['iron'])
            b.box(cx,board+side*.043,3.544,1.72,.016,.99,m['board'])
            for j in range(7):b.box(cx-.75+j*.25,board-side*.052,3.544,.022,.042,1.024,m['al'])
            for z in (3.17,3.61):b.box(cx,board+side*.059,z,.612,.016,.048,m['iron'])
            for sg in (-1,1):b.box(cx+sg*.282,board+side*.059,3.39,.048,.016,.448,m['iron'])
            b.box(cx,board+side*.151,3.145,.192,.229,.104,m['red'])
            def chain(k,j):
                angle=(k+j*.5)*pi/6; r=(.226,.202,.149,.132)[j]
                return (cx+r*cos(angle),rim+r*sin(angle),3.169-.108*j)
            for k in range(24):
                b.tube(chain(k/2,0),chain((k+1)/2,0),.016,m['red'],7)
            for j in range(3):
                for k in range(12):
                    for q in (k-1,k):b.tube(chain(k,j),chain(q,j+1),.0047,m['net'],4)


def _border(b,m):
    # P151/P203 black fence. Keep the two existing walk-through gaps.
    for x,y,u,v in ((252.2,201.8,252.2,226.4),(206.,232.45,237.,232.45),(240.6,232.45,250.1,232.45)):
        for z in (.247,1.026,1.143):
            b.tube((x,y,z),(u,v,z),.024,m['iron'],6)
        n=round(hypot(x-u,y-v)/2.36)
        for j in range(n*16+1):
            t=j/(n*16);xx=x+t*(u-x);yy=y+t*(v-y)
            if j%16:
                b.tube((xx,yy,.183),(xx,yy,1.216),.014,m['iron'],5)
                b.tube((xx,yy,1.206),(xx,yy,1.242),.026,m['iron'],5)
            else:
                b.box(xx,yy,.743,.114,.114,1.33,m['iron'])
                b.box(xx,yy,1.397,.163,.163,.053,m['iron'])
                for level,rad in ((1.432,.061),(1.475,.08),(1.518,.061)):
                    b.tube((xx,yy,level-.023),(xx,yy,level+.023),rad,m['iron'],8)


def _minigoals(b,m):
    # Two cross-field stations, facing one another across the width of the lawn.
    for side in (-1,1):
        x=205.25+side*33.13
        for y in (108.6,179.2):
            for sg in (-1,1):
                p=(x,y+sg*2.41,2.16);q=(x+side*1.39,y+sg*2.41,.171)
                b.tube((x,p[1],.141),p,.043,m['board'])
                b.tube(p,(x+side*.34,p[1],2.116),.033,m['board'])
                b.tube((x+side*.34,p[1],2.116),q,.031,m['board'])
                b.tube((x,p[1],.172),q,.027,m['board'])
            b.tube((x,y-2.41,2.16),(x,y+2.41,2.16),.045,m['board'])
            b.tube((x+side*1.39,y-2.41,.171),(x+side*1.39,y+2.41,.171),.024,m['board'])
            for j in range(1,24):
                yy=y-2.41+4.82*j/24
                b.tube((x,yy,2.16),(x+side*.34,yy,2.116),.006,m['cord'],4)
                b.tube((x+side*.34,yy,2.116),(x+side*1.39,yy,.171),.006,m['cord'],4)
            for i in range(1,12):
                xx=x+side*(.34+i*1.05/12);z=2.116-i*1.945/12
                b.tube((xx,y-2.41,z),(xx,y+2.41,z),.006,m['cord'],4)
    # P109 shows a low guard on the plinth with the open side facing the track.
    x,y=FLAG
    for sg in (-1,1):
        for i in range(9):
            xx=x-.88+i*.22
            b.tube((xx,y+sg*1.18,.447),(xx,y+sg*1.18,.926),.019,m['steel'],6)
        b.tube((x-.88,y+sg*1.18,.93),(x+.88,y+sg*1.18,.93),.029,m['steel'])
        for j in range(1,8):
            b.tube((x+sg*.88,y-1.18+j*.295,.447),(x+sg*.88,y-1.18+j*.295,.938),.017,m['steel'],6)


def _paint(b,m):
    def stripe(x1,y1,x2,y2,w,z,mat):
        z=.106 if mat==m['ochre'] else .101 if mat==m['dark'] else .105
        t=w/(2*hypot(x2-x1,y2-y1));dx=-(y2-y1)*t;dy=(x2-x1)*t
        b.add([(x1+dx,y1+dy,z),(x1-dx,y1-dy,z),(x2-dx,y2-dy,z),(x2+dx,y2+dy,z)],[(0,1,2,3)],mat)
    # P203: a dashed prolongation starts where the straight splits off
    # the southern bend. White stencilled numerals face the start line.
    for i in range(8):
        x=240.56+1.18*i
        finish=187.55+(44.75**2-(35.31+1.18*i)**2)**.5
        for j in range(24):
            y=188.02+1.27*j
            if y+.12<finish:stripe(x,y,x,min(y+.60,finish),.052,.127,m['line'])
        stripe(x,finish,x,219.25,.073,.127,m['line'])
        for j in range(7):stripe(x,181.+j,x,181.47+j,.036,.129,m['line'])
        digit=('bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg')[i]
        for c in digit:
            x1,y1,x2,y2={'a':(-1,1,1,1),'b':(1,1,1,0),'c':(1,0,1,-1),'d':(-1,-1,1,-1),
                'e':(-1,-1,-1,0),'f':(-1,0,-1,1),'g':(-1,0,1,0)}[c]
            stripe(x+.59-x1*.156,218.57+y1*.345,x+.59-x2*.156,218.57+y2*.345,.066,.132,m['line'])
    stripe(240.56,185.91,249.97,185.91,.046,.132,m['ochre'])
    # P323: narrow slot drain running just inside the kerb.
    for x in (170.159,240.337):
        for k in range(97):
            y=97.8+k*.922
            stripe(x,y,x,y+.493,.038,.139,m['dark'])
    b.box(245.6,266.3,.129,83.01,1.835,.008,m['blue'])
    b.box(251.22,211.28,.078,1.69,43.62,.036,m['outer'])



def _entrance(b,m):
    # P057, P225, P398: the stair landings stand on circular bright sleeves,
    # and the three ground-level doorway jambs carry vertical stacks of plaques.
    for side in (-1,1):
        x=277.3+side*6.75
        b.tube((x,185.08,.095),(x,185.08,5.41),.298,m['steel'],28)
        b.tube((x,185.08,.094),(x,185.08,.202),.334,m['al'],24)
        b.tube((x,185.08,5.235),(x,185.08,5.44),.385,m['al'],24)
        # A strip of lawn between the tiled path and the entrance return.
        b.box(277.3+side*10.87,186.42,.116,7.38,5.91,.020,m['sod'])
        for i in range(2):
            xx=277.3+side*(4.18+1.5*i)
            b.box(xx,185.46,5.337,.348,.321,.087,m['ivory'])
    for idx,xx in enumerate((270.33,276.63,281.48)):
        b.box(xx,183.891,2.246,.63,.155,3.32,m['tile'])
        for j in range(6 if idx else 5):
            z=1.086+.453*j
            b.box(xx,183.992,z,.579,.058,.386,m['sign'])
            for sc in (-1,1):
                b.box(xx,184.023,z+sc*.147,.505,.013,.011,m['truss'])
            for k in (-1,0,1):
                b.box(xx,184.023,z+k*.054,.31 if k else .412,.015,.014,m['truss'])
    # Low entrance path, with shallow steps below the shaded vestibule.
    for i in range(3):
        b.box(277.30,184.37+i*.401,.161-i*.017,12.91,.40,.058,m['stone'])
    b.box(277.30,187.47,.119,13.06,4.90,.037,m['stone'])


def build(s):
    if s.get('sdz_site_v3_built'):return
    if not s.get('sdz_site_v3_prepared'):raise RuntimeError('site_v3.prepare(scene) 尚未执行')
    import bpy
    from streetlife import Parts, mat
    from campus_v2 import _src_parts
    from laixiu import erase
    col=bpy.data.collections.new('19 实拍校勘 · 体育馆与田径场')
    s.collection.children.link(col)
    m=_palette()
    _finish_fields(s,m)
    m['sod']=mat('体育区实拍 · 梯下草带',(.14,.236,.039),0,.86)
    m['sod']['sdz_surface']='林地'
    # V2 Parts meshes are in local plan coordinates. Drop only its conjectural
    # square supports beneath the landing, keeping the flights and handrails.
    old=next(o for o in s.objects if o.type=='MESH' and '体育馆南入口' in o.name)
    ids=[i for part,a,d in _src_parts(old.data) if
         abs(d[0]-a[0]-.30)<.005 and abs(d[1]-a[1]-.49)<.005 and
         abs(d[2]-a[2]-5.51)<.005 for i in part]
    if len(ids)==32: erase(old,ids)
    stats={}
    for name,fn in (('体育馆西面 · 弧形排窗与边墩',_west),
                    ('体育馆西看台 · 双梯与百叶窗',_stand),
                    ('主席台上盖 · 双层错格空间网架',_canopy),
                    ('篮球场 · 绿漆单臂与黑框白板',_racks),
                    ('篮球场 · 球头铁栏与通道',_border),
                    ('田径场 · 横场练习门与旗座',_minigoals),
                    ('田径场 · 直道起跑号与排水槽',_paint),
                    ('体育馆南门 · 圆柱与铜牌',_entrance)):
        b=Parts()
        fn(b,m)
        me=b.mesh(name)
        ob=bpy.data.objects.new(name,me)
        col.objects.link(ob)
        ob.location=(-150,213,0)
        ob['sdz_site_v3']=fn.__name__
        stats[fn.__name__]=len(me.polygons)
    stats.update({'篮球架':14,'东西练习门':4,'旗座中心':list(FLAG),'看台层数':8,
                  '网架下弦节点':28,'幕墙开间':16,'替换旧方柱':len(ids)//8})
    s['sdz_site_v3_built']=json.dumps(stats,ensure_ascii=False)
    s['sdz_site_v3_evidence']=('P039/055/092/229 主席台，P057/225/398 南门，P109/286/368 东侧旗座，'
            'P151/203/232/323 跑道和小球门，P274/275/348/353 篮球。保留使用期功能。'
            '看台层数、挑出深度、旗杆南北位置和小球门间距按照片估计。')
    return stats
