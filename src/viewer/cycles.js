// Render one still through the local Blender process. Only the explicit submit
// button can POST. Opening a view, restoring progress and browsing are read-only.
const icon = path => '<svg aria-hidden="true" viewBox="0 0 24 24">'+path+'</svg>';
const iris = icon('<circle cx="12" cy="12" r="9.5"/><path d="m13.4 2.6 5.5 9.5M4.6 6.1h10.9M2.9 15.1l5.3-9M10.7 21.3l-5.4-9.2M19.4 17.9H8.6m12.5-9.1-5.3 9.1"/>');
const picture = icon('<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><circle cx="8" cy="9" r="1.6"/><path d="m3 18 5-5 3 3 5-6 5 5"/>');
const arrow = icon('<path d="M4 12h16m-9-7-7 7 7 7"/>');
const save = icon('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>');
const style = `
#cyclesBar{position:fixed;display:flex;align-items:center;top:88px;left:33px;z-index:3;padding:4px;font-size:13px}
.loading #cyclesBar{display:none}
#cyclesBar button,#cyclesDialog :is(button,a){border-radius:28px;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;padding:10px 15px;line-height:18px}
#cyclesBar button{padding:8px 12px}
#cyclesBar button:hover{background:#ffffff20}
#cyclesBar #cyclesFirst{color:var(--sand);position:relative}
#cyclesFirst:before{position:absolute;left:0;top:8px;bottom:8px;width:1px;background:var(--line);content:''}
#cyclesBar[data-active] #cyclesTrigger svg{color:#f0de9c;animation:cySpin 6s linear infinite}
#cyclesDialog{border:0;position:fixed;inset:0;margin:auto;box-sizing:border-box;max-width:96vw;max-height:94vh;max-height:94dvh;width:450px;padding:0;background:#f8f8f2;color:var(--ink);border-radius:18px;box-shadow:0 22px 100px #00100b69;overscroll-behavior:contain}
#cyclesDialog::backdrop{background:#061a17a6;backdrop-filter:blur(5px)}
#cyclesDialog button:hover{background:#1a3d3310}
#cyclesDialog .cy-card{padding:24px;display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}
#cyclesDialog header,#cyclesDialog footer,.cy-tray{display:flex;align-items:center;justify-content:space-between;gap:8px}
#cyclesDialog h2{font:600 22px/1.3 'Songti SC',SimSun,serif;letter-spacing:.04em;margin:0}
#cyclesDialog .cy-exit{font-size:12px;padding:7px 9px}
#cyclesDialog .cy-exit svg{width:16px}
#cyclesDialog p{margin:0;font-size:13px;line-height:1.8;color:#4f6c63}
#cyclesDialog .cy-inset{padding:16px 17px;background:#e8eee5;border-radius:12px;display:grid;gap:7px}
#cyclesDialog .cy-inset b{font-size:15px;line-height:1.55}
#cyclesDialog small{font-size:12px;line-height:1.6;font-variant-numeric:tabular-nums;color:#547569}
#cyclesDialog #cyProgress{display:block;width:100%;margin:5px 0 2px;height:5px;accent-color:#326957}
#cyclesDialog .cy-primary{font-size:14px;letter-spacing:.03em;color:#fff;background:#235749;padding:12px 20px}
#cyclesDialog .cy-primary:hover{background:#2e6d5a}
#cyclesDialog .cy-library{border-top:1px solid #1a3e3226;padding-top:14px}
#cyList{max-height:min(24vh,220px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;margin-top:5px}
#cyclesDialog #cyList button{display:flex;justify-content:flex-start;width:100%;font-size:13px;gap:10px;border-radius:7px;padding:10px 7px}
#cyList button:focus-visible{outline-offset:-2px}
#cyList span{overflow:hidden;text-overflow:ellipsis;text-align:left;flex:1}
#cyList svg{flex:none;width:16px;color:#658478}
#cyclesDialog .cy-photo{display:flex;flex-direction:column;height:100%;background:#10221f;color:#fff}
#cyclesDialog[data-photo]{max-width:100vw;width:100vw;max-height:100vh;max-height:100dvh;height:100vh;height:100dvh;border-radius:0}
#cyclesDialog .cy-photo button:hover{background:#ffffff1f}
#cyclesDialog .cy-photo footer{padding:10px max(14px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));font-size:13px}
#cyclesDialog .cy-photo small{color:#d6e1d7}
#cyclesDialog .cy-photo a{font-size:13px;background:#f3e6bf;color:#20382e;text-decoration:none}
#cyclesDialog .cy-photo a:hover{background:#fff3cf}
#cyCaption{display:grid;gap:2px;text-align:center;min-width:0}
#cyCaption :is(b,small){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
#cyStage{display:grid;flex:1;min-height:0;overflow:auto;place-items:center;background:#081513;overscroll-behavior:contain}
#cyStage img{display:block;cursor:zoom-in;width:100%;height:100%;object-fit:contain;min-width:0;min-height:0}
#cyStage[data-zoom] img{width:auto;height:auto;cursor:zoom-out}
#cyStage:not([data-zoom]){grid-template:100%/100%}
@keyframes cySpin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#cyclesBar[data-active] #cyclesTrigger svg{animation:none}}
@media(max-width:1130px){#cyclesBar{left:20px;top:77px}}
@media(max-width:870px){#cyclesBar{left:16px;top:73px;font-size:12px}#cyclesBar button{padding:8px 10px}#cyclesBar svg{width:16px;height:16px}}
@media(max-width:670px){#cyclesBar{left:9px;top:69px}#cyclesDialog .cy-card{padding:17px;gap:14px}#cyclesDialog h2{font-size:19px}
#cyclesDialog .cy-photo footer{flex-wrap:wrap;justify-content:space-evenly;gap:5px}
#cyCaption{order:-1;flex:0 0 100%}#cyclesDialog .cy-photo :is(button,a){padding:9px 11px;font-size:12px}}
@media(pointer:coarse){.walk #cyclesBar{left:auto;right:16px;top:141px}}
@media(pointer:coarse) and (max-height:600px){.walk #cyclesBar{left:auto;right:14px;top:74px}}
`;
const idOk = value => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);
const startup = '请双击本机的“启动完整漫游.cmd”，在打开的网页中使用 Blender 渲染。';
const sizes = (w,h) => w+' × '+h;
const coords = ([x,y,z]) => [x-150,z,y-213];

