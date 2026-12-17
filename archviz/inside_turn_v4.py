"""Two detachable, unregistered interiors. Distances and depths are visual estimates.
CD·c36685 and CD·941d5f share a fire instruction panel and a red cabinet.
The tiled lobby follows P199. P211 supports its finishes, not a shared address.
"""
from math import sin, cos, pi
from random import Random
import json
from gym_v4 import Unit
from streetlife import Parts, mat

V4_TEXT = ''
PADS = ((830., 1375., -90.), (920., 1375., -90.))
VIEWS = {}


def _view(i, key, title, eye, aim, lens):
    def point(p):
        return tuple(u + v for u, v in zip(PADS[i], p))
    VIEWS[key] = (title, point(eye), point(aim), lens)


_view(0, 'cd_understairs', '成达楼 · 消防图板与梯下储物角（楼层待核）',
      (-1.491, .388, 1.376), (1.129, 2.573, .988), 16.0)
_view(0, 'cd_passage', '成达楼 · 门洞、踏步与黑框高窗（楼层待核）',
      (.192, 3.14, 1.474), (-.154, -.58, 1.254), 18.8)
_view(1, 'tile_lobby', '待定位内廊 · 黑地边线与交叉铁栏梯',
      (-.471, 5.14, 1.643), (.656, -.29, 1.007), 21.7)


def prepare(s):
    pass


def _materials():
    # Use only materials owned by these sets. No dependency on the postpass.
    sw = dict(
        wall='e5e4e1', seam='a4a2a0', tile='ece9e3', floor='d6c8b4', edge='282930',
        stone='a5a29e', iron='22232a', black='161419', wood='98572d', ash='44312a',
        steel='b1b5b8', zinc='818487', white='faf7f0', red='a71929', wine='721223',
        blue='223b61', sky='d4e7f3', grey='3e4751', rubber='191c20', bin='505665',
        paper='e7dece', ochre='c19b63', carton='957546', broom='e4a324', glove='e6c98e',
        green='086b52', mint='78eb92', purple='9c78b0', bag='403e47', pane='55585a',
        steelblue='6f8a97', light='fff9d9', gold='e7ac55', wash='f1f5ff', pale='bac9cd')
    m = {}
    for name, value in sw.items():
        srgb = [int(value[i:i+2], 16)/255 for i in (0, 2, 4)]
        rgb = [c/12.92 if c < .04045 else ((c+.055)/1.055)**2.4 for c in srgb]
        rough = .255 if name in ('tile', 'floor', 'wood', 'edge', 'red', 'pane') else .54
        metal = .68 if name in ('zinc', 'steel', 'iron') else 0.
        m[name] = mat('梯间对照 · '+name, rgb, metal, rough)
    for key, value in [('sky', 3.4), ('light', 3.2), ('wash', .47), ('mint', .83)]:
        bs = m[key].node_tree.nodes.get('Principled BSDF')
        bs.inputs['Emission Color'].default_value = m[key].diffuse_color
        bs.inputs['Emission Strength'].default_value = value
    # Polished granite. Object coordinates retain millimetre grains after moving the pads.
    nt = m['stone'].node_tree
    n = nt.nodes
    pos = n.new('ShaderNodeTexCoord')
    grain = n.new('ShaderNodeTexNoise')
    grain.inputs['Scale'].default_value = 235.
    grain.inputs['Detail'].default_value = 2.
    nt.links.new(pos.outputs['Object'], grain.inputs['Vector'])
    ramp = n.new('ShaderNodeValToRGB')
    for e, t, rgb in zip(ramp.color_ramp.elements, (.34, .66),
                         ((.111, .103, .098), (.615, .599, .56))):
        e.position = t
        e.color = (*rgb, 1)
    nt.links.new(grain.outputs['Fac'], ramp.inputs['Fac'])
    bs = n.get('Principled BSDF')
    nt.links.new(ramp.outputs['Color'], bs.inputs['Base Color'])
    bs.inputs['Roughness'].default_value = .34
    return m


