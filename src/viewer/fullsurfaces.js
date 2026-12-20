import * as THREE from 'three';

// Drop-in V7 path, same WebGL2 and Three r169 interface as fullsurfaces.js.
// No geometry, visibility, depth format, MSAA, lighting or AO settings change.

// Blender V7 exports scene-wide material indices. A single lookup keeps every
// original pigment, BSDF and finish even when one primitive spans many rooms.
// Counts, dimensions, seed units and ramp positions follow the .blend scripts.
const leaf = {
  香樟:['233d21','809450'], 法桐:['354421','a1a255'], 银杏:['83903c','e0b63a'],
  垂柳:['435e2c','a1ac5e'], 雪松:['1c3730','64816e'], 绿篱:['243a22','668044'],
  落叶:['976528','dfad42']
};
const bark = {
  香樟:['564d3e','78705a','918875'], 法桐:['6d6c56','8b8770','c4b797'],
  银杏:['504936','73634d','968671'], 垂柳:['474335','665b46','8e8167'],
  雪松:['534c41','6e6555','8e846f'], 绿篱:['493f31','675842','81705a']
};
const pebbleColors = {
  ash:[[.12,.126,.099],[.56,.545,.472]], light:[[.27,.263,.223],[.63,.609,.524]],
  edge:[[.122,.123,.097],[.40,.390,.332]], mortar:[[.104,.113,.084],[.227,.225,.182]],
  bank:[[.194,.176,.125],[.624,.563,.422]], bank2:[[.185,.18,.139],[.558,.513,.386]],
  wet:[[.052,.069,.04],[.39,.375,.275]], agedcap:[[.102,.122,.072],[.518,.503,.413]],
  script:[[.027,.034,.025],[.114,.125,.083]], engrave:[[.15,.149,.128],[.314,.303,.264]]
};
// Tile width, course height and half joint in metres from each _cladding call.
const tiles = {
  '成达露台·米黄竖条砖':[.055,.214,.0022], '成达露台·白釉内墙砖':[.269,.279,.00178],
  '成达·露台风化瓷砖':[.212,.214,.0032], '成达·廊内浅瓷砖':[.206,.209,.0018],
  '成达·内院淡赭条砖':[.067,.197,.0021], '成达·梯间小白砖':[.203,.203,.0014],
  '中廊梯口·釉面砖':[.22,.30,.0025], '教学平台·乳白墙裙':[.221,.298,.0025],
  '西廊·细釉砖':[.103,.103,.0026], '西廊·灰蓝色砖':[.103,.103,.0026],
  '西廊·釉面勒脚':[.101,.101,.0022], '大成·背光走廊釉砖':[.199,.299,.0028],
  '大成·蓝灰小砖':[.098,.098,.002], '大成·四层白釉砖':[.22,.30,.0025],
  '大成·浅灰外墙方砖':[.098,.098,.002], '大成·浅蓝腰线':[.098,.098,.002],
  '大成·象牙小砖':[.10,.10,.0022], '大成·蓝灰釉面小砖':[.10,.10,.0023],
  '大成·雨后花岗石':[4.45/6,4.45/6,.0026], '宿舍·方砖花池':[.139,.14,.004],
  '宿舍·米色地砖':[.6,.6,.0024], '宿舍·石阶踏面':[.762,.33,.002],
  '小院·pink':[.079,.079,.0019], '小院·tile':[.078,.078,.0019],
  '小院·blue':[.078,.078,.0019], '小院·paving':[.395,.395,.0028],
  '馆前廊·蓝灰小方砖':[.105,.105,.003], '馆前廊·横带灰板':[4.689,.413,.004],
  '外廊·乳白方砖':[.104,.104,.002], '外廊·雾蓝瓷砖':[.103,.103,.002],
  '外廊·石板路':[.742,.742,.0031], 'V7来秀·米白墙裙':[.231,.316,.0025],
  'V7来秀·浅蓝小砖':[.099,.099,.0018], '文昌·内墙釉砖':[.30,.30,.002],
  '文昌苑·小院蓝砖':[.11,.11,.002]
};
const finishes = {雨后柏油:1,青石铺装:2,水洗面砖:3,釉面小方砖:4,成达楼竖条釉砖:5,
  池岸湖石:6,林地:7,旧木:8,天然石材:9,glass:10};
const pitches = {红色塑胶面层:7.6,球场绿色面层:2.8,球场蓝色缓冲带:4.8,外围青绿塑胶:4.4,天然草坪斑驳:.245};
const brickColors = {
  tiles:[[.118,.118,.0036],'c9c7bf','cfccc4','777c77'],
  grid:[[.286,.286,.008],'c2b9a9','d5ccbb','736d62'],
  oldbrick:[[.367,.127,.005],'837c72','60564a','4b473e']
};
const color = hex => new THREE.Color('#'+hex).toArray();

