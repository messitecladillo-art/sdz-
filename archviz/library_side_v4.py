"""Independent study of the tiled wing in P030 / P045 / P278 / P396 and
P068 / P133 / P179 / P236 / P364. Axis, room depths, circulation behind the
glazing and association with the library remain hypotheses. No site edits.
"""
from math import cos,sin,pi
from random import Random
import json
from streetlife import Parts
from gym_v4 import Unit
from south_east import Frame

V4_TEXT='当心碰头Mind Your Head'
PAD=(690.,1135.,-90.)
WIDTH=14.54
DEPTH=12.05
STOREY=3.83
TOP=.09+4*STOREY
VIEWS={}
def _shot(key,name,p,q,lens):
    def absolute(pt):return tuple(a+b for a,b in zip(PAD,pt))
    VIEWS[key]=('待定位翼楼 · '+name,absolute(p),absolute(q),lens)
_shot('wing_glass','高窗、双跑梯与山花',(-1.22,26.31,1.66),(.15,11.59,6.91),18.7)
_shot('wing_side_door','侧门与窗内书架',(-3.38,19.07,1.64),(1.65,11.54,2.58),26.0)
_shot('wing_orchard','树院、转角与背面小窗',(23.8,-24.4,1.78),(6.31,-7.45,6.52),21.1)

def prepare(s):pass

def _materials():
    from classrooms import material
    values=dict(white='e2dfd8',ash='a2abba',belt='bdc1cb',cap='d6d3c9',paint='eae9e0',
        shadow='505552',green='225254',door='205657',deep='17292d',al='aeb9bb',bars='b3bcbc',
        fix='48484a',cord='424240',blind='b4c7d0',linen='d7dee3',glass='b2cbd1',dark='18252a',
        clear='dee8e6',steel='abacac',ac='d4d0c2',leaf='416336',tip='628638',shade='274934',
        red='b84637',pink='dc7468',topsoil='706048',moss='687342',curb='b4b0a9',wet='555451',
        yard='9a9690',slab='aba7a0',mark='e2b439',yellow='f8d222',black='211e1b',wood='685141',
        pale='e0ddce',ochre='bb975e',blue='426c8e',aqua='589596',jade='429378',iron='3d4543',
        rock='a89a88',cream='e2dac1',rust='8c5e46',lamp='e7e8d6')
    m={k:material('高窗翼楼 · '+k,v,.25 if k in ('wet','yard','door','al','glass','clear') else .55,
                  .61 if k in ('steel','bars','al','iron') else .0) for k,v in values.items()}
    for k in ('white','ash','belt'):
        m[k]['sdz_surface']='水洗面砖';m[k]['sdz_square_tile']=.105
    for k in ('curb','slab','rock','cap'):m[k]['sdz_surface']='天然石材'
    for k,t in [('glass',.61),('clear',.84)]:
        p=m[k].node_tree.nodes.get('Principled BSDF').inputs
        p['Transmission Weight'].default_value=t;p['Roughness'].default_value=.087
        p['IOR'].default_value=1.42
    return m

def _cooler(m):
    b=Parts();box=b.box;t=b.tube
    box(0,.255,0,.92,.369,.633,m['ac'])
    for q in (-1,1):
        box(q*.327,.235,-.347,.052,.479,.044,m['fix'])
        t((q*.327,.014,-.586),(q*.327,.421,-.372),.016,m['fix'],5)
    t((-.11,.434,0),(-.11,.449,0),.271,m['shadow'],24)
    t((-.11,.449,0),(-.11,.464,0),.062,m['al'],10)
    for j in range(16):
        a=pi*j/16;dx=.269*cos(a);dz=.269*sin(a)
        t((-.11-dx,.465,-dz),(-.11+dx,.465,dz),.0058,m['al'],4)
    box(.325,.447,.193,.134,.011,.073,m['aqua'])
    for j in range(9):box(.466,.245,-.22+.052*j,.012,.295,.018,m['fix'])
    return b.mesh('高窗翼楼 · 带三角挂架的分体空调')