def _wall(b, m, axis, p, a, c, normal, top, z=0., ht=1.29, width=.30):
    """Inside face at p, normal into open space. axis 0 fixes x, 1 fixes y."""
    def bar(first, end, f, thick, h0, h1, material):
        mid = (first+end)*.5
        d = p+normal*f
        x, y, w, l = (d, mid, thick, end-first) if axis == 0 else (mid, d, end-first, thick)
        b.box(x, y, (h0+h1)*.5, w, l, h1-h0, m[material])
    bar(a, c, -.083, .166, z, top, 'wall')
    bar(a, c, .006, .012, z+.089, z+ht, 'seam')
    bar(a, c, .014, .028, z, z+.09, 'edge')
    bar(a, c, .012, .024, z+ht, z+ht+.014, 'tile')
    # Real seams and top trim cast a narrow shadow on the glazed dado.
    count = max(1, round((c-a)/width))
    step = (c-a)/count
    for j in range(count):
        for i in range(4):
            base = z+.09+(ht-.09)*i/4
            bar(a+j*step+.0012, a+(j+1)*step-.0012, .016, .009,
                base+.0015, base+(ht-.09)/4-.0015, 'tile')


def _sloping(b, m, x0, x1, y0, y1, heights, thick):
    ring = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
    b.add([(x, y, z+k) for k in (0., thick) for (x, y), z in zip(ring, heights)],
          [(3, 2, 1, 0), (4, 5, 6, 7)] +
          [(i, (i+1)%4, (i+1)%4+4, i+4) for i in range(4)], m)


def _panel(b, m):
    # Right-hand wall common to the two Chengda photographs. Tiny diagram blocks
    # reproduce the colour layout, without inventing readable printed rules.
    box = b.box
    t = b.tube
    y = .828
    box(1.805, y, 1.507, .053, .749, .936, m['steel'])
    box(1.775, y, 1.507, .012, .675, .852, m['white'])
    for z, h in ((1.885, .091), (1.133, .093), (1.446, .017)):
        box(1.765, y, z, .009, .673, h, m['red'])
    for j in range(3):
        yy = y+(j-1)*.203
        for z in (1.568, 1.746):
            box(1.762, yy, z, .009, .182, .144, m['pale'])
            box(1.755, yy-.047, z-.012, .006, .035, .088, m['blue'])
            box(1.754, yy+.032, z-.021, .006, .029, .061, m['red'])
            t((1.749, yy-.031, z+.006), (1.749, yy+.066, z+.037), .008, m['wine'], 5)
    for i in range(5):
        box(1.758, y+(i-2)*.124, 1.349, .009, .106, .108, m['gold'])
        box(1.749, y+(i-2)*.124, 1.313, .008, .106, .039, m['red'])
    for i in range(3):
        box(1.759, y, 1.204+i*.023, .006, .56, .006, m['grey'])
    for i in range(8):
        box(1.757, y+(i-3.5)*.044, 1.881, .006, .033, .023, m['white'])
    box(1.670, y, .288, .331, .582, .576, m['red'])
    box(1.496, y, .258, .019, .549, .462, m['wine'])
    box(1.485, y, .257, .014, .506, .419, m['red'])
    box(1.655, y, .587, .379, .611, .026, m['red'])
    box(1.477, y-.184, .414, .018, .068, .026, m['steel'])
    # Gauntlet and second cuff folded over the lid.
    box(1.564, y+.04, .613, .108, .173, .023, m['glove'], .15)
    for j in range(4):
        x = 1.524+j*.025
        t((x, y+.104, .614), (x-.014, y+.185-.008*abs(j-1), .612), .011, m['glove'])
    t((1.603, y+.044, .614), (1.651, y+.114, .614), .018, m['glove'])
    box(1.744, y-.12, .613, .127, .192, .022, m['glove'], -.25)
    box(1.816, 1.587, .806, .028, .367, .144, m['green'])
    for a, c in (((1.51, .81), (1.701, .81)), ((1.631, .847), (1.701, .81)),
                 ((1.631, .781), (1.701, .81)), ((1.44, .76), (1.464, .84))):
        t((1.797, *a), (1.797, *c), .008, m['mint'], 5)