function surfaceTable(materials) {
  const rows=8, width=256, height=Math.ceil(materials.length/width)*rows;
  const data=new Float32Array(width*height*4);
  materials.forEach((m,i)=>{
    const put=(r,a)=>data.set(a,((i>>8)*rows*width+(i&255)+r*width)*4);
    const name=(m.name||'').replace(/\s/g,'').replace(/^教室·/,'').replace(/\.\d{3}$/,'');
    const key=name.split('·').pop(), nodes=(m.nodes||[]).join(' ');
    let kind=finishes[m.role] || 0, coat=m.coat||0, cr=m.coatRough??.03, thin=0;
    let param=[0,0,0,0], a=[0,0,0], b=[0,0,0], c=[0,0,0];
    if (!kind) for (const [k,value] of Object.entries(finishes)) {
      if(nodes.includes('材质库 · '+k)) kind=value;
    }
    if(m.tile==='vertical'||nodes.includes('成达楼竖条釉砖')) kind=5;
    else if(m.tile==='square'||nodes.includes('釉面小方砖')) kind=4;
    if(kind===4||kind===5) {coat=.145;cr=.291;}
    if(!kind) {
      if(tiles[name]) {kind=11;param=tiles[name];}
      else if(/拼接人造草坪|短绒草毯/.test(name)) kind=12;
      else if(/水磨石|乳白预制方台|斑点花岗石|磨石子踏步|磨石颗粒|花岗岩踏步|浅灰磨石地坪/.test(name)) kind=13;
      else if(name.startsWith('园林写实·')) {
        const species=key.replace(/(树皮|叶)$/,'');
        if (key.endsWith('树皮')&&bark[species]) {
          kind=14;[a,b,c]=bark[species].map(color);param=[+(species==='法桐'),...color('a49c7f')];
        } else if(key.endsWith('叶')&&leaf[species]) {
          kind=15;[a,b]=leaf[species].map(color);thin=.30;
        }
      } else if(name.startsWith('文昌实拍七·')&&/^(wood|honey|chair|walnut|skin)$/.test(key)) {
        kind=16;param=/wood|honey/.test(key)?[18,2,28]:[25,25,2];
      } else if(name.startsWith('成达楼门厅·')&&/香槟石墙|米色柱面|大堂磨石地坪|浮雕红棕石底/.test(key)) {
        kind=17;param=key==='浮雕红棕石底'?[24,.36]:key==='大堂磨石地坪'?[165,.35]:[3.4,.095];
        coat=.11;cr=.235;
      } else if(name==='宿舍·雨后水泥') kind=18;
      else if(name==='实拍门厅·lino'||name==='梯间对照·stone') {
        kind=19;const lino=key==='lino';param=lino?[196,.27,.71]:[235,.34,.66];
        a=lino?[.116,.099,.085]:[.111,.103,.098]; b=lino?[.61,.584,.514]:[.615,.599,.56];
      } else if(name.startsWith('体育区实拍·')&&pitches[key]) {kind=20;param=[pitches[key]];}
      else if(name.startsWith('砚池复原·')&&pebbleColors[key]) {kind=21;[a,b]=pebbleColors[key];}
      else if(name.startsWith('砚池复原·')&&/^(leaf|reed)2?$/.test(key)) thin=.32;
      else if(name.startsWith('校史与纪念庭·')&&/^(bronze|patina|maroon|edge)$/.test(key)) {
        kind=22;param=/bronze|patina/.test(key)?[141,.0026]:[169,.00044];
      } else if(name.startsWith('外梯写生·')) {
        if(/^(rim|tile)$/.test(key)) kind=23;
        if(/^(stone|step|asphalt)$/.test(key)) {kind=24;param=[key==='asphalt'?28:92];}
        if(/^(glass|dusk)$/.test(key)){coat=.68;cr=.13;}
      } else if(name.startsWith('体育馆内·')&&/^(plank|board)$/.test(key)) {
        kind=25;param=key==='plank'?[1.72,.095,.0017,.49]:[.31,.31,.0045,0];
        [a,b,c]=key==='plank'?[[.89,.693,.372],[.657,.446,.206],[.24,.112,.063]]:
          [[.72,.68,.60],[.66,.64,.58],[.95,.92,.88]];
      } else if(name.startsWith('水巷与车院·')&&brickColors[key]) {
        kind=key==='grid'?26:27;
        const [dim,...rgb]=brickColors[key];param=[...dim,key==='oldbrick'?.5:0];[a,b,c]=rgb.map(color);
      } else if(name==='水巷与车院·water') {kind=28;coat=.48;cr=.087;}
      else if(/卵石折枝花心|白卵石与深色拼花/.test(name)) {
        kind=29;param=name.startsWith('环青桥')?[-52.35,-33.22,1]:[-84.50,-62.50,0];
      }
    }
    if(name==='成达露台·南侧排窗蓝灰玻璃')coat=.38;
    put(0,[kind,m.rough??.5,m.metal??0,m.trans??(kind===10?1:0)]);
    const glow=/荧光管/.test(name)&&m.emit>0?[1.288,.946,.663]:m.glow||[0,0,0];
    put(1,[...glow.slice(0,3),m.emit||0]);
    put(2,param);put(3,a);put(4,b);put(5,c);put(6,[coat,cr,thin,m.ior??(kind===10?1.52:1.5)]);
    put(7,m.rgb?.slice(0,3)||[1,1,1]);
  });
  const t=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,THREE.FloatType);
  t.name='V7 · Blender surface parameters';t.needsUpdate=true;
  return t;
}


// Survey rectangles from classrooms.BLOCKS. Reconstruct classroom partition
// positions from the centres of the lamps themselves, including the shifts
// of partitions to clear individual windows. Coordinates here are Three Y-up.
const classroomBlocks=[
  [111.04,213.27,59.55,9.04,5,3.84], [59.4,217.4,37.6,19.3,5,3.76],
  [72.6,177.67,58.2,9.34,5,3.84], [48.9,196,9.3,23.8,5,3.84],
  [124.45,155.1,29.2,30.2,4,4.05], [123,95,32,10,5,3.7],
  [123.1,121.5,32.4,11.65,5,3.7], [155.6,232.4,9.35,38,5,3.74],
  [177.6,253.9,47.7,12.1,5,3.74]
];
function classroomBounds(lights) {
  const areas=new Map(),rooms=lights.filter(l=>/教室.*4000/.test(l.name));
  for(const [east,south,w,d,levels,h] of classroomBlocks){
    const axis=w>=d?0:2, across=2-axis;
    const mid=axis===0?east-150:south-213, center=axis===0?213-south:east-150;
    const half=Math.min(w,d)*.5-.19, count=Math.round(Math.max(w,d)/8);
    const span=(Math.max(w,d)-.38)/count,low=mid-span*count*.5;
    const rows=half>7.31?[[-half,-.99],[.99,half]]:[[-half+1.44,half]];
    for(const [v0,v1] of rows) {
      const cross=(center+(v0+v1)*.5)*(axis===0?-1:1),side=(v1-v0)*.5;
      const matches=rooms.filter(({pos:p})=>Math.abs(p[across]-cross)<.76&&
        Math.abs(p[axis]-mid)<span*count*.5&&p[1]<h*levels&&
        Math.abs((p[1]+.432)/h-Math.round((p[1]+.432)/h))<.012);
      let left=low;
      for(let j=0;j<count;j++) {
        const range=matches.filter(l=>Math.floor((l.pos[axis]-low)/span)===j);
        let right=low+(j+1)*span;
        if(range.length&&j<count-1) {
          const boundary=2*range[0].pos[axis]-left;
          if(Math.abs(boundary-right)<1.02)right=boundary;
        }
        for(const l of range) {
          const y=l.pos[1]+.48-h-.035;
          const roomAxis=l.pos[across],halfRow=side+Math.abs(roomAxis-cross);
          areas.set(l,axis===0?[left,y,roomAxis-halfRow,right,l.pos[1],roomAxis+halfRow]:
            [roomAxis-halfRow,y,left,roomAxis+halfRow,l.pos[1],right]);
        }
        left=right;
      }
    }
  }
  return areas;
}

function actualFloor(l,terrain) {
  const [x,y,z]=l.pos;
  const back=/体育馆|比赛场|泳池/.test(l.name)&&y>6?Math.min(9,y):3.18;
  const hint=y-back, samples=[];
  if(terrain?.heightAt) {
    for(const [i,j] of [[0,0],[-1,0],[1,0],[0,1],[0,-1],[1,1],[-1,-1],[-1,1],[1,-1]]) {
      const floor=terrain.heightAt(x+i*1.17,z+j*1.17,hint);
      if(Number.isFinite(floor)&&floor<y-1.72&&floor>hint-1.65)samples.push(floor);
    }
  }
  // A median avoids choosing a chair seat, a stair nosing, or a flower bed.
  if(samples.length)return samples.sort((a,b)=>a-b)[samples.length>>1]-.04;
  return Math.abs(hint)<.7?-.08:hint-.24;
}

