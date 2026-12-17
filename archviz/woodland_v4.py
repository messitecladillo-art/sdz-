"""South garden close details. Site east, south, metres.
The study court has no verified map coordinates. Keep it off the main site.
The calligraphic line work is a threshold contour of P035, deskewed below.
P401 verifies the relative order of stone, banners and roadside displays.
"""
import bpy, json
from math import sin,cos,pi,radians
from random import Random
from streetlife import Parts
from gym_v4 import Unit
from south_east import Frame

V4_TEXT='思维创新身心健康信仰坚定品格高尚江苏省丹阳高级中学笔架生辉'
G=Frame(122.81,276.90,6.9)
A=Frame(133.87,262,8.33)
B=Frame(74.15,271.44,15.1)
ROCK=(129.15,254.35,.014)
COURT=(625.,920.,-90.)
VIEWS={
 'vine_walk':('砚池东岸 · 藤蔓与花架长凳',G.point(-.23,-15.34,1.62),G.point(.10,-6.8,1.76),23.0),
 'hill_pause':('笔架山 · 林下弧形坐凳（位置推定）',B.point(3.45,-.04,8.58),B.point(-.96,-.48,7.54),20.5),
 'ink_rock':('主路西侧 · 题石与行书（位置推定）',(133.15,254.96,1.56),(129.48,254.36,1.36),31.5),
 'board_walk':('主路西侧 · 校园展板（位置推定）',A.point(2.17,3.17,1.55),A.point(.76,-3.02,1.73),25.5),
 'palm_court':('棕榈小院 · 灰瓦和楼梯（院址待定）',(622.62,923.34,-88.41),(624.55,914.11,-86.84),23.5),
 'palm_stair':('棕榈小院 · 贴砖花池（院址待定）',(623.91,918.34,-88.47),(626.02,915.11,-87.64),23.0),
}
def prepare(s):pass

def _palette():
    from classrooms import material
    colors=dict(vine='6d4933',red='d75236',orange='f48b44',leaf='395f31',fern='668442',
       pine='234d31',light='87a24a',tip='b3b852',shoot='9e7750',bark='5a4839',wood='975339',
       bench='918475',concrete='b1a89c',stone='c8c2af',wet='a69f94',brick='aaa49c',
       cap='d7d1c3',chalk='e2ded5',steel='bfc3bc',dark='3e4c4a',lit='ecf1d4',
       green='195c51',blue='326580',sea='438e9d',aqua='91c7c0',mint='d0ded1',paper='f5f0d8',
       glass='465e62',wall='eee9d9',riser='8f5338',wash='b1bcc5',roof='465056',tile='dedacc',
       earth='6a5a40',ochre='ba873e',berry='8a5240',shade='313531',brand='26758b')
    m={k:material('林园 · '+k,v,.31 if k in ('glass','wet','steel') else .62,
                        .72 if k=='steel' else .26 if k in ('dark','green') else 0.)
       for k,v in colors.items()}
    for k in ('vine','wood','bark'):m[k]['sdz_surface']='旧木'
    for k in ('bench','cap','stone','chalk','concrete'):m[k]['sdz_surface']='天然石材'
    m['tile']['sdz_surface']='水洗面砖';m['tile']['sdz_square_tile']=.104
    for k,a,c in [('left','efb72e','b6401f'),('right','b7bc35','1478ae')]:
        v=material('林园 · 双色校旗'+k,c);m[k]=v
        from mathutils import Color
        nt=v.node_tree;nd=nt.nodes;link=nt.links.new
        tex=nd.new('ShaderNodeTexCoord');sep=nd.new('ShaderNodeSeparateXYZ')
        ramp=nd.new('ShaderNodeValToRGB')
        for e,col in zip(ramp.color_ramp.elements,(a,c)):
            e.color=(*Color(tuple(x/255 for x in bytes.fromhex(col))).from_srgb_to_scene_linear(),1.)
        link(tex.outputs['Generated'],sep.inputs[0]);link(sep.outputs[2],ramp.inputs[0])
        link(ramp.outputs[0],nd.get('Principled BSDF').inputs['Base Color'])
    return m

