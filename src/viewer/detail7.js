import * as THREE from 'three';

// Bounds come from the rendered mesh, including all its real instance transforms.
// Keep silhouettes at a distance and reveal furniture and lettering on approach.
export function prepareCampus(root,lowPower){
 const items=[],seen=new Set(),size=new THREE.Vector3(),previous=new THREE.Vector3(1e6,1e6,1e6);
 let lastMode;
 root.updateMatrixWorld(true);
 root.traverse(o=>{
   if(!o.isMesh)return;
   const m=o.material,g=o.geometry;
   if(!seen.has(g)){
     seen.add(g);
     // Shadows use vertex normals for bias. Surface lighting still uses flat
     // triangle normals so hard architectural edges stay hard.
     if(!g.attributes.normal)g.computeVertexNormals();
     g.computeBoundingBox();
     g.computeBoundingSphere();
   }
   m.flatShading=true;
   if(m.transparent){m.depthWrite=false;m.forceSinglePass=true;o.castShadow=false;}
   if(m.name==='Water375845')return;
   const name=o.userData.name||o.parent?.userData?.name||o.name;
   const bbox=(o.isInstancedMesh?o.boundingBox:g.boundingBox).clone().applyMatrix4(o.matrixWorld);
   const d=bbox.getSize(size).length();
   const plant=m.name==='Canopy';
   const small=/课桌椅|排列课桌|三人长桌|桌凳|吊扇|长条桌|演出座椅|观众席单元|餐桌椅|排椅|座椅样本/.test(name);
   const foliage=/常青藤地被|石缝垂藤|青蓝网格植生浮岛/.test(name);
   const pier=/双如意外栏/.test(name);
   const keep=/实景题字|铭牌|楼名|校名|校门|国旗|钟面|校徽/.test(name);
   let radius=small?42:plant?225:pier?122:foliage?65:keep?110:
     d>=32?Infinity:d>=16?156:d>=8?87:d>=4?60:d>=1.6?40:27;
   if(lowPower)radius*=.74;
   if(radius===Infinity)return;
   items.push({o,bbox,radius,wide:!small&&!foliage&&(d>=5||keep||plant||pier)});
 });
 return function(cam,local){
   if(lastMode===local&&cam.position.distanceToSquared(previous)<2.25)return;
   lastMode=local;previous.copy(cam.position);
   for(const {o,bbox,radius,wide} of items){
     o.visible=(!local&&wide)||bbox.distanceToPoint(cam.position)<radius;
   }
 };
}