function areaClusters(source,terrain,intensity) {
  const lights=(source||[]).filter(l=>l.type==='AREA'&&l.energy>0);
  if(!lights.length||intensity===0)return null;
  const rooms=classroomBounds(lights),fields=[];
  // Blender keeps a detached set of reference interiors kilometres away.
  // Use separate coordinate ranges for its emitters and the surveyed campus.
  const grids=[0,1].map(()=>({lo:[Infinity,Infinity,Infinity],hi:[-Infinity,-Infinity,-Infinity],count:0}));
  const pi=Math.PI;
  for(const l of lights) {
    const [x,y,z]=l.pos, disk=l.shape==='DISK'||l.shape==='ELLIPSE';
    const w=Math.max(l.size,.001), d=Math.max((l.shape==='DISK'||l.shape==='SQUARE')?w:l.sizeY||w,.001);
    const axis=new THREE.Vector3().fromArray(l.toward).normalize();
    const u=new THREE.Vector3().fromArray(l.matrix,0).normalize().multiplyScalar(w*.5);
    const v=new THREE.Vector3().crossVectors(axis,u).normalize().multiplyScalar(d*.5);
    const bounds=rooms.get(l) || (() => {
      const floor=actualFloor(l,terrain);
      const penumbra=Math.min(5,Math.max(1.8,(y-floor)*1.1));
      const rx=Math.abs(u.x)+Math.abs(v.x)+penumbra;
      const rz=Math.abs(u.z)+Math.abs(v.z)+penumbra;
      const ry=Math.abs(u.y)+Math.abs(v.y);
      return [x-rx,floor,z-rz,x+rx,y+ry+(axis.y>-.95?penumbra:0),z+rz];
    })();
    const grid=grids[+(Math.abs(x)>400||y< -30||Math.abs(z)>450)],{lo,hi}=grid;
    grid.count++;
    for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],bounds[j]);hi[j]=Math.max(hi[j],bounds[j+3]);}
    const color=/教室.*4000/.test(l.name)&&l.color.every(k=>k===1)?[1.414,.924,.534]:l.color;
    const radiance=l.energy/(pi*w*d*(disk?pi/4:1));
    fields.push({bounds,grid,values:[x,y,z,Math.cos((l.spread||pi)*.5),
      ...axis.toArray(),bounds[1], ...u.toArray(),bounds[4], ...v.toArray(),+disk,
      ...color.map(c=>c*radiance),rooms.has(l)?.085:Math.min(1.45,Math.max(.35,.28*(y-bounds[1]))),
      bounds[0],bounds[2],bounds[3],bounds[5]]});
  }
  // Packed CSR grid. Keep every light ID even in heavily overlapping clusters.
  // The largest table occupies 8 MiB, plus at most 6 MiB during construction.
  let pitch=2,cells,refs;
  for(;;) {
    cells=0;refs=0;
    for(const grid of grids) {
      if(!grid.count){grid.lo=[0,0,0];grid.hi=[0,0,0];}
      const dims=grid.dims=grid.hi.map((v,i)=>1+Math.floor((v-grid.lo[i])/pitch));
      grid.start=cells;
      cells+=dims[0]*dims[1]*dims[2];
    }
    for(const f of fields) {
      const b=f.box=f.bounds.map((v,i)=>Math.floor((v-f.grid.lo[i%3])/pitch));
      refs+=(1+b[3]-b[0])*(1+b[4]-b[1])*(1+b[5]-b[2]);
    }
    if(cells<=1572864&&cells+1+refs+fields.length*24<=2097152)break;
    if(!Number.isFinite(cells+refs)||pitch>512)throw new Error('面灯坐标或范围无效');
    pitch*=1.25;
  }
  const start=fields.length*24, indices=start+cells+1;
  const width=1024,height=Math.ceil((indices+refs)/(width*4));
  const data=new Float32Array(width*height*4), ptr=new Uint32Array(cells+1);
  function visit(callback) {
    for(let id=0;id<fields.length;id++) {
      const [x0,y0,z0,x1,y1,z1]=fields[id].box;
      const grid=fields[id].grid,dims=grid.dims;
      for(let z=z0;z<=z1;z++) for(let y=y0;y<=y1;y++) {
        const row=grid.start+(z*dims[1]+y)*dims[0];
        for(let x=x0;x<=x1;x++)callback(row+x,id);
      }
    }
  }
  fields.forEach((f,i)=>data.set(f.values,24*i));
  visit(i=>ptr[i]++);
  for(let i=0,k=indices;i<=cells;i++){k+=ptr[i];ptr[i]=k;}
  visit((i,id)=>{data[--ptr[i]]=id;});
  // Zero = empty, negative = -(single light ID+1). Positive entries
  // contain (count,offset) in a single exactly representable float32 integer.
  // Both lists and iteration order are untouched. On larger inputs keep CSR.
  const bits=Math.max(1,Math.ceil(Math.log2(refs+1))), scale=2**bits;
  let peak=0;
  for(let i=0;i<cells;i++)peak=Math.max(peak,ptr[i+1]-ptr[i]);
  const packed=peak*scale+refs<16777216;
  if(packed) {
    for(let i=0;i<cells;i++){
      const first=ptr[i],count=ptr[i+1]-first;
      data[start+i]=!count?0:count===1?-1-data[first]:count*scale+first-indices;
    }
  } else data.set(ptr,start);
  const texture=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,THREE.FloatType);
  texture.name='V7 · Blender area lights';texture.needsUpdate=true;
  return {texture,packed,bits,indices,count:lights.length,onsite:grids[0].count,rooms:rooms.size,uniforms:{
    sdzAreas:{value:texture}, sdzAreaPower:{value:intensity},
    sdzOriginStep:{value:new THREE.Vector4(...grids[0].lo,1/pitch)},
    sdzGrid:{value:new THREE.Vector4(...grids[0].dims,start)},
    sdzAnnexStep:{value:new THREE.Vector4(...grids[1].lo,1/pitch)},
    sdzAnnexGrid:{value:new THREE.Vector4(...grids[1].dims,start+grids[1].start)}
  }};
}

