import * as THREE from 'three';

/**
 * PUBG 对标真实弹道武器参数与高精度多部件 PBR 枪模工厂
 */
export const WEAPON_DEFS = {
  qbz191: {
    id: 'qbz191',
    slot: 1,
    name: 'QBZ-191 突击步枪',
    caliber: '5.56×45mm',
    category: 'AR',
    damage: 41,
    headMult: 2.35,
    rpm: 750,
    magSize: 30,
    reserveMax: 180,
    reloadTime: 1.9,
    muzzleVel: 880,
    gravityScale: 1.0,
    spreadHip: 0.022,
    spreadAds: 0.0022,
    recoilPitch: 0.0155,
    recoilYaw: 0.0045,
    auto: true,
    optic: '4x',
    adsFov: 32,
    pellets: 1,
    bodyColor: 0x2a2f35,
    accentColor: 0x454d54,
  },
  akm: {
    id: 'akm',
    slot: 2,
    name: 'AKM 重型突击步枪',
    caliber: '7.62×39mm',
    category: 'AR',
    damage: 49,
    headMult: 2.35,
    rpm: 600,
    magSize: 30,
    reserveMax: 150,
    reloadTime: 2.25,
    muzzleVel: 715,
    gravityScale: 1.15,
    spreadHip: 0.028,
    spreadAds: 0.0032,
    recoilPitch: 0.0235,
    recoilYaw: 0.0082,
    auto: true,
    optic: 'reddot',
    adsFov: 52,
    pellets: 1,
    bodyColor: 0x262628,
    accentColor: 0x7c4a2b,
  },
  awm: {
    id: 'awm',
    slot: 3,
    name: 'AWM 栓动狙击步枪',
    caliber: '.300 Win Mag',
    category: 'SR',
    damage: 108,
    headMult: 2.5,
    rpm: 38,
    magSize: 5,
    reserveMax: 30,
    reloadTime: 2.8,
    muzzleVel: 960,
    gravityScale: 0.9,
    spreadHip: 0.055,
    spreadAds: 0.0003,
    recoilPitch: 0.052,
    recoilYaw: 0.006,
    auto: false,
    optic: '8x',
    adsFov: 14,
    pellets: 1,
    bodyColor: 0x424d39,
    accentColor: 0x1e2226,
  },
  s12k: {
    id: 's12k',
    slot: 4,
    name: 'S12K 战术霰弹枪',
    caliber: '12 Gauge',
    category: 'SG',
    damage: 22,
    headMult: 1.65,
    rpm: 240,
    magSize: 8,
    reserveMax: 48,
    reloadTime: 2.35,
    muzzleVel: 420,
    gravityScale: 1.4,
    spreadHip: 0.058,
    spreadAds: 0.036,
    recoilPitch: 0.044,
    recoilYaw: 0.014,
    auto: false,
    optic: 'holo',
    adsFov: 56,
    pellets: 9,
    bodyColor: 0x222529,
    accentColor: 0x3b4046,
  },
  mp5k: {
    id: 'mp5k',
    slot: 5,
    name: 'MP5K 冲锋枪',
    caliber: '9×19mm',
    category: 'SMG',
    damage: 31,
    headMult: 2.0,
    rpm: 900,
    magSize: 35,
    reserveMax: 210,
    reloadTime: 1.6,
    muzzleVel: 480,
    gravityScale: 1.25,
    spreadHip: 0.015,
    spreadAds: 0.0038,
    recoilPitch: 0.0105,
    recoilYaw: 0.0052,
    auto: true,
    optic: 'holo',
    adsFov: 54,
    pellets: 1,
    bodyColor: 0x1f2328,
    accentColor: 0x39414a,
  },
};

export const WEAPON_LIST = Object.values(WEAPON_DEFS);

export const THROWABLE_DEFS = [
  { id: 'frag', name: '脉冲破片雷', color: 0xff9438, fuse: 2.3, radius: 9.5, damage: 115 },
  { id: 'smoke', name: '体积烟雾弹', color: 0x9fb8c7, fuse: 1.6, radius: 6.5, damage: 0 },
  { id: 'stun', name: '战术震爆弹', color: 0x45e6ff, fuse: 1.5, radius: 8.5, damage: 22 },
];

