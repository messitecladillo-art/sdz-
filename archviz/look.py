"""Metre-space procedural finishes for the Xinmin West Road campus."""
import bpy, math
from mathutils import Vector

class Graph:
    def __init__(self,nt):
        self.nt=nt
        self.col={}
    def node(self,kind,label='',x=-600,y=None):
        n=self.nt.nodes.new('ShaderNode'+kind)
        n.label=label
        if y is None:y=self.col.get(x,850)
        n.location=(x,y);self.col[x]=y-255
        return n
    def put(self,n,k,v):
        if isinstance(v,bpy.types.NodeSocket):self.nt.links.new(v,n.inputs[k])
        else:n.inputs[k].default_value=v
    def math(self,op,a,b,x=-380,clamp=False,label=''):
        n=self.node('Math',label,x);n.operation=op;n.use_clamp=clamp
        self.put(n,0,a);self.put(n,1,b);return n.outputs[0]
    def mul(self,a,b,x=-380):return self.math('MULTIPLY',a,b,x)
    def add(self,a,b,x=-380):return self.math('ADD',a,b,x)
    def stretch(self,v,k,x=-1850):
        n=self.node('VectorMath','公制坐标',x);n.operation='MULTIPLY'
        self.put(n,0,v);self.put(n,1,k);return n.outputs[0]
    def noise(self,v,scale,detail=4,rough=.61,x=-1390,label=''):
        n=self.node('TexNoise',label,x)
        self.put(n,0,v);self.put(n,'Scale',scale);self.put(n,'Detail',detail);self.put(n,'Roughness',rough)
        return n.outputs['Fac']
    def remap(self,val,a,b,c=0,d=1,x=-1100,label=''):
        n=self.node('MapRange',label,x);n.clamp=True
        for k,v in enumerate((val,a,b,c,d)):self.put(n,k,v)
        return n.outputs[0]
    def mix(self,fac,a,b,x=-200,mode='MIX',label=''):
        n=self.node('MixRGB',label,x);n.blend_type=mode
        for k,v in enumerate((fac,a,b)):self.put(n,k,v)
        return n.outputs[0]
    def bump(self,val,amt,depth,prev=None,x=770):
        n=self.node('Bump','细部起伏 / m',x)
        for k,v in [('Height',val),('Strength',amt),('Distance',depth)]:self.put(n,k,v)
        if prev is not None:self.put(n,'Normal',prev)
        return n.outputs[0]