const areaHeader= /* glsl */`
uniform highp sampler2D sdzAreas;
uniform vec4 sdzOriginStep;
uniform vec4 sdzGrid;
uniform vec4 sdzAnnexStep;
uniform vec4 sdzAnnexGrid;
uniform float sdzAreaPower;
vec4 sdzLightData(int i) {
  return texelFetch(sdzAreas,ivec2(i&1023,i>>10),0);
}
int sdzIndex(int i) {return int(sdzLightData(i>>2)[i&3]);}
vec3 sdzEdge(vec3 p,vec3 q) {
  vec3 edge=cross(p,q);
  float sine=max(1.e-10,length(edge));
  return edge*(atan(sine,dot(p,q))/sine);
}
// Integrate the area light's projected solid angle, avoiding point-source
// singularities at close range. Each edge contributes a great-circle arc.
vec3 sdzSolidAngle(vec3 d,vec3 u,vec3 v,bool disk) {
  vec3 solid=vec3(0.);
  if(disk) {
    vec2 dir=vec2(1.013001,0.);
    vec3 prev=normalize(d+dir.x*u);
    for(int j=0;j<16;j++) {
      dir=mat2(.92387953,-.38268343,.38268343,.92387953)*dir;
      vec3 nextDir=normalize(d+dir.x*u+dir.y*v);
      solid+=sdzEdge(prev,nextDir);
      prev=nextDir;
    }
  } else {
    vec3 a=normalize(d-u-v),b=normalize(d-u+v);
    vec3 c=normalize(d+u+v),e=normalize(d+u-v);
    solid=sdzEdge(a,b)+sdzEdge(b,c)+sdzEdge(c,e)+sdzEdge(e,a);
  }
  return .5*solid;
}
vec3 sdzAreaIrradiance(vec3 p,vec3 n) {
  bool annex=abs(p.x)>400.||p.y< -30.||abs(p.z)>450.;
  vec4 origin=annex?sdzAnnexStep:sdzOriginStep, grid=annex?sdzAnnexGrid:sdzGrid;
  vec3 cell=floor((p-origin.xyz)*origin.w);
  if(any(lessThan(cell,vec3(0.)))||any(greaterThanEqual(cell,grid.xyz)))return vec3(0.);
  int key=int(grid.w+cell.x+grid.x*(cell.y+grid.y*cell.z));
  #ifdef SDZ_PACK_BITS
    int record=sdzIndex(key);
    if(record==0)return vec3(0.);
    int first=record<0?0:SDZ_PACK_START+(record&((1<<SDZ_PACK_BITS)-1));
    int last=record<0?1:first+(record>>SDZ_PACK_BITS);
  #else
    int first=sdzIndex(key),last=sdzIndex(key+1);
  #endif
  vec3 irradiance=vec3(0.);
  for(int k=first;k<last;k++) {
    #ifdef SDZ_PACK_BITS
      int indexL=(record<0?-record-1:sdzIndex(k))*6;
    #else
      int indexL=sdzIndex(k)*6;
    #endif
    vec4 source=sdzLightData(indexL), forward=sdzLightData(indexL+1);
    vec4 halfU=sdzLightData(indexL+2),bounds=sdzLightData(indexL+5);
    vec3 d=source.xyz-p;
    float depth=-dot(d,forward.xyz);
    vec2 dist=min(p.xz-bounds.xy,bounds.zw-p.xz);
    float edge=min(dist.x,dist.y);
    if(p.y<forward.w||p.y>halfU.w||depth<.0001||edge<=0.)continue;
    float spread=depth/max(length(d),.0001);
    if(spread<source.w)continue;
    vec4 halfV=sdzLightData(indexL+3),lum=sdzLightData(indexL+4);
    float fade=smoothstep(0.,lum.w,edge)*smoothstep(0.,.03,p.y-forward.w);
    vec3 integral=sdzSolidAngle(d,halfU.xyz,halfV.xyz,halfV.w>.5);
    irradiance+=lum.rgb*(fade*max(dot(n,integral),0.));
  }
  return irradiance*sdzAreaPower;
}
`;
const areaLight= /* glsl */`
  if(sdzAreaPower>0.) {
    vec3 sdzNN=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 sdzE=sdzAreaIrradiance(vec3(wp.x,wp.z,-wp.y),sdzNN);
    reflectedLight.directDiffuse+=sdzE*material.diffuseColor*RECIPROCAL_PI;
  }
`;

const vertexHeader = /* glsl */`
attribute vec2 _matid;
flat out highp int sdzId;
flat out highp float sdzSeed;
out highp vec3 sdzWorld;
out highp vec3 sdzLocal;
out highp vec3 sdzLeaf;
`;
const vertexBody = /* glsl */`
  vec4 sdzPos = vec4(transformed, 1.0);
  vec4 sdzOrigin = vec4(0.0,0.0,0.0,1.0);
  #ifdef USE_INSTANCING
    sdzPos = instanceMatrix * sdzPos;
    sdzOrigin = instanceMatrix[3];
  #elif defined(USE_BATCHING)
    sdzPos = batchingMatrix * sdzPos;
    sdzOrigin = batchingMatrix[3];
  #endif
  sdzPos = modelMatrix * sdzPos;
  sdzOrigin = modelMatrix * sdzOrigin;
  // Inverse of Blender Z-up -> glTF Y-up, without normalising the campus bounds.
  sdzWorld = vec3(sdzPos.x, -sdzPos.z, sdzPos.y);
  sdzLocal = vec3(transformed.x, -transformed.z, transformed.y);
  sdzId = int(_matid.x);
  sdzLeaf = vec3(0.0, 0.0, _matid.y / 65535.0);
  sdzLeaf.xy = uv;
  sdzSeed=fract(dot(sdzOrigin.xyz,vec3(.1031,.11369,.13787)));
`;

