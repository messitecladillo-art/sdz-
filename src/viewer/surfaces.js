import * as THREE from 'three';

// Pigments are those of the old campus GLB. They survive batching as linear
// vertex colours. A role byte keeps the original draw calls and window frames.
const OFF=0, ROAD=1, PAVER=2, WALL=3, STONE=4, ROOF=5, GRASS=6,
  GLASS=7, TRACK=8, PAINT=9, CLAY=10, TIMBER=11, EARTH=12, PLASTER=13;
const pigment=new Map();
function paints(role, list) {
  for(const s of list.split(/\s+/)) pigment.set(parseInt(s,16),role);
}
paints(ROAD,'777D80 7E8078');
paints(PAVER,'ADAEAB B4B3A8 C5C4BA CCC8BD C5C1B6 D5CEB9 D9D0BB D2CCBC A49D91 C9C2AF CCC8B8 A6A698');
paints(WALL,'E9E4D7 E6DFCE ECE0CC EADCC8 EADCC9 EBD8B8 E3DECA E5D6B9 E2DCCA E8E3D8 E9BFA1 E4E2D8 E5E0D7 E5DACA E9E4D7 DEDFD9 CE8D73 CA9679 E3BB95');
paints(PLASTER,'F7F4EA CBD3D0 B1B8B9 D9DDDB E3DFD2 E0D7B7');
paints(STONE,'D7D1C4 D6D2C8 C3BBA6 CBC1AD C7BDA8 CDC3AE C5BCA8 D0CBB9 D9D4C1 D7D0BC D3CDBA DDD6C2 A39E8E C9C5B4 CCC6B4 A5A8A5 B7BDB9 C6BDAB');
paints(ROOF,'899190 9A9390 B9BBAF C6C7BB BDBFB3 C2C3B7 C3C4B7 C0C2B6 BEC0B5 A8B2B2 C3C4BD');
paints(GRASS,'748750 667441 5D743B 798850 6B7B47 73864E 6E8148 6A804B 718149 91A074 96A477 87986C 8D9B70 9CA87D 99A679');
paints(TRACK,'B86457 AB7061 B16053 BA7F73 B17B70 719882 C57C72 6F778B B67F79 75948B 627F87 8A918C');
paints(PAINT,'EEEADF E8C368 DAAF53 E0B957 E9E2D0 E5E5D5 E6E2CE DDDFD9');
paints(EARTH,'A89677 CCBA91 C4AE88 B4AB8A');
paints(CLAY,'373839 454A4B 656969 4D5050 515451 5D5955 353B3C 484B4E 616362 4D5052 545453 474A4C 55575A 494C4D 454A4B 5D5B58 5A5754 68625D 474E4E 5A6060 4D5252 525653 494747 656460');
paints(TIMBER,'703E3D 4E3637 573832 714C42 895F42 7B573D 654936 7E5E48 8D7157 98776E A27972 8D6760 A27D73 9C766B 694D3E 7C5B44 4F3E33 634D3A 775E48 715640 72543D 885137 A3714A 90603A A16A3C 96603C 765038 B07A49');
const linearLut=Uint8Array.from({length:4097},(_,i)=>{
  const n=i/4096;
  return Math.round(255*(n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055));
});
const byte=n=>linearLut[Math.min(4096,Math.max(0,Math.round(n*4096)))];
const colorKey=(r,g,b)=>(byte(r)<<16)|(byte(g)<<8)|byte(b);
const protectedNames=/实拍题字|校徽|灯笼|小旗|流苏|伸缩门|宣传橱窗|球门和网|升旗设施|环冠高杆|扶手与排窗|场馆屋面钢肋|岸坡低灌|菖蒲|荷叶|行道树木样本/;
function ownerName(mesh,root) {
  if(mesh.isInstancedMesh)return '';
  for(let p=mesh;p&&p!==root;p=p.parent) {
    if(protectedNames.test(p.name))return '';
    if(/教学区|北苑|东区|南区|总图|南苑|南门|田径场|球场/.test(p.name))return p.name;
  }
  return '';
}
function roleFor(key,owner) {
  const chosen=pigment.get(key);
  if(chosen)return chosen;
  if(/锁翠桥|环青桥|错缝砌筑|临水叠石|池北扶栏/.test(owner)) return STONE;
  if(/孔子广场|读书亭|单檐馆舍/.test(owner)){
    const r=key>>16,g=(key>>8)&255,b=key&255;
    if(r>130&&g>120&&b>95&&r-g<34&&g-b<39)return STONE;
  }
  return OFF;
}

