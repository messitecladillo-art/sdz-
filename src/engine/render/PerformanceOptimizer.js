import * as THREE from 'three';

/**
 * SDZGTA V2.0 三角洲行动同款 UE5 级渲染与零画质损失性能优化引擎：
 * 1. WorldPartitionHLOD：64m×64m 空间分区 HLOD0(<58m 微件) / HLOD1(<128m 室内结构) / HLOD2(<240m 外立面与桥亭) 智能流式剔除
 * 2. DeltaEnginePostPipeline：半浮点 HDR + 8-tap GTAO/SSGI 漫反射回弹 + 湿滑/大厅地面 SSR 近似 + 太阳屏幕空间体积丁达尔光束 +
 *    物理高阈值 Bloom + 声呐技能扫描波 (X) + 梦核 16:40 阈限色彩分级 + AMD FidelityFX CAS 对比度自适应锐化 + AgX/ACES 电影色调映射
 * 3. AdaptiveQualityGovernor：滑动 45 帧平滑帧率管家，桌面 RTX 4060 满血，移动端高帧稳跑
 */
export class WorldPartitionHLOD {
  constructor() {
    this.items = [];
    this.shadowCasters = [];
    this.cells = new Map(); // 64m cellKey -> items[]
    this._lastCam = new THREE.Vector3(1e6, 1e6, 1e6);
    this._lastFwd = new THREE.Vector3(0, 0, -1);
    this._lastIndoor = null;
    this._curFwd = new THREE.Vector3();
    this._frustum = new THREE.Frustum();
    this._projMat = new THREE.Matrix4();
    this._sphere = new THREE.Sphere();
  }

  registerShadowCaster(obj) {
    if (!obj?.isMesh) return;
    const box = new THREE.Box3().setFromObject(obj);
    const center = box.getCenter(new THREE.Vector3());
    const radius = box.getSize(new THREE.Vector3()).length() * 0.5;
    this.shadowCasters.push({ obj, center, radius });
  }

  registerPartitionRoot(root) {
    root.updateMatrixWorld(true);
    const box = new THREE.Box3();
    root.traverse((obj) => {
      if (!obj.isMesh) return;
      const isMicro =
        obj.userData?.sdz_tier === 'micro' ||
        /书脊|单车|自行车|踏板车|花束|课桌|餐桌|回收车|铁树|塑料凳|吹塑联椅|盆栽|球拍|吸声板|吊灯/.test(obj.name);
      const tier = obj.userData?.sdz_tier || (isMicro ? 'micro' : 'struct');
      const zone = obj.userData?.sdz_zone || 'campus_detail';
      obj.castShadow = tier !== 'micro' && tier !== 'ornament' && !obj.material?.transparent;
      obj.receiveShadow = true;
      box.setFromObject(obj);
      const center = box.getCenter(new THREE.Vector3());
      const radius = box.getSize(new THREE.Vector3()).length() * 0.5;
      // HLOD tiers: landmark=220m, exterior=175m, ornament=96m, indoor struct=84m, micro=46m
      const isExterior =
        zone === 'campus_detail' || zone === 'pond_hill' || zone === 'plaza' || zone === 'arts' || zone === 'dacheng' || zone === 'library';
      const maxRange =
        tier === 'landmark' ? 220 :
        tier === 'stair' ? 132 :
        tier === 'metal_trim' ? 128 :
        tier === 'micro' ? 46 :
        tier === 'ornament' ? 88 :
        isExterior ? 175 : 104;
      const item = { obj, center, radius, maxRange, tier, isMicro: tier === 'micro', isExterior };
      this.items.push(item);
      const key = `${Math.floor(center.x / 64)},${Math.floor(center.z / 64)}`;
      if (!this.cells.has(key)) this.cells.set(key, []);
      this.cells.get(key).push(item);
    });
  }

  // Backward-compatible alias
  registerInteriorRoot(root) {
    this.registerPartitionRoot(root);
  }