const fragmentHeader = /* glsl */`
uniform highp sampler2D sdzSurface;
#ifdef SDZ_LATTICE_CACHE
  uniform highp usampler2D sdzLattice;
#endif
uniform bool sdzUsesUV;
uniform int sdzPane;
flat in highp int sdzId;
flat in highp float sdzSeed;
in highp vec3 sdzWorld;
in highp vec3 sdzLocal;
in highp vec3 sdzLeaf;
vec4 sdzRead(int r) {
  return texelFetch(sdzSurface,ivec2(sdzId&255,(sdzId>>8)*8+r),0);
}
float sdzRange(float v,float a,float b,float c,float d) {return mix(c,d,clamp((v-a)/(b-a),0.,1.));}

// Four lattice corners at a time. The 32-bit integer hash and 16 signed
// gradients keep the 3D noise continuous at negative world coordinates too.
uvec4 sdzRot(uvec4 x,uint k) {return (x<<k)|(x>>(32u-k));}
uvec4 sdzHash(uvec4 a,uvec4 b,uvec4 c) {
  const uint seed=0xdeadbeefu+12u+13u;
  a+=seed;b+=seed;c+=seed;
  c=(c^b)-sdzRot(b,14u);a=(a^c)-sdzRot(c,11u);
  b=(b^a)-sdzRot(a,25u);c=(c^b)-sdzRot(b,16u);
  a=(a^c)-sdzRot(c,4u);b=(b^a)-sdzRot(a,14u);
  return (c^b)-sdzRot(b,24u);
}
vec4 sdzLayer(uvec3 cell,vec3 f) {
  uvec4 h;
  #ifdef SDZ_LATTICE_CACHE
    if(all(lessThan(cell,uvec3(80u,80u,2u)))) {
      h=(texelFetch(sdzLattice,ivec2(cell.xy),0)>>(4u*cell.z))&15u;
    } else
  #endif
  {
    h=sdzHash(cell.x+uvec4(0,1,0,1),cell.y+uvec4(0,0,1,1),uvec4(cell.z))&15u;
  }
  vec4 x=f.x-vec4(0.,1.,0.,1.), y=f.y-vec4(0.,0.,1.,1.);
  vec4 a=mix(y,x,lessThan(h,uvec4(8u)));
  vec4 b=mix(mix(vec4(f.z),x,equal(h&13u,uvec4(12u))),y,lessThan(h,uvec4(4u)));
  return mix(a,-a,notEqual(h&1u,uvec4(0u)))+mix(b,-b,notEqual(h&2u,uvec4(0u)));
}
float sdzPerlin(vec3 p) {
  vec3 f=fract(p), w=f*f*f*(f*(6.*f-15.)+10.);
  uvec3 cell=uvec3(ivec3(floor(p)));
  vec4 layer=mix(sdzLayer(cell,f),sdzLayer(cell+uvec3(0,0,1),f-vec3(0.,0.,1.)),w.z);
  vec2 line=mix(layer.xy,layer.zw,w.y);
  return .982*mix(line.x,line.y,w.x);
}
// Normalised fBm, including the fractional octave of e.g. leaf veins and wet cement.
// Screen-space integration attenuates energy above Nyquist to prevent crawling.
float sdzNoise(vec3 p,float detail,float persistence) {
  float size=max(length(dFdx(p)),length(dFdy(p)));
  float weight=1.,sum=0.,total=0.;
  float partial=fract(detail);
  for(int j=0;j<=int(ceil(detail));++j) {
    float octave=sdzPerlin(p)*(1.-smoothstep(.30,1.10,size));
    float prev=sum/max(total,.00001);
    sum+=weight*octave; total+=weight;
    if(float(j)>detail)return .5+.5*mix(prev,sum/total,partial);
    p*=2.;weight*=persistence;size*=2.;
  }
  return .5+.5*sum/total;
}
vec3 sdzRandom(vec3 cell) {
  uvec3 k=uvec3(ivec3(cell));
  return vec3(sdzHash(k.xyxz,k.yzzx,k.zxyy).xyz)/4294967295.;
}
float sdzTerrazzo(vec3 pos) {
  vec3 base=floor(pos), f=fract(pos);
  float r2=2.;
  for(int k=-1;k<=1;k++) for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) {
    vec3 cell=vec3(i,j,k);
    vec3 d=cell+sdzRandom(base+cell)-f;
    r2=min(r2,dot(d,d));
  }
  float spot=sdzRange(sqrt(r2),.195,.245,1.,0.);
  return mix(spot,.045,smoothstep(.16,1.,length(fwidth(pos))));
}
// Distance from the centre of the recurrent mortar line, with filtered
// coverage in both axes so the physical spacing survives oblique views.
float sdzJoint(vec2 xy,vec3 tile,float softness,float stagger) {
  vec2 fw=max(fwidth(xy),vec2(.000001));
  xy.x+=mod(floor(xy.y/tile.y),2.)*stagger*tile.x;
  vec2 d=abs(fract(xy/tile.xy+.5)-.5)*tile.xy;
  vec2 width=max(.5*fw,vec2(.5*softness*tile.z));
  float halfBand=tile.z*(1.-.5*softness);
  vec2 seam=smoothstep(-width,width,halfBand-d)-smoothstep(-width,width,-halfBand-d);
  seam=mix(seam,2.*halfBand/tile.xy,smoothstep(.40,1.,fw/tile.xy));
  return seam.x+seam.y-seam.x*seam.y;
}
vec3 sdzBump(vec3 n,vec3 pt,float height,float strength,float depth) {
  vec3 ex=dFdx(pt),ey=dFdy(pt);
  vec3 r1=cross(ey,n),r2=cross(n,ex);
  float det=dot(ex,r1);
  vec3 grad=sign(det)*(dFdx(height)*r1+dFdy(height)*r2);
  vec3 nn=normalize(max(abs(det),1.e-16)*n-depth*grad);
  return normalize(mix(n,nn,strength));
}
bool sdzBand(float x,float center,float width) {return abs(x-center)<width;}
// Eight-petal pebble inlay on the bridge and hillside. Select a whole pebble
// at once, so border curves follow the joints instead of bisecting stones.
vec3 sdzPebble(vec2 uv,out float relief,out float stoneRough) {
  vec2 p=uv*23.4, base=floor(p),f=fract(p), offset=vec2(0.), delta=vec2(0.);
  float near2=100.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) {
    vec2 cell=vec2(i,j);
    vec2 d=cell+.91*sdzRandom(vec3(base+cell,12.)).xy-f;
    float r=dot(d,d);
    if(r<near2){near2=r;delta=d;offset=cell;}
  }
  float border=10.;
  for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++) {
    if(i==0&&j==0)continue;
    vec2 cell=offset+vec2(i,j);
    vec2 d=cell+.91*sdzRandom(vec3(base+cell,12.)).xy-f;
    border=min(border,dot(.5*(delta+d),normalize(d-delta)));
  }
  vec2 center=(p+delta)/23.4;
  float x=mod(center.x+.54,1.08)-.54, y=center.y;
  float rho=length(vec2(x,y));
  bool inlay=sdzBand(rho+cos(atan(y,x)*8.)*.067,.193,.027)||
    sdzBand(rho,.351,.018)||sdzBand(rho,.082,.018)||sdzBand(abs(y),.477,.027)||
    sdzBand(abs(y),.545,.015)||sdzBand(abs(y)+sin(x*11.6355)*.037,.672,.019);
  vec2 shade=sdzRandom(vec3(base+offset,93.)).xy;
  vec3 rock=mix(vec3(.215,.193,.166),vec3(.721,.658,.509),shade.x);
  vec3 coal=mix(vec3(.051,.047,.045),vec3(.194,.159,.111),shade.y);
  float edge=sdzRange(border,.033,.076,0.,1.);
  relief=edge*(.45+.55*sdzRange(sqrt(near2),.045,.71,1.,.19));
  stoneRough=sdzRange(edge,.02,.91,.812,.417);
  return mix(vec3(.302,.274,.232),inlay?coal:rock,edge);
}
`;

