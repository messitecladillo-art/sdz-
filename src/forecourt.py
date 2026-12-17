"""新民西路南门前场。取材于丹阳市融媒体中心2021年校庆照片08。

采用与 gate.py 相同的局部坐标，+y 指向街道。彩旗和道路设施为
校庆照片所见时点的布置。几何、色彩和材质均可随校园工程离线导出。
"""
import base64
from math import pi, sin
from random import Random
import zlib

from campus import at, ball, box, cyl, group, place, poly, rod


PAINT = '#DAAF53'
GROUND = '#7E8078'
XMIN, XMAX, YMIN, YMAX = -6.75, 8.15, 4.55, 22.45


def _clip(vertices, axis, edge, greater):
    clipped = []
    for first, last in zip(vertices[-1:] + vertices[:-1], vertices):
        first_in = first[axis] >= edge if greater else first[axis] <= edge
        last_in = last[axis] >= edge if greater else last[axis] <= edge
        if first_in != last_in:
            u = (edge - first[axis]) / (last[axis] - first[axis])
            clipped.append(tuple(a + (b - a) * u for a, b in zip(first, last)))
        if last_in:
            clipped.append(last)
    return clipped


def _clipped_stripe(intercept, direction, width, height):
    # A stripe is clipped as a polygon, so its two mitres actually meet the border.
    run = 24.0
    dy = direction * run
    thick = width * .7071
    pts = [(-run, intercept - dy - thick), (run, intercept + dy - thick),
           (run, intercept + dy + thick), (-run, intercept - dy + thick)]
    for axis, edge, greater in [(0, XMIN, True), (0, XMAX, False),
                                (1, YMIN, True), (1, YMAX, False)]:
        pts = _clip(pts, axis, edge, greater)
    if len(pts) > 2:
        poly([(x, y, height) for x, y in pts], PAINT)


# 32 by 32 lettering stencils. One character is stamped per metre-long slug of paint.
_ROAD_TYPE = (
    'eNpt0bFqwzAQBuBfUZE7CLmjBkP6CB41lPhV5Gbo6jeIQiFjnslZuvQhqtIXyOihoP5nJ1CaHnzIpxPcWQIk'
    '/KzxPrjGh+roB33wEcbna+2xLudAG4e2tmgNwWEA94RmLiqpMReO35YaerIYglXne4uMm3igMPfZ5QYDT0'
    'TxUab4XqZ+nyC2QomS+z2dUo7ik3raYhQvX/SG8dkxt2qMDYUuxaFDjP62vaHqsrrFupRMI/8SGBLQ0ylBc'
    'QZNFWtipUaAM/3WlTIJ/FOb9/7GSrO/Tla/wqoDnDIwXfmm6W4egGrOUpfM2fLGIvIdMu84G1mZ05KLJY/'
    'XvGbbNe8z7MrUrmUuvtklfgDabIOA')


def road_markings():
    group('南门前场 · 消防车道与禁停黄格')
    # Only the entrance apron, between the broken kerbs. The remainder of 新民西路
    # is laid out in land.py. This apron gently widens towards the street.
    apron = [(-5.91, 1.7), (7.27, 1.7), (9.04, 6.55), (9.66, 8.27),
             (-7.81, 8.27), (-6.53, 5.45)]
    poly([(x, y, .069) for x, y in apron], GROUND)
    for direction in (-1, 1):
        for k in range(-4, 12):
            _clipped_stripe(k * 3.31 + .47, direction, .127,
                            .0718 if direction == 1 else .071)
    mid_x, mid_y = (XMIN + XMAX) * .5, (YMIN + YMAX) * .5
    for x in (XMIN, XMAX):
        box(x, mid_y, .0719, .153, YMAX - YMIN + .14, .001, PAINT)
    for y in (YMIN, YMAX):
        box(mid_x, y, .072, XMAX - XMIN, .145, .001, PAINT)

    stencil = zlib.decompress(base64.b64decode(_ROAD_TYPE))
    for glyph in range(4):
        for row in range(32):
            start = None
            bits = int.from_bytes(stencil[glyph * 128 + row * 4:glyph * 128 + row * 4 + 4], 'big')
            for col in range(33):
                filled = col < 32 and bits & (1 << (31 - col))
                if filled and start is None:
                    start = col
                elif not filled and start is not None:
                    x0 = .59 + start * .038
                    x1 = .59 + col * .038
                    y0 = 6.63 + 1.91 * glyph + row * .049
                    poly([(x0, y0, .074), (x1, y0, .074),
                          (x1, y0 + .049, .074), (x0, y0 + .049, .074)], '#E0B957')
                    start = None