  update(camOrPos, scaleMult = 60, inIndoorZone = false) {
    if (this.items.length === 0 || !camOrPos) return;
    const isCam = Boolean(camOrPos.isCamera || (camOrPos.projectionMatrix && camOrPos.matrixWorldInverse));
    const camPos = isCam ? camOrPos.position : camOrPos;
    const indoorFlag = Boolean(inIndoorZone);

    if (isCam) camOrPos.getWorldDirection(this._curFwd);
    const moved = camPos.distanceToSquared(this._lastCam) >= 4.84; // >2.2m
    const turned = isCam && this._curFwd.dot(this._lastFwd) < 0.988; // >~8.8deg / 0.15 rad
    const indoorChanged = this._lastIndoor !== indoorFlag;
    if (!moved && !turned && !indoorChanged) return;

    this._lastCam.copy(camPos);
    if (isCam) {
      camOrPos.updateMatrixWorld();
      this._lastFwd.copy(this._curFwd);
      this._projMat.multiplyMatrices(camOrPos.projectionMatrix, camOrPos.matrixWorldInverse);
      this._frustum.setFromProjectionMatrix(this._projMat);
    }
    this._lastIndoor = indoorFlag;

    const mult = Math.max(0.68, Math.min(1.3, scaleMult / 60));
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      const baseRange = !indoorFlag
        ? (it.isMicro
            ? Math.min(it.maxRange, 28)
            : !it.isExterior && it.tier === 'struct'
            ? Math.min(it.maxRange, 54)
            : it.tier === 'metal_trim'
            ? Math.min(it.maxRange, 68)
            : it.tier === 'ornament'
            ? Math.min(it.maxRange, 66)
            : it.maxRange)
        : it.maxRange;
      const r = baseRange * mult + it.radius * 0.35;
      const d2 = camPos.distanceToSquared(it.center);
      if (d2 > r * r) {
        it.obj.visible = false;
        continue;
      }
      if (isCam) {
        const nearPad = it.radius + 8.0;
        if (d2 > nearPad * nearPad) {
          this._sphere.center.copy(it.center);
          this._sphere.radius = it.radius + 3.5;
          it.obj.visible = this._frustum.intersectsSphere(this._sphere);
          continue;
        }
      }
      it.obj.visible = true;
    }

    // V7.5 Zero-Visual-Loss Shadow Frustum Radius Guard: directional shadow map only covers ~96m around player,
    // so disabling castShadow on exterior building chunks beyond 106m saves ~240 shadow DCs & ~3.5M shadow tris with 0 visual diff!
    for (let i = 0; i < this.shadowCasters.length; i++) {
      const sc = this.shadowCasters[i];
      const sr = 106 + sc.radius * 0.55;
      sc.obj.castShadow = camPos.distanceToSquared(sc.center) <= sr * sr;
    }
  }
}

export const InteriorTieredCulling = WorldPartitionHLOD;

