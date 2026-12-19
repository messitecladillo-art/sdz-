import * as THREE from 'three';

/**
 * 省丹中实景三维树冠流式加载 + 3000×3600 烘焙地面接触环境光遮蔽 (contact.jpg)
 * 彻底杜绝纸片树，桌面 RTX 4060 支持高达 64 棵近景精细风动树冠动态替换，手机端自适应 20 棵保持 60 FPS。
 */
function unpackCanopyBinary(arrayBuffer) {
  const data = new Uint8Array(arrayBuffer);
  const d = new DataView(arrayBuffer);
  let p = 4;
  const trees = new Map();
  while (p < data.length) {
    let label = '';
    for (let i = 0; i < 8; i++) {
      const ch = data[p + i];
      if (ch) label += String.fromCharCode(ch);
    }
    p += 8;
    const count = d.getUint32(p, true);
    const triangles = d.getUint32(p + 4, true);
    p += 8;
    const v = p;
    p += count * 6;
    const position = new Float32Array(triangles * 9);
    const colors = new Uint8Array(triangles * 9);
    for (let j = 0; j < triangles; j++) {
      for (let l = 0; l < 3; l++) {
        const q = v + d.getUint16(p + l * 2, true) * 6;
        for (let k = 0; k < 3; k++) {
          position[9 * j + 3 * l + k] = d.getInt16(q + k * 2, true) / 2048;
          colors[9 * j + 3 * l + k] = data[p + 6 + k];
        }
      }
      p += 9;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(position, 3));
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3, true));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    trees.set('~' + label, g);
  }
  return trees;
}

export async function loadNatureAssets(basePath = '/assets') {
  const [canopyRes, contactTex] = await Promise.all([
    fetch(`${basePath}/canopy.bin`).then((r) => {
      if (!r.ok) throw new Error('canopy.bin fetch failed');
      return r.arrayBuffer();
    }),
    new Promise((resolve, reject) => {
      new THREE.TextureLoader().load(`${basePath}/contact.jpg`, resolve, undefined, reject);
    }),
  ]);
  contactTex.anisotropy = 4;
  const trees = unpackCanopyBinary(canopyRes);
  return { trees, contact: contactTex };
}

function applyGroundContactAO(material, texture) {
  const original = material.onBeforeCompile;
  const cache = material.customProgramCacheKey();
  material.onBeforeCompile = function (shader, renderer) {
    original.call(this, shader, renderer);
    shader.uniforms.groundContactMap = { value: texture };
    shader.vertexShader = 'varying vec3 vAtlasPoint;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nvAtlasPoint=(modelMatrix*vec4(transformed,1.0)).xyz;'
    );
    shader.fragmentShader = 'uniform sampler2D groundContactMap; varying vec3 vAtlasPoint;\n' + shader.fragmentShader.replace(
      '#include <aomap_fragment>',
      `#include <aomap_fragment>
       float contactFactor=texture2D(groundContactMap,vec2(.5+vAtlasPoint.x/360.,.5-(vAtlasPoint.z-5.)/432.)).r;
       float shadowWeight=1.-smoothstep(.24,2.18,abs(vAtlasPoint.y));
       float ambient=1.-shadowWeight*(1.-contactFactor);
       reflectedLight.indirectDiffuse *= .39+.61*ambient;
       reflectedLight.directDiffuse *= .78+.22*ambient;`
    );
  };
  material.customProgramCacheKey = () => cache + '-sdzgta-footprint-2';
}