def _storage(b, m):
    box, t = b.box, b.tube
    # Wheelie bin and a small open wastepaper bin beside the red cabinet.
    x, y = 1.451, 3.815
    vs = [(x+i*w, y+j*d, h) for w, d, h in ((.22,.235,.069),(.286,.302,.969))
          for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]
    b.add(vs, [(3,2,1,0),(4,5,6,7)]+[(j,(j+1)%4,(j+1)%4+4,j+4) for j in range(4)], m['grey'])
    box(x, y, .97, .623, .663, .049, m['bin'])
    box(x, y, 1.011, .573, .615, .035, m['grey'])
    box(x, y, 1.035, .439, .489, .016, m['bin'])
    for j in (-1,1):
        b.wheel((x+.227*j,y+.187,.096),.067,.027,m['rubber'],14,6)
        box(x+.199*j, y+.316, 1.006, .072, .051, .086, m['rubber'])
    t((x-.224,y+.343,1.029),(x+.224,y+.343,1.029),.021,m['rubber'])
    t((1.266,.774,.009),(1.266,.774,.431),.149,m['rubber'],16)
    t((1.266,.774,.402),(1.266,.774,.44),.16,m['bag'],16)
    t((1.266,.774,.441),(1.266,.774,.444),.143,m['black'],16)
    # Tall dustpan, broom, folded packing material, torn-down cardboard and bottles.
    box(1.618, 1.315, .041, .326, .259, .079, m['wine'])
    t((1.735,1.321,.06),(1.799,1.295,.872),.012,m['zinc'])
    t((1.792,1.227,.879),(1.798,1.36,.879),.019,m['red'])
    t((1.574,1.47,.11),(1.77,1.594,.848),.014,m['ochre'])
    for j in range(10):
        t((1.597,1.475,.187),(1.547,1.401+j*.017,.012),.011,m['ochre'],5)
    for j in range(4):
        box(1.57, 2.21, .012+j*.023, .412, .668, .021, m['carton' if j%2 else 'ochre'], .06*j)
    for j in range(3):
        box(1.33+.022*j, 1.622, .057+.096*j, .289, .324, .099,
            m[('purple','paper','bag')[j]], .18*j)
    rng = Random(941)
    for x,y,w,d in ((1.572,2.907,.421,.577),(-.213,3.002,.672,.479)):
        box(x,y,.029,w,d,.056,m['carton'])
        for q in (-1,1):
            box(x+q*w*.5,y,.152,.011,d,.302,m['ochre'])
            box(x,y+q*d*.5,.152,w,.014,.302,m['carton'])
        for i in range(3):
            for j in range(4):
                xx=x+(i-1)*w*.274
                yy=y+(j-1.5)*d*.221
                h=rng.uniform(.224,.372)
                t((xx,yy,.059),(xx,yy,h),.042,m[rng.choice(('steelblue','green','ash','pale'))],9)
                t((xx,yy,h),(xx,yy,h+.053),.021,m['steel'],8)
                t((xx,yy,h+.053),(xx,yy,h+.068),.023,m[rng.choice(('gold','blue','red'))],8)