def _facades(u,m):
    rng=Random(45);b=Parts();t=b.tube;ac=_cooler(m);counts=[0,0]
    # A local elevation has its outside at y=0; depth into the room is negative.
    front=Frame(0,DEPTH,0);rear=Frame(0,-DEPTH,180)
    east=Frame(WIDTH,0,-90);west=Frame(-WIDTH,0,90)
    def line(f,a,c,r,k,n=7):t(f.point(*a),f.point(*c),r,m[k],n)
    def box(f,x,y,z,w,d,h,k):
        if w>.0002 and h>.0002:f.box(b,x,y,z,w,d,h,m[k])
    def wall(f,x0,x1,z0,z1):
        # The photo has an entire blue-grey ground storey and a two-course band above.
        for a,c,k in ((0,4.02,'ash'),(4.02,7.625,'white'),(7.625,7.808,'belt'),
                      (7.808,11.452,'white'),(11.452,11.635,'belt'),(11.635,15.278,'white'),
                      (15.278,15.46,'belt'),(15.46,20,'white')):
            lo=max(a,z0);hi=min(c,z1)
            if hi>lo:box(f,(x0+x1)/2,-.113,(lo+hi)/2,x1-x0,.226,hi-lo,k)
    def window(f,x,z,w,h,n,style):
        counts[0]+=1
        xx=x-w/2;ww=w/n
        box(f,x,-.079,z,w+.046,.138,.048,'cap')
        for dx in (-w/2,w/2):box(f,x+dx,-.092,z+h/2,.053,.081,h,'green')
        for dz in (0,h):box(f,x,-.093,z+dz,w,.086,.053,'green')
        upper=.688*h if h>1.38 else h
        if upper<h:box(f,x,-.089,z+upper,w,.078,.052,'green')
        for i in range(n):
            cx=xx+(i+.5)*ww
            if i:box(f,cx-.5*ww,-.093,z+h/2,.047,.075,h,'green')
            box(f,cx,-.104,z+h*.5,ww-.026,.012,h-.046,'glass' if style!='small' else 'deep')
            if style in ('row','curtain','side'):
                box(f,cx,-.064,z+.5*upper,.029,.048,upper,'green')
            if style=='curtain' or (style=='row' and (i in (0,n-1) or i%4==2)):
                # Pleats stop behind the inner edge of the sash.
                count=10
                l=ww*(.766 if style=='row' and i not in (0,n-1) else .992)
                for j in range(count):
                    dx=(j-(count-1)/2)*l/count
                    box(f,cx+dx,-.269+.022*sin(2.19*j),z+.497*h,l/count+.003,.031,h*.962,
                        'blind' if (i+j)%5==1 else 'linen')
            elif style=='side' and z>4 and z<8:
                box(f,cx,-.16,z+.275*h,ww-.062,.015,h*.41,'blind')
        if style in ('side','curtain') and z>12:
            line(f,(xx,-.172,z+.395),(xx+w,-.172,z+.395),.017,'al')
            for j in range(1,int(w/.21)):box(f,xx+.21*j,-.172,z+.20,.017,.016,.40,'al')
    def face(f,x0,x1,z0,z1,opens):
        # Distinct lintels, piers and sills leave real apertures on every side.
        edge=x0
        for x,w,sill,h,n,style in sorted(opens):
            l=x-.5*w;r=x+.5*w
            assert l>=edge-1e-5 and r<=x1+1e-5 and sill>=z0 and sill+h<=z1,(x0,x1,z0,z1,x,w,sill,h)
            wall(f,edge,l,z0,z1);wall(f,l,r,z0,sill);wall(f,l,r,sill+h,z1)
            window(f,x,sill,w,h,n,style);edge=r
        wall(f,edge,x1,z0,z1)
    def unit(f,x,z):
        u.put(ac,*f.point(x,0,z),turn=f.ang);counts[1]+=1
        if z>1.1:
            path=[(x+.445,.212,z-.14),(x+.509,.166,z-.48),(x+.859,.117,z-.622),
                  (x+1.314,.084,z-.58),(x+1.77,.081,z-.21),(x+1.841,.067,z+.392)]
            for p,q in zip(path,path[1:]):line(f,p,q,.013,'cord')
    # Long front bands, a narrower upper return on the left and paired top openings on the right.
    for j in range(4):
        z=.09+j*STOREY;upper=j>=2
        face(front,2.12,WIDTH,z,z+STOREY,
             [(5.28,4.79,z+.998,2.072,3,'curtain'),(11.25,4.81,z+.998,2.072,3,'curtain')]
             if upper else [(8.27,11.323,z+1.118,2.134,8,'row')])
        face(front,-8.89 if upper else -WIDTH,-2.12,z,z+STOREY,
             [(-5.539,5.643,z+.998,2.072,4,'curtain')] if upper else [(-8.36,11.99,z+1.118,2.134,8,'row')])
        face(rear,2.12,8.89 if upper else WIDTH,z,z+STOREY,
             [(5.523,5.615,z+.998,2.072,4,'curtain')] if upper else [(8.34,11.96,z+1.118,2.134,8,'row')])
        if upper:
            face(rear,-WIDTH,-2.12,z,z+STOREY,
                 [(-11.27,4.812,z+.998,2.072,3,'curtain'),(-5.27,4.79,z+.998,2.072,3,'curtain')])
        # The rear left wing has three rows of short lights below two tall floors.
        side_openings=[(x,2.49,z+1.09,2.096,2,'curtain' if upper else 'side') for x in (-9.,-3.,3.,9.)
                       if upper or x<8]
        if upper:
            face(east,-DEPTH+.226,DEPTH-.226,z,z+STOREY,side_openings)
        else:
            face(east,-DEPTH+.226,6.07,z,z+STOREY,side_openings)
        face(west,-6.374 if upper else -DEPTH+.226,6.374 if upper else DEPTH-.226,z,z+STOREY,
             [(x,2.61,z+1.032,2.115,2,'curtain' if upper else 'side')
              for x in ((-3.,3.) if upper else (-9.,-3.,3.,9.))])
    for j in range(3):
        z=.09+j*2*STOREY/3
        face(rear,-WIDTH,-2.12,z,z+2*STOREY/3,
             [(x,.846,z+1.306,.996,1,'small') for x in (-11.103,-9.029,-6.956,-4.882)]
             +[(x,.292,z+1.872,.301,1,'small') for x in (-12.822,-3.393)])
        face(east,6.07,DEPTH-.226,z,z+2*STOREY/3,[(9.,2.41,z+1.287,1.008,3,'small')])
    wall(front,2.12,WIDTH,TOP,TOP+.632);wall(front,-8.89,-2.12,TOP,TOP+.632)
    wall(rear,-WIDTH,-2.12,TOP,TOP+.632);wall(rear,2.12,8.89,TOP,TOP+.632)
    wall(east,-DEPTH+.226,DEPTH-.226,TOP,TOP+.632)
    wall(west,-6.374,6.374,TOP,TOP+.63)
    for side in (-1,1):
        y=6.60*side
        f=Frame(-11.715,y,0 if side>0 else 180)
        g=Frame(-8.89,side*9.212,90)
        wall(g,-2.615,2.615,.09+2*STOREY,TOP+.633)
        for j in (2,3):
            z=.09+j*STOREY
            face(f,-2.825,2.825,z,z+STOREY,[(0,3.733,z+1.094,1.98,3,'curtain')])
        wall(f,-2.825,2.825,TOP,TOP+.632)
        low=Frame(0,side*DEPTH,0 if side>0 else 180)
        wall(low,-WIDTH if side>0 else 8.89,-8.89 if side>0 else WIDTH,.09+2*STOREY,8.671)
        wall(west,min(6.374*side,11.824*side),max(6.374*side,11.824*side),.09+2*STOREY,8.671)
    for f,positions in [(front,[(-4.39,4.295),(-12.674,4.268),(4.168,8.229)]),
                        (rear,[(4.878,4.297),(12.327,4.297),(4.918,.566),(8.169,.555)]),
                        (east,[(-11.131,.619),(-10.032,.619),(-5.049,.619),(-3.047,.619),(-3.047,1.319),
                               (4.081,.619),(3.01,8.342),(9.101,8.342)])]:
        for x,z in positions:unit(f,x,z)
    for f,xx in [(east,(-10.86,-3.82,3.864,10.729)),(rear,(2.04,-13.85)),(front,(-2.054,13.91))]:
        for x in xx:
            line(f,(x,.085,.08),(x,.085,TOP+.47),.064,'cap',10)
            for j in range(7):line(f,(x,.085,1.54+2.188*j),(x,.085,1.607+2.188*j),.073,'al',9)
    for x in (-6.641,.40,6.93):
        route=[(x-.251,.097,TOP+.617),(x,.099,13.556),(x+.143,.095,12.336),
               (x+.483,.112,11.901),(x+1.067,.121,11.784),(x+1.574,.091,12.58),(x+1.931,.069,TOP+.37)]
        for p,q in zip(route,route[1:]):line(east,p,q,.014,'cord',5)
    u.add(b,'高窗翼楼 · 退台三面实窗、蓝灰裙墙与管线')
    return counts

