"""南门。局部 +x 为东侧双塔，+y 朝新民西路，长度单位为米。

轮廓依据旧校址2021年市融媒照片08、较早的近正投影视图和同版卫星图。
题字取自实拍的建筑铭文。本文件仅读取 Python 标准库，无外部纹理依赖。
"""
import base64
from math import cos, sin, pi, radians, ceil
from random import Random
import zlib
from campus import group, box, poly, rod, ball, sign


ORIGIN = (123.0, 370.8)
ANGLE = 8.5
C, S = cos(radians(ANGLE)), sin(radians(ANGLE))
FACADE_STONE = ('#C3BBA6', '#CBC1AD', '#C7BDA8', '#CDC3AE', '#C5BCA8')
PALE_STONE = ('#D0CBB9', '#D9D4C1', '#D7D0BC', '#D3CDBA', '#DDD6C2')
DARK_STONE = ('#777366', '#777266', '#7D796C', '#827B6D')


def at(x,y,z):
    return (ORIGIN[0]+C*x-S*y, ORIGIN[1]+S*x+C*y, z)


def block(x,y,z,w,d,h,color):
    gx,gy,_ = at(x,y,z)
    box(gx,gy,z,w,d,h,color,ang=ANGLE)


def facet(points,color):
    poly([at(*p) for p in points],color)


def bar(a,b,r,color,n=8,r2=None):
    rod(at(*a),at(*b),r,color,n,r2)


def orb(x,y,z,rx,ry,rz,color,n=10):
    gx,gy,_=at(x,y,z)
    ball(gx,gy,z,rx,ry,rz,color,n)


def panel_wall(x,y,z,w,d,h,colors,cols,rows,seed=0,rear=True):
    """Cladding sits just clear of the backing. Each real open joint reveals the stone base."""
    block(x,y,z,w,d,h,'#A39E8E')
    r=Random(seed);eps=.004;gap=.011
    for row in range(rows):
        bottom=z+h*row/rows+gap;top=z+h*(row+1)/rows-gap
        for col in range(cols):
            a=x-w*.5+w*col/cols+gap;b=x-w*.5+w*(col+1)/cols-gap
            front=y+d*.5+eps
            facet([(a,front,bottom),(a,front,top),(b,front,top),(b,front,bottom)],r.choice(colors))
            if rear:
                back=y-d*.5-eps
                facet([(a,back,bottom),(b,back,bottom),(b,back,top),(a,back,top)],r.choice(colors))
        sides=max(1,round(d/1.10))
        for i in range(sides):
            ya=y-d*.5+d*i/sides+gap;yb=y-d*.5+d*(i+1)/sides-gap
            for side in (-1,1):
                xx=x+side*(w*.5+eps)
                pts=[(xx,ya,bottom),(xx,yb,bottom),(xx,yb,top),(xx,ya,top)]
                facet(pts if side==1 else pts[::-1],r.choice(colors))