def _spray(b,p,size,m,rng,count=28):
    # Folded pairs of leaf planes with no alpha cards.
    x,y,z=p
    for i in range(count):
        a=rng.uniform(0,2*pi);u,v=cos(a),sin(a)
        r=rng.uniform(.01,.93);h=rng.uniform(-.74,.78)
        xx=x+size[0]*r*u;yy=y+size[1]*r*v;zz=z+h*size[2]
        a+=rng.uniform(-.94,.94);u,v=cos(a),sin(a)
        le=rng.uniform(.14,.32);w=le*.272;dh=rng.uniform(-.19,.13)
        b.add([(xx,yy,zz),(xx+u*.45*le-w*v,yy+v*.45*le+w*u,zz+.43*dh),
               (xx+u*le,yy+v*le,zz+dh),(xx+u*.45*le+w*v,yy+v*.45*le-w*u,zz+.43*dh),
               (xx+u*.5*le,yy+v*.5*le,zz+.46*dh+.032)],
              [(0,4,2,1),(0,3,2,4)],m[rng.choice(('leaf','leaf','fern','pine','light'))])

def _rug(b,p,w,d,h,m,rng,n=9):
    x,y,z=p;vs=[];faces=[]
    for j,(f,a) in enumerate(((.46,-.87),(.99,-.23),(.955,.47),(.54,.88))):
        for k in range(n):
            t=2*pi*k/n+.18*j;r=f*rng.uniform(.93,1.09)
            vs.append((x+w*r*cos(t),y+d*r*sin(t),z+h*(a+rng.uniform(-.08,.08))))
            if j:
                i=j*n+k;l=j*n+(k+1)%n
                faces.append((i-n,l-n,l,i))
    faces.extend((tuple(range(n-1,-1,-1)),tuple(range(3*n,4*n))))
    b.add(vs,faces,m)

def _bollard(b,x,y,z,m):
    for lo,hi,r,k in [(-.18,.35,.062,'dark'),(.35,.49,.067,'lit'),(.478,.52,.083,'dark'),
                       (.378,.394,.077,'dark'),(.428,.442,.077,'dark'),(.52,.548,.06,'dark')]:
        b.tube((x,y,z+lo),(x,y,z+hi),r,m[k],10)

def _leaves(b,rng,p,z,m,n=120):
    for i in range(n):
        x,y=p();h=z(x,y)+.005;ang=rng.random()*pi
        a=cos(ang)*rng.uniform(.03,.064);c=sin(ang)*rng.uniform(.03,.064)
        b.add([(x-a,y-c,h),(x-.38*c,y+.38*a,h+.007),(x+a,y+c,h+.003),
             (x+.38*c,y-.38*a,h+.004)],[(0,3,2,1)],m[rng.choice(('ochre','shoot','earth','tip'))])

def _vine(s,m):
    # Retain both original ten-post rows and their nine bays.
    # A previous massing tree stood exactly in the south exit. Keep its
    # original mesh/collection but return its single placement to the verge.
    for o in s.objects:
        if (o.name.startswith('cam1') and abs(o.location.x+150-122)<.025
                and abs(213-o.location.y-288)<.025):
            o.location.x+=2.78
            o['花架口']='原示意树位在通道中，移至路东缘'
    u=Unit(s,'V4 砚池东岸 · 凌霄花架',(G.x,G.y,0),'P374。沿用原花架坐标及九开间，花簇、铺地边界按照片推定。',G.ang)
    b=Parts();rng=Random(374)
    b.box(0,0,.039,5.02,22.47,.073,m['wet'])
    for j in range(31):
        for i in range(7):
            b.box((i-3)*.714,(j-15)*.724,.077,.71,.72,.008,m['wet' if (j+i)%7 else 'brick'])
    for side in (-1,1):
        b.box(side*2.50,0,.127,.105,22.51,.19,m['cap'])
        for j in range(10):
            y=-10.4+j*20.8/9
            b.box(side*1.65,y,.21,.225,.223,.062,m['dark'])
            if j not in (0,2,5,7,9):continue
            path=[(side*(1.83+.046*sin(t*1.18+j)),y+.131*cos(.74*t),.054+.288*t) for t in range(12)]
            for t,(p,q) in enumerate(zip(path,path[1:])):b.tube(p,q,.078-t*.0029,m['vine'],7)
            for d in (-1,1):
                p=path[7];q=(side*1.94,y+d*.51,2.89);r=(side*1.38,y+d*.92,3.37)
                b.tube(p,q,.038,m['shoot'],6);b.tube(q,r,.032,m['vine'],6)
        for j in range(9):
            y=-10.4+(j+.5)*20.8/9
            b.box(side*1.624,y,1.116,.087,2.123,.154,m['wood'])
            b.box(side*1.533,y,.67,.105,.132,.40,m['wood'])
    _leaves(b,rng,lambda:(rng.uniform(-2.36,2.36),rng.uniform(-10.9,10.9)),lambda x,y:.081,m)
    u.add(b,'林园 · 柱脚、木靠背、藤干与石板')
    for typ in range(3):
        b=Parts()
        for j in range(4):
            x=(j-1.5)*.386
            _rug(b,(x,.12*sin(j),.085),.442,.595,.214,m['leaf' if j%2 else 'pine'],rng,7)
        _spray(b,(0,0,.04),(.94,.759,.39),m,rng,115)
        for j in range(3):
            x=rng.uniform(-.77,.77);y=(-1)**j*.61
            t=(x+.07,y-.04,-rng.uniform(.28,.62));b.tube((x,y,.05),t,.011,m['vine'],5)
            _spray(b,t,(.21,.21,.19),m,rng,18)
            if j>0:continue
            for l in range(6):
                a=l*pi/3;p=(t[0]+.105*cos(a),t[1]+.105*sin(a),t[2]-.12-rng.random()*.09)
                b.tube(t,p,.022,m['red'],5)
                b.tube(p,(p[0]+.022*cos(a),p[1]+.022*sin(a),p[2]-.046),.045,m['orange' if l%3==1 else 'red'],6)
        me=b.mesh('林园 · 凌霄叶簇与橙红花 %d'%typ)
        for j in range(18):
            for side in (-1,1):
                if (j+side)%3!=typ:continue
                o=u.put(me,side*1.26,-10.55+j*1.24,3.47+rng.uniform(-.02,.08),rng.uniform(-.28,.28))
                o.scale=(rng.uniform(.91,1.07),1.111,rng.uniform(.82,1.13))
        for j in range(typ,18,3):
            if j not in (4,8,14):u.put(me,.05,-10.55+j*1.24,3.545,.22*j)

