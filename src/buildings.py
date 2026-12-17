"""Campus buildings. Footprints in the site reference frame; floors/heights are inferred from exterior views."""
from campus import *
iv='#E9E4D7';por='#F7F4EA';base='#B1B8B9';stone='#A5A8A5';cool='#CBD3D0';roof='#899190';silver='#D7DBD7';dark='#414D53';gold='#B78942';grout='#ADADA6';plum='#724538'
glass=['@4B6A77','@557787','@486674','@678893','@46616E','@6B858F','@60808D']
def pane(x,y,z,w,h,seed=0,div=3,clr=None,fr=silver,det=2):
    c=clr or glass[(seed*7+seed//3+seed%3)%7]
    box(x,y,z,w,.115,h,c)
    box(x,y+.06,z-.07,w+.16,.17,.10,fr)
    if det:
        for j in range(1,div):box(x-w/2+w*j/div,y+.071,z,.06,.081,h,fr)
        if det==2:
            box(x,y+.077,z+h*.72,w,.07,.064,fr)
            if seed%5==0:box(x-w*.31,y+.07,z+h*.51,w*.25,.05,h*.2,'@80959B')
def panel(x,y,z,w,h,nx,ny,clr=None,fr=iv):
    box(x,y,z,w,.16,h,clr or '@416876')
    for i in range(nx+1):box(x-w/2+w*i/nx,y+.105,z,.085,.11,h,fr)
    for j in range(ny+1):box(x,y+.104,z+h*j/ny,w,.12,.094,fr)
def roofkit(w,d,h,typ=0):
    box(0,0,h,w+.5,d+.5,.18,por)
    box(0,0,h+.18,w-.35,d-.35,.09,roof if typ!=3 else '#9A9390')
    for s in [-1,1]:
        box(0,s*(d/2-.11),h+.18,w,.18,.64,iv)
        box(s*(w/2-.11),0,h+.18,.18,d,.64,iv)
    k=1 if w<29 else 2
    for j in range(k):
        x=(w/2-4.5)*(-1 if j==0 else 1)
        box(x,d*.12,h+.24,5.3,4.5,2.28,base)
        box(x,d*.12,h+2.52,5.72,4.93,.18,iv)
        box(x-.8,d*.12+2.26,h+.26,1.1,.07,1.98,dark)
    for j in range(int(w/5.2)):
        x=-w*.5+2.65+j*5.2
        box(x,0,h+.28,.043,d-.46,.025,base)
    if w>22:
        for j in range(3):
            x=-2.8+j*2.75
            box(x,-d*.17,h+.27,2.18,1.32,1.04,'#D0CEC3')
            for u in [-.48,.48]:cyl(x+u,-d*.17,h+1.309,.39,.053,'#5A6667',10)
def shell(w,d,f,floor=3.7,body=iv,mode=0,z=0,bays=None,aspects=(0,1,2,3),rk=True):
    h=f*floor
    box(0,0,z,w,d,h,body)
    box(0,0,z,w+.12,d+.12,.54,base)
    for j in range(1,f):
        box(0,0,z+floor*j-.2,w+.25,d+.25,.165,por if mode!=4 else base)
    for side in aspects:
        with at(0,0,z,side*90):
            b,a=(w,d) if side%2==0 else (d,w)
            y=a/2
            n=bays if side%2==0 and bays else max(1,round((b-1)/4.05))
            if side%2==1 and mode!=4:n=1 if b<=15 else n
            pitch=(b-1)/n
            for j in range(f):
                zz=j*floor;ht=floor*.547
                for i in range(n):
                    x=(i-(n-1)/2)*pitch
                    ww=min(4.4,pitch*(.83 if mode!=2 else .91))
                    if side%2 and n==1:ww=min(2.6,ww)
                    if j==0 and i==n//2 and (side==0 or side==2) and n>2:
                        pane(x,y+.06,zz+.15,ww+.15,floor*.79,0,4,'@344E56',dark,2)
                        box(x,y+1,zz+floor*.84,ww+1.7,2.3,.23,por)
                        for s in [-1,1]:cyl(x+s*(ww/2+.4),y+1.77,zz,.115,floor*.84,stone)
                    else:
                        pane(x,y+.05,zz+.93,ww,ht,j*40+i+side*3,3 if ww>2.45 else 2,None,silver,2 if side==0 or mode==4 else 1)
                    if side%2==0 and mode in (1,3) and j>0 and (i+j)%2==0:
                        box(x-ww*.35,y+.23,zz+.12,1.0,.51,.59,'#EBEAE3')
                        rod((x-ww*.35,y+.49,zz+.43),(x-ww*.35,y+.52,zz+.43),.202,'#849296',8)
            if side%2==0 and mode in (0,4):
                for i in range(0,n+1,2):
                    xx=-b/2+.5+i*pitch
                    box(xx,y+.13,0,.31,.36,h,por)
    if rk:roofkit(w,d,h+z,mode)
def stairs(x,y,z,w,h,d,n=8,col=stone):
    for k in range(n):
        box(x,y-(k+.5)*d/n,z,w,d/n+.005,(k+1)*h/n,col)
def link(x,y,z,w,d,levels=1,ang=0,glazed=True):
    with at(x,y,z,ang):
        box(0,0,0,w,d,.28,cool)
        for i in range(levels):
            h=i*3.62
            for s in [-1,1]:
                with at(0,0,h,0 if s==1 else 180):
                    box(0,d/2,.15,w,.17,.86,iv)
                    if glazed:panel(0,d/2,1,w,2.48,max(4,int(w/1.18)),2,'@809A9E',silver)
                    for j in range(round(w/4)+1):
                        box(w*(j/max(1,round(w/4))-.5),d/2,.12,.27,.29,3.53,por)
            box(0,0,h+3.55,w+.4,d+.41,.19,iv)
        box(0,0,levels*3.62+.13,w-.1,d-.1,.1,roof)
def teach(x,y,w,d,n,title,rotation=0,awning=False):
    with at(x,y,0,rotation):
        floor=3.84;h=n*floor;depth=d-2.26
        with at(0,-1.13):shell(w,depth,n,floor,iv,0,aspects=(0,1,2,3),rk=False)
        yy=d*.5
        # The most characteristic feature is the shade inside the continuous open corridors.
        for j in range(n):
            z=j*floor
            box(0,yy-1.22,z,w,2.74,.23,base)
            if j>0:
                box(0,yy-.11,z+.18,w,.26,.93,iv)
                box(0,yy+.03,z+1.1,w,.16,.065,stone)
            for k in range(round(w/5.8)+1):
                u=-w*.5+.36+(w-.72)*k/round(w/5.8)
                box(u,yy-.17,z,.46,.48,floor,por)
            box(0,yy-.4,z+3.46,w,.76,.38,iv)
        roofkit(w,d,h)
        box(0,yy+.11,h+.16,w+.86,2.63,.22,iv)
        if title:
            box(-w*.5+3,yy-.07,0,6.4,.64,h,iv)
            for j in range(1,n):box(-w*.5+3,yy+.274,j*floor-.15,6.34,.055,.09,base)
        if title:
            px=5.9 if awning else -w*.5+3
            if awning:
                box(px,yy+.95,.1,5.1,1.54,12.2,cool)
                box(px,yy+1.74,.16,4.9,.12,11.96,'#D9DDDB')
                box(px,yy+1.82,.12,5.15,.19,2.6,'#CBC4AF')
                for z in (3.7,7.3,11.0):box(px,yy+1.82,z,5,.1,.065,stone)
                box(0,yy+.67,4.55,w-.5,3.08,.43,cool)
                for xx in (-19,-8,16,26):cyl(xx,yy+1.61,0,.22,4.6,stone)
                stairs(17,yy+5.8,.06,6,3.88,5.5,22)
                for sx in (13.97,20.03):
                    for k in range(23):
                        box(sx,yy+5.625-k*.25,.122,.18,.258,.94+k*.173,iv)
                        box(sx,yy+5.625-k*.25,1.062+k*.173,.22,.267,.049,base)
                    rod((sx,yy+5.72,1.135),(sx,yy+.125,5.011),.061,'#959C97',8)
            for i,c in enumerate(title):sign(c,px,yy+(1.95 if awning else .386),(10.24 if awning else h-4.2)-i*1.81,1.11,1.31,gold)
def dacheng_return():
    """The lettered court wing in the 2019 flag ceremony (20–25 s) and 2021 photo 16."""
    with at(53.55,188.25,0,-90):
        width,front=5.90,3.82
        left=-width/2
        wall='#D4D2C9'; rails='#71797A'; newel='#889294'
        # The return enters the existing west classroom wing at local y=0.
        box(.34,1.79,0,width-.68,3.88,19.22,wall)
        box(0,front-.16,0,width,.32,21.88,wall)
        box(0,.06,19.19,width,.23,2.69,wall)
        box(width*.5-.10,1.96,19.19,.20,3.81,2.69,wall)
        for j in range(1,6):
            z=3.84*j
            box(0,front+.012,z-.14,width,.055,.09,'#AEB1AC')
            # The short slab bears on the return and wraps its front corner.
            box(left-.13,front-.71,z-.21,1.92,2.16,.25,por)
            box(left-.13,front-.71,z+.04,1.90,2.14,.05,'#BFC0B7')
            x1,x2=left-1.03,left+.77; y1,y2=front-1.72,front+.30
            if j<5:
                box(left+.65,front-.87,z+.09,.073,1.23,2.37,'@344E56')
                box(left+.61,front-.87,z+.09,.039,.044,2.35,'#879092')
            for a,b in [((left+.67,y1),(x1,y1)),((x1,y1),(x1,y2)),
                        ((x1,y2),(x2,y2)),((x2,y2),(x2,front))]:
                dx,dy=b[0]-a[0],b[1]-a[1];length=math.hypot(dx,dy)
                for h,r in ((.28,.017),(1.01,.032)):
                    rod((*a,z+h),(*b,z+h),r,rails,6)
                bars=max(1,round(length/.145))
                for k in range(bars):
                    t=k/bars
                    cyl(a[0]+t*dx,a[1]+t*dy,z+.082,.026 if k==0 else .014,
                        .93,newel if k==0 else rails,6)
        # Perforated upper side wall: polygonal reveals lead to recessed glazing.
        height=1.34;bottom=19.20
        for yc in (.94,2.65):
            verts=[]; faces=[]; colors=[]
            # Include the four exact directions toward the rectangular corners.
            angles=sorted(set([2*pi*i/32 for i in range(32)]+
                          [atan2(v,u)%(2*pi) for u in (-.855,.855) for v in (-height,height)]))
            for a in angles:
                u,v=cos(a),sin(a)
                lim=min(.855/max(abs(u),1e-9),height/max(abs(v),1e-9))
                for xx,r in ((left,lim),(left,.662),(left+.16,.616)):
                    verts.append((xx,yc+r*u,bottom+height+r*v))
            for i in range(len(angles)):
                k=i*3;m=((i+1)%len(angles))*3
                faces.extend([(k,m,m+1,k+1),(k+1,m+1,m+2,k+2)])
                colors.extend((wall,'#A6A69D'))
            # On the negative-x facade exterior normals point toward the courtyard.
            emit(verts,[tuple(reversed(f)) for f in faces],colors)
            rod((left+.16,yc,bottom+height),(left+.191,yc,bottom+height),
                .614,'@486674',32)
        box(left+.08,.043,19.20,.16,.086,2.68,wall)
        box(left+.08,3.66,19.20,.16,.31,2.68,wall)
        box(-.31,1.91,21.87,width+1.65,5.18,.22,por)
        for j,ch in enumerate('大成楼'):
            sign(ch,.31,front+.057,17.15-j*2.0,1.15,1.27,gold)

def academic():
    group('01 教学区｜来秀楼 · 南向外廊')
    teach(111.04,214.4,59.55,11.3,5,'来秀楼',0,True)
    group('01 教学区｜西端楼翼')
    with at(59.4,217.4):shell(37.6,19.3,5,3.76,iv,0)
    with at(73,227):
        box(0,0,0,7.4,.65,19.82,iv)
        rod((0,.33,14),(0,.45,14),1.52,stone,32)
        for a in [-1,1]:box(a*2.55,.1,0,.27,.88,20,por)
        box(0,0,19.75,9.1,4.25,.33,por)
    link(80,214,4.1,5.2,7,3)
    group('01 教学区｜大成楼 · 围合天井')
    teach(72.6,178.8,58.2,11.6,5,'')
    with at(48.9,196):shell(9.3,23.8,5,3.84,iv,4,aspects=(1,3))
    dacheng_return()
    with at(87.2,197.1):
        cyl(0,0,0,5.1,3.3,'#D1DBD8',32)
        cyl(0,0,3.31,5.5,.26,por,32)
    for j in range(4):
        x=96.8+j*1.36
        box(x,198.4,4.1,.29,19,.28,por)
    for j in range(4):
        y=189+j*5.2
        for x in (96.8,100.95):box(x,y,.04,.28,.28,4.25,base)
    group('01 教学区｜临操场钟楼')
    with at(124.45,155.1,0,-90):
        shell(30.2,29.2,4,4.05,'#E6DFCE',0,aspects=(1,2,3))
        for j in range(4):
            for xx in [-10.4,-3.5,3.5,10.4]:
                pane(xx,14.65,.9+4.05*j,5.53,2.23,j,5,'@44638C' if j>0 else '@314D64',por)
        box(0,14.69,0,3.45,.38,16.4,por)
        panel(0,14.93,.65,2.46,15.26,2,9,'@334D59',silver)
        box(0,12.85,16.2,4.59,4.8,3.66,'#A44640')
        for s in [-1,1]:box(2.34*s,12.89,16.14,.24,5.14,3.92,por)
        poly([(-2.3,15.29,19.78),(2.3,15.29,19.78),(0,15.29,21.56)],'#A44640')
        for s in [-1,1]:
            for j in range(9):box(s*(j*.295+.144),12.95,21.38-j*.19,.33,5.38,.28,iv)
        box(0,15.37,16.56,3.25,.14,3.2,dark)
        box(0,15.47,16.74,2.95,.074,2.84,por)
        for j in range(12):box(1.14*sin(j*pi/6),15.54,18.17+1.13*cos(j*pi/6),.13,.06,.14,dark)
        rod((0,15.6,18.2),(-.67,15.6,18.78),.078,dark)
        rod((0,15.6,18.2),(.94,15.6,18.52),.07,dark)
    group('01 教学区｜内庭与北楼')
    with at(123,95):
        shell(32,10,5,3.7,'#ECE0CC',1)
    with at(123.1,121.5):shell(32.4,11.65,5,3.7,'#EADCC8',0)
    for x in (107.9,138.2,126.75):
        link(x,108,3.9,16.8,2.7,3,90,False)
        for y in (102,114):box(x,y,0,.5,.5,4.2,iv)
    group('01 教学区｜跨路过街廊与文体楼')
    link(148.8,214.95,7.2,17.8,5.8,1,0)
    box(148.8,215,6.68,17.9,6.3,.55,iv)
    for i in range(24):box(140+i*.75,215,12.35,.078,6.4,.15,por)
    for y in [212.1,217.9]:box(148.8,y,12.4,17.9,.12,.18,base)
    with at(155.6,232.4):shell(9.35,38,5,3.74,iv,4,aspects=(1,3))
    with at(177.6,253.9):
        shell(47.7,12.1,5,3.74,'#E5E0D7',4)
        for j in range(5):box(0,-6.31,j*3.74,48.25,1.55,.26,por)
    for x in (155.6,176):
        box(x,248,18.5,4.6,3.1,2.41,iv)
    for j in range(19):
        u=j/18
        x=158+41*u;y=219+28*u-5*sin(pi*u)
        if j:
            rod(prev,(x,y,10),.17,por)
        if j%3==0:box(x,y,0,.27,.27,10,por)
        prev=(x,y,10)
def dorms():
    group('02 北苑｜北门与公寓')
    for xx,yy,w,d,n in [(50,68,56,10.1,6),(111,64,56,11.2,6),(61,93,36,12.1,5)]:
        with at(xx,yy):shell(w,d,n,3.36,'#EBD8B8',1)
    with at(20,74):shell(11,13,5,3.4,'#E5D6B9',1)
    with at(117,75):
        box(0,0,0,29,4,.1,stone)
        for j in range(7):box(-14+4.65*j,0,.05,.15,.16,2.8,dark)
        box(0,0,2.72,29.8,4.56,.21,'#427A91')
    box(152,60,.1,10,8,3.96,iv)
    box(152,60,4.06,10.68,8.9,.29,'#547979')
    box(148,59,2.12,2.38,6.9,1.26,'@61868D')
    for x in [139,146]:
        box(x,58,0,.66,.9,4.83,base)
    box(142.5,58,4.85,9.9,2.1,.41,'#446459')
    group('02 北苑｜学生食堂')
    with at(63,119.7,0,-90):
        shell(28.2,49.1,2,4.81,'#E3DECA',0,aspects=(1,2,3),rk=False)
        box(0,0,9.68,29.4,50,.32,iv)
        for i in range(5):
            for j in range(9):
                xx=-11.44+i*5.71;yy=-22+j*5.5
                box(xx,yy,10.01,5.57,5.43,.14,'#A6B2B2' if (i+j)%4 else '#B7BDB9')
        tile='#E1E1D7';joint='#B9C0BB';frame='#414B4B'
        box(0,26.98,.03,25.4,5.36,.45,'#B3B1A4')
        panel(0,24.68,5.64,23.7,2.43,12,1,'@384C50',frame)
        box(0,24.665,3.88,23.8,.22,1.72,tile)
        for side in [-1,1]:
            panel(side*7.92,24.7,.56,7.9,3.28,5,2,'@435557',frame)
        # The ground-floor lobby in the photo has a dark metal transom and paired glass doors.
        box(0,24.69,.48,7.95,.18,3.41,'#344140')
        for k in range(6):
            xx=(k-2.5)*1.23
            box(xx,24.81,.51,1.17,.07,2.23,'@354849' if k%2 else '@425253')
            box(xx,24.805,2.81,1.17,.08,.87,'@4C5C59')
            box(xx,24.86,.50,1.18,.035,.11,frame)
            hx=xx+(.47 if k%2==0 else -.47)
            rod((hx,24.91,1.15),(hx,24.91,1.70),.022,'#B4B7A9',7)
        box(0,24.852,2.72,7.55,.065,.10,frame)
        def flight_piece(x0,x1,y,width,z0,z1,height,col):
            # A continuous inclined section, used for the folded stair soffit and tiled parapet.
            verts=[(x,yy,z) for yy in [y-width/2,y+width/2]
                   for x,z in [(x0,z0),(x1,z1),(x1,z1+height),(x0,z0+height)]]
            emit(verts,[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],col)
        for s in [-1,1]:
            box(s*12.96,26.93,.05,2.73,5.85,10.33,tile)
            box(s*12.96,29.872,.06,2.73,.04,3.65,'#B9C5C8')
            for h in (3.76,9.30):box(s*12.96,29.895,h,2.72,.024,.072,joint)
            box(s*4.4,28.5,.46,.70,.73,4.03,'#C6B9A2')
            box(s*4.4,28.5,4.47,.51,.57,5.13,tile)
            box(s*4.4,25.78,.46,.55,.62,9.12,tile)
            box(s*10.74,27.24,2.38,1.30,3.38,.25,tile)
            for x0,x1,y,lo,hi in [(5.83,10.15,26.35,.48,2.63),(10.15,5.83,28.03,2.63,4.78)]:
                flight_piece(s*x0,s*x1,y,1.68,lo-.27,hi-.27,.27,'#D4D3C6')
                for k in range(14):
                    xx=x0+(x1-x0)*(k+.5)/14
                    box(s*xx,y,lo+(hi-lo)*k/14-.10,abs(x1-x0)/14+.006,1.68,.255,'#C2C1B5')
                edge=y+.825
                flight_piece(s*x0,s*x1,edge,.13,lo-.25,hi-.25,1.07,tile)
                rod((s*x0,edge,lo+1.04),(s*x1,edge,hi+1.04),.031,'#9FA7A0',7)
                for k in range(8):
                    u=k/7;xx=s*(x0+(x1-x0)*u);z=lo+(hi-lo)*u
                    rod((xx,edge,z+.80),(xx,edge,z+1.04),.018,'#A4ACA6',6)
        box(0,27.52,4.44,11.83,3.29,.34,tile)
        box(0,29.07,4.60,12.02,.21,1.25,tile)
        box(0,29.19,4.60,12.02,.045,.17,'#B8C1C0')
        rod((-6,29.09,6.05),(6,29.09,6.05),.028,'#A3AAA1',7)
        for x in range(-6,7):rod((x,29.09,5.84),(x,29.09,6.05),.017,silver,6)
        sign('学生食堂',0,29.207,5.28,4.55,.75,gold)
        box(0,27.1,9.58,28.7,6.27,.29,por)
        for xx in (-8,0,8):box(xx,27.3,9.40,.22,5.4,.19,tile)
        box(0,30.1,9.69,25,.30,1.40,'#155088')
        for j in range(105):box(-12.4+j*.238,30.268,9.72,.034,.045,1.34,'#286A9E')
        box(0,30.27,11.066,25.10,.073,.056,'#557D93')
        box(0,30.25,9.656,25.08,.075,.063,'#364954')
        stairs(0,31,0,25,.48,2.13,4,'#B4B1A2')
    group('02 北苑｜西侧附楼')
    with at(28,113):shell(16,10.5,2,3.6,cool)
    with at(31,156,0,88):shell(39,9,3,3.4,'#E2DCCA',1)
    with at(30,185):shell(11,16,2,3.4,'#E2DCCA',1)
    with at(78.86,150.2):shell(15.5,8.8,2,3.49,'#E8E3D8',1)
def east():
    group('03 东区｜浅杏色宿舍双翼')
    peach='#E9BFA1'
    for y in [71.3,106.1]:
        with at(280.8,y):
            shell(39.7,12.1,6,3.35,peach,1,aspects=(0,2))
            box(-19.92,-4.27,0,.21,1.43,20.2,'#EADCC9')
            for j in range(6):
                box(-20.06,-4.27,.7+3.35*j,.16,1.26,2.23,'@50666D')
            for x in (-17,-8,0,8,17):box(x,0,20.23,1.16,.8,1,peach)
    for y in (80.65,96.6):
        with at(265.7,y,0,90):shell(7.7,9.2,3,3.39,peach,1,aspects=(0,2),rk=False)
    link(265.7,88.65,6.73,9.1,9.2,1,90)
    box(261,88.65,6.24,1.52,9,.52,stone)
    for y in [84.3,93]:
        box(260.91,y,0,.56,.66,6.5,base)
    with at(295,88.5,0,90):shell(23.6,10,4,3.4,peach,0)
    group('03 东区｜体育馆与看台')
    with at(277.3,160.7,0,90):
        terra='#CE8D73'
        box(0,0,.08,46,36.1,14.8,terra)
        box(0,0,14.87,46.45,36.5,.46,'#AC645B')
        for side in [-1,1]:
            for j in range(14):
                y=side*(j+.5)*1.29;h=16.58-1.26*(j/14)**2
                box(0,y,15.1,45.31,1.33,h-15.09,'#A8B2B2')
                box(0,y+.58,h,45.3,.052,.066,'#C3C4BD')
            box(0,side*18.12,10.8,39,.2,.16,por)
            with at(0,0,0,0 if side==1 else 180):
                panel(0,18.18,8.14,38.5,3.4,34,2,'@414F5B','#9DA5A7')
                for xx in [-18,-11,-4,4,11,18]:box(xx,18.12,5.25,2.18,.17,.72,'@42545D')
        sign('GYMNASIUM  OF  DANYANG  HIGH  SCHOOL',0,18.36,13.14,31.7,.89,'#554445')
        for side in [-1,1]:
            with at(0,0,0,side*90):
                box(0,23.02,7.71,31,.14,5.16,'@524B4E')
                box(0,23.2,12.2,35,1.1,2.83,'#87474B')
                for k in range(5):box(-14+k*7,23.17,0,.37,.51,13.8,terra)
        # Bleacher units are separated by the raised stage.
        for s in [-1,1]:
            for j in range(9):
                box(s*14.1,19+j*.665,0,17.7,.69,3.55-j*.39,'#CA9679')
                box(s*14.1,19.07+j*.665,3.55-j*.39,17.7,.72,.085,'#E3BB95')
        box(0,21.7,0,10.3,6.75,2.73,terra)
        box(0,21.7,2.76,10.6,6.82,.19,'#D9C3A2')
        box(0,21,6.91,12.1,7.38,.42,'#91A2AD')
        for x in [-5,0,5]:rod((x,18.24,4.99),(x,24.53,6.92),.086,por)
        stairs(0,26.72,0,5.2,2.81,3.64,15)

