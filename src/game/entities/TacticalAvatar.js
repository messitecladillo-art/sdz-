import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildWeaponMesh } from '../weapons/WeaponDefs.js';
import { getDreamcoreTextures } from '../render/DreamcorePBR.js';

function batchSubgroupByMaterial(group) {
  group.updateMatrixWorld(true);
  const byMat = new Map();
  const remove = [];
  for (const ch of [...group.children]) {
    if (!ch.isMesh || !ch.geometry?.attributes?.position) continue;
    let g = ch.geometry.index ? ch.geometry.toNonIndexed() : ch.geometry.clone();
    g.applyMatrix4(ch.matrix);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    for (const k of Object.keys(g.attributes)) {
      if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    }
    const key = ch.material.uuid;
    if (!byMat.has(key)) byMat.set(key, { mat: ch.material, castShadow: ch.castShadow, geos: [] });
    byMat.get(key).geos.push(g);
    if (ch.castShadow) byMat.get(key).castShadow = true;
    remove.push(ch);
  }
  for (const r of remove) group.remove(r);
  for (const entry of byMat.values()) {
    const geo = mergeGeometries(entry.geos, false);
    for (const g of entry.geos) g.dispose();
    if (!geo) continue;
    geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, entry.mat);
    m.castShadow = entry.castShadow;
    group.add(m);
  }
}

/**
 * SDZGTA V2.0 四大写实中式高中梦核干员（对标三角洲行动干员定位与技能体系）
 */
export const DREAMCORE_OPERATORS = {
  watcher: {
    id: 'watcher',
    name: '守望者 · 云影013',
    shortName: '守望者·云影',
    skillId: 'sonar',
    skillName: '声呐脉冲扫描',
    cooldown: 14,
    desc: 'FAST防弹盔 + 晴空云影013全息面罩 · 释放全图声呐波透视标红敌军与高价值物资',
  },
  crt: {
    id: 'crt',
    name: '旧校广播员 · CRT',
    shortName: '广播员·CRT',
    skillId: 'slide',
    skillName: '外骨骼喷射滑铲',
    cooldown: 8,
    desc: '1998复古米白CRT微机显示器头 + 青色扫描线梦核之眼 · 爆发高速突击滑铲',
  },
  porcelain: {
    id: 'porcelain',
    name: '砚池巡礼者 · 青花',
    shortName: '巡礼者·青花',
    skillId: 'nanoheal',
    skillName: '纳米医疗烟雾',
    cooldown: 16,
    desc: '镀铬飞行护目镜 + 悬浮青花瓷医疗无人机 · 释放青雾瞬间恢复生命、护甲与全部位完整度',
  },
  lens: {
    id: 'lens',
    name: '微机室架构师 · 镜头',
    shortName: '架构师·镜头',
    skillId: 'shield',
    skillName: '全息防爆护盾',
    cooldown: 15,
    desc: '老式金属单反镜头头冠 + 机械外骨骼背架 · 展开正面高能光学防爆盾抵挡正面弹雨',
  },
};

export const OPERATOR_ORDER = ['watcher', 'crt', 'porcelain', 'lens'];

/**
 * SDZGTA V2.0 写实梦核高面数多关节 PBR 人物与梦核守卫建模：
 * - 告别廉价方块堆砌：采用胶囊骨骼、斜角插板携行具、中式蓝白校服内搭织纹、膝盖护具、战术靴、
 *   胸前垂挂「省丹中 013」IC卡吊牌、以及四款极具辨识度的写实梦核头饰与悬浮青花无人机 / 逆时教室挂钟 Boss！
 */
