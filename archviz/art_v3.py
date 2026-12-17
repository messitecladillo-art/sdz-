"""音美联廊类型复原，参照原国际部北翼内侧一楼布置。
V007 0–31s 的行走顺序自东向西。P377 / P040 / P328 / P157 / P008 / P380
用于比对。相框用几何图案示意，不复刻师生肖像和证书个人信息。
x 东、y 南、z 上。外包尺寸约 21 × 3.10 × 3.55 m，原点为西北角地坪。
"""
from math import pi,sin,cos,radians,hypot,atan2
import json

from south_east import Frame
ANGLE=8.5
ORIGIN=Frame(201.3,293.45,ANGLE).point(-10.5,3.30,.704)
GLYPHS='跳跃的音符艺术的精灵音乐活动硕果累累音你而精彩校友风采彩色梦想艺术人生美术教育成果学生作品展示艺术源于生活美在这里诞生'
LOCAL_VIEWS={
 'art_music':('音美联廊 · 跳跃的音符',(20.732,2.69,1.58),(17.56,.17,1.38),23),
 'art_wall':('音美联廊 · 彩色梦想',(3.62,2.76,1.61),(6.13,.16,1.47),24),
 'art_studies':('音美联廊 · 学生作品',(3.07,2.74,1.58),(1.52,.15,1.48),26),
}

def views(origin=None,angle=None):
    ox,oy,oz=ORIGIN if origin is None else origin
    a=radians(ANGLE if angle is None else angle)
    def move(p):
        x,y,z=p
        return ox+x*cos(a)-y*sin(a),oy+x*sin(a)+y*cos(a),oz+z
    return {key:(title,move(eye),move(aim),lens)
            for key,(title,eye,aim,lens) in LOCAL_VIEWS.items()}

VIEWS=views()
DOORS=(3.14,7.91,8.94,13.91,14.94,19.94)

def _palette():
    import bpy
    from classrooms import material
    from details_v2 import terrazzo
    table={
        'paper':('暖白展墙','f7f5ef'), 'post':('粉刷柱','e7e8e2'),
        'base':('浅米踢脚','c6af92'), 'ash':('浅榉木框','d3a976'),
        'oak':('木桌清漆','bd884b'), 'inside':('桌斗内衬','986732'),
        'green':('绿门框','245e55'), 'rib':('绿门芯','37766c'),
        'pipe':('红漆竖管','8f3734'), 'steel':('深灰型钢','374146'),
        'shiny':('五金','a4aeae',.25,.76),'seam':('灰色拼缝','88817a'),
        'cream':('内衬卡纸','fcf4e2'), 'rose':('吉他玫红','b82765'),
        'purple':('葡萄紫','78396c'), 'teal':('青蓝','368da1'),
        'gold':('杏黄','ed9e44'), 'pale':('黄绿','8baa4c'),
        'red':('绒幕红','922335'), 'ink':('青黑','282c3d'),
        'grey':('炭笔灰','7f7b81'), 'light':('石膏灰','d9d5cf'),
        'blue':('展板淡蓝','b6d6df'),'pink':('证书粉','e2b3b0')}
    m={k:material('音美廊 · '+v[0],*v[1:]) for k,v in table.items()}
    for k in ('oak','inside'):m[k]['sdz_surface']='旧木'
    m['glass']=next(ma for ma in bpy.data.materials if '@' in ma.name and '486674' in ma.name)
    m['floor']=terrazzo('音美联廊 · 浅灰磨石地坪')
    return m

