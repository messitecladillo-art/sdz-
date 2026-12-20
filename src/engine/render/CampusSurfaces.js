import * as THREE from 'three';

/**
 * 继承并升级源仓库 src/viewer/surfaces.js 13 类省丹中真实表面微结构着色管线：
 * - 杜绝全反射银镜玻璃（保留有限距离庭院树影反射 + 单窗格视差窗帘）
 * - 杜绝塑料纯绿草坪（保留自然橄榄草丝微凹凸与多尺度色变）
 * - 新增雨后 16:40 湿润路面与广场微积水反射 (uWetness)，对标 danyang-1640-v4 实拍质感
 */
const OFF = 0, ROAD = 1, PAVER = 2, WALL = 3, STONE = 4, ROOF = 5, GRASS = 6,
  GLASS = 7, TRACK = 8, PAINT = 9, CLAY = 10, TIMBER = 11, EARTH = 12, PLASTER = 13,
  TILEFLOOR = 14, GLAZETILE = 15, DOOR = 16;

const pigment = new Map();
function paints(role, list) {
  for (const s of list.split(/\s+/)) pigment.set(parseInt(s, 16), role);
}
paints(ROAD, '777D80 7E8078');
paints(PAVER, 'ADAEAB B4B3A8 C5C4BA CCC8BD C5C1B6 D5CEB9 D9D0BB D2CCBC A49D91 C9C2AF CCC8B8 A6A698');
paints(WALL, 'E9E4D7 E6DFCE ECE0CC EADCC8 EADCC9 EBD8B8 E3DECA E5D6B9 E2DCCA E8E3D8 E9BFA1 E4E2D8 E5E0D7 E5DACA DEDFD9 CE8D73 CA9679 E3BB95');
paints(PLASTER, 'F7F4EA CBD3D0 B1B8B9 D9DDDB E3DFD2 E0D7B7');
paints(STONE, 'D7D1C4 D6D2C8 C3BBA6 CBC1AD C7BDA8 CDC3AE C5BCA8 D0CBB9 D9D4C1 D7D0BC D3CDBA DDD6C2 A39E8E C9C5B4 CCC6B4 A5A8A5 B7BDB9 C6BDAB');
paints(ROOF, '899190 9A9390 B9BBAF C6C7BB BDBFB3 C2C3B7 C3C4B7 C0C2B6 BEC0B5 A8B2B2 C3C4BD');
paints(GRASS, '748750 667441 5D743B 798850 6B7B47 73864E 6E8148 6A804B 718149 91A074 96A477 87986C 8D9B70 9CA87D 99A679');
paints(TRACK, 'B86457 AB7061 B16053 BA7F73 B17B70 719882 C57C72 6F778B B67F79 75948B 627F87 8A918C');
paints(PAINT, 'EEEADF E8C368 DAAF53 E0B957 E9E2D0 E5E5D5 E6E2CE DDDFD9');
paints(EARTH, 'A89677 CCBA91 C4AE88 B4AB8A');
paints(CLAY, '373839 454A4B 656969 4D5050 515451 5D5955 353B3C 484B4E 616362 4D5052 545453 474A4C 55575A 494C4D 5D5B58 5A5754 68625D 474E4E 5A6060 4D5252 525653 494747 656460');
paints(TIMBER, '703E3D 4E3637 573832 714C42 895F42 7B573D 654936 7E5E48 8D7157 98776E A27972 8D6760 A27D73 9C766B 694D3E 7C5B44 4F3E33 634D3A 775E48 715640 72543D 885137 A3714A 90603A A16A3C 96603C 765038 B07A49');
paints(DOOR, '414D53');

const linearLut = Uint8Array.from({ length: 4097 }, (_, i) => {
  const n = i / 4096;
  return Math.round(255 * (n <= 0.0031308 ? n * 12.92 : 1.055 * n ** (1 / 2.4) - 0.055));
});
const byte = (n) => linearLut[Math.min(4096, Math.max(0, Math.round(n * 4096)))];
const colorKey = (r, g, b) => (byte(r) << 16) | (byte(g) << 8) | byte(b);
const protectedNames = /实拍题字|校徽|灯笼|小旗|流苏|伸缩门|宣传橱窗|球门和网|升旗设施|环冠高杆|扶手与排窗|场馆屋面钢肋|岸坡低灌|菖蒲|荷叶|行道树木样本/;