const fragmentBody= /* glsl */`
  vec4 sdzBase=sdzRead(0), sdzLight=sdzRead(1), sdzArg=sdzRead(2), sdzFinish=sdzRead(6);
  #ifdef SDZ_PROVEN_KIND
    const int sdzKind=SDZ_PROVEN_KIND;
  #else
    int sdzKind=int(sdzBase.x);
  #endif
  roughnessFactor=sdzBase.y;metalnessFactor=sdzBase.z;
  totalEmissiveRadiance=sdzLight.rgb*sdzLight.w;
  vec3 sdzPigment=diffuseColor.rgb;
  #ifndef USE_COLOR
    sdzPigment=sdzRead(7).rgb;
  #endif
  vec3 wp=sdzWorld, op=sdzLocal;
  vec3 sdzViewN=cross(dFdx(vViewPosition),dFdy(vViewPosition))*faceDirection;
  vec3 sdzTrueN=normalize((vec4(sdzViewN,0.)*viewMatrix).xyz);
  vec3 fn=vec3(sdzTrueN.x,-sdzTrueN.z,sdzTrueN.y);
  float bh=0.,bs=0.,bd=0.;
  #ifndef SDZ_BOTANY_ONLY
  if(sdzKind>=1&&sdzKind<=9) {
    bool asphalt=sdzKind==1, paving=sdzKind==2, wall=sdzKind>=3&&sdzKind<=5;
    bool glaze=sdzKind==4||sdzKind==5, stone=sdzKind==6;
    float macro=sdzNoise(wp*(asphalt?.66:.42),6.,.68);
    float grain=sdzNoise(wp*(asphalt?165.:wall?96.:54.),3.,.67);
    float streak=sdzNoise(wp*vec3(4.35,4.35,.245)*1.4,4.,.64);
    float sill=sdzRange(mod(wp.z-.89,3.84),2.49,3.83,.02,1.);
    float crest=sdzRange(wp.z,13.6,20.,.03,1.);
    float fall=sdzRange(streak,.43,.72,0.,1.)*max(sill,crest);
    float wet=sdzRange(wp.z+(macro-.5)*.41,stone?-1.24:.06,stone?-.72:.71,1.,0.);
    // The contact pass supplies surrounding geometry occlusion. Here the wall
    // base and stone undercuts retain their separate damp pigment.
    float contact=clamp(1.-abs(wp.z)/(wall?.68:.32),0.,1.)*(1.-abs(fn.z));
    float moss=wet*(.24+.76*contact);
    sdzPigment*=sdzRange(macro,.19,.82,wall?.74:.51,1.08);
    sdzPigment*=mix(vec3(1.),vec3(.38,.31,.24),fall*(wall?.28:.17));
    sdzPigment*=mix(vec3(1.),vec3(.18,.26,.097),moss*(stone?.75:.51));
    sdzPigment*=mix(vec3(1.),vec3(.39,.395,.33),contact*.32);
    roughnessFactor=sdzRange(grain,.21,.76,wall?.415:.49,wall?.72:.87);
    bh=grain;bs=stone?.55:glaze?.58:.32;
    bd=stone?.017:glaze?.0024:wall?.00145:asphalt?.007:.005;
    if(wall||paving) {
      vec3 tile=sdzKind==5?vec3(.049,.168,.00184):glaze?vec3(.093,.093,.00272):
                wall?vec3(.095,.045,.0014):vec3(.89,.46,.0037);
      vec2 xy=wall?vec2(wp.x*fn.y-wp.y*fn.x,wp.z):wp.xy;
      float seam=sdzJoint(xy,tile,glaze?.35:.72,wall?0.:.5);
      if(wall)seam*=sdzRange(abs(fn.z),.1,.78,1.,0.);
      sdzPigment*=mix(vec3(1.),vec3(.36,.343,.303),seam*(glaze?.93:.31));
      bh=grain*.41-seam*(glaze?1.34:.75);
      if(glaze)roughnessFactor=mix(sdzRange(grain,.2,.8,.24,.386),.723,seam);
    }
    if(asphalt||paving) {
      float pool=sdzNoise(wp*vec3(.73,1.21,1.)*.69,5.,.65);
      float puddle=sdzRange(pool+macro*.32,asphalt?.718:.752,asphalt?.736:.785,0.,1.);
      roughnessFactor=mix(sdzRange(grain,.2,.8,.44,.66),.02,puddle);
      sdzPigment*=mix(vec3(1.),vec3(.39,.43,.445),puddle);
      bh=mix(bh,grain*.024,puddle);
    } else if(stone) {
      float pores=sdzNoise(wp*12.2,6.,.68);
      sdzPigment*=mix(1.,sdzRange(pores,.282,.70,.51,1.2),.68);
      roughnessFactor=mix(roughnessFactor,.105,wet);bh+=pores*2.54;
    } else if(sdzKind==7) {
      sdzPigment*=vec3(.45,.59,.347);roughnessFactor=sdzRange(macro,.2,.8,.67,.95);
    } else if(sdzKind==8) {
      bh=sdzNoise(wp*vec3(3.,3.,25.)*4.1,3.,.64);
      sdzPigment*=sdzRange(bh,.2,.82,.46,1.18);
    }
  } else if(sdzKind==10) {
    bh=sdzNoise(wp*vec3(1.62,1.62,.42)*5.08,5.,.68);bs=.12;bd=.00027;
    roughnessFactor=sdzRange(bh,.26,.73,.03,.08);
    sdzPigment=vec3(.954,.99,1.);
  } else if(sdzKind==11) {
    vec2 tc=vec2(mix(wp.x,wp.y,abs(fn.x)),mix(wp.z,wp.y,abs(fn.z)));
    float seam=sdzJoint(tc,sdzArg.xyz,.46,0.);
    float wash=sdzNoise(wp*vec3(3.6,3.6,.35)*1.45,5.,.59);
    float fleck=sdzNoise(wp*61.,3.,.61);
    sdzPigment=mix(sdzPigment*sdzRange(wash,.21,.71,.75,1.05),vec3(.207,.181,.15),.78*seam);
    roughnessFactor=sdzRange(fleck,.2,.8,.32,.56);bh=fleck*.12-seam;bs=.30;bd=.0047;
  } else if(sdzKind==12) {
    bh=sdzNoise(wp*vec3(.84,1.95,1.)*193.,3.,.56);bs=.53;bd=.0067;
    float broad=sdzNoise(wp*.96,5.,.57);
    sdzPigment*=sdzRange(bh,.17,.83,.54,1.48)*sdzRange(broad,.28,.75,.77,1.09);
  } else if(sdzKind==13) {
    bh=sdzNoise(wp*62.,3.,.58);bs=.22;bd=.00042;
    sdzPigment=mix(vec3(.741,.744,.712),vec3(.264,.298,.295),sdzTerrazzo(wp*131.))
                 *sdzRange(bh,.18,.8,.75,1.01);
  } else
  #endif
  if(sdzKind==14) {
    bool planeTree=sdzArg.x>.5;
    vec3 q=op*(planeTree?vec3(5.,5.,3.5):vec3(23.,23.,3.2));
    q+=.27*vec3(sdzPerlin(q+123.21),sdzPerlin(q+144.47),sdzPerlin(q+162.58));
    bh=sdzNoise(q,3.,.5);bs=.17;bd=planeTree?.014:.021;
    vec3 a=sdzRead(3).rgb,b=sdzRead(4).rgb,c=sdzRead(5).rgb;
    if(planeTree)sdzPigment=bh<.50?a:bh<.57?b:bh<.72?sdzArg.yzw:c;
    else sdzPigment=mix(mix(a,b,sdzRange(bh,.27,.50,0.,1.)),c,sdzRange(bh,.50,.72,0.,1.));
  } else if(sdzKind==15) {
    vec2 tc=sdzLeaf.xy;
    float edge=abs(tc.y-.5), mid=max(0.,1.-edge*49.);
    float veins=max(0.,1.-fract((tc.x-edge*.36)*8.)*10.);
    float fac=sdzLeaf.z*.72+sdzSeed*.12+sdzNoise(vec3(tc,0.)*9.,2.4,.5)*.22+mid*.22+veins*.08;
    sdzPigment=mix(sdzRead(3).rgb,sdzRead(4).rgb,clamp(fac,0.,1.));
    bh=mid+veins*.25;bs=.14;bd=.00032;
  }
  #ifndef SDZ_BOTANY_ONLY
  else if(sdzKind==16) {
    sdzPigment*=mix(.50,1.39,sdzNoise(op*sdzArg.xyz*4.,2.,.5));
  } else if(sdzKind==17) {
    float chips=sdzNoise(wp*sdzArg.x,3.2,.61);
    sdzPigment*=sdzRange(chips,.29,.72,1.-sdzArg.y,1.+sdzArg.y);
  } else if(sdzKind==18) {
    bh=sdzNoise(op*2.8,6.2,.5);bs=1.;bd=.009;
    sdzPigment=mix(vec3(.107,.108,.097),vec3(.417,.398,.368),sdzRange(bh,.30,.69,0.,1.));
  } else if(sdzKind==19) {
    float chips=sdzNoise(op*sdzArg.x,2.,.5);
    sdzPigment=mix(sdzRead(3).rgb,sdzRead(4).rgb,sdzRange(chips,sdzArg.y,sdzArg.z,0.,1.));
  } else if(sdzKind==20) {
    bool grass=sdzArg.x<1.;
    float variation=grass?.35:.78;
    sdzPigment*=sdzRange(sdzNoise(wp*sdzArg.x,5.,.5),.265,.735,variation,2.-variation);
    bh=sdzNoise(wp*(grass?49.:235.),2.,.5);bs=.27;bd=grass?.011:.002;
  } else if(sdzKind==21) {
    float stain=sdzNoise(wp*2.8,5.,.74);
    sdzPigment=mix(mix(sdzRead(3).rgb,sdzPigment,sdzRange(stain,.22,.55,0.,1.)),
                   sdzRead(4).rgb,sdzRange(stain,.55,.77,0.,1.));
    bh=sdzNoise(wp*153.,2.7,.5);bs=.22;bd=.0028;
  } else if(sdzKind==22) {
    bh=sdzNoise(wp*sdzArg.x,4.7,.5);bs=.36;bd=sdzArg.y;
    sdzPigment*=mix(.52,1.62,bh);
  } else if(sdzKind==23) {
    vec2 st=sdzLeaf.xy;
    if(!sdzUsesUV)st=vec2(mix(op.x,op.y,abs(fn.x)),mix(op.z,op.y,abs(fn.z)));
    float seam=sdzJoint(st,vec3(.096,.096,.0026),.28,0.);
    sdzPigment*=mix(mix(1.,.92,sdzRandom(vec3(floor(st/.096),2.)).x),.32,seam);
    bh=-seam;bs=.38;bd=.002;
  } else if(sdzKind==24) {
    bh=sdzNoise(op*sdzArg.x,3.,.5);bs=.235;bd=.006;sdzPigment*=mix(.52,1.4,bh);
  } else if(sdzKind>=25&&sdzKind<=27) {
    vec2 tc=sdzKind==27?vec2(op.x+op.y,op.z):op.xy;
    bh=sdzJoint(tc,sdzArg.xyz,0.,sdzArg.w);
    tc/=sdzArg.xy;tc.x+=mod(floor(tc.y),2.)*sdzArg.w;
    float rnd=sdzRandom(vec3(floor(tc),7.)).x;
    sdzPigment=mix(mix(sdzRead(3).rgb,sdzRead(4).rgb,rnd),sdzRead(5).rgb,bh);
    if(sdzKind==25&&sdzArg.w>0.)sdzPigment*=mix(1.,sdzNoise(op*vec3(1.,44.,2.)*4.5,2.,.5),.26);
    bs=sdzKind==25?.24:.23;bd=sdzKind==25?.0012:.002;
  } else if(sdzKind==28) {
    bh=sdzNoise(op*3.57,2.6,.5);bs=.156;bd=.0072;
  } else if(sdzKind==29) {
    vec2 tc=wp.xy-sdzArg.xy;
    if(sdzArg.z>.5)tc=vec2(-tc.y,tc.x);
    tc.y*=1.18;
    sdzPigment=sdzPebble(tc,bh,roughnessFactor);bs=.52;bd=.0046;
    float sand=sdzNoise(vec3(tc,0.)*267.,3.,.62);
    sdzPigment*=sdzRange(sand,.24,.75,.71,1.09);
    normal=sdzBump(normal,-vViewPosition,sand,.3,.00128);
  }
  #endif
  if(bs>0.)normal=sdzBump(normal,-vViewPosition,bh,bs,bd);
  diffuseColor.rgb=sdzPigment;
  float sdzR0=0.;
  if(sdzPane==1){
    sdzR0=pow2((sdzFinish.w-1.)/(sdzFinish.w+1.));
    float sdzCos=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    float sdzF=sdzR0+(1.-sdzR0)*pow(1.-sdzCos,5.);
    diffuseColor.a=1.-sdzBase.w*(1.-sdzF);
  }
  if(sdzPane==2){
    diffuseColor.a=.055;
  }
`;