def roof_flags():
    group('南门前场 · 檐顶校庆小旗')
    # Rectangular pieces of light cloth, partly furled against the hoist.
    # The shaded facets come from folds in the cloth itself.
    fabric = [
        ('#E24346', '#CF373C'), ('#DE4780', '#BE3369'), ('#259BBE', '#1C88A8'),
        ('#63B949', '#52A53C'), ('#C8365E', '#B52D4F'), ('#DE4348', '#C53740'),
        ('#70BF47', '#59AA3B'), ('#36AEC4', '#2999AD'), ('#BF4359', '#A53649'),
        ('#DF5788', '#C44776'), ('#E8C94A', '#C9AC3A'), ('#E64D45', '#CA3C36'),
        ('#D33E47', '#B7333C'), ('#EC5949', '#CD453C')]
    rng = Random(710)
    for i, colors in enumerate(fabric):
        x = -9.75 + i * 1.566 + rng.uniform(-.07, .07)
        y = 1.58 + rng.uniform(-.11, .13)
        top = rng.uniform(9.40, 9.78)
        lean = rng.uniform(.04, .23)
        cyl(x, y, 7.91, .058, .09, '#92978D', 10)
        rod((x, y, 7.95), (x + lean, y + .052, top + .035), .019, '#CDD0BD', 7, .012)
        height = rng.uniform(.68, .89)
        width = rng.uniform(.49, .68)
        # Narrower flags are turned edge-on to the road in the reference.
        facing = (.41 if i in (2, 4, 8, 12) else .80) + rng.uniform(-.10, .08)
        phase = rng.uniform(0, 2*pi)

        def point(u, v):
            z = top - height * v
            mast_x = x + lean * (z - 7.95) / (top + .035 - 7.95)
            ruffle = sin(2*pi*u + phase + .62*v)
            return (mast_x + u*width*facing + .07*u*v,
                    y + .05 + u*width*(1-facing) + .108*ruffle*u + .055*u*v,
                    z - .27*u + .075*ruffle*u + .08*u*v)

        for j in range(6):
            for k in range(4):
                u0, u1 = j/6, (j+1)/6
                v0, v1 = k/4, (k+1)/4
                strip = colors[1] if j == 2 and k in (1, 2, 3) else colors[0]
                p0, p1, p2, p3 = point(u0,v0), point(u1,v0), point(u1,v1), point(u0,v1)
                poly([p0, p1, p2], strip)
                poly([p0, p2, p3], strip)
        rod(point(0,0), point(0,1), .013, colors[1], 5)


def edge_rail(x, y0, count):
    length = 2.64
    ivory, blue = '#D7D9CB', '#627888'
    for bay in range(count):
        a, b = y0 + bay*length, y0 + (bay+1)*length
        rod((x,a,.97),(x,b,.97),.031,ivory,7)
        rod((x,a,.25),(x,b,.25),.022,ivory,6)
        for i in range(1,10):
            y = a + i * length/10
            rod((x,y,.245),(x,y,.415),.012,blue,5)
            rod((x,y,.415),(x,y,.946),.014,ivory,5)
    for j in range(count+1):
        y = y0 + j*length
        box(x,y,.078,.32,.41,.054,'#343932')
        box(x,y,.132,.15,.27,.061,'#51574F')
        rod((x,y,.19),(x,y,.99),.029,ivory,8)
        ball(x,y,1.00,.043,.043,.045,ivory,8)


