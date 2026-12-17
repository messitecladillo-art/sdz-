"""Four-storey north wall facing the ball courts. Local coordinates in metres.

P353 establishes the overall rhythm (east is image left). P098/P132
show the projecting stair, opening lights and narrow end windows. P117
establishes the western returns, screens, rainwater pipes and roof frame.
The section through the roof frame, sill dimensions, curtain fullness and
positions of partly screened condensers are inferred from the photographs.
"""
from math import pi, cos, sin

FLOOR=.704
PITCH=4.05
ROOF=FLOOR+4*PITCH
BAYS=tuple(17.90-4.575*i for i in range(10))
PIERS=tuple(BAYS[1+2*i]-4.575/2 for i in range(5))
STAIR=22.09
REAR=-6.15
FRONT=-6.40


def _infill(b,m,left,right,z0,z1):
    """Square-tiled spandrels with a darker tiled plinth."""
    if right-left<.0001 or z1-z0<.0001:return
    for bottom,top,colour in ((z0,min(1.48,z1),'base'),(max(z0,1.48),z1,'tile')):
        if top>bottom:
            b.box((left+right)/2,(FRONT+REAR)/2,(bottom+top)/2,
                  right-left,REAR-FRONT,top-bottom,m[colour])


def _curtains(b,m,x,w,bottom,top,j,level):
    # Shallow folded surfaces between the pane and the room, including
    # gathered curtains at the windows behind the inferred upper hall.
    hall=(1<=level<=2 and x>2)
    if not hall and level not in (0,3):return
    for side in (-1,1):
        part=(.264+.035*((j+level+side)%3) if hall else
              .462-.091*((j+level+side)%4))
        span=(w-.09)*part
        start=x+side*(w/2-.045)
        points=[];faces=[]
        n=max(6,round(span/.047))
        for k in range(n+1):
            xx=start-side*span*k/n
            yy=-6.194+.023*(1 if k%2 else -1)
            points.extend(((xx,yy,bottom+.031+.011*cos(k*1.28)),(xx,yy,top-.024)))
            if k:
                a=2*k
                f=(a-2,a,a+1,a-1)
                faces.append(f if side<0 else f[::-1])
        b.add(points,faces,m['shade'] if hall else m['white'])