function hash(x,y,s=0){
  let n=Math.imul(x+1031,1597334677)^Math.imul(y+3253,3812015801)^s;
  n=Math.imul(n^(n>>>16),2246822519);
  return ((n^(n>>>13))>>>0)/4294967296;
}
function makeSurfaceTexture(renderer){
  const size=256,data=new Uint8Array(size*size*4);
  function noise(x,y,n,s) {
    const px=x*n/size,py=y*n/size,ix=Math.floor(px),iy=Math.floor(py);
    const u=px-ix,v=py-iy,k=u*u*(3-2*u),l=v*v*(3-2*v);
    const a=hash(ix%n,iy%n,s),b=hash((ix+1)%n,iy%n,s);
    const c=hash(ix%n,(iy+1)%n,s),d=hash((ix+1)%n,(iy+1)%n,s);
    return (a+(b-a)*k)*(1-l)+(c+(d-c)*k)*l;
  }
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=(x+y*size)*4;
    data[i]=255*(.60*hash(x,y)+.27*noise(x,y,80,91)+.13*noise(x,y,36,58));
    data[i+1]=255*(.48*noise(x,y,4,251)+.29*noise(x,y,9,753)+.15*noise(x,y,21,3)+.08*noise(x,y,47,58));
    const px=x/64,py=y/64,ix=Math.floor(px),iy=Math.floor(py);
    let first=10,second=10;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      const a=(ix+dx+4)%4,b=(iy+dy+4)%4;
      const u=ix+dx+.13+.74*hash(a,b,77)-px,v=iy+dy+.13+.74*hash(a,b,239)-py;
      const d=u*u+v*v;
      if(d<first){second=first;first=d;}else if(d<second)second=d;
    }
    data[i+2]=255*Math.max(0,1-(Math.sqrt(second)-Math.sqrt(first))/.032);
    const shear=(x+Math.floor(y*.5))%size;
    data[i+3]=255*(.64*noise(shear,y,104,73)+.36*noise(shear,y>>2,128,449));
  }
  const tex=new THREE.DataTexture(data,size,size,THREE.RGBAFormat);
  tex.name='校园材质 · 石粒、风化与草丝';tex.colorSpace=THREE.NoColorSpace;
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps=true;
  tex.anisotropy=Math.min(8,renderer?.capabilities?.getMaxAnisotropy?.()||1);
  tex.needsUpdate=true;return tex;
}

// Recover disconnected glass faces from the index buffer after combining them.
// The UV is per real pane, including rotated facades. It never divides a wall at
// an invented storey height; existing mullions remain real geometry.
function paneCoordinates(g) {
  const pos=g.getAttribute('position'),normal=g.getAttribute('normal'),n=pos.count;
  const inds=g.index,count=inds?inds.count:n;
  const parent=Int32Array.from({length:n},(_,i)=>i);
  function find(i){while(i!==parent[i]){parent[i]=parent[parent[i]];i=parent[i];}return i;}
  const index=i=>inds?inds.getX(i):i;
  for(let i=0;i+2<count;i+=3){
    const a=find(index(i)),b=find(index(i+1)),c=find(index(i+2)); parent[b]=a; parent[c]=a;
  }
  const groups=new Map(),out=new Uint8Array(n*3),along=new Float32Array(n);
  for(let i=0;i<n;i++){
    const nx=normal.getX(i),nz=normal.getZ(i),len=Math.hypot(nx,nz)||1;
    const x=(nz*pos.getX(i)-nx*pos.getZ(i))/len,y=pos.getY(i);
    along[i]=x;
    const id=find(i);
    if(!groups.has(id))groups.set(id,[x,x,y,y]);
    else {const b=groups.get(id);b[0]=Math.min(b[0],x);b[1]=Math.max(b[1],x);b[2]=Math.min(b[2],y);b[3]=Math.max(b[3],y);}
  }
  for(let i=0;i<n;i++){
    const b=groups.get(find(i)),span=b[1]-b[0],height=b[3]-b[2];
    out[i*3]=255*(along[i]-b[0])/Math.max(.001,span);
    out[i*3+1]=255*(pos.getY(i)-b[2])/Math.max(.001,height);
    out[i*3+2]=span>.65&&span<5.8&&height>.75&&height<3.7?
      1+Math.floor(254*hash(Math.round(b[0]*10),Math.round(b[2]*10),84)):0;
  }
  return new THREE.Uint8BufferAttribute(out,3,true);
}

