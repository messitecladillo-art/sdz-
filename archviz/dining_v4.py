"""Two separate interiors, in site metres.
V015 353/438/483/513/532 s: blue fascia, external stairs and coloured bench seats.
P064/159/164/183/198/341/354/359: darker cladding and pale seats. The visible
neighbour in P064 suggests the southern refectory. Its room assignment is inferred.
"""
import bpy, json
from math import sin,cos,pi
from streetlife import Parts,mat
from details_v2 import inscription
from sign_shapes import OUTLINES
from south_east import DINING,Frame

V4_TEXT='0123456789号窗口学生食堂文明用餐节约粮爱心餐厅承诺书土豆条白菜粉丝元'
N=Frame(63.,119.7,0)
D=DINING
VIEWS={
 'dining_balcony':('学生食堂 · 蓝檐二层外廊',N.point(27.88,-5.15,6.35),N.point(26.15,3.6,6.18),19),
 'dining_students':('学生食堂 · 彩色连排桌与吊扇',N.point(20.54,.17,6.33),N.point(-10.8,2.61,6.14),22),
 'dining_service':('食堂 · 红屏售餐口（楼址推定）',D.point(4.03,.71,1.74),D.point(-10.3,3.70,1.72),20),
 'dining_tables':('食堂 · 临窗固定桌椅（楼址推定）',D.point(-23.91,-2.16,1.60),D.point(-15.62,-6.21,1.40),21),
}

def prepare(s):
    pass


def _open(s):
    # The base buildings and v2 additions store independent cuboids. Lower
    # the northern mass to the second floor, retaining the original stair,
    # parapet, sign and blue roof. Recess the southern solid behind the kitchen.
    from campus_v2 import _src_parts
    from laixiu import erase
    count=[0,0]
    for ob in list(s.objects):
        if ob.type!='MESH':continue
        north=ob.name.startswith('02 北苑') and '学生食堂' in ob.name
        south=ob.name.startswith('南门区') and '文昌苑 · 国际部 · 东庭' in ob.name
        if not north and not south:continue
        ids=[];me=ob.data
        for iv,lo,hi in _src_parts(me):
            if north:
                x,y,z=[.5*(a+b) for a,b in zip(lo,hi)]
                if abs(x-63)<.01 and abs(y-119.7)<.01 and abs(hi[2]-9.62)<.01 and lo[2]<.01:
                    for k in iv:
                        p=me.vertices[k].co
                        if p.z>9:p.z=4.525
                    count[0]+=1
                elif 87.57<x<87.912 and abs(y-119.7)<11.99 and 3.86<=lo[2]<8.21 and hi[2]<=8.23:
                    ids+=iv
            else:
                # South-route mesh is already in site coordinates.
                pts=[me.vertices[k].co for k in iv]
                uv=[D.local(p.x,-p.y) for p in pts]
                a=min(p[0] for p in uv);c=max(p[0] for p in uv)
                left=min(p[1] for p in uv);right=max(p[1] for p in uv)
                if abs(a+24.72)<.004 and abs(c-28.3)<.004 and abs(hi[2]-7.71)<.006:
                    for k,(u,v) in zip(iv,uv):
                        if u<0:
                            x,y,_=D.point(6.4,v)
                            me.vertices[k].co.x=x;me.vertices[k].co.y=-y
                    count[1]+=1
                elif -27.1<a and c<-26.8 and left>=-1.77 and right<1.57 and hi[2]<3.13:
                    ids+=iv
        if ids:erase(ob,ids)
        me.update()
    return count


def _palette():
    db={}
    for pair in ('ink:262126 dark:163936 rice:eee9e0 steel:c5c9c8 gold:d9ac57 '
        'wall:f6f5f1 wood:633237 cherry:4e2729 wainscot:b99173 tan:c6a488 floor:d3bcaa '
        'buff:e3d6c5 joint:a28978 glass:b9d8d8 frost:9cc6bf jade:91cfcb teal:126e5a '
        'blue:1481ab yellow:edb748 red:c03b3d LED:fe3221 lamp:fff6e6 cool:edfaff '
        'smoke:394449 stem:b99870 cream:e6e0d8 screen:3c38ab olive:609347').split():
        k,h=pair.split(':');rgb=tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))
        db[k]=m=mat('餐厅 · '+k+(' @' if k=='glass' else ''),rgb,
                     .67 if k in ('steel','gold') else .0,
                     .24 if k in ('floor','buff','yellow','jade','steel','wood','cream','rice','red','blue') else .46)
        bs=m.node_tree.nodes.get('Principled BSDF')
        if k in ('lamp','cool','LED','screen','frost'):
            bs.inputs['Emission Color'].default_value=(*rgb,1)
            bs.inputs['Emission Strength'].default_value={'lamp':4.1,'cool':5.,'LED':2.8,'screen':1.2,'frost':.26}[k]
        if k=='glass':bs.inputs['Transmission Weight'].default_value=.87
    return db