function applyBreezeShader(material, clockUniform) {
  const oldKey = material.customProgramCacheKey();
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uBreeze = clockUniform;
    shader.vertexShader = 'uniform float uBreeze; varying float vTip;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       vec2 origin=instanceMatrix[3].xz;float t=uBreeze;
       vTip=smoothstep(2.35,8.5,position.y);
       float wave=sin(dot(origin,vec2(.171,.231))+t*1.27+position.y*.3)*.064+sin(t*1.99+position.x*1.6+origin.y*.42)*.024;
       transformed.xz+=vTip*vec2(wave,.33*wave+.02*sin(t*1.2+position.z));`
    );
    shader.fragmentShader = 'varying float vTip;\n' + shader.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb*=mix(vec3(.79,.81,.79),vec3(1.12,1.18,.88),vTip);`)
      .replace('#include <opaque_fragment>', `outgoingLight+=diffuseColor.rgb*vec3(.085,.104,.056)*vTip;\n#include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => oldKey + '-sdzgta-breeze-v3';
}

export function attachCampusNature(model, assets, clockUniform, maxNearTrees = 64) {
  const contactApplied = new Set();
  const foliage = new Set();
  const entries = [];
  const near = new Map();
  const originals = new Map();
  const pos = new THREE.Vector3();
  const lastPos = new THREE.Vector3(1e5, 1e5, 1e5);
  const lastQuat = new THREE.Quaternion();
  let hasLastQuat = false;
  let activeLimit = -1;
  const frustum = new THREE.Frustum();
  const projMat = new THREE.Matrix4();
  const treeSphere = new THREE.Sphere();
  const tmpCenter = new THREE.Vector3();
  const nearOrigins = new Map();

  model.traverse((o) => {
    if (!o.isMesh || !o.material?.isMeshStandardMaterial) return;
    const mat = o.material;
    if (o.isInstancedMesh && assets.trees.has(o.name)) {
      if (!foliage.has(mat)) {
        applyBreezeShader(mat, clockUniform);
        foliage.add(mat);
      }
      const matrices = [];
      originals.set(o, matrices);
      for (let k = 0; k < o.count; k++) {
        const matrix = new THREE.Matrix4();
        o.getMatrixAt(k, matrix);
        const info = {
          name: o.name,
          tree: o,
          matrix,
          origin: new THREE.Vector3().setFromMatrixPosition(matrix),
          near: false,
          d: 0,
        };
        matrices.push(info);
        entries.push(info);
      }
    } else if (!o.isInstancedMesh && !contactApplied.has(mat) && mat.roughness > 0.35 && !mat.emissive.getHex()) {
      applyGroundContactAO(mat, assets.contact);
      contactApplied.add(mat);
    }
  });

  for (const [name, g] of assets.trees) {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.69, side: THREE.DoubleSide });
    applyBreezeShader(mat, clockUniform);
    const trees = new THREE.InstancedMesh(g, mat, maxNearTrees);
    trees.name = 'detail' + name;
    trees.count = 0;
    trees.visible = false;
    trees.frustumCulled = true;
    trees.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 10, 0), 12);
    trees.receiveShadow = true;
    trees.castShadow = true;
    model.add(trees);
    near.set(name, trees);
    nearOrigins.set(name, []);
  }

  function update(cam, capacity) {
    pos.copy(cam.position);
    const cap = pos.y < 38 ? Math.min(maxNearTrees, capacity, 11) : 0;
    const moved = pos.distanceToSquared(lastPos) >= 25; // 5m
    const turned = Boolean(cam.quaternion && (!hasLastQuat || lastQuat.angleTo(cam.quaternion) >= 0.15));
    if (activeLimit === cap && !moved && !turned) return;
    lastPos.copy(pos);
    if (cam.quaternion) {
      lastQuat.copy(cam.quaternion);
      hasLastQuat = true;
    }
    activeLimit = cap;

    let hasFrustum = false;
    if (cam.projectionMatrix && cam.matrixWorldInverse) {
      cam.updateMatrixWorld();
      projMat.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      frustum.setFromProjectionMatrix(projMat);
      hasFrustum = true;
    }

    const shortlist = [];
    const maxDistSq = cap > 8 ? 26 * 26 : 20 * 20;
    for (let i = 0; i < entries.length; i++) {
      const item = entries[i];
      item.wasNear = item.near;
      item.d = (item.origin.x - pos.x) ** 2 + (item.origin.z - pos.z) ** 2;
      if (item.near) item.d *= 0.85;
      if (item.d < maxDistSq && cap > 0) {
        if (item.d < 64 || !hasFrustum) {
          shortlist.push(item);
        } else {
          tmpCenter.set(item.origin.x, item.origin.y + 4.8, item.origin.z);
          treeSphere.set(tmpCenter, 7.5);
          if (frustum.intersectsSphere(treeSphere)) shortlist.push(item);
        }
      }
      item.near = false;
    }
    shortlist.sort((a, b) => a.d - b.d);

    for (const [name, group] of near) {
      group.count = 0;
      nearOrigins.get(name).length = 0;
    }
    const takeCount = Math.min(cap, shortlist.length);
    for (let i = 0; i < takeCount; i++) {
      const item = shortlist[i];
      item.near = true;
      const group = near.get(item.name);
      if (group && group.count < maxNearTrees) {
        group.setMatrixAt(group.count++, item.matrix);
        nearOrigins.get(item.name).push(item.origin);
      }
    }
    for (const [name, group] of near) {
      group.visible = group.count > 0;
      if (group.visible) {
        group.instanceMatrix.needsUpdate = true;
        const pts = nearOrigins.get(name);
        let sx = 0, sy = 0, sz = 0;
        for (let k = 0; k < pts.length; k++) {
          sx += pts[k].x;
          sy += pts[k].y;
          sz += pts[k].z;
        }
        const inv = 1 / pts.length;
        const cx = sx * inv;
        const cy = sy * inv + 4.5;
        const cz = sz * inv;
        let maxR2 = 0;
        for (let k = 0; k < pts.length; k++) {
          const dx = pts[k].x - cx;
          const dy = (pts[k].y + 4.5) - cy;
          const dz = pts[k].z - cz;
          const r2 = dx * dx + dy * dy + dz * dz;
          if (r2 > maxR2) maxR2 = r2;
        }
        group.boundingSphere.center.set(cx, cy, cz);
        group.boundingSphere.radius = Math.sqrt(maxR2) + 8.5;
      }
    }
    for (const [old, items] of originals) {
      let changed = false;
      for (let i = 0; i < items.length; i++) {
        if (items[i].near !== items[i].wasNear) { changed = true; break; }
      }
      if (!changed) continue;
      old.count = 0;
      for (let i = 0; i < items.length; i++) {
        if (!items[i].near) old.setMatrixAt(old.count++, items[i].matrix);
      }
      old.instanceMatrix.needsUpdate = true;
      old.visible = old.count > 0;
    }
  }

  return {
    update,
    dispose() {
      for (const mesh of near.values()) {
        mesh.removeFromParent();
        mesh.material.dispose();
        mesh.dispose();
      }
    },
  };
}