def _shell(b,m):
    box=b.box;rod=b.tube
    box(10.5,1.55,-.024,21,3.10,.048,m['floor'])
    box(10.5,1.55,3.489,21,3.10,.122,m['paper'])
    for j in range(1,35):
        box(j*.6,1.574,.00055,.003,2.826,.0011,m['seam'])
    for j in range(1,5):
        box(10.5,.173+j*.576,.0006,20.995,.003,.0012,m['seam'])
    start=0.
    for x in DOORS+(21.,):
        if x>start:
            box((x+start)/2,.079,1.713,x-start,.158,3.426,m['paper'])
            box((x+start)/2,.166,.056,x-start,.022,.112,m['base'])
        if x==21:break
        c=x+.472
        box(c,.079,3.043,.944,.158,.77,m['paper'])
        for xx in (x+.031,x+.913):box(xx,.102,1.33,.062,.127,2.66,m['green'])
        for z in (2.622,2.252,1.025,.049):
            box(c,.103,z,.861,.094,.071,m['green'])
        box(c,.108,.535,.839,.042,.931,m['rib'])
        for j in range(1,9):box(x+.056+j*.092,.131,.534,.003,.004,.91,m['green'])
        for z,h in ((1.638,1.19),(2.437,.321)):box(c,.102,z,.867,.006,h,m['glass'])
        for xx in (x+.087,x+.857):box(xx,.120,1.135,.051,.047,2.18,m['green'])
        rod((x+.139,.13,1.015),(x+.139,.224,1.015),.018,m['shiny'],10)
        rod((x+.139,.202,1.015),(x+.139,.253,1.015),.038,m['shiny'],12)
        box(c,.126,.012,.944,.25,.024,m['base'])
        start=x+.944
    # P377: thin suspended raceway, external drain, open side and beam rhythm.
    box(10.5,.411,3.065,21,.126,.105,m['steel'])
    for j in range(15):
        x=.22+j*1.45
        for y in (.353,.469):rod((x,y,3.10),(x,y,3.43),.006,m['steel'],6)
    for x in (.125,5.25,10.5,15.75,20.875):
        box(x,1.480,3.316,.204,2.96,.216,m['post'])
    for x in (7.785,15.983):
        rod((x,.243,.024),(x,.243,3.43),.049,m['pipe'],12)
        for h in (.34,2.75):rod((x,.244,h),(x,.244,h+.053),.057,m['pipe'],12)
        box(x,.265,.256,.213,.194,.512,m['pipe'])
    for h in (.138,.978):box(10.5,3.019,h,20.89,.048,.046,m['steel'])
    for j in range(154):box(.145+j*.1352,3.019,.555,.014,.017,.818,m['steel'])
    for j in range(6):
        x=16.36+j*.574
        box(x,.427,.761,.566,.462,.032,m['oak'])
        box(x,.41,.564,.513,.399,.022,m['inside'])
        box(x,.229,.431,.51,.023,.64,m['inside'])
        for sign in (-1,1):
            xx=x+sign*.259
            box(xx,.426,.395,.024,.411,.705,m['oak'])
            box(xx,.424,.032,.029,.418,.064,m['steel'])
        if j in (1,4):
            for side in (-1,1):
                xx=x+side*.201
                for y in (.518,.819):
                    box(xx,y,.213,.024,.024,.409,m['shiny'])
            box(x,.679,.437,.422,.378,.026,m['ash'])
            box(x,.848,.623,.397,.022,.186,m['ash'])
            for side in (-1,1):box(x+side*.185,.866,.55,.02,.019,.331,m['shiny'])

