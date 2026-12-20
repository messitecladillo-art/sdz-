import * as THREE from 'three';

// Every attribute is a view into the original GLB. A forest of repeated
// plant meshes needs a single copy of the Blender template, even on disk.
const mapping={POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv',COLOR_0:'color',_MATID:'_matid'};
const elements={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
const types={5126:Float32Array,5125:Uint32Array,5123:Uint16Array};
export function readFull(bytes,json){
 const view=new DataView(bytes),at=20+view.getUint32(12,true),bin=at+8;
 if(view.getUint32(at+4,true)!==0x004e4942||bin+view.getUint32(at,true)!==bytes.byteLength)throw Error('校园模型数据不完整');
 const scene=new THREE.Group(),associations=new Map();
 scene.userData=json.scenes[0].extras;
 const materials=json.materials.map(m=>{
   const p=m.pbrMetallicRoughness;
   return new THREE.MeshStandardMaterial({name:m.name,vertexColors:true,side:THREE.DoubleSide,
    transparent:m.alphaMode==='BLEND',depthWrite:m.alphaMode!=='BLEND',opacity:p.baseColorFactor[3],
    roughness:p.roughnessFactor,metalness:p.metallicFactor,emissive:new THREE.Color(...(m.emissiveFactor||[0,0,0]))});
 });
 function attr(k){
  const a=json.accessors[k],v=json.bufferViews[a.bufferView],Type=types[a.componentType],dim=elements[a.type];
  if(v.byteStride||a.count*dim*Type.BYTES_PER_ELEMENT!==v.byteLength)throw Error('模型属性长度不一致');
  return new THREE.BufferAttribute(new Type(bytes,bin+v.byteOffset,a.count*dim),dim);
 }
 const meshes=json.meshes.map(m=>m.primitives.map(p=>{
   const g=new THREE.BufferGeometry();
   for(const [k,i] of Object.entries(p.attributes))g.setAttribute(mapping[k],attr(i));
   g.setIndex(attr(p.indices));
   const pos=json.accessors[p.attributes.POSITION];
   g.boundingBox=new THREE.Box3(new THREE.Vector3(...pos.min),new THREE.Vector3(...pos.max));
   g.boundingSphere=g.boundingBox.getBoundingSphere(new THREE.Sphere());
   return {g,m:materials[p.material]};
 }));
 let tris=0;
 for(const i of json.scenes[0].nodes){
  const n=json.nodes[i],parts=meshes[n.mesh].map(({g,m})=>{tris+=g.index.count/3;return new THREE.Mesh(g,m);});
  const owner=parts.length===1?parts[0]:new THREE.Group().add(...parts);
  owner.matrixAutoUpdate=false;owner.matrix.fromArray(n.matrix);owner.name=n.name;owner.userData=n.extras;
  associations.set(owner,{nodes:i});scene.add(owner);
 }
 const meta=json.asset.extras;
 if(tris!==meta.sceneTris+meta.plantTris)throw Error('场景三角面校验失败');
 return {scene,parser:{json,associations},animations:[]};
}

export async function getModel(status){
 const scripts=Array.from(document.querySelectorAll('script.glbPart'));
 let stream,size;
 if(scripts.length){
   size=Number(scripts[0].dataset.size);
   if(!globalThis.DecompressionStream)throw Error('此浏览器无法解压模型，请使用新版 Edge 或 Chrome。');
   stream=new ReadableStream({pull(c){
     const e=scripts.shift();
     if(!e){c.close();return;}
     const encoded=e.textContent.trim();e.remove();e.textContent='';
     if(Uint8Array.fromBase64)c.enqueue(Uint8Array.fromBase64(encoded));
     else{
      const s=atob(encoded),chunk=new Uint8Array(s.length);
      for(let i=0;i<s.length;i++)chunk[i]=s.charCodeAt(i);
      c.enqueue(chunk);
     }
   }}).pipeThrough(new DecompressionStream('gzip'));
 }else{
   if(location.protocol==='file:'){status('请选择同目录的校园模型 campus.glb。',true);return;}
   const res=await fetch('./campus.glb?v=7-full',{credentials:'omit',cache:'no-store'});
   if(!res.ok)throw Error('模型读取失败');
   size=Number(res.headers.get('Content-Length'));stream=res.body;
   if(!size||res.headers.get('Content-Encoding'))return await res.arrayBuffer();
 }
 const result=new Uint8Array(size),reader=stream.getReader();let at=0,last=-1;
 while(true){
  const {done,value}=await reader.read();if(done)break;
  result.set(value,at);at+=value.length;
  const pct=Math.floor(100*at/size);
  if(pct!==last){last=pct;status('正在载入完整校园模型　'+pct+'%');}
 }
 if(at!==size)throw Error('校园模型未传输完整');
 return result.buffer;
}