/**
 * 构建真实分件 PBR 枪械模型（机匣/护木/枪管/弹匣/枪托/光学瞄具），支持第一人称视模与第三人称持枪共用
 */
export function buildWeaponMesh(weaponId) {
  const def = WEAPON_DEFS[weaponId] || WEAPON_DEFS.qbz191;
  const g = new THREE.Group();
  const darkMetal = new THREE.MeshStandardMaterial({ color: def.bodyColor, metalness: 0.68, roughness: 0.36 });
  const accentMat = new THREE.MeshStandardMaterial({ color: def.accentColor, metalness: 0.25, roughness: 0.58 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x1a1d20, metalness: 0.82, roughness: 0.28 });
  const lensMat = new THREE.MeshStandardMaterial({ color: 0x38d9ff, emissive: 0x158fb5, emissiveIntensity: 0.7, roughness: 0.12, metalness: 0.2 });

  const isSniper = def.id === 'awm';
  const isSmg = def.id === 'mp5k';
  const bodyLen = isSniper ? 0.56 : isSmg ? 0.28 : 0.42;
  const barrelLen = isSniper ? 0.52 : isSmg ? 0.16 : 0.32;

  // Receiver
  const rec = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.088, bodyLen), darkMetal);
  rec.position.set(0, 0, 0);
  g.add(rec);

  // Handguard / Rail
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.068, barrelLen * 0.72), accentMat);
  rail.position.set(0, 0.006, -bodyLen * 0.5 - barrelLen * 0.3);
  g.add(rail);

  // Barrel & muzzle brake
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, barrelLen, 8), steelMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.018, -bodyLen * 0.5 - barrelLen * 0.55);
  g.add(barrel);

  const brake = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.016, 0.055, 8), steelMat);
  brake.rotation.x = Math.PI / 2;
  brake.position.set(0, 0.018, -bodyLen * 0.5 - barrelLen - 0.02);
  g.add(brake);

  // Stock
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.095, isSmg ? 0.16 : 0.24), accentMat);
  stock.position.set(0, -0.018, bodyLen * 0.5 + (isSmg ? 0.07 : 0.11));
  g.add(stock);

  // Pistol grip
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.11, 0.048), steelMat);
  grip.position.set(0, -0.078, bodyLen * 0.24);
  grip.rotation.x = 0.28;
  g.add(grip);

  // Magazine
  const magH = isSniper ? 0.09 : def.id === 's12k' ? 0.18 : 0.165;
  const mag = new THREE.Mesh(new THREE.BoxGeometry(0.032, magH, 0.062), def.id === 'akm' ? accentMat : steelMat);
  mag.position.set(0, -0.095, -0.05);
  mag.rotation.x = def.id === 'akm' ? -0.22 : -0.08;
  g.add(mag);

  // Optic scope (8x long scope for AWM, 4x ACOG for QBZ, Holo/RedDot for others)
  if (isSniper || def.optic === '4x') {
    const scopeLen = isSniper ? 0.30 : 0.16;
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.021, scopeLen, 12), steelMat);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.072, -0.03);
    g.add(scope);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.02, 10), lensMat);
    lens.position.set(0, 0.072, -0.03 + scopeLen * 0.505);
    g.add(lens);
  } else {
    // Open-frame see-through Holographic / Red-Dot sight (zero solid box blocking ADS!)
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.012, 0.072), steelMat);
    base.position.set(0, 0.048, -0.02);
    g.add(base);
    for (const sx of [-0.019, 0.019]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.036, 0.056), steelMat);
      side.position.set(sx, 0.071, -0.02);
      g.add(side);
    }
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.005, 0.056), steelMat);
    topBar.position.set(0, 0.090, -0.02);
    g.add(topBar);
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.034, 0.032),
      new THREE.MeshBasicMaterial({ color: 0x62d6ff, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
    );
    glass.position.set(0, 0.071, -0.02);
    g.add(glass);
    const dot = new THREE.Mesh(
      new THREE.CircleGeometry(0.0028, 10),
      new THREE.MeshBasicMaterial({ color: 0xff2b2b, side: THREE.DoubleSide })
    );
    dot.position.set(0, 0.071, -0.022);
    g.add(dot);
  }

  g.userData.muzzleZ = -bodyLen * 0.5 - barrelLen - 0.05;
  return g;
}
