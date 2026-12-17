"""新民西路旧校门的西侧值班室。门道窗扇据 2021 城市档案 D02 和融媒 08；
西端两个暗窗参考《校园夜景》。室内没有留影，桌椅、登记簿和内饰为尺度推定。
"""
from math import cos, radians, sin

ANGLE = radians(8.5)
C, S = cos(ANGLE), sin(ANGLE)
WEST, EAST = -12.08, -4.0
NORTH, SOUTH = -2.135, 2.495
# (north edge, south edge, sill, head), in original gate coordinates.
EAST_LIGHTS = ((-1.91, -.155, .149, 3.68), (.045, 2.10, .149, 3.68))
WEST_LIGHTS = ((-1.69, -.12, .68, 3.25), (.21, 1.84, .68, 3.25))


def _plan(x, y, z):
    return 123 + C*x - S*y, 370.8 + S*x + C*y, z


def _local_blend(vertex):
    x, y, z = vertex
    dx, dy = x + 150 - 123, 213 - y - 370.8
    return C*dx + S*dy, -S*dx + C*dy, z


def _strip_indices(coordinates, faces):
    """Match disconnected source primitives, keeping the front and rear stone veneer."""
    pos = [_local_blend(v) for v in coordinates]
    core = {i for i,(x,y,z) in enumerate(pos)
            if min(abs(x-WEST), abs(x-EAST)) < .0008
            and min(abs(y-NORTH), abs(y-SOUTH)) < .0008
            and min(abs(z), abs(z-5.5)) < .0008}
    returns = set()
    for face in faces:
        if len(face) != 4:
            continue
        if any(all(abs(pos[i][0]-plane) < .0006 for i in face)
               for plane in (WEST-.004, EAST+.004)):
            returns.update(face)
    panels = {i for i,(x,y,z) in enumerate(pos)
              if EAST+.0007 < x < EAST+.11 and -1.92 < y < 2.105 and .144 < z < 3.69}
    if len(core) != 8 or len(returns) < 120 or len(panels - returns) < 90:
        raise ValueError(f'原门卫室版本不符：芯体 {len(core)}、两端板 {len(returns)}、旧门窗 {len(panels-returns)}')
    return sorted(core | returns | panels)


def prepare(s):
    """Excavate the existing western gatehouse in place, before adding make() geometry."""
    if s.get('sdz_gatehouse_opened'):
        return
    from laixiu import erase
    ob = next(o for o in s.objects if o.type == 'MESH' and '西侧铭墙与值守窗' in o.name)
    mesh = ob.data
    removed = _strip_indices([tuple(v.co) for v in mesh.vertices],
                             [tuple(f.vertices) for f in mesh.polygons])
    erase(ob, removed)
    ob['校勘'] = '移除原实芯和贴面门窗，正面题字墙、背面石板、勒脚和上盖原位保留。'
    s['sdz_gatehouse_opened'] = True
    s['sdz_gatehouse_evidence'] = '东端门窗据 D02 和融媒08，西端参考校门夜景；室内陈设依房间尺度推定。'
    print('SDZ GATEHOUSE opened western duty room:', len(removed), 'source vertices', flush=True)


class _Gate:
    """Place detail in the actual tilted axes of the original gate."""
    def __init__(self, parts):
        self.parts = parts

    def box(self, x, y, z, width, depth, height, material, turn=0):
        self.parts.box(*_plan(x,y,z), width, depth, height, material, ANGLE+turn)

    def tube(self, a, b, radius, material, n=10):
        self.parts.tube(_plan(*a), _plan(*b), radius, material, n)

    def bounds(self, x0,x1, y0,y1, z0,z1, material):
        self.box((x0+x1)/2, (y0+y1)/2, (z0+z1)/2, x1-x0, y1-y0, z1-z0, material)


