"""Procedural, metre-scaled material finishes. No external bitmap dependencies."""
import bpy,math
import land,gate,grove,shore,heritage
def apply(mats,sc):
    greenery=grove.LEAF_COLORS|shore.LEAF_COLORS
    mason=set(shore.ROCK_COLORS)|{heritage.ASH,heritage.LIMESTONE,heritage.PALE,heritage.RIM,heritage.STONE,'#a59f8e','#b4ad9a','#aaa494','#b6ad98','#c4bba6','#c7bea7','#b6ad98','#c3bba4','#cfc3aa','#b5ad9a','#b6afa2','#a27972','#e0d7b7','#d0c7b0','#B7B3A4','#9C9B89'}
    ground={'#91A074','#96A477','#8D9B70','#99A679','#9CA87D','#87986C','#6B7B47','#6E8148','#73864E','#6A804B','#718149','#5D743B',land.grass,'#798850'}
    sports={'#B86457','#B16053','#719882','#C57C72','#627B70','#BA7F73','#B17B70','#AB7061','#6F778B'}
    paving={land.walk,land.pave,land.sand,land.curb,'#C0B49D','#D2CCBC','#CCC8B8','#A49D91','#C5C4BA','#CAC4B8','#CCC8BD','#D5CEB9','#D9D0BB','#C5C1B6','#A7A593'}
    wall={'#E9E4D7','#F7F4EA','#B1B8B9','#E6DFCE','#CBD3D0','#C3C8C8','#DEDFD9','#EBD8B8','#E9BFA1','#CE8D73','#E5E0D7','#E4E2D8','#A5A8A5','#A8B2B2','#899190','#989887','#C6BDAB','#BEBBAF','#82856A','#E3DFD2',*gate.FACADE_STONE,*gate.PALE_STONE,*gate.DARK_STONE}
    # Independent shader graphs let artists edit one material without affecting other tones.
    for key,m in mats.items():
        tree=m.node_tree;nd=tree.nodes;ln=tree.links
        def node(t,x,y):
            u=nd.new('ShaderNode'+t);u.location=(x,y);return u
        def wire(a,b):ln.new(a,b)
        bs=nd.get('Principled BSDF');bs.location=(20,320);nd.get('Material Output').location=(370,320)
        base=list(bs.inputs['Base Color'].default_value)
        def scale(fac):
            if isinstance(fac,(int,float)):fac=(fac,)*3
            return (*(min(1,k*b) for k,b in zip(fac,base)),1.)
        def noise(vec,sz,oct,x,y,rough=.64):
            a=node('TexNoise',x,y);a.inputs['Scale'].default_value=sz
            a.inputs['Detail'].default_value=oct;a.inputs['Roughness'].default_value=rough
            wire(vec,a.inputs[0]);return a.outputs[0]
        def tone(fac,lo,hi,u=.22,v=.78,x=-378,y=390):
            r=node('ValToRGB',x,y)
            r.color_ramp.elements[0].position=u;r.color_ramp.elements[0].color=scale(lo)
            r.color_ramp.elements[1].position=v;r.color_ramp.elements[1].color=scale(hi)
            wire(fac,r.inputs[0]);return r.outputs[0]
        def bump(fac,strength,dist):
            b=node('Bump',-225,-210);b.inputs['Strength'].default_value=strength;b.inputs['Distance'].default_value=dist
            wire(fac,b.inputs['Height']);wire(b.outputs[0],bs.inputs['Normal'])
        if key==land.sea:
            V=node('NewGeometry',-1380,250).outputs[0]
            uv=node('VectorMath',-1120,-70);uv.operation='MULTIPLY';uv.inputs[1].default_value=(1.18,3.15,1);wire(V,uv.inputs[0])
            nn=noise(uv.outputs[0],1.88,4,-750,-140,.47);bump(nn,.35,.042)
            n2=noise(V,.17,4,-790,350,.6)
            wire(tone(n2,(.28,.43,.31),(.87,1.12,.61),.31,.72),bs.inputs['Base Color'])
            bs.inputs['Roughness'].default_value=.091;bs.inputs['Metallic'].default_value=.14
            bs.inputs['Coat Weight'].default_value=.55;bs.inputs['Coat Roughness'].default_value=.064
            bs.inputs['IOR'].default_value=1.335
        elif key in greenery:
            bs.inputs['Roughness'].default_value=.61
            ins=node('ObjectInfo',-810,265)
            wire(tone(ins.outputs['Random'],(.72,.82,.63),(1.14,1.13,.88),0,1),bs.inputs['Base Color'])
            trans=node('BsdfTranslucent',20,-260);trans.inputs[0].default_value=scale((1.27,1.25,.73))
            mix=node('MixShader',358,115);mix.inputs[0].default_value=.26
            wire(bs.outputs[0],mix.inputs[1]);wire(trans.outputs[0],mix.inputs[2])
            out=nd.get('Material Output');out.location=(638,177);wire(mix.outputs[0],out.inputs[0])
        elif key.startswith('@'):
            bs.inputs['Roughness'].default_value=.124
            bs.inputs['Metallic'].default_value=.51;bs.inputs['Base Color'].default_value=scale((.71,.76,.83))
            bs.inputs['Coat Weight'].default_value=.44;bs.inputs['Coat Roughness'].default_value=.077
            geo=node('NewGeometry',-1010,220)
            bump(noise(geo.outputs[0],.49,2,-715,131,.46),.17,.012)
        elif key in ground|sports|paving|wall|mason|{land.asph,land.tar,'#B6B2A6'}:
            lawn=key in ground;tar=key in {land.asph,land.tar}
            if key in mason:
                lo=(.45,.45,.41);hi=(1.064,1.07,1.036);size=3.47;oct=7;sz=67;st=.58;d=.022
            elif key in {'#91A074','#96A477','#8D9B70','#99A679','#9CA87D','#87986C'}:
                lo=(.228,.394,.26);hi=(.62,.81,.49);size=.83;oct=8.2;sz=55;st=.55;d=.058
                if key=='#96A477':hi=(.75,.99,.61);lo=(.25,.45,.29)
            elif lawn:
                lo=(.17,.26,.12);hi=(1.01,1.01,.67);size=.335;oct=7.3;sz=39;st=.57;d=.088
            elif tar:
                lo=.33;hi=.86;size=1.72;oct=6;sz=74;st=.59;d=.019
            elif key in sports:
                lo=(.40,.35,.38);hi=(1,.88,.89);size=.41;oct=7;sz=52;st=.49;d=.02
            elif key in paving:
                lo=.51;hi=1.0;size=.99;oct=5;sz=29;st=.4;d=.024
            else:
                lo=.714;hi=1.03;size=1.1;oct=6;sz=87;st=.36;d=.009
            V=node('NewGeometry',-1290,230).outputs[0]
            ns=noise(V,size,oct,-1000,370,.72)
            high=noise(V,sz,3,-986,-24)
            overlay=node('MixRGB',-705,155);overlay.inputs[0].default_value=.35;wire(ns,overlay.inputs[1]);wire(high,overlay.inputs[2])
            color=tone(overlay.outputs[0],lo,hi,.353,.645,-461,367)
            if key in wall|mason|paving:
                ao=node('AmbientOcclusion',-418,797);ao.inputs['Distance'].default_value=1.16 if key in wall else .48;ao.samples=3
                wire(color,ao.inputs['Color']);mx=node('MixRGB',-145,574);mx.inputs[0].default_value=.46
                wire(color,mx.inputs[1]);wire(ao.outputs[0],mx.inputs[2]);color=mx.outputs[0]
            wire(color,bs.inputs['Base Color']);bump(high,st,d)
            bs.inputs['Roughness'].default_value=.71 if not lawn else .88
            if key in gate.FACADE_STONE+gate.PALE_STONE+gate.DARK_STONE:bs.inputs['Roughness'].default_value=.48
        elif key in {'#B78942','#C8AA6B','#AD8947','#967039'}:
            bs.inputs['Metallic'].default_value=.76;bs.inputs['Roughness'].default_value=.35
    clouds(sc)