def _chengda(u, m):
    b = Parts()
    box, t = b.box, b.tube
    # Portal and one granite upstand to the crossing corridor.
    box(0,2.984,-.082,3.74,5.969,.164,m['stone'])
    box(0,-1.318,.004,8.41,2.636,.254,m['stone'])
    box(0,.023,.065,2.122,.053,.13,m['edge'])
    box(0,.053,.132,2.121,.048,.012,m['stone'])
    for q in (-1,1):
        _wall(b,m,0,q*1.855,0,5.97,-q,3.66)
        box(q*1.77,2.963,.0025,.137,5.924,.005,m['edge'])
        _wall(b,m,1,0,*sorted((q*1.061,q*1.855)),1,3.66)
        box(q*1.092,-.079,1.302,.064,.199,2.603,m['wall'])
        box(q*4.154,-1.344,1.726,.15,2.684,3.216,m['wall'])
        box(q*3.028,-.073,1.726,2.296,.143,3.216,m['wall'])
    box(0,-.083,3.137,2.123,.166,1.046,m['wall'])
    box(0,-.09,2.601,2.159,.219,.031,m['wall'])
    _wall(b,m,1,-2.61,-4.2,4.2,1,2.048,.131)
    box(0,-2.689,2.954,8.4,.162,.869,m['wall'])
    for z in (2.075,2.512):
        box(0,-2.627,z,8.4,.098,.056,m['black'])
    for i in range(17):
        x=-4.16+i*.52
        box(x,-2.623,2.293,.044,.089,.401,m['black'])
        if i < 16:
            box(x+.26,-2.648,2.293,.481,.017,.401,m['pane' if i%4 else 'pale'])
    box(0,-1.369,3.415,8.47,2.73,.102,m['wall'])
    box(0,1.692,3.709,3.91,3.695,.104,m['wall'])
    # Junction box, trunking, switch and ceiling pipe.
    box(-1.755,1.033,1.818,.176,.504,.583,m['white'])
    box(-1.662,1.033,1.811,.017,.484,.535,m['tile'])
    box(-1.65,1.033,1.874,.012,.306,.021,m['iron'])
    box(-1.656,1.269,1.811,.024,.034,.065,m['ochre'])
    box(-1.782,.617,1.712,.133,.326,.324,m['pale'])
    box(-1.708,.617,1.705,.017,.262,.121,m['pane'])
    for j in range(5):
        box(-1.695,.53+.042*j,1.712,.012,.026,.051,m['zinc'])
    box(-1.829,1.736,1.44,.044,.121,.119,m['tile'])
    for j in (-1,1):
        box(-1.802,1.737+.024*j,1.442,.015,.043,.069,m['white'])
    route = ((.589,1.563),(.584,1.39),(.525,1.331),(.121,1.331),(.064,1.398),(.064,3.601))
    for (y,z),(p,r) in zip(route,route[1:]):
        t((-1.811,y,z),(-1.811,p,r),.024,m['zinc'])
    for z in (1.78,2.35,3.021):
        box(-1.81,.066,z,.069,.078,.025,m['white'])
    t((1.684,.025,2.947),(1.684,5.731,2.947),.044,m['red'],12)
    for y in (.159,1.99,2.941):
        t((1.684,y,2.947),(1.684,y+.079,2.947),.058,m['wine'],12)
    # Independent sloping soffit and opposite rising stair. Allow headroom at the dark door.
    _sloping(b,m['wall'],.008,1.855,3.344,5.971,(3.654,3.654,2.345,2.345),.169)
    box(.951,5.307,.059,1.831,1.333,.119,m['floor'])
    box(.953,4.649,.062,1.827,.028,.124,m['zinc'])
    _wall(b,m,1,5.97,-1.855,.713,-1,3.71)
    _wall(b,m,1,5.97,1.568,1.855,-1,2.352,.118)
    box(1.14,6.035,2.272,.906,.149,.152,m['wall'])
    for x in (.721,1.555):
        box(x,5.978,1.161,.062,.106,2.122,m['black'])
    box(1.139,5.967,2.179,.873,.108,.056,m['black'])
    box(1.139,5.983,.641,.794,.075,1.031,m['black'])
    box(1.139,5.987,1.652,.792,.035,1.003,m['light'])
    box(1.139,5.944,1.158,.857,.065,.058,m['black'])
    t((.816,5.909,.813),(.816,5.909,1.061),.015,m['steel'])
    for i in range(9):
        y=3.41+(i+.5)*.284
        z=(i+1)*.162
        box(-.904,y,z/2,1.793,.282,z,m['iron'])
        box(-.915,y,z+.009,1.611,.283,.017,m['stone'])
    box(-.928,4.753,3.696,1.849,2.515,.12,m['wall'])
    u.add(b,'层位待核 · 门洞、高窗、强弱电箱和梯下通道')
    b = Parts()
    _panel(b,m)
    _storage(b,m)
    u.add(b,'成达楼 · 消防图板、红柜、灰桶和清扫用具')
    u.light(.109,1.44,3.251,142,2.64,2.63,(1,.968,.938))
    u.light(-.513,-1.165,3.174,114,4.53,1.82,(.93,.964,1))
    u.light(1.026,5.245,2.323,14,.79,.81,(1,.92,.814))


