"""Kerbs, paths, the two old bridges, pond banks, plantings and Jiangnan garden."""
from campus import *
import heritage
from random import Random
from math import ceil
sand='#C9C2AF';pave='#BEBFBA';curb='#D6D2C8';asph='#777D80';tar='#626A6C';walk='#B4B3A8';grass='#748750';low='#567236'
wood='#925638';fence='#464E4D';sea='@375845';stripe='#EEEADF'
R=Random(2026)
def tree(x,y,k=None,s=None,z=.065):
    k=k or R.choice(['cam0','cam1','cam2','cam2','cam1','gold'])
    s=s or R.uniform(.68,1.17)
    place('~'+k,x,y,z,s*R.uniform(.85,1.13),s*R.uniform(.84,1.05),s*R.uniform(.94,1.1),R.random()*360)
def row(a,b,n,k=None,sz=1):
    for j in range(n):
        u=(j+.5)/n
        tree(a[0]+(b[0]-a[0])*u+.47*R.uniform(-1,1),a[1]+(b[1]-a[1])*u+.55*R.uniform(-1,1),k,sz*R.uniform(.77,1.14))
def hedge(a,b,w=.73,h=.82):
    path([a,b],w,'#516F36',.1,h*.84)
    n=max(1,round(math.dist(a,b)/(w*1.04)))
    for j in range(n):
        u=(j+.5)/n
        x=a[0]+(b[0]-a[0])*u;y=a[1]+(b[1]-a[1])*u
        place('~hedge',x,y,.125,w*R.uniform(.96,1.25),w*R.uniform(1,1.22),h*R.uniform(.87,1.15),R.random()*360)
def planter(x,y,w,d,col=grass,ang=0):
    box(x,y,.04,w,d,.23,curb,ang);box(x,y,.271,w-.31,d-.31,.034,col,ang)
def grid(x,y,w,d,s=4,ang=0,color='#CAC4B8',stripe='#A69E92',width=.12,z=.04):
    with at(x,y,0,ang):
        box(0,0,z,w,d,.05,color)
        for j in range(1,ceil(w/s)):box(-w/2+j*s,0,z+.051,width,d,.013,stripe)
        for j in range(1,ceil(d/s)):box(0,-d/2+j*s,z+.053,w,width,.013,stripe)
def road(points,w=8,line=True,center=False):
    path(points,w+2.6,'#ADAEAB',.018,.024)
    path(points,w+.36,'#D7D1C4',.044,.011)
    path(points,w,asph,.056,.012)
    for (x,y),(u,v) in zip(points,points[1:]):
        length=math.dist((x,y),(u,v));ang=math.degrees(atan2(v-y,u-x))
        with at((x+u)/2,(y+v)/2,0,ang):
            if line:
                for s in [-1,1]:box(0,s*(w/2-.27),.069,length,.116,.012,stripe)
            if center:
                for j in range(int(length/6)):box(j*6-length/2+2,0,.07,2.82,.146,.015,'#E8C368')
def poles(x,y,ang=0):
    with at(x,y,0,ang):
        cyl(0,0,.075,.21,.48,stone1,8,.155)
        cyl(0,0,.535,.105,5.44,slvr,8,.059)
        rod((0,0,5.86),(1.05,0,6.48),.05,slvr,7)
        rod((.85,0,6.42),(1.7,0,6.46),.095,fence)
        box(1.44,0,6.337,.58,.33,.078,'!FFE8AE')
