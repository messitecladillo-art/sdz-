"""Outdoor athletics and games courts of the former Danyang High School.

All dimensions in metres, in the aligned north-up survey grid. Field outline,
court count and placement follow the aerial base. Frames from the 2018 games,
2019 ceremony and 2021 on-site photographs establish the curb, paint, rack
profile, metal fencing and high-mast light shape.
"""
from math import sin, cos, pi, hypot, sqrt
from random import Random

from campus import group, box, cyl, rod, poly, slab

CX = 205.25
NORTH = 97.15
SOUTH = 187.55
OUT = 44.75
LANE = 1.18
INNER = OUT - 8 * LANE
WHITE = '#E9E2D0'
FIELD_LINE = '#C4C9A8'
RED = '#B86457'
COURT = '#719882'
KEY = '#C57C72'
HARD = '#6F778B'


def face(points, z, color):
    poly([(x, y, z) for x, y in points], color)


def tile(x0, y0, x1, y1, z, color):
    face([(x0,y0),(x1,y0),(x1,y1),(x0,y1)], z, color)


def strip(p, q, width, z, col):
    length = hypot(q[0]-p[0],q[1]-p[1])
    if length < .0001:
        return
    ox = -(q[1]-p[1])*width/(2*length)
    oy = (q[0]-p[0])*width/(2*length)
    face([(p[0]+ox,p[1]+oy),(p[0]-ox,p[1]-oy),
          (q[0]-ox,q[1]-oy),(q[0]+ox,q[1]+oy)],z,col)


def paint(pts, width, z, col):
    for a,b in zip(pts,pts[1:]):
        strip(a,b,width,z,col)


def arc(cx,cy,rx,ry,a0,a1,n=36):
    return [(cx+rx*cos(a0+(a1-a0)*j/n),cy+ry*sin(a0+(a1-a0)*j/n)) for j in range(n+1)]


def ellipse_ring(cx,cy,rx,ry,start,end,width,z,col,n=36):
    a=arc(cx,cy,rx-width*.5,ry-width*.5,start,end,n)
    b=arc(cx,cy,rx+width*.5,ry+width*.5,start,end,n)
    for i in range(n):
        face([a[i],b[i],b[i+1],a[i+1]],z,col)


def rectangle(x0,y0,x1,y1,width,z,col):
    paint([(x0,y0),(x1,y0),(x1,y1),(x0,y1),(x0,y0)],width,z,col)


def capsule(r):
    return arc(CX,NORTH,r,r,pi,2*pi,56)+arc(CX,SOUTH,r,r,0,pi,56)


def loopband(r1,r2,z,col):
    a=capsule(r1);b=capsule(r2)
    for i in range(len(a)):
        j=(i+1)%len(a)
        face([a[i],b[i],b[j],a[j]],z,col)


def track():
    group('田径场｜跑道和两端延伸直道')
    slab([(159.8,51.4),(250.4,51.4),(250.4,233.0),(205.1,233.0),
          (177.2,225.5),(166.1,214.0),(159.8,195.9)],.013,.07,'#627B70')
    # A long red sprint lane continues past both bends on the eastern flank.
    tile(CX+INNER,68.8,CX+OUT,219.5,.092,RED)
    tile(160,63.1,173.4,98,.09,'#AB7061')
    loopband(INNER,OUT,.101,RED)
    for k in range(8):
        if k%2:
            loopband(INNER+k*LANE,INNER+(k+1)*LANE,.103,'#B16053')
        r=INNER+k*LANE
        loopband(r-.045,r+.045,.118,WHITE)
        strip((CX+r,69.1),(CX+r,97.15),.09,.119,WHITE)
        strip((CX+r,187.55),(CX+r,219.25),.09,.119,WHITE)
    loopband(OUT-.045,OUT+.045,.118,WHITE)
    for y in (69.1,97.15,219.25):
        strip((CX+INNER,y),(CX+OUT,y),.11,.122,WHITE)
    for k in range(8):
        x=CX+INNER+(k+.50)*LANE
        for y in (80.4,121.2,162,199):
            strip((x-.24,y),(x+.24,y),.087,.125,'#D6CEB8')
        a=(k+1)*LANE*2*pi/(INNER+k*LANE)
        if k:
            y=SOUTH
            p=(CX+(INNER+k*LANE)*cos(a),y+(INNER+k*LANE)*sin(a))
            q=(CX+(INNER+(k+1)*LANE)*cos(a),y+(INNER+(k+1)*LANE)*sin(a))
            strip(p,q,.106,.122,WHITE)


