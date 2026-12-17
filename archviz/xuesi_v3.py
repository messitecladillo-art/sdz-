"""P012, P072, P079, P083, P292 and P310. South channel at the foot of Bijia hill.
The existing axis is retained. Ramp length, sculpture and elevation are approximations.
"""
import bpy, math, json
from math import sin,cos,pi,sqrt
from random import Random
from streetlife import Parts,mat
from pond_v2 import stone,rectpost
from south_west import ring_sector,extrude
from details_v2 import inscription

X=91.
C=308.40
END=316.80
LOW=-.653
VIEWS={
 'xuesi':('学思桥 · 望向牌坊和弧阶',(90.54,300.87,1.855),(91.14,310.51,.982),26),
 'xuesi_name':('学思桥 · 题名与狮柱',(91.99,307.99,2.61),(89.24,308.47,1.755),33),
 'sunken':('南苑 · 六重弧阶与桥堍灯',(92.62,322.11,3.143),(90.67,316.49,-.023),19)
}

def prepare(s):
    from campus_v2 import _src_parts
    from laixiu import erase
    def owner(label):return next(o for o in s.objects if o.type=='MESH' and label in o.name)
    lanes=owner('环池步道与花架')
    ids=[]
    for ix,lo,hi in _src_parts(lanes.data):
        if (lo[0]>89 and hi[0]<93 and lo[1]>301 and hi[1]<320) or (
            lo[0]<97.5 and hi[0]>85.6 and lo[1]>315 and hi[2]<.09):ids.extend(ix)
    erase(lanes,ids)
    land=owner('砚池 · 岸线与环山水道').data
    # Carve a notch in the existing polygon, keeping the two banks and the
    # water recess. The replacement paving spans the notch up to the old path.
    moved=0
    for ix,lo,hi in _src_parts(land):
        if lo[0]>6 or hi[1]<324:continue
        for i in ix:
            v=land.vertices[i].co
            if 88.8<v.x+150<95.4 and 315<213-v.y<317:
                v.x=(85.27 if v.x+150<90 else 97.56 if v.x+150>94 else X)-150
                v.y=213-323.35;moved+=1
    if moved!=6:raise ValueError(('South bank changed',moved))
    land.update()
    # Only the obstructions directly in the stepped approach are relocated.
    for ob in s.objects:
        x,y=ob.location.x+150,213-ob.location.y
        if ob.type=='MESH' and 86<x<97 and 313.9<y<321.2:ob.location.x+=-6 if x<91 else 6
    s['removed_south_crossing_vertices']=len(ids)


def height(y):
    if y<307.26:return .155+.984*max(0,(y-301.26)/6)
    if y>309.54:return 1.139-1.792*min(1,(y-309.54)/7.26)
    return 1.139


def prism(b,x0,x1,y0,y1,z0,z1,h,m):
    pts=[(x,y,z+dh) for dh in (-h,0.) for x,y,z in (
        (x0,y0,z0),(x1,y0,z0),(x1,y1,z1),(x0,y1,z1))]
    b.add(pts,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)


def deck(b,m):
    # Elliptical intrados, stone spandrels and separate voussoir faces.
    def under(t):return -1.52+2.10*sqrt(max(0.,1.-((t-C)/5.38)**2))
    ts=sorted(set([301.26,307.26,309.54,END]+[C-5.38*cos(pi*i/52) for i in range(53)]))
    for a,d in zip(ts,ts[1:]):
        v=[(x,y,h) for fn in (under,lambda y:height(y)-.115)
           for x,y in [(X-1.91,a),(X+1.91,a),(X+1.91,d),(X-1.91,d)] for h in [fn(y)]]
        b.add(v,[(3,2,1,0),(4,5,6,7),(1,2,6,5),(3,0,4,7)],m['soffit'])
    for side in (-1,1):
        x=X+side*1.918
        for j in range(33):
            a=pi*j/33+.002;d=pi*(j+1)/33-.002
            vs=[(x,C-r*cos(t),-1.52+h*sin(t)) for r,h,t in
                [(5.38,2.10,a),(5.38,2.10,d),(5.63,2.343,d),(5.63,2.343,a)]]
            b.add(vs,[(0,1,2,3) if side==1 else (3,2,1,0)],m['white' if j%4 else 'relief'])
    # The stone ramp and the walking treads are different surfaces.
    for y0,y1,n in ((301.26,307.26,9),(309.54,END,13)):
        for i in range(n):
            a=y0+(y1-y0)*i/n;d=a+(y1-y0)/n
            z0=height(a);z1=height(d)
            for side in (-1,1):
                x=X+side*1.347
                b.box(x,(a+d)/2,max(z0,z1)-.146,.826,d-a-.004,.292,m['step'])
                b.box(x,(a+.034 if z1>z0 else d-.034),max(z0,z1)+.0005,.798,.018,.002,m['edge'])
        for i in range(n+1):
            a=y0+(y1-y0)*i/(n+1)+.002;d=y0+(y1-y0)*(i+1)/(n+1)-.002
            for side in (-1,1):
                x=X+side*.466
                prism(b,x-.464,x+.464,a,d,height(a),height(d),.16,m['slab' if i%3 else 'slab2'])
    for i in range(3):
        b.box(X,307.64+.76*i,1.058,3.715,.756,.162,m['slab'])
    b.box(X,300.167,.08,3.78,2.185,.15,m['slab2'])
    b.box(X,297.02,.025,2.52,4.16,.15,m['slab2'])
    def flower(t,r):return (X+r*cos(t),C+r*sin(t),1.14)
    for mode in range(3):
        pts=[flower(t,.70 if mode==0 else .072 if mode==1 else .33+.237*cos(5*t)) for t in (i*pi/80 for i in range(161))]
        for u,v in zip(pts,pts[1:]):b.tube(u,v,.007,m['edge'],5)