def _terrace(s,m):
    from hill_v2 import ground,ROUTES
    u=Unit(s,'V4 笔架山 · 林间歇脚处',(B.x,B.y,0),'P018/029/197/217/259。沿既有林间弯径衔接，半圆平台位置推定。',B.ang)
    b=Parts();rng=Random(197)
    def h(x,y):return 6.987+.041*x
    def p(a,r,d=0):
        x,y=2.48*r*cos(a),1.92*r*sin(a)-.21
        return x,y,h(x,y)+d
    for i in range(40):
        a=i*pi/20;c=(i+1)*pi/20
        a0=p(a,1);a1=p(c,1)
        vs=[a0,a1,(0,-.21,h(0,0)),(*a0[:2],4.986),(*a1[:2],4.986)]
        b.add(vs,[(0,1,2),(3,4,1,0)],m['wet'])
        if 2<=i<18:
            for inner,outer,z0,z1,mat in ((.89,1.008,-.024,.347,'bench'),(.859,1.028,.347,.425,'concrete')):
                vs=[p(t,r,z) for z in (z0,z1) for t,r in ((a,inner),(a,outer),(c,outer),(c,inner))]
                b.add(vs,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)],m[mat])
    for x in (-.83,.83):
        ang=.252 if x>0 else -.252
        def seat(dx,dy,dz):
            xx=x+dx*cos(ang)-dy*sin(ang);yy=-1.525+dx*sin(ang)+dy*cos(ang)
            return xx,yy,h(xx,yy)+dz
        for dx in (-.485,.485):b.box(*seat(dx,0,.132),.167,.34,.377,m['bench'],ang)
        b.box(*seat(0,0,.412),1.46,.434,.089,m['concrete'],ang)
        vs=[seat(dx,dy-dz*.174,dz) for dz in (.402,.868) for dx,dy in ((-.73,-.201),(.73,-.201),(.73,-.126),(-.73,-.126))]
        b.add(vs,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m['bench'])
    def fallen():
        a=rng.random()*pi*2;r=rng.random()**.51
        return 2.427*r*cos(a),1.86*r*sin(a)-.21
    _leaves(b,rng,fallen,h,m,223)
    _bollard(b,-2.16,.63,h(-2.16,0),m)
    u.add(b,'林园 · 弧形石坐墙、双靠椅与落叶')
    b=Parts();r=ROUTES[-1]
    for t,side in [(1.05,-1),(5.3,1),(8.35,-1),(17.75,-1),(26.36,-1)]:
        x,y=r.at(t,.91*side);xx,yy=B.local(x,y);_bollard(b,xx,yy,ground(x,y)-.04,m)
    for i in range(69):
        a=i/70*r.length;c=(i+1)/70*r.length
        if 9.97<a<15.84 or 20.58<a<25.86:continue
        def pt(t,k,dz=.006):
            return (*B.local(*r.at(t,k)),r.grade(t)+dz)
        b.add([pt(a+.005,-.505),pt(c-.005,-.505),pt(c-.005,.505),pt(a+.005,.505)],
              [(0,1,2,3)],m['brick' if i%5==0 else 'wet'])
        for j in range(3):
            t=rng.uniform(a,c);v=rng.uniform(-.413,.413)
            b.add([pt(t-.046,v,.015),pt(t,v-.019,.021),pt(t+.046,v,.014),pt(t,v+.019,.016)],[(0,1,2,3)],m['ochre' if j==1 else 'shoot'])
    u.add(b,'林园 · 林间弯径接缝与矮柱灯')

