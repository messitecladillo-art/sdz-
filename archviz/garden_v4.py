"""School archive and 80th anniversary display, P114 (=186), P137/141/381.
The Xu Xinghu court is an independent movable study (P002 P023 P123 P172
P227 P265). It is deliberately excluded from the conjectural campus plan.
Bust sculpted from profiles; proportions, likeness and garden sizes estimated.
"""
V4_TEXT='江苏省丹阳高级中学笔砚春秋品质大成1941-2021许杏虎（1968-1999）Danyang High School Of Jiangsu Province'
from math import sin,cos,pi,exp,sqrt
import random,json,bpy
from streetlife import Parts,mat
from gym_v4 import Unit

HALL=(57.05,150.58,.04)
COURT=(560.,920.,-90.)
VIEWS={
 'archive_lattice':('校史陈列室 · 门套与木棂窗',(58.41,161.42,1.64),(57.06,155.26,1.72),21.5),
 'archive_eighty':('校史陈列室 · 八十周年纪念景牌',(65.83,169.10,1.62),(66.40,163.44,1.28),25.0),
 'xu_bust':('许杏虎纪念小院 · 胸像习作（院址待定）',(561.41,923.23,-88.53),(560.,920.,-88.93),25.5),
 'xu_palms':('纪念小院 · 廊下望棕榈（院址待定）',(550.38,913.15,-88.34),(558.83,919.77,-88.15),22.5),
}

def _materials():
    from classrooms import material
    colors={'brown':'643d2b','stile':'523323','pattern':'80553e','cream':'eee6cb','plum':'95747c',
      'glass':'232624','zinc':'afa799','plaque':'171d1d','red':'b12025','sand':'bca78b',
      'silver':'abadab','iron':'343536','clay':'ab6343','dark':'40362d','soil':'564831',
      'rock':'aaa598','moss':'607535','leaf':'54712f','fan':'395b2e','apple':'779538',
      'trunk':'554330','twig':'76634b','petal':'ce6772','chip':'aba497','slate':'6d6961',
      'brick':'b3c0c7','white':'ebe8dd','maroon':'8d3626','edge':'a05340','gold':'edd9ad',
      'bronze':'796553','patina':'574a3e','shade':'423729','window':'3b4949','redpipe':'853632'}
    m={k:material('校史与纪念庭 · '+k,c,.37 if k in ('bronze','patina','maroon','edge','glass') else .61,
                 .64 if k in ('bronze','patina','shade','zinc') else 0) for k,c in colors.items()}
    for k in ('brown','stile','pattern'):m[k]['sdz_surface']='旧木'
    for k in ('chip','rock','slate'):m[k]['sdz_surface']='天然石材'
    m['brick']['sdz_surface']='水洗面砖';m['brick']['sdz_square_tile']=.075
    for k in ('bronze','maroon','edge','patina'):
        n=m[k].node_tree
        bs=n.nodes.get('Principled BSDF');noise=n.nodes.new('ShaderNodeTexNoise')
        pos=n.nodes.new('ShaderNodeNewGeometry');n.links.new(pos.outputs['Position'],noise.inputs[0])
        noise.inputs['Scale'].default_value=141 if k in ('bronze','patina') else 169
        noise.inputs['Detail'].default_value=4.7
        ramp=n.nodes.new('ShaderNodeValToRGB');c0=m[k].diffuse_color[:3]
        for e,f in zip(ramp.color_ramp.elements,(.52,1.62)):e.color=(*(v*f for v in c0),1.)
        n.links.new(noise.outputs[0],ramp.inputs[0]);n.links.new(ramp.outputs[0],bs.inputs['Base Color'])
        bump=n.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.36
        bump.inputs['Distance'].default_value=.0026 if k in ('bronze','patina') else .00044
        n.links.new(noise.outputs[0],bump.inputs['Height']);n.links.new(bump.outputs[0],bs.inputs['Normal'])
    return m

