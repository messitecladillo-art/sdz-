import * as THREE from 'three';
import { POND_DRAGON_SHRINE, LIAN_DRAGON_SHRINE, CANAL_DRAGON_SHRINE, WATER_Y } from '../../engine/CampusCoords.js';

const _bM4 = new THREE.Matrix4();
const _bPos = new THREE.Vector3();
const _bQuat = new THREE.Quaternion();
const _bScale = new THREE.Vector3();

function createSteleTexture(title, subtitle) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0d2226');
  grad.addColorStop(1, '#081519');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = '#d4af5f';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, 484, 228);
  ctx.strokeStyle = 'rgba(84, 240, 212, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 460, 204);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f2d48b';
  ctx.font = '700 44px "Noto Serif SC", "Songti SC", Georgia, serif';
  ctx.fillText(title, 256, 118);
  ctx.fillStyle = '#7bf5e2';
  ctx.font = '600 22px "Noto Serif SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(subtitle, 256, 174);
  ctx.fillStyle = 'rgba(242, 212, 139, 0.78)';
  ctx.font = '500 17px monospace';
  ctx.fillText('PRESS [E] TO INVOKE DRAGON KING', 256, 214);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * SDZGTA V7.6 砚池 & 练湖水底龙王玄玉坛 (Underwater Dragon King Sanctuary)
 * - 位于砚池深水潭底 (-4.35m) 与练湖水府 (-4.55m)，潜入水底靠近按 [E] 开启「龙王」秘诏菜单
 * - 采用共享 PBR 材质 + 单一气泡 InstancedMesh，零卡顿高质感
 */