def lawn():
    group('田径场｜草地足球场与田赛区')
    # The 2018 opening at 08:10 and 2019 flag ceremony at 00:42 show red
    # aprons, two green sectors, small light circles, and separate sand pits.
    for cy,angle in ((NORTH,pi),(SOUTH,0)):
        face(arc(CX,cy,INNER,INNER,angle,angle+pi,56),.095,RED)
    face(arc(223.4,83.5,1.19,1.19,0,2*pi,36)[:-1],.112,'#6F7267')
    ellipse_ring(223.4,83.5,1.19,1.19,0,2*pi,.055,.12,'#58564D')
    shape=[(172.3,89.1),(238.2,89.1),(240.05,97.3),(240.05,187.5),
           (238.6,198.0),(172.0,198.0),(170.4,187.7),(170.4,97.4)]
    slab(shape,.091,.035,'#91A074')
    rr=Random(47)
    for i in range(12):
        if i%2:
            tile(172.4,89.3+i*9.0,237.9,89.3+(i+1)*9.0,.13,'#96A477')
    for i in range(200):
        x=rr.uniform(173.3,237.4);y=rr.uniform(91.6,195.4)
        r=rr.uniform(.28,1.72);h=rr.uniform(.19,.71)
        face([(x-r,y),(x-r*.3,y-h),(x+r*.6,y-h*.65),(x+r,y),(x+r*.3,y+h),
              (x-r*.65,y+h*.77)],.134,rr.choice(('#8D9B70','#99A679','#9CA87D','#87986C')))
    pitch=(173.6,90.8,236.8,195.8);x0,y0,x1,y1=pitch;mid=(y0+y1)*.5
    rectangle(*pitch,.11,.143,FIELD_LINE)
    strip((x0,mid),(x1,mid),.10,.143,FIELD_LINE)
    ellipse_ring(CX,mid,9.15,9.15,0,2*pi,.10,.143,FIELD_LINE,64)
    for y,sgn in ((y0,1),(y1,-1)):
        for w,depth in ((40.32,16.5),(18.32,5.5)):
            xx=CX-w*.5;paint([(xx,y),(xx,y+sgn*depth),(xx+w,y+sgn*depth),(xx+w,y)],.11,.143,FIELD_LINE)
        tile(CX-.12,y+sgn*11-.12,CX+.12,y+sgn*11+.12,.148,FIELD_LINE)
        aa=.645;bb=pi-aa
        ellipse_ring(CX,y+sgn*11,9.15,9.15,aa if sgn==1 else pi+aa,bb if sgn==1 else pi+bb,.10,.143,FIELD_LINE)
    tile(CX-.12,mid-.12,CX+.12,mid+.12,.148,FIELD_LINE)
    for x0,x1 in ((175.7,181.5),(226.8,232.7)):
        tile(x0,198.5,x1,204.5,.13,'#A89677')
        tile(x0+.2,198.7,x1-.2,204.3,.134,'#CCBA91')
    tile(181.5,200.0,226.7,202.0,.115,'#A16D5D')
    for x in (183.3,224.8):
        tile(x-.14,200.0,x+.14,202.0,.141,'#E4DEC8')
    for side in (-1,1):
        edge=[(CX+side*x,y) for x,y in ((3.53,206.1),(21.22,206.1),(7.26,217.92),
              (5.69,215.25),(4.38,211.84),(3.72,208.83))]
        face(edge,.123,'#748750')
        paint(edge+[edge[0]],.085,.132,'#798850')
        for dx,yy,r in ((22.27,206.32,1.09),(24.78,207.78,.91)):
            xx=CX+side*dx
            face(arc(xx,yy,r,r,0,2*pi,36)[:-1],.121,'#C6BDAB')
            ellipse_ring(xx,yy,r,r,0,2*pi,.087,.137,'#7D6C59')
        strip((CX+side*1.23,198.46),(CX+side*1.23,222.52),.055,.141,'#D6B9A5')
    for x in (203.45,207.65):
        strip((x,64.5),(x,88.8),.09,.117,'#CAD1B9')
    # Low blue high-jump landing mat on northern D, visible in 2021 track photo.
    box(216.0,85.9,.099,6.1,3.45,.70,'#4D6388')
    box(216.0,85.9,.799,6.12,3.46,.16,'#7085A5')
    for x in (212.75,219.25):
        cyl(x,87.8,.1,.065,1.86,'#8F9791',8)
        box(x,87.9,.10,.55,.75,.12,'#767C79')


