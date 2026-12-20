import * as THREE from 'three';
import { WATER_Y, POND_BOUNDS } from '../CampusCoords.js';

/**
 * 砚池实时斜截视锥平面镜反射 + 多频碧波 + 动态快艇尾流/子弹落水扩散波纹
 */
export function makeCampusPond(root, clockUniform, isMobile = false) {
  let surface = null;
  root.traverse((o) => {
    if (o.isMesh && o.material?.name?.includes('375845')) surface = o;
  });
  if (!surface) return { update: () => false, addRipple: () => {}, dispose: () => {} };

  const mirror = new THREE.PerspectiveCamera();
  const matrix = new THREE.Matrix4();
  const dir = new THREE.Vector3();
  const up = new THREE.Vector3();
  const rw = isMobile ? 256 : 512;
  const rh = isMobile ? 144 : 288;
  const target = new THREE.WebGLRenderTarget(rw, rh, {
    depthBuffer: true,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  });

  const mat = surface.material.clone();
  surface.material = mat;
  surface.castShadow = false;
  mat.metalness = 0.02;
  mat.roughness = 0.26;
  mat.side = THREE.DoubleSide;

  const visible = { value: 0 };
  const ripples = [
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
  ];
  let rippleCursor = 0;

  const refPoint = new THREE.Vector3();
  const look = new THREE.Quaternion();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -WATER_Y);
  const mirrorPlane = new THREE.Plane();
  const clip = new THREE.Vector4();
  const q = new THREE.Vector4();
  const frustum = new THREE.Frustum();
  const vp = new THREE.Matrix4();
  const bounds = new THREE.Box3(
    new THREE.Vector3(POND_BOUNDS.minX, WATER_Y - 0.12, POND_BOUNDS.minZ),
    new THREE.Vector3(POND_BOUNDS.maxX, WATER_Y + 0.12, POND_BOUNDS.maxZ)
  );
  let last = -1000, oldFov = -1, hasImage = false;

  mat.customProgramCacheKey = () => 'sdzgta-yan-pond-v2';
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      uWaterTime: clockUniform,
      uRefl: { value: target.texture },
      uReflMat: { value: matrix },
      uBlend: visible,
      uRipples: { value: ripples },
    });
    shader.vertexShader = 'varying vec3 vWave;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nvWave=(modelMatrix*vec4(transformed,1.)).xyz;'
    );
    shader.fragmentShader = `
      varying vec3 vWave;
      uniform mat4 uReflMat;
      uniform sampler2D uRefl;
      uniform float uWaterTime;
      uniform float uBlend;
      uniform vec4 uRipples[4];
      float ripples(vec2 p, float t){
        return sin(p.x*.97+p.y*5.11-t*1.42+sin(p.x*.86+t*.57)*1.45)
          +.57*sin(p.y*10.7-p.x*3.14+t*1.4+sin(p.y*1.2-p.x*.33))
          +.32*sin(p.y*20.8+p.x*2.15-t*1.79);
      }
    ` + shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `vec2 p=vWave.xz;
       float t=uWaterTime;
       float dist=length(cameraPosition-vWave);
       vec2 slope=vec2(ripples(p,t),ripples(p.yx*.87,t+.35));
       float wakeFoam=0.0;
       for(int ri=0;ri<4;ri++){
         vec4 rp=uRipples[ri];
         float age=t-rp.z;
         if(age>0.0 && age<3.5){
           vec2 d=p-rp.xy;
           float r=length(d);
           float waveR=age*5.2;
           float ring=exp(-abs(r-waveR)*1.8)*exp(-age*0.95)*rp.w;
           slope+=(d/max(0.05,r))*sin((r-waveR)*8.0)*ring*2.4;
           wakeFoam+=ring*0.42;
         }
       }
       vec4 ref=uReflMat*vec4(vWave,1.);
       vec2 source=ref.xy/max(.0001,ref.w)*.5+.5;
       float fade=1.-smoothstep(24.,125.,dist);
       vec2 uv=clamp(source+slope*(.0016+.0040*fade),vec2(.001),vec2(.999));
       vec3 reflection=texture2D(uRefl,uv).rgb;
       float fr=pow(1.-clamp(normalize(cameraPosition-vWave).y,0.,1.),3.);
       float blend=(.23+.56*fr)*uBlend;
       vec3 jade=outgoingLight*vec3(.76,.96,.86)+vec3(.008,.019,.014);
       if(!gl_FrontFacing){
         float snell=smoothstep(0.18,0.88,abs(normalize(cameraPosition-vWave).y));
         vec3 underTint=mix(vec3(0.05,0.24,0.22),vec3(0.42,0.72,0.68),snell);
         outgoingLight=underTint+vec3(0.03,0.06,0.05)*(slope.x+slope.y)+vec3(0.28,0.42,0.40)*min(0.45,wakeFoam);
       }else{
         outgoingLight=mix(jade,reflection*vec3(.88,.98,.92),blend)+vec3(.006,.009,.007)*(slope.x+slope.y)*fade+vec3(0.45,0.52,0.50)*min(0.6,wakeFoam);
       }
       #include <opaque_fragment>`
    );
  };

  function addRipple(wx, wz, strength = 1.0) {
    ripples[rippleCursor].set(wx, wz, clockUniform.value, strength);
    rippleCursor = (rippleCursor + 1) & 3;
  }

  function update(renderer, scene, cam, now, enabled, force, quality, skipForPip = false) {
    if (skipForPip) {
      // Reuse previous pond reflection texture during PiP ADS (eliminates 3rd full-scene pass!)
      return hasImage;
    }
    if (!enabled || cam.position.y < WATER_Y + 0.18 || cam.position.y > 160 || bounds.distanceToPoint(cam.position) > (quality ? 68 : 42)) {
      visible.value = 0;
      hasImage = false;
      return false;
    }
    cam.updateMatrixWorld();
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    if (!frustum.intersectsBox(bounds)) {
      hasImage = false;
      visible.value = 0;
      return false;
    }
    visible.value = 1;
    const interval = quality ? 80 : 140;
    if (hasImage && !force) {
      if (now - last < interval) return true;
      if (refPoint.distanceToSquared(cam.position) < 0.002 && look.angleTo(cam.quaternion) < 0.002 && oldFov === cam.fov) return true;
    }
    hasImage = true;
    last = now;
    oldFov = cam.fov;
    refPoint.copy(cam.position);
    look.copy(cam.quaternion);

    mirror.position.copy(cam.position);
    mirror.position.y = 2 * WATER_Y - cam.position.y;
    cam.getWorldDirection(dir);
    dir.y *= -1;
    up.set(0, 1, 0).applyQuaternion(cam.quaternion);
    up.y *= -1;
    mirror.up.copy(up).negate();
    mirror.lookAt(dir.add(mirror.position));
    mirror.far = Math.min(cam.far, 300);
    mirror.near = cam.near;
    mirror.updateMatrixWorld();
    mirror.projectionMatrix.copy(cam.projectionMatrix);
    matrix.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);

    mirrorPlane.copy(plane).applyMatrix4(mirror.matrixWorldInverse);
    clip.set(mirrorPlane.normal.x, mirrorPlane.normal.y, mirrorPlane.normal.z, mirrorPlane.constant);
    const a = mirror.projectionMatrix.elements;
    q.set((Math.sign(clip.x) + a[8]) / a[0], (Math.sign(clip.y) + a[9]) / a[5], -1, (1 + a[10]) / a[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    a[2] = clip.x; a[6] = clip.y; a[10] = clip.z + 1 - 0.00012; a[14] = clip.w;
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();

    const old = renderer.getRenderTarget();
    const sh = renderer.shadowMap.needsUpdate;
    surface.visible = false;
    renderer.shadowMap.needsUpdate = false;
    try {
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene, mirror);
    } finally {
      renderer.setRenderTarget(old);
      renderer.shadowMap.needsUpdate = sh;
      surface.visible = true;
    }
    return true;
  }

  return {
    update,
    addRipple,
    dispose() {
      target.dispose();
      mat.dispose();
    },
  };
}
