"""Local-space campus parking and trimmed-shrub instancing templates, in metres."""
from bisect import bisect_right
from math import cos, sin, sqrt, pi
from random import Random
from campus import group, emit, poly as _poly, box, rod

TAU = 2*pi
PAINTS = [
    ('#DAD9D0','#E5E3DA','#BDBDB8','#8C9192','#59676D'),
    ('#5D8084','#76999B','#4B686D','#40565D','#36464E'),
    ('#50606C','#697C86','#44535D','#38444B','#354149'),
    ('#95504E','#AD6360','#793F41','#613B41','#493A43'),
]
GLASS = ('@495E68','@617B83','@506670','#35434A')


def blend(x, knots):
    i=max(0,min(len(knots)-2,bisect_right([k[0] for k in knots],x)-1))
    a,b=knots[i:i+2];t=max(0.,min(1.,(x-a[0])/(b[0]-a[0])))
    return a[1]+t*(b[1]-a[1])


def poly(points, col):
    # Thin glazed panels and the left/right fittings must both face away from the shell.
    a,b,c=points[:3]
    v=[b[i]-a[i] for i in range(3)];w=[c[i]-a[i] for i in range(3)]
    n=(v[1]*w[2]-v[2]*w[1],v[2]*w[0]-v[0]*w[2],v[0]*w[1]-v[1]*w[0])
    center=[sum(p[i] for p in points)/len(points) for i in range(3)];center[2]-=.65
    if sum(n[i]*center[i] for i in range(3))<0:
        points=points[::-1]
    _poly(points,col)


def quad(a,b,c,d,col):
    poly([a,b,c,d],col)


def wheel(cx,side,zc,outer,rim_style):
    """A toroidal rubber shoulder surrounding a machined lip and five cast blades."""
    count=20;inner=outer-.187
    cs=[(cos(TAU*k/count),sin(TAU*k/count)) for k in range(count)]
    shape=[(inner,zc*.73),(inner+.012,zc*.94),(inner+.043,zc),
           (outer-.028,zc),(outer-.005,zc*.95),(outer+.001,zc*.73)]
    verts=[(cx+zc0*xx,side*yy,zc+zc0*zz) for yy,zc0 in shape for xx,zz in cs]
    faces=[];colors=[];m=['#282D30','#31373A','#282D30','#30363A','#373B3D']
    for j in range(len(shape)-1):
        for k in range(count):
            f=(j*count+k,j*count+(k+1)%count,(j+1)*count+(k+1)%count,(j+1)*count+k)
            faces.append(f if side<0 else f[::-1]);colors.append(m[j])
    emit(verts,faces,colors)
    def ring(r0,r1,depth,colour):
        for k in range(count):
            x,z=cs[k];u,v=cs[(k+1)%count]
            quad((cx+r0*x,side*depth,zc+r0*z),(cx+r1*x,side*depth,zc+r1*z),
                 (cx+r1*u,side*depth,zc+r1*v),(cx+r0*u,side*depth,zc+r0*v),colour)
    def disk(r,depth,col):
        poly([(cx+r*x,side*depth,zc+r*z) for x,z in cs],col)
    depth=outer+.006;rad=zc*.71
    disk(rad,depth,'#434B4D');ring(rad*.875,rad,depth+.004,'#A8AEAA')
    disk(rad*.54,depth+.006,'#727B7B')
    n=(5,6,5,7)[rim_style]
    for k in range(n):
        a=TAU*k/n+.20
        def polar(r,p,y=0.):
            return (cx+r*cos(p),side*(depth+.012+y),zc+r*sin(p))
        poly([polar(rad*.20,a-.34),polar(rad*.91,a+.01),polar(rad*.89,a+.30),
              polar(rad*.48,a+.24),polar(rad*.23,a+.62)],'#AEB4B2')
        quad(polar(rad*.32,a-.15,.001),polar(rad*.88,a+.015,.001),polar(rad*.86,a+.085,.001),
             polar(rad*.37,a+.01,.001),'#D3D4CA')
    disk(rad*.235,depth+.022,'#899393')
    disk(rad*.135,depth+.023,'#BBC0BB')


