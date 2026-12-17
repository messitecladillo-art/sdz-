import {makeContact} from './contact.js';
import {createTerrain} from './terrain.js';
import {createWalk} from './walk.js';
import {applySurfaces} from './surfaces.js';
import {makeScenery} from './scenery.js';
import {loadNature,attachNature} from './nature.js';
import {makePond} from './pond.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { batchCampus } from './batching.js';

const $ = id => document.getElementById(id);
const world = (x,y,z) => new THREE.Vector3(x-150,z,y-213);
const locations = [
  {name:'全览'},
  {name:'校门', target:world(123,370.8,5.2), eye:world(115,400,3)},
  {name:'牌坊', target:world(92,336.8,4.23), eye:world(118.41,342.1,1.79), horizontal:49.6},
  {name:'笔架山', target:world(83.7,253.2,4.8), eye:world(115.8,317.1,54.1), horizontal:59},
  {name:'砚池', target:world(88.5,248.2,1.68), eye:world(115.3,243.3,2.04), horizontal:60},
  {name:'教学区', target:world(139.2,214.4,7.3), eye:world(146.1,238.4,1.87), horizontal:84},
  {name:'运动场', target:world(153,136.9,8.2), eye:world(249.1,210,10.6), horizontal:64},
  {name:'国际部', target:world(169,323,14), eye:world(71,349,50), horizontal:65.5}
];
const menu=$('locations');
const buttons=locations.map((spot,i)=>{
  const b=document.createElement('button'); b.textContent=spot.name; b.type='button';
  b.setAttribute('aria-pressed',String(i===0)); b.addEventListener('click',()=>moveTo(i)); menu.append(b); return b;
});
const canvas=$('view');
let contactPass, cam, controls, renderer, scene, model, ground, key, home, box, flight=null, current=0, raf=0;
let loaded=0, dirty=true, sizePending=false, lost=false;
let walker,terrain,surfaces,forest,scenery,pond,assets,hemi,fill,sunset=false,software=false;
const breeze={value:0},focus=new THREE.Vector3(1e5,0,1e5);
let lastSceneMode='',frames=0,average=16,frameStart=0,wake=0,high=true,nearby=false;
const skies=[];
function getFocus(){
 return walker.enabled?cam.position:controls.target;
}
function refreshSun(force=false){
 if(!model)return;
 const local=walker.enabled||cam.position.y<58&&cam.position.distanceTo(controls.target)<135;
 const mode=local?'near':'far',pt=getFocus();
 if(!force&&lastSceneMode===mode&&(!local||pt.distanceToSquared(focus)<30*30))return;
 lastSceneMode=mode;
 focus.set(local?Math.round(pt.x/12)*12:0,6,local?Math.round(pt.z/12)*12:5);
 const radius=local?89:299;
 const sun=sunset?new THREE.Vector3(-.74,.39,.69):new THREE.Vector3(.67,.93,.59);
 key.position.copy(focus).addScaledVector(sun.normalize(),658);key.target.position.copy(focus);
 Object.assign(key.shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:5,far:1390});
 key.shadow.normalBias=local?.048:.123;key.shadow.bias=local?-.000025:-.000075;
 key.shadow.camera.updateProjectionMatrix();key.target.updateMatrixWorld();
 renderer.shadowMap.needsUpdate=true;
}
function setSky(isEvening){
 sunset=isEvening;
 $('light').setAttribute('aria-pressed',String(sunset));
 if(!skies[+sunset])skies[+sunset]=daylight(sunset);
 scene.environment=scene.background=skies[+sunset];
 scene.environmentIntensity=sunset?.27:.33;scene.backgroundIntensity=sunset?1.18:1.09;
 renderer.toneMappingExposure=sunset?.93:.96;
 hemi.color.set(sunset?0xffedda:0xe7f2ff);hemi.groundColor.set(sunset?0xab998b:0x9d998c);
 hemi.intensity=sunset?1.03:1.22;
 key.color.set(sunset?0xffb26f:0xffefd2);key.intensity=sunset?3.49:2.62;
 fill.color.set(sunset?0x96aed5:0xa5c7fc);fill.intensity=sunset?.54:.39;
 if(scene.fog)scene.fog.color.set(sunset?0xf0c9ae:0xc6d9e5);
 refreshSun(true);invalidate();
}
function toggleSun(){setSky(!sunset);}
function openOrbit(){
 controls.enabled=true;controls.enableDamping=false;controls.update();controls.enableDamping=true;
 cam.near=.14;cam.far=5400;moveTo(0,true);refreshSun(true);
}
function beginWalk(){
 if(walker.enabled)return;
 if(!terrain){if(model)walker.tip('当前模型仅支持鸟瞰');return;}
 flight=null;selected(-1);walker.enter(terrain,true);refreshSun(true);
}
function setMode(){if(walker.enabled)walker.exit();else beginWalk();}

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pointer=matchMedia('(pointer: coarse)');