def _stairs(b,m):
    box,t = b.box,b.tube
    # Short open flight rising to the right of the corridor, matching P199.
    a,run,rise,n = 1.074,.293,.161,10
    y0,y1 = .539,2.266
    x1 = a+run*n
    _sloping(b,m['wall'],a,x1,y0,y1,(-.208,1.402,1.402,-.208),.209)
    for j in range(n):
        x=a+(j+.5)*run
        h=(j+1)*rise
        box(x,1.404,h-.103,run-.001,1.73,.158,m['stone'])
        box(x-.007,1.401,h-.013,run+.012,1.445,.026,m['stone'])
        for y in (.612,2.193):
            box(x,y,h-.091,run-.002,.146,.184,m['edge'])
        for k in range(3):
            box(x-run/2+.013+.014*k,1.403,h+.001,.005,1.41,.003,m['steel'])
    # White tiled wall follows the rake of the stairs.
    box((a+x1)/2,.446,2.08,x1-a,.183,4.16,m['wall'])
    for j in range(n):
        x=a+(j+.5)*run
        for k in range(5):
            box(x,.548,(j+1)*rise+.143+k*.286,run-.002,.019,.283,m['tile'])
        box(x,.565,(j+1)*rise+.043,run-.001,.026,.088,m['edge'])
    box(4.51,1.402,1.544,1.02,1.735,.132,m['stone'])
    box(4.51,.444,2.067,1.027,.184,4.135,m['wall'])
    box(4.51,2.357,2.065,1.024,.184,4.13,m['wall'])
    box(5.076,1.41,2.067,.134,1.927,4.135,m['wall'])
    box(3.051,1.415,4.185,3.99,2.019,.137,m['wall'])
    def q(d,z):
        return (a+.063+d*run,2.188,.158+d*rise+z)
    for level,r,key in ((.137,.014,'iron'),(.758,.017,'iron'),(.849,.037,'wood')):
        t(q(0,level),q(n-.35,level),r,m[key],12)
    for i in range(6):
        d=1.93*i
        t(q(d,-.089),q(d,.837),.022 if not i else .016,m['iron'],8)
        if i<5:
            t(q(d,.143),q(d+1.93,.756),.011,m['iron'],6)
            t(q(d,.756),q(d+1.93,.143),.011,m['iron'],6)
    for x in (a+.065,a+.237):
        box(x,2.268,.516,.043,.043,1.031,m['iron'])
    box(a+.148,2.273,1.027,.277,.097,.067,m['wood'])
    box(a+.066,2.187,1.011,.089,.246,.065,m['wood'])
    # Yellow squeegee and a dark fringed dust mop left on the opposite side.
    box(2.018,2.481,.029,.752,.068,.057,m['rubber'])
    box(2.018,2.484,.068,.764,.058,.026,m['broom'])
    t((2.017,2.482,.073),(1.772,2.239,1.174),.014,m['ochre'],9)
    t((2.017,2.482,.073),(1.990,2.452,.193),.023,m['broom'],9)
    box(-.842,3.354,.065,.264,.962,.051,m['bag'])
    for j in range(19):
        y=2.906+j*.05
        t((-.99,y,.041),(-.661+.015*cos(j),y+.024,.036),.029,m['rubber'],6)
    t((-.84,3.383,.082),(-1.026,3.645,1.36),.014,m['iron'])


