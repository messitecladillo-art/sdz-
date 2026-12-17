"""Two independent photographic studies on the off-site workbench.
V022 66.7–70.1 s, clockwise; P126, counterclockwise. Ground registration,
heights, orientation, contours, adjacent buildings and vehicle counts inferred.
Only the visible relative positions are significant. No titles or plate text.
"""
from math import sin,cos,pi,hypot,atan2
from random import Random
import bpy,json
from gym_v4 import Unit
from streetlife import Parts,mat

V4_TEXT=''
PADS=((650.,1375.,-90.),(740.,1375.,-90.))
VIEWS={}
def _shot(i,key,name,a,b,lens):
    def p(v):return tuple(x+y for x,y in zip(v,PADS[i]))
    VIEWS[key]=('待定位参考 · '+name,p(a),p(b),lens)
_shot(0,'canal_window','窗前俯看弯渠和拱桥',(0.,13.01,8.71),(.93,-1.69,2.53),20.6)
_shot(0,'canal_rail','沿白栏望向拱桥',(-3.96,8.39,1.62),(3.65,-6.5,.431),26.0)
_shot(1,'court_parking','绿框窗与方格停车院',(0.,18.73,8.25),(.41,-5.08,2.94),24.6)
def prepare(s):pass

def _palette():
    colors=dict(granite='918c82',ash='aaa8a0',wash='c7c2b7',cream='d8d1c1',pearl='e8e5da',
        mint='b3bbb7',glass='4e6769',grey='6f7773',sage='7f936e',rail='e1e1d7',wall='807767',
        stone='756958',light='a0937d',mortar='584f48',bank='a79b85',canopy='c9d0cb',rust='9e694b',
        brown='61473b',umber='533e32',window='173738',sash='233c3a',seal='202827',iron='454e49',
        steel='9aaba9',ochre='b38157',water='184d3b',waterbed='293e30',earth='73654f',
        leaf='395d38',pine='314e3f',dark='264332',grass='718344',lime='81984a',twig='463e32',
        car='edede7',orange='dc7c30',ink='32383f',silver='b6b8b4',rubber='222429',lamp='eff1de',
        red='aa3231',plates='205486',roof='845148',distant='b2aaa0',redroof='975d4d',blue='8a9caa')
    def linear(h):
        return tuple(c/12.92 if c<.04045 else ((c+.055)/1.055)**2.4
                     for c in (v/255 for v in bytes.fromhex(h)))
    m={k:mat('水巷与车院 · '+k,linear(v),.55 if k in ('steel','iron','silver') else .0,
             .24 if k in ('glass','window','sash','ink','car','silver','orange') else .68)
       for k,v in colors.items()}
    for key,c1,c2,cement,sx,sy,gap,vertical in [
        ('tiles','c9c7bf','cfccc4','777c77',.118,.118,.0036,True),
        ('grid','c2b9a9','d5ccbb','736d62',.286,.286,.008,False),
        ('oldbrick','837c72','60564a','4b473e',.367,.127,.005,True)]:
        v=mat('水巷与车院 · '+key,linear(c1),0,.599);m[key]=v
        nt=v.node_tree;n=nt.nodes;link=nt.links.new
        bs=n.get('Principled BSDF');tx=n.new('ShaderNodeTexBrick')
        tx.offset=.5 if key=='oldbrick' else .0
        co=n.new('ShaderNodeTexCoord').outputs['Object']
        if vertical:
            sep=n.new('ShaderNodeSeparateXYZ');link(co,sep.inputs[0]);add=n.new('ShaderNodeMath')
            add.operation='ADD';link(sep.outputs[0],add.inputs[0]);link(sep.outputs[1],add.inputs[1])
            comb=n.new('ShaderNodeCombineXYZ');link(add.outputs[0],comb.inputs[0]);link(sep.outputs[2],comb.inputs[1])
            co=comb.outputs[0]
        link(co,tx.inputs['Vector'])
        for name,c in [('Color1',c1),('Color2',c2),('Mortar',cement)]:tx.inputs[name].default_value=(*linear(c),1)
        for name,v0 in [('Scale',1.),('Mortar Size',gap),('Brick Width',sx),('Row Height',sy)]:tx.inputs[name].default_value=v0
        link(tx.outputs['Color'],bs.inputs['Base Color'])
        bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.23;bump.inputs['Distance'].default_value=.002
        link(tx.outputs['Fac'],bump.inputs['Height']);link(bump.outputs[0],bs.inputs['Normal'])
    v=m['water'];n=v.node_tree.nodes;link=v.node_tree.links.new;p=n.get('Principled BSDF').inputs
    p['IOR'].default_value=1.333;p['Roughness'].default_value=.095;p['Transmission Weight'].default_value=.18
    p['Coat Weight'].default_value=.48;p['Coat Roughness'].default_value=.087
    tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=3.57;tex.inputs['Detail'].default_value=2.6
    pos=n.new('ShaderNodeTexCoord');link(pos.outputs['Object'],tex.inputs[0])
    bump=n.new('ShaderNodeBump');bump.inputs['Distance'].default_value=.0072;bump.inputs['Strength'].default_value=.156
    link(tex.outputs[0],bump.inputs['Height']);link(bump.outputs[0],p['Normal'])
    return m