# Pixel contours of the handwritten strokes (P035 cropped origin 895,563).
# Reproduce both columns without replacing the handwriting with typeset text.
_STROKES="""211 355 213 362 213 368 208 369 203 365 203 362
118 332 120 335 117 337 116 334
90 329 88 332 87 331 87 333 91 337
104 326 106 328 106 337 108 344 106 346 100 341 102 330
121 326 123 325 128 330 125 332 122 332
121 318 122 321 120 323 119 319
211 318 214 317 215 320 212 322
102 313 104 315 103 320 99 324 98 321
112 312 114 313 114 315 112 317 114 319 112 322 114 321 116 323 114 327 112 327 108 322
123 310 124 311 123 315 119 318 117 315
212 309 206 309 205 313 200 317 199 319 201 319 202 317 207 315 209 320 209 325 199 335 197 339 192 342 196 344 202 343 203 339 208 335 209 336 208 341 202 350 207 352 211 344 213 345 211 353 202 360 201 365 205 369 212 371 214 373 216 364 216 349 220 346 222 348 226 359 235 357 237 360 238 366 227 374 211 392 208 394 202 393 206 396 216 392 234 373 240 371 242 369 242 365 239 356 235 352 228 355 224 349 223 344 216 343 217 340 224 333 224 331 223 330 220 331 216 335 213 334 215 330 215 325 220 320 220 318 216 318 214 316 215 311
88 307 87 308 93 319 93 322 91 323 95 325 94 333 96 335 96 333 98 331 100 332 99 340 98 341 95 340 99 343 100 353 98 354 96 352 96 350 98 355 101 356 101 346 102 345 104 347 108 348 107 333 105 326 106 319 104 317 103 311 106 307 110 307 111 309 109 312 110 315 108 324 112 330 115 332 113 339 111 341 112 346 114 346 118 340 121 341 121 345 127 362 126 368 130 368 130 362 128 358 128 354 124 343 123 336 129 333 133 333 134 331 131 329 128 329 123 325 128 310 123 309 117 313 116 312 118 308 118 306 116 304 118 302 126 299 127 297 125 295 118 296 124 297 113 305 111 303 116 297 112 299 103 309 100 308 98 312 96 313 98 315 96 318 93 314 92 309
200 264 204 267 208 273 204 277 201 277 198 274 198 267
183 264 184 261 187 263 185 265
195 262 195 259 199 257 200 258 201 257 203 260 197 263
94 253 95 255 91 258 90 255 92 253
201 250 201 252 192 261 187 262 185 260 187 257 199 249
173 252 174 249 177 250 175 253
201 246 203 245 204 248 202 249
181 245 182 249 179 251 178 249
89 245 90 249 87 252 86 249 87 246
182 244 183 243 186 245 189 243 190 245 187 248 188 250 190 248 192 250 188 254 183 254 182 252 184 249
194 241 196 240 197 242 195 243
181 239 182 242 176 247 175 246 176 240 178 238
95 238 96 239 93 244 91 241 93 238
200 231 201 233 194 240 193 238
188 231 189 233 186 236 187 237 188 236 189 239 184 244 183 236 184 233 186 231
88 216 93 218 93 220 89 224 87 219
190 211 188 213 188 226 185 228 185 230 181 236 178 235 178 232 173 228 171 229 172 236 170 244 168 269 165 275 161 272 161 275 164 277 167 277 170 273 171 264 176 259 177 260 176 264 179 267 174 279 175 281 190 266 193 270 192 266 193 263 198 266 198 279 203 278 211 279 213 276 207 265 204 256 204 253 207 250 207 246 204 245 210 241 213 242 213 239 210 238 201 243 199 241 200 237 206 232 204 229 200 230 193 236 192 235 198 227 196 227 194 230 192 229 197 221 193 224 191 223
84 203 82 205 82 214 85 232 80 238 78 237 79 226 75 223 72 224 73 225 72 226 73 242 75 244 80 244 86 237 88 238 82 249 82 251 88 254 83 260 83 262 76 266 78 268 77 270 87 270 95 261 110 256 109 251 105 251 101 253 99 258 98 257 99 253 97 254 94 249 99 238 95 232 91 235 89 233 89 231 97 218 96 217 93 218 88 215 89 209
173 166 174 170 183 172 185 174 185 176 192 178 195 177 195 172 191 166 187 164
64 151 66 153 66 155 63 158 61 156 61 154
81 151 80 153 82 154 82 160 86 162 89 159 88 154 85 151
57 145 58 146 55 148 54 147
66 143 71 147 68 151 66 150 65 147
159 135 161 136 163 141 163 144 160 148 158 146 158 136
65 134 70 137 66 143 64 142 63 136
58 130 59 131 59 140 53 146 51 144 53 131
158 122 155 126 156 153 151 156 149 155 150 153 149 153 146 157 146 160 148 162 152 162 154 160 156 161 155 168 152 174 148 189 144 192 139 188 141 192 149 196 153 193 154 191 153 188 155 185 157 185 157 181 161 172 165 181 165 185 167 187 171 186 170 181 165 173 162 163 166 157 163 150 168 143 167 141 164 141 160 135
75 121 76 122 73 132 70 134 67 130 70 124 73 121
75 120 72 120 65 129 62 129 63 130 62 132 56 128 56 124 54 122 50 121 47 126 47 132 47 128 49 126 51 127 50 133 41 138 45 137 46 138 45 139 46 136 49 135 51 131 52 132 51 137 52 139 50 142 51 143 50 144 52 146 50 147 48 154 49 150 52 146 54 148 58 148 61 144 65 145 63 146 63 150 59 160 61 159 62 160 60 162 66 158 70 171 64 174 59 174 55 171 56 167 53 170 52 169 53 166 52 166 50 171 53 176 55 174 60 174 64 176 69 174 72 175 76 174 68 156 73 149 73 144 71 146 67 143 72 134 80 128 80 125
51 76 53 76 54 79 59 78 59 76 57 74 53 74
47 62 49 65 45 69 43 67 43 65
129 62 123 72 120 75 117 74 118 80 121 84 124 85 126 82 124 75
23 29 24 31 21 37 19 38 18 34 20 30
37 19 38 20 37 25 39 31 36 34 34 33 33 34 34 40 31 41 30 40 31 28 34 20
36 16 31 25 29 38 28 39 26 37 28 33 28 30 26 27 21 28 17 36 17 44 19 46 22 46 24 41 27 40 31 44 29 47 30 48 34 47 35 49 13 70 16 73 21 72 26 64 33 57 36 56 37 58 31 64 32 66 36 62 37 63 34 71 37 71 38 74 34 83 37 84 42 79 49 92 51 90 51 88 47 81 46 73 55 65 54 63 51 64 47 61 48 57 46 55 48 51 44 52 41 55 40 52 42 50 56 44 57 40 53 39 45 44 41 43 43 41 43 38 42 37 38 38 37 36 47 26 47 23 45 22 41 25 40 17
129 14 126 26 127 47 123 52 120 50 122 59 124 60 130 58 132 62 131 66 133 68 131 71 131 74 133 77 134 76 136 78 135 79 136 83 140 83 146 75 148 76 144 83 137 89 137 94 140 95 137 100 143 96 148 96 151 94 152 90 149 90 147 87 154 78 155 74 152 69 143 71 142 66 139 64 139 62 144 55 151 50 151 46 148 43 137 50 139 49 140 52 136 58 134 57 132 53 132 50 138 38 138 35 134 29 136 34 132 39 130 37 133 19"""