def prepare(s):
    # P381: narrow high vents, rather than the former mirrored full-height
    # back windows. Retain the masonry, roof, gable piers and existing plaque.
    if s.get('sdz_archive_v4_prepared'):return
    from campus_v2 import _src_parts
    from laixiu import erase
    ob=next((o for o in s.objects if o.type=='MESH' and '校史陈列室 · 单檐馆舍' in o.name),None)
    if ob:
        ids=[]
        for part,lo,hi in _src_parts(ob.data):
            x=(lo[0]+hi[0])*.5-57.05;y=(lo[1]+hi[1])*.5-150.58
            if 2.52<abs(x)<8.59 and 4.68<abs(y)<4.90 and lo[2]>.91 and hi[2]<2.92:ids.extend(part)
        if ids:erase(ob,ids)
    s['sdz_archive_v4_prepared']=True

def _archive(u,m):
    b=Parts();box=b.box
    def panel(x,y,z,w,h):
        box(x,y,z,w,.025,h,m['brown'])
        box(x,y+.017,z,w-.048,.019,h-.041,m['pattern'])
        box(x,y+.03,z,w-.084,.007,h-.079,m['stile'])
    def grille(x,y,z,w,h,n,r):
        box(x,y,z,w,.023,h,m['glass'])
        a=w/n;d=h/r;th=.013
        for i in range(n):
            for j in range(r):
                x0=x-w/2+a*(i+.5);z0=z-h/2+d*(j+.5)
                q=(-1)**(i+j)
                box(x0+a*.12*q,y+.022,z0+d*.126,a*.76,.014,th,m['brown'])
                box(x0-a*.24*q,y+.022,z0-d*.12,th,.014,d*.586,m['brown'])
                box(x0,y+.022,z0-d*.462,a,.014,th,m['stile'])
                box(x0+a*.453,y+.022,z0,th,.014,d,m['stile'])
    for x,w in [(-7.22,2.25),(-3.87,2.02),(3.87,2.02),(7.22,2.25)]:
        box(x,4.707,1.94,w,.092,1.913,m['stile'])
        # Separate pierced fretwork transom over the three casements.
        grille(x,4.773,2.64,w-.109,.408,13,3)
        for q in (-1,0,1):
            xx=x+q*(w-.066)/3;span=(w-.066)/3-.059
            panel(xx,4.764,1.154,span,.216);panel(xx,4.764,2.286,span,.145)
            grille(xx,4.768,1.745,span,.916,4,7)
        for j in range(4):box(x+(j-1.5)*(w-.066)/3,4.792,1.7,.063,.06,1.428,m['brown'])
        for z in (1.011,1.279,2.223,2.403,2.872):box(x,4.789,z,w,.087,.058,m['brown'])
        box(x,4.748,.974,w+.089,.175,.068,m['cream'])
        box(x,-4.701,2.508,1.12,.069,.335,m['stile'])
        box(x,-4.747,2.507,1.01,.038,.24,m['glass'])
        for j in range(8):box(x+(j-3.5)*.121,-4.771,2.507,.021,.018,.252,m['brown'])
    for side in (-1,1):
        box(9.528*side,0,1.69,.089,.415,3.07,m['plum'])
        box(side*1.54,4.821,1.719,.383,.077,3.087,m['plum'])
        box(side*1.055,4.792,1.542,.188,.211,2.843,m['cream'])
        x=side*.431
        grille(x,4.928,1.665,.695,1.137,6,10)
        for z,h in ((.319,.173),(.655,.429),(.979,.149),(2.349,.172)):panel(x,4.924,z,.693,h)
        box(side*.82,4.941,1.318,.093,.08,2.401,m['stile'])
        box(side*.034,4.949,1.302,.064,.064,2.375,m['brown'])
        b.tube((side*.087,5.026,1.156),(side*.087,5.026,1.438),.012,m['zinc'],9)
        for z in (1.166,1.424):b.tube((side*.087,4.957,z),(side*.087,5.027,z),.014,m['zinc'],9)
        box(side*5.428,4.755,.208,7.764,.055,.243,m['plum'])
        box(9.535*side,0,.203,.045,9.24,.235,m['plum'])
    box(0,4.92,2.975,2.56,.22,.153,m['cream'])
    box(0,5.041,.110,2.113,.488,.109,m['chip'])
    box(0,4.813,3.202,19.21,.089,.144,m['plum'])
    for side in (-1,1):
        for j in range(9):
            x=side*(.33+j*1.095)
            box(x,5.023,3.319,.112,.637,.129,m['stile'])
            box(x,5.35,3.314,.113,.024,.106,m['cream'])
    u.add(b,'校史陈列室 · 木格槅扇、回纹横披与月白门套')

