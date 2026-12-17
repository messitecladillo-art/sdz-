import { Box3, Matrix4, Vector3 } from 'three';

// Site units are metres. Walkable faces and solids share a fixed XZ index built once,
// before the renderer merges static meshes or instances the vegetation.
const CELL = 4, RADIUS = .27, STEP = .34, DROP = .52, HEAD = 1.66;
const DIRECTION_EPS = 1e-7;
const key = (i, j) => i + j * 65536;
const scratch = new Vector3();
const localBox = new Box3(), localMatrix = new Matrix4();
const clipA = new Float64Array(18), clipB = new Float64Array(18);

// The original east bridge node also contains a continuous length of bank fence.
// Remove the two conflicting prefabricated rail spans at the north landing. The
// bridge's carved stone balustrades have their own materials and are untouched.
// The viewer and the collision index both consume the corrected primitive.
function openEastLanding(mesh, xyz) {
  const source=mesh.geometry, index=source.index;
  if(!index || !/^#(?:A19F90|C2C0B1|BEBCAC|C4C0B1|D1CAB9)$/i.test(mesh.material?.name))return;
  const keep=[];
  for(let j=0;j<index.count;j+=3) {
    const ia=index.getX(j),ib=index.getX(j+1),ic=index.getX(j+2);
    const a=ia*3,b=ib*3,c=ic*3;
    const west=Math.min(xyz[a],xyz[b],xyz[c]),east=Math.max(xyz[a],xyz[b],xyz[c]);
    const north=Math.min(xyz[a+2],xyz[b+2],xyz[c+2]),south=Math.max(xyz[a+2],xyz[b+2],xyz[c+2]);
    if(east> -53.58 && west< -51.12 && north>27.35 && south<29.15)continue;
    keep.push(ia,ib,ic);
  }
  if(keep.length!==index.count) {
    const corrected=source.clone();
    corrected.setIndex(keep);mesh.geometry=corrected;
  }
}

function clipAt(input, count, output, level, above) {
  let n = 0;
  for (let i = 0; i < count; i++) {
    const j = (i + count - 1) % count * 3, k = i * 3;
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

function intersectsBody(face, x, z, bottom, top, contact) {
  if (x < face.minX-RADIUS || x > face.maxX+RADIUS ||
      z < face.minZ-RADIUS || z > face.maxZ+RADIUS ||
      bottom >= face.hi || top <= face.lo) return false;
  let n = clipAt(face.v, 3, clipA, bottom, true);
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
  if (best > RADIUS*RADIUS && (positive === negative || Math.abs(face.ny)<1e-7)) return false;
  const len=Math.sqrt(best);
  if (len>1e-6) { contact.x=vx/len; contact.z=vz/len; }
  else { const l=Math.hypot(face.nx,face.nz)||1;contact.x=face.nx/l;contact.z=face.nz/l; }
  return true;
}

function atXZ(face, x, z) {
  if (x<face.minX-.00001 || x>face.maxX+.00001 || z<face.minZ-.00001 || z>face.maxZ+.00001) return null;
  const v=face.v, dx=x-v[0], dz=z-v[2];
  const u=(dx*(v[8]-v[2])-dz*(v[6]-v[0]))*face.inv;
  const w=((v[3]-v[0])*dz-(v[5]-v[2])*dx)*face.inv;
  if (u<-.00001 || w<-.00001 || u+w>1.00001) return null;
  return v[1]+u*(v[4]-v[1])+w*(v[7]-v[1]);
}

export function createTerrain(root) {
  const cells = new Map(), templates = new Map(), samples=[], contact={x:0,z:0};
  const campusModel = root.children.some(o => /总图|教学区/.test(o.userData?.name || o.name));
  const bounds = new Box3();
  function store(face, category, radius=0) {
    for(let i=Math.floor((face.minX-radius)/CELL);i<=Math.floor((face.maxX+radius)/CELL);i++)
      for(let j=Math.floor((face.minZ-radius)/CELL);j<=Math.floor((face.maxZ+radius)/CELL);j++) {
        const id=key(i,j);
        let bucket=cells.get(id);
        if(!bucket) { bucket={floor:[],wall:[],shell:[],proxy:[]};cells.set(id,bucket); }
        bucket[category].push(face);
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
    const shrink=kind==='hedge'?.67:kind==='car'?.93:1;
    const rx=Math.max(.07,(b.max.x-b.min.x)*.5*sx*shrink),rz=Math.max(.07,(b.max.z-b.min.z)*.5*sz*shrink);
    const ax=Math.abs(ux)*rx+Math.abs(vx)*rz,az=Math.abs(uz)*rx+Math.abs(vz)*rz;
    const base=e[13],lo=base+(kind==='tree'?0:b.min.y)*e[5];
    store({x,z,ux,uz,vx,vz,rx,rz,lo,hi:kind==='tree'?base+3.5*e[5]:base+b.max.y*e[5],
      minX:x-ax,maxX:x+ax,minZ:z-az,maxZ:z+az,round:kind!=='car'},'proxy',RADIUS);
  }
  function geometry(mesh,name) {
    const g=mesh.geometry,p=g?.attributes.position;
    if(!p)return;
    const material=mesh.material?.name || '';
    if(/砚池.*@|@375845/i.test(material))return;
    const hill=/林下山径/.test(name);
    const bridge=/锁翠桥|环青桥/.test(name);
    const summit=/读书亭|山顶读书长廊/.test(name);
    const road=/总图|田径场|球场|岸线与环山水道|池北扶栏与小径|环池步道|禁停黄格/.test(name);
    const building=/教学区|北苑|东区|南区|校史陈列室|南门|孔子广场/.test(name);
    const stair=/来秀楼|体育馆与看台|国际部|文昌苑/.test(name);
    const bridgeFloor=/#c4bba6|#c9c0a8/i.test(material);
    const summitFloor=/#afa798|#c6bcac|#82856a|#868673|#a4a192|#bcb3a0/i.test(material);
    const naturalSlope=hill && /#(?:6b7b47|6e8148|73864e|6a804b|718149)/i.test(material);
    const rock=/临水叠石/.test(name);
    const xyz=new Float32Array(p.count*3);
    for(let i=0;i<p.count;i++){
      scratch.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);
      xyz[3*i]=scratch.x;xyz[3*i+1]=scratch.y;xyz[3*i+2]=scratch.z;
    }
    if(/环青桥/.test(name))openEastLanding(mesh,xyz);
    const ids=mesh.geometry.index,indices=ids?.array,count=ids?.count??p.count;
    for(let i=0;i<count;i+=3){
      const a=(indices?indices[i]:i)*3,b=(indices?indices[i+1]:i+1)*3,c=(indices?indices[i+2]:i+2)*3;
      const ax=xyz[a],ay=xyz[a+1],az=xyz[a+2], bx=xyz[b],by=xyz[b+1],bz=xyz[b+2], cx=xyz[c],cy=xyz[c+1],cz=xyz[c+2];
      const lo=Math.min(ay,by,cy),hi=Math.max(ay,by,cy);
      if(campusModel && (hi<-.145 || lo> (hill||summit?12:stair?7.5:4.5))) continue;
      const x1=bx-ax,y1=by-ay,z1=bz-az,x2=cx-ax,y2=cy-ay,z2=cz-az;
      const nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2,L=Math.hypot(nx,ny,nz);
      if(L<.0000001)continue;
      const up=ny/L, minX=Math.min(ax,bx,cx),maxX=Math.max(ax,bx,cx),minZ=Math.min(az,bz,cz),maxZ=Math.max(az,bz,cz);
      const land=(!campusModel || road || hill || (bridge && bridgeFloor && maxX-minX>3.5) || (summit&&summitFloor) || (stair&&hi<4.30) || hi<.36);
      const floor=land && !rock && (up>.57 || road&&hi<.32&&Math.abs(up)>.98) &&
        (!campusModel||lo>=-.15) && (!campusModel||road===false||hi<.40) && L>.0009;
      const solid=building&&Math.abs(up)>.97&&L>.065;
      const wall=hi>-.08 && ((!floor&&Math.abs(up)<.58) || (up<-.58 && genuinelyOverhead(lo,hi)));
      if(!floor&&!wall&&!solid)continue;
      const face={v:[ax,ay,az,bx,by,bz,cx,cy,cz],minX,maxX,minZ,maxZ,lo,hi,nx,ny,nz,inv:ny?-1/ny:0,naturalSlope};
      if(floor){
        store(face,'floor');bounds.expandByPoint(scratch.set(ax,ay,az));bounds.expandByPoint(scratch.set(bx,by,bz));bounds.expandByPoint(scratch.set(cx,cy,cz));
        if(L>3 && (road || !campusModel))samples.push([(ax+bx+cx)/3,(az+bz+cz)/3]);
      }
      if(wall)store(face,'wall',RADIUS);
      if(solid)store(face,'shell');
    }
  }
  function genuinelyOverhead(lo,hi){return hi>.39 && (!campusModel||lo<11);}
  for(const owner of root.children) {
    const name=owner.userData?.name || owner.name || '';
    const type=/^~?(cam[012]|cedar|willow|gold)(?:[.\d_]|$)/i.test(name)?'tree':
      /^~?car[0-9]/i.test(name)?'car':/^~?hedge/i.test(name)?'hedge':null;
    if(type){proxy(owner,type);continue;}
    if(campusModel && (/菖蒲芒苇|岸坡低灌|零星荷叶|铭牌|檐顶校庆|四盏红灯笼/.test(name) ||
        !/｜|南门/.test(name)))continue;
    owner.traverse(o=>{if(o.isMesh)geometry(o,name);});
  }

  function floorAt(x,z,limit=Infinity,min=-Infinity) {
    const bucket=cellAt(x,z);
    if(!bucket)return null;
    let best=-Infinity;
    for(const f of bucket.floor){
      // The island has a flat foundation beneath its triangulated hillside.
      // Never fall back to that hidden floor if a steep rise exceeds the step.
      if(f.naturalSlope&&f.hi>limit+.0001) {
        const top=atXZ(f,x,z);
        if(top!==null && top>limit+.0001)return null;
      }
      if(f.lo>limit || f.hi<min || f.hi<=best)continue;
      const y=atXZ(f,x,z);
      if(y!==null&&y<=limit+.0001&&y>=min-.0001&&y>best)best=y;
    }
    return best===-Infinity?null:best;
  }
  function blocked(x,y,z) {
    const bucket=cellAt(x,z);
    if(!bucket)return true;
    contact.x=0;contact.z=0;
    const bottom=y+STEP+.02,top=y+HEAD;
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
    for(const f of bucket.wall)if(intersectsBody(f,x,z,bottom,top,contact))return true;
    // Inside an opaque building shell there is a ground slab below the model, too.
    // Count oriented entrances/exits below torso height so an overhead skywalk,
    // awning or an open arcade leaves its full clearance at street level.
    let winding=0;
    const sample=y+.88;
    for(const f of bucket.shell){
      if(f.lo>sample)continue;
      const h=atXZ(f,x+.00019,z+.00013);
      if(h!==null && h<sample) winding += f.ny<0?1:-1;
    }
    return winding>0;
  }
  function heightAt(x,z) {
    if(!Number.isFinite(x)||!Number.isFinite(z))return null;
    const y=floorAt(x,z);
    return y===null || blocked(x,y,z)?null:y;
  }
  function spawn(x,z) {
    if(bounds.isEmpty())return null;
    x=Math.max(bounds.min.x,Math.min(bounds.max.x,Number.isFinite(x)?x:0));
    z=Math.max(bounds.min.z,Math.min(bounds.max.z,Number.isFinite(z)?z:0));
    let y=heightAt(x,z);
    if(y!==null)return new Vector3(x,y,z);
    // A nearby shore or street is preferable to relocating across the campus.
    for(let r=.55;r<=24;r+=.55){
      const n=Math.ceil(2*Math.PI*r/.78);
      for(let i=0;i<n;i++){
        const a=2*Math.PI*i/n,xx=x+r*Math.cos(a),zz=z+r*Math.sin(a);
        y=heightAt(xx,zz);if(y!==null)return new Vector3(xx,y,zz);
      }
    }
    let found=null,best=Infinity;
    for(const [xx,zz] of samples) {
      const d=(x-xx)**2+(z-zz)**2;if(d>=best)continue;
      y=heightAt(xx,zz);if(y!==null){best=d;found=new Vector3(xx,y,zz);}
    }
    return found;
  }
  function advance(p,dx,dz) {
    contact.x=0;contact.z=0;
    const x=p.x+dx,z=p.z+dz,y=floorAt(x,z,p.y+STEP,p.y-DROP);
    if(y===null || blocked(x,y,z))return false;
    p.set(x,y,z);return true;
  }
  function move(p,dx,dz) {
    if(!p||!Number.isFinite(dx)||!Number.isFinite(dz))return p;
    const length=Math.hypot(dx,dz);
    if(!Number.isFinite(length)||length<DIRECTION_EPS)return p;
    const n=Math.ceil(length/.19),sx=dx/n,sz=dz/n;
    for(let i=0;i<n;i++){
      if(advance(p,sx,sz))continue;
      const nx=contact.x,nz=contact.z,dot=sx*nx+sz*nz;
      if(dot<0 && Math.hypot(sx-nx*dot,sz-nz*dot)>.00001 && advance(p,sx-nx*dot,sz-nz*dot))continue;
      if(Math.abs(sx)>Math.abs(sz)){
        if(Math.abs(sx)>DIRECTION_EPS&&advance(p,sx,0))continue;
        if(Math.abs(sz)>DIRECTION_EPS&&advance(p,0,sz))continue;
      }else{
        if(Math.abs(sz)>DIRECTION_EPS&&advance(p,0,sz))continue;
        if(Math.abs(sx)>DIRECTION_EPS&&advance(p,sx,0))continue;
      }
      break;
    }
    return p;
  }
  return {spawn,move,heightAt};
}