const GLSL=/* glsl */`
uniform sampler2D campusAtlas;
varying vec3 vCampusWorld;
varying vec3 vCampusNormal;
varying float vCampusRole;
#ifdef CAMPUS_GLASS
varying vec3 vCampusPane;
#endif
float joint1(float coord,float halfWidth){
  float width=max(.0001,fwidth(coord));
  float f=abs(fract(coord+.5)-.5);
  return (1.-smoothstep(halfWidth-width*.5,halfWidth+width*.5,f))*(1.-smoothstep(.20,.65,width));
}
float reliefJoint(vec2 uv, vec2 physical, float halfWidth, bool bond){
  vec2 c=uv/physical;
  if(bond)c.x+=.5*mod(floor(c.y),2.);
  return max(joint1(c.x,halfWidth/physical.x),joint1(c.y,halfWidth/physical.y));
}
vec3 surfaceBump(vec3 n,vec3 viewPos,float h) {
  vec3 dx=dFdx(viewPos),dy=dFdy(viewPos),a=cross(dy,n),b=cross(n,dx);
  float det=dot(dx,a);
  vec3 grad=(dFdx(h)*a+dFdy(h)*b)*sign(det)/max(abs(det),1e-8);
  return normalize(n-grad/max(1.,length(grad)*2.5));
}
`;
const evaluate=/* glsl */`
float surfaceRelief=0., surfaceRough=-1.;
if(vCampusRole>.5){
  int kind=int(floor(vCampusRole+.5));
  vec3 wn=normalize(cross(dFdx(vCampusWorld),dFdy(vCampusWorld)));
  if(!gl_FrontFacing)wn=-wn;
  bool horizontal=abs(wn.y)>.68;
  vec2 axis=length(wn.xz)>.01?normalize(vec2(wn.z,-wn.x)):vec2(1.,0.);
  vec2 uv=horizontal?vCampusWorld.xz:vec2(dot(axis,vCampusWorld.xz),vCampusWorld.y);
  vec4 fine=texture2D(campusAtlas,uv*1.31);
  vec4 field=texture2D(campusAtlas,uv*.128+vec2(.17,.08));
  float grit=fine.r-.5, cloud=field.g-.5, joints=0., tint=1.;
  if(kind==1){
    float fissure=field.b*smoothstep(.51,.69,field.g);
    tint=1.+.34*grit+.22*cloud-.20*fissure;
    surfaceRelief=.0038*grit-.0026*fissure;surfaceRough=.88+grit*.12;
  }else if(kind==2){
    joints=reliefJoint(uv,vec2(.60,.30),.0039,true);
    float stone=texture2D(campusAtlas,uv*.55).g-.5;
    tint=1.+.14*grit+.17*stone+.11*cloud-.23*joints;
    surfaceRelief=.0015*grit-.0032*joints;surfaceRough=.76+.10*stone;
  }else if(kind==3){
    if(!horizontal)joints=reliefJoint(uv,vec2(.105,.052),.00165,false);
    float rain=texture2D(campusAtlas,vec2(uv.x*.39,uv.y*.054)).g-.5;
    tint=1.+.073*grit+.09*cloud+.075*rain-.18*joints;
    surfaceRelief=.00055*grit-.0015*joints;surfaceRough=.59+joints*.18;
  }else if(kind==4){
    float trace=texture2D(campusAtlas,vec2(uv.x*.49+uv.y*.26,uv.y*.59)).g;
    tint=1.+.16*grit+.15*cloud+.12*(trace-.5);
    surfaceRelief=.0016*grit+.002*(trace-.5);surfaceRough=.68+.13*grit;
  }else if(kind==5){
    joints=reliefJoint(uv,vec2(1.04,4.6),.009,false);
    tint=1.+.18*grit+.24*cloud-.19*joints;
    surfaceRelief=.002*grit+.003*joints;surfaceRough=.79+.11*cloud;
  }else if(kind==6){
    float blades=fine.a-.5;
    tint=1.+.36*blades+.38*cloud+.12*grit;
    diffuseColor.rgb*=vec3(1.+cloud*.075,1.,1.-cloud*.12);
    surfaceRelief=.006*blades;surfaceRough=.91;
  }else if(kind==7){
    vec3 V=normalize(cameraPosition-vCampusWorld);
    float fres=pow(1.-abs(dot(V,wn)),3.);
    float reflected=texture2D(campusAtlas,vec2(uv.x*.028,uv.y*.075)+V.xz*.13).g;
    tint=.94+.11*(reflected-.5)+.055*cloud;
    diffuseColor.rgb+=vec3(.014,.020,.024)*fres;
    surfaceRough=.18+.07*field.g;
    if(!horizontal){
      // Finite-distance reflection of soft courtyard foliage and sky. Its image
      // moves across adjacent panes with the observer, while mullions stay fixed.
      vec3 ray=reflect(-V,wn);
      float plane=11.5/max(.32,abs(dot(ray,wn)));
      float across=uv.x+dot(ray.xz,axis)*plane;
      float level=vCampusWorld.y+ray.y*plane;
      vec4 silhouettes=texture2D(campusAtlas,vec2(across*.041,level*.057));
      float canopy=3.4+5.3*texture2D(campusAtlas,vec2(across*.019,.36)).g+
                   2.9*(silhouettes.g-.5)+.65*(silhouettes.r-.5);
      float sky=smoothstep(canopy-.38,canopy+.35,level);
      vec3 reflection=mix(vec3(.025,.041,.033)+.033*silhouettes.g,
                          vec3(.20,.29,.36)+.095*reflected,sky);
      diffuseColor.rgb=mix(diffuseColor.rgb,reflection,.21+.19*fres);
    }
    #ifdef CAMPUS_GLASS
    vec2 pane=vCampusPane.xy;float seed=vCampusPane.z;
    if(!horizontal&&seed>.006){
      float inset=clamp(dot(V.xz,axis)/max(.23,abs(dot(V,wn))),-1.5,1.5)*.040;
      float u=pane.x-inset;
      float side=seed>.57?u:1.-u;
      float curtain=1.-smoothstep(.13+seed*.18,.16+seed*.18,side);
      float folds=cos(side*82.+seed*14.)*(1.-smoothstep(.013,.09,fwidth(u)));
      float edge=1.-smoothstep(.003,.017,min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y)));
      tint*=.90+.13*pane.y+.046*seed-.16*edge;
      diffuseColor.rgb+=vec3(.043,.041,.033)*curtain*(.66+.34*folds)*step(.25,seed);
    }
    #endif
  }else if(kind==8){
    tint=1.+.23*grit+.10*cloud;surfaceRelief=.0023*grit;surfaceRough=.89;
  }else if(kind==9){
    tint=.97+.16*grit+.12*cloud;surfaceRelief=.0007*grit;surfaceRough=.65;
  }else if(kind==10){
    tint=1.+.17*grit+.26*cloud;surfaceRelief=.002*grit;surfaceRough=.76+.12*cloud;
  }else if(kind==11){
    float grain=texture2D(campusAtlas,vec2(uv.x*.20,uv.y*2.3+uv.x*.11)).g-.5;
    tint=1.+.31*grain+.13*cloud;surfaceRelief=.0019*grain;surfaceRough=.67;
  }else if(kind==12){
    tint=1.+.37*grit+.29*cloud;surfaceRelief=.0046*grit;surfaceRough=.91;
  }else if(kind==14||kind==15){
    vec2 tileSize=kind==14?vec2(.6,.6):vec2(.30,.20);
    joints=reliefJoint(uv,tileSize,.0019,false);
    tint=1.+.061*grit+.064*cloud-.38*joints;
    surfaceRelief=.00032*grit-.0018*joints;surfaceRough=.37+.17*joints+.08*cloud;
  }else{
    tint=1.+.08*grit+.11*cloud;surfaceRelief=.0012*grit;surfaceRough=.74;
  }
  diffuseColor.rgb*=max(.56,tint);
}
`;