def canopy():
    group('南门 · 斜面挑檐与悬挑梁')
    # The long cap has a broad, shallow bevel visible from the road. Its ends taper too.
    outer=[(-13.44,-3.79),(13.44,-3.79),(13.44,3.79),(-13.44,3.79)]
    inside=[(-12.76,-3.16),(12.76,-3.16),(12.76,3.16),(-12.76,3.16)]
    lo,ledge,hi=6.53,6.92,7.85
    base=[(x,y,lo) for x,y in outer]
    facet(base[::-1],'#A8A898')
    for i in range(4):
        j=(i+1)%4
        def pts(k):
            xa,ya=outer[i];xb,yb=outer[j];ia,ib=inside[i];ja,jb=inside[j]
            return (xa+(xb-xa)*k,ya+(yb-ya)*k,ia+(ja-ia)*k,ib+(jb-ib)*k)
        count=(23,6,23,6)[i]
        for k in range(count):
            a,b,aa,ab=pts(k/count);e,f,ee,ef=pts((k+1)/count)
            facet([(a,b,lo),(e,f,lo),(e,f,ledge),(a,b,ledge)],FACADE_STONE[(k*7+i)%5])
            facet([(a,b,ledge),(e,f,ledge),(ee,ef,hi),(aa,ab,hi)],PALE_STONE[(k*3+i)%5])
            if k:
                bar((a,b,ledge),(aa,ab,hi),.009,'#ACA999',4)
                bar((a,b,lo+.015),(a,b,ledge-.012),.006,'#A3A396',4)
    facet([(x,y,hi) for x,y in inside],'#B9BBAF')
    roof_tones=('#C3C4B7','#C2C3B7','#BDBFB3','#BEC0B5','#C6C7BB','#C0C2B6')
    roof_rng=Random(341)
    # The high roof is a field of pale slabs inside a thin upstand. Drain valleys run
    # lengthwise, and the central line is only a few centimetres higher than the edges.
    for row in range(6):
        ya=-3.10+row*1.04;yb=ya+1.04
        za=hi+.015+.032*(1-abs(ya)/3.16);zb=hi+.015+.032*(1-abs(yb)/3.16)
        for col in range(19):
            xa=-12.71+col*1.337;xb=xa+1.327
            facet([(xa,ya+.007,za),(xb,ya+.007,za),(xb,yb-.007,zb),(xa,yb-.007,zb)],
                  roof_rng.choice(roof_tones))
    # Slightly raised metal copings are visible against the sky.
    for i in range(4):
        j=(i+1)%4
        bar((*inside[i],hi+.088),(*inside[j],hi+.088),.055,'#DDDCCF',6)
    # Pale metal panelled soffit. The older night view shows these narrow seams and flush lights.
    for k in range(24):
        xx=-13.02+k*1.13
        if xx>13.3:break
        block(xx,0,lo-.015,.013,7.48,.011,'#929889')
    for yy in (-2.62,-1.33,0,1.33,2.62):
        block(0,yy,lo-.013,26.70,.013,.010,'#9A9D90')
    for x in (-9.7,-6.0,-2.1,1.7,5.5,9.3):
        for y in (-2.65,-.65,2.55):
            bar((x,y,lo-.038),(x,y,lo-.004),.087,'#77796E',12)
            bar((x,y,lo-.043),(x,y,lo-.040),.062,'!F2E8C9',12)
    # Two deep square brackets, prominently visible above the school name.
    for xx in (-10.52,-4.59):
        panel_wall(xx,1.00,5.48,.84,5.93,1.61,FACADE_STONE,1,2,int((xx+20)*4))
        block(xx,3.98,5.53,.81,.065,.065,'#ACAA98')


def school_wall():
    group('南门 · 西侧铭墙与值守窗')
    cx,cy=-8.04,.18;w,d,h=8.08,4.63,5.50
    # The road side is an unbroken cool ivory inscription tablet. The return has windows.
    panel_wall(cx,cy,0,w,d,h,PALE_STONE,6,4,17)
    block(cx,cy,-.015,w+.13,d+.13,.16,'#ABA99A')
    block(cx,cy,5.48,w+.07,d+.07,.065,'#C9C5B4')
    # B2, taken from the street on the east side: the glazing faces into the
    # opening. The nearest fixed lights end on pale solid panels; the door leaf
    # carries dark glass almost to the threshold. Keep the front inscription clear.
    face=cx+w/2
    left,right=-1.91,2.10
    bottom,head=.15,3.68
    block(face+.023,(left+right)/2,bottom,.043,right-left,head-bottom,'#363B39')
    for ya,yb,sill,tint in [(-1.85,-1.06,.94,'@43514F'),(-1.00,-.04,.24,'@303F40'),
                           (.025,.82,.96,'@4B5958'),(.88,2.04,.96,'@465451')]:
        block(face+.05,(ya+yb)/2,sill,.020,yb-ya,head-.07-sill,tint)
        if sill>.5:
            block(face+.052,(ya+yb)/2,bottom+.06,.024,yb-ya,sill-bottom-.10,'#C9C9BC')
            block(face+.068,(ya+yb)/2,sill-.06,.022,yb-ya,.041,'#868D85')
        block(face+.070,(ya+yb)/2,2.77,.027,yb-ya,.049,'#474E49')
    block(face+.075,-.15,1.05,.035,.027,.30,'#A5ABA0')
    # Roof connections remain recessed behind the wall: the dark slit is important in the photograph.
    for xx in (-10.68,-5.59):
        block(xx,-1.25,5.5,.64,1.23,1.05,'#918F80')
    school_letters(cy+d/2+.037)