function ownerName(mesh, root) {
  if (mesh.isInstancedMesh) return '';
  for (let p = mesh; p && p !== root; p = p.parent) {
    if (protectedNames.test(p.name)) return '';
    if (/教学区|北苑|东区|南区|总图|南苑|南门|田径场|球场/.test(p.name)) return p.name;
  }
  return '';
}

function roleFor(key, owner) {
  const chosen = pigment.get(key);
  if (chosen) return chosen;
  if (/锁翠桥|环青桥|错缝砌筑|临水叠石|池北扶栏/.test(owner)) return STONE;
  if (/孔子广场|读书亭|单檐馆舍/.test(owner)) {
    const r = key >> 16, g = (key >> 8) & 255, b = key & 255;
    if (r > 130 && g > 120 && b > 95 && r - g < 34 && g - b < 39) return STONE;
  }
  return OFF;
}

function hash(x, y, s = 0) {
  let n = Math.imul(x + 1031, 1597334677) ^ Math.imul(y + 3253, 3812015801) ^ s;
  n = Math.imul(n ^ (n >>> 16), 2246822519);
  return ((n ^ (n >>> 13)) >>> 0) / 4294967296;
}

function makeSurfaceTexture(renderer) {
  const size = 256, data = new Uint8Array(size * size * 4);
  function noise(x, y, n, s) {
    const px = (x * n) / size, py = (y * n) / size, ix = Math.floor(px), iy = Math.floor(py);
    const u = px - ix, v = py - iy, k = u * u * (3 - 2 * u), l = v * v * (3 - 2 * v);
    const a = hash(ix % n, iy % n, s), b = hash((ix + 1) % n, iy % n, s);
    const c = hash(ix % n, (iy + 1) % n, s), d = hash((ix + 1) % n, (iy + 1) % n, s);
    return (a + (b - a) * k) * (1 - l) + (c + (d - c) * k) * l;
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (x + y * size) * 4;
      data[i] = 255 * (0.60 * hash(x, y) + 0.27 * noise(x, y, 80, 91) + 0.13 * noise(x, y, 36, 58));
      data[i + 1] = 255 * (0.48 * noise(x, y, 4, 251) + 0.29 * noise(x, y, 9, 753) + 0.15 * noise(x, y, 21, 3) + 0.08 * noise(x, y, 47, 58));
      const px = x / 64, py = y / 64, ix = Math.floor(px), iy = Math.floor(py);
      let first = 10, second = 10;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const a = (ix + dx + 4) % 4, b = (iy + dy + 4) % 4;
          const u = ix + dx + 0.13 + 0.74 * hash(a, b, 77) - px;
          const v = iy + dy + 0.13 + 0.74 * hash(a, b, 239) - py;
          const d = u * u + v * v;
          if (d < first) { second = first; first = d; }
          else if (d < second) second = d;
        }
      }
      data[i + 2] = 255 * Math.max(0, 1 - (Math.sqrt(second) - Math.sqrt(first)) / 0.032);
      const shear = (x + Math.floor(y * 0.5)) % size;
      data[i + 3] = 255 * (0.64 * noise(shear, y, 104, 73) + 0.36 * noise(shear, y >> 2, 128, 449));
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = Math.min(8, renderer?.capabilities?.getMaxAnisotropy?.() || 1);
  tex.needsUpdate = true;
  return tex;
}