def _crown(b,p,w,d,h,matl,rng,n=8):
    x,y,z=p;pts=[];faces=[]
    for j,(f,e) in enumerate(((.39,-.88),(.94,-.36),(.97,.31),(.5,.86))):
        for k in range(n):
            a=k*2*pi/n+.193*j;r=f*rng.uniform(.88,1.12)
            pts.append((x+r*w*cos(a),y+r*d*sin(a),z+h*(e+rng.uniform(-.126,.126))))
            if j:
                i=j*n+k;l=j*n+(k+1)%n
                faces.append((i-n,l-n,l,i))
    faces.extend([tuple(range(n-1,-1,-1)),tuple(range(3*n,4*n))])
    b.add(pts,faces,matl)

def _tree(m,kind):
    b=Parts();rng=Random(66+kind)
    b.tube((0,0,-.09),(.042,.023,4.462 if not kind else 6.71),.111,m['twig'],8)
    for i in range(10 if not kind else 26):
        a=2.4*i;dist=(1.03+.298*sin(i)) if not kind else 1.612-.045*i
        h=(3.01+.182*i) if not kind else 2.31+.177*i
        center=(cos(a)*dist,sin(a)*dist,h)
        b.tube((0,.011,h-.961),center,.048,m['twig'],6)
        if not kind:
            _crown(b,center,1.264,1.294,1.32,m['leaf' if i%2 else 'dark'],rng)
        else:
            _crown(b,center,.72*dist,.65*dist,.384,m['pine'],rng)
        for k in range(23):
            t=k*2.4+i;u=cos(t);v=sin(t);q=rng.uniform(-.89,.92);r=(1-q*q)**.5
            x=center[0]+r*u*(1.289 if not kind else .74*dist)
            y=center[1]+r*v*(1.304 if not kind else .684*dist)
            z=h+q*(1.262 if not kind else .367);l=rng.uniform(.122,.294)
            b.add([(x,y,z),(x+l*.43*u-.084*v,y+l*.43*v+.084*u,z+.063),(x+l*u,y+l*v,z-.096),
                   (x+l*.43*u+.084*v,y+l*.43*v-.084*u,z+.018)],
                 [(0,2,1),(0,3,2)],m['pine' if kind else ('grass' if k%3==2 else 'leaf')])
    return b.mesh('院内雪松' if kind else '水巷与车院 · 乔木树冠')

