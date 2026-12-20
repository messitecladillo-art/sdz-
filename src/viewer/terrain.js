import { Box3, Matrix4, Vector3 } from 'three';

// World metres. Index the unbatched geometry once, keeping just the collision
// triangles. The index is independent of the renderer's visibility / LOD changes.
const CELL = 3, RADIUS = .18, STEP = .34, DROP = .52, HEAD = 1.69;
const DIRECTION_EPS = 1e-7;
const key = (i, j) => i + j * 65536;
const scratch = new Vector3();
const localBox = new Box3(), localMatrix = new Matrix4();
const clipA = new Float64Array(18), clipB = new Float64Array(18);

// Packed faces: xyz for a,b,c, lower/upper Y, min/max X, min/max Z, inverse
// projected determinant, flags. Cells hold small integer IDs, never copies.
const SHIFT=13, MASK=(1<<SHIFT)-1, STRIDE=17;
const OUTDOOR=1, HILLSIDE=2, INTERIOR=4, STAIR=8;
function clipAt(input, count, output, level, above, offset=0) {
  let n = 0;
  for (let i = 0; i < count; i++) {
    const j = offset + (i + count - 1) % count * 3, k = offset + i * 3;
    const inside = above ? input[k+1] >= level : input[k+1] <= level;
    const previous = above ? input[j+1] >= level : input[j+1] <= level;
    if (inside !== previous) {
      const t = (level - input[j+1]) / (input[k+1] - input[j+1]);
      output[n++] = input[j] + t*(input[k]-input[j]);
      output[n++] = level;
      output[n++] = input[j+2] + t*(input[k+2]-input[j+2]);
    }
    if (inside) {
      output[n++] = input[k]; output[n++] = input[k+1]; output[n++] = input[k+2];
    }
  }
  return n/3;
}


function intersectsBody(v, off, x, z, bottom, top, contact) {
  if (x < v[off+11]-RADIUS || x > v[off+12]+RADIUS ||
      z < v[off+13]-RADIUS || z > v[off+14]+RADIUS ||
      bottom >= v[off+10] || top <= v[off+9]) return false;
  let n = clipAt(v, 3, clipA, bottom, true, off);
  if (!n) return false;
  n = clipAt(clipA, n, clipB, top, false);
  if (!n) return false;
  let best = Infinity, vx = 0, vz = 0, positive = false, negative = false;
  for (let i = 0; i < n; i++) {
    const j = i*3, k = (i+1)%n*3;
    const ex = clipB[k]-clipB[j], ez = clipB[k+2]-clipB[j+2];
    const px = x-clipB[j], pz = z-clipB[j+2], cross = ex*pz - ez*px;
    positive ||= cross > 1e-8; negative ||= cross < -1e-8;
    const t = Math.max(0,Math.min(1,(px*ex+pz*ez)/(ex*ex+ez*ez || 1)));
    const dx = px-ex*t, dz = pz-ez*t, d = dx*dx+dz*dz;
    if (d < best) { best=d; vx=dx; vz=dz; }
  }
  // A vertical face projects to a segment; only a real polygon can contain the centre.
  if (best > RADIUS*RADIUS && (positive === negative || !v[off+15])) return false;
  const len=Math.sqrt(best);
  if (len>1e-6) { contact.x=vx/len; contact.z=vz/len; }
  else { contact.x=0; contact.z=0; }
  return true;
}


function atXZ(v, o, x, z) {
  if (x<v[o+11]-.00001 || x>v[o+12]+.00001 || z<v[o+13]-.00001 || z>v[o+14]+.00001) return null;
  const dx=x-v[o], dz=z-v[o+2], inv=v[o+15];
  const a=(dx*(v[o+8]-v[o+2])-dz*(v[o+6]-v[o]))*inv;
  const b=((v[o+3]-v[o])*dz-(v[o+5]-v[o+2])*dx)*inv;
  if (a<-.00001 || b<-.00001 || a+b>1.00001) return null;
  return v[o+1]+a*(v[o+4]-v[o+1])+b*(v[o+7]-v[o+1]);
}