def oval(b,x,y,z,rx,ry,rz,m,n=10):
    vs=[(x,y,z-rz)];fs=[]
    for j in range(1,6):
        t=pi*j/6
        vs.extend((x+rx*sin(t)*cos(i*2*pi/n),y+ry*sin(t)*sin(i*2*pi/n),z-rz*cos(t)) for i in range(n))
    vs.append((x,y,z+rz))
    for i in range(n):
        k=(i+1)%n;fs.extend([(0,1+k,1+i),(4*n+i+1,4*n+k+1,len(vs)-1)])
        for j in range(4):
            a=j*n+1;fs.append((a+i,a+k,a+k+n,a+i+n))
    b.add(vs,fs,m)


def lion(b,x,y,z,side,m):
    # Hand-modelled guardian with a curled mane, muzzle, paired paws and ears.
    def blob(u,v,h,a,d,c,key='white',n=10):oval(b,x-u*side,y+v,z+h,a,d,c,m[key],n)
    blob(-.022,0,.104,.092,.09,.119)
    blob(.018,0,.215,.108,.119,.098)
    blob(.098,0,.188,.064,.079,.037,'relief')
    blob(.147,0,.204,.021,.041,.015,'soffit',8)
    for s in (-1,1):
        blob(.074,s*.060,.044,.060,.039,.032)
        blob(-.039,s*.084,.274,.041,.047,.041)
        blob(.112,s*.050,.236,.013,.013,.009,'soffit',8)
        blob(.095,s*.052,.252,.033,.045,.016,'white',8)
    for i in range(7):
        a=i*pi/6
        blob(-.047,.105*cos(a),.203+.080*sin(a),.044,.035,.044,'relief',7)


def rails(b,m,col):
    marks=[301.26,303.26,305.26,307.26,309.54,311.96,314.38,END]
    for s in (-1,1):
        x=X+s*1.805
        for i,y in enumerate(marks):
            z=height(y)
            rectpost(b,x,y,z,.247,.244,[(0,1.15,.014),(.083,1.15,.014),(.121,1,.011),
                  (.799,1,.012),(.853,1.1,.014),(.962,1.1,.017),(.989,1.15,.019)],m['white'])
            lion(b,x,y,z+.99,s,m)
            for k in range(3):
                for t in (-1,1):
                    h=z+.21+.154*k
                    b.tube((x-s*.126,y,h),(x-s*.125,y+t*.061,h+.076),.007,m['relief'],5)
        for i,(a,d) in enumerate(zip(marks,marks[1:])):
            a+=.109;d-=.109
            for w,h,th,key in ((.205,.095,.204,'soffit'),(.134,.542,.46,'white'),
                 (.155,.575,.04,'relief'),(.164,.808,.122,'white')):
                prism(b,x-w/2,x+w/2,a,d,height(a)+h,height(d)+h,th,m[key])
            for t in [.073,.5,.927]:
                y=a+(d-a)*t;z=height(y)
                b.box(x,y,z+.631,.118,.102,.161,m['white'])
                for sign in (-1,1):
                    oval(b,x,y+sign*.061,z+.687,.067,.079,.042,m['relief'],8)
            if i!=3:
                for k in range(7):
                    y=a+.19+(d-a-.38)*k/6
                    z=height(y)+.193
                    dy=(d-a)*.244*(1 if k%2 else -1)
                    pts=[(x-s*.068,y+.50*dy*(t-.5),z+.229*t+.05*sin(pi*t)) for t in (l/5 for l in range(6))]
                    for u,v in zip(pts,pts[1:]):b.tube(u,v,.009,m['relief'],5)
            elif s==-1:
                inscription(col,'學 思 橋',(x+.070,C,1.458),1.151,.248,m['jade'],normal=(1,0,0),depth=.004)
        for t,y in ((-1,301.26),(1,END)):
            for j in range(4):
                u=y+t*(.18+.182*j)
                b.tube((x-.084,u,height(y)+.295-.055*j),(x+.084,u,height(y)+.295-.055*j),.31-.06*j,m['white'],22)
            b.box(x,y+.428*t,height(y)+.064,.171,.857,.135,m['relief'])