def _lathe(b,c,rings,m,n=24,warp=None):
    x,y,z=c;vs=[];fs=[]
    for j,(h,w,d,v) in enumerate(rings):
        for i in range(n):
            a=i*2*pi/n;pt=(w*sin(a),d*cos(a)+v,h)
            if warp:pt=warp(*pt,a,j)
            vs.append((x+pt[0],y+pt[1],z+pt[2]))
            if j:
                k=j*n+i;l=j*n+(i+1)%n
                fs.append((k-n,k,l,l-n))
    fs.extend([tuple(range(n)),tuple(range(len(vs)-1,len(vs)-n-1,-1))])
    b.add(vs,fs,m)

def _oval(b,c,w,d,h,m,n=9):
    _lathe(b,c,[(h*sin(a),w*cos(a),d*cos(a),0.) for a in (-1.46,-.86,-.22,.47,1.,1.476)],m,n)

def _eighty(u,m):
    b=Parts();box=b.box;t=b.tube
    box(0,-2.12,.063,8.84,4.34,.062,m['moss'])
    for side in (-1,1):
        for j in range(36):
            y=-.087-.114*j
            t((side*4.41,y,.046),(side*4.41,y,.228+.012*cos(j)),.058,m['twig'],7)
            if j%2:
                _oval(b,(side*4.268,y,.21),.144,.159,.119,m['leaf'],6)
                for q in (-1,1):_oval(b,(side*4.27+.061*q,y,.312),.037,.04,.029,m['petal'],5)
    box(-1.24,0,.276,2.355,.349,.46,m['sand'])
    box(-.908,0,.616,.916,.341,.233,m['sand'])
    for j in range(20):
        a=j/19;box(-.025+2.59*a,-.188*(2*a-1)**2+.027,.14,.147,.333,.175,m['sand'],-.28*(2*a-1))
    def ribbon(path,depth,rim,key):
        vs=[];fs=[]
        for j,(x,z,r) in enumerate(path):
            a=path[max(0,j-1)];c=path[min(j+1,len(path)-1)]
            dx=c[0]-a[0];dz=c[1]-a[1];length=max(.001,sqrt(dx*dx+dz*dz))
            for q in (-1,1):
                for l in (-1,1):
                    vs.append((x+l*dz*(r+rim)/length,depth+q*(.039 if rim else .006)+j*.000026,z-l*dx*(r+rim)/length))
            if j:
                for f in ((0,1),(1,3),(3,2),(2,0)):
                    i=4*j;fs.append((i+f[0]-4,i+f[1]-4,i+f[1],i+f[0]))
        b.add(vs,fs,m[key])
    eight=[];zero=[]
    for i in range(72):
        a=i*2*pi/71
        eight.append((-1.827+.294*sin(2*a)+.174*sin(a),1.14+.503*sin(a),.088+.025*sin(3*a)))
        zero.append((-.924+.332*cos(a),1.139+.343*sin(a),.083+.024*cos(2*a)))
    for layer,path in enumerate((eight,zero,[(-2.01,1.05,.081),(-1.65,1.34,.066),(-1.19,1.539,.049),(-.953,1.624,.061),(-.61,1.61,.053),(-.532,1.697,.014)])):
        ribbon(path,.014+layer*.0006,.034,'sand');ribbon(path,.058+layer*.009,0,'red')
    for i,ch in enumerate('大成'):u.text(ch,(-.375+i*.083,.104,1.502-i*.275),.292,.281,m['red'],(0,1,0))
    u.text('1941-2021',(-.919,.185,.622),.79,.139,m['red'],(0,1,0))
    u.text('江苏省丹阳高级中学',(-1.25,.187,.342),2.045,.155,m['red'],(0,1,0))
    u.text('Danyang High School Of Jiangsu Province',(-1.25,.188,.16),2.072,.075,m['red'],(0,1,0))
    for j,txt in enumerate(('品质大成','笔砚春秋')):
        for i,ch in enumerate(txt):
            x=.24+.614*i;y=.036-.183*((x-1.27)/1.35)**2
            ob=u.text(ch,(x,y+.093,.472+.505*j),.476,.458,m['red'],(0,1,0))
            if ob:ob.scale.z*=7.5
            if not j:
                for q in (-1,1):box(x+q*.121,y,.566,.017,.032,.711,m['red'])
    rng=random.Random(27)
    for x,y,h in [(-2.21,-2.29,1.52),(.678,-1.77,1.31),(1.216,-1.803,.64)]:
        for j in range(8):
            _oval(b,(x+rng.uniform(-.261,.25),y+rng.uniform(-.247,.238),.26+h*j*.108),
                  .372-.011*j,.301,.271,m['rock'],6)
    # Re-use the actual botany collection when integrated. The stripped-down
    # unit test has no campus trees, so it uses only proxy crowns.
    proto=bpy.data.collections.get('园林写实 · cam0 · 香樟')
    for x,y,size in ((-1.227,-2.03,1),(-3.82,-3.56,.61),(3.406,-3.42,.55)):
        if proto:
            ob=bpy.data.objects.new('景牌后 · 校园香樟',None);u.col.objects.link(ob)
            ob.instance_type='COLLECTION';ob.instance_collection=proto;ob.parent=u.root
            ob.location=(x,-y,.081);ob.rotation_euler.z=x;ob.scale=(.58*size,.58*size,.645*size)
            continue
        t((x,y,.1),(x+.124,y,4.027*size),.15*size,m['trunk'],10)
        for i in range(17):
            a=i*2.394;r=.58+1.46*rng.random();z=3.148+rng.random()*2.52
            p=(x+size*r*cos(a),y+size*r*sin(a),z*size)
            t((x+.09,y,2.32*size),p,.034*size,m['trunk'],5)
            _oval(b,p,.85*size,.96*size,.785*size,m[rng.choice(('fan','leaf','moss'))],7)
    u.add(b,'八十周年 · 双层漆字、叠石、原木花境')