def _palette(original):
    import bpy
    from streetlife import mat
    palette = dict(original)
    colors = {
        'plaster': ('值班室 · 旧象牙白乳胶漆', (.62,.59,.50), 0, .86),
        'floor': ('值班室 · 浅灰水磨石', (.36,.37,.34), 0, .49),
        'paint': ('值班室 · 灰青踢脚', (.23,.28,.26), 0, .63),
        'wood': ('值班室 · 蜜褐木皮', (.26,.132,.061), 0, .42),
        'wood_edge': ('值班室 · 实木封边', (.13,.072,.036), 0, .47),
        'rubber': ('值班室 · 软黑胶条', (.013,.017,.016), 0, .73),
        'sash': ('值班室 · 深褐灰窗框', (.074,.082,.074), .58, .34),
        'light': ('值班室 · 荧光灯罩', (.86,.86,.73), 0, .27),
        'card': ('值班室 · 登记簿封皮', (.085,.20,.18), 0, .75),
    }
    for key,(name,rgb,metal,rough) in colors.items():
        palette[key] = bpy.data.materials.get(name) or mat(name,rgb,metal,rough)
    lamp = palette['light'].node_tree.nodes.get('Principled BSDF')
    lamp.inputs['Emission Color'].default_value = (.88,.86,.75,1)
    lamp.inputs['Emission Strength'].default_value = 2.6
    palette['floor']['sdz_surface'] = '青石铺装'
    palette['wood']['sdz_surface'] = '旧木'
    for code in ('#A39E8E','#D0CBB9','#D9D4C1','#D7D0BC','#D3CDBA','#DDD6C2'):
        palette[code] = bpy.data.materials.get(code) or palette['plaster']
    return palette


def _difference(y0,y1,z0,z1, apertures):
    """Cover a rectangular wall patch with non-overlapping pieces around its openings."""
    divs = sorted({y0,y1} | {v for a,b,_,_ in apertures for v in (a,b) if y0<v<y1})
    for a,b in zip(divs,divs[1:]):
        middle = (a+b)/2
        cuts = sorted((max(z0,sill),min(z1,head)) for start,end,sill,head in apertures
                      if start < middle < end and sill < z1 and head > z0)
        cursor = z0
        for bottom,top in cuts:
            if bottom > cursor: yield a,b,cursor,bottom
            cursor = max(cursor,top)
        if cursor < z1: yield a,b,cursor,z1


def _shell(g,m):
    # Front and rear decorative quads survive in the original object. Provide opaque
    # wall thickness behind them, inside the inherited footing and cornice.
    for y in (NORTH+.095,SOUTH-.095):
        g.box((WEST+EAST)/2,y,2.75,EAST-WEST,.19,5.5,m['#A39E8E'])
        inside = y + (.099 if y < 0 else -.099)
        g.box(-8.04,inside,1.968,7.72,.015,3.622,m['plaster'])
        g.box(-8.04,inside+(.014 if y<0 else -.014),.235,7.72,.02,.155,m['paint'])
    stone = ('#D0CBB9','#D9D4C1','#D7D0BC','#D3CDBA','#DDD6C2')
    for face, outward, apertures in ((WEST,-1,WEST_LIGHTS),(EAST,1,EAST_LIGHTS)):
        for y0,y1,z0,z1 in _difference(NORTH+.19,SOUTH-.19,0,5.493,apertures):
            g.box(face-outward*.095,(y0+y1)/2,(z0+z1)/2,.19,y1-y0,z1-z0,m['#A39E8E'])
            if z0 < 3.79:
                high=min(z1,3.79)
                g.box(face-outward*.194,(y0+y1)/2,(z0+high)/2,.012,y1-y0,high-z0,m['plaster'])
        # Same four-by-four joint rhythm as the original side returns, with each
        # stone physically shortened at the jambs and the window heads.
        for iy in range(4):
            for iz in range(4):
                y0=NORTH+(SOUTH-NORTH)*iy/4+.011
                y1=NORTH+(SOUTH-NORTH)*(iy+1)/4-.011
                z0=iz*1.375+.011
                z1=(iz+1)*1.375-.011
                for a,b,c,d in _difference(y0,y1,z0,z1,apertures):
                    g.box(face+outward*.004,(a+b)/2,(c+d)/2,.008,b-a,d-c,
                          m[stone[(iy*3+iz*2+int(outward>0))%5]])
    # Inset terrazzo tile floors expose the original plinth only at the door.
    for i in range(11):
        for j in range(6):
            x0,x1=WEST+.19+(7.7/11)*i,WEST+.19+(7.7/11)*(i+1)
            y0,y1=NORTH+.19+(4.25/6)*j,NORTH+.19+(4.25/6)*(j+1)
            g.bounds(x0+.0017,x1-.0017,y0+.0017,y1-.0017,.145,.157,m['floor'])
    g.box(-8.04,.18,3.847,7.77,4.29,.118,m['plaster'])
    for x in (-9.78,-6.19):
        g.box(x,.26,3.768,1.27,.162,.040,m['paper'])
        for y in (.216,.304):
            g.tube((x-.554,y,3.742),(x+.554,y,3.742),.016,m['light'])
            for end in (-1,1):g.box(x+end*.567,y,3.748,.031,.044,.046,m['paper'])