def master(role):
    square=role=='釉面小方砖';wall=role in ('水洗面砖','釉面小方砖');road=role=='雨后柏油';paving=role=='青石铺装'
    stone=role=='池岸湖石';soil=role=='林地';wood=role=='旧木'
    nt=bpy.data.node_groups.new('材质库 · '+role,'ShaderNodeTree')
    for name,mode,tp in [('原色','INPUT','Color'),('颜色','OUTPUT','Color'),('粗糙度','OUTPUT','Float'),('法线','OUTPUT','Vector')]:
        nt.interface.new_socket(name=name,in_out=mode,socket_type='NodeSocket'+tp)
    q=Graph(nt)
    col=nt.nodes.new('NodeGroupInput');col.location=(-1210,1340)
    out=nt.nodes.new('NodeGroupOutput');out.location=(1830,352)
    geo=q.node('NewGeometry','世界空间（米）',-2450,620)
    v=geo.outputs['Position']
    xyz=q.node('SeparateXYZ','垂直高度',-2180,570);q.put(xyz,0,v);z=xyz.outputs[2]
    macro=q.noise(v,.66 if road else .42,6,.68,-1730,'大尺度旧化')
    grain=q.noise(v,165 if road else 96 if wall else 54,3,.67,-1730,'砂砾 / 细孔')
    streaks=q.noise(q.stretch(v,(4.35,4.35,.245),-2110),1.4,4,.64,-1710,'雨水纵向挂痕')
    vert=q.remap(streaks,.43,.72,0,1,-1450)
    phase=q.math('FLOORED_MODULO',q.add(z,-.89,-1750),3.84,-1475)
    sill=q.remap(phase,2.49,3.83,.02,1,-1220,'窗台下与墙顶')
    crest=q.remap(z,13.6,20,.03,1,-1190)
    fall=q.mul(vert,q.math('MAXIMUM',sill,crest,-964),-737)
    hair=q.remap(macro,.19,.82,.74 if wall else .51,1.08,-1140)
    wetline=q.add(z,q.mul(q.add(macro,-.5,-1440),.41,-1160),-943)
    wet=q.remap(wetline,-1.24 if stone else .06,-.72 if stone else .71,1,0,-690,'潮湿水线' if stone else '雨溅返碱')
    ao=q.node('AmbientOcclusion','墙脚与接缝',-660,-960);ao.samples=2
    q.put(ao,'Distance',.68 if wall else .32)
    occ=q.remap(ao.outputs['AO'],.26,1,1,0,-391)
    moss=q.mul(wet,q.add(.24,q.mul(occ,.76,-180),35),216)
    tint=q.mix(1,col.outputs[0],hair,-412,'MULTIPLY')
    tint=q.mix(q.mul(fall,.28 if wall else .17,-446),tint,(.38,.31,.24,1),-168,'MULTIPLY','垂直锈迹')
    tint=q.mix(q.mul(moss,.75 if stone else .51,434),tint,(.18,.26,.097,1),665,'MULTIPLY','根部苔藓')
    tint=q.mix(q.mul(occ,.32,449),tint,(.39,.395,.33,1),885,'MULTIPLY')
    rough=q.remap(grain,.21,.76,.415 if wall else .49,.72 if wall else .87,349,'微表面')
    h=grain
    if wall or paving:
        if wall:
            # Rotate texture space onto each facade. Use true 95 x 45 mm tiles.
            norm=q.node('SeparateXYZ','墙面朝向',-2160,-2080);q.put(norm,0,geo.outputs['True Normal'])
            across=q.math('SUBTRACT',q.mul(xyz.outputs[0],norm.outputs[1],-1710),q.mul(xyz.outputs[1],norm.outputs[0],-1710),-1450)
            axes=q.node('CombineXYZ','面砖坐标',-1170,-1850);q.put(axes,0,across);q.put(axes,1,z)
            uv=axes.outputs[0]
        else:uv=v
        br=q.node('TexBrick','小面砖' if wall else '错缝石板',-818,-1630);br.offset=0 if wall else .5
        for k,val in [('Vector',uv),('Scale',1.),('Mortar Size',.00272 if square else .0014 if wall else .0037),('Mortar Smooth',.35 if square else .72),('Brick Width',.093 if square else .095 if wall else .89),('Row Height',.093 if square else .045 if wall else .46)]:
            q.put(br,k,val)
        seam=br.outputs['Fac']
        if wall:seam=q.mul(seam,q.remap(q.math('ABSOLUTE',norm.outputs[2],0,-1110),.1,.78,1,0,-836),-370)
        tint=q.mix(q.mul(seam,.93 if square else .31,678),tint,(.36,.343,.303,1),1120,'MULTIPLY')
        h=q.add(q.mul(grain,.41,115),q.mul(seam,-1.34 if square else -.75,112),375)
        if square:
            rough=q.mix(seam,q.remap(grain,.2,.8,.24,.386,526,'旧釉面'),(.723,.723,.723,1),925)
    if wood:
        fibres=q.noise(q.stretch(v,(3.,3.,25.)),4.1,3,.64,-1463,'木纹')
        tint=q.mix(1,tint,q.remap(fibres,.2,.82,.46,1.18,-1110),1120,'MULTIPLY')
        h=fibres
    if road or paving:
        pool=q.noise(q.stretch(v,(.73,1.21,1.)),.69,5,.65,-1435,'低洼处积水')
        threshold=q.add(pool,q.mul(macro,.32,-1101),-881)
        mask=q.remap(threshold,.718 if road else .752,.736 if road else .785,0,1,-546,'水洼边缘')
        rough=q.mix(mask,q.remap(grain,.2,.8,.44,.66,157,'干处均值 0.55'),(.02,.02,.02,1),910,label='薄水膜 0.02')
        tint=q.mix(mask,tint,(.39,.43,.445,1),1343,'MULTIPLY')
        h=q.mix(mask,h,q.mul(grain,.024,480),717)
    elif stone:
        rough=q.mix(wet,rough,(.105,.105,.105,1),942)
        pores=q.noise(v,12.2,6,.68,-1414,'石面孔隙与矿物斑')
        stains=q.remap(pores,.282,.70,.51,1.2,-1050)
        tint=q.mix(.68,tint,stains,1112,'MULTIPLY','风化麻面')
        h=q.add(h,q.mul(pores,2.54,-776),695)
    if soil:
        tint=q.mix(1,tint,(.45,.59,.347,1),1120,'MULTIPLY');rough=q.remap(macro,.2,.8,.67,.95,1102)
    normal=q.bump(h,.55 if stone else (.58 if square else .32),.017 if stone else .0024 if square else .00145 if wall else .007 if road else .005,x=1420)
    q.put(out,0,tint);q.put(out,1,rough);q.put(out,2,normal)
    return nt