def _rock(s,m):
    u=Unit(s,'V4 笔架山 · 林缘题石',ROCK,'P035，P401。按石面手迹描摹，题石朝向、配电箱和园路位置推定。',radians(-82.4))
    b=Parts();rng=Random(35)
    edge=[(-1.03,-.07),(-1.115,.34),(-1.07,.71),(-.968,.826),(-1.131,.846),(-1.03,1.16),
          (-1.11,1.57),(-.934,1.711),(-.834,2.18),(-.95,2.27),(-.91,2.68),(-.98,2.89),
          (-.54,2.85),(-.28,2.926),(.044,2.748),(.11,2.55),(.28,2.46),(.566,2.59),(.765,2.33),
          (.93,1.86),(.954,1.15),(1.094,.715),(.88,.45),(.741,.14),(.673,.02),(.41,-.061)]
    n=len(edge);vs=[]
    for y,r in ((.38,1),(.174,1.085),(-.24,1.03),(-.59,.84)):
        for x,z in edge:vs.append((x*r,y if y==.38 else y+rng.uniform(-.12,.1),1.27+(z-1.27)*r))
    # In XZ order the front outline is clockwise as viewed from the south.
    b.add(vs,[tuple(range(n)),tuple(range(4*n-1,3*n-1,-1))],m['chalk'])
    for j in range(3):
        for i in range(n):
            k=(i+1)%n;a=j*n+i;c=j*n+k
            b.add([vs[a],vs[a+n],vs[c+n],vs[c]],[(0,1,2),(0,2,3)],m[rng.choice(('stone','cap','chalk'))])
    for x,y,w,h in ((.955,-.22,.59,.54),(1.133,-.15,.406,.306),(-.674,-.482,.641,.568)):
        _rug(b,(x,y,h*.68),w,.482,h,m['cap'],rng,7)
    for x in (-4.53,-2.99):
        b.box(x,-2.59,.077,1.305,.738,.212,m['concrete'])
        b.box(x,-2.59,.791,1.231,.654,1.32,m['green'])
        b.box(x,-2.59,1.485,1.312,.721,.071,m['green'])
        for d in (-1,1):
            b.box(x+d*.303,-2.251,.79,.588,.035,1.253,m['green'])
            b.box(x+d*.056,-2.22,.79,.023,.052,.142,m['steel'])
            for i in range(6):b.box(x+d*.367,-2.229,1.253-i*.033,.162,.024,.013,m['dark'])
    for x in (-1.797,2.39):_bollard(b,x,.82,.043,m)
    b.box(0,2.4,.015,14.06,1.42,.05,m['concrete'])
    for i in range(47):b.box((i-23)*.299,2.40,.043,.296,1.417,.012,m['brick'])
    u.add(b,'林园 · 题石侧面、青色箱体与石径')
    cr=bpy.data.curves.new('P035 笔迹','CURVE')
    cr.dimensions='2D';cr.fill_mode='BOTH';cr.resolution_u=1;cr.extrude=.0028
    for row in _STROKES.splitlines():
        nums=[int(q) for q in row.split()];pts=[]
        for x,y in zip(nums[::2],nums[1::2]):
            x=x-.244*y-75
            pts.append((x*.00394,2.152-(y-.078*x)*.00364,0.,1.))
        p=cr.splines.new('POLY');p.points.add(len(pts)-1);p.use_cyclic_u=True
        p.points.foreach_set('co',[q for p in pts for q in p])
    temp=bpy.data.objects.new('P035 字模',cr);me=bpy.data.meshes.new_from_object(temp)
    bpy.data.objects.remove(temp);bpy.data.curves.remove(cr)
    # Short collinear runs in a traced stroke can produce zero-area cap slivers.
    import bmesh
    bm=bmesh.new();bm.from_mesh(me)
    slivers=[f for f in bm.faces if f.calc_area()<1.e-9]
    if slivers:bmesh.ops.delete(bm,geom=slivers,context='FACES_ONLY')
    bm.to_mesh(me);bm.free();me.update()
    me.name='林园 · P035 双列碑刻原笔迹';me.materials.append(m['shade'])
    ob=u.put(me,0,.382,0);ob.rotation_euler.x=pi/2

