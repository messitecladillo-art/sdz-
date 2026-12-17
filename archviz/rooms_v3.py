"""来秀楼三层样段。P112/P150定位建筑，P089、P205、P056、P033 为同校类型参照。P060、P344 和 P087 已复核属于成达楼。
现场没有逐间实测。楼层、七间教室次序、门位和材料尺寸均为复原推定。
All helpers below use site east / south / up, metres. Retain the v2 room and pane counts.
"""
import json
from math import pi, sin, cos, ceil

F=7.925                         # laixiu_facade: 2*3.84 + .23 + .015
N=208.94
S=217.60
C=(N+S)/2
VIEWS={
 'laixiu_class':('来秀楼 · 教室后排看讲台',(115.91,213.56,F+1.51),(123.38,213.27,F+1.43),26),
 'laixiu_rear':('来秀楼 · 教室后墙与班级园地',(122.23,211.75,F+1.54),(115.37,213.32,F+1.49),24),
 'laixiu_gallery':('来秀楼 · 三层南廊',(129.69,218.90,F+1.55),(119.25,218.44,F+1.34),24),
 'laixiu_landing':('来秀楼 · 西梯转角',(90.52,218.38,F+1.54),(85.41,218.94,F+1.24),24),
}

def limits():
    # Reproduce the window mullion snaps of classrooms.furniture, from the
    # untouched second floor. Do not assume the seven rooms are equal widths.
    a,b=81.455,140.625
    mids=[111.04+(i-6)*58.55/14 for i in range(13)]
    cuts=[a]
    for i in range(1,7):
        x=a+(b-a)*i/7
        near=min(mids,key=lambda v:abs(x-v))
        cuts.append(near if abs(near-x)<1 else x)
    return list(zip(cuts,cuts[1:]+[b]))

def openings():
    for i,(l,r) in enumerate(limits()):
        # Avoid placing a door in the west stair flight. Last room faces west.
        if i==6:
            yield (l+.32,l+1.38,0.,2.96,True)
            yield (l+1.68,r-.40,.95,2.96,False)
        else:
            yield (l+.40,r-1.68,.95,2.96,False)
            yield (r-1.38,r-.32,0.,2.96,True)

def prepare(s):
    """Reshape only the third-floor south glazing before v2 cuts its real holes."""
    if s.get('sdz_rooms_pre'):return
    from classrooms import cuboids
    from laixiu import erase
    ob=next(o for o in s.objects if o.type=='MESH' and o.name.startswith('01 教学区') and '来秀楼' in o.name)
    panes=[];remove=[]
    for idx,lo,hi,m in cuboids(ob):
        if not (217.775<213-hi[1]<218.03 and 213-lo[1]<218.10 and
                lo[2]>8.38 and hi[2]<10.88 and lo[0]>-69 and hi[0]<-9):continue
        if '@' in m.name and hi[2]-lo[2]>1 and hi[0]-lo[0]>2:
            panes.append((lo[0],idx,lo,hi))
        else:remove.extend(range(idx,idx+8))
    if len(panes)!=14 or not remove:raise ValueError(('来秀三楼原窗',len(panes),len(remove)))
    for (_,idx,lo,hi),(a,b,z,t,door) in zip(sorted(panes),openings()):
        for j in range(idx,idx+8):
            co=ob.data.vertices[j].co
            co.x=(a-.018 if co.x<(lo[0]+hi[0])/2 else b+.018)-150
            co.z=F+(z-.012 if co.z<(lo[2]+hi[2])/2 else t+.012)
            co.y=213-(217.803 if co.y>(lo[1]+hi[1])/2 else 217.829)
    ob.data.update()
    erase(ob,remove)
    s['sdz_rooms_pre']=len(panes)

def _clear(s):
    """Remove the old internal dead-end passage and its dressings, by connected part.
    Keep floor/ceiling, north curtains, lights and all other floors verbatim.
    """
    from campus_v2 import _src_parts
    from laixiu import erase
    ob=next(o for o in s.objects if o.type=='MESH' and o.name.startswith('教室 · 窗帘与教室构造 来秀楼'))
    ids=[]
    for group,lo,hi in _src_parts(ob.data):
        if lo[2]<7.715 or hi[2]>11.33:continue
        x,y,z=[(a+b)*.5 for a,b in zip(lo,hi)]
        # Corridor partitions, door assemblies, display boards and partition walls.
        if 215.50<y<217.62 or (209.45<y<215.50 and hi[0]-lo[0]<.19 and hi[1]-lo[1]>3.1):
            ids.extend(group)
    if not ids:raise RuntimeError('找不到来秀楼三楼内隔墙')
    erase(ob,ids)
    return len(ids)