def goal(cx,y,out):
    z=.148;w=7.32;h=2.44;d=1.72;white='#E9E8DC';net='#B7B9A8'
    for side in (-1,1):
        x=cx+side*w*.5
        rod((x,y,z),(x,y,z+h),.067,white,8)
        rod((x,y,z+h),(x,y+out*.83,z+h-.14),.045,white,6)
        rod((x,y+out*.83,z+h-.14),(x,y+out*d,z+.075),.045,white,6)
        rod((x,y,z+.06),(x,y+out*d,z+.06),.038,white,6)
        for k in range(1,5):
            u=k/5;dep=d*(1-u)+.83*u
            rod((x,y,z+h*u),(x,y+out*dep,z+(h-.14)*u),.013,net,4)
    for yy,hh,rad in ((y,h,.067),(y+out*.83,h-.14,.043),(y+out*d,.06,.042)):
        rod((cx-w*.5,yy,z+hh),(cx+w*.5,yy,z+hh),rad,white,7)
    for k in range(1,20):
        x=cx-w*.5+w*k/20
        rod((x,y+out*.83,z+h-.14),(x,y+out*d,z+.07),.014,net,4)
        rod((x,y,z+h),(x,y+out*.83,z+h-.14),.012,net,4)
    for k in range(1,7):
        u=k/7;dep=d*(1-u)+.83*u
        rod((cx-w*.5,y+out*dep,z+(h-.14)*u),(cx+w*.5,y+out*dep,z+(h-.14)*u),.013,net,4)


def basketball_hoop(cx,baseline,dir):
    # Green outdoor arm with rectangular base plate and diagonal stiffeners.
    y=baseline-dir*.80;by=baseline+dir*1.18;rim=baseline+dir*1.56
    metal='#367D55';light='#579567';z=.144
    box(cx,y,z,.39,.54,.10,'#65796D')
    box(cx,y,z+.08,.20,.20,3.67,metal)
    rod((cx,y,3.68),(cx,by-.20*dir,3.34),.071,metal,7)
    for sx in (-1,1):
        rod((cx,y,3.08),(cx+sx*.64,by,3.57),.044,light,6)
        rod((cx,y,2.91),(cx+sx*.68,by,3.04),.041,metal,6)
    box(cx,by,2.91,1.79,.075,1.05,'@C2D0C8')
    for x in (cx-.88,cx+.88):
        box(x,by+.057*dir,2.91,.047,.05,1.05,metal)
    for zz in (2.91,3.90):
        box(cx,by+.057*dir,zz,1.79,.05,.055,metal)
    for x in (cx-.30,cx+.30):
        box(x,by+.07*dir,3.13,.035,.04,.46,'#E9E7D6')
    for zz in (3.13,3.57):
        box(cx,by+.07*dir,zz,.60,.04,.035,'#E9E7D6')
    ring=[]
    for k in range(17):
        a=k*pi/8;ring.append((cx+.225*cos(a),rim+.225*sin(a),3.19))
    for a,b in zip(ring,ring[1:]):
        rod(a,b,.027,'#AD603B',5)
    box(cx,by+.19*dir,3.14,.12,.28,.09,'#A65F3C')
    for k in range(0,16,2):
        a=(k+1)*pi/8
        bottom=(cx+.13*cos(a),rim+.13*sin(a),2.86)
        rod(ring[k],bottom,.011,'#D6D8CA',4)
        rod(ring[(k+2)%16],bottom,.011,'#D6D8CA',4)