class Batch:
    def __init__(self,s,m,fr,name,refs):
        self.b=Parts();self.m=m;self.fr=fr;self.name=name;self.refs=refs
        self.col=bpy.data.collections.new(name+' · '+refs);s.collection.children.link(self.col)
    def box(self,x,y,z,w,d,h,k,a=0):self.b.box(x,y,z,w,d,h,self.m[k],a)
    def rod(self,p,q,r,k,n=7):self.b.tube(p,q,r,self.m[k],n)
    def emit(self,title,positions=((0,0,0),)):
        me=self.b.mesh(title);self.b=Parts()
        for p in positions:
            x,y,z=self.fr.point(*p)
            o=bpy.data.objects.new(self.name+' · '+title,me);self.col.objects.link(o)
            o.location=(x-150,213-y,z);o.rotation_euler.z=-self.fr.ang
            o['arch_no_bevel']=True;o['取证']=self.refs
    def light(self,x,y,z,w,d,power):
        data=bpy.data.lights.new(self.name+' · 天花漫射','AREA')
        data.shape='RECTANGLE';data.size=w;data.size_y=d;data.energy=power
        data.color=(1.,.944,.872)
        o=bpy.data.objects.new(data.name,data);self.col.objects.link(o)
        x,y,z=self.fr.point(x,y,z);o.location=(x-150,213-y,z);o.rotation_euler.z=-self.fr.ang
        o.visible_glossy=False;o.visible_transmission=False
    def sign(self,t,p,w,h,k,axis=1):
        if not all(c in OUTLINES or c.isspace() for c in t):return
        f=self.fr;n=(f.s,-f.c,0) if axis==1 else (-f.c,-f.s,0)
        inscription(self.col,t,self.fr.point(*p),w,h,self.m[k],normal=n,depth=.003)


def _table(g,color,n,positions):
    # Joined metal base, four or eight thermoplastic seats. Each shell has
    # its own profile and an actual grip opening for the pale seat type.
    b,r=g.box,g.rod
    light=color=='rice'
    w=.546*n
    b(0,0,.767,w,.735,.044,'rice' if light else 'jade')
    b(0,0,.729,w-.065,.682,.037,'steel' if light else 'cream')
    for side in (-1,1):
        x=side*(w*.5-.19)
        if light:
            for j in (-1,1):
                r((x*.81,0,.709),(x,j*.357,.433),.023,'steel')
                r((x,j*.357,.433),(x,j*.601,.391),.023,'steel')
        else:
            b(x,0,.38,.052,.052,.731,'rice')
            b(x,0,.073,.049,1.24,.048,'steel')
        b(0,side*.535,.411,w-.15,.037,.043,'steel')
        for i in range(n):
            t=.546*(i-(n-1)/2)
            y=.614*side
            if light:
                r((t,y,.389),(t,side*.772,.228),.022,'steel')
                r((t,side*.772,.228),(t,side*.802,.029),.022,'steel')
                b(t,side*.802,.017,.078,.063,.034,'ink')
            else:
                b(t,y,.239,.04,.036,.413,'rice')
                b(t,y,.026,.272,.055,.041,'steel')
            b(t,y,.449,.401,.381,.034,color)
            # Slight reclining arc along the back and rounded shoulder corners.
            for u,h in ((.021,.472),(.05,.506)):
                b(t,side*(.767+u),h,.402,.047,.051,color)
            b(t,side*.826,.63,.402,.039,.222,color)
            if light:
                for a in (-1,1):b(t+a*.136,side*.826,.763,.13,.039,.044,color)
                b(t,side*.826,.812,.39,.039,.055,color)
            else:
                b(t,side*.83,.776,.388,.067,.09,color)
                b(t,side*.83,.831,.341,.066,.028,color)
    g.emit('浅色连体桌椅' if light else '彩色八人桌 · '+color,positions)