def _sculpt(u,m):
    b=Parts();box=b.box
    box(0,0,.083,1.46,1.184,.162,m['maroon'])
    box(0,0,.191,1.254,1.016,.071,m['edge'])
    box(0,0,.624,1.188,.954,.807,m['maroon'])
    box(0,0,1.106,1.337,1.106,.194,m['maroon'])
    for x in (-.59,0,.59):box(x,.481,.623,.003,.004,.801,m['edge'])
    box(0,0,1.211,.829,.537,.021,m['edge'])
    u.add(b,'纪念像 · 红色花岗石两级座台')
    u.text('许杏虎',(0,.491,.833),.446,.108,m['gold'],(0,1,0))
    u.text('（1968-1999）',(0,.493,.688),.511,.047,m['gold'],(0,1,0))
    b=Parts();t=b.tube;bronze=m['bronze'];dark=m['patina']
    _lathe(b,(0,0,1.219),[(0,.379,.193,0),(.181,.365,.181,0),(.255,.35,.148,0),(.299,.301,.144,-.005),(.361,.147,.104,-.015),(.378,.105,.107,-.02)],bronze,48)
    _lathe(b,(0,0,1.54),[(0,.119,.097,-.021),(.079,.09,.093,-.012),(.182,.091,.095,-.016),(.24,.107,.097,-.014)],bronze,36)
    # Chin, jaw, zygoma and brow in the likeness study, front toward +Y.
    profiles=[(0,.034,.042,.063),(.021,.075,.071,.036),(.052,.104,.098,.011),(.086,.116,.115,.004),(.145,.127,.129,-.005),(.195,.128,.135,-.011),(.246,.133,.133,-.014),(.294,.125,.127,-.018),(.337,.091,.101,-.015),(.354,.042,.051,-.017)]
    rings=[]
    for a,c in zip(profiles,profiles[1:]):
        for i in range(5):rings.append(tuple(r+(s-r)*i/5 for r,s in zip(a,c)))
    def face(x,y,z,a,j):
        if cos(a)<.1:return x,y,z
        def g(l,h,w,d):return exp(-((abs(x)-l)/w)**2-((z-h)/d)**2)
        y+=.036*g(0,.112,.018,.031)+.021*g(0,.15,.015,.054)+.013*g(.016,.106,.012,.012)
        y-=.015*g(.051,.157,.034,.019)
        y+=.012*g(.059,.184,.037,.017)+.013*g(.072,.118,.034,.031)
        y+=.012*g(0,.067,.052,.018)+.009*g(0,.025,.031,.014)
        return x,y,z
    _lathe(b,(0,0,1.717),rings,bronze,64,face)
    for side in (-1,1):
        _oval(b,(side*.125,-.014,1.833),.024,.021,.052,bronze,13)
        _oval(b,(side*.132,.004,1.837),.011,.007,.027,dark,12)
        _oval(b,(side*.049,.102,1.874),.023,.009,.006,m['shade'],15)
        for j in range(10):
            a=j/10;c=(j+1)/10
            def brow(v):return (side*(.024+.065*v),.128-.035*v,1.898+.008*sin(v*pi)-.003*v)
            t(brow(a),brow(c),.0044,dark,6)
        t((0,.132,1.784),(side*.032,.122,1.782),.0027,m['shade'],6)
        t((side*.101,.012,1.637),(side*.138,.116,1.552),.009,dark)
        t((side*.138,.116,1.552),(side*.046,.15,1.578),.009,dark)
        t((side*.046,.15,1.578),(0,.17,1.507),.007,dark)
        b.add([(side*.101,.012,1.637),(side*.138,.116,1.552),(side*.046,.15,1.578)],[(0,1,2)],bronze)
    for i in range(4):_oval(b,(.008,.19-i*.0045,1.258+i*.075),.007,.007,.007,dark,7)
    def hair(x,y,z,a,j):
        f=(1+cos(a))*.5
        return (x-.019*j/9,y-.011,z+(.13*f+.034*sin(a*2)+.023*cos(4*a))*(1-j/10)**2)
    _lathe(b,(0,0,1.826),[(.267*sin(i*pi/20),.145*cos(i*pi/21),.15*cos(i*pi/21),0) for i in range(11)],dark,48,hair)
    for j in range(15):
        phi=-1.28+2.56*j/14
        path=[]
        for i in range(9):
            a=i/8*1.491;ang=phi-.485*sin(a)
            p=hair(.1455*cos(a)*sin(ang),.151*cos(a)*cos(ang),.269*sin(a),ang,i*1.25)
            path.append((p[0],p[1],1.826+p[2]))
        for a,c in zip(path,path[1:]):t(a,c,.0027,dark,5)
    ob=u.add(b,'许杏虎 · 铜质半身像（照片比例习作）')
    ob.data.polygons.foreach_set('use_smooth',[True]*len(ob.data.polygons))