function snapshot(cam, canvas, byKey) {
  const eye=cam.getWorldPosition(cam.position.clone());
  const dir=cam.getWorldDirection(cam.position.clone());
  const aspect=cam.aspect, fov=cam.getEffectiveFOV();
  // For free movement, focus a few metres ahead inside the building, or
  // towards the ground when flying high / viewing the entire campus.
  const depth=Math.max(9,Math.abs(eye.y)/Math.max(.12,-dir.y));
  const aim=eye.clone().addScaledVector(dir,Math.min(depth,1500));
  const dusk=document.getElementById('light')?.getAttribute('aria-pressed')==='true';
  const req={eye:eye.toArray(),aim:aim.toArray(),fov,aspect,frame:dusk?240:48};
  const view=byKey.get(canvas.dataset.shot);
  if(view){
    const original=eye.clone().fromArray(coords(view.eye));
    const direction=eye.clone().fromArray(coords(view.aim)).sub(original).normalize();
    if(eye.distanceTo(original)<.00001 && dir.distanceTo(direction)<.000001){
      req.eye=original.toArray();
      req.aim=coords(view.aim);
      req.cameraKey=view.key;
      if(view.frame) req.frame=view.frame;
    }
  }
  return req;
}

async function api(path, body) {
  if(location.protocol!=='http:'||location.hostname!=='127.0.0.1')throw Error(startup);
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
  try{
    const options={cache:'no-store',signal:ctrl.signal,redirect:'error'};
    if(body)Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const res=await fetch('/render'+path,options), data=await res.json();
    if(!res.ok && !data.message)throw Error();
    return {...data,code:res.status};
  }catch{
    throw Error('暂时无法连接本机渲染服务。'+startup);
  }finally{clearTimeout(timer);}
}

