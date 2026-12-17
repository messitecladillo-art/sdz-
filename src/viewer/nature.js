import * as THREE from 'three';
const $=id=>document.getElementById(id);
function take(id){
 const t=$(id),value=t.textContent.trim();t.remove();return value;
}
function unpack(){
 const raw=atob(take('forestdata')),data=new Uint8Array(raw.length);
 for(let i=0;i<data.length;i++)data[i]=raw.charCodeAt(i);
 const d=new DataView(data.buffer);let p=4;
 const trees=new Map();
 while(p<data.length){
   const label=raw.slice(p,p+8).replace(/\0/g,'');p+=8;
   const count=d.getUint32(p,true),triangles=d.getUint32(p+4,true);p+=8;
   const v=p;p+=count*6;
   const position=new Float32Array(triangles*9),colors=new Uint8Array(triangles*9);
   for(let j=0;j<triangles;j++){
     for(let l=0;l<3;l++){
       const q=v+d.getUint16(p+l*2,true)*6;
       for(let k=0;k<3;k++){position[9*j+3*l+k]=d.getInt16(q+k*2,true)/2048;colors[9*j+3*l+k]=data[p+6+k];}
     }
     p+=9;
   }
   const g=new THREE.BufferGeometry();
   g.setAttribute('position',new THREE.BufferAttribute(position,3));g.setAttribute('color',new THREE.BufferAttribute(colors,3,true));
   g.computeVertexNormals();g.computeBoundingSphere();trees.set('~'+label,g);
 }
 return trees;
}
export function loadNature(invalidate){
 const trees=unpack(),contact=new THREE.TextureLoader().load('data:image/jpeg;base64,'+take('aodata'),invalidate);
 contact.anisotropy=4;
 return {trees,contact};
}
function shadowGround(material,texture){
 const original=material.onBeforeCompile,cache=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
   original.call(this,shader,renderer);
   shader.uniforms.groundContactMap={value:texture};
   shader.vertexShader='varying vec3 vAtlasPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\nvAtlasPoint=(modelMatrix*vec4(transformed,1.0)).xyz;');
   shader.fragmentShader='uniform sampler2D groundContactMap; varying vec3 vAtlasPoint;\n'+shader.fragmentShader.replace('#include <aomap_fragment>',
    `#include <aomap_fragment>
     float contactFactor=texture2D(groundContactMap,vec2(.5+vAtlasPoint.x/360.,.5-(vAtlasPoint.z-5.)/432.)).r;
     float shadowWeight=1.-smoothstep(.24,2.18,abs(vAtlasPoint.y));
     float ambient=1.-shadowWeight*(1.-contactFactor);
     reflectedLight.indirectDiffuse *= .39+.61*ambient;
     reflectedLight.directDiffuse *= .78+.22*ambient;`);
 };
 material.customProgramCacheKey=()=>cache+'-footprint-1';
}
function plantMaterial(m,clock){
 const oldKey=m.customProgramCacheKey();
 m.onBeforeCompile=shader=>{
   shader.uniforms.uBreeze=clock;
   shader.vertexShader='uniform float uBreeze; varying float vTip;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    `#include <begin_vertex>
    vec2 origin=instanceMatrix[3].xz;float t=uBreeze;
    vTip=smoothstep(2.35,8.5,position.y);
    float wave=sin(dot(origin,vec2(.171,.231))+t*1.27+position.y*.3)*.064+sin(t*1.99+position.x*1.6+origin.y*.42)*.024;
    transformed.xz+=vTip*vec2(wave,.33*wave+.02*sin(t*1.2+position.z));`);
   shader.fragmentShader='varying float vTip;\n'+shader.fragmentShader.replace('#include <color_fragment>',
    `#include <color_fragment>
    diffuseColor.rgb*=mix(vec3(.79,.81,.79),vec3(1.12,1.18,.88),vTip);`).replace('#include <opaque_fragment>',
    `outgoingLight+=diffuseColor.rgb*vec3(.085,.104,.056)*vTip;
    #include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=>oldKey+'-breeze-v2';
}
export function attachNature(model,assets,clock){
 const contactApplied=new Set(),foliage=new Set(),entries=[],near=new Map(),originals=new Map();
 const pos=new THREE.Vector3(),lastPos=new THREE.Vector3(1e5,1e5,1e5);
 let limit=22;
 model.traverse(o=>{
   if(!o.isMesh||!o.material?.isMeshStandardMaterial)return;
   const mat=o.material;
   if(o.isInstancedMesh&&assets.trees.has(o.name)){
     if(!foliage.has(mat)){plantMaterial(mat,clock);foliage.add(mat);}
     const matrices=[];originals.set(o,matrices);
     for(let k=0;k<o.count;k++){
       const matrix=new THREE.Matrix4();o.getMatrixAt(k,matrix);
       const info={name:o.name,tree:o,matrix,origin:new THREE.Vector3().setFromMatrixPosition(matrix),near:false,d:0};
       matrices.push(info);entries.push(info);
     }
   } else if(!o.isInstancedMesh&&!contactApplied.has(mat)&&mat.roughness>.35&&!mat.emissive.getHex()){
     shadowGround(mat,assets.contact);contactApplied.add(mat);
   }
 });
 for(const [name,g] of assets.trees){
   const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.69,side:THREE.DoubleSide});
   plantMaterial(mat,clock);
   const trees=new THREE.InstancedMesh(g,mat,limit);trees.name='detail'+name;trees.count=0;trees.visible=false;
   trees.receiveShadow=true;trees.castShadow=true;model.add(trees);near.set(name,trees);
 }
 function update(cam,enabled,boost=true){
   pos.copy(cam.position);
   const capacity=enabled&&pos.y<27?(boost?22:7):0;
   if(limit===capacity&&pos.distanceToSquared(lastPos)<12.25)return;
   lastPos.copy(pos);limit=capacity;
   const shortlist=[];
   for(const item of entries){
     item.d=(item.origin.x-pos.x)**2+(item.origin.z-pos.z)**2;
     if(item.near)item.d*=.85;
     if(item.d<32*32&&capacity)shortlist.push(item);
     item.near=false;
   }
   shortlist.sort((a,b)=>a.d-b.d);
   for(const group of near.values())group.count=0;
   for(const item of shortlist.slice(0,capacity)){
     item.near=true;const group=near.get(item.name);
     group.setMatrixAt(group.count++,item.matrix);
   }
   for(const group of near.values()){
     group.visible=group.count>0;
     if(group.visible){group.computeBoundingSphere();group.instanceMatrix.needsUpdate=true;}
   }
   for(const [old,items] of originals){
     old.count=0;for(const item of items)if(!item.near)old.setMatrixAt(old.count++,item.matrix);
     old.instanceMatrix.needsUpdate=true;old.visible=old.count>0;
   }
 }
 return {update,dispose(){
   for(const mesh of near.values()){mesh.removeFromParent();mesh.material.dispose();mesh.dispose();}
 }};
}