# A thresholded, rectified silhouette of the actual nine calligraphic characters and small signature.
# Rows are stored packed, left to right, from top to bottom.
INSCRIPTION = 'eNrtk89r1EAUx7+TCZkcQpObQcLuguA5pQd7WLv9UyIKXle8tJfuE0U9LFrw4kHwX/AP8DCLopeqZ2+hBa+mFCSH0PjeZO2upd3+AfoImWG+n5n3awb4bwujK3RlrwBmBLUSOCLo10AKx13g7wcrNTAEPrB65k8//zPjJVUBPeCYZ6ddXAQzlUnaMXEJvID+zjMBBuKs/0YU3qYeE/oWioFvDLCzooRmaUeANQaesj9OZOoA/Q64w8D7OSDuPkI2yAlfLDRHc1Ri0iAaO3lE6rA76AD6JwmgTrbR1vBr0QcjqFeEiJcb6BYC6MMCJxXiVkqy1YN+S8gSqC3ovTkwxt0SkSsJA/E1HhLeXnlZB/zK8bDikloOLevB3AQm+wyQp60Mus0xqTArBbjdkvkK3E8wOYDvFzCNNZ85C1KzYzLALgOc/ScGpvDCAXvdNk9q3CL1qIIhPGikRfrZPvYieNcTrnKBaAe8V5XSJv4pXZogQRAhuJFivbIIWwe4vjKwq+vAZyCEfy/FRmUT/dIK0KA7ZuwNsTaAl8IPcwFyzwgwOp1fxyLIEBNHCD8psFFSwoIA3JVEUddRNnGRW6xbd+eMpANsOinqgKErbq6WgXTpZnIkEXvCAjj/GjKEMQ99LAD9F+C7D/ESYC56c8HZnxx2ibEUEYLNVYDUZiUgAeSXAh7OpfCP229UTZQE'


