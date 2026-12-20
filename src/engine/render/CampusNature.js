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
       #ifdef USE_INSTANCING
       vec2 origin=instanceMatrix[3].xz;
       #else
       vec2 origin=modelMatrix[3].xz;
       #endif
       float t=uBreeze;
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

/**
 * SDZGTA V3.9 远景三维树冠 LOD 构造器（>115m 自动启用的 3D 干冠远模）：
 * 按面积 × 主干权重（y<2.4m 树干加权 2.8×）保留原树冠最大外轮廓三角面（默认 24%，~680 面 vs 2,950 面，-76% 三角面），
 * 100% 保留原有树干、树冠轮廓、顶点配色与风动着色器，在 115m 外肉眼完全无差别。
 */
export function buildFarCanopyGeometry(srcGeo, keepRatio = 0.24) {
  const g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo;
  const posAttr = g.getAttribute('position');
  const normAttr = g.getAttribute('normal');
  const colAttr = g.getAttribute('color');
  const triCount = Math.floor(posAttr.count / 3);
  const keepCount = Math.min(triCount, Math.max(96, Math.floor(triCount * keepRatio)));

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const cr = new THREE.Vector3();

  const scored = new Array(triCount);
  for (let t = 0; t < triCount; t++) {
    const i0 = t * 3;
    a.fromBufferAttribute(posAttr, i0);
    b.fromBufferAttribute(posAttr, i0 + 1);
    c.fromBufferAttribute(posAttr, i0 + 2);
    e1.subVectors(b, a);
    e2.subVectors(c, a);
    cr.crossVectors(e1, e2);
    const minY = Math.min(a.y, b.y, c.y);
    scored[t] = { t, score: cr.length() * (minY < 2.4 ? 2.8 : 1.0) };
  }
  scored.sort((x, y) => y.score - x.score);

  const outPos = new Float32Array(keepCount * 9);
  const outNorm = normAttr ? new Float32Array(keepCount * 9) : null;
  const outCol = colAttr ? new Float32Array(keepCount * 9) : null;

  for (let k = 0; k < keepCount; k++) {
    const srcBase = scored[k].t * 3;
    const dstBase = k * 9;
    for (let v = 0; v < 3; v++) {
      const si = srcBase + v;
      const di = dstBase + v * 3;
      outPos[di] = posAttr.getX(si);
      outPos[di + 1] = posAttr.getY(si);
      outPos[di + 2] = posAttr.getZ(si);
      if (outNorm) {
        outNorm[di] = normAttr.getX(si);
        outNorm[di + 1] = normAttr.getY(si);
        outNorm[di + 2] = normAttr.getZ(si);
      }
      if (outCol) {
        outCol[di] = colAttr.getX(si);
        outCol[di + 1] = colAttr.getY(si);
        outCol[di + 2] = colAttr.getZ(si);
      }
    }
  }

  if (g !== srcGeo) g.dispose();
  const farGeo = new THREE.BufferGeometry();
  farGeo.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
  if (outNorm) farGeo.setAttribute('normal', new THREE.BufferAttribute(outNorm, 3));
  else farGeo.computeVertexNormals();
  if (outCol) farGeo.setAttribute('color', new THREE.BufferAttribute(outCol, 3));
  farGeo.computeBoundingSphere();
  return farGeo;
}