function paneCoordinates(g) {
  const pos = g.getAttribute('position'), normal = g.getAttribute('normal'), n = pos.count;
  const inds = g.index, count = inds ? inds.count : n;
  const parent = Int32Array.from({ length: n }, (_, i) => i);
  function find(i) { while (i !== parent[i]) { parent[i] = parent[parent[i]]; i = parent[i]; } return i; }
  const index = (i) => (inds ? inds.getX(i) : i);
  let fNx = null, fNz = null;
  if (!normal) {
    fNx = new Float32Array(n);
    fNz = new Float32Array(n);
  }
  for (let i = 0; i + 2 < count; i += 3) {
    const i0 = index(i), i1 = index(i + 1), i2 = index(i + 2);
    const a = find(i0), b = find(i1), c = find(i2);
    parent[b] = a; parent[c] = a;
    if (!normal) {
      const ax = pos.getX(i0), ay = pos.getY(i0), az = pos.getZ(i0);
      const x1 = pos.getX(i1) - ax, y1 = pos.getY(i1) - ay, z1 = pos.getZ(i1) - az;
      const x2 = pos.getX(i2) - ax, y2 = pos.getY(i2) - ay, z2 = pos.getZ(i2) - az;
      const cx = y1 * z2 - z1 * y2, cz = x1 * y2 - y1 * x2;
      fNx[i0] += cx; fNz[i0] += cz;
      fNx[i1] += cx; fNz[i1] += cz;
      fNx[i2] += cx; fNz[i2] += cz;
    }
  }
  const groups = new Map(), out = new Uint8Array(n * 3), along = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const nx = normal ? normal.getX(i) : fNx[i];
    const nz = normal ? normal.getZ(i) : fNz[i];
    const len = Math.hypot(nx, nz) || 1;
    const x = (nz * pos.getX(i) - nx * pos.getZ(i)) / len, y = pos.getY(i);
    along[i] = x;
    const id = find(i);
    if (!groups.has(id)) groups.set(id, [x, x, y, y]);
    else {
      const b = groups.get(id);
      b[0] = Math.min(b[0], x); b[1] = Math.max(b[1], x);
      b[2] = Math.min(b[2], y); b[3] = Math.max(b[3], y);
    }
  }
  for (let i = 0; i < n; i++) {
    const b = groups.get(find(i)), span = b[1] - b[0], height = b[3] - b[2];
    out[i * 3] = (255 * (along[i] - b[0])) / Math.max(0.001, span);
    out[i * 3 + 1] = (255 * (pos.getY(i) - b[2])) / Math.max(0.001, height);
    out[i * 3 + 2] = span > 0.65 && span < 5.8 && height > 0.75 && height < 3.7
      ? 1 + Math.floor(254 * hash(Math.round(b[0] * 10), Math.round(b[2] * 10), 84))
      : 0;
  }
  return new THREE.Uint8BufferAttribute(out, 3, true);
}