const physical= /* glsl */`
  #ifdef USE_CLEARCOAT
    material.clearcoat=sdzFinish.x;
    material.clearcoatRoughness=clamp(sdzFinish.y+geometryRoughness,.0525,1.);
  #endif
  #ifdef USE_SHEEN
    material.sheenColor=sdzKind==12?vec3(.149):vec3(0.);
  #endif
  if(sdzKind==15)material.specularColor*=.56;
  if(sdzPane==1){
    material.specularColor=mix(vec3(sdzR0),diffuseColor.rgb,metalnessFactor);
    material.diffuseColor*=1.-sdzBase.w;
  }
`;

const translucency= /* glsl */`
  if(sdzFinish.z>0.) {
    vec3 sdzBack=vec3(0.);
    #if NUM_DIR_LIGHTS > 0
      for(int dl=0;dl<NUM_DIR_LIGHTS;dl++) {
        sdzBack+=directionalLights[dl].color*max(0.,dot(-normal,directionalLights[dl].direction));
      }
    #endif
    reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,sdzBack*sdzPigment*RECIPROCAL_PI,sdzFinish.z);
    reflectedLight.directSpecular*=1.-sdzFinish.z;
    reflectedLight.indirectSpecular*=1.-sdzFinish.z;
  }
  if(sdzPane==1){
    // Blending applies the transmission weight. Do not attenuate the
    // reflected component a second time for nearly clear windows.
    float sdzInvA=1./max(diffuseColor.a,.001);
    reflectedLight.directDiffuse*=sdzInvA;reflectedLight.indirectDiffuse*=sdzInvA;
    reflectedLight.directSpecular*=sdzInvA;reflectedLight.indirectSpecular*=sdzInvA;
  }
`;