stone1='#717476';slvr='#B2B4AC'
def walls(pts,ht=1.73):
    path(pts,.27,iv,.05,ht)
    path(pts,.34,'#657274',ht+.05,.13)
    for p,q in zip(pts,pts[1:]):
        n=int(math.dist(p,q)//5)+1
        for j in range(n):
            u=j/n;xx=p[0]*(1-u)+q[0]*u;yy=p[1]*(1-u)+q[1]*u
            box(xx,yy,0,.46,.46,ht+.25,iv)
            box(xx,yy,ht+.25,.56,.56,.11,stone1)
iv='#E3DFD2'
def railing(pts,h=1.04):
    path(pts,.25,'#A19F90',.052,.215)
    path(pts,.13,'#C2C0B1',h,.12)
    path(pts,.1,'#BEBCAC',h*.55,.085)
    for (x,y),(u,v) in zip(pts,pts[1:]):
        le=math.hypot(x-u,y-v);n=max(1,round(le/1.94))
        for j in range(2*n):
            xx=x+(u-x)*j/(2*n);yy=y+(v-y)*j/(2*n)
            s=.21 if j%2==0 else .1
            box(xx,yy,.21,s,s,h-.11+.14*(j%2==0),'#C4C0B1')
            if j%2==0:ball(xx,yy,h+.28,.14,.14,.16,'#D1CAB9',7)
def terrain_base():
    group('05 总图｜场地与街廓')
    # Water is a real recess: the upper surface of the podium is 1.70 m below grade.
    bounds=[(-22.5,16),(322.5,16),(322.5,202.5),(285.12,426.2),(-22.5,380)]
    slab(bounds,-5.6,3.87,'#B6B2A6')
    def expand(d):return [(150+(x-150)*(1+d),218+(y-218)*(1+d)) for x,y in bounds]
    slab(expand(.0028),-6.02,.46,'#6E776E')
    slab(expand(.0006),-5.62,.19,'#AA9065')
    def floor(xa,xb,ya,yb,c=walk):
        box((xa+xb)/2,(ya+yb)/2,-1.74,xb-xa,yb-ya,1.748,c)
    slab([(-22.5,16),(322.5,16),(322.5,202.5),(317.9,230),(-22.5,230)],-1.74,1.748,walk)
    slab([(-22.5,325),(302.04,325),(285.12,426.2),(-22.5,380)],-1.74,1.748,walk)
    floor(-22.5,5,230,325)
    slab([(126,230),(317.9,230),(302.04,325),(126,325)],-1.74,1.748,walk)
    box(65.5,277.5,-1.62,121,95,.426,sea)
    # Aligned with the walls of the old town, not the newer rectilinear block.
    road([(-22,34.8),(322,34.8)],18,True,True)
    road([(311,16.5),(311,201),(274,418)],16,True,True)
    road([(-22,363.8),(104,382.72)],18,True,True)
    road([(104,382.72),(140.2,388.16)],18,False,False)
    road([(140.2,388.16),(283,409.6)],18,True,True)
    road([(-11,40),(-11,362)],9,True,False)





    for x in [13,146,298]:
        for j in range(8):box(x-2.77+.8*j,35,.083,.43,15.7,.012,stripe)
    for x in [0,16,265,290]:
        poles(x,47,270)
    walls([(8,49.1),(139.2,49.1)]);walls([(147.9,49.3),(302,49.3),(302,189),(284,272)])
    walls([(8,49),(8,203),(9,261),(8,332),(10,357.1),(110,371.8)])
    walls([(135,374.3),(149,376.7),(153,387.3),(215,396.5),(226.7,356),(237,290),(283.8,296.7),(285,273)])
    group('05 总图｜场外街树与车位')
    for x,y,n in [(-16,20,34),(-20,49.94,31)]:
        row((x,y),(312,y),n,'cam2',.72)
    row((2,358),(105,373.1),12,'cam1',.93);row((161,401.4),(263,416.9),11,'cam2',.88)
    row((304.2,57),(302.6,187),13,'cam2',.87)
    row((302,187),(266,391),20,'cam1',.84)
    row((2,61),(1,342),32,None,.83)

    for j in range(27):
        x=243-19*j/27;y=292+3.5*j
        box(x+8.7,y,.06,24.6,.086,.014,stripe,8.5)
        for k in range(2):
            if R.random()>.62:continue
            place('~car'+str(R.randrange(4)),x+k*14.7,y+1.46,.061,1,1,1,8.5+180*(j%2))
    box(152,399,.05,0.7,.62,.3,stone1)
    group('05 总图｜南北主路与校前广场')
    road([(123.5,376.5),(127.2,352)],9.45,False,False)
    road([(127.2,352),(143.6,240)],9.45,True,True)
    road([(143.6,240),(145.76,221),(145.76,209),(143.6,179)],8.4,True,True)
    road([(143.6,179),(143.6,45)],8.54,True,True)
    road([(39,168.3),(143.45,174.6)],5.3,False)
    road([(96.2,73),(96.3,152),(108.6,172.7)],5.6,False)
    road([(142.5,80.1),(31,80.1)],4.9,False)
    road([(145,262.2),(207.5,268.3)],5.5,False)
    road([(137,349),(151,350.4),(158.1,359)],5.7,False)
    road([(125,361.1),(43,350.4),(12.4,346)],5.9,False)
    road([(121,356),(118,368.6)],4.1,False)
    for y in range(66,212,24):poles(137.8,y)
    for j in range(5):poles(133.87-2.99*j,262+20*j)
    for j in range(6):poles(150.25,73+j*23,180)

    grid(110.5,227.22,52,13.5,4,0,'#C5C4BA','#979B96',.155,.074)
    grid(94.91,195.92,82.2,22.8,4.45,0,'#CCC8BD','#AC8475',.125,.071)
    grid(158.2,196.6,18,24,4.5,0,'#C5C1B6','#9E9990',.096)
    grid(203.1,316.37,55,33.9,4.26,8.5,'#D5CEB9','#BCAA8B',.1,.092)
    grid(146.8,307.4,16.71,50.6,4,8.5,'#D9D0BB','#AC917D',.172)
    grid(107.21,339.62,29.15,31.4,4.5,8.5,'#D2CCBC','#A39B8F',.089,.074)
    for k in [-1,1]:box(109,339.4+4.71*k,.14,16.7,4.85,.031,'#A49D91',8.5)
    for i in range(8):
        x=114.5-i*4.45;y=364.7-i*.66
        box(x,y,.088,.124,8,.015,'#DDDFD9',8.5)
    group('05 总图｜操场树带与庭园')
    planter(154.5,136.5,8,139)
    for j in range(9):hedge((152.3,73+j*15),(152.3,85+j*15),1.07,1.1)
    row((155.3,68),(155.3,206),19,'cam1',1.28)
    row((157.9,69),(157.9,203),15,'cam2',.63)
    for j in [83,103,127,141,173,191]:
        for dx in [150.2,158.77]:box(dx,j,.096,.23,1.68,.1,stone1)
    for x,y,w,h in [(83,84,13,4.6),(103.4,141,4.72,20),(119,108,13,13),(132,108,6.3,13),(76,161,30,5.6),(39,143,5,22),(35,201,6.7,25),(58,230,32,4.4),(150,271,12,10),(175,273,23,6),(199,340,45,7),(142,341,6.7,11),(263,119.7,15,5.5),(149,357.35,11,4),(130,54,12,4)]:
        planter(x,y,w,h)
        for j in range(max(1,round(w*h/38))):
            tree(x+R.uniform(-.36,.36)*w,y+R.uniform(-.36,.36)*h,R.choice(['cam0','cam1','cedar']),R.uniform(.49,.93),.295)
    for j in range(5):
        planter(91+j*9,232.16,5.6,1.05)
        hedge((88.3+j*9,232.16),(93.7+j*9,232.16),.66,.85)
    for x,y in [(39.5,194),(39.7,210),(32.4,132),(52.2,162),(85,230),(134.9,235.6),(133,80),(154,260.8),(145,287),(215,344)]:
        tree(x,y,'cedar',1.24)
    for x,y,k in [(12,61,10),(27,194,7),(13.5,275,4),(299,185,4)]:
        row((x,y),(x,y+7*k),k,None,.79)
    for x,y,w,d in [(71,190,10.2,2.71),(106,201,11.66,2.26),(118,191,7.2,2.5),(177,310,6,3),(84,202,8.64,2.23)]:
        planter(x,y,w,d)
        hedge((x-w/2+.8,y),(x+w/2-.7,y),1.14,.9)
def meander(points,n=5):
    # Catmull-Rom interpolation, strictly through the survey control points.
    pts=[points[0]]+points+[points[-1]]
    result=[]
    for j in range(1,len(pts)-2):
        for i in range(n):
            t=i/n
            result.append(tuple(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t) for a,b,c,d in zip(*pts[j-1:j+3])))
    return result+[points[-1]]
