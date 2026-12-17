"""South access galleries of Laixiu, based on the 2021 municipal photos 14 and 15.

Coordinates are site east/south/metres. Pass a streetlife.Parts accumulator and
the facade material dictionary to make(). The freestanding portal is separate.
"""
from math import ceil


def make(b, m):
    west, east = 81.265, 140.799
    rear, front = 217.79, 220.05
    gallery = 92.20
    core_left, core_right = 83.02, 88.22
    bridge_wall = 136.73
    ivory, steel = m['ivory'], m['steel']
    blue, stone, base = m['blue'], m['stone'], m['base']
    floors = [.12] + [3.84 * j + .23 for j in range(1, 5)]
    axes = [92.20, 97.02, 101.84, 106.66, 111.48, 116.30,
            121.12, 125.94, 130.76, 133.99, 138.08, 140.585]

    def box(x0, x1, y0, y1, z0, z1, mat):
        b.box((x0+x1)/2, (y0+y1)/2, (z0+z1)/2,
              x1-x0, y1-y0, z1-z0, mat)

    def rail(x0, x1, y0, y1, foot, height, open_rail=False):
        """Welded rounds on discrete feet; open steel guards at stair landings."""
        length = ((x1-x0)**2+(y1-y0)**2)**.5
        count = max(1, ceil(length / (1.06 if open_rail else 1.38)))
        for i in range(count+1):
            u = i / count
            x, y = x0+(x1-x0)*u, y0+(y1-y0)*u
            b.tube((x,y,foot), (x,y,foot+height), .018, steel, 8)
        for z, radius in [(foot+height,.025)] + (
                [(foot+.13,.016)] if open_rail else []):
            b.tube((x0,y0,z), (x1,y1,z), radius, steel, 10)
        if open_rail:
            bars = ceil(length/.125)
            for j in range(1,bars):
                u = j / bars
                x, y = x0+(x1-x0)*u, y0+(y1-y0)*u
                b.tube((x,y,foot+.13), (x,y,foot+height), .009, steel, 6)

    def parapet(x0, x1, z, surf):
        box(x0,x1,219.77,219.94,z,z+.93,surf)
        box(x0,x1,219.75,219.965,z+.93,z+.973,surf)
        rail(x0+.035,x1-.035,219.864,219.864,z+.973,.14)

    def flight(x0, x1, y0, y1, bottom, top):
        """Sawtooth top and continuous sloping soffit, both closed at the ends."""
        n = ceil((top-bottom)/.18)
        run, rise = (x1-x0)/n, (top-bottom)/n
        outline = [(x0,bottom-.13), (x1,top-.13), (x1,top)]
        for i in range(n-1,-1,-1):
            outline.extend([(x0+i*run,bottom+(i+1)*rise),
                            (x0+i*run,bottom+i*rise)])
        if x1 < x0:
            outline.reverse()
        k = len(outline)
        vertices = [(x,y,z) for y in (y0,y1) for x,z in outline]
        faces = [tuple(range(k)),tuple(reversed(range(k,2*k)))]
        faces.extend((j,k+j,k+(j+1)%k,(j+1)%k) for j in range(k))
        b.add(vertices,faces,stone)

    # Ground-level arcade stays open. The stairwell needs holes in its slabs.
    box(west,east,rear,front,.015,floors[0],m['floor'])
    for j,z in enumerate(floors[1:],1):
        box(core_right-.28,east-.008,rear,front-.035,z-.24,z,ivory)
        box(core_right-.28,east,rear+.015,front-.07,z,z+.015,m['floor'])
        box(core_left-.02,core_right-.28,219.70,front,z-.24,z,ivory)
        # Continuously visible fascia below the balcony guard; all courses are warm white.
        box(gallery,east+.009,219.84,front,z-.29,z-.012,ivory)
        # The south side of the exterior second-floor stair is its arrival opening.
        ranges = [(gallery,134.30),(137.80,east)] if j==1 else [(gallery,bridge_wall)]
        for lo,hi in ranges:
            parapet(lo,hi,z,ivory)
        rail(core_right+.03,gallery-.18,219.87,219.87,z+.012,1.04,True)

    # Pilasters have a narrow projection ahead of the wall and a transverse beam
    # at each floor. The discontinuous side joints articulate the tiled fronts.
    for x in axes:
        box(x-.205,x+.205,219.54,front-.022,.12,18.60,ivory)
        box(x-.18,x+.18,front-.027,front-.008,.12,3.78,base)
        box(x-.228,x+.228,219.518,front,.12,.38,base)
        for z in floors[1:]:
            box(x-.216,x+.216,219.511,front+.015,z-.303,z+.032,ivory)
            box(x-.152,x+.152,rear,219.55,z-.37,z-.225,ivory)
    # Stand the upper supports proud of the recessed infill and keep sky between them.
    box(core_right+.02,east,219.37,219.515,17.94,18.48,ivory)
    box(core_right+.02,east,219.34,219.53,18.48,18.54,ivory)
    rail(core_right+.09,bridge_wall-.06,219.435,219.435,18.54,.17)
    bar_count = round((bridge_wall-core_right)/.26)
    for k in range(1,bar_count):
        x = core_right+(bridge_wall-core_right)*k/bar_count
        box(x-.017,x+.017,219.414,219.455,18.54,18.71,ivory)
    for x in [core_right+.17] + axes:
        box(x-.205,x+.205,219.54,220.023,18.58,19.40,ivory)

    # Closed bridge-end front wall in the two upper rows; the storey below is
    # recessed/open in photo 15. The deck is unobstructed at its eastern edge.
    for z in floors[3:]:
        box(bridge_wall,east-.016,219.53,219.93,z-.245,z+3.61 if z==floors[3] else 18.72,ivory)
        box(bridge_wall,east,219.92,219.948,z+.755,z+.791,blue)
        box(bridge_wall,east,219.92,219.948,z+.819,z+.843,blue)
    parapet(bridge_wall,east,floors[2],ivory)

    # West stair head and projecting landings. The near cheek hides most of the
    # dogleg flight in the photograph; the west end of each half landing is open.
    box(core_left,core_right,219.735,219.987,.12,18.25,ivory)
    box(core_left,core_right,219.985,220.012,.12,1.02,base)
    box(core_left,core_left+.14,rear,218.12,.12,18.25,ivory)
    box(core_left,core_left+.14,219.51,219.76,.12,18.25,ivory)
    landing_levels = []
    for j,z in enumerate(floors):
        if j:
            box(core_left,core_right,219.982,220.016,z-.10,z-.054,base)
            box(core_left,core_right,219.982,220.012,z+.035,z+.065,base)
        if j == 4:
            break
        upper = floors[j+1]
        mid = (z+upper)/2
        landing_levels.append(mid)
        flight(core_right-.34,core_left+.65,rear+.03,218.68,z,mid)
        flight(core_left+.65,core_right-.34,218.78,219.65,mid,upper)
        box(core_left,core_left+.67,rear+.03,219.66,mid-.16,mid,stone)
        box(core_right-.35,core_right+.06,rear+.03,219.68,z-.095,z,stone)
    box(core_right-.35,core_right+.06,rear+.03,219.68,floors[4]-.095,floors[4],stone)
    flight(core_right-.34,core_left+.65,rear+.03,218.68,floors[4],18.26)
    box(core_left,core_left+.67,rear+.03,219.66,18.10,18.26,stone)
    for z in landing_levels + [18.26]:
        box(west,core_left+.18,218.44,front,z-.22,z,ivory)
        rail(west+.075,core_left-.04,219.933,219.933,z,.88,True)
        rail(west+.075,west+.075,218.52,219.933,z,.88,True)
        rail(west+.075,core_left-.04,218.52,218.52,z,.88,True)
    box(core_left,core_right,219.70,front,18.24,18.36,ivory)

    # Wide, thin slab with a tapered section, projecting 1.60 m beyond columns.
    section = [(rear,19.29),(220.03,19.29),(221.26,19.40),(221.644,19.49),
               (221.644,19.605),(rear,19.605)]
    k=len(section)
    vs=[(x,y,z) for x in (west,east) for y,z in section]
    faces=[tuple(reversed(range(k))),tuple(range(k,2*k))]
    faces.extend((i,(i+1)%k,k+(i+1)%k,k+i) for i in range(k))
    b.add(vs,faces,ivory)
    box(west,east,221.625,221.65,19.535,19.57,base)
    for x in axes[1:-1]:
        b.tube((x,220.78,19.342),(x,220.78,19.355),.069,steel,14)
        b.tube((x,220.78,19.339),(x,220.78,19.343),.048,m['paper'],12)