def _boards(s,m):
    u=Unit(s,'V4 砚池 · 主路西沿展示架',(A.x,A.y,0),'P401。按原灯杆轴线布置，展板图文用色块示意，数量推定。',A.ang)
    for side,key,text in [(-1,'left','思维创新身心健康'),(1,'right','信仰坚定品格高尚')]:
        b=Parts();x=side*.341;b.box(x,0,3.443,.494,.048,2.238,m[key])
        for z in (2.37,4.515):b.box(side*.292,-.032,z,.611,.05,.037,m['steel'])
        u.add(b,'林园 · 升旗灯杆双色竖幅')
        for i,c in enumerate(text):u.text(c,(x,.028,4.271-i*.214-(.128 if i>3 else 0)),.157,.168,m['paper'],(0,1,0))
    for k in range(3):
        b=Parts()
        # Front plane leans away from the road. Tubular frame has a true triangular side.
        def px(z):return .362-.206*z
        def panel(y,z,w,h,key,d=.011):
            pts=[(px(z+t)+d,y+v,z+t) for v,t in ((w/2,-h/2),(-w/2,-h/2),(-w/2,h/2),(w/2,h/2))]
            b.add(pts,[(3,2,1,0)],m[key])
        for j in (-1,1):
            y=j*.809
            for p,q in [((-.505,y,.035),(.36,y,.035)),((.36,y,.035),(px(1.842),y,1.842)),((-.48,y,.04),(px(1.08),y,1.08))]:
                b.tube(p,q,.026,m['steel'],8)
        for z in (.032,.366,.465,1.814):
            b.tube((px(z),-.81,z),(px(z),.81,z),.024,m['steel'],8)
        b.box(.01,0,.055,.62,.212,.107,m['steel'])
        panel(0,1.14,1.61,1.34,'paper',0)
        panel(0,1.14,1.61,1.34,'paper',-.009)
        panel(.32,1.635,.753,.035,'shade')
        panel(.497,1.74,.433,.016,'green')
        for j in range(3):
            for i in range(6):
                y=.629-.252*i;z=.684+.355*j
                if j==2 and i<2+k:
                    for q in range(4):panel(y,z-.046*q,.224,.009,'dark')
                    continue
                panel(y,z,.227,.249,('mint','aqua','sea')[(j+i+k)%3])
                panel(y,z-.092,.222,.046,('blue','green','sea')[(i+k)%3],.014)
                for q in (-1,0,1):panel(y+.061*q,z-.014,.032,.085+q*.022,'brand' if (j+k)%2 else 'paper',.017)
        me=b.mesh('林园 · 银色三角展架与版样 %d'%k)
        for j in range(k,11,3):u.put(me,.892,-.132-1.89*j,.062)