def build_car(style):
    group('~car'+str(style))
    paint,shine,shade,darker,lower=PAINTS[style]
    length=(4.48,4.28,4.49,4.52)[style];half=length/2
    width=(.872,.862,.893,.875)[style];tire=(.306,.302,.329,.310)[style]
    axles=((-1.37,1.34),(-1.30,1.29),(-1.35,1.35),(-1.39,1.35))[style]
    body_z=(.808,.844,.906,.803)[style]
    bodytop=[(-half,body_z-.168),(-half+.13,body_z-.086),(-1.75,body_z-.013),
             (-1.15,body_z+.010),(.38,body_z+.026),(1.14,body_z+.013),
             (1.72,body_z-.028),(half-.16,body_z-.09),(half,body_z-.167)]
    width_profile=[(-half,width-.146),(-half+.13,width-.053),(-1.71,width-.008),
                   (-1.28,width),(.12,width-.012),(1.31,width),(1.72,width-.016),
                   (half-.15,width-.055),(half,width-.15)]
    r=tire+.044
    xs=set(x for x,z in bodytop+width_profile)
    for axle in axles:
        for j in range(11):xs.add(round(axle+r*cos(j*pi/10),6))
    xs=sorted(xs)
    def low_y(x):return blend(x,width_profile)
    def top_z(x):return blend(x,bodytop)
    def arch(x):
        d=min(abs(x-a) for a in axles)
        if d<r+.000002:return tire+sqrt(max(0.,r*r-d*d))
        return .245 if style==2 else .227
    def section(x):
        w=low_y(x);lo=arch(x);hi=top_z(x);mid=lo+(hi-lo)*.38
        return [(x,-w*.84,lo),(x,-w*.965,lo+.025),(x,-w,mid),(x,-w*.987,hi-.054),
                (x,-w*.908,hi),(x,-w*.67,hi+.018),(x,w*.67,hi+.018),(x,w*.908,hi),
                (x,w*.987,hi-.054),(x,w,mid),(x,w*.965,lo+.025),(x,w*.84,lo)]
    shell=[section(x) for x in xs];v=[p for row in shell for p in row];f=[];cols=[]
    strips=(lower,shade,paint,paint,shine,shine,shine,paint,paint,shade,lower)
    for j in range(len(xs)-1):
        for k,col in enumerate(strips):
            off=12*j+k;f.append((off,off+1,off+13,off+12));cols.append(col)
        off=j*12;f.append((off,off+12,off+23,off+11));cols.append('#343C40')
    f.append(tuple(range(11,-1,-1)));cols.append(paint)
    last=(len(xs)-1)*12;f.append(tuple(last+k for k in range(12)));cols.append(paint)
    emit(v,[face[::-1] for face in f],cols)
    box(0,0,.161,length*.77,width*1.48,.16,'#343B3D')
    # Four separate profiles produce a sedan, hatchback, utility vehicle and low fastback.
    cfg=(
      (-1.54,-.91,-.66,.32,1.02,1.456),
      (-1.81,-1.37,-1.04,.35,1.07,1.495),
      (-1.80,-1.36,-1.08,.39,1.15,1.635),
      (-1.78,-.99,-.65,.28,1.12,1.440),
    )[style]
    end,rear,qtr,front,wind,height=cfg
    belt=body_z-.001
    roof=[(end,belt+.041),(rear,height-.111),(qtr,height-.035),(-.21,height+.001),
          (front,height-.016),(front+.19,height-.116),(wind,belt+.048)]
    hmax=height-belt;wb=width*.910;wt=(.617,.643,.663,.620)[style]
    def width_z(z):
        return wb+(wt-wb)*max(0.,min(1.,(z-belt)/hmax))
    def sidepoint(x,z,side,off=.0):
        return (x,side*(width_z(z)+off),z)
    for i,((x,z),(u,l)) in enumerate(zip(roof,roof[1:])):
        g=GLASS[0] if i in (0,len(roof)-2) else shine
        for side in (-1,1):
            quad(sidepoint(x,belt,side),sidepoint(x,z,side),sidepoint(u,l,side),sidepoint(u,belt,side),paint)
        # Narrow folded roof edges and the glazed front/rear screens.
        wx=width_z(z);wu=width_z(l);ix=wx-.037;iu=wu-.037
        for side in (-1,1):
            quad((x,side*wx,z),(x,side*ix,z+.018),(u,side*iu,l+.018),(u,side*wu,l),paint)
        quad((x,-ix,z+.018),(x,ix,z+.018),(u,iu,l+.018),(u,-iu,l+.018),g)
        if i in (0,len(roof)-2):
            for frac in (.045,.956):
                xx=x*(1-frac)+u*frac;zz=z*(1-frac)+l*frac+.019;wi=ix*(1-frac)+iu*frac
                aa=.014
                quad((xx-aa,-wi,zz),(xx-aa,wi,zz),(xx+aa,wi,zz),(xx+aa,-wi,zz),'#343D40')
    for s in (-1,1):
        # Side-window outlines, separated by a full-width B pillar.
        def glass_shape(xz,color,off):
            poly([sidepoint(x,z,s,off) for x,z in xz],color)
        zb=belt+.048;midp=-.23 if style!=1 else -.35
        roof_at=lambda x:blend(x,roof)
        back=end+.097;front_bottom=wind-.125
        back_win=[(back,zb),(rear+.035,roof_at(rear+.035)-.050),(qtr,roof_at(qtr)-.043),
                  (midp-.055,roof_at(midp-.055)-.048),(midp-.042,zb)]
        front_win=[(midp+.026,zb),(midp+.02,roof_at(midp+.02)-.047),(front-.014,roof_at(front-.014)-.049),
                   (front+.16,roof_at(front+.16)-.049),(front_bottom,zb+.025),(front_bottom-.013,zb)]
        for pane,c in ((back_win,GLASS[0]),(front_win,GLASS[2])):
            glass_shape(pane,'#344046',.006)
            # Slightly inset windows leave a dark rubber moulding in the painted aperture.
            mx=sum(x for x,z in pane)/len(pane);mz=sum(z for x,z in pane)/len(pane)
            inner=[(mx+(x-mx)*.958,mz+(z-mz)*.905) for x,z in pane]
            glass_shape(inner,c,.010)
            # A narrow, broken reflection at the roof side of the window reads through muted paint.
            if pane is back_win:
                b0,b1,b2=inner[1],inner[2],inner[3]
                glass_shape([b0,b1,b2,(b2[0]-.02,b2[1]-.038),(b1[0],b1[1]-.028)],'@657982',.014)
            else:
                b0,b1,b2=inner[1],inner[2],inner[3]
                glass_shape([b0,b1,b2,(b1[0]-.025,b1[1]-.034),(b0[0]+.02,b0[1]-.02)],'@667A83',.014)
        # Waist-level trim and door shut lines projected onto the bodyside.
        z=belt+.010
        quad(sidepoint(back,z,s,.006),sidepoint(front_bottom,z,s,.006),sidepoint(front_bottom,z+.019,s,.006),
             sidepoint(back,z+.019,s,.006),'#A8AAA1' if style in (0,2) else '#667779')
        for x in (midp-.042,wind-.094):
            w=low_y(x);z=top_z(x)-.06
            for zz,zz2,xa,xb in [(z,.52,x,x+.035),(.52,.33,x+.035,x-.016)]:
                quad((xa,s*(w+.002),zz),(xa+.009,s*(w+.002),zz),(xb+.009,s*(w+.002),zz2),(xb,s*(w+.002),zz2),darker)
        for x in (-.86,.10):
            y=s*(low_y(x)+.008)
            box(x,y,body_z-.115,.16,.032,.031,shade)
            box(x-.005,y+s*.015,body_z-.092,.13,.008,.016,'#B8B8AE')
        # Mirror head and its short black mounting foot.
        mx=front_bottom-.10;y=s*(width*.966)
        rod((mx+.028,s*wb,belt+.079),(mx,y,belt+.101),.037,'#303A3D',6)
        box(mx,y,belt+.095,.178,.134,.080,paint,-s*8)
        box(mx-.086,y,belt+.103,.009,.091,.052,'@849393',-s*8)
        # Bumper markers and wraparound lamp tips.
        for x,l,col in ((-half+.26,.24,'#A84E48'),(half-.27,.31,'#DFDFCA')):
            y=s*low_y(x)*.985
            box(x,y,top_z(x)-.095,l,.018,.049,col,-s*4 if x>0 else s*4)
    # The front and rear fascias are inside the measured length envelope.
    xf=half+.001;xr=-half-.001;grille='#394247';chrome='#B0B3AC'
    def fascia(x,y0,y1,z0,z1,col):
        quad((x,y0,z0),(x,y1,z0),(x,y1,z1),(x,y0,z1),col)
    fascia(xf,-.445,.445,.385,.515,grille)
    for j in range(3):fascia(xf+.006,-.417,.417,.404+.039*j,.414+.039*j,'#778281')
    fascia(xf,-.58,.58,.302,.34,lower)
    fascia(xr,-.57,.57,.331,.357,lower)
    for s in (-1,1):
        # Tapered headlamps; both front and rear stop lamps have separate lenses.
        a,b=s*.41,s*.685
        quad((xf+.005,a,.534),(xf+.005,b,.544),(xf+.005,b,.603),(xf+.005,a,.594),'#E2E4D2')
        fascia(xf+.008,s*.611,s*.661,.555,.574,'#D4B77C')
        fascia(xr-.006,s*.427,s*.689,.495,.610,'#A8423F')
        fascia(xr-.009,s*.494,s*.659,.551,.570,'#D07661')
    if style in (0,3):
        for side in (-1,1):
            a,b=side*.50,side*.65
            quad((xf+.009,a,.34),(xf+.009,b,.355),(xf+.009,b,.408),(xf+.009,a,.395),grille)
            fascia(xf+.011,a,b,.359,.370,'#7B8787')
    elif style==2:
        fascia(xf+.004,-.67,.67,.251,.349,'#454D50')
        fascia(xf+.008,-.35,.35,.265,.294,'#A3A8A3')
        for j in range(6):
            yy=(j-2.5)*.125
            fascia(xf+.013,yy-.011,yy+.011,.414,.513,'#9FA8A5')
    else:
        fascia(xf+.011,-.48,.48,.48,.494,'#54656A')
    # A seam set just inboard of the shoulder gives the bonnet its stamped outline.
    for side in (-1,1):
        pts=[]
        for x in (wind+.065,1.59,half-.24):
            w=low_y(x);zz=top_z(x)+.019
            pts.append((x,side*w*.64,zz+.001))
        for a,b in zip(pts,pts[1:]):
            quad((a[0],a[1]-.008,a[2]),(b[0],b[1]-.008,b[2]),
                 (b[0],b[1]+.008,b[2]),(a[0],a[1]+.008,a[2]),shade)
    for xx in (xf+.009,xr-.010):
        fascia(xx,-.165,.165,.371,.449,'#557086')
    for x in axles:
        for s in (-1,1):
            wheel(x,s,tire,width-.005,style)
    if style==2:
        for s in (-1,1):
            rod((-.96,s*.497,height+.016),(.26,s*.497,height+.037),.023,'#5A6669',7)
            for x in (-.90,.22):box(x,s*.497,height-.001,.09,.055,.046,'#495558')
    if style==1:
        box(-1.40,0,height-.073,.202,1.27,.039,paint)
    if style==3:
        for a,b in ((-.61,-.21),(-.21,.13)):
            za=blend(a,roof)+.024;zb=blend(b,roof)+.024
            quad((a,-.43,za),(a,.43,za),(b,.43,zb),(b,-.43,zb),'@465759')


