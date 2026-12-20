import {leafRanges} from './leaf-ranges.js';
// A visibility test only. Neither the occluder proxy nor the coarse depth
// image is ever used to shade pixels. The main camera, reflections and sun
// still draw from the original buffers at the original resolution.
import * as T from 'three';
// The reduced buffer is for a visibility decision only.
const cell=2;
const vtx=`
 varying float eyeDepth;
 centroid varying float edgeDepth;
 void main(){
   vec3 transformed=position;
   #include <project_vertex>
   eyeDepth=1.+gl_Position.w;edgeDepth=eyeDepth;
 }`;
const frag=`
 varying float eyeDepth;
 centroid varying float edgeDepth;
 uniform bool pond;
 uniform float logScale;
 void main(){
   // 4 monotone channels, each spanning a factor of four in eye depth.
   // A 4-sample resolve cannot hide even one uncovered sample, because
   // max(sample) <= 4 * mean(sample) independently in each channel.
   // A very thin triangle may cover a sample but not its pixel centre.
   // Never trust a depth extrapolated across that edge as an occluder.
   if(!pond&&(!(eyeDepth>1.)||!(abs(edgeDepth-eyeDepth)<.05*eyeDepth)))discard;
   vec4 v=clamp((max(eyeDepth,edgeDepth)-1.)*vec4(.25,.0625,.015625,.00390625),.25,1.);
   vec4 v2=v*v;
   gl_FragDepth=log2(eyeDepth)*logScale-(pond?.0006:0.);
   gl_FragColor=pond?vec4(1.,1.,1.,16.):v2*v2*v2*v;
 }`;
const reduceFrag=`
 uniform sampler2D ranges;
 uniform float safety;
 uniform ivec2 last;
 void main(){
   ivec2 at=ivec2(gl_FragCoord.xy)*${cell};
   vec4 worst=vec4(0.);
   for(int y=0;y<${cell};y++)for(int x=0;x<${cell};x++)
     worst=max(worst,texelFetch(ranges,min(at+ivec2(x,y),last),0));
   // Round away from the camera. Allow headroom for half-float resolves.
   float pond=step(2.,worst.a);
   worst*=safety;
   float p=worst.r<1.?2.+log2(worst.r)/7.:
           worst.g<1.?4.+log2(worst.g)/7.:
           worst.b<1.?6.+log2(worst.b)/7.:
           worst.a<1.?8.+log2(worst.a)/7.:10.;
   gl_FragColor=vec4(min(255.,ceil(p*30.)+1.)/255.,pond,0.,1.);
 }`;