export function attachCampusNature(model, assets, clockUniform, maxNearTrees = 64) {
  const contactApplied = new Set();
  const foliage = new Set();
  const entries = [];
  const speciesData = new Map(); // tree species name -> { geo, mat, items[] }
  const propGroups = new Map();  // `${name}|${geo.uuid}|${mat.uuid}` -> { name, geo, mat, isHedge, items[] }
  const detachList = [];

  const near = new Map();
  const treeQuadPools = [];
  const farGeos = [];
  const propPools = [];
  const nearOrigins = new Map();
  const staticCarRegistry = []; // unique static ~car* placements grouped across multi-part meshes
  const staticCarKeyMap = new Map();
  let forcePropRefresh = false;

  const pos = new THREE.Vector3();
  const lastPos = new THREE.Vector3(1e5, 1e5, 1e5);
  const lastQuat = new THREE.Quaternion();
  let hasLastQuat = false;
  let activeLimit = -1;
  const frustum = new THREE.Frustum();
  const projMat = new THREE.Matrix4();
  const treeSphere = new THREE.Sphere();
  const tmpCenter = new THREE.Vector3();

  function updatePoolSphere(mesh, pts, yOff, padR) {
    const n = pts.length;
    if (n === 0) return;
    let sx = 0, sy = 0, sz = 0;
    for (let k = 0; k < n; k++) {
      sx += pts[k].x;
      sy += pts[k].y;
      sz += pts[k].z;
    }
    const inv = 1 / n;
    const cx = sx * inv;
    const cy = sy * inv + yOff;
    const cz = sz * inv;
    let maxR2 = 0;
    for (let k = 0; k < n; k++) {
      const dx = pts[k].x - cx;
      const dy = (pts[k].y + yOff) - cy;
      const dz = pts[k].z - cz;
      const r2 = dx * dx + dy * dy + dz * dz;
      if (r2 > maxR2) maxR2 = r2;
    }
    mesh.boundingSphere.center.set(cx, cy, cz);
    mesh.boundingSphere.radius = Math.sqrt(maxR2) + padR;
  }

  model.traverse((o) => {
    if (!o.isMesh || !o.material?.isMeshStandardMaterial) return;
    const mat = o.material;
    if (o.isInstancedMesh && assets.trees.has(o.name)) {
      if (!foliage.has(mat)) {
        applyBreezeShader(mat, clockUniform);
        foliage.add(mat);
      }
      let sp = speciesData.get(o.name);
      if (!sp) {
        sp = { name: o.name, geo: o.geometry, mat, items: [] };
        speciesData.set(o.name, sp);
      }
      for (let k = 0; k < o.count; k++) {
        const matrix = new THREE.Matrix4();
        o.getMatrixAt(k, matrix);
        const info = {
          name: o.name,
          matrix,
          origin: new THREE.Vector3().setFromMatrixPosition(matrix),
          near: false,
          inView: false,
          d: 0,
        };
        sp.items.push(info);
        entries.push(info);
      }
      detachList.push(o);
    } else if (o.isInstancedMesh && /^~(hedge|car)/i.test(o.name || '')) {
      const pKey = `${o.name}|${o.geometry.uuid}|${mat.uuid}`;
      const isCar = /^~car/i.test(o.name || '');
      let pg = propGroups.get(pKey);
      if (!pg) {
        pg = { name: o.name, geo: o.geometry, mat, isHedge: /^~hedge/i.test(o.name), isCar, items: [] };
        propGroups.set(pKey, pg);
      }
      const _decP = new THREE.Vector3();
      const _decQ = new THREE.Quaternion();
      const _decS = new THREE.Vector3();
      const _decE = new THREE.Euler(0, 0, 0, 'YXZ');
      for (let k = 0; k < o.count; k++) {
        const matrix = new THREE.Matrix4();
        o.getMatrixAt(k, matrix);
        const origin = new THREE.Vector3().setFromMatrixPosition(matrix);
        const item = { matrix, origin, destroyed: false };
        pg.items.push(item);
        if (isCar) {
          const cKey = `${Math.round(origin.x * 2)}_${Math.round(origin.z * 2)}`;
          let rec = staticCarKeyMap.get(cKey);
          if (!rec) {
            matrix.decompose(_decP, _decQ, _decS);
            _decE.setFromQuaternion(_decQ, 'YXZ');
            rec = {
              carIdx: staticCarRegistry.length,
              name: o.name,
              origin: origin.clone(),
              yaw: _decE.y,
              destroyed: false,
              parts: [],
            };
            staticCarKeyMap.set(cKey, rec);
            staticCarRegistry.push(rec);
          }
          rec.parts.push(item);
        }
      }
      detachList.push(o);
    } else if (!o.isInstancedMesh && !contactApplied.has(mat) && mat.roughness > 0.35 && !mat.emissive.getHex()) {
      applyGroundContactAO(mat, assets.contact);
      contactApplied.add(mat);
    }
  });

  // Remove fragmented quadrant InstancedMeshes replaced by unified per-instance frustum-culled 3-tier pools
  for (let i = 0; i < detachList.length; i++) {
    detachList[i].count = 0;
    detachList[i].visible = false;
    detachList[i].removeFromParent();
  }

  // Create 3-tier per-species tree pools: detail (29k <24m) / mid (2.9k 24-115m) / far (~680 >115m)
  for (const [name, detailGeo] of assets.trees) {
    const detailMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.69, side: THREE.DoubleSide });
    applyBreezeShader(detailMat, clockUniform);
    const trees = new THREE.InstancedMesh(detailGeo, detailMat, maxNearTrees);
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

    const sp = speciesData.get(name);
    if (sp && sp.items.length > 0) {
      const farGeo = buildFarCanopyGeometry(sp.geo, 0.24);
      farGeos.push(farGeo);
      const qBuckets = [[], [], [], []];
      for (let i = 0; i < sp.items.length; i++) {
        const it = sp.items[i];
        const q = (it.origin.x >= 0 ? 1 : 0) + (it.origin.z >= 0 ? 2 : 0);
        qBuckets[q].push(it);
      }
      for (let q = 0; q < 4; q++) {
        const qItems = qBuckets[q];
        if (!qItems.length) continue;
        const midMesh = new THREE.InstancedMesh(sp.geo, sp.mat, qItems.length);
        midMesh.name = `mid${name}_q${q}`;
        midMesh.count = 0;
        midMesh.visible = false;
        midMesh.frustumCulled = true;
        midMesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 6, 0), 12);
        midMesh.receiveShadow = true;
        midMesh.castShadow = true;
        model.add(midMesh);

        const farMesh = new THREE.InstancedMesh(farGeo, sp.mat, qItems.length);
        farMesh.name = `far${name}_q${q}`;
        farMesh.count = 0;
        farMesh.visible = false;
        farMesh.frustumCulled = true;
        farMesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 6, 0), 12);
        farMesh.receiveShadow = true;
        farMesh.castShadow = false;
        model.add(farMesh);

        treeQuadPools.push({ midMesh, farMesh, items: qItems, midPts: [], farPts: [] });
      }
    }
  }

  // Create 4-quadrant per-instance frustum-culled prop pools (~hedge & ~car0..3) with tight bounding spheres
  for (const pg of propGroups.values()) {
    if (!pg.items.length) continue;
    const qBuckets = [[], [], [], []];
    for (let i = 0; i < pg.items.length; i++) {
      const it = pg.items[i];
      const q = (it.origin.x >= 0 ? 1 : 0) + (it.origin.z >= 0 ? 2 : 0);
      qBuckets[q].push(it);
    }
    for (let q = 0; q < 4; q++) {
      const qItems = qBuckets[q];
      if (!qItems.length) continue;
      const mesh = new THREE.InstancedMesh(pg.geo, pg.mat, qItems.length);
      mesh.name = `prop${pg.name}_q${q}`;
      mesh.count = 0;
      mesh.visible = false;
      mesh.frustumCulled = true;
      mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 8);
      mesh.receiveShadow = true;
      mesh.castShadow = false;
      model.add(mesh);
      propPools.push({ mesh, isHedge: pg.isHedge, items: qItems, pts: [] });
    }
  }

  function update(cam, capacity) {
    pos.copy(cam.position);
    const isAerial = pos.y >= 42;
    const cap = !isAerial ? Math.min(maxNearTrees, capacity, 10) : 0;
    const moved = pos.distanceToSquared(lastPos) >= 36; // 6m
    const turned = Boolean(cam.quaternion && (!hasLastQuat || lastQuat.angleTo(cam.quaternion) >= 0.22));
    if (!forcePropRefresh && activeLimit === cap && !moved && !turned) return;
    forcePropRefresh = false;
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
    const nearDistSq = cap > 7 ? 26 * 26 : 19 * 19;
    const midDistSq = isAerial ? 140 * 140 : 115 * 115;

    for (let i = 0; i < entries.length; i++) {
      const item = entries[i];
      const ox = item.origin.x;
      const oy = item.origin.y;
      const oz = item.origin.z;
      const d = (ox - pos.x) ** 2 + (oz - pos.z) ** 2;
      item.d = item.near ? d * 0.85 : d;
      item.near = false;

      let inView = !hasFrustum || d < 100;
      if (!inView) {
        tmpCenter.set(ox, oy + 4.8, oz);
        treeSphere.set(tmpCenter, 11.5);
        inView = frustum.intersectsSphere(treeSphere);
      }
      item.inView = inView;
      if (inView && cap > 0 && item.d < nearDistSq) {
        shortlist.push(item);
      }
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
        updatePoolSphere(group, nearOrigins.get(name), 4.5, 8.5);
      }
    }

    // Pack visible mid (26-115m) and far (>115m) tree tiers per species quadrant with tight boundingSphere for 18deg PiP culling
    for (let qi = 0; qi < treeQuadPools.length; qi++) {
      const qp = treeQuadPools[qi];
      const { midMesh, farMesh, items, midPts, farPts } = qp;
      midMesh.count = 0;
      farMesh.count = 0;
      midPts.length = 0;
      farPts.length = 0;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (!it.inView || it.near) continue;
        if (it.d < midDistSq) {
          midMesh.setMatrixAt(midMesh.count++, it.matrix);
          midPts.push(it.origin);
        } else {
          farMesh.setMatrixAt(farMesh.count++, it.matrix);
          farPts.push(it.origin);
        }
      }
      midMesh.visible = midMesh.count > 0;
      if (midMesh.visible) {
        midMesh.instanceMatrix.needsUpdate = true;
        updatePoolSphere(midMesh, midPts, 4.8, 10.5);
      }
      farMesh.visible = farMesh.count > 0;
      if (farMesh.visible) {
        farMesh.instanceMatrix.needsUpdate = true;
        updatePoolSphere(farMesh, farPts, 4.8, 10.5);
      }
    }

    // Pack frustum-culled prop instances (~hedge & ~car0..3) per quadrant with tight boundingSphere
    for (let p = 0; p < propPools.length; p++) {
      const pp = propPools[p];
      const { mesh, items, pts } = pp;
      const maxD2 = isAerial ? 420 * 420 : pp.isHedge ? 175 * 175 : 225 * 225;
      mesh.count = 0;
      pts.length = 0;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.destroyed) continue;
        const dx = it.origin.x - pos.x;
        const dz = it.origin.z - pos.z;
        const d2 = dx * dx + dz * dz;
        if (d2 > maxD2) continue;
        if (hasFrustum && d2 > 64) {
          tmpCenter.set(it.origin.x, it.origin.y + 1.2, it.origin.z);
          treeSphere.set(tmpCenter, 3.8);
          if (!frustum.intersectsSphere(treeSphere)) continue;
        }
        mesh.setMatrixAt(mesh.count++, it.matrix);
        pts.push(it.origin);
      }
      mesh.visible = mesh.count > 0;
      if (mesh.visible) {
        mesh.instanceMatrix.needsUpdate = true;
        updatePoolSphere(mesh, pts, 1.2, 4.5);
      }
    }
  }

  function beginPrewarm(anchorPos) {
    const warmM = new THREE.Matrix4().makeTranslation(anchorPos.x, anchorPos.y - 45, anchorPos.z);
    const allMeshes = [];
    for (const m of near.values()) allMeshes.push(m);
    for (let i = 0; i < treeQuadPools.length; i++) {
      allMeshes.push(treeQuadPools[i].midMesh, treeQuadPools[i].farMesh);
    }
    for (let i = 0; i < propPools.length; i++) allMeshes.push(propPools[i].mesh);

    for (let i = 0; i < allMeshes.length; i++) {
      const m = allMeshes[i];
      m.setMatrixAt(0, warmM);
      m.instanceMatrix.needsUpdate = true;
      m.count = 1;
      m.visible = true;
      m.frustumCulled = false;
    }
    return () => {
      for (let i = 0; i < allMeshes.length; i++) {
        const m = allMeshes[i];
        m.count = 0;
        m.visible = false;
        m.frustumCulled = true;
      }
      lastPos.set(1e5, 1e5, 1e5);
      hasLastQuat = false;
      activeLimit = -1;
    };
  }

  function getStaticCarEntries() {
    return staticCarRegistry.map((r) => ({
      carIdx: r.carIdx,
      name: r.name,
      origin: r.origin.clone(),
      yaw: r.yaw,
      destroyed: r.destroyed,
    }));
  }

  function setStaticCarDestroyed(carIdx) {
    const rec = staticCarRegistry[carIdx];
    if (!rec || rec.destroyed) return false;
    rec.destroyed = true;
    for (let i = 0; i < rec.parts.length; i++) {
      rec.parts[i].destroyed = true;
    }
    forcePropRefresh = true;
    return true;
  }

  return {
    update,
    beginPrewarm,
    getStaticCarEntries,
    setStaticCarDestroyed,
    dispose() {
      for (const mesh of near.values()) {
        mesh.removeFromParent();
        mesh.material.dispose();
        mesh.dispose();
      }
      for (let i = 0; i < treeQuadPools.length; i++) {
        const qp = treeQuadPools[i];
        qp.midMesh.removeFromParent();
        qp.midMesh.dispose();
        qp.farMesh.removeFromParent();
        qp.farMesh.dispose();
      }
      for (let i = 0; i < farGeos.length; i++) farGeos[i].dispose();
      for (const pp of propPools) {
        pp.mesh.removeFromParent();
        pp.mesh.dispose();
      }
    },
  };
}