def _north(g):
    b,r=g.box,g.rod
    z=4.78
    b(0,0,4.655,49.1,28.17,.25,'floor')
    b(0,0,9.556,49.1,28.16,.19,'wall')
    b(-24.46,0,7.11,.18,28.1,4.67,'wall')
    # Keep actual side window cuts and fill the matching sills and lintels.
    for sign in (-1,1):
        y=sign*14.01
        b(0,y,5.251,49.1,.18,.942,'wall')
        b(0,y,8.932,49.1,.18,1.11,'wall')
        for i in range(13):
            x=-24.05+i*48.10/12
            b(x,y,7.048,.688,.18,2.662,'wall')
        b(24.447,sign*12.89,7.12,.206,2.40,4.68,'wall')
    # Connect the previous pair of folded flights to the landing without
    # closing off the view through the east-facing blue eave.
    b(26.76,0,4.692,4.56,11.77,.176,'floor')
    b(24.6,0,4.331,.238,23.86,.883,'cream')
    b(24.59,0,9.071,.206,23.6,.78,'wall')
    for s in (-1,1):
        b(24.64,s*6.605,5.158,.166,10.35,.756,'floor')
        b(24.63,s*6.61,7.079,.021,10.35,3.083,'glass')
        for j in range(10):b(24.63,s*(1.404+j*1.15),7.09,.113,.062,3.18,'dark')
        b(24.63,s*6.61,7.949,.12,10.38,.062,'dark')
        b(24.663,s*1.394,6.397,.115,.099,3.22,'dark')
        # Open doors with pull bars and strip curtains folded to the jambs.
        b(24.05,s*1.316,6.10,1.135,.016,2.54,'glass')
        for h in (4.847,7.344):b(24.043,s*1.318,h,1.18,.077,.07,'dark')
        for x in (23.474,24.594):b(x,s*1.318,6.095,.074,.068,2.552,'dark')
        r((23.65,s*1.241,5.51),(23.65,s*1.241,6.42),.023,'steel')
        for j in range(4):b(24.702,s*(1.239+j*.061),6.109,.054,.059,2.514,'frost',s*.38)
    b(24.624,0,7.379,.118,2.78,.109,'dark')
    b(24.63,0,8.009,.021,2.777,1.173,'glass')
    for i in range(3):
        for s in (-1,1):
            x=25.33+1.238*i;y=s*3.48
            r((x,y,9.52),(x,y,9.575),.168,'lamp',16)
    for i in range(10):
        y=-5.13+i*1.14
        b(26.758,y,z+.001,4.48,.006,.002,'joint')
    for j in range(4):b(24.99+j*1.12,0,z+.001,.005,11.61,.002,'joint')
    g.emit('双跑楼梯上平台与绿框双扇门')
    for i in range(6):
        x=-18+7.2*i
        b(x,0,9.262,.352,27.91,.398,'wall')
        for y in (-8.,8.):
            b(x,y,7.031,.535,.532,4.502,'wall')
            b(x,y,7.424,.546,.543,.235,'screen')
            b(x,y,4.967,.555,.552,.374,'cream')
    for y in (-8,0,8):b(.02,y,9.24,48.985,.31,.403,'wall')
    b(-19.72,0,5.283,1.103,25.86,1.004,'cream')
    b(-19.48,0,5.825,.876,25.943,.081,'steel')
    b(-20.36,0,8.364,.18,27.89,2.156,'wall')
    b(-20.02,0,7.64,.061,25.77,.584,'teal')
    for j in range(11):
        y=-12.879+j*2.578
        b(-20.1,y,6.582,.244,.151,1.493,'wall')
        if j<10:
            b(-20.008,y+1.285,6.993,.034,2.397,.32,'frost')
            b(-19.411,y+.729,5.996,.198,.14,.261,'smoke')
    # Long fluorescent battens and three-blade fans between downstanding beams.
    for i in range(6):
        x=-14.44+i*7.2
        for y in (-11.67,-4.02,4.02,11.67):
            for j in (-1,1):
                b(x+j*1.724,y,9.371,1.25,.16,.119,'steel')
                b(x+j*1.724,y,9.305,1.20,.133,.036,'cool')
            r((x,y,8.606),(x,y,9.464),.016,'steel')
            r((x,y,8.494),(x,y,8.61),.128,'rice',12)
            for j in range(3):
                a=i*.48+y*.14+j*2*pi/3
                b(x+.434*cos(a),y+.434*sin(a),8.577,.68,.123,.028,'rice',a)
    g.emit('白柱、绿色窗口、三叶吊扇与日光灯')
    cnt=0
    for col,ys in [('yellow',[-12,-9.67,-6.27,-3.85]),('blue',[-1.53,1.53,3.85]),('red',[6.27,9.67,12])]:
        ps=[(x,y,z) for x in (-14.4,-11.78,-8.04,-5.42,-1.68,.94,5.04,7.66,11.84,14.46,18.76,21.38) for y in ys]
        _table(g,col,4,ps);cnt+=len(ps)
    for x in (-11.02,10.05):g.light(x,0,8.925,18.6,24.1,3010)
    return cnt