def _tower(u,m):
    b=Parts();box=b.box;t=b.tube
    # Floor plates form a notch at the stair. Avoid a slab cutting through the tall pane.
    for i in range(5):
        z=.09+i*STOREY;edge=WIDTH-.226
        if i<=2:
            box(-.5*(edge+2.12),0,z-.093,edge-2.12,2*DEPTH-.452,.186,m['slab'])
        else:
            box(-5.392,0,z-.093,6.544,2*DEPTH-.452,.186,m['slab'])
            box(-11.489,0,z-.093,5.646,12.748,.186,m['slab'])
        box(.5*(edge+2.12),0,z-.093,edge-2.12,2*DEPTH-.452,.186,m['slab'])
        box(0,-2.125,z-.093,4.24,17.194,.186,m['slab'])
        if i in (0,4):box(0,9.14,z-.093,4.24,5.324,.186,m['slab'])
        if i<4:
            box(0,0,z+1.909,28.623,.169,3.816,m['paint'])
            for x in (-2.11,2.11):
                box(x,9.809,z+1.916,.172,4.398,3.832,m['paint'])
                box(x,3.031,z+1.916,.172,5.893,3.832,m['paint'])
    # Slightly recessed stair front wall and deeper return below the low beam.
    for side in (-1,1):
        box(side*1.531,11.265,1.532,1.178,.229,2.885,m['ash'])
        box(side*2.072,11.628,1.573,.144,.845,2.969,m['ash'])
        box(side*2.041,11.763,9.251,.177,.563,12.498,m['white'])
        for z0,z1,key in ((2.968,4.02,'ash'),(4.02,7.625,'white'),(7.625,7.808,'belt'),
                          (7.808,11.452,'white'),(11.452,11.635,'belt'),(11.635,15.41,'white')):
            box(side*1.562,11.518,(z0+z1)/2,1.116,.214,z1-z0,m[key])
    box(0,11.264,2.57,1.889,.229,.804,m['ash'])
    box(0,11.492,3.147,2.02,.266,.368,m['ash'])
    box(0,11.521,14.941,2.022,.211,.94,m['white'])
    # Narrow green uprights, staggered top-lights and mid-rail behind the glass.
    for x in (-.996,0,.996):box(x,11.523,8.90,.056,.096,11.145,m['green'])
    for j in range(12):
        z=3.33+j*11.139/11
        box(0,11.519,z,2.031,.101,.054,m['green'])
        if j==11:continue
        for x in (-.50,.50):box(x,11.521,z+.505,.962,.012,.97,m['clear'])
        if j%3==1:box(.5,11.547,z+.505,.041,.091,.99,m['green'])
    for side in (-1,1):
        x=side*.471
        box(x,11.302,.61,.933,.093,1.039,m['door'])
        box(x,11.307,1.622,.889,.014,.96,m['glass'])
        for dx in (-.419,.419):box(x+dx,11.311,1.631,.093,.109,1.086,m['door'])
        for z in (1.13,2.122):box(x,11.307,z,.93,.11,.097,m['door'])
    t((.068,11.34,1.105),(.068,11.433,1.105),.041,m['al'],10)
    box(0,11.426,2.205,1.16,.042,.299,m['yellow'])
    u.text('当心碰头',(.133,11.45,2.243),.714,.108,m['black'],(0,1,0))
    u.text('Mind Your Head',(.133,11.45,2.134),.69,.051,m['black'],(0,1,0))
    t((-.401,11.452,2.208),(-.401,11.464,2.208),.033,m['black'],11)
    for x,z,w,h in [(-.416,2.301,.212,.024),(-.359,2.252,.087,.086),(-.485,2.141,.063,.031)]:
        box(x,11.455,z,w,.01,h,m['black'])
    for j in range(8):box(.123+j*.055,11.455,2.07,.031,.009,.028,m['black'],-.26)
    # P045: sideways condenser, jogged downpipe and shallow white entrance light.
    box(-1.635,11.853,.726,.391,.814,1.209,m['ac'])
    for i in range(6):box(-1.793+i*.062,12.267,.726,.031,.013,1.081,m['fix'])
    for i in range(9):box(-1.631,12.279,.223+i*.125,.371,.017,.017,m['al'])
    box(0,11.49,2.943,3.912,.31,.105,m['cap'])
    box(-.677,11.545,2.872,1.512,.116,.057,m['lamp'])
    for a,c in [((-2.027,11.851,.09),(-2.027,11.851,2.464)),((-2.027,11.851,2.464),(-1.812,11.693,2.829)),
                ((-1.812,11.693,2.829),(-1.812,11.693,TOP+.36))]:
        t(a,c,.052,m['cap'],8)
    # The rear of the stair shows four small rectangular horizontal openings, not a curtain wall.
    for i in range(4):
        z=.09+i*STOREY
        for side in (-1,1):box(side*1.571,-11.548,z+STOREY/2,1.098,.212,STOREY,m['ash' if i==0 else 'white'])
        for zz,hh in ((.596,1.192),(3.097,1.466)):box(0,-11.548,z+zz,2.05,.212,hh,m['ash' if i==0 else 'white'])
        box(0,-11.517,z+1.778,2.036,.017,1.168,m['glass']);box(0,-11.609,z+1.778,.049,.067,1.182,m['green'])
        for side in (-1,1):box(side*2.059,-11.754,z+1.914,.128,.593,3.83,m['white'])
    # Raised stair head with an inset square white frame and shallow triangular pediment at each end.
    for d in (-1,1):
        y=d*11.526
        for side in (-1,1):
            box(side*1.512,y,16.169,1.211,.274,1.52,m['white'])
            box(side*2.011,y-d*1.23,16.223,.212,2.475,1.626,m['white'])
            box(side*.783,y+d*.13,16.221,.161,.271,1.364,m['paint'])
        for z in (15.596,16.864):box(0,y+d*.13,z,1.689,.271,.161,m['paint'])
        box(0,y,16.216,1.838,.176,1.59,m['shadow'])
        box(0,y+d*.117,16.216,1.448,.028,1.128,m['glass'])
        box(0,y+d*.158,15.495,2.077,.351,.108,m['shadow'])
        vs=[(x,y+s,z) for s in (-.147,.147) for x,z in [(-2.12,16.92),(2.12,16.92),(0,17.744)]]
        b.add(vs,[(0,1,2),(5,4,3),(0,3,4,1),(1,4,5,2),(2,5,3,0)],m['white'])
        box(0,y-d*1.203,16.961,4.11,2.258,.142,m['cap'])
        box(0,y-d*2.349,16.218,4.158,.222,1.606,m['white'])
    u.add(b,'高窗翼楼 · 门厅门扇、提窗、山花与挑空楼板')
    b=Parts();box=b.box;t=b.tube
    # Two staggered flights per storey with a clear entrance under the first return.
    for level in range(3):
        for half in (0,1):
            y=7.551+1.555*half;sign=(-1 if half==0 else 1);z=.09+(level+.5*half)*STOREY
            dz=STOREY/22.;dx=2.174/11
            for i in range(11):
                x=sign*(-1.087+dx*(i+.5));h=z+(i+1)*dz
                box(x,y,h-.142,dx+.002,1.427,.284,m['cap'])
                box(x-sign*dx*.44,y,h-.015,.031,1.429,.029,m['slab'])
            for edge in (-.66,.66):
                for i in range(12):
                    x=sign*(-1.087+i*dx);h=z+dz*i
                    t((x,y+edge,h-.033),(x,y+edge,h+.938),.0154,m['bars'],5)
                t((-1.087*sign,y+edge,z+.94),(1.087*sign,y+edge,z+1.915+.94),.03,m['steel'],7)
            box(1.551*sign,8.327,z+1.834,.933,3.039,.162,m['slab'])
            for i in range(6):box(sign*(1.1+.175*i),9.804,z+2.374,.026,.027,.922,m['bars'])
            box(sign*1.553,9.804,z+2.849,.93,.055,.041,m['steel'])
    box(1.554,8.324,.011,.933,3.094,.158,m['slab'])
    u.add(b,'高窗翼楼 · 六跑楼梯与不锈钢扶手')
    u.light(.01,10.638,13.897,291,2.568,1.527,(.91,.956,1))
    # Book spines and shelving are visible at lower right in P030.
    rng=Random(30);b=Parts();box=b.box
    for x in (3.239,4.667,7.982,9.410,10.838):
        for side in (-1,1):box(x+side*.687,9.193,1.129,.041,.413,2.088,m['cap'])
        box(x,9.012,1.135,1.39,.035,2.092,m['pale'])
        for i in range(6):
            z=.169+i*.397;box(x,9.192,z,1.374,.419,.038,m['cap'])
            if i==5:continue
            for j in range(11):
                if rng.random()<.146:continue
                h=rng.uniform(.183,.345);xx=x+.115*(j-5)
                box(xx,9.212,z+.017+h*.5,.104,.316,h,m[rng.choice(('blue','pale','aqua','jade','cream','ochre','rust'))])
                box(xx,9.376,z+.069,.087,.012,.037,m['pale'])
    u.add(b,'高窗翼楼 · 窗内藏书与五层书架')
    u.light(7.076,10.487,3.562,279,8.936,1.52,(.93,.975,1))

