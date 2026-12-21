import * as THREE from 'three';

const TAU = Math.PI * 2;
const WALLS = ['#c6bbaa','#bab7ac','#c7c5bc','#bca79c','#d2c8b8','#d5cbbd'];
const ROOFS = ['#8b7b71','#8a6c60','#757e81','#92877c','#7b7a70'];
const OXIDE = ['#876b47','#99844e','#716c43','#b29a65','#79794d','#968257'];

function generator(seed) {
  return () => {
    seed = (Math.imul(1664525,seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Thirty-two bay paintings, including narrow stair windows, curtains, louvers,
// shopfronts and aged balcony enclosures. Every texel is generated in memory.
function facadeAtlas() {
  const n=96, cols=8, rows=4, w=n*cols, h=n*rows, pixels=new Uint8Array(w*h*4);
  const random=generator(817301);
  for(let k=0;k<cols*rows;k++){
    const left=(k%cols)*n, bottom=Math.floor(k/cols)*n;
    function rect(x,y,r,t,color){
      for(let j=Math.max(0,y);j<Math.min(n,t);j++){
        let i=((bottom+n-1-j)*w+left+Math.max(0,x))*4;
        for(let a=Math.max(0,x);a<Math.min(n,r);a++,i+=4){
          pixels[i]=color[0];pixels[i+1]=color[1];pixels[i+2]=color[2];pixels[i+3]=255;
        }
      }
    }
    const grey=k%4,wall=[222-grey*3,219-grey*3,208-grey*3];
    rect(0,0,n,n,wall);
    for(let i=0;i<310;i++){
      const x=Math.floor(random()*96),y=Math.floor(random()*96),shade=Math.round(random()*11)-6;
      rect(x,y,x+1+Math.floor(random()*3),y+1,wall.map(v=>v+shade));
    }
    if(k%6===2){for(let y=8;y<n;y+=11){rect(0,y,n,y+1,[208,207,196]);}}
    const shop=k>=24,stairs=k>=16&&k<20;
    const upper=shop?22:21+(k%3)*2,l=stairs?33:shop?8:13,r=stairs?62:shop?88:80+(k%4);
    const foot=shop?90:68;
    rect(l-3,upper-2,r+4,foot+5,[174,177,166]);
    rect(l-2,upper-2,r+2,foot+2,[215,212,196]);
    rect(l,upper,r,foot,[82,96,98]);
    const panes=stairs?2:shop?4:k%3===1?3:2;
    for(let j=0;j<panes;j++){
      const x=l+2+Math.round((r-l-4)*j/panes),xx=l+Math.round((r-l-4)*(j+1)/panes);
      for(let y=upper+2;y<foot-1;y++){
        const f=(y-upper)/(foot-upper),v=(k*11+j*13)%21;
        rect(x,y,xx,y+1,[Math.round(142+v-33*f),Math.round(164+v-34*f),Math.round(176+v-29*f)]);
      }
      if((j+k)%4===0&&!stairs){
        const curtain=Math.max(4,Math.floor((xx-x)*.38));
        rect(x,upper+2,x+curtain,foot-4,[186,181,160]);
        if(curtain>5)rect(x+2,upper+2,x+3,foot-5,[162,159,145]);
      }
      if((j+k)%5===3)rect(x,upper+3,xx,upper+9,[167,177,169]);
      rect(x,upper+3,x+1,foot-2,[191,199,190]);
      if(shop){rect(x,40,xx,42,[203,207,192]);rect(x+3,61,x+4,72,[214,209,193]);}
    }
    if(stairs){for(let y=upper+10;y<foot;y+=8)rect(l+1,y,r-1,y+2,[182,185,172]);}
    if(!shop){rect(l-4,foot+1,r+4,foot+4,[202,201,185]);rect(l-4,foot+4,r+4,foot+6,[158,158,143]);}
    if(k%8===3||k%8===6){
      rect(68,73,92,86,[148,149,137]);rect(67,71,91,83,[202,202,188]);
      for(let y=73;y<81;y+=2)rect(70,y,80,y+1,[147,155,147]);
      rect(83,74,88,79,[166,173,163]);rect(86,85,88,95,[168,166,155]);
    }
    if(k>=20&&k<24){
      rect(10,62,85,65,[117,130,125]);rect(10,71,85,73,[137,145,136]);
      for(let x=12;x<85;x+=7)rect(x,62,x+1,77,[106,121,118]);
      rect(8,77,87,83,[206,201,184]);
    }
    if(shop){
      const awning=[[155,156,129],[159,121,98],[128,149,145],[159,148,119]][k%4];
      rect(6,9,90,21,awning);rect(5,20,91,23,awning.map(x=>x-16));rect(5,23,91,25,[173,166,146]);
    }
  }
  const tex=new THREE.DataTexture(pixels,w,h);tex.colorSpace=THREE.SRGBColorSpace;
  tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.generateMipmaps=true;
  tex.needsUpdate=true;return tex;
}

const colorCache=new Map();
function rgb(hex) {
  if(!colorCache.has(hex))colorCache.set(hex,new THREE.Color(hex));
  return colorCache.get(hex);
}
class Batch {
  constructor(textured=false){this.xyz=[];this.colors=[];this.indices=[];this.uv=textured?[]:null;}
  polygon(coords,col,tile=0){
    const start=this.xyz.length/3,c=rgb(col),uv=[[0,0],[1,0],[1,1],[0,1]];
    coords.forEach(([x,y,h],i)=>{
      this.xyz.push(x-150,h,y-213);this.colors.push(c.r,c.g,c.b);
      if(this.uv){
        const [u,v]=uv[i];
        this.uv.push(((tile%8)+(.012+.976*u))/8,(Math.floor(tile/8)+(.012+.976*v))/4);
      }
    });
    for(let i=1;i<coords.length-1;i++)this.indices.push(start,start+i+1,start+i);
  }
  finish(name,material,root){
    if(!this.indices.length)return;
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(this.xyz,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(this.colors,3));
    if(this.uv)geo.setAttribute('uv',new THREE.Float32BufferAttribute(this.uv,2));
    geo.setIndex(this.indices);geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new THREE.Mesh(geo,material);mesh.name=name;mesh.receiveShadow=true;root.add(mesh);
  }
}
function frame(x,y,yaw){
  const c=Math.cos(yaw),s=Math.sin(yaw);
  return (u,v,h)=>[x+c*u-s*v,y+s*u+c*v,h];
}
function cuboid(b,f,x,y,z,w,d,h,col){
  const p=(i,j,k)=>f(x+i*w/2,y+j*d/2,z+k*h);
  b.polygon([p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1)],col);
  b.polygon([p(1,1,0),p(-1,1,0),p(-1,1,1),p(1,1,1)],col);
  b.polygon([p(-1,-1,0),p(1,-1,0),p(1,-1,1),p(-1,-1,1)],col);
  b.polygon([p(-1,1,0),p(-1,-1,0),p(-1,-1,1),p(-1,1,1)],col);
  b.polygon([p(1,-1,0),p(1,1,0),p(1,1,1),p(1,-1,1)],col);
}

function streets(root,wallMaterial,solidMaterial,rand) {
  const choose=arr=>arr[Math.floor(rand()*arr.length)];
  const rows=[
    {n:11,at:i=>[-12+i*35,-14],yaw:0}, {n:11,at:i=>[-56,2+i*43],yaw:-Math.PI/2},
    {n:10,at:i=>[-1+i*36,410+i*5.4],yaw:Math.PI+.149},
    {n:10,at:i=>[360-Math.max(0,i-4)*7,12+i*43],yaw:Math.PI/2},
    {n:7,at:i=>[-107,7+i*66],yaw:-Math.PI/2,far:true},
    {n:7,at:i=>[-28+i*68,-77],yaw:0,far:true},
    {n:7,at:i=>[433,12+i*66],yaw:Math.PI/2,far:true},
  ];
  rows.forEach(({n,at,yaw,far},row)=>{
    const walls=new Batch(true),solid=new Batch();
    // Urban ground stops outside all five edges of the existing campus plinth.
    // These strips keep daylight from showing through the gaps between apartment blocks.
    const outside=[
      [[-161,-155],[505,-155],[505,15.8],[-161,15.8]],
      [[-161,15.8],[-22.65,15.8],[-22.65,380.1],[-161,380.1]],
      [[-161,360.95],[410,446.85],[505,552],[-161,552]],
      [[322.7,15.8],[505,15.8],[505,552],[285.4,426.2],[322.7,202.5]]
    ];
    if(row<4)solid.polygon(outside[row].map(([x,y])=>[x,y,-1.02-row*.018]),'#a6a69a');
    for(let i=0;i<n;i++){
      const [x,y]=at(i),f=frame(x,y,yaw);
      const w=far?35+rand()*12:26+rand()*6,depth=far?17:13+rand()*4;
      const floors=far?7+Math.floor(rand()*5):3+Math.floor(rand()*4);
      const storey=3.05+rand()*.17,base=-.78,top=base+storey*floors;
      const wall=choose(WALLS),roof=choose(ROOFS);
      const wash='#'+rgb(wall).clone().lerp(rgb('#f6f5ed'),.38).getHexString();
      // Detached terraces beyond the map edge. No undersurface spans the park or pond.
      cuboid(solid,f,0,1,-2.1,w+2.25,depth+7,1.36,'#aaa99c');
      const faces=[
        {span:w,d:depth,point:(u,v,z)=>f(-u,v,z)},
        {span:w,d:depth,point:(u,v,z)=>f(u,-v,z)},
        {span:depth,d:w,point:(u,v,z)=>f(v,u,z)},
        {span:depth,d:w,point:(u,v,z)=>f(-v,-u,z)},
      ];
      for(let side=0;side<4;side++){
        const {span,d,point}=faces[side],face=d/2;
        const bays=Math.max(2,Math.round(span/(side<2?3.85:4.6)));
        for(let level=0;level<floors;level++){
          const lo=base+level*storey,hi=lo+storey;
          for(let bay=0;bay<bays;bay++){
            const u=(-.5+bay/bays)*span,v=(-.5+(bay+1)/bays)*span;
            let tile=(bay*13+level*7+i*3)%16;
            if(side>1&&bay===1)tile=16+level%4;
            if(side===0&&bay%3===0&&level>0)tile=20+(level+bay)%4;
            if(side===0&&row===2&&level===0)tile=24+(bay+i)%8;
            walls.polygon([point(u,face,lo),point(v,face,lo),point(v,face,hi),point(u,face,hi)],wash,tile);
            if(side===0&&!far&&level>0&&bay%3===0){
              const a=u+.03,b=v-.03,bottom=lo+.37,h=lo+.72,out=face+.54;
              solid.polygon([point(a,out,bottom),point(b,out,bottom),point(b,out,h),point(a,out,h)],'#b4b2a5');
              solid.polygon([point(a,face,h),point(a,out,h),point(b,out,h),point(b,face,h)],'#cec9b9');
              solid.polygon([point(a,face,bottom),point(a,out,bottom),point(a,out,h),point(a,face,h)],wall);
            }
          }
        }
      }
      if(!far){
        const street=depth/2,sidewalkWidth=w+.45;
        cuboid(solid,f,0,street+1.47,-.77,sidewalkWidth,2.56,.155,'#c5c2b6');
        for(let x0=-w/2+2.8;x0<w/2-.3;x0+=3.2){
          solid.polygon([f(x0,street+.22,-.608),f(x0+.024,street+.22,-.608),
            f(x0+.024,street+2.7,-.608),f(x0,street+2.7,-.608)],'#979b91');
        }
        if(row===2){
          const c=['#9e8472','#77958f','#9e9a7c'][i%3],face=street+.14,ww=w*.35;
          // Shallow street-shop canopy: sloping fabric face with a short front valance.
          solid.polygon([f(-ww,face,2.02),f(ww,face,2.02),f(ww,face+.69,1.83),f(-ww,face+.69,1.83)],c);
          solid.polygon([f(ww,face+.69,1.68),f(-ww,face+.69,1.68),f(-ww,face+.69,1.83),f(ww,face+.69,1.83)],c);
          const pipeX=w*.47;
          cuboid(solid,f,pipeX,street+.07,-.57,.095,.1,top+.52,'#a4a499');
          for(let h=2.5;h<top-.8;h+=3.12)cuboid(solid,f,pipeX,street+.073,h,.13,.14,.053,'#838a82');
        }
      }
      cuboid(solid,f,0,0,top-.025,w+.41,depth+.42,.25,'#c8c5b7');
      if(floors<=6&&i%4!==1){
        const e=top+.22,h=e+1.45+rand()*.85,ww=w/2+.14,dd=depth/2+.17;
        solid.polygon([f(-ww,-dd,e),f(ww,-dd,e),f(ww-.39,0,h),f(-ww+.39,0,h)],roof);
        solid.polygon([f(ww,dd,e),f(-ww,dd,e),f(-ww+.39,0,h),f(ww-.39,0,h)],roof);
        for(const sign of [-1,1])solid.polygon([f(sign*ww,-dd,e),f(sign*ww,dd,e),f(sign*(ww-.39),0,h)],wall);
      }else{
        cuboid(solid,f,w*.15,depth*-.1,top+.21,5.5,4.3,1.8,wall);
        cuboid(solid,f,w*.15,depth*-.1,top+2.00,5.78,4.52,.18,'#b0afa0');
        if(i%3===0)cuboid(solid,f,-w*.25,depth*.16,top+.23,3.1,2.42,1.1,'#999e98');
      }
    }
    walls.finish('街楼窗墙 '+row,wallMaterial,root);
    solid.finish('街楼檐口 '+row,solidMaterial,root);
  });
}

function strip(batch,a,b,width,z,color){
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
  if(!len)return;
  const nx=-dy/len*width/2,ny=dx/len*width/2;
  batch.polygon([[a[0]+nx,a[1]+ny,z],[a[0]-nx,a[1]-ny,z],[b[0]-nx,b[1]-ny,z],[b[0]+nx,b[1]+ny,z]],color);
}
function leaf(batch,x,y,z,rand){
  const a=rand()*TAU,sz=.062+rand()*.092,w=sz*(.20+rand()*.13);
  const f=frame(x,y,a),col=OXIDE[Math.floor(rand()*OXIDE.length)];
  const l=f(-sz*.55,0,z),r=f(sz*.48,0,z+.004),ridge=f(.006,0,z+.008+rand()*.008);
  const e=f(-sz*.08,w,z+.0015),g=f(sz*.10,-w*.82,z+.001);
  batch.polygon([l,e,ridge],col);batch.polygon([ridge,e,r],col);
  batch.polygon([l,ridge,g],col);batch.polygon([ridge,r,g],col);
}
function tuft(batch,x,y,z,rand) {
  const hues=['#798353','#7e8756','#687949','#95965e','#929865','#85915d'];
  const scale=.7+rand()*.85;
  for(let j=0;j<6+Math.floor(rand()*4);j++){
    const a=rand()*TAU,x0=x+(rand()-.5)*.15,y0=y+(rand()-.5)*.15;
    const f=frame(x0,y0,a),w=(.014+rand()*.025)*scale,h=(.09+rand()*.22)*scale;
    const reach=h*(.32+rand()*.74),c=hues[Math.floor(rand()*hues.length)];
    batch.polygon([f(0,-w,z),f(0,w,z),f(reach*.39,w*.6,z+h*.75),f(reach*.39,-w*.6,z+h*.75)],c);
    batch.polygon([f(reach*.39,-w*.6,z+h*.75),f(reach*.39,w*.6,z+h*.75),f(reach,0,z+h)],c);
  }
}
function roadDetails(root,material,rand) {
  const routes=[
    [[123.5,376.5],[127.2,352],9.45],[[127.2,352],[143.6,240],9.45],
    [[143.6,240],[145.76,221],8.4],[[145.76,209],[143.6,179],8.4],[[143.6,179],[143.6,50],8.54],
    [[39,168.3],[143.45,174.6],5.3],[[145,262.2],[207.5,268.3],5.5],
    [[125,361.1],[43,350.4],5.9],[[22,370.4],[96,381.5],18],[[149,389.4],[228,401.2],18]
  ];
  const cells=[new Batch(),new Batch(),new Batch()];
  for(const [a,b,width] of routes){
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
    const f=frame(a[0],a[1],ang),batch=cells[a[1]<183?0:a[1]<330?1:2];
    // Sunken openings are painted into level iron frames, flush with the asphalt.
    for(let s=8+rand()*3;s<len-4;s+=17+rand()*9){
      const sign=rand()<.5?-1:1,edge=sign*(width/2-.52);
      const rect=(u,v,w,h,z,col)=>batch.polygon([f(u-w/2,v-h/2,z),f(u+w/2,v-h/2,z),f(u+w/2,v+h/2,z),f(u-w/2,v+h/2,z)],col);
      rect(s,edge,.86,.39,.082,'#535a56');rect(s,edge,.80,.335,.088,'#878981');
      for(let k=-4;k<=4;k++)rect(s+k*.079,edge,.032,.244,.095,'#4d5652');
      rect(s,edge,.73,.035,.102,'#929188');
      for(let j=0;j<3+Math.floor(rand()*6);j++){
        const pt=f(s+(rand()-.5)*3,sign*(width/2-.12-rand()*.44),.088);leaf(batch,...pt,rand);
      }
    }
    // Fine bitumen repairs follow the shoulder and end before the turning areas.
    for(let i=7+rand()*6;i<len-8;i+=15+rand()*15){
      const v=(rand()<.5?-1:1)*(width*.32+rand()*width*.08);
      let prev=f(i,v,.078);
      for(let j=1;j<4;j++){
        const next=f(i+j*.52+rand()*.21,v+(rand()-.5)*.24,.078);
        strip(batch,prev,next,.018+rand()*.015,.084,'#6d7474');prev=next;
      }
    }
  }
  cells.forEach((b,i)=>b.finish('路缘铸铁雨箅与落叶 '+i,material,root));
}
function planting(root,material,rand) {
  const yard=new Batch(),park=new Batch();
  // Raised strip beside the sports field and actual planting beds beside the classrooms.
  for(const [cx,cy,w,d,n] of [[154.5,136.5,6.6,134,340],[76,161,28,3.1,64],[35,201,5,23,54],
      [58,230,30,3,72],[150,271,11,8,60],[199,340,42,4.7,75],[103.4,141,3.1,18,45]]){
    for(let i=0;i<n;i++)tuft(yard,cx+(rand()-.5)*w,cy+(rand()-.5)*d,.31,rand);
  }
  // Flat, dry margins of the perimeter footpath. Stay clear of recessed pond banks.
  const control=[[35,232],[64,231.8],[84,234],[116,233],[125,239],[122,271],[118,295],[106,315],[92,319],[73,315],[45,312],[27,317],[23,337]];
  const trail=[];
  for(let i=0;i<control.length-1;i++){
    const a=control[Math.max(i-1,0)],b=control[i],c=control[i+1],d=control[Math.min(i+2,control.length-1)];
    for(let j=0;j<5;j++){
      const t=j/5;
      trail.push([0,1].map(k=>.5*(2*b[k]+(-a[k]+c[k])*t+
        (2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(-a[k]+3*b[k]-3*c[k]+d[k])*t*t*t)));
    }
  }
  trail.push(control[control.length-1]);
  for(let k=1;k<trail.length;k++){
    const a=trail[k-1],b=trail[k],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const f=frame(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0]));
    for(let i=1;i<len-.7;i+=.8+rand()*1.4){
      const side=rand()<.5?1:-1,p=f(i,side*(1.0+rand()*.36),.081);
      for(let j=0;j<2+Math.floor(rand()*4);j++)leaf(park,p[0]+(rand()-.5)*.72,p[1]+(rand()-.5)*.48,p[2],rand);
    }
  }
  yard.finish('树池脚边麦冬',material,root);park.finish('环砚池步道落叶',material,root);
}
export function makeScenery() {
  const root=new THREE.Group();root.name='街景补景';
  const solid=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93,side:THREE.DoubleSide});
  const rand=generator(19960413);
  // V8.8: Keep authentic inside-campus roadDetails (curb grates/fallen leaves) & planting (pond trail leaves/tufts);
  // legacy ghost-hologram backdrop `streets()` removed because FullMapUrbanRing + DanyangCityStreamer provide real collidable 23.07 km² city architecture!
  roadDetails(root,solid,rand);planting(root,solid,rand);
  return root;
}