function status(text,select=false) {
  $('message').textContent=text; $('choose').hidden=!select; $('status').hidden=!text;
}
function selected(i) {
  current=i;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
}
function toggle(e){
  const collapsed=document.body.classList.toggle('collapsed');
  document.body.classList.toggle('silent',collapsed&&e?.code==='KeyH');
  const b=$('toggle');b.setAttribute('aria-expanded',String(!collapsed));
  b.title=collapsed?'展开界面 H':'收起界面 H';
}
$('toggle').addEventListener('click',toggle);
$('choose').addEventListener('click',()=>$('file').click());
$('file').addEventListener('change',async(e)=>{
  const file=e.target.files[0];if(file)await loadFile(file);e.target.value='';
});
document.addEventListener('dragover',e=>e.preventDefault());
document.addEventListener('drop',e=>{
  e.preventDefault();const f=e.dataTransfer.files[0];if(f&&renderer)loadFile(f);
});
function validate(bytes) {
  if(bytes.byteLength<20)throw Error('文件过短');
  const d=new DataView(bytes);
  if(d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2||d.getUint32(8,true)!==bytes.byteLength)throw Error('GLB 格式错误');
  const len=d.getUint32(12,true);
  if(d.getUint32(16,true)!==0x4e4f534a||len+20>bytes.byteLength)throw Error('GLB 结构错误');
  const j=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,len)).trim());
  for(const item of [...(j.buffers||[]),...(j.images||[])]){
    if(item.uri&&!/^data:/i.test(item.uri))throw Error('模型引用了外部资源，请使用内嵌纹理的 GLB');
  }
}
async function loadFile(file){
  if(!renderer)return;
  try{status('正在载入模型…');await openBuffer(await file.arrayBuffer());}catch(e){showError(e);}
}
function releaseModel(obj){
  const geos=new Set(),mats=new Set(),textures=new Set();
  obj.traverse(o=>{
    if(o.isInstancedMesh)o.dispose();
    if(o.geometry)geos.add(o.geometry);
    for(const m of (Array.isArray(o.material)?o.material:[o.material])){
      if(!m)continue;mats.add(m);
      for(const prop of Object.values(m))if(prop&&prop.isTexture)textures.add(prop);
    }
  });
  for(const x of textures)x.dispose();for(const x of mats)x.dispose();for(const x of geos)x.dispose();
}
function showError(e){
  console.error(e);
  const detail=e.message.includes('外部资源')?'模型引用了外部资源，请选择内嵌纹理的 GLB。':'请重新选择可读取的 GLB 模型。';
  status(detail,true);
}
async function openBuffer(bytes){
  validate(bytes);const serial=++loaded;
  const gltf=await new GLTFLoader().parseAsync(bytes,'');
  if(serial!==loaded){releaseModel(gltf.scene);return;}
  const next=gltf.scene;
  const recognized=gltf.parser.json.meshes?.some(m=>m.name?.includes('来秀楼'));
  next.updateMatrixWorld(true);
  const loadedTerrain=recognized?createTerrain(next):null;
  const stats=batchCampus(gltf);
  Object.assign(canvas.dataset,stats);
  const bounds=new THREE.Box3().setFromObject(next);
  if(bounds.isEmpty()){releaseModel(next);throw Error('模型无有效几何');}
  if(model){
    if(walker.enabled)walker.exit();
    forest?.dispose();surfaces?.dispose();pond?.dispose();scene.remove(model);releaseModel(model);
  }
  terrain=loadedTerrain;
  model=next;box=bounds;scene.add(model);
  model.traverse(obj=>{if(obj.isMesh){obj.castShadow=true;obj.receiveShadow=true;}});
  surfaces=recognized?applySurfaces(model,renderer):null;
  forest=recognized?attachNature(model,assets,breeze):null;
  pond=recognized?makePond(model,breeze):null;
  setupLight();setSky(sunset);
  if(recognized){beginWalk();}
  else{document.body.classList.remove('walk');openOrbit();}
  document.body.classList.remove('loading');status('');renderer.shadowMap.needsUpdate=true;invalidate();
}
function corners(b){
  const r=[];for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])r.push(new THREE.Vector3(x,y,z));return r;
}
function overview(){
  const size=box.getSize(new THREE.Vector3());const center=box.getCenter(new THREE.Vector3());
  center.y=box.min.y+size.y*.32;
  const direction=(cam.aspect<.75?new THREE.Vector3(.16,1.75,.88):new THREE.Vector3(.68,.98,1.14)).normalize();
  const right=new THREE.Vector3(direction.z,0,-direction.x).normalize();
  const up=new THREE.Vector3().crossVectors(direction,right).normalize();
  const tanV=Math.tan(THREE.MathUtils.degToRad(37/2)),tanH=tanV*cam.aspect;
  const pts=corners(box);
  function fit(){
    let distance=10;
    for(const pt of pts){
      const v=pt.clone().sub(center),depth=v.dot(direction);
      distance=Math.max(distance,depth+Math.abs(v.dot(right))/tanH,depth+Math.abs(v.dot(up))/tanV);
    }
    return distance*1.09;
  }
  for(let n=0;n<3;n++){
    const dist=fit();let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity;
    for(const pt of pts){
      const v=pt.clone().sub(center),depth=dist-v.dot(direction);
      const x=v.dot(right)/depth,y=v.dot(up)/depth;
      l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);t=Math.max(t,y);
    }
    center.addScaledVector(right,(l+r)*dist*.45);center.addScaledVector(up,(b+t)*dist*.45);
  }
  return {target:center,eye:center.clone().addScaledVector(direction,fit())};
}
function setupLight(){
  const size=box.getSize(new THREE.Vector3()),cen=box.getCenter(new THREE.Vector3());
  const span=Math.max(size.x,size.z,25);const half=.72*span+size.y*.4;
  if(ground){scene.remove(ground);ground.geometry.dispose();ground.material.dispose();}
  ground=new THREE.Mesh(new THREE.PlaneGeometry(span*9,span*9),new THREE.MeshStandardMaterial({color:0xe1e4d9,roughness:1}));
  ground.rotation.x=-Math.PI/2;ground.position.set(cen.x,box.min.y-.20,cen.z);ground.receiveShadow=true;scene.add(ground);
  key.position.copy(cen).add(new THREE.Vector3(-.73*span,1.36*span,.75*span));key.target.position.copy(cen);
  Object.assign(key.shadow.camera,{left:-half,right:half,top:half,bottom:-half,near:.5,far:span*4+size.y});
  key.shadow.camera.updateProjectionMatrix();
  controls.maxDistance=span*5.3;controls.minDistance=Math.max(2.0,span*.008);
  cam.near=Math.max(.09,span/2300);cam.far=span*12+700;cam.updateProjectionMatrix();
  scene.fog=new THREE.FogExp2(0xdce3dc,.00030*400/span);
}
function gateLens() {
  const {eye,target}=locations[1],forward=target.clone().sub(eye).normalize();
  const right=new THREE.Vector3().crossVectors(forward,new THREE.Vector3(0,1,0)).normalize();
  const up=new THREE.Vector3().crossVectors(right,forward);
  // Four fascia corners and the east tower are the visible outline of the front elevation.
  const angle=THREE.MathUtils.degToRad(8.5),c=Math.cos(angle),s=Math.sin(angle);
  let half=0;
  for(const [x,y,z] of [[-13.44,-3.79,7.85],[-13.44,3.79,7.85],[13.44,-3.79,7.85],
      [13.44,3.79,7.85],[-13.44,3.79,0],[13.44,3.79,0],[10,3,13.45],[7,-2,13.45]]){
    const pt=world(123+c*x-s*y,370.8+s*x+c*y,z).sub(eye),depth=pt.dot(forward);
    half=Math.max(half,Math.abs(pt.dot(up))/depth,Math.abs(pt.dot(right))/(depth*cam.aspect));
  }
  return THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2*Math.atan(half*1.25)),31,145);
}
function lensFor(i) {
  if(i===1)return gateLens();
  const horizontal=locations[i]?.horizontal;
  if(!horizontal)return 37;
  return THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(
    2*Math.atan(Math.tan(THREE.MathUtils.degToRad(horizontal/2))/cam.aspect)),23,145);
}
function moveTo(i,instant=false){
  if(!model||walker?.enabled)return;
  const preset=i===0?overview():locations[i];
  const to=preset.eye.clone(),target=preset.target.clone();
  if(!Number.isFinite(to.lengthSq()))return;
  selected(i);const fov=lensFor(i);
  if(instant||reduced.matches){
    flight=null;cam.fov=fov;cam.updateProjectionMatrix();cam.position.copy(to);controls.target.copy(target);controls.update();invalidate();return;
  }
  flight={oldFov:cam.fov,fov,from:cam.position.clone(),oldTarget:controls.target.clone(),to,target,start:performance.now(),ms:Math.min(1400,620+cam.position.distanceTo(to)*1.15)};
  invalidate();
}
function invalidate(){dirty=true;if(!raf&&!lost)raf=requestAnimationFrame(draw);}
function draw(now){
  raf=0;if(lost||!renderer||document.hidden)return;
  if(sizePending){sizePending=false;resize();}
  if(!model)return;
  const isWalk=walker.enabled;
  if(flight){
    const f=flight,t=Math.max(0,Math.min(1,(now-f.start)/f.ms));
    const q=t*t*(3-2*t);cam.fov=THREE.MathUtils.lerp(f.oldFov,f.fov,q);cam.updateProjectionMatrix();cam.position.lerpVectors(f.from,f.to,q);
    cam.position.y+=Math.sin(Math.PI*q)*Math.min(38,f.from.distanceTo(f.to)*.08);
    controls.target.lerpVectors(f.oldTarget,f.target,q);if(t>=1)flight=null;
  }
  const changed=isWalk?walker.tick(now):controls.update();
  if(!reduced.matches)breeze.value=now/1000;
  if(isWalk&&walker.running&&frameStart>0&&now-frameStart<250){
    average=average*.9+(now-frameStart)*.1;
    if(++frames>=38&&average>31&&high&&!software){
      high=false;renderer.setPixelRatio(Math.min(devicePixelRatio||1,.88));renderer.setSize(innerWidth,innerHeight,false);
    }
  }
  frameStart=now;
  if(dirty||changed||flight){
    nearby=!!terrain&&(isWalk||cam.position.y<79&&cam.position.distanceTo(controls.target)<160);
    scenery.visible=nearby;
    scene.fog.density=nearby?.00315:.00031;
    forest?.update(cam,nearby,high);
    refreshSun();
    const reflecting=pond?.update(renderer,scene,cam,now,nearby,renderer.shadowMap.needsUpdate,high);
    const hdr=high&&contactPass&&nearby&&canvas.width*canvas.height<4200000;
    let stats;
    if(hdr)stats=contactPass(scene,cam);
    else{renderer.render(scene,cam);stats=renderer.info.render;}
    Object.assign(canvas.dataset,{shading:hdr?'ambient':'standard',drawCalls:stats.calls,triangles:stats.triangles,mode:isWalk?'walk':'orbit',
      x:(cam.position.x+150).toFixed(3),z:(cam.position.z+213).toFixed(3),eye:cam.position.y.toFixed(3),
      yaw:cam.rotation.y.toFixed(4),surface:reflecting?'water':'dry'});
    dirty=false;
  }
  clearTimeout(wake);
  if(flight||changed)invalidate();
  else if(!software&&nearby&&!reduced.matches&&!walker.paused)wake=setTimeout(invalidate,high?60:105);
}
function resize(){
  if(!renderer)return;
  cam.aspect=innerWidth/Math.max(1,innerHeight);
  if(walker.enabled)walker.resize();else if(current>=0&&!flight)cam.fov=lensFor(current);
  cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);
  if(!walker.enabled&&current===0&&model&&!flight){const v=overview();cam.position.copy(v.eye);controls.target.copy(v.target);}
}
function cloudNoise(x,y) {
  const ix=Math.floor(x),iy=Math.floor(y);
  let u=x-ix,v=y-iy;u=u*u*(3-2*u);v=v*v*(3-2*v);
  const random=(a,b)=>{
    let h=Math.imul(a,374761393)+Math.imul(b,668265263);
    h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296;
  };
  return THREE.MathUtils.lerp(THREE.MathUtils.lerp(random(ix,iy),random(ix+1,iy),u),
    THREE.MathUtils.lerp(random(ix,iy+1),random(ix+1,iy+1),u),v);
}
function daylight(evening) {
  const sheet=document.createElement('canvas');sheet.width=1536;sheet.height=768;
  const context=sheet.getContext('2d'),wash=context.createLinearGradient(0,0,0,sheet.height);
  const stops=evening?[[0,'#535d91'],[.28,'#8892b8'],[.4,'#efad87'],[.475,'#ffca90'],[.52,'#e4c7aa'],[.68,'#848072'],[1,'#6e655b']]:
    [[0,'#4c77ac'],[.28,'#729cc9'],[.42,'#a8c5dc'],[.495,'#d1dce0'],[.55,'#bbc5bf'],[.68,'#949c88'],[1,'#777e6e']];
  for(const [stop,color] of stops)wash.addColorStop(stop,color);
  context.fillStyle=wash;context.fillRect(0,0,sheet.width,sheet.height);
  const skyPixels=context.getImageData(0,0,sheet.width,sheet.height),pixels=skyPixels.data;
  for(let y=0;y<sheet.height/2;y++){
    const elev=Math.PI*(.5-y/sheet.height),height=Math.sin(elev),radius=Math.cos(elev)/(.10+height);
    const nearHorizon=THREE.MathUtils.smoothstep(height,.012,.14);
    for(let x=0;x<sheet.width;x++){
      const azimuth=2*Math.PI*x/sheet.width;
      const px=3.2*radius*Math.cos(azimuth)+6.4,py=3.2*radius*Math.sin(azimuth)+8.9;
      const noise=.53*cloudNoise(px,py)+.26*cloudNoise(px*2.12,py*2.12)
                 +.14*cloudNoise(px*4.5,py*4.5)+.07*cloudNoise(px*9.3,py*9.3);
      const alpha=.81*nearHorizon*THREE.MathUtils.smoothstep(noise,.49,.703);
      const sunDir=evening?2.391:.722;
      const sunHeight=evening?.31:.77;
      const dot=Math.cos(azimuth-sunDir)*Math.cos(elev)*Math.cos(sunHeight)+height*Math.sin(sunHeight);
      const sun=Math.pow(Math.max(0,dot),22)*.36+Math.pow(Math.max(0,dot),220)*.66+Math.pow(Math.max(0,dot),14500)*1.33;
      const i=(y*sheet.width+x)*4;
      for(let k=0;k<3;k++)pixels[i+k]=Math.round(THREE.MathUtils.lerp(pixels[i+k],(evening?[255,213,175]:[250,250,245])[k],alpha)+sun*[142,107,80][k]);
    }
  }
  context.putImageData(skyPixels,0,0);
  const sky=new THREE.CanvasTexture(sheet);sky.colorSpace=THREE.SRGBColorSpace;sky.mapping=THREE.EquirectangularReflectionMapping;
  return sky;
}
function start(){
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,logarithmicDepthBuffer:true,powerPreference:'high-performance',alpha:false});}
  catch{status('当前浏览器无法启用三维图形。请在支持 WebGL 2 的浏览器中打开。');return false;}
  const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
  software=!!(ext&&/swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)));
  high=!software&&!pointer.matches;
  if(high&&renderer.extensions.has("EXT_color_buffer_float"))contactPass=makeContact(renderer);
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,high?1.55:1.05));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
  scene=new THREE.Scene();
  cam=new THREE.PerspectiveCamera(37,innerWidth/Math.max(1,innerHeight),.1,4000);cam.position.set(245,310,465);
  controls=new OrbitControls(cam,canvas);controls.enableDamping=true;controls.dampingFactor=.105;
  controls.rotateSpeed=.68;controls.zoomSpeed=.92;controls.panSpeed=.88;
  controls.maxPolarAngle=Math.PI*.59;controls.minPolarAngle=.065;controls.screenSpacePanning=false;
  controls.listenToKeyEvents(canvas);
  controls.addEventListener('start',()=>{flight=null;selected(-1);invalidate();});
  controls.addEventListener('change',invalidate);
  hemi=new THREE.HemisphereLight();scene.add(hemi);
  key=new THREE.DirectionalLight(0xfff3e7,2.04);key.castShadow=true;
  key.shadow.mapSize.set(Math.min(renderer.capabilities.maxTextureSize,high?4096:2048),Math.min(renderer.capabilities.maxTextureSize,high?4096:2048));
  key.shadow.normalBias=.14;key.shadow.bias=-.00038;scene.add(key,key.target);
  fill=new THREE.DirectionalLight(0xddedff,.34);fill.position.set(130,65,-95);scene.add(fill);
  walker=createWalk({cam,canvas,controls,invalidate,leave:openOrbit,light:toggleSun});
  assets=loadNature(invalidate);scenery=makeScenery();scene.add(scenery);
  $('walk').onclick=beginWalk;$('orbit').onclick=()=>walker.enabled?walker.exit():moveTo(0);
  $('light').onclick=toggleSun;
  canvas.addEventListener('pointerdown',()=>canvas.focus({preventScroll:true}));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)invalidate();});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;if(raf)cancelAnimationFrame(raf);raf=0;status('三维图形暂时中断，正在等待恢复…');});
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;renderer.shadowMap.needsUpdate=true;status('');invalidate();});
  addEventListener('resize',()=>{sizePending=true;invalidate();});
  addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;
    if(e.code==='KeyF'){e.preventDefault();if(!e.repeat&&model)setMode();return;}
    if(e.code==='KeyH'){if(!e.repeat)toggle(e);return;}
    if(walker.enabled||!model)return;
    const k=e.key.toLowerCase();if(k==='home'){e.preventDefault();moveTo(0);return;}if(e.code==='KeyL'){if(!e.repeat)toggleSun();return;}
    if(e.target!==canvas||!model)return;
    const v=cam.position.clone().sub(controls.target);
    if(k==='a'||k==='d')v.applyAxisAngle(new THREE.Vector3(0,1,0),k==='a'?.09:-.09);
    else if(k==='+'||k==='='||k==='-')v.setLength(THREE.MathUtils.clamp(v.length()*(k==='-'?1.15:.87),controls.minDistance,controls.maxDistance));
    else return;
    e.preventDefault();flight=null;selected(-1);cam.position.copy(controls.target).add(v);invalidate();
  });
  resize();invalidate();return true;
}
async function boot(){
  if(!start())return;
  const node=$('embedded-model');let b64=node.textContent.trim();node.remove();
  try{
    if(b64){
      const size=Math.floor(b64.length*3/4)-(b64.endsWith('==')?2:b64.endsWith('=')?1:0);
      const data=new Uint8Array(size);let offset=0;const chunk=262144;
      for(let i=0;i<b64.length;i+=chunk){const bin=atob(b64.slice(i,i+chunk));for(let j=0;j<bin.length;j++)data[offset++]=bin.charCodeAt(j);}
      b64='';await openBuffer(data.buffer);
    }else{
      if(location.protocol==='file:'){status('请选择同目录的校园模型 campus.glb。',true);return;}
      const response=await fetch('./campus.glb',{credentials:'omit'});if(!response.ok)throw Error('模型读取失败');
      await openBuffer(await response.arrayBuffer());
    }
  }catch(e){showError(e);}
}
boot().catch(showError);