def _window(u,m,y,eye,parking):
    # Open casement: keep a clear sightline, with a doubled sliding track and a small catch.
    b=Parts();box=b.box;h=eye-.927
    face='sash' if parking else 'ash'
    box(0,y,h-.468,13.521,.334,.936,m['tiles'])
    box(0,y,h+.028,13.713,.544,.054,m['tiles'])
    for d in (-1,1):
        box(d*3.772,y,h+1.512,4.122,.31,3.012,m['tiles'])
        box(d*1.674,y,h+1.411,.107,.137,2.801,m[face])
    box(0,y,h+2.814,3.422,.26,.206,m['tiles'])
    for j in range(3):
        box(0,y-.056+j*.061,h+.104,3.36,.031,.087,m[face])
        box(0,y-.056+j*.061,h+2.66,3.36,.039,.096,m[face])
    for x in ((-.396,.702) if parking else (-.804,1.047)):
        for side in (-1,1):
            box(x+.044*side,y+.031*side,h+1.396,.076,.078,2.563,m[face])
            box(x+.013*side,y+.067,h+1.396,.007,.01,2.563,m['seal'])
        box(x+.062,y+.123,h+.813,.044,.098,.093,m['iron'])
        box(x+.072,y+.167,h+.747,.041,.033,.184,m['seal'])
    box(0,y+1.891,h-1.002,13.74,3.718,.173,m['wash'])
    u.add(b,'车院 · 深绿推拉窗和执手' if parking else '水巷 · 白瓷砖窗台和双轨铝窗')

def _blocks(b,m,x,y,width,floors,n,base=0.,far=False):
    box=b.box;dz=3.45 if far else 3.746
    box(x,y-3.99,base+dz*floors/2,width,7.98,dz*floors,m['distant' if far else 'tiles'])
    w=width/n
    for j in range(floors):
        z=base+j*dz
        box(x,y+.053,z+.273,width+.064,.109,.222,m['ash'])
        for i in range(n):
            xx=x-w*.5*(n-1)+i*w
            box(xx,y+.068,z+2.014,w*.784,.163,1.697,m['glass' if not far else 'grey'])
            box(xx,y+.175,z+2.355,w*.79,.062,.055,m['iron'])
            for k in (-1,0,1):box(xx+w*k*.19,y+.163,z+2.017,.054,.078,1.691,m['sash'])
            if i%3==1 and not far:
                box(xx-.436*w,y+.162,z+dz/2,.323,.231,dz-.018,m['ash'])
                for d in (-1,1):box(xx-.436*w+d*.18,y+.252,z+dz/2,.074,.206,dz-.01,m['pearl'])
    box(x,y-3.91,base+dz*floors+.103,width+.303,8.426,.258,m['cream'])

def _cross(b,pts,m):
    b.add(pts,[(0,1,2,3)],m)

def _pierced(b,m,a,c):
    # Two actual quatrefoil openings per panel, each with a recessed reveal.
    x,y=a;dx=c[0]-x;dy=c[1]-y;L=hypot(dx,dy);dx/=L;dy/=L;ang=atan2(dy,dx)
    def pt(u,z,v=0):return x+u*dx-v*dy,y+u*dy+v*dx,z
    for l in (L*.25,L*.75):
        def ring(j,outer,side):
            s=2*pi*j/24;u=cos(s);v=sin(s)
            if outer:
                r=1/max(abs(u),abs(v));ex=.25*L*r*u;ey=.248*r*v
            else:
                r=1+.126*cos(4*s);ex=L*.142*r*u;ey=.136*r*v
            return pt(l+ex,.342+ey,.056*side)
        for i in range(24):
            for side in (-1,1):
                vs=[ring(j,f,side) for j,f in ((i,0),(i,1),(i+1,1),(i+1,0))]
                _cross(b,vs if side==-1 else vs[::-1],m['rail'])
            _cross(b,[ring(j,0,d) for j,d in ((i,-1),(i+1,-1),(i+1,1),(i,1))],m['wash'])
    for z,w,h in [(.083,.166,.094),(.587,.138,.071),(.846,.151,.106)]:
        b.box(*pt(L/2,z),L+.012,w,h,m['rail'],ang)
    b.box(*pt(L/2,.696),.114,.106,.222,m['rail'],ang)
    b.box(*pt(0,.498),.157,.179,1.069,m['rail'],ang)
    b.box(*pt(0,1.026),.19,.194,.084,m['rail'],ang)
    b.tube(pt(0,1.053),pt(0,1.174),.069,m['rail'],8)