def _display(b,m,col,root):
    from details_v2 import inscription
    from sign_shapes import OUTLINES
    def label(word,x,z,width,height,k):
        if not all(c in OUTLINES for c in word):return
        # Flat printed lettering shares the wall normal. Avoid side triangles for every stroke.
        ob=inscription(col,word,(150+x,213.161,z),width,height,m[k],depth=0.)
        ob.parent=root;ob['展墙依据']='V007 / P040 / P377 / P157 / P380'
    def rect(x,z,w,h,k,y=.182):
        b.box(x,y,z,w,.009,h,m[k])
    def shape(pts,k,y=.193):
        # Local x/z polygons face toward positive site y.
        area=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(pts,pts[1:]+pts[:1]))
        ring=list(reversed(pts)) if area>0 else pts
        b.add([(x,y,z) for x,z in ring],[tuple(range(len(ring)))],m[k])
    def disk(x,z,a,d,k,y=.193,n=12):
        shape([(x+a*cos(j*2*pi/n),z+d*sin(j*2*pi/n)) for j in range(n)],k,y)
    def line(x,z,u,v,w,k,y=.194):
        den=hypot(u-x,v-z);dx=(v-z)*w/(2*den);dz=(x-u)*w/(2*den)
        shape([(x+dx,z+dz),(u+dx,v+dz),(u-dx,v-dz),(x-dx,z-dz)],k,y)
    def hexagon(x,z,r,k,y):
        shape([(x+r*sin(j*pi/3),z+r*cos(j*pi/3)) for j in range(6)],k,y)
    def gallery(x,z,r,j,music):
        hexagon(x,z,r,'ash',.178)
        hexagon(x,z,r-.013,('red','ink','purple','red')[j%4] if music else ('cream','blue','light','pink')[j%4],.183)
        if music:
            line(x-r*.55,z-r*.23,x+r*.55,z-r*.23,.027,'gold')
            for a in (-.37,0,.37):
                disk(x+a*r,z+r*.089,r*.09,r*.107,'cream',.196,7)
                shape([(x+(a-.078)*r,z-r*.024),(x+(a+.078)*r,z-r*.024),
                       (x+(a+.138)*r,z-r*.18),(x+(a-.138)*r,z-r*.18)],'paper',.197)
        elif j%2==0:
            disk(x,z+.12*r,.272*r,.335*r,'grey')
            disk(x+.049*r,z+.127*r,.198*r,.276*r,'cream',.196)
            shape([(x-.55*r,z-.375*r),(x,z-.116*r),(x+.55*r,z-.375*r),(x,z-.76*r)],'teal',.196)
        else:
            for i in range(4):line(x-r*.43,z+r*(.27-i*.183),x+r*(.41-.055*i),z+r*(.27-i*.183),.009,'grey')
    # East bay. The guitar and twin lines are on the right of the performance mosaic.
    for j in range(6):
        xx=16.283+j*.367
        gallery(xx,1.797+.212*(j%2),.232,j,True)
        if j not in (1,4):gallery(xx,1.375+.212*(j%2),.232,j+1,True)
    gallery(19.12,2.094,.245,4,True)
    disk(18.426,1.556,.156,.171,'rose')
    disk(18.507,1.717,.123,.126,'rose')
    line(18.492,1.69,18.795,2.21,.052,'rose')
    disk(18.799,2.23,.055,.077,'rose')
    disk(18.47,1.651,.046,.046,'paper',.198)
    for i in (-1,1):line(18.388+i*.008,1.495,18.722+i*.008,2.074,.004,'cream',.20)
    label('跳跃的',18.985,1.633,.561,.172,'pale')
    label('音符',19.526,1.643,.454,.219,'gold')
    label('艺术的',18.99,1.324,.574,.179,'pale')
    label('精灵',19.535,1.331,.447,.222,'gold')
    label('音乐活动',16.841,1.091,.583,.128,'purple')
    # Centre group, award certificates and alumni display.
    label('音你而精彩',10.789,2.128,1.439,.223,'purple')
    label('校友风采',10.955,.991,.646,.13,'rose')
    for k in range(10):
        x=10.111+.333*(k%5);z=1.717-.41*(k//5)
        rect(x,z,.294,.369,'ash',.166);rect(x,z,.265,.335,'cream')
        disk(x,z+.048,.06,.079,('grey','ink','purple')[k%3])
        shape([(x-.103,z-.117),(x-.072,z-.05),(x+.067,z-.05),(x+.106,z-.117)],('teal','rose','grey')[k%3])
    for j in range(12):
        x=12.144+.436*(j%4);z=1.994-.325*(j//4)
        rect(x,z,.391,.282,'ash',.166);rect(x,z,.372,.262,('pink','cream','blue')[j%3])
        line(x-.075,z+.073,x+.075,z+.073,.015,'red')
        for i in range(3):line(x-.116,z+.02-i*.029,x+.106,z+.02-i*.029,.006,'grey')
        disk(x+.127,z-.067,.026,.026,'red')
    label('硕果累累',13.165,1.04,.85,.157,'teal')
    beats=[(11.915,1.054),(12.04,1.054),(12.096,1.16),(12.163,.94),(12.231,1.10),(12.319,1.054),(12.56,1.054)]
    for p,q in zip(beats,beats[1:]):line(*p,*q,.014,'rose')
    # West wall: a paintbrush, coloured flowing stroke and hexagonal frames.
    label('彩色梦想',6.174,2.26,.965,.213,'teal')
    label('艺术人生',7.221,2.26,1.007,.208,'purple')
    label('美术教育',5.205,1.18,.629,.115,'ink')
    label('成果',5.113,1.018,.332,.114,'ink')
    for j in range(4):
        gallery(4.302+j*.377,1.668+.20*(j%2),.241,j,False)
        if j in (0,1):gallery(4.302+j*.377,1.25+.20*(j%2),.241,j+1,False)
    for j in range(7):gallery(5.693+j*.293,1.309+.115*(j%2),.18,j,False)
    line(5.736,1.667,5.987,2.05,.094,'purple')
    line(5.757,1.694,5.983,2.041,.058,'gold',.201)
    for j in range(19):
        def wave(k):return (5.698+k*.104,1.763-.127*sin(k*.553)-.036*cos(k*.293))
        line(*wave(j),*wave(j+1),.048+.017*sin(j*.93),('teal','gold','rose','purple')[j//5])
    for x,z,r in ((5.486,2.19,.075),(5.615,2.08,.047),(7.546,1.988,.042)):
        disk(x,z,r,r,'gold');disk(x,z,r-.012,r-.012,'paper',.198)
    # P157 / P008 / P380: framed sketches and landscapes in two staggered rows.
    label('学生作品展示',2.354,2.227,1.206,.149,'rose')
    label('艺术源于生活',.782,2.19,1.244,.167,'purple')
    label('美在这里诞生',.78,1.96,1.22,.161,'gold')
    for j in range(12):
        x=.269+.472*(j%6);z=1.555-.497*(j//6)+.073*(j%2)
        rect(x,z,.414,.418,'ash',.166);rect(x,z,.384,.392,'cream')
        if j%3:
            rect(x,z,.306,.298,'light',.191)
            disk(x,z+.033,.075,.094,'grey',.198)
            disk(x+.021,z+.018,.058,.077,'paper',.2)
            for k in range(4):line(x-.122,z-.124+k*.013,x-.018,z-.058+k*.011,.009,'grey',.203)
        else:
            rect(x,z,.303,.258,'blue',.19)
            shape([(x-.146,z-.10),(x-.146,z-.025),(x-.023,z+.068),(x+.146,z-.028),(x+.146,z-.10)],'teal',.199)
            disk(x+.089,z+.06,.033,.033,'gold',.201)

def build(s,origin=None,angle=None):
    """Parent every display, light and sign to one rigid movable gallery."""
    if s.get('sdz_art_v3'):return json.loads(s['sdz_art_v3'])
    import bpy
    from streetlife import Parts
    from classrooms import object_for
    origin=ORIGIN if origin is None else tuple(origin)
    angle=ANGLE if angle is None else angle
    collection=bpy.data.collections.new('音美联廊 · 音乐与美术成果墙')
    s.collection.children.link(collection)
    root=bpy.data.objects.new('音美联廊 · 整体定位点',None)
    collection.objects.link(root)
    root.location=(origin[0]-150,213-origin[1],origin[2])
    root.rotation_euler.z=-radians(angle)
    root['实拍依据']='V007 00–31 s · P377 P040 P328 P157 P008 P380'
    root['位置说明']='联廊参照外窗与车位布置，位于原国际部北翼内侧一层。'
    root['尺寸说明']='21 × 3.10 × 3.55 m。门位、间距、走向推定。画框为示意图案。'
    m=_palette()
    a=Parts();_shell(a,m)
    b=Parts();_display(b,m,collection,root)
    for label,batch in [('浅磨石地、绿门、线槽与六张木桌',a),('六边形展框、演出与作品图案',b)]:
        ob=object_for(collection,batch.mesh(label),'音美廊 · '+label)
        ob.parent=root
    # High-CRI reflected window fill, behind the edge of the beam.
    lum=bpy.data.lights.new('音美廊 · 天窗反射补光','AREA')
    lum.shape='RECTANGLE';lum.size=4.6;lum.size_y=1.37;lum.energy=48
    lum.color=(1.0,.948,.88)
    for x in (2.625,7.875,13.125,18.375):
        light=bpy.data.objects.new('音美廊 · 漫反射补光',lum)
        collection.objects.link(light);light.parent=root;light.location=(x,-1.84,3.294)
        light.rotation_euler.x=radians(28)
    stats=dict(origin=origin,angle=angle,doors=len(DOORS),music_desks=6,
               signs=sum(1 for ob in collection.objects if 'inscription' in ob),
               frames=10+12+12+11+13,vertices=sum(len(ob.data.vertices) for ob in collection.objects if ob.type=='MESH'))
    s['sdz_art_v3']=json.dumps(stats)
    return stats