def _south(g):
    b,r=g.box,g.rod
    z=.203
    # Only the western 31 metres of the podium are occupied by this room.
    b(-9.16,0,5.591,31.12,22.,4.236,'smoke')
    b(-9.16,0,.128,31.12,22.,.15,'buff')
    b(-9.16,0,3.436,31.12,21.97,.074,'wall')
    for y in (-10.921,10.921):
        b(-9.16,y,.643,31.12,.157,.874,'wainscot')
        for i in range(13):
            b(-24.66+i*2.46,y,2.215,.14,.122,2.369,'wood')
    for a,c in ((-6.73,-3.46),(3.19,8.78)):
        b(-25.89,(a+c)/2,1.855,.063,c-a,3.31,'glass')
        for i in range(4):b(-25.9,a+(c-a)*i/3,1.855,.097,.071,3.31,'dark')
    for sg in (-1,1):
        b(-26.084,sg*1.641,1.624,1.57,.031,2.798,'glass')
        for x in (-26.86,-25.32):b(x,sg*1.638,1.63,.054,.053,2.791,'gold')
        for h in (.268,2.984):b(-26.084,sg*1.641,h,1.57,.061,.078,'gold')
        r((-25.48,sg*1.56,.931),(-25.48,sg*1.56,1.893),.028,'gold')
    # Cream marble with continuous dark perimeter and transverse bands.
    for j in range(33):
        x=-24.32+j*.96
        b(x,0,z+.0008,.003,21.79,.0016,'joint')
    for j in range(23):b(-9.16,-10.56+.96*j,z+.0009,31.1,.002,.0018,'joint')
    for y in (-1.43,3.297,-7.36):b(-9.15,y,z+.002,31.10,.115,.004,'wood')
    for x in (-17.54,-11.51,-5.48,.55):b(x,0,z+.002,.108,21.71,.004,'wood')
    for x in (-17.54,-11.51,-5.48,.55):
        for y in (-7.36,-1.43):
            b(x,y,1.798,.676,.671,3.186,'wood')
            for d in (-.308,.308):b(x+d,y,1.798,.078,.709,3.186,'cherry')
            b(x,y,2.809,.708,.724,.09,'gold')
            b(x,y,1.583,.737,.332,.787,'teal')
            b(x,y,1.583,.741,.288,.726,'rice')
            for a in (-1,1):
                for j in range(3):b(x+.374*a,y,1.744-.083*j,.008,.191-j*.029,.022,'wood')
                b(x+.374*a,y,1.381,.008,.136,.104,'olive')
    for x in (-20.5,-14.525,-8.495,-2.465,3.44):
        for y in (-7.37,.791):
            for d in (-1,1):
                b(x,y+d*1.38,3.321,4.91,.108,.141,'wood')
                b(x+d*2.404,y,3.321,.103,2.68,.141,'wood')
                b(x,y+d*1.272,3.358,4.715,.044,.033,'lamp')
                for j in range(6):
                    t=x-2.1+j*.84
                    b(t,y+d*1.855,3.368,.233,.106,.068,'ink')
                    for h in (-.054,.054):r((t+h,y+d*1.855,3.327),(t+h,y+d*1.855,3.34),.031,'cool',8)
            for j in range(3):
                b(x,y,3.281-j*.085,2.67-j*.37,1.225-j*.204,.079,'gold')
                b(x,y,3.229-j*.085,2.644-j*.37,1.203-j*.204,.026,'lamp')
            for j in range(29):
                b(x-1.311+j*.0936,y,3.238,.026,1.252,.125,'stem')
    g.emit('入口、深红包柱、金色压条与方形灯盘')
    # Shallow counter returns, a visible preparation aisle and eight service bays.
    b(-6.21,4.416,.633,20.616,.982,.86,'tan')
    b(-6.21,4.308,1.091,20.704,1.297,.075,'steel')
    b(-6.21,4.62,2.914,20.718,.172,.996,'dark')
    b(-6.21,4.496,3.298,20.716,.033,.052,'cool')
    b(-6.21,8.041,1.799,20.701,.163,3.209,'cream')
    b(-6.21,7.505,.639,20.621,.88,.856,'steel')
    for x in (-16.536,4.1):
        b(x,6.25,1.801,.157,3.696,3.206,'wainscot')
    for i in range(9):
        x=-16.482+i*2.568
        b(x,4.61,1.769,.086,.193,1.313,'dark')
        if i==8:continue
        x+=1.284
        b(x,4.611,2.293,2.486,.019,.288,'glass')
        b(x,4.576,2.136,2.55,.091,.056,'dark')
        b(x,4.487,2.762,2.554,.075,.637,'ink')
        for k in range(5):b(x,4.441,2.475+k*.139,2.52,.009,.009,'LED')
        for a in (-1,1):b(x+a*1.255,4.44,2.755,.009,.01,.57,'LED')
        g.sign(str(8-i)+'号窗口',(x,4.429,2.962),.48,.089,'LED')
        if i==1:
            g.sign('土豆条3元  白菜粉丝3元',(x,4.427,2.545),1.22,.085,'LED')
        if i!=1:
            for k in range(3):
                b(x,4.433,2.823-.139*k,1.57-.193*((i+k)%3),.012,.021,'LED')
        # Payment reader, tray stack and condiment containers.
        b(x+.781,4.59,1.648,.252,.163,.326,'smoke')
        b(x+.781,4.5,1.677,.194,.017,.106,'screen')
        for t in range(4):
            b(x+.225,4.359,1.143+.031*t,.41,.357,.023,'steel')
        for j in range(4):
            t=x-.972+j*.145;h=1.291+j%2*.046
            r((t,4.045,1.129),(t,4.045,h),.053,('red','gold','ink','olive')[j],10)
            r((t,4.045,h),(t,4.045,h+.041),.033,'rice',8)
        b(x,7.09,1.64,2.149,.187,.066,'steel')
        b(x,5.81,3.35,1.77,.108,.069,'cool')
    # Frosted lobby set back beside the return of the serving bays.
    b(-19.97,5.65,1.804,6.82,.142,3.199,'tan')
    for x in (-20.161,-19.205):
        b(x,5.527,1.564,.926,.047,2.686,'frost')
        r((x+(.383 if x<-20 else -.383),5.443,.671),
          (x+(.383 if x<-20 else -.383),5.443,2.301),.018,'steel')
    b(-18.183,5.521,1.883,.726,.037,1.09,'blue')
    b(-18.183,5.493,1.884,.683,.029,1.013,'rice')
    g.sign('爱心餐厅承诺书',(-18.183,5.473,2.254),.528,.066,'red')
    for i in range(13):b(-18.184,5.474,2.137-i*.05,.559-.023*(i%4),.006,.008,'blue')
    for i in range(2):
        x=-22.547+i*.88
        b(x,4.918,.636,.722,.636,.717,'blue')
        b(x,4.918,1.006,.76,.684,.045,'teal')
        for d in (-.247,.247):
            for j in (-.202,.202):r((x+d,4.878+j,.265),(x+d,4.956+j,.265),.061,'ink',10)
    g.emit('八个售餐口、红色菜单灯牌与回收车')
    ps=[]
    for x0 in (-20.56,-14.525,-8.495,-2.465,3.2):
        for y in (-9.433,-6.012,-3.716):
            for i in range(4):ps.append((x0+(i-1.5)*1.184,y,z+.004))
    _table(g,'rice',2,ps)
    for x in (-16.84,-1.07):g.light(x,-2.2,2.919,14.0,13.66,1505)
    return len(ps)


def build(s):
    if s.get('sdz_dining_v4'):return json.loads(s['sdz_dining_v4'])
    count=_open(s);m=_palette()
    north=_north(Batch(s,m,N,'北苑餐厅','学生食堂 V015 353至532秒，尺寸推定'))
    south=_south(Batch(s,m,D,'文昌苑餐厅','P064、159、164、183、198、341、354、359，楼址及布局推定'))
    report=dict(shells=count,north_tables=north,south_tables=south,
                modelled_seats=8*north+4*south,windows=8,area_lights=4)
    s['sdz_dining_v4']=json.dumps(report)
    return report
