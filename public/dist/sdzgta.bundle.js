var fh="170";var Ap=0,Vu=1,Rp=2;var hf=1,ph=2,Ei=3,Nn=0,gn=1,dt=2,Ki=0,rr=1,Gu=2,Wu=3,Xu=4,Cp=5,Ss=100,Ip=101,Pp=102,Lp=103,Dp=104,Np=200,Up=201,Bp=202,Hp=203,Zc=204,$c=205,Fp=206,Op=207,zp=208,kp=209,Vp=210,Gp=211,Wp=212,Xp=213,qp=214,Kc=0,Jc=1,jc=2,lr=3,Qc=4,el=5,tl=6,nl=7,uf=0,Yp=1,Zp=2,Ji=0,$p=1,Kp=2,Jp=3,mh=4,jp=5,Qp=6,em=7,qu="attached",tm="detached",df=300,hr=301,ur=302,dr=303,il=304,Ua=306,xn=1e3,wi=1001,eo=1002,nn=1003,gh=1004;var ir=1005;var Pt=1006,Zr=1007;var pn=1008;var Ti=1009,ff=1010,pf=1011,to=1012,xh=1013,Ai=1014,Kn=1015,Ls=1016,yh=1017,vh=1018,fr=1020,mf=35902,gf=1021,xf=1022,mn=1023,yf=1024,vf=1025,or=1026,pr=1027,_h=1028,Mh=1029,_f=1030,Eh=1031;var wh=1033,na=33776,ia=33777,sa=33778,ra=33779,sl=35840,rl=35841,ol=35842,al=35843,cl=36196,ll=37492,hl=37496,ul=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,xl=37814,yl=37815,vl=37816,_l=37817,Ml=37818,El=37819,wl=37820,Sl=37821,oa=36492,bl=36494,Tl=36495,Mf=36283,Al=36284,Rl=36285,Cl=36286;var mr=2300,gr=2301,fc=2302,Yu=2400,Zu=2401,$u=2402,nm=2500;var Ef=0,Ba=1,uo=2,im=3200,sm=3201;var wf=0,rm=1,Dn="",yt="srgb",sn="srgb-linear",Ha="linear",wt="srgb";var Vs=7680;var Ku=519,om=512,am=513,cm=514,Sf=515,lm=516,hm=517,um=518,dm=519,Il=35044;var Ju="300 es",Si=2e3,aa=2001,ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,$r=Math.PI/180,xr=180/Math.PI;function Jn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Vt(r,e,t){return Math.max(e,Math.min(t,r))}function Sh(r,e){return(r%e+e)%e}function fm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function pm(r,e,t){return r!==e?(t-r)/(e-r):0}function Kr(r,e,t){return(1-t)*r+t*e}function mm(r,e,t,n){return Kr(r,e,1-Math.exp(-t*n))}function gm(r,e=1){return e-Math.abs(Sh(r,e*2)-e)}function xm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function ym(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function vm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function _m(r,e){return r+Math.random()*(e-r)}function Mm(r){return r*(.5-Math.random())}function Em(r){r!==void 0&&(ju=r);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wm(r){return r*$r}function Sm(r){return r*xr}function bm(r){return(r&r-1)===0&&r!==0}function Tm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Am(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Rm(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*u,c*d,a*l);break;case"YZY":r.set(c*d,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*d,a*h,a*l);break;case"XZX":r.set(a*h,c*m,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*m,a*l);break;case"ZYZ":r.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $n(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Se={DEG2RAD:$r,RAD2DEG:xr,generateUUID:Jn,clamp:Vt,euclideanModulo:Sh,mapLinear:fm,inverseLerp:pm,lerp:Kr,damp:mm,pingpong:gm,smoothstep:xm,smootherstep:ym,randInt:vm,randFloat:_m,randFloatSpread:Mm,seededRandom:Em,degToRad:wm,radToDeg:Sm,isPowerOfTwo:bm,ceilPowerOfTwo:Tm,floorPowerOfTwo:Am,setQuaternionFromProperEuler:Rm,normalize:Mt,denormalize:$n},ve=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class r{constructor(e,t,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],_=i[4],v=i[7],E=i[2],b=i[5],A=i[8];return s[0]=o*x+a*y+c*E,s[3]=o*g+a*_+c*b,s[6]=o*p+a*v+c*A,s[1]=l*x+h*y+u*E,s[4]=l*g+h*_+u*b,s[7]=l*p+h*v+u*A,s[2]=d*x+f*y+m*E,s[5]=d*g+f*_+m*b,s[8]=d*p+f*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new et;function bf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function no(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cm(){let r=no("canvas");return r.style.display="block",r}var Qu={};function qr(r){r in Qu||(Qu[r]=!0,console.warn(r))}function Im(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Pm(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lm(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(r.r=bi(r.r),r.g=bi(r.g),r.b=bi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dn?Ha:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function bi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ar(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ed=[.64,.33,.3,.6,.15,.06],td=[.2126,.7152,.0722],nd=[.3127,.329],id=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[sn]:{primaries:ed,whitePoint:nd,transfer:Ha,toXYZ:id,fromXYZ:sd,luminanceCoefficients:td,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:ed,whitePoint:nd,transfer:wt,toXYZ:id,fromXYZ:sd,luminanceCoefficients:td,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});var Gs,Pl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=no("canvas")),Gs.width=e.width,Gs.height=e.height;let n=Gs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=bi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dm=0,ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(mc(i[o].image)):s.push(mc(i[o]))}else s=mc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function mc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Pl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nm=0,$t=class r extends ji{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=wi,i=wi,s=Pt,o=pn,a=mn,c=Ti,l=r.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Jn(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=df;$t.DEFAULT_ANISOTROPY=1;var st=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(f+1)/2,E=(p+1)/2,b=(h+d)/4,A=(u+x)/4,I=(m+g)/4;return _>v&&_>E?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=b/n,s=A/n):v>E?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=b/i,s=I/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=A/s,i=I/s),this.set(n,i,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),b=Math.atan2(E,p*y);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}let v=a*y;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new R,rd=new Gt,Ot=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(s,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),Co.subVectors(this.max,Fr),Ws.subVectors(e.a,Fr),Xs.subVectors(e.b,Fr),qs.subVectors(e.c,Fr),Gi.subVectors(Xs,Ws),Wi.subVectors(qs,Xs),xs.subVectors(Ws,qs);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-xs.z,xs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,xs.z,0,-xs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-xs.y,xs.x,0];return!xc(t,Ws,Xs,qs,Co)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Ws,Xs,qs,Co))?!1:(Io.crossVectors(Gi,Wi),t=[Io.x,Io.y,Io.z],xc(t,Ws,Xs,qs,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new R,new R,new R,new R,new R,new R,new R,new R],Xn=new R,Ro=new Ot,Ws=new R,Xs=new R,qs=new R,Gi=new R,Wi=new R,xs=new R,Fr=new R,Co=new R,Io=new R,ys=new R;function xc(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ys.fromArray(r,s);let a=i.x*Math.abs(ys.x)+i.y*Math.abs(ys.y)+i.z*Math.abs(ys.z),c=e.dot(ys),l=t.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Um=new Ot,Or=new R,yc=new R,Tn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Um.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(yc)),this.expandByPoint(Or.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new R,vc=new R,Po=new R,Xi=new R,_c=new R,Lo=new R,Mc=new R,yr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vc.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(vc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=Xi.dot(this.direction),c=-Xi.dot(Po),l=Xi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vc).addScaledVector(Po,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,s){_c.subVectors(t,e),Lo.subVectors(n,e),Mc.crossVectors(_c,Lo);let o=this.direction.dot(Mc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let c=a*this.direction.dot(Lo.crossVectors(Xi,Lo));if(c<0)return null;let l=a*this.direction.dot(_c.cross(Xi));if(l<0||c+l>o)return null;let h=-a*Xi.dot(Mc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class r{constructor(e,t,n,i,s,o,a,c,l,h,u,d,f,m,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,i,s,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bm,e,Hm)}lookAt(e,t,n){let i=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),qi.crossVectors(n,wn),qi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),qi.crossVectors(n,wn)),qi.normalize(),Do.crossVectors(wn,qi),i[0]=qi.x,i[4]=Do.x,i[8]=wn.x,i[1]=qi.y,i[5]=Do.y,i[9]=wn.y,i[2]=qi.z,i[6]=Do.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],E=n[15],b=i[0],A=i[4],I=i[8],S=i[12],w=i[1],L=i[5],D=i[9],U=i[13],N=i[2],W=i[6],V=i[10],Q=i[14],G=i[3],se=i[7],re=i[11],ie=i[15];return s[0]=o*b+a*w+c*N+l*G,s[4]=o*A+a*L+c*W+l*se,s[8]=o*I+a*D+c*V+l*re,s[12]=o*S+a*U+c*Q+l*ie,s[1]=h*b+u*w+d*N+f*G,s[5]=h*A+u*L+d*W+f*se,s[9]=h*I+u*D+d*V+f*re,s[13]=h*S+u*U+d*Q+f*ie,s[2]=m*b+x*w+g*N+p*G,s[6]=m*A+x*L+g*W+p*se,s[10]=m*I+x*D+g*V+p*re,s[14]=m*S+x*U+g*Q+p*ie,s[3]=y*b+_*w+v*N+E*G,s[7]=y*A+_*L+v*W+E*se,s[11]=y*I+_*D+v*V+E*re,s[15]=y*S+_*U+v*Q+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+s*o*d-i*o*f+i*l*h-s*c*h)+g*(+t*l*u-t*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,_=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,v=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,E=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,b=t*y+n*_+i*v+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=y*A,e[1]=(x*d*s-u*g*s-x*i*f+n*g*f+u*i*p-n*d*p)*A,e[2]=(a*g*s-x*c*s+x*i*l-n*g*l-a*i*p+n*c*p)*A,e[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*A,e[4]=_*A,e[5]=(h*g*s-m*d*s+m*i*f-t*g*f-h*i*p+t*d*p)*A,e[6]=(m*c*s-o*g*s-m*i*l+t*g*l+o*i*p-t*c*p)*A,e[7]=(o*d*s-h*c*s+h*i*l-t*d*l-o*i*f+t*c*f)*A,e[8]=v*A,e[9]=(m*u*s-h*x*s-m*n*f+t*x*f+h*n*p-t*u*p)*A,e[10]=(o*x*s-m*a*s+m*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*f-t*a*f)*A,e[12]=E*A,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*g+t*u*g)*A,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,m=s*u,x=o*h,g=o*u,p=a*u,y=c*l,_=c*h,v=c*u,E=n.x,b=n.y,A=n.z;return i[0]=(1-(x+p))*E,i[1]=(f+v)*E,i[2]=(m-_)*E,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(d+p))*b,i[6]=(g+y)*b,i[7]=0,i[8]=(m+_)*A,i[9]=(g-y)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ys.set(i[0],i[1],i[2]).length(),o=Ys.set(i[4],i[5],i[6]).length(),a=Ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],qn.copy(this);let l=1/s,h=1/o,u=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Si){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(a===Si)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===aa)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Si){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-s),d=(t+e)*l,f=(n+i)*h,m,x;if(a===Si)m=(o+s)*u,x=-2*u;else if(a===aa)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new R,qn=new Ie,Bm=new R(0,0,0),Hm=new R(1,1,1),qi=new R,Do=new R,wn=new R,od=new Ie,ad=new Gt,yn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ad.setFromEuler(this),this.setFromQuaternion(ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fm=0,cd=new R,Zs=new Gt,yi=new Ie,No=new R,zr=new R,Om=new R,zm=new Gt,ld=new R(1,0,0),hd=new R(0,1,0),ud=new R(0,0,1),dd={type:"added"},km={type:"removed"},$s={type:"childadded",child:null},Ec={type:"childremoved",child:null},Dt=class r extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new yn,n=new Gt,i=new R(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new et}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(ud,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(zr,No,this.up):yi.lookAt(No,zr,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(yi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Dt.DEFAULT_UP=new R(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new R,vi=new R,wc=new R,_i=new R,Ks=new R,Js=new R,fd=new R,Sc=new R,bc=new R,Tc=new R,Ac=new st,Rc=new st,Cc=new st,bs=class r{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Yn.subVectors(i,t),vi.subVectors(n,t),wc.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(vi),c=Yn.dot(wc),l=vi.dot(vi),h=vi.dot(wc),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ac,s.x),o.addScaledVector(Rc,s.y),o.addScaledVector(Cc,s.z),o}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),vi.subVectors(e,t),Yn.cross(vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Yn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Ks.subVectors(i,n),Js.subVectors(s,n),Sc.subVectors(e,n);let c=Ks.dot(Sc),l=Js.dot(Sc);if(c<=0&&l<=0)return t.copy(n);bc.subVectors(e,i);let h=Ks.dot(bc),u=Js.dot(bc);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ks,o);Tc.subVectors(e,s);let f=Ks.dot(Tc),m=Js.dot(Tc);if(m>=0&&f<=m)return t.copy(s);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Js,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return fd.subVectors(s,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(fd,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Ks,o).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Ic(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=Sh(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ic(o,s,e+1/3),this.g=Ic(o,s,e),this.b=Ic(o,s,e-1/3)}return ct.toWorkingColorSpace(this,i),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ct.fromWorkingColorSpace(tn.copy(this),e),Math.round(Vt(tn.r*255,0,255))*65536+Math.round(Vt(tn.g*255,0,255))*256+Math.round(Vt(tn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,s=tn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=yt){ct.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,i=tn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Uo);let n=Kr(Yi.h,Uo.h,t),i=Kr(Yi.s,Uo.s,t),s=Kr(Yi.l,Uo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new He;He.NAMES=Tf;var Vm=0,An=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Jn(),this.name="",this.blending=rr,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=$c,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zc&&(n.blendSrc=this.blendSrc),this.blendDst!==$c&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ku&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ke=class extends An{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new R,Bo=new ve,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Il&&(e.usage=this.usage),e}};var io=class extends rt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var ua=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var da=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gm=0,Ln=new Ie,Pc=new Dt,js=new R,Sn=new Ot,kr=new Ot,Zt=new R,At=class r extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bf(e)?da:ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Sn.min,kr.min),Sn.expandByPoint(Zt),Zt.addVectors(Sn.max,kr.max),Sn.expandByPoint(Zt)):(Sn.expandByPoint(kr.min),Sn.expandByPoint(kr.max))}Sn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Zt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Zt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Zt.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),Zt.add(js)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new R,c[I]=new R;let l=new R,h=new R,u=new R,d=new ve,f=new ve,m=new ve,x=new R,g=new R;function p(I,S,w){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,w),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[I].add(x),a[S].add(x),a[w].add(x),c[I].add(g),c[S].add(g),c[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,S=y.length;I<S;++I){let w=y[I],L=w.start,D=w.count;for(let U=L,N=L+D;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new R,v=new R,E=new R,b=new R;function A(I){E.fromBufferAttribute(i,I),b.copy(E);let S=a[I];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(b,S);let L=v.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,L)}for(let I=0,S=y.length;I<S;++I){let w=y[I],L=w.start,D=w.count;for(let U=L,N=L+D;U<N;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new R,s=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pd=new Ie,vs=new yr,Ho=new Tn,md=new R,Fo=new R,Oo=new R,zo=new R,Lc=new R,ko=new R,gd=new R,Vo=new R,B=class extends Dt{constructor(e=new At,t=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ko.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Lc.fromBufferAttribute(u,e),o?ko.addScaledVector(Lc,h):ko.addScaledVector(Lc.sub(t),h))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(Ho.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ho,md)===null||vs.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(s).invert(),vs.copy(e.ray).applyMatrix4(pd),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,E=_;v<E;v+=3){let b=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);i=Go(this,p,e,n,l,h,u,b,A,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);i=Go(this,o,e,n,l,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,E=_;v<E;v+=3){let b=v,A=v+1,I=v+2;i=Go(this,p,e,n,l,h,u,b,A,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;i=Go(this,o,e,n,l,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Wm(r,e,t,n,i,s,o,a){let c;if(e.side===gn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===Nn,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Vo);return l<t.near||l>t.far?null:{distance:l,point:Vo.clone(),object:r}}function Go(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,Fo),r.getVertexPosition(c,Oo),r.getVertexPosition(l,zo);let h=Wm(r,e,t,n,Fo,Oo,zo,gd);if(h){let u=new R;bs.getBarycoord(gd,Fo,Oo,zo,u),i&&(h.uv=bs.getInterpolatedAttribute(i,a,c,l,u,new ve)),s&&(h.uv1=bs.getInterpolatedAttribute(s,a,c,l,u,new ve)),o&&(h.normal=bs.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};bs.getNormal(Fo,Oo,zo,d.normal),h.face=d,h.barycoord=u}return h}var ne=class r extends At{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function m(x,g,p,y,_,v,E,b,A,I,S){let w=v/A,L=E/I,D=v/2,U=E/2,N=b/2,W=A+1,V=I+1,Q=0,G=0,se=new R;for(let re=0;re<V;re++){let ie=re*L-U;for(let be=0;be<W;be++){let Ge=be*w-D;se[x]=Ge*y,se[g]=ie*_,se[p]=N,l.push(se.x,se.y,se.z),se[x]=0,se[g]=0,se[p]=b>0?1:-1,h.push(se.x,se.y,se.z),u.push(be/A),u.push(1-re/I),Q+=1}}for(let re=0;re<I;re++)for(let ie=0;ie<A;ie++){let be=d+ie+W*re,Ge=d+ie+W*(re+1),K=d+(ie+1)+W*(re+1),te=d+(ie+1)+W*re;c.push(be,Ge,te),c.push(Ge,K,te),G+=6}a.addGroup(f,G,S),f+=G,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(r){let e={};for(let t=0;t<r.length;t++){let n=vr(r[t]);for(let i in n)e[i]=n[i]}return e}function Xm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Af(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var qm={clone:vr,merge:an},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends An{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fa=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new R,xd=new ve,yd=new ve,Bt=class extends fa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,xd,yd),t.subVectors(yd,xd)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,er=1,Nl=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Qs,er,e,t);i.layers=this.layers,this.add(i);let s=new Bt(Qs,er,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Qs,er,e,t);a.layers=this.layers,this.add(a);let c=new Bt(Qs,er,e,t);c.layers=this.layers,this.add(c);let l=new Bt(Qs,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pa=class extends $t{constructor(e,t,n,i,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ul=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new pa(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ne(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Ki});s.uniforms.tEquirect.value=t;let o=new B(i,s),a=t.minFilter;return t.minFilter===pn&&(t.minFilter=Pt),new Nl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Dc=new R,$m=new R,Km=new et,Zn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Dc.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Dc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Km.getNormalMatrix(e),i=this.coplanarPoint(Dc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Tn,Wo=new R,As=class{constructor(e=new Zn,t=new Zn,n=new Zn,i=new Zn,s=new Zn,o=new Zn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],y=i[13],_=i[14],v=i[15];if(n[0].setComponents(c-s,d-l,g-f,v-p).normalize(),n[1].setComponents(c+s,d+l,g+f,v+p).normalize(),n[2].setComponents(c+o,d+h,g+m,v+y).normalize(),n[3].setComponents(c-o,d-h,g-m,v-y).normalize(),n[4].setComponents(c-a,d-u,g-x,v-_).normalize(),t===Si)n[5].setComponents(c+a,d+u,g+x,v+_).normalize();else if(t===aa)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wo.x=i.normal.x>0?e.max.x:e.min.x,Wo.y=i.normal.y>0?e.max.y:e.min.y,Wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rf(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Jm(r){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Kt=class r extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let _=0;_<l;_++){let v=_*u-s;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+l*p,v=y+l*(p+1),E=y+1+l*(p+1),b=y+1+l*p;f.push(_,v,b),f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,d0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,M0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,w0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,W0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,K0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,J0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ag=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ox=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ux=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ex=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ax=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ix=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:jm,alphahash_pars_fragment:Qm,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:o0,batching_vertex:a0,begin_vertex:c0,beginnormal_vertex:l0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:d0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:y0,color_pars_vertex:v0,color_vertex:_0,common:M0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:w0,displacementmap_pars_vertex:S0,displacementmap_vertex:b0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:N0,fog_vertex:U0,fog_pars_vertex:B0,fog_fragment:H0,fog_pars_fragment:F0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:z0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:V0,lights_pars_begin:G0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:$0,lights_physical_pars_fragment:K0,lights_fragment_begin:J0,lights_fragment_maps:j0,lights_fragment_end:Q0,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:og,map_particle_pars_fragment:ag,metalnessmap_fragment:cg,metalnessmap_pars_fragment:lg,morphinstance_vertex:hg,morphcolor_vertex:ug,morphnormal_vertex:dg,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:xg,normal_pars_vertex:yg,normal_vertex:vg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Sg,opaque_fragment:bg,packing:Tg,premultiplied_alpha_fragment:Ag,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Ig,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ng,shadowmap_vertex:Ug,shadowmask_pars_fragment:Bg,skinbase_vertex:Hg,skinning_pars_vertex:Fg,skinning_vertex:Og,skinnormal_vertex:zg,specularmap_fragment:kg,specularmap_pars_fragment:Vg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:qg,uv_pars_fragment:Yg,uv_pars_vertex:Zg,uv_vertex:$g,worldpos_vertex:Kg,background_vert:Jg,background_frag:jg,backgroundCube_vert:Qg,backgroundCube_frag:ex,cube_vert:tx,cube_frag:nx,depth_vert:ix,depth_frag:sx,distanceRGBA_vert:rx,distanceRGBA_frag:ox,equirect_vert:ax,equirect_frag:cx,linedashed_vert:lx,linedashed_frag:hx,meshbasic_vert:ux,meshbasic_frag:dx,meshlambert_vert:fx,meshlambert_frag:px,meshmatcap_vert:mx,meshmatcap_frag:gx,meshnormal_vert:xx,meshnormal_frag:yx,meshphong_vert:vx,meshphong_frag:_x,meshphysical_vert:Mx,meshphysical_frag:Ex,meshtoon_vert:wx,meshtoon_frag:Sx,points_vert:bx,points_frag:Tx,shadow_vert:Ax,shadow_frag:Rx,sprite_vert:Cx,sprite_frag:Ix},pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},si={basic:{uniforms:an([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:an([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new He(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:an([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:an([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:an([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new He(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:an([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:an([pe.points,pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:an([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:an([pe.common,pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:an([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:an([pe.sprite,pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:an([pe.common,pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:an([pe.lights,pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};si.physical={uniforms:an([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Xo={r:0,b:0,g:0},Ms=new yn,Px=new Ie;function Lx(r,e,t,n,i,s,o){let a=new He(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,v=m(y);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===Ua)?(h===void 0&&(h=new B(new ne(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:vr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ms.copy(_.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(Ms)),h.material.toneMapped=ct.getTransfer(v.colorSpace)!==wt,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new B(new Kt(2,2),new Un({name:"BackgroundMaterial",uniforms:vr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ct.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Xo,Af(r)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function Dx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(w,L,D,U,N){let W=!1,V=u(U,D,L);s!==V&&(s=V,l(s.object)),W=f(w,U,D,N),W&&m(w,U,D,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(w,L,D,U),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return r.createVertexArray()}function l(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function u(w,L,D){let U=D.wireframe===!0,N=n[w.id];N===void 0&&(N={},n[w.id]=N);let W=N[L.id];W===void 0&&(W={},N[L.id]=W);let V=W[U];return V===void 0&&(V=d(c()),W[U]=V),V}function d(w){let L=[],D=[],U=[];for(let N=0;N<t;N++)L[N]=0,D[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:U,object:w,attributes:{},index:null}}function f(w,L,D,U){let N=s.attributes,W=L.attributes,V=0,Q=D.getAttributes();for(let G in Q)if(Q[G].location>=0){let re=N[G],ie=W[G];if(ie===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),re===void 0||re.attribute!==ie||ie&&re.data!==ie.data)return!0;V++}return s.attributesNum!==V||s.index!==U}function m(w,L,D,U){let N={},W=L.attributes,V=0,Q=D.getAttributes();for(let G in Q)if(Q[G].location>=0){let re=W[G];re===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(re=w.instanceColor));let ie={};ie.attribute=re,re&&re.data&&(ie.data=re.data),N[G]=ie,V++}s.attributes=N,s.attributesNum=V,s.index=U}function x(){let w=s.newAttributes;for(let L=0,D=w.length;L<D;L++)w[L]=0}function g(w){p(w,0)}function p(w,L){let D=s.newAttributes,U=s.enabledAttributes,N=s.attributeDivisors;D[w]=1,U[w]===0&&(r.enableVertexAttribArray(w),U[w]=1),N[w]!==L&&(r.vertexAttribDivisor(w,L),N[w]=L)}function y(){let w=s.newAttributes,L=s.enabledAttributes;for(let D=0,U=L.length;D<U;D++)L[D]!==w[D]&&(r.disableVertexAttribArray(D),L[D]=0)}function _(w,L,D,U,N,W,V){V===!0?r.vertexAttribIPointer(w,L,D,N,W):r.vertexAttribPointer(w,L,D,U,N,W)}function v(w,L,D,U){x();let N=U.attributes,W=D.getAttributes(),V=L.defaultAttributeValues;for(let Q in W){let G=W[Q];if(G.location>=0){let se=N[Q];if(se===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(se=w.instanceColor)),se!==void 0){let re=se.normalized,ie=se.itemSize,be=e.get(se);if(be===void 0)continue;let Ge=be.buffer,K=be.type,te=be.bytesPerElement,me=K===r.INT||K===r.UNSIGNED_INT||se.gpuType===xh;if(se.isInterleavedBufferAttribute){let oe=se.data,Ee=oe.stride,xe=se.offset;if(oe.isInstancedInterleavedBuffer){for(let ge=0;ge<G.locationSize;ge++)p(G.location+ge,oe.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ge=0;ge<G.locationSize;ge++)g(G.location+ge);r.bindBuffer(r.ARRAY_BUFFER,Ge);for(let ge=0;ge<G.locationSize;ge++)_(G.location+ge,ie/G.locationSize,K,re,Ee*te,(xe+ie/G.locationSize*ge)*te,me)}else{if(se.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)p(G.location+oe,se.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let oe=0;oe<G.locationSize;oe++)g(G.location+oe);r.bindBuffer(r.ARRAY_BUFFER,Ge);for(let oe=0;oe<G.locationSize;oe++)_(G.location+oe,ie/G.locationSize,K,re,ie*te,ie/G.locationSize*oe*te,me)}}else if(V!==void 0){let re=V[Q];if(re!==void 0)switch(re.length){case 2:r.vertexAttrib2fv(G.location,re);break;case 3:r.vertexAttrib3fv(G.location,re);break;case 4:r.vertexAttrib4fv(G.location,re);break;default:r.vertexAttrib1fv(G.location,re)}}}}y()}function E(){I();for(let w in n){let L=n[w];for(let D in L){let U=L[D];for(let N in U)h(U[N].object),delete U[N];delete L[D]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;let L=n[w.id];for(let D in L){let U=L[D];for(let N in U)h(U[N].object),delete U[N];delete L[D]}delete n[w.id]}function A(w){for(let L in n){let D=n[L];if(D[w.id]===void 0)continue;let U=D[w.id];for(let N in U)h(U[N].object),delete U[N];delete D[w.id]}}function I(){S(),o=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Nx(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ux(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==mn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ti&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Kn&&!I)}function c(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:E,maxSamples:b}}function Bx(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Zn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{let y=s?0:n,_=y*4,v=p.clippingState||null;c.value=v,v=h(m,d,_,f);for(let E=0;E!==_;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Hx(r){let e=new WeakMap;function t(o,a){return a===dr?o.mapping=hr:a===il&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dr||a===il)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ul(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Qi=class extends fa{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sr=4,vd=[.125,.215,.35,.446,.526,.582],Ts=20,Nc=new Qi,_d=new He,Uc=null,Bc=0,Hc=0,Fc=!1,ws=(1+Math.sqrt(5))/2,tr=1/ws,Md=[new R(-ws,tr,0),new R(ws,tr,0),new R(-tr,0,ws),new R(tr,0,ws),new R(0,ws,-tr),new R(0,ws,tr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ma=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Uc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Bc,Hc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:Ls,format:mn,colorSpace:sn,depthBuffer:!1},i=Ed(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fx(s)),this._blurMaterial=Ox(s,e,t)}return i}_compileMaterial(e){let t=new B(this._lodPlanes[0],e);this._renderer.compile(t,Nc)}_sceneToCubeUV(e,t,n,i){let a=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_d),h.toneMapping=Ji,h.autoClear=!1;let f=new Ke({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new B(new ne,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(_d),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;qo(i,y*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===hr||e.mapping===ur;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new B(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;qo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Nc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Md[(i-s-1)%Md.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new B(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Ts;g>Ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let p=[],y=0;for(let A=0;A<Ts;++A){let I=A/x,S=Math.exp(-I*I/2);p.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let v=this._sizeLods[i],E=3*v*(i>_-sr?i-_+sr:0),b=4*(this._cubeSize-v);qo(t,E,b,3*v,2*v),c.setRenderTarget(t),c.render(u,Nc)}};function Fx(r){let e=[],t=[],n=[],i=r,s=r-sr+1+vd.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>r-sr?c=vd[o-r+sr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),_=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){let A=b%3*2/3-1,I=b>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(S,x*m*b),_.set(d,g*m*b);let w=[b,b,b,b,b,b];v.set(w,p*m*b)}let E=new At;E.setAttribute("position",new rt(y,x)),E.setAttribute("uv",new rt(_,g)),E.setAttribute("faceIndex",new rt(v,p)),e.push(E),i>sr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ed(r,e,t){let n=new bn(r,e,t);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ox(r,e,t){let n=new Float32Array(Ts),i=new R(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function wd(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Sd(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function bh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zx(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===dr||c===il,h=c===hr||c===ur;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ma(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ma(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vx(r,e,t,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],r.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let E=y[_+0],b=y[_+1],A=y[_+2];d.push(E,b,b,A,A,E)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let E=_+0,b=_+1,A=_+2;d.push(E,b,b,A,A,E)}}else return;let g=new(bf(d)?da:ua)(d,1);g.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Gx(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wx(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Xx(r,e,t){let n=new WeakMap,i=new st;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*E*4*u),A=new la(b,v,E,u);A.type=Kn,A.needsUpdate=!0;let I=_*4;for(let w=0;w<u;w++){let L=g[w],D=p[w],U=y[w],N=v*E*4*w;for(let W=0;W<L.count;W++){let V=W*I;f===!0&&(i.fromBufferAttribute(L,W),b[N+V+0]=i.x,b[N+V+1]=i.y,b[N+V+2]=i.z,b[N+V+3]=0),m===!0&&(i.fromBufferAttribute(D,W),b[N+V+4]=i.x,b[N+V+5]=i.y,b[N+V+6]=i.z,b[N+V+7]=0),x===!0&&(i.fromBufferAttribute(U,W),b[N+V+8]=i.x,b[N+V+9]=i.y,b[N+V+10]=i.z,b[N+V+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new ve(v,E)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function qx(r,e,t,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var _r=class extends $t{constructor(e,t,n,i,s,o,a,c,l,h=or){if(h!==or&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===or&&(n=Ai),n===void 0&&h===pr&&(n=fr),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cf=new $t,bd=new _r(1,1),If=new la,Pf=new Dl,Lf=new pa,Td=[],Ad=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);function Rr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Td[i];if(s===void 0&&(s=new Float32Array(i),Td[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Wt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Xt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Fa(r,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Yx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Zx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2fv(this.addr,e),Xt(t,e)}}function $x(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;r.uniform3fv(this.addr,e),Xt(t,e)}}function Kx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4fv(this.addr,e),Xt(t,e)}}function Jx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Id.set(n),r.uniformMatrix2fv(this.addr,!1,Id),Xt(t,n)}}function jx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Cd.set(n),r.uniformMatrix3fv(this.addr,!1,Cd),Xt(t,n)}}function Qx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Rd.set(n),r.uniformMatrix4fv(this.addr,!1,Rd),Xt(t,n)}}function ey(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ty(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2iv(this.addr,e),Xt(t,e)}}function ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;r.uniform3iv(this.addr,e),Xt(t,e)}}function iy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4iv(this.addr,e),Xt(t,e)}}function sy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ry(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;r.uniform2uiv(this.addr,e),Xt(t,e)}}function oy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;r.uniform3uiv(this.addr,e),Xt(t,e)}}function ay(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;r.uniform4uiv(this.addr,e),Xt(t,e)}}function cy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(bd.compareFunction=Sf,s=bd):s=Cf,t.setTexture2D(e||s,i)}function ly(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pf,i)}function hy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Lf,i)}function uy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||If,i)}function dy(r){switch(r){case 5126:return Yx;case 35664:return Zx;case 35665:return $x;case 35666:return Kx;case 35674:return Jx;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(r,e){r.uniform1fv(this.addr,e)}function py(r,e){let t=Rr(e,this.size,2);r.uniform2fv(this.addr,t)}function my(r,e){let t=Rr(e,this.size,3);r.uniform3fv(this.addr,t)}function gy(r,e){let t=Rr(e,this.size,4);r.uniform4fv(this.addr,t)}function xy(r,e){let t=Rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function yy(r,e){let t=Rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function vy(r,e){let t=Rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function _y(r,e){r.uniform1iv(this.addr,e)}function My(r,e){r.uniform2iv(this.addr,e)}function Ey(r,e){r.uniform3iv(this.addr,e)}function wy(r,e){r.uniform4iv(this.addr,e)}function Sy(r,e){r.uniform1uiv(this.addr,e)}function by(r,e){r.uniform2uiv(this.addr,e)}function Ty(r,e){r.uniform3uiv(this.addr,e)}function Ay(r,e){r.uniform4uiv(this.addr,e)}function Ry(r,e,t){let n=this.cache,i=e.length,s=Fa(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Cf,s[o])}function Cy(r,e,t){let n=this.cache,i=e.length,s=Fa(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Pf,s[o])}function Iy(r,e,t){let n=this.cache,i=e.length,s=Fa(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Lf,s[o])}function Py(r,e,t){let n=this.cache,i=e.length,s=Fa(t,i);Wt(n,s)||(r.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||If,s[o])}function Ly(r){switch(r){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return xy;case 35675:return yy;case 35676:return vy;case 5124:case 35670:return _y;case 35667:case 35671:return My;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Sy;case 36294:return by;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Py}}var Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dy(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ly(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Pd(r,e){r.seq.push(e),r.map[e.id]=e}function Dy(r,e,t){let n=r.name,i=n.length;for(Oc.lastIndex=0;;){let s=Oc.exec(n),o=Oc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Pd(t,l===void 0?new Bl(a,r,e):new Hl(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Fl(a),Pd(t,u)),t=u}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Dy(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ld(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Ny=37297,Uy=0;function By(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Dd=new et;function Hy(r){ct._getMatrix(Dd,ct.workingColorSpace,r);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(r)){case Ha:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Nd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+By(r.getShaderSource(e),o)}else return i}function Fy(r,e){let t=Hy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Oy(r,e){let t;switch(e){case $p:t="Linear";break;case Kp:t="Reinhard";break;case Jp:t="Cineon";break;case mh:t="ACESFilmic";break;case Qp:t="AgX";break;case em:t="Neutral";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new R;function zy(){ct.getLuminanceCoefficients(Yo);let r=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ky(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Vy(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gy(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Yr(r){return r!==""}function Ud(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(r){return r.replace(Wy,qy)}var Xy=new Map;function qy(r,e){let t=nt[e];if(t===void 0){let n=Xy.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ol(t)}var Yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(r){return r.replace(Yy,Zy)}function Zy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Fd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $y(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===hf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Ky(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case Ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jy(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function jy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case uf:e="ENVMAP_BLENDING_MULTIPLY";break;case Yp:e="ENVMAP_BLENDING_MIX";break;case Zp:e="ENVMAP_BLENDING_ADD";break}return e}function Qy(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ev(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=$y(t),l=Ky(t),h=Jy(t),u=jy(t),d=Qy(t),f=ky(t),m=Vy(s),x=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(g=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Fy("linearToOutputTexel",t.outputColorSpace),zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),o=Ol(o),o=Ud(o,t),o=Bd(o,t),a=Ol(a),a=Ud(a,t),a=Bd(a,t),o=Hd(o),a=Hd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,E=Ld(i,i.VERTEX_SHADER,_),b=Ld(i,i.FRAGMENT_SHADER,v);i.attachShader(x,E),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(L){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(x).trim(),U=i.getShaderInfoLog(E).trim(),N=i.getShaderInfoLog(b).trim(),W=!0,V=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,E,b);else{let Q=Nd(i,E,"vertex"),G=Nd(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+Q+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||N==="")&&(V=!1);V&&(L.diagnostics={runnable:W,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:N,prefix:p}})}i.deleteShader(E),i.deleteShader(b),I=new cr(i,x),S=Gy(i,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,Ny)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=b,this}var tv=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kl(e),t.set(e,n)),n}},kl=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function nv(r,e,t,n,i,s,o){let a=new ha,c=new zl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,w,L,D,U){let N=D.fog,W=U.geometry,V=S.isMeshStandardMaterial?D.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),G=Q&&Q.mapping===Ua?Q.image.height:null,se=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ie=re!==void 0?re.length:0,be=0;W.morphAttributes.position!==void 0&&(be=1),W.morphAttributes.normal!==void 0&&(be=2),W.morphAttributes.color!==void 0&&(be=3);let Ge,K,te,me;if(se){let _t=si[se];Ge=_t.vertexShader,K=_t.fragmentShader}else Ge=S.vertexShader,K=S.fragmentShader,c.update(S),te=c.getVertexShaderID(S),me=c.getFragmentShaderID(S);let oe=r.getRenderTarget(),Ee=r.state.buffers.depth.getReversed(),xe=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,Pe=!!S.map,Re=!!S.matcap,it=!!Q,H=!!S.aoMap,Et=!!S.lightMap,qe=!!S.bumpMap,Ye=!!S.normalMap,Ue=!!S.displacementMap,pt=!!S.emissiveMap,Ce=!!S.metalnessMap,P=!!S.roughnessMap,T=S.anisotropy>0,X=S.clearcoat>0,O=S.dispersion>0,Y=S.iridescence>0,q=S.sheen>0,ue=S.transmission>0,ae=T&&!!S.anisotropyMap,de=X&&!!S.clearcoatMap,We=X&&!!S.clearcoatNormalMap,ce=X&&!!S.clearcoatRoughnessMap,Te=Y&&!!S.iridescenceMap,Xe=Y&&!!S.iridescenceThicknessMap,Ze=q&&!!S.sheenColorMap,Ae=q&&!!S.sheenRoughnessMap,ut=!!S.specularMap,tt=!!S.specularColorMap,St=!!S.specularIntensityMap,F=ue&&!!S.transmissionMap,ye=ue&&!!S.thicknessMap,J=!!S.gradientMap,ee=!!S.alphaMap,we=S.alphaTest>0,_e=!!S.alphaHash,je=!!S.extensions,Ut=Ji;S.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ut=r.toneMapping);let Qt={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:Ge,fragmentShader:K,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:me,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:xe,instancingColor:xe&&U.instanceColor!==null,instancingMorph:xe&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?r.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:sn,alphaToCoverage:!!S.alphaToCoverage,map:Pe,matcap:Re,envMap:it,envMapMode:it&&Q.mapping,envMapCubeUVHeight:G,aoMap:H,lightMap:Et,bumpMap:qe,normalMap:Ye,displacementMap:d&&Ue,emissiveMap:pt,normalMapObjectSpace:Ye&&S.normalMapType===rm,normalMapTangentSpace:Ye&&S.normalMapType===wf,metalnessMap:Ce,roughnessMap:P,anisotropy:T,anisotropyMap:ae,clearcoat:X,clearcoatMap:de,clearcoatNormalMap:We,clearcoatRoughnessMap:ce,dispersion:O,iridescence:Y,iridescenceMap:Te,iridescenceThicknessMap:Xe,sheen:q,sheenColorMap:Ze,sheenRoughnessMap:Ae,specularMap:ut,specularColorMap:tt,specularIntensityMap:St,transmission:ue,transmissionMap:F,thicknessMap:ye,gradientMap:J,opaque:S.transparent===!1&&S.blending===rr&&S.alphaToCoverage===!1,alphaMap:ee,alphaTest:we,alphaHash:_e,combine:S.combine,mapUv:Pe&&x(S.map.channel),aoMapUv:H&&x(S.aoMap.channel),lightMapUv:Et&&x(S.lightMap.channel),bumpMapUv:qe&&x(S.bumpMap.channel),normalMapUv:Ye&&x(S.normalMap.channel),displacementMapUv:Ue&&x(S.displacementMap.channel),emissiveMapUv:pt&&x(S.emissiveMap.channel),metalnessMapUv:Ce&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:ae&&x(S.anisotropyMap.channel),clearcoatMapUv:de&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(S.sheenRoughnessMap.channel),specularMapUv:ut&&x(S.specularMap.channel),specularColorMapUv:tt&&x(S.specularColorMap.channel),specularIntensityMapUv:St&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:ye&&x(S.thicknessMap.channel),alphaMapUv:ee&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ye||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Pe||ee),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:be,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:pt&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dt,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:je&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&S.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(w,S),_(w,S),w.push(r.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let w=m[S.type],L;if(w){let D=si[w];L=qm.clone(D.uniforms)}else L=S.uniforms;return L}function E(S,w){let L;for(let D=0,U=h.length;D<U;D++){let N=h[D];if(N.cacheKey===w){L=N,++L.usedTimes;break}}return L===void 0&&(L=new ev(r,w,S,s),h.push(L)),L}function b(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:I}}function iv(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function sv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Od(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function zd(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||sv),n.length>1&&n.sort(d||Od),i.length>1&&i.sort(d||Od)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function rv(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new zd,r.set(n,[o])):i>=s.length?(o=new zd,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function ov(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new He};break;case"SpotLight":t={position:new R,direction:new R,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function av(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var cv=0;function lv(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function hv(r){let e=new ov,t=av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let i=new R,s=new Ie,o=new Ie;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,E=0,b=0,A=0;l.sort(lv);for(let S=0,w=l.length;S<w;S++){let L=l[S],D=L.color,U=L.intensity,N=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],U);A++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,G=t.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=V,f++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(D).multiplyScalar(U),V.distance=N,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[x]=V;let Q=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,Q.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[x]=Q.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=W,v++}x++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(D).multiplyScalar(U),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=V,g++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let Q=L.shadow,G=t.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=V,m++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(U),V.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=V,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=A,n.version=cv++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function kd(r){let e=new hv(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function uv(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new kd(r),e.set(i,[a])):s>=o.length?(a=new kd(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vl=class extends An{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gl=class extends An{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pv(r,e,t){let n=new As,i=new ve,s=new ve,o=new st,a=new Vl({depthPacking:sm}),c=new Gl,l={},h=t.maxTextureSize,u={[Nn]:gn,[gn]:Nn,[dt]:dt},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new B(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let p=this.type;this.render=function(b,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),w=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Ki),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==Ei&&this.type===Ei,N=p===Ei&&this.type!==Ei;for(let W=0,V=b.length;W<V;W++){let Q=b[W],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let se=G.getFrameExtents();if(i.multiply(se),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/se.x),i.x=s.x*se.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/se.y),i.y=s.y*se.y,G.mapSize.y=s.y)),G.map===null||U===!0||N===!0){let ie=this.type!==Ei?{minFilter:nn,magFilter:nn}:{};G.map!==null&&G.map.dispose(),G.map=new bn(i.x,i.y,ie),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let re=G.getViewportCount();for(let ie=0;ie<re;ie++){let be=G.getViewport(ie);o.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),D.viewport(o),G.updateMatrices(Q,ie),n=G.getFrustum(),v(A,I,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Ei&&y(G,I),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(S,w,L)};function y(b,A){let I=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new bn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(A,null,I,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(A,null,I,f,x,null)}function _(b,A,I,S){let w=null,L=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)w=L;else if(w=I.isPointLight===!0?c:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let D=w.uuid,U=A.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let W=N[U];W===void 0&&(W=w.clone(),N[U]=W,A.addEventListener("dispose",E)),w=W}if(w.visible=A.visible,w.wireframe=A.wireframe,S===Ei?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=r.properties.get(w);D.light=I}return w}function v(b,A,I,S,w){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let U=e.update(b),N=b.material;if(Array.isArray(N)){let W=U.groups;for(let V=0,Q=W.length;V<Q;V++){let G=W[V],se=N[G.materialIndex];if(se&&se.visible){let re=_(b,se,S,w);b.onBeforeShadow(r,b,A,I,U,re,G),r.renderBufferDirect(I,null,U,re,b,G),b.onAfterShadow(r,b,A,I,U,re,G)}}}else if(N.visible){let W=_(b,N,S,w);b.onBeforeShadow(r,b,A,I,U,W,null),r.renderBufferDirect(I,null,U,W,b,null),b.onAfterShadow(r,b,A,I,U,W,null)}}let D=b.children;for(let U=0,N=D.length;U<N;U++)v(D[U],A,I,S,w)}function E(b){b.target.removeEventListener("dispose",E);for(let I in l){let S=l[I],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var mv={[Kc]:Jc,[jc]:tl,[Qc]:nl,[lr]:el,[Jc]:Kc,[tl]:jc,[nl]:Qc,[el]:lr};function gv(r,e){function t(){let F=!1,ye=new st,J=null,ee=new st(0,0,0,0);return{setMask:function(we){J!==we&&!F&&(r.colorMask(we,we,we,we),J=we)},setLocked:function(we){F=we},setClear:function(we,_e,je,Ut,Qt){Qt===!0&&(we*=Ut,_e*=Ut,je*=Ut),ye.set(we,_e,je,Ut),ee.equals(ye)===!1&&(r.clearColor(we,_e,je,Ut),ee.copy(ye))},reset:function(){F=!1,J=null,ee.set(-1,0,0,0)}}}function n(){let F=!1,ye=!1,J=null,ee=null,we=null;return{setReversed:function(_e){if(ye!==_e){let je=e.get("EXT_clip_control");ye?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let Ut=we;we=null,this.setClear(Ut)}ye=_e},getReversed:function(){return ye},setTest:function(_e){_e?oe(r.DEPTH_TEST):Ee(r.DEPTH_TEST)},setMask:function(_e){J!==_e&&!F&&(r.depthMask(_e),J=_e)},setFunc:function(_e){if(ye&&(_e=mv[_e]),ee!==_e){switch(_e){case Kc:r.depthFunc(r.NEVER);break;case Jc:r.depthFunc(r.ALWAYS);break;case jc:r.depthFunc(r.LESS);break;case lr:r.depthFunc(r.LEQUAL);break;case Qc:r.depthFunc(r.EQUAL);break;case el:r.depthFunc(r.GEQUAL);break;case tl:r.depthFunc(r.GREATER);break;case nl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ee=_e}},setLocked:function(_e){F=_e},setClear:function(_e){we!==_e&&(ye&&(_e=1-_e),r.clearDepth(_e),we=_e)},reset:function(){F=!1,J=null,ee=null,we=null,ye=!1}}}function i(){let F=!1,ye=null,J=null,ee=null,we=null,_e=null,je=null,Ut=null,Qt=null;return{setTest:function(_t){F||(_t?oe(r.STENCIL_TEST):Ee(r.STENCIL_TEST))},setMask:function(_t){ye!==_t&&!F&&(r.stencilMask(_t),ye=_t)},setFunc:function(_t,Gn,pi){(J!==_t||ee!==Gn||we!==pi)&&(r.stencilFunc(_t,Gn,pi),J=_t,ee=Gn,we=pi)},setOp:function(_t,Gn,pi){(_e!==_t||je!==Gn||Ut!==pi)&&(r.stencilOp(_t,Gn,pi),_e=_t,je=Gn,Ut=pi)},setLocked:function(_t){F=_t},setClear:function(_t){Qt!==_t&&(r.clearStencil(_t),Qt=_t)},reset:function(){F=!1,ye=null,J=null,ee=null,we=null,_e=null,je=null,Ut=null,Qt=null}}}let s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,E=null,b=null,A=new He(0,0,0),I=0,S=!1,w=null,L=null,D=null,U=null,N=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Q>=2);let se=null,re={},ie=r.getParameter(r.SCISSOR_BOX),be=r.getParameter(r.VIEWPORT),Ge=new st().fromArray(ie),K=new st().fromArray(be);function te(F,ye,J,ee){let we=new Uint8Array(4),_e=r.createTexture();r.bindTexture(F,_e),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let je=0;je<J;je++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ye,0,r.RGBA,1,1,ee,0,r.RGBA,r.UNSIGNED_BYTE,we):r.texImage2D(ye+je,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,we);return _e}let me={};me[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),me[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),me[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(r.DEPTH_TEST),o.setFunc(lr),qe(!1),Ye(Vu),oe(r.CULL_FACE),H(Ki);function oe(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Ee(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function xe(F,ye){return u[F]!==ye?(r.bindFramebuffer(F,ye),u[F]=ye,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ye),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ye),!0):!1}function ge(F,ye){let J=f,ee=!1;if(F){J=d.get(ye),J===void 0&&(J=[],d.set(ye,J));let we=F.textures;if(J.length!==we.length||J[0]!==r.COLOR_ATTACHMENT0){for(let _e=0,je=we.length;_e<je;_e++)J[_e]=r.COLOR_ATTACHMENT0+_e;J.length=we.length,ee=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,ee=!0);ee&&r.drawBuffers(J)}function Pe(F){return m!==F?(r.useProgram(F),m=F,!0):!1}let Re={[Ss]:r.FUNC_ADD,[Ip]:r.FUNC_SUBTRACT,[Pp]:r.FUNC_REVERSE_SUBTRACT};Re[Lp]=r.MIN,Re[Dp]=r.MAX;let it={[Np]:r.ZERO,[Up]:r.ONE,[Bp]:r.SRC_COLOR,[Zc]:r.SRC_ALPHA,[Vp]:r.SRC_ALPHA_SATURATE,[zp]:r.DST_COLOR,[Fp]:r.DST_ALPHA,[Hp]:r.ONE_MINUS_SRC_COLOR,[$c]:r.ONE_MINUS_SRC_ALPHA,[kp]:r.ONE_MINUS_DST_COLOR,[Op]:r.ONE_MINUS_DST_ALPHA,[Gp]:r.CONSTANT_COLOR,[Wp]:r.ONE_MINUS_CONSTANT_COLOR,[Xp]:r.CONSTANT_ALPHA,[qp]:r.ONE_MINUS_CONSTANT_ALPHA};function H(F,ye,J,ee,we,_e,je,Ut,Qt,_t){if(F===Ki){x===!0&&(Ee(r.BLEND),x=!1);return}if(x===!1&&(oe(r.BLEND),x=!0),F!==Cp){if(F!==g||_t!==S){if((p!==Ss||v!==Ss)&&(r.blendEquation(r.FUNC_ADD),p=Ss,v=Ss),_t)switch(F){case rr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gu:r.blendFunc(r.ONE,r.ONE);break;case Wu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case rr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gu:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Wu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,E=null,b=null,A.set(0,0,0),I=0,g=F,S=_t}return}we=we||ye,_e=_e||J,je=je||ee,(ye!==p||we!==v)&&(r.blendEquationSeparate(Re[ye],Re[we]),p=ye,v=we),(J!==y||ee!==_||_e!==E||je!==b)&&(r.blendFuncSeparate(it[J],it[ee],it[_e],it[je]),y=J,_=ee,E=_e,b=je),(Ut.equals(A)===!1||Qt!==I)&&(r.blendColor(Ut.r,Ut.g,Ut.b,Qt),A.copy(Ut),I=Qt),g=F,S=!1}function Et(F,ye){F.side===dt?Ee(r.CULL_FACE):oe(r.CULL_FACE);let J=F.side===gn;ye&&(J=!J),qe(J),F.blending===rr&&F.transparent===!1?H(Ki):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let ee=F.stencilWrite;a.setTest(ee),ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):Ee(r.SAMPLE_ALPHA_TO_COVERAGE)}function qe(F){w!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),w=F)}function Ye(F){F!==Ap?(oe(r.CULL_FACE),F!==L&&(F===Vu?r.cullFace(r.BACK):F===Rp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ee(r.CULL_FACE),L=F}function Ue(F){F!==D&&(V&&r.lineWidth(F),D=F)}function pt(F,ye,J){F?(oe(r.POLYGON_OFFSET_FILL),(U!==ye||N!==J)&&(r.polygonOffset(ye,J),U=ye,N=J)):Ee(r.POLYGON_OFFSET_FILL)}function Ce(F){F?oe(r.SCISSOR_TEST):Ee(r.SCISSOR_TEST)}function P(F){F===void 0&&(F=r.TEXTURE0+W-1),se!==F&&(r.activeTexture(F),se=F)}function T(F,ye,J){J===void 0&&(se===null?J=r.TEXTURE0+W-1:J=se);let ee=re[J];ee===void 0&&(ee={type:void 0,texture:void 0},re[J]=ee),(ee.type!==F||ee.texture!==ye)&&(se!==J&&(r.activeTexture(J),se=J),r.bindTexture(F,ye||me[F]),ee.type=F,ee.texture=ye)}function X(){let F=re[se];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function O(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xe(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(F){Ge.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Ge.copy(F))}function Ae(F){K.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function ut(F,ye){let J=l.get(ye);J===void 0&&(J=new WeakMap,l.set(ye,J));let ee=J.get(F);ee===void 0&&(ee=r.getUniformBlockIndex(ye,F.name),J.set(F,ee))}function tt(F,ye){let ee=l.get(ye).get(F);c.get(ye)!==ee&&(r.uniformBlockBinding(ye,ee,F.__bindingPointIndex),c.set(ye,ee))}function St(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},se=null,re={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,E=null,b=null,A=new He(0,0,0),I=0,S=!1,w=null,L=null,D=null,U=null,N=null,Ge.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:Ee,bindFramebuffer:xe,drawBuffers:ge,useProgram:Pe,setBlending:H,setMaterial:Et,setFlipSided:qe,setCullFace:Ye,setLineWidth:Ue,setPolygonOffset:pt,setScissorTest:Ce,activeTexture:P,bindTexture:T,unbindTexture:X,compressedTexImage2D:O,compressedTexImage3D:Y,texImage2D:Te,texImage3D:Xe,updateUBOMapping:ut,uniformBlockBinding:tt,texStorage2D:We,texStorage3D:ce,texSubImage2D:q,texSubImage3D:ue,compressedTexSubImage2D:ae,compressedTexSubImage3D:de,scissor:Ze,viewport:Ae,reset:St}}function Vd(r,e,t,n){let i=xv(n);switch(t){case gf:return r*e;case yf:return r*e;case vf:return r*e*2;case _h:return r*e/i.components*i.byteLength;case Mh:return r*e/i.components*i.byteLength;case _f:return r*e*2/i.components*i.byteLength;case Eh:return r*e*2/i.components*i.byteLength;case xf:return r*e*3/i.components*i.byteLength;case mn:return r*e*4/i.components*i.byteLength;case wh:return r*e*4/i.components*i.byteLength;case na:case ia:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rl:case al:return Math.max(r,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(r,8)*Math.max(e,8)/2;case cl:case ll:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case hl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case oa:case bl:case Tl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Mf:case Al:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Rl:case Cl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xv(r){switch(r){case Ti:case ff:return{byteLength:1,components:1};case to:case pf:case Ls:return{byteLength:2,components:1};case yh:case vh:return{byteLength:2,components:4};case Ai:case xh:case Kn:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function yv(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):no("canvas")}function x(P,T,X){let O=1,Y=Ce(P);if((Y.width>X||Y.height>X)&&(O=X/Math.max(Y.width,Y.height)),O<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let q=Math.floor(O*Y.width),ue=Math.floor(O*Y.height);u===void 0&&(u=m(q,ue));let ae=T?m(q,ue):u;return ae.width=q,ae.height=ue,ae.getContext("2d").drawImage(P,0,0,q,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+q+"x"+ue+")."),ae}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(P,T,X,O,Y=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=T;if(T===r.RED&&(X===r.FLOAT&&(q=r.R32F),X===r.HALF_FLOAT&&(q=r.R16F),X===r.UNSIGNED_BYTE&&(q=r.R8)),T===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.R8UI),X===r.UNSIGNED_SHORT&&(q=r.R16UI),X===r.UNSIGNED_INT&&(q=r.R32UI),X===r.BYTE&&(q=r.R8I),X===r.SHORT&&(q=r.R16I),X===r.INT&&(q=r.R32I)),T===r.RG&&(X===r.FLOAT&&(q=r.RG32F),X===r.HALF_FLOAT&&(q=r.RG16F),X===r.UNSIGNED_BYTE&&(q=r.RG8)),T===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RG8UI),X===r.UNSIGNED_SHORT&&(q=r.RG16UI),X===r.UNSIGNED_INT&&(q=r.RG32UI),X===r.BYTE&&(q=r.RG8I),X===r.SHORT&&(q=r.RG16I),X===r.INT&&(q=r.RG32I)),T===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RGB8UI),X===r.UNSIGNED_SHORT&&(q=r.RGB16UI),X===r.UNSIGNED_INT&&(q=r.RGB32UI),X===r.BYTE&&(q=r.RGB8I),X===r.SHORT&&(q=r.RGB16I),X===r.INT&&(q=r.RGB32I)),T===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),X===r.UNSIGNED_INT&&(q=r.RGBA32UI),X===r.BYTE&&(q=r.RGBA8I),X===r.SHORT&&(q=r.RGBA16I),X===r.INT&&(q=r.RGBA32I)),T===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),T===r.RGBA){let ue=Y?Ha:ct.getTransfer(O);X===r.FLOAT&&(q=r.RGBA32F),X===r.HALF_FLOAT&&(q=r.RGBA16F),X===r.UNSIGNED_BYTE&&(q=ue===wt?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(P,T){let X;return P?T===null||T===Ai||T===fr?X=r.DEPTH24_STENCIL8:T===Kn?X=r.DEPTH32F_STENCIL8:T===to&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ai||T===fr?X=r.DEPTH_COMPONENT24:T===Kn?X=r.DEPTH_COMPONENT32F:T===to&&(X=r.DEPTH_COMPONENT16),X}function E(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==Pt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){let T=P.target;T.removeEventListener("dispose",b),I(T),T.isVideoTexture&&h.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),w(T)}function I(P){let T=n.get(P);if(T.__webglInit===void 0)return;let X=P.source,O=d.get(X);if(O){let Y=O[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&S(P),Object.keys(O).length===0&&d.delete(X)}n.remove(P)}function S(P){let T=n.get(P);r.deleteTexture(T.__webglTexture);let X=P.source,O=d.get(X);delete O[T.__cacheKey],o.memory.textures--}function w(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(T.__webglFramebuffer[O]))for(let Y=0;Y<T.__webglFramebuffer[O].length;Y++)r.deleteFramebuffer(T.__webglFramebuffer[O][Y]);else r.deleteFramebuffer(T.__webglFramebuffer[O]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[O])}else{if(Array.isArray(T.__webglFramebuffer))for(let O=0;O<T.__webglFramebuffer.length;O++)r.deleteFramebuffer(T.__webglFramebuffer[O]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let O=0;O<T.__webglColorRenderbuffer.length;O++)T.__webglColorRenderbuffer[O]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[O]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=P.textures;for(let O=0,Y=X.length;O<Y;O++){let q=n.get(X[O]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(X[O])}n.remove(P)}let L=0;function D(){L=0}function U(){let P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function N(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function W(P,T){let X=n.get(P);if(P.isVideoTexture&&Ue(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let O=P.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(X,P,T);return}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+T)}function V(P,T){let X=n.get(P);if(P.version>0&&X.__version!==P.version){K(X,P,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+T)}function Q(P,T){let X=n.get(P);if(P.version>0&&X.__version!==P.version){K(X,P,T);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+T)}function G(P,T){let X=n.get(P);if(P.version>0&&X.__version!==P.version){te(X,P,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+T)}let se={[xn]:r.REPEAT,[wi]:r.CLAMP_TO_EDGE,[eo]:r.MIRRORED_REPEAT},re={[nn]:r.NEAREST,[gh]:r.NEAREST_MIPMAP_NEAREST,[ir]:r.NEAREST_MIPMAP_LINEAR,[Pt]:r.LINEAR,[Zr]:r.LINEAR_MIPMAP_NEAREST,[pn]:r.LINEAR_MIPMAP_LINEAR},ie={[om]:r.NEVER,[dm]:r.ALWAYS,[am]:r.LESS,[Sf]:r.LEQUAL,[cm]:r.EQUAL,[um]:r.GEQUAL,[lm]:r.GREATER,[hm]:r.NOTEQUAL};function be(P,T){if(T.type===Kn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pt||T.magFilter===Zr||T.magFilter===ir||T.magFilter===pn||T.minFilter===Pt||T.minFilter===Zr||T.minFilter===ir||T.minFilter===pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,se[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,se[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,se[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,re[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==ir&&T.minFilter!==pn||T.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ge(P,T){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));let O=T.source,Y=d.get(O);Y===void 0&&(Y={},d.set(O,Y));let q=N(T);if(q!==P.__cacheKey){Y[q]===void 0&&(Y[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Y[q].usedTimes++;let ue=Y[P.__cacheKey];ue!==void 0&&(Y[P.__cacheKey].usedTimes--,ue.usedTimes===0&&S(T)),P.__cacheKey=q,P.__webglTexture=Y[q].texture}return X}function K(P,T,X){let O=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=r.TEXTURE_3D);let Y=Ge(P,T),q=T.source;t.bindTexture(O,P.__webglTexture,r.TEXTURE0+X);let ue=n.get(q);if(q.version!==ue.__version||Y===!0){t.activeTexture(r.TEXTURE0+X);let ae=ct.getPrimaries(ct.workingColorSpace),de=T.colorSpace===Dn?null:ct.getPrimaries(T.colorSpace),We=T.colorSpace===Dn||ae===de?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ce=x(T.image,!1,i.maxTextureSize);ce=pt(T,ce);let Te=s.convert(T.format,T.colorSpace),Xe=s.convert(T.type),Ze=_(T.internalFormat,Te,Xe,T.colorSpace,T.isVideoTexture);be(O,T);let Ae,ut=T.mipmaps,tt=T.isVideoTexture!==!0,St=ue.__version===void 0||Y===!0,F=q.dataReady,ye=E(T,ce);if(T.isDepthTexture)Ze=v(T.format===pr,T.type),St&&(tt?t.texStorage2D(r.TEXTURE_2D,1,Ze,ce.width,ce.height):t.texImage2D(r.TEXTURE_2D,0,Ze,ce.width,ce.height,0,Te,Xe,null));else if(T.isDataTexture)if(ut.length>0){tt&&St&&t.texStorage2D(r.TEXTURE_2D,ye,Ze,ut[0].width,ut[0].height);for(let J=0,ee=ut.length;J<ee;J++)Ae=ut[J],tt?F&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Ae.width,Ae.height,Te,Xe,Ae.data):t.texImage2D(r.TEXTURE_2D,J,Ze,Ae.width,Ae.height,0,Te,Xe,Ae.data);T.generateMipmaps=!1}else tt?(St&&t.texStorage2D(r.TEXTURE_2D,ye,Ze,ce.width,ce.height),F&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ce.width,ce.height,Te,Xe,ce.data)):t.texImage2D(r.TEXTURE_2D,0,Ze,ce.width,ce.height,0,Te,Xe,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){tt&&St&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,Ze,ut[0].width,ut[0].height,ce.depth);for(let J=0,ee=ut.length;J<ee;J++)if(Ae=ut[J],T.format!==mn)if(Te!==null)if(tt){if(F)if(T.layerUpdates.size>0){let we=Vd(Ae.width,Ae.height,T.format,T.type);for(let _e of T.layerUpdates){let je=Ae.data.subarray(_e*we/Ae.data.BYTES_PER_ELEMENT,(_e+1)*we/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,_e,Ae.width,Ae.height,1,Te,je)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Ae.width,Ae.height,ce.depth,Te,Ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,Ze,Ae.width,Ae.height,ce.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?F&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Ae.width,Ae.height,ce.depth,Te,Xe,Ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,J,Ze,Ae.width,Ae.height,ce.depth,0,Te,Xe,Ae.data)}else{tt&&St&&t.texStorage2D(r.TEXTURE_2D,ye,Ze,ut[0].width,ut[0].height);for(let J=0,ee=ut.length;J<ee;J++)Ae=ut[J],T.format!==mn?Te!==null?tt?F&&t.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(r.TEXTURE_2D,J,Ze,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?F&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Ae.width,Ae.height,Te,Xe,Ae.data):t.texImage2D(r.TEXTURE_2D,J,Ze,Ae.width,Ae.height,0,Te,Xe,Ae.data)}else if(T.isDataArrayTexture)if(tt){if(St&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ye,Ze,ce.width,ce.height,ce.depth),F)if(T.layerUpdates.size>0){let J=Vd(ce.width,ce.height,T.format,T.type);for(let ee of T.layerUpdates){let we=ce.data.subarray(ee*J/ce.data.BYTES_PER_ELEMENT,(ee+1)*J/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,Te,Xe,we)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Te,Xe,ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ze,ce.width,ce.height,ce.depth,0,Te,Xe,ce.data);else if(T.isData3DTexture)tt?(St&&t.texStorage3D(r.TEXTURE_3D,ye,Ze,ce.width,ce.height,ce.depth),F&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Te,Xe,ce.data)):t.texImage3D(r.TEXTURE_3D,0,Ze,ce.width,ce.height,ce.depth,0,Te,Xe,ce.data);else if(T.isFramebufferTexture){if(St)if(tt)t.texStorage2D(r.TEXTURE_2D,ye,Ze,ce.width,ce.height);else{let J=ce.width,ee=ce.height;for(let we=0;we<ye;we++)t.texImage2D(r.TEXTURE_2D,we,Ze,J,ee,0,Te,Xe,null),J>>=1,ee>>=1}}else if(ut.length>0){if(tt&&St){let J=Ce(ut[0]);t.texStorage2D(r.TEXTURE_2D,ye,Ze,J.width,J.height)}for(let J=0,ee=ut.length;J<ee;J++)Ae=ut[J],tt?F&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Te,Xe,Ae):t.texImage2D(r.TEXTURE_2D,J,Ze,Te,Xe,Ae);T.generateMipmaps=!1}else if(tt){if(St){let J=Ce(ce);t.texStorage2D(r.TEXTURE_2D,ye,Ze,J.width,J.height)}F&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te,Xe,ce)}else t.texImage2D(r.TEXTURE_2D,0,Ze,Te,Xe,ce);g(T)&&p(O),ue.__version=q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function te(P,T,X){if(T.image.length!==6)return;let O=Ge(P,T),Y=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+X);let q=n.get(Y);if(Y.version!==q.__version||O===!0){t.activeTexture(r.TEXTURE0+X);let ue=ct.getPrimaries(ct.workingColorSpace),ae=T.colorSpace===Dn?null:ct.getPrimaries(T.colorSpace),de=T.colorSpace===Dn||ue===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let We=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,Te=[];for(let ee=0;ee<6;ee++)!We&&!ce?Te[ee]=x(T.image[ee],!0,i.maxCubemapSize):Te[ee]=ce?T.image[ee].image:T.image[ee],Te[ee]=pt(T,Te[ee]);let Xe=Te[0],Ze=s.convert(T.format,T.colorSpace),Ae=s.convert(T.type),ut=_(T.internalFormat,Ze,Ae,T.colorSpace),tt=T.isVideoTexture!==!0,St=q.__version===void 0||O===!0,F=Y.dataReady,ye=E(T,Xe);be(r.TEXTURE_CUBE_MAP,T);let J;if(We){tt&&St&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ye,ut,Xe.width,Xe.height);for(let ee=0;ee<6;ee++){J=Te[ee].mipmaps;for(let we=0;we<J.length;we++){let _e=J[we];T.format!==mn?Ze!==null?tt?F&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,_e.width,_e.height,Ze,_e.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,ut,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,0,0,_e.width,_e.height,Ze,Ae,_e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we,ut,_e.width,_e.height,0,Ze,Ae,_e.data)}}}else{if(J=T.mipmaps,tt&&St){J.length>0&&ye++;let ee=Ce(Te[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ye,ut,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){tt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Te[ee].width,Te[ee].height,Ze,Ae,Te[ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ut,Te[ee].width,Te[ee].height,0,Ze,Ae,Te[ee].data);for(let we=0;we<J.length;we++){let je=J[we].image[ee].image;tt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,je.width,je.height,Ze,Ae,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,ut,je.width,je.height,0,Ze,Ae,je.data)}}else{tt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ze,Ae,Te[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ut,Ze,Ae,Te[ee]);for(let we=0;we<J.length;we++){let _e=J[we];tt?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,0,0,Ze,Ae,_e.image[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,we+1,ut,Ze,Ae,_e.image[ee])}}}g(T)&&p(r.TEXTURE_CUBE_MAP),q.__version=Y.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function me(P,T,X,O,Y,q){let ue=s.convert(X.format,X.colorSpace),ae=s.convert(X.type),de=_(X.internalFormat,ue,ae,X.colorSpace),We=n.get(T),ce=n.get(X);if(ce.__renderTarget=T,!We.__hasExternalTextures){let Te=Math.max(1,T.width>>q),Xe=Math.max(1,T.height>>q);Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?t.texImage3D(Y,q,de,Te,Xe,T.depth,0,ue,ae,null):t.texImage2D(Y,q,de,Te,Xe,0,ue,ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),Ye(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,O,Y,ce.__webglTexture,0,qe(T)):(Y===r.TEXTURE_2D||Y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,O,Y,ce.__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(P,T,X){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){let O=T.depthTexture,Y=O&&O.isDepthTexture?O.type:null,q=v(T.stencilBuffer,Y),ue=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=qe(T);Ye(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,q,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,q,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,q,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,P)}else{let O=T.textures;for(let Y=0;Y<O.length;Y++){let q=O[Y],ue=s.convert(q.format,q.colorSpace),ae=s.convert(q.type),de=_(q.internalFormat,ue,ae,q.colorSpace),We=qe(T);X&&Ye(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,We,de,T.width,T.height):Ye(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,We,de,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,de,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ee(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=n.get(T.depthTexture);O.__renderTarget=T,(!O.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let Y=O.__webglTexture,q=qe(T);if(T.depthTexture.format===or)Ye(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0);else if(T.depthTexture.format===pr)Ye(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function xe(P){let T=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let O=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",Y)};O.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=O}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ee(T.__webglFramebuffer,P)}else if(X){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=r.createRenderbuffer(),oe(T.__webglDepthbuffer[O],P,!1);else{let Y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[O];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,q)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),oe(T.__webglDepthbuffer,P,!1);else{let O=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,O,r.RENDERBUFFER,Y)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ge(P,T,X){let O=n.get(P);T!==void 0&&me(O.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&xe(P)}function Pe(P){let T=P.texture,X=n.get(P),O=n.get(T);P.addEventListener("dispose",A);let Y=P.textures,q=P.isWebGLCubeRenderTarget===!0,ue=Y.length>1;if(ue||(O.__webglTexture===void 0&&(O.__webglTexture=r.createTexture()),O.__version=T.version,o.memory.textures++),q){X.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[ae]=[];for(let de=0;de<T.mipmaps.length;de++)X.__webglFramebuffer[ae][de]=r.createFramebuffer()}else X.__webglFramebuffer[ae]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)X.__webglFramebuffer[ae]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(ue)for(let ae=0,de=Y.length;ae<de;ae++){let We=n.get(Y[ae]);We.__webglTexture===void 0&&(We.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&Ye(P)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ae=0;ae<Y.length;ae++){let de=Y[ae];X.__webglColorRenderbuffer[ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[ae]);let We=s.convert(de.format,de.colorSpace),ce=s.convert(de.type),Te=_(de.internalFormat,We,ce,de.colorSpace,P.isXRRenderTarget===!0),Xe=qe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Xe,Te,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.RENDERBUFFER,X.__webglColorRenderbuffer[ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),oe(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture),be(r.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)me(X.__webglFramebuffer[ae][de],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,de);else me(X.__webglFramebuffer[ae],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(T)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ae=0,de=Y.length;ae<de;ae++){let We=Y[ae],ce=n.get(We);t.bindTexture(r.TEXTURE_2D,ce.__webglTexture),be(r.TEXTURE_2D,We),me(X.__webglFramebuffer,P,We,r.COLOR_ATTACHMENT0+ae,r.TEXTURE_2D,0),g(We)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let ae=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ae,O.__webglTexture),be(ae,T),T.mipmaps&&T.mipmaps.length>0)for(let de=0;de<T.mipmaps.length;de++)me(X.__webglFramebuffer[de],P,T,r.COLOR_ATTACHMENT0,ae,de);else me(X.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,ae,0);g(T)&&p(ae),t.unbindTexture()}P.depthBuffer&&xe(P)}function Re(P){let T=P.textures;for(let X=0,O=T.length;X<O;X++){let Y=T[X];if(g(Y)){let q=y(P),ue=n.get(Y).__webglTexture;t.bindTexture(q,ue),p(q),t.unbindTexture()}}}let it=[],H=[];function Et(P){if(P.samples>0){if(Ye(P)===!1){let T=P.textures,X=P.width,O=P.height,Y=r.COLOR_BUFFER_BIT,q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=n.get(P),ae=T.length>1;if(ae)for(let de=0;de<T.length;de++)t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let de=0;de<T.length;de++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Y|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Y|=r.STENCIL_BUFFER_BIT)),ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let We=n.get(T[de]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,We,0)}r.blitFramebuffer(0,0,X,O,0,0,X,O,Y,r.NEAREST),c===!0&&(it.length=0,H.length=0,it.push(r.COLOR_ATTACHMENT0+de),P.depthBuffer&&P.resolveDepthBuffer===!1&&(it.push(q),H.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,H)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ae)for(let de=0;de<T.length;de++){t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let We=n.get(T[de]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,We,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function qe(P){return Math.min(i.maxSamples,P.samples)}function Ye(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ue(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function pt(P,T){let X=P.colorSpace,O=P.format,Y=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==sn&&X!==Dn&&(ct.getTransfer(X)===wt?(O!==mn||Y!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=ge,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ye}function vv(r,e){function t(n,i=Dn){let s,o=ct.getTransfer(i);if(n===Ti)return r.UNSIGNED_BYTE;if(n===yh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===vh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ff)return r.BYTE;if(n===pf)return r.SHORT;if(n===to)return r.UNSIGNED_SHORT;if(n===xh)return r.INT;if(n===Ai)return r.UNSIGNED_INT;if(n===Kn)return r.FLOAT;if(n===Ls)return r.HALF_FLOAT;if(n===gf)return r.ALPHA;if(n===xf)return r.RGB;if(n===mn)return r.RGBA;if(n===yf)return r.LUMINANCE;if(n===vf)return r.LUMINANCE_ALPHA;if(n===or)return r.DEPTH_COMPONENT;if(n===pr)return r.DEPTH_STENCIL;if(n===_h)return r.RED;if(n===Mh)return r.RED_INTEGER;if(n===_f)return r.RG;if(n===Eh)return r.RG_INTEGER;if(n===wh)return r.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ll||n===hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cl||n===ll)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===yl||n===vl||n===_l||n===Ml||n===El||n===wl||n===Sl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ul)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===bl||n===Tl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===oa)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mf||n===Al||n===Rl||n===Cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===oa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Wl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Oe=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_v={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ev=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new $t,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:Mv,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends ji{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new Xl,g=t.getContextAttributes(),p=null,y=null,_=[],v=[],E=new ve,b=null,A=new Bt;A.viewport=new st;let I=new Bt;I.viewport=new st;let S=[A,I],w=new Wl,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=_[K];return te===void 0&&(te=new Jr,_[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=_[K];return te===void 0&&(te=new Jr,_[K]=te),te.getGripSpace()},this.getHand=function(K){let te=_[K];return te===void 0&&(te=new Jr,_[K]=te),te.getHandSpace()};function U(K){let te=v.indexOf(K.inputSource);if(te===-1)return;let me=_[te];me!==void 0&&(me.update(K.inputSource,K.frame,l||o),me.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",W);for(let K=0;K<_.length;K++){let te=v[K];te!==null&&(v[K]=null,_[K].disconnect(te))}L=null,D=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",N),i.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){let te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bn(f.framebufferWidth,f.framebufferHeight,{format:mn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let te=null,me=null,oe=null;g.depth&&(oe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=g.stencil?pr:or,me=g.stencil?fr:Ai);let Ee={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new bn(d.textureWidth,d.textureHeight,{format:mn,type:Ti,depthTexture:new _r(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(K){for(let te=0;te<K.removed.length;te++){let me=K.removed[te],oe=v.indexOf(me);oe>=0&&(v[oe]=null,_[oe].disconnect(me))}for(let te=0;te<K.added.length;te++){let me=K.added[te],oe=v.indexOf(me);if(oe===-1){for(let xe=0;xe<_.length;xe++)if(xe>=v.length){v.push(me),oe=xe;break}else if(v[xe]===null){v[xe]=me,oe=xe;break}if(oe===-1)break}let Ee=_[oe];Ee&&Ee.connect(me)}}let V=new R,Q=new R;function G(K,te,me){V.setFromMatrixPosition(te.matrixWorld),Q.setFromMatrixPosition(me.matrixWorld);let oe=V.distanceTo(Q),Ee=te.projectionMatrix.elements,xe=me.projectionMatrix.elements,ge=Ee[14]/(Ee[10]-1),Pe=Ee[14]/(Ee[10]+1),Re=(Ee[9]+1)/Ee[5],it=(Ee[9]-1)/Ee[5],H=(Ee[8]-1)/Ee[0],Et=(xe[8]+1)/xe[0],qe=ge*H,Ye=ge*Et,Ue=oe/(-H+Et),pt=Ue*-H;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(pt),K.translateZ(Ue),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ee[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ce=ge+Ue,P=Pe+Ue,T=qe-pt,X=Ye+(oe-pt),O=Re*Pe/P*Ce,Y=it*Pe/P*Ce;K.projectionMatrix.makePerspective(T,X,O,Y,Ce,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function se(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let te=K.near,me=K.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(me=x.depthFar)),w.near=I.near=A.near=te,w.far=I.far=A.far=me,(L!==w.near||D!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,D=w.far),A.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,w.layers.mask=A.layers.mask|I.layers.mask;let oe=K.parent,Ee=w.cameras;se(w,oe);for(let xe=0;xe<Ee.length;xe++)se(Ee[xe],oe);Ee.length===2?G(w,A,I):w.projectionMatrix.copy(A.projectionMatrix),re(K,w,oe)};function re(K,te,me){me===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let ie=null;function be(K,te){if(h=te.getViewerPose(l||o),m=te,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let oe=!1;me.length!==w.cameras.length&&(w.cameras.length=0,oe=!0);for(let xe=0;xe<me.length;xe++){let ge=me[xe],Pe=null;if(f!==null)Pe=f.getViewport(ge);else{let it=u.getViewSubImage(d,ge);Pe=it.viewport,xe===0&&(e.setRenderTargetTextures(y,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),e.setRenderTarget(y))}let Re=S[xe];Re===void 0&&(Re=new Bt,Re.layers.enable(xe),Re.viewport=new st,S[xe]=Re),Re.matrix.fromArray(ge.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ge.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),xe===0&&(w.matrix.copy(Re.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),oe===!0&&w.cameras.push(Re)}let Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){let xe=u.getDepthInformation(me[0]);xe&&xe.isValid&&xe.texture&&x.init(e,xe,i.renderState)}}for(let me=0;me<_.length;me++){let oe=v[me],Ee=_[me];oe!==null&&Ee!==void 0&&Ee.update(oe,te,l||o)}ie&&ie(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let Ge=new Rf;Ge.setAnimationLoop(be),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},Es=new yn,wv=new Ie;function Sv(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Af(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Es.copy(v),Es.x*=-1,Es.y*=-1,Es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Es)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bv(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=i[y.id];v===void 0&&(m(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));let E=_.program;n.updateUBOMapping(y,E);let b=e.render.frame;s[y.id]!==b&&(d(y),s[y.id]=b)}function h(y){let _=u();y.__bindingPointIndex=_;let v=r.createBuffer(),E=y.__size,b=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,E,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=i[y.id],v=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let b=0,A=v.length;b<A;b++){let I=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,w=I.length;S<w;S++){let L=I[S];if(f(L,b,S,E)===!0){let D=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],N=0;for(let W=0;W<U.length;W++){let V=U[W],Q=x(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,D+N,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,_,v,E){let b=y.value,A=_+"_"+v;if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:E[A]=b.clone(),!0;{let I=E[A];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return E[A]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function m(y){let _=y.uniforms,v=0,E=16;for(let A=0,I=_.length;A<I;A++){let S=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,L=S.length;w<L;w++){let D=S[w],U=Array.isArray(D.value)?D.value:[D.value];for(let N=0,W=U.length;N<W;N++){let V=U[N],Q=x(V),G=v%E,se=G%Q.boundary,re=G+se;v+=se,re!==0&&E-re<Q.storage&&(v+=E-re),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=Q.storage}}}let b=v%E;return b>0&&(v+=E-b),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var ga=class{constructor(e={}){let{canvas:t=Cm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=Ji,this.toneMappingExposure=1;let v=this,E=!1,b=0,A=0,I=null,S=-1,w=null,L=new st,D=new st,U=null,N=new He(0),W=0,V=t.width,Q=t.height,G=1,se=null,re=null,ie=new st(0,0,V,Q),be=new st(0,0,V,Q),Ge=!1,K=new As,te=!1,me=!1,oe=new Ie,Ee=new Ie,xe=new R,ge=new st,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function it(){return I===null?G:1}let H=n;function Et(C,z){return t.getContext(C,z)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fh}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",_e,!1),H===null){let z="webgl2";if(H=Et(z,C),H===null)throw Et(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let qe,Ye,Ue,pt,Ce,P,T,X,O,Y,q,ue,ae,de,We,ce,Te,Xe,Ze,Ae,ut,tt,St,F;function ye(){qe=new kx(H),qe.init(),tt=new vv(H,qe),Ye=new Ux(H,qe,e,tt),Ue=new gv(H,qe),Ye.reverseDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),pt=new Wx(H),Ce=new iv,P=new yv(H,qe,Ue,Ce,Ye,tt,pt),T=new Hx(v),X=new zx(v),O=new Jm(H),St=new Dx(H,O),Y=new Vx(H,O,pt,St),q=new qx(H,Y,O,pt),Ze=new Xx(H,Ye,P),ce=new Bx(Ce),ue=new nv(v,T,X,qe,Ye,St,ce),ae=new Sv(v,Ce),de=new rv,We=new uv(qe),Xe=new Lx(v,T,X,Ue,q,f,c),Te=new pv(v,q,Ye),F=new bv(H,pt,Ye,Ue),Ae=new Nx(H,qe,pt),ut=new Gx(H,qe,pt),pt.programs=ue.programs,v.capabilities=Ye,v.extensions=qe,v.properties=Ce,v.renderLists=de,v.shadowMap=Te,v.state=Ue,v.info=pt}ye();let J=new ql(v,H);this.xr=J,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=qe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=qe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(V,Q,!1))},this.getSize=function(C){return C.set(V,Q)},this.setSize=function(C,z,Z=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,Q=z,t.width=Math.floor(C*G),t.height=Math.floor(z*G),Z===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(V*G,Q*G).floor()},this.setDrawingBufferSize=function(C,z,Z){V=C,Q=z,G=Z,t.width=Math.floor(C*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,z,Z,$){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,z,Z,$),Ue.viewport(L.copy(ie).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,z,Z,$){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,z,Z,$),Ue.scissor(D.copy(be).multiplyScalar(G).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){Ue.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){se=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(C=!0,z=!0,Z=!0){let $=0;if(C){let k=!1;if(I!==null){let he=I.texture.format;k=he===wh||he===Eh||he===Mh}if(k){let he=I.texture.type,Me=he===Ti||he===Ai||he===to||he===fr||he===yh||he===vh,Le=Xe.getClearColor(),De=Xe.getClearAlpha(),$e=Le.r,Qe=Le.g,Ne=Le.b;Me?(m[0]=$e,m[1]=Qe,m[2]=Ne,m[3]=De,H.clearBufferuiv(H.COLOR,0,m)):(x[0]=$e,x[1]=Qe,x[2]=Ne,x[3]=De,H.clearBufferiv(H.COLOR,0,x))}else $|=H.COLOR_BUFFER_BIT}z&&($|=H.DEPTH_BUFFER_BIT),Z&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),de.dispose(),We.dispose(),Ce.dispose(),T.dispose(),X.dispose(),q.dispose(),St.dispose(),F.dispose(),ue.dispose(),J.dispose(),J.removeEventListener("sessionstart",Nu),J.removeEventListener("sessionend",Uu),gs.stop()};function ee(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=pt.autoReset,z=Te.enabled,Z=Te.autoUpdate,$=Te.needsUpdate,k=Te.type;ye(),pt.autoReset=C,Te.enabled=z,Te.autoUpdate=Z,Te.needsUpdate=$,Te.type=k}function _e(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function je(C){let z=C.target;z.removeEventListener("dispose",je),Ut(z)}function Ut(C){Qt(C),Ce.remove(C)}function Qt(C){let z=Ce.get(C).programs;z!==void 0&&(z.forEach(function(Z){ue.releaseProgram(Z)}),C.isShaderMaterial&&ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,Z,$,k,he){z===null&&(z=Pe);let Me=k.isMesh&&k.matrixWorld.determinant()<0,Le=Sp(C,z,Z,$,k);Ue.setMaterial($,Me);let De=Z.index,$e=1;if($.wireframe===!0){if(De=Y.getWireframeAttribute(Z),De===void 0)return;$e=2}let Qe=Z.drawRange,Ne=Z.attributes.position,mt=Qe.start*$e,bt=(Qe.start+Qe.count)*$e;he!==null&&(mt=Math.max(mt,he.start*$e),bt=Math.min(bt,(he.start+he.count)*$e)),De!==null?(mt=Math.max(mt,0),bt=Math.min(bt,De.count)):Ne!=null&&(mt=Math.max(mt,0),bt=Math.min(bt,Ne.count));let Rt=bt-mt;if(Rt<0||Rt===1/0)return;St.setup(k,$,Le,Z,De);let fn,gt=Ae;if(De!==null&&(fn=O.get(De),gt=ut,gt.setIndex(fn)),k.isMesh)$.wireframe===!0?(Ue.setLineWidth($.wireframeLinewidth*it()),gt.setMode(H.LINES)):gt.setMode(H.TRIANGLES);else if(k.isLine){let Be=$.linewidth;Be===void 0&&(Be=1),Ue.setLineWidth(Be*it()),k.isLineSegments?gt.setMode(H.LINES):k.isLineLoop?gt.setMode(H.LINE_LOOP):gt.setMode(H.LINE_STRIP)}else k.isPoints?gt.setMode(H.POINTS):k.isSprite&&gt.setMode(H.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)gt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))gt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Be=k._multiDrawStarts,mi=k._multiDrawCounts,xt=k._multiDrawCount,Wn=De?O.get(De).bytesPerElement:1,ks=Ce.get($).currentProgram.getUniforms();for(let En=0;En<xt;En++)ks.setValue(H,"_gl_DrawID",En),gt.render(Be[En]/Wn,mi[En])}else if(k.isInstancedMesh)gt.renderInstances(mt,Rt,k.count);else if(Z.isInstancedBufferGeometry){let Be=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,mi=Math.min(Z.instanceCount,Be);gt.renderInstances(mt,Rt,mi)}else gt.render(mt,Rt)};function _t(C,z,Z){C.transparent===!0&&C.side===dt&&C.forceSinglePass===!1?(C.side=gn,C.needsUpdate=!0,Ao(C,z,Z),C.side=Nn,C.needsUpdate=!0,Ao(C,z,Z),C.side=dt):Ao(C,z,Z)}this.compile=function(C,z,Z=null){Z===null&&(Z=C),p=We.get(Z),p.init(z),_.push(p),Z.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==Z&&C.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let $=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let he=k.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let Le=he[Me];_t(Le,Z,k),$.add(Le)}else _t(he,Z,k),$.add(he)}),_.pop(),p=null,$},this.compileAsync=function(C,z,Z=null){let $=this.compile(C,z,Z);return new Promise(k=>{function he(){if($.forEach(function(Me){Ce.get(Me).currentProgram.isReady()&&$.delete(Me)}),$.size===0){k(C);return}setTimeout(he,10)}qe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Gn=null;function pi(C){Gn&&Gn(C)}function Nu(){gs.stop()}function Uu(){gs.start()}let gs=new Rf;gs.setAnimationLoop(pi),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(C){Gn=C,J.setAnimationLoop(C),C===null?gs.stop():gs.start()},J.addEventListener("sessionstart",Nu),J.addEventListener("sessionend",Uu),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,I),p=We.get(C,_.length),p.init(z),_.push(p),Ee.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(Ee),me=this.localClippingEnabled,te=ce.init(this.clippingPlanes,me),g=de.get(C,y.length),g.init(),y.push(g),J.enabled===!0&&J.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&dc(he,z,-1/0,v.sortObjects)}dc(C,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(se,re),Re=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Re&&Xe.addToRenderList(g,C),this.info.render.frame++,te===!0&&ce.beginShadows();let Z=p.state.shadowsArray;Te.render(Z,C,z),te===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,k=g.transmissive;if(p.setupLights(),z.isArrayCamera){let he=z.cameras;if(k.length>0)for(let Me=0,Le=he.length;Me<Le;Me++){let De=he[Me];Hu($,k,C,De)}Re&&Xe.render(C);for(let Me=0,Le=he.length;Me<Le;Me++){let De=he[Me];Bu(g,C,De,De.viewport)}}else k.length>0&&Hu($,k,C,z),Re&&Xe.render(C),Bu(g,C,z);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(v,C,z),St.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],te===!0&&ce.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function dc(C,z,Z,$){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){$&&ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ee);let Me=q.update(C),Le=C.material;Le.visible&&g.push(C,Me,Le,Z,ge.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let Me=q.update(C),Le=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ge.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ge.copy(Me.boundingSphere.center)),ge.applyMatrix4(C.matrixWorld).applyMatrix4(Ee)),Array.isArray(Le)){let De=Me.groups;for(let $e=0,Qe=De.length;$e<Qe;$e++){let Ne=De[$e],mt=Le[Ne.materialIndex];mt&&mt.visible&&g.push(C,Me,mt,Z,ge.z,Ne)}}else Le.visible&&g.push(C,Me,Le,Z,ge.z,null)}}let he=C.children;for(let Me=0,Le=he.length;Me<Le;Me++)dc(he[Me],z,Z,$)}function Bu(C,z,Z,$){let k=C.opaque,he=C.transmissive,Me=C.transparent;p.setupLightsView(Z),te===!0&&ce.setGlobalState(v.clippingPlanes,Z),$&&Ue.viewport(L.copy($)),k.length>0&&To(k,z,Z),he.length>0&&To(he,z,Z),Me.length>0&&To(Me,z,Z),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Hu(C,z,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new bn(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Ls:Ti,minFilter:pn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let he=p.state.transmissionRenderTarget[$.id],Me=$.viewport||L;he.setSize(Me.z,Me.w);let Le=v.getRenderTarget();v.setRenderTarget(he),v.getClearColor(N),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Re&&Xe.render(Z);let De=v.toneMapping;v.toneMapping=Ji;let $e=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),te===!0&&ce.setGlobalState(v.clippingPlanes,$),To(C,Z,$),P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ne=0,mt=z.length;Ne<mt;Ne++){let bt=z[Ne],Rt=bt.object,fn=bt.geometry,gt=bt.material,Be=bt.group;if(gt.side===dt&&Rt.layers.test($.layers)){let mi=gt.side;gt.side=gn,gt.needsUpdate=!0,Fu(Rt,Z,$,fn,gt,Be),gt.side=mi,gt.needsUpdate=!0,Qe=!0}}Qe===!0&&(P.updateMultisampleRenderTarget(he),P.updateRenderTargetMipmap(he))}v.setRenderTarget(Le),v.setClearColor(N,W),$e!==void 0&&($.viewport=$e),v.toneMapping=De}function To(C,z,Z){let $=z.isScene===!0?z.overrideMaterial:null;for(let k=0,he=C.length;k<he;k++){let Me=C[k],Le=Me.object,De=Me.geometry,$e=$===null?Me.material:$,Qe=Me.group;Le.layers.test(Z.layers)&&Fu(Le,z,Z,De,$e,Qe)}}function Fu(C,z,Z,$,k,he){C.onBeforeRender(v,z,Z,$,k,he),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,z,Z,$,C,he),k.transparent===!0&&k.side===dt&&k.forceSinglePass===!1?(k.side=gn,k.needsUpdate=!0,v.renderBufferDirect(Z,z,$,k,C,he),k.side=Nn,k.needsUpdate=!0,v.renderBufferDirect(Z,z,$,k,C,he),k.side=dt):v.renderBufferDirect(Z,z,$,k,C,he),C.onAfterRender(v,z,Z,$,k,he)}function Ao(C,z,Z){z.isScene!==!0&&(z=Pe);let $=Ce.get(C),k=p.state.lights,he=p.state.shadowsArray,Me=k.state.version,Le=ue.getParameters(C,k.state,he,z,Z),De=ue.getProgramCacheKey(Le),$e=$.programs;$.environment=C.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(C.isMeshStandardMaterial?X:T).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",je),$e=new Map,$.programs=$e);let Qe=$e.get(De);if(Qe!==void 0){if($.currentProgram===Qe&&$.lightsStateVersion===Me)return zu(C,Le),Qe}else Le.uniforms=ue.getUniforms(C),C.onBeforeCompile(Le,v),Qe=ue.acquireProgram(Le,De),$e.set(De,Qe),$.uniforms=Le.uniforms;let Ne=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=ce.uniform),zu(C,Le),$.needsLights=Tp(C),$.lightsStateVersion=Me,$.needsLights&&(Ne.ambientLightColor.value=k.state.ambient,Ne.lightProbe.value=k.state.probe,Ne.directionalLights.value=k.state.directional,Ne.directionalLightShadows.value=k.state.directionalShadow,Ne.spotLights.value=k.state.spot,Ne.spotLightShadows.value=k.state.spotShadow,Ne.rectAreaLights.value=k.state.rectArea,Ne.ltc_1.value=k.state.rectAreaLTC1,Ne.ltc_2.value=k.state.rectAreaLTC2,Ne.pointLights.value=k.state.point,Ne.pointLightShadows.value=k.state.pointShadow,Ne.hemisphereLights.value=k.state.hemi,Ne.directionalShadowMap.value=k.state.directionalShadowMap,Ne.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ne.spotShadowMap.value=k.state.spotShadowMap,Ne.spotLightMatrix.value=k.state.spotLightMatrix,Ne.spotLightMap.value=k.state.spotLightMap,Ne.pointShadowMap.value=k.state.pointShadowMap,Ne.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=Qe,$.uniformsList=null,Qe}function Ou(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=cr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function zu(C,z){let Z=Ce.get(C);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Sp(C,z,Z,$,k){z.isScene!==!0&&(z=Pe),P.resetTextureUnits();let he=z.fog,Me=$.isMeshStandardMaterial?z.environment:null,Le=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:sn,De=($.isMeshStandardMaterial?X:T).get($.envMap||Me),$e=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Qe=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!Z.morphAttributes.position,mt=!!Z.morphAttributes.normal,bt=!!Z.morphAttributes.color,Rt=Ji;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Rt=v.toneMapping);let fn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gt=fn!==void 0?fn.length:0,Be=Ce.get($),mi=p.state.lights;if(te===!0&&(me===!0||C!==w)){let Pn=C===w&&$.id===S;ce.setState($,C,Pn)}let xt=!1;$.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==mi.state.version||Be.outputColorSpace!==Le||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==De||$.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ce.numPlanes||Be.numIntersection!==ce.numIntersection)||Be.vertexAlphas!==$e||Be.vertexTangents!==Qe||Be.morphTargets!==Ne||Be.morphNormals!==mt||Be.morphColors!==bt||Be.toneMapping!==Rt||Be.morphTargetsCount!==gt)&&(xt=!0):(xt=!0,Be.__version=$.version);let Wn=Be.currentProgram;xt===!0&&(Wn=Ao($,z,k));let ks=!1,En=!1,Br=!1,Ct=Wn.getUniforms(),ii=Be.uniforms;if(Ue.useProgram(Wn.program)&&(ks=!0,En=!0,Br=!0),$.id!==S&&(S=$.id,En=!0),ks||w!==C){Ue.buffers.depth.getReversed()?(oe.copy(C.projectionMatrix),Pm(oe),Lm(oe),Ct.setValue(H,"projectionMatrix",oe)):Ct.setValue(H,"projectionMatrix",C.projectionMatrix),Ct.setValue(H,"viewMatrix",C.matrixWorldInverse);let ki=Ct.map.cameraPosition;ki!==void 0&&ki.setValue(H,xe.setFromMatrixPosition(C.matrixWorld)),Ye.logarithmicDepthBuffer&&Ct.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ct.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,En=!0,Br=!0)}if(k.isSkinnedMesh){Ct.setOptional(H,k,"bindMatrix"),Ct.setOptional(H,k,"bindMatrixInverse");let Pn=k.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ct.setValue(H,"boneTexture",Pn.boneTexture,P))}k.isBatchedMesh&&(Ct.setOptional(H,k,"batchingTexture"),Ct.setValue(H,"batchingTexture",k._matricesTexture,P),Ct.setOptional(H,k,"batchingIdTexture"),Ct.setValue(H,"batchingIdTexture",k._indirectTexture,P),Ct.setOptional(H,k,"batchingColorTexture"),k._colorsTexture!==null&&Ct.setValue(H,"batchingColorTexture",k._colorsTexture,P));let Hr=Z.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0)&&Ze.update(k,Z,Wn),(En||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,Ct.setValue(H,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ii.envMap.value=De,ii.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&z.environment!==null&&(ii.envMapIntensity.value=z.environmentIntensity),En&&(Ct.setValue(H,"toneMappingExposure",v.toneMappingExposure),Be.needsLights&&bp(ii,Br),he&&$.fog===!0&&ae.refreshFogUniforms(ii,he),ae.refreshMaterialUniforms(ii,$,G,Q,p.state.transmissionRenderTarget[C.id]),cr.upload(H,Ou(Be),ii,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(cr.upload(H,Ou(Be),ii,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ct.setValue(H,"center",k.center),Ct.setValue(H,"modelViewMatrix",k.modelViewMatrix),Ct.setValue(H,"normalMatrix",k.normalMatrix),Ct.setValue(H,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Pn=$.uniformsGroups;for(let ki=0,Vi=Pn.length;ki<Vi;ki++){let ku=Pn[ki];F.update(ku,Wn),F.bind(ku,Wn)}}return Wn}function bp(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Tp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,z,Z){Ce.get(C.texture).__webglTexture=z,Ce.get(C.depthTexture).__webglTexture=Z;let $=Ce.get(C);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,z){let Z=Ce.get(C);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,Z=0){I=C,b=z,A=Z;let $=!0,k=null,he=!1,Me=!1;if(C){let De=Ce.get(C);if(De.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(H.FRAMEBUFFER,null),$=!1;else if(De.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(De.__hasExternalTextures)P.rebindTextures(C,Ce.get(C.texture).__webglTexture,Ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ne=C.depthTexture;if(De.__boundDepthTexture!==Ne){if(Ne!==null&&Ce.has(Ne)&&(C.width!==Ne.image.width||C.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Me=!0);let Qe=Ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[z])?k=Qe[z][Z]:k=Qe[z],he=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?k=Ce.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?k=Qe[Z]:k=Qe,L.copy(C.viewport),D.copy(C.scissor),U=C.scissorTest}else L.copy(ie).multiplyScalar(G).floor(),D.copy(be).multiplyScalar(G).floor(),U=Ge;if(Ue.bindFramebuffer(H.FRAMEBUFFER,k)&&$&&Ue.drawBuffers(C,k),Ue.viewport(L),Ue.scissor(D),Ue.setScissorTest(U),he){let De=Ce.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,Z)}else if(Me){let De=Ce.get(C.texture),$e=z||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.__webglTexture,Z||0,$e)}S=-1},this.readRenderTargetPixels=function(C,z,Z,$,k,he,Me){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){Ue.bindFramebuffer(H.FRAMEBUFFER,Le);try{let De=C.texture,$e=De.format,Qe=De.type;if(!Ye.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-$&&Z>=0&&Z<=C.height-k&&H.readPixels(z,Z,$,k,tt.convert($e),tt.convert(Qe),he)}finally{let De=I!==null?Ce.get(I).__webglFramebuffer:null;Ue.bindFramebuffer(H.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(C,z,Z,$,k,he,Me){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(Le=Le[Me]),Le){let De=C.texture,$e=De.format,Qe=De.type;if(!Ye.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=C.width-$&&Z>=0&&Z<=C.height-k){Ue.bindFramebuffer(H.FRAMEBUFFER,Le);let Ne=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ne),H.bufferData(H.PIXEL_PACK_BUFFER,he.byteLength,H.STREAM_READ),H.readPixels(z,Z,$,k,tt.convert($e),tt.convert(Qe),0);let mt=I!==null?Ce.get(I).__webglFramebuffer:null;Ue.bindFramebuffer(H.FRAMEBUFFER,mt);let bt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Im(H,bt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ne),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,he),H.deleteBuffer(Ne),H.deleteSync(bt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,z=null,Z=0){C.isTexture!==!0&&(qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,C=arguments[1]);let $=Math.pow(2,-Z),k=Math.floor(C.image.width*$),he=Math.floor(C.image.height*$),Me=z!==null?z.x:0,Le=z!==null?z.y:0;P.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Me,Le,k,he),Ue.unbindTexture()},this.copyTextureToTexture=function(C,z,Z=null,$=null,k=0){C.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1],z=arguments[2],k=arguments[3]||0,Z=null);let he,Me,Le,De,$e,Qe,Ne,mt,bt,Rt=C.isCompressedTexture?C.mipmaps[k]:C.image;Z!==null?(he=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,Le=Z.isBox3?Z.max.z-Z.min.z:1,De=Z.min.x,$e=Z.min.y,Qe=Z.isBox3?Z.min.z:0):(he=Rt.width,Me=Rt.height,Le=Rt.depth||1,De=0,$e=0,Qe=0),$!==null?(Ne=$.x,mt=$.y,bt=$.z):(Ne=0,mt=0,bt=0);let fn=tt.convert(z.format),gt=tt.convert(z.type),Be;z.isData3DTexture?(P.setTexture3D(z,0),Be=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),Be=H.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),Be=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let mi=H.getParameter(H.UNPACK_ROW_LENGTH),xt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Wn=H.getParameter(H.UNPACK_SKIP_PIXELS),ks=H.getParameter(H.UNPACK_SKIP_ROWS),En=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Rt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,De),H.pixelStorei(H.UNPACK_SKIP_ROWS,$e),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Qe);let Br=C.isDataArrayTexture||C.isData3DTexture,Ct=z.isDataArrayTexture||z.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ii=Ce.get(C),Hr=Ce.get(z),Pn=Ce.get(ii.__renderTarget),ki=Ce.get(Hr.__renderTarget);Ue.bindFramebuffer(H.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Vi=0;Vi<Le;Vi++)Br&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ce.get(C).__webglTexture,k,Qe+Vi),C.isDepthTexture?(Ct&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,k,bt+Vi),H.blitFramebuffer(De,$e,he,Me,Ne,mt,he,Me,H.DEPTH_BUFFER_BIT,H.NEAREST)):Ct?H.copyTexSubImage3D(Be,k,Ne,mt,bt+Vi,De,$e,he,Me):H.copyTexSubImage2D(Be,k,Ne,mt,bt+Vi,De,$e,he,Me);Ue.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ct?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Be,k,Ne,mt,bt,he,Me,Le,fn,gt,Rt.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Be,k,Ne,mt,bt,he,Me,Le,fn,Rt.data):H.texSubImage3D(Be,k,Ne,mt,bt,he,Me,Le,fn,gt,Rt):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,k,Ne,mt,he,Me,fn,gt,Rt.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,k,Ne,mt,Rt.width,Rt.height,fn,Rt.data):H.texSubImage2D(H.TEXTURE_2D,k,Ne,mt,he,Me,fn,gt,Rt);H.pixelStorei(H.UNPACK_ROW_LENGTH,mi),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Wn),H.pixelStorei(H.UNPACK_SKIP_ROWS,ks),H.pixelStorei(H.UNPACK_SKIP_IMAGES,En),k===0&&z.generateMipmaps&&H.generateMipmap(Be),Ue.unbindTexture()},this.copyTextureToTexture3D=function(C,z,Z=null,$=null,k=0){return C.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,C=arguments[2],z=arguments[3],k=arguments[4]||0),qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,z,Z,$,k)},this.initRenderTarget=function(C){Ce.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Ue.unbindTexture()},this.resetState=function(){b=0,A=0,I=null,Ue.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}},xa=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mr=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},so=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Il,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new R,ro=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Gd=new R,Wd=new st,Xd=new st,Tv=new R,qd=new Ie,Zo=new R,zc=new Tn,Yd=new Ie,kc=new yr,ya=class extends B{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qu,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ot),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(i),e.ray.intersectsSphere(zc)!==!1&&(Yd.copy(i).invert(),kc.copy(e.ray).applyMatrix4(Yd),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Wd.fromBufferAttribute(i.attributes.skinIndex,e),Xd.fromBufferAttribute(i.attributes.skinWeight,e),Gd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Xd.getComponent(s);if(o!==0){let a=Wd.getComponent(s);qd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Tv.copy(Gd).applyMatrix4(qd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},oo=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends $t{constructor(e=null,t=1,n=1,i,s,o,a,c,l=nn,h=nn,u,d){super(null,o,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zd=new Ie,Av=new Ie,va=class r{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Av;Zd.multiplyMatrices(a,t[s]),Zd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ri(t,e,e,mn,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new oo),this.bones.push(o),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Rs=class extends rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new Ie,$d=new Ie,$o=[],Kd=new Ot,Rv=new Ie,Vr=new B,Gr=new Tn,qt=class extends B{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Kd.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Gr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,nr),$d.multiplyMatrices(n,nr),Vr.matrixWorld=$d,Vr.raycast(e,$o);for(let o=0,a=$o.length;o<a;o++){let c=$o[o];c.instanceId=s,c.object=this,t.push(c)}$o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(i*this.count),i,this.count,_h,Kn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ao=class extends An{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_a=new R,Ma=new R,Jd=new Ie,Wr=new yr,Ko=new Tn,Vc=new R,jd=new R,Er=class extends Dt{constructor(e=new At,t=new ao){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)_a.fromBufferAttribute(t,i-1),Ma.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_a.distanceTo(Ma);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(i),Ko.radius+=s,e.ray.intersectsSphere(Ko)===!1)return;Jd.copy(i).invert(),Wr.copy(e.ray).applyMatrix4(Jd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),_=Jo(this,e,Wr,c,p,y);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Jo(this,e,Wr,c,x,g);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Jo(this,e,Wr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Jo(this,e,Wr,c,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Jo(r,e,t,n,i,s){let o=r.geometry.attributes.position;if(_a.fromBufferAttribute(o,i),Ma.fromBufferAttribute(o,s),t.distanceSqToSegment(_a,Ma,Vc,jd)>n)return;Vc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Vc);if(!(c<e.near||c>e.far))return{distance:c,point:jd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Qd=new R,ef=new R,Ea=class extends Er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Qd.fromBufferAttribute(t,i),ef.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qd.distanceTo(ef);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wa=class extends Er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Cs=class extends An{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf=new Ie,Yl=new yr,jo=new Tn,Qo=new R,wr=class extends Dt{constructor(e=new At,t=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(i),jo.radius+=s,e.ray.intersectsSphere(jo)===!1)return;tf.copy(i).invert(),Yl.copy(e.ray).applyMatrix4(tf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Qo.fromBufferAttribute(u,g),nf(Qo,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Qo.fromBufferAttribute(u,m),nf(Qo,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function nf(r,e,t,n,i,s,o){let a=Yl.distanceSqToPoint(r);if(a<t){let c=new R;Yl.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var oi=class extends $t{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),c=t||(o.isVector2?new ve:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,i=[],s=[],o=[],a=new R,c=new Ie;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new R)}s[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Vt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Vt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},co=class extends Bn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ve){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zl=class extends co{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let r=0,e=0,t=0,n=0;function i(s,o,a,c){r=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var ea=new R,Gc=new Th,Wc=new Th,Xc=new Th,$l=class extends Bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(ea.subVectors(i[0],i[1]).add(i[0]),l=ea);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ea.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Gc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Wc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Xc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Wc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Xc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Gc.calc(c),Wc.calc(c),Xc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sf(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,c=r*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*r+t}function Cv(r,e){let t=1-r;return t*t*e}function Iv(r,e){return 2*(1-r)*r*e}function Pv(r,e){return r*r*e}function jr(r,e,t,n){return Cv(r,e)+Iv(r,t)+Pv(r,n)}function Lv(r,e){let t=1-r;return t*t*t*e}function Dv(r,e){let t=1-r;return 3*t*t*r*e}function Nv(r,e){return 3*(1-r)*r*r*e}function Uv(r,e){return r*r*r*e}function Qr(r,e,t,n,i){return Lv(r,e)+Dv(r,t)+Nv(r,n)+Uv(r,i)}var Sa=class extends Bn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,i.x,s.x,o.x,a.x),Qr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends Bn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,i.x,s.x,o.x,a.x),Qr(e,i.y,s.y,o.y,a.y),Qr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Bn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends Bn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Bn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(jr(e,i.x,s.x,o.x),jr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends Bn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(jr(e,i.x,s.x,o.x),jr(e,i.y,s.y,o.y),jr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(sf(a,c.x,l.x,h.x,u.x),sf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},rf=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:$l,CubicBezierCurve:Sa,CubicBezierCurve3:Kl,EllipseCurve:co,LineCurve:ba,LineCurve3:Jl,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:jl,SplineCurve:Aa}),Ql=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new rf[i.type]().fromJSON(i))}return this}},eh=class extends Ql{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ta(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Sa(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,o,a,c),this}absellipse(e,t,n,i,s,o,a,c){let l=new co(e,t,n,i,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},th=class r extends At{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Vt(i,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new R,d=new ve,f=new R,m=new R,x=new R,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=t;y++){let _=n+y*h*i,v=Math.sin(_),E=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*E,o.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);let A=c[3*b+0]*v,I=c[3*b+1],S=c[3*b+0]*E;l.push(A,I,S)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,E=v,b=v+e.length,A=v+e.length+1,I=v+1;s.push(E,b,I),s.push(A,I,b)}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Hn=class r extends th{constructor(e=1,t=1,n=4,i=8){let s=new eh;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Fn=class r extends At{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new R,h=new ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ze=class r extends At{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function y(){let v=new R,E=new R,b=0,A=(t-e)/n;for(let I=0;I<=s;I++){let S=[],w=I/s,L=w*(t-e)+e;for(let D=0;D<=i;D++){let U=D/i,N=U*c+a,W=Math.sin(N),V=Math.cos(N);E.x=L*W,E.y=-w*n+g,E.z=L*V,u.push(E.x,E.y,E.z),v.set(W,A,V).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-w),S.push(m++)}x.push(S)}for(let I=0;I<i;I++)for(let S=0;S<s;S++){let w=x[S][I],L=x[S+1][I],D=x[S+1][I+1],U=x[S][I+1];(e>0||S!==0)&&(h.push(w,L,U),b+=3),(t>0||S!==s-1)&&(h.push(L,D,U),b+=3)}l.addGroup(p,b,0),p+=b}function _(v){let E=m,b=new ve,A=new R,I=0,S=v===!0?e:t,w=v===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let L=m;for(let D=0;D<=i;D++){let N=D/i*c+a,W=Math.cos(N),V=Math.sin(N);A.x=S*V,A.y=g*w,A.z=S*W,u.push(A.x,A.y,A.z),d.push(0,w,0),b.x=W*.5+.5,b.y=V*.5*w+.5,f.push(b.x,b.y),m++}for(let D=0;D<i;D++){let U=E+D,N=L+D;v===!0?h.push(N,N+1,U):h.push(N+1,N,U),I+=3}l.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sr=class r extends ze{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class r extends At{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new R,v=new R,E=new R;for(let b=0;b<t.length;b+=3)f(t[b+0],_),f(t[b+1],v),f(t[b+2],E),c(_,v,E,y)}function c(y,_,v,E){let b=E+1,A=[];for(let I=0;I<=b;I++){A[I]=[];let S=y.clone().lerp(v,I/b),w=_.clone().lerp(v,I/b),L=b-I;for(let D=0;D<=L;D++)D===0&&I===b?A[I][D]=S:A[I][D]=S.clone().lerp(w,D/L)}for(let I=0;I<b;I++)for(let S=0;S<2*(b-I)-1;S++){let w=Math.floor(S/2);S%2===0?(d(A[I][w+1]),d(A[I+1][w]),d(A[I][w])):(d(A[I][w+1]),d(A[I+1][w+1]),d(A[I+1][w]))}}function l(y){let _=new R;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(y),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let y=new R;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let v=g(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(v,1-E)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],E=o[y+4],b=Math.max(_,v,E),A=Math.min(_,v,E);b>.9&&A<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){let y=new R,_=new R,v=new R,E=new R,b=new ve,A=new ve,I=new ve;for(let S=0,w=0;S<s.length;S+=9,w+=6){y.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),b.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),E.copy(y).add(_).add(v).divideScalar(3);let L=g(E);x(b,w+0,y,L),x(A,w+2,_,L),x(I,w+4,v,L)}}function x(y,_,v,E){E<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var Ca=class r extends Ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ia=class r extends Ra{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Is=class r extends At{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new R,m=new ve;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=s+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,_=y,v=y+n+1,E=y+n+2,b=y+1;a.push(_,v,b),a.push(v,E,b)}}this.setIndex(a),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Lt=class r extends At{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,d=new R,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let b=E/t;u.x=-e*Math.cos(i+b*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+b*s)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],v=h[p][y],E=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&f.push(_,v,b),(p!==n-1||c<Math.PI)&&f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class r extends At{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*s,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var le=class extends An{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wf,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends le{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ta(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Bv(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Hv(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function of(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function Df(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var es=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends es{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zu:s=e,a=2*t-n;break;case $u:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zu:o=e,c=2*n-t;break;case $u:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+y*o[l+E]+_*o[c+E]+v*o[u+E];return s}},ih=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},sh=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Bv(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=gr;var ts=class extends On{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=mr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends On{};Pa.prototype.ValueTypeName="color";var Ri=class extends On{};Ri.prototype.ValueTypeName="number";var rh=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Gt.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ci=class extends On{InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends On{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=mr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends On{};Ii.prototype.ValueTypeName="vector";var La=class{constructor(e="",t=-1,n=[],i=nm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Jn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ov(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(On.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=Hv(c);c=of(c,1,h),l=of(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];Df(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){let _=d[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new Ri(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Ii,f+".position",d,"pos",i),n(Ci,f+".quaternion",d,"rot",i),n(Ii,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Fv(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return Pa;case"quaternion":return Ci;case"bool":case"boolean":return ts;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Ov(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Fv(r.type);if(r.times===void 0){let t=[],n=[];Df(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var $i={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},oh=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},zv=new oh,Pi=class{constructor(e){this.manager=e!==void 0?e:zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},lo=class extends Pi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=$i.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:i});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Mi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,A=h.length;b<A;b++){let I=h[b];I.onProgress&&I.onProgress(E)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(g)}else throw new ah(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{$i.add(e,l);let h=Mi[e];delete Mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ch=class extends Pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=$i.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=no("img");function c(){h(),$i.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var br=class extends Pi{constructor(e){super(e)}load(e,t,n,i){let s=new $t,o=new ch(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Tr=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Da=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qc=new Ie,af=new R,cf=new R,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;af.setFromMatrixPosition(e.matrixWorld),t.position.copy(af),cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cf),t.updateMatrixWorld(),qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lh=class extends ho{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ar=class extends Tr{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},lf=new Ie,Xr=new R,Yc=new R,hh=class extends ho{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xr),Yc.copy(n.position),Yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yc),n.updateMatrixWorld(),i.makeTranslation(-Xr.x,-Xr.y,-Xr.z),lf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lf)}},is=class extends Tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},uh=class extends ho{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Na=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=$i.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return $i.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),$i.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});$i.add(e,c),s.manager.itemStart(e)}};var Ah="\\[\\]\\.:\\/",kv=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",Vv="[^"+Ah.replace("\\.","")+"]",Gv=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Wv=/(WCOD+)?/.source.replace("WCOD",Vv),Xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Yv=new RegExp("^"+Gv+Wv+Xv+qv+"$"),Zv=["material","materials","bones","map"],dh=class{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kv,"")}static parseTrackName(e){let t=Yv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Zv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=dh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fh);var ke=150,Ve=213,It=-1.194,fo=420,Cr=1450,rs=2100,os=680;function Je(r,e,t=0,n=new R){return n.set(r-ke,t,e-Ve)}var vn={minX:-139,maxX:-27,minZ:22,maxZ:104,waterY:It,bedY:-1.55},Nt={minX:-645,maxX:-252,minZ:-335,maxZ:355,waterY:It,bedY:-2.4};function $v(r,e){return r>=vn.minX&&r<=vn.maxX&&e>=vn.minZ&&e<=vn.maxZ}function Ds(r,e){return r>=Nt.minX&&r<=Nt.maxX&&e>=Nt.minZ&&e<=Nt.maxZ}function as(r,e){return $v(r,e)||Ds(r,e)}var Nf=[{name:"\u6210\u8FBE\u697C",minX:105-ke,maxX:141.5-ke,minZ:90-Ve,maxZ:116.5-Ve,minY:-.2,maxY:22},{name:"\u6587\u660C\u697C\u897F\u5385",minX:149.8-ke,maxX:170.5-ke,minZ:236-Ve,maxZ:260.5-Ve,minY:-.2,maxY:16},{name:"\u5317\u82D1\u5B66\u751F\u98DF\u5802",minX:37-ke,maxX:89.5-ke,minZ:106-Ve,maxZ:133.5-Ve,minY:3.5,maxY:12},{name:"\u6587\u660C\u82D1\u552E\u9910\u5385",minX:152-ke,maxX:205-ke,minZ:336-Ve,maxZ:372-Ve,minY:-.2,maxY:6.5},{name:"\u4E1C\u533A\u4F53\u80B2\u9986",minX:257.5-ke,maxX:297.5-ke,minZ:136.5-Ve,maxZ:186-Ve,minY:-.2,maxY:16.5},{name:"\u6765\u79C0\u697C\u4E09\u5C42\u6559\u5BA4",minX:80-ke,maxX:141.5-ke,minZ:207.5-Ve,maxZ:221-Ve,minY:7.4,maxY:12.2},{name:"\u5927\u6210\u697C\u56DE\u5ECA",minX:42-ke,maxX:102-ke,minZ:181.5-Ve,maxZ:208.5-Ve,minY:-.2,maxY:19.5},{name:"\u97F3\u7F8E\u4E0E\u82F1\u6587\u5F27\u5385",minX:168-ke,maxX:236-ke,minZ:280-Ve,maxZ:325-Ve,minY:-.2,maxY:18},{name:"\u56FE\u4E66\u9986\u95E8\u5385",minX:108-ke,maxX:141-ke,minZ:166-Ve,maxZ:176-Ve,minY:-.2,maxY:10},{name:"\u6821\u53F2\u9648\u5217\u5BA4",minX:48-ke,maxX:68-ke,minZ:148-Ve,maxZ:164-Ve,minY:-.2,maxY:6},{name:"\u5357\u95E8\u503C\u73ED\u5BA4",minX:109-ke,maxX:135-ke,minZ:365-Ve,maxZ:378-Ve,minY:-.2,maxY:5}];function po(r,e,t){for(let n=0;n<Nf.length;n++){let i=Nf[n];if(r>=i.minX&&r<=i.maxX&&t>=i.minZ&&t<=i.maxZ&&e>=i.minY&&e<=i.maxY)return i.name}return""}var cs=[{id:"gate",name:"\u65B0\u6C11\u897F\u8DEF \xB7 \u5357\u95E8",x:120.88,y:393.1,z:.08,tx:124.27,ty:370.8,indoor:!1},{id:"arch",name:"\u4E07\u91CC\u6F84\u6F88\u574A",x:115.9,y:341.6,z:.12,tx:93.6,ty:337,indoor:!1},{id:"hill",name:"\u7B14\u67B6\u5C71 \xB7 \u8BFB\u4E66\u957F\u5ECA",x:80.1,y:253.1,z:4.5,tx:79,ty:274,indoor:!1},{id:"pond",name:"\u781A\u6C60 \xB7 \u53CC\u6865",x:83.3,y:239.3,z:.05,tx:97.65,ty:246.3,indoor:!1},{id:"laixiu",name:"\u6765\u79C0\u697C \xB7 \u8DE8\u8857\u8FDE\u5ECA",x:147.1,y:239.7,z:.08,tx:132.9,ty:214.1,indoor:!1},{id:"track",name:"\u7530\u5F84\u573A \xB7 \u949F\u697C\u505C\u673A\u576A",x:193.1,y:175.3,z:.12,tx:139.3,ty:154.7,indoor:!1},{id:"intl",name:"\u56FD\u9645\u90E8 \xB7 \u6FC2\u6EAA\u697C",x:133.55,y:304.5,z:.1,tx:162.8,ty:306.6,indoor:!1},{id:"history",name:"\u6821\u53F2\u9648\u5217\u5BA4 \xB7 \u95E8\u5ECA",x:58.5,y:168.7,z:.08,tx:57.1,ty:150.6,indoor:!1},{id:"canteen_ext",name:"\u5317\u82D1 \xB7 \u5B66\u751F\u98DF\u5802",x:106.3,y:119.35,z:.08,tx:89.1,ty:119.7,indoor:!1},{id:"gym_ext",name:"\u4E1C\u533A \xB7 \u4F53\u80B2\u9986\u5E7F\u573A",x:222.2,y:165,z:.12,tx:277.5,ty:159.7,indoor:!1},{id:"north_gate",name:"\u5317\u95E8 \xB7 \u84DD\u9876\u8F66\u68DA",x:143.5,y:67,z:.08,tx:143.5,ty:45,indoor:!1},{id:"dacheng",name:"\u5927\u6210\u697C \xB7 \u7AEF\u5854\u7EA2\u7EBF\u5EAD\u9662",x:71.1,y:198,z:.15,tx:55.9,ty:187.8,indoor:!1},{id:"court",name:"\u7BEE\u7403\u573A",x:220.8,y:266.9,z:.08,tx:233,ty:247,indoor:!1},{id:"confucius",name:"\u5B54\u5B50\u50CF \xB7 \u8BBA\u8BED\u666F\u5899\u5E7F\u573A",x:77.6,y:334.2,z:.14,tx:64.6,ty:332.68,indoor:!1},{id:"chengda_foyer",name:"[\u5BA4\u5185] \u6210\u8FBE\u697C \xB7 \u79D1\u521B\u4E2D\u5FC3\u6311\u7A7A\u5385",x:135.8,y:107.84,z:.72,tx:129.5,ty:107.84,indoor:!0},{id:"chengda_4f",name:"[\u5BA4\u5185] \u6210\u8FBE\u697C4F \xB7 \u53CC\u8349\u576A\u4E0E013\u6559\u5BA4",x:118.2,y:101.6,z:11.22,tx:118.2,ty:95,indoor:!0},{id:"wenchang_atrium",name:"[\u5BA4\u5185] \u6587\u660C\u697C \xB7 44\u7EA7\u5927\u53F0\u9636\u4E0E\u9752\u82B1\u74F6",x:153.75,y:253.1,z:.15,tx:154.1,ty:243.4,indoor:!0},{id:"dining_hall",name:"[\u5BA4\u5185] \u5317\u82D1\u98DF\u5802\u4E8C\u5C42 \xB7 \u5F69\u8272\u9910\u684C\u5385",x:83.4,y:119.7,z:4.55,tx:60,ty:119.7,indoor:!0},{id:"gym_stage",name:"[\u5BA4\u5185] \u4F53\u80B2\u9986\u4E3B\u573A \xB7 \u6BD5\u4E1A\u5178\u793C\u4E0E\u770B\u53F0",x:271.5,y:151,z:5.75,tx:288,ty:161,indoor:!0},{id:"gym_pingpong",name:"[\u5BA4\u5185] \u4F53\u80B2\u99861F \xB7 \u4E52\u4E53\u7403\u6D3B\u52A8\u5BA4",x:270.8,y:158,z:.22,tx:278,ty:164,indoor:!0},{id:"laixiu_3f",name:"[\u5BA4\u5185] \u6765\u79C0\u697C3F \xB7 \u9AD8\u4E2D\u6559\u5BA4\u4E0E\u5357\u5ECA",x:116.5,y:213.6,z:7.98,tx:123.5,ty:213.3,indoor:!0},{id:"library_plaza",name:"[\u5EFA\u7B51] \u56FE\u4E66\u9986\u5357\u95E8\u5385\u4E0E\u5E7F\u573A",x:124.5,y:186.5,z:.14,tx:124.5,ty:171,indoor:!0},{id:"arts_curve",name:"[\u5EFA\u7B51] \u82F1\u6587\u5F27\u5385\u4E0E\u97F3\u7F8E\u827A\u672F\u5C55\u5ECA",x:186.5,y:318,z:.15,tx:179,ty:304,indoor:!0},{id:"wenchangyuan",name:"[\u5BA4\u5185] \u6587\u660C\u82D11F \xB7 \u516B\u7A97\u53E3\u552E\u9910\u5927\u5385",x:176,y:353,z:.15,tx:186,ty:353,indoor:!0},{id:"outer_bus",name:"[\u5916\u73AF] \u65B0\u6C11\u897F\u8DEF \xB7 \u7701\u4E39\u4E2D\u7AD916:40",x:138,y:425,z:-.52,tx:138,ty:413,indoor:!1,outer:!0},{id:"outer_lianlake",name:"[\u5916\u73AF] \u7EC3\u6E56\u6E7F\u5730 \xB7 \u4EB2\u6C34\u7801\u5934",x:-102,y:233,z:-.35,tx:-180,ty:233,indoor:!1,outer:!0},{id:"outer_freight",name:"[\u5916\u73AF] \u5317\u73AF\u8FD0\u6CB3 \xB7 \u8D27\u8FD0\u96C6\u88C5\u7BB1\u64A4\u79BB\u7AD9",x:140,y:-115,z:-.52,tx:140,ty:-177,indoor:!1,outer:!0},{id:"outer_helipad",name:"[\u5916\u73AF] \u4E1C\u73AF\u9AD8\u67B6 \xB7 \u4E39\u9633\u6218\u672F\u505C\u673A\u576A",x:515,y:193,z:5.82,tx:420,ty:193,indoor:!1,outer:!0}];function Ch(r,e,t){if(e>Cr)return"SDZ-LEO \xB7 \u8FD1\u5730\u8F68\u9053\u7A7A\u95F4\u7AD9";if(e>fo)return"\u5E73\u6D41\u5C42 \xB7 \u9AD8\u7A7A\u6F14\u8BAD\u7A7A\u57DF";if(e>38)return"\u4E39\u9633\u8001\u57CE\u4E0E\u7EC3\u6E56\u4E0A\u7A7A \xB7 \u6218\u672F\u7A7A\u57DF";if(Ds(r,t))return"\u7EC3\u6E56 \xB7 \u4E39\u9633\u6C34\u4E0A\u6218\u672F\u822A\u9053";if(r<-215&&r>-265&&Math.abs(t)<360)return"\u7EC3\u6E56\u6EE8\u6E56\u6728\u6808\u9053\u4E0E\u7801\u5934";if(t>192)return Math.abs(r+12)<35&&t<245?"\u65B0\u6C11\u897F\u8DEF \xB7 \u7701\u4E39\u4E2D\u7AD9 16:40":"\u4E39\u9633\u8001\u57CE \xB7 \u65B0\u6C11\u897F\u8DEF\u5546\u4E1A\u8857";if(t<-225)return Math.abs(r)<190&&t<-290?"\u5317\u73AF\u8FD0\u6CB3 \xB7 \u8D27\u8FD0\u96C6\u88C5\u7BB1\u5806\u573A":"\u4E39\u9633\u5317\u73AF\u9AD8\u901F\u8054\u7EDC\u9053";if(r>220)return Math.hypot(r-365,t+20)<42?"\u4E1C\u73AF\u9AD8\u67B6 \xB7 \u6218\u672F\u8865\u7ED9\u505C\u673A\u576A":"\u4E39\u9633\u4E1C\u73AF\u9AD8\u67B6\u65B0\u57CE";let n=r+ke,i=t+Ve;return n>=105&&n<=141&&i>=90&&i<=116.5?e>10.2?i<100.1?"\u6210\u8FBE\u697C4F \xB7 \u9AD8\u4E09(013)\u6559\u5BA4":"\u6210\u8FBE\u697C4F \xB7 \u53CC\u8349\u576A\u8FDE\u5ECA":e>3.6?"\u6210\u8FBE\u697C \xB7 \u5377\u94C1\u56DE\u5ECA\u4E0E\u96C6\u5907\u5BA4":"\u6210\u8FBE\u697C \xB7 \u79D1\u521B\u4E2D\u5FC3\u95E8\u5385":n>=150&&n<=170.5&&i>=236&&i<=260.5?e>6.5?"\u6587\u660C\u697C3F \xB7 302\u8BED\u6587\u7EC4\u5706\u6D1E\u5ECA":"\u6587\u660C\u697C \xB7 \u6311\u7A7A\u897F\u5385\u4E0E44\u7EA7\u53F0\u9636":n>=257&&n<=298&&i>=136&&i<=186?e>4.2?"\u4F53\u80B2\u9986\u4E3B\u573A \xB7 \u6BD5\u4E1A\u5178\u793C\u4E0E\u5206\u8272\u770B\u53F0":"\u4F53\u80B2\u99861F \xB7 \u4E52\u4E53\u7403\u6D3B\u52A8\u5BA4":n>=80&&n<=141.5&&i>=207&&i<=221&&e>7.2?"\u6765\u79C0\u697C3F \xB7 \u6559\u5B66\u6837\u6BB5\u4E0E\u5357\u5ECA":i>366&&n<154?"\u65B0\u6C11\u897F\u8DEF \xB7 \u7701\u4E39\u4E2D\u5357\u95E8":n>253&&i<128?"\u4E1C\u533A\u516C\u5BD3":n>202&&i>232&&i<287||n>251&&i>=196&&i<=232?"\u7BEE\u7403\u573A":n>220&&i>141&&i<182?"\u4F53\u80B2\u9986\u4E3B\u5E2D\u53F0\u7F51\u67B6":n>=159&&i<232?"\u7530\u5F84\u573A":n>150&&i>=342?e<4?"\u6587\u660C\u82D1 \xB7 \u516B\u7A97\u53E3\u552E\u9910\u5927\u5385":"\u6587\u660C\u82D1":n>165&&i>280&&i<332?"\u97F3\u7F8E\u6559\u5B66\u7FFC \xB7 \u82F1\u6587\u5F27\u5385":n>145&&i>279?"\u56FD\u9645\u90E8 \xB7 \u6FC2\u6EAA\u697C":n<122&&i>=320?"\u5B54\u5B50\u5E7F\u573A \xB7 \u8BBA\u8BED\u666F\u5899\u4E0E\u4E07\u91CC\u6F84\u6F88\u574A":n<128&&i>233&&i<320?Math.abs(i-246)<5.7&&Math.abs(n-80.12)<2.5?"\u9501\u7FE0\u6865":Math.abs(i-246)<5.7&&Math.abs(n-97.65)<2.5?"\u73AF\u9752\u6865":Math.abs(n-91)<3.2&&i>299&&i<318?"\u5B66\u601D\u6865":n>29&&n<102&&i>255&&i<299?"\u7B14\u67B6\u5C71 \xB7 \u8BFB\u4E66\u957F\u5ECA":"\u781A\u6C60":i>265&&n<146?"\u5357\u95E8\u6797\u836B\u9053":i<78?n<139?"\u5317\u82D1 \xB7 \u84DD\u9876\u5355\u8F66\u68DA":"\u5317\u95E8":i<139&&n<118?e>3.8?"\u5B66\u751F\u98DF\u5802 \xB7 \u4E8C\u5C42\u5F69\u8272\u9910\u684C\u5385":"\u5B66\u751F\u98DF\u5802":i<175&&n<99?"\u6821\u53F2\u9648\u5217\u5BA4":i<180&&n>=105&&n<=145?"\u56FE\u4E66\u9986 \xB7 \u949F\u697C\u5E7F\u573A":i<208&&n<110?"\u5927\u6210\u697C \xB7 \u7AEF\u5854\u4E0E\u7EA2\u7EBF\u5EAD\u9662":i<253&&n<151?"\u6765\u79C0\u697C":"\u6821\u56ED\u4E3B\u5E72\u9053"}function jn(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new At,l=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Uf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Uf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Uf(r){let e,t,n,i=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new rt(o,t,n),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Ih(r,e){if(e===Ef)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===uo||e===Ba){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===uo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Oa=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Jh(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ss.extractUrlBase(e);o=ss.resolveURL(l,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new lo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===zf){try{o[at.KHR_BINARY_GLTF]=new jh(e)}catch(u){i&&i(u);return}s=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ru(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new Uh;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new Qh(s,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new eu;break;case at.KHR_MESH_QUANTIZATION:o[u]=new tu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Kv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new He(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],sn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ps(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new is(h),l.distance=u;break;case"spot":l=new Ar(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Li(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Uh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ke}extendParams(e,t,n){let i=[];e.color=new He(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,yt))}return Promise.all(i)}},Bh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Oh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,yt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],sn),Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Wh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,yt)),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Zh=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$h=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Kh=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Jh=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new Ie,g=new R,p=new Gt,y=new R(1,1,1),_=new qt(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(g,p,y));for(let v in c)if(v==="_COLOR_0"){let E=c[v];_.instanceColor=new Rs(E.array,E.itemSize,E.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Dt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},zf="glTF",mo=12,Bf={JSON:1313821514,BIN:5130562},jh=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-mo,s=new DataView(e,mo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Bf.JSON){let l=new Uint8Array(e,mo+o,a);this.content=n.decode(l)}else if(c===Bf.BIN){let l=mo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=iu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=iu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ir[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,sn,d)})})}},eu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},tu=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},za=class extends es{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,y=1-g,_=p-d+u;for(let v=0;v!==a;v++){let E=o[x+v+a],b=o[x+v+c]*h,A=o[m+v+a],I=o[m+v]*h;s[v]=y*E+_*b+g*A+p*I}return s}},Jv=new Gt,nu=class extends za{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Jv.fromArray(s).normalize().toArray(s),s}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hf={9728:nn,9729:Pt,9984:gh,9985:Zr,9986:ir,9987:pn},Ff={33071:wi,33648:eo,10497:xn},Ph={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},iu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jv={CUBICSPLINE:void 0,LINEAR:gr,STEP:mr},Lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Qv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),r.DefaultMaterial}function Ns(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Li(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function e_(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function t_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function n_(r){let e,t=r.extensions&&r.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dh(t.attributes):e=r.indices+":"+Dh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Dh(r.targets[n]);return e}function Dh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function su(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function i_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var s_=new Ie,ru=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Kv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new br(this.options.manager):this.textureLoader=new Na(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ns(s,a,i),Li(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(ss.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Ph[i.type],a=Ir[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new rt(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Ph[i.type],l=Ir[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(y);_||(x=new l(a,p*f,i.count*f/h),_=new so(x,f/h),t.cache.add(y,_)),g=new ro(_,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new rt(x,c,m);if(i.sparse!==void 0){let p=Ph.SCALAR,y=Ir[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,E=new y(o[1],_,i.sparse.count*p),b=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new rt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,I=E.length;A<I;A++){let S=E[A];if(g.setX(S,b[A*c]),c>=2&&g.setY(S,b[A*c+1]),c>=3&&g.setZ(S,b[A*c+2]),c>=4&&g.setW(S,b[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Hf[d.magFilter]||Pt,h.minFilter=Hf[d.minFilter]||pn,h.wrapS=Ff[d.wrapS]||xn,h.wrapT=Ff[d.wrapT]||xn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==nn&&h.minFilter!==Pt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new $t(x);g.needsUpdate=!0,d(g)}),t.load(ss.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Li(u,o),u.userData.mimeType=o.mimeType||i_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Cs,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ao,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return le}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],sn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=dt);let h=s.alphaMode||Lh.OPAQUE;if(h===Lh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Lh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ke&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ve(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ke&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ke){let u=s.emissiveFactor;a.emissive=new He().setRGB(u[0],u[1],u[2],sn)}return s.emissiveTexture!==void 0&&o!==Ke&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,yt)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Li(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ns(i,u,s),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Of(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=n_(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Of(new At,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Qv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,y=l[f];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new ya(x,y):new B(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===zn.TRIANGLE_STRIP?p.geometry=Ih(p.geometry,Ba):g.mode===zn.TRIANGLE_FAN&&(p.geometry=Ih(p.geometry,uo));else if(g.mode===zn.LINES)p=new Ea(x,y);else if(g.mode===zn.LINE_STRIP)p=new Er(x,y);else if(g.mode===zn.LINE_LOOP)p=new wa(x,y);else if(g.mode===zn.POINTS)p=new wr(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&t_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Li(p,s),g.extensions&&Ns(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ns(i,u[0],s),u[0];let d=new Oe;s.extensions&&Ns(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Se.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Qi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Li(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ie;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new va(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,_=d.length;y<_;y++){let v=d[y],E=f[y],b=m[y],A=x[y],I=g[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let S=n._createAnimationTracks(v,E,b,A,I);if(S)for(let w=0;w<S.length;w++)p.push(S[w])}return new La(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,s_)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new oo:l.length>1?h=new Oe:l.length===1?h=l[0]:h=new Dt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Li(h,s),s.extensions&&Ns(n,h,s),s.matrix!==void 0){let u=new Ie;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Oe;n.name&&(s.name=i.createUniqueName(n.name)),Li(s,n),n.extensions&&Ns(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof An||d instanceof $t)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,c=[];ls[s.path]===ls.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ls[s.path]){case ls.weights:l=Ri;break;case ls.rotation:l=Ci;break;case ls.position:case ls.scale:l=Ii;break;default:switch(n.itemSize){case 1:l=Ri;break;case 2:case 3:default:l=Ii;break}break}let h=i.interpolation!==void 0?jv[i.interpolation]:gr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+ls[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=su(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ci?nu:za;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function r_(r,e,t){let n=e.attributes,i=new Ot;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),a.normalized){let h=su(Ir[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new R,c=new R;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=su(Ir[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Of(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=iu[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ct.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Li(r,e),r_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?e_(r,e.targets,t):r})}function o_(r){let e=r.material,t=r.geometry;return!e||e.type!=="MeshStandardMaterial"||e.transparent||e.opacity!==1||e.alphaTest||e.vertexColors||Object.values(e).some(n=>n?.isTexture)||Object.keys(t.morphAttributes).length||t.getAttribute("color")?null:[e.roughness,e.metalness,e.side,e.flatShading,e.emissive.getHexString(),e.emissiveIntensity,e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits,Object.keys(t.attributes).sort().join(",")].join("/")}function a_(r,e){let t=new Map,n=[];for(let i of r){let s=o_(i);if(!s){n.push({geometry:i.geometry,material:i.material,matrix:i===e?new Ie:i.matrix});continue}t.has(s)||t.set(s,[]),t.get(s).push(i)}for(let i of t.values()){if(i.length===1){let c=i[0];n.push({geometry:c.geometry,material:c.material,matrix:c===e?new Ie:c.matrix});continue}let s=i.map(c=>{let l=c.geometry,h=l.index?l.toNonIndexed():l.clone();c!==e&&h.applyMatrix4(c.matrix);let u=c.material.color,d=new Float32Array(h.getAttribute("position").count*3);for(let f=0;f<d.length;f+=3)d[f]=u.r,d[f+1]=u.g,d[f+2]=u.b;return h.setAttribute("color",new rt(d,3)),h}),o=jn(s,!1);for(let c of s)c.dispose();if(!o){for(let c of i)n.push({geometry:c.geometry,material:c.material,matrix:c===e?new Ie:c.matrix});continue}let a=i[0].material.clone();a.color.setRGB(1,1,1),a.vertexColors=!0,o.computeBoundingSphere(),o.computeBoundingBox(),n.push({geometry:o,material:a,matrix:new Ie})}return n}function kf(r){let e=r.scene,t=r.parser,n=new Map,i={sourceMeshes:0,instancedMeshes:0,templatePlacements:0};e.updateWorldMatrix(!0,!0),e.traverse(a=>{a.isMesh&&i.sourceMeshes++;let c=t.associations.get(a)?.nodes,l=t.json.nodes[c]?.mesh;if(l===void 0||r.animations.length)return;let h=a.isMesh&&!a.children.length?[a]:a.children;!h.length||!h.every(u=>u.isMesh&&!u.isSkinnedMesh&&!u.isInstancedMesh&&!u.children.length&&!u.morphTargetInfluences&&!Array.isArray(u.material))||(n.has(l)||n.set(l,[]),n.get(l).push({obj:a,parts:Array.from(h)}))});let s=e.matrixWorld.clone().invert(),o=new Ie;for(let[a,c]of n){let l=c[0],h=c.length>1;if(!h&&l.parts.length<2||h&&c.some(({obj:f})=>f.matrixWorld.determinant()<0))continue;let u=a_(l.parts,l.obj);if(!h){if(u.length===l.parts.length)continue;for(let f of l.parts)l.obj.remove(f);for(let f of u){let m=new B(f.geometry,f.material);m.applyMatrix4(f.matrix),l.obj.add(m)}continue}let d=new Map;for(let{obj:f}of c){let m=s.clone().multiply(f.matrixWorld),x=m.elements,g=Math.floor(x[12]/125)+","+Math.floor(x[14]/125);d.has(g)||d.set(g,[]),d.get(g).push(m),f.removeFromParent()}i.templatePlacements+=c.length;for(let f of d.values())for(let m of u){let x=new qt(m.geometry,m.material,f.length);x.name=t.json.meshes[a].name,f.forEach((g,p)=>x.setMatrixAt(p,o.multiplyMatrices(g,m.matrix))),x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.computeBoundingBox(),e.add(x),i.instancedMeshes++}}return i}var Gf=Math.PI*2,c_=["#c6bbaa","#bab7ac","#c7c5bc","#bca79c","#d2c8b8","#d5cbbd"],l_=["#8b7b71","#8a6c60","#757e81","#92877c","#7b7a70"],Vf=["#876b47","#99844e","#716c43","#b29a65","#79794d","#968257"];function Wf(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296)}function h_(){let s=new Uint8Array(1179648),o=Wf(817301);for(let c=0;c<8*4;c++){let u=function(E,b,A,I,S){for(let w=Math.max(0,b);w<Math.min(96,I);w++){let L=((h+96-1-w)*768+l+Math.max(0,E))*4;for(let D=Math.max(0,E);D<Math.min(96,A);D++,L+=4)s[L]=S[0],s[L+1]=S[1],s[L+2]=S[2],s[L+3]=255}},l=c%8*96,h=Math.floor(c/8)*96,d=c%4,f=[222-d*3,219-d*3,208-d*3];u(0,0,96,96,f);for(let E=0;E<310;E++){let b=Math.floor(o()*96),A=Math.floor(o()*96),I=Math.round(o()*11)-6;u(b,A,b+1+Math.floor(o()*3),A+1,f.map(S=>S+I))}if(c%6===2)for(let E=8;E<96;E+=11)u(0,E,96,E+1,[208,207,196]);let m=c>=24,x=c>=16&&c<20,g=m?22:21+c%3*2,p=x?33:m?8:13,y=x?62:m?88:80+c%4,_=m?90:68;u(p-3,g-2,y+4,_+5,[174,177,166]),u(p-2,g-2,y+2,_+2,[215,212,196]),u(p,g,y,_,[82,96,98]);let v=x?2:m?4:c%3===1?3:2;for(let E=0;E<v;E++){let b=p+2+Math.round((y-p-4)*E/v),A=p+Math.round((y-p-4)*(E+1)/v);for(let I=g+2;I<_-1;I++){let S=(I-g)/(_-g),w=(c*11+E*13)%21;u(b,I,A,I+1,[Math.round(142+w-33*S),Math.round(164+w-34*S),Math.round(176+w-29*S)])}if((E+c)%4===0&&!x){let I=Math.max(4,Math.floor((A-b)*.38));u(b,g+2,b+I,_-4,[186,181,160]),I>5&&u(b+2,g+2,b+3,_-5,[162,159,145])}(E+c)%5===3&&u(b,g+3,A,g+9,[167,177,169]),u(b,g+3,b+1,_-2,[191,199,190]),m&&(u(b,40,A,42,[203,207,192]),u(b+3,61,b+4,72,[214,209,193]))}if(x)for(let E=g+10;E<_;E+=8)u(p+1,E,y-1,E+2,[182,185,172]);if(m||(u(p-4,_+1,y+4,_+4,[202,201,185]),u(p-4,_+4,y+4,_+6,[158,158,143])),c%8===3||c%8===6){u(68,73,92,86,[148,149,137]),u(67,71,91,83,[202,202,188]);for(let E=73;E<81;E+=2)u(70,E,80,E+1,[147,155,147]);u(83,74,88,79,[166,173,163]),u(86,85,88,95,[168,166,155])}if(c>=20&&c<24){u(10,62,85,65,[117,130,125]),u(10,71,85,73,[137,145,136]);for(let E=12;E<85;E+=7)u(E,62,E+1,77,[106,121,118]);u(8,77,87,83,[206,201,184])}if(m){let E=[[155,156,129],[159,121,98],[128,149,145],[159,148,119]][c%4];u(6,9,90,21,E),u(5,20,91,23,E.map(b=>b-16)),u(5,23,91,25,[173,166,146])}}let a=new ri(s,768,384);return a.colorSpace=yt,a.magFilter=Pt,a.minFilter=pn,a.generateMipmaps=!0,a.needsUpdate=!0,a}var ou=new Map;function au(r){return ou.has(r)||ou.set(r,new He(r)),ou.get(r)}var Di=class{constructor(e=!1){this.xyz=[],this.colors=[],this.indices=[],this.uv=e?[]:null}polygon(e,t,n=0){let i=this.xyz.length/3,s=au(t),o=[[0,0],[1,0],[1,1],[0,1]];e.forEach(([a,c,l],h)=>{if(this.xyz.push(a-150,l,c-213),this.colors.push(s.r,s.g,s.b),this.uv){let[u,d]=o[h];this.uv.push((n%8+(.012+.976*u))/8,(Math.floor(n/8)+(.012+.976*d))/4)}});for(let a=1;a<e.length-1;a++)this.indices.push(i,i+a+1,i+a)}finish(e,t,n){if(!this.indices.length)return;let i=new At;i.setAttribute("position",new ot(this.xyz,3)),i.setAttribute("color",new ot(this.colors,3)),this.uv&&i.setAttribute("uv",new ot(this.uv,2)),i.setIndex(this.indices),i.computeVertexNormals(),i.computeBoundingSphere();let s=new B(i,t);s.name=e,s.receiveShadow=!0,n.add(s)}};function go(r,e,t){let n=Math.cos(t),i=Math.sin(t);return(s,o,a)=>[r+n*s-i*o,e+i*s+n*o,a]}function hs(r,e,t,n,i,s,o,a,c){let l=(h,u,d)=>e(t+h*s/2,n+u*o/2,i+d*a);r.polygon([l(-1,-1,1),l(1,-1,1),l(1,1,1),l(-1,1,1)],c),r.polygon([l(1,1,0),l(-1,1,0),l(-1,1,1),l(1,1,1)],c),r.polygon([l(-1,-1,0),l(1,-1,0),l(1,-1,1),l(-1,-1,1)],c),r.polygon([l(-1,1,0),l(-1,-1,0),l(-1,-1,1),l(-1,1,1)],c),r.polygon([l(1,-1,0),l(1,1,0),l(1,1,1),l(1,-1,1)],c)}function u_(r,e,t,n){let i=o=>o[Math.floor(n()*o.length)];[{n:11,at:o=>[-12+o*35,-14],yaw:0},{n:11,at:o=>[-56,2+o*43],yaw:-Math.PI/2},{n:10,at:o=>[-1+o*36,410+o*5.4],yaw:Math.PI+.149},{n:10,at:o=>[360-Math.max(0,o-4)*7,12+o*43],yaw:Math.PI/2},{n:7,at:o=>[-107,7+o*66],yaw:-Math.PI/2,far:!0},{n:7,at:o=>[-28+o*68,-77],yaw:0,far:!0},{n:7,at:o=>[433,12+o*66],yaw:Math.PI/2,far:!0}].forEach(({n:o,at:a,yaw:c,far:l},h)=>{let u=new Di(!0),d=new Di,f=[[[-161,-155],[505,-155],[505,15.8],[-161,15.8]],[[-161,15.8],[-22.65,15.8],[-22.65,380.1],[-161,380.1]],[[-161,360.95],[410,446.85],[505,552],[-161,552]],[[322.7,15.8],[505,15.8],[505,552],[285.4,426.2],[322.7,202.5]]];h<4&&d.polygon(f[h].map(([m,x])=>[m,x,-1.02-h*.018]),"#a6a69a");for(let m=0;m<o;m++){let[x,g]=a(m),p=go(x,g,c),y=l?35+n()*12:26+n()*6,_=l?17:13+n()*4,v=l?7+Math.floor(n()*5):3+Math.floor(n()*4),E=3.05+n()*.17,b=-.78,A=b+E*v,I=i(c_),S=i(l_),w="#"+au(I).clone().lerp(au("#f6f5ed"),.38).getHexString();hs(d,p,0,1,-2.1,y+2.25,_+7,1.36,"#aaa99c");let L=[{span:y,d:_,point:(D,U,N)=>p(-D,U,N)},{span:y,d:_,point:(D,U,N)=>p(D,-U,N)},{span:_,d:y,point:(D,U,N)=>p(U,D,N)},{span:_,d:y,point:(D,U,N)=>p(-U,-D,N)}];for(let D=0;D<4;D++){let{span:U,d:N,point:W}=L[D],V=N/2,Q=Math.max(2,Math.round(U/(D<2?3.85:4.6)));for(let G=0;G<v;G++){let se=b+G*E,re=se+E;for(let ie=0;ie<Q;ie++){let be=(-.5+ie/Q)*U,Ge=(-.5+(ie+1)/Q)*U,K=(ie*13+G*7+m*3)%16;if(D>1&&ie===1&&(K=16+G%4),D===0&&ie%3===0&&G>0&&(K=20+(G+ie)%4),D===0&&h===2&&G===0&&(K=24+(ie+m)%8),u.polygon([W(be,V,se),W(Ge,V,se),W(Ge,V,re),W(be,V,re)],w,K),D===0&&!l&&G>0&&ie%3===0){let te=be+.03,me=Ge-.03,oe=se+.37,Ee=se+.72,xe=V+.54;d.polygon([W(te,xe,oe),W(me,xe,oe),W(me,xe,Ee),W(te,xe,Ee)],"#b4b2a5"),d.polygon([W(te,V,Ee),W(te,xe,Ee),W(me,xe,Ee),W(me,V,Ee)],"#cec9b9"),d.polygon([W(te,V,oe),W(te,xe,oe),W(te,xe,Ee),W(te,V,Ee)],I)}}}}if(!l){let D=_/2,U=y+.45;hs(d,p,0,D+1.47,-.77,U,2.56,.155,"#c5c2b6");for(let N=-y/2+2.8;N<y/2-.3;N+=3.2)d.polygon([p(N,D+.22,-.608),p(N+.024,D+.22,-.608),p(N+.024,D+2.7,-.608),p(N,D+2.7,-.608)],"#979b91");if(h===2){let N=["#9e8472","#77958f","#9e9a7c"][m%3],W=D+.14,V=y*.35;d.polygon([p(-V,W,2.02),p(V,W,2.02),p(V,W+.69,1.83),p(-V,W+.69,1.83)],N),d.polygon([p(V,W+.69,1.68),p(-V,W+.69,1.68),p(-V,W+.69,1.83),p(V,W+.69,1.83)],N);let Q=y*.47;hs(d,p,Q,D+.07,-.57,.095,.1,A+.52,"#a4a499");for(let G=2.5;G<A-.8;G+=3.12)hs(d,p,Q,D+.073,G,.13,.14,.053,"#838a82")}}if(hs(d,p,0,0,A-.025,y+.41,_+.42,.25,"#c8c5b7"),v<=6&&m%4!==1){let D=A+.22,U=D+1.45+n()*.85,N=y/2+.14,W=_/2+.17;d.polygon([p(-N,-W,D),p(N,-W,D),p(N-.39,0,U),p(-N+.39,0,U)],S),d.polygon([p(N,W,D),p(-N,W,D),p(-N+.39,0,U),p(N-.39,0,U)],S);for(let V of[-1,1])d.polygon([p(V*N,-W,D),p(V*N,W,D),p(V*(N-.39),0,U)],I)}else hs(d,p,y*.15,_*-.1,A+.21,5.5,4.3,1.8,I),hs(d,p,y*.15,_*-.1,A+2,5.78,4.52,.18,"#b0afa0"),m%3===0&&hs(d,p,-y*.25,_*.16,A+.23,3.1,2.42,1.1,"#999e98")}u.finish("\u8857\u697C\u7A97\u5899 "+h,e,r),d.finish("\u8857\u697C\u6A90\u53E3 "+h,t,r)})}function d_(r,e,t,n,i,s){let o=t[0]-e[0],a=t[1]-e[1],c=Math.hypot(o,a);if(!c)return;let l=-a/c*n/2,h=o/c*n/2;r.polygon([[e[0]+l,e[1]+h,i],[e[0]-l,e[1]-h,i],[t[0]-l,t[1]-h,i],[t[0]+l,t[1]+h,i]],s)}function Xf(r,e,t,n,i){let s=i()*Gf,o=.062+i()*.092,a=o*(.2+i()*.13),c=go(e,t,s),l=Vf[Math.floor(i()*Vf.length)],h=c(-o*.55,0,n),u=c(o*.48,0,n+.004),d=c(.006,0,n+.008+i()*.008),f=c(-o*.08,a,n+.0015),m=c(o*.1,-a*.82,n+.001);r.polygon([h,f,d],l),r.polygon([d,f,u],l),r.polygon([h,d,m],l),r.polygon([d,u,m],l)}function f_(r,e,t,n,i){let s=["#798353","#7e8756","#687949","#95965e","#929865","#85915d"],o=.7+i()*.85;for(let a=0;a<6+Math.floor(i()*4);a++){let c=i()*Gf,l=e+(i()-.5)*.15,h=t+(i()-.5)*.15,u=go(l,h,c),d=(.014+i()*.025)*o,f=(.09+i()*.22)*o,m=f*(.32+i()*.74),x=s[Math.floor(i()*s.length)];r.polygon([u(0,-d,n),u(0,d,n),u(m*.39,d*.6,n+f*.75),u(m*.39,-d*.6,n+f*.75)],x),r.polygon([u(m*.39,-d*.6,n+f*.75),u(m*.39,d*.6,n+f*.75),u(m,0,n+f)],x)}}function p_(r,e,t){let n=[[[123.5,376.5],[127.2,352],9.45],[[127.2,352],[143.6,240],9.45],[[143.6,240],[145.76,221],8.4],[[145.76,209],[143.6,179],8.4],[[143.6,179],[143.6,50],8.54],[[39,168.3],[143.45,174.6],5.3],[[145,262.2],[207.5,268.3],5.5],[[125,361.1],[43,350.4],5.9],[[22,370.4],[96,381.5],18],[[149,389.4],[228,401.2],18]],i=[new Di,new Di,new Di];for(let[s,o,a]of n){let c=Math.hypot(o[0]-s[0],o[1]-s[1]),l=Math.atan2(o[1]-s[1],o[0]-s[0]),h=go(s[0],s[1],l),u=i[s[1]<183?0:s[1]<330?1:2];for(let d=8+t()*3;d<c-4;d+=17+t()*9){let f=t()<.5?-1:1,m=f*(a/2-.52),x=(g,p,y,_,v,E)=>u.polygon([h(g-y/2,p-_/2,v),h(g+y/2,p-_/2,v),h(g+y/2,p+_/2,v),h(g-y/2,p+_/2,v)],E);x(d,m,.86,.39,.082,"#535a56"),x(d,m,.8,.335,.088,"#878981");for(let g=-4;g<=4;g++)x(d+g*.079,m,.032,.244,.095,"#4d5652");x(d,m,.73,.035,.102,"#929188");for(let g=0;g<3+Math.floor(t()*6);g++){let p=h(d+(t()-.5)*3,f*(a/2-.12-t()*.44),.088);Xf(u,...p,t)}}for(let d=7+t()*6;d<c-8;d+=15+t()*15){let f=(t()<.5?-1:1)*(a*.32+t()*a*.08),m=h(d,f,.078);for(let x=1;x<4;x++){let g=h(d+x*.52+t()*.21,f+(t()-.5)*.24,.078);d_(u,m,g,.018+t()*.015,.084,"#6d7474"),m=g}}}i.forEach((s,o)=>s.finish("\u8DEF\u7F18\u94F8\u94C1\u96E8\u7B85\u4E0E\u843D\u53F6 "+o,e,r))}function m_(r,e,t){let n=new Di,i=new Di;for(let[a,c,l,h,u]of[[154.5,136.5,6.6,134,340],[76,161,28,3.1,64],[35,201,5,23,54],[58,230,30,3,72],[150,271,11,8,60],[199,340,42,4.7,75],[103.4,141,3.1,18,45]])for(let d=0;d<u;d++)f_(n,a+(t()-.5)*l,c+(t()-.5)*h,.31,t);let s=[[35,232],[64,231.8],[84,234],[116,233],[125,239],[122,271],[118,295],[106,315],[92,319],[73,315],[45,312],[27,317],[23,337]],o=[];for(let a=0;a<s.length-1;a++){let c=s[Math.max(a-1,0)],l=s[a],h=s[a+1],u=s[Math.min(a+2,s.length-1)];for(let d=0;d<5;d++){let f=d/5;o.push([0,1].map(m=>.5*(2*l[m]+(-c[m]+h[m])*f+(2*c[m]-5*l[m]+4*h[m]-u[m])*f*f+(-c[m]+3*l[m]-3*h[m]+u[m])*f*f*f)))}}o.push(s[s.length-1]);for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a],h=Math.hypot(l[0]-c[0],l[1]-c[1]),u=go(c[0],c[1],Math.atan2(l[1]-c[1],l[0]-c[0]));for(let d=1;d<h-.7;d+=.8+t()*1.4){let f=t()<.5?1:-1,m=u(d,f*(1+t()*.36),.081);for(let x=0;x<2+Math.floor(t()*4);x++)Xf(i,m[0]+(t()-.5)*.72,m[1]+(t()-.5)*.48,m[2],t)}}n.finish("\u6811\u6C60\u811A\u8FB9\u9EA6\u51AC",e,r),i.finish("\u73AF\u781A\u6C60\u6B65\u9053\u843D\u53F6",e,r)}function qf(){let r=new Oe;r.name="\u8857\u666F\u8865\u666F";let e=h_(),t=new le({map:e,vertexColors:!0,roughness:.91}),n=new le({vertexColors:!0,roughness:.93,side:dt}),i=Wf(19960413);return u_(r,t,n,i),p_(r,n,i),m_(r,n,i),r}var Cn=4,xo=.28,ka=.38,Yf=1.68,g_=1.15,yo=1e-7,cu=(r,e)=>r+e*65536,Jt=new R,_1=new R,M1=new R,E1=new R,w1=new R,S1=new R,b1=new R,T1=new R,A1=new R,Zf=new Ot,lu=new Ie,$f=new Float64Array(18),Us=new Float64Array(18),Bs={x:0,z:0},x_=[{matchName:/环青桥/,matchMat:/^#(?:A19F90|C2C0B1|BEBCAC|C4C0B1|D1CAB9)$/i,minX:-53.58,maxX:-51.12,minZ:27.35,maxZ:29.15,minY:-2,maxY:5},{matchName:/内庭与北楼/,minX:105.5-ke,maxX:140.5-ke,minZ:100.05-Ve,maxZ:115.65-Ve,minY:-.2,maxY:11.4},{matchName:/内庭与北楼/,minX:114.6-ke,maxX:131.4-ke,minZ:99.4-Ve,maxZ:100.9-Ve,minY:11,maxY:14.5},{matchName:/过街廊与文体楼/,minX:150.2-ke,maxX:169.9-ke,minZ:236.4-Ve,maxZ:259.65-Ve,minY:-.1,maxY:11.05},{matchName:/学生食堂/,minX:38-ke,maxX:88.2-ke,minZ:107.2-Ve,maxZ:132.2-Ve,minY:4.42,maxY:9.8},{matchName:/环池步道与花架/,minX:88.8-ke,maxX:93.2-ke,minZ:300.6-Ve,maxZ:320.2-Ve,minY:-.8,maxY:1.5},{matchName:/体育馆与看台/,minX:258-ke,maxX:297-ke,minZ:137-Ve,maxZ:185.5-Ve,minY:.28,maxY:15.6},{matchName:/来秀楼/,minX:80.5-ke,maxX:141-ke,minZ:208.2-Ve,maxZ:218.8-Ve,minY:7.75,maxY:11.45},{matchName:/南门/,minX:116.5-ke,maxX:130.5-ke,minZ:368-Ve,maxZ:386-Ve,minY:.24,maxY:3.1},{matchName:/北门|北苑/,minX:138-ke,maxX:150-ke,minZ:42-Ve,maxZ:64-Ve,minY:.24,maxY:3.2},{matchName:/临操场钟楼/,minX:110-ke,maxX:139-ke,minZ:169-Ve,maxZ:172-Ve,minY:0,maxY:8.2}];function Jf(r){r.updateMatrixWorld(!0);let e=0;for(let t=r.children.length-1;t>=0;t--){let n=r.children[t],i=n.userData?.name||n.name||"";if(/国际部.*北翼/.test(i)){r.remove(n);continue}if(/^~?(cam[012]|cedar|willow|gold|hedge)(?:[.\d_]|$)/i.test(i)){let s=n.position.x+ke,o=n.position.z+Ve,a=s>=105.5&&s<=139.8&&o>=99.5&&o<=116,c=s>=150&&s<=170&&o>=237&&o<=260,l=s>=258&&s<=297&&o>=137&&o<=185;if(a||c||l){r.remove(n);continue}}}for(let t of r.children){let n=t.userData?.name||t.name||"",i=x_.filter(s=>s.matchName.test(n));i.length&&t.traverse(s=>{if(!s.isMesh||!s.geometry?.attributes?.position)return;let o=s.material?.name||"",a=i.filter(x=>!x.matchMat||x.matchMat.test(o));if(!a.length)return;let c=s.geometry,l=c.attributes.position,h=c.index,u=h?h.count:l.count,d=new Float32Array(l.count*3);for(let x=0;x<l.count;x++)Jt.fromBufferAttribute(l,x).applyMatrix4(s.matrixWorld),d[x*3]=Jt.x,d[x*3+1]=Jt.y,d[x*3+2]=Jt.z;let f=[],m=0;for(let x=0;x<u;x+=3){let g=h?h.getX(x):x,p=h?h.getX(x+1):x+1,y=h?h.getX(x+2):x+2,_=g*3,v=p*3,E=y*3,b=(d[_]+d[v]+d[E])/3,A=(d[_+1]+d[v+1]+d[E+1])/3,I=(d[_+2]+d[v+2]+d[E+2])/3,S=!1;for(let w=0;w<a.length;w++){let L=a[w];if(b>=L.minX&&b<=L.maxX&&A>=L.minY&&A<=L.maxY&&I>=L.minZ&&I<=L.maxZ){S=!0;break}}S?m++:f.push(g,p,y)}if(m>0){let x=c.clone(),g=c.index?c.index.array.constructor:l.count>65535?Uint32Array:Uint16Array;x.setIndex(new rt(new g(f),1)),s.geometry=x,e+=m}})}return e}function Kf(r,e,t,n,i){let s=0;for(let o=0;o<e;o++){let a=(o+e-1)%e*3,c=o*3,l=i?r[c+1]>=n:r[c+1]<=n,h=i?r[a+1]>=n:r[a+1]<=n;if(l!==h){let u=r[c+1]-r[a+1],d=Math.abs(u)>1e-9?(n-r[a+1])/u:0;t[s++]=r[a]+d*(r[c]-r[a]),t[s++]=n,t[s++]=r[a+2]+d*(r[c+2]-r[a+2])}l&&(t[s++]=r[c],t[s++]=r[c+1],t[s++]=r[c+2])}return s/3}function y_(r,e,t,n,i,s,o){if(e<r.minX-s||e>r.maxX+s||t<r.minZ-s||t>r.maxZ+s||n>=r.hi||i<=r.lo)return!1;let a=Kf(r.v,3,$f,n,!0);if(!a||(a=Kf($f,a,Us,i,!1),!a))return!1;let c=1/0,l=0,h=0,u=!1,d=!1;for(let m=0;m<a;m++){let x=m*3,g=(m+1)%a*3,p=Us[g]-Us[x],y=Us[g+2]-Us[x+2],_=e-Us[x],v=t-Us[x+2],E=p*v-y*_;E>1e-8&&(u=!0),E<-1e-8&&(d=!0);let b=Math.max(0,Math.min(1,(_*p+v*y)/(p*p+y*y||1))),A=_-p*b,I=v-y*b,S=A*A+I*I;S<c&&(c=S,l=A,h=I)}if(c>s*s&&(u===d||Math.abs(r.ny)<1e-7))return!1;let f=Math.sqrt(c);if(f>1e-6)o.x=l/f,o.z=h/f;else{let m=Math.hypot(r.nx,r.nz)||1;o.x=r.nx/m,o.z=r.nz/m}return!0}function hu(r,e,t){if(e<r.minX-1e-5||e>r.maxX+1e-5||t<r.minZ-1e-5||t>r.maxZ+1e-5)return null;let n=r.v,i=e-n[0],s=t-n[2],o=(i*(n[8]-n[2])-s*(n[6]-n[0]))*r.inv,a=((n[3]-n[0])*s-(n[5]-n[2])*i)*r.inv;return o<-1e-5||a<-1e-5||o+a>1.00001?null:n[1]+o*(n[4]-n[1])+a*(n[7]-n[1])}function v_(r,e){let t=`${r} ${e}`;return/玻璃|glass|@/i.test(t)?"glass":/砚池|375845|water/i.test(t)?"water":/草|grass|turf|笔架山|林下/i.test(t)?"grass":/木|wood|timber|oak|cherry|桌|椅/i.test(t)?"wood":/铁|钢|铝|steel|iron|metal|车/i.test(t)?"metal":/田径|跑道|球场/i.test(t)?"track":"stone"}var Va=class{constructor(){this.cells=new Map,this.templates=new Map,this.samples=[],this.bounds=new Ot,this.faceCount=0,this.floorCount=0,this.wallCount=0,this.proxyCount=0,this._rayStamp=0}_cellAt(e,t){return this.cells.get(cu(Math.floor(e/Cn),Math.floor(t/Cn)))}_store(e,t,n=0){let i=Math.floor((e.minX-n)/Cn),s=Math.floor((e.maxX+n)/Cn),o=Math.floor((e.minZ-n)/Cn),a=Math.floor((e.maxZ+n)/Cn);for(let c=i;c<=s;c++)for(let l=o;l<=a;l++){let h=cu(c,l),u=this.cells.get(h);u||(u={floor:[],wall:[],shell:[],proxy:[],ray:[]},this.cells.set(h,u)),u[t].push(e)}}_addProxy(e,t){let n=[];if(e.traverse(w=>{w.isMesh&&n.push(w)}),!n.length)return;let i=n[0].geometry.uuid,s=this.templates.get(i);if(!s){let w=new Ot,L=e.matrixWorld.clone().invert(),D=t==="tree";for(let U of n){if(D&&U!==n[0])continue;let N=U.geometry;if(lu.multiplyMatrices(L,U.matrixWorld),D){let W=N.attributes.position;for(let V=0;V<W.count;V++)Jt.fromBufferAttribute(W,V).applyMatrix4(lu),Jt.y>.4&&Jt.y<1.35&&w.expandByPoint(Jt)}else N.boundingBox||N.computeBoundingBox(),Zf.copy(N.boundingBox).applyMatrix4(lu),w.union(Zf)}w.isEmpty()&&w.set(new R(-.24,0,-.24),new R(.24,1,.24)),s={box:w},this.templates.set(i,s)}let o=s.box,a=e.matrixWorld.elements,c=(o.min.x+o.max.x)*.5,l=(o.min.z+o.max.z)*.5;Jt.set(c,0,l).applyMatrix4(e.matrixWorld);let h=Jt.x,u=Jt.z,d=Math.hypot(a[0],a[2])||1,f=Math.hypot(a[8],a[10])||1,m=a[0]/d,x=a[2]/d,g=a[8]/f,p=a[10]/f,y=t==="hedge"?.67:t==="car"?.92:.9,_=Math.max(.08,(o.max.x-o.min.x)*.5*d*y),v=Math.max(.08,(o.max.z-o.min.z)*.5*f*y),E=Math.abs(m)*_+Math.abs(g)*v,b=Math.abs(x)*_+Math.abs(p)*v,A=a[13],I=A+(t==="tree"?0:o.min.y)*a[5],S=t==="tree"?A+3.5*a[5]:A+o.max.y*a[5];this._store({x:h,z:u,ux:m,uz:x,vx:g,vz:p,rx:_,rz:v,lo:I,hi:S,minX:h-E,maxX:h+E,minZ:u-b,maxZ:u+b,round:t!=="car",kind:t},"proxy",xo),this.proxyCount++}_ingestMesh(e,t,n=!1){let i=e.geometry,s=i?.attributes?.position;if(!s)return;let o=e.material?.name||"";if(/砚池.*@|@375845/i.test(o))return;let a=/林下山径/.test(t),c=/锁翠桥|环青桥|学思桥/.test(t),l=/读书亭|山顶读书长廊/.test(t),h=/总图|田径场|球场|岸线与环山水道|池北扶栏与小径|环池步道|禁停黄格/.test(t),u=/教学区|北苑|东区|南区|校史陈列室|南门|孔子广场/.test(t),d=n||/来秀楼|体育馆与看台|国际部|文昌苑|成达|文昌|食堂|台阶|梯|露台/.test(t),f=/#c4bba6|#c9c0a8|slab|step/i.test(o),m=/#afa798|#c6bcac|#82856a|#868673|#a4a192|#bcb3a0/i.test(o),x=a&&/#(?:6b7b47|6e8148|73864e|6a804b|718149)/i.test(o),g=/临水叠石/.test(t),p=v_(t,o),y=e.userData?.sdz_tier==="micro"||/书脊|花束|铁树|单车|吊扇/.test(t),_=new Float32Array(s.count*3);for(let A=0;A<s.count;A++)Jt.fromBufferAttribute(s,A).applyMatrix4(e.matrixWorld),_[3*A]=Jt.x,_[3*A+1]=Jt.y,_[3*A+2]=Jt.z;let v=i.index,E=v?.array,b=v?.count??s.count;for(let A=0;A<b;A+=3){let I=(E?E[A]:A)*3,S=(E?E[A+1]:A+1)*3,w=(E?E[A+2]:A+2)*3,L=_[I],D=_[I+1],U=_[I+2],N=_[S],W=_[S+1],V=_[S+2],Q=_[w],G=_[w+1],se=_[w+2],re=Math.min(D,W,G),ie=Math.max(D,W,G);if(ie<-2||re>26)continue;let be=N-L,Ge=W-D,K=V-U,te=Q-L,me=G-D,oe=se-U,Ee=Ge*oe-K*me,xe=K*te-be*oe,ge=be*me-Ge*te,Pe=Math.hypot(Ee,xe,ge);if(Pe<1e-6)continue;let Re=xe/Pe,it=Math.min(L,N,Q),H=Math.max(L,N,Q),Et=Math.min(U,V,se),qe=Math.max(U,V,se),Ye=H-it,Ue=qe-Et,pt=!g&&!y&&(n?Re>.56&&Pe>.002&&re>=-.35:(h||a||c&&(f||Ye>2.2||Ue>2.2)||l&&m||d||ie<.42||ie>9.5)&&(Re>.56||h&&ie<.35&&Math.abs(Re)>.97)&&re>=-.25&&Pe>.0012),Ce=!n&&u&&Math.abs(Re)>.97&&Pe>.065,P=!y&&ie>-.1&&(!pt&&Math.abs(Re)<.58||Re<-.58&&ie>.39&&re<18),T={v:[L,D,U,N,W,V,Q,G,se],minX:it,maxX:H,minZ:Et,maxZ:qe,lo:re,hi:ie,nx:Ee,ny:xe,nz:ge,inv:xe?-1/xe:0,naturalSlope:x,role:p,rayStamp:0};this.faceCount++,pt&&(this._store(T,"floor"),this.floorCount++,this.bounds.expandByPoint(Jt.set(L,D,U)),this.bounds.expandByPoint(Jt.set(N,W,V)),this.bounds.expandByPoint(Jt.set(Q,G,se)),!n&&Pe>3&&h&&this.samples.push([(L+N+Q)/3,(U+V+se)/3])),P&&(this._store(T,"wall",xo),this.wallCount++),Ce&&this._store(T,"shell"),(pt||P)&&Pe>.004&&this._store(T,"ray")}}ingestCampus(e){e.updateMatrixWorld(!0);let t=e.children.some(n=>/总图|教学区/.test(n.userData?.name||n.name));for(let n of e.children){let i=n.userData?.name||n.name||"",s=/^~?(cam[012]|cedar|willow|gold)(?:[.\d_]|$)/i.test(i)?"tree":/^~?car[0-9]/i.test(i)?"car":/^~?hedge/i.test(i)?"hedge":null;if(s){this._addProxy(n,s);continue}t&&(/菖蒲芒苇|岸坡低灌|零星荷叶|铭牌|檐顶校庆|四盏红灯笼/.test(i)||!/｜|南门/.test(i))||n.traverse(o=>{o.isMesh&&this._ingestMesh(o,i,!1)})}}ingestInteriors(e){e.updateMatrixWorld(!0),e.traverse(t=>{if(!t.isMesh)return;let n=t.name||t.parent?.name||"interior";if(/课桌|餐桌|单车|自行车|踏板车|回收车|塑料凳|吹塑联椅|乒乓球桌/.test(n)){this._addProxy(t,"car");return}this._ingestMesh(t,n,!0)})}ingestUrbanRing(e){if(!e)return;let t=(n,i,s,o,a,c)=>{for(let h=n;h<i;h+=32){let u=Math.min(i,h+32);for(let d=s;d<o;d+=32){let f=Math.min(o,d+32),m=[[h,a,d,h,a,f,u,a,f],[h,a,d,u,a,f,u,a,d]];for(let x of m){let g=x[3]-x[0],p=x[4]-x[1],y=x[5]-x[2],_=x[6]-x[0],v=x[7]-x[1],E=x[8]-x[2],b=p*E-y*v,A=y*_-g*E,I=g*v-p*_,S={v:x,minX:h,maxX:u,minZ:d,maxZ:f,lo:a,hi:a,nx:b,ny:A,nz:I,inv:A?-1/A:0,naturalSlope:!1,role:c||"stone",rayStamp:0};this._store(S,"floor"),this._store(S,"ray"),this.floorCount++,this.faceCount++}}}};for(let n of e.floorRects||[])t(n.minX,n.maxX,n.minZ,n.maxZ,n.y,n.role);for(let n of e.collidableBoxes||[]){let i={x:n.cx,z:n.cz,ux:1,uz:0,vx:0,vz:1,rx:n.hx,rz:n.hz,lo:n.lo,hi:n.hi,minX:n.cx-n.hx,maxX:n.cx+n.hx,minZ:n.cz-n.hz,maxZ:n.cz+n.hz,round:!1,kind:n.kind||"building"};this._store(i,"proxy",xo),this.proxyCount++;let s=n.cx-n.hx,o=n.cx+n.hx,a=n.cz-n.hz,c=n.cz+n.hz,l=n.lo,h=n.hi,u=[[[s,l,a],[o,l,a],[o,h,a],[s,h,a]],[[o,l,c],[s,l,c],[s,h,c],[o,h,c]],[[s,l,c],[s,l,a],[s,h,a],[s,h,c]],[[o,l,a],[o,l,c],[o,h,c],[o,h,a]]];for(let d of u){let f=[[...d[0],...d[1],...d[2]],[...d[0],...d[2],...d[3]]];for(let m of f){let x=m[3]-m[0],g=m[4]-m[1],p=m[5]-m[2],y=m[6]-m[0],_=m[7]-m[1],v=m[8]-m[2],E=g*v-p*_,b=p*y-x*v,A=x*_-g*y,I={v:m,minX:Math.min(m[0],m[3],m[6]),maxX:Math.max(m[0],m[3],m[6]),minZ:Math.min(m[2],m[5],m[8]),maxZ:Math.max(m[2],m[5],m[8]),lo:l,hi:h,nx:E,ny:b,nz:A,inv:0,naturalSlope:!1,role:n.kind==="container"?"metal":"stone",rayStamp:0};this._store(I,"ray")}}}}floorAt(e,t,n=1/0,i=-1/0){let s=this._cellAt(e,t);if(!s)return null;let o=-1/0,a=s.floor;for(let c=0;c<a.length;c++){let l=a[c];if(l.naturalSlope&&l.hi>n+1e-4){let u=hu(l,e,t);if(u!==null&&u>n+1e-4)return null}if(l.lo>n||l.hi<i||l.hi<=o)continue;let h=hu(l,e,t);h!==null&&h<=n+1e-4&&h>=i-1e-4&&h>o&&(o=h)}return o===-1/0?null:o}blocked(e,t,n,i=Yf,s=xo){let o=this._cellAt(e,n);if(!o)return!1;Bs.x=0,Bs.z=0;let a=t+ka+.02,c=t+i,l=o.proxy;for(let m=0;m<l.length;m++){let x=l[m];if(a>=x.hi||c<=x.lo)continue;let g=e-x.x,p=n-x.z,y=g*x.ux+p*x.uz,_=g*x.vx+p*x.vz,v,E;if(x.round){let A=x.rx+s,I=x.rz+s;if((y/A)**2+(_/I)**2>=1)continue;v=y/(A*A),E=_/(I*I)}else if(v=y-Math.max(-x.rx,Math.min(x.rx,y)),E=_-Math.max(-x.rz,Math.min(x.rz,_)),v*v+E*E>=s*s)continue;let b=Math.hypot(v,E)||1;return Bs.x=(v*x.ux+E*x.vx)/b,Bs.z=(v*x.uz+E*x.vz)/b,!0}let h=o.wall;for(let m=0;m<h.length;m++)if(y_(h[m],e,n,a,c,s,Bs))return!0;if(po(e,t,n))return!1;let u=0,d=t+.88,f=o.shell;for(let m=0;m<f.length;m++){let x=f[m];if(x.lo>d)continue;let g=hu(x,e+19e-5,n+13e-5);g!==null&&g<d&&(u+=x.ny<0?1:-1)}return u>0}heightAt(e,t,n=1/0){if(!Number.isFinite(e)||!Number.isFinite(t))return null;let i=this.floorAt(e,t,n);return i!==null&&!this.blocked(e,i,t)?i:as(e,t)?Ds(e,t)?Nt.bedY:vn.bedY:null}spawn(e,t,n=null){if(this.bounds.isEmpty())return new R(e,n??.1,t);let i=n!==null?n+1.2:1/0,s=this.floorAt(e,t,i,n!==null?n-1.5:-1/0);if(s!==null&&!this.blocked(e,s,t))return new R(e,s,t);for(let o=.5;o<=18;o+=.5){let a=Math.ceil(2*Math.PI*o/.8);for(let c=0;c<a;c++){let l=2*Math.PI*c/a,h=e+o*Math.cos(l),u=t+o*Math.sin(l);if(s=this.floorAt(h,u,i,n!==null?n-1.5:-1/0),s!==null&&!this.blocked(h,s,u))return new R(h,s,u)}}return s=this.heightAt(e,t),new R(e,s??n??.12,t)}moveCharacter(e,t,n,i={}){let s=i.crouch?g_:Yf,o=i.radius??xo,a=!!i.airborne;if(!Number.isFinite(t)||!Number.isFinite(n))return{grounded:!a,inWater:!1};let c=Math.hypot(t,n);if(c>=yo){let m=Math.min(24,Math.ceil(c/.19)),x=t/m,g=n/m,p=(y,_)=>{let v=e.x+y,E=e.z+_;if(a)return this.blocked(v,e.y,E,s,o)?!1:(e.x=v,e.z=E,!0);let b=this.floorAt(v,E,e.y+ka,e.y-.55);if(b!==null)return this.blocked(v,b,E,s,o)?!1:(e.x=v,e.y=b,e.z=E,!0);let A=this.floorAt(v,E,e.y+ka,-2.6),I=as(v,E);return A!==null&&A<e.y-.55||I?this.blocked(v,e.y,E,s,o)?!1:(e.x=v,e.z=E,!0):!this._cellAt(v,E)&&Math.abs(v)<os&&Math.abs(E)<os?(e.x=v,e.z=E,e.y=Math.max(-.78,e.y),!0):!1};for(let y=0;y<m;y++){if(p(x,g))continue;let _=Bs.x,v=Bs.z,E=x*_+g*v;if(!(E<0&&Math.hypot(x-_*E,g-v*E)>1e-5&&p(x-_*E,g-v*E))){if(Math.abs(x)>Math.abs(g)){if(Math.abs(x)>yo&&p(x,0)||Math.abs(g)>yo&&p(0,g))continue}else if(Math.abs(g)>yo&&p(0,g)||Math.abs(x)>yo&&p(x,0))continue;break}}}let l=as(e.x,e.z)&&e.y<It-.15,h=this.floorAt(e.x,e.z,e.y+ka,-2.6),u=Ds(e.x,e.z)?Nt.bedY:vn.bedY,d=h!==null?h:as(e.x,e.z)?u:-.78;return{grounded:e.y<=d+.06,groundY:d,inWater:l}}raycastWorld(e,t,n=250,i=null){let s=e.x,o=e.y,a=e.z,c=t.x,l=t.y,h=t.z,u=++this._rayStamp,d=n,f=null,m=Math.floor(s/Cn),x=Math.floor(a/Cn),g=c>0?1:c<0?-1:0,p=h>0?1:h<0?-1:0,y=Math.abs(c)>1e-8?Math.abs(Cn/c):1e12,_=Math.abs(h)>1e-8?Math.abs(Cn/h):1e12,v=g!==0?((m+(g>0?1:0))*Cn-s)/c:1e12,E=p!==0?((x+(p>0?1:0))*Cn-a)/h:1e12,b=0,A=Math.min(200,Math.ceil(n/Cn)+4);for(let U=0;U<A&&b<d;U++){let N=this.cells.get(cu(m,x));if(N){let W=N.ray;for(let V=0;V<W.length;V++){let Q=W[V];if(Q.rayStamp===u)continue;Q.rayStamp=u;let G=Q.v,se=G[3]-G[0],re=G[4]-G[1],ie=G[5]-G[2],be=G[6]-G[0],Ge=G[7]-G[1],K=G[8]-G[2],te=l*K-h*Ge,me=h*be-c*K,oe=c*Ge-l*be,Ee=se*te+re*me+ie*oe;if(Math.abs(Ee)<1e-8)continue;let xe=1/Ee,ge=s-G[0],Pe=o-G[1],Re=a-G[2],it=(ge*te+Pe*me+Re*oe)*xe;if(it<0||it>1)continue;let H=Pe*ie-Re*re,Et=Re*se-ge*ie,qe=ge*re-Pe*se,Ye=(c*H+l*Et+h*qe)*xe;if(Ye<0||it+Ye>1)continue;let Ue=(be*H+Ge*Et+K*qe)*xe;Ue>.001&&Ue<d&&(d=Ue,f=Q)}}v<E?(b=v,v+=y,m+=g):(b=E,E+=_,x+=p)}if(l<-1e-5&&o>It){let U=(It-o)/l;if(U>.001&&U<d){let N=s+c*U,W=a+h*U;as(N,W)&&(d=U,f={nx:0,ny:1,nz:0,role:"water"})}}if(!f)return null;let I=i||{point:new R,normal:new R,distance:0,role:"stone"};I.point.set(s+c*d,o+l*d,a+h*d);let S=Math.hypot(f.nx,f.ny,f.nz)||1,w=f.nx/S,L=f.ny/S,D=f.nz/S;return w*c+L*l+D*h>0&&(w=-w,L=-L,D=-D),I.normal.set(w,L,D),I.distance=d,I.role=f.role,I}};var ep=0,__=1,M_=2,E_=3,du=4,w_=5,S_=6,b_=7,T_=8,A_=9,R_=10,C_=11,I_=12,P_=13,tp=new Map;function kn(r,e){for(let t of e.split(/\s+/))tp.set(parseInt(t,16),r)}kn(__,"777D80 7E8078");kn(M_,"ADAEAB B4B3A8 C5C4BA CCC8BD C5C1B6 D5CEB9 D9D0BB D2CCBC A49D91 C9C2AF CCC8B8 A6A698");kn(E_,"E9E4D7 E6DFCE ECE0CC EADCC8 EADCC9 EBD8B8 E3DECA E5D6B9 E2DCCA E8E3D8 E9BFA1 E4E2D8 E5E0D7 E5DACA DEDFD9 CE8D73 CA9679 E3BB95");kn(P_,"F7F4EA CBD3D0 B1B8B9 D9DDDB E3DFD2 E0D7B7");kn(du,"D7D1C4 D6D2C8 C3BBA6 CBC1AD C7BDA8 CDC3AE C5BCA8 D0CBB9 D9D4C1 D7D0BC D3CDBA DDD6C2 A39E8E C9C5B4 CCC6B4 A5A8A5 B7BDB9 C6BDAB");kn(w_,"899190 9A9390 B9BBAF C6C7BB BDBFB3 C2C3B7 C3C4B7 C0C2B6 BEC0B5 A8B2B2 C3C4BD");kn(S_,"748750 667441 5D743B 798850 6B7B47 73864E 6E8148 6A804B 718149 91A074 96A477 87986C 8D9B70 9CA87D 99A679");kn(T_,"B86457 AB7061 B16053 BA7F73 B17B70 719882 C57C72 6F778B B67F79 75948B 627F87 8A918C");kn(A_,"EEEADF E8C368 DAAF53 E0B957 E9E2D0 E5E5D5 E6E2CE DDDFD9");kn(I_,"A89677 CCBA91 C4AE88 B4AB8A");kn(R_,"373839 454A4B 656969 4D5050 515451 5D5955 353B3C 484B4E 616362 4D5052 545453 474A4C 55575A 494C4D 5D5B58 5A5754 68625D 474E4E 5A6060 4D5252 525653 494747 656460");kn(C_,"703E3D 4E3637 573832 714C42 895F42 7B573D 654936 7E5E48 8D7157 98776E A27972 8D6760 A27D73 9C766B 694D3E 7C5B44 4F3E33 634D3A 775E48 715640 72543D 885137 A3714A 90603A A16A3C 96603C 765038 B07A49");var L_=Uint8Array.from({length:4097},(r,e)=>{let t=e/4096;return Math.round(255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055))}),uu=r=>L_[Math.min(4096,Math.max(0,Math.round(r*4096)))],jf=(r,e,t)=>uu(r)<<16|uu(e)<<8|uu(t),D_=/实拍题字|校徽|灯笼|小旗|流苏|伸缩门|宣传橱窗|球门和网|升旗设施|环冠高杆|扶手与排窗|场馆屋面钢肋|岸坡低灌|菖蒲|荷叶|行道树木样本/;function N_(r,e){if(r.isInstancedMesh)return"";for(let t=r;t&&t!==e;t=t.parent){if(D_.test(t.name))return"";if(/教学区|北苑|东区|南区|总图|南苑|南门|田径场|球场/.test(t.name))return t.name}return""}function Qf(r,e){let t=tp.get(r);if(t)return t;if(/锁翠桥|环青桥|错缝砌筑|临水叠石|池北扶栏/.test(e))return du;if(/孔子广场|读书亭|单檐馆舍/.test(e)){let n=r>>16,i=r>>8&255,s=r&255;if(n>130&&i>120&&s>95&&n-i<34&&i-s<39)return du}return ep}function us(r,e,t=0){let n=Math.imul(r+1031,1597334677)^Math.imul(e+3253,3812015801)^t;return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function U_(r){let t=new Uint8Array(262144);function n(s,o,a,c){let l=s*a/256,h=o*a/256,u=Math.floor(l),d=Math.floor(h),f=l-u,m=h-d,x=f*f*(3-2*f),g=m*m*(3-2*m),p=us(u%a,d%a,c),y=us((u+1)%a,d%a,c),_=us(u%a,(d+1)%a,c),v=us((u+1)%a,(d+1)%a,c);return(p+(y-p)*x)*(1-g)+(_+(v-_)*x)*g}for(let s=0;s<256;s++)for(let o=0;o<256;o++){let a=(o+s*256)*4;t[a]=255*(.6*us(o,s)+.27*n(o,s,80,91)+.13*n(o,s,36,58)),t[a+1]=255*(.48*n(o,s,4,251)+.29*n(o,s,9,753)+.15*n(o,s,21,3)+.08*n(o,s,47,58));let c=o/64,l=s/64,h=Math.floor(c),u=Math.floor(l),d=10,f=10;for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++){let p=(h+g+4)%4,y=(u+x+4)%4,_=h+g+.13+.74*us(p,y,77)-c,v=u+x+.13+.74*us(p,y,239)-l,E=_*_+v*v;E<d?(f=d,d=E):E<f&&(f=E)}t[a+2]=255*Math.max(0,1-(Math.sqrt(f)-Math.sqrt(d))/.032);let m=(o+Math.floor(s*.5))%256;t[a+3]=255*(.64*n(m,s,104,73)+.36*n(m,s>>2,128,449))}let i=new ri(t,256,256,mn);return i.colorSpace=Dn,i.wrapS=i.wrapT=xn,i.magFilter=Pt,i.minFilter=pn,i.generateMipmaps=!0,i.anisotropy=Math.min(8,r?.capabilities?.getMaxAnisotropy?.()||1),i.needsUpdate=!0,i}function B_(r){let e=r.getAttribute("position"),t=r.getAttribute("normal"),n=e.count,i=r.index,s=i?i.count:n,o=Int32Array.from({length:n},(d,f)=>f);function a(d){for(;d!==o[d];)o[d]=o[o[d]],d=o[d];return d}let c=d=>i?i.getX(d):d;for(let d=0;d+2<s;d+=3){let f=a(c(d)),m=a(c(d+1)),x=a(c(d+2));o[m]=f,o[x]=f}let l=new Map,h=new Uint8Array(n*3),u=new Float32Array(n);for(let d=0;d<n;d++){let f=t.getX(d),m=t.getZ(d),x=Math.hypot(f,m)||1,g=(m*e.getX(d)-f*e.getZ(d))/x,p=e.getY(d);u[d]=g;let y=a(d);if(!l.has(y))l.set(y,[g,g,p,p]);else{let _=l.get(y);_[0]=Math.min(_[0],g),_[1]=Math.max(_[1],g),_[2]=Math.min(_[2],p),_[3]=Math.max(_[3],p)}}for(let d=0;d<n;d++){let f=l.get(a(d)),m=f[1]-f[0],x=f[3]-f[2];h[d*3]=255*(u[d]-f[0])/Math.max(.001,m),h[d*3+1]=255*(e.getY(d)-f[2])/Math.max(.001,x),h[d*3+2]=m>.65&&m<5.8&&x>.75&&x<3.7?1+Math.floor(254*us(Math.round(f[0]*10),Math.round(f[2]*10),84)):0}return new io(h,3,!0)}var H_=`
uniform sampler2D campusAtlas;
uniform float uWetness;
varying vec3 vCampusWorld;
varying vec3 vCampusNormal;
varying float vCampusRole;
#ifdef CAMPUS_GLASS
varying vec3 vCampusPane;
#endif
float joint1(float coord,float halfWidth){
  float width=max(.0001,fwidth(coord));
  float f=abs(fract(coord+.5)-.5);
  return (1.-smoothstep(halfWidth-width*.5,halfWidth+width*.5,f))*(1.-smoothstep(.20,.65,width));
}
float reliefJoint(vec2 uv, vec2 physical, float halfWidth, bool bond){
  vec2 c=uv/physical;
  if(bond)c.x+=.5*mod(floor(c.y),2.);
  return max(joint1(c.x,halfWidth/physical.x),joint1(c.y,halfWidth/physical.y));
}
vec3 surfaceBump(vec3 n,vec3 viewPos,float h) {
  vec3 dx=dFdx(viewPos),dy=dFdy(viewPos),a=cross(dy,n),b=cross(n,dx);
  float det=dot(dx,a);
  vec3 grad=(dFdx(h)*a+dFdy(h)*b)*sign(det)/max(abs(det),1e-8);
  return normalize(n-grad/max(1.,length(grad)*2.5));
}
`,F_=`
float surfaceRelief=0., surfaceRough=-1.;
if(vCampusRole>.5){
  int kind=int(floor(vCampusRole+.5));
  vec3 wn=normalize(vCampusNormal);
  bool horizontal=abs(wn.y)>.68;
  vec2 axis=length(wn.xz)>.01?normalize(vec2(wn.z,-wn.x)):vec2(1.,0.);
  vec2 uv=horizontal?vCampusWorld.xz:vec2(dot(axis,vCampusWorld.xz),vCampusWorld.y);
  vec4 fine=texture2D(campusAtlas,uv*1.31);
  vec4 field=texture2D(campusAtlas,uv*.128+vec2(.17,.08));
  float grit=fine.r-.5, cloud=field.g-.5, joints=0., tint=1.;
  if(kind==1){
    float fissure=field.b*smoothstep(.51,.69,field.g);
    tint=1.+.34*grit+.22*cloud-.20*fissure;
    surfaceRelief=.0038*grit-.0026*fissure;
    surfaceRough=.88+grit*.12;
    if(horizontal && uWetness>.01){
      float puddleMask=smoothstep(.46,.67,texture2D(campusAtlas,uv*.042+vec2(.31,.19)).g);
      float damp=uWetness*(.38+.62*puddleMask);
      tint*=mix(1.,.74,damp);
      surfaceRough=mix(surfaceRough,mix(.34,.11,puddleMask),uWetness);
      surfaceRelief*=mix(1.,.18,puddleMask*uWetness);
    }
  }else if(kind==2){
    joints=reliefJoint(uv,vec2(.60,.30),.0039,true);
    float stone=texture2D(campusAtlas,uv*.55).g-.5;
    tint=1.+.14*grit+.17*stone+.11*cloud-.23*joints;
    surfaceRelief=.0015*grit-.0032*joints;
    surfaceRough=.76+.10*stone;
    if(horizontal && uWetness>.01){
      float puddleMask=smoothstep(.52,.72,texture2D(campusAtlas,uv*.055+vec2(.11,.44)).g);
      tint*=mix(1.,.82,uWetness*(.26+.55*puddleMask));
      surfaceRough=mix(surfaceRough,mix(.42,.15,puddleMask),uWetness);
    }
  }else if(kind==3){
    if(!horizontal)joints=reliefJoint(uv,vec2(.105,.052),.00165,false);
    float rain=texture2D(campusAtlas,vec2(uv.x*.39,uv.y*.054)).g-.5;
    tint=1.+.073*grit+.09*cloud+.075*rain-.18*joints;
    surfaceRelief=.00055*grit-.0015*joints;surfaceRough=.59+joints*.18;
  }else if(kind==4){
    float trace=texture2D(campusAtlas,vec2(uv.x*.49+uv.y*.26,uv.y*.59)).g;
    tint=1.+.16*grit+.15*cloud+.12*(trace-.5);
    surfaceRelief=.0016*grit+.002*(trace-.5);surfaceRough=.68+.13*grit;
  }else if(kind==5){
    joints=reliefJoint(uv,vec2(1.04,4.6),.009,false);
    tint=1.+.18*grit+.24*cloud-.19*joints;
    surfaceRelief=.002*grit+.003*joints;surfaceRough=.79+.11*cloud;
  }else if(kind==6){
    float blades=fine.a-.5;
    tint=1.+.36*blades+.38*cloud+.12*grit;
    diffuseColor.rgb*=vec3(1.+cloud*.075,1.,1.-cloud*.12);
    surfaceRelief=.006*blades;surfaceRough=.91;
  }else if(kind==7){
    vec3 V=normalize(cameraPosition-vCampusWorld);
    float fres=pow(1.-abs(dot(V,wn)),3.);
    float reflected=texture2D(campusAtlas,vec2(uv.x*.028,uv.y*.075)+V.xz*.13).g;
    tint=.94+.11*(reflected-.5)+.055*cloud;
    diffuseColor.rgb+=vec3(.014,.020,.024)*fres;
    surfaceRough=.18+.07*field.g;
    if(!horizontal){
      vec3 ray=reflect(-V,wn);
      float plane=11.5/max(.32,abs(dot(ray,wn)));
      float across=uv.x+dot(ray.xz,axis)*plane;
      float level=vCampusWorld.y+ray.y*plane;
      vec4 silhouettes=texture2D(campusAtlas,vec2(across*.041,level*.057));
      float canopy=3.4+5.3*texture2D(campusAtlas,vec2(across*.019,.36)).g+
                   2.9*(silhouettes.g-.5)+.65*(silhouettes.r-.5);
      float sky=smoothstep(canopy-.38,canopy+.35,level);
      vec3 reflection=mix(vec3(.025,.041,.033)+.033*silhouettes.g,
                          vec3(.20,.29,.36)+.095*reflected,sky);
      diffuseColor.rgb=mix(diffuseColor.rgb,reflection,.21+.19*fres);
    }
    #ifdef CAMPUS_GLASS
    vec2 pane=vCampusPane.xy;float seed=vCampusPane.z;
    if(!horizontal&&seed>.006){
      float inset=clamp(dot(V.xz,axis)/max(.23,abs(dot(V,wn))),-1.5,1.5)*.040;
      float u=pane.x-inset;
      float side=seed>.57?u:1.-u;
      float curtain=1.-smoothstep(.13+seed*.18,.16+seed*.18,side);
      float folds=cos(side*82.+seed*14.)*(1.-smoothstep(.013,.09,fwidth(u)));
      float edge=1.-smoothstep(.003,.017,min(min(pane.x,1.-pane.x),min(pane.y,1.-pane.y)));
      tint*=.90+.13*pane.y+.046*seed-.16*edge;
      diffuseColor.rgb+=vec3(.043,.041,.033)*curtain*(.66+.34*folds)*step(.25,seed);
    }
    #endif
  }else if(kind==8){
    tint=1.+.23*grit+.10*cloud;surfaceRelief=.0023*grit;surfaceRough=.89;
  }else if(kind==9){
    tint=.97+.16*grit+.12*cloud;surfaceRelief=.0007*grit;surfaceRough=.65;
  }else if(kind==10){
    tint=1.+.17*grit+.26*cloud;surfaceRelief=.002*grit;surfaceRough=.76+.12*cloud;
  }else if(kind==11){
    float grain=texture2D(campusAtlas,vec2(uv.x*.20,uv.y*2.3+uv.x*.11)).g-.5;
    tint=1.+.31*grain+.13*cloud;surfaceRelief=.0019*grain;surfaceRough=.67;
  }else if(kind==12){
    tint=1.+.37*grit+.29*cloud;surfaceRelief=.0046*grit;surfaceRough=.91;
  }else{
    tint=1.+.08*grit+.11*cloud;surfaceRelief=.0012*grit;surfaceRough=.74;
  }
  diffuseColor.rgb*=max(.56,tint);
}
`;function O_(r,e,t,n){let i=r.clone(),s=r.onBeforeCompile,o=r.customProgramCacheKey();return t&&(i.defines={...i.defines,CAMPUS_GLASS:1}),i.onBeforeCompile=function(a,c){s.call(this,a,c),a.uniforms.campusAtlas={value:e},a.uniforms.uWetness=n,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        attribute float campusRole;
        varying float vCampusRole;
        varying vec3 vCampusWorld;
        varying vec3 vCampusNormal;
        #ifdef CAMPUS_GLASS
        attribute vec3 campusPane;
        varying vec3 vCampusPane;
        #endif`).replace("#include <project_vertex>",`#include <project_vertex>
        vCampusWorld=(modelMatrix*vec4(transformed,1.)).xyz;
        vCampusNormal=normalize(inverseTransformDirection(transformedNormal,viewMatrix));
        vCampusRole=campusRole;
        #ifdef CAMPUS_GLASS
        vCampusPane=campusPane;
        #endif`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+H_).replace("#include <color_fragment>",`#include <color_fragment>
`+F_).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(surfaceRough>=0.)roughnessFactor=clamp(surfaceRough,.08,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(vCampusRole>.5&&abs(vCampusRole-7.)>.4) normal=surfaceBump(normal,-vViewPosition,surfaceRelief);`)},i.customProgramCacheKey=()=>o+"|sdzgta-surface-5"+(t?"g":"m"),i}function np(r,e,t){let n=new Map,i=[],s;return r.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return;let a=N_(o,r),c=o.material,l=o.geometry;if(!a||!c?.isMeshStandardMaterial||c.transparent||c.emissive?.getHex()||/砚池\s*@|@375845/i.test(c.name)||!l?.attributes?.normal)return;let h=/玻璃|@[0-9a-f]{6}/i.test(c.name)||c.metalness>.35&&c.roughness<.27,u=l.getAttribute("color"),d=l.getAttribute("position").count,f=new Uint8Array(d),m=!1;if(h)f.fill(b_),m=!0;else if(u&&c.vertexColors){let x=-1,g=ep;for(let p=0;p<d;p++){let y=jf(u.getX(p),u.getY(p),u.getZ(p));y!==x&&(g=Qf(y,a),x=y),f[p]=g,g&&(m=!0)}}else{let{r:x,g,b:p}=c.color,y=Qf(jf(x,g,p),a);y&&(f.fill(y),m=!0)}m&&(s||(s=U_(e)),l.getAttribute("campusRole")||(l.setAttribute("campusRole",new io(f,1)),h&&l.setAttribute("campusPane",B_(l))),n.has(c)||n.set(c,O_(c,s,h,t)),i.push([o,c]),o.material=n.get(c))}),{texture:s,dispose(){for(let[o,a]of i)o.material=a;for(let o of n.values())o.dispose();s?.dispose()}}}function z_(r){let e=new Uint8Array(r),t=new DataView(r),n=4,i=new Map;for(;n<e.length;){let s="";for(let d=0;d<8;d++){let f=e[n+d];f&&(s+=String.fromCharCode(f))}n+=8;let o=t.getUint32(n,!0),a=t.getUint32(n+4,!0);n+=8;let c=n;n+=o*6;let l=new Float32Array(a*9),h=new Uint8Array(a*9);for(let d=0;d<a;d++){for(let f=0;f<3;f++){let m=c+t.getUint16(n+f*2,!0)*6;for(let x=0;x<3;x++)l[9*d+3*f+x]=t.getInt16(m+x*2,!0)/2048,h[9*d+3*f+x]=e[n+6+x]}n+=9}let u=new At;u.setAttribute("position",new rt(l,3)),u.setAttribute("color",new rt(h,3,!0)),u.computeVertexNormals(),u.computeBoundingSphere(),i.set("~"+s,u)}return i}async function sp(r="/assets"){let[e,t]=await Promise.all([fetch(`${r}/canopy.bin`).then(i=>{if(!i.ok)throw new Error("canopy.bin fetch failed");return i.arrayBuffer()}),new Promise((i,s)=>{new br().load(`${r}/contact.jpg`,i,void 0,s)})]);return t.anisotropy=4,{trees:z_(e),contact:t}}function k_(r,e){let t=r.onBeforeCompile,n=r.customProgramCacheKey();r.onBeforeCompile=function(i,s){t.call(this,i,s),i.uniforms.groundContactMap={value:e},i.vertexShader=`varying vec3 vAtlasPoint;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAtlasPoint=(modelMatrix*vec4(transformed,1.0)).xyz;`),i.fragmentShader=`uniform sampler2D groundContactMap; varying vec3 vAtlasPoint;
`+i.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
       float contactFactor=texture2D(groundContactMap,vec2(.5+vAtlasPoint.x/360.,.5-(vAtlasPoint.z-5.)/432.)).r;
       float shadowWeight=1.-smoothstep(.24,2.18,abs(vAtlasPoint.y));
       float ambient=1.-shadowWeight*(1.-contactFactor);
       reflectedLight.indirectDiffuse *= .39+.61*ambient;
       reflectedLight.directDiffuse *= .78+.22*ambient;`)},r.customProgramCacheKey=()=>n+"-sdzgta-footprint-2"}function ip(r,e){let t=r.customProgramCacheKey();r.onBeforeCompile=n=>{n.uniforms.uBreeze=e,n.vertexShader=`uniform float uBreeze; varying float vTip;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec2 origin=instanceMatrix[3].xz;float t=uBreeze;
       vTip=smoothstep(2.35,8.5,position.y);
       float wave=sin(dot(origin,vec2(.171,.231))+t*1.27+position.y*.3)*.064+sin(t*1.99+position.x*1.6+origin.y*.42)*.024;
       transformed.xz+=vTip*vec2(wave,.33*wave+.02*sin(t*1.2+position.z));`),n.fragmentShader=`varying float vTip;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(vec3(.79,.81,.79),vec3(1.12,1.18,.88),vTip);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.085,.104,.056)*vTip;
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>t+"-sdzgta-breeze-v3"}function rp(r,e,t,n=64){let i=new Set,s=new Set,o=[],a=new Map,c=new Map,l=new R,h=new R(1e5,1e5,1e5),u=-1;r.traverse(f=>{if(!f.isMesh||!f.material?.isMeshStandardMaterial)return;let m=f.material;if(f.isInstancedMesh&&e.trees.has(f.name)){s.has(m)||(ip(m,t),s.add(m));let x=[];c.set(f,x);for(let g=0;g<f.count;g++){let p=new Ie;f.getMatrixAt(g,p);let y={name:f.name,tree:f,matrix:p,origin:new R().setFromMatrixPosition(p),near:!1,d:0};x.push(y),o.push(y)}}else!f.isInstancedMesh&&!i.has(m)&&m.roughness>.35&&!m.emissive.getHex()&&(k_(m,e.contact),i.add(m))});for(let[f,m]of e.trees){let x=new le({vertexColors:!0,roughness:.69,side:dt});ip(x,t);let g=new qt(m,x,n);g.name="detail"+f,g.count=0,g.visible=!1,g.receiveShadow=!0,g.castShadow=!0,r.add(g),a.set(f,g)}function d(f,m){l.copy(f.position);let x=l.y<38?Math.min(n,m):0;if(u===x&&l.distanceToSquared(h)<16)return;h.copy(l),u=x;let g=[],p=x>24?48*48:34*34;for(let _=0;_<o.length;_++){let v=o[_];v.d=(v.origin.x-l.x)**2+(v.origin.z-l.z)**2,v.near&&(v.d*=.85),v.d<p&&x>0&&g.push(v),v.near=!1}g.sort((_,v)=>_.d-v.d);for(let _ of a.values())_.count=0;let y=Math.min(x,g.length);for(let _=0;_<y;_++){let v=g[_];v.near=!0;let E=a.get(v.name);E&&E.count<n&&E.setMatrixAt(E.count++,v.matrix)}for(let _ of a.values())_.visible=_.count>0,_.visible&&(_.computeBoundingSphere(),_.instanceMatrix.needsUpdate=!0);for(let[_,v]of c){_.count=0;for(let E=0;E<v.length;E++)v[E].near||_.setMatrixAt(_.count++,v[E].matrix);_.instanceMatrix.needsUpdate=!0,_.visible=_.count>0}}return{update:d,dispose(){for(let f of a.values())f.removeFromParent(),f.material.dispose(),f.dispose()}}}function op(r,e,t=!1){let n=null;if(r.traverse(D=>{D.isMesh&&D.material?.name?.includes("375845")&&(n=D)}),!n)return{update:()=>!1,addRipple:()=>{},dispose:()=>{}};let i=new Bt,s=new Ie,o=new R,a=new R,c=t?512:1024,l=t?288:576,h=new bn(c,l,{depthBuffer:!0,minFilter:Pt,magFilter:Pt}),u=n.material.clone();n.material=u,n.castShadow=!1,u.metalness=.02,u.roughness=.26;let d={value:0},f=[new st(0,0,-100,0),new st(0,0,-100,0),new st(0,0,-100,0),new st(0,0,-100,0)],m=0,x=new R,g=new Gt,p=new Zn(new R(0,1,0),-It),y=new st,_=new st,v=new As,E=new Ie,b=new Ot(new R(vn.minX,It-.12,vn.minZ),new R(vn.maxX,It+.12,vn.maxZ)),A=-1e3,I=-1,S=!1;u.customProgramCacheKey=()=>"sdzgta-yan-pond-v2",u.onBeforeCompile=D=>{Object.assign(D.uniforms,{uWaterTime:e,uRefl:{value:h.texture},uReflMat:{value:s},uBlend:d,uRipples:{value:f}}),D.vertexShader=`varying vec3 vWave;
`+D.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vWave=(modelMatrix*vec4(transformed,1.)).xyz;`),D.fragmentShader=`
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
    `+D.fragmentShader.replace("#include <opaque_fragment>",`vec2 p=vWave.xz;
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
       outgoingLight=mix(jade,reflection*vec3(.88,.98,.92),blend)+vec3(.006,.009,.007)*(slope.x+slope.y)*fade+vec3(0.45,0.52,0.50)*min(0.6,wakeFoam);
       #include <opaque_fragment>`)};function w(D,U,N=1){f[m].set(D,U,e.value,N),m=m+1&3}function L(D,U,N,W,V,Q,G){if(!V||N.position.y<It+.18||N.position.y>160||b.distanceToPoint(N.position)>(G?95:55))return d.value=0,S=!1,!1;if(N.updateMatrixWorld(),v.setFromProjectionMatrix(E.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse)),!v.intersectsBox(b))return S=!1,d.value=0,!1;d.value=1;let se=G?42:95;if(S&&!Q&&(W-A<se||x.distanceToSquared(N.position)<5e-4&&g.angleTo(N.quaternion)<.001&&I===N.fov))return!0;S=!0,A=W,I=N.fov,x.copy(N.position),g.copy(N.quaternion),i.position.copy(N.position),i.position.y=2*It-N.position.y,N.getWorldDirection(o),o.y*=-1,a.set(0,1,0).applyQuaternion(N.quaternion),a.y*=-1,i.up.copy(a).negate(),i.lookAt(o.add(i.position)),i.far=N.far,i.near=N.near,i.updateMatrixWorld(),i.projectionMatrix.copy(N.projectionMatrix),s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let re=p.clone().applyMatrix4(i.matrixWorldInverse);y.set(re.normal.x,re.normal.y,re.normal.z,re.constant);let ie=i.projectionMatrix.elements;_.set((Math.sign(y.x)+ie[8])/ie[0],(Math.sign(y.y)+ie[9])/ie[5],-1,(1+ie[10])/ie[14]),y.multiplyScalar(2/y.dot(_)),ie[2]=y.x,ie[6]=y.y,ie[10]=y.z+1-12e-5,ie[14]=y.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert();let be=D.getRenderTarget(),Ge=D.shadowMap.needsUpdate;n.visible=!1,D.shadowMap.needsUpdate=!1;try{D.setRenderTarget(h),D.clear(),D.render(U,i)}finally{D.setRenderTarget(be),D.shadowMap.needsUpdate=Ge,n.visible=!0}return!0}return{update:L,addRipple:w,dispose(){h.dispose(),u.dispose()}}}var Ga=class{constructor(){this.items=[],this.cells=new Map,this._lastCam=new R(1e6,1e6,1e6)}registerPartitionRoot(e){e.updateMatrixWorld(!0);let t=new Ot;e.traverse(n=>{if(!n.isMesh)return;let i=n.userData?.sdz_tier==="micro"||/书脊|单车|自行车|踏板车|花束|课桌|餐桌|回收车|铁树|塑料凳|吹塑联椅|盆栽|球拍|吸声板|吊灯/.test(n.name),s=n.userData?.sdz_zone||"campus_detail";n.castShadow=!i&&!n.material?.transparent,n.receiveShadow=!0,t.setFromObject(n);let o=t.getCenter(new R),a=t.getSize(new R).length()*.5,h={obj:n,center:o,radius:a,maxRange:i?46:s==="campus_detail"||s==="pond_hill"||s==="plaza"||s==="arts"||s==="dacheng"||s==="library"?185:88};this.items.push(h);let u=`${Math.floor(o.x/64)},${Math.floor(o.z/64)}`;this.cells.has(u)||this.cells.set(u,[]),this.cells.get(u).push(h)})}registerInteriorRoot(e){this.registerPartitionRoot(e)}update(e,t=60){if(this.items.length===0||e.distanceToSquared(this._lastCam)<6.25)return;this._lastCam.copy(e);let n=Math.max(.68,Math.min(1.3,t/60));for(let i=0;i<this.items.length;i++){let s=this.items[i],o=s.maxRange*n+s.radius*.35;s.obj.visible=e.distanceToSquared(s.center)<=o*o}}};function ap(r,e=!0){let t=new ve,n=new bn(1,1,{minFilter:Pt,magFilter:Pt,type:Ls,samples:0,depthTexture:new _r(1,1,Ai)}),i=new Mr,s=new Qi(-1,1,1,-1,0,2),o={hdr:{value:n.texture},zMap:{value:n.depthTexture},size:{value:t},focal:{value:new ve(1,1)},logFar:{value:1},uAOStrength:{value:e?1:0},uBloomStrength:{value:.28},uCASStrength:{value:.42},uDreamcore:{value:.72},uWetness:{value:.55},uSunScreenPos:{value:new R(.5,.75,0)},uSonarRadius:{value:-1},uDamageFlash:{value:0},uTime:{value:0}},a=new Un({uniforms:o,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 coord;
      void main() { coord = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,fragmentShader:`
      uniform sampler2D hdr, zMap;
      uniform vec2 size, focal;
      uniform float logFar, uAOStrength, uBloomStrength, uCASStrength, uDreamcore, uWetness, uSonarRadius, uDamageFlash, uTime;
      uniform vec3 uSunScreenPos;
      varying vec2 coord;

      vec3 readPoint(vec2 p) {
        float z = exp2(texture2D(zMap, clamp(p, vec2(0.001), vec2(0.999))).r * logFar) - 1.0;
        return vec3((2.0 * p - 1.0) * z / focal, -z);
      }

      void main() {
        vec2 px = 1.0 / max(size, vec2(1.0));
        vec3 c = texture2D(hdr, coord).rgb;

        // 1. AMD FidelityFX CAS (Contrast-Adaptive Sharpening \u2014 crisp UE5 TSR-like clarity!)
        if (uCASStrength > 0.01) {
          vec3 nN = texture2D(hdr, coord + vec2(0.0, px.y)).rgb;
          vec3 nS = texture2D(hdr, coord - vec2(0.0, px.y)).rgb;
          vec3 nE = texture2D(hdr, coord + vec2(px.x, 0.0)).rgb;
          vec3 nW = texture2D(hdr, coord - vec2(px.x, 0.0)).rgb;
          vec3 mn = min(c, min(min(nN, nS), min(nE, nW)));
          vec3 mx = max(c, max(max(nN, nS), max(nE, nW)));
          vec3 amp = clamp(min(mn, 2.0 - mx) / max(mx, vec3(0.001)), 0.0, 1.0);
          float w = -0.155 * uCASStrength * dot(sqrt(amp), vec3(0.3333));
          c = max(vec3(0.0), (c + (nN + nS + nE + nW) * w) / max(0.25, 1.0 + 4.0 * w));
        }

        vec3 P = readPoint(coord);
        float depth = -P.z;

        // 2. 6-Tap Golden-Angle GTAO + SSGI Color-Bounce + Wet/Glossy Floor SSR Approximation
        if (uAOStrength > 0.01 && depth > 0.22 && depth < 78.0) {
          vec3 a = readPoint(coord + vec2(px.x, 0.0)) - P;
          vec3 b = P - readPoint(coord - vec2(px.x, 0.0));
          vec3 d = readPoint(coord + vec2(0.0, px.y)) - P;
          vec3 e = P - readPoint(coord - vec2(0.0, px.y));
          vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(d.z) < abs(e.z) ? d : e));
          if (dot(n, P) > 0.0) n = -n;

          float radius = clamp(0.26 + depth * 0.024, 0.30, 1.55);
          float range = clamp(size.y * focal.y * 0.5 * radius / max(0.1, depth), 4.0, 48.0);
          float occlusion = 0.0;
          vec3 bounceGI = vec3(0.0);
          float seed = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          vec2 v = vec2(cos(6.283185 * seed), sin(6.283185 * seed));
          for (int j = 0; j < 6; j++) {
            float k = (float(j) + 0.55) / 6.0;
            vec2 ofst = round(v * (1.2 + range * k * k));
            vec2 suv = clamp(coord + ofst * px, vec2(0.002), vec2(0.998));
            vec3 delta = readPoint(suv) - P;
            float r2 = dot(delta, delta) + 0.00001;
            float facing = max(0.0, dot(delta, n) * inversesqrt(r2) - 0.075);
            float att = 1.0 - smoothstep(0.03, 1.0, r2 / (radius * radius));
            occlusion += facing * att;
            if (j < 3) bounceGI += texture2D(hdr, suv).rgb * facing * att;
            v = mat2(-0.73737, 0.67549, -0.67549, -0.73737) * v;
          }
          float fadeDist = 1.0 - smoothstep(40.0, 78.0, depth);
          c *= 1.0 - clamp(occlusion * 0.255, 0.0, 0.46) * uAOStrength * fadeDist;
          c += bounceGI * (0.054 * uAOStrength * fadeDist);

          // Glossy wet asphalt / polished foyer & gym floor SSR approximation (strictly excludes green grass & dry earth!)
          float greenEx = c.g - max(c.r, c.b);
          float isNotGrass = smoothstep(0.06, -0.01, greenEx);
          if (uWetness > 0.12 && isNotGrass > 0.1 && n.y > 0.88 && coord.y < 0.54 && depth < 46.0) {
            vec2 reflUV = vec2(coord.x, clamp(coord.y + (0.50 - coord.y) * 0.68, 0.02, 0.98));
            vec3 reflC = texture2D(hdr, reflUV).rgb;
            float fresnel = pow(1.0 - clamp(abs(dot(normalize(-P), n)), 0.0, 1.0), 3.2);
            float ssrW = clamp(uWetness * 0.15 * isNotGrass * (0.22 + 0.78 * fresnel) * (1.0 - smoothstep(14.0, 46.0, depth)), 0.0, 0.16);
            c = mix(c, max(c, reflC * 0.86), ssrW);
          }
        }

        // 3. Volumetric Sun Crepuscular God-Ray Scatter (UE5 Atmospheric Shafts with radial early-out)
        float sunDist = length(coord - uSunScreenPos.xy);
        if (uSunScreenPos.z > 0.02 && sunDist < 0.78) {
          vec2 deltaSun = (uSunScreenPos.xy - coord) * 0.16;
          vec2 sampleUV = coord;
          float rayAccum = 0.0;
          float weight = 0.28;
          for (int g = 0; g < 5; g++) {
            sampleUV += deltaSun;
            vec2 cuv = clamp(sampleUV, vec2(0.002), vec2(0.998));
            float sz = exp2(texture2D(zMap, cuv).r * logFar) - 1.0;
            float isSky = smoothstep(260.0, 1200.0, sz);
            rayAccum += isSky * weight;
            weight *= 0.80;
          }
          float radial = exp(-sunDist * 2.4) * smoothstep(0.78, 0.55, sunDist);
          vec3 rayCol = mix(vec3(1.0, 0.82, 0.58), vec3(1.0, 0.76, 0.48), uDreamcore);
          c += rayCol * (rayAccum * radial * uSunScreenPos.z * 0.34);
        }

        // 4. Selective Physical HDR Bloom (4-tap diagonal bilinear cross >1.10)
        if (uBloomStrength > 0.01) {
          vec2 o1 = px * 2.8;
          vec2 o2 = px * 5.2;
          vec3 b0 = texture2D(hdr, coord + vec2(o1.x, o2.y)).rgb;
          vec3 b1 = texture2D(hdr, coord + vec2(-o2.x, o1.y)).rgb;
          vec3 b2 = texture2D(hdr, coord + vec2(-o1.x, -o2.y)).rgb;
          vec3 b3 = texture2D(hdr, coord + vec2(o2.x, -o1.y)).rgb;
          vec3 bloom = max(b0 - 1.10, 0.0) + max(b1 - 1.10, 0.0) + max(b2 - 1.10, 0.0) + max(b3 - 1.10, 0.0);
          c += bloom * (uBloomStrength * 0.31);
        }

        // 5. Delta Force Sonar Tactical Scan Wave (X Skill visual pulse sweeping across 3D depth)
        if (uSonarRadius > 0.0 && depth < 160.0) {
          float ring = exp(-abs(depth - uSonarRadius) * 0.45);
          float grid = smoothstep(0.92, 0.99, abs(sin(P.x * 2.5) * sin(P.z * 2.5)));
          c += vec3(0.12, 0.85, 1.0) * ring * (0.48 + grid * 0.35);
        }

        // 6. Photorealistic Dreamcore 16:40 Liminal Split-Tone + Subtle Lens Vignette
        float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
        if (uDreamcore > 0.01) {
          // Warm golden-apricot late-afternoon highlights + cool cyan-slate liminal shadows
          vec3 shadowTint = vec3(0.95, 0.99, 1.05);
          vec3 highTint = vec3(1.045, 0.995, 0.935);
          vec3 graded = c * mix(shadowTint, highTint, smoothstep(0.18, 0.88, luma));
          c = mix(c, graded, uDreamcore * 0.72);
        }
        vec2 edge = coord - 0.5;
        float dist2 = dot(edge, edge);
        c *= 1.026 - 0.26 * dist2;
        c = mix(vec3(luma), c, 1.06);

        // Tactical shield/hit rim indicator (cyan-amber digital feedback, zero blood!)
        if (uDamageFlash > 0.005) {
          float rim = smoothstep(0.18, 0.52, length(edge));
          c = mix(c, vec3(1.18, 0.36, 0.14), rim * uDamageFlash * 0.50);
        }

        gl_FragColor = vec4(max(c, vec3(0.0)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),c=new B(new Kt(2,2),a);return c.frustumCulled=!1,i.add(c),{uniforms:o,render(l,h){r.getDrawingBufferSize(t),(n.width!==t.x||n.height!==t.y)&&n.setSize(Math.max(1,t.x),Math.max(1,t.y)),o.focal.value.set(h.projectionMatrix.elements[0],h.projectionMatrix.elements[5]),o.logFar.value=Math.log2(h.far+1),r.setRenderTarget(n),r.render(l,h);let u={calls:r.info.render.calls,triangles:r.info.render.triangles};return r.setRenderTarget(null),r.render(i,s),u},dispose(){n.dispose(),a.dispose(),c.geometry.dispose()}}}var Wa=class{constructor(e,t){this.renderer=e,this.isMobile=t,this.mode="auto",this.emaMs=16.6,this.fps=60,this.frames=0,this.scale=t?Math.min(window.devicePixelRatio||1,1.15):Math.min(window.devicePixelRatio||1,1.25),this.usePost=!t,this.nearTrees=t?18:38,this.microRange=t?46:60,this.pondQuality=!t,this._lastAdjust=0,this.applyScale()}setMode(e){this.mode=e;let t=window.devicePixelRatio||1;e==="ultra"?(this.scale=Math.min(t,this.isMobile?1.45:1.75),this.usePost=!0,this.nearTrees=this.isMobile?28:64,this.microRange=76,this.pondQuality=!0):e==="perf"?(this.scale=this.isMobile?1:1.15,this.usePost=!1,this.nearTrees=16,this.microRange=38,this.pondQuality=!1):(this.scale=Math.min(t,this.isMobile?1.25:1.5),this.usePost=!this.isMobile,this.nearTrees=this.isMobile?20:42,this.microRange=this.isMobile?46:60,this.pondQuality=!this.isMobile),this.applyScale()}applyScale(){this.renderer.setPixelRatio(this.scale),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}tick(e,t){if(e>1&&e<90&&(this.emaMs=this.emaMs*.92+e*.08,this.fps=Math.round(1e3/Math.max(4,this.emaMs))),this.frames++,this.mode!=="auto"||t-this._lastAdjust<2200||this.frames<45)return;let n=Math.min(window.devicePixelRatio||1,this.isMobile?1.35:1.55),i=this.isMobile?.92:1.1;this.emaMs>23.5&&this.scale>i?(this.scale=Math.max(i,+(this.scale-.12).toFixed(2)),this.nearTrees=Math.max(12,this.nearTrees-8),this.applyScale(),this._lastAdjust=t):this.emaMs<13.5&&this.scale<n&&(this.scale=Math.min(n,+(this.scale+.08).toFixed(2)),this.applyScale(),this._lastAdjust=t)}};function Xa(r){if(typeof document>"u"){let i=new ri(new Uint8Array(16),2,2);return i.wrapS=i.wrapT=xn,i.needsUpdate=!0,i}let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(r==="asphalt"){t.fillStyle="#3c4045",t.fillRect(0,0,512,512);for(let i=0;i<6500;i++){let s=i*197%512,o=i*353%512,a=52+i*29%24;t.fillStyle=`rgb(${a},${a+2},${a+5})`,t.fillRect(s,o,2,2)}t.fillStyle="#d4a63a",t.fillRect(247,0,6,512),t.fillRect(259,0,6,512),t.fillStyle="#d8dcd9";for(let i=16;i<512;i+=64)t.fillRect(118,i,6,36),t.fillRect(388,i,6,36);t.fillRect(22,0,8,512),t.fillRect(482,0,8,512)}else if(r==="facade"){t.fillStyle="#c8c3b8",t.fillRect(0,0,512,512);for(let i=0;i<8;i++){let s=i*64;t.fillStyle=i%2===0?"#bcb8ad":"#c6c2b7",t.fillRect(0,s,512,62),t.fillStyle="#8b8a82",t.fillRect(0,s+60,512,4);for(let o=0;o<6;o++){let a=14+o*82;t.fillStyle="#53626c",t.fillRect(a,s+12,56,36);let c=(i*7+o*13)%5===0;t.fillStyle=c?"#e9d3a1":"#7d93a1",t.fillRect(a+4,s+16,22,28),t.fillRect(a+30,s+16,22,28),t.fillStyle="#d2cec2",t.fillRect(a-3,s+48,62,5)}}}else r==="bus_sign"?(t.fillStyle="#0f2847",t.fillRect(0,0,512,512),t.fillStyle="#184478",t.fillRect(18,18,476,130),t.fillStyle="#f8f5ea",t.font="bold 54px sans-serif",t.fillText("\u7701\u4E39\u4E2D\u7AD9 \xB7 16:40",36,98),t.fillStyle="#ffcf6e",t.font="bold 30px monospace",t.fillText("DANYANG BUS 01 / 08 / 16",36,195),t.fillStyle="#b9d6ee",t.font="26px sans-serif",t.fillText("\u65B0\u6C11\u897F\u8DEF \u21C4 \u7EC3\u6E56\u6E7F\u5730 \u21C4 \u5317\u73AF\u8D27\u8FD0 \u21C4 \u4E1C\u73AF\u7AD9",34,260),t.strokeStyle="#38e8ff",t.lineWidth=4,t.strokeRect(24,300,464,170),t.fillStyle="#e7f8ff",t.font="28px monospace",t.fillText("SDZ-TWIN SECTOR RING 1.4KM",48,365),t.fillText("NEXT SHUTTLE: 16:40 LIMINAL",48,420)):r==="helipad"&&(t.fillStyle="#3e4348",t.fillRect(0,0,512,512),t.strokeStyle="#f2c144",t.lineWidth=18,t.beginPath(),t.arc(256,256,210,0,Math.PI*2),t.stroke(),t.fillStyle="#f5f5f0",t.fillRect(156,128,42,256),t.fillRect(314,128,42,256),t.fillRect(156,236,200,40));let n=new oi(e);return n.colorSpace=yt,n.wrapS=n.wrapT=xn,n.anisotropy=4,n}function cp(r){let e=new Oe;e.name="SDZ_FullMap_1400m_Ring";let t=[],n=[],i=(O,Y,q,ue,ae,de,We="building")=>{t.push({cx:O,cz:Y,hx:q*.5,hz:ue*.5,lo:ae,hi:de,kind:We})},s=(O,Y,q,ue,ae,de="stone")=>{n.push({minX:O-q*.5,maxX:O+q*.5,minZ:Y-ue*.5,maxZ:Y+ue*.5,y:ae,role:de})},o=Xa("asphalt"),a=Xa("facade"),c=Xa("bus_sign"),l=Xa("helipad"),h=new le({map:o.clone(),roughness:.72,metalness:.05});h.map.repeat.set(1,22),h.map.needsUpdate=!0;let u=new le({map:o.clone(),roughness:.72,metalness:.05});u.map.rotation=Math.PI/2,u.map.repeat.set(1,24),u.map.needsUpdate=!0;let d=new le({color:10263186,roughness:.88,metalness:.04}),f=new le({color:2765114,roughness:.44,metalness:.65}),m=new le({color:8083e3,roughness:.78,metalness:.04}),x=new le({color:6023935,emissive:2544895,emissiveIntensity:1.5,roughness:.2}),g=new le({color:16766346,emissive:16757575,emissiveIntensity:1.8,roughness:.25}),p=[[0,214,1320,24,-.58,u],[0,440,1280,22,-.62,u],[0,-256,1320,24,-.58,u],[0,-480,1260,22,-.62,u],[248,0,24,1260,-.58,h],[485,0,22,1220,-.62,h],[-228,0,20,1260,-.58,h],[-26,189,16,12,-.22,d],[-26,199,16,14,-.5,d],[-6.5,-206,16,108,-.52,d],[-445,82,420,16,.85,d]];for(let[O,Y,q,ue,ae,de]of p){let We=new B(new ne(q,.24,ue),de);We.position.set(O,ae-.12,Y),We.receiveShadow=!0,e.add(We),s(O,Y,q,ue,ae,"stone")}let y=[[0,440,1400,470,-.78],[0,-445,1400,460,-.78],[435,0,490,430,-.78],[-225,0,52,430,-.78]];for(let[O,Y,q,ue,ae]of y)s(O,Y,q,ue,ae,"stone");let _=new Oe;_.position.set(-14,-.58,229),_.rotation.y=Math.PI;let v=new B(new ne(8.6,.18,2.5),f);v.position.set(0,3.05,0),v.castShadow=!0,_.add(v);for(let O of[-3.7,0,3.7]){let Y=new B(new ze(.07,.08,3.05,8),f);Y.position.set(O,1.52,.88),_.add(Y)}let E=new B(new ne(3.6,2,.18),new le({map:c,emissive:3898536,emissiveMap:c,emissiveIntensity:.78,roughness:.22}));E.position.set(-1.75,1.58,.8),_.add(E);let b=new B(new ne(3.3,.46,.54),m);b.position.set(1.95,.35,.45),_.add(b);let A=new B(new ne(7.4,.07,.12),g);A.position.set(0,2.92,.1),_.add(A),e.add(_),i(-14,229.8,8.6,1.2,-.6,3.3,"shelter");let I=Nt.maxX-Nt.minX,S=Nt.maxZ-Nt.minZ,w=(Nt.minX+Nt.maxX)*.5,L=(Nt.minZ+Nt.maxZ)*.5,D=new B(new Kt(I,S),new le({color:1780778,roughness:.98}));D.rotation.x=-Math.PI/2,D.position.set(w,-2.6,L),e.add(D);let U=new le({color:2446940,roughness:.18,metalness:.22});U.customProgramCacheKey=()=>"sdzgta-lian-lake-v2",U.onBeforeCompile=O=>{O.uniforms.uLakeTime=r,O.vertexShader=`varying vec3 vLakePos;
`+O.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vLakePos=(modelMatrix*vec4(transformed,1.)).xyz;`),O.fragmentShader=`
      varying vec3 vLakePos;
      uniform float uLakeTime;
    `+O.fragmentShader.replace("#include <opaque_fragment>",`float w1 = sin(vLakePos.x * 0.31 + uLakeTime * 1.45 + cos(vLakePos.z * 0.22)) * 0.5;
       float w2 = cos(vLakePos.z * 0.44 - uLakeTime * 1.15 + vLakePos.x * 0.13) * 0.5;
       float wave = (w1 + w2) * 0.5;
       vec3 viewD = normalize(cameraPosition - vLakePos);
       float fr = pow(1.0 - clamp(viewD.y, 0.0, 1.0), 3.2);
       vec3 skyCol = vec3(0.42, 0.56, 0.68);
       outgoingLight = mix(outgoingLight * (0.85 + wave * 0.14), skyCol, 0.22 + fr * 0.58) + vec3(0.05, 0.06, 0.04) * max(0.0, wave);
       #include <opaque_fragment>`)};let N=new B(new Kt(I,S,24,24),U);N.rotation.x=-Math.PI/2,N.position.set(w,It,L),N.receiveShadow=!0,e.add(N);let W=new B(new ne(10,.35,360),m);W.position.set(-246,-.58,20),W.receiveShadow=!0,e.add(W),s(-246,20,10,360,-.4,"wood");for(let O of[-40,130]){let Y=new B(new ne(34,.32,8.5),m);Y.position.set(-266,-.68,O),Y.receiveShadow=!0,e.add(Y),s(-266,O,34,8.5,-.52,"wood");let q=new B(new ze(.12,.14,4.2,8),f);q.position.set(-281,1.4,O),e.add(q);let ue=new B(new Lt(.28,10,8),g);ue.position.set(-281,3.6,O),e.add(ue)}let V=new ne(12.2,2.9,2.6),Q=new le({color:16777215,roughness:.62,metalness:.35}),G=[],se=[2511996,11024443,3894866,13073707,4937059];for(let O=0;O<5;O++)for(let Y=0;Y<5;Y++){let q=-135+Y*58+O%2*14,ue=-335-O*28,ae=(O+Y)%3===0?2:1;for(let We=0;We<ae;We++)G.push({x:q,y:-.62+1.45+We*2.92,z:ue,rotY:(O+Y)%4===0?Math.PI*.5:0,color:se[(O*3+Y+We)%se.length]});let de=(O+Y)%4===0;i(q,ue,de?2.6:12.2,de?12.2:2.6,-.7,-.62+ae*2.92,"container")}let re=new qt(V,Q,G.length);re.castShadow=!0,re.receiveShadow=!0;let ie=new Ie,be=new Gt,Ge=new R,K=new R(1,1,1),te=new He,me=new R(0,1,0);G.forEach((O,Y)=>{Ge.set(O.x,O.y,O.z),be.setFromAxisAngle(me,O.rotY),ie.compose(Ge,be,K),re.setMatrixAt(Y,ie),re.setColorAt(Y,te.setHex(O.color))}),re.instanceMatrix.needsUpdate=!0,re.instanceColor&&(re.instanceColor.needsUpdate=!0),e.add(re);let oe=new Oe;oe.position.set(-10,-.62,-390);let Ee=new B(new ze(1.1,3.2,42,6),f);Ee.position.y=21,oe.add(Ee);let xe=new B(new Lt(.9,10,8),new Ke({color:16726843}));xe.position.y=43,oe.add(xe),e.add(oe),i(-10,-390,6.4,6.4,-.7,42,"tower");let ge=new B(new ne(44,6.4,44),new le({color:8093829,roughness:.78,metalness:.12}));ge.position.set(365,2.58,-20),ge.castShadow=!0,ge.receiveShadow=!0,e.add(ge),i(365,-20,44,44,-.7,5.4,"building"),s(365,-20,44,44,5.78,"stone");let Pe=new B(new Kt(28,28),new le({map:l,roughness:.55,metalness:.08}));Pe.rotation.x=-Math.PI/2,Pe.position.set(365,5.81,-20),e.add(Pe);let Re=10;for(let O=0;O<Re;O++){let q=(O+1)/Re*5.78,ue=315+O*2.9,ae=new B(new ne(3.1,q+.6,10),d);ae.position.set(ue,(q-.6)*.5,-20),ae.receiveShadow=!0,e.add(ae),s(ue,-20,3.1,10,q,"stone")}for(let O of[-19,19])for(let Y of[-19,19]){let q=new B(new ne(.6,.5,.6),x);q.position.set(365+O,6.05,-20+Y),e.add(q)}let it=new ne(1,1,1),H=new le({map:a,roughness:.85,metalness:.06}),Et=[],qe=20261640,Ye=()=>(qe=Math.imul(1664525,qe)+1013904223>>>0,qe/4294967296),Ue=[{x0:-560,x1:560,z0:275,z1:395,stepX:78,stepZ:68},{x0:-560,x1:560,z0:495,z1:615,stepX:84,stepZ:72},{x0:-540,x1:540,z0:-610,z1:-525,stepX:88,stepZ:74},{x0:300,x1:430,z0:-210,z1:165,stepX:74,stepZ:82},{x0:540,x1:635,z0:-380,z1:380,stepX:78,stepZ:86}],pt=[15262422,14212569,14997452,13620956,14539214];for(let O of Ue)for(let Y=O.x0;Y<=O.x1;Y+=O.stepX)for(let q=O.z0;q<=O.z1;q+=O.stepZ){if(Math.abs(Y-365)<62&&Math.abs(q- -20)<48||Y>-210&&Y<210&&q<-280&&q>-465||Y<-235&&q>-340&&q<365)continue;let ue=24+Ye()*22,ae=16+Ye()*16,de=14+Math.floor(Ye()*8)*3.4,We=Y+(Ye()-.5)*14,ce=q+(Ye()-.5)*10;Et.push({x:We,z:ce,w:ue,d:ae,h:de,color:pt[Math.floor(Ye()*pt.length)]}),i(We,ce,ue,ae,-.8,de-.8,"building"),s(We,ce,ue,ae,de-.78,"stone")}let Ce=new qt(it,H,Et.length);Ce.castShadow=!1,Ce.receiveShadow=!0,Et.forEach((O,Y)=>{Ge.set(O.x,O.h*.5-.78,O.z),be.identity(),K.set(O.w,O.h,O.d),ie.compose(Ge,be,K),Ce.setMatrixAt(Y,ie),Ce.setColorAt(Y,te.setHex(O.color))}),Ce.instanceMatrix.needsUpdate=!0,Ce.instanceColor&&(Ce.instanceColor.needsUpdate=!0),e.add(Ce);let P=[];for(let O=-480;O<=480;O+=48)P.push([O,200.5],[O,227.5],[O,-242.5],[O,-269.5]);let T=new qt(new ze(.1,.14,7.2,6),f,P.length),X=new qt(new ne(.9,.16,.35),g,P.length);return P.forEach(([O,Y],q)=>{be.identity(),K.set(1,1,1),Ge.set(O,3,Y),ie.compose(Ge,be,K),T.setMatrixAt(q,ie),Ge.set(O,6.6,Y),ie.compose(Ge,be,K),X.setMatrixAt(q,ie)}),T.instanceMatrix.needsUpdate=!0,X.instanceMatrix.needsUpdate=!0,e.add(T,X),{root:e,waterMesh:N,towerBeacon:xe,collidableBoxes:t,floorRects:n,buildingCount:Et.length,update(O){let Y=Math.sin(O*.004)>0;xe.visible=Y}}}function V_(r,e="v5"){r.updateWorldMatrix(!0,!0);let t=new Map,n=[],i=a=>/成达|集备室|倒扣椅|高三教室|木桌|草坪/.test(a)?"chengda":/文昌西厅|文昌楼|语文组|青花/.test(a)?"wenchang":/北苑餐厅|学生食堂|八人桌/.test(a)?"canteen_n":/文昌苑|窗口|承诺书|连体桌/.test(a)?"canteen_s":/体育馆|主场|主馆|馆顶|看台|毕业典礼|塑料凳|篮球架|乒乓球/.test(a)?"gym":/来秀|教室|讲台|黑板/.test(a)?"laixiu":/大成/.test(a)?"dacheng":/图书馆/.test(a)?"library":/音美|英文弧厅|艺术展廊/.test(a)?"arts":/校史|八十周年/.test(a)?"archive":/孔子|论语|南苑/.test(a)?"plaza":/砚池|笔架山|环青|锁翠|学思|天禄/.test(a)?"pond_hill":"campus_detail";r.traverse(a=>{if(!a.isMesh||!a.geometry?.attributes?.position)return;let c=a.material;if(!c||Array.isArray(c)||!c.isMeshStandardMaterial||c.map||c.normalMap){n.push(a);return}let l=a.name||a.parent?.name||"",h=a.userData?.sdz_tier==="micro"||/书脊|单车|自行车|踏板车|花束|课桌|餐桌|回收车|铁树|塑料凳|吹塑联椅|盆栽|球拍|吸声板|吊灯/.test(l)?"micro":"struct",u=i(l),d=c.emissive&&c.emissive.getHex()!==0&&c.emissiveIntensity>.01,f=c.transparent?`glass_${Math.round(c.opacity*6)}`:d?`emit_${c.emissive.getHexString()}_${Math.round(c.emissiveIntensity*3)}`:`pbr_${Math.round(c.roughness*3)}_${Math.round(c.metalness*3)}`,m=`${e}|${u}|${h}|${f}`,x=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();x.applyMatrix4(a.matrixWorld);let g=new Set(["position","normal"]);for(let v of Object.keys(x.attributes))g.has(v)||x.deleteAttribute(v);x.attributes.normal||x.computeVertexNormals();let p=x.attributes.position.count,y=new Float32Array(p*3),_=c.color;for(let v=0;v<p;v++)y[v*3]=_.r,y[v*3+1]=_.g,y[v*3+2]=_.b;if(x.setAttribute("color",new rt(y,3)),!t.has(m)){let v=new le({color:16777215,vertexColors:!0,roughness:c.roughness,metalness:c.metalness,transparent:c.transparent,opacity:c.opacity,emissive:d?c.emissive.clone():new He(0),emissiveIntensity:d?c.emissiveIntensity:0,side:c.transparent?dt:Nn});t.set(m,{zone:u,tier:h,mat:v,geos:[]})}t.get(m).geos.push(x)});let s=new Oe;s.name=`SDZ_Interiors_V5_${e}`;let o=0;for(let[a,c]of t){if(!c.geos.length)continue;let l=jn(c.geos,!1);for(let u of c.geos)u.dispose();if(!l)continue;l.computeBoundingSphere(),l.computeBoundingBox();let h=new B(l,c.mat);h.name=`interior_${a}`,h.userData.sdz_zone=c.zone,h.userData.sdz_tier=c.tier,h.castShadow=c.tier!=="micro"&&!c.mat.transparent,h.receiveShadow=!0,s.add(h),o++}for(let a of n)s.attach(a),o++;return{mergedRoot:s,drawCalls:o}}var qa=class{constructor(e,t,n,i=!1){this.scene=e,this.renderer=t,this.atmosphere=n,this.isMobile=i,this.collider=new Va,this.hlod=new Ga,this.breezeUniform={value:0},this.loader=new Oa,this.campusRoot=null,this.interiorsGroup=new Oe,this.interiorsGroup.name="SDZ_All_Interiors_V5",this.urbanRing=null,this.scenery=null,this.surfaces=null,this.nature=null,this.pond=null,this.interiorsLoaded=!1,this.interiorsReady=null,this.stats={portalCuts:0,campusBatched:null,interiorDrawCalls:0,sectorsLoaded:0,outerBuildings:0}}async _fetchWithProgress(e,t){let n=await fetch(e);if(!n.ok)throw new Error(`Failed to fetch ${e} (${n.status})`);let i=Number(n.headers.get("content-length"))||0;if(!n.body||!i||!t)return await n.arrayBuffer();let s=n.body.getReader(),o=[],a=0;for(;;){let{done:h,value:u}=await s.read();if(h)break;o.push(u),a+=u.byteLength,t(a,i)}let c=new Uint8Array(a),l=0;for(let h of o)c.set(h,l),l+=h.byteLength;return c.buffer}async load(e=()=>{}){e(5,"\u6B63\u5728\u8FDE\u63A5\u7701\u4E39\u4E2D\u5168\u56FE\u6570\u5B57\u5B6A\u751F\u5E95\u5EA7 (1.4km)\u2026");let[t,n]=await Promise.all([this._fetchWithProgress("/assets/campus.glb",(a,c)=>{let l=8+Math.round(a/c*44);e(l,`\u52A0\u8F7D\u6838\u5FC3\u6821\u56ED\u5730\u5F62\u4E0E\u5EFA\u7B51\u7FA4 (${(a/1048576).toFixed(1)} / ${(c/1048576).toFixed(1)} MB)`)}),sp("/assets")]);e(56,"\u6B63\u5728\u89E3\u6790\u95E8\u6D1E\u88C1\u526A\u4E0E\u5168\u56FE 4m \u7A7A\u95F4\u78B0\u649E\u54C8\u5E0C\u2026");let i=await this.loader.parseAsync(t,""),s=i.scene;s.updateMatrixWorld(!0),this.stats.portalCuts=Jf(s),this.collider.ingestCampus(s),this.stats.campusBatched=kf(i),s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.campusRoot=s,this.scene.add(s),this.scene.add(this.interiorsGroup);let o=new B(new Kt(4200,4200),new le({color:10922142,roughness:.96,metalness:0}));o.rotation.x=-Math.PI/2,o.position.set(0,-2.85,5),o.receiveShadow=!0,this.scene.add(o),this.surfaces=np(s,this.renderer,this.atmosphere.wetnessUniform),this.nature=rp(s,n,this.breezeUniform,this.isMobile?22:52),this.pond=op(s,this.breezeUniform,this.isMobile),this.scenery=qf(),this.scene.add(this.scenery),e(68,"\u6B63\u5728\u6784\u5EFA 1.4km \u4E39\u9633\u8001\u57CE\u5916\u73AF\u3001\u7EC3\u6E56\u6C34\u57DF\u4E0E\u8D27\u8FD0\u64A4\u79BB\u533A\u2026"),this.urbanRing=cp(this.breezeUniform),this.scene.add(this.urbanRing.root),this.collider.ingestUrbanRing(this.urbanRing),this.stats.outerBuildings=this.urbanRing.buildingCount,e(76,"\u6B63\u5728\u5E76\u884C\u6D41\u5F0F\u52A0\u8F7D\u5168\u6821 23 \u6A21\u5757\u7CBE\u7EC6\u5BA4\u5185\u5EFA\u7B51 (NW / SW / East)\u2026"),this.interiorsReady=this._loadAllV5Sectors(e).catch(a=>{console.warn("[SDZGTA V2.0] V5 interiors load warning:",a)}),await Promise.race([this.interiorsReady,new Promise(a=>setTimeout(a,9500))]),e(100,"\u5168\u56FE 1.4km \u4E09\u89D2\u6D32\u68A6\u6838\u6F14\u8BAD\u573A\u5C31\u7EEA\uFF01")}async _loadAllV5Sectors(e){let t=[{tag:"nw",url:"/assets/interiors_nw_v5.glb",label:"\u897F\u5317\u533A(\u6210\u8FBE/\u98DF\u5802/\u5927\u6210/\u6821\u53F2)"},{tag:"sw",url:"/assets/interiors_sw_v5.glb",label:"\u897F\u5357\u533A(\u6765\u79C03F/\u781A\u6C60/\u5B54\u5B50\u5E7F\u573A)"},{tag:"east",url:"/assets/interiors_east_v5.glb",label:"\u4E1C\u533A(\u4F53\u80B2\u9986/\u6587\u660C/\u97F3\u7F8E\u5F27\u5385)"}],n=0;await Promise.all(t.map(async i=>{let s=await this._fetchWithProgress(i.url),a=(await this.loader.parseAsync(s,"")).scene;a.updateMatrixWorld(!0),this.collider.ingestInteriors(a);let{mergedRoot:c,drawCalls:l}=V_(a,i.tag);this.stats.interiorDrawCalls+=l,this.stats.sectorsLoaded++,this.hlod.registerPartitionRoot(c),this.interiorsGroup.add(c),n++;let h=78+Math.round(n/t.length*20);e(h,`\u5DF2\u88C5\u8F7D ${i.label} (${n}/${t.length})`)})),this.interiorsLoaded=!0,this.renderer.shadowMap.needsUpdate=!0}update(e,t,n,i){this.breezeUniform.value=t*.001;let s=e.position.y,o=s<180;return this.scenery&&(this.scenery.visible=s<520),this.urbanRing&&(this.urbanRing.root.visible=s<1350,this.urbanRing.update(t)),this.nature&&this.nature.update(e,i.nearTrees),this.interiorsLoaded&&this.hlod.update(e.position,i.microRange),{reflecting:this.pond?this.pond.update(this.renderer,this.scene,e,t,o,this.renderer.shadowMap.needsUpdate,i.pondQuality):!1}}};var Pr=[{id:"dream1640",label:"\u68A6\u6838 16:40 \xB7 \u9608\u9650\u8BB0\u5FC6",wetness:.68,dreamcore:.85,sunDir:new R(-.75,.31,.58).normalize(),sunColor:16761213,sunIntensity:3.35,hemiSky:16770508,hemiGround:8096150,hemiIntensity:1.12,fillColor:9025512,fillIntensity:.56,fogColor:14141884,fogNearDensity:.00175,envIntensity:.38,exposure:.98,interiorLights:.82,skyStops:[[0,"#36588c"],[.24,"#6b8fbb"],[.4,"#e9b590"],[.485,"#ffcb8c"],[.535,"#d7c8b8"],[.72,"#7d8380"],[1,"#606665"]],cloudTint:[255,232,204],sunAz:2.4,sunElev:.28},{id:"rain1640",label:"\u96E8\u540E 16:40 \xB7 \u4E39\u4E2D\u665A\u6674",wetness:.78,dreamcore:.35,sunDir:new R(-.72,.34,.6).normalize(),sunColor:16762504,sunIntensity:3.15,hemiSky:16771282,hemiGround:9405303,hemiIntensity:1.08,fillColor:10139871,fillIntensity:.48,fogColor:14272438,fogNearDensity:.0018,envIntensity:.34,exposure:.96,interiorLights:.65,skyStops:[[0,"#46618e"],[.28,"#7d92b6"],[.41,"#e8ae84"],[.485,"#ffc88c"],[.53,"#d7c3ab"],[.7,"#7d7b6f"],[1,"#666258"]],cloudTint:[255,224,188],sunAz:2.38,sunElev:.3},{id:"noon",label:"\u6B63\u5348\u6674\u7A7A \xB7 \u6F14\u8BAD\u6807\u51C6",wetness:.08,dreamcore:.15,sunDir:new R(.67,.93,.59).normalize(),sunColor:16773074,sunIntensity:2.75,hemiSky:15201023,hemiGround:10328460,hemiIntensity:1.24,fillColor:10864636,fillIntensity:.42,fogColor:13031909,fogNearDensity:.0014,envIntensity:.36,exposure:.97,interiorLights:.25,skyStops:[[0,"#4574ae"],[.28,"#729cc9"],[.42,"#a8c5dc"],[.495,"#d1dce0"],[.55,"#bbc5bf"],[.68,"#949c88"],[1,"#777e6e"]],cloudTint:[250,250,245],sunAz:.72,sunElev:.78},{id:"dusk",label:"\u66AE\u8272\u971E\u5149 \xB7 18:15",wetness:.38,dreamcore:.65,sunDir:new R(-.84,.2,.5).normalize(),sunColor:16749652,sunIntensity:3.35,hemiSky:16765619,hemiGround:7035992,hemiIntensity:.86,fillColor:8097479,fillIntensity:.44,fogColor:14460301,fogNearDensity:.0021,envIntensity:.26,exposure:.94,interiorLights:1.05,skyStops:[[0,"#2e3866"],[.26,"#6d5e8e"],[.41,"#d97a66"],[.48,"#ffa66b"],[.54,"#9a7a70"],[.72,"#5a504e"],[1,"#3d3735"]],cloudTint:[255,186,146],sunAz:2.52,sunElev:.19},{id:"night",label:"\u591C\u95F4\u6F14\u8BAD \xB7 21:30",wetness:.52,dreamcore:.55,sunDir:new R(.45,.72,-.52).normalize(),sunColor:9353471,sunIntensity:.85,hemiSky:2505052,hemiGround:1580066,hemiIntensity:.54,fillColor:3889282,fillIntensity:.32,fogColor:1252395,fogNearDensity:.0025,envIntensity:.16,exposure:1.06,interiorLights:1.75,skyStops:[[0,"#040812"],[.35,"#0b1529"],[.48,"#172844"],[.55,"#121b2c"],[1,"#090d14"]],cloudTint:[70,96,132],sunAz:4.1,sunElev:.65}];function fu(r,e){let t=Math.floor(r),n=Math.floor(e),i=r-t,s=e-n;i=i*i*(3-2*i),s=s*s*(3-2*s);let o=(a,c)=>{let l=Math.imul(a,374761393)+Math.imul(c,668265263);return l=Math.imul(l^l>>>13,1274126177),((l^l>>>16)>>>0)/4294967296};return Se.lerp(Se.lerp(o(t,n),o(t+1,n),i),Se.lerp(o(t,n+1),o(t+1,n+1),i),s)}function G_(r){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,512);for(let[h,u]of r.skyStops)s.addColorStop(h,u);i.fillStyle=s,i.fillRect(0,0,1024,512);let o=i.getImageData(0,0,1024,512),a=o.data,c=r.id==="night";for(let h=0;h<512/2;h++){let u=Math.PI*(.5-h/512),d=Math.sin(u),f=Math.cos(u)/(.1+d),m=Se.smoothstep(d,.012,.14);for(let x=0;x<1024;x++){let g=2*Math.PI*x/1024,p=3.2*f*Math.cos(g)+6.4,y=3.2*f*Math.sin(g)+8.9,_=.53*fu(p,y)+.26*fu(p*2.12,y*2.12)+.14*fu(p*4.5,y*4.5),v=(c?.35:.8)*m*Se.smoothstep(_,.48,.7),E=Math.cos(g-r.sunAz)*Math.cos(u)*Math.cos(r.sunElev)+d*Math.sin(r.sunElev),b=c?Math.pow(Math.max(0,E),180)*.65:Math.pow(Math.max(0,E),20)*.38+Math.pow(Math.max(0,E),220)*.68+Math.pow(Math.max(0,E),8e3)*1.25,A=(h*1024+x)*4;for(let I=0;I<3;I++){let S=c?[120,155,220]:[148,112,82];a[A+I]=Math.min(255,Math.round(Se.lerp(a[A+I],r.cloudTint[I],v)+b*S[I]))}}}i.putImageData(o,0,0);let l=new oi(n);return l.colorSpace=yt,l.mapping=dr,l}function W_(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),i=n.createLinearGradient(0,0,0,512);i.addColorStop(0,"#010308"),i.addColorStop(.5,"#030816"),i.addColorStop(.56,"#143c7a"),i.addColorStop(.61,"#3c8be8"),i.addColorStop(.67,"#1d4468"),i.addColorStop(1,"#0c1c28"),n.fillStyle=i,n.fillRect(0,0,1024,512);let s=new oi(t);return s.colorSpace=yt,s.mapping=dr,s}function X_(){let r=new Oe;r.name="SDZ_LEO_Orbital_Station",r.position.set(0,rs,0);let e=new le({color:14212838,metalness:.62,roughness:.34}),t=new le({color:2502459,metalness:.72,roughness:.42}),n=new le({color:14262587,metalness:.85,roughness:.28}),i=new le({color:1058900,metalness:.75,roughness:.22,emissive:596541,emissiveIntensity:.4}),s=new le({color:3729663,emissive:2676479,emissiveIntensity:2.2,roughness:.2}),o=new le({color:16755251,emissive:16746513,emissiveIntensity:1.9,roughness:.2}),a=new B(new ze(7,7,120,20),e);a.rotation.z=Math.PI/2,r.add(a);let c=new B(new Lt(14,24,18),e);r.add(c);let l=new B(new Yt(14.5,1.4,10,32),n);r.add(l);let h=new Oe,u=new B(new Yt(58,4.2,12,48),e);u.rotation.x=Math.PI/2,h.add(u);let d=new B(new Yt(53.5,.55,8,48),s);d.rotation.x=Math.PI/2,h.add(d);for(let E=0;E<4;E++){let b=E*Math.PI/2,A=new B(new ne(114,2.8,2.8),t);A.rotation.y=b,h.add(A)}r.add(h);for(let E of[-1,1])for(let b of[-1,1]){let A=new B(new ne(36,.6,18),i);A.position.set(E*44,0,b*24),r.add(A);let I=new B(new ze(.6,.6,22,8),t);I.rotation.x=Math.PI/2,I.position.set(E*44,0,b*12),r.add(I)}let f=[];for(let E=0;E<3;E++){let b=new B(new Yt(22,.7,8,32),E===2?o:s);b.position.set(0,-140-E*160,0),b.rotation.x=Math.PI/2,r.add(b),f.push(b)}let m=new B(new Is(750,2600,48),new Ke({color:3901142,transparent:!0,opacity:.24,side:dt,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=-rs+260,r.add(m);let x=new Float32Array(2400*3),g=new Float32Array(2400*3),p=994217,y=()=>(p=Math.imul(1664525,p)+1013904223>>>0,p/4294967296);for(let E=0;E<2400;E++){let b=y()*Math.PI*2,A=Math.acos(y()*.92-.12),I=1800+y()*1200;x[E*3]=I*Math.sin(A)*Math.cos(b),x[E*3+1]=I*Math.cos(A),x[E*3+2]=I*Math.sin(A)*Math.sin(b);let S=.72+y()*.28;g[E*3]=S,g[E*3+1]=S*(.94+y()*.06),g[E*3+2]=Math.min(1,S+.1)}let _=new At;_.setAttribute("position",new rt(x,3)),_.setAttribute("color",new rt(g,3));let v=new wr(_,new Cs({size:2.1,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1}));return r.add(v),{root:r,ringGroup:h,gates:f}}var pu=new R,lp=new R,Ya=class{constructor(e,t,n=!1){this.scene=e,this.renderer=t,this.isMobile=n,this.presetIndex=0,this.skyCache=new Map,this.spaceTex=W_(),this.wetnessUniform={value:Pr[0].wetness},this.inSpace=!1,this.hemi=new Da(16770508,8096150,1.12),e.add(this.hemi),this.key=new Ps(16761213,3.35),this.key.castShadow=!0;let i=Math.min(t.capabilities.maxTextureSize,n?2048:4096);this.key.shadow.mapSize.set(i,i),this.key.shadow.normalBias=.048,this.key.shadow.bias=-3e-5,e.add(this.key,this.key.target),this.fill=new Ps(9025512,.56),this.fill.position.set(130,65,-95),e.add(this.fill),this.fog=new xa(14141884,.00175),e.fog=this.fog,this.interiorLights=[];let s=[{pos:Je(133.5,107.84,3.6),color:16771527,dist:26,intensity:15},{pos:Je(119,95.5,13.8),color:16054271,dist:22,intensity:12},{pos:Je(154,249,5.2),color:16773332,dist:26,intensity:14},{pos:Je(68,119.7,7.6),color:16774110,dist:28,intensity:15},{pos:Je(176,353,2.9),color:16770244,dist:26,intensity:13},{pos:Je(277.3,160.7,13.4),color:16775144,dist:46,intensity:30},{pos:Je(276.6,163.4,4.1),color:15660543,dist:24,intensity:14},{pos:Je(116.5,213.5,10.6),color:16120319,dist:28,intensity:14},{pos:Je(123,371,5.2),color:16766364,dist:32,intensity:11}];for(let o of s){let a=new is(o.color,o.intensity,o.dist,1.5);a.position.copy(o.pos),a.castShadow=!1,e.add(a),this.interiorLights.push({light:a,base:o.intensity})}this.station=X_(),this.station.root.visible=!1,e.add(this.station.root),this._lastFocus=new R(1e6,0,1e6),this._lastMode="",this.applyPreset(0)}get currentPreset(){return Pr[this.presetIndex]}cyclePreset(){return this.applyPreset((this.presetIndex+1)%Pr.length),this.currentPreset}applyPreset(e){this.presetIndex=(e%Pr.length+Pr.length)%Pr.length;let t=this.currentPreset;if(this.skyCache.has(t.id)||this.skyCache.set(t.id,G_(t)),this.wetnessUniform.value=t.wetness,this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.key.color.setHex(t.sunColor),this.key.intensity=t.sunIntensity,this.fill.color.setHex(t.fillColor),this.fill.intensity=t.fillIntensity,this.fog.color.setHex(t.fogColor),this.scene.environmentIntensity=t.envIntensity,this.renderer.toneMappingExposure=t.exposure,!this.inSpace){let n=this.skyCache.get(t.id);this.scene.background=n,this.scene.environment=n}for(let n of this.interiorLights)n.light.intensity=n.base*t.interiorLights,n.light.visible=t.interiorLights>.05;this._lastMode=""}updateSunScreenUniform(e,t){let n=this.currentPreset;if(n.id==="night"||this.inSpace){t.set(.5,.5,0);return}e.getWorldDirection(lp);let i=lp.dot(n.sunDir);if(i<=.15){t.set(.5,.5,0);return}pu.copy(e.position).addScaledVector(n.sunDir,1e3).project(e);let s=pu.x*.5+.5,o=pu.y*.5+.5,a=Se.smoothstep(i,.15,.85)*(n.id==="noon"?.55:.95);t.set(s,o,a)}update(e,t,n=!1){let i=this.currentPreset,s=e.y,o=s>Cr,a=s>260;if(this.station.root.visible=a,a&&(this.station.ringGroup.rotation.y+=t*.14),s>fo){let u=Se.clamp((s-fo)/(Cr-fo),0,1);if(this.fog.density=Se.lerp(45e-5,15e-6,u),o!==this.inSpace){this.inSpace=o;let d=o?this.spaceTex:this.skyCache.get(i.id);this.scene.background=d,this.scene.environment=d}}else{if(this.inSpace){this.inSpace=!1;let u=this.skyCache.get(i.id);this.scene.background=u,this.scene.environment=u}this.fog.density=s>48?38e-5:i.fogNearDensity}let c=s<55?"near":"far",l=c==="near"?Math.round(e.x/10)*10:0,h=c==="near"?Math.round(e.z/10)*10:5;if(n||this._lastMode!==c||c==="near"&&(l!==this._lastFocus.x||h!==this._lastFocus.z)){this._lastMode=c,this._lastFocus.set(l,6,h);let u=c==="near"?this.isMobile?74:96:340;this.key.position.copy(this._lastFocus).addScaledVector(i.sunDir,620),this.key.target.position.copy(this._lastFocus),Object.assign(this.key.shadow.camera,{left:-u,right:u,top:u,bottom:-u,near:5,far:1350}),this.key.shadow.normalBias=c==="near"?.045:.12,this.key.shadow.bias=c==="near"?-3e-5:-8e-5,this.key.shadow.camera.updateProjectionMatrix(),this.key.target.updateMatrixWorld(),this.renderer.shadowMap.needsUpdate=!0}}};var ai=new Ie,ci=new R,li=new Gt,hi=new R,q_=new R(0,1,0),Za=new R,vo=new He,hp=new yn,$a=class{constructor(e){this.scene=e;let t=new ne(.032,.032,1),n=new Ke({color:16777215});this.tracers=new qt(t,n,128),this.tracers.frustumCulled=!1,this.tracers.count=0,this.tracerItems=[],e.add(this.tracers);let i=new ne(.085,.085,.085),s=new Ke({color:16777215});this.sparks=new qt(i,s,288),this.sparks.frustumCulled=!1,this.sparks.count=0,this.sparkItems=[],e.add(this.sparks);let o=new ne(.15,.15,.15),a=new le({color:16777215,emissive:2282478,emissiveIntensity:2.2,roughness:.25,metalness:.4});this.voxels=new qt(o,a,320),this.voxels.frustumCulled=!1,this.voxels.count=0,this.voxelItems=[],e.add(this.voxels);let c=new ne(.24,.008,.34),l=new le({color:16710901,emissive:16770229,emissiveIntensity:.85,roughness:.55});this.papers=new qt(c,l,160),this.papers.frustumCulled=!1,this.papers.count=0,this.paperItems=[],e.add(this.papers);let h=new Ca(1,1),u=new le({color:16777215,roughness:.96,transparent:!0,opacity:.66,depthWrite:!1});this.smokes=new qt(h,u,64),this.smokes.frustumCulled=!1,this.smokes.count=0,this.smokeItems=[],e.add(this.smokes),this.flashLight=new is(16758876,0,15,2),e.add(this.flashLight),this.flashTimer=0}spawnMuzzleFlash(e){this.flashLight.position.copy(e),this.flashLight.intensity=18,this.flashTimer=.045}spawnShellCasing(e,t){this.sparkItems.length>=288&&this.sparkItems.shift(),this.sparkItems.push({x:e.x,y:e.y,z:e.z,vx:t.x*(1.8+Math.random()*.9)+(Math.random()-.5)*.4,vy:1.5+Math.random()*.8,vz:t.z*(1.8+Math.random()*.9)+(Math.random()-.5)*.4,scale:.48,color:15120460,life:.72,maxLife:.72})}spawnTracer(e,t,n=16770206){this.tracerItems.length>=128&&this.tracerItems.shift(),this.tracerItems.push({ax:e.x,ay:e.y,az:e.z,bx:t.x,by:t.y,bz:t.z,color:n,life:.09,maxLife:.09})}spawnImpact(e,t,n="stone"){let i=n==="water"?13430527:n==="metal"||n==="armor"?16759603:n==="shield"?3729663:n==="grass"?8096850:n==="wood"?10712140:14077890,s=n==="shield"||n==="armor"?10:7;for(let o=0;o<s;o++){this.sparkItems.length>=288&&this.sparkItems.shift();let a=n==="water"?2.4:3.2;this.sparkItems.push({x:e.x,y:e.y,z:e.z,vx:t.x*3.5+(Math.random()-.5)*a,vy:Math.max(1.2,t.y*3.8+Math.random()*2.8),vz:t.z*3.5+(Math.random()-.5)*a,scale:n==="water"?1.5:.9+Math.random()*.7,color:i,life:.35+Math.random()*.25,maxLife:.6})}}spawnExplosion(e,t=6){this.flashLight.position.copy(e),this.flashLight.intensity=42,this.flashTimer=.14;for(let n=0;n<28;n++){this.sparkItems.length>=288&&this.sparkItems.shift();let i=Math.random()*Math.PI*2,s=4+Math.random()*(t*1.8);this.sparkItems.push({x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(i)*s,vy:3.5+Math.random()*7.5,vz:Math.sin(i)*s,scale:1.6+Math.random()*1.8,color:n%3===0?3729663:16751416,life:.55+Math.random()*.35,maxLife:.9})}}spawnDigitalDeconstruct(e,t=3729663){for(let n=0;n<28;n++){this.voxelItems.length>=320&&this.voxelItems.shift();let i=(Math.random()-.5)*.65,s=Math.random()*1.65,o=(Math.random()-.5)*.65;this.voxelItems.push({x:e.x+i,y:e.y+s,z:e.z+o,vx:i*2.2+(Math.random()-.5)*1.2,vy:1.4+Math.random()*2.5,vz:o*2.2+(Math.random()-.5)*1.2,spin:(Math.random()-.5)*6,rot:Math.random()*6.28,color:n%4===0?16765286:t,life:1.15+Math.random()*.45,maxLife:1.6})}for(let n=0;n<16;n++){this.paperItems.length>=160&&this.paperItems.shift();let i=Math.random()*Math.PI*2,s=.8+Math.random()*1.8;this.paperItems.push({x:e.x+(Math.random()-.5)*.5,y:e.y+.5+Math.random()*1.2,z:e.z+(Math.random()-.5)*.5,vx:Math.cos(i)*s,vy:1+Math.random()*1.9,vz:Math.sin(i)*s,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,color:n%5===0?16768928:16251903,life:2+Math.random()*.9,maxLife:2.9})}}spawnSmokeCloud(e,t=12,n=14213091){for(let i=0;i<8;i++){this.smokeItems.length>=64&&this.smokeItems.shift();let s=i/8*Math.PI*2,o=i===0?0:1.4+Math.random()*1.6;this.smokeItems.push({x:e.x+Math.cos(s)*o,y:e.y+1.1+Math.random()*1.4,z:e.z+Math.sin(s)*o,baseRadius:2.2+Math.random()*1.3,color:n,life:t,maxLife:t})}}isInsideSmoke(e){for(let t=0;t<this.smokeItems.length;t++){let n=this.smokeItems[t],i=e.x-n.x,s=e.z-n.z;if(i*i+s*s<(n.baseRadius+1.2)**2)return!0}return!1}update(e){this.flashTimer>0&&(this.flashTimer-=e,this.flashTimer<=0&&(this.flashLight.intensity=0));let t=0;for(let a=this.tracerItems.length-1;a>=0;a--){let c=this.tracerItems[a];if(c.life-=e,c.life<=0){this.tracerItems.splice(a,1);continue}Za.set(c.bx-c.ax,c.by-c.ay,c.bz-c.az);let l=Math.max(.2,Math.min(18,Za.length()));Za.normalize(),ci.set((c.ax+c.bx)*.5,(c.ay+c.by)*.5,(c.az+c.bz)*.5),li.setFromUnitVectors(new R(0,0,1),Za);let h=c.life/c.maxLife;hi.set(h,h,l),ai.compose(ci,li,hi),this.tracers.setMatrixAt(t,ai),this.tracers.setColorAt(t,vo.setHex(c.color)),t++}this.tracers.count=t,t>0&&(this.tracers.instanceMatrix.needsUpdate=!0,this.tracers.instanceColor&&(this.tracers.instanceColor.needsUpdate=!0));let n=0;for(let a=this.sparkItems.length-1;a>=0;a--){let c=this.sparkItems[a];if(c.life-=e,c.life<=0){this.sparkItems.splice(a,1);continue}c.vy-=11.5*e,c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e;let l=c.life/c.maxLife*c.scale;ci.set(c.x,c.y,c.z),li.identity(),hi.set(l,l,l),ai.compose(ci,li,hi),this.sparks.setMatrixAt(n,ai),this.sparks.setColorAt(n,vo.setHex(c.color)),n++}this.sparks.count=n,n>0&&(this.sparks.instanceMatrix.needsUpdate=!0,this.sparks.instanceColor&&(this.sparks.instanceColor.needsUpdate=!0));let i=0;for(let a=this.voxelItems.length-1;a>=0;a--){let c=this.voxelItems[a];if(c.life-=e,c.life<=0){this.voxelItems.splice(a,1);continue}c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e,c.vx*=.96,c.vz*=.96,c.rot+=c.spin*e;let l=Math.max(.02,c.life/c.maxLife);ci.set(c.x,c.y,c.z),li.setFromAxisAngle(q_,c.rot),hi.set(l,l,l),ai.compose(ci,li,hi),this.voxels.setMatrixAt(i,ai),this.voxels.setColorAt(i,vo.setHex(c.color)),i++}this.voxels.count=i,i>0&&(this.voxels.instanceMatrix.needsUpdate=!0,this.voxels.instanceColor&&(this.voxels.instanceColor.needsUpdate=!0));let s=0;for(let a=this.paperItems.length-1;a>=0;a--){let c=this.paperItems[a];if(c.life-=e,c.life<=0){this.paperItems.splice(a,1);continue}c.vy-=.75*e,c.x+=(c.vx+Math.sin(c.life*5+a)*.45)*e,c.y+=c.vy*e,c.z+=(c.vz+Math.cos(c.life*4.2+a)*.45)*e,c.rx+=e*3.1,c.ry+=e*2.2,c.rz+=e*1.9;let l=Math.min(1,c.life*1.4);ci.set(c.x,c.y,c.z),hp.set(c.rx,c.ry,c.rz),li.setFromEuler(hp),hi.set(l,1,l),ai.compose(ci,li,hi),this.papers.setMatrixAt(s,ai),this.papers.setColorAt(s,vo.setHex(c.color)),s++}this.papers.count=s,s>0&&(this.papers.instanceMatrix.needsUpdate=!0,this.papers.instanceColor&&(this.papers.instanceColor.needsUpdate=!0));let o=0;for(let a=this.smokeItems.length-1;a>=0;a--){let c=this.smokeItems[a];if(c.life-=e,c.life<=0){this.smokeItems.splice(a,1);continue}let l=c.maxLife-c.life,h=Math.min(1,l*1.4),u=Math.min(1,c.life*.5),d=c.baseRadius*h*u;ci.set(c.x,c.y+l*.08,c.z),li.identity(),hi.set(d,d*.85,d),ai.compose(ci,li,hi),this.smokes.setMatrixAt(o,ai),this.smokes.setColorAt(o,vo.setHex(c.color||14213091)),o++}this.smokes.count=o,o>0&&(this.smokes.instanceMatrix.needsUpdate=!0,this.smokes.instanceColor&&(this.smokes.instanceColor.needsUpdate=!0))}};var Ka=class{constructor(){this.ctx=null,this.noiseBuf=null,this.muted=!1,this.masterGain=null}unlock(){if(!this.muted){if(!this.ctx&&typeof window<"u"&&(window.AudioContext||window.webkitAudioContext)){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.42,this.masterGain.connect(this.ctx.destination);let t=Math.round(this.ctx.sampleRate*.45);this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);let n=this.noiseBuf.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}}setMuted(e){this.muted=!!e,this.masterGain&&(this.masterGain.gain.value=this.muted?0:.42)}playGunshot(e,t=!1,n=0){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let i=Math.max(.04,1/(1+n*.035)),s=this.ctx.currentTime,o={qbz191:{freq:1050,punch:140,dur:.14,gain:.55},akm:{freq:720,punch:95,dur:.19,gain:.68},awm:{freq:520,punch:68,dur:.34,gain:.85},s12k:{freq:620,punch:80,dur:.24,gain:.78},mp5k:{freq:1450,punch:185,dur:.095,gain:.44}},a=o[e]||o.qbz191,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;let l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(a.freq*(t?1.18:1),s),l.Q.value=t?1.4:.85;let h=this.ctx.createGain();h.gain.setValueAtTime(.001,s),h.gain.exponentialRampToValueAtTime(a.gain*i,s+.004),h.gain.exponentialRampToValueAtTime(1e-4,s+a.dur*(t?1.45:1)),c.connect(l).connect(h).connect(this.masterGain),c.start(s),c.stop(s+a.dur*1.6);let u=this.ctx.createOscillator();u.type="triangle",u.frequency.setValueAtTime(a.punch,s),u.frequency.exponentialRampToValueAtTime(28,s+.09);let d=this.ctx.createGain();d.gain.setValueAtTime(a.gain*.72*i,s),d.gain.exponentialRampToValueAtTime(1e-4,s+.11),u.connect(d).connect(this.masterGain),u.start(s),u.stop(s+.12)}playHitConfirm(e=!1,t=!1){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i=this.ctx.createOscillator();i.type=e?"sine":"triangle",i.frequency.setValueAtTime(e?1680:980,n),i.frequency.exponentialRampToValueAtTime(e?2350:620,n+.07);let s=this.ctx.createGain();if(s.gain.setValueAtTime(.28,n),s.gain.exponentialRampToValueAtTime(1e-4,n+.085),i.connect(s).connect(this.masterGain),i.start(n),i.stop(n+.09),t){let o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(880,n+.05),o.frequency.setValueAtTime(1320,n+.11);let a=this.ctx.createGain();a.gain.setValueAtTime(.22,n+.05),a.gain.exponentialRampToValueAtTime(1e-4,n+.28),o.connect(a).connect(this.masterGain),o.start(n+.05),o.stop(n+.29)}}playExplosion(e=0){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let t=Math.max(.08,1/(1+e*.025)),n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(420,n),s.frequency.exponentialRampToValueAtTime(65,n+.42);let o=this.ctx.createGain();o.gain.setValueAtTime(.9*t,n),o.gain.exponentialRampToValueAtTime(1e-4,n+.45),i.connect(s).connect(o).connect(this.masterGain),i.start(n),i.stop(n+.46)}playFootstep(e="stone",t=4){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;let s=this.ctx.createBiquadFilter();s.type="lowpass";let o=e==="water"?2100:e==="grass"?1400:e==="wood"?880:620;s.frequency.value=o+Math.random()*180;let a=this.ctx.createGain(),c=Math.min(.18,.055*(t/3.5));a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(c,n+.008),a.gain.exponentialRampToValueAtTime(1e-4,n+.11),i.connect(s).connect(a).connect(this.masterGain),i.start(n),i.stop(n+.12)}playReload(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime;for(let[t,n]of[[0,620],[.24,920]]){let i=this.ctx.createOscillator();i.type="square",i.frequency.setValueAtTime(n,e+t);let s=this.ctx.createGain();s.gain.setValueAtTime(.08,e+t),s.gain.exponentialRampToValueAtTime(1e-4,e+t+.045),i.connect(s).connect(this.masterGain),i.start(e+t),i.stop(e+t+.05)}}};var cn={};function ui(r,e){if(typeof document>"u")return null;let t=document.createElement("canvas");return t.width=r,t.height=e,t}function Qn(r,e=1,t=1,n=!0){if(!r)return null;let i=new oi(r);return i.colorSpace=n?yt:Dn,i.wrapS=i.wrapT=xn,i.repeat.set(e,t),i.anisotropy=4,i.needsUpdate=!0,i}function Ja(){if(cn.ready)return cn;cn.ready=!0;let r=ui(256,256);if(r){let l=r.getContext("2d");l.fillStyle="#38444e",l.fillRect(0,0,256,256);for(let h=0;h<256;h+=4)for(let u=0;u<256;u+=4){let d=(u+h&4)===0;l.fillStyle=d?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.09)",l.fillRect(u,h,2,2)}l.strokeStyle="rgba(255,255,255,0.07)";for(let h=0;h<256;h+=16)l.beginPath(),l.moveTo(h,0),l.lineTo(h,256),l.stroke(),l.beginPath(),l.moveTo(0,h),l.lineTo(256,h),l.stroke();cn.nylon=Qn(r,3,3,!0),cn.nylonBump=Qn(r,3,3,!1)}let e=ui(256,256);if(e){let l=e.getContext("2d");l.fillStyle="#dce6f0",l.fillRect(0,0,256,256),l.fillStyle="#2d5582",l.fillRect(0,0,256,68),l.fillStyle="#477bb5",l.fillRect(0,68,256,16),l.fillStyle="#f2f5f7",l.fillRect(0,84,256,8);for(let h=0;h<256;h+=2)l.fillStyle=h%4===0?"rgba(0,0,0,0.04)":"rgba(255,255,255,0.04)",l.fillRect(0,h,256,1);cn.schoolCloth=Qn(e,1,1,!0)}let t=ui(256,256);if(t){let l=t.getContext("2d");l.fillStyle="#2b3138",l.fillRect(0,0,256,256);for(let h=0;h<900;h++){let u=h*53%256,d=36+h*19%30;l.fillStyle=`rgba(${d},${d+4},${d+9},0.45)`,l.fillRect(0,u,256,1)}cn.gunmetal=Qn(t,2,2,!0),cn.gunmetalBump=Qn(t,2,2,!1)}let n=ui(256,256);if(n){let l=n.getContext("2d");l.fillStyle="#6f4022",l.fillRect(0,0,256,256);for(let h=0;h<256;h++){let u=Math.sin(h*.14)*14+Math.cos(h*.05)*9;l.fillStyle=h%3===0?"rgba(42,19,8,0.34)":"rgba(154,96,52,0.22)",l.fillRect(0,h,256,1.5),h%14===0&&(l.strokeStyle="rgba(32,14,6,0.32)",l.beginPath(),l.moveTo(0,h),l.bezierCurveTo(85,h+u,170,h-u,256,h),l.stroke())}cn.walnut=Qn(n,2,1,!0)}let i=ui(256,256);if(i){let l=i.getContext("2d");l.fillStyle="#f2f5f7",l.fillRect(0,0,256,256),l.strokeStyle="#1f4f9c",l.lineWidth=4;for(let h=0;h<4;h++)for(let u=0;u<4;u++){let d=32+u*64+h%2*18,f=32+h*64;l.beginPath(),l.arc(d,f,16,.2,Math.PI*1.45),l.stroke(),l.beginPath(),l.arc(d+12,f+5,10,Math.PI*.8,Math.PI*2.1),l.stroke()}l.strokeStyle="#2b6cb0",l.lineWidth=6,l.strokeRect(4,4,248,248),cn.porcelain=Qn(i,2,2,!0)}let s=ui(256,256);if(s){let l=s.getContext("2d"),h=l.createRadialGradient(128,118,12,128,128,130);h.addColorStop(0,"#134e63"),h.addColorStop(.65,"#072230"),h.addColorStop(1,"#020b12"),l.fillStyle=h,l.fillRect(0,0,256,256),l.strokeStyle="#62f0ff",l.lineWidth=5,l.beginPath(),l.moveTo(36,118),l.quadraticCurveTo(128,42,220,118),l.quadraticCurveTo(128,192,36,118),l.stroke();let u=l.createRadialGradient(128,118,6,128,118,40);u.addColorStop(0,"#ffffff"),u.addColorStop(.28,"#4ef2ff"),u.addColorStop(.75,"#0e7fa3"),u.addColorStop(1,"rgba(14,127,163,0)"),l.fillStyle=u,l.beginPath(),l.arc(128,118,40,0,Math.PI*2),l.fill(),l.fillStyle="#04121b",l.beginPath(),l.arc(128,118,12,0,Math.PI*2),l.fill(),l.fillStyle="#9ef7ff",l.font="bold 20px monospace",l.fillText("SDZ-16:40  CH-013",28,224),l.fillStyle="rgba(0,0,0,0.34)";for(let d=0;d<256;d+=4)l.fillRect(0,d,256,2);cn.crtScreen=Qn(s,1,1,!0)}let o=ui(256,128);if(o){let l=o.getContext("2d"),h=l.createLinearGradient(0,0,0,128);h.addColorStop(0,"#3e7cc2"),h.addColorStop(.55,"#8ac6eb"),h.addColorStop(.85,"#ffe0b3"),h.addColorStop(1,"#5889b8"),l.fillStyle=h,l.fillRect(0,0,256,128),l.fillStyle="rgba(255,252,245,0.72)";for(let[u,d,f,m]of[[65,58,44,18],[132,46,56,20],[198,62,42,16]])l.beginPath(),l.ellipse(u,d,f,m,0,0,Math.PI*2),l.fill();l.fillStyle="rgba(56, 232, 255, 0.85)",l.font="bold 26px monospace",l.fillText("013 \xB7 16:40",54,108),cn.cloudVisor=Qn(o,1,1,!0)}let a=ui(256,256);if(a){let l=a.getContext("2d");l.fillStyle="#f6f1e4",l.fillRect(0,0,256,256),l.strokeStyle="#252930",l.lineWidth=10,l.beginPath(),l.arc(128,128,114,0,Math.PI*2),l.stroke(),l.fillStyle="#1a1e24",l.font="bold 24px serif",l.textAlign="center",l.textBaseline="middle";for(let h=1;h<=12;h++){let u=h/12*Math.PI*2-Math.PI/2;l.fillText(String(h),128+Math.cos(u)*86,128+Math.sin(u)*86)}l.fillStyle="#b4232c",l.font="bold 16px monospace",l.fillText("16:40 \xB7 SDZ",128,174),cn.clockFace=Qn(a,1,1,!0)}let c=ui(128,192);if(c){let l=c.getContext("2d");l.fillStyle="#f6f8fb",l.fillRect(0,0,128,192),l.fillStyle="#1b4f8c",l.fillRect(0,0,128,52),l.fillStyle="#ffffff",l.font="bold 18px sans-serif",l.fillText("\u7701\u4E39\u4E2D \xB7 SDZ",12,34),l.fillStyle="#38c7f5",l.fillRect(16,68,96,56),l.fillStyle="#0d2642",l.font="bold 28px monospace",l.fillText("013",38,106),l.fillStyle="#4a5568",l.font="13px monospace",l.fillText("16:40 PASS",20,152),l.fillStyle="#d4a63a",l.fillRect(16,166,36,14),cn.icCard=Qn(c,1,1,!0)}return cn}function up(r=30,e="#38e8ff"){let t=ui(128,64);if(!t)return{texture:null,update:()=>{}};let n=t.getContext("2d"),i=new oi(t);i.colorSpace=yt;let s=-999;function o(a,c=!1){a!==s&&(s=a,n.fillStyle="#06131c",n.fillRect(0,0,128,64),n.strokeStyle=c?"#ff4e38":e,n.lineWidth=3,n.strokeRect(3,3,122,58),n.fillStyle=c?"#ff644e":e,n.font="bold 38px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.max(0,a)).padStart(2,"0"),64,34),i.needsUpdate=!0)}return o(r,!1),{texture:i,update:o}}var mu=new Map;function Y_(r){r.updateMatrixWorld(!0);let e=new Map,t=[];r.traverse(i=>{i.isMesh&&i.geometry?.attributes?.position&&t.push(i)});for(let i of t){let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrixWorld),s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new rt(new Float32Array(s.attributes.position.count*2),2));for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a);let o=i.material.uuid;e.has(o)||e.set(o,{mat:i.material,geos:[]}),e.get(o).geos.push(s)}let n=new Oe;for(let i of e.values()){let s=jn(i.geos,!1);for(let o of i.geos)o.dispose();s&&(s.computeBoundingSphere(),n.add(new B(s,i.mat)))}return n}var ds={qbz191:{id:"qbz191",slot:1,name:"QBZ-191 \xB7 \u96E8\u540E\u665A\u6674 16:40",caliber:"5.56\xD745mm",category:"AR",damage:41,headMult:2.35,rpm:750,magSize:30,reserveMax:180,reloadTime:1.9,muzzleVel:880,gravityScale:1,spreadHip:.022,spreadStand:.0015,spreadMove:.024,spreadAds:.0012,moveSpeedMult:1,recoilPitch:.015,recoilYaw:.0044,auto:!0,optic:"4x",adsFov:32,pellets:1,bodyColor:2501942,accentColor:4945055,dreamStyle:"rain1640",lcdColor:"#38e8ff",laserColor:3735436},akm:{id:"akm",slot:2,name:"AKM \xB7 \u65E7\u6821\u949F\u58F0",caliber:"7.62\xD739mm",category:"AR",damage:49,headMult:2.95,rpm:600,magSize:30,reserveMax:150,reloadTime:2.25,muzzleVel:715,gravityScale:1.15,spreadHip:.027,spreadStand:.0019,spreadMove:.03,spreadAds:.0016,moveSpeedMult:.95,recoilPitch:.023,recoilYaw:.008,auto:!0,optic:"reddot",adsFov:52,pellets:1,bodyColor:2237480,accentColor:8867370,dreamStyle:"walnut",lcdColor:"#ffbe4f",laserColor:16728120},awm:{id:"awm",slot:3,name:"AWM \xB7 \u4E07\u91CC\u6F84\u6F88\u9752\u82B1",caliber:".300 Win Mag",category:"SR",damage:148,headMult:2.5,rpm:38,magSize:5,reserveMax:30,reloadTime:2.8,muzzleVel:960,gravityScale:.9,spreadHip:.052,spreadStand:.036,spreadMove:.048,spreadAds:18e-5,moveSpeedMult:.88,recoilPitch:.052,recoilYaw:.006,auto:!1,optic:"8x",adsFov:14,pellets:1,bodyColor:15134194,accentColor:1920399,dreamStyle:"porcelain",lcdColor:"#5ee8ff",laserColor:3725823},s12k:{id:"s12k",slot:4,name:"S12K \xB7 \u5FAE\u673A\u5BA4\u56DE\u54CD",caliber:"12 Gauge",category:"SG",damage:22,headMult:1.65,rpm:240,magSize:8,reserveMax:48,reloadTime:2.35,muzzleVel:420,gravityScale:1.4,spreadHip:.056,spreadStand:.04,spreadMove:.012,spreadAds:.032,moveSpeedMult:.96,recoilPitch:.044,recoilYaw:.014,auto:!1,optic:"holo",adsFov:56,pellets:9,bodyColor:13946556,accentColor:2765628,dreamStyle:"crt",lcdColor:"#38f2a8",laserColor:3732136},mp5k:{id:"mp5k",slot:5,name:"MP5K \xB7 \u5343\u79A7\u78C1\u5E26",caliber:"9\xD719mm",category:"SMG",damage:31,headMult:2,rpm:900,magSize:35,reserveMax:210,reloadTime:1.6,muzzleVel:480,gravityScale:1.25,spreadHip:.015,spreadStand:.0036,spreadMove:.0085,spreadAds:.0028,moveSpeedMult:1.12,recoilPitch:.01,recoilYaw:.005,auto:!0,optic:"holo",adsFov:54,pellets:1,bodyColor:2041134,accentColor:4545141,dreamStyle:"cassette",lcdColor:"#ff70c8",laserColor:3729663}},Lr=Object.values(ds),gu=[{id:"frag",name:"\u8109\u51B2\u7834\u7247\u96F7",color:16749624,fuse:2.3,radius:9.5,damage:115},{id:"smoke",name:"\u4F53\u79EF\u70DF\u96FE\u5F39",color:10467527,fuse:1.6,radius:6.5,damage:0},{id:"stun",name:"\u6218\u672F\u9707\u7206\u5F39",color:4581119,fuse:1.5,radius:8.5,damage:22}];function ja(r,e,t,n,i,s,o=!1){let a=t.clone().sub(e),c=a.length(),l=e.clone().add(t).multiplyScalar(.5),h=o?new Hn(n,Math.max(.02,c-n*1.4),6,10):new ze(n,i,c+.022,10),u=new B(h,s);return u.position.copy(l),u.quaternion.setFromUnitVectors(new R(0,1,0),a.normalize()),r.add(u),u}function Z_(r,e){let t=new Oe,n=new le({color:1711910,map:r.nylon||null,roughness:.58,metalness:.16}),i=new le({color:3488838,roughness:.3,metalness:.62}),s=new le({color:2509688,map:r.nylon||null,roughness:.72}),o=new le({color:13359334,map:r.schoolCloth||null,roughness:.78}),a=new Oe,c=e?.08:.115,l=new R(.014,-.082,c),h=new R(.055,-.132,c+.085),u=new R(.145,-.225,c+.275),d=new B(new ne(.056,.068,.066),n);d.position.copy(l),a.add(d);let f=new B(new ne(.06,.016,.022),i);f.position.set(.014,-.05,c-.02),a.add(f),ja(a,l,h,.032,.038,s,!1),ja(a,h,u,.038,.04,o,!0),t.add(a);let m=new Oe,x=e?-.14:-.25,g=new R(-.018,-.036,x),p=new R(-.082,-.095,x+.075),y=new R(-.225,-.235,x+.25),_=new B(new ne(.062,.044,.078),n);_.position.copy(g),m.add(_);for(let b=0;b<3;b++){let A=new B(new ne(.014,.036,.016),n);A.position.set(.022,-.02,x-.022+b*.02),m.add(A)}let v=new B(new Hn(.011,.034,4,8),n);v.rotation.z=Math.PI*.42,v.position.set(-.028,.008,x+.008),m.add(v);let E=new B(new ne(.014,.036,.056),i);return E.position.set(-.048,-.032,x),m.add(E),ja(m,g,p,.03,.036,s,!1),ja(m,p,y,.036,.039,o,!0),t.add(m),t}function Qa(r,e=!1){if(!e&&mu.has(r))return mu.get(r).clone();let t=ds[r]||ds.qbz191,n=Ja(),i=new Oe,s=new le({color:t.dreamStyle==="porcelain"?16777215:t.bodyColor,map:t.dreamStyle==="porcelain"?n.porcelain||null:n.gunmetal||null,bumpMap:n.gunmetalBump||null,bumpScale:.004,metalness:t.dreamStyle==="porcelain"?.14:.72,roughness:t.dreamStyle==="porcelain"?.18:.32}),o=new le({color:t.dreamStyle==="walnut"?16777215:t.accentColor,map:t.dreamStyle==="walnut"?n.walnut||null:t.dreamStyle==="porcelain"?n.porcelain||null:n.nylon||null,metalness:t.dreamStyle==="walnut"?.08:.35,roughness:t.dreamStyle==="walnut"?.44:.46}),a=new le({color:1448222,map:n.gunmetal||null,metalness:.86,roughness:.24}),c=new le({color:14923855,metalness:.88,roughness:.22}),l=new le({color:4909311,emissive:1811148,emissiveIntensity:.85,roughness:.08,metalness:.25}),h=new le({color:t.dreamStyle==="cassette"?3893398:1844267,transparent:!0,opacity:.52,roughness:.18,metalness:.15}),u=t.id==="awm",d=t.id==="mp5k",f=u?.54:d?.28:.4,m=u?.52:d?.17:.32,x=new B(new ne(.052,.048,f),s);x.position.set(0,.022,0),i.add(x);let g=new B(new ne(.046,.044,f*.86),a);g.position.set(0,-.022,f*.04),i.add(g);let p=new B(new ne(.052,.055,.095),s);p.position.set(0,-.048,-.05),i.add(p);let y=new B(new ne(.016,.022,.095),c);y.position.set(.026,.018,-.015),i.add(y);let _=new B(new ze(.006,.006,.036,8),a);_.rotation.z=Math.PI/2,_.position.set(.04,.02,-.045),i.add(_);let v=new B(new ne(.028,.008,f+m*.55),a);v.position.set(0,.049,-m*.22),i.add(v);let E=d?8:14;for(let ge=0;ge<E;ge++){let Pe=new B(new ne(.03,.006,.011),a);Pe.position.set(0,.054,f*.36-ge*.032),i.add(Pe)}let b=m*.72,A=new B(new ne(.05,.062,b),o);A.position.set(0,.008,-f*.5-b*.45),i.add(A);for(let ge=0;ge<4;ge++)for(let Pe of[-.026,.026]){let Re=new B(new ne(.004,.012,.026),a);Re.position.set(Pe,.01,-f*.5-.04-ge*(b*.21)),i.add(Re)}let I=new B(new ze(.007,.007,b*.9,8),a);I.rotation.x=Math.PI/2,I.position.set(0,.034,-f*.5-b*.45),i.add(I);let S=new B(new ze(.0105,.0125,m,12),a);S.rotation.x=Math.PI/2,S.position.set(0,.018,-f*.5-m*.55),i.add(S);let w=new B(new ne(.028,.042,.032),a);w.position.set(0,.024,-f*.5-b*.95),i.add(w);let L=-f*.5-m-.025,D=new B(new ze(.016,.015,u?.095:.058,12),a);D.rotation.x=Math.PI/2,D.position.set(0,.018,L),i.add(D);let U=new B(new Yt(.016,.0035,6,14),c);U.position.set(0,.018,L+.024),i.add(U);let N=d?.16:.25,W=new B(new ze(.018,.018,N,10),a);W.rotation.x=Math.PI/2,W.position.set(0,.008,f*.5+N*.45),i.add(W);let V=new B(new ne(.044,.092,N*.72),o);V.position.set(0,-.018,f*.5+N*.62),i.add(V);let Q=new B(new ne(.046,.105,.022),a);Q.position.set(0,-.02,f*.5+N),i.add(Q);let G=new B(new ne(.036,.115,.048),a);G.position.set(0,-.082,f*.24),G.rotation.x=.28,i.add(G);let se=new B(new ne(.018,.006,.068),a);se.position.set(0,-.062,f*.08),i.add(se);let re=new B(new ne(.008,.026,.008),c);re.position.set(0,-.048,f*.1),re.rotation.x=.25,i.add(re);let ie=u?.095:t.id==="s12k"?.175:.168,be=new Oe;be.position.set(0,-.105,-.05),be.rotation.x=t.id==="akm"?-.22:-.09;let Ge=new B(new ne(.032,ie,.06),h);be.add(Ge);let K=new B(new ne(.036,.014,.066),a);K.position.y=-ie*.5,be.add(K);for(let ge=0;ge<5;ge++){let Pe=new B(new ze(.0055,.0055,.046,6),c);Pe.rotation.x=Math.PI/2,Pe.position.set(ge%2===0?-.004:.004,ie*.34-ge*.022,0),be.add(Pe)}if(i.add(be),u||t.optic==="4x"){let ge=u?.31:.17,Pe=new B(new ze(.023,.02,ge,14),a);Pe.rotation.x=Math.PI/2,Pe.position.set(0,.08,-.03),i.add(Pe);let Re=new B(new ze(.029,.023,.055,14),a);Re.rotation.x=Math.PI/2,Re.position.set(0,.08,-.03-ge*.5),i.add(Re);for(let Et of[-.08,.02]){let qe=new B(new ne(.034,.034,.018),a);qe.position.set(0,.065,Et),i.add(qe)}let it=new B(new ze(.011,.011,.022,10),c);it.position.set(0,.106,-.03),i.add(it);let H=new B(new Fn(.02,12),l);H.position.set(0,.08,-.03+ge*.505),i.add(H)}else{let ge=new B(new ne(.044,.012,.074),a);ge.position.set(0,.056,-.02),i.add(ge);for(let H of[-.019,.019]){let Et=new B(new ne(.005,.036,.056),a);Et.position.set(H,.079,-.02),i.add(Et)}let Pe=new B(new ne(.044,.005,.056),a);Pe.position.set(0,.098,-.02),i.add(Pe);let Re=new B(new Kt(.034,.032),new Ke({color:6477567,transparent:!0,opacity:.14,side:dt,depthWrite:!1}));Re.position.set(0,.079,-.02),i.add(Re);let it=new B(new Fn(.0028,10),new Ke({color:16722731,side:dt}));it.position.set(0,.079,-.022),i.add(it)}let te=new B(new ne(.032,.024,.078),a);te.position.set(.034,.024,-f*.5-b*.65),i.add(te);let me=new B(new Fn(.006,8),new Ke({color:t.laserColor}));me.position.set(.038,.024,-f*.5-b*.65-.04),me.rotation.y=Math.PI,i.add(me);let oe=null,Ee=null,xe=null;if(e){oe=new B(new ze(.0014,.0014,28,6),new Ke({color:t.laserColor,transparent:!0,opacity:.34,depthWrite:!1})),oe.rotation.x=Math.PI/2,oe.position.set(.038,.024,-f*.5-b*.65-.04-28*.5),i.add(oe),Ee=up(t.magSize,t.lcdColor);let Pe=new B(new ne(.012,.034,.056),a);Pe.position.set(-.03,.026,.055),i.add(Pe);let Re=new B(new Kt(.048,.026),new Ke({map:Ee.texture||null}));Re.rotation.y=-Math.PI/2,Re.position.set(-.037,.026,.055),i.add(Re),xe=new Oe,xe.position.set(-.03,.008,-.1);let it=new B(new Yt(.008,.002,6,12),c);xe.add(it);let H=new B(new ne(.004,.044,.03),new le({map:n.icCard||null,emissive:1726080,emissiveIntensity:.35,roughness:.25}));H.position.set(-.004,-.03,0),xe.add(H),i.add(xe),i.add(Z_(n,d))}if(!e){let ge=Y_(i);return ge.userData={muzzleZ:L-.04},mu.set(r,ge),ge.clone()}return i.userData={muzzleZ:L-.04,bolt:y,boltRestZ:-.015,laserBeam:oe,ammoLCD:Ee,charmPivot:xe},i}function ec(r){r.updateMatrixWorld(!0);let e=new Map,t=[];for(let n of[...r.children]){if(!n.isMesh||!n.geometry?.attributes?.position)continue;let i=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();i.applyMatrix4(n.matrix),i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute("uv",new rt(new Float32Array(i.attributes.position.count*2),2));for(let o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&i.deleteAttribute(o);let s=n.material.uuid;e.has(s)||e.set(s,{mat:n.material,castShadow:n.castShadow,geos:[]}),e.get(s).geos.push(i),n.castShadow&&(e.get(s).castShadow=!0),t.push(n)}for(let n of t)r.remove(n);for(let n of e.values()){let i=jn(n.geos,!1);for(let o of n.geos)o.dispose();if(!i)continue;i.computeBoundingSphere();let s=new B(i,n.mat);s.castShadow=n.castShadow,r.add(s)}}var Hs={watcher:{id:"watcher",name:"\u5B88\u671B\u8005 \xB7 \u4E91\u5F71013",shortName:"\u5B88\u671B\u8005\xB7\u4E91\u5F71",skillId:"sonar",skillName:"\u58F0\u5450\u8109\u51B2\u626B\u63CF",cooldown:14,desc:"FAST\u9632\u5F39\u76D4 + \u6674\u7A7A\u4E91\u5F71013\u5168\u606F\u9762\u7F69 \xB7 \u91CA\u653E\u5168\u56FE\u58F0\u5450\u6CE2\u900F\u89C6\u6807\u7EA2\u654C\u519B\u4E0E\u9AD8\u4EF7\u503C\u7269\u8D44"},crt:{id:"crt",name:"\u65E7\u6821\u5E7F\u64AD\u5458 \xB7 CRT",shortName:"\u5E7F\u64AD\u5458\xB7CRT",skillId:"slide",skillName:"\u5916\u9AA8\u9ABC\u55B7\u5C04\u6ED1\u94F2",cooldown:8,desc:"1998\u590D\u53E4\u7C73\u767DCRT\u5FAE\u673A\u663E\u793A\u5668\u5934 + \u9752\u8272\u626B\u63CF\u7EBF\u68A6\u6838\u4E4B\u773C \xB7 \u7206\u53D1\u9AD8\u901F\u7A81\u51FB\u6ED1\u94F2"},porcelain:{id:"porcelain",name:"\u781A\u6C60\u5DE1\u793C\u8005 \xB7 \u9752\u82B1",shortName:"\u5DE1\u793C\u8005\xB7\u9752\u82B1",skillId:"nanoheal",skillName:"\u7EB3\u7C73\u533B\u7597\u70DF\u96FE",cooldown:16,desc:"\u9540\u94EC\u98DE\u884C\u62A4\u76EE\u955C + \u60AC\u6D6E\u9752\u82B1\u74F7\u533B\u7597\u65E0\u4EBA\u673A \xB7 \u91CA\u653E\u9752\u96FE\u77AC\u95F4\u6062\u590D\u751F\u547D\u3001\u62A4\u7532\u4E0E\u5168\u90E8\u4F4D\u5B8C\u6574\u5EA6"},lens:{id:"lens",name:"\u5FAE\u673A\u5BA4\u67B6\u6784\u5E08 \xB7 \u955C\u5934",shortName:"\u67B6\u6784\u5E08\xB7\u955C\u5934",skillId:"shield",skillName:"\u5168\u606F\u9632\u7206\u62A4\u76FE",cooldown:15,desc:"\u8001\u5F0F\u91D1\u5C5E\u5355\u53CD\u955C\u5934\u5934\u51A0 + \u673A\u68B0\u5916\u9AA8\u9ABC\u80CC\u67B6 \xB7 \u5C55\u5F00\u6B63\u9762\u9AD8\u80FD\u5149\u5B66\u9632\u7206\u76FE\u62B5\u6321\u6B63\u9762\u5F39\u96E8"}},ln=["watcher","crt","porcelain","lens"],fs=class{constructor(e={}){this.team=e.team||"alpha",this.role=e.role||"operator",this.operatorId=e.operatorId||(this.team==="alpha"?"watcher":"lens"),this.scale=this.role==="juggernaut"?1.38:this.role==="pouncer"?.94:1,this.root=new Oe,this.root.scale.setScalar(this.scale);let t=Ja(),n=this._palette(),i=new le({color:n.armor,map:t.nylon||null,bumpMap:t.nylonBump||null,bumpScale:.008,roughness:.56,metalness:.24}),s=new le({color:this.team==="synth"?n.cloth:16777215,map:this.team==="synth"?t.nylon||null:t.schoolCloth||null,roughness:.78,metalness:.04}),o=new le({color:n.pants,map:t.nylon||null,roughness:.82,metalness:.05}),a=new le({color:1777702,map:t.gunmetal||null,roughness:.44,metalness:.62}),c=new le({color:16777215,map:t.porcelain||null,roughness:.16,metalness:.08}),l=new le({color:14200408,roughness:.28,metalness:.84}),h=new le({color:n.visor,emissive:n.visor,emissiveIntensity:this.team==="synth"?1.9:.85,roughness:.14,metalness:.65});this._mats={armorMat:i,jacketMat:s,pantsMat:o,darkMat:a,porcelainMat:c,brassMat:l,visorMat:h},this._tex=t,this.hips=new Oe,this.hips.position.y=.92,this.root.add(this.hips);let u=new B(new Hn(.145,.1,6,12),o);u.rotation.z=Math.PI/2,u.scale.set(.85,1,.72),this.hips.add(u);let d=new B(new ze(.165,.168,.055,14),a);d.scale.set(1.12,1,.78),d.position.y=.05,this.hips.add(d);let f=new B(new ne(.065,.058,.03),l);f.position.set(0,.05,-.13),this.hips.add(f),this.torsoPivot=new Oe,this.torsoPivot.position.y=.08,this.hips.add(this.torsoPivot);let m=new B(new Hn(.168,.28,8,14),s);m.scale.set(1.12,1,.74),m.position.y=.25,m.castShadow=!0,this.torsoPivot.add(m);let x=new B(new Yt(.092,.026,8,16),s);x.rotation.x=Math.PI/2,x.position.set(0,.47,0),this.torsoPivot.add(x);let g=new B(new ne(.28,.31,.048),i);g.position.set(0,.27,-.125),g.castShadow=!0,this.torsoPivot.add(g);let p=new B(new ne(.27,.3,.048),i);p.position.set(0,.27,.125),this.torsoPivot.add(p);for(let N of[-.11,.11]){let W=new B(new ne(.055,.055,.28),i);W.position.set(N,.44,0),this.torsoPivot.add(W)}for(let N=-1;N<=1;N++){let W=new B(new ne(.068,.115,.048),a);W.position.set(N*.085,.18,-.16),this.torsoPivot.add(W);let V=new B(new ne(.064,.032,.054),i);V.position.set(N*.085,.23,-.162),this.torsoPivot.add(V)}let y=new B(new ne(.058,.085,.008),new le({map:t.icCard||null,roughness:.32,emissive:1460848,emissiveIntensity:.25}));y.position.set(.095,.33,-.156),y.rotation.z=-.12,this.torsoPivot.add(y);let _=new B(new ne(.14,.028,.295),h);_.position.set(0,.37,0),this.torsoPivot.add(_);let v=new B(new ne(.24,.3,.115),i);v.position.set(0,.26,.19),v.castShadow=!0,this.torsoPivot.add(v);let E=new B(new Kt(.11,.14),new le({map:t.icCard||null,emissive:1460848,emissiveIntensity:.35,roughness:.28}));E.position.set(0,.27,.252),this.torsoPivot.add(E);let b=new B(new ze(.005,.007,.4,6),a);b.position.set(.095,.54,.2),this.torsoPivot.add(b),ec(this.hips),ec(this.torsoPivot),this.headPivot=new Oe,this.headPivot.position.set(0,.49,0),this.torsoPivot.add(this.headPivot),this.animRefs={drone:null,halo:null,clockHour:null,clockMin:null,shield:null},this._buildDreamcoreHead(),this.leftArm=this._buildArm(-.235,.415,s,i,a),this.rightArm=this._buildArm(.235,.415,s,i,a),this.torsoPivot.add(this.leftArm,this.rightArm),this.weaponMount=new Oe,this.weaponMount.position.set(-.04,-.44,-.22),this.rightArm.add(this.weaponMount),this.weaponMesh=null,this.weaponId=null;let A=new Oe;A.position.set(-.02,.26,-.48);let I=new B(new ne(.76,1.18,.045),new le({color:3729663,emissive:1485014,emissiveIntensity:.9,transparent:!0,opacity:.34,roughness:.1})),S=new B(new ne(.8,.06,.06),a);S.position.y=.58;let w=S.clone();w.position.y=-.58,A.add(I,S,w),A.visible=!1,this.torsoPivot.add(A),this.animRefs.shield=A,this.leftLeg=this._buildLeg(-.102,o,a,i),this.rightLeg=this._buildLeg(.102,o,a,i),this.hips.add(this.leftLeg,this.rightLeg),this.chute=new Oe,this.chute.visible=!1;let L=new B(new Lt(2.6,16,8,0,Math.PI*2,0,Math.PI*.42),new le({color:n.chute,roughness:.72,side:dt}));L.scale.set(1.35,.65,.85),L.position.y=3.8,this.chute.add(L);for(let N of[-1.4,1.4])for(let W of[-.7,.7]){let V=new B(new ze(.01,.01,3,4),a);V.position.set(N*.5,2.3,W*.4),V.rotation.z=N*.26,V.rotation.x=-W*.14,this.chute.add(V)}this.root.add(this.chute);let D=new B(new Fn(.44,18),new Ke({color:0,transparent:!0,opacity:.34,depthWrite:!1}));D.rotation.x=-Math.PI/2,D.position.y=.024,this.root.add(D),this.shadowDisc=D;let U=new B(new Yt(.55,.032,6,24),new Ke({color:16726866,transparent:!0,opacity:.9,depthTest:!1}));U.rotation.x=Math.PI/2,U.position.y=1.05,U.renderOrder=999,U.visible=!1,this.root.add(U),this.sonarRing=U,this.team!=="synth"&&this.setWeapon(e.weaponId||"qbz191"),this.phase=Math.random()*6.28,this.timeAcc=Math.random()*10}_palette(){return this.team==="synth"?this.role==="juggernaut"?{armor:3093826,cloth:1974827,pants:1645860,visor:16762951,chute:3355443}:this.role==="pouncer"?{armor:4537177,cloth:2761784,pants:1907238,visor:13126655,chute:3355443}:this.role==="disruptor"?{armor:2902592,cloth:2043947,pants:1582112,visor:5173928,chute:3355443}:{armor:3951196,cloth:2765890,pants:2041134,visor:16740419,chute:3355443}:this.team==="bravo"?{armor:7562062,cloth:5064252,pants:3881010,visor:16755243,chute:12745528}:{armor:4083031,cloth:14477040,pants:3293780,visor:3729663,chute:2975882}}_buildDreamcoreHead(){for(;this.headPivot.children.length>0;)this.headPivot.remove(this.headPivot.children[0]);this.animRefs.drone=null,this.animRefs.halo=null,this.animRefs.clockHour=null,this.animRefs.clockMin=null;let{armorMat:e,darkMat:t,porcelainMat:n,brassMat:i,visorMat:s}=this._mats,o=this._tex,a=new B(new ze(.056,.068,.1,10),t);if(a.position.y=.04,this.headPivot.add(a),this.team==="synth"){if(this.role==="juggernaut"){let c=new B(new ze(.22,.22,.12,24),i);c.rotation.x=Math.PI/2,c.position.set(0,.22,0),c.castShadow=!0,this.headPivot.add(c);let l=new B(new Fn(.195,24),new le({map:o.clockFace||null,emissive:16770224,emissiveMap:o.clockFace||null,emissiveIntensity:.65,roughness:.25}));l.position.set(0,.22,-.064),l.rotation.y=Math.PI,this.headPivot.add(l);let h=new B(new ne(.016,.1,.012),t);h.position.set(0,.22,-.072);let u=new B(new ne(.011,.15,.012),new Ke({color:14231078}));u.position.set(0,.22,-.076),this.headPivot.add(h,u),this.animRefs.clockHour=h,this.animRefs.clockMin=u;let d=new B(new Yt(.32,.016,8,32),i);d.position.set(0,.26,.09),this.headPivot.add(d),this.animRefs.halo=d}else{let c=new B(new Lt(.122,16,12),t);c.position.y=.14,this.headPivot.add(c);let l=new B(new Lt(.128,16,12,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.68),new le({color:16250352,roughness:.16,metalness:.06}));l.rotation.y=-Math.PI/2,l.position.set(0,.14,-.015),this.headPivot.add(l);let h=new B(new ne(.14,.022,.02),s);h.position.set(0,.15,-.124),this.headPivot.add(h);let u=new B(new Yt(.17,.01,6,24),s);u.rotation.x=Math.PI/2,u.position.set(0,.3,0),this.headPivot.add(u),this.animRefs.halo=u}return}if(this.operatorId==="crt"){let c=new le({color:14275262,roughness:.52,metalness:.08}),l=new B(new ne(.285,.255,.24),c);l.position.set(0,.185,.01),l.castShadow=!0,this.headPivot.add(l);let h=new B(new ne(.21,.185,.12),c);h.position.set(0,.185,.17),this.headPivot.add(h);let u=new B(new Kt(.235,.195),new le({map:o.crtScreen||null,emissive:3729663,emissiveMap:o.crtScreen||null,emissiveIntensity:1.45,roughness:.12}));u.position.set(0,.19,-.114),u.rotation.y=Math.PI,this.headPivot.add(u);let d=new B(new Lt(.009,6,6),new Ke({color:3732136}));d.position.set(.105,.08,-.115),this.headPivot.add(d);for(let f of[-1,1]){let m=new B(new ze(.004,.006,.24,6),t);m.position.set(f*.07,.4,.02),m.rotation.z=-f*.42,this.headPivot.add(m)}}else if(this.operatorId==="porcelain"){let c=new B(new Lt(.138,18,14),n);c.position.y=.15,c.castShadow=!0,this.headPivot.add(c);let l=new B(new Lt(.132,16,12,-Math.PI*.42,Math.PI*.84,Math.PI*.26,Math.PI*.36),new le({color:12773119,metalness:.92,roughness:.08,emissive:1461362,emissiveIntensity:.35}));l.rotation.y=-Math.PI/2,l.position.set(0,.145,-.02),this.headPivot.add(l);let h=new Oe;h.position.set(-.38,.32,.06);let u=new B(new Lt(.085,14,12),n);h.add(u);let d=new B(new Yt(.115,.012,8,24),s);d.rotation.x=Math.PI/2,h.add(d);let f=new B(new Lt(.032,10,8),new Ke({color:3732136}));f.position.set(0,0,-.075),h.add(f),this.headPivot.add(h),this.animRefs.drone=h}else if(this.operatorId==="lens"){let c=new B(new ne(.22,.18,.16),t);c.position.set(0,.165,.02),c.castShadow=!0,this.headPivot.add(c);let l=new B(new ze(.04,.075,.065,4),t);l.rotation.y=Math.PI/4,l.position.set(0,.285,.01),this.headPivot.add(l);for(let u=0;u<3;u++){let d=new B(new ze(.078-u*.008,.082-u*.008,.045,18),u===1?i:t);d.rotation.x=Math.PI/2,d.position.set(0,.165,-.08-u*.038),this.headPivot.add(d)}let h=new B(new Fn(.056,16),new le({color:2555866,emissive:1758906,emissiveIntensity:1.5,metalness:.7,roughness:.08}));h.position.set(0,.165,-.18),h.rotation.y=Math.PI,this.headPivot.add(h)}else{let c=new B(new Lt(.118,16,12),t);c.position.y=.135,this.headPivot.add(c);let l=new B(new Lt(.138,18,12,0,Math.PI*2,0,Math.PI*.58),e);l.position.y=.15,l.castShadow=!0,this.headPivot.add(l);let h=new le({map:o.cloudVisor||null,emissive:8182015,emissiveMap:o.cloudVisor||null,emissiveIntensity:.95,roughness:.12,metalness:.35}),u=new B(new ze(.126,.122,.086,16,1,!0,-Math.PI*.36,Math.PI*.72),h);u.rotation.y=Math.PI,u.position.set(0,.135,-.008),this.headPivot.add(u);let d=new B(new ne(.048,.045,.036),t);d.position.set(0,.235,-.122),this.headPivot.add(d);for(let m of[-.135,.135]){let x=new B(new ze(.038,.038,.035,10),t);x.rotation.z=Math.PI/2,x.position.set(m,.13,0),this.headPivot.add(x)}let f=new B(new Yt(.16,.007,6,28),new Ke({color:6024959,transparent:!0,opacity:.65}));f.rotation.x=Math.PI/2,f.position.set(0,.31,0),this.headPivot.add(f),this.animRefs.halo=f}}setOperator(e){!Hs[e]||this.operatorId===e||(this.operatorId=e,this._buildDreamcoreHead())}setShieldVisible(e){this.animRefs.shield&&(this.animRefs.shield.visible=!!e)}setSonarHighlight(e){this.sonarRing&&(this.sonarRing.visible=!!e)}_buildArm(e,t,n,i,s){let o=new Oe;o.position.set(e,t,0);let a=new B(new Lt(.072,12,10),i);a.scale.set(1,.88,1.05),o.add(a);let c=new B(new Hn(.052,.21,6,10),n);c.position.y=-.15,c.castShadow=!0,o.add(c);let l=new B(new Lt(.052,8,8),i);l.position.y=-.28,o.add(l);let h=new B(new Hn(.044,.19,6,10),n);h.position.y=-.41,h.castShadow=!0,o.add(h);let u=new B(new ne(.068,.085,.08),s);return u.position.set(0,-.54,-.01),o.add(u),ec(o),o}_buildLeg(e,t,n,i){let s=new Oe;s.position.set(e,-.04,0);let o=new B(new Hn(.078,.28,6,12),t);o.position.y=-.21,o.castShadow=!0,s.add(o);let a=new B(new ne(.105,.11,.105),i);a.position.set(0,-.41,-.036),s.add(a);let c=new B(new Hn(.062,.28,6,10),t);c.position.y=-.6,c.castShadow=!0,s.add(c);let l=new B(new ne(.118,.125,.24),n);return l.position.set(0,-.82,-.04),s.add(l),ec(s),s}setWeapon(e){this.weaponId!==e&&(this.weaponMesh&&this.weaponMount.remove(this.weaponMesh),this.weaponId=e,this.weaponMesh=Qa(e,!1),this.weaponMount.add(this.weaponMesh))}updateAnimation(e,t){let n=t.speed||0,i=!!t.crouch,s=!!t.sliding,o=t.lean||0,a=t.pitch||0,c=!!t.seated,l=!!t.parachute,h=!!t.downed;if(this.timeAcc+=e,this.animRefs.drone&&(this.animRefs.drone.position.y=.32+Math.sin(this.timeAcc*2.8)*.055,this.animRefs.drone.rotation.y+=e*1.4),this.animRefs.halo&&(this.animRefs.halo.rotation.z+=e*.9),this.animRefs.clockHour&&this.animRefs.clockMin&&(this.animRefs.clockMin.rotation.z+=e*1.85,this.animRefs.clockHour.rotation.z+=e*.22),this.chute.visible=l,this.shadowDisc.visible=!c&&!l,c){this.hips.position.y=.62,this.torsoPivot.rotation.set(.08,0,0),this.leftLeg.rotation.x=-1.35,this.rightLeg.rotation.x=-1.35,this.leftArm.rotation.set(-.95,0,.15),this.rightArm.rotation.set(-.95,0,-.15);return}if(h){this.hips.position.y=.34,this.torsoPivot.rotation.set(-.7,0,.2),this.leftLeg.rotation.x=.9,this.rightLeg.rotation.x=.7,this.leftArm.rotation.set(-.5,0,.4),this.rightArm.rotation.set(-.5,0,-.4);return}if(s){this.hips.position.y=.44,this.torsoPivot.rotation.set(-.42,0,.1),this.leftLeg.rotation.x=-1.05,this.rightLeg.rotation.x=.55,this.rightArm.rotation.set(-1.1,0,-.06),this.leftArm.rotation.set(-1,.35,.18);return}this.phase+=e*(n>.3?Math.min(13,3.2+n*1.45):2);let u=Math.min(1,n/5.5),d=Math.sin(this.phase)*.78*u;if(this.hips.position.y=i?.64:.92+Math.abs(Math.cos(this.phase))*.035*u,this.torsoPivot.rotation.z=Se.lerp(this.torsoPivot.rotation.z,-o*.28,Math.min(1,e*12)),this.torsoPivot.rotation.x=i?.22:u*.09,this.headPivot.rotation.x=Se.clamp(a*.65,-.6,.6),this.leftLeg.rotation.x=l?.25:d,this.rightLeg.rotation.x=l?-.15:-d,this.team==="synth")this.leftArm.rotation.set(-.9+d*.6,0,.18),this.rightArm.rotation.set(-.9-d*.6,0,-.18);else{let f=Se.clamp(a,-.85,.85);this.rightArm.rotation.set(-1.35+f,0,-.06),this.leftArm.rotation.set(-1.25+f,.38,.16)}}};var ei=new R,ti=new R,tc=new R,xu=new R,yu={point:new R,normal:new R,distance:0,role:"stone"},nc=class{constructor(e,t,n,i,s,o){this.scene=e,this.camera=t,this.collider=n,this.vfx=i,this.audio=s,this.pond=o,this.inventory={};for(let a of Lr)this.inventory[a.id]={ammo:a.magSize,reserve:a.reserveMax,auto:a.auto};this.activeId="qbz191",this.lastWeaponId="awm",this.throwableIdx=0,this.throwableCounts={frag:3,smoke:3,stun:2},this.medkits=3,this.fireCooldown=0,this.reloading=!1,this.reloadTimer=0,this.recoilPitch=0,this.recoilYaw=0,this.spreadBloom=0,this.sprayCount=0,this.sprayResetTimer=0,this.laserEnabled=!0,this.inspectTimer=0,this.inspectDuration=3.2,this.drawTimer=0,this.drawDuration=.26,this.swayX=0,this.swayY=0,this.jumpOffset=0,this.jumpVel=0,this.walkPhase=0,this.wallPull=0,this.boltKick=0,this.charmSwing=0,this.projectiles=[],this.grenades=[],this.viewModelPivot=new Oe,this.viewModelPivot.position.set(.245,-.205,-.455),this.camera.add(this.viewModelPivot),this.viewMesh=null,this.kickZ=0,this.equip("qbz191")}get activeDef(){return ds[this.activeId]}get activeState(){return this.inventory[this.activeId]}get activeThrowable(){return gu[this.throwableIdx]}equip(e){ds[e]&&(this.activeId&&this.activeId!==e&&(this.lastWeaponId=this.activeId),this.activeId=e,this.reloading=!1,this.reloadTimer=0,this.inspectTimer=0,this.drawTimer=this.drawDuration,this.sprayCount=0,this.charmSwing=Math.min(.45,this.charmSwing+.3),this.viewMesh&&this.viewModelPivot.remove(this.viewMesh),this.viewMesh=Qa(e,!0),this.viewMesh.userData.laserBeam&&(this.viewMesh.userData.laserBeam.visible=this.laserEnabled),this._refreshLCD(),this.viewModelPivot.add(this.viewMesh))}quickSwitch(){let e=this.lastWeaponId&&this.lastWeaponId!==this.activeId?this.lastWeaponId:this.activeId==="qbz191"?"awm":"qbz191";return this.equip(e),this.activeDef}cycleWeapon(e=1){let n=(this.activeDef.slot-1+e+Lr.length)%Lr.length+1;return this.equipSlot(n),this.activeDef}addLookSway(e,t){this.swayX=Se.clamp(this.swayX-e*28e-5,-.036,.036),this.swayY=Se.clamp(this.swayY+t*24e-5,-.028,.028)}addJumpImpulse(e){this.jumpVel=Se.clamp(this.jumpVel+e*.14,-.45,.45)}getDynamicSpread(e=0,t=!0,n=!1,i=!1){let s=this.activeDef,o=i?s.spreadAds:s.spreadStand??s.spreadAds;if(n&&(o*=.68),e>1.5){let a=Math.min(1,(e-1.5)/3.8);o+=(s.spreadMove??.024)*a*(i?.55:1)}return t||(o+=s.category==="SMG"||s.category==="SG"?.018:.052),o+this.spreadBloom}_refreshLCD(){let e=this.viewMesh?.userData?.ammoLCD;if(!e)return;let t=this.activeState,n=this.activeDef;e.update(t.ammo,t.ammo<=Math.max(2,Math.ceil(n.magSize*.25)))}toggleLaser(){return this.laserEnabled=!this.laserEnabled,this.viewMesh?.userData?.laserBeam&&(this.viewMesh.userData.laserBeam.visible=this.laserEnabled),this.laserEnabled}startInspect(){return this.reloading?!1:(this.inspectTimer=this.inspectDuration,!0)}equipSlot(e){let t=Lr.find(n=>n.slot===e);t&&this.equip(t.id)}toggleFireMode(){return this.activeDef.auto?(this.activeState.auto=!this.activeState.auto,this.activeState.auto):!1}cycleThrowable(){return this.throwableIdx=(this.throwableIdx+1)%gu.length,this.activeThrowable}startReload(){let e=this.activeDef,t=this.activeState;return this.reloading||t.ammo>=e.magSize||t.reserve<=0?!1:(this.reloading=!0,this.inspectTimer=0,this.reloadTimer=e.reloadTime,this.audio?.playReload(),!0)}resupplyAll(){for(let e of Lr)this.inventory[e.id].ammo=e.magSize,this.inventory[e.id].reserve=e.reserveMax;this.throwableCounts.frag=Math.max(this.throwableCounts.frag,3),this.throwableCounts.smoke=Math.max(this.throwableCounts.smoke,3),this.throwableCounts.stun=Math.max(this.throwableCounts.stun,2),this.medkits=Math.max(this.medkits,3),this._refreshLCD()}fire(e,t,n={}){let i=this.activeDef,s=this.activeState;if(this.fireCooldown>0||this.reloading)return null;if(s.ammo<=0)return this.startReload(),null;this.inspectTimer=0,this.drawTimer=0,s.ammo--,this._refreshLCD(),this.fireCooldown=60/i.rpm;let o=!!n.ads,a=!!n.crouch,c=n.moveSpeed||0,l=n.grounded!==!1,h=this.getDynamicSpread(c,l,a,o),u=i.pellets||1,d=[];for(let E=0;E<u;E++){let b=(Math.random()-.5)*h*2,A=(Math.random()-.5)*h*2,I=(Math.random()-.5)*h*2,S=t.clone().add(new R(b,A,I)).normalize(),w={ownerId:n.ownerId||"local",team:n.team||"alpha",weaponId:i.id,damage:i.damage,headMult:i.headMult,gravity:9.81*i.gravityScale,pos:e.clone(),vel:S.multiplyScalar(i.muzzleVel),life:2.2};this.projectiles.push(w),d.push(w)}this.sprayCount++,this.sprayResetTimer=.3;let f=a?.72:1,m=o?.78:1,x=this.sprayCount,g=1,p=0;x<=2?(g=.58,p=(Math.random()-.5)*.25):x<=9?(g=1.02,p=.28+(Math.random()-.45)*.45):x<=16?(g=.32,p=-1.65+(Math.random()-.5)*.45):(g=.26,p=1.75+(Math.random()-.5)*.55);let y=i.recoilPitch*g*f*m,_=i.recoilYaw*p*f*m;this.recoilPitch+=y,this.recoilYaw+=_,this.spreadBloom=Math.min(.055,this.spreadBloom+(x<=2?.0018:o?.0028:.0062)*f),this.kickZ=Math.min(.095,this.kickZ+.046),this.boltKick=.075,this.charmSwing+=.35,this.vfx?.spawnMuzzleFlash(e),xu.crossVectors(t,new R(0,1,0)).normalize(),this.vfx?.spawnShellCasing(e.clone().addScaledVector(xu,.14),xu);let v=!!po(e.x,e.y,e.z);return this.audio?.playGunshot(i.id,v,0),{weaponId:i.id,pitchKick:y,yawKick:_,origin:e.clone(),dir:t.clone(),ammoLeft:s.ammo}}spawnExternalShot(e,t,n,i,s,o){let a=ds[n]||ds.qbz191,c=s.clone().normalize();if(this.projectiles.push({ownerId:e,team:t,weaponId:a.id,damage:a.damage*(t==="alpha"?.85:.42),headMult:a.headMult,gravity:9.81*a.gravityScale,pos:i.clone(),vel:c.multiplyScalar(a.muzzleVel*.78),life:1.8}),this.vfx?.spawnMuzzleFlash(i),o){let l=i.distanceTo(o);l<160&&this.audio?.playGunshot(a.id,!!po(i.x,i.y,i.z),l)}}throwGrenade(e,t,n="local",i="alpha"){let s=this.activeThrowable;if((this.throwableCounts[s.id]||0)<=0)return null;this.throwableCounts[s.id]--;let o=new B(new ze(.055,.055,.14,10),new le({color:s.color,metalness:.4,roughness:.4,emissive:s.color,emissiveIntensity:.35}));o.position.copy(e),this.scene.add(o);let a=t.clone().normalize().multiplyScalar(21.5);a.y+=5.2;let c={def:s,ownerId:n,team:i,pos:e.clone(),vel:a,fuse:s.fuse,mesh:o};return this.grenades.push(c),c}updateViewModel(e,t,n,i,s,o){let a=this.activeDef,c=n&&(a.optic==="4x"||a.optic==="8x");if(this.viewModelPivot.visible=t&&!o&&!c,!this.viewModelPivot.visible)return;this.kickZ=Se.lerp(this.kickZ,0,Math.min(1,e*18)),this.boltKick=Se.lerp(this.boltKick,0,Math.min(1,e*26)),this.charmSwing=Se.lerp(this.charmSwing,0,Math.min(1,e*6)),this.swayX=Se.lerp(this.swayX,0,Math.min(1,e*11)),this.swayY=Se.lerp(this.swayY,0,Math.min(1,e*11)),this.jumpVel+=-this.jumpOffset*130*e,this.jumpVel*=Math.exp(-13*e),this.jumpOffset=Se.clamp(this.jumpOffset+this.jumpVel*e,-.055,.055);let l=this.viewMesh?.userData;if(l?.bolt&&(l.bolt.position.z=l.boltRestZ+this.boltKick),l?.charmPivot){let v=performance.now()*.0055;l.charmPivot.rotation.z=Math.sin(v)*(.12+Math.min(.4,s*.06)+this.charmSwing),l.charmPivot.rotation.x=Math.cos(v*.8)*(.08+this.charmSwing*.6)}let h=n?.14:.245,u=n?-.165:-.205,d=(n?-.39:-.455)+this.kickZ,f=.012+this.kickZ*2.1,m=n?.022:.052,x=0;if(this.collider&&this.camera){this.camera.getWorldDirection(ti);let v=this.collider.raycastWorld(this.camera.position,ti,.85,yu),E=v?Math.max(0,.85-v.distance)*.42:0;this.wallPull=Se.lerp(this.wallPull,E,Math.min(1,e*16)),d+=this.wallPull*.65,f+=this.wallPull*.55}if(this.drawTimer>0){this.drawTimer=Math.max(0,this.drawTimer-e);let v=this.drawTimer/this.drawDuration,E=v*v;u-=E*.22,f-=E*.62,x+=E*.28}if(this.reloading){let v=1-Math.max(0,this.reloadTimer/a.reloadTime),E=Math.sin(v*Math.PI);u-=E*.14,f-=E*.55,x+=E*.35}else if(this.inspectTimer>0&&!n){this.inspectTimer=Math.max(0,this.inspectTimer-e);let v=1-this.inspectTimer/this.inspectDuration,E=Math.sin(v*Math.PI),b=Math.sin(v*Math.PI*2);h=Se.lerp(h,.02,E),u=Se.lerp(u,-.105,E),d=Se.lerp(d,-.32,E),m=E*.64+b*.14,x=E*-.18+b*.14,f=E*.14}let g=i?Math.min(1,s/5.4):0;g>.05&&(this.walkPhase+=e*(7.2+g*4.2));let p=(n?.0022:.0085)*g,y=Math.sin(this.walkPhase)*p,_=-Math.abs(Math.cos(this.walkPhase))*p*.72;this.viewModelPivot.position.x=Se.lerp(this.viewModelPivot.position.x,h+y+this.swayX,Math.min(1,e*16)),this.viewModelPivot.position.y=Se.lerp(this.viewModelPivot.position.y,u+_+this.swayY+this.jumpOffset,Math.min(1,e*16)),this.viewModelPivot.position.z=Se.lerp(this.viewModelPivot.position.z,d,Math.min(1,e*20)),this.viewModelPivot.rotation.x=Se.lerp(this.viewModelPivot.rotation.x,f+this.swayY*1.4,Math.min(1,e*16)),this.viewModelPivot.rotation.y=Se.lerp(this.viewModelPivot.rotation.y,m+this.swayX*1.8,Math.min(1,e*14)),this.viewModelPivot.rotation.z=Se.lerp(this.viewModelPivot.rotation.z,x-this.swayX*1.1,Math.min(1,e*14))}update(e,t,n,i){if(this.fireCooldown>0&&(this.fireCooldown=Math.max(0,this.fireCooldown-e)),this.sprayResetTimer>0&&(this.sprayResetTimer=Math.max(0,this.sprayResetTimer-e),this.sprayResetTimer===0&&(this.sprayCount=0)),this.spreadBloom=Math.max(0,this.spreadBloom-e*.068),this.recoilPitch=Se.lerp(this.recoilPitch,0,Math.min(1,e*12)),this.recoilYaw=Se.lerp(this.recoilYaw,0,Math.min(1,e*12)),this.reloading&&(this.reloadTimer-=e,this.reloadTimer<=0)){let s=this.activeDef,o=this.activeState,a=s.magSize-o.ammo,c=Math.min(a,o.reserve);o.ammo+=c,o.reserve-=c,this.reloading=!1,this._refreshLCD()}for(let s=this.projectiles.length-1;s>=0;s--){let o=this.projectiles[s];if(o.life-=e,o.life<=0){this.projectiles.splice(s,1);continue}ei.copy(o.pos),o.vel.y-=o.gravity*e,tc.copy(o.vel).multiplyScalar(e);let a=tc.length();if(a<1e-5)continue;ti.copy(tc).divideScalar(a);let c=this.collider.raycastWorld(ei,ti,a,yu),l=c?c.distance:a,h=null,u="torso",d=l;if(t)for(let f=0;f<t.length;f++){let m=t[f];if(!m.alive||m.id===o.ownerId||m.team===o.team&&o.team!=="ffa")continue;let x=m.scale||1,g=.44*x,p=m.pos.y,y=p+(m.crouch?1.25:1.78)*x,_=m.pos.x-ei.x,v=m.pos.z-ei.z,E=_*ti.x+v*ti.z;if(E<0||E>d)continue;let b=ei.x+ti.x*E,A=ei.y+ti.y*E,I=ei.z+ti.z*E;Math.hypot(b-m.pos.x,I-m.pos.z)<=g&&A>=p&&A<=y&&(d=E,h=m,u=A>=p+(m.crouch?.92:1.38)*x?"head":A<p+.72*x?"limb":"torso")}if(h){let f=ei.clone().addScaledVector(ti,d);this.vfx?.spawnTracer(ei,f,o.team==="alpha"?16770206:16743239),this.vfx?.spawnImpact(f,ti.clone().negate(),u==="head"?"shield":"armor"),n&&n({attackerId:o.ownerId,attackerTeam:o.team,target:h,weaponId:o.weaponId,zone:u,rawDamage:o.damage*(u==="head"?o.headMult:u==="limb"?.68:1),point:f}),this.projectiles.splice(s,1)}else c?(this.vfx?.spawnTracer(ei,c.point,o.team==="alpha"?16770206:16743239),this.vfx?.spawnImpact(c.point,c.normal,c.role),c.role==="water"&&this.pond?.addRipple(c.point.x,c.point.z,.7),this.projectiles.splice(s,1)):(o.pos.add(tc),Math.random()<.55&&this.vfx?.spawnTracer(ei,o.pos,o.team==="alpha"?16770206:16743239))}for(let s=this.grenades.length-1;s>=0;s--){let o=this.grenades[s];o.fuse-=e,o.vel.y-=9.81*e;let a=o.vel.clone().multiplyScalar(e),c=a.length();if(c>1e-4){let l=this.collider.raycastWorld(o.pos,a.clone().divideScalar(c),c+.08,yu);if(l){o.pos.copy(l.point).addScaledVector(l.normal,.08);let h=o.vel.dot(l.normal);o.vel.addScaledVector(l.normal,-1.55*h),o.vel.multiplyScalar(.68)}else o.pos.add(a)}o.mesh.position.copy(o.pos),o.mesh.rotation.x+=e*7,o.fuse<=0&&(this.scene.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),o.def.id==="smoke"?this.vfx?.spawnSmokeCloud(o.pos,14,14213091):(this.vfx?.spawnExplosion(o.pos,o.def.radius),this.audio?.playExplosion(o.pos.distanceTo(this.camera.position)),i&&i(o)),this.grenades.splice(s,1))}}};var dp={suv:{domain:"ground",name:"\u731B\u58EB CTV 4\xD74 \u6218\u672F\u7A81\u51FB\u8F66",maxSpeed:33,accel:17,turnRate:2.15,hp:650,camDist:7.4,camHeight:2.8},coupe:{domain:"ground",name:"\u730E\u5F71 GT \u9AD8\u901F\u5DE1\u903B\u8F7F\u8DD1",maxSpeed:45,accel:24,turnRate:2.45,hp:450,camDist:6.8,camHeight:2.3},boat:{domain:"water",name:"\u86DF\u9F99 RIB \u6218\u672F\u9AD8\u901F\u5FEB\u8247",maxSpeed:28,accel:15,turnRate:1.95,hp:420,camDist:8.2,camHeight:3},heli:{domain:"air",name:"\u8702\u9E1F MH-6 \u8F7B\u578B\u6218\u672F\u76F4\u5347\u673A",maxSpeed:52,accel:24,turnRate:1.9,hp:580,camDist:11.5,camHeight:4},vtol:{domain:"air",name:"\u82CD\u7A79 VTOL \u5782\u76F4\u8D77\u964D\u6218\u673A",maxSpeed:94,accel:44,turnRate:2.1,hp:720,camDist:14,camHeight:4.5},shuttle:{domain:"space",name:"\u5929\u68AD SSTO \u7A7A\u5929\u8F68\u9053\u7A7F\u68AD\u673A",maxSpeed:260,accel:120,turnRate:1.65,hp:1200,camDist:18.5,camHeight:5.8}};function $_(r){let e=new Oe,t=r==="suv"?3884091:r==="coupe"?2503234:r==="boat"?3621194:r==="heli"?2962490:r==="vtol"?4936540:15001838,n=new le({color:t,metalness:r==="coupe"||r==="shuttle"?.58:.35,roughness:r==="coupe"?.24:.42}),i=new le({color:1580064,metalness:.65,roughness:.48}),s=new le({color:1447705,roughness:.86,metalness:.05}),o=new le({color:1913149,metalness:.35,roughness:.14,transparent:!0,opacity:.72}),a=new le({color:16774619,emissive:16771509,emissiveIntensity:2.4}),c=new le({color:16722731,emissive:16719390,emissiveIntensity:2}),l=new Ke({color:4909311,transparent:!0,opacity:.82}),h={wheels:[],frontWheels:[],rotors:[],plumes:[],headlight:null},u=new Map,d=new Ie,f=new Gt,m=new R,x=new R,g=new yn,p=(y,_,v=[0,0,0],E=[0,0,0],b=[1,1,1])=>{let A=y.index?y.toNonIndexed():y.clone();y.dispose();for(let I of Object.keys(A.attributes))I!=="position"&&I!=="normal"&&A.deleteAttribute(I);A.attributes.normal||A.computeVertexNormals(),m.set(v[0],v[1],v[2]),g.set(E[0],E[1],E[2]),f.setFromEuler(g),x.set(b[0],b[1],b[2]),d.compose(m,f,x),A.applyMatrix4(d),u.has(_)||u.set(_,[]),u.get(_).push(A)};if(r==="suv"||r==="coupe"){let y=r==="suv",_=y?2.15:1.98,v=y?4.65:4.45,E=y?.92:.66;p(new ne(_,E,v),n,[0,y?.86:.62,0]),p(new ne(_*.88,y?.78:.56,v*(y?.54:.46)),o,[0,y?1.66:1.18,y?.22:.18]),p(new ne(_*.86,.08,v*(y?.52:.42)),n,[0,y?2.06:1.46,y?.22:.18]),p(new ne(_+.08,.3,.28),i,[0,y?.52:.38,-v*.5]);for(let w of[-.72,.72])p(new ne(.32,.14,.08),a,[w,y?.92:.68,-v*.5-.02]),p(new ne(.36,.12,.08),c,[w,y?.94:.68,v*.5+.02]);let b=new Ar(16773590,0,48,Math.PI*.28,.55,1.4);b.position.set(0,1,-v*.52),b.target.position.set(0,.3,-22),e.add(b,b.target),h.headlight=b;let A=y?.44:.36,I=y?.3:.26,S=new ze(A,A,I,14);S.rotateZ(Math.PI/2);for(let[w,L,D]of[[-1,-1.45,!0],[1,-1.45,!0],[-1,1.45,!1],[1,1.45,!1]]){let U=new Oe;U.position.set(w*(_*.5+.03),A,L);let N=new B(S,s);N.castShadow=!0,U.add(N),e.add(U),h.wheels.push(N),D&&h.frontWheels.push(U)}}else if(r==="boat"){p(new ne(2.4,.62,5.4),n,[0,.25,0]),p(new Sr(1.22,1.9,4),n,[0,.32,-3.5],[-Math.PI/2,Math.PI/4,0],[1.38,1,.46]);for(let y of[-1.22,1.22])p(new ze(.28,.28,5.2,10),i,[y,.46,0],[Math.PI/2,0,0]);p(new ne(1.1,.95,.85),i,[0,.85,-.35]),p(new ne(1.06,.55,.08),o,[0,1.45,-.68],[-.35,0,0]),p(new ne(.42,.82,.55),i,[0,.48,2.85])}else if(r==="heli"){p(new Lt(1.35,16,12),n,[0,1.48,0],[0,0,0],[.86,.9,1.55]),p(new Lt(1.18,14,10),o,[0,1.56,-.78],[0,0,0],[.84,.78,1.15]),p(new ze(.14,.32,4.6,10),n,[0,1.58,3.3],[Math.PI/2,0,0]),p(new ne(.12,1.35,.65),n,[0,1.95,5.45]);for(let A of[-.95,.95])p(new ze(.06,.06,3.6,8),i,[A,.14,0],[Math.PI/2,0,0]),p(new ze(.18,.18,1.35,10),i,[A*1.28,1.05,-.2],[Math.PI/2,0,0]);p(new ze(.11,.14,.85,8),i,[0,2.75,.1]);let y=new Oe;y.position.set(0,3.15,.1);let _=[];for(let A=0;A<4;A++){let I=new ne(7.8,.04,.24).toNonIndexed();I.rotateY(A*Math.PI/4),_.push(I)}let v=jn(_,!1);for(let A of _)A.dispose();y.add(new B(v,i));let E=new B(new Fn(3.9,24),new Ke({color:1909286,transparent:!0,opacity:.18,side:dt,depthWrite:!1}));E.rotation.x=-Math.PI/2,y.add(E),e.add(y),h.rotors.push(y);let b=new B(new ne(.05,1.45,.14),i);b.position.set(.24,2.05,5.55),e.add(b),h.rotors.push(b)}else if(r==="vtol"||r==="shuttle"){let y=r==="shuttle",_=y?1.38:1;p(new ze(.82*_,1.22*_,9.2*_,14),n,[0,1.55*_,0],[Math.PI/2,0,0]),p(new Sr(.82*_,3.2*_,14),y?i:n,[0,1.55*_,-6.2*_],[-Math.PI/2,0,0]),p(new Lt(.82*_,12,10),o,[0,2.15*_,-2.8*_],[0,0,0],[.9,.62,2.1]),p(new ne(8.8*_,.22*_,4.2*_),y?i:n,[0,1.25*_,1.2*_]);for(let v of[-1,1]){p(new ne(.18*_,2.1*_,1.8*_),n,[v*2.2*_,2.35*_,3.5*_],[0,0,-v*.22]),p(new ze(.45*_,.56*_,1.1*_,12),i,[v*.72*_,1.45*_,4.9*_],[Math.PI/2,0,0]);let E=new B(new Sr(.48*_,4.5*_,10),l);E.rotation.x=Math.PI/2,E.position.set(v*.72*_,1.45*_,7.3*_),E.visible=!1,e.add(E),h.plumes.push(E)}y&&p(new ne(2.6,.18,12.2),i,[0,.88,.2])}for(let[y,_]of u){if(!_.length)continue;let v=jn(_,!1);for(let b of _)b.dispose();if(!v)continue;v.computeBoundingSphere();let E=new B(v,y);E.castShadow=!y.transparent,E.receiveShadow=!0,e.add(E)}return{group:e,refs:h}}var ic=class{constructor(e,t,n,i){this.scene=e,this.collider=t,this.pond=n,this.vfx=i,this.vehicles=[],this.nextId=1}spawnDefaults(){this.spawn("suv",Je(123.5,362,.12),Math.PI),this.spawn("suv",Je(143.5,188,.12),0),this.spawn("coupe",Je(138,294,.12),Math.PI),this.spawn("coupe",new R(-28,-.55,214),Math.PI*.5),this.spawn("suv",new R(-6,-.55,-256),-Math.PI*.5),this.spawn("boat",Je(112.5,274,It),.28),this.spawn("boat",Je(105,296,It),-.45),this.spawn("boat",new R(-296,It,130),Math.PI*.5),this.spawn("boat",new R(-310,It,-40),Math.PI*.35),this.spawn("heli",Je(192,152,.15),-Math.PI*.5),this.spawn("heli",Je(131.5,108,11.24),0),this.spawn("heli",new R(365,5.82,-20),Math.PI*.5),this.spawn("vtol",Je(192,198,.15),0),this.spawn("shuttle",Je(192,102,.18),0)}spawn(e,t,n=0){let i=dp[e]||dp.suv,{group:s,refs:o}=$_(e),a=t.clone();if(i.domain==="water")a.y=It;else if(this.collider){let l=this.collider.floorAt(a.x,a.z,a.y+1.5,a.y-2);l!==null&&(a.y=l+.04)}s.position.copy(a),s.rotation.y=n,this.scene.add(s);let c={id:`veh_${this.nextId++}`,type:e,domain:i.domain,spec:i,group:s,refs:o,pos:a,vel:new R,yaw:n,pitch:0,roll:0,speed:0,hp:i.hp,maxHp:i.hp,driverId:null,headlightsOn:!1,wakeTimer:0};return this.vehicles.push(c),c}findNearest(e,t=7.5){let n=null,i=t;for(let s of this.vehicles){let o=s.pos.distanceTo(e);o<i&&(i=o,n=s)}return n}findByType(e){return this.vehicles.find(t=>t.type===e)||null}toggleHeadlights(e){e?.refs?.headlight&&(e.headlightsOn=!e.headlightsOn,e.refs.headlight.intensity=e.headlightsOn?38:0)}update(e,t,n,i=null){for(let s of this.vehicles){let o=s===t&&n;i&&(s.group.visible=s===t||s.pos.distanceToSquared(i)<340*340);let a=o?n.forward-n.backward:0,c=o?n.left-n.right:0,l=o?n.up-n.down:0,h=o&&n.boost?1.45:1;if(s.domain==="ground"){let u=a*s.spec.accel*h;s.speed+=u*e;let d=o&&n.handbrake?5.5:a===0?2.6:.7;if(s.speed*=Math.max(0,1-d*e),s.speed=Se.clamp(s.speed,-s.spec.maxSpeed*.4,s.spec.maxSpeed*h),Math.abs(s.speed)>.25){let y=s.speed>=0?1:-1;s.yaw+=c*s.spec.turnRate*y*Math.min(1,Math.abs(s.speed)/6)*e}let f=-Math.sin(s.yaw),m=-Math.cos(s.yaw),x=Se.clamp(s.pos.x+f*s.speed*e,-os+10,os-10),g=Se.clamp(s.pos.z+m*s.speed*e,-os+10,os-10);if(!this.collider?.blocked(x,s.pos.y+.15,g,1.8,1.15)&&!as(x,g)){s.pos.x=x,s.pos.z=g;let y=this.collider?.floorAt(x,g,s.pos.y+.85,s.pos.y-1.4);y!==null&&(s.pos.y=Se.lerp(s.pos.y,y+.03,Math.min(1,e*14)))}else s.speed*=-.25;s.pitch=Se.lerp(s.pitch,-a*.035,Math.min(1,e*8)),s.roll=Se.lerp(s.roll,c*Math.min(1,Math.abs(s.speed)/14)*.06,Math.min(1,e*8));for(let y of s.refs.wheels)y.rotation.x-=s.speed*e/.4;for(let y of s.refs.frontWheels)y.rotation.y=Se.lerp(y.rotation.y,c*.45,Math.min(1,e*12))}else if(s.domain==="water"){s.speed+=a*s.spec.accel*h*e,s.speed*=Math.max(0,1-1.45*e),s.speed=Se.clamp(s.speed,-8,s.spec.maxSpeed*h),s.yaw+=c*s.spec.turnRate*(.35+.65*Math.min(1,Math.abs(s.speed)/6))*e;let u=Ds(s.pos.x,s.pos.z)?Nt:vn,d=-Math.sin(s.yaw),f=-Math.cos(s.yaw),m=Se.clamp(s.pos.x+d*s.speed*e,u.minX+4,u.maxX-4),x=Se.clamp(s.pos.z+f*s.speed*e,u.minZ+4,u.maxZ-4);this.collider?.blocked(m,It+.35,x,1.2,1.35)?s.speed*=-.3:(s.pos.x=m,s.pos.z=x);let p=performance.now()*.0022;s.pos.y=It+Math.sin(p+s.pos.x*.25)*.065,s.pitch=Se.lerp(s.pitch,Math.max(0,s.speed/s.spec.maxSpeed)*.14,Math.min(1,e*6)),s.roll=Se.lerp(s.roll,-c*Math.min(1,Math.abs(s.speed)/10)*.16,Math.min(1,e*6)),Math.abs(s.speed)>1.5&&(s.wakeTimer-=e,s.wakeTimer<=0&&(this.pond?.addRipple(s.pos.x-d*2.5,s.pos.z-f*2.5,Math.min(1.4,Math.abs(s.speed)/10)),s.wakeTimer=.26))}else if(s.domain==="air"||s.domain==="space"){let u=s.domain==="space",d=u&&s.pos.y>Cr,f=o?n.yawLeft-n.yawRight+c*.65:0;s.yaw+=f*s.spec.turnRate*e;let m=-Math.sin(s.yaw),x=-Math.cos(s.yaw),g=Math.cos(s.yaw),p=-Math.sin(s.yaw),y=a*s.spec.accel*h,_=o?(n.strafeRight-n.strafeLeft)*s.spec.accel*.55:0,v=o?l*(u?h>1?140:75:24)*(s.type==="vtol"?1.4:1):0;s.vel.x+=(m*y+g*_)*e,s.vel.z+=(x*y+p*_)*e,s.vel.y+=v*e;let E=d?.45:o?1.5:2.8;s.vel.multiplyScalar(Math.max(0,1-E*e)),!o&&!d&&(s.vel.y-=9.81*e);let b=s.spec.maxSpeed*h;s.vel.length()>b&&s.vel.setLength(b),s.pos.addScaledVector(s.vel,e),s.pos.y=Math.min(rs+450,s.pos.y);let A=this.collider?.floorAt(s.pos.x,s.pos.z,s.pos.y+1.2,-1.6)??-.78;s.pos.y<A+.08&&(s.pos.y=A+.08,s.vel.y<0&&(s.vel.y=0),s.vel.x*=.82,s.vel.z*=.82),s.speed=s.vel.length();let I=o?-a*(u?.42:.24)+(u&&l>0?.35:0):0,S=o?c*.28:0;s.pitch=Se.lerp(s.pitch,I,Math.min(1,e*6)),s.roll=Se.lerp(s.roll,S,Math.min(1,e*6));for(let L=0;L<s.refs.rotors.length;L++){let D=o||s.pos.y>A+.5?28:2.5;L===0?s.refs.rotors[L].rotation.y+=D*e:s.refs.rotors[L].rotation.x+=D*1.4*e}let w=o&&(Math.abs(a)>.1||l>.1||h>1);for(let L of s.refs.plumes)L.visible=w,w&&L.scale.set(1,.75+Math.random()*.65,1)}s.group.position.copy(s.pos),s.group.rotation.set(s.pitch,s.yaw,s.roll,"YXZ")}}};var vt=new R,Ni=new R,K_={point:new R,normal:new R,distance:0,role:"stone"},fp=["qbz191","akm","mp5k","s12k","awm"],vu={recruit:{acc:.14,react:1.15,speed:3.7,hpMult:.8},standard:{acc:.08,react:.72,speed:4.5,hpMult:1},ace:{acc:.04,react:.42,speed:5.3,hpMult:1.25}},Dr=[{name:"\u66FC\u5FB7\u5C14 \xB7 16:40\u9608\u9650\u78C1\u82AF",rarity:"red",value:188e3,weight:4},{name:"\u7701\u4E39\u4E2D\u767E\u5E74\u91D1\u949F\u5FAE\u7F29\u5EA7",rarity:"gold",value:72e3,weight:10},{name:"\u6587\u660C\u9752\u82B1\u74F7\u7EB3\u7C73\u533B\u7597\u6838",rarity:"gold",value:58e3,weight:12},{name:"1998\u590D\u53E4CRT\u663E\u50CF\u4E3B\u677F",rarity:"purple",value:26500,weight:20},{name:"\u9AD8\u4E09(013)\u7EDD\u7248\u91D1\u58A8\u5BC6\u5377",rarity:"purple",value:19800,weight:22},{name:"\u5FAE\u673A\u5BA4\u5149\u5B66\u5355\u53CD\u955C\u5934\u7EC4",rarity:"blue",value:11200,weight:32},{name:"\u7701\u4E39\u4E2D\u7279\u52E4\u52A0\u5BC6IC\u5361",rarity:"blue",value:8600,weight:35},{name:"\u519B\u89C4 5.56 \u7A7F\u7532\u5F39\u76D2",rarity:"green",value:4200,weight:45},{name:"\u6218\u672F\u7EB3\u7C73\u4FEE\u590D\u51DD\u80F6",rarity:"green",value:3600,weight:45}];function J_(r=!1){let e=r?4:3,t=[],n=Dr.reduce((i,s)=>i+s.weight,0);for(let i=0;i<e;i++){if(r&&i===0){let a=Math.random()<.45?Dr[0]:Dr[1+(Math.random()<.5?0:1)];t.push({...a,taken:!1});continue}let s=Math.random()*n,o=Dr[Dr.length-1];for(let a of Dr)if(s-=a.weight,s<=0){o=a;break}t.push({...o,taken:!1})}return t}var sc=class{constructor(e,t,n,i,s){this.scene=e,this.collider=t,this.weaponSys=n,this.vfx=i,this.audio=s,this.mode="hazard",this.botCount=14,this.difficulty="standard",this.bots=[],this.nextBotId=1,this.soundEvents=[],this.wantedLevel=0,this.wantedScore=0,this.stuntRings=[],this.ringsCleared=0,this.zoneCenter=Je(126,200,0),this.zoneRadius=260,this.zoneTargetRadius=260,this.zonePhase=1,this.zoneTimer=35,this.zoneMesh=this._buildBlueZoneMesh(),this.scene.add(this.zoneMesh),this.airdrops=[],this.matchVictory=!1,this.pveWave=1,this.pveRemaining=0,this.pveSpawnTimer=0,this.pveExtracted=!1,this.lootBoxes=[],this.extractionZones=[],this.bagValue=0,this.bagItems=[],this.extractProgress=0,this.extractActiveZone=null,this.hazardExtracted=!1,this.sectors=[],this.alphaTickets=300,this.bravoTickets=300,this._ticketBleedAcc=0,this.extractionBeacon=this._buildExtractionBeacon(Je(128,108,11.22),"\u6210\u8FBE\u697C4F\u4E1C\u8349\u576A\u505C\u673A\u576A"),this.extractionBeacon.group.visible=!1,this.scene.add(this.extractionBeacon.group),this.waypoints=cs.map(o=>({id:o.id,name:o.name,pos:Je(o.x,o.y,o.z),indoor:!!o.indoor,outer:!!o.outer}))}emitSound(e,t="fire"){e&&(this.soundEvents.length>36&&this.soundEvents.shift(),this.soundEvents.push({x:e.x,z:e.z,kind:t,life:t==="fire"?1.8:1.1}))}_buildBlueZoneMesh(){let e=new ze(1,1,160,48,1,!0),t=new Ke({color:2529791,transparent:!0,opacity:.22,side:dt,depthWrite:!1}),n=new B(e,t);return n.position.y=75,n.visible=!1,n}_buildExtractionBeacon(e,t){let n=new Oe,i=new B(new ze(1.8,2.4,72,16,1,!0),new Ke({color:3732136,transparent:!0,opacity:.22,side:dt,depthWrite:!1}));i.position.y=36,n.add(i);let s=new B(new Is(3.2,4,28),new Ke({color:3732136,side:dt}));s.rotation.x=-Math.PI/2,s.position.y=.08,n.add(s);let o=this.collider?this.collider.spawn(e.x,e.z,e.y):e.clone();return n.position.copy(o),{group:n,pos:o,label:t,smokeCd:0}}_buildLootCrate(e,t,n){let i=new Oe,s=this.collider?this.collider.spawn(e.x,e.z,e.y):e.clone();i.position.copy(s),this._lootShared||(this._lootShared={bodyGeo:new ne(1.12,.56,.68),stripGeo:new ne(1.18,.08,.74),beaconGeo:new Ia(.18,0),vaultBodyMat:new le({color:1977405,roughness:.42,metalness:.48}),stdBodyMat:new le({color:2898742,roughness:.42,metalness:.45}),vaultGlowMat:new le({color:16762941,emissive:16762941,emissiveIntensity:2}),stdGlowMat:new le({color:3729663,emissive:3729663,emissiveIntensity:2}),vaultBeaconMat:new Ke({color:16762941,transparent:!0,opacity:.85}),stdBeaconMat:new Ke({color:3729663,transparent:!0,opacity:.85})});let o=this._lootShared,a=new B(o.bodyGeo,n?o.vaultBodyMat:o.stdBodyMat);a.position.y=.28,a.castShadow=!0,i.add(a);let c=new B(o.stripGeo,n?o.vaultGlowMat:o.stdGlowMat);c.position.y=.54,i.add(c);let l=new B(o.beaconGeo,n?o.vaultBeaconMat:o.stdBeaconMat);return l.position.y=1.15,i.add(l),this.scene.add(i),{id:`loot_${this.lootBoxes.length+1}`,label:t,isVault:n,pos:s,group:i,beacon:l,items:J_(n),opened:!1}}_buildHavocSector(e,t,n,i="neutral"){let s=new Oe,o=this.collider?this.collider.spawn(n.x,n.z,n.y):n.clone();s.position.copy(o);let a=new B(new ze(.12,.16,16,8),new le({color:2501942,metalness:.7,roughness:.35}));a.position.y=8,s.add(a);let c=new le({color:i==="alpha"?3729663:i==="bravo"?16731704:13687008,emissive:i==="alpha"?1413045:i==="bravo"?11020312:3359061,emissiveIntensity:.9,side:dt}),l=new B(new ne(3.8,2.2,.08),c);l.position.set(1.9,14.2,0),s.add(l);let h=new Ke({color:c.color.getHex(),transparent:!0,opacity:.55,side:dt}),u=new B(new Is(13.5,14.5,36),h);return u.rotation.x=-Math.PI/2,u.position.y=.12,s.add(u),this.scene.add(s),{code:e,name:t,pos:o,group:s,flag:l,flagMat:c,ringMat:h,owner:i,progress:i==="alpha"?100:i==="bravo"?-100:0}}clearAll(){for(let e of this.bots)this.scene.remove(e.avatar.root);this.bots=[];for(let e of this.airdrops)this.scene.remove(e.group);this.airdrops=[];for(let e of this.stuntRings)this.scene.remove(e.mesh);this.stuntRings=[];for(let e of this.lootBoxes)this.scene.remove(e.group);this.lootBoxes=[];for(let e of this.extractionZones)this.scene.remove(e.group);this.extractionZones=[];for(let e of this.sectors)this.scene.remove(e.group);this.sectors=[],this.zoneMesh.visible=!1,this.extractionBeacon.group.visible=!1,this.matchVictory=!1,this.pveExtracted=!1,this.hazardExtracted=!1,this.extractProgress=0,this.extractActiveZone=null}configureMode(e,t=this.botCount,n=this.difficulty,i=null){if(this.clearAll(),this.mode=e,this.botCount=Math.max(0,Math.min(28,Number(t)||0)),this.difficulty=vu[n]?n:"standard",this.wantedLevel=0,this.wantedScore=0,this.ringsCleared=0,this.bagValue=0,this.bagItems=[],this.alphaTickets=300,this.bravoTickets=300,e==="hazard"){let s=new Set(["chengda_4f","gym_stage","wenchang_atrium","laixiu_3f","outer_freight","outer_helipad"]),o=this.waypoints.slice(0,24);for(let l=0;l<o.length;l++){let h=o[l],u=s.has(h.id),d=l*1.618*Math.PI,f=h.pos.clone().add(new R(Math.cos(d)*3.4,0,Math.sin(d)*3.4));this.lootBoxes.push(this._buildLootCrate(f,`${h.name} \xB7 ${u?"\u4FDD\u9669\u7BB1":"\u7269\u8D44\u7BB1"}`,u))}let a=[{pos:Je(128,108,11.22),label:"\u64A4\u79BB\u70B91 \xB7 \u6210\u8FBE\u697C4F\u4E1C\u8349\u576A\u505C\u673A\u576A"},{pos:new R(-10,-.52,-328),label:"\u64A4\u79BB\u70B92 \xB7 \u5317\u73AF\u8FD0\u6CB3\u8D27\u8FD0\u7AD9"},{pos:new R(-266,-.45,130),label:"\u64A4\u79BB\u70B93 \xB7 \u7EC3\u6E56\u6E7F\u5730\u5FEB\u8247\u7801\u5934"}];for(let l of a){let h=this._buildExtractionBeacon(l.pos,l.label);this.scene.add(h.group),this.extractionZones.push(h)}let c=Math.max(6,this.botCount);for(let l=0;l<c;l++)this._spawnBot({team:"bravo",role:"operator",operatorId:ln[l%ln.length],stopIdx:(l*2+3)%this.waypoints.length});this._spawnBot({team:"synth",role:"juggernaut",name:"\u9006\u65F6\u6302\u949F\u5DE8\u50CF \xB7 \u4F53\u80B2\u9986\u9996\u9886",customPos:Je(277.3,160.7,5.75)}),this._spawnBot({team:"synth",role:"juggernaut",name:"\u9006\u65F6\u6302\u949F\u5DE8\u50CF \xB7 013\u5B88\u536B",customPos:Je(122,102,11.25)})}else if(e==="havoc"){let s=[["A","\u65B0\u6C11\u897F\u8DEF \xB7 \u7701\u4E39\u4E2D\u5357\u95E8",Je(122,385,.12),"alpha"],["B","\u781A\u6C60\u53CC\u6865 \xB7 \u6765\u79C0\u697C\u5E7F\u573A",Je(116,236,.12),"neutral"],["C","\u4F53\u80B2\u9986 \xB7 \u7530\u5F84\u573A\u6838\u5FC3\u533A",Je(212,168,.14),"neutral"],["D","\u5317\u73AF\u8FD0\u6CB3 \xB7 \u8D27\u8FD0\u96C6\u88C5\u7BB1\u533A",new R(-10,-.52,-335),"bravo"],["E","\u4E1C\u73AF\u9AD8\u67B6 \xB7 \u4E39\u9633\u505C\u673A\u576A",new R(365,5.82,-20),"bravo"]];for(let[a,c,l,h]of s)this.sectors.push(this._buildHavocSector(a,c,l,h));let o=Math.max(12,Math.min(28,this.botCount+4));for(let a=0;a<o;a++){let c=a%2===0?"alpha":"bravo",l=c==="alpha"?a%2:3+a%2;this._spawnBot({team:c,role:"operator",operatorId:ln[a%ln.length],customPos:this.sectors[l].pos.clone().add(new R((Math.random()-.5)*14,0,(Math.random()-.5)*14))})}}else if(e==="sandbox"){this._setupSandboxStuntRings();let s=this.botCount;for(let o=0;o<s;o++){let a=o<Math.ceil(s*.25)?"alpha":"bravo";this._spawnBot({team:a,role:"operator",operatorId:ln[o%ln.length],stopIdx:(o*3+2)%this.waypoints.length})}}else if(e==="pubg"){this.zoneCenter.copy(Je(128,195,0)),this.zoneRadius=310,this.zoneTargetRadius=155,this.zonePhase=1,this.zoneTimer=30,this.zoneMesh.visible=!0,this.zoneMesh.position.set(this.zoneCenter.x,75,this.zoneCenter.z),this.zoneMesh.scale.set(this.zoneRadius,1,this.zoneRadius);let s=Math.max(6,this.botCount);for(let o=0;o<s;o++)this._spawnBot({team:"ffa",role:"operator",operatorId:ln[o%ln.length],stopIdx:(o+1)%this.waypoints.length});this.spawnAirdrop(Je(96,336,.12)),this.spawnAirdrop(Je(190,168,.14)),this.spawnAirdrop(new R(-12,-.52,214))}else if(e==="pve"){let s=i||Je(120.88,390,.12);for(let o=0;o<3;o++){let a=new R((o-1)*2.4,0,-2.2);this._spawnBot({team:"alpha",role:"operator",operatorId:ln[(o+1)%ln.length],name:`Alpha-${o+2} \u68A6\u6838\u961F\u53CB`,customPos:s.clone().add(a)})}this.pveWave=1,this.pveRemaining=8,this.pveSpawnTimer=1.5,this.extractionBeacon.group.visible=!0,this._spawnPveWaveBatch(s,5)}}_setupSandboxStuntRings(){let e=[Je(132,315,2.6),Je(82,268,1.5),Je(170,160,28),new R(-340,2.5,82),new R(365,14,-20)],t=new Ke({color:16762941,side:dt});for(let n of e){let i=new B(new Yt(4.2,.22,8,24),t.clone());i.position.copy(n),this.scene.add(i),this.stuntRings.push({pos:n,mesh:i,cleared:!1})}}spawnAirdrop(e){let t=new Oe,n=this.collider?this.collider.spawn(e.x,e.z,e.y):e.clone();t.position.copy(n);let i=new B(new ne(1.5,1.35,1.5),new le({color:1985930,roughness:.52,metalness:.25}));i.position.y=.68,i.castShadow=!0,t.add(i);let s=new B(new ne(1.56,.34,1.56),new le({color:12725035,roughness:.65}));s.position.y=1.24,t.add(s);let o=new B(new ze(.18,.75,42,10,1,!0),new Ke({color:16731469,transparent:!0,opacity:.26,side:dt,depthWrite:!1}));o.position.y=22,t.add(o),this.scene.add(t);let a={id:`drop_${this.airdrops.length+1}`,pos:n,group:t,looted:!1};return this.airdrops.push(a),a}findNearestLootBox(e,t=4.5){let n=null,i=t;for(let s of this.lootBoxes){if(!s.items.some(c=>!c.taken))continue;let a=s.pos.distanceTo(e);a<i&&(i=a,n=s)}return n}takeLootItem(e,t){let n=e?.items?.[t];return!n||n.taken?null:(n.taken=!0,this.bagValue+=n.value,this.bagItems.push(n),e.items.every(i=>i.taken)&&(e.opened=!0,e.beacon.visible=!1),n)}takeAllFromBox(e){let t=0,n=0;if(!e)return{gained:t,count:n};for(let i=0;i<e.items.length;i++){let s=this.takeLootItem(e,i);s&&(t+=s.value,n++)}return{gained:t,count:n}}setSonarHighlightAll(e){for(let t of this.bots)t.alive&&t.team!=="alpha"&&t.avatar.setSonarHighlight(e)}_spawnBot({team:e,role:t="operator",operatorId:n="watcher",name:i=null,stopIdx:s=0,customPos:o=null}){let a=this.waypoints[s%this.waypoints.length],c=o||a.pos,l=this.collider?this.collider.spawn(c.x+(Math.random()-.5)*3,c.z+(Math.random()-.5)*3,c.y):c.clone(),h=vu[this.difficulty],u=fp[this.nextBotId%fp.length],d=new fs({team:e,role:t,operatorId:n,weaponId:u});d.root.position.copy(l),this.scene.add(d.root);let f=t==="juggernaut"?420:t==="pouncer"?145:t==="disruptor"?130:t==="rusher"?75:100,m={id:`bot_${this.nextBotId++}`,name:i||(e==="synth"?t==="juggernaut"?"\u9006\u65F6\u6302\u949F\u5DE8\u50CF [Boss]":t==="pouncer"?"\u767D\u74F7\u8FC5\u5F71\u76D1\u8003 [Hunter]":t==="disruptor"?"\u5E7F\u64AD\u5E72\u6270\u4F53 [Spitter]":`\u767D\u74F7\u68A6\u6838\u5B88\u536B-${this.nextBotId}`:`${e==="alpha"?"Alpha":"Bravo"}-\u5E72\u5458${this.nextBotId}`),team:e,role:t,operatorId:n,scale:d.scale,avatar:d,pos:l,yaw:Math.random()*Math.PI*2,pitch:0,hp:Math.round(f*h.hpMult),maxHp:Math.round(f*h.hpMult),armor:e==="synth"?t==="juggernaut"?140:0:60,alive:!0,crouch:!1,weaponId:u,fireCd:.4+Math.random()*.8,targetWp:(s+1)%this.waypoints.length,strafeDir:Math.random()<.5?1:-1,strafeTimer:2+Math.random()*2,respawnTimer:0};return this.bots.push(m),m}_spawnPveWaveBatch(e,t){let n=["rusher","rusher","rusher","pouncer","disruptor","juggernaut"];for(let i=0;i<t;i++){let s=Math.random()*Math.PI*2,o=24+Math.random()*22,a=new R(e.x+Math.cos(s)*o,e.y,e.z+Math.sin(s)*o),c=this.pveWave>=2&&i===t-1?"juggernaut":n[i%(this.pveWave===1?5:6)];this._spawnBot({team:"synth",role:c,customPos:a})}}triggerWanted(e=1,t=null){if(this.mode!=="sandbox")return;this.wantedScore+=e;let n=Math.min(5,Math.floor(this.wantedScore/2)+1);n>this.wantedLevel&&(this.wantedLevel=n,t&&this._spawnBot({team:"bravo",role:"operator",operatorId:"crt",name:`\u8B66\u6212\u54CD\u5E94\u5E72\u5458-${this.wantedLevel}\u2605`,customPos:t.clone().add(new R(24,0,-18))}))}damageBot(e,t,n,i,s){if(!e.alive)return{eliminated:!1,damage:0};let o=e.armor>0?.65:1,a=Math.max(4,Math.round(t*o));if(e.armor>0&&(e.armor=Math.max(0,e.armor-Math.round(a*.45))),e.hp-=a,e.hp<=0){e.alive=!1,e.avatar.root.visible=!1,e.avatar.setSonarHighlight(!1),e.respawnTimer=this.mode==="sandbox"||this.mode==="havoc"?8:-1,this.mode==="havoc"&&(e.team==="bravo"?this.bravoTickets=Math.max(0,this.bravoTickets-2):e.team==="alpha"&&(this.alphaTickets=Math.max(0,this.alphaTickets-2)));let c=e.team==="synth"?16762951:e.team==="bravo"?16751160:3729663;return this.vfx?.spawnDigitalDeconstruct(e.pos,c),s&&s(e,i,n==="head"),{eliminated:!0,damage:a}}return{eliminated:!1,damage:a}}getCombatActors(e,t=[]){let n=[];e&&n.push(e);for(let i of t)n.push(i);for(let i of this.bots)i.alive&&n.push(i);return n}update(e,t,n,i){let s=vu[this.difficulty],o=this.getCombatActors(t,n);for(let a=this.soundEvents.length-1;a>=0;a--)this.soundEvents[a].life-=e,this.soundEvents[a].life<=0&&this.soundEvents.splice(a,1);if(this.mode==="hazard"){for(let c of this.lootBoxes){let l=!t||c.pos.distanceToSquared(t.pos)<22500;c.group.visible=l,l&&c.beacon.visible&&(c.beacon.rotation.y+=e*1.8)}let a=null;for(let c of this.extractionZones)c.smokeCd-=e,t.pos.distanceTo(c.pos)<6.5&&t.alive&&!this.hazardExtracted&&(a=c,c.smokeCd<=0&&(this.vfx?.spawnSmokeCloud(c.pos,7,3732136),c.smokeCd=3.2));a?(this.extractActiveZone=a,this.extractProgress+=e,this.extractProgress>=10&&!this.hazardExtracted&&(this.hazardExtracted=!0,i?.onVictory?.(`\u70FD\u706B\u5730\u5E26\u7EFF\u70DF\u64A4\u79BB\u6210\u529F\uFF01\u5E26\u51FA\u68A6\u6838\u7269\u8D44\u603B\u4F30\u503C\uFF1A\u20A9${this.bagValue.toLocaleString()}\uFF01`))):(this.extractActiveZone=null,this.extractProgress=Math.max(0,this.extractProgress-e*2))}if(this.mode==="havoc"){let a=0,c=0;for(let l of this.sectors){let h=0,u=0;for(let f of o){if(!f.alive)continue;Math.hypot(f.pos.x-l.pos.x,f.pos.z-l.pos.z)<16&&(f.team==="alpha"?h++:f.team==="bravo"&&u++)}if(h!==u){let f=Math.max(-3,Math.min(3,h-u))*e*11;l.progress=Se.clamp(l.progress+f,-100,100);let m=l.owner;l.progress>=80?l.owner="alpha":l.progress<=-80?l.owner="bravo":Math.abs(l.progress)<20&&(l.owner="neutral"),l.owner!==m&&l.owner!=="neutral"&&i?.onNotice?.(`${l.owner==="alpha"?"\u6211\u65B9 Alpha":"\u654C\u65B9 Bravo"} \u5360\u9886\u4E86 ${l.code} \u533A\uFF08${l.name}\uFF09\uFF01`)}let d=l.owner==="alpha"?3729663:l.owner==="bravo"?16731704:13687008;l.flagMat.color.setHex(d),l.ringMat.color.setHex(d),l.flag.position.y=6.5+Math.abs(l.progress)/100*7.8,l.owner==="alpha"?a++:l.owner==="bravo"&&c++}this._ticketBleedAcc+=e,this._ticketBleedAcc>=1.5&&!this.matchVictory&&(this._ticketBleedAcc=0,a>c?this.bravoTickets=Math.max(0,this.bravoTickets-(a-c)):c>a&&(this.alphaTickets=Math.max(0,this.alphaTickets-(c-a))),this.bravoTickets<=0?(this.matchVictory=!0,i?.onVictory?.("\u5168\u9762\u6218\u573A\u5927\u6377 \xB7 Alpha \u8054\u519B\u593A\u53D6 1.4km \u7701\u4E39\u4E2D\u5168\u6218\u533A\u5236\u63A7\u6743\uFF01")):this.alphaTickets<=0&&(this.matchVictory=!0,i?.onVictory?.("\u6F14\u8BAD\u9636\u6BB5\u7ED3\u675F \xB7 Bravo \u9635\u8425\u5175\u529B\u5360\u4F18\uFF0C\u6309 Esc \u91CD\u65B0\u90E8\u7F72\uFF01")))}if(this.mode==="sandbox")for(let a of this.stuntRings)a.mesh.rotation.y+=e*1.4,!a.cleared&&t.pos.distanceTo(a.pos)<5.5&&(a.cleared=!0,a.mesh.material.color.setHex(3732136),this.ringsCleared++,i?.onNotice?.(`\u7A7F\u73AF\u6F14\u8BAD\u5B8C\u6210 (${this.ringsCleared}/${this.stuntRings.length})`));if(this.mode==="pubg"){this.zoneTimer-=e,this.zoneTimer<=0&&(this.zonePhase=Math.min(5,this.zonePhase+1),this.zoneTargetRadius=Math.max(18,this.zoneRadius*.56),this.zoneTimer=28,i?.onNotice?.(`\u7535\u78C1\u6F14\u8BAD\u5708\u8FDB\u5165\u7B2C ${this.zonePhase} \u9636\u6BB5\u6536\u7F29\uFF01`)),this.zoneRadius>this.zoneTargetRadius&&(this.zoneRadius=Math.max(this.zoneTargetRadius,this.zoneRadius-e*3.8),this.zoneMesh.scale.set(this.zoneRadius,1,this.zoneRadius));let a=Math.hypot(t.pos.x-this.zoneCenter.x,t.pos.z-this.zoneCenter.z);t.alive&&a>this.zoneRadius&&i?.onZoneDamage?.(e*(2.5+this.zonePhase*1.8));for(let l of this.airdrops)!l.looted&&t.pos.distanceTo(l.pos)<3.2&&(l.looted=!0,l.group.visible=!1,this.weaponSys.resupplyAll(),i?.onAirdropLoot?.(l));let c=this.bots.filter(l=>l.alive).length;!this.matchVictory&&c===0&&this.bots.length>0&&t.alive&&(this.matchVictory=!0,i?.onVictory?.("\u5927\u5409\u5927\u5229 \xB7 \u7701\u4E39\u4E2D\u5168\u56FE\u6218\u672F\u7ADE\u6280\u6F14\u8BAD\u4F18\u80DC\uFF01"))}if(this.mode==="pve"){let a=this.bots.filter(c=>c.alive&&c.team==="synth").length;if(this.pveRemaining>0&&a<10){if(this.pveSpawnTimer-=e,this.pveSpawnTimer<=0){let c=Math.min(3,this.pveRemaining);this.pveRemaining-=c,this._spawnPveWaveBatch(t.pos,c),this.pveSpawnTimer=5.5}}else this.pveRemaining<=0&&a===0&&!this.pveExtracted&&(this.pveWave++,this.pveWave<=3&&(this.pveRemaining=6+this.pveWave*3,this.pveSpawnTimer=4,i?.onNotice?.(`\u7B2C ${this.pveWave} \u6CE2\u68A6\u6838\u5B88\u536B\u72C2\u6F6E\u6765\u88AD\uFF01\u5C0F\u5FC3\u9006\u65F6\u6302\u949F\u5DE8\u50CF\uFF01`)));!this.pveExtracted&&t.pos.distanceTo(this.extractionBeacon.pos)<4.5&&this.pveWave>=2&&(this.pveExtracted=!0,i?.onVictory?.("\u6210\u8FBE\u697C\u56DB\u5C42\u505C\u673A\u576A\u64A4\u79BB\u6210\u529F \xB7 \u68A6\u6838\u534F\u540C PVE \u901A\u5173\uFF01"))}for(let a=0;a<this.bots.length;a++){let c=this.bots[a];if(!c.alive){if(c.respawnTimer>0&&(c.respawnTimer-=e,c.respawnTimer<=0)){let x=this.mode==="havoc"&&this.sectors.length?this.sectors[c.team==="alpha"?0:this.sectors.length-1]:this.waypoints[Math.floor(Math.random()*this.waypoints.length)];c.pos.copy(this.collider.spawn(x.pos.x+(Math.random()-.5)*8,x.pos.z+(Math.random()-.5)*8,x.pos.y)),c.hp=c.maxHp,c.armor=60,c.alive=!0,c.avatar.root.visible=!0}continue}this.mode==="pve"&&c.team==="alpha"&&t.downed&&c.pos.distanceTo(t.pos)<2.8&&i?.onSquadRevive?.(c.name);let l=null,h=c.team==="synth"?75:78;for(let x=0;x<o.length;x++){let g=o[x];if(!g.alive||g.id===c.id||c.team===g.team&&c.team!=="ffa"||this.vfx?.isInsideSmoke(g.pos))continue;let p=c.pos.distanceTo(g.pos);p<h&&(h=p,l=g)}let u=0,d=0,f=s.speed;if(c.team==="synth"){let x=l||(this.mode==="pve"?t:null);if(x){vt.subVectors(x.pos,c.pos);let g=Math.hypot(vt.x,vt.z);c.yaw=Math.atan2(-vt.x,-vt.z);let p=c.role==="rusher"?1.38:c.role==="pouncer"?1.5:c.role==="juggernaut"?.92:1.05;if(f=s.speed*p,g>1.8)u=vt.x/g*f,d=vt.z/g*f;else if(c.fireCd-=e,c.fireCd<=0){c.fireCd=c.role==="juggernaut"?1.45:.95;let y=c.role==="juggernaut"?30:c.role==="pouncer"?18:11;x.id==="local"?i?.onPlayerDamaged?.(y,c.name,c.pos,"torso"):x.avatar&&this.damageBot(x,y,"torso",c.id,i?.onBotEliminated)}if(c.role==="disruptor"&&g>6&&g<26&&(c.fireCd-=e,c.fireCd<=0)){c.fireCd=3.2,Ni.copy(c.pos).add(new R(0,1.4,0));let y=x.pos.clone().add(new R(0,1,0)).sub(Ni).normalize();this.weaponSys.spawnExternalShot(c.id,c.team,"mp5k",Ni,y,t.pos),this.emitSound(Ni,"fire")}}}else if(c.team==="alpha"&&this.mode==="pve"&&(!l||h>32)){if(c.pos.distanceTo(t.pos)>5.5){vt.subVectors(t.pos,c.pos);let g=Math.hypot(vt.x,vt.z)||1;c.yaw=Math.atan2(-vt.x,-vt.z),u=vt.x/g*(s.speed*1.15),d=vt.z/g*(s.speed*1.15)}}else if(l){vt.subVectors(l.pos,c.pos);let x=Math.hypot(vt.x,vt.z)||1;c.yaw=Math.atan2(-vt.x,-vt.z),c.strafeTimer-=e,c.strafeTimer<=0&&(c.strafeDir*=-1,c.strafeTimer=1.6+Math.random()*2);let g=-vt.z/x,p=vt.x/x;if(u=g*c.strafeDir*2.6+(x>28?vt.x/x*2.5:0),d=p*c.strafeDir*2.6+(x>28?vt.z/x*2.5:0),c.fireCd-=e,c.fireCd<=0&&x<68){Ni.set(c.pos.x,c.pos.y+1.42,c.pos.z);let y=l.pos.clone().add(new R(0,1.2,0)).sub(Ni),_=y.length();y.divideScalar(Math.max(.01,_)),this.collider.raycastWorld(Ni,y,_-.6,K_)||(y.x+=(Math.random()-.5)*s.acc,y.y+=(Math.random()-.5)*s.acc,y.z+=(Math.random()-.5)*s.acc,this.weaponSys.spawnExternalShot(c.id,c.team,c.weaponId,Ni,y,t.pos),this.emitSound(Ni,"fire")),c.fireCd=s.react*(.65+Math.random()*.7)}}else{let x=this.waypoints[c.targetWp%this.waypoints.length].pos;if(this.mode==="havoc"&&this.sectors.length){let p=this.sectors.find(y=>y.owner!==c.team);p&&(x=p.pos)}else this.mode==="pubg"&&Math.hypot(c.pos.x-this.zoneCenter.x,c.pos.z-this.zoneCenter.z)>this.zoneRadius*.85&&(x=this.zoneCenter);vt.subVectors(x,c.pos);let g=Math.hypot(vt.x,vt.z);g<4.5?c.targetWp=(c.targetWp+1+Math.floor(Math.random()*3))%this.waypoints.length:(c.yaw=Math.atan2(-vt.x,-vt.z),u=vt.x/g*(s.speed*.88),d=vt.z/g*(s.speed*.88))}this.collider.moveCharacter(c.pos,u*e,d*e,{crouch:c.crouch}),c.avatar.root.position.copy(c.pos),c.avatar.root.rotation.y=c.yaw;let m=!t||c.role==="juggernaut"||c.pos.distanceToSquared(t.pos)<210*210;c.avatar.root.visible=m,m&&c.avatar.updateAnimation(e,{speed:Math.hypot(u,d),crouch:c.crouch,pitch:c.pitch})}}};var hn=r=>Math.round((Number(r)||0)*100)/100,rc=class{constructor(e,t={}){this.scene=e,this.callbacks=t,this.ws=null,this.connected=!1,this.localId="local",this.roomId="sdz-main",this.callsign=`\u5E72\u5458-${Math.floor(100+Math.random()*899)}`,this.peers=new Map,this.pingMarkers=[],this.latencyMs=0,this._syncAcc=0,this._heartbeatAcc=0,this._pingTimer=0,this._lastSent=null,this.bytesSent=0,this.packetsSent=0}connect(e="sdz-main",t=null){if(this.roomId=e||"sdz-main",t&&(this.callsign=t),this.disconnect(),typeof window>"u"||location.protocol==="file:"){this.callbacks.onStatus?.("\u79BB\u7EBF\u5355\u673A\u6F14\u8BAD\u6A21\u5F0F");return}let i=`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws?room=${encodeURIComponent(this.roomId)}&name=${encodeURIComponent(this.callsign)}`;try{let s=new WebSocket(i);this.ws=s,s.onopen=()=>{this.connected=!0,this._lastSent=null,this.callbacks.onStatus?.(`\u5DF2\u8054\u673A \xB7 \u623F\u95F4 ${this.roomId}`)},s.onmessage=o=>this._handleMessage(o.data),s.onclose=()=>{this.connected=!1,this.callbacks.onStatus?.("\u672C\u5730\u6F14\u8BAD\u6A21\u5F0F\uFF08\u7B49\u5F85\u91CD\u8FDE\uFF09")},s.onerror=()=>{this.connected=!1}}catch{this.connected=!1}}disconnect(){if(this.ws){try{this.ws.close()}catch{}this.ws=null}this.connected=!1;for(let e of this.peers.values())this.scene.remove(e.avatar.root);this.peers.clear()}_upsertPeer(e){if(!e||e.id===this.localId)return;let t=this.peers.get(e.id);if(t)Object.assign(t.state,e),t.targetPos.set(e.x||0,e.y||0,e.z||0),t.alive=e.alive!==!1,t.crouch=!!e.crouch,t.avatar.root.visible=t.alive,e.weaponId&&t.avatar.setWeapon(e.weaponId),e.operatorId&&t.avatar.setOperator(e.operatorId);else{let n=new fs({team:"alpha",role:"operator",operatorId:e.operatorId||"watcher",weaponId:e.weaponId||"qbz191"});this.scene.add(n.root),t={id:e.id,name:e.name||e.id,team:e.team||"alpha",scale:1,state:{...e},pos:new R(e.x||0,e.y||0,e.z||0),targetPos:new R(e.x||0,e.y||0,e.z||0),alive:e.alive!==!1,crouch:!!e.crouch,avatar:n},n.root.position.copy(t.pos),this.peers.set(e.id,t),this.callbacks.onRosterChange?.(this.peers.size+1)}}_handleMessage(e){let t;try{t=JSON.parse(e)}catch{return}if(t.t==="ps"){let n=t.p,i=t.f||0,s={id:t.id,x:n[0],y:n[1],z:n[2],yaw:n[3],pitch:n[4],speed:n[5],crouch:!!(i&1),parachute:!!(i&2),alive:!!(i&4),lean:(i>>3&3)-1};t.w&&(s.weaponId=t.w),t.o&&(s.operatorId=t.o),t.v!==void 0&&(s.vehicleId=t.v),this._upsertPeer(s);return}if(t.type==="welcome"){this.localId=t.id;for(let n of t.peers||[])this._upsertPeer(n);this.callbacks.onRosterChange?.(this.peers.size+1)}else if(t.type==="peer_join"||t.type==="peer_state")this._upsertPeer(t.peer);else if(t.type==="peer_leave"){let n=this.peers.get(t.id);n&&(this.scene.remove(n.avatar.root),this.peers.delete(t.id),this.callbacks.onRosterChange?.(this.peers.size+1))}else t.type==="peer_fire"?this.callbacks.onRemoteFire?.(t):t.type==="peer_hit"?t.targetId===this.localId&&this.callbacks.onLocalHit?.(t):t.type==="tactical_ping"?(this._spawnPingBeacon(t.pos,t.name),this.callbacks.onNotice?.(`${t.name} \u6807\u8BB0\u4E86\u6218\u672F\u4F4D\u7F6E`)):t.type==="echo_ack"&&(this.latencyMs=Math.max(1,Math.round(performance.now()-t.t)))}_spawnPingBeacon(e,t){if(!e)return;let n=new B(new ze(.12,.12,24,8),new Ke({color:16765286,transparent:!0,opacity:.72,depthWrite:!1}));n.position.set(e.x,e.y+12,e.z),this.scene.add(n),this.pingMarkers.push({mesh:n,life:8,label:t})}sendState(e,t=!1){if(!this.connected||this.ws?.readyState!==1)return;let n=hn(e.x),i=hn(e.y),s=hn(e.z),o=hn(e.yaw),a=hn(e.pitch),c=hn(e.speed),l=(e.crouch?1:0)|(e.parachute?2:0)|(e.alive!==!1?4:0)|(Math.max(-1,Math.min(1,Math.round(e.lean||0)))+1&3)<<3,h=this._lastSent;if(!(!h||Math.abs(n-h.x)>.02||Math.abs(i-h.y)>.02||Math.abs(s-h.z)>.02||Math.abs(o-h.yaw)>.02||l!==h.flags||e.weaponId!==h.weaponId||e.operatorId!==h.operatorId||e.vehicleId!==h.vehicleId)&&!t)return;let d={t:"s",p:[n,i,s,o,a,c],f:l};(!h||e.weaponId!==h.weaponId||t)&&(d.w=e.weaponId),(!h||e.operatorId!==h.operatorId||t)&&(d.o=e.operatorId),(!h||e.vehicleId!==h.vehicleId)&&(d.v=e.vehicleId||null);let f=JSON.stringify(d);this.ws.send(f),this.bytesSent+=f.length,this.packetsSent++,this._lastSent={x:n,y:i,z:s,yaw:o,flags:l,weaponId:e.weaponId,operatorId:e.operatorId,vehicleId:e.vehicleId}}sendFire(e,t,n){!this.connected||this.ws?.readyState!==1||this.ws.send(JSON.stringify({type:"fire",weaponId:e,origin:{x:hn(t.x),y:hn(t.y),z:hn(t.z)},dir:{x:hn(n.x),y:hn(n.y),z:hn(n.z)}}))}sendHit(e,t,n,i){!this.connected||this.ws?.readyState!==1||this.ws.send(JSON.stringify({type:"hit",targetId:e,damage:t,zone:n,weaponId:i}))}sendPing(e){this._spawnPingBeacon(e,this.callsign),!(!this.connected||this.ws?.readyState!==1)&&this.ws.send(JSON.stringify({type:"ping",pos:{x:hn(e.x),y:hn(e.y),z:hn(e.z)}}))}getRemoteActors(){return Array.from(this.peers.values())}update(e,t){if(this._syncAcc+=e,this._heartbeatAcc+=e,this._syncAcc>=.05&&t){this._syncAcc=0;let i=this._heartbeatAcc>=.5;i&&(this._heartbeatAcc=0),this.sendState(t,i)}this._pingTimer+=e,this._pingTimer>=3&&this.connected&&this.ws?.readyState===1&&(this._pingTimer=0,this.ws.send(JSON.stringify({type:"echo",t:performance.now()})));let n=Math.min(1,e*14);for(let i of this.peers.values())i.pos.lerp(i.targetPos,n),i.avatar.root.position.copy(i.pos),i.avatar.root.rotation.y=i.state.yaw||0,i.avatar.updateAnimation(e,{speed:i.state.speed||0,crouch:!!i.state.crouch,lean:i.state.lean||0,pitch:i.state.pitch||0,parachute:!!i.state.parachute,seated:!!i.state.vehicleId});for(let i=this.pingMarkers.length-1;i>=0;i--){let s=this.pingMarkers[i];s.life-=e,s.life<=0&&(this.scene.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),this.pingMarkers.splice(i,1))}}};var oc=class{constructor(e,t={}){this.root=e,this.handlers=t,this.joy={x:0,y:0,sprint:!1},this.firing=!1,this.vehicleBtns={forward:0,backward:0,left:0,right:0,up:0,down:0,boost:0},this._joyPid=null,this._lookPid=null,this._lookLast={x:0,y:0},this.enabled=!1,this.vehicleDomain=null,this._buildDOM(),this._bindEvents()}_buildDOM(){this.root.innerHTML=`
      <div class="touch-look-zone" id="touchLookZone"></div>
      <div class="touch-stick-base" id="touchStickBase">
        <div class="touch-stick-ring"></div>
        <div class="touch-stick-nub" id="touchStickNub"></div>
      </div>

      <!-- \u5DE6\u4E0A\u4E09\u6307\u8F85\u52A9\u5F00\u706B\u952E + \u63A2\u5934 -->
      <div class="touch-left-actions" id="touchCombatLeft">
        <button type="button" class="tbtn tbtn-fire-mini" data-hold="fire">\u5F00\u706B</button>
        <div class="touch-lean-row">
          <button type="button" class="tbtn tbtn-sm" data-tap="leanLeft">Q\u5DE6\u63A2</button>
          <button type="button" class="tbtn tbtn-sm" data-tap="leanRight">E\u53F3\u63A2</button>
        </div>
      </div>

      <!-- \u53F3\u4E0B\u6B65\u6218\u6838\u5FC3\u6218\u672F\u52A8\u4F5C\u7C07\uFF08\u542B\u4E09\u89D2\u6D32\u5E72\u5458\u6280\u80FD X\uFF01\uFF09 -->
      <div class="touch-right-actions" id="touchCombatRight">
        <button type="button" class="tbtn tbtn-skill" data-tap="skill">\u6280\u80FDX</button>
        <button type="button" class="tbtn tbtn-ads" data-tap="ads">\u5F00\u955C</button>
        <button type="button" class="tbtn tbtn-jump" data-tap="jump">\u8DF3</button>
        <button type="button" class="tbtn tbtn-crouch" data-tap="crouch">\u8E72/\u6ED1</button>
        <button type="button" class="tbtn tbtn-reload" data-tap="reload">\u6362\u5F39</button>
        <button type="button" class="tbtn tbtn-grenade" data-tap="grenade">\u6295\u96F7</button>
        <button type="button" class="tbtn tbtn-heal" data-tap="heal">\u4FEE\u590D</button>
        <button type="button" class="tbtn tbtn-fire" data-hold="fire">\u5C04\u51FB</button>
      </div>

      <!-- \u8F7D\u5177\u4E13\u5C5E\u89E6\u63A7\u9762\u677F\uFF08\u9A7E\u9A76/\u98DE\u884C/\u592A\u7A7A\u65F6\u81EA\u52A8\u66FF\u6362\u6B65\u6218\u6309\u94AE\uFF09 -->
      <div class="touch-veh-left" id="touchVehLeft" hidden>
        <button type="button" class="tbtn tbtn-veh" data-vhold="left">\u25C0 \u5DE6\u8F6C</button>
        <button type="button" class="tbtn tbtn-veh" data-vhold="right">\u53F3\u8F6C \u25B6</button>
      </div>
      <div class="touch-veh-right" id="touchVehRight" hidden>
        <button type="button" class="tbtn tbtn-veh tbtn-accent" data-vhold="forward">\u52A0\u901F \u25B2</button>
        <button type="button" class="tbtn tbtn-veh" data-vhold="backward">\u5012\u8F66 \u25BC</button>
        <button type="button" class="tbtn tbtn-veh tbtn-air" id="touchVehUp" data-vhold="up">\u62C9\u5347 \u2191</button>
        <button type="button" class="tbtn tbtn-veh tbtn-air" id="touchVehDown" data-vhold="down">\u4E0B\u964D \u2193</button>
        <button type="button" class="tbtn tbtn-veh tbtn-boost" data-vhold="boost">\u6C2E\u6C14/\u63A8\u529B</button>
      </div>

      <!-- \u4E0A\u4E0B\u8F66 / \u68C0\u89C6 / \u89C6\u89D2 / \u5E72\u5458 / \u8F7D\u5177 \u60AC\u6D6E\u5FEB\u6377\u6761 -->
      <div class="touch-context-bar">
        <button type="button" class="tbtn tbtn-ctx" id="touchInteractBtn" data-tap="interact">\u4EA4\u4E92 F</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="inspect">\u68C0\u89C6 I</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="view">\u89C6\u89D2 V</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="vehMenu">\u8F7D\u5177</button>
      </div>
    `,this.stickBase=this.root.querySelector("#touchStickBase"),this.stickNub=this.root.querySelector("#touchStickNub"),this.lookZone=this.root.querySelector("#touchLookZone"),this.combatLeft=this.root.querySelector("#touchCombatLeft"),this.combatRight=this.root.querySelector("#touchCombatRight"),this.vehLeft=this.root.querySelector("#touchVehLeft"),this.vehRight=this.root.querySelector("#touchVehRight"),this.vehUp=this.root.querySelector("#touchVehUp"),this.vehDown=this.root.querySelector("#touchVehDown"),this.interactBtn=this.root.querySelector("#touchInteractBtn")}setEnabled(e){this.enabled=!!e,this.root.hidden=!this.enabled,document.body.classList.toggle("touch-mode",this.enabled)}setVehicleDomain(e){this.vehicleDomain=e;let t=!!e;this.stickBase.hidden=t,this.combatLeft.hidden=t,this.combatRight.hidden=t,this.vehLeft.hidden=!t,this.vehRight.hidden=!t;let n=e==="air"||e==="space";if(this.vehUp.hidden=!n,this.vehDown.hidden=!n,this.interactBtn.textContent=t?e==="space"?"\u8DF3\u4F1E F":"\u79BB\u8F66 F":"\u4EA4\u4E92 F",!t)for(let i of Object.keys(this.vehicleBtns))this.vehicleBtns[i]=0}_bindEvents(){let e=i=>{let s=this.stickBase.getBoundingClientRect(),o=s.width*.36,a=(i.clientX-(s.left+s.width/2))/o,c=(i.clientY-(s.top+s.height/2))/o,l=Math.hypot(a,c),h=l>1?1/l:1;this.joy.x=a*h,this.joy.y=c*h,this.joy.sprint=l>.88&&this.joy.y<-.35,this.stickNub.style.transform=`translate(${(this.joy.x*o).toFixed(1)}px, ${(this.joy.y*o).toFixed(1)}px)`};this.stickBase.addEventListener("pointerdown",i=>{i.preventDefault(),this._joyPid=i.pointerId,this.stickBase.setPointerCapture?.(i.pointerId),e(i)}),this.stickBase.addEventListener("pointermove",i=>{i.pointerId===this._joyPid&&e(i)});let t=i=>{i.pointerId===this._joyPid&&(this._joyPid=null,this.joy.x=0,this.joy.y=0,this.joy.sprint=!1,this.stickNub.style.transform="")};this.stickBase.addEventListener("pointerup",t),this.stickBase.addEventListener("pointercancel",t),this.lookZone.addEventListener("pointerdown",i=>{this._lookPid===null&&(this._lookPid=i.pointerId,this._lookLast.x=i.clientX,this._lookLast.y=i.clientY,this.lookZone.setPointerCapture?.(i.pointerId))}),this.lookZone.addEventListener("pointermove",i=>{if(i.pointerId!==this._lookPid)return;let s=i.clientX-this._lookLast.x,o=i.clientY-this._lookLast.y;this._lookLast.x=i.clientX,this._lookLast.y=i.clientY,this.handlers.onAimDelta?.(s,o)});let n=i=>{i.pointerId===this._lookPid&&(this._lookPid=null)};this.lookZone.addEventListener("pointerup",n),this.lookZone.addEventListener("pointercancel",n),this.root.querySelectorAll("[data-tap]").forEach(i=>{i.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),this.handlers.onAction?.(i.dataset.tap)})}),this.root.querySelectorAll('[data-hold="fire"]').forEach(i=>{let s=a=>{a.preventDefault(),a.stopPropagation(),this.firing=!0,i.classList.add("active"),this.handlers.onFireStart?.()},o=()=>{this.firing=!1,i.classList.remove("active")};i.addEventListener("pointerdown",s),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("pointerleave",o)}),this.root.querySelectorAll("[data-vhold]").forEach(i=>{let s=i.dataset.vhold,o=c=>{c.preventDefault(),c.stopPropagation(),this.vehicleBtns[s]=1,i.classList.add("active")},a=()=>{this.vehicleBtns[s]=0,i.classList.remove("active")};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("pointerleave",a)})}};var j=r=>document.getElementById(r),Fi=new URLSearchParams(location.search),Au=Fi.get("touch")==="1"||matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,Ur=Au&&Math.min(window.innerWidth,window.innerHeight)<920;"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("/sw.js").catch(()=>{});var ps=j("view"),rn=new ga({canvas:ps,antialias:!Ur,logarithmicDepthBuffer:!0,powerPreference:"high-performance",alpha:!1});rn.outputColorSpace=yt;rn.toneMapping=mh;rn.toneMappingExposure=.98;rn.shadowMap.enabled=!0;rn.shadowMap.type=ph;rn.shadowMap.autoUpdate=!1;var yp=rn.getContext(),pp=yp.getExtension("WEBGL_debug_renderer_info"),wu=pp?yp.getParameter(pp.UNMASKED_RENDERER_WEBGL):"WebGL2",So=/swiftshader|llvmpipe|software/i.test(wu),Vn=new Mr,ft=new Bt(74,window.innerWidth/Math.max(1,window.innerHeight),.045,7200);Vn.add(ft);var Oi=new Wa(rn,Ur||So),Ui=!So&&rn.extensions.has("EXT_color_buffer_float")?ap(rn,!Ur):null,un=new Ya(Vn,rn,Ur||So),Ht=new qa(Vn,rn,un,Ur||So),Hi=new $a(Vn),Mn=new Ka,j_=Hs[Fi.get("op")]?Fi.get("op"):"watcher",M={id:"local",name:Fi.get("name")||`\u5E72\u5458-${Math.floor(100+Math.random()*899)}`,team:"alpha",operatorId:j_,scale:1,pos:Je(120.88,393.1,.08),vel:new R,yaw:0,pitch:.05,hp:100,maxHp:100,armor:100,maxArmor:100,parts:{head:100,chest:100,armL:100,armR:100,legL:100,legR:100},alive:!0,downed:!1,crouch:!1,ctrlCrouch:!1,toggleCrouch:!1,slideTimer:0,slideDir:new R,lean:0,firstPerson:Fi.get("view")!=="3p",ads:!1,awpZoomStage:0,recoilRecoverPitch:0,recoilRecoverYaw:0,lastFireTime:0,freeLookYawOffset:0,grounded:!0,parachute:!1,inWater:!1,vehicle:null,kills:0,stepPhase:0,lastStepHalf:0,damageFlash:0,skillCd:0,sonarTimer:0,sonarRadius:-1,shieldTimer:0},kt=new fs({team:"alpha",role:"operator",operatorId:M.operatorId,weaponId:"qbz191"});kt.root.position.copy(M.pos);Vn.add(kt.root);var Fe,In,fe,_n,lt=new Set,bo=!1,Ru=!1,Fs=null,di=!1,Os=Fi.get("mode")||"hazard",mp=0,jt=null,Nr="full";function ht(r,e=2600){let t=j("noticeToast");t.textContent=r,t.hidden=!1,clearTimeout(mp),mp=setTimeout(()=>{t.hidden=!0},e)}function ac(r){let e=j("killfeed"),t=document.createElement("div");for(t.className="kf-item",t.textContent=r,e.prepend(t);e.children.length>5;)e.lastChild.remove();setTimeout(()=>t.remove(),5500)}var cc=0;function gp(r=!1){let e=j("hitMarker");e.classList.toggle("head",r),e.classList.add("show"),cc=.14}function Cu(r){if(!Hs[r])return!1;M.operatorId=r,M.skillCd=0,M.shieldTimer=0,kt.setShieldVisible(!1),kt.setOperator(r),j("optOperator").value=r;let e=Hs[r];return j("hudOperatorName").textContent=e.shortName,ht(`\u5207\u6362\u68A6\u6838\u5E72\u5458\uFF1A${e.name}\uFF08X \u6280\u80FD\uFF1A${e.skillName}\uFF09`),!0}function vp(){let r=ln.indexOf(M.operatorId),e=ln[(r+1)%ln.length];Cu(e)}function Iu(r=13.5){return M.vehicle||!M.grounded||M.downed?!1:(M.slideTimer=.72,M.crouch=!0,M.slideDir.set(-Math.sin(M.yaw),0,-Math.cos(M.yaw)).normalize(),M.vel.x=M.slideDir.x*r,M.vel.z=M.slideDir.z*r,!0)}function Pu(){if(!M.alive||M.vehicle)return!1;if(M.skillCd>0)return ht(`\u5E72\u5458\u6280\u80FD\u5145\u80FD\u4E2D\uFF08\u5269\u4F59 ${M.skillCd.toFixed(1)}s\uFF09`,1400),!1;let r=Hs[M.operatorId];if(M.skillCd=r.cooldown,r.skillId==="sonar")M.sonarTimer=6.5,M.sonarRadius=1,fe?.setSonarHighlightAll(!0),ht("\u3010\u58F0\u5450\u8109\u51B2\u3011\u5DF2\u626B\u63CF\u5468\u8FB9 140m\uFF0C\u7EA2\u6846\u900F\u89C6\u654C\u65B9\u5E72\u5458\u4E0E\u9AD8\u4EF7\u503C\u68A6\u6838\u7269\u8D44\uFF01",3200);else if(r.skillId==="slide")Iu(16.5),ht("\u3010\u5916\u9AA8\u9ABC\u6ED1\u94F2\u3011\u7206\u53D1\u9AD8\u901F\u7A81\u51FB\uFF01",1800);else if(r.skillId==="nanoheal"){Hi.spawnSmokeCloud(M.pos,10,6485464),M.hp=Math.min(M.maxHp,M.hp+60),M.armor=Math.min(M.maxArmor,M.armor+55);for(let e of Object.keys(M.parts))M.parts[e]=100;ht("\u3010\u9752\u82B1\u7EB3\u7C73\u533B\u7597\u70DF\u3011\u91CA\u653E\uFF01\u751F\u547D\u3001\u62A4\u7532\u4E0E\u5168\u90E8\u4F4D\u5B8C\u6574\u5EA6\u5DF2\u5927\u5E45\u6062\u590D\uFF01",2800)}else r.skillId==="shield"&&(M.shieldTimer=7.5,kt.setShieldVisible(!0),ht("\u3010\u5168\u606F\u9632\u7206\u62A4\u76FE\u3011\u5C55\u5F00\uFF017.5 \u79D2\u5185\u62B5\u5FA1 75% \u6B63\u9762\u5F39\u9053\u4F24\u5BB3\uFF01",2800));return!0}function fi(){jt=null,j("lootDrawer").hidden=!0}function Lu(){if(!jt){j("lootDrawer").hidden=!0;return}j("lootDrawer").hidden=!1,j("lootBoxTitle").textContent=jt.label,j("lootBagTotal").textContent=`\u5F53\u524D\u5B89\u5168\u7BB1\u4F30\u503C\uFF1A\u20A9${fe.bagValue.toLocaleString()}`;let r=j("lootGrid");r.innerHTML="",jt.items.forEach((e,t)=>{let n=document.createElement("button");n.type="button",n.className=`loot-cell r-${e.rarity}`,n.style.opacity=e.taken?"0.32":"1",n.disabled=e.taken,n.innerHTML=`<strong>${e.name}</strong><span class="loot-val">\u20A9${e.value.toLocaleString()}</span><span style="color:#9cb0c4;font-size:10px;">${e.taken?"\u5DF2\u5165\u5B89\u5168\u7BB1":"\u70B9\u51FB\u6536\u53D6"}</span>`,n.onclick=()=>{let i=fe.takeLootItem(jt,t);i&&(ht(`\u6536\u5165\u5B89\u5168\u7BB1\uFF1A${i.name} (+\u20A9${i.value.toLocaleString()})`,1800),Lu())},r.appendChild(n)})}j("lootTakeAllBtn").onclick=()=>{if(!jt)return;let{gained:r,count:e}=fe.takeAllFromBox(jt);e>0&&ht(`\u4E00\u952E\u641C\u522E ${e} \u4EF6\u68A6\u6838\u7269\u8D44 (+\u20A9${r.toLocaleString()})\uFF01`,2200),fi()};j("lootCloseBtn").onclick=fi;var dn=new oc(j("touchHud"),{onAimDelta(r,e){let t=M.ads?.0022:.0044;M.yaw-=r*t,M.pitch=Se.clamp(M.pitch-e*t,-1.42,1.42)},onFireStart(){Mn.unlock(),hc()},onAction(r){Mn.unlock(),r==="ads"?M.ads=!M.ads:r==="jump"?_p():r==="crouch"?dn.joy.sprint?Iu(12.5):M.crouch=!M.crouch:r==="reload"?Fe?.startReload():r==="grenade"?Du():r==="heal"?Mp():r==="leanLeft"?M.lean=M.lean===-1?0:-1:r==="leanRight"?M.lean=M.lean===1?0:1:r==="view"?M.firstPerson=!M.firstPerson:r==="interact"?Su():r==="skill"?Pu():r==="inspect"?wo():r==="vehMenu"&&ms("vehModal")}});dn.setEnabled(Au);function Eo(r){let e=typeof r=="number"?cs[r]:cs.find(i=>i.id===r);if(!e)return!1;M.vehicle&&zs(!1),fi();let t=Je(e.x,e.y,e.z),n=Ht.collider.spawn(t.x,t.z,e.z);return M.pos.copy(n),M.vel.set(0,0,0),M.parachute=!1,M.grounded=!0,M.yaw=Math.atan2(n.x+ke-e.tx,n.z+Ve-e.ty),M.pitch=.03,kt.root.position.copy(M.pos),un.update(M.pos,0,!0),ht(`\u5DF2\u90E8\u7F72\u81F3\uFF1A${e.name}`),!0}function wo(){if(!Fe||M.vehicle)return!1;M.firstPerson||(M.firstPerson=!0,M.ads=!1);let r=Fe.startInspect();return r&&ht(`\u68C0\u89C6\u5199\u5B9E\u68A6\u6838\u6B66\u5668\uFF1A${Fe.activeDef.name}`,2400),r}function _p(){if(!M.vehicle){if(!M.grounded&&M.pos.y>4.5&&!M.parachute){M.parachute=!0,ht("\u5DF2\u5C55\u5F00\u6218\u672F\u964D\u843D\u4F1E\uFF01");return}(M.grounded||M.inWater)&&(M.vel.y=5.4,M.grounded=!1,M.crouch=!1,M.toggleCrouch=!1,M.slideTimer=0,Fe?.addJumpImpulse(1.6))}}function Mp(){if(!(!Fe||Fe.medkits<=0)){Fe.medkits--,M.hp=Math.min(M.maxHp,M.hp+55),M.armor=Math.min(M.maxArmor,M.armor+50);for(let r of Object.keys(M.parts))M.parts[r]=Math.min(100,M.parts[r]+65);ht(`\u5DF2\u4F7F\u7528\u6218\u672F\u7EB3\u7C73\u4FEE\u590D\u5305\uFF08\u5168\u90E8\u4F4D\u6062\u590D\uFF0C\u5269\u4F59 ${Fe.medkits}\uFF09`)}}function Du(){if(!Fe||M.vehicle)return;let r=new R;ft.getWorldDirection(r);let e=ft.position.clone().addScaledVector(r,.7),t=Fe.throwGrenade(e,r,M.id,M.team);t&&ht(`\u6295\u63B7 ${t.def.name}`)}function _o(r){r&&(fi(),M.vehicle=r,M.ads=!1,M.parachute=!1,r.driverId=M.id,dn.setVehicleDomain(r.domain),ht(`\u5DF2\u9A7E\u9A76\uFF1A${r.spec.name}`))}function zs(r=!0){let e=M.vehicle;if(!e)return;e.driverId=null,M.vehicle=null,dn.setVehicleDomain(null);let t=Math.cos(e.yaw)*2.8,n=-Math.sin(e.yaw)*2.8;M.pos.set(e.pos.x+t,e.pos.y+.5,e.pos.z+n),M.vel.set(0,0,0);let i=Ht.collider.floorAt(M.pos.x,M.pos.z,M.pos.y+1.5,-2)??0;r&&M.pos.y-i>12?(M.parachute=!0,M.grounded=!1,ht("\u9AD8\u7A7A\u79BB\u673A \xB7 \u81EA\u52A8\u5C55\u5F00 HALO \u6218\u672F\u964D\u843D\u4F1E\uFF01")):(M.pos.y=Math.max(i+.05,e.pos.y),M.grounded=!0)}function Su(){if(jt){let{gained:e,count:t}=fe.takeAllFromBox(jt);t>0&&ht(`\u4E00\u952E\u6536\u5165 ${t} \u4EF6\u7269\u8D44 (+\u20A9${e.toLocaleString()})`,2e3),fi();return}if(M.vehicle){zs(!0);return}if(fe.mode==="hazard"){let e=fe.findNearestLootBox(M.pos,4.8);if(e){jt=e,Lu();return}}let r=In.findNearest(M.pos,8.5);if(r){_o(r);return}for(let e of fe.airdrops)if(!e.looted&&M.pos.distanceTo(e.pos)<4.5){e.looted=!0,e.group.visible=!1,Fe.resupplyAll(),M.armor=100,ht("\u5DF2\u5F00\u542F\u8D85\u7EA7\u7A7A\u6295\u8865\u7ED9\u7BB1\uFF1A\u5168\u5F39\u836F + \u4E09\u7EA7\u62A4\u7532\u8865\u6EE1\uFF01");return}ht("\u9644\u8FD1\u65E0\u7269\u8D44\u7BB1\u6216\u8F7D\u5177\uFF08\u6309 J \u968F\u65F6\u53EC\u5524\u56DB\u57DF\u8F7D\u5177\uFF09")}function Ep(r){if(zi(),r==="orbit_insert"){let i=In.findByType("shuttle");i||(i=In.spawn("shuttle",new R(0,rs-110,85),0)),i.pos.set(0,rs-35,95),i.vel.set(0,0,0),i.yaw=0,_o(i),un.update(i.pos,0,!0),ht("\u5929\u68AD SSTO \u5DF2\u62B5\u8FBE SDZ-LEO \u8FD1\u5730\u8F68\u9053\u7A7A\u95F4\u7AD9 (2,065m)\uFF01\u6309 F \u53EF\u6267\u884C HALO \u518D\u5165\u8DF3\u4F1E");return}if(r==="halo_drop"){M.vehicle&&zs(!1),M.pos.copy(Je(132,165,360)),M.vel.set(0,-4,0),M.parachute=!0,M.grounded=!1,ht("\u5DF2\u542F\u52A8 360m \u9AD8\u7A7A HALO \u6218\u672F\u4F1E\u964D\uFF01WASD \u63A7\u4F1E\u843D\u5411\u5168\u56FE\u4EFB\u610F\u5C4B\u9876");return}if(M.vehicle&&zs(!1),r==="boat"){let i=In.spawn("boat",Je(112.5,274,It),.22);_o(i);return}if(r==="boat_lake"){let i=In.spawn("boat",new R(-315,It,128),Math.PI*.5);_o(i),ht("\u5DF2\u90E8\u7F72\u81F3 680m \u7EC3\u6E56\u5F00\u9614\u6C34\u57DF \xB7 \u9AD8\u901F\u5FEB\u8247\u5C31\u7EEA\uFF01");return}let e=new R(-Math.sin(M.yaw),0,-Math.cos(M.yaw)),t=M.pos.clone().addScaledVector(e,5.5),n=In.spawn(r,t,M.yaw);_o(n)}function hc(){if(!Fe||di||!M.alive)return;if(M.vehicle&&(M.vehicle.domain==="air"||M.vehicle.domain==="space")){let i=new R;ft.getWorldDirection(i);let s=M.vehicle.pos.clone().add(new R(0,1.4,0)).addScaledVector(i,3.8);Fe.spawnExternalShot(M.id,M.team,"akm",s,i,ft.position),Hi.spawnMuzzleFlash(s);return}if(M.vehicle)return;let r=new R;ft.getWorldDirection(r);let e=ft.position.clone().addScaledVector(r,M.firstPerson?.52:1.15),t=Math.hypot(M.vel.x,M.vel.z),n=Fe.fire(e,r,{ads:M.ads,moveSpeed:t,grounded:M.grounded,crouch:M.crouch,ownerId:M.id,team:M.team});n&&(M.pitch=Se.clamp(M.pitch+n.pitchKick,-1.45,1.45),M.yaw+=n.yawKick,M.recoilRecoverPitch=Math.min(.14,M.recoilRecoverPitch+n.pitchKick*.55),M.recoilRecoverYaw=Se.clamp(M.recoilRecoverYaw+n.yawKick*.45,-.08,.08),M.lastFireTime=performance.now(),n.weaponId==="awm"&&M.awpZoomStage>0&&(M.awpZoomStage=0,M.ads=!1),_n.sendFire(n.weaponId,n.origin,n.dir))}function Mo(r,e,t,n="torso"){if(!M.alive)return;let i=r;M.shieldTimer>0&&(i*=.25);let s=M.armor>0?.62:1,o=Math.max(2,Math.round(i*s));if(M.armor>0&&(M.armor=Math.max(0,M.armor-Math.round(o*.5))),M.hp-=o,M.damageFlash=1,t&&fe.emitSound(t,"fire"),n==="head")M.parts.head=Math.max(10,M.parts.head-o*1.1);else if(n==="limb"){let a=Math.random()<.5?"legL":"legR";M.parts[a]=Math.max(10,M.parts[a]-o*1.2)}else{M.parts.chest=Math.max(10,M.parts.chest-o*.9);let a=Math.random()<.5?"armL":"armR";M.parts[a]=Math.max(15,M.parts[a]-o*.45)}if(M.hp<=0){if(fe.mode==="pve"&&!M.downed){M.hp=35,M.downed=!0,ht("\u6218\u672F\u62A4\u7532\u8FC7\u8F7D\u5012\u5730\uFF01AI \u68A6\u6838\u961F\u53CB\u6B63\u5728\u8D76\u6765\u6570\u5B57\u4FEE\u590D\u6551\u63F4\u2026",4e3);return}M.hp=0,M.alive=!1,Hi.spawnDigitalDeconstruct(M.pos,3729663),ac(`${e} [\u68A6\u6838\u89E3\u6784] ${M.name}`),ht("\u5DF2\u89E6\u53D1\u865A\u62DF\u68A6\u6838\u89E3\u6784\u9000\u573A \xB7 3 \u79D2\u540E\u81EA\u52A8\u91CD\u65B0\u90E8\u7F72\u2026",3e3),setTimeout(()=>{M.hp=100,M.armor=100;for(let a of Object.keys(M.parts))M.parts[a]=100;M.alive=!0,M.downed=!1,Eo(0)},3e3)}}var lc=new Image;lc.src="/assets/map.jpg";var bu=j("compassCanvas"),ni=bu.getContext("2d");function Q_(){let r=bu.width,e=bu.height;ni.clearRect(0,0,r,e);let t=(-M.yaw*180/Math.PI%360+360)%360,n=2.6,i={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};ni.font="bold 10px monospace",ni.textAlign="center";let s=Math.floor(t-r/(2*n)),o=Math.ceil(t+r/(2*n));for(let c=s;c<=o;c++){if(c%5!==0)continue;let l=(c%360+360)%360,h=r*.5+(c-t)*n,u=l%15===0;ni.fillStyle=i[l]?"#38e8ff":u?"rgba(255,255,255,0.62)":"rgba(255,255,255,0.22)",ni.fillRect(h-.5,u?15:19,1,u?10:6),i[l]?ni.fillText(i[l],h,13):l%30===0&&(ni.fillStyle="rgba(220,235,248,0.72)",ni.fillText(String(l),h,13))}let a=(c,l,h,u)=>{let f=(Math.atan2(c-M.pos.x,-(l-M.pos.z))*(180/Math.PI)-t+540)%360-180;if(Math.abs(f)>72)return;let m=r*.5+f*n;ni.fillStyle=h,ni.font="bold 11px sans-serif",ni.fillText(u,m,24)};if(fe){for(let c of fe.soundEvents)a(c.x,c.z,c.kind==="fire"?"#ff5c38":"#38e8ff","\u25B2");if(fe.mode==="hazard")for(let c of fe.extractionZones)a(c.pos.x,c.pos.z,"#38f2a8","\u2726");else if(fe.mode==="havoc")for(let c of fe.sectors){let l=c.owner==="alpha"?"#38e8ff":c.owner==="bravo"?"#ff4e38":"#f8fafc";a(c.pos.x,c.pos.z,l,c.code)}}}var Bi=j("fullMapCanvas"),e1=Bi.getContext("2d");function uc(){let r=Bi.width,e=Bi.height,t=e1;t.fillStyle="#0d1620",t.fillRect(0,0,r,e);let n=Nr==="full"?1400:480,i=(a,c)=>[(a+n*.5)/n*r,(c+n*.5)/n*e];if(Nr==="full"){let[a,c]=i(Nt.minX,Nt.minZ),[l,h]=i(Nt.maxX,Nt.maxZ);t.fillStyle="#184452",t.fillRect(a,c,l-a,h-c),t.fillStyle="#7ad4e6",t.font="bold 12px sans-serif",t.fillText("\u7EC3\u6E56\u6C34\u57DF",(a+l)*.5-24,(c+h)*.5),t.strokeStyle="#334150",t.lineWidth=7;for(let[u,d,f,m]of[[-660,214,660,214],[-660,440,660,440],[-660,-256,660,-256],[-660,-480,660,-480],[248,-630,248,630],[485,-610,485,610],[-228,-630,-228,630]]){let[x,g]=i(u,d),[p,y]=i(f,m);t.beginPath(),t.moveTo(x,g),t.lineTo(p,y),t.stroke()}t.fillStyle="rgba(210,226,240,0.65)",t.font="11px sans-serif";for(let[u,d,f]of[["\u65B0\u6C11\u897F\u8DEF\u5546\u4E1A\u8857 \xB7 16:40",-20,268],["\u5317\u73AF\u8FD0\u6CB3\u8D27\u8FD0\u5806\u573A",-10,-370],["\u4E1C\u73AF\u9AD8\u67B6\u505C\u673A\u576A",365,-20]]){let[m,x]=i(d,f);t.fillText(u,m-45,x)}}if(lc.complete&&lc.naturalWidth>0){let[a,c]=i(-187.5,-230),[l,h]=i(187.5,238.75);t.save(),t.globalAlpha=.92,t.drawImage(lc,a,c,l-a,h-c),t.restore()}if(fe){if(fe.mode==="pubg"){let[a,c]=i(fe.zoneCenter.x,fe.zoneCenter.z),l=fe.zoneRadius/n*r;t.strokeStyle="#38a6ff",t.lineWidth=2.5,t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.stroke()}else if(fe.mode==="hazard"){for(let a of fe.lootBoxes){if(a.opened)continue;let[c,l]=i(a.pos.x,a.pos.z);t.fillStyle=a.isVault?"#ffd452":"#38e8ff",t.fillRect(c-2.5,l-2.5,5,5)}for(let a of fe.extractionZones){let[c,l]=i(a.pos.x,a.pos.z);t.strokeStyle="#38f2a8",t.lineWidth=2,t.beginPath(),t.arc(c,l,8,0,Math.PI*2),t.stroke(),t.fillStyle="#38f2a8",t.font="bold 10px sans-serif",t.fillText("\u64A4",c-5,l+3.5)}}else if(fe.mode==="havoc")for(let a of fe.sectors){let[c,l]=i(a.pos.x,a.pos.z);t.fillStyle=a.owner==="alpha"?"rgba(56,232,255,0.88)":a.owner==="bravo"?"rgba(255,78,56,0.88)":"rgba(200,210,220,0.85)",t.beginPath(),t.arc(c,l,11,0,Math.PI*2),t.fill(),t.fillStyle="#071018",t.font="bold 12px monospace",t.fillText(a.code,c-4,l+4)}}cs.forEach((a,c)=>{let l=a.x-ke,h=a.y-Ve,[u,d]=i(l,h);u<4||u>r-4||d<4||d>e-4||(t.fillStyle=a.outer?"#38f2a8":a.indoor?"#ffb838":"#18283b",t.strokeStyle="#ffffff",t.lineWidth=1.2,t.beginPath(),t.arc(u,d,7.5,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle=a.outer||a.indoor?"#091118":"#ffffff",t.font="bold 8.5px monospace",t.textAlign="center",t.fillText(String(c+1),u,d+3))}),t.textAlign="left";let[s,o]=i(M.pos.x,M.pos.z);t.fillStyle="#38e8ff",t.strokeStyle="#ffffff",t.lineWidth=2,t.beginPath(),t.arc(s,o,6,0,Math.PI*2),t.fill(),t.stroke()}var t1=["mapModal","vehModal","lobbyModal"];function zi(){for(let r of t1)j(r).hidden=!0;di=!1}function ms(r){let e=j(r),t=e.hidden;zi(),t&&(e.hidden=!1,di=!0,lt.clear(),bo=!1,document.pointerLockElement===ps&&document.exitPointerLock?.(),r==="mapModal"&&uc())}function n1(){let r=j("stopList");cs.forEach((e,t)=>{let n=document.createElement("button");n.type="button",n.className="stop-item"+(e.outer?" outer":e.indoor?" indoor":""),n.textContent=`${String(t+1).padStart(2,"0")} \xB7 ${e.name}`,n.onclick=()=>{Eo(t),zi()},r.appendChild(n)}),Bi.addEventListener("click",e=>{let t=Bi.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*Bi.width,i=(e.clientY-t.top)/t.height*Bi.height,s=Nr==="full"?1400:480,o=n/Bi.width*s-s*.5,a=i/Bi.height*s-s*.5,c=-1,l=32;if(cs.forEach((h,u)=>{let d=Math.hypot(h.x-ke-o,h.y-Ve-a);d<l&&(l=d,c=u)}),c>=0)Eo(c);else{let h=Ht.collider.spawn(o,a,2);M.pos.copy(h),M.vel.set(0,0,0),ht(`\u7A7A\u964D\u90E8\u7F72\u81F3\u5750\u6807 (${Math.round(o)}, ${Math.round(a)})`)}zi()})}n1();j("btnMapZoomFull").onclick=()=>{Nr="full",j("btnMapZoomFull").classList.add("active"),j("btnMapZoomCampus").classList.remove("active"),uc()};j("btnMapZoomCampus").onclick=()=>{Nr="campus",j("btnMapZoomCampus").classList.add("active"),j("btnMapZoomFull").classList.remove("active"),uc()};j("btnMap").onclick=j("radarBox").onclick=()=>ms("mapModal");j("closeMapBtn").onclick=zi;j("btnVehMenu").onclick=()=>ms("vehModal");j("closeVehBtn").onclick=zi;j("btnLobby").onclick=()=>ms("lobbyModal");j("closeLobbyBtn").onclick=zi;j("btnOperator").onclick=()=>vp();j("btnInspect").onclick=()=>wo();j("btnLaser").onclick=()=>{let r=Fe?.toggleLaser();j("btnLaser").classList.toggle("active",!!r),ht(r?"PEQ-15 \u6218\u672F\u6FC0\u5149\uFF1A\u5F00\u542F":"PEQ-15 \u6218\u672F\u6FC0\u5149\uFF1A\u5173\u95ED",1400)};j("btnWeather").onclick=()=>{let r=un.cyclePreset();j("btnWeather").textContent=r.label.split(" \xB7 ")[0],j("optWeather").value=String(un.presetIndex),ht(`\u5149\u5F71\u5207\u6362\uFF1A${r.label}`)};j("btnFullscreen").onclick=()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})};j("btnMute").onclick=()=>{Mn.setMuted(!Mn.muted),j("btnMute").textContent=Mn.muted?"\u58F0\u97F3\uFF1A\u5173":"\u58F0\u97F3\uFF1A\u5F00"};document.querySelectorAll("[data-spawn-veh]").forEach(r=>{r.onclick=()=>Ep(r.dataset.spawnVeh)});document.querySelectorAll("[data-mode]").forEach(r=>{r.onclick=()=>{Os=r.dataset.mode,document.querySelectorAll("[data-mode]").forEach(e=>e.classList.toggle("selected",e===r))}});j("applyLobbyBtn").onclick=()=>{let r=Number(j("optBots").value)||0,e=j("optDiff").value,t=Number(j("optWeather").value)||0,n=j("optOperator").value,i=j("optQuality").value,s=j("optTouch").value,o=j("optRoom").value.trim()||"sdz-main";Cu(n),un.applyPreset(t),j("btnWeather").textContent=un.currentPreset.label.split(" \xB7 ")[0],Oi.setMode(i),dn.setEnabled(s==="on"?!0:s==="off"?!1:Au),fe.configureMode(Os,r,e,M.pos),o!==_n.roomId&&_n.connect(o,M.name),M.kills=0,M.hp=100,M.armor=100;for(let c of Object.keys(M.parts))M.parts[c]=100;fi(),zi(),ht(`\u5DF2\u542F\u52A8\uFF1A${{hazard:"\u4E09\u89D2\u6D32 \xB7 \u70FD\u706B\u5730\u5E26\u641C\u6253\u64A4",havoc:"\u4E09\u89D2\u6D32 \xB7 \u5168\u9762\u6218\u573A\u4E94\u533A\u5F81\u670D",sandbox:"GTA5 \u5168\u56FE\u5F00\u653E\u4E16\u754C\u6C99\u76D2",pubg:"PUBG \u6218\u672F\u7ADE\u6280\u7F29\u5708",pve:"L4D2 \u68A6\u6838\u5B88\u536B\u72C2\u6F6E PVE"}[Os]||Os}\uFF08${r} Bots\uFF09`)};document.querySelectorAll("[data-slot]").forEach(r=>{r.onclick=()=>{Fe?.equipSlot(Number(r.dataset.slot)),kt.setWeapon(Fe.activeId)}});window.addEventListener("keydown",r=>{if(!(r.target.tagName==="INPUT"||r.target.tagName==="SELECT")){if(Mn.unlock(),r.code==="Escape"){if(jt){fi();return}ms("lobbyModal");return}if(r.code==="KeyM"&&!r.repeat){ms("mapModal");return}if(r.code==="KeyJ"&&!r.repeat){ms("vehModal");return}if(!di){if(lt.add(r.code),r.code==="ControlLeft"||r.code==="ControlRight"){M.ctrlCrouch=!0;return}if(!r.repeat)if(r.code==="Space")r.preventDefault(),_p();else if(r.code==="KeyC")Math.hypot(M.vel.x,M.vel.z)>4.6&&!lt.has("ShiftLeft")&&!lt.has("ShiftRight")?Iu(12.8):M.toggleCrouch=!M.toggleCrouch;else if(r.code==="KeyX")Pu();else if(r.code==="KeyO")vp();else if(r.code==="KeyI")wo();else if(r.code==="KeyU")j("btnLaser").click();else if(r.code==="KeyV")M.firstPerson=!M.firstPerson,ht(M.firstPerson?"\u5207\u6362\uFF1ACS:GO \u7B2C\u4E00\u4EBA\u79F0\u89C6\u89D2 (1P)":"\u5207\u6362\uFF1A\u7B2C\u4E09\u4EBA\u79F0\u8D8A\u80A9\u89C6\u89D2 (3P)");else if(r.code==="KeyQ"){if(lt.has("AltLeft")||lt.has("AltRight"))M.lean=M.lean===-1?0:-1;else if(Fe){let e=Fe.quickSwitch();kt.setWeapon(Fe.activeId),M.awpZoomStage=0,M.ads=!1,ht(`\u5FEB\u901F\u5207\u67AA\uFF1A${e.name}`,1200)}}else if(r.code==="KeyE")lt.has("AltLeft")||lt.has("AltRight")?M.lean=M.lean===1?0:1:Su();else if(r.code==="KeyZ")M.lean=M.lean===-1?1:M.lean===1?0:-1;else if(r.code==="KeyR")M.awpZoomStage=0,M.ads=!1,Fe?.startReload();else if(r.code==="KeyB"){let e=Fe?.toggleFireMode();ht(e?"\u5F00\u706B\u6A21\u5F0F\uFF1A\u5168\u81EA\u52A8":"\u5F00\u706B\u6A21\u5F0F\uFF1A\u5355\u53D1\u70B9\u5C04")}else if(r.code==="KeyG")Du();else if(r.code==="KeyT"){let e=Fe?.cycleThrowable();e&&ht(`\u5207\u6362\u6295\u63B7\u7269\uFF1A${e.name}`)}else if(r.code==="KeyH")Mp();else if(r.code==="KeyF"){let e=!M.vehicle&&fe?.mode==="hazard"?fe.findNearestLootBox(M.pos,4.8):null,t=M.vehicle?null:In?.findNearest(M.pos,8.5);jt||M.vehicle||e||t?Su():wo()}else if(r.code==="KeyK"&&M.vehicle)In.toggleHeadlights(M.vehicle);else if(r.code==="KeyL")j("btnWeather").click();else if(r.code==="F3"){r.preventDefault();let e=new R;ft.getWorldDirection(e);let t=Ht.collider.raycastWorld(ft.position,e,180);t&&_n.sendPing(t.point)}else/^Digit[1-5]$/.test(r.code)&&(Fe?.equipSlot(Number(r.code.slice(5))),kt.setWeapon(Fe.activeId),M.awpZoomStage=0,M.ads=!1)}}});window.addEventListener("keyup",r=>{lt.delete(r.code),(r.code==="ControlLeft"||r.code==="ControlRight")&&(M.ctrlCrouch=!1)});window.addEventListener("blur",()=>{lt.clear(),M.ctrlCrouch=!1,bo=!1,Ru=!1});ps.addEventListener("wheel",r=>{if(di||dn.enabled||M.vehicle||!Fe)return;let e=r.deltaY>0?1:-1;Fe.cycleWeapon(e),kt.setWeapon(Fe.activeId),M.awpZoomStage=0,M.ads=!1},{passive:!0});ps.addEventListener("contextmenu",r=>r.preventDefault());ps.addEventListener("pointerdown",r=>{if(!(di||dn.enabled)){if(Mn.unlock(),r.button===0)bo=!0,document.pointerLockElement!==ps&&(ps.requestPointerLock?.()?.catch?.(()=>{}),Fs={x:r.clientX,y:r.clientY}),hc();else if(r.button===2)Ru=!0,Fe?.activeId==="awm"?(M.awpZoomStage=(M.awpZoomStage+1)%3,M.ads=M.awpZoomStage>0):M.ads=!0;else if(r.button===1){r.preventDefault();let e=new R;ft.getWorldDirection(e);let t=Ht.collider.raycastWorld(ft.position,e,180);t&&_n.sendPing(t.point)}}});window.addEventListener("pointerup",r=>{r.button===0&&(bo=!1,Fs=null),r.button===2&&(Ru=!1,Fe?.activeId!=="awm"&&(M.ads=!1))});window.addEventListener("mousemove",r=>{if(di||dn.enabled)return;let e=0,t=0;if(document.pointerLockElement===ps)e=r.movementX,t=r.movementY;else if(Fs)e=r.clientX-Fs.x,t=r.clientY-Fs.y,Fs.x=r.clientX,Fs.y=r.clientY;else return;let n=M.ads?M.awpZoomStage===2?55e-5:.0011:.002;lt.has("AltLeft")||lt.has("AltRight")?M.freeLookYawOffset=Se.clamp(M.freeLookYawOffset-e*n,-2.1,2.1):(M.yaw-=e*n,M.freeLookYawOffset=Se.lerp(M.freeLookYawOffset,0,.25)),M.pitch=Se.clamp(M.pitch-t*n,-1.44,1.44),M.firstPerson&&!M.vehicle&&Fe?.addLookSway(e,t)});window.addEventListener("resize",()=>{ft.aspect=window.innerWidth/Math.max(1,window.innerHeight),ft.updateProjectionMatrix(),Oi.applyScale()});var _u=new R,Mu=new R,i1={point:new R,normal:new R,distance:0,role:"stone"},xp=performance.now(),Eu=0,Tu={calls:0,triangles:0};function s1(r){if(!M.alive)return;if(M.skillCd>0&&(M.skillCd=Math.max(0,M.skillCd-r)),M.shieldTimer>0&&(M.shieldTimer-=r,M.shieldTimer<=0&&kt.setShieldVisible(!1)),M.sonarTimer>0&&(M.sonarTimer-=r,M.sonarRadius=M.sonarRadius<155?M.sonarRadius+r*58:-1,M.sonarTimer<=0&&(M.sonarRadius=-1,fe?.setSonarHighlightAll(!1))),M.vehicle){let i=M.vehicle,s=dn.vehicleBtns,o={forward:(lt.has("KeyW")||lt.has("ArrowUp")?1:0)||s.forward,backward:(lt.has("KeyS")||lt.has("ArrowDown")?1:0)||s.backward,left:(lt.has("KeyA")||lt.has("ArrowLeft")?1:0)||s.left,right:(lt.has("KeyD")||lt.has("ArrowRight")?1:0)||s.right,up:(lt.has("Space")?1:0)||s.up,down:(lt.has("ControlLeft")||lt.has("KeyC")?1:0)||s.down,yawLeft:lt.has("KeyQ")?1:0,yawRight:lt.has("KeyE")?1:0,strafeLeft:0,strafeRight:0,boost:lt.has("ShiftLeft")||lt.has("ShiftRight")||!!s.boost,handbrake:lt.has("Space")&&i.domain==="ground"};In.update(r,i,o,ft.position),M.pos.copy(i.pos),M.yaw=i.yaw,kt.root.visible=i.domain==="water"||i.type==="heli",kt.root.position.set(i.pos.x,i.pos.y+.5,i.pos.z),kt.root.rotation.y=i.yaw,kt.updateAnimation(r,{seated:!0});return}if(In.update(r,null,null,ft.position),M.crouch=M.ctrlCrouch||M.toggleCrouch,performance.now()-M.lastFireTime>130&&(Math.abs(M.recoilRecoverPitch)>5e-4||Math.abs(M.recoilRecoverYaw)>5e-4)){let i=Math.min(1,r*11),s=M.recoilRecoverPitch*i,o=M.recoilRecoverYaw*i;M.pitch=Se.clamp(M.pitch-s,-1.44,1.44),M.yaw-=o,M.recoilRecoverPitch-=s,M.recoilRecoverYaw-=o}let e=!1;if(M.slideTimer>0)M.slideTimer-=r,M.vel.x*=Math.max(0,1-1.8*r),M.vel.z*=Math.max(0,1-1.8*r),M.slideTimer<=0&&(M.toggleCrouch=!1);else{let i=(lt.has("KeyW")?1:0)-(lt.has("KeyS")?1:0)-dn.joy.y,s=(lt.has("KeyD")?1:0)-(lt.has("KeyA")?1:0)+dn.joy.x;e=(lt.has("ShiftLeft")||lt.has("ShiftRight"))&&!M.crouch&&!M.downed;let o=Fe?.activeDef?.moveSpeedMult||1,a=(dn.joy.sprint?7.2:5.35)*o,c=M.downed?1.3:M.parachute?12:M.crouch?2.25:e?2.45:M.ads?2.75:a,l=Math.hypot(i,s),h=l>1?1/l:1,u=Math.cos(M.yaw),d=Math.sin(M.yaw),f=(s*h*u-i*h*d)*c,m=(-s*h*d-i*h*u)*c,x=M.grounded?l>.05?20:28:4.2,g=1-Math.exp(-x*r);M.vel.x+=(f-M.vel.x)*g,M.vel.z+=(m-M.vel.z)*g}if(!M.grounded){let i=M.parachute?3.2:12.8;M.vel.y-=i*r,M.parachute&&M.vel.y<-5.8&&(M.vel.y=-5.8)}let t=Ht.collider.moveCharacter(M.pos,M.vel.x*r,M.vel.z*r,{crouch:M.crouch||M.slideTimer>0,airborne:!M.grounded});M.inWater=t.inWater,M.grounded?!t.grounded&&M.pos.y>t.groundY+.45&&(M.grounded=!1):(M.pos.y+=M.vel.y*r,M.pos.y<=t.groundY+.04&&(M.pos.y=t.groundY,M.vel.y=0,M.grounded=!0,M.parachute=!1,Fe?.addJumpImpulse(-2.2),Mn.playFootstep(M.inWater?"water":"stone",5.5)));let n=Math.hypot(M.vel.x,M.vel.z);if(M.grounded&&n>1.2&&!e&&!M.crouch&&M.slideTimer<=0){M.stepPhase+=n*r*2.2;let i=Math.floor(M.stepPhase/Math.PI);i!==M.lastStepHalf&&(M.lastStepHalf=i,Mn.playFootstep(M.inWater?"water":"stone",n))}jt&&M.pos.distanceTo(jt.pos)>5.5&&fi(),kt.root.visible=!M.firstPerson&&!M.ads,kt.root.position.copy(M.pos),kt.root.rotation.y=M.yaw,kt.updateAnimation(r,{speed:n,crouch:M.crouch,sliding:M.slideTimer>0,lean:M.lean,pitch:M.pitch,parachute:M.parachute,downed:M.downed})}function r1(r){let e=Fe.activeDef,t=M.awpZoomStage===1?34:e.adsFov,n=e.id==="awm"?t:e.optic==="4x"?e.adsFov:58,i=M.vehicle?M.vehicle.domain==="space"?76:70:M.ads?n:M.slideTimer>0?80:M.firstPerson?74:64;Math.abs(ft.fov-i)>.08&&(ft.fov=Se.lerp(ft.fov,i,Math.min(1,r*16)),ft.updateProjectionMatrix());let s=!M.vehicle&&M.ads&&(e.optic==="4x"||e.optic==="8x");j("scopeOverlay").hidden=!s;let o=j("crosshair");if(o.style.opacity=s||M.vehicle?"0":"1",o.classList.toggle("awp-unscoped",e.id==="awm"&&!M.ads),!s&&!M.vehicle){let d=Math.hypot(M.vel.x,M.vel.z),f=Fe.getDynamicSpread(d,M.grounded,M.crouch,M.ads),m=Se.clamp(2.2+f*380,2,22),x=o.querySelector(".ch-t"),g=o.querySelector(".ch-b"),p=o.querySelector(".ch-l"),y=o.querySelector(".ch-r");x&&(x.style.transform=`translateY(${(-m).toFixed(1)}px)`),g&&(g.style.transform=`translateY(${m.toFixed(1)}px)`),p&&(p.style.transform=`translateX(${(-m).toFixed(1)}px)`),y&&(y.style.transform=`translateX(${m.toFixed(1)}px)`)}let a=M.yaw+(lt.has("AltLeft")||lt.has("AltRight")?M.freeLookYawOffset:0);if(M.vehicle){let d=M.vehicle,f=d.spec.camDist,m=d.spec.camHeight,x=Math.sin(d.yaw)*f,g=Math.cos(d.yaw)*f,p=new R(d.pos.x+x,d.pos.y+m,d.pos.z+g);ft.position.lerp(p,Math.min(1,r*10)),ft.lookAt(d.pos.x-Math.sin(d.yaw)*6,d.pos.y+1.4,d.pos.z-Math.cos(d.yaw)*6);return}let c=M.downed?.55:M.slideTimer>0?.85:M.crouch?1.15:1.62,l=M.lean*.42,h=Math.cos(a),u=-Math.sin(a);if(M.firstPerson||M.ads)ft.position.set(M.pos.x+h*l,M.pos.y+c,M.pos.z+u*l),ft.rotation.set(M.pitch,a,-M.lean*.12,"YXZ");else{let d=(M.lean===-1?-.58:.58)+l*.5,f=M.parachute?6.5:3.05;Mu.set(M.pos.x+h*d,M.pos.y+c+.12,M.pos.z+u*d);let m=Math.cos(M.pitch),x=Math.sin(M.pitch);_u.set(Math.sin(a)*m,-x,Math.cos(a)*m).normalize();let g=Ht.collider.raycastWorld(Mu,_u,f,i1),p=g?Math.max(.45,g.distance-.25):f;ft.position.copy(Mu).addScaledVector(_u,p),ft.rotation.set(M.pitch,a,0,"YXZ")}}function o1(){let r={partHead:M.parts.head,partChest:M.parts.chest,partArmL:M.parts.armL,partArmR:M.parts.armR,partLegL:M.parts.legL,partLegR:M.parts.legR};for(let[e,t]of Object.entries(r)){let n=j(e);n&&(n.classList.toggle("warn",t<70&&t>=35),n.classList.toggle("crit",t<35))}}function a1(r){let e=Ch(M.pos.x,M.pos.y,M.pos.z);j("hudLocation").textContent=e,j("radarLoc").textContent=e,j("hudPerf").textContent=`${Oi.fps} FPS \xB7 ${r.calls} DC`,j("hpBar").style.width=`${Math.max(0,M.hp)}%`,j("hpVal").textContent=String(Math.round(M.hp)),j("armorBar").style.width=`${Math.max(0,M.armor)}%`,j("armorVal").textContent=String(Math.round(M.armor)),o1(),j("hudStance").textContent=M.vehicle?`${M.vehicle.spec.name}`:`${M.slideTimer>0?"\u6ED1\u94F2":M.parachute?"\u4F1E\u964D":M.crouch?"\u8E72\u59FF":M.inWater?"\u6D89\u6C34":"\u7AD9\u7ACB"} \xB7 ${M.firstPerson?"1P":"3P"}`;let t=Fe.activeThrowable;j("hudThrow").textContent=`${t.name.slice(0,2)}\xD7${Fe.throwableCounts[t.id]} \xB7 \u836F\xD7${Fe.medkits}`;let n=Hs[M.operatorId];if(j("hudOperatorName").textContent=n.shortName,j("hudSkillStatus").innerHTML=M.skillCd>0?`<span style="color:var(--amber)">${M.skillCd.toFixed(0)}s \u5145\u80FD</span>`:`<span class="skill-key">X</span> ${n.skillName.slice(0,4)}\u5C31\u7EEA`,M.vehicle){let h=M.vehicle,u=Math.round(h.speed*3.6);j("hudWeaponName").textContent=h.spec.name,j("hudWeaponMeta").textContent=`\u6D77\u62D4 ${Math.round(h.pos.y)}m \xB7 \u88C5\u7532 ${Math.round(h.hp)}/${h.maxHp}`,j("hudAmmo").innerHTML=`${u} <span>km/h</span>`}else{let h=Fe.activeDef,u=Fe.activeState;j("hudWeaponName").textContent=h.name,j("hudWeaponMeta").textContent=`${h.caliber} \xB7 ${Fe.reloading?"\u6362\u5F39\u4E2D\u2026":u.auto?"\u5168\u81EA\u52A8":"\u5355\u53D1"} \xB7 Q\u5207\u67AA \xB7 Shift\u9759\u6B65 \xB7 F\u68C0\u89C6`,j("hudAmmo").innerHTML=`${u.ammo} <span>/ ${u.reserve}</span>`,document.querySelectorAll("[data-slot]").forEach(d=>{d.classList.toggle("active",Number(d.dataset.slot)===h.slot)}),j("btnLaser").classList.toggle("active",Fe.laserEnabled)}if(j("havocBar").hidden=fe.mode!=="havoc",fe.mode==="hazard"){let h=fe.lootBoxes.filter(u=>!u.opened).length;if(j("hudModeStats").textContent=`\u70FD\u706B\u5730\u5E26 \xB7 \u8D44\u4EA7 \u20A9${fe.bagValue.toLocaleString()} \xB7 \u7269\u8D44\u7BB1 ${h} \xB7 \u6DD8\u6C70 ${M.kills}`,fe.extractActiveZone&&!fe.hazardExtracted){let u=Math.max(0,10-fe.extractProgress);j("extractBanner").textContent=`\u7EFF\u70DF\u64A4\u79BB\u4E2D\uFF08${fe.extractActiveZone.label}\uFF09\u2026 ${u.toFixed(1)}s`,j("extractBanner").hidden=!1}else j("extractBanner").hidden=!0}else if(fe.mode==="havoc"){j("extractBanner").hidden=!0,j("hudModeStats").textContent=`\u5168\u9762\u6218\u573A 1.4km \xB7 \u6DD8\u6C70 ${M.kills}`,j("havocAlphaTkt").textContent=String(fe.alphaTickets),j("havocBravoTkt").textContent=String(fe.bravoTickets);for(let h of fe.sectors){let u=document.querySelector(`[data-sec="${h.code}"]`);u&&(u.classList.toggle("alpha",h.owner==="alpha"),u.classList.toggle("bravo",h.owner==="bravo"))}}else if(fe.mode==="pubg"){j("extractBanner").hidden=!0;let h=fe.bots.filter(u=>u.alive).length+(M.alive?1:0);j("hudModeStats").textContent=`PUBG \u7F29\u5708\u7B2C${fe.zonePhase}\u9636 \xB7 \u5B58\u6D3B ${h} \xB7 \u6DD8\u6C70 ${M.kills}`}else if(fe.mode==="pve"){j("extractBanner").hidden=!0;let h=fe.bots.filter(u=>u.alive&&u.team==="synth").length+fe.pveRemaining;j("hudModeStats").textContent=`\u68A6\u6838\u72C2\u6F6E \u7B2C${fe.pveWave}\u6CE2 \xB7 \u6B8B\u4F59 ${h} \xB7 \u6DD8\u6C70 ${M.kills}`}else j("extractBanner").hidden=!0,j("hudModeStats").textContent=`\u5168\u56FE\u6C99\u76D2 \xB7 \u6DD8\u6C70 ${M.kills} \xB7 \u7A7F\u73AF ${fe.ringsCleared}/${fe.stuntRings.length}`;j("hudWanted").textContent=fe.wantedLevel>0?"\u2605".repeat(fe.wantedLevel):"";let i=!M.vehicle&&fe.mode==="hazard"?fe.findNearestLootBox(M.pos,4.8):null,s=M.vehicle?null:In.findNearest(M.pos,7.5);i&&!jt&&!di?(j("interactPrompt").textContent=`\u6309 F \u641C\u7D22\uFF1A${i.label}`,j("interactPrompt").hidden=!1):s&&!di?(j("interactPrompt").textContent=`\u6309 F \u9A7E\u9A76\uFF1A${s.spec.name}`,j("interactPrompt").hidden=!1):j("interactPrompt").hidden=!0;let o=M.pos.x+ke,a=M.pos.z+Ve,c=Se.clamp(.5+(o-150)/375,.05,.95),l=Se.clamp(.5+(a-218)/468.75,.05,.95);j("radarImg").style.transform=`translate(${(-c*100).toFixed(2)}%, ${(-l*100).toFixed(2)}%)`,j("radarPlayer").style.transform=`translate(-50%, -50%) rotate(${(-M.yaw*180/Math.PI).toFixed(1)}deg)`,Q_(),j("mapModal").hidden||uc()}function wp(r){requestAnimationFrame(wp);let e=r-xp;xp=r;let t=Math.min(.05,Math.max(.001,e*.001));if(!di){(bo||dn.firing)&&Fe?.activeState?.auto&&hc(),s1(t),r1(t);let i=fe.getCombatActors(M,_n.getRemoteActors()),s=Math.hypot(M.vel.x,M.vel.z);Fe.updateViewModel(t,M.firstPerson||M.ads,M.ads,s>.3,s,!!M.vehicle),Fe.update(t,i,o=>{if(o.target.id==="local")Mo(o.rawDamage,o.attackerId,o.point,o.zone);else if(o.target.avatar&&o.target.id.startsWith("bot_")){let a=fe.damageBot(o.target,o.rawDamage,o.zone,o.attackerId,(c,l,h)=>{l==="local"&&(M.kills++,fe.triggerWanted(1,M.pos),Mn.playHitConfirm(h,!0)),ac(`${l==="local"?M.name:l} ${h?"[\u7206\u5934\u89E3\u6784]":"[\u68A6\u6838\u89E3\u6784]"} ${c.name}`)});o.attackerId==="local"&&(gp(o.zone==="head"),a.eliminated||Mn.playHitConfirm(o.zone==="head",!1))}else o.attackerId==="local"&&(gp(o.zone==="head"),Mn.playHitConfirm(o.zone==="head",!1),_n.sendHit(o.target.id,o.rawDamage,o.zone,o.weaponId))},o=>{for(let a of i){if(!a.alive)continue;let c=a.pos.distanceTo(o.pos);if(c<o.def.radius){let l=o.def.damage*(1-c/o.def.radius);a.id==="local"?Mo(l*.5,"\u8109\u51B2\u624B\u96F7",o.pos,"torso"):a.id.startsWith("bot_")&&fe.damageBot(a,l,"torso",o.ownerId,(h,u)=>{u==="local"&&M.kills++,ac(`${M.name} [\u8109\u51B2\u7206\u7834] ${h.name}`)})}}}),fe.update(t,M,_n.getRemoteActors(),{onNotice:ht,onZoneDamage:o=>Mo(o,"\u7535\u78C1\u6F14\u8BAD\u5708",M.pos,"torso"),onAirdropLoot:()=>{M.armor=100,ht("\u7A7A\u6295\u7BB1\u5DF2\u641C\u522E\uFF1A\u5168\u5F39\u836F + \u4E09\u7EA7\u62A4\u7532\u6EE1\u5145\uFF01")},onPlayerDamaged:(o,a,c,l)=>Mo(o,a,c,l),onSquadRevive:o=>{M.downed=!1,M.hp=75;for(let a of Object.keys(M.parts))M.parts[a]=100;ht(`${o} \u5DF2\u5B8C\u6210\u6218\u672F\u6570\u5B57\u590D\u82CF\u6551\u63F4\uFF01`)},onBotEliminated:(o,a)=>ac(`${a} [\u68A6\u6838\u89E3\u6784] ${o.name}`),onVictory:o=>ht(o,6500)}),_n.update(t,{x:M.pos.x,y:M.pos.y,z:M.pos.z,yaw:M.yaw,pitch:M.pitch,speed:s,crouch:M.crouch,lean:M.lean,parachute:M.parachute,weaponId:Fe.activeId,operatorId:M.operatorId,vehicleId:M.vehicle?.id||null,hp:M.hp,alive:M.alive,mode:fe.mode})}if(Hi.update(t),cc>0&&(cc-=t,cc<=0&&j("hitMarker").classList.remove("show")),M.damageFlash>0&&(M.damageFlash=Math.max(0,M.damageFlash-t*2.8)),un.update(ft.position,t,!1),Ht.update(ft,r,t,Oi),Ui){let i=un.currentPreset;Ui.uniforms.uDamageFlash.value=M.damageFlash,Ui.uniforms.uDreamcore.value=i.dreamcore??.72,Ui.uniforms.uWetness.value=i.wetness??.55,Ui.uniforms.uSonarRadius.value=M.sonarRadius,Ui.uniforms.uTime.value=r*.001,un.updateSunScreenUniform(ft,Ui.uniforms.uSunScreenPos.value)}let n;Ui&&Oi.usePost&&ft.position.y<1400?n=Ui.render(Vn,ft):(rn.render(Vn,ft),n={calls:rn.info.render.calls,triangles:rn.info.render.triangles}),Tu=n,Oi.tick(e,r),Eu+=t,Eu>=.08&&(Eu=0,a1(n))}async function c1(){let r=j("splashBar"),e=j("splashMsg");await Ht.load((i,s)=>{r.style.width=`${i}%`,e.textContent=s}),Fe=new nc(Vn,ft,Ht.collider,Hi,Mn,Ht.pond),In=new ic(Vn,Ht.collider,Ht.pond,Hi),In.spawnDefaults(),fe=new sc(Vn,Ht.collider,Fe,Hi,Mn);let t=Fi.has("bots")?Number(Fi.get("bots")):14;j("optBots").value=String(t),j("optOperator").value=M.operatorId,document.querySelectorAll("[data-mode]").forEach(i=>{i.classList.toggle("selected",i.dataset.mode===Os)}),fe.configureMode(Os,t,"standard",M.pos),_n=new rc(Vn,{onStatus:i=>{j("hudNet").textContent=i},onRosterChange:i=>{j("hudNet").textContent=`\u623F\u95F4 ${_n.roomId} \xB7 ${i}\u4EBA\u5728\u7EBF`},onRemoteFire:i=>{let s=new R(i.origin.x,i.origin.y,i.origin.z);Fe.spawnExternalShot(i.id,"alpha",i.weaponId,s,new R(i.dir.x,i.dir.y,i.dir.z),ft.position),fe.emitSound(s,"fire")},onLocalHit:i=>Mo(i.damage,i.attackerName||"\u8054\u673A\u5E72\u5458",M.pos,i.zone),onNotice:ht});let n=Fi.get("room")||"sdz-main";j("optRoom").value=n,_n.connect(n,M.name),Eo(0);try{rn.compile(Vn,ft)}catch{}j("splash").classList.add("hidden"),setTimeout(()=>{j("splash").style.display="none"},400),window.__SDZGTA__={version:"2.0.0",gpuRenderer:wu,isSoftwareGpu:So,isMobile:Ur,ready:!0,waitInteriors:()=>Ht.interiorsReady,teleportStop:i=>Eo(i),setPose:(i,s,o,a=0,c=0)=>{M.vehicle&&zs(!1),M.pos.copy(Je(i,s,o)),M.yaw=a,M.pitch=c,M.vel.set(0,0,0),M.grounded=!0,M.parachute=!1,j("noticeToast").hidden=!0,un.update(M.pos,0,!0)},setWorldPose:(i,s,o,a=0,c=0)=>{M.vehicle&&zs(!1),M.pos.set(i,s,o),M.yaw=a,M.pitch=c,M.vel.set(0,0,0),M.grounded=!0,M.parachute=!1,j("noticeToast").hidden=!0,un.update(M.pos,0,!0)},setView:({firstPerson:i,ads:s,weaponId:o})=>{o&&(Fe.equip(o),kt.setWeapon(o)),typeof i=="boolean"&&(M.firstPerson=i),typeof s=="boolean"&&(M.ads=s)},setOperator:i=>Cu(i),triggerSkill:()=>(M.skillCd=0,Pu()),triggerInspect:()=>wo(),toggleLaser:()=>Fe.toggleLaser(),openNearestLoot:()=>{let i=fe.findNearestLootBox(M.pos,40)||fe.lootBoxes[0];return i?(jt=i,Lu(),!0):!1},takeAllLoot:()=>{if(!jt)return{gained:0,count:0};let i=fe.takeAllFromBox(jt);return fi(),i},setMode:(i,s=14)=>{Os=i,fe.configureMode(i,s,"standard",M.pos)},setWeather:i=>{un.applyPreset(i),j("btnWeather").textContent=un.currentPreset.label.split(" \xB7 ")[0]},setTouchHud:i=>dn.setEnabled(!!i),deployVehicle:i=>Ep(i),exitVehicle:()=>zs(!0),fire:()=>hc(),throwGrenade:()=>Du(),toggleMap:(i="full")=>{Nr=i,ms("mapModal")},closeModals:()=>{zi(),fi()},triggerDemoDeconstruct:()=>{let i=new R(-Math.sin(M.yaw),0,-Math.cos(M.yaw)),s=M.pos.clone().addScaledVector(i,5.5);Hi.spawnDigitalDeconstruct(s,3729663),Hi.spawnExplosion(s,4)},getMetrics:()=>({version:"2.0.0",gpuRenderer:wu,fps:Oi.fps,emaMs:Number(Oi.emaMs.toFixed(2)),dpr:Oi.scale,drawCalls:Tu.calls,triangles:Tu.triangles,interiorsLoaded:Ht.interiorsLoaded,sectorsLoaded:Ht.stats.sectorsLoaded,interiorDrawCalls:Ht.stats.interiorDrawCalls,outerBuildings:Ht.stats.outerBuildings,portalCuts:Ht.stats.portalCuts,colliderFaces:Ht.collider.faceCount,mode:fe.mode,weather:un.currentPreset.id,operatorId:M.operatorId,bagValue:fe.bagValue,lootBoxesTotal:fe.lootBoxes.length,extractionZones:fe.extractionZones.length,havocSectors:fe.sectors.map(i=>({code:i.code,owner:i.owner})),havocTickets:{alpha:fe.alphaTickets,bravo:fe.bravoTickets},pos:{x:+M.pos.x.toFixed(2),y:+M.pos.y.toFixed(2),z:+M.pos.z.toFixed(2)},sitePos:{x:+(M.pos.x+ke).toFixed(2),y:+(M.pos.z+Ve).toFixed(2),z:+M.pos.y.toFixed(2)},area:Ch(M.pos.x,M.pos.y,M.pos.z),hp:M.hp,armor:M.armor,kills:M.kills,weapon:Fe.activeId,ammo:Fe.activeState.ammo,laserEnabled:Fe.laserEnabled,inspecting:Fe.inspectTimer>0,vehicle:M.vehicle?.type||null,botsAlive:fe.bots.filter(i=>i.alive).length,peersConnected:_n.peers.size,wsConnected:_n.connected,touchEnabled:dn.enabled})},requestAnimationFrame(wp)}c1().catch(r=>{console.error("[SDZGTA V2.0] Boot failed:",r),j("splashMsg").textContent=`\u542F\u52A8\u5931\u8D25\uFF1A${r.message}`});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