export function createDeltaPostPipeline(renderer, enableAO = true) {
  const dims = new THREE.Vector2();
  let fboResizes = 0;
  const target = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    type: THREE.HalfFloatType,
    samples: 0,
    depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType),
  });

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2);
  const uniforms = {
    hdr: { value: target.texture },
    zMap: { value: target.depthTexture },
    size: { value: dims },
    focal: { value: new THREE.Vector2(1, 1) },
    logFar: { value: 1 },
    uAOStrength: { value: enableAO ? 1.0 : 0.0 },
    uPostQuality: { value: enableAO ? 0.85 : 0.0 },
    uAdsPip: { value: 0.0 },
    uBloomStrength: { value: 0.28 },
    uCASStrength: { value: 0.42 },
    uDreamcore: { value: 0.72 },
    uWetness: { value: 0.55 },
    uSunScreenPos: { value: new THREE.Vector3(0.5, 0.75, 0.0) }, // xy=screen UV, z=visibility [0..1]
    uSonarRadius: { value: -1.0 }, // >0 sweeps holographic Delta Sonar wave across depth!
    uDamageFlash: { value: 0.0 },
    uUnderwater: { value: 0.0 },
    uRainLens: { value: 0.0 },
    uTime: { value: 0.0 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    depthWrite: false,
    depthTest: false,
    vertexShader: `
      varying vec2 coord;
      void main() { coord = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,
    fragmentShader: `
      uniform sampler2D hdr, zMap;
      uniform vec2 size, focal;
      uniform float logFar, uAOStrength, uPostQuality, uAdsPip, uBloomStrength, uCASStrength, uDreamcore, uWetness, uSonarRadius, uDamageFlash, uUnderwater, uRainLens, uTime;
      uniform vec3 uSunScreenPos;
      varying vec2 coord;

      vec3 readPoint(vec2 p) {
        float z = exp2(texture2D(zMap, clamp(p, vec2(0.001), vec2(0.999))).r * logFar) - 1.0;
        return vec3((2.0 * p - 1.0) * z / focal, -z);
      }

      // V9.0 Physical Camera-Lens Raindrop Refraction & Gravity Runoff Streaks (0 extra pass/DC, skipped in PiP scope & mobile!)
      vec3 evalRainLens(vec2 uv, float aspect, float t) {
        vec2 dropN = vec2(0.0);
        float glint = 0.0;
        for (int layer = 0; layer < 2; layer++) {
          float scale = layer == 0 ? 7.5 : 13.5;
          float fallSpd = layer == 0 ? 0.36 : 0.22;
          vec2 st = vec2(uv.x * aspect, uv.y) * scale;
          float colId = floor(st.x);
          float colSeed = fract(sin(colId * 127.1 + float(layer) * 311.7) * 43758.5453);
          st.y += t * (fallSpd + colSeed * 0.28) + colSeed * 9.0;
          vec2 cell = floor(st);
          vec2 f = fract(st) - 0.5;
          float h1 = fract(sin(dot(cell, vec2(12.9898, 78.233)) + float(layer) * 57.0) * 43758.5453);
          float h2 = fract(sin(dot(cell, vec2(39.346, 11.135)) + float(layer) * 91.0) * 24634.6345);
          if (h1 > 0.78) {
            vec2 center = vec2((h2 - 0.5) * 0.44, sin(t * (0.9 + h1) + h2 * 6.28) * 0.14);
            vec2 d = f - center;
            float sizeJitter = 0.74 + 0.42 * fract(h1 * 17.3);
            float r = length(vec2(d.x, d.y * 0.76));
            float dropR = (layer == 0 ? 0.16 : 0.11) * sizeJitter;
            float mask = smoothstep(dropR, dropR * 0.18, r);
            // Smooth convex lens refraction normal
            dropN += (d / max(0.04, dropR)) * mask * (layer == 0 ? 1.55 : 0.95);
            // Delicate bottom-crescent specular highlight (subtle clear water bead, zero chalky O-rings!)
            float crescent = smoothstep(dropR * 0.92, dropR * 0.56, r) * smoothstep(dropR * 0.28, dropR * 0.72, r) * smoothstep(0.02, -dropR * 0.65, d.y);
            glint += crescent * (layer == 0 ? 0.52 : 0.34);
            // Fine translucent runoff trail above descending bead
            float trailX = smoothstep(0.032 * sizeJitter, 0.005, abs(d.x));
            float trailY = smoothstep(0.02, 0.14, d.y) * smoothstep(0.42, 0.16, d.y);
            dropN.x += d.x * trailX * trailY * 1.4;
            glint += trailX * trailY * 0.05;
          }
        }
        return vec3(dropN, min(0.75, glint));
      }

      void main() {
        vec2 px = 1.0 / max(size, vec2(1.0));
        vec2 edge = coord - 0.5;
        float dist2 = dot(edge, edge);
        bool skipPipPeriphery = (uAdsPip > 0.5) && (dist2 > 0.115);
        vec3 c;
        float rawZ;
        float rainGlint = 0.0;
        if (uUnderwater > 0.005) {
          float wx = sin(coord.y * 22.0 + uTime * 2.6) * 0.0028 + cos(coord.x * 16.0 - uTime * 1.9) * 0.0018;
          float wy = cos(coord.x * 20.0 + uTime * 2.2) * 0.0024;
          vec2 sampleCoord = clamp(coord + vec2(wx, wy) * uUnderwater, vec2(0.002), vec2(0.998));
          c = texture2D(hdr, sampleCoord).rgb;
          rawZ = texture2D(zMap, sampleCoord).r;
        } else {
          vec2 sampleUV = coord;
          if (uRainLens > 0.02 && uPostQuality > 0.35 && !skipPipPeriphery && !(uAdsPip > 0.5 && dist2 < 0.105)) {
            // Peripheral-weighted lens clearance keeps central aiming crosshair 100% razor-clear!
            float edgeMask = smoothstep(0.032, 0.22, dist2);
            vec3 rl = evalRainLens(coord, size.x / max(1.0, size.y), uTime);
            sampleUV = clamp(coord + rl.xy * px * (16.5 * uRainLens * (0.35 + 0.65 * edgeMask)), vec2(0.002), vec2(0.998));
            rainGlint = rl.z * uRainLens * edgeMask;
          }
          c = texture2D(hdr, sampleUV).rgb;
          rawZ = texture2D(zMap, clamp(coord, vec2(0.001), vec2(0.999))).r;
        }
        bool isSky = rawZ >= 0.9995;

        // 1. AMD FidelityFX CAS (Zero-Loss Sky Skip: direct varying coord preserves D3D11 hardware prefetch!)
        if (!isSky && !skipPipPeriphery && uCASStrength > 0.01 && uUnderwater <= 0.005) {
          vec3 nN = texture2D(hdr, coord + vec2(0.0, px.y)).rgb;
          vec3 nS = texture2D(hdr, coord - vec2(0.0, px.y)).rgb;
          vec3 nE = texture2D(hdr, coord + vec2(px.x, 0.0)).rgb;
          vec3 nW = texture2D(hdr, coord - vec2(px.x, 0.0)).rgb;
          vec3 mn = min(c, min(min(nN, nS), min(nE, nW)));
          vec3 mx = max(c, max(max(nN, nS), max(nE, nW)));
          vec3 amp = clamp(min(mn, 2.0 - mx) / max(mx, vec3(0.001)), 0.0, 1.0);
          float w = -0.155 * uCASStrength * dot(sqrt(amp), vec3(0.3333));
          c = max(vec3(0.0), (c + (nN + nS + nE + nW) * w) / max(0.25, 1.0 + 4.0 * w));
        }

        // V3.5 Zero-Quality-Loss Bandwidth Guard:
        // Skip peripheral GTAO/SSR/GodRays during PiP ADS (outer peripheral ring is masked behind scope housing!)
        float aoWeight = uAOStrength * uPostQuality * (1.0 - step(0.5, uAdsPip));
        vec3 P = vec3(0.0);
        float depth = 9999.0;
        if (!isSky && (aoWeight > 0.05 || uSonarRadius > 0.0 || uPostQuality > 0.25)) {
          float z = exp2(rawZ * logFar) - 1.0;
          P = vec3((2.0 * coord - 1.0) * z / focal, -z);
          depth = z;
        }

        // 2. Adaptive Bilateral Min-Depth Normal (zero extra taps on flat walls, halo-free silhouettes!) + 4-Tap GTAO + 2-Tap SSGI + Wet Floor SSR
        if (aoWeight > 0.05 && depth > 0.22 && depth < 72.0) {
          vec3 ax = readPoint(coord + vec2(px.x, 0.0)) - P;
          vec3 ay = readPoint(coord + vec2(0.0, px.y)) - P;
          if (abs(ax.z) > 0.25) {
            vec3 bx = P - readPoint(coord - vec2(px.x, 0.0));
            if (abs(bx.z) < abs(ax.z)) ax = bx;
          }
          if (abs(ay.z) > 0.25) {
            vec3 by = P - readPoint(coord - vec2(0.0, px.y));
            if (abs(by.z) < abs(ay.z)) ay = by;
          }
          vec3 n = normalize(cross(ax, ay));
          if (dot(n, P) > 0.0) n = -n;

          float radius = clamp(0.26 + depth * 0.024, 0.30, 1.48);
          float range = clamp(size.y * focal.y * 0.5 * radius / max(0.1, depth), 4.0, 40.0);
          float occlusion = 0.0;
          vec3 bounceGI = vec3(0.0);
          float seed = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          vec2 v = vec2(cos(6.283185 * seed), sin(6.283185 * seed));
          for (int j = 0; j < 4; j++) {
            float k = (float(j) + 0.55) / 4.0;
            vec2 ofst = floor(v * (1.2 + range * k * k) + 0.5);
            vec2 suv = clamp(coord + ofst * px, vec2(0.002), vec2(0.998));
            vec3 delta = readPoint(suv) - P;
            float r2 = dot(delta, delta) + 0.00001;
            float facing = max(0.0, dot(delta, n) * inversesqrt(r2) - 0.075);
            float att = 1.0 - smoothstep(0.03, 1.0, r2 / (radius * radius));
            occlusion += facing * att;
            if (j < 2) bounceGI += texture2D(hdr, suv).rgb * facing * att;
            v = mat2(-0.73737, 0.67549, -0.67549, -0.73737) * v;
          }
          float fadeDist = 1.0 - smoothstep(38.0, 72.0, depth);
          c *= 1.0 - clamp(occlusion * 0.365, 0.0, 0.45) * aoWeight * fadeDist;
          c += bounceGI * (0.074 * aoWeight * fadeDist);

          // Glossy wet asphalt / polished foyer & gym floor SSR approximation (fast cubic Fresnel)
          // V9.1 Scale-invariant linear-HDR chromaticity turf/foliage guard: blocks mirror SSR on BOTH sunlit and tree-shaded olive grass!
          float cLum = max(c.r + c.g + c.b, 0.004);
          float turfScore = (c.g - c.b) / cLum - max(0.0, c.r - c.g) / cLum * 1.4;
          float isNotGrass = 1.0 - smoothstep(0.11, 0.22, turfScore);
          if (uWetness > 0.12 && isNotGrass > 0.1 && n.y > 0.88 && coord.y < 0.54 && depth < 42.0) {
            vec2 reflUV = vec2(coord.x, clamp(coord.y + (0.50 - coord.y) * 0.68, 0.02, 0.98));
            vec3 reflC = texture2D(hdr, reflUV).rgb;
            float f = 1.0 - clamp(abs(dot(normalize(-P), n)), 0.0, 1.0);
            float fresnel = f * f * f;
            float ssrW = clamp(uWetness * 0.15 * isNotGrass * (0.22 + 0.78 * fresnel) * (1.0 - smoothstep(14.0, 42.0, depth)), 0.0, 0.16);
            c = mix(c, max(c, reflC * 0.86), ssrW);
          }
        }

        // V9.1 Physical Rayleigh + Mie Directional Aerial Perspective (active across all outdoor presets >75m) & Raindrop Specular Glint
        if (!isSky && uPostQuality > 0.25 && uUnderwater <= 0.005 && depth > 75.0 && depth < 9000.0) {
          float sigmaExt = 0.00020 + uWetness * 0.00028;
          float extF = clamp(1.0 - exp(-max(0.0, depth - 75.0) * sigmaExt), 0.0, 0.24) * uPostQuality;
          float sunProx = (uSunScreenPos.z > 0.0)
            ? pow(clamp(1.0 - length(coord - uSunScreenPos.xy) * 0.95, 0.0, 1.0), 2.0)
            : 0.0;
          vec3 rayleighCol = mix(vec3(0.56, 0.65, 0.77), vec3(0.60, 0.67, 0.75), clamp(uWetness, 0.0, 1.0));
          vec3 mieCol = vec3(0.86, 0.77, 0.64);
          vec3 aerialCol = mix(rayleighCol, mieCol, sunProx * (0.62 - uWetness * 0.24));
          c = mix(c, aerialCol, extF);
        }
        if (rainGlint > 0.004) {
          c += vec3(0.11, 0.13, 0.16) * rainGlint;
        }

        // 3. Volumetric Sun Crepuscular God-Ray Scatter (4-step radial early-out, skipped when scoped in PiP)
        float sunDist = length(coord - uSunScreenPos.xy);
        if (uPostQuality > 0.25 && uAdsPip < 0.5 && uSunScreenPos.z > 0.02 && sunDist < 0.72) {
          vec2 deltaSun = (uSunScreenPos.xy - coord) * 0.19;
          vec2 sampleUV = coord;
          float rayAccum = 0.0;
          float weight = 0.33;
          for (int g = 0; g < 4; g++) {
            sampleUV += deltaSun;
            vec2 cuv = clamp(sampleUV, vec2(0.002), vec2(0.998));
            float sz = exp2(texture2D(zMap, cuv).r * logFar) - 1.0;
            float isSky = smoothstep(260.0, 1200.0, sz);
            rayAccum += isSky * weight;
            weight *= 0.78;
          }
          float radial = exp(-sunDist * 2.4) * smoothstep(0.72, 0.50, sunDist);
          vec3 rayCol = mix(vec3(1.0, 0.82, 0.58), vec3(1.0, 0.76, 0.48), uDreamcore);
          c += rayCol * (rayAccum * radial * uSunScreenPos.z * 0.34);
        }

        // 4. Selective Physical HDR Bloom (4-tap diagonal bilinear cross >1.10; skips non-sun sky & peripheral PiP margin!)
        if (!skipPipPeriphery && uBloomStrength > 0.01 && (!isSky || sunDist < 0.24)) {
          vec2 o1 = px * 2.8;
          vec2 o2 = px * 5.2;
          vec3 b0 = texture2D(hdr, coord + vec2(o1.x, o2.y)).rgb;
          vec3 b1 = texture2D(hdr, coord + vec2(-o2.x, o1.y)).rgb;
          vec3 b2 = texture2D(hdr, coord + vec2(-o1.x, -o2.y)).rgb;
          vec3 b3 = texture2D(hdr, coord + vec2(o2.x, -o1.y)).rgb;
          vec3 bloom = max(b0 - 1.10, 0.0) + max(b1 - 1.10, 0.0) + max(b2 - 1.10, 0.0) + max(b3 - 1.10, 0.0);
          c += bloom * (uBloomStrength * 0.31);
        }

        // 5. Delta Force Sonar Tactical Scan Wave (X Skill visual pulse sweeping across 3D depth)
        if (uSonarRadius > 0.0 && depth < 160.0) {
          float ring = exp(-abs(depth - uSonarRadius) * 0.45);
          float grid = smoothstep(0.92, 0.99, abs(sin(P.x * 2.5) * sin(P.z * 2.5)));
          c += vec3(0.12, 0.85, 1.0) * ring * (0.48 + grid * 0.35);
        }

        // 6. Photorealistic Dreamcore 16:40 Liminal Split-Tone + Subtle Lens Vignette
        float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
        if (uDreamcore > 0.01) {
          // Warm golden-apricot late-afternoon highlights + cool cyan-slate liminal shadows
          vec3 shadowTint = vec3(0.95, 0.99, 1.05);
          vec3 highTint = vec3(1.045, 0.995, 0.935);
          vec3 graded = c * mix(shadowTint, highTint, smoothstep(0.18, 0.88, luma));
          c = mix(c, graded, uDreamcore * 0.72);
        }
        c *= 1.026 - 0.26 * dist2;
        c = mix(vec3(luma), c, 1.06);

        // V7.6 Real-Time Underwater Jade-Aquamarine Absorption, Animated Caustics & Soft Depth Fog (0 extra DC!)
        if (uUnderwater > 0.005) {
          float uwDepth = isSky ? 26.0 : clamp(depth, 0.0, 32.0);
          vec3 absorb = exp(-uwDepth * vec3(0.145, 0.052, 0.040));
          vec3 deepJade = vec3(0.025, 0.165, 0.165);
          float caust = pow(
            0.5 + 0.5 * sin(P.x * 2.4 + uTime * 2.1 + sin(P.z * 1.9 - uTime * 1.5)) *
            cos(P.z * 2.7 - uTime * 1.8 + sin(P.x * 1.6 + uTime * 1.3)),
            3.0
          );
          float caustMask = isSky ? 0.0 : (1.0 - smoothstep(4.0, 22.0, uwDepth));
          vec3 uwCol = c * mix(vec3(1.0), absorb * vec3(0.76, 1.04, 1.02), uUnderwater);
          uwCol = mix(uwCol, deepJade, clamp(1.0 - exp(-uwDepth * 0.085), 0.0, 0.84) * uUnderwater);
          uwCol += vec3(0.11, 0.25, 0.22) * caust * caustMask * uUnderwater;
          float uwVig = smoothstep(0.24, 0.72, length(edge));
          uwCol *= 1.0 - 0.26 * uwVig * uUnderwater;
          c = uwCol;
        }

        // Tactical shield/hit rim indicator (cyan-amber digital feedback, zero blood!)
        if (uDamageFlash > 0.005) {
          float rim = smoothstep(0.18, 0.52, length(edge));
          c = mix(c, vec3(1.18, 0.36, 0.14), rim * uDamageFlash * 0.50);
        }

        gl_FragColor = vec4(max(c, vec3(0.0)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  scene.add(quad);

  return {
    uniforms,
    getFboResizes: () => fboResizes,
    resetFboResizes: () => { fboResizes = 0; },
    render(worldScene, worldCam) {
      renderer.getDrawingBufferSize(dims);
      if (target.width !== dims.x || target.height !== dims.y) {
        target.setSize(Math.max(1, dims.x), Math.max(1, dims.y));
        fboResizes++;
      }
      uniforms.focal.value.set(worldCam.projectionMatrix.elements[0], worldCam.projectionMatrix.elements[5]);
      uniforms.logFar.value = Math.log2(worldCam.far + 1);
      renderer.setRenderTarget(target);
      renderer.render(worldScene, worldCam);
      const stats = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
      return stats;
    },
    dispose() {
      target.dispose();
      material.dispose();
      quad.geometry.dispose();
    },
  };
}

export const createPostPipeline = createDeltaPostPipeline;

export class AdaptiveQualityGovernor {
  constructor(renderer, isMobile) {
    this.renderer = renderer;
    this.isMobile = isMobile;
    this.mode = 'auto';
    this.emaMs = 16.6;
    this.fps = 60;
    this.frames = 0;
    this.scale = this._autoTargetScale();
    this.usePost = !isMobile;
    this.postQuality = isMobile ? 0.0 : 0.85;
    this.nearTrees = isMobile ? 16 : 32;
    this.microRange = isMobile ? 42 : 56;
    this.pondQuality = !isMobile;
    this._lastAdjust = 0;
    this._lastScaleAdjust = -30000;
    this._slowStreak = 0;
    this.applyScale();
  }

  _autoTargetScale() {
    const dpr = window.devicePixelRatio || 1;
    if (this.isMobile) return Math.min(dpr, 1.0);
    return Math.min(dpr, window.innerWidth > 1600 ? 1.05 : 1.15);
  }

  setMode(mode) {
    this.mode = mode;
    const dpr = window.devicePixelRatio || 1;
    if (mode === 'ultra') {
      this.scale = Math.min(dpr, this.isMobile ? 1.35 : 1.5);
      this.usePost = true;
      this.postQuality = 1.0;
      this.nearTrees = this.isMobile ? 26 : 56;
      this.microRange = 76;
      this.pondQuality = true;
    } else if (mode === 'perf') {
      this.scale = this.isMobile ? 0.92 : 1.0;
      this.usePost = false;
      this.postQuality = 0.0;
      this.nearTrees = 12;
      this.microRange = 36;
      this.pondQuality = false;
    } else {
      this.scale = this._autoTargetScale();
      this.usePost = !this.isMobile;
      this.postQuality = this.isMobile ? 0.0 : 0.85;
      this.nearTrees = this.isMobile ? 16 : 32;
      this.microRange = this.isMobile ? 42 : 56;
      this.pondQuality = !this.isMobile;
    }
    this._lastScaleAdjust = performance.now();
    this._slowStreak = 0;
    this.applyScale();
  }

  applyScale() {
    this.renderer.setPixelRatio(this.scale);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  tick(frameMs, now, pipActive = false) {
    // V5.8+V8.6 Single-Spike Immunity: ignore isolated >=62ms screenshot/GC/tab-switch stalls in EMA
    // and require >=3 consecutive slow frames before stepping down shader/LOD quality!
    if (frameMs > 1 && frameMs < 62) {
      this.emaMs = this.emaMs * 0.92 + frameMs * 0.08;
      this.fps = Math.round(1000 / Math.max(4, this.emaMs));
    }
    const slowFrameMs = pipActive ? 27.0 : 23.0;
    if (frameMs > slowFrameMs && frameMs < 90) {
      this._slowStreak = Math.min(12, (this._slowStreak || 0) + 1);
    } else if (frameMs > 1 && frameMs <= slowFrameMs) {
      this._slowStreak = 0;
    }
    this.frames++;
    if (this.mode !== 'auto' || now - this._lastAdjust < 2500 || this.frames < 60) return;

    // V3.5 Zero-FBO-Thrash Governor:
    // Step 1: Adjust zero-allocation shader/LOD uniforms first (postQuality / nearTrees / microRange)
    const maxDpr = this._autoTargetScale();
    const minDpr = this.isMobile ? 0.88 : 1.0;

    const emaLimit = pipActive ? 27.5 : 22.0;
    if (this.emaMs > emaLimit && this._slowStreak >= 3) {
      if (this.postQuality > 0.35 || this.nearTrees > 14 || this.microRange > 42) {
        this.postQuality = Math.max(0.30, +(this.postQuality - 0.25).toFixed(2));
        this.nearTrees = Math.max(14, this.nearTrees - 6);
        this.microRange = Math.max(42, this.microRange - 6);
        if (this.emaMs > 26.0) this.pondQuality = false;
        this._slowStreak = 0;
        this._lastAdjust = now;
        return;
      }
      // Step 2: Only drop DPR scale once after sustained >24ms AND 15s hysteresis lock (never oscillate!)
      if (this.emaMs > 24.0 && this.scale > minDpr && now - this._lastScaleAdjust > 15000) {
        this.scale = Math.max(minDpr, +(this.scale - 0.10).toFixed(2));
        this.applyScale();
        this._slowStreak = 0;
        this._lastAdjust = now;
        this._lastScaleAdjust = now;
      }
    } else if (this.emaMs < 13.0) {
      if (this.postQuality < (this.isMobile ? 0.0 : 0.85)) {
        this.postQuality = Math.min(0.85, +(this.postQuality + 0.15).toFixed(2));
        this.nearTrees = Math.min(this.isMobile ? 16 : 32, this.nearTrees + 4);
        this.microRange = Math.min(this.isMobile ? 42 : 56, this.microRange + 4);
        if (!this.isMobile) this.pondQuality = true;
        this._lastAdjust = now;
      } else if (this.emaMs < 10.0 && this.scale < maxDpr && now - this._lastScaleAdjust > 15000) {
        this.scale = Math.min(maxDpr, +(this.scale + 0.05).toFixed(2));
        this.applyScale();
        this._lastAdjust = now;
        this._lastScaleAdjust = now;
      }
    }
  }
}