def transparent(m,water=False):
    m.use_nodes=True;m.use_backface_culling=False
    nt=m.node_tree;nt.nodes.clear();q=Graph(nt)
    bs=q.node('BsdfPrincipled','砚池 · 折射' if water else '双面浮法玻璃',180,550)
    out=q.node('OutputMaterial','表面与介质',550,500)
    q.put(bs,'Transmission Weight',1.);q.put(bs,'Metallic',0.)
    q.put(bs,'Base Color',(.834,.982,.94,1) if water else (.954,.99,1,1))
    q.put(bs,'IOR',1.333 if water else 1.52);q.put(out,'Surface',bs.outputs[0])
    pos=q.node('NewGeometry','位置',-1660,380).outputs['Position']
    if water:
        ab=q.node('VolumeAbsorption','青碧池水 · 红光优先衰减',170,-295)
        q.put(ab,'Density',1.48);q.put(ab,'Color',(.102,.828,.631,1))
        mist=q.node('VolumeScatter','表层悬浮微粒',110,-584)
        q.put(mist,'Color',(.463,.942,.812,1));q.put(mist,'Anisotropy',.14)
        zz=q.node('SeparateXYZ','距水面的深度',-1120,-643);q.put(zz,0,pos)
        q.put(mist,'Density',q.remap(zz.outputs[2],-1.59,-1.194,.46,1.42,-673,'上层乳光 · 每米'))
        plus=q.node('AddShader','选择性吸收与微散射',390,-206)
        q.put(plus,0,ab.outputs[0]);q.put(plus,1,mist.outputs[0]);q.put(out,'Volume',plus.outputs[0])
        a=q.noise(q.stretch(pos,(1.,2.7,1.),-1390),1.83,4,.54,-1020,'微风长波')
        b=q.noise(q.stretch(pos,(2.1,4.9,1.),-1390),4.71,2,.46,-1020,'毛细短波')
        n=q.bump(a,.255,.025,x=-570);n=q.bump(b,.157,.0039,n,-260)
        q.put(bs,'Normal',n);q.put(bs,'Roughness',q.remap(b,.25,.7,.043,.103,-530))
        m['sdz_role']='pond'
    else:
        dirt=q.noise(q.stretch(pos,(1.62,1.62,.42),-1410),5.08,5,.68,-1010,'玻璃水渍')
        q.put(bs,'Roughness',q.remap(dirt,.26,.73,.03,.08,-740,'0.03 – 0.08'))
        q.put(bs,'Normal',q.bump(dirt,.12,.00027,x=-375))
        m['sdz_role']='glass'