def portable_barrier():
    # A short yellow wheeled A-frame in the photo is parked off the east driving lane.
    yellow, black = '#D9AB36', '#3D4038'

    def stripe_rod(start,end,r):
        for u, v, color in ((0,.26,yellow),(.26,.41,black),(.41,.62,yellow),
                            (.62,.75,black),(.75,1,yellow)):
            a = tuple(k+(l-k)*u for k,l in zip(start,end))
            b = tuple(k+(l-k)*v for k,l in zip(start,end))
            rod(a,b,r,color,8)

    with at(8.05,10.13,0,23):
        length = 3.42
        stripe_rod((0,0,1.03),(length,0,1.03),.065)
        for side in (-1,1):
            stripe_rod((0,side*.34,.192),(length,side*.34,.192),.049)
            for k in (0,1,2):
                x = k*length/2
                stripe_rod((x, side*.34, .194),(x, 0, 1.025),.042)
                if k < 2:
                    rod((x,side*.34,.20),(x+length/2,0,1.018),.021,yellow,6)
                if k in (0,2):
                    rod((x,side*.34-.034,.126),(x,side*.34+.034,.126),.065,black,8)


def roadside():
    group('南门前场 · 路侧护栏与灯柱')
    edge_rail(-7.26,4.63,4)
    edge_rail(11.52,4.85,3)
    # July 2021 oblique view shows grey stone spheres near the portable
    # rail ends. The precise spacing is estimated, outside the walk-in line.
    for x in (-10.89,-7.32):
        cyl(x,15.69,.078,.263,.086,'#838379',20,.223)
        cyl(x,15.69,.164,.185,.068,'#99988B',18,.16)
        ball(x,15.69,.434,.267,.267,.267,'#A5A8A5',18)
    portable_barrier()
    # The dark ironwork and cream glass globe are visible to the left of the name wall.
    for x in (-14.50, -21.3):
        box(x,-.81,.07,.54,.54,1.58,'#B7B6A6')
        box(x,-.81,1.65,.63,.62,.126,'#878B7E')
        cyl(x,-.81,1.775,.19,.09,'#6E756B',12,.11)
        cyl(x,-.81,1.85,.105,.085,'#807E66',12)
        ball(x,-.81,2.076,.19,.19,.189,'#DED3A5',14)
    for h in (.46,1.03,1.39):
        rod((-21.12,-.81,h),(-14.7,-.81,h),.022,'#626D64',6)
    for i in range(1,41):
        x = -21.13 + i*.157
        rod((x,-.81,.43),(x,-.81,1.46+.024*(i%2)),.012,'#5D6A60',5)


def entrance_trees():
    group('南门前场 · 门内树带与墙后树冠')
    # The inside avenue is framed by dense trees, with a gap down the central axis.
    # All trunks are planted outside the carriageway and the west parking turn.
    trees = [
        (-17.40,-3.71,'cam1',.73), (-23.0,-4.34,'cam2',.81),
        (-14.56,-6.6,'cam0',.61), (-7.80,-18.85,'cam2',.83),
        (-7.45,-27.40,'cam0',.83), (-7.55,-38.5,'cam1',.90),
        (-7.18,-48.3,'cam2',.83), (-7.52,-58.9,'cam1',.91),
        (8.49,-18.22,'cam1',.77), (8.75,-28.2,'cam2',.85),
        (8.46,-39.96,'cam1',.94), (8.72,-50.57,'cam0',.83),
        (8.12,-62.38,'cam2',.84), (-8.24,-72.7,'cam0',.83), (8.25,-75.1,'cam1',.78)]
    rng = Random(440)
    for x,y,crown,size in trees:
        place('~'+crown,x,y,.13,size*rng.uniform(.94,1.05),size,
              size*rng.uniform(.91,1.03),rng.randrange(360))
    for side, y0, count in ((-1,-23.8,12),(1,-25.8,14)):
        for i in range(count):
            x = 6.98*side + .13*sin(i*.8)
            y = y0 - i*1.48
            place('~hedge',x,y,.112,1.15,1.46,rng.uniform(.69,.88),rng.randrange(360))
    for i in range(9):
        place('~hedge',-13.61-i*1.06,-.99,.10,1.2,1.08,.68,rng.randrange(360))


def build():
    with at(123.0,370.8,0,8.5):
        road_markings()
        roof_flags()
        roadside()
        entrance_trees()
