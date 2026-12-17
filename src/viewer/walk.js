import * as THREE from 'three';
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
 if(x>253&&y<128)return '东区公寓';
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
const movement=['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Space'];
export function createWalk({cam,canvas,controls,invalidate,leave,light,hideUI}){
 const keys=new Set(),feet=new THREE.Vector3(),saved=new THREE.Vector3(),velocity=new THREE.Vector2();
 const map=$('mapimage'),radar=$('radar'),mapData=$('mapdata').textContent.trim();
 map.src=radar.src='data:image/jpeg;base64,'+mapData;$('mapdata').remove();
 const overlay=$('atlas'),nub=$('nub'),stick=$('stick'),player=$('player'),marker=$('direction');
 const joy=new THREE.Vector2();let joyId=null,drag=null,lastClick=0,downPoint=[0,0],lastLoc='',lastStep=0;
 let yaw=0,pitch=0,lift=0,up=0,step=0,ground=0,motion=0,enabled=false,nav=null,paused=false,wasLocked=false,requesting=false;
 let time0=0,busyUntil=0,at=0,hasPose=false,muted=true,ac,sound,feedbackTimer;
 if(touch){document.body.classList.add('touch');overlay.querySelector('aside p').textContent='轻触地图或地名即可到达。';}
 const mobile=matchMedia('(pointer: coarse)');
 const pressed=code=>keys.has(code)?1:0;
 function resetInput(){
   keys.clear();velocity.set(0,0);joy.set(0,0);joyId=null;drag=null;nub.style.transform='';time0=0;
 }
 function activate(active){
   enabled=active;controls.enabled=!enabled;document.body.classList.toggle('walk',enabled);
   $('walk').setAttribute('aria-pressed',String(enabled));$('orbit').setAttribute('aria-pressed',String(!enabled));
   if(!enabled){release();setMenu(false);resetInput();}
   else{canvas.focus({preventScroll:true});time0=0;cam.near=.047;cam.far=1700;resize();}
   invalidate();
 }
 function resize(){
   if(!enabled)return;
   cam.fov=THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(deg(40))/cam.aspect)),53,85);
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
   if(l&&(!enabled||paused))release();wasLocked=l;drag=null;invalidate();
 });
 document.addEventListener('pointerlockerror',()=>{requesting=false;tip('按住左键拖动视角，也可用方向键转身');});
 function aim(dx,dy,rate=.00205){
   yaw-=dx*rate;pitch=clamp(pitch-dy*rate,-1.49,1.49);
   busyUntil=performance.now()+100;invalidate();
 }
 document.addEventListener('mousemove',e=>{
   if(enabled&&!paused&&document.pointerLockElement===canvas)aim(e.movementX,e.movementY);
 });
 canvas.addEventListener('pointerdown',e=>{
   if(!enabled||paused||document.pointerLockElement===canvas||e.button!==0||drag)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY};downPoint=[e.clientX,e.clientY];
   canvas.setPointerCapture(e.pointerId);lastClick=performance.now();
 });
 canvas.addEventListener('pointermove',e=>{
   if(!enabled||paused||e.pointerId!==drag?.id||document.pointerLockElement)return;
   aim(e.clientX-drag.x,e.clientY-drag.y,e.pointerType==='touch'?.0046:.0037);
   drag.x=e.clientX;drag.y=e.clientY;
 });
 canvas.addEventListener('pointerup',e=>{
   if(e.pointerId!==drag?.id)return;drag=null;
   if(e.pointerType==='mouse'&&performance.now()-lastClick<400&&Math.hypot(e.clientX-downPoint[0],e.clientY-downPoint[1])<5)lock();
 });
 canvas.addEventListener('pointercancel',e=>{if(e.pointerId===drag?.id)drag=null;});
 function stickMove(e){
   if(joyId!==e.pointerId)return;
   const r=stick.getBoundingClientRect(),max=r.width*.34;
   joy.set((e.clientX-r.x-r.width/2)/max,(e.clientY-r.y-r.height/2)/max).clampLength(0,1);
   nub.style.transform='translate('+joy.x*max+'px,'+joy.y*max+'px)';invalidate();
 }
 stick.addEventListener('pointerdown',e=>{joyId=e.pointerId;stick.setPointerCapture(joyId);stickMove(e);});
 stick.addEventListener('pointermove',stickMove);
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(ev,e=>{
   if(e.pointerId===joyId){joyId=null;joy.set(0,0);nub.style.transform='';invalidate();}
 });
 function jump(){if(lift===0&&up===0){up=3.86;invalidate();}}
 $('jump').onclick=jump;
 function setMenu(show){
   if(show&&!enabled)return;paused=show;overlay.hidden=!show;resetInput();
   if(show){release();$('mapClose').focus({preventScroll:true});}
   else if(enabled)canvas.focus({preventScroll:true});
   invalidate();
 }
 $('mapButton').onclick=()=>setMenu(true);$('mapClose').onclick=()=>setMenu(false);
 overlay.addEventListener('click',e=>{if(e.target===overlay)setMenu(false);});
 function position(u,v,el){el.style.left=(50+(u-150)/3.75)+'%';el.style.top=(50+(v-218)/4.6875)+'%';}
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
 function enter(terrain,restore=false){
   if(terrain!==nav){hasPose=false;nav=terrain;}
   if(!nav)return;
   activate(true);
   if(!restore||!hasPose){const n=Number(location.hash.slice(1));teleport(Number.isInteger(n)&&n>0&&n<=stops.length?n-1:0);}
   else {feet.copy(saved);setMenu(false);renderPose();invalidate();}
 }
 function exit(){if(!enabled)return;saved.copy(feet);activate(false);leave();}
 function teleport(i){
   if(!enabled||!nav||!stops[i])return;
   const [title,x,y,tx,ty,tilt]=stops[i],pos=nav.spawn(x-150,y-213);
   if(!pos){tip('该点暂时无法落脚');return;}
   feet.copy(pos);hasPose=true;ground=pos.y;at=i;lift=up=step=motion=lastStep=0;
   yaw=Math.atan2(pos.x+150-tx,pos.z+213-ty);pitch=tilt;setMenu(false);
   renderPose();invalidate();busyUntil=performance.now()+200;
 }
 function renderPose(){
   const walkAmount=reduced.matches?0:motion;
   cam.position.set(feet.x,ground+1.675+lift+Math.sin(2*step)*.022*walkAmount,feet.z);
   cam.rotation.set(pitch,yaw,Math.sin(step)*.0045*walkAmount,'YXZ');
   const x=feet.x+150,y=feet.z+213,angle=-yaw*180/Math.PI;
   const here=area(x,y);if(here!==lastLoc){$('where').textContent=here;lastLoc=here;}
   const ux=.5+(x-150)/375,uz=.5+(y-218)/468.75;
   radar.style.transform='translate('+(-ux*100)+'%,'+(-uz*100)+'%)';
   marker.style.transform='rotate('+angle+'deg)';player.style.transform='translate(-50%,-50%) rotate('+angle+'deg)';
   position(x,y,player);
   for(let j=0;j<pins.length;j++){
     const yes=Math.hypot(x-stops[j][1],y-stops[j][2])<6;
     if(pins[j][0].classList.contains('chosen')!==yes)for(const el of pins[j])el.classList.toggle('chosen',yes);
   }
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
   const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
   src.buffer=sound;src.playbackRate.value=.92+Math.random()*.13;
   const soft=/田径|笔架|砚池/.test(lastLoc),start=ac.currentTime;
   filter.type='lowpass';filter.frequency.value=(soft?1700:560)+Math.random()*175;
   gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime((soft?.078:.146)*clamp(speed/3,.4,1.42),start+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,start+.142);src.connect(filter).connect(gain).connect(ac.destination);src.start();
 }
 function keyInput(e){
   if(!enabled||e.altKey||e.metaKey||e.ctrlKey)return;
   if(e.code==='Escape'){if(paused)setMenu(false);else{resetInput();release();}return;}
   if(e.code==='KeyM'){if(!e.repeat)setMenu(!paused);e.preventDefault();return;}
   if(paused)return;
   if(e.code==='KeyR'||e.code==='Home'){if(!e.repeat)teleport(e.code==='Home'?0:at);e.preventDefault();return;}
   if(/^Digit[0-9]$/.test(e.code)){if(!e.repeat)teleport((Number(e.code.at(-1))||10)-1);return;}
   if(e.code==='KeyL'){if(!e.repeat)light();return;}
   if(movement.includes(e.code)){
     if(e.code==='Space'&&e.target.tagName==='BUTTON')return;
     e.preventDefault();if(e.code==='Space'&&!e.repeat)jump();keys.add(e.code);invalidate();
   }
 }
 addEventListener('keydown',keyInput);
 addEventListener('keyup',e=>{keys.delete(e.code);});
 addEventListener('blur',resetInput);
 document.addEventListener('visibilitychange',()=>{resetInput();if(document.hidden)release();});
 function tick(now){
   if(!enabled||paused||document.hidden)return false;
   // Time-based acceleration. Short substeps avoid crossing thin walls on slow displays.
   const dt=time0?clamp((now-time0)/1000,.001,.105):1/60;time0=now;
   const turns=pressed('ArrowLeft')-pressed('ArrowRight'),look=pressed('ArrowUp')-pressed('ArrowDown');
   yaw+=turns*dt*1.76;pitch=clamp(pitch+look*dt*1.32,-1.49,1.49);
   let lateral=pressed('KeyD')-pressed('KeyA')+joy.x,forward=pressed('KeyW')-pressed('KeyS')-joy.y;
   const speed=pressed('ShiftLeft')||pressed('ShiftRight')||joy.length()>.94?6.85:3.12;
   const k=speed/Math.max(1,Math.hypot(lateral,forward)),c=Math.cos(yaw),s=Math.sin(yaw);
   const decay=1-Math.exp(-(forward||lateral?13:19)*dt);
   velocity.x+=((lateral*c-forward*s)*k-velocity.x)*decay;
   velocity.y+=((-lateral*s-forward*c)*k-velocity.y)*decay;
   if(velocity.lengthSq()<.0001)velocity.set(0,0);
   const x=feet.x,z=feet.z;
   nav.move(feet,velocity.x*dt,velocity.y*dt);
   const dist=Math.hypot(feet.x-x,feet.z-z);
   ground+=(feet.y-ground)*(1-Math.exp(-22*dt));
   if(up!==0||lift>0){
     lift+=up*dt-5.5*dt*dt;up-=11*dt;
     if(lift<=0){lift=up=0;footstep(4);}
   }
   if(!lift)step+=dist*(speed>5?2.61:3.75);
   if(Math.floor(step/Math.PI)!==lastStep){lastStep=Math.floor(step/Math.PI);footstep(dist/dt);}
   motion+=(Math.min(1,dist/dt/3.5)*(lift?0:1)-motion)*(1-Math.exp(-12*dt));
   if(motion<.003)motion=0;
   const moving=!!(turns||look||lift||motion||velocity.lengthSq()||up||Math.abs(feet.y-ground)>.001||now<busyUntil);
   renderPose();
   if(!moving)time0=0;return moving;
 }
 return {enter,exit,teleport,resize,tick,resetInput,release,tip,get enabled(){return enabled;},get paused(){return paused;},
   get position(){return feet;},get angle(){return yaw;},get running(){return !!(keys.size||joyId!==null||velocity.lengthSq()>.01);}};
}
