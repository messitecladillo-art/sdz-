"""Movable auditorium fit-out for the former arts building.

The function of the room is documented. Its seating layout, finishes and fittings
are an architectural interpretation. Local X runs from the screen to the rear.
"""
import math, bpy
from math import pi, sin, cos
from mathutils import Vector
from streetlife import Parts,mat
from laixiu import palette

def glowing(title,kelvin,strength):
    m=mat(title,(.72,.71,.64));nt=m.node_tree
    blk=nt.nodes.new('ShaderNodeBlackbody');blk.inputs[0].default_value=kelvin;blk.location=(-310,0)
    bs=nt.nodes.get('Principled BSDF')
    nt.links.new(blk.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=strength
    return m

def install(s,position,angle=0.):
    c=bpy.data.collections.new('14 成达楼 · 原艺术楼报告厅（推演）');s.collection.children.link(c)
    root=bpy.data.objects.new('成达楼 · 报告厅定位点',None);c.objects.link(root)
    root.location=(position[0]-150,213-position[1],position[2]);root.rotation_euler.z=-math.radians(angle)
    root['史料']='2023-03-29 南大讲座。室内尺寸、座位数、面材和灯具推定。'
    def link(ob,point=(0,0,0)):
        c.objects.link(ob);ob.parent=root;ob.location=(point[0],-point[1],point[2]);return ob
    p=palette();wood=mat('剧场 · 白蜡木',(.346,.165,.075),0,.34)
    wenge=mat('剧场 · 深胡桃',(.124,.056,.022),0,.51)
    oak=mat('剧场 · 枫木台板',(.461,.275,.147),0,.43)
    for m in (wood,wenge,oak):m['sdz_surface']='旧木'
    seat=mat('报告厅 · 枣红绒布',(.284,.021,.027),0,.83)
    seat.node_tree.nodes.get('Principled BSDF').inputs['Sheen Weight'].default_value=.4
    felt=mat('吸音毡',(.053,.047,.044),0,.89);carpet=mat('石墨地毯',(.111,.103,.085),0,.91)
    fabric=mat('侧幕 · 暗绯丝绒',(.161,.008,.014),0,.85)
    panel=mat('微孔吸声板',(.528,.423,.325),0,.58)
    light=glowing('报告厅 · 乳白灯罩',4000,5.7);strip=glowing('台口 · 暖色灯槽',3200,2.6)
    b=Parts()
    def box(x,y,z,w,d,h,m,rot=0):b.box(x,y,z+h/2,w,d,h,m,rot)
    # Shell, recessed acoustical side cheeks and staggered wool baffles.
    box(0,0,-.084,22.8,10.16,.084,carpet)
    box(0,0,5.91,22.8,10.14,.16,p['ivory'])
    for side in (-1,1):
        box(side*11.32,0,0,.13,10.16,6.03,felt)
        for x,w in [(-8.06,6.48),(0,6.41),(6.09,5.7),(10.8,1.06)]:
            box(x,side*5.025,0,w,.08,5.98,felt)
        for j in range(27):
            x=-10.83+.831*j
            if -4.92<x<-3.16 or 8.96<x<10.65:
                box(x,side*5.026,2.46,.829,.12,3.49,panel)
            else:
                box(x,side*4.961,0,.82,.119,1.21,wenge)
                box(x,side*4.96,1.23,.808,.125,4.51,panel)
                for z in [1.24,3.68,5.68]:box(x,side*4.886,z,.813,.035,.052,wood)
                for k in range(4):box(x-.316+k*.21,side*4.884,1.397,.009,.012,2.19,wenge)
        for x in (-4.12,9.81):
            for sign in (-1,1):
                box(x+sign*.40,side*5.018,.006,.792,.085,2.426,wood)
                box(x+sign*.393,side*4.97,1.273,.223,.018,.877,p['dark'])
                box(x+sign*.115,side*4.91,.85,.031,.061,.304,p['steel'])
            box(x,side*4.924,2.524,.538,.047,.139,p['dark'])
        for j in range(13):
            x=-10.6+j*1.735
            box(x,side*2.34,5.656,1.685,4.555,.19,p['ivory'])
            box(x,side*2.34,5.644,.048,4.14,.033,light)
            for y in (1.04,3.94):
                box(x+.514,side*y,5.628,.219,.638,.034,felt)
                for n in range(7):box(x+.514,side*y+(n-3)*.078,5.621,.203,.019,.013,p['steel'])
        box(0,side*4.723,5.587,22.28,.064,.086,strip)
    # Stage and ribbed wooden proscenium. No projected image or fabricated event.
    box(-8.814,0,0,4.76,9.6,.514,wenge)
    for j in range(25):box(-11.094+.19*j,0,.514,.186,9.6,.022,oak)
    box(-6.432,0,.422,.043,9.59,.034,strip)
    box(-10.941,0,.56,.208,9.49,5.24,wood)
    box(-10.763,0,1.02,.13,7.294,4.11,p['dark'])
    box(-10.686,0,1.115,.036,7.07,3.929,p['paper'])
    for side in (-1,1):
        for j in range(8):
            b.tube((-10.515+.073*cos(j*pi),side*(3.784+j*.141),.553),
                   (-10.515+.073*cos(j*pi),side*(3.784+j*.141),5.57),.112,fabric,12)
        for j in range(3):box(-5.638-.311*j,side*4.07,0,.312,1.24,.179*(j+1),oak)
        for j in range(4):
            box(-7.506,side*4.154,3.77+j*.267,.39,.469,.245,felt)
            box(-7.295,side*4.154,3.796+j*.267,.021,.414,.201,p['dark'])
    box(-7.52,-2.235,.54,.56,.812,1.03,wood)
    box(-7.52,-2.235,1.57,.709,.922,.066,wenge)
    for y in (-2.36,-2.11):
        b.tube((-7.222,y,1.631),(-7.491,y,1.934),.012,p['dark'])
        b.tube((-7.491,y,1.934),(-7.582,y,1.956),.023,felt)
    # Stepped seats, with a centre aisle and two exit aisles. One reusable seat mesh.
    chair=Parts()
    chair.box(.008,0,.46,.438,.496,.103,seat)
    chair.box(.21,0,.781,.096,.488,.622,seat)
    chair.box(.263,0,.737,.03,.456,.561,wenge)
    for side in (-1,1):
        y=side*.258
        chair.box(.029,y,.273,.087,.038,.511,p['dark'])
        chair.box(.014,y,.021,.366,.046,.042,p['dark'])
        chair.box(0,y,.652,.467,.055,.052,oak)
        chair.tube((.057,y,.344),(-.081,y,.626),.022,p['dark'])
    mesh=chair.mesh('报告厅折椅 · 共享')
    for row in range(14):
        x=-4.29+row*.976;z=.104*row
        box(x,0,-.015,.976,9.688,z+.026,carpet)
        for side in (-1,1):
            for y in (0,4.36*side):box(x-.454,y,z+.011,.043,.98,.007,p['gold'])
            for j in range(6):link(bpy.data.objects.new('成达楼 · 折椅',mesh),(x,side*(.876+j*.562),z+.014))
    box(9.972,0,-.016,2.48,9.688,1.386,carpet)
    shell=link(bpy.data.objects.new('成达楼 · 讲台、阶梯席、侧幕及吸声吊顶',b.mesh('成达楼 · 报告厅内构')))
    shell['sdz_bevel']=True
    fixture=bpy.data.lights.new('报告厅 · 讲座照明','AREA');fixture.shape='RECTANGLE'
    fixture.color=(1.,.759,.535);fixture.energy=214;fixture.size=3.47;fixture.size_y=3.16
    for i in range(5):
        for y in (-2.21,2.21):link(bpy.data.objects.new('报告厅 · 嵌灯',fixture),(-8.9+4.36*i,y,5.53))
    camdata=bpy.data.cameras.new('原艺术楼 · 观众席');camdata.lens=28;camdata.sensor_width=36
    camdata.dof.use_dof=True;camdata.dof.aperture_fstop=3.5;camdata.dof.focus_distance=17.5
    cam=link(bpy.data.objects.new('成达楼 · 报告厅后排',camdata),(9.81,.06,3.020))
    cam.rotation_euler=Vector((-18.0,.06,-.965)).to_track_quat('-Z','Y').to_euler()
    cam['grade_m']=position[2]+1.37;cam['eye_above_grade_m']=1.65
    return root

from south_east import Frame

# Units in the portico frame are metres. Viewers approach from across the
# north-south lane. Increasing local u goes to the viewer's right, v goes out.
F=Frame(137.55,107.84,-90)
HALL=(117.76,107.84,4.13)
VIEWS={
    'canteen':('成达楼 · 向西看学生食堂',(107.43,113.37,13.03),(92.39,120.27,6.03),18),
    'theatre':('成达楼 · 报告厅布置推演',(127.57,107.90,7.15),(109.57,107.84,6.185),28),
}


def prepare(s):
    from campus_v2 import _src_parts
    from laixiu import erase
    owner=next(o for o in s.objects if '内庭与北楼' in o.name and o.type=='MESH')
    # The old three catwalks were copied into this mesh after both wings.
    # Identify the three long bottom slabs, then remove their associated
    # primitives. Leave the glass and the two classroom cores for classrooms.py.
    parts=_src_parts(owner.data)
    first=[min(ids) for ids,lo,hi in parts if abs(lo[2]-3.9)<.005
           and abs(hi[1]-lo[1]-16.8)<.005 and abs(hi[0]-lo[0]-2.7)<.005]
    if len(first)!=3:raise ValueError('Expected three inherited courtyard links')
    obsolete=[k for ids,lo,hi in parts if min(ids)>=min(first) or
              (100.56<(lo[1]+hi[1])/2<115.16 and hi[2]<3.5) for k in ids]
    erase(owner,obsolete)
    s['成达楼替换旧连桥']=len(first)


def materials():
    m={}
    for key,rgb,metal,rough in [
            ('米桃面砖',(.591,.441,.358),0,.48),('檐下',(.432,.417,.393),.09,.57),
            ('石柱',(.69,.53,.37),0,.36),('踏步',(.57,.527,.49),0,.42),
            ('石线',(.31,.264,.203),0,.56),('金字',(.91,.53,.15),.72,.245),
            ('英文',(.031,.041,.062),.46,.32),('青黑花岗岩',(.058,.087,.083),.08,.296),
            ('窗框',(.013,.021,.021),.54,.31),('幕墙玻璃',(.242,.342,.307),.09,.102),
            ('门玻璃',(.654,.809,.746),.025,.068),('黄线',(.918,.531,.04),.04,.38),
            ('蓝线',(.014,.158,.465),.07,.32),('铝条',(.54,.526,.469),.77,.29),
            ('盆',(.128,.054,.026),.08,.46),('铁树',(.042,.147,.044),0,.52),
            ('叶缘',(.112,.219,.044),0,.44),('深缝',(.064,.058,.052),0,.59)]:
        m[key]=mat('成达正门 · '+key,rgb,metal,rough)
    for k in ('石柱','青黑花岗岩','踏步'):m[k]['sdz_surface']='天然石材'
    m['米桃面砖']['sdz_surface']='水洗面砖';m['米桃面砖']['sdz_vertical_tile']=True
    for key,t in [('幕墙玻璃',.83),('门玻璃',.97)]:
        bs=m[key].node_tree.nodes.get('Principled BSDF')
        bs.inputs['Transmission Weight'].default_value=t
        bs.inputs['IOR'].default_value=1.486
        bs.inputs['Coat Weight'].default_value=.217
    m['百叶格灯']=glowing('成达正门 · 格栅乳白灯',4100,.69)
    return m


def portico(b,m):
    box=b.box
    # A low four-riser flight brings the sidewalk at .068 to the foyer at .704.
    box(0,1.38,.364,15.65,2.76,.68,m['踏步'])
    for i in range(4):
        v=2.797+i*.318;top=.704-.159*i
        box(0,v,top-.087,15.66,.323,.174,m['踏步'])
        box(0,v+.157,top-.039,15.664,.008,.018,m['石线'])
        for j in range(-5,6):box(j*1.334,v,top+.0002,.006,.316,.0008,m['石线'])
    # Recessed frame, tiled fascia, and the five recessed louvre lights of C45.
    box(0,1.484,9.865,15.81,3.226,2.02,m['米桃面砖'])
    box(0,1.479,8.795,15.817,3.258,.125,m['檐下'])
    box(0,3.105,8.863,15.827,.038,.036,m['铝条'])
    box(0,.31,7.959,15.62,.686,.628,m['石柱'])
    box(0,.266,8.474,15.56,.46,.407,m['檐下'])
    for i in range(-2,3):
        u=i*2.924
        box(u,2.39,8.712,.72,.672,.045,m['窗框'])
        for j in range(4):
            for k in range(4):
                box(u+(j-1.5)*.164,2.39+(k-1.5)*.147,8.685,.144,.127,.016,m['百叶格灯'])
    for side in (-1,1):
        u=side*4.49
        # The tall stone drums have hairline joints and a layered plinth.
        for z0,z1,r in ((.704,.789,.641),(.789,.839,.606),(.839,.962,.572),(.962,1.047,.553),(1.047,8.765,.497)):
            b.tube((u,1.761,z0),(u,1.761,z1),r,m['石柱'],48)
        for j in range(1,8):
            z=1.047+j*.949
            b.tube((u,1.761,z),(u,1.761,z+.005),.499,m['石线'],48)
        box(side*7.603,.728,4.72,.418,1.81,8.1,m['石柱'])
        # Each existing end window stays open. A cladding return frames it.
        sign=side;mid=12.84 if side==1 else 13.66
        outer=17.84 if side==1 else 19.485
        v=1.701 if side==1 else 2.001
        for a,c in ((7.80,mid-1.344),(mid+1.344,outer)):
            box(sign*(a+c)/2,v,9.245,c-a,.178,18.49,m['米桃面砖'])
        for j in range(5):
            z=3.70*j
            for a,c in ((0,.903),(2.982,3.698)):
                box(side*mid,v,z+(a+c)/2,2.688,.178,c-a,m['米桃面砖'])
        for offset in (mid+1.85,outer-.213):
            box(offset*side,v+.128,7.04,.241,.233,14.08,m['米桃面砖'])
        box(side*(outer+mid+1.85)/2,v+.201,13.76,outer-mid-1.85,.266,.692,m['石线'])
        for i in range(8):
            b.tube((side*mid+(i-3.5)*.315,v+.14,.916),(side*mid+(i-3.5)*.315,v+.14,2.961),.015,m['窗框'])


def curtain(b,m):
    # Broken grid around the portal, never a sheet of glazing across the passage.
    def mull(u,z,w,h):b.box(u,.016,z,w,.121,h,m['窗框'])
    for side in (-1,1):
        for j in range(3):
            u0=2.675+j*1.574;u=side*(u0+.787)
            mull(u0*side,4.169,.078,6.992)
            for lo,hi in zip((.705,2.656,4.363,6.516),(2.656,4.363,6.516,7.681)):
                b.box(u,.014,(lo+hi)/2,1.556,.014,hi-lo-.028,m['幕墙玻璃'])
                mull(u,lo,1.573,.065)
    for j in range(4):
        u=(j-1.5)*1.3375
        for lo,hi in ((4.364,6.516),(6.516,7.675)):
            b.box(u,.014,(hi+lo)/2,1.312,.014,hi-lo-.024,m['幕墙玻璃'])
            mull(u,lo,1.34,.064)
        mull(u+.66875,6.008,.059,3.295)
    for w,h,t,y,name in [(5.356,4.392,.316,.167,'石柱'),(3.737,3.416,.179,.252,'青黑花岗岩')]:
        for side in (-1,1):b.box(side*(w-t)*.5,y,(h+.704)/2,t,.357,h-.704,m[name])
        b.box(0,y,h-t*.5,w-2*t,.357,t,m[name])
    for sign in (-1,1):
        for u,w in ((2.112,.491),(1.457,.478)):
            b.box(sign*u,.161,1.977,w,.014,2.508,m['门玻璃'])
            for z,k in ((1.715,'蓝线'),(1.789,'黄线')):b.box(sign*u,.178,z,w,.012,.038,m[k])
        for u in (1.193,2.338):mull(sign*u,1.977,.064,2.561)
        # Open each leaf out onto the landing. Brass and two-colour safety strips.
        angle=sign*1.338;cx=sign*(1.205-.58*cos(1.338));cy=.174+.58*sin(1.338)
        rot=-angle
        for z,h,k,t in ((1.952,2.412,'门玻璃',.014),(.763,.083,'金字',.052),
                        (3.165,.097,'金字',.056),(1.717,.041,'蓝线',.017),(1.793,.042,'黄线',.017)):
            b.box(cx,cy,z,1.16,t,h,m[k],rot)
        dx=-sign*.446
        for d in (-.077,.077):
            x=cx+dx*cos(rot)-d*sin(rot);y=cy+dx*sin(rot)+d*cos(rot)
            b.tube((x,y,1.491),(x,y,2.354),.022,m['铝条'],12)
            for z in (1.683,2.162):b.tube((x,y,z),(x+d*sin(rot),y-d*cos(rot),z),.019,m['铝条'])
    b.box(0,.154,3.748,4.679,.018,.654,m['门玻璃'])


def evergreen(b,m):
    for side in (-1,1):
        u=side*6.827;v=1.312
        for r,z0,z1 in ((.273,.704,.779),(.321,.779,1.098),(.366,1.098,1.163)):
            b.tube((u,v,z0),(u,v,z1),r,m['盆'],22)
        b.tube((u,v,1.109),(u,v,1.434),.112,m['石线'],14)
        for j in range(21):
            theta=j*2.39996;dx,dy=cos(theta),sin(theta)
            reach=.592+.19*sin(j*2.173)
            def tip(t):return Vector((u+reach*t*dx,v+reach*t*dy,1.375+.54*sin(2.67*t)+.309*(j%3-1)*t))
            for i in range(9):
                k=m['铁树' if (j+i)%4 else '叶缘']
                p,q=tip(i/9),tip((i+1)/9)
                b.tube(p,q,.009,k,5)
                for sign in (-1,1):
                    edge=q+Vector((-dy*sign,dx*sign,-.29))*(.151-.012*i)
                    b.add([p,q,edge],[(0,1,2)],k)


def base(b,m):
    # Close the volume beneath the two new decks. The hall remains a separate
    # assembly and has no intermediate floor passing through its seating volume.
    b.box(117.675,107.84,.394,23.19,15.63,.62,m['踏步'])
    b.box(117.677,107.84,3.941,23.204,15.625,.212,m['檐下'])
    for side in (-1,1):
        for j in range(6):
            b.box(107.29+j*4.222,107.84+side*5.689,5.709,.38,.38,10.248,m['石柱'])
    b.box(106.151,107.84,7.412,.228,15.587,6.869,m['米桃面砖'])
    for j in range(8):
        y=107.84+(j-3.5)*1.923
        b.box(106.17,y,2.231,.024,1.859,3.173,m['幕墙玻璃'])
        b.box(106.158,y+.953,2.242,.16,.083,3.218,m['窗框'])
        b.box(106.142,y,3.062,.121,1.925,.092,m['窗框'])
    b.box(106.489,107.84,10.828,1.017,15.62,.358,m['檐下'])


def build(s):
    from details_v2 import inscription
    root=install(s,HALL)
    c=root.users_collection[0];c.name='14 成达楼 · 东向门厅与报告厅研究'
    root['位置依据']='确认校内有报告厅，未拍到厅内。二三层合用、尺寸、座席均待确认。'
    s['成达楼定位说明']='楼名及双柱入口见 C44、C45，科创中心见 C46、C47，露台对望食堂和体育馆见 C51、C37。按既有路网定位，层高、朝向和报告厅层位待确认。'
    m=materials()
    for label,fn in [('双柱门廊与格栅灯',portico),('黑框幕墙与对开门',curtain),('入口两盆铁树',evergreen),('露台下部结构',base)]:
        b=Parts();fn(b,m)
        o=bpy.data.objects.new('成达楼 · '+label,b.mesh(label));c.objects.link(o)
        o['arch_no_bevel']=fn==evergreen;o['sdz_bevel']=fn in (curtain,portico)
        if fn==base:o.location=(-150,213,0)
        else:o.location=(F.x-150,213-F.y,0);o.rotation_euler.z=-F.ang
    for text,z,w,h,k in [('成    达    楼',10.192,5.699,.613,'金字'),('CHENGDA BUILDING',9.466,9.736,.317,'英文')]:
        ob=inscription(c,text,F.point(0,3.147,z),w,h,m[k],normal=(1,0,0),depth=.082)
        ob['chengda_facade']=True
    s['成达楼正门']='双柱 · 五盏格栅灯 · 四级石阶 · 外开玻璃门'
    return s['成达楼正门']


def shoot(s,camera):
    from settings import JOB
    from south_route import ground_at
    floor=ground_at(s)
    start,end=150.21,149.53
    paths=[
        ((start,109.85,floor(start,109.85)),(end,108.26,floor(end,108.26)),(138.85,107.84,5.414)),
        ((137.04,107.83,.704),(135.87,107.68,.704),(129.73,107.84,4.07)),
        ((110.85,101.72,11.20),(114.65,101.72,11.20),(114.95,113.37,14.08))]
    for idx,(spec,(a,b,target)) in enumerate(zip(JOB['chengda_shots'],paths),1):
        name=f"C{idx:02} · "+spec['name']
        ob=camera(name,a,target,spec['lens_mm'],spec['f_stop']);ob['sequence']='chengda'
        for (x,y,h),f in zip((a,b),(spec['start'],spec['end'])):
            ob.location=Vector((x-150,213-y,h+1.65));ob.keyframe_insert('location',frame=f)
        for curve in ob.animation_data.action.fcurves:
            for key in curve.keyframe_points:key.interpolation='LINEAR'