def _court(u,m):
    b=Parts();box=b.box;t=b.tube
    rng=random.Random(172)
    box(0,0,-.097,24.31,23.7,.164,m['chip'])
    for i in range(13):
        for j in range(13):
            box((i-6)*.527,(j-6)*.527,-.013,.522,.522,.026,m[rng.choice(('slate','slate','chip'))])
    for i in (-1,1):
        for j in (-1,1):
            x=i*5.88;y=j*3.97
            box(x,y,.046,4.28,7.13,.153,m['soil'])
            for q in (-1,1):
                box(x+q*2.16,y,.076,.134,7.36,.198,m['edge'])
                box(x,y+q*3.613,.074,4.328,.127,.201,m['edge'])
            box(x,y,.129,4.16,7.025,.056,m['moss'])
            for k in range(28):
                xx=x+rng.uniform(-1.73,1.73);yy=y+rng.uniform(-3.11,3.11)
                _oval(b,(xx,yy,.22),.397,.457,.157,m[rng.choice(('leaf','moss','fan'))],6)
    for x in (-5.5,5.5):
        for i in range(12):
            p=(x+rng.uniform(-1,1),.523*i+.54,.55)
            _oval(b,p,.783,.683,rng.uniform(.53,.852),m[rng.choice(('leaf','apple','fan'))],8)
    for i in range(3):
        z=i*3.61
        for j in (-1,1):
            x=j*10.234
            box(x,0,z+.017,3.84,23.51,.165,m['chip'])
            box(x,0,z+3.452,3.91,23.51,.197,m['white'])
            box(11.86*j,0,z+1.726,.21,23.417,3.433,m['brick'])
            if i:box(8.47*j,0,z+.649,.163,23.51,1.209,m['brick'])
            for k in range(7):
                y=(k-3)*3.784
                box(8.54*j,y,z+1.78,.408,.423,3.45,m['brick'])
                box(8.54*j,y,z+.514,.437,.447,1.012,m['chip'])
                box(x,y,z+3.238,3.817,.346,.34,m['white'])
                box(11.725*j,y,z+1.865,.112,3.52,1.923,m['window'])
                for k0 in (-1,0,1):box(11.651*j,y+k0*.873,z+1.865,.052,.047,1.902,m['zinc'])
            t((j*9.615,-11.63,z+2.951),(j*9.615,11.63,z+2.951),.071,m['redpipe'])
        box(0,-10.291,z+1.68,23.21,.22,3.55,m['brick'])
        box(0,-9.373,z+3.452,17.11,3.89,.208,m['white'])
        if i:box(0,-7.522,z+.589,17.13,.196,1.158,m['brick'])
        for k in range(5):
            x=(k-2)*3.746
            box(x,-7.572,z+1.725,.361,.389,3.481,m['brick'])
            box(x,-10.145,z+1.817,3.5,.122,1.87,m['window'])
            for j in (-1,0,1):box(x+j*.887,-10.057,z+1.817,.042,.073,1.872,m['zinc'])
    u.add(b,'院落参考 · 灰蓝面砖、架空走廊与花岗石树池')
    # Fan palms with a radial, drooping blade profile, shared at several scales.
    b=Parts();t=b.tube
    for k in range(22):
        z=.144+.14*k
        t((.059*sin(z),0,z),(.059*sin(z+.141),0,z+.145),.118+.022*cos(k*1.813),m['trunk' if k%3 else 'twig'],9)
    for i in range(27):
        a=i*2.399;dz=.31+.552*cos(i*.63);reach=.943+.143*sin(i*.314)
        def point(w,v,h):
            return (cos(a)*w-sin(a)*v,sin(a)*w+cos(a)*v,h)
        p=point(reach,0,3.11+dz);t((.02,0,2.64+.309*i/26),p,.017,m['leaf'],5)
        for j in range(19):
            f=(j-9)*.092;length=.82+.231*rng.random()
            vs=[p]
            for s in (.46,.79,1.):
                for w in (-1,1):
                    ang=f+w*(.047 if s<.7 else .036 if s<.92 else .002)
                    vs.append(point(reach+cos(ang)*s*length,sin(ang)*s*length,
                              3.11+dz+.19*sin(s*pi)-s*s*(.78-dz*.39)+w*.009))
            b.add(vs,[(0,1,2),(1,3,4,2),(3,5,6,4)],m['fan' if (j+i)%3 else 'leaf'])
    mesh=b.mesh('纪念小院 · 掌状棕榈')
    for x,y,r in [(-5.62,-3.514,1.),(-4.665,-2.317,.89),(5.114,-3.345,1.21),(6.517,3.432,.827)]:
        ob=u.put(mesh,x,y,.015,x);ob.scale=(r,r,r)

def build(s):
    if s.get('sdz_garden_v4'):return json.loads(s['sdz_garden_v4'])
    m=_materials()
    a=Unit(s,'V4 校史陈列室 · 细木作',HALL,'P114、同图 P186 正脸，P141、P381 山墙和北面气窗。')
    _archive(a,m)
    e=Unit(s,'V4 校史陈列室 · 80周年景牌',(66.4,163.44,.305),'P137 景牌与山墙，所处树池与具体朝向推定。',0)
    _eighty(e,m)
    c=Unit(s,'V4 待定位 · 许杏虎纪念院落',COURT,'P002 P023 P123 P172 P227 P265。未确定所属教学楼。胸像按可见轮廓近似塑形，不能作测绘依据。')
    _court(c,m);_sculpt(c,m)
    stat=dict(front_windows=4,clerestory=4,palms=4,anniversary=80,bust_study=1)
    s['sdz_garden_v4']=json.dumps(stat);return stat