def _outside(u,m):
    from garden_v4 import _oval
    b=Parts();box=b.box;t=b.tube;rng=Random(133)
    box(0,0,-.119,58.4,58.0,.195,m['wet'])
    # Road on two perpendicular sides, paver courtyard on the third.
    box(0,16.409,-.021,58.1,8.15,.038,m['wet'])
    box(20.71,-4.82,-.021,8.86,34.213,.038,m['wet'])
    for i in range(9):box(-24.5+i*6.21,16.526,.001,2.79,.14,.006,m['mark'])
    for i in range(6):box(20.594,-17.981+i*6.101,.002,.143,2.8,.006,m['mark'])
    box(-6.08,-19.995,-.018,44.608,15.642,.041,m['yard'])
    for i in range(53):box(-27.95+.84*i,-20.79,.005,.012,13.936,.007,m['slab'])
    for i in range(28):box(-6.20,-27.566+i*.509,.005,44.011,.012,.006,m['slab'])
    box(0,12.559,.024,4.287,2.519,.105,m['slab'])
    for sx in (-1,1):
        box(sx*8.329,12.889,.05,12.366,1.655,.141,m['moss'])
        box(sx*8.329,13.709,.084,12.427,.093,.169,m['curb'])
        box(sx*2.173,12.917,.087,.103,1.672,.168,m['curb'])
        for i in range(4):
            x=sx*(3.792+i*2.714)
            _oval(b,(x,12.924,.713),.734,.661,.693,m['leaf'],11)
            for j in range(32):
                a=j*2.39;h=rng.uniform(-.78,.89);r=.694*(1-h*h)**.5
                _oval(b,(x+r*cos(a),12.906+r*sin(a),.721+h*.69),.128,.117,.113,
                      m['tip' if j%3 else 'leaf'],5)
        for j in range(187):
            x=sx*rng.uniform(2.28,14.22);y=rng.uniform(12.189,13.59);h=rng.uniform(.134,.223)
            b.add([(x-.042,y,h),(x,y+.032,h+.032),(x+.042,y,h),(x,y-.032,h+.014)],
                  [(0,2,1),(0,3,2)],m[rng.choice(('red','pink','tip','shade','leaf'))])
    box(15.45,-.132,.05,1.843,24.887,.141,m['moss'])
    box(16.369,-.126,.085,.121,24.94,.164,m['curb'])
    box(0,-12.886,.049,29.08,1.674,.141,m['moss'])
    box(0,-13.71,.088,29.30,.114,.174,m['curb'])
    for side in (-1,1):
        for i in range(7):
            a=.5*pi*i/7;d=.5*pi*(i+1)/7
            vs=[(14.542+r*cos(q),side*(12.057+r*.91*sin(q)),z) for z in (-.021,.169)
                 for r,q in [(1.772,a),(1.89,a),(1.89,d),(1.772,d)]]
            b.add(vs,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)],m['curb'])
            b.add([(14.548,side*12.056,.111),(14.548+1.811*cos(a),side*(12.056+1.658*sin(a)),.111),
                   (14.548+1.811*cos(d),side*(12.056+1.658*sin(d)),.111)],[(0,1,2)],m['moss'])
    for x,y in [(15.974,9.74),(15.973,-1.626),(15.975,-10.902),(-6.373,-13.381)]:
        t((x,y,.095),(x,y,2.84),.043,m['iron'],8)
        t((x,y,.111),(x,y,.591),.071,m['iron'],8)
        _oval(b,(x,y,2.96),.137,.137,.198,m['cream'],9)
        t((x,y,3.078),(x,y,3.139),.171,m['iron'],9)
        t((x,y,3.136),(x,y,3.238),.081,m['iron'],8)
    for x in (-9.636,-3.421,3.842,11.041):
        for j in range(5):
            _oval(b,(x+rng.uniform(-.47,.48),-13.032+rng.uniform(-.196,.239),.229+j*.073),
                .412-j*.037,.251,.247,m['rock' if j%2 else 'cap'],6)
    t((16.951,14.54,-.029),(16.951,14.54,.006),.371,m['iron'],25)
    for i in range(9):box(16.951,14.54+(i-4)*.062,.008,.465,.015,.006,m['shadow'])
    u.add(b,'高窗翼楼 · 围边树池、粉红花带和雨后道路')
    # Repeat a single lightweight sapling. No new external botany or texture dependencies.
    b=Parts();t=b.tube
    t((0,0,-.069),(.06,-.03,1.803),.066,m['wood'],8)
    for j in range(9):
        a=j*2.399;z=1.987+.963*rng.random()
        p=(rng.uniform(.53,.927)*cos(a),rng.uniform(.52,.915)*sin(a),z)
        t((.047,-.021,.716+j*.069),p,.029,m['wood'],6)
        _oval(b,p,.611,.578,.757,m['leaf' if j%3 else 'shade'],7)
        for i in range(35):
            ang=i*2.401;h=rng.uniform(-.846,.97);r=.663*(1-h*h)**.5
            x=p[0]+r*cos(ang);y=p[1]+r*sin(ang);zz=z+.746*h
            dx=.119*cos(ang);dy=.119*sin(ang)
            b.add([(x-dx,y-dy,zz),(x-.38*dy,y+.38*dx,zz+.043),(x+dx,y+dy,zz-.056),
                (x+.38*dy,y-.38*dx,zz-.019)],[(0,2,1),(0,3,2)],m['tip' if i%3 else 'leaf'])
    me=b.mesh('高窗翼楼 · 树院小乔木')
    spots=[(15.33,12.468-3.434*i) for i in range(8)]+[(13.93-3.36*i,-12.931) for i in range(9)]
    for x,y in spots:
        ob=u.put(me,x,y,.109,x+y*.25);r=rng.uniform(.79,1.11)
        ob.scale=(r,r,r*rng.uniform(.91,1.125))
    return len(spots)

def build(s):
    if s.get('sdz_library_side_v4'):return json.loads(s['sdz_library_side_v4'])
    u=Unit(s,'V4 待定位 · 整面高窗参考翼楼',PAD,
        'P030、045、278、396 侧门立面，P068、133、179、236、364 树院及转角。'
        '三面相对关系与层高按窗格、空调和门扇推定。书架可见，尚不足以确认图书馆归属。')
    m=_materials();openings,ac=_facades(u,m);_tower(u,m);trees=_outside(u,m)
    d=dict(floors=4,flights=6,facade_openings=openings,exterior_ac=ac+1,young_trees=trees)
    s['sdz_library_side_v4']=json.dumps(d)
    return d