def hedge():
    group('~hedge')
    rr=Random(4641);n=12;levels=[(.04,.28),(.17,.43),(.38,.49),(.63,.47),(.79,.365),(.88,.20)]
    palette=('#4E644E','#607654','#6D815C','#7E9069','#8C9C72','#596E51')
    v=[];faces=[];cols=[]
    for j,(z,r) in enumerate(levels):
        for k in range(n):
            a=TAU*(k+(j%2)*.29)/n;w=r*rr.uniform(.92,1.045)
            v.append((w*cos(a),w*sin(a)*.985,z+rr.uniform(-.025,.025)))
    for j in range(len(levels)-1):
        for k in range(n):
            a=j*n+k;b=j*n+(k+1)%n;c=b+n;d=a+n
            for tri in ((a,b,d),(b,c,d)):
                faces.append(tri);index=max(0,min(4,int(j*.64+rr.uniform(-.25,1.80))))
                cols.append(palette[index])
    top=len(v);v.append((-.028,.014,.941))
    for k in range(n):
        faces.append(((len(levels)-1)*n+k,(len(levels)-1)*n+(k+1)%n,top));cols.append(palette[rr.choice((2,3,3,4))])
    # Small groups break up the silhouette while retaining the gardener's rounded-square clipping profile.
    for _ in range(42):
        j=rr.randrange(1,6);k=rr.randrange(n);x,y,z=v[j*n+k];a=TAU*k/n
        dx,dy=cos(a),sin(a);tx,ty=-dy,dx;w=rr.uniform(.023,.060);h=rr.uniform(.018,.043)
        base=len(v)
        v.extend([(x+tx*w,y+ty*w,z),(x+dx*w*.50,y+dy*w*.50,z+h),
                  (x-tx*w,y-ty*w,z+h*.4),(x+dx*w*.21,y+dy*w*.21,z-h*.37)])
        faces.extend([(base,base+1,base+3),(base+1,base+2,base+3)])
        tint=max(1,min(4,round(j*.55+rr.uniform(.1,1.3))));cols.extend([palette[tint],palette[max(1,tint-1)]])
    emit(v,faces,cols)
    for x,y in ((.062,.031),(-.056,-.04)):
        rod((x*.3,y*.3,.011),(x,y,.18),.035,'#6D6450',5,r2=.019)
    # The vertical root segment fixes the planting anchor exactly at soil level.
    rod((0.,0.,0.),(0.,0.,.11),.031,'#6D6450',4,r2=.023)


def build():
    hedge()
    for style in range(4):
        build_car(style)