export class UnderwaterDragonShrine {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.name = 'SDZ_Underwater_DragonShrines';
    this.shrines = [];

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x2a3b3d,
      roughness: 0.78,
      metalness: 0.14,
    });
    const jadeMat = new THREE.MeshStandardMaterial({
      color: 0x1b6b63,
      roughness: 0.28,
      metalness: 0.24,
      emissive: new THREE.Color(0x0d5c54),
      emissiveIntensity: 0.65,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xcfa44a,
      roughness: 0.30,
      metalness: 0.86,
      emissive: new THREE.Color(0x4a330a),
      emissiveIntensity: 0.35,
    });
    const pearlMat = new THREE.MeshStandardMaterial({
      color: 0x9cfef0,
      roughness: 0.12,
      metalness: 0.15,
      emissive: new THREE.Color(0x38f2dc),
      emissiveIntensity: 2.2,
      toneMapped: false,
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf0c96e,
      transparent: true,
      opacity: 0.82,
      toneMapped: false,
    });

    const defs = [
      {
        id: 'yanchi_dragon_king',
        label: '砚池水府 · 龙王玄玉坛',
        subtitle: '潜渊谒见东海龙王 · 执掌水域异象',
        pos: new THREE.Vector3(POND_DRAGON_SHRINE.x, POND_DRAGON_SHRINE.y, POND_DRAGON_SHRINE.z),
        radius: 5.6,
      },
      {
        id: 'lianhu_dragon_king',
        label: '练湖水府 · 龙王分坛',
        subtitle: '千年练湖古脉 · 执掌水脉潜渡',
        pos: new THREE.Vector3(LIAN_DRAGON_SHRINE.x, LIAN_DRAGON_SHRINE.y, LIAN_DRAGON_SHRINE.z),
        radius: 6.2,
      },
      {
        id: 'canal_dragon_king',
        label: '京杭大运河 · 镇水龙王行宫',
        subtitle: '万善塔畔千年古运河深渊 · 镇水行宫',
        pos: new THREE.Vector3(CANAL_DRAGON_SHRINE.x, CANAL_DRAGON_SHRINE.y, CANAL_DRAGON_SHRINE.z),
        radius: 6.8,
      },
    ];

    for (const def of defs) {
      const g = new THREE.Group();
      g.name = `shrine_${def.id}`;
      g.position.copy(def.pos);

      // 1. Octagonal sunken bluestone altar dais (2 stepped tiers)
      const base1 = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 3.25, 0.48, 8), stoneMat);
      base1.position.y = 0.24;
      g.add(base1);

      const base2 = new THREE.Mesh(new THREE.CylinderGeometry(1.88, 2.15, 0.36, 8), jadeMat);
      base2.position.y = 0.64;
      g.add(base2);

      // Floor engraved compass ring
      const sealRing = new THREE.Mesh(new THREE.RingGeometry(2.15, 2.48, 32), ringMat);
      sealRing.rotation.x = -Math.PI / 2;
      sealRing.position.y = 0.50;
      g.add(sealRing);

      // 2. Four carved dragon-coiled gilded pillars
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const px = Math.cos(ang) * 2.05;
        const pz = Math.sin(ang) * 2.05;
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 2.35, 10), stoneMat);
        pillar.position.set(px, 1.48, pz);
        g.add(pillar);

        // Gilded dragon coil torus bands around each pillar
        for (let b = 0; b < 3; b++) {
          const coil = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.042, 6, 14), goldMat);
          coil.position.set(px, 0.92 + b * 0.56, pz);
          coil.rotation.x = Math.PI / 2 + 0.24;
          coil.rotation.z = ang + b * 0.65;
          g.add(coil);
        }

        const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), goldMat);
        cap.position.set(px, 2.74, pz);
        g.add(cap);
      }

      // 3. Central bronze-jade tripod cauldron (龙王宝鼎)
      const cauldron = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.46, 0.62, 12), goldMat);
      cauldron.position.y = 1.12;
      g.add(cauldron);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.06, 8, 18), jadeMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 1.42;
      g.add(rim);

      // 4. Floating Dragon Pearl + twin counter-rotating rune rings
      const pearlGroup = new THREE.Group();
      pearlGroup.position.set(0, 1.98, 0);
      const pearl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.29, 2), pearlMat);
      pearlGroup.add(pearl);
      const orbitA = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.024, 6, 28), ringMat);
      orbitA.rotation.x = 1.05;
      pearlGroup.add(orbitA);
      const orbitB = new THREE.Mesh(new THREE.TorusGeometry(0.70, 0.018, 6, 32), ringMat);
      orbitB.rotation.y = 0.8;
      orbitB.rotation.x = -0.65;
      pearlGroup.add(orbitB);
      g.add(pearlGroup);

      // 5. Inscribed Underwater Stone Stele
      const steleTex = createSteleTexture(def.label, def.subtitle);
      const steleMat = new THREE.MeshBasicMaterial({
        map: steleTex,
        transparent: false,
        side: THREE.DoubleSide,
      });
      const stele = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 1.08), steleMat);
      stele.position.set(0, 1.78, -1.65);
      g.add(stele);
      const steleBack = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.18, 0.14), stoneMat);
      steleBack.position.set(0, 1.78, -1.73);
      g.add(steleBack);

      // Subtle underwater beacon glow light (only active when viewer is close & underwater)
      const glow = new THREE.PointLight(0x42f5dc, 0, 14, 1.5);
      glow.position.set(0, 2.2, 0);
      g.add(glow);

      this.root.add(g);
      this.shrines.push({
        id: def.id,
        label: def.label,
        pos: def.pos.clone(),
        interactPos: new THREE.Vector3(def.pos.x, def.pos.y + 1.45, def.pos.z),
        radius: def.radius,
        group: g,
        pearlGroup,
        orbitA,
        orbitB,
        glow,
      });
    }

    // Shared rising bubble InstancedMesh (54 bubbles across all 3 shrines = 1 single Draw Call)
    const bubbleGeo = new THREE.IcosahedronGeometry(0.065, 1);
    const bubbleMat = new THREE.MeshBasicMaterial({
      color: 0xc2fff8,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    this.bubbles = [];
    this.bubbleInst = new THREE.InstancedMesh(bubbleGeo, bubbleMat, 54);
    this.bubbleInst.frustumCulled = false;
    for (let i = 0; i < 54; i++) {
      const shrineIdx = i < 22 ? 0 : i < 38 ? 1 : 2;
      const sh = this.shrines[shrineIdx];
      this.bubbles.push({
        shrineIdx,
        xOff: (Math.random() - 0.5) * 2.2,
        zOff: (Math.random() - 0.5) * 2.2,
        phase: Math.random() * 6.28,
        speed: 0.42 + Math.random() * 0.48,
        yFrac: Math.random(),
        scale: 0.55 + Math.random() * 1.15,
        baseX: sh.pos.x,
        baseY: sh.pos.y + 0.9,
        baseZ: sh.pos.z,
      });
    }
    this.root.add(this.bubbleInst);
    this.scene.add(this.root);
  }

  findNearestShrine(worldPos, maxDist = 5.8) {
    if (!worldPos) return null;
    let best = null;
    let bestD = maxDist;
    for (let i = 0; i < this.shrines.length; i++) {
      const s = this.shrines[i];
      const d = Math.hypot(
        worldPos.x - s.interactPos.x,
        (worldPos.y + 0.6) - s.interactPos.y,
        worldPos.z - s.interactPos.z
      );
      if (d < bestD) {
        bestD = d;
        best = { id: s.id, label: s.label, pos: s.pos, dist: d };
      }
    }
    return best;
  }

  update(dt, nowSec, viewerPos = null) {
    let anyNear = false;
    for (let i = 0; i < this.shrines.length; i++) {
      const s = this.shrines[i];
      const dxV = viewerPos ? (viewerPos.x - s.pos.x) : 0;
      const dyV = viewerPos ? (viewerPos.y - s.pos.y) : 0;
      const dzV = viewerPos ? (viewerPos.z - s.pos.z) : 0;
      const distSq = dxV * dxV + dyV * dyV + dzV * dzV;
      const visible = !viewerPos || distSq < 72 * 72;
      s.group.visible = visible;
      if (!visible) {
        s.glow.intensity = 0;
        continue;
      }
      anyNear = true;
      s.pearlGroup.position.y = 1.98 + Math.sin(nowSec * 2.1 + i) * 0.14;
      s.pearlGroup.rotation.y = nowSec * 0.65;
      s.orbitA.rotation.z = nowSec * 1.15;
      s.orbitB.rotation.z = -nowSec * 0.85;
      const isClose = !viewerPos || distSq < 26 * 26;
      s.glow.intensity = isClose ? 4.8 + Math.sin(nowSec * 3.0) * 0.9 : 0;
    }

    this.bubbleInst.visible = anyNear;
    if (!anyNear) return;

    const spanY = Math.max(1.2, WATER_Y - 0.14 - (POND_DRAGON_SHRINE.y + 0.9));
    for (let i = 0; i < this.bubbles.length; i++) {
      const b = this.bubbles[i];
      const sh = this.shrines[b.shrineIdx];
      if (!sh.group.visible) {
        _bScale.set(0, 0, 0);
        _bM4.compose(_bPos.set(0, -99, 0), _bQuat, _bScale);
        this.bubbleInst.setMatrixAt(i, _bM4);
        continue;
      }
      b.yFrac = (b.yFrac + dt * b.speed * 0.34) % 1.0;
      const swayX = Math.sin(nowSec * 2.4 + b.phase + b.yFrac * 5.0) * 0.18;
      const swayZ = Math.cos(nowSec * 2.1 + b.phase + b.yFrac * 4.2) * 0.18;
      _bPos.set(
        b.baseX + b.xOff + swayX,
        b.baseY + b.yFrac * spanY,
        b.baseZ + b.zOff + swayZ
      );
      const sc = b.scale * (0.65 + 0.55 * Math.sin(b.yFrac * Math.PI));
      _bScale.set(sc, sc, sc);
      _bM4.compose(_bPos, _bQuat, _bScale);
      this.bubbleInst.setMatrixAt(i, _bM4);
    }
    this.bubbleInst.instanceMatrix.needsUpdate = true;
  }
}