// Reuse exact vertices and transforms. Retain only relatively large solid
// triangles as proof of occlusion. Excluding small ones can only make this
// test less conclusive. All triangles remain in the final draw.
function blockers(g){
 const a=g.attributes.position.array,idx=g.index.array,selected=[];
 for(let i=0;i<idx.length;i+=3){
   const o=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
   const ux=a[b]-a[o],uy=a[b+1]-a[o+1],uz=a[b+2]-a[o+2];
   const vx=a[c]-a[o],vy=a[c+1]-a[o+1],vz=a[c+2]-a[o+2];
   const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
   if(x*x+y*y+z*z>.0009)selected.push(idx[i],idx[i+1],idx[i+2]);
 }
 if(!selected.length)return;
 const proxy=new T.BufferGeometry();
 proxy.setAttribute('position',g.attributes.position);
 proxy.setIndex(new T.BufferAttribute(new idx.constructor(selected),1));
 proxy.boundingSphere=g.boundingSphere;
 proxy.boundingBox=g.boundingBox;
 return proxy;
}
function build(root,material,wet){
 const groups=[],staticGroups=[],solids=new T.Scene(),geos=new Map(),water=new T.Box3();
 root.updateMatrixWorld(true);
 const mat=new T.Matrix4();
 let total=0;
 root.traverse(o=>{
   if(!o.isMesh||!o.geometry.index)return;
   const g=o.geometry,base=g.boundingBox;
   if(!base)return;
   if(o.material.name==='Water375845'){
     water.union(base.clone().applyMatrix4(o.matrixWorld));
     const m=new T.Mesh(g,wet);
     m.matrixAutoUpdate=false;m.matrix.copy(o.matrixWorld);
     m.renderOrder=1;m.frustumCulled=false;solids.add(m);return;
   }
   // Rigid batches have fixed world bounds. Use the entire union for an
   // instanced batch, including transparent details. Water uses a separate pass.
   if(!o.userData.plant&&!o.isSkinnedMesh&&!o.children.length){
     const box=o.isInstancedMesh?o.boundingBox:base;
     if(box&&!box.isEmpty())staticGroups.push({o,b:box.clone().applyMatrix4(o.matrixWorld).expandByScalar(.04)});
   }
   if(o.material.transparent)return;
   const plant=o.userData.plant;
   if(!plant && !/路缘与山径落叶/.test(o.userData.name||o.name)){
     if(!geos.has(g))geos.set(g,blockers(g));
     const geo=geos.get(g);
     if(geo){
       const m=o.isInstancedMesh?new T.InstancedMesh(geo,material,o.count):new T.Mesh(geo,material);
       if(o.isInstancedMesh){
         m.instanceMatrix=o.instanceMatrix;
         m.boundingSphere=o.boundingSphere;
         m.boundingBox=o.boundingBox;
       }
       m.matrixAutoUpdate=false;m.matrix.copy(o.matrixWorld);
       solids.add(m);total+=geo.index.count/3*(o.count||1);
     }
   }
   // Each member bound is independent even when several instances share
   // a draw. Keep the original ordering when submitting a visible subset.
   if(!plant)return;
   const bounds=[];
   for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
     if(o.isInstancedMesh){o.getMatrixAt(i,mat);mat.premultiply(o.matrixWorld);}
     else mat.copy(o.matrixWorld);
     bounds.push(base.clone().applyMatrix4(mat).expandByScalar(.005));
   }
   groups.push({o,bounds,original:bounds.length>1?o.instanceMatrix.array.slice():null,changed:false});
 });
 solids.updateMatrixWorld(true);
 solids.matrixWorldAutoUpdate=false;
 return {groups,solids,geos,water,total,staticGroups};
}
export function makeVisibility(root,renderer){
 const samples=Math.min(4,renderer.capabilities.maxSamples);
 if(!renderer.extensions.has('EXT_color_buffer_float')||samples!==4)return;
 const material=new T.ShaderMaterial({vertexShader:vtx,fragmentShader:frag,side:T.DoubleSide,blending:T.NoBlending});
 material.uniforms={pond:{value:false},logScale:{value:1}};
 const wet=material.clone();wet.uniforms.pond.value=true;
 const {groups,solids,geos,water,total,staticGroups}=build(root,material,wet);
 const leaves=renderer.extensions.has('WEBGL_multi_draw')?leafRanges():null;
 if(leaves)for(const group of groups)group.leaf=leaves.setup(group.o);
 const sizes=new T.Vector2(),raw=new T.WebGLRenderTarget(1,1,{
   samples,type:T.HalfFloatType,depthBuffer:true,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),
   minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 // A reflection uses a single sample. Never use the main view depth
 // to eliminate reflected geometry, which may be behind the viewer.
 const reflected=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:true,
   minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const mini=new T.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const qScene=new T.Scene(),qCam=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const uniforms={safety:{value:4.04},ranges:{value:raw.texture},last:{value:new T.Vector2()}};
 const qMat=new T.ShaderMaterial({uniforms,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:reduceFrag,depthTest:false,depthWrite:false,blending:T.NoBlending});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),qMat);quad.frustumCulled=false;qScene.add(quad);
 const vp=new T.Matrix4(),frustum=new T.Frustum(),color=new T.Color(),table=new Float32Array(256);
 for(let i=0;i<256;i++)table[i]=i>=240||!i?Infinity:2**(i/30);
 let width=0,height=0,w=0,h=0,data,depth,canQuery=false,pondVisible=false;
 let mirrorDepth;
 function mask(cam,mirror=false){
   renderer.getDrawingBufferSize(sizes);
   if(sizes.x!==width||sizes.y!==height){
     width=sizes.x;height=sizes.y;w=Math.ceil(width/cell);h=Math.ceil(height/cell);
     raw.setSize(width,height);mini.setSize(w,h);
     uniforms.last.value.set(width-1,height-1);
     data=new Uint8Array(w*h*4);depth=new Float32Array(w*h);
     mirrorDepth=new Float32Array(w*h);
   }
   const rt=renderer.getRenderTarget(),sh=renderer.shadowMap.needsUpdate,alpha=renderer.getClearAlpha();
   renderer.getClearColor(color);
   renderer.shadowMap.needsUpdate=false;
   try{
    material.uniforms.logScale.value=wet.uniforms.logScale.value=1/Math.log2(cam.far+1);
    renderer.setClearColor(0xffffff,1);
    const target=mirror?reflected:raw;
    if(mirror)target.setSize(width,height);
    uniforms.ranges.value=target.texture;
    uniforms.safety.value=mirror?1.01:4.04;
    wet.visible=!mirror;
    renderer.setRenderTarget(target);renderer.render(solids,cam);
    renderer.setRenderTarget(mini);renderer.render(qScene,qCam);
    data.fill(255);
    renderer.readRenderTargetPixels(mini,0,0,w,h,data);
    let waterFlag=0;
    for(let i=0;i<w*h;i++){depth[i]=table[data[i*4]];waterFlag|=data[i*4+1];}
    pondVisible=!!waterFlag;
   }finally{
    wet.visible=true;renderer.setRenderTarget(rt);renderer.setClearColor(color,alpha);renderer.shadowMap.needsUpdate=sh;
   }
 }

 const maxDepth=Array.from({length:11},()=>new T.Box3());
 function hidden(box,n=0){
   if(!frustum.intersectsBox(box))return true;
   if(!canQuery)return false;
   const {min,max}=box,a=vp.elements;
   let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity,near=Infinity;
   for(let i=0;i<8;i++){
     const x=i&1?min.x:max.x,y=i&2?min.y:max.y,z=i&4?min.z:max.z;
     const d=x*a[3]+y*a[7]+z*a[11]+a[15];
     if(d<=.06){near=0;break;}
     const u=(x*a[0]+y*a[4]+z*a[8]+a[12])/d,v=(x*a[1]+y*a[5]+z*a[9]+a[13])/d;
     if(u<l)l=u;if(u>r)r=u;if(v<b)b=v;if(v>t)t=v;
     if(d<near)near=d;
   }
   if(near>1.0){
     // The guard band is in physical pixels. Intersect EVERY cell covered
     // by the projected bound, including neighbouring edge samples.
     const x0=Math.max(0,Math.floor(((l+1)*width*.5-1)/cell)),x1=Math.min(w-1,Math.floor(((r+1)*width*.5+1)/cell));
     const y0=Math.max(0,Math.floor(((b+1)*height*.5-1)/cell)),y1=Math.min(h-1,Math.floor(((t+1)*height*.5+1)/cell));
     const limit=near-.12;
     let blocked=true;
     outer:for(let y=y0;y<=y1;y++){
       for(let i=y*w+x0,end=y*w+x1;i<=end;i++)if(depth[i]>=limit){blocked=false;break outer;}
     }
     if(blocked)return true;
   }
   // Split only the mathematical bound. All parts must be hidden to skip
   // the object. No index buffers, vertices or shadow casters are removed.
   if(!n)return false;
   const dx=max.x-min.x,dy=max.y-min.y,dz=max.z-min.z;
   const dim=dx>=dy&&dx>=dz?'x':dy>=dz?'y':'z';
   const sub=maxDepth[n].copy(box),mid=(min[dim]+max[dim])*.5;
   sub.max[dim]=mid;
   if(!hidden(sub,n-1))return false;
   sub.max[dim]=max[dim];sub.min[dim]=mid;
   return hidden(sub,n-1);
 }
 const kept=[],tmp=[];
 function orient(cam){
   cam.updateMatrixWorld();
   vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   frustum.setFromProjectionMatrix(vp);
 }
 function prepare(cam){
   orient(cam);
   canQuery=cam.isPerspectiveCamera&&cam.position.y<60;
   if(canQuery)mask(cam);
   return !canQuery||water.isEmpty()||pondVisible;
 }
 const hiddenStatic=[];
 function cull(){
   let skipped=0,removed=0;
   for(const {o,b} of staticGroups)if(o.visible&&!frustum.intersectsBox(b)){
     hiddenStatic.push(o);o.visible=false;
     skipped++;removed+=o.geometry.index.count/3*(o.isInstancedMesh?o.count:1);
   }
   for(const group of groups){
     const {o,bounds,original}=group;
     if(!o.visible)continue;
     tmp.length=0;
     for(let j=0;j<bounds.length;j++)if(!hidden(bounds[j],6))tmp.push(j);
     if(canQuery&&group.leaf&&tmp.length){
       const extra=leaves.select(group,tmp,vp,depth,w,h,width,height,cell);
       if(extra){
         removed+=extra+(bounds.length-tmp.length)*o.geometry.index.count/3;
         skipped+=bounds.length-tmp.length;
         kept.push(group);
         continue;
       }
     }
     if(tmp.length===bounds.length)continue;
     removed+=(bounds.length-tmp.length)*(o.geometry.index.count/3);
     skipped+=bounds.length-tmp.length;
     kept.push(group);
     if(!tmp.length){o.visible=false;continue;}
     const attr=o.instanceMatrix;
     o.count=tmp.length;
     for(let i=0;i<tmp.length;i++)if(tmp[i]!==i)attr.array.set(original.subarray(tmp[i]*16,tmp[i]*16+16),i*16);
     attr.needsUpdate=true;group.changed=true;
   }
   return {skipped,removed};
 }
 function restore(){
   for(const o of hiddenStatic)o.visible=true;
   hiddenStatic.length=0;
   for(const group of kept){
     const {o,original,bounds}=group;
     if(group.leaf?.draw)group.leaf.draw.visible=false;
     o.visible=true;
     if(group.changed){
       o.count=bounds.length;
       o.instanceMatrix.array.set(original);o.instanceMatrix.needsUpdate=true;
       group.changed=false;
     }
   }
   kept.length=0;
 }
 function renderMirror(mirror,cam,draw){
   if(!canQuery)return draw();
   const saved=depth;
   try{
     depth=mirrorDepth;
     orient(mirror);mask(mirror,true);
     cull();draw();
   }finally{
     restore();depth=saved;orient(cam);
   }
 }
 return {prepare,cull,restore,renderMirror,total,dispose(){
    leaves?.dispose();reflected.dispose();
    // Proxy geometry owns its index only. Never release a source transform.
    for(const m of solids.children)if(m.isInstancedMesh)m.dispose();
    raw.dispose();mini.dispose();qMat.dispose();quad.geometry.dispose();material.dispose();wet.dispose();
    for(const geo of geos.values())if(geo){geo.deleteAttribute('position');geo.dispose();}
 }};
}
