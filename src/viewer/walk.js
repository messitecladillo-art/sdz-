import * as THREE from 'three';
import {createShots,lxClimb,walkRoutes} from './shots7.js';
const $=id=>document.getElementById(id);
const clamp=THREE.MathUtils.clamp,deg=THREE.MathUtils.degToRad;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const touch=matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints>0;
const stops=[
 ['新民西路 · 南门',120.88,393.1,124.27,370.8,.143],
 ['万里澄澈坊',115.9,341.6,93.6,337,.077],
 ['笔架山',80.1,253.1,79,274,.27],
 ['砚池 · 双桥',83.3,239.3,97.65,246.3,-.045],
 ['来秀楼',147.1,239.7,132.9,214.1,.205],
 ['操场与钟楼',193.1,175.3,139.3,154.7,.07],
 ['国际部',133.55,304.5,162.8,306.6,.143],
 ['校史陈列室',58.5,168.7,57.1,150.6,.064],
 ['北苑 · 学生食堂',106.3,119.35,89.1,119.7,.218],
 ['东区 · 体育馆',222.2,165,277.5,159.7,.094],
 ['北门内',143.5,67,143.5,45,.036],
 ['大成楼 · 中庭',71.1,204.27,55.9,187.8,.39],
 ['篮球场',220.8,266.9,233,247,.045],
 ['孔子像',77.6,334.2,64.6,332.68,.103]
];
function area(x,y){
 if(y>366&&x<154)return '新民西路 · 南门';
 if(x>277&&y<138)return '东宿舍';
 if(x<106&&y>55&&y<105||x<53&&y>=105&&y<122)return '宿舍区';
 if(x>108&&x<146&&y>87&&y<119)return '成达楼';
 if(x>143&&x<199&&y>222&&y<273)return '文昌楼';
 if(x>152&&x<176&&y>307&&y<341)return '濂溪楼';
 if(x>172&&x<223&&y>287&&y<329)return '音美教学区';
 if(x>=99&&x<139&&y>=165&&y<202)return '图书馆';
 // The west stair and its landings project into the old rectangular
 // experimental-wing label. Keep the connector to the west independent.
 if(x>=82.96&&x<91&&y>=217.76&&y<219.78)return '来秀楼';
 if(x<91&&y>=210&&y<240)return '实验教学区';
 if(x>252&&y<196)return '体育馆';
 if(x>202&&y>232&&y<287||x>251&&y>=196&&y<=232)return '篮球场';
 if(x>220&&y>141&&y<182)return '体育馆看台';
 if(x>=159&&y<232)return '田径场';
 if(x>150&&y>=342)return '文昌苑';
 if(x>145&&y>279)return '国际部';
 if(x<122&&y>=320)return '孔子广场';
 if(x<128&&y>233&&y<320){
   if(Math.abs(y-246)<5.7&&Math.abs(x-80.12)<2.5)return '锁翠桥';
   if(Math.abs(y-246)<5.7&&Math.abs(x-97.65)<2.5)return '环青桥';
   if(x>29&&x<102&&y>255&&y<299)return '笔架山';
   return '砚池';
 }
 if(y>286&&y<321&&x>135)return '国际部';
 if(y>265&&x<146)return '南门林荫道';
 if(y<78)return x<139?'北苑':'北门';
 if(y<139&&x<118)return '学生食堂';
 if(y<166&&x<99)return '校史陈列室';
 if(y<175&&x<80)return '校史陈列室';
 if(y<175)return '临操场钟楼';
 if(y<208&&x<110)return '大成楼';
 if(y<253&&x<151)return '来秀楼';
 return '校园主路';
}
const movement=['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Space','KeyE','KeyQ'];
export function createWalk({cam,canvas,controls,invalidate,leave,light,views=[]}){
 const keys=new Set(),feet=new THREE.Vector3(),saved=new THREE.Vector3(),velocity=new THREE.Vector2();
 const map=$('mapimage'),radar=$('radar'),mapData=$('mapdata').textContent.trim();
 map.src=radar.src='data:image/jpeg;base64,'+mapData;$('mapdata').remove();
 const overlay=$('atlas'),nub=$('nub'),stick=$('stick'),player=$('player'),marker=$('direction');
 const joy=new THREE.Vector2();let joyId=null,drag=null,lastClick=0,downPoint=[0,0],lastLoc='',lastStep=0;
 let yaw=0,pitch=0,lift=0,up=0,step=0,ground=0,motion=0,enabled=false,nav=null,paused=false,wasLocked=false,requesting=false;
 let time0=null,changed=false,at=0,hasPose=false,muted=true,ac,sound,feedbackTimer;
 let stickBox=null,radarX=NaN,radarZ=NaN,radarYaw=NaN,footstepAt=-Infinity;
 let flying=false,shot=null,landOnReturn=false,headLimit=Infinity;
 const eyeHeight=1.675,vertical=new Set();
 const shots=createShots({views,position,choose:goShot,close:()=>setMenu(false)});
 if(touch)document.body.classList.add('touch');
 const mobile=matchMedia('(pointer: coarse)');
 const pressed=code=>keys.has(code)?1:0;
 // A guide supplies a walking direction, never the camera height. All steps
 // must be traversed on the same collision mesh as keyboard / touch input.
 const ascend=$('ascend');
 let way=lxClimb;
 let guide=0,blockedFor=0,lastLeg='',backwards=false;
 function atEnd(route){
   if(!route||flying)return false;
   const [x,z,h]=route[route.length-1];
   return Math.hypot(feet.x+150-x,feet.z+213-z,feet.y-h)<.05;
 }
 function guideUI(){
   const start=walkRoutes[shot?.key]?.[0];
   const near=start&&Math.hypot(feet.x+150-start[0],feet.z+213-start[1],feet.y-start[2])<1.8;
   const west=shot?.key==='lx72_west1',h=way[guide]?.[2];
   const target=h>16?'顶台':h>11.81?'五楼':h>7.94?'四楼':h>4.10?'三楼':'二楼';
   const route=walkRoutes[shot?.key],end=atEnd(route);
   const label=guide&&(shot.walk73||backwards)?
     (backwards?'返程 ':'步行 ')+guide+'/'+(way.length-1)+' · 停止跟走':
     !guide&&end?'沿原路返回':near&&shot.walk73&&!guide&&!flying?'开始步行 · '+shot.kind.split(' · ')[1]:guide?'前往'+target+' · 停止跟走':near?(west?'沿西梯走到顶台':shot.key==='lx72_east1'?'沿东梯走到五楼':'沿楼梯走到五楼'):'';
   if(label===lastLeg)return;
   lastLeg=label;
   ascend.hidden=!label;
   ascend.setAttribute('aria-pressed',String(!!guide));
   ascend.textContent=label;
 }
 function stopGuide(){
   if(!guide)return;
   guide=0;blockedFor=0;
   velocity.set(0,0);
   guideUI();
   renderPose(true);
   invalidate();
 }
 ascend.onclick=()=>{
   if(guide){stopGuide();return;}
   if(!enabled||paused||!nav)return;
   way=walkRoutes[shot?.key];if(!way)return;
   backwards=atEnd(way);
   if(backwards)way=way.slice().reverse();
   else goShot(shot);
   if(flying){tip('请先落到入口平台。');return;}
   $('notice').hidden=true;time0=null;guide=1;blockedFor=0;
   renderPose();invalidate();
 };
 function lead(dt){
   const [x,z,h]=way[guide],dx=x-150-feet.x,dz=z-213-feet.z;
   const distance=Math.hypot(dx,dz);
   const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
   if(distance<.006){
     if(Math.abs(feet.y-h)>.045){stopGuide();tip('落脚高度异常，跟走已停止。');return;}
     if(guide===way.length-1){
       // Look back along the arrival path so a wall at the end of a
       // landing does not fill the screen while waiting for the return.
       const [px,pz,ph]=way[guide-1];
       const a=wrap(Math.atan2(x-px,z-pz)-yaw);
       velocity.set(0,0);
       pitch+=((ph<h-.1?-.32:-.12)-pitch)*(1-Math.exp(-4*dt));
       if(Math.abs(a)>.025){yaw+=clamp(a,-dt*1.95,dt*1.95);return;}
       stopGuide();
       tip(backwards?'已步行返回起点。':shot.walk73?'已到达终点，可沿原路返回。':shot.key==='lx72_west1'?'已到西侧顶台，按 R 回到起点。':'已到来秀楼五层，按 R 回到起点。');
       return;
     }
     guide++;blockedFor=0;velocity.set(0,0);guideUI();return;
   }
   // Aim around the corner while the feet still follow the centre of
   // each flight. Short steps must never take a diagonal across a rail.
   const heading=Math.atan2(-dx,-dz);
   let focus=heading,tilt=h>feet.y+.1?.085:h<feet.y-.1?-.34:-.13;
   const next=way[guide+1];
   if(next&&distance<1.4){
     const turn=wrap(Math.atan2(x-next[0],z-next[1])-heading);
     const u=clamp(1-distance/1.4,0,1),ease=u*u*(3-2*u);
     focus+=clamp(turn,-1.45,1.45)*ease;
     tilt+=((next[2]>h+.1?.085:next[2]<h-.1?-.34:-.13)-tilt)*ease;
   }
   const delta=wrap(focus-yaw);
   yaw+=clamp(delta,-dt*2.15,dt*2.15);
   pitch+=(tilt-pitch)*(1-Math.exp(-4*dt));
   const speed=Math.min(distance/dt,1.62*clamp(1.4-Math.abs(delta)*1.6,0,1));
   velocity.set(dx*speed/distance,dz*speed/distance);
 }


 function resetInput(){
   stopGuide();
   keys.clear();vertical.clear();velocity.set(0,0);joy.set(0,0);joyId=null;drag=null;nub.style.transform='';time0=null;
 }
 function activate(active){
   enabled=active;controls.enabled=!enabled;document.body.classList.toggle('walk',enabled);
   updateModeButtons();
   if(!enabled){release();setMenu(false);resetInput();}
   else{canvas.focus({preventScroll:true});time0=null;cam.near=.047;cam.far=5400;resize();}
   invalidate();
 }
 function resize(){
   stickBox=null;
   if(!enabled)return;
   // Blender's AUTO sensor fit uses the longest frame edge.
   cam.fov=shot?.lens>0 ?
     THREE.MathUtils.radToDeg(2*Math.atan(18/(shot.lens*Math.max(1,cam.aspect)))) :
     THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(deg(40))/cam.aspect)),53,85);
   cam.updateProjectionMatrix();
 }
 function release(){
   if(document.pointerLockElement===canvas&&document.exitPointerLock)document.exitPointerLock();
   document.body.classList.remove('locked');
 }
 function tip(text){
   const el=$('notice');el.textContent=text;el.hidden=false;clearTimeout(feedbackTimer);
   feedbackTimer=setTimeout(()=>el.hidden=true,2800);
 }
 function lock(){
   if(!enabled||paused||mobile.matches||requesting||document.pointerLockElement===canvas)return;
   if(!canvas.requestPointerLock){tip('按住鼠标左键拖动视角');return;}
   requesting=true;
   try{
     const p=canvas.requestPointerLock();if(p?.catch)p.catch(()=>{requesting=false;tip('按住左键拖动视角，也可用方向键转身');});
   }catch{requesting=false;tip('按住左键拖动视角');}
 }
 document.addEventListener('pointerlockchange',()=>{
   requesting=false;const l=document.pointerLockElement===canvas;
   document.body.classList.toggle('locked',l);if(!l&&wasLocked)resetInput();
   if(l&&(!enabled||paused))release();wasLocked=l;drag=null;
   if(enabled&&!paused&&moving())invalidate();
 });
 document.addEventListener('pointerlockerror',()=>{requesting=false;tip('按住左键拖动视角，也可用方向键转身');});
 function aim(e,dx,dy,rate=.00205){
   if(!dx&&!dy)return;
   stopGuide();
   if(time0!==null&&e.timeStamp-time0>=8)advanceTo(e.timeStamp);
   yaw-=dx*rate;pitch=clamp(pitch-dy*rate,-1.566,1.566);
   invalidate();
 }
 document.addEventListener('mousemove',e=>{
   if(enabled&&!paused&&document.pointerLockElement===canvas)aim(e,e.movementX,e.movementY);
 });
 canvas.addEventListener('pointerdown',e=>{
   if(!enabled||paused||document.pointerLockElement===canvas||e.button!==0||drag)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY};downPoint=[e.clientX,e.clientY];
   canvas.setPointerCapture(e.pointerId);lastClick=performance.now();
 });
 canvas.addEventListener('pointermove',e=>{
   if(!enabled||paused||e.pointerId!==drag?.id||document.pointerLockElement)return;
   aim(e,e.clientX-drag.x,e.clientY-drag.y,e.pointerType==='touch'?.0046:.0037);
   drag.x=e.clientX;drag.y=e.clientY;
 });
 canvas.addEventListener('pointerup',e=>{
   if(e.pointerId!==drag?.id)return;drag=null;
   if(e.pointerType==='mouse'&&performance.now()-lastClick<400&&Math.hypot(e.clientX-downPoint[0],e.clientY-downPoint[1])<5)lock();
 });
 canvas.addEventListener('pointercancel',e=>{if(e.pointerId===drag?.id)drag=null;});
 function stickMove(e){
   if(joyId!==e.pointerId)return;
   stopGuide();
   if(time0===null||e.timeStamp-time0>=8)advanceTo(e.timeStamp);
   const r=stickBox??=stick.getBoundingClientRect(),max=r.width*.34;
   joy.set((e.clientX-r.x-r.width/2)/max,(e.clientY-r.y-r.height/2)/max).clampLength(0,1);
   nub.style.transform='translate('+joy.x*max+'px,'+joy.y*max+'px)';invalidate();
 }
 stick.addEventListener('pointerdown',e=>{stickBox=null;joyId=e.pointerId;stick.setPointerCapture(joyId);stickMove(e);});
 stick.addEventListener('pointermove',stickMove);
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(ev,e=>{
   if(e.pointerId===joyId){advanceTo(e.timeStamp);joyId=null;joy.set(0,0);nub.style.transform='';invalidate();}
 });
 function jump(e){stopGuide();if(!flying&&lift===0&&up===0){advanceTo(e.timeStamp);up=3.86;invalidate();}}
 $('jump').onclick=jump;
 for(const id of ['rise','sink']){
   const el=$(id);
   el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);advanceTo(e.timeStamp);vertical.add(id);invalidate();};
   for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,e=>{
     if(!vertical.has(id))return;
     advanceTo(e.timeStamp);vertical.delete(id);invalidate();
   });
 }
 function setMenu(show,byShot=false){
   if(show&&!enabled)return;
   paused=show;overlay.hidden=!show;resetInput();
   if(show){
      release();
      shots.changeTab(byShot);
   }else if(enabled){
      canvas.focus({preventScroll:true});
      // Menus are DOM overlays. A stationary camera needs no GPU work
      // on open/close. Resume an interrupted jump or settling motion.
      if(moving())invalidate();
   }
 }
 function resume(){
   // Restore the last pose for find, fly or a link, even if orbit was active.
   if(!enabled&&nav)$('walk').click();
 }
 function openShots(){
   resume();
   if(enabled)setMenu(true,true);
 }
 $('mapButton').onclick=()=>setMenu(true);$('shotsButton').onclick=openShots;
 $('shotName').onclick=openShots;
 overlay.addEventListener('click',e=>{if(e.target===overlay)setMenu(false);});
 function position(u,v,el){
   el.style.left=clamp(50+(u-150)/3.75,2,98)+'%';
   el.style.top=clamp(50+(v-218)/4.6875,2,98)+'%';
 }
 const pins=[];
 for(let i=0;i<stops.length;i++){
   const [title,x,y]=stops[i],n=String(i+1).padStart(2,'0');
   const b=document.createElement('button'),pin=document.createElement('button');
   b.innerHTML='<span>'+n+'</span>'+title;pin.textContent=n;pin.title=title;pin.setAttribute('aria-label',title);
   pin.className='mapPin';
   const destination=({2:[71,274],3:[94,245],5:[188,161],7:[57,153],9:[270,156],11:[67,192]})[i];
   position(...(destination||[x,y]),pin);
   b.onclick=pin.onclick=()=>teleport(i);
   $('stops').append(b);$('mapbody').append(pin);pins.push([b,pin]);
 }
 function updateModeButtons(){
   $('walk').setAttribute('aria-pressed',String(enabled&&!flying));
   $('fly').setAttribute('aria-pressed',String(enabled&&flying));
   $('orbit').setAttribute('aria-pressed',String(!enabled));
   document.body.classList.toggle('flying',enabled&&flying);
   canvas.dataset.flying=String(enabled&&flying);
 }
 function resetState(air,view=null){
   guide=0;clearTimeout(feedbackTimer);$('notice').hidden=true;hasPose=true;flying=air;shot=view;
   ground=feet.y;lift=up=step=motion=lastStep=0;headLimit=Infinity;
   canvas.dataset.shot=view?.key||'';
   shots.show(shot);updateModeButtons();resize();setMenu(false);
   renderPose();invalidate();
 }
 function setFlight(air){
   if(!enabled||paused||!nav||flying===air)return;
   if(air)feet.y=ground+lift;
   else{
     const pos=nav.spawn(feet.x,feet.z,feet.y);
     if(!pos||Math.abs(pos.y-feet.y)>1.65||Math.hypot(pos.x-feet.x,pos.z-feet.z)>2){
       tip('附近没有可步行的楼面，请飞近地面，或按 M 选择落脚点。');return;
     }
     feet.copy(pos);
   }
   resetState(air,shot);
 }
 $('walk').addEventListener('click',e=>{
   if(enabled)setFlight(false);
   else if(nav&&e.isTrusted)landOnReturn=true;
 });
 $('fly').onclick=()=>{
   resume();setFlight(true);
 };
 function rememberLink(token){
   const hash='#'+token;
   if(location.hash===hash)return;
   // Keep the selected camera shareable without firing hashchange or
   // growing browser history on each press of the next-camera button.
   try{history.replaceState(history.state,'',hash);}catch{
     // A restricted file:// viewer can forbid history changes.
   }
 }
 function goShot(view,remember=true){
   if(!enabled||!nav||!view)return;
   const [x,y,z]=view.eye,[tx,ty,tz]=view.aim;
   feet.set(x-150,z-eyeHeight,y-213);
   yaw=Math.atan2(x-tx,y-ty);
   pitch=Math.atan2(tz-z,Math.hypot(x-tx,y-ty));
   // The stair views open at walking height on a verified landing.
   const landed=view.climb&&nav.spawn(feet.x,feet.z,feet.y);
   const grounded=landed&&Math.abs(landed.y-feet.y)<.14&&Math.hypot(landed.x-feet.x,landed.z-feet.z)<.04;
   if(grounded)feet.copy(landed);
   at=view;resetState(!grounded,view);
   if(remember)rememberLink(view.key);
 }
 function fromLink(){
   const token=location.hash.slice(1),n=Number(token),view=token&&shots.find(token);
   if(view)goShot(view,false);
   else teleport(Number.isInteger(n)&&n>0&&n<=stops.length?n-1:0,false);
 }
 addEventListener('hashchange',()=>{
   if(!nav)return;
   resume();fromLink();
 });
 function enter(terrain,restore=false){
   if(terrain!==nav){hasPose=false;nav=terrain;}
   if(!nav)return;
   activate(true);
   if(!restore||!hasPose)fromLink();
   else {feet.copy(saved);setMenu(false);renderPose();invalidate();}
   if(landOnReturn){landOnReturn=false;setFlight(false);}
 }
 function exit(){if(!enabled)return;saved.copy(feet);activate(false);leave();}
 function teleport(i,remember=true){
   if(!enabled||!nav||!stops[i])return;
   const [,x,y,tx,ty,tilt]=stops[i],pos=nav.spawn(x-150,y-213);
   if(!pos){tip('该点暂时无法落脚');return;}
   feet.copy(pos);at=i;
   yaw=Math.atan2(pos.x+150-tx,pos.z+213-ty);pitch=tilt;resetState(false);
   if(remember)rememberLink(i+1);
 }
 function renderPose(force=true){
   const walkAmount=reduced.matches||flying?0:motion;
   const height=Math.min(ground+lift+Math.sin(2*step)*.022*walkAmount,headLimit)+eyeHeight;
   const roll=Math.sin(step)*.0045*walkAmount;
   const p=cam.position,r=cam.rotation;
   if(!force&&p.x===feet.x&&p.y===height&&p.z===feet.z&&r.x===pitch&&r.y===yaw&&r.z===roll)return false;
   p.set(feet.x,height,feet.z);
   r.set(pitch,yaw,roll,'YXZ');
   if(radarYaw!==yaw){
     radarYaw=yaw;
     const angle=-yaw*180/Math.PI;
     marker.style.transform='rotate('+angle+'deg)';player.style.transform='translate(-50%,-50%) rotate('+angle+'deg)';
   }
   const x=feet.x+150,y=feet.z+213;
   const moved=radarX!==x||radarZ!==y;
   if(!moved&&!force&&!shot)return true;
   guideUI();
   const nearby=!guide&&shot&&Math.hypot(x-shot.eye[0],y-shot.eye[1],cam.position.y-shot.eye[2])<6;
   const shortName=(nearby||guide&&shot?.walk73)&&shot.title.split(' · ')[0];
   const here=shortName&&shortName!=='主片'&&shortName.length<12?shortName:area(x,y);
   if(here!==lastLoc){$('where').textContent=here;lastLoc=here;}
   if($('shotBar').hidden===!!nearby)$('shotBar').hidden=!nearby;
   if(!moved)return true;
   radarX=x;radarZ=y;
   const ux=.5+(x-150)/375,uz=.5+(y-218)/468.75;
   radar.style.transform='translate('+(-ux*100)+'%,'+(-uz*100)+'%)';
   position(x,y,player);
   for(let j=0;j<pins.length;j++){
     const yes=(x-stops[j][1])**2+(y-stops[j][2])**2<36;
     if(pins[j][0].classList.contains('chosen')!==yes)for(const el of pins[j])el.classList.toggle('chosen',yes);
   }
   return true;
 }
 function soundToggle(){
   muted=!muted;
   if(!muted){
     try{
       if(!ac){
         ac=new AudioContext();sound=ac.createBuffer(1,Math.round(ac.sampleRate*.16),ac.sampleRate);
         const d=sound.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
       }
       ac.resume().catch(()=>{muted=true;});
     }catch{muted=true;tip('浏览器暂时无法播放脚步声');}
   }
   $('audio').setAttribute('aria-pressed',String(!muted));$('audio').title=muted?'开启脚步声':'关闭脚步声';
 }
 $('audio').onclick=soundToggle;
 function footstep(speed){
   if(muted||!ac||ac.state!=='running')return;
   // A slow GPU can cause several simulated strides to finish in one tick.
   if(ac.currentTime-footstepAt<.065)return;
   footstepAt=ac.currentTime;
   const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
   src.buffer=sound;src.playbackRate.value=.92+Math.random()*.13;
   const soft=/田径|笔架|砚池/.test(lastLoc),start=ac.currentTime;
   filter.type='lowpass';filter.frequency.value=(soft?1700:560)+Math.random()*175;
   gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime((soft?.078:.146)*clamp(speed/3,.4,1.42),start+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,start+.142);src.connect(filter).connect(gain).connect(ac.destination);src.start();
 }
 function keyInput(e){
   if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing||e.keyCode===229)return;
   if(!enabled) {
      if(nav&&!e.repeat&&(e.code==='KeyK'||e.code==='KeyM'||e.code==='KeyG')){
        e.preventDefault();resume();
        if(e.code==='KeyG')setFlight(true);else setMenu(true,e.code==='KeyK');
      }
      return;
   }
   if(e.code==='Escape'){if(paused){e.preventDefault();setMenu(false);}else{resetInput();release();}return;}
   if(paused&&e.code==='Tab'){
      const options=[...overlay.querySelectorAll('button:not(:disabled),input,select')].filter(el=>el.getClientRects().length);
      const first=options[0],last=options[options.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}
      return;
   }
   if(e.target?.matches?.('input,select,textarea')){
      if(paused)e.stopImmediatePropagation();
      return;
   }
   if(e.code==='KeyM'||e.code==='KeyK'){
      if(!e.repeat)setMenu(!paused,e.code==='KeyK');
      e.preventDefault();return;
   }
   if(paused){e.stopImmediatePropagation();return;}
   if(e.code==='KeyG'){if(!e.repeat)setFlight(!flying);e.preventDefault();return;}
   if(e.code==='BracketLeft'||e.code==='BracketRight'){
      if(!e.repeat&&shot)shots.step(e.code==='BracketLeft'?-1:1);
      return;
   }
   if(e.code==='KeyR'||e.code==='Home'){
      if(!e.repeat){
        if(e.code==='Home')teleport(0);
       else if(typeof at==='number')teleport(at,false);
       else goShot(at,false);
      }
      e.preventDefault();return;
   }
   if(/^Digit[0-9]$/.test(e.code)){if(!e.repeat)teleport((Number(e.code.at(-1))||10)-1);return;}
   if(e.code==='KeyL'){if(!e.repeat)light();return;}
   if(movement.includes(e.code)){
     stopGuide();
     if(e.code==='Space'&&e.target.tagName==='BUTTON')return;
     e.preventDefault();
     if(keys.has(e.code))return;
     advanceTo(e.timeStamp);
     keys.add(e.code);
     if(e.code==='Space'&&!flying&&!e.repeat)jump(e);
     else invalidate();
   }
 }
 addEventListener('keydown',keyInput);
 addEventListener('keyup',e=>{
   if(!keys.has(e.code))return;
   advanceTo(e.timeStamp);keys.delete(e.code);invalidate();
 });
 addEventListener('blur',resetInput);
 document.addEventListener('visibilitychange',()=>{resetInput();if(document.hidden)release();});
 // Advance through the *previous* input state before a change. A complete
 // tap between displayed frames still contributes its actual held duration.
 // Keep each physics slice at most 1/60 s without drawing intermediate poses.
 function advanceTo(now){
   if(!enabled||paused||document.hidden)return;
   if(!Number.isFinite(now)||now>1e12)now=performance.now();
   if(time0===null){time0=now;return;}
   if(now<=time0)return; // A RAF timestamp can predate recent pointer events.
   const elapsed=Math.min(.4,(now-time0)/1000);
   time0=now;
   const count=Math.max(1,Math.ceil(elapsed*60-1e-7));
   for(let i=0;i<count;i++)integrate(elapsed/count);
 }
 function integrate(dt){
   const turns=pressed('ArrowLeft')-pressed('ArrowRight'),look=pressed('ArrowUp')-pressed('ArrowDown');
   yaw+=turns*dt*1.76;if(look)pitch=clamp(pitch+look*dt*1.32,-1.566,1.566);
   let lateral=pressed('KeyD')-pressed('KeyA')+joy.x,forward=pressed('KeyW')-pressed('KeyS')-joy.y;
   const fast=pressed('ShiftLeft')||pressed('ShiftRight')||joy.length()>.94;
   const speed=flying?(fast?9.5:2.6):(fast?6.85:3.12);
   const k=speed/Math.max(1,Math.hypot(lateral,forward)),c=Math.cos(yaw),s=Math.sin(yaw);
   if(flying){
     const rise=pressed('KeyE')+pressed('Space')-pressed('KeyQ')+Number(vertical.has('rise'))-Number(vertical.has('sink'));
     const f=forward*Math.cos(pitch);
     feet.x=clamp(feet.x+(lateral*c-f*s)*k*dt,-220,220);
     feet.z=clamp(feet.z+(-lateral*s-f*c)*k*dt,-280,290);
     feet.y=ground=clamp(feet.y+(forward*Math.sin(pitch)*k+clamp(rise,-1,1)*speed)*dt,-12,180);
     return;
   }
   const decay=1-Math.exp(-(forward||lateral?13:19)*dt);
   velocity.x+=((lateral*c-forward*s)*k-velocity.x)*decay;
   velocity.y+=((-lateral*s-forward*c)*k-velocity.y)*decay;
   if(velocity.lengthSq()<.0001)velocity.set(0,0);
   if(guide)lead(dt);
   const x=feet.x,z=feet.z;
   // Do not slide sideways through a low beam during the airborne phase.
   if(velocity.x||velocity.y)nav.move(feet,velocity.x*dt,velocity.y*dt,lift>0?ground+lift:-Infinity);
   const dist=Math.hypot(feet.x-x,feet.z-z);
   if(guide){
     blockedFor=velocity.lengthSq()>.01&&dist<.05*dt?blockedFor+dt:0;
     if(blockedFor>.45){stopGuide();tip('前方受阻，已停止跟走。');}
   }
   ground+=(feet.y-ground)*(1-Math.exp(-22*dt));
   if(up!==0||lift>0){
     lift+=up*dt-5.5*dt*dt;up-=11*dt;
     if(lift<=0){lift=up=0;footstep(4);}
   }
   if(!lift)step+=dist*(speed>5?2.61:3.75);
   if(Math.floor(step/Math.PI)!==lastStep){lastStep=Math.floor(step/Math.PI);footstep(dist/dt);}
   motion+=(Math.min(1,dist/dt/3.5)*(lift?0:1)-motion)*(1-Math.exp(-12*dt));
   if(motion<.003)motion=0;
   // The smoothed camera still sits above the new floor on the way
   // down stairs. Include that lag and the upward part of head bob.
   const extra=ground+lift-feet.y+(reduced.matches?0:Math.max(0,Math.sin(2*step)*.022*motion));
   headLimit=Infinity;
   if(extra>0){
     const allowed=nav.limitLift(feet,extra);
     if(allowed<extra){
       headLimit=feet.y+allowed;
       ground=Math.min(ground,headLimit);
       if(ground+lift>headLimit){
         lift=Math.max(0,headLimit-ground);
         up=lift>0?Math.min(up,0):0;
       }
     }
   }
 }
 function moving(){
   if(guide)return true;
   if(pressed('ArrowLeft')!==pressed('ArrowRight')||pressed('ArrowUp')!==pressed('ArrowDown')||
      pressed('KeyD')-pressed('KeyA')+joy.x||pressed('KeyW')-pressed('KeyS')-joy.y)return true;
   if(flying)return !!(pressed('KeyE')+pressed('Space')-pressed('KeyQ')+Number(vertical.has('rise'))-Number(vertical.has('sink')));
   return !!(lift||motion||velocity.lengthSq()||up||Math.abs(feet.y-ground)>.001);
 }
 function tick(now){
   changed=false;
   if(!enabled||paused||document.hidden)return false;
   advanceTo(now);
   changed=renderPose(false);
   const active=moving();
   if(!active)time0=null;
   return active;
 }
 return {enter,exit,teleport,resize,tick,resetInput,release,tip,get enabled(){return enabled;},get paused(){return paused;},
   get changed(){return changed;},
   get position(){return feet;},get angle(){return yaw;},get running(){return !!(guide||keys.size||vertical.size||joyId!==null||velocity.lengthSq()>.01);}};
}
