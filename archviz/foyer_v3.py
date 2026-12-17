"""成达楼正门内厅。图 46 面向科创中心，图 47 回看玻璃门。

局部 u 向北，v 向东，h 从一层完成面起算。墙线和净高与成达楼外壳对接。
全景照片有透视弯曲，回廊、楼梯转折、各楼面高度由相对尺度推定。
浮雕与屏风根据轮廓重绘，设备界面、资料牌和书目不复刻个人信息。
"""
from math import atan2, ceil, cos, hypot, pi, sin
from random import Random

from south_east import Frame

F = Frame(137.55,107.84,-90.)
BASE = .704
H2,H3,TOP = 4.47-BASE,7.88-BASE,10.84-BASE
VIEWS = {}  # The separately authored C02 camera enters on the central axis.


def prepare(s):
    s['sdz_foyer_v3_basis']='成达楼图46、47，回廊与梯段位置由全景照片推定'


def _palette():
    from streetlife import mat
    def lin(hexval):
        return tuple(((int(hexval[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))
    table={
        'cream':('香槟石墙','dec6ac',.29), 'pale':('米色柱面','ecd7bd',.24),
        'floor':('大堂磨石地坪','d8c6af',.24), 'joint':('石板嵌缝','998575',.45),
        'step':('楼梯花岗石','b8afa4',.49), 'plaster':('浅白跌级吊顶','f3efe6',.62),
        'chalk':('上层走廊墙','dedad1',.58), 'lobby':('暗灰退台','665c56',.58),
        'foot':('深色踢脚石','50463d',.27), 'iron':('黑色卷花铁艺','262829',.36,.62),
        'cap':('红榉木扶手','70402e',.26), 'jamb':('门套暗影','472226',.34),
        'wood':('绛红木门','743336',.32), 'edge':('门板压线','955151',.29),
        'mirror':('拉丝不锈钢','c1c2c1',.23,.78), 'teal':('墨绿铝框','20433e',.32,.50),
        'frame':('借阅柜白漆','efeee9',.28,.18), 'case':('设备机身','212328',.32,.30),
        'seal':('黑色收边','101419',.30,.14), 'steel':('深色钢板','404449',.36,.38),
        'gold':('金色题字','f5d787',.26,.58), 'bronze':('浮雕金铜','d9a443',.36,.58),
        'glint':('浮雕亮边','f4ca68',.28,.59), 'ochre':('浮雕阴面','98622d',.43,.48),
        'mural':('浮雕红棕石底','936051',.34), 'rim':('浮雕底框','bc8050',.32,.47),
        'plum':('屏架紫檀','562f2a',.33), 'paper':('绢本','e0cdad',.72),
        'ink':('水墨','553c36',.74), 'pink':('桃花','be6359',.58),
        'pot':('盆栽褐釉','493732',.28), 'soil':('营养土','443223',.81),
        'twig':('榕枝','644937',.62), 'leaf':('绿叶','2c622f',.52),
        'bud':('新叶','5a8938',.55), 'darkleaf':('阴叶','174426',.56),
        'glass':('透明玻璃 @','96b0ae',.07), 'frost':('磨砂上亮','b2b8b3',.53),
        'blinds':('帘后室内','6e8588',.52), 'alabaster':('背光板','eef3e9',.35),
        'purple':('借阅指引','9255a5',.45), 'chart':('交互屏蓝','028cce',.35),
        'sky':('屏幕渐蓝','5bc8e9',.32), 'deep':('显示深蓝','11456e',.35),
        'lamp':('灯罩','fff7e5',.27), 'dot':('指示灯','76dabc',.29),
    }
    for i,c in enumerate(('e4d4b9','d6a877','73898c','a84031','59545e','8e9585',
                          'd5d2c0','768aa4','987549','e4d8c4','b5b189')):
        table['bk'+str(i)]=('书脊%02d'%i,c,.58)
    out={}
    for k,(name,hx,rough,*metal) in table.items():
        rgb=lin(hx)
        m=out[k]=mat('成达楼门厅 · '+name,rgb,metal[0] if metal else 0.,rough)
        bs=m.node_tree.nodes.get('Principled BSDF')
        if k in ('lamp','alabaster','chart','sky','deep','dot'):
            bs.inputs['Emission Color'].default_value=(*rgb,1)
            bs.inputs['Emission Strength'].default_value={'lamp':5.,'alabaster':1.6,'dot':2.}.get(k,1.25)
        if k in ('cream','pale','floor','mural'):
            # Two scales of mineral aggregate on polished stone. World coordinates
            # keep the chips the same size on wide slabs and small pilasters.
            nt=m.node_tree
            p=nt.nodes.new('ShaderNodeNewGeometry');p.location=(-1030,110)
            tex=nt.nodes.new('ShaderNodeTexNoise');tex.location=(-815,110)
            tex.inputs['Scale'].default_value={'mural':24.,'floor':165.}.get(k,3.4)
            tex.inputs['Detail'].default_value=3.2
            tex.inputs['Roughness'].default_value=.61
            nt.links.new(p.outputs['Position'],tex.inputs['Vector'])
            r=nt.nodes.new('ShaderNodeValToRGB');r.location=(-542,110)
            amount={'floor':.35,'mural':.36}.get(k,.095)
            for j,e in enumerate(r.color_ramp.elements):
                e.position=(.29,.72)[j];e.color=(*(a*(1+(2*j-1)*amount) for a in rgb),1.)
            nt.links.new(tex.outputs['Fac'],r.inputs[0]);nt.links.new(r.outputs[0],bs.inputs['Base Color'])
            bs.inputs['Coat Weight'].default_value=.11
            bs.inputs['Coat Roughness'].default_value=.235
    return out


class Hall:
    """A local architectural batch. All draws are in the east entrance frame."""
    def __init__(self,s):
        import bpy
        from streetlife import Parts
        self.col=bpy.data.collections.new('成达楼 · 科创中心挑空门厅')
        s.collection.children.link(self.col)
        self.b=Parts()
        self.m=_palette()

    def box(self,u,v,h,w,d,z,key,angle=0):
        self.b.box(u,v,h,w,d,z,self.m[key],angle)

    def rod(self,p,q,r,k,n=8):
        self.b.tube(p,q,r,self.m[k],n)

    def emit(self,title,bevel=False):
        import bpy
        from streetlife import Parts
        ob=bpy.data.objects.new('成达楼门厅 · '+title,self.b.mesh(title))
        self.col.objects.link(ob)
        ob.location=(F.x-150,213-F.y,BASE)
        ob.rotation_euler.z=pi/2
        ob['arch_no_bevel']=not bevel
        ob['sdz_bevel']=bevel
        ob['来源']='成达楼图46、47。标高及尺度由现场全景推定'
        self.b=Parts()
        return ob

    def block(self,loop,y0,y1,k,axis=1):
        # Extrude in a principal direction. The first pair of axes is x,z
        # for reliefs, x,y for floors, or y,z for the stair strings.
        if sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(loop,loop[1:]+loop[:1]))<0:
            loop=loop[::-1]
        n=len(loop)
        vs=[((v,a,b),(a,v,b),(a,b,v))[axis] for v in (y0,y1) for a,b in loop]
        fs=[tuple(range(n)),tuple(reversed(range(n,2*n)))]+[
            (i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
        if axis!=1:fs=[f[::-1] for f in fs]
        self.b.add(vs,fs,self.m[k])

    def ellipse(self,u,v,h,a,b,depth,k,n=18,angle=0):
        self.block([(u+a*cos(t)*cos(angle)-b*sin(t)*sin(angle),
                     h+a*cos(t)*sin(angle)+b*sin(t)*cos(angle))
                    for t in (2*pi*i/n for i in range(n))],v,v+depth,k)

    def stroke(self,path,v,r,k,facets=7):
        for (x,z),(u,h) in zip(path,path[1:]):
            if hypot(u-x,h-z)>.00001:self.rod((x,v,z),(u,v,h),r,k,facets)

    def arc(self,x,v,z,rx,rz,a,b,r,k,n=15):
        self.stroke([(x+rx*cos(t),z+rz*sin(t)) for t in
                     (a+(b-a)*i/n for i in range(n+1))],v,r,k)


def _structure(g):
    box,rod=g.box,g.rod
    box(0,-4.135,-.073,15.62,8.27,.146,'floor')
    for i in range(-8,9):box(i*.90,-4.135,.00015,.0028,8.21,.0003,'joint')
    for i in range(1,10):box(0,-i*.9,.00024,15.47,.0028,.00048,'joint')
    box(0,-4.135,TOP+.059,15.62,8.27,.118,'plaster')
    # Solid back of the science centre, including the stair enclosure at each side.
    box(0,-8.208,TOP/2,15.62,.124,TOP,'chalk')
    box(0,-8.084,1.665,8.49,.126,3.33,'cream')
    box(0,-8.008,.042,8.50,.033,.084,'foot')
    for i in range(-4,5):box(i*.926,-8.018,1.65,.004,.007,3.27,'joint')
    for h in (.72,1.464,2.208,2.952):box(0,-8.017,h,8.34,.009,.003,'joint')
    for sign in (-1,1):
        box(sign*3.493,-7.978,1.67,.098,.108,3.34,'pale')
        box(sign*4.328,-7.165,TOP/2,.28,1.971,TOP,'cream')
        box(sign*4.375,-6.164,TOP/2,.57,.636,TOP,'pale')
        for j in range(1,13):
            box(sign*4.375,-6.164,.805*j,.573,.64,.004,'joint')
        box(sign*4.375,-6.164,.057,.581,.644,.114,'foot')
        for z,lo in ((H2,0),(H3,H2),(TOP,H3)):
            box(sign*7.735,-6.073,(lo+z)/2,.147,4.394,z-lo,'chalk')
    # A three-step cornice over the recessed door and a dark reveal under the upper gallery.
    for h,bottom in ((H2,3.136),(H3,6.612)):
        box(0,-7.111,(bottom+h)/2,8.45,2.067,h-bottom,'pale')
        for i in range(3):
            box(0,-6.389-i*.093,bottom-.021-i*.047,8.29,.615-i*.179,.05,'plaster')
        box(0,-7.496,bottom-.035,8.35,1.283,.07,'plaster')
    box(0,-6.455,6.375,8.36,.121,.486,'lobby')
    # Shallow ceiling trays over the centre. Keep the soffit clear of the outer curtain wall.
    for j in range(3):
        for sign in (-1,1):
            box(sign*(5.51-.135*j),-3.056,TOP-.042*(3-j),.155,5.846,.053,'plaster')
        box(0,-5.918+.135*j,TOP-.042*(3-j),11.05-.27*j,.155,.053,'plaster')
    for v in (-.96,-3.36,-5.20):
        for u in (-4.06,-2.04,0.,2.04,4.06):
            _lamp(g,u,v,TOP,.084)
    for u in (-3.56,-2.36,-1.16,0,1.16,2.36,3.56):_lamp(g,u,-7.34,3.066,.062)
    g.emit('米色磨石地面、门套石柱与三层跌级吊顶')


def _lamp(g,u,v,h,r):
    g.rod((u,v,h-.022),(u,v,h+.001),r,'mirror',14)
    g.rod((u,v,h-.027),(u,v,h-.021),r*.806,'lamp',14)


def _rooms(g):
    """Transoms, teaching-room window left, stone and lotus wall to the right."""
    box=g.box
    for s in (-1,1):
        for level,(z,nextz) in enumerate(((0,H2),(H2,H3),(H3,TOP))):
            hh=nextz-z
            col='teal' if s<0 else 'iron'
            # Windows are set between two jambs and a central pier, not applied
            # to an opaque wall. The shallow backing models the adjacent rooms.
            box(s*7.795,-1.946,z+hh/2,.027,3.89,hh,'blinds' if s<0 else 'chalk')
            for v in (-3.842,-1.92,-.098):
                box(s*7.655,v,z+hh/2,.285,.175,hh,'cream' if not level else 'chalk')
            for bay,v in enumerate((-2.88,-1.005)):
                w=1.715;head=hh-.435;cut=head-.624
                box(s*7.684,v,nextz-.215,.212,w,.43,'plaster')
                # Tall carved timber door on one flank, open teaching-room door on the other.
                door=(not level and ((s<0 and bay==0) or (s>0 and bay==1)))
                stone=not level and s>0 and not door
                sill=0 if door else cut if stone else .832
                if sill:
                    box(s*7.686,v,z+sill*.5,.187,w,sill,'cream' if not level else 'chalk')
                    box(s*7.593,v,z+.036,.034,w,.072,'foot')
                if door:
                    if s>0:
                        for j in (-1,1):
                            x=v+j*w/4
                            box(s*7.679,x,z+cut*.5,.115,w/2-.014,cut,'wood')
                            for k in (-1,1):
                                box(s*7.613,x+k*.306,z+cut*.5,.024,.027,cut-.25,'jamb')
                            for h in (.142,cut-.142,1.05):
                                box(s*7.609,x,z+h,.026,.626,.03,'edge')
                            g.rod((7.566,v+j*.078,.918),(7.566,v+j*.078,1.262),.015,'mirror')
                    else:
                        box(-7.65,v+.302,cut*.5,.04,1.06,cut,'blinds')
                        box(-7.65,v+.312,.427,.065,1.04,.854,'teal')
                        for k in (-1,1):box(-7.597,v+.322+k*.484,cut*.5,.069,.056,cut,'teal')
                        box(-7.597,v+.315,1.03,.075,1.043,.065,'teal')
                if not door and not stone:
                    box(s*7.718,v,z+(sill+cut)/2,.016,w-.052,cut-sill,'glass')
                    for j in range(3):
                        box(s*7.747,v+(j-1)*.531,z+cut-.245,.016,.293,.032,'alabaster')
                box(s*7.723,v,z+(head+cut)/2,.017,w-.06,head-cut,'frost' if stone else 'glass')
                for h in (sill,cut,head):
                    box(s*7.657,v,z+h,.116,w,.062,col)
                for j in range(4):
                    h=cut if (stone or door) and 0<j<3 else sill
                    box(s*7.661,v+(j/3-.5)*w,z+(head+h)/2,.109,.048,head-h,col)
        # Floral inset on the right is visible from either end of the entrance hall.
        if s>0:
            v=-2.84
            for a in range(-3,4):
                phi=a*.408
                p=(v,1.11);q=(v+.51*sin(phi),1.11+.57*cos(phi))
                pts=[p,(p[0]+.19*sin(phi)-.08*cos(phi),1.11+.207*cos(phi)+.08*sin(phi)),
                     q,(p[0]+.22*sin(phi)+.08*cos(phi),1.11+.193*cos(phi)-.08*sin(phi))]
                g.block(pts,7.574-.001*a,7.59,'cap' if a%2 else 'ochre',axis=0)
            for j in range(4):
                pts=[(7.568,v-.74+1.46*i/17,1.012-.049*j+.109*sin(2*pi*i/17)) for i in range(18)]
                for p,q in zip(pts,pts[1:]):g.rod(p,q,.012,'rim')
    g.emit('侧厅教室玻璃窗、红木门与莲纹石墙')


def _railing(g,a,b):
    """Continuous timber top rail on repeated wrought-iron C scrolls."""
    x,y,z=a;dx,dy,dz=[v-u for u,v in zip(a,b)]
    length=hypot(dx,dy)
    n=max(1,round(length/.78))
    def point(t,h):return (x+t*dx,y+t*dy,z+t*dz+h)
    for h,r,k in ((.097,.018,'iron'),(.77,.019,'iron'),(.86,.021,'iron'),(.925,.038,'cap')):
        g.rod(point(0,h),point(1,h),r,k,9)
    for j in range(n+1):
        g.rod(point(j/n,.012),point(j/n,.924),.022,'iron')
        g.rod(point(j/n,.03),point(j/n,.084),.038,'iron')
    for j in range(n):
        mid=(j+.5)/n
        g.rod(point(mid,.091),point(mid,.856),.010,'iron',6)
        for sign in (-1,1):
            cen=mid+sign*.213/n
            for inv in (-1,1):
                # Curl into the central eye at both the head and the foot of a baluster.
                row=[]
                for i in range(12):
                    t=i/11;phi=pi*(1.01-1.82*t);rad=1-.75*t
                    row.append(point(cen+sign*.219*rad*cos(phi)/n,
                                     .435+inv*(.149+.194*rad*sin(phi))))
                for p,q in zip(row,row[1:]):g.rod(p,q,.009,'iron',5)
            g.rod(point(cen,.275),point(cen,.595),.009,'iron',5)


def _staircases(g):
    box=g.box
    for s in (-1,1):
        for storey,(bottom,top) in enumerate(((0,H2),(H2,H3))):
            half=(bottom+top)/2
            # Landings stay inside the two side bays. The outer arm returns
            # towards the glass facade, leaving the inner arm visible on approach.
            v0,v1=-4.155,-6.961
            steps=11 if storey==0 else 10
            tread=(v0-v1)/steps
            for arm in (0,1):
                near,far=(bottom,half) if arm==0 else (top,half)
                u=s*(5.385+1.486*arm)
                for j in range(steps):
                    zm=near+(far-near)*(j+arm*-1+1)/steps
                    vz=v0-(j+.5)*tread
                    box(u,vz,zm-.111,1.414,tread+.002,.222,'step')
                    box(u,vz,zm-.018,1.433,tread+.017,.036,'pale')
                    box(u,vz+(.5-arm)*(tread-.042),zm+.001,1.36,.021,.002,'joint')
                # Sloping structural soffit, separate from the sawtooth treads.
                g.block([(v0,near-.31),(v1,far-.31),(v1,far-.038),(v0,near-.038)],
                        u-.698,u+.698,'plaster',axis=0)
                edge=u-s*.687
                _railing(g,(edge,v0,near+.075),(edge,v1,far+.075))
                if arm==0:
                    g.block([(v0,near-.482),(v1,far-.482),(v1,far+.09),(v0,near+.09)],
                            edge-.054,edge+.054,'cream',axis=0)
            box(s*6.157,-7.553,half-.106,2.949,1.184,.212,'step')
            box(s*6.157,-7.553,half-.232,2.95,1.184,.04,'plaster')
            box(s*7.628,-7.47,half+.65,.04,1.02,1.28,'frost')
            _lamp(g,s*6.20,-7.51,TOP if storey else (H2+H3)/2-.252,.074)
            # Re-entrant gallery corners, with a moulded marble fascia below
            # the scrollwork. The narrow arms to the entrance glass are open.
            ring=[(4.569,v0),(4.569,-2.724),(5.526,-2.724)]
            ring.extend((5.526+.44*sin(i*pi/12),-2.284-.44*cos(i*pi/12)) for i in range(1,7))
            ring.append((5.966,-.073))
            plan=[(s*u,v) for u,v in ring+[(7.705,-.073),(7.705,v0)]]
            g.block(plan,top-.273,top-.011,'plaster',axis=2)
            g.block(plan,top-.012,top,'floor',axis=2)
            for (u,v),(a,b) in zip(ring,ring[1:]):
                length=hypot(a-u,b-v)
                angle=atan2(b-v,s*(a-u))
                for h,d,z,k in ((-.247,.121,.676,'pale'),(-.618,.141,.068,'plaster'),
                                (-.691,.099,.075,'plaster')):
                    box(s*(u+a)/2,(v+b)/2,top+h,length+.013,d,z,k,angle)
            # Approximately half-metre corner radius. Short facets share a
            # continuous handrail and the straight bays carry the full scrolls.
            for j in (0,1,len(ring)-2):
                p,q=ring[j:j+2]
                _railing(g,(s*p[0],p[1],top+.053),(s*q[0],q[1],top+.053))
            for j in range(2,8):
                (u,v),(a,b)=ring[j:j+2]
                for h,r,key in ((.141,.018,'iron'),(.826,.018,'iron'),(.92,.018,'iron'),(.978,.038,'cap')):
                    g.rod((s*u,v,top+h),(s*a,b,top+h),r,key)
                g.rod((s*u,v,top+.061),(s*u,v,top+.972),.013,'iron')
            for u,v in ((5.43,-3.153),(6.81,-3.153),(6.81,-1.123)):
                _lamp(g,s*u,v,top-.273,.069)
            g.emit(('北' if s>0 else '南')+'梯和%d层卷铁回廊'%(storey+2))
    _railing(g,(-4.13,-6.168,H3),(4.13,-6.168,H3))
    for i in range(7):
        u=-3.42+i*1.14
        box(u,-8.111,H3+1.386,1.081,.031,2.251,'blinds')
        for d in (-1,1):box(u+d*.553,-8.078,H3+1.386,.05,.078,2.296,'iron')
        for h in (.261,1.932,2.511):box(u,-8.077,H3+h,1.117,.078,.054,'iron')
    g.emit('三层背廊、卷铁栏杆和室内窗')


def _doors(g):
    from details_v2 import inscription
    box,rod=g.box,g.rod
    # Two equal leaves, recessed rectangular mouldings and paired circular panels.
    box(0,-7.975,1.206,2.151,.11,2.412,'jamb')
    for s in (-1,1):
        x=s*.508
        box(x,-7.894,1.172,.995,.099,2.325,'wood')
        box(s*1.043,-7.866,1.216,.082,.149,2.432,'jamb')
        box(s*1.043,-7.778,1.216,.043,.027,2.432,'wood')
        for h in (.209,2.126):
            box(x,-7.837,h,.62,.027,.033,'edge')
            box(x,-7.836,h+.026,.63,.021,.017,'jamb')
        for t in (1,-1):
            xx=s*(.52+.31*t)
            for z0,z1 in ((.211,.67 if t<0 else .968),(1.649 if t<0 else 1.354,2.126)):
                box(xx,-7.834,(z0+z1)/2,.029,.025,z1-z0,'edge')
        for r,key,rad in ((.412,'edge',.025),(.474,'jamb',.014),(.523,'edge',.016)):
            alpha=1.12
            shift=0 if s>0 else pi
            g.arc(s*.043,-7.819,1.166,r,r,shift-alpha,shift+alpha,rad,key,21)
        box(s*.77,-7.821,1.156,.116,.031,.025,'edge')
    box(0,-7.852,2.381,2.172,.159,.096,'wood')
    box(0,-7.787,.012,2.19,.309,.024,'foot')
    box(.077,-7.806,1.039,.057,.045,.266,'gold')
    rod((.073,-7.773,1.081),(.073,-7.697,1.081),.021,'mirror')
    rod((.073,-7.697,1.081),(.203,-7.697,1.081),.017,'gold')
    rod((.079,-7.782,.98),(.079,-7.776,.98),.013,'foot')
    box(1.165,-7.981,2.251,.126,.031,.316,'frame')
    box(1.165,-7.955,2.349,.124,.023,.116,'deep')
    for h,z in ((2.074,.363),(2.486,.381)):
        for s in (-1,1):
            x=-2.184+s*(.274 if h<2.4 else .134)
            w=.533 if h<2.4 else .261
            box(x,-7.982,h,w,.054,z,'cap')
            box(x,-7.949,h,w-.039,.017,z-.039,'gold')
            for i in range(4):
                box(x,-7.937,h+.077-.051*i,w*(.5 if i==0 else .717),.006,.008,'ochre')
    # A darker bronze return keeps the gold letter faces legible on beige stone.
    letters=inscription(g.col,'科创中心',F.point(0,-7.981,BASE+2.666),1.877,.394,
                        g.m['gold'],normal=(1,0,0),depth=.086)
    letters.data.materials.append(g.m['ochre'])
    for p in letters.data.polygons:
        if p.normal.z<.99:p.material_index=1
    back=inscription(g.col,'科创中心',F.point(.012,-8.007,BASE+2.654),1.877,.394,
                     g.m['ochre'],normal=(1,0,0),depth=.031)
    del back['inscription']
    back.name='成达楼门厅 · 铜字背衬'
    g.emit('科创中心双扇木门、铭牌与把手',True)


def _lending(g):
    box,rod=g.box,g.rod
    rng=Random(2410)
    # Touch-screen information pedestal, with a separate plinth and inset display.
    x=-2.947
    box(x,-7.521,.036,.739,.432,.072,'case')
    box(x,-7.556,.962,.628,.149,1.817,'seal')
    box(x,-7.47,1.345,.606,.026,.992,'deep')
    box(x,-7.451,1.345,.567,.016,.962,'sky')
    box(x,-7.437,1.384,.503,.012,.592,'alabaster')
    box(x,-7.428,1.608,.498,.009,.038,'chart')
    for j in range(7):
        box(x-.039*(j%3),-7.425,1.482-j*.044,.396-.076*(j%3),.014,.012,'blinds')
    for j in range(4):box(x-.172+j*.114,-7.435,.993,.089,.016,.069,('chart','deep','frame','teal')[j])
    # Twin glazed book bays with a central checkout station and white rounded rim.
    cx=2.314
    def rounded(w,h,r,y,d,col):
        loop=[]
        for sx,sy,start in ((1,-1,-pi/2),(1,1,0),(-1,1,pi/2),(-1,-1,pi)):
            for j in range(7):
                a=start+j*pi/12
                loop.append((cx+sx*(w/2-r)+r*cos(a),1.096+sy*(h/2-r)+r*sin(a)))
        g.block(loop,y,y+d,col)
    rounded(2.348,2.025,.143,-7.982,.573,'frame')
    rounded(2.215,1.914,.09,-7.421,.073,'case')
    for sign in (-1,1):
        u=cx+sign*.625
        box(u,-7.329,1.10,.756,.042,1.808,'seal')
        for j in range(5):
            h=.201+j*.353
            box(u,-7.248,h,.782,.227,.029,'steel')
            cursor=u-.365
            while cursor<u+.33:
                w=rng.uniform(.029,.068);t=rng.uniform(.236,.319)
                yy=-7.232+rng.uniform(-.019,.012)
                box(cursor+w/2,yy,h+.016+t*.5,w-.002,.161,t,'bk'+str(rng.randrange(11)))
                box(cursor+w/2,yy+.083,h+.069,w-.004,.006,.026,'paper')
                if rng.random()<.57:
                    box(cursor+w/2,yy+.083,h+t-.029,w-.006,.006,.01,'ochre')
                cursor+=w
        box(u,-7.116,1.1,.765,.012,1.801,'glass')
        for side in (-1,1):box(u+side*.397,-7.123,1.1,.036,.057,1.842,'steel')
        for h in (.179,2.02):box(u,-7.123,h,.832,.057,.052,'case')
        box(cx+sign*.239,-7.051,1.114,.057,.093,.65,'mirror')
        for h in (.841,1.379):box(cx+sign*.239,-7.126,h,.041,.134,.042,'steel')
        for dv in (-7.81,-7.294):
            rod((cx+sign*.972,dv,.016),(cx+sign*.972,dv,.102),.044,'mirror',12)
            rod((cx+sign*.972,dv,.003),(cx+sign*.972,dv,.029),.065,'case',12)
    # Cabinet returns at the sides carry the door tracks all the way to the front.
    for s in (-1,1):
        box(cx+s*1.115,-7.255,1.097,.111,.423,1.836,'frame')
        for t in (-1,1):
            g.arc(cx+s*1.041,-7.054,1.096+t*.885,.071,.071,
                  atan2(t,s)-pi/4,atan2(t,s)+pi/4,.049,'frame',8)
    for h in (.141,2.053):box(cx,-7.244,h,2.107,.401,.108,'frame')
    box(cx,-7.221,1.107,.408,.283,1.917,'steel')
    box(cx,-7.063,1.631,.373,.042,.614,'seal')
    box(cx,-7.038,1.632,.332,.01,.556,'chart')
    for j in range(4):box(cx,-7.023,1.742-j*.046,.253-j*.025,.011,.012,'alabaster')
    box(cx,-7.034,.481,.371,.057,.602,'purple')
    for h in (.597,.647,.708):box(cx,-6.999,h,.274,.011,.012,'paper')
    box(cx,-7.062,1.159,.241,.048,.057,'seal')
    for i in range(3):
        for j in range(3):box(cx+.043+j*.036,-7.048,1.061-i*.036,.029,.067,.027,'mirror')
    box(cx-.071,-7.042,1.034,.047,.059,.018,'dot')
    box(cx,-7.635,2.155,.065,.102,.103,'case')
    g.emit('触控查询屏、双柜自助借阅机与分架图书')


def _relief(g):
    """Raised brass silhouettes over a separate red stone panel, as in photo 46."""
    g.box(0,-6.126,4.927,8.26,.247,2.631,'pale')
    g.box(0,-5.991,4.927,7.992,.064,2.317,'rim')
    g.box(0,-5.956,4.927,7.944,.024,2.278,'mural')
    y=-5.938
    def plate(points,k='bronze',d=.038):
        g.block(points,y-.009,y+d,k)
    def oval(x,h,a,b,k='bronze',d=.043,tilt=0):
        g.ellipse(x,y-.007,h,a,b,d+.007,k,22,tilt)
    def line(points,r=.012,k='glint',d=.061):
        g.stroke(points,y+d,r,k,7)
    def arc(x,h,a,b,t0=0,t1=2*pi,r=.011,k='glint',d=.062,n=20):
        g.arc(x,y+d,h,a,b,t0,t1,r,k,n)
    def bar(x,h,w,a,k='glint',d=.061):
        g.box(x,y+d/2,h,w,d,a,k)

    # Central ritual bronze. Flared rim, loop handles, two visible feet,
    # fret pattern under the lip, linked eyes and masks on the front.
    for s in (-1,1):
        plate([(s*.518,4.506),(s*.467,4.152),(s*.597,4.152),(s*.652,4.544)],'bronze',.057)
        line([(s*.501,4.196),(s*.536,4.488)],.014)
        bar(s*.536,4.158,.139,.031,'glint',.071)
        line([(s*.581,5.116),(s*.6,5.264),(s*.688,5.264),(s*.693,5.132)],.026,'bronze')
    plate([(-.699,5.055),(-.576,4.505),(-.467,4.464),(.467,4.464),
           (.576,4.505),(.699,5.055)],'bronze',.058)
    for h,w,a,k in ((5.115,1.491,.078,'glint'),(5.041,1.407,.044,'bronze'),
                    (4.976,1.361,.024,'glint'),(4.86,1.303,.018,'ochre'),
                    (4.516,1.134,.032,'glint')):
        bar(0,h,w,a,k,.077)
    for i in range(12):
        x=-.578+i*.105
        line([(x-.043,4.893),(x-.043,4.949),(x+.041,4.949),(x+.041,4.897),
              (x+.003,4.897),(x+.003,4.928)],.0065,'ochre',.07)
    for s in (-1,1):
        arc(s*.228,4.712,.149,.089,0,2*pi,.011,'ochre',.069)
        arc(s*.228,4.712,.081,.062,0,2*pi,.009,'glint',.074)
        oval(s*.226,4.709,.032,.039,'ochre',.08)
        line([(s*.533,4.584),(s*.539,4.768),(s*.378,4.828),(s*.138,4.816),
              (s*.052,4.727),(s*.063,4.597),(s*.169,4.565)],.013,'glint',.077)
        line([(s*.575,4.528),(s*.644,4.989)],.014,'glint',.079)
    bar(0,4.694,.038,.301,'glint',.083)
    for x,z,w in ((-.881,3.947,.165),(-.594,3.868,.105),(.265,3.926,.173)):
        plate([(x-w,z),(x,z+.089),(x+w,z),(x+w*.316,z+.277),(x-w*.316,z+.277)])
        arc(x,z-.012,w,.119,.12,pi-.12,.012)
        bar(x,z+.288,.043,.066,'glint')
    # Galloping horse above the vessel.
    oval(-.861,5.571,.258,.075,'bronze',.045,.065)
    plate([(-.738,5.593),(-.645,5.849),(-.562,5.88),(-.521,5.828),
           (-.425,5.799),(-.421,5.754),(-.537,5.749),(-.575,5.616),(-.688,5.52)])
    for path in ([(-1.053,5.574),(-1.161,5.469),(-1.355,5.449)],
                 [(-1.037,5.535),(-.798,5.41),(-.869,5.349)],
                 [(-.698,5.563),(-.512,5.478),(-.349,5.569),(-.296,5.519)],
                 [(-.724,5.545),(-.64,5.436),(-.752,5.38)],
                 [(-1.041,5.603),(-1.166,5.711),(-1.28,5.675)]):
        line(path,.019,'bronze',.047)
    oval(-.556,5.813,.012,.012,'ochre',.064)
    # The silhouette to its right has a high, swept-back wing.
    oval(.296,5.434,.283,.088,'bronze',.043,.337)
    plate([(.392,5.48),(.631,5.735),(.825,5.759),(.961,5.718),(.788,5.686),
           (.637,5.598),(.442,5.423)])
    plate([(.139,5.49),(-.019,5.691),(.122,5.876),(.588,5.976),(.459,5.768),
           (.246,5.719),(.177,5.645),(.348,5.524)])
    for j in range(4):
        line([(.212,5.457+.026*j),(.074+.026*j,5.647),(.204,5.803-.024*j),
              (.497-.039*j,5.927-.031*j)],.009,'glint',.055)
    for j in range(3):
        line([(.233,5.448-j*.032),(.043,5.373-j*.029),(-.211,5.476-j*.029)],.013,'bronze',.036)
    for x,z in ((1.,5.92),(1.216,5.798),(1.482,5.938),(1.601,5.855),
                (-3.677,5.517),(-3.462,5.356),(-3.237,5.48),(-3.093,5.688),(-2.947,5.611)):
        oval(x,z,.033,.033,'glint')
    # Armillary sphere with a tilted brass ring and three-legged pedestal.
    cx=-2.34
    for a,b in ((.264,.264),(.132,.267),(.261,.103)):arc(cx,5.454,a,b,0,2*pi,.019)
    line([(cx-.362,5.343),(cx+.366,5.63)],.026,'bronze')
    for s in (-1,1):line([(cx+s*.046,5.204),(cx+s*.219,5.016)],.026)
    bar(cx,4.989,.621,.043,'bronze')
    # A winged stone guardian at the left, its tail, paws and carved feathers.
    oval(-3.482,4.133,.344,.177,'bronze',.056,.258)
    oval(-3.281,4.378,.144,.278,'bronze',.053,-.331)
    oval(-3.213,4.612,.139,.146,'bronze',.052)
    plate([(-3.337,4.664),(-3.354,4.837),(-3.25,4.761),(-3.18,4.822),
           (-3.148,4.745),(-3.035,4.674),(-2.984,4.55),(-3.153,4.53)])
    for x in (-3.716,-3.289):
        plate([(x-.091,4.161),(x-.062,3.886),(x+.111,3.886),(x+.072,3.948),(x+.038,4.166)])
        bar(x+.031,3.882,.204,.027)
    oval(-3.137,4.664,.017,.012,'ochre',.081)
    for j in range(3):arc(-3.542+j*.059,4.266,.221,.138,3.27,5.92,.011,'glint',.077)
    arc(-3.803,4.176,.113,.126,pi*.11,pi*1.56,.023,'bronze',.037)
    # Gold headdress and the striped profile of a pharaonic mask.
    x=1.433
    plate([(x-.441,4.436),(x-.279,4.729),(x-.098,4.826),(x+.096,4.826),
           (x+.276,4.729),(x+.443,4.436),(x+.337,4.249),(x+.418,3.922),
           (x+.178,3.87),(x-.188,3.87),(x-.418,3.922),(x-.337,4.249)],'bronze',.042)
    oval(x,4.404,.18,.254,'glint',.078)
    for sign in (-1,1):
        oval(x+sign*.092,4.467,.049,.013,'ochre',.086)
        for j in range(6):
            line([(x+sign*(.173+j*.015),4.573-j*.054),
                  (x+sign*(.253+j*.026),4.678-j*.047)],.01,'glint',.052)
        line([(x+sign*.218,4.252),(x+sign*.282,3.937)],.034,'glint',.054)
    line([(x,4.48),(x-.023,4.365),(x+.016,4.365)],.01,'bronze',.089)
    line([(x-.069,4.292),(x+.059,4.292)],.01,'ochre',.09)
    for j in range(4):arc(x,4.18,.242+j*.024,.123+j*.028,pi,2*pi,.014,'glint',.065)
    # Raised standing, seated and running figures around the central objects.
    def figure(x,z,k,pose):
        def p(a,b):return (x+k*a,z+k*b)
        oval(*p(0,.84),.081*k,.107*k,'glint',.05)
        plate([p(-.05,.743),p(-.114,.629),p(-.073,.414),p(-.119,.338),
               p(.111,.338),p(.086,.486),p(.109,.64),p(.054,.743)],'bronze',.05)
        if pose==0:
            plate([p(-.066,.45),p(-.136,.028),p(.157,.028),p(.049,.48)])
            paths=[[(-.075,.692),(-.143,.491),(.067,.518)],[(.068,.662),(.161,.51),(.277,.552)]]
        elif pose==1:
            paths=[[(-.055,.401),(-.139,.191),(.035,.044)],[(.075,.375),(.209,.295),(.208,.044)],
                  [(-.081,.652),(-.154,.448),(.093,.384)],[(.076,.617),(.153,.457),(.214,.413)]]
        else:
            paths=[[(-.059,.404),(-.215,.19),(-.43,.305)],[(.081,.402),(.274,.314),(.126,.035)],
                   [(-.073,.634),(-.264,.483),(-.38,.618)],[(.073,.65),(.272,.829),(.32,.93)]]
        for path in paths:line([p(*q) for q in path],.025*k,'glint',.06)
        bar(x,z+.028,.299*k,.023,'glint')
    for args in ((-2.301,3.914,.848,1),(-1.483,3.872,1.069,0),(-2.866,4.866,.668,0),
                 (-1.829,5.074,.584,1),(1.958,5.033,.637,2),(2.487,4.794,.739,0),
                 (2.824,4.802,.524,1),(3.304,4.779,.611,0),(2.441,3.882,.732,0),
                 (2.745,3.874,.669,0),(3.561,3.903,.703,1),(3.813,3.909,.806,0)):
        figure(*args)
    for x,h,a,b in ((-1.199,4.843,.243,.415),(-1.264,4.766,.131,.276)):
        arc(x,h,a,b,-1.3,1.82,.028,'bronze')
    line([(-1.274,4.243),(-1.274,5.234)],.021)
    ob=g.emit('金鼎浮雕 · 天文仪器、奔马、人物与神兽')
    ob['图案说明']='据图46临摹主要轮廓，细部及遮挡处简化，非原件扫描'


def _entry(g):
    """The reverse view (47) shows two potted trees and one low silk screen."""
    rng=Random(147)
    for side in (-1,1):
        u=side*3.19;v=-.811
        for h,r,z,k in ((.009,.252,.028,'mirror'),(.039,.211,.31,'pot'),
                        (.365,.244,.037,'pot'),(.4,.221,.016,'soil')):
            g.rod((u,v,h),(u,v,h+z),r,k,24)
        for j in range(6):
            h=.068+j*.052
            g.rod((u,v,h),(u,v,h+.014),.214+.0045*j,'pot',24)
        for j in range(13):
            a=j*2.4+side
            length=rng.uniform(.199,.444)
            z=rng.uniform(1.09,1.75)
            p=(u+.099*cos(a),v+.099*sin(a),.41)
            q=(u+length*cos(a),v+length*sin(a),z)
            g.rod(p,q,.012,'twig',6)
            for j2 in range(5):
                f=.38+.153*j2
                x,y,h=(r+(s-r)*f for r,s in zip(p,q))
                t=a+j2*2.06
                tip=(x+.123*cos(t),y+.123*sin(t),h+.131)
                g.rod((x,y,h),tip,.0048,'twig',5)
                for j3 in range(4):
                    theta=t+j3*1.53
                    l=rng.uniform(.128,.204);w=rng.uniform(.027,.048)
                    x0,y0,z0=tip
                    dx=l*cos(theta);dy=l*sin(theta)
                    dz=rng.uniform(-.093,.085)
                    cen=(x0+.46*dx,y0+.46*dy,z0+.56*dz+.028)
                    g.b.add([tip,(x0+.446*dx-w*sin(theta),y0+.446*dy+w*cos(theta),z0+.49*dz),
                             (x0+dx,y0+dy,z0+dz),
                             (x0+.446*dx+w*sin(theta),y0+.446*dy-w*cos(theta),z0+.49*dz),cen],
                            [(0,4,1),(1,4,2),(2,4,3),(3,4,0)],
                            g.m[rng.choice(('leaf','darkleaf','leaf','bud'))])
    g.emit('东门内侧的两盆绿植')
    x=4.902;y=-.511
    for s in (-1,1):
        u=x+s*.947
        g.box(u,y,.816,.101,.101,1.624,'plum')
        g.box(u,y,.084,.149,.73,.127,'plum')
        for a in (-1,1):
            g.box(u,y+.298*a,.041,.155,.147,.072,'plum')
            g.rod((u,y+.311*a,.12),(u,y,.424),.031,'plum')
        g.box(u,y,1.614,.122,.124,.068,'cap')
    for h in (.198,.421,1.548):
        g.box(x,y,h,1.945,.078,.079,'plum')
    for i in range(12):
        u=x-.861+i*.156
        for s in (-1,1):
            g.rod((u,y,.229),(u+.069*s,y,.38),.011,'plum',5)
    g.box(x,y,.992,1.82,.044,1.054,'paper')
    for s in (-1,1):
        yy=y+s*.029
        for j in range(3):
            path=[(x-.847,.657+j*.047),(x-.436,.719+j*.092),
                  (x-.199,.907+j*.092),(x+.265,1.014+j*.13),(x+.592,1.342+j*.045)]
            g.stroke(path,yy,.009+j*.004,'ink')
            for t in range(6):
                a,b=path[1+t%4]
                for k in range(4):
                    g.ellipse(a+rng.uniform(-.073,.073),yy-.01,b+rng.uniform(-.082,.082),
                              .034,.021,.017,'pink',7,k)
    g.emit('入口右侧木座花鸟绢屏')


def _lighting(g):
    import bpy
    from mathutils import Vector
    def light(title,u,v,h,tu,tv,th,w,d,watts,color):
        data=bpy.data.lights.new('成达楼门厅 · '+title,'AREA')
        data.shape='RECTANGLE';data.size=w;data.size_y=d
        data.energy=watts;data.color=color
        ob=bpy.data.objects.new('成达楼门厅 · '+title,data)
        g.col.objects.link(ob)
        ob.location=(F.x+v-150,213-F.y+u,BASE+h)
        ob.rotation_euler=Vector((tv-v,tu-u,th-h)).to_track_quat('-Z','Y').to_euler()
        ob['照明说明']='灯带与室外漫射光推定'
    light('东侧玻璃漫射',0,-.419,5.83,0,-6.507,3.725,8.74,5.18,428,(.865,.93,1.))
    light('科创中心筒灯',0,-7.113,2.989,0,-7.765,.629,6.45,.713,106,(1.,.878,.722))
    light('浮雕洗墙灯',0,-4.388,7.375,0,-5.994,4.852,7.14,.436,168,(1.,.878,.719))
    for s in (-1,1):
        light('侧廊壁面反射',s*6.16,-2.795,3.382,s*6.16,-4.695,.46,2.13,1.51,48,(.93,.965,1.))


def build(s):
    if s.get('sdz_foyer_v3'):return
    g=Hall(s)
    _structure(g)
    _rooms(g)
    _staircases(g)
    _doors(g)
    _lending(g)
    _relief(g)
    _entry(g)
    _lighting(g)
    s['sdz_foyer_v3']='成达楼东门内厅 · 图46及47。门厅标高、两侧楼梯转折、卷铁与浮雕细节为照片推定。'