def palette():
    import bpy
    from classrooms import material
    m={k:material(*a) for k,a in {
      'paint':('三楼粉墙','eeeae1'), 'tile':('墙裙白瓷片','e6e8e5',.23),
      'joint':('暖灰勾缝','a5a199'), 'edge':('水磨石分色线','665952',.41),
      'green':('墨绿色铝合金','204542',.31,.48),'black':('橡胶压线','182425',.66),
      'silver':('磨砂不锈钢','b0bab9',.25,.79), 'brass':('古铜黑板框','98744d',.36,.54),
      'board':('墨绿黑板','183732',.85),'board2':('外层墨绿黑板','224640',.82),
      'oak':('实木课桌板','c4955e',.49),'oak2':('旧课桌板','b98956',.48),
      'leg':('浅灰钢脚','afb9b0',.39,.46),'seat':('胶合板椅面','cab289',.55),
      'paper':('练习册内页','e7e4d5'),'blue':('蓝色书皮','71999c'),
      'slogan':('墙字墨绿','1a5d48',.41),
      'red':('红色告示框','a33f37'),'gold':('旗星黄','ffda42'),
      'flag':('红旗布','d12b23'),'fan':('白色吊扇','d4d6cd',.45,.24),
    }.items()}
    m['floor']=bpy.data.materials['来秀楼 · 走廊水磨石']
    m['lamp']=next(ma for ma in bpy.data.materials if '三基色荧光管' in ma.name)
    for k in ('oak','oak2'):m[k]['sdz_surface']='旧木'
    return m

def windows(b,m):
    g=m['green'];k=m['black'];u=m['silver']
    for l,r,z,t,door in openings():
        x=(l+r)/2; w=r-l; y=217.816
        for xx in (l+.027,r-.027):
            b.box(xx,y,F+(z+t)/2,.064,.109,t-z,g)
        for zz in (z+.022,t-.025,2.415,2.57):
            b.box(x,y,F+zz,w,.106,.051,g)
        b.box(x,y,F+2.492,w,.177,.126,m['paint'])
        if door:
            b.box(x,y,F+.498,w-.09,.055,.961,g)
            b.box(x,y,F+.982,w,.085,.07,g)
            b.box(x,y,F+2.165,w,.08,.049,g)
            for j in (-1,1):
                b.box(x,y+j*.031,F+.5,w-.20,.01,.80,g)
                b.tube((l+.143,y+j*.018,F+1.015),(l+.143,y+j*.108,F+1.015),.026,u,12)
                b.tube((l+.143,y+j*.09,F+1.015),(l+.143,y+j*.128,F+1.015),.042,u,14)
            b.box(x,217.70,F+.009,w,.338,.018,m['floor'])
        else:
            n=max(3,round(w/.97))
            for j in range(1,n):
                xx=l+w*j/n
                b.box(xx,y,F+1.68,.062,.084,1.443,g)
                b.box(xx+.033,y+.007,F+1.69,.011,.069,1.431,k)
                if j%2==0:b.box(xx,y,F+2.767,.045,.079,.36,g)
            b.box(x,217.693,F+.945,w+.06,.255,.032,m['tile'])
    # True individual tile faces stop short of the thresholds.
    start=81.46
    for a,end in [(l,r) for l,r,z,t,d in openings() if d]+[(140.62,140.62)]:
        num=ceil((a-start)/.30);pitch=(a-start)/num
        for face,sg in ((217.79,1),(217.60,-1)):
            b.box((a+start)/2,face+sg*.003,F+.463,a-start,.007,.924,m['joint'])
            for j in range(num):
                for h in range(3):
                    b.box(start+(j+.5)*pitch,face+sg*.009,F+.154+h*.308,pitch-.0025,.008,.306,m['tile'])
        start=end