const GLSL = /* glsl */ `
uniform sampler2D campusAtlas;
uniform float uWetness;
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

const evaluate = /* glsl */ `
float surfaceRelief=0., surfaceRough=-1.;
if(vCampusRole>.5){
  int kind=int(floor(vCampusRole+.5));
  vec3 wn=dot(vCampusNormal,vCampusNormal)>.25?normalize(vCampusNormal):normalize(cross(dFdx(vCampusWorld),dFdy(vCampusWorld)));
  if(!gl_FrontFacing)wn=-wn;
  bool horizontal=abs(wn.y)>.68;
  vec2 axis=length(wn.xz)>.01?normalize(vec2(wn.z,-wn.x)):vec2(1.,0.);
  vec2 uv=horizontal?vCampusWorld.xz:vec2(dot(axis,vCampusWorld.xz),vCampusWorld.y);
  vec3 camDelta=cameraPosition-vCampusWorld;
  float surfDist2=dot(camDelta,camDelta);
  vec4 field=texture2D(campusAtlas,uv*.128+vec2(.17,.08));
  float cloud=field.g-.5;
  if(kind!=7 && surfDist2>3844.0){
    // V4.0 Zero-Visual-Loss 62m Distance Micro-Relief LOD: skips sub-pixel mortar joints & dFdx bump beyond 62m!
    diffuseColor.rgb*=clamp(1.+.16*cloud,.72,1.22);
    surfaceRough=kind==1?.86:kind==6?.91:kind==3?.62:.75;
    surfaceRelief=0.;
  }else{
  vec4 fine=texture2D(campusAtlas,uv*1.31);
  float grit=fine.r-.5, joints=0., tint=1.;
  if(kind==1){
    float fissure=field.b*smoothstep(.51,.69,field.g);
    tint=1.+.34*grit+.22*cloud-.20*fissure;
    surfaceRelief=.0038*grit-.0026*fissure;
    surfaceRough=.88+grit*.12;
    if(horizontal && uWetness>.01){
      float puddleMask=smoothstep(.46,.67,texture2D(campusAtlas,uv*.042+vec2(.31,.19)).g);
      float damp=uWetness*(.38+.62*puddleMask);
      tint*=mix(1.,.74,damp);
      surfaceRough=mix(surfaceRough,mix(.34,.11,puddleMask),uWetness);
      surfaceRelief*=mix(1.,.18,puddleMask*uWetness);
    }
  }else if(kind==2){
    joints=reliefJoint(uv,vec2(.60,.30),.0039,true);
    float stone=texture2D(campusAtlas,uv*.55).g-.5;
    tint=1.+.14*grit+.17*stone+.11*cloud-.23*joints;
    surfaceRelief=.0015*grit-.0032*joints;
    surfaceRough=.76+.10*stone;
    if(horizontal && uWetness>.01){
      float puddleMask=smoothstep(.52,.72,texture2D(campusAtlas,uv*.055+vec2(.11,.44)).g);
      tint*=mix(1.,.82,uWetness*(.26+.55*puddleMask));
      surfaceRough=mix(surfaceRough,mix(.42,.15,puddleMask),uWetness);
    }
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
    // V7.5 Indoor 0.60x0.60m porcelain floor tiles (14) & 0.30x0.20m white glazed hallway dado tiles (15)
    vec2 tileSize=kind==14?vec2(.60,.60):vec2(.30,.20);
    if(kind==14 || !horizontal){
      joints=reliefJoint(uv,tileSize,.0019,false);
    }
    tint=1.+.061*grit+.064*cloud-.36*joints;
    surfaceRelief=.00032*grit-.0018*joints;
    surfaceRough=(kind==14?.38:.28)+.18*joints+.08*cloud;
  }else if(kind==16){
    // V5.0/V7.5 Architectural Chinese High-School Classroom Door (replaces flat #414D53 slate rectangle with frame, panels, vision glass & handle)
    #ifdef CAMPUS_GLASS
    vec2 dp=vCampusPane.xy;
    bool inFrame=dp.x<.055||dp.x>.945||dp.y>.965||(dp.y>.755&&dp.y<.795);
    bool inTransom=!inFrame&&dp.y>=.795&&dp.y<=.965&&dp.x>.075&&dp.x<.925;
    bool inVision=!inFrame&&dp.x>.22&&dp.x<.78&&dp.y>.53&&dp.y<.73;
    bool inPanel=!inFrame&&dp.x>.14&&dp.x<.86&&dp.y>.08&&dp.y<.44;
    bool inHandle=!inFrame&&dp.x>.79&&dp.x<.885&&dp.y>.435&&dp.y<.468;
    if(inHandle){
      diffuseColor.rgb=vec3(.68,.71,.72);
      surfaceRough=.22;surfaceRelief=.0035;
    }else if(inTransom||inVision){
      vec3 Vd=normalize(cameraPosition-vCampusWorld);
      float fresD=pow(1.-abs(dot(Vd,wn)),2.5);
      diffuseColor.rgb=mix(vec3(.07,.13,.15),vec3(.24,.34,.39),.26+.35*fresD+.18*dp.y);
      surfaceRough=.14;surfaceRelief=-.0025;
    }else if(inFrame){
      diffuseColor.rgb=vec3(.085,.125,.122);
      surfaceRough=.38;surfaceRelief=.0025;
    }else{
      float grainD=texture2D(campusAtlas,vec2(uv.x*.35,uv.y*2.4)).g-.5;
      diffuseColor.rgb=mix(vec3(.11,.175,.165),vec3(.085,.14,.132),inPanel?1.:0.)*(1.+.14*grainD);
      surfaceRough=inPanel?.52:.44;
      surfaceRelief=inPanel?-.0018:.0006*grainD;
    }
    tint=1.+.04*grit;
    #else
    tint=.92+.12*grit+.10*cloud;surfaceRelief=.001*grit;surfaceRough=.52;
    #endif
  }else{
    tint=1.+.08*grit+.11*cloud;surfaceRelief=.0012*grit;surfaceRough=.74;
  }
  diffuseColor.rgb*=max(.56,tint);
  }
}
`;

function install(material, texture, glass, wetnessUniform) {
  const copy = material.clone();
  copy.color.setRGB(1, 1, 1);
  copy.vertexColors = true;
  const oldCompile = material.onBeforeCompile, oldKey = material.customProgramCacheKey();
  if (glass) copy.defines = { ...copy.defines, CAMPUS_GLASS: 1 };
  copy.onBeforeCompile = function (shader, renderer) {
    oldCompile.call(this, shader, renderer);
    shader.uniforms.campusAtlas = { value: texture };
    shader.uniforms.uWetness = wetnessUniform;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float campusRole;
        varying float vCampusRole;
        varying vec3 vCampusWorld;
        varying vec3 vCampusNormal;
        #ifdef CAMPUS_GLASS
        attribute vec3 campusPane;
        varying vec3 vCampusPane;
        #endif`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 campusPos=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        campusPos=instanceMatrix*campusPos;
        #endif
        vCampusWorld=(modelMatrix*campusPos).xyz;
        #ifdef FLAT_SHADED
        vCampusNormal=vec3(0.);
        #else
        vCampusNormal=normalize(inverseTransformDirection(transformedNormal,viewMatrix));
        #endif
        vCampusRole=campusRole;
        #ifdef CAMPUS_GLASS
        vCampusPane=campusPane;
        #endif`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + GLSL)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + evaluate)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(surfaceRough>=0.)roughnessFactor=clamp(surfaceRough,.08,1.);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(abs(surfaceRelief)>1e-5&&vCampusRole>.5&&abs(vCampusRole-7.)>.4) normal=surfaceBump(normal,-vViewPosition,surfaceRelief);');
  };
  copy.customProgramCacheKey = () => oldKey + '|sdzgta-surface-75' + (glass ? 'g' : 'm') + (copy.flatShading ? 'f' : 's');
  return copy;
}

