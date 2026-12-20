import {tours73} from './tours73.js';
// These walkable inspection points are independent of the registered Blender cameras.
// Keep the original source IDs and camera lookup, including render requests, unchanged.
function inside(cx,cy,deg,x,y,z) {
  const a=deg*Math.PI/180;
  return [cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a),z];
}
const music=(...p)=>inside(201.3,293.45,8.5,...p);
const english=(...p)=>inside(162.75,306.8,98.5,...p);
export const reviewPoints=[
  ['cd','成达楼 · 南翼五层出梯口','西侧通行，东侧设栏',[126.73,117.42,16.53],[127.29,121.68,13.84]],
  ['foyer','成达楼 · 一层门厅侧门','门后转向接阶为推定',[134.47,113.85,2.334],[134.47,116.72,1.86]],
  ['lx','来秀楼 · 五层跨楼接阶','接口位置及五级短阶为推定',[148.14,214.80,17.365],[151.66,214.80,15.98]],
  ['west','西端楼翼 · 四层连桥','跨楼转台为推定',[79.92,217.27,12.958],[79.95,221.12,12.46]],
  ['dc','大成楼 · 北翼四层上行','踏面与斜板接缝',[93.9,170,13.38],[88.96,170,14.24]],
  ['wc','文昌楼 · 四层转角教室','调整桌椅排布，保留座位',[153.70,244.49,12.898],[157.34,248.85,12.04]],
  ['wstairs','文昌楼 · 西厅四层南侧','补充梯位与走向为推定',[162.57,258.98,12.898],[168.63,258.98,16.42]],
  ['lib','图书馆 · 首层内门接阶','楼体归属与室内格局为推定',[122.42,171.43,2.256],[122.42,168.18,1.03]],
  ['art','音美教学翼 · 二层折返梯','梯位与门位为推定',music(21.16,.35,6.384),music(21.16,-5.2,7.73)],
  ['english','濂溪楼 · 英语教室旁的楼梯','直翼方位为推定',english(10.446,1.69,4.661),english(10.446,-2.91,5.37)]
].map(([key,title,note,eye,aim])=>({
  key:'verify_'+key,title:title+'（'+note+'）',kind:'教学楼核验',eye,aim,lens:16,refs:[],review:true
}));
// Survey coordinates [east, south, floor elevation], in metres.
// The exterior stair reaches the second floor. Continue on the east stair.
export const lxClimb=[
 [132.04,225.045,.124],[130.16,225.045,.143],[123.012,225.045,1.437],
 [123.012,222.817,1.437],[129.94,222.817,2.589],[136,222.817,4.07],
 [136,218.68,4.085],[142.102,218.68,4.085],[142.102,215.872,4.085],[141.495,215.872,4.085]];
for(let j=1;j<4;j++){
 const fs=[.746,4.085,7.897,11.783,15.735],m=(fs[j]+fs[j+1])/2,t=fs[j+1];
 lxClimb.push([141.495,211.066,m],[142.65,211.066,m],[142.65,215.872,t]);
 if(j<3)lxClimb.push([141.495,215.872,t]);
}
lxClimb.push([142.65,218.68,15.735],[139.01,218.68,15.605]);
const westRun=[[88.82,218.316,.12]];
const westZ=[.12,4.085,7.925,11.765,15.605];
for(let j=0;j<4;j++){
 const h=westZ[j+1],m=(westZ[j]+h)*.5-(j?.015:.0075);
 westRun.push([83.407,218.316,m],[83.407,219.18,m],[88.82,219.18,h],[88.82,218.316,h]);
}
westRun.push([83.38,218.316,17.09],[83.38,218.995,17.09]);
const eastRun=[[141.533,220.53,.068],[141.495,215.872,.746],[141.495,211.066,2.4155],
 [142.65,211.066,2.4155],[142.65,215.872,4.085],...lxClimb.slice(9)];