export function createTerrain(root) {
  const cells = new Map(), templates = new Map(), samples=[], contact={x:0,z:0};
  const blocks=[];
  let count=0;
  const campusModel = root.children.some(o => /总图|教学区|来秀楼/.test(o.userData?.name || o.name));
  const bounds = new Box3();
  function store(minX,maxX,minZ,maxZ,category,value,radius=0) {
    const i1=Math.floor((maxX+radius)/CELL),j1=Math.floor((maxZ+radius)/CELL);
    for(let i=Math.floor((minX-radius)/CELL);i<=i1;i++)
      for(let j=Math.floor((minZ-radius)/CELL);j<=j1;j++) {
        const id=key(i,j);
        let bucket=cells.get(id);
        if(!bucket) { bucket={floor:[],wall:[],shell:[],proxy:[]};cells.set(id,bucket); }
        bucket[category].push(value);
      }
  }
  const cellAt=(x,z)=>cells.get(key(Math.floor(x/CELL),Math.floor(z/CELL)));
  function proxy(owner, kind) {
    const meshes=[];
    owner.traverse(o=>{if(o.isMesh)meshes.push(o);});
    if(!meshes.length)return;
    const id=meshes[0].geometry.uuid;
    let shape=templates.get(id);
    if(!shape) {
      const box=new Box3(),inverse=owner.matrixWorld.clone().invert();
      const trunk=kind==='tree';
      for(const mesh of meshes) {
        if(trunk && mesh!==meshes[0])continue;
        const g=mesh.geometry;localMatrix.multiplyMatrices(inverse,mesh.matrixWorld);
        if(trunk) {
          const pos=g.getAttribute('position');
          for(let i=0;i<pos.count;i++){
            scratch.fromBufferAttribute(pos,i).applyMatrix4(localMatrix);
            if(scratch.y>.40 && scratch.y<1.35)box.expandByPoint(scratch);
          }
        } else {
          if(!g.boundingBox)g.computeBoundingBox();
          localBox.copy(g.boundingBox).applyMatrix4(localMatrix);box.union(localBox);
        }
      }
      if(box.isEmpty())box.set(new Vector3(-.24,0,-.24),new Vector3(.24,1,.24));
      shape={box};templates.set(id,shape);
    }
    const b=shape.box,e=owner.matrixWorld.elements;
    const cx=(b.min.x+b.max.x)*.5,cz=(b.min.z+b.max.z)*.5;
    scratch.set(cx,0,cz).applyMatrix4(owner.matrixWorld);
    const x=scratch.x,z=scratch.z, sx=Math.hypot(e[0],e[2])||1,sz=Math.hypot(e[8],e[10])||1;
    const ux=e[0]/sx,uz=e[2]/sx,vx=e[8]/sz,vz=e[10]/sz;
    const shrink=kind==='hedge' ? .67:kind==='car' ? .93:1;
    const rx=Math.max(.07,(b.max.x-b.min.x)*.5*sx*shrink),rz=Math.max(.07,(b.max.z-b.min.z)*.5*sz*shrink);
    const ax=Math.abs(ux)*rx+Math.abs(vx)*rz,az=Math.abs(uz)*rx+Math.abs(vz)*rz;
    const base=e[13],lo=base+(kind==='tree'?0:b.min.y)*e[5];
    store(x-ax,x+ax,z-az,z+az,'proxy',{x,z,ux,uz,vx,vz,rx,rz,lo,hi:kind==='tree'?base+3.5*e[5]:base+b.max.y*e[5],
      round:kind!=='car'},RADIUS);
  }

  let xyz=new Float32Array(65536);
  function geometry(mesh,name) {
    const g=mesh.geometry,p=g?.attributes.position;
    if(!p || /Water375845|砚池.*@|@375845/i.test(mesh.material?.name||''))return;
    const hill=/林下山径|读书长廊 · 拼花卵石/.test(name);
    const natural=/林下山径与原山脊/.test(name);
    const bridge=/锁翠桥|环青桥 · 卵石|学思桥 · (单拱|下沉)/.test(name);
    const road=/总图|田径场|球场｜|岸线与环山水道|池北扶栏与小径|环池步道|禁停黄格/.test(name);
    const shell=/^(?:0[1-4] .*｜|06 南苑｜校史陈列室|南门 · 西侧)/.test(name);
    const basement=/车库|球场坡道|学思桥/.test(name);
    // The old lib stairs and the three east bridge transitions split across
    // differently named meshes. Keep both halves of their bevel joints.
    const stair=!bridge&&!hill&&/梯|台阶|横向大阶|短阶|接阶|踏步|四级石阶|银灰砖门架与跨路通廊/.test(name);
    const desks=/教室 · 排列课桌椅|^课桌组合/.test(name);
    const minArea2=desks ? .011 : (hill||bridge) ? .000001 :
      /窗帘与教室构造/.test(name) ? .09 : /梯|步|坡道|台阶|挑台|看台|车库/.test(name) ? .0036 : .018;
    const furniture=desks||/活动布置 · 塑料凳|折椅 · 共享|连体桌椅|八人桌|自行车|踏板车/.test(name);
    if(xyz.length<p.count*3)xyz=new Float32Array(p.count*3);
    const e=mesh.matrixWorld.elements;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      xyz[3*i]  =e[0]*x+e[4]*y+e[8]*z+e[12];
      xyz[3*i+1]=e[1]*x+e[5]*y+e[9]*z+e[13];
      xyz[3*i+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
    }
    const indices=g.index?.array,num=g.index?.count??p.count;
    for(let i=0;i<num;i+=3){
      const a=(indices?indices[i]:i)*3,b=(indices?indices[i+1]:i+1)*3,c=(indices?indices[i+2]:i+2)*3;
      const ax=xyz[a],ay=xyz[a+1],az=xyz[a+2], bx=xyz[b],by=xyz[b+1],bz=xyz[b+2], cx=xyz[c],cy=xyz[c+1],cz=xyz[c+2];
      const lo=Math.min(ay,by,cy),hi=Math.max(ay,by,cy);
      if(campusModel && !basement && hi<-.15) continue;
      const x1=bx-ax,y1=by-ay,z1=bz-az,x2=cx-ax,y2=cy-ay,z2=cz-az;
      const nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2;
      const area2=nx*nx+ny*ny+nz*nz;
      // Ignore tiny fasteners, lettering, bevels, etc. Retain even short
      // triangulated strips on roads, bridge crowns and graded pathways.
      // Several real stone caps are split at wall lines into 30–54 mm
      // strips. Keep their flat, upward faces without inflating vertical walls.
      const treadStrip=stair && hi-lo<.0002 && ny>.037;
      if(area2<minArea2&&!treadStrip)continue;
      if(desks && ny>-.103)continue;
      const area=Math.sqrt(area2),up=ny/area;
      const floor=!furniture && (up>.57 || road&&hi<.34&&up<-.98) &&
        (hill||bridge||road&&hi<.4||ny>.049||treadStrip) && (!campusModel||basement||lo>=-.15);
      const solid=shell && Math.abs(up)>.97 && area>.065;
      const wall=(Math.abs(up)<.58 && (hi-lo>.08 || area>.056)) ||
        (up<-.58 && area>.048 && (!campusModel || basement || hi>.36));
      if(!floor&&!wall&&!solid)continue;
      const minX=Math.min(ax,bx,cx),maxX=Math.max(ax,bx,cx),minZ=Math.min(az,bz,cz),maxZ=Math.max(az,bz,cz);
      const id=count++,off=(id&MASK)*STRIDE;
      if(!off)blocks.push(new Float32Array((MASK+1)*STRIDE));
      const out=blocks[id>>SHIFT];
      out[off]=ax;out[off+1]=ay;out[off+2]=az;
      out[off+3]=bx;out[off+4]=by;out[off+5]=bz;
      out[off+6]=cx;out[off+7]=cy;out[off+8]=cz;
      out[off+9]=lo;out[off+10]=hi;
      out[off+11]=minX;out[off+12]=maxX;out[off+13]=minZ;out[off+14]=maxZ;
      out[off+15]=Math.abs(ny)>1e-8?-1/ny:0;
      const earth=hill || bridge&&hi<1.23 || hi<.39;
      out[off+16]=(stair?STAIR:0)|(earth?OUTDOOR:0)|(natural?HILLSIDE:0)|(!shell&&!road&&ny>.22?INTERIOR:0);
      if(floor){
        store(minX,maxX,minZ,maxZ,'floor',id);
        bounds.expandByPoint(scratch.set(minX,lo,minZ));bounds.expandByPoint(scratch.set(maxX,hi,maxZ));
        if(area>3 && (road || !campusModel))samples.push([(ax+bx+cx)/3,(az+bz+cz)/3]);
      }
      if(wall)store(minX,maxX,minZ,maxZ,'wall',id,RADIUS);
      if(solid)store(minX,maxX,minZ,maxZ,'shell',id);
    }
  }
  for(const owner of root.children) {
    const name=owner.userData?.name || owner.name || '';
    if(/底景|路缘与山径落叶/.test(name))continue;
    if(owner.userData?.plant && owner.userData.part && !owner.userData.part.includes('原枝干与基座'))continue;
    // Those two mixed foliage batches span whole pathways, unlike single shrubs.
    if(owner.userData?.plant && /^园林写实/.test(name))continue;
    const type=/^~?car[0-9]/i.test(name)?'car':
      /^~?hedge|修剪灌木/i.test(name)?'hedge':
      owner.userData?.plant||/^~?(cam[012]|cedar|willow|gold)(?:[.\d_]|$)/i.test(name)?'tree':null;
    if(type){proxy(owner,type);continue;}
    if(campusModel && /^(?:09 街景|实景题字|字 · |铭牌|笔架山 · (?:常青藤|灰筒瓦|棕榈|长廊两侧))|菖蒲芒苇|岸坡低灌|零星荷叶|檐顶校庆|四盏红灯笼|青蓝网格植生|石缝垂藤|浅灰绿池床|金秋落叶|悬吊吸声板|圆形吊灯|常绿乔木/.test(name))continue;
    owner.traverse(o=>{if(o.isMesh)geometry(o,o.userData?.name || name);});
  }
  xyz=null;templates.clear();

  let siteFlags=0;
  function floorAt(x,z,limit,min,hint) {
    const bucket=cellAt(x,z);
    if(!bucket)return null;
    let best=-Infinity,cost=Infinity;
    siteFlags=0;
    for(const id of bucket.floor){
      const v=blocks[id>>SHIFT],o=(id&MASK)*STRIDE,flags=v[o+16];
      if(flags&HILLSIDE && v[o+10]>limit+.0001) {
        // Keep the walker above the hillside rather than on its buried base.
        const top=atXZ(v,o,x,z);
        if(top!==null && top>limit+.0001)return null;
      }
      if(v[o+9]>limit || v[o+10]<min)continue;
      const y=atXZ(v,o,x,z);
      if(y===null || y>limit+.0001 || y<min-.0001)continue;
      // A map pin prefers the highest outdoor surface, a camera the nearest
      // storey, and an approaching foot the highest reachable step.
      const score=hint===null && campusModel ? (flags&OUTDOOR?-y:5+Math.abs(y)) :
        Number.isFinite(hint)?Math.max(0,Math.abs(y-hint)-.25)-.001*y:-y;
      if(score<cost){cost=score;best=y;siteFlags=flags;}
      else if(Math.abs(y-best)<.012)siteFlags|=flags;
    }
    return best===-Infinity?null:best;
  }
  // Test the entire swept head band. A point query at the top would miss
  // a thin lintel after a long step or a delayed ground-height adjustment.
  // Keep the horizontal slide normal independent of the vertical query.
  const headContact={x:0,z:0};
  function limitLift(p,extra) {
    if(!(extra>0)||!Number.isFinite(extra))return 0;
    const bucket=cellAt(p.x,p.z);
    if(!bucket)return 0;
    const top=p.y+HEAD;
    let limit=extra;
    for(const id of bucket.wall){
      const v=blocks[id>>SHIFT],o=(id&MASK)*STRIDE;
      if(v[o+10]<top||v[o+9]>=top+limit)continue;
      // Include a face exactly at HEAD, also for paper-thin ceilings.
      if(!intersectsBody(v,o,p.x,p.z,top-.0001,top+limit,headContact))continue;
      let lo=0,hi=limit;
      // Test this face only. Always keep the safe side of the interval.
      while(hi-lo>.0005){
        const mid=(lo+hi)*.5;
        if(intersectsBody(v,o,p.x,p.z,top-.0001,top+mid,headContact))hi=mid;
        else lo=mid;
      }
      limit=lo;
      if(!limit)break;
    }
    return limit;
  }
  function blocked(x,y,z,raisedBase=-Infinity) {
    const bucket=cellAt(x,z);
    if(!bucket)return true;
    contact.x=0;contact.z=0;
    const bottom=y+STEP+.02,top=Math.max(y,raisedBase)+HEAD;
    for(const p of bucket.proxy){
      if(bottom>=p.hi || top<=p.lo)continue;
      const dx=x-p.x,dz=z-p.z,u=dx*p.ux+dz*p.uz,v=dx*p.vx+dz*p.vz;
      let du,dv;
      if(p.round) {
        const ru=p.rx+RADIUS,rv=p.rz+RADIUS;
        if((u/ru)**2+(v/rv)**2>=1)continue;
        du=u/(ru*ru);dv=v/(rv*rv);
      } else {
        du=u-Math.max(-p.rx,Math.min(p.rx,u));dv=v-Math.max(-p.rz,Math.min(p.rz,v));
        if(du*du+dv*dv>=RADIUS*RADIUS)continue;
      }
      const len=Math.hypot(du,dv)||1;contact.x=(du*p.ux+dv*p.vx)/len;contact.z=(du*p.uz+dv*p.vz)/len;return true;
    }

    for(const id of bucket.wall){
      if(intersectsBody(blocks[id>>SHIFT],(id&MASK)*STRIDE,x,z,bottom,top,contact))return true;
    }
    // Block a street-level base slab hidden inside an unmodelled shell.
    // New interior floors and landings can be nested inside older envelopes.
    if(y>.38 || y<-.15 || siteFlags&INTERIOR)return false;
    let winding=0;
    const sample=y+.88;
    for(const id of bucket.shell){
      const v=blocks[id>>SHIFT],o=(id&MASK)*STRIDE;
      if(v[o+9]>sample)continue;
      const h=atXZ(v,o,x+.00019,z+.00013);
      if(h!==null && h<sample) winding += v[o+15]>0?1:-1;
    }
    return winding>0;
  }
  function heightAt(x,z,feetYguess) {
    if(!Number.isFinite(x)||!Number.isFinite(z))return null;
    const y=Number.isFinite(feetYguess) ? floorAt(x,z,feetYguess+1.65,feetYguess-1.65,feetYguess) :
      floorAt(x,z,campusModel?10:Infinity,campusModel?-1.06:-Infinity,null);
    return y===null || blocked(x,y,z)?null:y;
  }
  // Camera origins may pass between tightly packed chairs. Prefer a nearby
  // aisle with enough clearance for a first stride on the same floor.
  function roomToMove(x,y,z) {
    for(let i=0;i<8;i++) {
      const angle=Math.PI*i/4,dx=.174*Math.cos(angle),dz=.174*Math.sin(angle);
      if(advance(scratch.set(x,y,z),dx,dz) && advance(scratch,dx,dz))return true;
    }
    return false;
  }
  function spawn(x,z,feetYguess) {
    if(bounds.isEmpty())return null;
    const level=Number.isFinite(feetYguess);
    x=Math.max(bounds.min.x,Math.min(bounds.max.x,Number.isFinite(x)?x:0));
    z=Math.max(bounds.min.z,Math.min(bounds.max.z,Number.isFinite(z)?z:0));
    let found=null,best=Infinity;
    function probe(xx,zz,d) {
      if(d>=best)return;
      const y=heightAt(xx,zz,feetYguess);
      if(y===null)return;
      // A desk or a rail below a camera is not its intended walking floor.
      const score=d+(level?4*Math.max(0,Math.abs(y-feetYguess)-.32)**2:0);
      if(score<best && (!level || roomToMove(xx,y,zz))){best=score;found=new Vector3(xx,y,zz);}
    }
    probe(x,z,0);
    for(let r=.18;r<=(level?2:24) && r*r<best;r+=r<1 ? .18:.46){
      const n=Math.ceil(2*Math.PI*r/(r<1.4 ? .20:.48));
      for(let i=0;i<n;i++) {
        const a=2*Math.PI*i/n;
        probe(x+r*Math.cos(a),z+r*Math.sin(a),r*r);
      }
    }
    if(found||level)return found;
    for(const [xx,zz] of samples)probe(xx,zz,(x-xx)**2+(z-zz)**2);
    return found;
  }
  function advance(p,dx,dz,raisedBase) {
    contact.x=0;contact.z=0;
    const x=p.x+dx,z=p.z+dz;
    let y=floorAt(x,z,p.y+STEP,p.y-DROP);
    // Bevelled risers can leave <5 mm between the two broad tread faces
    // in the collision index. Require both actual adjacent stair surfaces.
    if(y===null || y<p.y-.065){
      const flags=siteFlags;
      let joined=false;
      for(const d of [0,.007]){
        const h=.007-d;
        const a=floorAt(x-d,z-h,p.y+.202,p.y-.202),af=siteFlags;
        if(a===null || !(af&STAIR))continue;
        const b=floorAt(x+d,z+h,p.y+.202,p.y-.202);
        if(b===null || !(siteFlags&STAIR) || Math.abs(a-b)>.202)continue;
        if(y!==null && Math.max(a,b)<=y+.004)continue;
        y=Math.max(a,b);siteFlags|=af;joined=true;break;
      }
      if(!joined)siteFlags=flags;
    }
    // Millimetre-scale joints separate some landing / walkway meshes. The
    // shoe can straddle such a joint only with level support on both sides.
    if(y===null){
      for(const d of [0,.045]){
        const h=.045-d;
        const back=floorAt(x-d,z-h,p.y+.045,p.y-.045);
        if(back===null)continue;
        const front=floorAt(x+d,z+h,p.y+.045,p.y-.045);
        if(front!==null){y=(back+front)*.5;break;}
      }
    }
    if(y===null || blocked(x,y,z,raisedBase))return false;
    p.set(x,y,z);return true;
  }
  function move(p,dx,dz,raisedBase=-Infinity) {
    if(!p||!Number.isFinite(dx)||!Number.isFinite(dz))return p;
    const length=Math.hypot(dx,dz);
    if(!Number.isFinite(length)||length<DIRECTION_EPS)return p;
    const n=Math.ceil(length/.19),sx=dx/n,sz=dz/n;
    for(let i=0;i<n;i++){
      if(advance(p,sx,sz,raisedBase))continue;
      const nx=contact.x,nz=contact.z,dot=sx*nx+sz*nz;
      if(dot<0 && Math.hypot(sx-nx*dot,sz-nz*dot)>.00001 && advance(p,sx-nx*dot,sz-nz*dot,raisedBase))continue;
      if(Math.abs(sx)>Math.abs(sz)){
        if(Math.abs(sx)>DIRECTION_EPS&&advance(p,sx,0,raisedBase))continue;
        if(Math.abs(sz)>DIRECTION_EPS&&advance(p,0,sz,raisedBase))continue;
      }else{
        if(Math.abs(sz)>DIRECTION_EPS&&advance(p,0,sz,raisedBase))continue;
        if(Math.abs(sx)>DIRECTION_EPS&&advance(p,sx,0,raisedBase))continue;
      }
      break;
    }
    return p;
  }
  return {spawn,move,heightAt,limitLift};
}