def _sash(g,m,face,y0,y1,z0,z1,inside, split=None):
    """An inset fixed pane with compressible perimeter gaskets and solid reveals."""
    width=.044
    x=face+inside*.075
    for y in (y0+width/2,y1-width/2):
        g.box(x,y,(z0+z1)/2,.078,width,z1-z0,m['sash'])
    divs = [z0+width/2,z1-width/2] if split is None else [z0+width/2,split,z1-width/2]
    for z in divs:
        g.box(x,(y0+y1)/2,z,.078,y1-y0-2*width,width,m['sash'])
    for low,high in zip(divs,divs[1:]):
        ay,by=y0+width,y1-width
        az,bz=low+width/2,high-width/2
        g.box(x,(ay+by)/2,(az+bz)/2,.006,by-ay,bz-az,m['glass'])
        for y in (ay+.005,by-.005):
            g.box(x-inside*.006,y,(az+bz)/2,.014,.010,bz-az,m['rubber'])
        for z in (az+.005,bz-.005):
            g.box(x-inside*.006,(ay+by)/2,z,.014,by-ay-.02,.010,m['rubber'])


def _fixed_light(g,m, y0,y1, sill=True):
    level=.952 if sill else .198
    if sill:
        g.box(EAST-.085,(y0+y1)/2,(.149+level)/2,.17,y1-y0,level-.149,m['plaster'])
        g.box(EAST-.008,(y0+y1)/2,level-.013,.221,y1-y0+.013,.031,m['#D3CDBA'])
    _sash(g,m,EAST,y0,y1,level,3.68,-1,2.68)


def _door(g,m):
    # An inward-opening leaf, clearly separated from the passage-side jamb at the
    # photographed threshold. A full glass overlight stays in the wall plane.
    y0,y1=.045,1.04
    z0,z1=.169,2.416
    x=EAST-.077
    for y in (y0+.023,y1-.023):
        g.box(x,y,(z0+z1)/2,.090,.046,z1-z0,m['sash'])
    g.box(x,(y0+y1)/2,z1,.090,y1-y0,.061,m['sash'])
    _sash(g,m,EAST,y0,y1,z1+.031,3.68,-1)
    g.box(EAST-.018,(y0+y1)/2,.152,.238,y1-y0,.012,m['steel'])
    theta=radians(-53); cs,sn=cos(theta),sin(theta)
    hx,hy=x-.023,y1-.043
    length=(y1-y0)-.101
    def pt(dx,along,z):
        return hx+dx*cs+along*sn,hy+dx*sn-along*cs,z
    def put(dx,along,z,w,d,h,material):
        g.box(*pt(dx,along,z),w,d,h,material,theta)
    h=z1-z0-.027
    for along in (.028,length-.028):
        put(0,along,z0+h/2,.041,.056,h,m['sash'])
    for z,thick in ((z0+.069,.138),(z0+h-.030,.060),(1.035,.039)):
        put(0,length/2,z,.041,length-.112,thick,m['sash'])
    for a,b in ((z0+.138,1.0155),(1.0545,z0+h-.060)):
        put(0,length/2,(a+b)/2,.006,length-.112,b-a,m['glass'])
    for z in (.42,1.90):
        g.tube(pt(-.015,.010,z),pt(-.015,.010,z+.090),.009,m['steel'])
    for side in (-1,1):
        y=length-.108
        for z in (.994,1.263):
            g.tube(pt(side*.019,y,z),pt(side*.066,y,z),.011,m['steel'])
        g.tube(pt(side*.067,y,.994),pt(side*.067,y,1.263),.011,m['steel'])