export const walkRoutes={...Object.fromEntries(tours73.map(({view,ps})=>[view.key,ps])),lx72_start:lxClimb,lx72_west1:westRun,lx72_east1:eastRun};
export const climbViews=[
 ['start','门口大楼梯',0,[125,225.045,2.06]],
 ['turn','大阶折返平台',3,[132,222.817,4.7]],
 ['arrival','二层入口',5,[136,218.68,5.32]],
 ['east1','一层东侧短阶',eastRun[0],[141.495,215.872,2.04]],
 ['east','二层东梯',9,[141.495,211.066,6.52]],
 ['three','三层东梯',13,[141.495,211.066,10.32]],
 ['four','四层东梯',17,[141.495,211.066,14.22]],
 ['top','五层东梯出口',20,[142.65,218.68,17.07]],
 ['west1','一层西梯',westRun[0],[84,218.316,2.36]],
 ['west','二层西梯',[88.82,218.316,4.085],[84,218.316,6.37]],
 ['roof','五层西侧上平台',[88.82,218.316,15.605],[84,218.316,18.04]]
].map(([key,title,at,aim])=>{
 const [e,s,h]=Array.isArray(at)?at:lxClimb[at];
 return {key:'lx72_'+key,title:'来秀楼 · '+title,kind:'来秀楼上行 · 路线及尺寸推定',refs:[],climb:true,eye:[e,s,h+1.675],aim,lens:16};
});


const $ = id => document.getElementById(id);
const make = (tag, cls, label) => {
  const el = document.createElement(tag);
  el.className = cls;
  if (label) el.textContent = label;
  return el;
};
const versions = /^(?:gym7_|dc7_|lx7_|w[cy]_\w+7$)/;
const groups = [
  ['逐层步行', /^walk73_/],
  ['来秀楼上行', /^lx72_/],
  ['教学楼核验', /^verify_/],
  ['来秀楼', /^(?:lx7_|laixiu_|lx_(?:shelf|pass|end)|reading_|west_bell|tiles$|f000240)/],
  ['成达楼', /^(?:cd|chengda|canteen$|theatre$|court$|truss$)/],
  ['大成楼', /^(?:dc|north_|xu_)/],
  ['文昌楼', /^(?:wenchang|wc_(?!turn)|hall_(?:wenchang|laixiu))/],
  ['文昌苑', /^(?:wy_|wc_turn|f000216)/],
  ['体育馆与球场', /^(?:gym|pingpong|trackside|grandstand|canopy|backboard|hall_swim)/],
  ['宿舍区', /^(?:dorm_|east_)/],
  ['濂溪楼与音美楼', /^(?:art_|lx_|curve$|f000264)/],
  ['图书馆与校史馆', /^(?:library|archive_|notice_|square_)/],
  ['实验教学区', /^west_/],
  ['学生食堂', /^dining_/],
  ['砚池与笔架山', /^(?:stele|stone|pond|vine_walk|beast|steps|sign|gallery|hill_|f000144)/],
  ['南门与南苑', /^(?:gate|plaza_|xuesi|sunken|f0000|f0001)/]
];
function normalize(s) {
  return s.normalize('NFKC').toLowerCase().replace(/[\s·]/g, '')
    .replace(/([1-9])(?:层|楼|f)/g, (_, n) => '一二三四五六七八九'[+n-1]+'层')
    .replace(/([一二三四五六七八九])楼/g, '$1层').replace(/首层/g,'一层');
}
function details(view) {
  const title = view.title.replace(/（[^）]+）$/, '');
  const caution = view.title.match(/（([^）]+)）$/)?.[1];
  const note = view.walk73 ? view.kind.slice(7) : caution || (/推定|示意|推演|待核/.test(view.kind) ? view.kind.split(' · ').pop() : '');
  const group = groups.find(([,pattern])=>pattern.test(view.key))?.[0] || '校园其他区域';
  const recent = versions.test(view.key);
  const terms = normalize([view.title, group, view.key, view.kind, ...view.refs, recent?'v7':''].join(' '));
  return { view, title, group, recent, note, terms };
}