def _prism(b,poly,y,d,material):
    # Profile ordered anticlockwise in x,z, extruded from north to south.
    n=len(poly);pts=[(x,yy,z) for yy in (y-d*.5,y+d*.5) for x,z in poly]
    b.add(pts,[tuple(range(n)),tuple(reversed(range(n,2*n)))]+
          [(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],material)

def _bridge(b,m):
    y=-15.04
    # Open soffit, individual stone arch blocks and two low parapets.
    def p(t,r):return 4.6+r*cos(t),-.725+r*sin(t)
    def top(x):return 1.977-.046*(x-4.6)**2
    for j in range(20):
        a=j*pi/20;c=(j+1)*pi/20
        _prism(b,[p(a,2.199),p(a,2.476),p(c,2.476),p(c,2.199)],y,2.108,
               m['bank' if j%3 else 'ash'])
        q,r=p(a,2.476),p(c,2.476)
        _prism(b,[r,q,(q[0],top(q[0])),(r[0],top(r[0]))],y,2.013,m['oldbrick'])
    for side in (-1,1):
        x=4.60+side*2.476;xx=4.6+side*3.711
        l,h=sorted((x,xx))
        _prism(b,[(l,-1.17),(h,-1.17),(h,top(h)),(l,top(l))],y,2.014,m['oldbrick'])
        for j in range(7 if side==1 else 4):
            z=top(xx)-(j+1)*.169
            b.box(xx+side*(j+.50)*.322,y,z*.5,.325,2.021,z,m['ash'])
    for j in range(10):
        l=4.6+(j-5)*.7422;h=l+.7422
        _prism(b,[(l,top(l)-.009),(h,top(h)-.009),(h,top(h)+.057),(l,top(l)+.057)],
               y,2.129,m['wash'])
        for d in (-1,1):
            yy=y+d*.942
            for off in (.365,.714):
                b.tube((l,yy,top(l)+off),(h,yy,top(h)+off),.076,m['wash'])
            if j%2==0:b.box(l,yy,top(l)+.491,.174,.176,.913,m['ash'])
    for d in (-1,1):b.box(h,y+d*.942,top(h)+.491,.174,.176,.913,m['ash'])

def _canal(u,m,trees):
    _window(u,m,11.89,8.71,False)
    b=Parts();box=b.box
    def pt(a,r,z):return -14.60+r*cos(a),-13.+r*sin(a),z
    def arc(a,c,r,R,z,k):
        _cross(b,[pt(a,r,z),pt(a,R,z),pt(c,R,z),pt(c,r,z)],m[k])
    # The far bank curves away from the viewer and is noticeably higher.
    for i in range(19):
        a=i*1.93/19;c=(i+1)*1.93/19
        for r,R,z,k in ((.001,16.6,.68,'ash'),(16.6,21.8,-.78,'water'),
                        (16.6,21.8,-1.371,'waterbed'),(21.8,38.,.04,'bank')):
            arc(a,c,r,R,z,k)
        for r,z in ((16.6,.68),(21.8,.04)):
            pts=[pt(a,r,-1.38),pt(c,r,-1.38),pt(c,r,z),pt(a,r,z)]
            _cross(b,pts if r<20 else pts[::-1],m['oldbrick'])
        for z in (.68,1.066,1.418):
            b.tube(pt(a,16.42,z),pt(c,16.42,z),.078 if z>.7 else .192,m['ash'])
        b.box(*pt(a,16.42,1.101),.164,.167,.998,m['wash'],a)
        _pierced(b,m,pt(a,21.929,0)[:2],pt(c,21.929,0)[:2])
    for z,k in ((-.78,'water'),(-1.371,'waterbed')):
        _cross(b,[(2.,-27.,z),(7.2,-27.,z),(7.2,-13.,z),(2.,-13.,z)],m[k])
    for x,w,z in ((-13,30,.68),(15.3,16.2,.04)):
        box(x,-20,(z-1.37)*.5,w,14,z+1.37,m['oldbrick'])
        box(x,-20,z-.028,w-.01,14,.06,m['ash' if x<0 else 'bank'])
    box(4.6,-27.06,-.92,5.2,.12,1.94,m['stone'])
    box(0,-34.,-.179,49.,13.88,.358,m['earth'])
    _bridge(b,m)
    u.add(b,'水巷 · 弧形驳岸、透雕石栏与单孔石桥')
    b=Parts();box=b.box
    # Small older masonry houses descending to the inside of the bend.
    for x,y,w,h in [(-8.31,-6.39,7.28,3.45),(-10.28,-13.13,7.66,5.324),
                    (-2.59,-21.36,6.71,6.82)]:
        box(x,y,.68+h/2,w,5.41,h,m['oldbrick'])
        for j in (-1,0,1):
            xx=x+j*w*.295
            box(xx,y+2.711,2.398,1.346,.109,1.522,m['window'])
            box(xx,y+2.79,2.398,.059,.124,1.525,m['ash'])
            box(xx,y+2.79,1.621,1.48,.217,.09,m['wash'])
        for d in (-1,1):
            def roof(t,v,z):return x+t*(w/2+.27),y+d*v,.68+h+1.093-.35*v+z
            pts=[roof(-1,0,0),roof(1,0,0),roof(1,3.02,0),roof(-1,3.02,0)]
            _cross(b,pts if d==1 else pts[::-1],m['redroof' if h<5 else 'stone'])
            for j in range(34):
                t=j/16.5-1.
                b.tube(roof(t,0,.012),roof(t,3.038,.012),.046,m['roof' if h<5 else 'grey'],6)
            b.tube(roof(-1,3.01,0),roof(1,3.01,0),.085,m['umber'])
        b.tube(roof(-1,0,0),roof(1,0,0),.124,m['stone'])
    _blocks(b,m,-11.16,-26.18,20.87,3,7,.68,True)
    _blocks(b,m,7.9,-32.52,15.,3,5,0,True)
    # Near tiled flank and ribbed lean-to, with visible rust-coloured supports.
    box(11.08,3.92,5.892,5.012,16.39,11.704,m['tiles'])
    for z in (1.84,5.67,9.44):
        for y in (-2.93,.31,3.55,6.79,10.03):
            box(8.57,y,z,.12,2.213,1.741,m['glass'])
            for t in (-.89,0,.89):box(8.481,y+t,z,.062,.068,1.752,m['sash'])
    def canopy(x,y):return x,y,3.314+.183*(x-6.14)
    _cross(b,[canopy(6.14,-.54),canopy(8.61,-.54),canopy(8.61,5.68),canopy(6.14,5.68)],m['canopy'])
    for j in range(30):
        y=-.52+.213*j
        b.tube(canopy(6.14,y),canopy(8.613,y),.031,m['pearl'],6)
    for y in (-.21,2.62,5.32):
        b.tube((6.27,y,.037),canopy(6.27,y),.049,m['rust'])
        b.tube((6.27,y,2.578),canopy(6.95,y),.031,m['brown'])
    b.tube(canopy(6.2,-.54),canopy(6.2,5.68),.063,m['steel'])
    u.add(b,'水巷 · 旧瓦房、邻楼和近岸挑棚')
    for x,y,g,k,r in [(-1.71,-7.63,.68,0,1.33),(-3.37,-5.77,.68,0,1.10),(.03,-13.37,.68,0,1.316),
                      (-1.49,-15.27,.68,1,1.123),(8.56,-9.62,.04,0,1.53),(9.83,-16.84,.04,0,1.28),
                      (8.06,-21.06,.04,0,1.22),(2.4,-27.47,.04,1,1.471),(-6.46,-1.92,.68,0,.85)]:
        u.put(trees[k],x,y,g,x).scale=(r,r,r)

def _vehicle(m,paint,kind):
    # One shared mesh per body/paint. The vehicles have no legible markings.
    b=Parts();box=b.box;finish=m[paint]
    van=kind=='van';suv=kind=='suv';h=2.362 if van else (1.706 if suv else 1.496)
    length=2.366 if van else (1.962 if paint=='orange' else 2.19)
    w=.916 if van else .876
    layers=[(.254,length-.134,w-.086,0),(.468,length,w,0),
            (.876,length-.041,w-.014,0),(.937,length-.116,w-.043,-.043),
            (1.,length-(.17 if van else .318 if suv else .675),w-.06,-.168),
            (h-.095,length-(.429 if van else .815 if suv else 1.176),w-.187,-.194),
            (h,length-(.503 if van else .918 if suv else 1.249),w-.251,-.194)]
    rings=[]
    for z,l,d,c in layers:
        rings.append([(c+x,y,z) for x,y in ((-l,-d+.163),(-l+.211,-d),(l-.21,-d),(l,-d+.163),
                                             (l,d-.163),(l-.21,d),(-l+.21,d),(-l,d-.163))])
    for j in range(6):
        for i in range(8):
            q=(i+1)%8
            _cross(b,[rings[j][i],rings[j][q],rings[j+1][q],rings[j+1][i]],
                   m['window'] if j==4 and i%2 else finish)
    b.add(rings[6],[tuple(range(8))],finish)
    for side in (-1,1):
        for x in (-.64*length,.633*length):
            b.tube((x,side*(w-.184),.315),(x,side*(w+.008),.315),.315,m['rubber'],16)
            b.tube((x,side*(w+.008),.315),(x,side*(w+.021),.315),.18,m['steel'],12)
            b.tube((x,side*(w+.021),.315),(x,side*(w+.023),.315),.083,m['iron'],8)
        for x in ((-1.13,-.416,.384,1.152) if van else (-.18,)):
            b.tube((x,side*(w-.039),.964),(x,side*(w-.183),h-.08),.056,m['seal'],6)
        box(length-.744,side*(w+.064),1.012,.184,.213,.133,finish)
        box(length-.025,side*.554,.727,.059,.352,.143,m['lamp'])
        box(-length+.009,side*.552,.733,.091,.356,.153,m['red'])
        box(length*side,0,.529,.032,.441,.136,m['plates'])
        box(length*side,0,.366,.059,1.416,.124,m['iron'])
    if suv:box(-.207,0,h+.004,1.589,1.168,.018,m['glass'])
    return b.mesh('车院 · '+('银灰中巴' if van else '橙色小车' if paint=='orange' else '深顶车' if suv else '轿车'))

def _parking(u,m,trees):
    _window(u,m,17.39,8.25,True)
    b=Parts();box=b.box;rng=Random(126)
    box(0,-5.36,-.243,68.2,48.12,.378,m['ash'])
    box(0,.207,-.087,42.42,23.045,.174,m['grid'])
    for j in range(-4,5):
        box(j*5.26,0,.003,.199,21.20,.006,m['sage'])
    for j in range(-2,3):
        box(0,j*5.26,.008,42.287,.17,.005,m['sage'])
    for j in range(-8,9):
        for y in (-7.89,2.63,7.89):
            box(j*2.63,y,.013,.062,4.867,.005,m['pearl'])
    for y in (-5.407,.15,5.1,10.367):
        box(0,y,.013,42.065,.067,.005,m['pearl'])
    for j in range(-8,8):
        x=(j+.5)*2.63
        for side in (-1,1):box(x+side*.68,-9.973,.087,.631,.167,.168,m['granite'])
    box(-6.159,-12.857,.042,31.147,4.02,.233,m['earth'])
    box(-6.16,-10.81,.122,31.164,.187,.264,m['wash'])
    for j in range(52):
        xy=(-21.187+j*.584,-11.48+rng.uniform(-.257,.314))
        _crown(b,(*xy,.588),rng.uniform(.44,.723),.627,.564,m['sage' if j%3 else 'grass'],rng)
    _blocks(b,m,7.812,-20.1,32.071,6,10)
    _blocks(b,m,-20.61,-29.41,22.345,5,8,0,True)
    _blocks(b,m,-27.48,-39.03,15.137,10,6,0,True)
    _blocks(b,m,-10.78,-40.84,13.08,11,5,0,True)
    box(-20.549,-33.40,17.73,22.61,8.436,.554,m['redroof'])
    # Visible horizontal rooftop tanks on the low wing, and the beyond-court podium.
    box(-18.79,-20.043,2.695,16.788,8.431,5.407,m['tiles'])
    box(-18.79,-20.043,5.528,17.09,8.617,.341,m['wash'])
    for j in range(5):
        x=-24.86+3.019*j
        box(x,-15.799,3.21,2.172,.076,1.91,m['glass'])
        box(x,-15.754,3.21,.063,.091,1.932,m['mint'])
    for j in range(2):
        x=-22.748+3.62*j
        b.tube((x,-17.822,6.287),(x+3.196,-17.822,6.287),.522,m['steel'],16)
        for k in (.19,1.632,2.976):
            b.tube((x+k,-17.822,6.287),(x+k+.053,-17.822,6.287),.542,m['grey'],16)
            box(x+k,-17.822,5.812,.163,.875,.266,m['iron'])
    for j in range(10):
        a=pi*(.144+.07*j);c=a+.07*pi
        def pt(t,r,z):return 15.26+r*cos(t),-19.79+r*sin(t),z
        for z,t,r,k in [(0,.883,4.21,'tiles'),(.883,2.513,4.198,'steel'),
                        (2.513,2.839,4.27,'cream'),(2.839,3.88,4.193,'glass'),(3.88,4.311,4.236,'tiles')]:
            _cross(b,[pt(a,r,z),pt(a,r,t),pt(c,r,t),pt(c,r,z)],m[k])
        b.add([pt(a,4.236,4.311),pt(c,4.236,4.311),(15.26,-19.79,4.311)],[(0,1,2)],m['ash'])
        for k in range(4):
            t=a+(c-a)*k*.25
            b.tube(pt(t,4.21,.853),pt(t,4.21,2.578),.024,m['grey'],6)
        b.tube(pt(a,4.20,2.659),pt(a,4.20,3.965),.043,m['mint'])
    u.add(b,'车院 · 绿带分格和白线、树池、楼群与金属水箱')
    for j in range(11):
        x=-20.319+j*2.80;k=int(j in (5,7,9));r=rng.uniform(.846,1.319) if not k else (1.76 if j==7 else 1.44)
        u.put(trees[k],x,-13.341+rng.uniform(-.864,.74),.149,.41*j).scale=(r,r,r)
    fleet={};vehicles=0
    def place(x,y,color,kind,angle):
        nonlocal vehicles
        vehicles+=1
        key=(color,kind)
        if key not in fleet:fleet[key]=_vehicle(m,color,kind)
        u.put(fleet[key],x,y,.012,angle)
    for j,paint in ((-8,'ink'),(-7,'silver'),(-6,'car'),(-4,'silver'),(-1,'ink'),(0,'orange'),
                    (1,'ink'),(2,'car'),(3,'car'),(4,'silver'),(7,'ink')):
        place((j+.5)*2.63,-7.861+rng.uniform(-.087,.148),paint,
              'suv' if j in (1,2,3,-8) else 'sedan',(-1 if j==4 else 1)*pi*.5+rng.uniform(-.036,.036))
    for j,paint in ((-6,'silver'),(-5,'car'),(-4,'car'),(-3,'ink'),(-1,'ink')):
        place((j+.5)*2.63,2.634,paint,'van' if j==-6 else 'suv' if j in (-4,-1) else 'sedan',-pi*.5)
    for j,paint in ((-5,'car'),(-4,'car'),(-3,'ink'),(-1,'ink'),(0,'ink'),(1,'ink')):
        place((j+.5)*2.63,7.879,paint,'suv' if j in (-4,0) else 'sedan',-pi*.5)
    place(6.155,2.157,'silver','sedan',-.797)
    place(11.29,-11.23,'ink','sedan',pi*.5)
    return vehicles

def build(s):
    if s.get('sdz_water_lane_v4'):return json.loads(s['sdz_water_lane_v4'])
    m=_palette();trees=[_tree(m,k) for k in range(2)]
    a=Unit(s,'V4 待定位 · 窗外水巷',PADS[0],
           'V022 66.7–70.1 秒，顺时针转正。弯渠、双孔栏板、单拱桥和挑棚可见。建筑归属、方位与全部尺寸推定。')
    _canal(a,m,trees)
    b=Unit(s,'V4 待定位 · 绿框窗与停车院',PADS[1],
           'P126 逆时针转正。前景窗梃、绿带分格、橙车、屋面水箱和树列可见。建筑归属、车数、方位与全部尺寸推定。')
    count=_parking(b,m,trees)
    stats={'studies':2,'canal_bays':19,'arch_spans':1,'parked_vehicles':count}
    s['sdz_water_lane_v4']=json.dumps(stats)
    return stats
