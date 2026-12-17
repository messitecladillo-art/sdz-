"""图书馆南面。P257 的正立面比例、题句与铺地，P207 的框格、开启扇与雨棚。

依据跨街廊旧照 #16 与 P030、P045、P278、P396 的临路长窗作相对定位，
暂与原临操场钟楼共用主体。东面表盘、主体层高与内部沿用旧模型，尺寸为估算。
"""
import json


X, Y = 124.45, 170.2
VIEWS = {
    'library': ('图书馆 · 馆前广场', (121.4,199.8,1.72), (124.35,172.5,7.50), 26),
    'library_entry': ('图书馆 · 两开间门厅', (127.15,186.7,1.76), (124.45,173.48,5.19), 27),
}
# Tangential centre, clear width, sill and head. The last pair of double doors
# opens into a shallow lobby, with another pair on the original building line.
BAYS = [(s*2.50,4.46,.63,3.63) for s in (-1,1)] + [
        (s*2.50,4.46,4.42,7.32) for s in (-1,1)] + [
        (s*13.98,1.02,z,z+2.46) for z in (1.,4.92) for s in (-1,1)] + [
        (s*u,w,z,z+2.19) for z in (9.03,13.08) for s in (-1,1)
        for u,w in ((8.94,6.13),(1.72,2.94))]


def prepare(s):
    """Replace only south-facing source primitives, before the real wall cutter."""
    if s.get('sdz_library_v3_front'):return
    import bpy
    from classrooms import Batch, cuboids
    from campus_v2 import _src_parts
    ob=next(o for o in s.objects if o.type=='MESH' and o.name.startswith('01 教学区') and '临操场钟楼' in o.name)
    me=ob.data
    keep=next(m for m in me.materials if '@' in m.name)
    old=set()
    for ids,lo,hi in _src_parts(me):
        # Window sills, attached cover, supporting shafts and applied pilasters.
        # Never touch the slabs, the transverse walls or the clock to the east.
        if lo[1]>Y-.31 and hi[1]>Y-.05 and lo[2]<16.15 and hi[1]-lo[1]<2.36:
            old.update(ids)
    if len(old)<120:raise ValueError('图书馆南墙的旧排窗未找到')
    b=Batch()
    remap={}
    for v in me.vertices:
        if v.index not in old:
            remap[v.index]=len(b.v);b.v.append(tuple(v.co))
    for p in me.polygons:
        if p.vertices[0] in old:continue
        material=me.materials[p.material_index]
        b.f.append(tuple(remap[i] for i in p.vertices))
        b.ids.append(b.slots.setdefault(material,len(b.slots)))
    for u,w,bottom,top in BAYS:
        b.box(X+u-150,213-Y-.042,bottom,w,.105,top-bottom,keep)
    ob.data=b.mesh('沿操场钟楼 · 图书馆南侧门窗')
    if me.users==0:bpy.data.meshes.remove(me)
    if not any(abs(hi[2]-16.2)<.001 and abs(hi[0]-lo[0]-29.2)<.01 for _,lo,hi,m in cuboids(ob)):
        raise RuntimeError('图书馆主体尺寸校验未通过')
    ob['定位依据']='P257、P207 与跨路廊旧照对位推定，保留东立面钟面'
    s['sdz_library_v3_front']=len(BAYS)