def landing(b,m):
    # The camera at P083 sees six concentric kerbs and flush circular uplights.
    r0=3.51;rise=.12;run=.391;radius=r0+run*6
    b.box(X,END-.548,LOW-.211,11.85,1.096,.42,m['soffit'])
    ring_sector(b,X,END,0,r0,0,pi,LOW,.352,m['slab'],72)
    for j in range(6):
        r=r0+j*run;z=LOW+rise*(j+1);n=17+j*2
        ring_sector(b,X,END,r-.004,r+run,0,pi,z-.019,.427,m['soffit'],72)
        for i in range(n):
            a=pi*i/n+.0007;d=pi*(i+1)/n-.0007
            ring_sector(b,X,END,r,r+run,a,d,z,.13,m['step' if (i+j)%3 else 'slab2'],4)
    for i in range(6):
        a=pi*(i+.55)/6.1;x=X+2.76*cos(a);y=END+2.76*sin(a)
        for r,h,key in [(.129,.003,'metal'),(.090,.005,'lamp')]:
            b.tube((x,y,LOW-.022),(x,y,LOW+h),r,m[key],28)
    for j in range(9):
        y=END+(j+.5)*.39
        for s in (-1,1):
            x=X+s*(sqrt(max(0,r0*r0-(y-END)**2))*.49)
            b.box(x,y,LOW+.0004,1.85,.006,.001,m['edge'])
    # Fill between the circular edge and the cut in the bank. The footway
    # continues to either side and meets the plaza beyond the lawn panels.
    for j in range(60):
        def pt(a,R):return X+R*cos(a),END+R*sin(a)
        def outer(a):return min(6.76/max(.000001,sin(a)),7.47/max(.000001,abs(cos(a))))
        a=pi*j/60;d=pi*(j+1)/60
        extrude(b,[pt(a,radius-.016),pt(a,outer(a)),pt(d,outer(d)),pt(d,radius-.016)],-.854,.066,m['slab2'])
    for i in range(8):
        b.box(X+.136*i,323.85+i*.927,.094+.0079*i,4.14,.929,.062,m['slab2'])
    for s in (-1,1):
        b.box(X+s*5.515,325.136,.252,5.56,3.22,.36,m['red'])
        b.box(X+s*5.515,325.136,.436,5.36,3.025,.019,m['grass'])
    # Irregular local Taihu limestone, flanking the two wing walls.
    rng=Random(188)
    for s in (-1,1):
        for i in range(14):
            x=X+s*rng.uniform(2.02,5.71);y=END+rng.uniform(-.57,.38)
            ht=rng.uniform(.46,1.51)
            for k in range(4):
                oval(b,x+rng.uniform(-.114,.114),y+rng.uniform(-.13,.13),LOW+ht*(k+.37)/4,
                     rng.uniform(.174,.38),rng.uniform(.182,.36),ht*.265,m['relief' if k%2 else 'soffit'],7)


def build(s):
    col=bpy.data.collections.new('18 学思桥 · 南坡至孔子广场');s.collection.children.link(col)
    m={}
    for label,tint,rough in [('slab',(.315,.301,.274),.31),('slab2',(.371,.362,.342),.36),
          ('step',(.307,.312,.302),.41),('white',(.497,.483,.439),.68),
          ('soffit',(.202,.207,.186),.76),('relief',(.344,.338,.284),.50)]:
        m[label]=stone('学思 · '+label,[tuple(a*f for a in tint) for f in (.48,1,1.32)],rough)
    for key,rgb in [('edge',(.12,.125,.110)),('jade',(.024,.126,.078)),('lamp',(.66,.81,.78)),
          ('metal',(.062,.082,.079)),('red',(.253,.075,.054)),('grass',(.143,.20,.057))]:
        m[key]=mat('学思 · '+key,rgb,.41 if key=='metal' else 0,.56)
    for name,fn in (('学思桥 · 单拱、分道踏步和花心坡道',deck),('学思桥 · 狮首望柱与卷云栏',rails),
            ('学思桥 · 下沉扇台和弧阶',landing)):
        b=Parts()
        if fn==rails:fn(b,m,col)
        else:fn(b,m)
        o=bpy.data.objects.new(name,b.mesh(name));o.location=(-150,213,0)
        col.objects.link(o);o['arch_no_bevel']=True
    s['xuesi_basis']='题名 P012，坡阶 P079，花心及牌坊方向 P072，弧阶地灯 P083、P292、P310。旧平桥原轴线，长度和标高推定。'
    return s['xuesi_basis']