def _lobby(u,m):
    b=Parts()
    box,t=b.box,b.tube
    first,last=-11.814,7.387
    box(0,(first+last)/2,-.088,2.222,last-first,.161,m['seam'])
    for j in range(32):
        y=first+.3+.60*j
        for i in (-1,0,1):
            box(i*.6,y,-.004,.598,.598,.012,m['floor'])
    for sign in (-1,1):
        box(sign*.991,(first+last)/2,-.002,.177,last-first,.01,m['edge'])
    box(0,(first+last)/2,3.093,2.184,last-first,.143,m['wall'])
    # Actual wall gaps with deep dark jambs and fitted door leaves.
    for sign, doors in ((-1,(-9.902,-7.104,-3.908)),(1,(-8.632,-5.602,-4.107))):
        x=1.085*sign
        start=first
        for y in doors:
            _wall(b,m,0,x,start,y-.471,-sign,3.032)
            box(x+.083*sign,y,2.666,.167,.948,.72,m['wall'])
            for offset in (-.438,.438):
                box(x+.065*sign,y+offset,1.153,.227,.078,2.293,m['ash'])
                box(x-.041*sign,y+offset,1.157,.047,.091,2.312,m['iron'])
            box(x+.063*sign,y,2.257,.218,.927,.096,m['ash'])
            box(x+.109*sign,y,1.105,.058,.811,2.208,m['ash'])
            box(x+.064*sign,y,1.689,.042,.604,.729,m['pane'])
            box(x-.071*sign,y+.52,2.148,.165,.039,.154,m['iron'])
            box(x-.072*sign,y+.545,2.149,.135,.011,.121,m['pale'])
            box(x+.028*sign,y+.303,1.048,.067,.112,.025,m['steel'])
            start=y+.471
        if sign<0:
            _wall(b,m,0,x,start,last,1,3.032)
        else:
            _wall(b,m,0,x,start,.541,-1,3.032)
            _wall(b,m,0,x,4.668,last,-1,3.032)
            box(x+.083,2.604,3.576,.166,4.133,1.134,m['wall'])
            # Keep the approach beside the handrail open toward the observer.
            _wall(b,m,1,4.668,1.082,4.007,-1,4.156)
            _wall(b,m,0,4.007,2.268,4.668,-1,4.156)
            box(2.545,3.468,4.184,2.928,2.401,.135,m['wall'])
            box(2.545,3.468,-.088,2.928,2.401,.161,m['seam'])
            for k in range(5):
                for j in range(4):
                    box(1.375+k*.585,2.568+j*.60,-.004,.583,.598,.012,m['floor'])
            box(2.544,2.327,.004,2.928,.117,.009,m['edge'])
    # Side pier, branch conduit, shadow strip and recessed lights.
    _wall(b,m,0,-.905,-.39,.071,1,3.03)
    for y in (-.413,.071):
        box(-1.004,y,1.506,.189,.024,3.012,m['wall'])
    box(-.966,.097,.626,.123,.019,.115,m['green'])
    t((1.381,.583,1.536),(1.381,.583,3.009),.016,m['white'])
    box(1.381,.596,1.533,.088,.062,.083,m['tile'])
    for j in range(7):
        y=-10.51+j*2.78
        t((0,y,2.997),(0,y,3.023),.106,m['pale'],16)
        t((0,y,2.993),(0,y,2.998),.083,m['wash'],16)
        box(0,y-.87,2.976,2.152,.162,.084,m['wall'])
    # Bright, barred end window with a brown transom. Soft light remains on the pad.
    for sign in (-1,1):
        _wall(b,m,1,first,*sorted((sign*.771,sign*1.085)),1,3.05)
    box(0,first-.08,.372,1.556,.159,.742,m['tile'])
    box(0,first-.08,2.864,1.556,.159,.381,m['wall'])
    box(0,first+.013,.733,1.577,.32,.045,m['stone'])
    box(0,first-.133,1.702,1.549,.031,1.931,m['sky'])
    for z,h in ((.767,.055),(2.008,.127),(2.66,.064)):
        box(0,first-.026,z,1.567,.093,h,m['wood'])
    for x in (-.748,0,.748):
        box(x,first-.031,1.705,.053,.086,1.872,m['ash'])
    for j in range(13):
        x=(j-6)*.113
        t((x,first+.036,.762),(x,first+.036,1.974),.009,m['zinc'],6)
    box(0,first+.04,1.344,1.51,.016,.024,m['iron'])
    box(0,first+.027,.377,.334,.028,.104,m['green'])
    _wall(b,m,1,last,-1.081,1.081,-1,3.05)
    u.add(b,'白墙裙内廊 · 浅色方砖、深木门和窗下黑色嵌带')
    b=Parts()
    _stairs(b,m)
    u.add(b,'黑铁交叉花栏 · 木扶手、花岗石踏步和清扫工具')
    u.light(.032,-10.814,2.805,99,1.42,1.702,(.80,.914,1))
    u.light(-.051,-5.105,2.836,34,1.774,3.163,(1,.957,.86))
    u.light(.013,2.854,2.854,57,1.614,3.032,(1,.947,.861))
    u.light(2.535,1.378,3.812,131,2.532,1.508,(.832,.915,1))


def build(s):
    if s.get('sdz_turn_v4'):
        return json.loads(s['sdz_turn_v4'])
    m = _materials()
    cd = Unit(s, 'V4 成达楼 · 梯下储物角（层位待核）', PADS[0],
              'CD·c36685、CD·941d5f。依据同一图板、红柜、墙裙和地边线衔接。'
              '门洞高差、梯底净高及清扫物件尺寸按照片估算。楼层、朝向待核。')
    _chengda(cd,m)
    hall = Unit(s, 'V4 待定位 · 白瓷墙裙和黑地边线内廊', PADS[1],
                'P199 右手花铁栏梯、窗下护栏和两把清扫工具。P211 仅用于核对墙裙、'
                '地砖及暗廊。未认定两处相连，楼栋和楼层待核。')
    _lobby(hall,m)
    out = dict(units=2, views=len(VIEWS), lights=7, linked_to_campus=False)
    s['sdz_turn_v4'] = json.dumps(out)
    return out