def build(s):
    if s.get('sdz_library_v3_metrics'):return
    import bpy
    from streetlife import Parts,mat
    from details_v2 import inscription
    if not s.get('sdz_library_v3_front'):raise ValueError('请先更新图书馆南侧窗洞')
    col=bpy.data.collections.new('图书馆 · 南立面与馆前广场（位置推定）')
    s.collection.children.link(col)
    def material(name,rgb,metal=0,rough=.46,surface=None):
        m=mat('图书馆 · '+name,rgb,metal,rough)
        if surface:m['sdz_surface']=surface
        if surface=='水洗面砖':m['sdz_square_tile']=.06
        return m
    wall=material('米白釉面方砖',(.777,.760,.719),surface='水洗面砖')
    blue=material('雾蓝釉面方砖',(.433,.494,.554),surface='水洗面砖')
    frame=material('墨绿喷涂窗框',(.026,.107,.102),.56,.36)
    silver=material('拉丝铝',(.392,.416,.409),.69,.31)
    metal=material('题句及英文',(.027,.024,.026),.36,.47)
    gold=material('香槟金钛字',(.765,.434,.135),.72,.32)
    glass=material('中空玻璃 @',(.258,.372,.385),0,.08)
    jade=material('绿色山墙玻璃',(.056,.214,.154),.22,.21)
    stone=material('台阶灰花岗石',(.481,.452,.418),surface='天然石材')
    red=material('砖红分格带',(.367,.151,.104),surface='青石铺装')
    paving=material('浅灰铺板',(.523,.501,.458),surface='青石铺装')
    mortar=material('石缝',(.204,.207,.196))
    soil=material('种植池',(.068,.084,.038),surface='林地')
    oak=material('阅览室椅背',(.499,.295,.131))
    white=material('灯罩',(.805,.782,.690))
    b=Parts()
    def emit(title,bevel=False):
        ob=bpy.data.objects.new('图书馆 · '+title,b.mesh(title));col.objects.link(ob)
        ob.location=(X-150,213-Y,0);ob['sdz_bevel']=bevel;ob['arch_no_bevel']=not bevel
        ob['实景依据']='P257 / P207';return ob
    def box(l,r,a,d,z,t,m):
        if r-l>.0001 and d-a>.0001 and t-z>.0001:
            b.box((l+r)/2,(a+d)/2,(z+t)/2,r-l,d-a,t-z,m)
    def tag(text,x,y,z,w,h,m):
        return inscription(col,text,(X+x,Y+y,z),w,h,m,depth=.035 if h>.31 else .024)
    def english():
        # P207 has broad, individually mounted capitals. Give I a narrow cell
        # and keep adjacent O contours apart even with a proportional source font.
        title='SCHOOL LIBRARY'
        widths=[.342,.354,.361,.381,.381,.304,.129,.304,.119,.346,.357,.394,.357,.381]
        gap=.042;start=-(sum(widths)+gap*(len(title)-1))/2
        vertices=[];faces=[]
        for letter,w in zip(title,widths):
            if letter!=' ':
                piece=tag(letter,start+w/2,3.929,8.754,w,.324,metal)
                offset=len(vertices);mesh=piece.data
                vertices.extend(tuple(piece.matrix_world @ v.co) for v in mesh.vertices)
                faces.extend(tuple(offset+i for i in p.vertices) for p in mesh.polygons)
                bpy.data.objects.remove(piece,do_unlink=True)
                if mesh.users==0:bpy.data.meshes.remove(mesh)
            start+=w+gap
        me=bpy.data.meshes.new(title);me.from_pydata(vertices,[],faces);me.materials.append(metal);me.update()
        ob=bpy.data.objects.new('实景题字 · '+title,me);col.objects.link(ob)
        ob['inscription']=title;ob['arch_no_bevel']=True
    def screen(l,r,a,d,z,t,holes,bands):
        # Subtract true openings in courses, working from the outside in.
        cuts=sorted({z,t}|{v for _,_,lo,hi in holes for v in (lo,hi) if z<v<t}|
            {u for u,v,m in bands if z<u<t}|{v for u,v,m in bands if z<v<t})
        for za,zb in zip(cuts,cuts[1:]):
            mid=(za+zb)/2;left=l
            surf=next((m for u,v,m in bands if u<mid<v),wall)
            for u,w,lo,hi in sorted(holes):
                if not lo<mid<hi or u+w/2<=l or u-w/2>=r:continue
                box(left,min(u-w/2,r),a,d,za,zb,surf);left=max(left,u+w/2)
            box(left,r,a,d,za,zb,surf)
    def framegrid(x,w,lo,hi,y,div,rows,fill=True):
        for j in range(div+1):
            b.box(x+w*(j/div-.5),y,(hi+lo)/2,.057,.092,hi-lo+.043,frame)
        for z in rows:
            b.box(x,y,z,w,.096,.055,frame)
        if fill:box(x-w/2,x+w/2,y-.032,y-.021,lo,hi,glass)
    # Original upper south windows look out through the stepped-back parapets.
    for u,w,lo,hi in BAYS:
        if lo<8.5:continue
        framegrid(u,w,lo,hi,.088,8 if w>4 else 4,(lo,hi-.68,hi),False)
    # Upper storeys, central information centre and faceted green clerestory.
    for side in (-1,1):
        u=side*9.14
        screen(u-5.03,u+5.03,.132,.275,8.17,16.95,BAYS[8:],
               [(11.74,11.92,blue),(16.2,16.40,blue)])
        for x in (u-5.0,u+5.0):b.box(x,.033,12.55,.074,.25,8.78,wall)
        b.box(side*14.374,.083,12.29,.469,.17,8.14,wall)
        for z in (16.99,17.31):b.tube((u-4.99,.18,z),(u+4.99,.18,z),.022,silver)
        for k in range(18):b.box(u-4.98+k*9.96/17,.18,17.125,.026,.032,.36,silver)
    screen(-4.11,4.11,.135,.211,8.17,16.36,BAYS[8:],[(15.77,15.98,blue)])
    gable=[(-2.74,15.96),(2.74,15.96),(2.74,16.41),(0,17.29),(-2.74,16.41)]
    b.add([(x,y,z) for y in (.275,.345) for x,z in gable],
          [tuple(range(5)),tuple(reversed(range(5,10)))]+[(i,5+i,5+(i+1)%5,(i+1)%5) for i in range(5)],jade)
    for i in range(-4,5):
        x=i*.685;b.tube((x,.357,15.94),(x,.357,17.295-abs(x)*.321),.026,frame)
    for i in range(5):
        a,c=gable[i];d,e=gable[(i+1)%5];b.tube((a,.357,c),(d,.357,e),.029,frame)
    tag('信息中心',0,.244,12.53,3.70,.44,gold)
    # P257: two low wings; both ends of the entrance project in half cylinders.
    bands=[(0,4.26,blue),(8.26,8.46,blue),(10.06,10.25,blue)]
    for side in (-1,1):
        x=side*9.91
        screen(x-4.69,x+4.69,3.285,3.51,.025,10.25,BAYS[:8],bands)
        for z,t,m in ((.05,1.,blue),(3.46,4.26,blue),(4.26,4.92,wall),
                      (7.38,8.26,wall),(8.26,8.46,blue),(8.46,10.06,wall),(10.06,10.25,blue)):
            b.box(side*14.52,1.77,(z+t)/2,.16,3.42,t-z,m)
        for z in (1.,4.92):
            x=side*14.513
            b.box(x,1.77,z+1.23,.012,3.375,2.46,glass)
            for v in (.115,.95,1.78,2.61,3.44):b.box(x,v,z+1.23,.091,.055,2.46,frame)
            for h in (z,z+1.67,z+2.46):b.box(x,1.77,h,.091,3.39,.062,frame)
        # Curved jambs are closed circular shells, each course coloured separately.
        x=side*5.79
        for lo,hi,m in ((.02,4.26,blue),(4.26,9.31,wall),(9.31,9.52,blue),
                         (9.52,11.18,wall),(11.18,11.33,blue)):
            b.tube((x,4.16,lo),(x,4.16,hi),1.057,m,56)
            b.box(x,3.275,(lo+hi)/2,2.114,1.77,hi-lo,m)
    screen(-4.735,4.735,3.68,3.90,.026,10.25,BAYS[:4],bands)
    for z in (.52,4.08,7.78):
        box(-14.39,14.39,.006,3.36,z-.155,z,stone)
        box(-5.65,5.65,3.36,3.825,z-.155,z,stone)
    # Low rear wall below the upper windows hides the edge of the original roof slab.
    box(-14.45,14.45,.017,3.36,9.85,10.,stone)
    box(-5.77,5.77,3.36,3.83,9.85,10.,stone)
    # Return the sill to the main volume, and close the entrance ceiling.
    box(-4.75,4.75,0.,4.51,.492,.626,stone)
    for i in range(4):
        box(-4.93-i*.054,4.93+i*.054,4.49+i*.31,4.8+i*.31,.073,.625-.121*i,stone)
        b.box(0,4.744+i*.31,.626-.121*i,9.78+i*.108,.014,.003,mortar)
    emit('双圆弧门墩、真实窗洞与四级石阶',True)
    b=Parts()
    for u,w,lo,hi in BAYS[:8]:
        if abs(u)>9.:
            framegrid(u,w,lo,hi,3.45,2,(lo,hi-.79,hi));continue
        y=3.85
        rows=(lo,lo+.97,hi-.97,hi) if lo>4 else (lo,2.89,hi)
        framegrid(u,w,lo,hi,y,5,rows,False)
        for i in range(5):
            cx=u+(i-2)*w/5
            for bot,top in zip(rows,rows[1:]):
                vent=lo>4 and i==2 and bot==rows[1]
                if vent:
                    for dx in (-.387,.387):b.box(cx+dx,y+.054,(bot+top)/2,.035,.054,top-bot-.047,frame)
                    for z in (bot+.047,top-.047):b.box(cx,y+.054,z,.787,.054,.035,frame)
                b.box(cx,y+(.035 if vent else -.025),(top+bot)/2,w/5-.042,.009,top-bot-.041,glass)
        if lo<1.0:
            mid=u+(.446 if u<0 else -.446)
            for a in (-1,1):
                b.box(mid+a*.055,3.93,1.737,.038,.05,2.16,frame)
                x=mid+a*.124
                b.tube((x,4.017,1.45),(x,4.017,2.03),.018,silver)
                for z in (1.45,2.03):b.tube((x,3.91,z),(x,4.017,z),.016,silver)
            b.box(u,3.892,.718,w,.035,.126,frame)
        else:
            # P207: reading tables and wooden chair backs are visible in the glass.
            b.box(u,2.78,4.83,3.79,.74,.061,oak)
            for i in range(4):
                x=u+(i-1.5)*.93
                b.box(x,3.395,4.536,.391,.36,.038,oak)
                b.box(x,3.54,4.815,.39,.055,.113,oak)
                for k in (-.148,.148):
                    b.box(x+k,3.54,4.445,.033,.03,.72,silver)
                    b.box(x+k,3.246,4.308,.033,.03,.455,silver)
            for k in (-1.7,1.7):
                for v in (2.49,3.055):b.box(u+k,v,4.441,.047,.047,.72,silver)
    # Segmented translucent rain cover suspended over the two five-light bays.
    for j in range(9):
        x=-4.78+j*1.195
        b.box(x,4.773,4.146,.058,1.762,.122,silver)
        if j<8:b.box(x+.5975,4.78,4.222,1.181,1.725,.021,glass)
    for y in (3.94,4.78,5.63):b.box(0,y,4.17,9.64,.055,.104,silver)
    for x in (-2.39,2.39):b.tube((x,4.77,4.005),(x,4.77,4.108),.088,white,20)
    tag('图 书 馆',0,3.934,9.44,3.59,.758,gold)['inscription']='图书馆'
    english()
    for side,first,second,author in ((-1,'书籍是横渡','时间大海的航船','培根'),(1,'立身以立学为先','立学以读书为本','欧阳修')):
        x=side*9.866
        tag(first,x-.18,3.546,7.02,len(first)*.654,.515,metal)
        tag(second,x+.17,3.546,6.248,len(second)*.654,.515,metal)
        tag(author,x+1.938,3.544,5.725,len(author)*.315,.231,metal)
        b.box(x+1.66-len(author)*.1575,3.544,5.725,.488,.037,.037,metal)
    emit('双扇玻璃门、框格、阅览桌与分格雨棚')
    b=Parts()
    # Tie the red joints into the existing north court; keep the through-road east clear.
    box(-14.65,14.72,3.46,20.31,.045,.137,mortar)
    for i in range(50):
        l=-14.65+i*.59;r=min(14.72,l+.587)
        for j in range(29):
            a=3.46+j*.59;d=min(20.31,a+.587)
            if a<5.54 and (abs(l+.294)>4.77):continue
            box(l,r,a,d,.137,.155,paving)
    for j in range(7):
        x=-12.57+4.13*j
        b.box(x,12.94,.157,.189,14.74,.005,red)
    for j in range(4):b.box(.035,5.824+4.13*j,.161,29.37,.187,.005,red)
    for side in (-1,1):
        x=side*10.71
        b.box(x,4.49,.153,7.87,2.02,.216,stone)
        b.box(x,4.49,.275,7.62,1.821,.045,soil)
    emit('灰石红线方格广场与对称花池')
    # Link the already generated vegetation. No new external assets or image planes.
    import botany
    proto=bpy.data.collections.get(botany.PREFIX+'cam0 · 香樟')
    if proto:
        for side in (-1,1):
            for k in range(3):
                obj=bpy.data.objects.new('图书馆 · 窗下修剪小乔木',None)
                obj.instance_type='COLLECTION';obj.instance_collection=proto
                obj.location=(X+side*(8.074+k*2.492)-150,213-Y-4.47,.288)
                obj.rotation_euler.z=(k+.5*side)*1.623
                obj.scale=(.326,.243,.293+.019*(k%2));col.objects.link(obj)
    s['sdz_library_v3_metrics']=json.dumps({'依据':['P257','P207'],'位置':'钟楼南侧，推定',
        '主体南侧窗洞':len(BAYS),'弧形门垛':2,'门厅开间':2,'每开间玻璃分格':5,'雨棚分格':8},ensure_ascii=False)