def court(cx,cy,width=13.70,length=27.4):
    x0=cx-width/2;x1=cx+width/2;y0=cy-length/2;y1=cy+length/2;top=.152
    tile(x0,y0,x1,y1,.116,COURT)
    rectangle(x0,y0,x1,y1,.091,top,'#E5E5D5')
    strip((x0,cy),(x1,cy),.09,top,'#E5E5D5')
    face(arc(cx,cy,1.75,1.75,0,2*pi,30)[:-1],.131,KEY)
    ellipse_ring(cx,cy,1.75,1.75,0,2*pi,.085,top,'#E5E5D5')
    for base,sgn in ((y0,1),(y1,-1)):
        fy=base+sgn*5.70;hoop_y=base+sgn*1.56
        tile(cx-2.38,min(base,fy),cx+2.38,max(base,fy),.131,KEY)
        paint([(cx-2.38,base),(cx-2.38,fy),(cx+2.38,fy),(cx+2.38,base)],.085,top,'#E5E5D5')
        a0,a1=(0,pi) if sgn==1 else (pi,2*pi)
        ellipse_ring(cx,fy,1.79,1.79,a0,a1,.085,top,'#E5E5D5')
        rx=6.21; ry=6.08;yy=hoop_y+sgn*1.21
        ellipse_ring(cx,yy,rx,ry,a0,a1,.091,top,'#E5E5D5',38)
        for sign in (-1,1):
            xx=cx+sign*rx
            strip((xx,base),(xx,yy),.091,top,'#E5E5D5')
        basketball_hoop(cx,base,sgn)


def courts():
    group('球场｜七片篮球场与钢制球架')
    tile(204.1,233.2,287.1,267.2,.09,'#BA7F73')
    tile(252.0,200.1,287.1,233.25,.09,'#B17B70')
    for x in (213.8,229.8,245.8,261.8,277.8):
        court(x,250.9)
    for x in (261.8,277.8):
        court(x,218.9)
    group('球场｜蓝底小场及球网')
    # Only the central east-west court has straight white boundaries in the aerial image.
    slab([(205.6,267.3),(284.7,267.3),(284.4,281.3),(240.1,286.0),
          (222.7,279.9),(205.6,277.7)],.018,.078,HARD)
    tile(240.55,270.15,264.8,283.85,.105,'#B67F79')
    tile(243.2,271.8,262.2,281.4,.116,'#75948B')
    rectangle(243.2,271.8,262.2,281.4,.095,.14,WHITE)
    for x in (249.72,252.70,255.68):
        strip((x,271.8),(x,281.4),.09,.14,WHITE)
    for yy in (271.25,281.95):
        cyl(252.70,yy,.11,.070,2.47,'#627F87',8)
    for z in (1.59,1.84,2.10,2.34):
        rod((252.70,271.30,z),(252.70,281.9,z),.012,'#8A918C',4)
    rod((252.70,271.3,2.39),(252.70,281.9,2.39),.031,'#E1E2D4',6)
    for i in range(25):
        y=271.35+i*.435
        rod((252.7,y,1.59),(252.7,y,2.36),.010,'#858A85',4)