def _opening(b,m,x,width,level,index):
    z=FLOOR+level*PITCH
    sill=z+.846
    cut=z+2.242
    light=z+2.498
    head=z+3.105
    left=x-width/2;right=x+width/2
    _infill(b,m,left,right,z,sill)
    _infill(b,m,left,right,cut,light)
    _infill(b,m,left,right,head,z+PITCH)
    panes=1 if index<0 else 4
    for count,base,top in ((panes,sill,cut),(max(1,panes//2),light,head)):
        h=top-base
        for k in range(count):
            cx=left+(k+.5)*width/count
            b.box(cx,-6.306,(base+top)/2,width/count-.045,.012,h-.064,m['glass'])
        for k in range(count+1):
            cx=left+k*width/count
            if k in (0,count):cx+=.019 if k==0 else -.019
            b.box(cx,-6.324,(base+top)/2,.054,.091,h,m['dark'])
        for a in (base+.022,top-.022):
            b.box(x,-6.323,a,width-.04,.09,.044,m['dark'])
        if index>=0:
            _curtains(b,m,x,width,base,top,index,level)
    b.box(x,-6.378,sill-.024,width+.064,.153,.048,m['base'])
    if index>=0:
        # The double stile in the lower sash reads as a strong vertical joint.
        b.box(x+.048,-6.341,(sill+cut)/2,.026,.073,cut-sill-.045,m['dark'])
    if index==9 and level==1:
        for k in range(21):
            b.box(x+(k-10)*width/22,-6.422,(sill+head)/2,.017,.023,head-sill,m['metal'])
        for zz in (sill+.22,cut-.22,light+.27):
            b.box(x,-6.421,zz,width,.034,.024,m['metal'])


def _stair(b,m):
    # The stacked glazed oriel bridges three half-landings, not four
    # identical windows aligned with the classrooms on either side.
    w=3.83;x=STAIR
    bottom=1.874
    _infill(b,m,x-w/2,x+w/2,0,bottom)
    _infill(b,m,x-w/2,x+w/2,bottom+3*PITCH+.638,ROOF)
    b.box(x,-6.169,bottom+6.3,w-.02,.033,12.63,m['shade'])
    for k in range(4):
        z=bottom+PITCH*k
        b.box(x,-6.672,z+.319,w+.106,1.02,.638,m['white'])
        b.box(x,-6.695,z+.017,w+.133,1.017,.034,m['metal'])
        if k==3:break
        low=z+.638;high=z+PITCH
        # Four bays, two intermediate transoms, glazed side returns.
        for j in range(4):
            xx=x+((j+.5)/4-.5)*w
            b.box(xx,-7.109,(low+high)/2,w/4-.046,.012,high-low-.06,m['glass'])
        for j in range(5):
            b.box(x+(j/4-.5)*w,-7.115,(low+high)/2,.066,.102,high-low,m['dark'])
        for sign in (-1,1):
            xx=x+sign*(w/2-.025)
            b.box(xx,-6.649,(low+high)/2,.018,.894,high-low-.042,m['glass'])
            b.box(xx,-6.414,(low+high)/2,.076,.072,high-low,m['dark'])
        for rise in (.038,1.105,2.259,high-low-.038):
            b.box(x,-7.122,low+rise,w+.046,.106,.067,m['dark'])
            for sign in (-1,1):
                b.box(x+sign*(w/2-.018),-6.649,low+rise,.079,.895,.068,m['dark'])
        for j in range(25):
            b.box(x+(j-12)*.148,-7.021,low+.496,.019,.027,.99,m['metal'])
        b.box(x,-7.02,low+.988,w-.1,.037,.039,m['metal'])
        for lift in (0,.75):
            b.tube((x-1.75,-6.696,low+.065+lift),
                   (x+1.75,-6.696,low+2.488+lift),.026,m['metal'],7)
    # Grille in the plinth below the projecting stair.
    b.box(x,-6.415,.515,1.39,.035,.66,m['shade'])
    for i in range(7):b.box(x,-6.445,.248+.088*i,1.395,.045,.017,m['metal'])


def _condenser(b,m,x,z,drain):
    """Bracket-mounted outdoor unit, beside the opening rather than in it."""
    b.box(x,-6.666,z,.891,.408,.573,m['white'])
    b.box(x+.318,-6.873,z+.081,.155,.019,.206,m['metal'])
    for side in (-1,1):
        xx=x+side*.292
        b.box(xx,-6.634,z-.317,.048,.562,.047,m['metal'])
        b.tube((xx,-6.423,z-.566),(xx,-6.869,z-.327),.017,m['metal'],5)
    cx=x-.101
    b.tube((cx,-6.865,z),(cx,-6.892,z),.223,m['shade'],22)
    b.tube((cx,-6.891,z),(cx,-6.911,z),.067,m['metal'],10)
    for k in range(9):
        a=k*pi/9
        dx=.218*cos(a);dz=.218*sin(a)
        b.tube((cx-dx,-6.905,z-dz),(cx+dx,-6.905,z+dz),.0047,m['metal'],4)
    for radius in (.142,.217):
        ring=[(cx+radius*cos(j*pi/8),-6.91,z+radius*sin(j*pi/8)) for j in range(16)]
        for a,d in zip(ring,ring[1:]+ring[:1]):b.tube(a,d,.006,m['metal'],4)
    s=1 if drain>x else -1
    conduit=[(x+s*.419,-6.698,z-.12),(x+s*.505,-6.566,z-.297),
             ((x+s*.52+drain)/2,-6.47,z-.392),(drain,-6.478,z-.32)]
    for a,d in zip(conduit,conduit[1:]):b.tube(a,d,.017,m['shade'],6)


def _structure(b,m):
    # P353: five vertical blue-grey fins. Their narrow horizontal joints
    # repeat the band below the transom on each floor.
    for x in PIERS:
        b.box(x,-6.69,8.184,1.641,.598,16.306,m['band'])
        b.box(x,-6.687,16.363,1.70,.65,.069,m['base'])
        for k in range(4):
            z=FLOOR+k*PITCH+2.373
            for dz in (-.07,.07):
                b.box(x,-6.994,z+dz,1.645,.018,.022,m['shade'])
    for x in (19.812,6.461,-11.783,-27.985):
        b.tube((x,-6.498,.057),(x,-6.498,16.65),.064,m['white'],12)
        b.tube((x,-6.498,16.591),(x,-6.498,16.728),.102,m['white'],10)
        b.tube((x,-6.506,16.632),(x,-6.224,16.632),.071,m['white'],10)
        for level in range(8):
            z=.44+2.026*level
            b.tube((x,-6.498,z),(x,-6.498,z+.038),.077,m['metal'],8)
            b.box(x,-6.426,z+.017,.143,.077,.052,m['metal'])
    for level in range(4):
        z=FLOOR+.471+level*PITCH
        _condenser(b,m,18.99-(.235 if level==3 else 0),z,19.812)
    for k in (2,3,4):
        x=PIERS[k]+1.201
        b.tube((x-.336,-6.475,.27),(x-.336,-6.475,14.584),.026,m['shade'],6)
        for level in ((1,2,3) if k!=3 else (1,3)):
            _condenser(b,m,x,FLOOR+.452+level*PITCH,x-.336)


def _eaves(b,m):
    # The pergola starts over the glazed stair and finishes on the west
    # end wall. The stepped ends and hollow strip are visible in P098/117.
    west,east=-29.887,22.50
    mid=(west+east)/2;length=east-west
    b.box(0,-6.291,ROOF+.083,59.786,.312,.166,m['tile'])
    b.box(0,-6.382,ROOF+.183,59.775,.298,.057,m['base'])
    b.box(mid,-7.885,18.474,length,.36,.548,m['tile'])
    b.box(mid,-7.922,18.765,length,.365,.051,m['metal'])
    b.box(mid,-7.885,18.189,length,.312,.035,m['shade'])
    # Cross-beams only project to the north of the roof. The main roof is
    # supplied by the surrounding building, with no second slab over it.
    for j in range(12):
        x=west+.157+(length-.314)*j/11
        b.box(x,-6.305,17.544,.227,.27,1.295,m['tile'])
        b.box(x,-7.02,18.41,.235,1.77,.322,m['white'])
        b.box(x,-7.02,18.242,.221,1.746,.021,m['base'])
    for x in (west+.138,east-.138):
        b.box(x,-7.014,18.477,.272,1.751,.534,m['tile'])
    b.box(west+.119,-7.034,17.60,.222,1.735,1.274,m['band'])
    # The round loudspeaker in the shadow of the eastern return, P098.
    x=east-1.04
    b.box(x,-7.42,18.102,.131,.14,.38,m['metal'])
    b.tube((x,-7.28,17.931),(x,-7.617,17.871),.16,m['shade'],14)
    b.tube((x,-7.584,17.877),(x,-7.694,17.858),.242,m['metal'],18)
    b.tube((x,-7.692,17.858),(x,-7.71,17.855),.211,m['shade'],18)
    b.tube((x,-7.696,17.858),(x,-7.734,17.852),.047,m['metal'],8)


def make(b,m):
    """Append north-elevation parts to the caller's local batch, unrotated."""
    # The two narrow slots flank the broad rectangular windows. Each entry
    # below is a real aperture, so the caller's rooms can be seen through it.
    windows=[(x,3.177,i) for i,x in enumerate(BAYS)]
    windows.extend(((25.242,.703,-1),(-27.217,.628,-2)))
    spans=[(x-w/2,x+w/2,i) for x,w,i in windows]
    spans.append((STAIR-1.915,STAIR+1.915,-3))
    cursor=-29.90
    for left,right,i in sorted(spans):
        _infill(b,m,cursor,left,0,ROOF)
        if i!=-3:
            _infill(b,m,left,right,0,FLOOR)
            for j in range(4):_opening(b,m,(left+right)/2,right-left,j,i)
        cursor=right
    _infill(b,m,cursor,29.90,0,ROOF)
    for j in range(4):
        z=FLOOR+j*PITCH
        for left,right in ((-29.9,STAIR-1.916),(STAIR+1.916,29.9)):
            b.box((left+right)/2,-6.41,z+2.371,right-left,.021,.233,m['band'])
            b.box((left+right)/2,-6.407,z+.178,right-left,.018,.021,m['base'])
    # Recessed west-end gallery. The outer strip is left visible past the
    # last blue fin and reads as an alternating series of dark bays.
    for j in range(4):
        z=FLOOR+j*PITCH
        b.box(-29.098,-6.406,z+1.983,1.082,.018,3.446,m['shade'])
        b.box(-29.099,-6.535,z+.14,1.37,.267,.293,m['tile'])
    b.box(-29.772,-6.536,8.455,.254,.278,16.895,m['tile'])
    # P098 and P353 show two low openings in the plinth. Offset the east
    # lintel from the projecting condenser and its bracket.
    for x in (BAYS[0]-.846,BAYS[3]):
        b.box(x,-6.413,.59,2.37,.032,1.141,m['shade'])
        b.box(x,-6.641,1.231,2.695,.54,.129,m['tile'])
        for side in (-1,1):b.box(x+side*1.219,-6.59,.577,.116,.441,1.154,m['base'])
        for j in range(4):b.box(x,-6.44,.307+j*.181,2.357,.029,.023,m['dark'])
    _stair(b,m)
    _structure(b,m)
    _eaves(b,m)
    return {'北面排窗开间':len(BAYS),'外露凸柱':len(PIERS),'玻璃楼梯窗':3,
            '空调室外机':12,'北挑架开间':11,'立面跨度':59.8}