export function applyCampusSurfaces(root, renderer, wetnessUniform) {
  const cache = new Map(), assignments = [], usedGeos = new Set();
  let texture;
  root.traverse((mesh) => {
    if (!mesh.isMesh || Array.isArray(mesh.material)) return;
    const source = mesh.material;
    let g = mesh.geometry;
    if (!source?.isMeshStandardMaterial || !g?.attributes?.position) return;

    // V7.5 Zero-Copy Packed Interleaved COLOR_0 [r, g, b, role] Fast Path
    const colAttr0 = g.getAttribute('color');
    if (
      colAttr0?.isInterleavedBufferAttribute &&
      colAttr0.data?.stride === 4 &&
      colAttr0.data.array instanceof Uint8Array
    ) {
      if (!['Campus', 'Glass', 'GlassClear', 'TintedGlass'].includes(source.name)) return;
      const arr = colAttr0.data.array;
      const isGlassMat = source.name === 'Glass' || source.name === 'TintedGlass';
      let hasRole = isGlassMat;
      let hasDoor = false;
      for (let i = 3; i < arr.length; i += 4) {
        const r = arr[i];
        if (r > 0) hasRole = true;
        if (r === DOOR) { hasDoor = true; break; }
      }
      if (!hasRole) return;
      if (!texture) texture = makeSurfaceTexture(renderer);
      if (!g.getAttribute('campusRole')) {
        g.setAttribute('campusRole', new THREE.InterleavedBufferAttribute(colAttr0.data, 1, 3, false));
      }
      const needsPane = hasDoor && g.attributes.position.count <= 66000;
      if (needsPane && !g.getAttribute('campusPane')) {
        g.setAttribute('campusPane', paneCoordinates(g));
      }
      const isFlat = !g.attributes.normal || Boolean(source.flatShading);
      const physKey = `V75|${needsPane ? 'G' : 'M'}|${source.name}|${source.transparent ? 1 : 0}|${source.opacity.toFixed(2)}|${source.roughness.toFixed(3)}|${source.metalness.toFixed(3)}|${source.side}|${isFlat ? 1 : 0}`;
      if (!cache.has(physKey)) {
        const mat = install(source, texture, needsPane, wetnessUniform);
        mat.flatShading = isFlat;
        cache.set(physKey, mat);
      }
      assignments.push([mesh, source]);
      mesh.material = cache.get(physKey);
      return;
    }

    if (mesh.isInstancedMesh) return;
    const owner = ownerName(mesh, root);
    if (!owner || source.transparent || source.emissive?.getHex() ||
      /砚池\s*@|@375845|Water375845/i.test(source.name) || !g?.attributes?.normal) return;
    const glass = /玻璃|@[0-9a-f]{6}/i.test(source.name) || (source.metalness > 0.35 && source.roughness < 0.27);
    const color = g.getAttribute('color'), n = g.getAttribute('position').count;
    const roles = new Uint8Array(n);
    let found = false;
    let needsPane = glass;
    if (glass) { roles.fill(GLASS); found = true; }
    else if (color && source.vertexColors) {
      let previous = -1, role = OFF;
      for (let i = 0; i < n; i++) {
        const key = colorKey(color.getX(i), color.getY(i), color.getZ(i));
        if (key !== previous) { role = roleFor(key, owner); previous = key; }
        roles[i] = role;
        if (role) found = true;
        if (role === DOOR) needsPane = true;
      }
    } else {
      const { r, g: green, b } = source.color;
      const role = roleFor(colorKey(r, green, b), owner);
      if (role) {
        roles.fill(role);
        found = true;
        if (role === DOOR) needsPane = true;
      }
    }
    if (!found) return;
    if (usedGeos.has(g)) {
      g = g.clone();
      mesh.geometry = g;
    }
    usedGeos.add(g);
    const colAttr = g.getAttribute('color');
    if (!colAttr || !source.vertexColors) {
      const { r, g: green, b } = source.color;
      const vc = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        vc[i * 3] = r;
        vc[i * 3 + 1] = green;
        vc[i * 3 + 2] = b;
      }
      g.setAttribute('color', new THREE.BufferAttribute(vc, 3));
    } else if (source.color.r !== 1 || source.color.g !== 1 || source.color.b !== 1) {
      const { r, g: green, b } = source.color;
      const vc = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        vc[i * 3] = colAttr.getX(i) * r;
        vc[i * 3 + 1] = colAttr.getY(i) * green;
        vc[i * 3 + 2] = colAttr.getZ(i) * b;
      }
      g.setAttribute('color', new THREE.BufferAttribute(vc, 3));
    }
    if (!texture) texture = makeSurfaceTexture(renderer);
    if (!g.getAttribute('campusRole')) {
      g.setAttribute('campusRole', new THREE.Uint8BufferAttribute(roles, 1));
      if (needsPane) g.setAttribute('campusPane', paneCoordinates(g));
    }
    const physKey = `${needsPane ? 'G' : 'M'}|${source.roughness.toFixed(3)}|${source.metalness.toFixed(3)}|${source.side}|${source.flatShading ? 1 : 0}|${source.polygonOffset ? `${source.polygonOffsetFactor}_${source.polygonOffsetUnits}` : 0}|${source.map ? source.map.uuid : ''}`;
    if (!cache.has(physKey)) cache.set(physKey, install(source, texture, needsPane, wetnessUniform));
    assignments.push([mesh, source]);
    mesh.material = cache.get(physKey);
  });
  return {
    texture,
    dispose() {
      for (const [mesh, original] of assignments) mesh.material = original;
      for (const m of cache.values()) m.dispose();
      texture?.dispose();
    },
  };
}