function install(material,texture,glass) {
  const copy=material.clone();
  const oldCompile=material.onBeforeCompile,oldKey=material.customProgramCacheKey();
  if(glass)copy.defines={...copy.defines,CAMPUS_GLASS:1};
  copy.onBeforeCompile=function(shader,renderer){
    oldCompile.call(this,shader,renderer);
    shader.uniforms.campusAtlas={value:texture};
    shader.vertexShader=shader.vertexShader.replace('#include <common>',
      `#include <common>
      attribute float campusRole;
      varying float vCampusRole;
      varying vec3 vCampusWorld;
      varying vec3 vCampusNormal;
      #ifdef CAMPUS_GLASS
      attribute vec3 campusPane;
      varying vec3 vCampusPane;
      #endif`).replace('#include <project_vertex>',
      `#include <project_vertex>
      vec4 campusPos=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      campusPos=instanceMatrix*campusPos;
      #endif
      vCampusWorld=(modelMatrix*campusPos).xyz;
      vCampusNormal=normalize(inverseTransformDirection(transformedNormal,viewMatrix));
      vCampusRole=campusRole;
      #ifdef CAMPUS_GLASS
      vCampusPane=campusPane;
      #endif`);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\n'+GLSL)
      .replace('#include <color_fragment>','#include <color_fragment>\n'+evaluate)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(surfaceRough>=0.)roughnessFactor=clamp(surfaceRough,.08,1.);')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(vCampusRole>.5&&abs(vCampusRole-7.)>.4) normal=surfaceBump(normal,-vViewPosition,surfaceRelief);');
  };
  copy.customProgramCacheKey=()=>oldKey+'|sdz-surface-4'+(glass?'g':'m');
  return copy;
}

