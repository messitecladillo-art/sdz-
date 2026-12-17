"""来秀楼南入口的露天折返梯。校园平面米，北为 -y。"""
from math import ceil, hypot


def _section(b, profile, y0, y1, material):
    """Extrude an x/z polygon through the stair width with outward-oriented faces."""
    ring = list(profile)
    area = sum(x*z1-x1*z for (x,z),(x1,z1) in zip(ring,ring[1:]+ring[:1]))
    if area < 0:
        ring.reverse()
    n = len(ring)
    verts = [(x,y,z) for y in (y0,y1) for x,z in ring]
    faces = [tuple(range(n)),tuple(reversed(range(n,2*n)))]
    for i in range(n):
        j = (i+1)%n
        faces.append((j,i,n+i,n+j))
    b.add(verts,faces,material)


def _band(b,points,y,thickness,under,over,material):
    for (x0,z0),(x1,z1) in zip(points,points[1:]):
        _section(b,[(x0,z0+under),(x1,z1+under),(x1,z1+over),(x0,z0+over)],
                 y-thickness/2,y+thickness/2,material)


def _draw_treads(b,m,x0,x1,y0,y1,z0,z1,count):
    # The slab underside is inclined. Each stone finish has a real nosing,
    # granite riser, and twin non-slip inlays recessed into its top face.
    dx = (x1-x0)/count
    dz = (z1-z0)/count
    direction = 1 if dx>0 else -1
    width = y1-y0
    topstone = .033
    steps = [(x0,z0-.002)]
    for i in range(count):
        start,end = x0+i*dx,x0+(i+1)*dx
        high = z0+(i+1)*dz
        steps.extend([(start,high-topstone),(end,high-topstone)])
        run = abs(dx)
        b.box((start+end)/2-direction*.012,(y0+y1)/2,high-topstone/2,
              run+.022,width-.005,topstone,m['stone'])
        # The rear edge of the facing sits underneath the tread nosing.
        b.box(start-direction*.006,(y0+y1)/2,high-(dz+topstone)/2,
              .013,width-.025,dz-topstone,m['stone'])
        for setback in (.052,.081):
            b.box(start+direction*setback,(y0+y1)/2,high+.0005,
                  .0065,width-.18,.0015,m['dark'])
    steps.extend([(x1,z1-.25),(x0,max(.012,z0-.25))])
    _section(b,steps,y0,y1,m['ivory'])


def _landing(b,m,x0,x1,y0,y1,top,terminal=False):
    # The slab meets the flight across its entire width. The first floor's apron
    # is shallow enough to bed onto the existing courtyard paving.
    depth = min(.215,top-.044)
    b.box((x0+x1)/2,(y0+y1)/2,top-depth/2-.032,
          x1-x0,y1-y0,depth,m['ivory'])
    ny = max(1,round((y1-y0)/.85))
    nx = max(1,round((x1-x0)/1.10))
    for i in range(nx):
        for j in range(ny):
            x = x0+(x1-x0)*(i+.5)/nx
            y = y0+(y1-y0)*(j+.5)/ny
            b.box(x,y,top-.016,(x1-x0)/nx-.002,(y1-y0)/ny-.002,.032,m['stone'])
    if terminal:
        # Expansion strip where the independently cast stair joins the gallery.
        b.box((x0+x1)/2,y0+.042,top+.0005,x1-x0-.12,.011,.0015,m['steel'])


def _handrail(b,m,profile,y):
    # The photographed guards have a masonry parapet and a short raised metal rail.
    # Landings and slopes share their breakpoints, including the two short flats.
    pipe_radius = .027
    rail_lift = .133
    for (x0,z0),(x1,z1) in zip(profile,profile[1:]):
        b.tube((x0,y,z0+rail_lift),(x1,y,z1+rail_lift),pipe_radius,m['steel'],12)
    posts = [profile[0]]
    for (x0,z0),(x1,z1) in zip(profile,profile[1:]):
        n = max(1,ceil(hypot(x1-x0,z1-z0)/1.20))
        posts.extend((x0+(x1-x0)*i/n,z0+(z1-z0)*i/n) for i in range(1,n+1))
    for x,z in posts:
        b.tube((x,y,z-.018),(x,y,z+rail_lift),.014,m['steel'],8)
        b.box(x,y,z+.003,.056,.050,.009,m['steel'])