def corridor(b,m):
    # Thin aggregate strips, dark stone borders and round flush-mounted lamps.
    for y in (217.965,219.587):
        b.box(114.25,y,F+.001,52.45,.069,.002,m['edge'])
    for k in range(43):
        b.box(88.18+k*1.245,218.776,F+.001,.004,1.55,.002,m['joint'])
    for j in range(10):
        x=89.79+j*4.82
        b.tube((x,218.79,11.43),(x,218.79,11.51),.146,m['silver'],24)
        b.tube((x,218.79,11.395),(x,218.79,11.434),.121,m['lamp'],24)
    # Exact interpolation on v2 west stair. Paint the nosings and add the
    # continuous central sloped handrail on both sides of each switchback.
    for j in range(4):
        z0=(.12 if j==0 else j*3.84+.23)
        z1=(j+1)*3.84+.23
        mid=(z0+z1)/2
        for a,c,y,h,t,yy in ((87.88,83.67,218.25,z0,mid,218.686),(83.67,87.88,219.215,mid,z1,218.777)):
            n=ceil((t-h)/.18)
            dx=(c-a)/n; dz=(t-h)/n
            for i in range(n):
                x=a+i*dx
                for off in (.116,.188):
                    b.box(x+off*dx,y,h+(i+1)*dz+.001,.009,.762,.002,m['edge'])
                if i%2==0 or i==n-1:
                    b.tube((x+.5*dx,yy,h+(i+1)*dz-.01),(x+.5*dx,yy,h+(i+.5)*dz+.942),.017,m['silver'])
            b.tube((a,yy,h+.942),(c,yy,t+.942),.029,m['silver'],12)
        b.tube((83.67,218.686,mid+.942),(83.67,218.777,mid+.942),.029,m['silver'],12)

def desk_mesh(span,m):
    """One replacement mesh per classroom width. Keep the original number of seats."""
    from streetlife import Parts
    b=Parts()
    rows=max(1,min(6,int((span-2.15)/1.20)))
    cols=7
    dx=min(1.16,(span-3.18)/(rows-1))
    for i in range(rows):
        x=(i-(rows-1)/2)*dx-.31
        for j,y in enumerate((-3.12,-2.45,-1.25,-.58,.59,1.26,2.46)):
            wood=m['oak' if (i*7+j)%5 else 'oak2']
            b.box(x,y,.759,.476,.652,.029,wood)
            b.box(x+.016,y,.555,.394,.609,.023,wood)
            b.box(x+.206,y,.466,.024,.609,.562,wood)
            for sign in (-1,1):
                b.box(x+.016,y+sign*.303,.383,.407,.026,.748,wood)
                b.box(x+.016,y+sign*.303,.018,.422,.031,.027,m['edge'])
            # Partly pulled-out, riveted plywood chair and folded tubular frame.
            cx=x-.488-((i+2*j)%5)*.025
            b.box(cx,y,.43,.359,.393,.027,m['seat'])
            b.box(cx-.175,y,.727,.022,.373,.178,m['seat'])
            for sign in (-1,1):
                yy=y+sign*.156
                b.tube((cx+.151,yy,.013),(cx+.13,yy,.417),.014,m['leg'])
                b.tube((cx-.142,yy,.013),(cx-.199,yy,.768),.014,m['leg'])
                b.tube((cx+.13,yy,.411),(cx-.17,yy,.411),.014,m['leg'])
                b.tube((cx-.201,yy,.748),(cx-.158,yy,.748),.011,m['silver'])
            b.tube((cx-.199,y-.156,.768),(cx-.199,y+.156,.768),.015,m['leg'])
            if (3*i+j)%4==1:
                for n in range(2+(i+j)%3):
                    xx=x-.014-.009*n
                    b.box(xx,y-.05,.579+n*.028,.276,.213,.025,m['paper'],.023*n)
                    b.box(xx,y-.05,.592+n*.028,.277,.215,.002,m['blue'],.023*n)
    return b.mesh('三层 · 成对实木桌与灰钢椅 %d × %d'%(rows,cols)),rows*cols

def fan(b,x,y,m,rot):
    u=m['fan']
    b.tube((x,y,F+2.958),(x,y,11.286),.018,u,12)
    b.tube((x,y,11.211),(x,y,11.282),.074,u,16)
    b.tube((x,y,F+2.874),(x,y,F+2.982),.105,u,20)
    b.tube((x,y,F+2.858),(x,y,F+2.881),.075,m['silver'],20)
    for j in range(3):
        a=j*2*pi/3+rot
        b.box(x+.377*cos(a),y+.377*sin(a),F+2.925,.585,.114,.012,u,a)
        b.box(x+.132*cos(a),y+.132*sin(a),F+2.93,.126,.068,.02,m['silver'],a)