def mast(x,y,height):
    cyl(x,y,.10,.71,.25,'#AAA99D',12)
    cyl(x,y,.35,.26,1.18,'#9BA7A3',12,r2=.219)
    cyl(x,y,1.53,.215,height-1.53,'#A8B3B1',10,r2=.097)
    n=10;r=1.30;z=height
    for k in range(n):
        a=k*2*pi/n;b=(k+1)*2*pi/n
        p=(x+r*cos(a),y+r*sin(a),z);q=(x+r*cos(b),y+r*sin(b),z)
        rod(p,q,.042,'#657471',6)
        if k%2==0:
            rod((x,y,z-.54),p,.040,'#8B9894',6)
        ang=k*360/n;xx=x+r*cos(a);yy=y+r*sin(a)
        box(xx,yy,z+.03,.43,.34,.24,'#596562',ang)
        box(xx+.09*cos(a),yy+.09*sin(a),z+.21,.35,.25,.035,'#D8DBCA',ang)


def railing(points):
    """Waist-high dark sports railing seen along the athletics/basketball divide."""
    for p,q in zip(points,points[1:]):
        length=hypot(q[0]-p[0],q[1]-p[1]);count=max(1,round(length/2.25))
        for h in (.25,1.03):
            rod((p[0],p[1],h),(q[0],q[1],h),.033,'#455653',6)
        for j in range(count+1):
            t=j/count;x=p[0]+(q[0]-p[0])*t;y=p[1]+(q[1]-p[1])*t
            cyl(x,y,.11,.047,1.08,'#3E504F',6)
        for j in range(count*5):
            t=(j+.5)/(count*5);x=p[0]+(q[0]-p[0])*t;y=p[1]+(q[1]-p[1])*t
            cyl(x,y,.26,.018,.8,'#50615B',4)


def build():
    track();lawn()
    group('田径场｜南北球门和网')
    goal(CX,90.8,-1);goal(CX,195.8,1)
    courts()
    group('田径场｜环冠高杆灯与栏杆')
    mast(251.20,230.4,16.8);mast(161.2,54.2,16.8)
    railing([(252.2,201.8),(252.2,226.4)])
    railing([(206.0,232.45),(237.0,232.45)])
    railing([(240.6,232.45),(250.1,232.45)])
    group('田径场｜升旗设施')
    # The 2019 ceremony shows one tall mast at the WEST turf edge, facing the clock-front building.
    x,y=171.45,143.0
    box(x,y,.144,2.28,3.0,.19,'#B5A797')
    box(x,y,.334,1.98,2.67,.12,'#C3B9A5')
    cyl(x,y,.454,.26,.11,'#B0AF9F',10)
    cyl(x,y,.564,.136,13.8,'#B4BDB7',12,r2=.057)
    cyl(x,y,14.364,.096,.16,'#BEB59A',10,r2=.065)
    for xx in (x-.88,x+.88):
        for yy in (y-1.18,y+1.18):
            cyl(xx,yy,.454,.035,.52,'#979F97',6)
        rod((xx,y-1.18,.93),(xx,y+1.18,.93),.021,'#A6AEA8',5)
    # Slightly wind-curled flag. The large star and four satellites follow the official 30x20 layout.
    def cloth(u,v):
        return (x+.055+u*3.36,y+.22*sin(u*pi*2.4)*u,
                14.12-v*2.24-.18*u+.15*sin(pi*u*2.4)*u)
    for j in range(12):
        u=j/12;v=(j+1)/12
        poly([cloth(u,0),cloth(v,0),cloth(v,1),cloth(u,1)],'#BB4439' if j%4<2 else '#BC463C')
    from math import atan2
    for xx,yy,rad in ((5,5,3),(10,2,1),(12,4,1),(12,7,1),(10,9,1)):
        ph=-pi/2 if rad==3 else atan2(5-yy,5-xx)
        star=[]
        for j in range(10):
            a=ph+j*pi/5;r=rad if not j%2 else .382*rad
            star.append(cloth((xx+r*cos(a))/30,(yy+r*sin(a))/20))
        center=cloth(xx/30,yy/20)
        for side in (-.011,.011):
            def off(pt):
                return pt[0],pt[1]+side,pt[2]
            for j in range(10):
                poly([off(center),off(star[j]),off(star[(j+1)%10])],'#ECD076')
