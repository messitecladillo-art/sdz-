import * as THREE from 'three';

// A single image of the reflected scene can be reused as the water ripples.
export function makePond(root,clock){
 let surface;
 root.traverse(o=>{if(o.isMesh&&o.material?.name?.includes('375845'))surface=o;});
 if(!surface)return {update:()=>false,dispose:()=>{}};
 const mirror=new THREE.PerspectiveCamera(),matrix=new THREE.Matrix4(),dir=new THREE.Vector3(),up=new THREE.Vector3();
 const target=new THREE.WebGLRenderTarget(1,1,{depthBuffer:true,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
 const mat=surface.material.clone();
 surface.material=mat;surface.castShadow=false;mat.metalness=.02;mat.roughness=.3;
 const visible={value:0},waterY=-1.194;
 const refPoint=new THREE.Vector3(),look=new THREE.Quaternion(),lastProjection=new THREE.Matrix4();
 const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-waterY);
 const clip=new THREE.Vector4(),q=new THREE.Vector4();
 const frustum=new THREE.Frustum(),vp=new THREE.Matrix4();
 if(!surface.geometry.boundingBox)surface.geometry.computeBoundingBox();
 const bounds=surface.geometry.boundingBox.clone().applyMatrix4(surface.matrixWorld);
 let hasImage=false;
 mat.customProgramCacheKey=()=> 'yan-pond-24';
 mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{uWaterTime:clock,uRefl:{value:target.texture},uReflMat:{value:matrix},uBlend:visible});
   shader.vertexShader='varying vec3 vWave;\n'+shader.vertexShader.replace('#include <project_vertex>',
    '#include <project_vertex>\nvWave=(modelMatrix*vec4(transformed,1.)).xyz;');
   shader.fragmentShader=`varying vec3 vWave;
     uniform mat4 uReflMat;
     uniform sampler2D uRefl;
     uniform float uWaterTime;
     uniform float uBlend;
     float ripples(vec2 p,float t){
       return sin(p.x*.97+p.y*5.11-t*1.42+sin(p.x*.86+t*.57)*1.45)
         +.57*sin(p.y*10.7-p.x*3.14+t*1.4+sin(p.y*1.2-p.x*.33))
         +.32*sin(p.y*20.8+p.x*2.15-t*1.79);
     }
     `+shader.fragmentShader.replace('#include <opaque_fragment>',
     `vec2 p=vWave.xz;
      float t=uWaterTime;
      float dist=length(cameraPosition-vWave);
      vec2 slope=vec2(ripples(p,t),ripples(p.yx*.87,t+.35));
      vec4 ref=uReflMat*vec4(vWave,1.);
      vec2 source=ref.xy/max(.0001,ref.w)*.5+.5;
      float fade=1.-smoothstep(22.,114.,dist);
      vec2 uv=clamp(source+slope*(.0016+.0039*fade),vec2(.001),vec2(.999));
      vec3 reflection=texture2D(uRefl,uv).rgb;
      float fr=pow(1.-clamp(normalize(cameraPosition-vWave).y,0.,1.),3.);
      float blend=(.21+.54*fr)*uBlend;
      vec3 jade=outgoingLight*vec3(.76,.96,.86)+vec3(.008,.019,.014);
      outgoingLight=mix(jade,reflection*vec3(.86,.97,.91),blend)+vec3(.006,.009,.007)*(slope.x+slope.y)*fade;
      #include <opaque_fragment>`);
 };
 function update(renderer,scene,cam,now,enabled,force,visibility){
   if(!enabled||cam.position.y<waterY+.24){
     visible.value=0;hasImage=false;return false;
   }
   cam.updateMatrixWorld();
   frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
   if(!frustum.intersectsBox(bounds)){hasImage=false;visible.value=0;return false;}
   visible.value=1;
   if(hasImage&&!force){
     if(refPoint.equals(cam.position)&&look.equals(cam.quaternion)&&lastProjection.equals(cam.projectionMatrix)
       &&target.width===renderer.domElement.width&&target.height===renderer.domElement.height)return true;
   }
   target.setSize(renderer.domElement.width,renderer.domElement.height);lastProjection.copy(cam.projectionMatrix);refPoint.copy(cam.position);look.copy(cam.quaternion);
   mirror.position.copy(cam.position);mirror.position.y=2*waterY-cam.position.y;
   cam.getWorldDirection(dir);dir.y*=-1;
   up.set(0,1,0).applyQuaternion(cam.quaternion);up.y*=-1;
   mirror.up.copy(up).negate();mirror.lookAt(dir.add(mirror.position));
   mirror.far=cam.far;mirror.near=cam.near;mirror.updateMatrixWorld();mirror.projectionMatrix.copy(cam.projectionMatrix);
   matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
   const p=plane.clone().applyMatrix4(mirror.matrixWorldInverse);
   clip.set(p.normal.x,p.normal.y,p.normal.z,p.constant);
   const a=mirror.projectionMatrix.elements;
   q.set((Math.sign(clip.x)+a[8])/a[0],(Math.sign(clip.y)+a[9])/a[5],-1,(1+a[10])/a[14]);
   clip.multiplyScalar(2/clip.dot(q));a[2]=clip.x;a[6]=clip.y;a[10]=clip.z+1-.00012;a[14]=clip.w;
   mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
   const old=renderer.getRenderTarget(),sh=renderer.shadowMap.needsUpdate;
   surface.visible=false;renderer.shadowMap.needsUpdate=false;
   try{
     const draw=()=>{renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,mirror);};
     if(visibility)visibility.renderMirror(mirror,cam,draw);
     else draw();
     hasImage=true;
   }finally{
     renderer.setRenderTarget(old);renderer.shadowMap.needsUpdate=sh;surface.visible=true;
   }
   return true;
 }
 return {update,dispose(){target.dispose();mat.dispose();}};
}