export function attachCycles(cam,canvas,views,walker){
  const byKey=new Map(views.map(v=>[v.key,v]));
  const css=document.createElement('style');
  css.textContent=style;
  document.head.append(css);
  const bar=document.createElement('div');
  bar.id='cyclesBar';bar.className='glass hud free';
  bar.innerHTML=`
    <button id="cyclesTrigger" aria-haspopup="dialog" title="使用 Blender Cycles 渲染当前视角">${iris}<span>Blender 渲染</span></button>
    <button id="cyclesFirst" aria-haspopup="dialog" title="直接查看来秀楼的 Blender 原图" hidden>${picture}查看原图</button>`;
  const dlg=document.createElement('dialog');
  dlg.id='cyclesDialog';dlg.setAttribute('aria-labelledby','cyHeading');
  dlg.innerHTML=`
    <section class="cy-card">
      <header><h2 id="cyHeading">Blender 原图</h2><button class="cy-exit" autofocus>${arrow}返回漫游</button></header>
      <div class="cy-inset" role="status"><b id="cyName"></b><small id="cyInfo"></small><progress id="cyProgress" hidden></progress></div>
      <p id="cyNote"></p>
      <button class="cy-primary" id="cySubmit" hidden>${iris}<span>渲染当前视角</span></button>
      <div class="cy-library" hidden><small id="cyCount"></small><div id="cyList"></div></div>
    </section>
    <section class="cy-photo" hidden>
      <div id="cyStage"><img alt="Blender 渲染原图"></div>
      <footer>
        <button class="cy-exit">${arrow}返回漫游</button>
        <div id="cyCaption"><b></b><small></small></div>
        <div class="cy-tray"><button id="cyZoom">原尺寸</button><a id="cySave" download>${save}下载原图</a></div>
      </footer>
    </section>`;
  document.body.append(bar,dlg);
  const get=sel=>dlg.querySelector(sel);
  const trigger=bar.querySelector('#cyclesTrigger'), firstBtn=bar.querySelector('#cyclesFirst');
  const card=get('.cy-card'),photo=get('.cy-photo'),submit=get('#cySubmit'),progress=get('#cyProgress');
  const stage=get('#cyStage'),image=get('img'),saveLink=get('#cySave'),zoom=get('#cyZoom');
  const library=get('.cy-library'),list=get('#cyList');
  let images=[],first=null,active=null,request=null,mode='',token=0,timer,submitting=false;
  let recent=null, failure='', watchId=0, firstCheck=false;
  const caption=key=>byKey.get(key)?.title||'自由视角';
  function barState(){
    const label=active||submitting?'查看进度':failure?'渲染提示':recent?'原图已就绪':'Blender 渲染';
    trigger.querySelector('span').textContent=label;
    trigger.title=active?'查看 Blender 渲染进度':'使用 Blender Cycles 渲染当前视角';
    bar.toggleAttribute('data-active',!!active||submitting);
    firstBtn.hidden=!first;
  }
  function updateList(){
    list.replaceChildren();
    library.hidden=!images.length;
    get('#cyCount').textContent='本机原图 · '+images.length+' 张';
    for(const [index,item] of images.entries()){
      const b=document.createElement('button');
      b.innerHTML=picture+'<span></span><small></small>';
      const label=item.cameraKey?caption(item.cameraKey):'自由视角 · '+String(images.length-index).padStart(2,'0');
      b.querySelector('span').textContent=label;
      b.querySelector('small').textContent=sizes(item.width,item.height);
      b.title=label;b.onclick=()=>view(item.id);
      list.append(b);
    }
  }
  function display(name,info,note,working=false,action=''){
    card.hidden=false;photo.hidden=true;
    dlg.removeAttribute('data-photo');dlg.setAttribute('aria-labelledby','cyHeading');
    get('#cyName').textContent=name;get('#cyInfo').textContent=info;
    get('#cyNote').textContent=note;get('#cyNote').hidden=!note;
    submit.hidden=!action;submit.querySelector('span').textContent=action;
    progress.hidden=!working;
    const pair=info.match(/(\d+)\s*\/\s*(\d+)/);
    if(pair && +pair[2]>0){progress.max=+pair[2];progress.value=+pair[1];}
    else progress.removeAttribute('value');
  }
  function details(info=''){
    const a=request.aspect,dim=a>=1?sizes(1920,Math.round(1920/a)):sizes(Math.round(1920*a),1920);
    mode='details';
    display(caption(request.cameraKey),dim+' · 16 位 PNG · Cycles 512 采样上限',
      info||'使用本机 v7 原场景的灯光、材质和景深。渲染可能需要几分钟，已有同视角原图会直接打开。',false,'渲染当前视角');
  }
  function fail(note){
    mode='error';
    display('暂时无法查看','Blender · 本机渲染',note,false,'重新检查');
  }
  function showProgress(info){
    mode='progress';
    display('正在渲染',info,'你可以先返回漫游。请保持本机服务运行，稍后点“查看进度”即可。',true);
  }
  function toggleZoom(on){
    stage.toggleAttribute('data-zoom',on);
    zoom.textContent=on?'适合窗口':'原尺寸';
    zoom.setAttribute('aria-pressed',String(on));
    if(on){stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;}
  }
  function view(id){
    if(!idOk(id)||!dlg.open)return;
    const t=++token;
    const item=images.find(x=>x.id===id);
    const title=caption(item?.cameraKey);
    mode='photo';
    display('正在读取原图',title,'',true);
    image.onload=()=>{
      if(t!==token||!dlg.open)return;
      if(recent===id)recent=null;
      barState();
      card.hidden=true;photo.hidden=false;
      dlg.setAttribute('data-photo','');dlg.setAttribute('aria-labelledby','cyCaption');
      get('#cyCaption b').textContent=title;
      get('#cyCaption small').textContent=sizes(image.naturalWidth,image.naturalHeight)+' · Cycles · 16 位 PNG';
      saveLink.href=image.src;
      saveLink.download='省丹中_v7_'+(item?.cameraKey||'自由视角')+'_'+id.slice(0,8)+'.png';
      toggleZoom(false);
      photo.querySelector('button').focus({preventScroll:true});
    };
    image.onerror=()=>{if(t===token&&dlg.open)fail('原图读取失败，请检查本机服务和 jobs 目录。');};
    image.alt=title+' · Blender 渲染原图';
    image.src='/render/'+id+'.png';
  }
  async function refresh(){
    const data=await api('');
    if(!Array.isArray(data.images))throw Error(startup);
    images=data.images.filter(x=>idOk(x.id));
    first=idOk(data.first)?data.first:null;
    if(idOk(data.active)&&data.active!==active)watch(data.active);
    barState();
    if(dlg.open)updateList();
  }
  function watch(id){
    clearTimeout(timer);active=id;failure='';recent=null;barState();
    const seq=++watchId;
    async function poll(){
      let result;
      try{result=await api('/'+id);}catch(e){result={state:'error',message:e.message};}
      if(seq!==watchId)return;
      if(result.state==='queued'||result.state==='running'){
        if(dlg.open&&mode==='progress')showProgress(result.message);
        timer=setTimeout(poll,2500);
        return;
      }
      active=null;
      if(result.state==='done'){
        recent=id;
        await refresh().catch(()=>{});
        if(dlg.open&&mode==='progress')view(id);
      }else{
        failure=result.message||'无法取得本机渲染进度。';
        if(dlg.open&&mode==='progress')fail(failure);
      }
      barState();
    }
    poll();
  }
  async function open(firstOnly){
    const t=++token;
    firstCheck=firstOnly;
    mode=firstOnly?'first':'check';
    display('正在读取本机原图','Blender Cycles','',true);
    if(!dlg.open){
      walker?.release();walker?.resetInput();
      dlg.showModal();
    }
    if(!firstOnly)request=snapshot(cam,canvas,byKey);
    try{
      await refresh();
      if(t!==token||!dlg.open)return;
      if(firstOnly){
        if(first)view(first);
        else display('来秀楼原图尚未就绪','请稍后再查看。','',false,'重新检查');
      }else if(active||submitting)showProgress('正在查询进度…');
      else if(recent&&images.some(x=>x.id===recent))view(recent);
      else{details(failure);failure='';barState();}
    }catch(e){if(t===token&&dlg.open)fail(e.message);}
  }
  submit.onclick=async()=>{
    if(submitting)return;
    if(mode!=='details'||active)return open(firstCheck);
    submitting=true;barState();showProgress('正在提交当前视角…');
    const t=token;
    try{
      const data=await api('',request);
      if(data.state==='done'&&idOk(data.id)){
        recent=data.id;
        await refresh().catch(()=>{});
        if(t===token&&dlg.open)view(data.id);
      }else if(data.code===409){
        await refresh();
        if(!active)throw Error(data.message);
        if(t===token&&dlg.open)showProgress('已有视角正在渲染，当前视角尚未提交。');
      }else if(idOk(data.id)&&['queued','running'].includes(data.state)){
        if(t===token&&dlg.open)showProgress(data.message);
        watch(data.id);
      }else throw Error(data.message||'未能启动本机渲染。');
    }catch(e){failure=e.message;if(t===token&&dlg.open)fail(failure);}
    finally{submitting=false;barState();}
  };
  trigger.onclick=()=>open(false);
  firstBtn.onclick=()=>open(true);
  document.addEventListener('show-original',()=>open(true));
  image.onclick=zoom.onclick=()=>toggleZoom(!stage.hasAttribute('data-zoom'));
  for(const b of dlg.querySelectorAll('.cy-exit'))b.onclick=()=>dlg.close();
  dlg.addEventListener('keydown',event=>event.stopPropagation());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
  dlg.addEventListener('close',()=>{
    ++token;mode='';image.onload=image.onerror=null;image.removeAttribute('src');
    canvas.focus({preventScroll:true});
  });
  // Discover already-rendered stills and reconnect to an existing job on reload.
  async function discover(){
    try{
      if(!document.hidden&&!dlg.open&&!active&&!submitting)await refresh();
      // The initial still can finish in a separate Blender process after boot.
      if(!first)setTimeout(discover,30000);
    }catch{/* Static/offline openings still allow the user to read launch instructions. */}
  }
  discover();
}