def board(b,edge,sg,m):
    """Four framed sliding leaves, porcelain skirt, fan-out speakers and lesson notices."""
    def p(x,y,z):return(edge+sg*x,C-sg*y,F+z)
    def box(x,y,z,w,d,h,mat):b.box(*p(x,y,z),w,d,h,m[mat])
    box(.089,0,.510,.022,8.59,1.02,'joint')
    for j in range(28):
        for k in range(3):
            box(.104,(j-13.5)*.306,(k+.5)*.34,.012,.303,.337,'tile')
    box(.124,0,.081,.031,8.59,.139,'edge')
    box(.113,0,1.677,.081,5.32,1.477,'brass')
    for j in range(4):
        y=(j-1.5)*1.304
        x=.165+(.039 if j in (0,3) else 0.)
        box(x,y,1.674,.045,1.311,1.412,'brass')
        box(x+.028,y,1.674,.014,1.265,1.348,'board' if j in (0,3) else 'board2')
    box(.205,0,.942,.188,5.39,.042,'silver')
    box(.289,0,.964,.018,5.39,.038,'brass')
    box(.244,-.624,.992,.066,.144,.052,'edge')
    for j in range(3):
        b.tube(p(.225,.62+j*.12,.97),p(.225,.689+j*.12,.97),.006,m['paper'])
    for j in (-1,1):
        box(.162,j*2.786,2.231,.133,.211,.342,'edge')
        for z in (2.165,2.302):
            b.tube(p(.221,j*2.786,z),p(.242,j*2.786,z),.057,m['black'],16)
            b.tube(p(.24,j*2.786,z),p(.247,j*2.786,z),.022,m['silver'],12)
    # A clock with real hour ticks. Hands at 16:40, the scene time.
    b.tube(p(.078,.932,2.75),p(.165,.932,2.75),.191,m['black'],32)
    b.tube(p(.16,.932,2.75),p(.173,.932,2.75),.173,m['paper'],32)
    for i in range(12):
        a=i*pi/6
        b.tube(p(.176,.932+.133*sin(a),2.75+.133*cos(a)),p(.176,.932+.155*sin(a),2.75+.155*cos(a)),.005,m['black'])
    for hour,len0 in ((8,.14),(4+2/3,.093)):
        a=hour*pi/6
        b.tube(p(.185,.932,2.75),p(.185,.932+len0*sin(a),2.75+len0*cos(a)),.008,m['black'])
    # Five stars laid out on a 30 × 20 field. Centre a raised paper flag above board.
    box(.095,0,2.787,.024,.792,.528,'flag')
    for X,Y,R in ((5,5,3),(10,2,1),(12,4,1),(12,7,1),(10,9,1)):
        from math import atan2
        ang=-pi/2 if R==3 else atan2(5-Y,5-X)
        vs=[]
        for j in range(10):
            a=ang+j*pi/5; rad=R*(.382 if j%2 else 1)
            vs.append(p(.109,(X+rad*cos(a)-15)*.0264,2.787-(Y+rad*sin(a)-10)*.0264))
        b.add(vs,[tuple(range(10))],m['gold'])
    box(.104,3.357,1.81,.047,.811,.932,'silver')
    box(.132,3.357,1.81,.015,.76,.885,'paper')
    box(.146,3.357,2.16,.006,.76,.128,'red')
    for i in range(7):
        box(.146,3.357,1.439+i*.093,.007,.72,.006,'joint')
    for i in range(6):
        box(.146,3.057+i*.12,1.766,.007,.006,.641,'joint')
    # Metal teacher's lectern with recessed front doors and a return lip.
    box(.861,0,.495,.676,1.821,.933,'leg')
    box(.861,0,.996,.737,1.899,.066,'edge')
    for j in (-1,1):
        box(1.206,j*.436,.478,.029,.849,.839,'silver')
        box(1.236,j*.084,.641,.037,.017,.181,'black')