const active=new WeakMap();
export function applySurfaces(root,renderer,packed=false) {
  if(active.has(root))return active.get(root);
  const cache=new Map(),assignments=[],changedGeometry=new Map();
  let texture;
  root.traverse(mesh=>{
    if(!mesh.isMesh||Array.isArray(mesh.material))return;
    if(packed){
      const source=mesh.material,g=mesh.geometry,attr=g.attributes.color;
      if(!attr?.isInterleavedBufferAttribute||attr.data.stride!==4||
          !['Campus','Glass','TintedGlass'].includes(source.name))return;
      if(!texture)texture=makeSurfaceTexture(renderer);
      if(!changedGeometry.has(g)){
        changedGeometry.set(g,[g.getAttribute('campusRole'),null]);
        g.setAttribute('campusRole',new THREE.InterleavedBufferAttribute(attr.data,1,3,false));
      }
      if(!cache.has(source))cache.set(source,install(source,texture,false));
      assignments.push([mesh,source]);mesh.material=cache.get(source);
      return;
    }
    if(mesh.isInstancedMesh)return;
    const owner=ownerName(mesh,root),source=mesh.material,g=mesh.geometry;
    if(!owner||!source?.isMeshStandardMaterial||source.transparent||source.emissive?.getHex()||
       /砚池\s*@|@375845/i.test(source.name)||!g?.attributes?.normal)return;
    const glass=/玻璃|@[0-9a-f]{6}/i.test(source.name)||(source.metalness>.35&&source.roughness<.27);
    const color=g.getAttribute('color'),n=g.getAttribute('position').count;
    const roles=new Uint8Array(n);let found=false;
    if(glass){roles.fill(GLASS);found=true;}
    else if(color&&source.vertexColors){
      let previous=-1,role=OFF;
      for(let i=0;i<n;i++){
        const key=colorKey(color.getX(i),color.getY(i),color.getZ(i));
        if(key!==previous){role=roleFor(key,owner);previous=key;}
        roles[i]=role;if(role)found=true;
      }
    }else{
      const {r,g:green,b}=source.color;const role=roleFor(colorKey(r,green,b),owner);
      if(role){roles.fill(role);found=true;}
    }
    if(!found)return;
    if(!texture)texture=makeSurfaceTexture(renderer);
    if(!changedGeometry.has(g)){
      changedGeometry.set(g,[g.getAttribute('campusRole'),g.getAttribute('campusPane')]);
      g.setAttribute('campusRole',new THREE.Uint8BufferAttribute(roles,1));
      if(glass)g.setAttribute('campusPane',paneCoordinates(g));
    }
    if(!cache.has(source))cache.set(source,install(source,texture,glass));
    assignments.push([mesh,source]);mesh.material=cache.get(source);
  });
  const result={dispose(){
    if(active.get(root)!==result)return;
    for(const [mesh,original] of assignments)if(mesh.material===cache.get(original))mesh.material=original;
    for(const [g,attrs] of changedGeometry){
      for(const [i,k] of ['campusRole','campusPane'].entries()){
        if(attrs[i])g.setAttribute(k,attrs[i]);else g.deleteAttribute(k);
      }
    }
    for(const m of cache.values())m.dispose();
    texture?.dispose();active.delete(root);
  }};
  active.set(root,result);return result;
}