def _furniture(g,m):
    # All furnishings are an illustrative fit-out; the exterior evidence documents no arrangement.
    x,y=-5.77,1.46
    g.box(x,y,.905,.74,1.60,.058,m['wood'])
    g.box(x-.351,y,.878,.035,1.60,.044,m['wood_edge'])
    for xx in (x-.299,x+.299):
        for yy in (y-.741,y+.741):
            g.box(xx,yy,.515,.041,.041,.716,m['sash'])
    g.box(x+.286,y,.68,.025,1.38,.36,m['paint'])
    # Open ledger, worn cover and centre binding.
    g.box(x-.026,y-.227,.941,.338,.325,.014,m['card'],radians(6))
    for side in (-1,1):
        g.box(x-.026+side*.079,y-.227+side*.008,.952,.156,.311,.009,m['paper'],radians(6))
    g.tube((x-.102,y+.025,.942),(x+.033,y+.085,.942),.005,m['sash'],8)
    # Upholstered visitor's chair on a tubular sled base.
    cx,cy=-6.60,1.42
    g.box(cx,cy,.606,.465,.464,.070,m['card'])
    g.box(cx-.230,cy,.829,.048,.445,.347,m['card'],radians(-2))
    for sign in (-1,1):
        yy=cy+sign*.188
        path=[(cx-.23,yy,.98),(cx-.202,yy,.21),(cx-.171,yy,.18),
              (cx+.189,yy,.18),(cx+.219,yy,.212),(cx+.219,yy,.568)]
        for a,b in zip(path,path[1:]): g.tube(a,b,.014,m['steel'])
    # Low two-door cabinet against the unphotographed rear wall.
    x,y=-8.73,-1.59
    g.box(x,y,.637,1.73,.51,.89,m['paint'])
    g.box(x,y,1.103,1.77,.535,.044,m['wood'])
    for side in (-1,1):
        xx=x+side*.424
        g.box(xx,y+.267,.667,.831,.023,.77,m['plaster'])
        g.box(x+side*.093,y+.289,.844,.109,.026,.020,m['steel'])
    # Two closed document folders on the cabinet. No personal information or lettering.
    for i in range(2):
        g.box(x-.46,y+.025,1.143+i*.029,.305,.232,.025,m['paper' if i else 'card'],
              radians(3-8*i))


def _details(g,m):
    # The two usable street views show a dark projecting panel at the lane-side pier.
    # Its inscription is too small to resolve.
    for z in (2.48,2.79):
        g.tube((EAST-.01,-.064,z),(EAST+.218,-.064,z),.011,m['sash'])
    g.box(EAST+.249,-.064,2.625,.31,.048,.451,m['sash'])
    g.box(EAST+.249,-.035,2.625,.280,.009,.415,m['black'])
    # Pale rectangular receptacle with a recessed slot at the rear jamb in D02.
    x,y=EAST+.257,-1.71
    g.box(x,y,.492,.385,.385,.665,m['plaster'])
    g.box(x,y,.837,.409,.395,.032,m['paper'])
    g.box(x+.195,y,.672,.007,.225,.113,m['sash'])
    g.box(x+.205,y,.737,.044,.253,.013,m['paper'])


def make(b,m):
    """Append plan-space geometry to streetlife.Parts; output placement (-150, 213, 0)."""
    g=_Gate(b)
    materials=_palette(m)
    _shell(g,materials)
    for a,b,sill,head in WEST_LIGHTS:
        _sash(g,materials,WEST,a,b,sill,head,1,2.40)
        g.box(WEST+.032,(a+b)/2,sill-.020,.233,b-a+.012,.038,materials['#D3CDBA'])
    _fixed_light(g,materials,-1.91,-1.06)
    _fixed_light(g,materials,-1.06,-.155,False)
    _fixed_light(g,materials,1.04,2.10)
    _door(g,materials)
    _furniture(g,materials)
    _details(g,materials)