def rear(b,l,m,col):
    # P033: reverse view from teaching platform, passage to the left;
    # avoid both end walls, which retain their own original gable glass.
    from sign_shapes import OUTLINES
    from details_v2 import inscription
    def panel(x,y,z,w,d,h,mat):
        b.box(l+x,C-y,F+z,w,d,h,m[mat])
    panel(.083,0,.537,.015,8.625,1.074,'joint')
    for j in range(28):
        for k in range(3):
            panel(.095,(j-13.5)*.307,(k+.5)*.358,.013,.305,.356,'tile')
    panel(.105,0,.074,.027,8.60,.14,'edge')
    for center,width in ((-.10,4.31),(2.88,1.57)):
        panel(.111,center,1.762,.066,width,1.383,'brass')
        panel(.148,center,1.762,.022,width-.055,1.327,'board2')
    for j in range(2):
        y=-3.401+j*.541
        panel(.103,y,1.797,.049,.524,1.141,'brass')
        panel(.132,y,1.797,.016,.489,1.104,'paper')
        panel(.142,y,2.215,.006,.415,.079,'red')
        for k in range(11):
            panel(.142,y,1.401+.066*k,.004,.364-.046*(k%3),.009,'joint')
    if all(ch in OUTLINES for ch in '勤学善思进取'):
        for y,word in ((-1.695,'勤学'),(-.137,'善思'),(1.421,'进取')):
            inscription(col,word,(l+.078,C-y,F+2.952),1.055,.475,m['slogan'],normal=(1,0,0),depth=.025)

def build(s):
    if 'sdz_rooms_v3' in s:return json.loads(s['sdz_rooms_v3'])
    if s.get('sdz_rooms_pre')!=14:raise RuntimeError('rooms_v3.prepare 必须先于 classrooms.apply')
    import bpy
    from streetlife import Parts
    from classrooms import object_for
    removed=_clear(s)
    m=palette()
    col=bpy.data.collections.new('来秀楼 · 三层实拍类型样段');s.collection.children.link(col)
    def add(b,label,refs):
        ob=object_for(col,b.mesh(label),'三层 · '+label)
        ob.location=(-150,213,0)
        ob['实拍参照']=refs
        ob['范围']='来秀楼三层类型复原，楼层及房间对应关系推定'
        return ob
    win=Parts();windows(win,m)
    add(win,'走廊侧七樘门与七组高窗、瓷片墙裙','P089 P205 P112')
    gal=Parts();corridor(gal,m)
    add(gal,'西梯防滑条及中栏、南廊磨石分色与圆灯','P150 P205 P089 P300')
    room=Parts()
    room.box(111.04,C,(F+7.728)/2,59.17,S-N,F-7.728,m['floor'])
    desks=sorted([o for o in s.objects if o.name.startswith('教室 · 排列课桌椅')
                  and 81<150+o.location.x<141 and 212<213-o.location.y<213
                  and abs(o.location.z-7.728)<.005],key=lambda o:o.location.x)
    if len(desks)!=7:raise RuntimeError(('三楼教室数异常',len(desks)))
    cache={};seats=0
    for i,((l,r),o) in enumerate(zip(limits(),desks)):
        mid=(l+r)*.5
        if abs(150+o.location.x-mid)>.01:raise ValueError(('来秀楼开间偏移',i,o.location.x,mid))
        key=round(r-l,3)
        if key not in cache:cache[key]=desk_mesh(r-l,m)
        mesh,n=cache[key]
        # Each original desk has one top. Validate their number directly before replacing.
        old=sum(1 for v in o.data.vertices if abs(v.co.z-.771)<.0001)//4
        if old!=n:raise ValueError(('三层桌椅数不符',i,old,n))
        o.data=mesh;o.location.y=213-C;o.location.z=F
        o['样段座位']=n;seats+=n
        if i!=6:room.box(r,C,(11.28+F)/2,.14,S-N,11.28-F,m['paint'])
        if 0<i<6:rear(room,l,m,col)
        board(room,l if i==6 else r,1 if i==6 else -1,m)
        for j in (-1,1):fan(room,mid+j*(r-l)*.218,C,m,.64*i+.53*j)
    for ob in s.objects:
        if ob.type=='LIGHT' and ob.name.startswith('教室 ·') and abs(ob.location.z-11.088)<.01 and 81<150+ob.location.x<141 and 212<213-ob.location.y<213:
            ob.location.y=213-C
    add(room,'四联黑板、粉笔槽、讲台与三叶吊扇','P056 P033 同校构造推定，非此间实测')
    report=dict(floor=3,rooms=7,desks=seats,doors=7,windows=7,fans=14,boards=7,lamps=10,
                stair_flights=8,rear_boards=5,removed_detail_vertices=removed)
    s['sdz_rooms_v3']=json.dumps(report)
    return report