def mound(x,y):
    d=((x-66)/37.5)**2+((y-275.5)/21.65)**2
    return -.015+max(0,1-d)**1.49*(7.6+1.18*cos((x-52)*.212)+.3*sin(y*.37)*cos(x*.194))
def park():
    group('06 南苑｜砚池 · 岸线与环山水道')
    # The main pond is cut into the podium. Coordinates come from the two aerial mosaics.
    moated=meander([(27,269),(34.5,259),(45,261),(57,262),(68,259.6),(76,251.7),(84,251),(98,251.3),(105,257),(102,273),(100,287),(96,297),(78,303),(59,300),(39,299),(26,297),(24,282),(27,269)],4)
    bank=meander([(11,317),(15,304),(20,294),(23,264),(28,247),(34,238),(42,236),(61,237),(70,239),(78,242),(88,241),(98,241.2),(113,237),(122,248),(120,268),(116,289),(109,305),(102,315),(89,316),(68,313),(51,310),(36,310),(23,317)],5)

    edgepts=[(5,317)]+bank+[(23,325),(126,325),(126,230),(5,230)]
    slab(edgepts,-1.72,1.733,grass)
    slab([(5,317),(11,317),(23,317),(23,325),(5,325)],-1.72,1.731,grass)
    slab(moated,-1.71,1.737,'#5D743B')
    global banks
    banks=[bank,moated]
    for course in banks:
        path(course,.56,'#989887',-1.48,1.53)
        path(course,.658,'#C6BDAB',.032,.128)
    # Green island inside the west lobe.
    cyl(57.3,249.5,-1.55,4.6,1.74,'#798850',24,3.68)
    tree(57.3,249.5,'willow',.9,.17)
    for x,y in [(36,238),(47,236.5),(62,237.2),(108.3,239.1),(122.1,258),(119,280),(107.5,304),(71,313.1),(17,305),(45,298),(32,266),(69,257.5),(100,275)]:
        tree(x,y,'willow',R.uniform(.65,1.08),.13)
    group('06 南苑｜笔架山 · 林下山径')
    vs=[(66,275.5,mound(66,275.5))];fs=[];cs=[];n=66;rings=16
    for l in range(1,rings+1):
        for j in range(n):
            u=cos(tau*j/n);v=sin(tau*j/n);x=66+36.15*u*l/rings;y=275.5+21.31*v*l/rings
            vs.append((x,y,mound(x,y) if l<rings else -.04))
        for j in range(n):
            a=1+n*(l-1)+j;b=1+n*(l-1)+(j+1)%n
            if l==1:fs.append((0,a,b));cs.append('#6B7B47')
            else:fs.extend([(a-n,a,b),(a-n,b,b-n)]);cs.extend(R.choices(['#6E8148','#73864E','#6A804B','#718149'],k=2))
    emit(vs,fs,cs)
    for x,y,k in [(52,275.5,'西'),(79,275.5,'东')]:
        group('06 南苑｜'+k+'读书亭')
        z=mound(x,y)+.12
        cyl(x,y,z-2.62,3.37,2.62,'#82856A',8,2.96)
        with at(x,y,z):heritage.pavilion()
    group('06 南苑｜山顶读书长廊')
    gz=mound(79,275.5)+.13
    with at(65.5,275.48,gz,90):
        box(0,0,-3.81,2.3,23,3.81,'#868673')
        heritage.gallery(22.75)
    # Stairs and climbing paths hug the terrain, at most ~15 cm rise per tread.
    for route in [[(80,251),(80,256),(79,265),(79,273)],[(97,251.1),(94,259),(89.1,266),(81,275.5)],[(33,267),(40,270),(46,276),(52,275.5)],[(91,295),(84,289),(76,280),(68,276.6)]]:
        pts=meander(route,17)
        for j,(u,v) in enumerate(zip(pts,pts[1:])):
            x,y=(u[0]+v[0])/2,(u[1]+v[1])/2
            z=mound(x,y)
            box(x,y,z-.47,math.dist(u,v)+.06,2.22,.603,'#C0B49D',math.degrees(atan2(v[1]-u[1],v[0]-u[0])))
    for i in range(110):
        a=R.uniform(0,tau);d=R.uniform(.32,.96)**.63
        x,y=66.1+36*cos(a)*d,275.5+20.45*sin(a)*d
        if 47<x<84 and 270.6<y<281.7 or (77.4<x<81.6 and y<275):continue
        tree(x,y,R.choice(['cam0','cam1','cam2','gold','cedar','cam1','cam0']),R.uniform(.45,1.01),mound(x,y)-.27)
    for i in range(88):
        x=R.uniform(33,99);y=R.uniform(255,295)
        if (x-66)**2/1200+(y-275)**2/345>.99:continue
        place('~hedge',x,y,mound(x,y)-.08,R.uniform(1,2.8),R.uniform(1,3),R.uniform(.67,1.42),R.uniform(0,360))
    for x,y,nm in [(80.12,246.76,'锁翠桥'),(97.65,246.22,'环青桥')]:
        group('06 南苑｜'+nm)
        with at(x,y,.07):heritage.bridge()
        box(x,y-7.7,.023,4.13,5.88,.061,sand)
    # detail.py continues the north-bank railing up to the west end of
    # the east bridge. Resume it beyond the opposite post, clear of the deck.
    railing(bank[17:30]);railing([(99.84,240.84)]+bank[56:76])
    group('06 南苑｜环池步道与花架')
    path(meander([(35,232),(64,231.8),(84,234),(116,233),(125,239),(122,271),(118,295),(106,315),(92,319),(73,315),(45,312),(27,317),(23,337)]),3.4,sand,.021,.046)
    with at(122.81,276.9,.08,6.9):heritage.pergola()
    for x,y in [(120,295),(122,288),(127,256),(126,266),(116,306),(115,313),(41,314),(37,320)]:
        tree(x,y,'cam1',.89)
    with at(91,310.3,-.09):
        box(0,0,-1.14,3.28,17.55,1.4,sand)
        for s in [-1,1]:railing([(s*1.56,-8.5),(s*1.56,8.5)],.89)
    group('06 南苑｜孔子广场 · 万里澄澈坊')
    with at(93.6,337,.13,-81.5):heritage.paifang()
    grid(69.2,333.48,43,5.9,3.2,8.5,'#CCC8B8','#A7A593',.072,.075)
    with at(64.6,332.68,.13,-81.5):heritage.confucius()
    with at(72.62,326,.14,-81.5):heritage.stele()
    with at(75.16,339.1,.18,-70):heritage.lion()
    for x,y in [(24,320),(58,322),(112,327),(74,345),(81,344),(50,339),(110,353)]:
        planter(x,y,8,5.4,grass,8.5);tree(x,y,'cam1',.81,.31)
    for x,y in [(95,323.9),(104,325.1),(114,327.2),(98,348.4),(107,350),(114,351.1)]:
        cyl(x,y,.13,1.42,.26,curb,18);cyl(x,y,.39,1.31,.025,low,18);tree(x,y,'cam0',.63,.4)
    for j in range(2):
        with at(35+12*j,336,0,8.5):
            box(0,0,.031,9.2,21,.05,asph)
            for l in range(7):
                box(-1.2,-9.5+3.1*l,.092,6.81,.083,.013,stripe)
                if (j+l)%3!=0:place('~car'+str((j+l)%4),-1.34,-8.13+3.1*l,.098,1,1,1,180*j)
    for x,y in [(43,329),(55,342),(23,342),(13,334),(12,343),(28,348),(77,325),(69,340),(59,326),(93,315),(84,320)]:
        tree(x,y,None,.89)
    group('06 南苑｜校史陈列室 · 单檐馆舍')
    with at(57.05,150.58,.04,0):heritage.hall()