def _court(s,m):
    u=Unit(s,'V4 待定位 · 灰瓦矮楼与棕榈院',COURT,
       'P013/020/192/230/272/281、V011/021。花池与低楼入口实拍，院落拼合、楼距与归属待核。')
    b=Parts();box=b.box;t=b.tube;rng=Random(272)
    box(0,0,-.127,29.41,28.7,.254,m['wet'])
    for i in range(6):box(0,-6.0+i*3.871,.001,28.92,.018,.002,m['bench'])
    for x in (-7.06,-1.63,1.64,7.12):box(x,2.38,.002,.014,23,.003,m['bench'])
    # P013 original entrance, offset stair on its own landing, steel window cages.
    for j in range(2):
        z=.094+j*3.482
        for side in (-1,1):
            x=side*6.375;box(x,-10.27,z+1.736,10.11,7.45,3.466,m['wall'])
            box(x,-6.516,z+.024,10.116,.081,.166,m['wash'])
            for i in range(3):
                xx=side*(2.858+3.358*i);zz=z+1.774
                box(xx,-6.47,zz,1.494,.063,1.69,m['glass'])
                for d in (-1,1):
                    box(xx+d*.761,-6.419,zz,.084,.146,1.82,m['cap'])
                    box(xx,-6.41,zz+d*.881,1.582,.221,.082,m['cap'])
                box(xx,-6.417,zz,.049,.074,1.704,m['steel'])
                box(xx,-6.415,zz+.502,1.492,.075,.046,m['steel'])
                if not j:
                    for k in range(12):box(xx+(k-5.5)*.128,-6.307,zz,.018,.023,1.784,m['dark'])
                    for k in (-1,1):box(xx,-6.31,zz+k*.314,1.481,.029,.021,m['dark'])
    box(0,-13.84,3.492,2.694,.215,7.018,m['wall'])
    box(0,-9.65,6.99,23.42,8.431,.219,m['wall'])
    box(0,-6.934,3.516,3.806,2.68,.222,m['concrete'])
    box(0,-6.676,5.22,2.65,.19,3.291,m['wall'])
    box(0,-6.56,5.271,1.488,.103,1.738,m['glass'])
    for i in range(22):
        z=.101+i*3.482/21;y=-6.85-.269*i
        box(0,y,z*.5,2.61,.272,z,m['riser']);box(0,y+.125,z+.009,2.612,.033,.022,m['stone'])
    box(0,-13.229,3.491,2.698,1.214,.194,m['concrete'])
    for side in (-1,1):
        t((1.176*side,-6.653,1.004),(1.176*side,-12.53,4.472),.04,m['wood'],8)
        for i in range(6):
            y=-6.82-i*1.074;z=.169+.664*i
            t((1.176*side,y,z-.045),(1.176*side,y,z+.921),.019,m['dark'],7)
        t((side*10.78,-6.408,.04),(side*10.78,-6.408,7.04),.068,m['cap'],9)
    for i in range(13):box((i-6)*1.861,-6.019,6.798,.159,1.275,.212,m['wall'])
    for i in range(111):
        x=(i-55)*.211
        t((x,-5.386,7.172),(x,-9.44,8.276),.088,m['roof'],7)
        t((x,-9.44,8.276),(x,-13.95,7.162),.088,m['roof'],6)
    for side in (-1,1):
        x=side*12.904
        box(x,1.22,5.414,3.48,21.61,10.881,m['wall'])
        for j in range(3):
            box(x,1.22,.16+3.632*j,3.539,21.623,.168,m['wash'])
            for k in range(5):
                y=-6.004+k*3.713;z=1.896+3.632*j
                box(side*11.105,y,z,.131,1.862,1.735,m['glass'])
                box(side*11.034,y,z,.065,.05,1.724,m['steel'])
                box(side*11.016,y,z+.526,.066,1.885,.063,m['steel'])
                if (j+k)%3==1:
                    box(side*10.904,y,z-1.234,.51,.99,.554,m['cap'])
                    t((side*10.667,y,z-1.234),(side*10.618,y,z-1.234),.213,m['dark'],12)
    box(0,14.18,1.263,29.21,.189,2.63,m['bench'])
    box(0,14.18,2.59,29.28,.36,.115,m['roof'])
    u.add(b,'棕榈小院 · 瓦檐、两层矮楼、侧翼与转层梯')
    b=Parts();box=b.box
    for x,y,w,d,h in [(4.019,-3.893,4.46,4.937,.699),(-6.821,-5.079,8.133,2.192,.282),
                         (8.996,2.615,3.917,16.922,.315),(-8.926,4.063,3.981,14.894,.308),
                         (1.224,8.221,5.622,4.92,.244)]:
        box(x,y,h*.5,w,d,h,m['tile']);box(x,y,h+.005,w-.199,d-.222,.02,m['earth'])
        for k in (-1,1):
            box(x+k*(w-.063)/2,y,h+.043,.136,d+.041,.088,m['tile'])
            box(x,y+k*(d-.063)/2,h+.043,w-.211,.136,.088,m['tile'])
        for i in (-1,0,1):
            for j in range(round(d/2)):
                xx=x+i*w*.304;yy=y-d*.5+(j+.5)*d/round(d/2)
                key=rng.choice(('leaf','fern','pine','light'));sz=rng.uniform(.52,1.034)
                _rug(b,(xx,yy,h+.593),w*.176,.951,sz,m[key],rng,8)
                if y<0:_spray(b,(xx,yy,h+.893),(w*.18,.96,sz*.55),m,rng,29)
    for x,y in [(8.81,.11),(9.29,6.313),(-8.418,1.4),(-8.49,7.71),(3.32,8.88)]:
        b.tube((x,y,.23),(x+.1,y,3.452),.161,m['bark'],9)
        for j in range(6):
            a=j*pi/3
            p=x+1.13*cos(a),y+1.13*sin(a),3.211+rng.random()
            b.tube((x,y,1.67),p,.078,m['bark'],7)
            _rug(b,p,1.401,1.562,1.489,m['pine' if j%2 else 'leaf'],rng,8)
            _spray(b,p,(1.47,1.34,1.37),m,rng,19)
    u.add(b,'棕榈小院 · 高低方砖花池与修剪绿篱')
    # Share the existing palm when the neighbouring independent study is loaded.
    me=bpy.data.meshes.get('纪念小院 · 掌状棕榈')
    if not me:
        b=Parts();b.tube((0,0,-.12),(0,0,3.035),.136,m['bark'],10)
        for j in range(22):
            a=2.4*j;z=3.19+.62*sin(j)
            p=(.86*cos(a),.86*sin(a),z);b.tube((0,0,2.775),p,.024,m['leaf'],5)
            for i in range(-8,9):
                ang=a+i*.124
                pts=[p]
                for r in (.61,1):
                    for d in (-1,1):
                        t=ang+d*(.062 if r<.7 else .006)
                        pts.append((p[0]+r*cos(t),p[1]+r*sin(t),z+.279*sin(pi*r)-.58*r*r))
                b.add(pts,[(0,1,2),(1,3,4,2)],m['fern' if i%3 else 'leaf'])
        me=b.mesh('棕榈小院 · 掌状棕榈')
    for x,y,z,r in ((2.897,-4.219,.708,1.211),(1.323,8.268,.249,.86),(-8.711,-4.823,.299,.943)):
        ob=u.put(me,x,y,z,x);ob.scale=(r,r,r)

def build(s):
    if s.get('sdz_woodland_v4'):return json.loads(s['sdz_woodland_v4'])
    m=_palette()
    _vine(s,m);_terrace(s,m);_rock(s,m);_boards(s,m);_court(s,m)
    counts=dict(vine_bays=9,rest_benches=2,stone_calligraphy=1,display_frames=11,court_palms=3)
    s['sdz_woodland_v4']=json.dumps(counts)
    return counts