def school_letters(front):
    group('南门 · 江苏省丹阳高级中学实拍题字')
    width,height=264,48;pitch=.0253
    pixels=zlib.decompress(base64.b64decode(INSCRIPTION))
    prev=set();black='#35332D';edge='#665B48'
    for y in range(height):
        row=pixels[y*33:(y+1)*33]
        fill={i for i in range(width) if row[i//8] & (128>>(i%8))}
        z=3.24+(height-1-y)*pitch
        start=None
        for i in range(width+1):
            if i in fill and start is None:start=i
            elif i not in fill and start is not None:
                left=-11.31+start*pitch;right=-11.31+i*pitch
                facet([(left,front,z),(left,front,z+pitch),(right,front,z+pitch),(right,front,z)],black)
                for xx in (left,right):
                    facet([(xx,front-.035,z),(xx,front,z),(xx,front,z+pitch),(xx,front-.035,z+pitch)],edge)
                start=None
        for i in fill-prev:
            xx=-11.31+i*pitch
            facet([(xx,front,z+pitch),(xx,front-.035,z+pitch),(xx+pitch,front-.035,z+pitch),(xx+pitch,front,z+pitch)],edge)
        prev=fill


def towers():
    group('南门 · 东侧并立石塔')
    # Two rectangular high piers, separated by a sliver of sky. A rear pair and two top lintels
    # create the deep cutout seen from the west. Neither high portal is filled in with a slab.
    tx=8.20;pw=1.16;sep=1.92;front=2.18;back=-2.50;depth=1.30;high=13.36
    for i,xx in enumerate((tx-sep/2,tx+sep/2)):
        panel_wall(xx,front,0,pw,depth,high,FACADE_STONE,1,15,101+i)
        panel_wall(xx,back,0,pw,depth,high,FACADE_STONE,1,15,116+i)
        panel_wall(xx,(front+back)/2,11.79,pw,front-back-depth,high-11.79,FACADE_STONE,1,2,135+i)
        block(xx,(front+back)/2,high,pw+.006,front-back+depth,.034,'#CCC6B4')
    # A recessed side chamber is visible at the foot of the tower.
    panel_wall(tx,(front+back)/2,0,sep+pw-.12,2.13,4.44,FACADE_STONE,3,6,161)
    block(tx,.915,.68,2.31,.042,2.59,'#444940')
    for i in range(3):
        xx=tx-.74+i*.75;block(xx,.947,.74,.71,.023,2.42,'@465956')
    panel_wall(tx,(front+back)/2,4.42,sep+pw-.12,2.13,.84,FACADE_STONE,3,1,171)
    # The gilt disk spans BOTH front pilasters, with a white bezel around a blue mountain / water seal.
    group('南门 · 圆形校徽')
    ey=front+depth/2+.074;cz=10.59
    for d0,d1,r,c in [(-.09,.00,.804,'#756B58'),(-.005,.065,.806,'#B8975B'),(.06,.092,.761,'#D6AE63'),
                        (.087,.118,.644,'#EEE7CC'),(.115,.128,.603,'#E6E9DC')]:
        bar((tx,ey+d0,cz),(tx,ey+d1,cz),r,c,56)
    fy=ey+.132
    # Split the concave mountain shape into convex planar faces.
    for tri in [[(-.48,-.005),(-.33,.313),(-.13,.225)],[(-.48,-.005),(-.13,.225),(.43,-.005)],
                [(-.13,.225),(.145,.405),(.43,-.005)]]:
        facet([(tx+v,fy,cz+z) for v,z in tri],'#486785')
    rad=.48
    for lo,hi,c in [(-.126,-.072,'#5A8295'),(-.238,-.155,'#507389'),(-.346,-.261,'#527085'),(-.47,-.367,'#4B647F')]:
        steps=4
        for i in range(steps):
            z1=lo+(hi-lo)*i/steps;z2=lo+(hi-lo)*(i+1)/steps
            a=(max(0,rad*rad-z1*z1))**.5;b=(max(0,rad*rad-z2*z2))**.5
            facet([(tx-a,fy,cz+z1),(tx-b,fy,cz+z2),(tx+b,fy,cz+z2),(tx+a,fy,cz+z1)],c)


def lanterns():
    group('南门 · 四盏红灯笼与铜流苏')
    for num,xx in enumerate((-2.30,-.17,1.96,4.09)):
        yy=.14;cz=5.86
        bar((xx,yy,cz+.35),(xx,yy,6.52),.013,'#7A654E',6)
        orb(xx,yy,cz+.39,.15,.15,.036,'#B08C4E',12)
        orb(xx,yy,cz-.39,.14,.14,.043,'#C59648',12)
        # A ribbed silk body, wider than it is tall. Light on the ridges is baked
        # as pigment variation while the engine still adds its own face lighting.
        bands=[(-.36,.15),(-.32,.32),(-.23,.48),(-.10,.56),(.075,.58),
               (.20,.52),(.29,.43),(.35,.28),(.37,.14)]
        colors=('#9A2023','#A92824','#BA332C','#AD2826','#962022')
        for j in range(24):
            a=2*pi*j/24;b=2*pi*(j+1)/24
            ribs=[]
            for i in range(len(bands)-1):
                z1,r1=bands[i];z2,r2=bands[i+1]
                def v(k,r,z):return (xx+r*cos(k),yy+r*sin(k),cz+z)
                p0=v(a,r1,z1);p1=v(b,r1,z1);p2=v(b,r2,z2);p3=v(a,r2,z2)
                c=colors[(0 if i<2 else 1 if i<3 else 2 if i<6 else 3)+(j%2 if i<2 else 0)]
                facet([p0,p1,p2,p3],c)
                if j%2==0 and sin(a)>-.55:bar(p0,p3,.012,'#8B2526',4)
        bar((xx,yy,cz-.43),(xx,yy,cz-.53),.02,'#D0A853',7)
        for k in range(5):
            xo=(k-2)*.013
            bar((xx+xo,yy,cz-.51),(xx+xo+.016,yy+.016,cz-.68+(k%3)*.015),.008,'#BE883A',4)


def side_join():
    group('南门 · 接待小部与蓝底门牌')
    # Low glazed enclosure under the east overhang, behind the front piers.
    x,y=11.20,-1.77
    panel_wall(x,y,0,2.65,2.36,3.34,PALE_STONE,3,4,304)
    for col in range(3):
        xx=x-.79+col*.79
        block(xx,y+1.201,.99,.75,.045,1.63,'#59615B')
        block(xx,y+1.23,1.04,.68,.018,1.52,'@536865')
        block(xx,y+1.247,2.15,.70,.018,.032,'#778680')
    block(x,y,3.33,2.89,2.63,.18,'#B6B5A6')
    block(x,y,3.49,2.85,2.58,.055,'#D2D0BD')
    # Small, subordinate address plate attached near the right edge of the inscription wall.
    block(-4.57,2.535,2.19,.55,.035,.32,'#C6CFBF')
    block(-4.57,2.56,2.205,.51,.021,.283,'#4B7D92')
    gx,gy,gz=at(-4.57,2.58,2.346)
    sign('138',gx,gy,gz,.31,.121,'#EEF1D0',ang=ANGLE)


def retractable_gate():
    group('南门 · 收拢的不锈钢伸缩门')
    # Park the mechanism at the east jamb. The road through the middle stays open.
    start,end=4.58,6.67;depth=.55;cy=.36
    left=cy-depth/2;right=cy+depth/2;steps=15
    for k in range(steps+1):
        xx=start+(end-start)*k/steps
        for yy in (left,right):
            bar((xx,yy,.17),(xx,yy,1.31),.027,'#888F88',7)
            bar((xx-.009,yy+.013,.26),(xx-.009,yy+.013,1.24),.009,'#CCD0C3',5)
        # Individual inverted U-shaped bows with a rounded shoulder across the width.
        arc=[]
        for j in range(8):
            theta=pi*j/7
            arc.append((xx,cy-cos(theta)*depth/2,1.31+sin(theta)*.17))
        for a,b in zip(arc,arc[1:]):bar(a,b,.026,'#BFC3B6',6)
        if k%4==0:
            for yy in (left,right):
                bar((xx,yy-.038,.105),(xx,yy+.038,.105),.083,'#404641',10)
    for k in range(steps-2):
        xa=start+(end-start)*k/steps;xb=start+(end-start)*(k+3)/steps
        for yy in (left,right):
            bar((xa,yy,.33),(xb,yy,1.05),.020,'#ADB3AA',5)
            bar((xa,yy,.99),(xb,yy,.34),.019,'#929B94',5)
    for yy in (left,right):
        bar((start,yy,.23),(end,yy,.23),.034,'#747D76',6)
    block(start-.17,cy,.145,.31,.71,1.32,'#5D625D')
    block(start-.17,cy,.19,.32,.73,.11,'#AEB5A9')
    block(start-.17,right+.092,.62,.25,.016,.53,'#354544')
    block(start-.17,right+.103,.89,.17,.016,.09,'#83574C')
    block(start-.17,cy,1.44,.35,.75,.055,'#A0A69B')
    for yy in (left-.044,right+.044):
        bar((start-.18,yy-.025,.096),(start-.18,yy+.025,.096),.091,'#484B45',10)


def planter(cx,cy,w,d,shrubs,seed):
    r=Random(seed);h=.67
    def ring(z,ex,ey):
        out=[];cut=.13
        for xx,yy in [(-ex+cut,-ey),(ex-cut,-ey),(ex,-ey+cut),(ex,ey-cut),
                      (ex-cut,ey),(-ex+cut,ey),(-ex,ey-cut),(-ex,-ey+cut)]:
            out.append((cx+xx,cy+yy,z))
        return out
    base=ring(.035,w/2,d/2);rim=ring(h,w/2-.13,d/2-.10);soil=ring(h+.014,w/2-.22,d/2-.18)
    for k in range(8):
        j=(k+1)%8
        facet([base[k],base[j],rim[j],rim[k]],FACADE_STONE[(k+2)%5])
        facet([rim[k],rim[j],soil[j],soil[k]],'#D5CDB9')
    facet(soil,'#534D3A')
    for i in range(1,ceil(w/.82)):
        xx=cx-w*.5+i*.82
        bar((xx,cy+d/2+.004,.08),(xx+.045,cy+d/2-.1,h-.02),.009,'#8C887A',4)
    # Tightly pruned shrubs with masses of leaves below the inscription. Distinct
    # silhouettes are important at the low street camera angle.
    for i in range(shrubs):
        xx=cx-w/2+w*(i+.5)/shrubs
        rx=min(.89,w/shrubs*.47);ry=min(.58,d*.47)
        cy0=cy+r.uniform(-.07,.07);z=h+.155+r.uniform(-.045,.06)
        orb(xx,cy0,z,rx,ry,.51,'#43592E',14)
        for j in range(18):
            theta=j*2.39996
            k=((j+1)/19)**.53
            px=xx+cos(theta)*k*rx*.84;py=cy0+sin(theta)*k*ry*.8
            pz=z+.33*(1-k*k)**.6-.05+r.uniform(-.04,.035)
            orb(px,py,pz,rx*r.uniform(.20,.32),ry*r.uniform(.28,.47),r.uniform(.13,.25),
                r.choice(('#51683F','#5C6F42','#687A4B','#4F6639','#5B713D')),7)
        leaf_colors=('#506935','#5F7540','#728446','#5C7139','#607B40','#4C6535','#72824C')
        # Individual clusters follow the clipped convex surface. Two leaflets with a
        # crease in between give the hedge its granular edge in a close street view.
        for k in range(260):
            theta=r.random()*2*pi;u=r.uniform(-.15,1)
            v=max(0,1-u*u)**.5
            xx0=xx+rx*v*cos(theta);yy0=cy0+ry*v*sin(theta);zz=z+.51*u
            tilt=r.uniform(-.018,.019);length=r.uniform(.035,.088);width=length*r.uniform(.28,.44)
            xx0+=cos(theta)*.021;yy0+=sin(theta)*.021
            dx=-sin(theta)*width;dy=cos(theta)*width
            tx=xx0+cos(theta)*length*.41;ty=yy0+sin(theta)*length*.41
            tz=zz+length*(.34+.45*u)+tilt
            base=(xx0,yy0,zz-.022);spine=(tx,ty,tz)
            side1=(xx0+dx,yy0+dy,zz+length*.39)
            side2=(xx0-dx,yy0-dy,zz+length*.29)
            facet([base,side1,spine],r.choice(leaf_colors))
            facet([base,spine,side2],r.choice(leaf_colors))


def build():
    canopy()
    school_wall()
    towers()
    side_join()
    lanterns()
    retractable_gate()
    group('南门 · 路边石砌花池和修剪绿篱')
    planter(-8.15,3.46,8.71,1.26,5,245)
    planter(8.48,3.52,4.98,1.22,3,339)
