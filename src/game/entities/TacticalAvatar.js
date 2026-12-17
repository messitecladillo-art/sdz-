import * as THREE from 'three';
import { buildWeaponMesh } from '../weapons/WeaponDefs.js';

/**
 * SDZGTA 写实多关节 PBR 战术特勤角色 & 失控战术仿生体 (L4D2 PVE)
 * 合规铁律：全员穿戴虚拟演训战术护甲、防弹头盔与护目镜，零普通学生/平民，淘汰执行体素数字解构。
 */
export class TacticalAvatar {
  constructor(opts = {}) {
    this.team = opts.team || 'alpha'; // 'alpha' (player/ally) | 'bravo' (opfor bot) | 'synth' (PVE horde)
    this.role = opts.role || 'operator'; // 'operator' | 'rusher' | 'juggernaut' | 'pouncer' | 'disruptor'
    this.scale = this.role === 'juggernaut' ? 1.38 : this.role === 'pouncer' ? 0.94 : 1.0;

    this.root = new THREE.Group();
    this.root.scale.setScalar(this.scale);

    const palette = this._palette();
    const armorMat = new THREE.MeshStandardMaterial({ color: palette.armor, roughness: 0.54, metalness: 0.28 });
    const clothMat = new THREE.MeshStandardMaterial({ color: palette.cloth, roughness: 0.82, metalness: 0.06 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1b1f24, roughness: 0.55, metalness: 0.45 });
    const visorMat = new THREE.MeshStandardMaterial({
      color: palette.visor,
      emissive: palette.visor,
      emissiveIntensity: this.team === 'synth' ? 1.8 : 0.75,
      roughness: 0.16,
      metalness: 0.65,
    });

    // Pelvis / Hips pivot (height ~0.92m)
    this.hips = new THREE.Group();
    this.hips.position.y = 0.92;
    this.root.add(this.hips);

    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.21), clothMat);
    this.hips.add(pelvis);

    // Upper body pivot (for crouch, lean Q/E, breathing)
    this.torsoPivot = new THREE.Group();
    this.torsoPivot.position.y = 0.08;
    this.hips.add(this.torsoPivot);

    // Plate carrier + coyote tactical vest + pouches + radio backpack (realistic military silhouette!)
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.16, 0.46, 10), clothMat);
    chest.scale.set(1.08, 1.0, 0.68);
    chest.position.y = 0.24;
    chest.castShadow = true;
    this.torsoPivot.add(chest);

    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.25), armorMat);
    vest.position.set(0, 0.26, 0.0);
    this.torsoPivot.add(vest);

    // 3 Tactical magazine pouches on vest front & rear collar
    for (let p = -1; p <= 1; p++) {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.12, 0.055), darkMat);
      pouch.position.set(p * 0.095, 0.18, -0.14);
      this.torsoPivot.add(pouch);
    }

    // Team/Synth glowing IFF strip (clear target silhouette even at 120m!)
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.045, 0.265), visorMat);
    badge.position.set(0, 0.34, 0);
    this.torsoPivot.add(badge);

    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.30, 0.12), armorMat);
    pack.position.set(0, 0.25, 0.16);
    this.torsoPivot.add(pack);
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.36, 5), darkMat);
    antenna.position.set(0.10, 0.50, 0.17);
    this.torsoPivot.add(antenna);

    // Head + tactical ballistic helmet + curved visor
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 0.50, 0);
    this.torsoPivot.add(this.headPivot);

    const headBase = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), darkMat);
    headBase.position.y = 0.12;
    this.headPivot.add(headBase);

    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.132, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), armorMat);
    helmet.position.y = 0.135;
    helmet.castShadow = true;
    this.headPivot.add(helmet);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.068, 0.09), visorMat);
    visor.position.set(0, 0.125, -0.09);
    this.headPivot.add(visor);

    // Articulated Arms
    this.leftArm = this._buildLimb(0.10, 0.56, clothMat, armorMat, -0.25, 0.42);
    this.rightArm = this._buildLimb(0.10, 0.56, clothMat, armorMat, 0.25, 0.42);
    this.torsoPivot.add(this.leftArm, this.rightArm);

    // Weapon mount on right arm
    this.weaponMount = new THREE.Group();
    this.weaponMount.position.set(-0.04, -0.42, -0.20);
    this.rightArm.add(this.weaponMount);
    this.weaponMesh = null;
    this.weaponId = null;

    // Articulated Legs
    this.leftLeg = this._buildLeg(clothMat, darkMat, -0.105);
    this.rightLeg = this._buildLeg(clothMat, darkMat, 0.105);
    this.hips.add(this.leftLeg, this.rightLeg);

    // Tactical Parachute Canopy (visible during HALO / PUBG airborne drop!)
    this.chute = new THREE.Group();
    this.chute.visible = false;
    const canopy = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42),
      new THREE.MeshStandardMaterial({ color: palette.chute, roughness: 0.75, side: THREE.DoubleSide })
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

    // Grounded contact shadow disc (instant soft shadow under moving characters with 0 extra shadow map cost!)
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 16),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.025;
    this.root.add(shadowDisc);
    this.shadowDisc = shadowDisc;

    if (this.team !== 'synth') this.setWeapon(opts.weaponId || 'qbz191');
    this.phase = Math.random() * 6.28;
  }

  _palette() {
    if (this.team === 'synth') {
      if (this.role === 'juggernaut') return { armor: 0x453034, cloth: 0x262022, visor: 0xff3b22, chute: 0x333333 };
      if (this.role === 'pouncer') return { armor: 0x423a54, cloth: 0x242030, visor: 0xc83bff, chute: 0x333333 };
      if (this.role === 'disruptor') return { armor: 0x354d38, cloth: 0x1f2b21, visor: 0x66ff33, chute: 0x333333 };
      return { armor: 0x524842, cloth: 0x2d2926, visor: 0xff5e2b, chute: 0x333333 };
    }
    if (this.team === 'bravo') {
      return { armor: 0x8f7e63, cloth: 0x564e41, visor: 0xffaa2b, chute: 0xc27b38 };
    }
    return { armor: 0x647462, cloth: 0x3c4b59, visor: 0x38e8ff, chute: 0x2d688a };
  }

  _buildLimb(w, h, mat1, mat2, x, y) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, 0);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(w * 0.65, 8, 8), mat2);
    pivot.add(shoulder);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.54, w * 0.42, h * 0.92, 8), mat1);
    arm.position.y = -h * 0.46;
    arm.castShadow = true;
    pivot.add(arm);
    return pivot;
  }

  _buildLeg(clothMat, bootMat, x) {
    const pivot = new THREE.Group();
    pivot.position.set(x, -0.04, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.058, 0.78, 8), clothMat);
    leg.position.y = -0.40;
    leg.castShadow = true;
    pivot.add(leg);
    const knee = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.12), bootMat);
    knee.position.set(0, -0.42, -0.03);
    pivot.add(knee);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.13, 0.23), bootMat);
    boot.position.set(0, -0.82, -0.035);
    pivot.add(boot);
    return pivot;
  }

  setWeapon(weaponId) {
    if (this.weaponId === weaponId) return;
    if (this.weaponMesh) this.weaponMount.remove(this.weaponMesh);
    this.weaponId = weaponId;
    this.weaponMesh = buildWeaponMesh(weaponId);
    this.weaponMount.add(this.weaponMesh);
  }

  updateAnimation(dt, state) {
    const speed = state.speed || 0;
    const crouch = !!state.crouch;
    const lean = state.lean || 0;
    const pitch = state.pitch || 0;
    const seated = !!state.seated;
    const parachute = !!state.parachute;
    const downed = !!state.downed;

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
      // Aggressive L4D2 sprint-reach arm posture
      this.leftArm.rotation.set(-0.9 + swing * 0.6, 0, 0.18);
      this.rightArm.rotation.set(-0.9 - swing * 0.6, 0, -0.18);
    } else {
      // Tactical weapon-ready two-handed aim posture
      const aimPitch = THREE.MathUtils.clamp(pitch, -0.85, 0.85);
      this.rightArm.rotation.set(-1.35 + aimPitch, 0, -0.06);
      this.leftArm.rotation.set(-1.25 + aimPitch, 0.38, 0.16);
    }
  }
}