export class TacticalAvatar {
  constructor(opts = {}) {
    this.team = opts.team || 'alpha'; // 'alpha' | 'bravo' | 'synth'
    this.role = opts.role || 'operator'; // 'operator' | 'rusher' | 'juggernaut' | 'pouncer' | 'disruptor'
    this.operatorId = opts.operatorId || (this.team === 'alpha' ? 'watcher' : 'lens');
    this.scale = this.role === 'juggernaut' ? 1.38 : this.role === 'pouncer' ? 0.94 : 1.0;

    this.root = new THREE.Group();
    this.root.scale.setScalar(this.scale);

    const tex = getDreamcoreTextures();
    const pal = this._palette();

    const armorMat = new THREE.MeshStandardMaterial({
      color: pal.armor,
      map: tex.nylon || null,
      bumpMap: tex.nylonBump || null,
      bumpScale: 0.008,
      roughness: 0.56,
      metalness: 0.24,
    });
    const jacketMat = new THREE.MeshStandardMaterial({
      color: this.team === 'synth' ? pal.cloth : 0xffffff,
      map: this.team === 'synth' ? (tex.nylon || null) : (tex.schoolCloth || null),
      roughness: 0.78,
      metalness: 0.04,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: pal.pants,
      map: tex.nylon || null,
      roughness: 0.82,
      metalness: 0.05,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x1b2026,
      map: tex.gunmetal || null,
      roughness: 0.44,
      metalness: 0.62,
    });
    const porcelainMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: tex.porcelain || null,
      roughness: 0.16,
      metalness: 0.08,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd8ae58,
      roughness: 0.28,
      metalness: 0.84,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: pal.visor,
      emissive: pal.visor,
      emissiveIntensity: this.team === 'synth' ? 1.9 : 0.85,
      roughness: 0.14,
      metalness: 0.65,
    });

    this._mats = { armorMat, jacketMat, pantsMat, darkMat, porcelainMat, brassMat, visorMat };
    this._tex = tex;

    // Pelvis / Hips pivot (height ~0.92m)
    this.hips = new THREE.Group();
    this.hips.position.y = 0.92;
    this.root.add(this.hips);

    const pelvis = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.10, 6, 12), pantsMat);
    pelvis.rotation.z = Math.PI / 2;
    pelvis.scale.set(0.85, 1.0, 0.72);
    this.hips.add(pelvis);

    // Tactical Belt + Brass Buckle + Drop-Leg Holster
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.168, 0.055, 14), darkMat);
    belt.scale.set(1.12, 1.0, 0.78);
    belt.position.y = 0.05;
    this.hips.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.058, 0.03), brassMat);
    buckle.position.set(0, 0.05, -0.13);
    this.hips.add(buckle);

    // Upper body pivot (lean Q/E, crouch, breathing)
    this.torsoPivot = new THREE.Group();
    this.torsoPivot.position.y = 0.08;
    this.hips.add(this.torsoPivot);

    // Sculpted athletic school-jacket torso
    const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.168, 0.28, 8, 14), jacketMat);
    chest.scale.set(1.12, 1.0, 0.74);
    chest.position.y = 0.25;
    chest.castShadow = true;
    this.torsoPivot.add(chest);

    // Collar rim
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.026, 8, 16), jacketMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.47, 0);
    this.torsoPivot.add(collar);

    // Modular MOLLE Plate Carrier (angled front/back plates + shoulder straps)
    const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.31, 0.048), armorMat);
    frontPlate.position.set(0, 0.27, -0.125);
    frontPlate.castShadow = true;
    this.torsoPivot.add(frontPlate);
    const backPlate = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.30, 0.048), armorMat);
    backPlate.position.set(0, 0.27, 0.125);
    this.torsoPivot.add(backPlate);
    for (const sx of [-0.11, 0.11]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.28), armorMat);
      strap.position.set(sx, 0.44, 0);
      this.torsoPivot.add(strap);
    }

    // 3 sculpted magazine pouches + Dreamcore SDZ-013 IC Card dangling badge!
    for (let p = -1; p <= 1; p++) {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.115, 0.048), darkMat);
      pouch.position.set(p * 0.085, 0.18, -0.16);
      this.torsoPivot.add(pouch);
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.032, 0.054), armorMat);
      flap.position.set(p * 0.085, 0.23, -0.162);
      this.torsoPivot.add(flap);
    }
    const icCardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.058, 0.085, 0.008),
      new THREE.MeshStandardMaterial({ map: tex.icCard || null, roughness: 0.32, emissive: 0x164a70, emissiveIntensity: 0.25 })
    );
    icCardMesh.position.set(0.095, 0.33, -0.156);
    icCardMesh.rotation.z = -0.12;
    this.torsoPivot.add(icCardMesh);

    // Glowing IFF tactical telemetry strip (high target readability at 150m!)
    const iffStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.028, 0.295), visorMat);
    iffStrip.position.set(0, 0.37, 0);
    this.torsoPivot.add(iffStrip);

    // Backpack + twin comms antenna + radio PTT + rear 013 tactical patch
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.30, 0.115), armorMat);
    pack.position.set(0, 0.26, 0.19);
    pack.castShadow = true;
    this.torsoPivot.add(pack);
    const backPatch = new THREE.Mesh(
      new THREE.PlaneGeometry(0.11, 0.14),
      new THREE.MeshStandardMaterial({ map: tex.icCard || null, emissive: 0x164a70, emissiveIntensity: 0.35, roughness: 0.28 })
    );
    backPatch.position.set(0, 0.27, 0.252);
    this.torsoPivot.add(backPatch);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.007, 0.40, 6), darkMat);
    ant.position.set(0.095, 0.54, 0.20);
    this.torsoPivot.add(ant);

    // Batch all static torso & hip meshes by material -> slashes ~15 Draw Calls per avatar!
    batchSubgroupByMaterial(this.hips);
    batchSubgroupByMaterial(this.torsoPivot);

    // Head Pivot (swappable Dreamcore Headpiece!)
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 0.49, 0);
    this.torsoPivot.add(this.headPivot);

    // Floating companion / halo / clock-hand animation hooks
    this.animRefs = { drone: null, halo: null, clockHour: null, clockMin: null, shield: null };
    this._buildDreamcoreHead();

    // Articulated organic arms (shoulder pauldron + upper sleeve + elbow pad + forearm + tactical glove)
    this.leftArm = this._buildArm(-0.235, 0.415, jacketMat, armorMat, darkMat);
    this.rightArm = this._buildArm(0.235, 0.415, jacketMat, armorMat, darkMat);
    this.torsoPivot.add(this.leftArm, this.rightArm);

    // Weapon mount on right arm
    this.weaponMount = new THREE.Group();
    this.weaponMount.position.set(-0.04, -0.44, -0.22);
    this.rightArm.add(this.weaponMount);
    this.weaponMesh = null;
    this.weaponId = null;

    // Optional Holographic Riot Shield (activated by Lens Operator X skill!)
    const shieldGroup = new THREE.Group();
    shieldGroup.position.set(-0.02, 0.26, -0.48);
    const shieldGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 1.18, 0.045),
      new THREE.MeshStandardMaterial({
        color: 0x38e8ff,
        emissive: 0x16a8d6,
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.34,
        roughness: 0.1,
      })
    );
    const shieldFrame = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.06, 0.06), darkMat);
    shieldFrame.position.y = 0.58;
    const shieldFrameB = shieldFrame.clone();
    shieldFrameB.position.y = -0.58;
    shieldGroup.add(shieldGlass, shieldFrame, shieldFrameB);
    shieldGroup.visible = false;
    this.torsoPivot.add(shieldGroup);
    this.animRefs.shield = shieldGroup;

    // Articulated organic legs (thigh + knee pad + shin + sculpted boot)
    this.leftLeg = this._buildLeg(-0.102, pantsMat, darkMat, armorMat);
    this.rightLeg = this._buildLeg(0.102, pantsMat, darkMat, armorMat);
    this.hips.add(this.leftLeg, this.rightLeg);

    // Tactical Parachute Canopy
    this.chute = new THREE.Group();
    this.chute.visible = false;
    const canopy = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42),
      new THREE.MeshStandardMaterial({ color: pal.chute, roughness: 0.72, side: THREE.DoubleSide })
    );
    canopy.scale.set(1.35, 0.65, 0.85);
    canopy.position.y = 3.8;
    this.chute.add(canopy);
    for (const sx of [-1.4, 1.4]) {
      for (const sz of [-0.7, 0.7]) {
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 3.0, 4), darkMat);
        cord.position.set(sx * 0.5, 2.3, sz * 0.4);
        cord.rotation.z = sx * 0.26;
        cord.rotation.x = -sz * 0.14;
        this.chute.add(cord);
      }
    }
    this.root.add(this.chute);

    // Grounded soft contact shadow disc
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.44, 18),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.024;
    this.root.add(shadowDisc);
    this.shadowDisc = shadowDisc;

    // Sonar Wall-Highlight Ring (lit up when player activates X Sonar Scan!)
    const sonarRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.032, 6, 24),
      new THREE.MeshBasicMaterial({ color: 0xff3b52, transparent: true, opacity: 0.9, depthTest: false })
    );
    sonarRing.rotation.x = Math.PI / 2;
    sonarRing.position.y = 1.05;
    sonarRing.renderOrder = 999;
    sonarRing.visible = false;
    this.root.add(sonarRing);
    this.sonarRing = sonarRing;

    if (this.team !== 'synth') this.setWeapon(opts.weaponId || 'qbz191');
    this.phase = Math.random() * 6.28;
    this.timeAcc = Math.random() * 10;
  }

  _palette() {
    if (this.team === 'synth') {
      if (this.role === 'juggernaut') return { armor: 0x2f3542, cloth: 0x1e222b, pants: 0x191d24, visor: 0xffc847, chute: 0x333333 };
      if (this.role === 'pouncer') return { armor: 0x453b59, cloth: 0x2a2438, pants: 0x1d1a26, visor: 0xc84bff, chute: 0x333333 };
      if (this.role === 'disruptor') return { armor: 0x2c4a40, cloth: 0x1f302b, pants: 0x182420, visor: 0x4ef2a8, chute: 0x333333 };
      return { armor: 0x3c4a5c, cloth: 0x2a3442, pants: 0x1f252e, visor: 0xff7043, chute: 0x333333 };
    }
    if (this.team === 'bravo') {
      return { armor: 0x73634e, cloth: 0x4d463c, pants: 0x3b3832, visor: 0xffaa2b, chute: 0xc27b38 };
    }
    return { armor: 0x3e4d57, cloth: 0xdce6f0, pants: 0x324254, visor: 0x38e8ff, chute: 0x2d688a };
  }

  _buildDreamcoreHead() {
    while (this.headPivot.children.length > 0) {
      this.headPivot.remove(this.headPivot.children[0]);
    }
    this.animRefs.drone = null;
    this.animRefs.halo = null;
    this.animRefs.clockHour = null;
    this.animRefs.clockMin = null;

    const { armorMat, darkMat, porcelainMat, brassMat, visorMat } = this._mats;
    const tex = this._tex;

    // Neck cylinder
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.068, 0.10, 10), darkMat);
    neck.position.y = 0.04;
    this.headPivot.add(neck);

    // PVE Dreamcore Guards / Bosses
    if (this.team === 'synth') {
      if (this.role === 'juggernaut') {
        // Boss: 逆时挂钟巨像 · 16:40 监考官 (Oversized Classroom Round Wall-Clock Head + Reverse-Spinning Golden Hands!)
        const clockCase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 24), brassMat);
        clockCase.rotation.x = Math.PI / 2;
        clockCase.position.set(0, 0.22, 0);
        clockCase.castShadow = true;
        this.headPivot.add(clockCase);

        const dial = new THREE.Mesh(
          new THREE.CircleGeometry(0.195, 24),
          new THREE.MeshStandardMaterial({
            map: tex.clockFace || null,
            emissive: 0xffe4b0,
            emissiveMap: tex.clockFace || null,
            emissiveIntensity: 0.65,
            roughness: 0.25,
          })
        );
        dial.position.set(0, 0.22, -0.064);
        dial.rotation.y = Math.PI;
        this.headPivot.add(dial);

        const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.10, 0.012), darkMat);
        hourHand.position.set(0, 0.22, -0.072);
        const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.15, 0.012), new THREE.MeshBasicMaterial({ color: 0xd92626 }));
        minHand.position.set(0, 0.22, -0.076);
        this.headPivot.add(hourHand, minHand);
        this.animRefs.clockHour = hourHand;
        this.animRefs.clockMin = minHand;

        // Floating golden exam-seal halo behind clock head
        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.016, 8, 32), brassMat);
        halo.position.set(0, 0.26, 0.09);
        this.headPivot.add(halo);
        this.animRefs.halo = halo;
      } else {
        // Standard Dreamcore Proctor Guard: White Porcelain Faceless Mask + Golden Crack + Floating School-Bell Halo
        const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.122, 16, 12), darkMat);
        cranium.position.y = 0.14;
        this.headPivot.add(cranium);

        const mask = new THREE.Mesh(
          new THREE.SphereGeometry(0.128, 16, 12, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.18, Math.PI * 0.68),
          new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.16, metalness: 0.06 })
        );
        mask.rotation.y = -Math.PI / 2;
        mask.position.set(0, 0.14, -0.015);
        this.headPivot.add(mask);

        const slit = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.022, 0.02), visorMat);
        slit.position.set(0, 0.15, -0.124);
        this.headPivot.add(slit);

        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.01, 6, 24), visorMat);
        halo.rotation.x = Math.PI / 2;
        halo.position.set(0, 0.30, 0);
        this.headPivot.add(halo);
        this.animRefs.halo = halo;
      }
      return;
    }

    // Playable & Bot Dreamcore Operators
    if (this.operatorId === 'crt') {
      // 2. 旧校广播员 · 1998 复古米白 CRT 显示器头 + 青色扫描线梦核之眼 + 双兔耳天线
      const beigeMat = new THREE.MeshStandardMaterial({ color: 0xd9d2be, roughness: 0.52, metalness: 0.08 });
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.285, 0.255, 0.24), beigeMat);
      bezel.position.set(0, 0.185, 0.01);
      bezel.castShadow = true;
      this.headPivot.add(bezel);
      const backTube = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.185, 0.12), beigeMat);
      backTube.position.set(0, 0.185, 0.17);
      this.headPivot.add(backTube);
      // Recessed glowing phosphor CRT display
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.235, 0.195),
        new THREE.MeshStandardMaterial({
          map: tex.crtScreen || null,
          emissive: 0x38e8ff,
          emissiveMap: tex.crtScreen || null,
          emissiveIntensity: 1.45,
          roughness: 0.12,
        })
      );
      screen.position.set(0, 0.19, -0.114);
      screen.rotation.y = Math.PI;
      this.headPivot.add(screen);
      // Rotary brightness dial & power LED
      const powerLed = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 6), new THREE.MeshBasicMaterial({ color: 0x38f2a8 }));
      powerLed.position.set(0.105, 0.08, -0.115);
      this.headPivot.add(powerLed);
      // Rabbit-ear V-antennas
      for (const sx of [-1, 1]) {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.24, 6), darkMat);
        rod.position.set(sx * 0.07, 0.40, 0.02);
        rod.rotation.z = -sx * 0.42;
        this.headPivot.add(rod);
      }
    } else if (this.operatorId === 'porcelain') {
      // 3. 砚池巡礼者 · 青花瓷护甲头盔 + 镀铬镜像护目镜 + 悬浮青花瓷医疗无人机
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.138, 18, 14), porcelainMat);
      helm.position.y = 0.15;
      helm.castShadow = true;
      this.headPivot.add(helm);
      const chromeVisor = new THREE.Mesh(
        new THREE.SphereGeometry(0.132, 16, 12, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.26, Math.PI * 0.36),
        new THREE.MeshStandardMaterial({ color: 0xc2e6ff, metalness: 0.92, roughness: 0.08, emissive: 0x164c72, emissiveIntensity: 0.35 })
      );
      chromeVisor.rotation.y = -Math.PI / 2;
      chromeVisor.position.set(0, 0.145, -0.02);
      this.headPivot.add(chromeVisor);

      // Orbiting Floating Blue-and-White Porcelain Med-Drone over left shoulder!
      const drone = new THREE.Group();
      drone.position.set(-0.38, 0.32, 0.06);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), porcelainMat);
      drone.add(core);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.012, 8, 24), visorMat);
      ring.rotation.x = Math.PI / 2;
      drone.add(ring);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), new THREE.MeshBasicMaterial({ color: 0x38f2a8 }));
      eye.position.set(0, 0, -0.075);
      drone.add(eye);
      this.headPivot.add(drone);
      this.animRefs.drone = drone;
    } else if (this.operatorId === 'lens') {
      // 4. 微机室架构师 · 老式金属单反镜头光学头冠 + 翡翠光电光圈
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.16), darkMat);
      body.position.set(0, 0.165, 0.02);
      body.castShadow = true;
      this.headPivot.add(body);
      const pentaprism = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.075, 0.065, 4), darkMat);
      pentaprism.rotation.y = Math.PI / 4;
      pentaprism.position.set(0, 0.285, 0.01);
      this.headPivot.add(pentaprism);
      // Multi-stepped CNC metallic camera lens barrel
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.078 - i * 0.008, 0.082 - i * 0.008, 0.045, 18), i === 1 ? brassMat : darkMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, 0.165, -0.08 - i * 0.038);
        this.headPivot.add(ring);
      }
      const glass = new THREE.Mesh(
        new THREE.CircleGeometry(0.056, 16),
        new THREE.MeshStandardMaterial({ color: 0x26ffda, emissive: 0x1ad6ba, emissiveIntensity: 1.5, metalness: 0.7, roughness: 0.08 })
      );
      glass.position.set(0, 0.165, -0.18);
      glass.rotation.y = Math.PI;
      this.headPivot.add(glass);
    } else {
      // 1. 守望者 · 云影013 (Default Flagship: Sculpted FAST Helmet + Sky-Cloud 013 Panoramic Holo Visor + Comms Headset!)
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.118, 16, 12), darkMat);
      skull.position.y = 0.135;
      this.headPivot.add(skull);

      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.138, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), armorMat);
      helmet.position.y = 0.15;
      helmet.castShadow = true;
      this.headPivot.add(helmet);

      // Curved Panoramic Sky-Cloud 013 Dreamcore Visor
      const cloudMat = new THREE.MeshStandardMaterial({
        map: tex.cloudVisor || null,
        emissive: 0x7cd8ff,
        emissiveMap: tex.cloudVisor || null,
        emissiveIntensity: 0.95,
        roughness: 0.12,
        metalness: 0.35,
      });
      const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.126, 0.122, 0.086, 16, 1, true, -Math.PI * 0.36, Math.PI * 0.72), cloudMat);
      visor.rotation.y = Math.PI;
      visor.position.set(0, 0.135, -0.008);
      this.headPivot.add(visor);

      // NVG Mount + Comms Ear-pro cups
      const nvgMount = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.045, 0.036), darkMat);
      nvgMount.position.set(0, 0.235, -0.122);
      this.headPivot.add(nvgMount);
      for (const sx of [-0.135, 0.135]) {
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.035, 10), darkMat);
        ear.rotation.z = Math.PI / 2;
        ear.position.set(sx, 0.13, 0);
        this.headPivot.add(ear);
      }
      // Subtle translucent cyan dreamcore halo ring hovering above helmet
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.007, 6, 28),
        new THREE.MeshBasicMaterial({ color: 0x5beeff, transparent: true, opacity: 0.65 })
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.set(0, 0.31, 0);
      this.headPivot.add(halo);
      this.animRefs.halo = halo;
    }
  }

  setOperator(operatorId) {
    if (!DREAMCORE_OPERATORS[operatorId] || this.operatorId === operatorId) return;
    this.operatorId = operatorId;
    this._buildDreamcoreHead();
  }

  setShieldVisible(flag) {
    if (this.animRefs.shield) this.animRefs.shield.visible = !!flag;
  }

  setSonarHighlight(flag) {
    if (this.sonarRing) this.sonarRing.visible = !!flag;
  }

  _buildArm(x, y, sleeveMat, padMat, gloveMat) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, 0);
    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), padMat);
    pauldron.scale.set(1.0, 0.88, 1.05);
    pivot.add(pauldron);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.21, 6, 10), sleeveMat);
    upper.position.y = -0.15;
    upper.castShadow = true;
    pivot.add(upper);
    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), padMat);
    elbow.position.y = -0.28;
    pivot.add(elbow);
    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.19, 6, 10), sleeveMat);
    fore.position.y = -0.41;
    fore.castShadow = true;
    pivot.add(fore);
    const glove = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.085, 0.08), gloveMat);
    glove.position.set(0, -0.54, -0.01);
    pivot.add(glove);
    batchSubgroupByMaterial(pivot);
    return pivot;
  }

  _buildLeg(x, pantsMat, bootMat, padMat) {
    const pivot = new THREE.Group();
    pivot.position.set(x, -0.04, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.28, 6, 12), pantsMat);
    thigh.position.y = -0.21;
    thigh.castShadow = true;
    pivot.add(thigh);
    const knee = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.11, 0.105), padMat);
    knee.position.set(0, -0.41, -0.036);
    pivot.add(knee);
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.28, 6, 10), pantsMat);
    shin.position.y = -0.60;
    shin.castShadow = true;
    pivot.add(shin);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.125, 0.24), bootMat);
    boot.position.set(0, -0.82, -0.04);
    pivot.add(boot);
    batchSubgroupByMaterial(pivot);
    return pivot;
  }

  setWeapon(weaponId) {
    if (this.weaponId === weaponId) return;
    if (this.weaponMesh) this.weaponMount.remove(this.weaponMesh);
    this.weaponId = weaponId;
    this.weaponMesh = buildWeaponMesh(weaponId, false);
    this.weaponMount.add(this.weaponMesh);
  }

  updateAnimation(dt, state) {
    const speed = state.speed || 0;
    const crouch = !!state.crouch;
    const sliding = !!state.sliding;
    const lean = state.lean || 0;
    const pitch = state.pitch || 0;
    const seated = !!state.seated;
    const parachute = !!state.parachute;
    const downed = !!state.downed;

    this.timeAcc += dt;

    // Animate Dreamcore Head Accents (Porcelain Med-Drone, Halo, Reverse-Ticking Wall Clock!)
    if (this.animRefs.drone) {
      this.animRefs.drone.position.y = 0.32 + Math.sin(this.timeAcc * 2.8) * 0.055;
      this.animRefs.drone.rotation.y += dt * 1.4;
    }
    if (this.animRefs.halo) {
      this.animRefs.halo.rotation.z += dt * 0.9;
    }
    if (this.animRefs.clockHour && this.animRefs.clockMin) {
      // Reverse-ticking dreamcore clock hands!
      this.animRefs.clockMin.rotation.z += dt * 1.85;
      this.animRefs.clockHour.rotation.z += dt * 0.22;
    }

    this.chute.visible = parachute;
    this.shadowDisc.visible = !seated && !parachute;

    if (seated) {
      this.hips.position.y = 0.62;
      this.torsoPivot.rotation.set(0.08, 0, 0);
      this.leftLeg.rotation.x = -1.35;
      this.rightLeg.rotation.x = -1.35;
      this.leftArm.rotation.set(-0.95, 0, 0.15);
      this.rightArm.rotation.set(-0.95, 0, -0.15);
      return;
    }

    if (downed) {
      this.hips.position.y = 0.34;
      this.torsoPivot.rotation.set(-0.7, 0, 0.2);
      this.leftLeg.rotation.x = 0.9;
      this.rightLeg.rotation.x = 0.7;
      this.leftArm.rotation.set(-0.5, 0, 0.4);
      this.rightArm.rotation.set(-0.5, 0, -0.4);
      return;
    }

    if (sliding) {
      this.hips.position.y = 0.44;
      this.torsoPivot.rotation.set(-0.42, 0, 0.1);
      this.leftLeg.rotation.x = -1.05;
      this.rightLeg.rotation.x = 0.55;
      this.rightArm.rotation.set(-1.1, 0, -0.06);
      this.leftArm.rotation.set(-1.0, 0.35, 0.18);
      return;
    }

    this.phase += dt * (speed > 0.3 ? Math.min(13, 3.2 + speed * 1.45) : 2.0);
    const stride = Math.min(1, speed / 5.5);
    const swing = Math.sin(this.phase) * 0.78 * stride;

    this.hips.position.y = crouch ? 0.64 : 0.92 + Math.abs(Math.cos(this.phase)) * 0.035 * stride;
    this.torsoPivot.rotation.z = THREE.MathUtils.lerp(this.torsoPivot.rotation.z, -lean * 0.28, Math.min(1, dt * 12));
    this.torsoPivot.rotation.x = crouch ? 0.22 : stride * 0.09;
    this.headPivot.rotation.x = THREE.MathUtils.clamp(pitch * 0.65, -0.6, 0.6);

    this.leftLeg.rotation.x = parachute ? 0.25 : swing;
    this.rightLeg.rotation.x = parachute ? -0.15 : -swing;

    if (this.team === 'synth') {
      this.leftArm.rotation.set(-0.9 + swing * 0.6, 0, 0.18);
      this.rightArm.rotation.set(-0.9 - swing * 0.6, 0, -0.18);
    } else {
      const aimPitch = THREE.MathUtils.clamp(pitch, -0.85, 0.85);
      this.rightArm.rotation.set(-1.35 + aimPitch, 0, -0.06);
      this.leftArm.rotation.set(-1.25 + aimPitch, 0.38, 0.16);
    }
  }
}
