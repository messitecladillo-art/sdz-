import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// The exporter splits each building and plant into one primitive per paint colour.
// Retain the physical surface response, baking only the paint into linear vertex colours.
function paintSignature(mesh) {
  const m=mesh.material,g=mesh.geometry;
  if (!m || m.type!=='MeshStandardMaterial' || m.transparent || m.opacity!==1 ||
      m.alphaTest || m.vertexColors || Object.values(m).some(v=>v?.isTexture) ||
      Object.keys(g.morphAttributes).length || g.getAttribute('color')) return null;
  return [m.roughness,m.metalness,m.side,m.flatShading,m.emissive.getHexString(),
          m.emissiveIntensity,m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits,
          !!g.index,Object.keys(g.attributes).sort().join(',')].join('/');
}

function combine(parts, parent) {
  const sets=new Map(),result=[];
  for (const mesh of parts) {
    const signature=paintSignature(mesh);
    if (!signature) { result.push({geometry:mesh.geometry,material:mesh.material,matrix:mesh===parent?new THREE.Matrix4():mesh.matrix});continue; }
    if (!sets.has(signature)) sets.set(signature,[]);
    sets.get(signature).push(mesh);
  }
  for (const set of sets.values()) {
    if (set.length===1) {
      const mesh=set[0];result.push({geometry:mesh.geometry,material:mesh.material,matrix:mesh===parent?new THREE.Matrix4():mesh.matrix});continue;
    }
    const geometries=set.map(mesh=>{
      const geometry=mesh.geometry.clone();
      if(mesh!==parent) geometry.applyMatrix4(mesh.matrix);
      const rgb=mesh.material.color,colors=new Float32Array(geometry.getAttribute('position').count*3);
      for(let k=0;k<colors.length;k+=3){colors[k]=rgb.r;colors[k+1]=rgb.g;colors[k+2]=rgb.b;}
      geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
      return geometry;
    });
    const merged=mergeGeometries(geometries);
    for(const g of geometries)g.dispose();
    if(!merged){
      for(const mesh of set)result.push({geometry:mesh.geometry,material:mesh.material,matrix:mesh===parent?new THREE.Matrix4():mesh.matrix});
      continue;
    }
    const material=set[0].material.clone();material.color.setRGB(1,1,1);material.vertexColors=true;
    merged.computeBoundingSphere();merged.computeBoundingBox();
    result.push({geometry:merged,material,matrix:new THREE.Matrix4()});
  }
  return result;
}

export function batchCampus(gltf) {
  const root=gltf.scene,parser=gltf.parser,owners=new Map();
  const stats={sourceMeshes:0,instancedMeshes:0,templatePlacements:0};
  root.updateWorldMatrix(true,true);
  root.traverse(obj=>{
    if(obj.isMesh)stats.sourceMeshes++;
    const id=parser.associations.get(obj)?.nodes;
    const meshId=parser.json.nodes[id]?.mesh;
    if(meshId===undefined || gltf.animations.length)return;
    const parts=obj.isMesh&&!obj.children.length?[obj]:obj.children;
    if(!parts.length||!parts.every(x=>x.isMesh&&!x.isSkinnedMesh&&!x.isInstancedMesh&&
        !x.children.length&&!x.morphTargetInfluences&&!Array.isArray(x.material)))return;
    if(!owners.has(meshId))owners.set(meshId,[]);
    owners.get(meshId).push({obj,parts:Array.from(parts)});
  });
  const inverseRoot=root.matrixWorld.clone().invert(),matrix=new THREE.Matrix4();
  for(const [key,nodes] of owners) {
    const source=nodes[0];
    const repeat=nodes.length>1;
    if(!repeat&&source.parts.length<2)continue;
    if(repeat&&nodes.some(({obj})=>obj.matrixWorld.determinant()<0))continue;
    const bundles=combine(source.parts,source.obj);
    if(!repeat){
      if(bundles.length===source.parts.length)continue;
      for(const m of source.parts)source.obj.remove(m);
      for(const b of bundles){
        const mesh=new THREE.Mesh(b.geometry,b.material);
        mesh.applyMatrix4(b.matrix);source.obj.add(mesh);
      }
      continue;
    }
    // Local cells keep the distant canopy out of street-level views.
    const cells=new Map();
    for(const {obj} of nodes){
      const transform=inverseRoot.clone().multiply(obj.matrixWorld),e=transform.elements;
      const size=obj.userData.plant?9:28;
      const cell=Math.floor(e[12]/size)+','+Math.floor(e[14]/size);
      if(!cells.has(cell))cells.set(cell,[]);
      cells.get(cell).push(transform);obj.removeFromParent();
    }
    stats.templatePlacements+=nodes.length;
    for(const transforms of cells.values())for(const b of bundles){
      const instanced=new THREE.InstancedMesh(b.geometry,b.material,transforms.length);
      instanced.name=parser.json.meshes[key].name;instanced.userData=source.obj.userData;
      transforms.forEach((transform,i)=>instanced.setMatrixAt(i,matrix.multiplyMatrices(transform,b.matrix)));
      instanced.instanceMatrix.needsUpdate=true;instanced.computeBoundingSphere();instanced.computeBoundingBox();
      root.add(instanced);stats.instancedMeshes++;
    }
  }
  // One layout for every campus draw avoids separate shader programs
  // for repeated and individual objects. A single instance retains the
  // original object transform and the mesh's own local coordinates.
  const singles=[];
  root.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&m.geometry.attributes._matid&&m.material.name!=='Water375845'&&m.matrix.determinant()>0)singles.push(m)});
  for(const m of singles){
    const single=new THREE.InstancedMesh(m.geometry,m.material,1);
    single.setMatrixAt(0,new THREE.Matrix4());
    single.matrix.copy(m.matrix);single.matrixAutoUpdate=false;
    single.userData=m.userData;single.name=m.name;single.computeBoundingSphere();single.computeBoundingBox();
    m.parent.add(single);m.removeFromParent();
  }
  stats.singleLayouts=singles.length;
  return stats;
}