// Cache the low 4 bits of the exact 32-bit sdzHash. A texel holds the
// four XY corners, with z=0 in the low nibble and z=1 in the high nibble.
// This is a memo table of integers, never a filtered noise/leaf image.
function gradientTable(){
  const size=80,pixels=new Uint8Array(size*size*4);
  const rot=(v,k)=>(v<<k)|(v>>>(32-k));
  function hash(x,y,z){
    const seed=0xdeadbeef+12+13;
    let a=(seed+x)|0,b=(seed+y)|0,c=(seed+z)|0;
    c=((c^b)-rot(b,14))|0;a=((a^c)-rot(c,11))|0;
    b=((b^a)-rot(a,25))|0;c=((c^b)-rot(b,16))|0;
    a=((a^c)-rot(c,4))|0;b=((b^a)-rot(a,14))|0;
    return ((c^b)-rot(b,24))&15;
  }
  for(let j=0;j<size;j++)for(let i=0;i<size;i++)for(let k=0;k<4;k++){
    const x=i+(k&1),y=j+(k>>1);
    pixels[(j*size+i)*4+k]=hash(x,y,0)|(hash(x,y,1)<<4);
  }
  const t=new THREE.DataTexture(pixels,size,size,THREE.RGBAIntegerFormat,THREE.UnsignedByteType);
  t.name='V7 · exact 3D lattice';t.internalFormat='RGBA8UI';
  t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;
  return t;
}

// A batch can use a constant material kind only after every referenced
// geometry has been checked. Read each shared template once, never once per
// leaf instance. The ordinary program handles mixed/unknown/nonstandard data.
function proveCanopy(g,table){
  const attr=g.attributes._matid;
  if(!attr||attr.normalized||attr.isInterleavedBufferAttribute||attr.itemSize!==2||
     !(attr.array instanceof Uint16Array)||attr.count===0)return 0;
  const a=attr.array, data=table.image.data;
  let last=-1,mask=0;
  for(let j=0;j<a.length;j+=2){
    const id=a[j];
    if(id===last)continue;
    last=id;
    const i=((id>>8)*8*256+(id&255))*4;
    const k=data[i];
    if((k!==14&&k!==15)||data[i+6*256*4]!==0)return 0;
    mask|=(k===14?1:2);
  }
  return mask;
}

function makeMaterial(source,geometry,table,areas,optim) {
  const name=source.name;
  const glass=name==='Glass'||name==='GlassClear';
  const m=new THREE.MeshPhysicalMaterial({
    name, color:0xffffff, side:THREE.DoubleSide, vertexColors:!!geometry.attributes.color,
    flatShading:!geometry.attributes.normal, transparent:glass, depthWrite:!glass,
    clearcoat:.145, clearcoatRoughness:.291, sheen:.149,
    sheenColor:0xffffff, sheenRoughness:.5
  });
  // Three sorts glTF primitives by their opaque/transparent batch. A pane
  // is rendered once, with its own material's transmission and Fresnel term.
  m.forceSinglePass=true;
  m.defaultAttributeValues={uv:[0,0]};
  if(areas)m.defines.SDZ_AREA_LIGHTS=1;
  if(areas?.packed) {
    m.defines.SDZ_PACK_BITS=areas.bits;
    m.defines.SDZ_PACK_START=areas.indices;
  }
  m.customProgramCacheKey=()=> 'sdz-v7-blender-surfaces-cached';
  m.onBeforeCompile=shader=>{
    shader.uniforms.sdzSurface={value:table};
    if(m.defines.SDZ_LATTICE_CACHE)shader.uniforms.sdzLattice={value:optim.lattice};
    shader.uniforms.sdzUsesUV={value:!!geometry.attributes.uv};
    shader.uniforms.sdzPane={value:name==='Glass'?1:name==='GlassClear'?2:0};
    if(areas)Object.assign(shader.uniforms,areas.uniforms);
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\n'+vertexHeader)
      .replace('#include <project_vertex>','#include <project_vertex>\n'+vertexBody);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\n'+fragmentHeader+(areas?areaHeader:''))
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+fragmentBody)
      .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n'+physical)
      .replace('#include <aomap_fragment>','#include <aomap_fragment>\n'+(areas?areaLight:'')+translucency);
  };
  return m;
}

// Does not touch index buffers, object visibility, cut-off distances, or the
// normal, color and leaf UV streams. Water is owned by the pond renderer.
export function applyFullSurfaces(model,renderer,{terrain,areaIntensity=1}={}) {
  const materials=model.userData?.materials;
  if(!materials?.length)throw new Error('缺少 v7 Blender 材质索引');
  const areas=areaClusters(model.userData.lights,terrain,areaIntensity);
  const table=surfaceTable(materials), cache=new Map(), restore=new Map();
  const proofs=new WeakMap(),masks=new Map(),optim={lattice:null};
  function assign(src,g) {
    if(!src||src.name==='Water375845')return src;
    const key=[src.name,!!g.attributes.uv,!!g.attributes.normal,!!g.attributes.color].join('/');
    if(!cache.has(key))cache.set(key,makeMaterial(src,g,table,areas,optim));
    const mat=cache.get(key);
    if(src.name==='Canopy'){
      if(!proofs.has(g))proofs.set(g,proveCanopy(g,table));
      const mask=proofs.get(g);
      masks.set(mat,(masks.get(mat)||0)|(mask||4));
    }
    return mat;
  }
  model.traverse(o=>{
    if(!o.isMesh||!o.geometry?.attributes._matid)return;
    const src=o.material;
    const mat=Array.isArray(src)?src.map(m=>assign(m,o.geometry)):assign(src,o.geometry);
    if(mat!==src){restore.set(o,src);o.material=mat;}
  });
  // No extra draws or new sorting keys. A proven bark/leaf group uses
  // exactly the same two branches, both of which replace the base RGB and
  // have zero clear-coat and zero sheen. All fBm/vein/light samples remain.
  for(const [mat,mask] of masks){
    if(mask&4)continue;
    mat.defines.SDZ_BOTANY_ONLY=1;
    if(mask!==3)mat.defines.SDZ_PROVEN_KIND=mask===1?14:15;
    mat.clearcoat=0;mat.sheen=0;mat.vertexColors=false;
    if(mask&2){
      optim.lattice??=gradientTable();
      mat.defines.SDZ_LATTICE_CACHE=1;
    }
  }
  return {areaCount:areas?.count??0,onsiteAreaCount:areas?.onsite??0,areaBytes:areas?.texture.image.data.byteLength??0,
    setAreaIntensity(gain){if(areas)areas.uniforms.sdzAreaPower.value=Math.max(0,gain);},
    dispose(){
    for(const [o,m] of restore)o.material=m;
    for(const m of cache.values())m.dispose();
    restore.clear();cache.clear();table.dispose();areas?.texture.dispose();optim.lattice?.dispose();
  }};
}
