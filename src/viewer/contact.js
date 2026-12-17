import * as THREE from 'three';

// Short-range ambient occlusion from the same log depth used for the street
// view. No extra pass over the model. Skip the pass on slower devices.
export function makeContact(renderer){
 const dims=new THREE.Vector2();
 const target=new THREE.WebGLRenderTarget(1,1,{
   minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,type:THREE.HalfFloatType,
   samples:Math.min(4,renderer.capabilities.maxSamples),
   depthTexture:new THREE.DepthTexture(1,1,THREE.UnsignedIntType)
 });
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,0,2);
 const uniforms={
  hdr:{value:target.texture},zMap:{value:target.depthTexture},
  size:{value:dims},focal:{value:new THREE.Vector2()},logFar:{value:1}
 };
 const material=new THREE.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,
  vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform sampler2D hdr,zMap;
    uniform vec2 size,focal;
    uniform float logFar;
    varying vec2 coord;
    vec3 readPoint(vec2 p){
      float z=exp2(texture2D(zMap,p).r*logFar)-1.;
      return vec3((2.*p-1.)*z/focal,-z);
    }
    void main(){
      vec3 c=texture2D(hdr,coord).rgb;
      vec3 P=readPoint(coord);
      float depth=-P.z;
      if(depth<90.){
        vec2 px=1./size;
        vec3 a=readPoint(coord+vec2(px.x,0.))-P,b=P-readPoint(coord-vec2(px.x,0.));
        vec3 d=readPoint(coord+vec2(0.,px.y))-P,e=P-readPoint(coord-vec2(0.,px.y));
        vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(d.z)<abs(e.z)?d:e));
        if(dot(n,P)>0.)n=-n;
        float radius=clamp(.23+depth*.023,.29,1.48);
        float range=clamp(size.y*focal.y*.5*radius/max(.1,depth),4.,55.);
        float occlusion=0.;
        float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        vec2 v=vec2(cos(6.283185*seed),sin(6.283185*seed));
        for(int j=0;j<16;j++){
          float k=(float(j)+.55)/16.;
          vec2 ofst=round(v*(1.14+range*k*k));
          vec3 delta=readPoint(coord+ofst*px)-P;
          float r2=dot(delta,delta)+.000001;
          float facing=max(0.,dot(delta,n)*inversesqrt(r2)-.075);
          occlusion+=facing*(1.-smoothstep(.03,1.,r2/(radius*radius)));
          v=mat2(-.73737,.67549,-.67549,-.73737)*v;
        }
        c*=1.-clamp(occlusion*.117,0.,.46)*(1.-smoothstep(45.,90.,depth));
      }
      vec2 edge=coord-.5;
      c*=1.035-.32*dot(edge,edge);
      c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.058);
      gl_FragColor=vec4(max(c,vec3(0.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 });
 const screen=new THREE.Mesh(new THREE.PlaneGeometry(2,2),material);screen.frustumCulled=false;scene.add(screen);
 return function draw(world,cam){
   renderer.getDrawingBufferSize(dims);
   if(target.width!==dims.x||target.height!==dims.y)target.setSize(dims.x,dims.y);
   uniforms.focal.value.set(cam.projectionMatrix.elements[0],cam.projectionMatrix.elements[5]);
   uniforms.logFar.value=Math.log2(cam.far+1);
   renderer.setRenderTarget(target);renderer.render(world,cam);
   const {calls,triangles}=renderer.info.render;
   renderer.setRenderTarget(null);renderer.render(scene,camera);
   return {calls,triangles};
 };
}