export function createShots({views, position, choose, close}) {
  views = [...views,...reviewPoints,...climbViews,...tours73.map(t=>t.view)];
  const items = views.map(details);
  const input=$('shotSearch'), filter=$('shotGroup'), list=$('shotList'), cursor=$('shotPin');
  let current=null, results=items, queue=items;
  const groupCounts = new Map();
  for (const item of items) groupCounts.set(item.group, (groupCounts.get(item.group)||0)+1);
  const newCount = items.filter(item=>item.recent).length;
  filter.add(new Option('全部区域',''));
  if (newCount) filter.add(new Option('v7 实拍 · '+newCount, 'v7'));
  for (const [name] of [...groups,['校园其他区域']]) {
    if (groupCounts.has(name)) filter.add(new Option(name+' · '+groupCounts.get(name),name));
  }
  function showPin(item) {
    cursor.hidden = !item;
    if (!item) return;
    position(item.view.eye[0],item.view.eye[1],cursor);
    cursor.title=item.view.title;
  }
  function select(item) {
    if (!item) return;
    queue=results.length>1?results:items;
    choose(item.view);
  }
  for (const item of items) {
    const {view, title, note, recent} = item;
    const b = make('button','shotRow');
    b.dataset.key=view.key;
    b.title=[view.title, view.kind, view.refs.join(' ')].filter(Boolean).join('\n');
    const line = make('span','shotName', title);
    const meta = make('span','shotMeta');
    if (view.review) meta.append(make('b','newShot','v7.1'));
    if (recent) meta.append(make('b','newShot','v7'));
    const ids = view.refs.join('  ');
    if (ids) meta.append(make('span','shotRefs',ids));
    if (note) meta.append(make('span','shotNote',note));
    if (!ids && !note) meta.append(make('span','shotRefs',view.kind));
    b.append(line,meta);
    b.onclick=()=>select(item);
    b.onmouseenter=b.onfocus=()=>showPin(item);
    b.onkeydown=e=>{
      const direction=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;
      if(!direction)return;
      e.preventDefault();
      const next=results.indexOf(item)+direction;
      if(next<0)input.focus();
      else results[next]?.button.focus();
    };
    item.button=b;
    list.append(b);
  }
  function update(reveal=false) {
    const group=filter.value, query=input.value.trim().split(/\s+/).map(normalize);
    results=[];
    for(const item of items) {
      const yes=(!group||(group==='v7'?item.recent:item.group===group)) &&
        query.every(term=>item.terms.includes(term));
      item.button.hidden=!yes;
      item.button.setAttribute('aria-current',String(item===current));
      if(yes) results.push(item);
    }
    $('shotCount').textContent=results.length+(group==='逐层步行'?' 条路线':' 个机位');
    $('shotEmpty').hidden=!!results.length;
    const focus=reveal&&results.includes(current)?current:results[0];
    list.scrollTop=focus?.button.offsetTop || 0;
    showPin(focus);
  }
  input.addEventListener('input',()=>update());
  filter.onchange=()=>update();
  input.onkeydown=e=>{
    if (e.isComposing||e.keyCode===229) return;
    if(e.key==='Enter'){e.preventDefault();select(results[0]);}
    if(e.key==='ArrowDown'){e.preventDefault();results[0]?.button.focus();}
  };
  $('shotReset').onclick=()=>{filter.value=input.value='';update();input.focus();};
  function changeTab(shots,focus=true) {
    $('atlas').classList.toggle('shotMode',shots);
    $('tabShots').setAttribute('aria-pressed', String(shots));
    $('tabMap').setAttribute('aria-pressed', String(!shots));
    $('shotPanel').hidden=!shots;
    $('mapStops').hidden=shots;
    if (shots) {
      update(true);
      // Avoid opening an on-screen keyboard before a tap.
      if(focus&&matchMedia('(pointer: fine)').matches) input.focus({preventScroll:true});
      else if(focus) $('tabShots').focus({preventScroll:true});
    } else {
      cursor.hidden=true;
      if(focus)$('tabMap').focus({preventScroll:true});
    }
  }
  $('tabMap').onclick=()=>changeTab(false);
  $('tabShots').onclick=()=>changeTab(true);
  $('mapClose').onclick=close;
  function show(view) {
    current=items.find(x=>x.view===view)||null;
    $('shotBar').hidden=!current;
    if(!current) return;
    if(view.climb && (queue===items||!queue.includes(current)))queue=items.filter(i=>i.view.climb&&!!i.view.walk73===!!view.walk73);
    if(view.review && (queue===items||!queue.includes(current)))queue=items.filter(i=>i.view.review);
    if(!queue.includes(current))queue=items;
    const {title,note}=current;
    $('shotCaption').textContent=title;
    $('shotName').title=[view.title,view.kind,view.refs.join(' ')].join('\n');
    const id=view.refs.slice(0,2).join('  ');
    $('shotDetails').textContent=[id,note||(!id?view.kind:'')].filter(Boolean).join(' · ');
    $('shotPrev').disabled=$('shotNext').disabled=queue.length<2;
  }
  function step(dir) {
    if(!current||queue.length<2)return;
    choose(queue[(queue.indexOf(current)+dir+queue.length)%queue.length].view);
  }
  $('shotPrev').onclick=()=>step(-1);
  $('shotNext').onclick=()=>step(1);
  function find(token){
    const s=token.toLowerCase();
    return views.find(v=>v.key.toLowerCase()===s)||
      views.find(v=>v.refs.some(ref=>ref.toLowerCase()===s));
  }
  return {changeTab,step,show,find};
}