def _parapet(b,m,profile,y,thick,plinth=True,rail=True):
    """Profile is measured at the top surface of the visible light-coloured coping."""
    for (x0,t0),(x1,t1) in zip(profile,profile[1:]):
        _section(b,[(x0,.08),(x1,.08),(x1,t1-.067),(x0,t0-.067)],
                 y-thick/2,y+thick/2,m['blue'])
    # White porcelain trim and a projective stone cap. Small returned drip below.
    _band(b,profile,y,thick+.022,-.158,-.085,m['ivory'])
    _band(b,profile,y,thick+.088,-.067,0,m['ivory'])
    for sign in (-1,1):
        _band(b,profile,y+sign*(thick/2+.022),.013,-.071,-.065,m['dark'])
    if plinth:
        x0,x1=profile[0][0],profile[-1][0]
        top=1.103;bottom=.10
        n=max(1,round((x1-x0)/1.12))
        w=(x1-x0)/n
        for i in range(n):
            xc=x0+(i+.5)*w
            for sign in (-1,1):
                b.box(xc,y+sign*(thick/2+.014),(top+bottom)/2,
                      w-.005,.029,top-bottom,m['base'])
        b.box((x0+x1)/2,y,top+.013,x1-x0,thick+.069,.027,m['base'])
    if rail:
        _handrail(b,m,profile,y)


def _cross_guard(b,m,x,y0,y1,floor,west=False):
    """A return wall, leaving a full-width clear opening towards the gallery."""
    top=floor+.95
    w=.208
    b.box(x,(y0+y1)/2,(.09+top-.066)/2,w,y1-y0,top-.156,m['blue'])
    b.box(x,(y0+y1)/2,top-.033,w+.074,y1-y0+.03,.066,m['ivory'])
    if west:
        b.box(x,(y0+y1)/2,.596,w+.039,y1-y0,.99,m['base'])
    b.tube((x,y0+.02,top+.133),(x,y1-.02,top+.133),.027,m['steel'],12)
    n=max(1,ceil((y1-y0)/1.18))
    for i in range(n+1):
        y=y0+.035+(y1-y0-.07)*i/n
        b.tube((x,y,top-.01),(x,y,top+.133),.014,m['steel'],8)


def make(b,m):
    """Append the complete open-air staircase to a streetlife.Parts builder."""
    floor0,floor1=.12,4.07
    rise=(floor1-floor0)/24
    turn=floor0+8*rise
    mid=turn+7*rise
    # Outer edge of the anterior run gives the foreground descending profile.
    west=121.70
    front_w,front_e=125.91,129.37
    low=131.21
    # Northern run: two rising flights, separated by the short visible landing.
    back_w,half_w,half_e,top_w,top_e=125.95,129.10,130.82,134.55,137.65
    back_y0,back_y1=221.59,224.13
    front_y0,front_y1=224.13,225.94
    _landing(b,m,front_e,low,front_y0,front_y1,floor0)
    _draw_treads(b,m,front_e,front_w,front_y0,front_y1,floor0,turn,8)
    _landing(b,m,west,front_w,front_y0,front_y1,turn)
    _landing(b,m,west,back_w,back_y0,back_y1,turn)
    _draw_treads(b,m,back_w,half_w,back_y0,back_y1,turn,mid,7)
    _landing(b,m,half_w,half_e,back_y0,back_y1,mid)
    _draw_treads(b,m,half_e,top_w,back_y0,back_y1,mid,floor1,9)
    _landing(b,m,top_w,top_e,220.05,back_y1,floor1,terminal=True)
    # Three elevations of the parapets follow the actual saw-tooth silhouette.
    guard=.964
    front=[(west,turn+guard),(front_w,turn+guard),(front_e,floor0+guard+.065),(low,floor0+guard+.065)]
    back=[(124.28,turn+guard),(back_w,turn+guard),(half_w,mid+guard),
          (half_e,mid+guard),(top_w,floor1+guard),(top_e,floor1+guard)]
    backboard=224.16
    _parapet(b,m,front,225.943,.206)
    _parapet(b,m,back,backboard,.232)
    # The narrow ivory belt remains horizontal behind the rising upper flight.
    b.box((124.35+top_e)/2,backboard+.125,turn+.845,top_e-124.35,.021,.054,m['ivory'])
    backnorth=[(west,turn+guard),(back_w,turn+guard),(half_w,mid+guard),
               (half_e,mid+guard),(top_w-.075,floor1+guard)]
    _parapet(b,m,backnorth,back_y0,.195,plinth=False)
    _cross_guard(b,m,west,back_y0,front_y1,turn,west=True)
    _cross_guard(b,m,top_e,220.16,back_y1,floor1)
    # Small free-standing grip inside the upper landing turn; wall ends before
    # the gallery instead of putting a guard across the route.
    b.tube((top_w+.03,220.26,floor1+.95),(top_w+.03,back_y0-.03,floor1+.95),
           .032,m['steel'],12)
    for y in (220.30,back_y0-.09):
        b.tube((top_w+.03,y,floor1),(top_w+.03,y,floor1+.95),.023,m['steel'],10)
        b.box(top_w+.03,y,floor1+.009,.100,.080,.018,m['steel'])
    # Photo 14: continuous square tiles above the stone plinth.
    # Drain openings in the plinth side face, at paving level.
    for x in (122.44,125.50,129.00):
        y=225.943+.206/2+.032
        b.box(x,y,.214,.128,.008,.042,m['dark'])
        for dx in (-.035,0,.035):
            b.box(x+dx,y+.006,.214,.009,.007,.042,m['steel'])