def finish(scene):
    sets={}
    for role,keys in [
      ('雨后柏油','777D80 626A6C 7E8078'),
      ('水洗面砖','E9E4D7 E6DFCE ECE0CC EADCC8 EADCC9 EBD8B8 E3DECA E5D6B9 E2DCCA E8E3D8 E9BFA1 E4E2D8 E5E0D7 E5DACA DEDFD9 CE8D73 CA9679 E3BB95 D4D2C9 E1E1D7 E5D6B9'),
      ('青石铺装','ADAEAB B4B3A8 BEBFBA C5C4BA CCC8BD C5C1B6 D5CEB9 D9D0BB D2CCBC A49D91 C9C2AF CCC8B8 A6A698 CAC4B8'),
      ('林地','748750 667441 5D743B 798850 6B7B47 73864E 6E8148 6A804B 718149 91A074 96A477 87986C 8D9B70 9CA87D 99A679 567236'),
      ('旧木','703E3D 4E3637 573832 714C42 895F42 7B573D 654936 7E5E48 8D7157 98776E A27972 8D6760 A27D73 9C766B 694D3E 7C5B44 4F3E33 634D3A 775E48 715640 72543D 885137 A3714A 90603A A16A3C 925638'),
      ('池岸湖石','B9B39E C9C0A8 DBD0B8 A69D88 B6AD99 A59C88 ABA38E 9D9583 B4AC97 A79A84 AFA28D 9C907D B9AB94 959786 9C9F8D 8A8D80 A5A795 777B65 787D68 6C725F B5B4A0 A8AC90 8B9278 797F67 ABA69A 857E6F 948C7B BDB7A6 A59F8E B4AD9A AAA494 B6AD98 C4BBA6 C7BEA7 C3BBA4 CFC3AA B5AD9A B6AFA2 9C9B89 B7B3A4 707164 797B6D A19F90 C2C0B1 BEBCAC C4C0B1 D1CAB9'),
      ('天然石材','D7D1C4 D6D2C8 C3BBA6 CBC1AD C7BDA8 CDC3AE C5BCA8 D0CBB9 D9D4C1 D7D0BC D3CDBA DDD6C2 A39E8E C9C5B4 CCC6B4 A5A8A5 B7BDB9 C6BDAB F7F4EA B1B8B9 CBD3D0 C3C8C8 899190 A8B2B2 E3DFD2 82856A AFA798 7D796C 777366 777266 827B6D')]:
        sets.update({k:role for k in keys.split()})
    lib={role:master(role) for role in sorted(set(sets.values()))}
    square_tiles=master('釉面小方砖')
    vertical=square_tiles.copy();vertical.name='材质库 · 成达楼竖条釉砖'
    brick=next(n for n in vertical.nodes if n.type=='TEX_BRICK')
    brick.inputs['Brick Width'].default_value=.049
    brick.inputs['Row Height'].default_value=.168
    brick.inputs['Mortar Size'].default_value=.00184
    for m in list(bpy.data.materials):
        k=m.name.lstrip('#').upper()
        if '@' in m.name or m.get('is_school_glass'):
            transparent(m,'375845' in m.name);continue
        if m.name.startswith('光源'):
            bs=m.node_tree.nodes.get('Principled BSDF')
            if bs:bs.inputs['Emission Strength'].default_value=2.6
            continue
        if k not in sets and not m.get('sdz_surface'):continue
        role=m.get('sdz_surface',sets.get(k))
        if role not in lib:continue
        m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();q=Graph(nt)
        n=nt.nodes.new('ShaderNodeGroup');n.node_tree=vertical if m.get("sdz_vertical_tile") else square_tiles if m.get("sdz_square_tile") else lib[role];n.location=(-365,365);n.width=220
        n.inputs[0].default_value=m.diffuse_color
        bs=q.node('BsdfPrincipled',role,0,430);out=q.node('OutputMaterial','',392,408)
        for i,s in enumerate(('Base Color','Roughness','Normal')):q.put(bs,s,n.outputs[i])
        if m.get('sdz_square_tile') or m.get("sdz_vertical_tile"):
            q.put(bs,'Coat Weight',.145);q.put(bs,'Coat Roughness',.291)
        q.put(out,'Surface',bs.outputs[0]);m['sdz_role']=role
    for o in list(scene.objects):
        if o.type=='MESH' and '临水叠石与岩隙' in o.name:
            # Keep the real fractured silhouette and seams of the boulders,
            # but smooth the normals across each individual rock.
            o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
            o.data.update()
        if o.type!='MESH' or o.get('arch_no_bevel') or o.data.name.startswith('~'):continue
        if not (o.name.startswith(('01 ','02 ','03 ','04 ','南门','06 ','05 ')) or o.get('sdz_bevel')):continue
        if any(p in o.name for p in ['实拍题字','校徽','荷叶','菖蒲','岸坡低灌','街树','错缝砌筑','小旗','流苏','街廓','临水叠石']):continue
        mod=o.modifiers.new('细磨边 · 三段公制倒角','BEVEL')
        mod.width=.006 if '桥' in o.name else .0035 if o.name.startswith('01 ') else .004
        mod.segments=3;mod.limit_method='ANGLE';mod.angle_limit=math.radians(33)
        mod.use_clamp_overlap=True;mod.harden_normals=True
        o['sdz_bevel_mm']=mod.width*1000
    print('SDZ SURFACES',len(lib),'groups',sum('sdz_bevel_mm' in ob for ob in scene.objects),'bevelled',flush=True)