def clouds(sc):
    # The sky is sampled in direction space. Keep Nishita for diffuse illumination.
    tr=sc.world.node_tree;nd=tr.nodes;ln=tr.links
    def node(typ,x,y):
        v=nd.new('ShaderNode'+typ);v.location=(x,y);return v
    def w(a,b):ln.new(a,b)
    bg=nd.get('Background');bg.location=(200,410)
    geo=node('TexCoord',-1430,0);v=geo.outputs['Normal']
    axes=node('SeparateXYZ',-1220,-24);w(v,axes.inputs[0])
    z=node('Math',-1000,-90);z.operation='ABSOLUTE';w(axes.outputs[2],z.inputs[0])
    scl=node('VectorMath',-838,-362);scl.operation='SCALE';w(v,scl.inputs[0])
    add=node('Math',-804,-80);add.operation='ADD';add.inputs[1].default_value=.042;w(z.outputs[0],add.inputs[0])
    inv=node('Math',-1080,-370);inv.operation='DIVIDE';inv.inputs[0].default_value=.72;w(add.outputs[0],inv.inputs[1]);w(inv.outputs[0],scl.inputs['Scale'])
    cl=node('TexNoise',-600,-324);cl.inputs['Scale'].default_value=1.34;cl.inputs['Detail'].default_value=7
    cl.inputs['Roughness'].default_value=.61;cl.inputs['Distortion'].default_value=.14;w(scl.outputs[0],cl.inputs[0])
    ramp=node('ValToRGB',-265,-452);ramp.color_ramp.elements[0].position=.52;ramp.color_ramp.elements[1].position=.69
    w(cl.outputs[0],ramp.inputs[0])
    sky=node('ValToRGB',-386,34);sky.color_ramp.elements[0].color=(.77,.86,.91,1);sky.color_ramp.elements[0].position=.019
    sky.color_ramp.elements[1].color=(.065,.206,.52,1);sky.color_ramp.elements[1].position=.68
    sky.color_ramp.elements.new(.29).color=(.207,.458,.815,1)
    w(z.outputs[0],sky.inputs[0])
    mix=node('MixRGB',-20,-100);mix.inputs[2].default_value=(1.8,1.74,1.61,1)
    w(sky.outputs[0],mix.inputs[1]);w(ramp.outputs[0],mix.inputs[0])
    day=node('Background',212,-90);day.inputs['Strength'].default_value=2.44;w(mix.outputs[0],day.inputs[0])
    ray=node('LightPath',100,815);vis=node('Math',380,725);vis.operation='MAXIMUM';w(ray.outputs['Is Camera Ray'],vis.inputs[0]);w(ray.outputs['Is Glossy Ray'],vis.inputs[1])
    ms=node('MixShader',640,367);w(vis.outputs[0],ms.inputs[0]);w(bg.outputs[0],ms.inputs[1]);w(day.outputs[0],ms.inputs[2])
    out=nd.get('World Output');out.location=(886,356);w(ms.outputs[0],out.inputs[0])

