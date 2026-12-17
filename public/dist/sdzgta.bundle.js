var El="170";var Mf=0,kh=1,Ef=2;var od=1,Sl=2,Qn=3,En=0,rn=1,rt=2,Ti=0,Bs=1,Vh=2,Gh=3,Wh=4,Sf=5,ss=100,bf=101,wf=102,Tf=103,Af=104,Rf=200,Cf=201,If=202,Pf=203,hc=204,uc=205,Lf=206,Df=207,Nf=208,Uf=209,Bf=210,Ff=211,Of=212,zf=213,Hf=214,dc=0,fc=1,pc=2,Hs=3,mc=4,gc=5,xc=6,yc=7,ad=0,kf=1,Vf=2,Ai=0,Gf=1,Wf=2,Xf=3,bl=4,qf=5,Yf=6,Zf=7,Xh="attached",$f="detached",cd=300,ks=301,Vs=302,Gs=303,_c=304,ta=306,ii=1e3,ei=1001,Pr=1002,$t=1003,wl=1004;var Ns=1005;var Rt=1006,Ar=1007;var nn=1008;var si=1009,ld=1010,hd=1011,Lr=1012,Tl=1013,ri=1014,Un=1015,us=1016,Al=1017,Rl=1018,Ws=1020,ud=35902,dd=1021,fd=1022,sn=1023,pd=1024,md=1025,Fs=1026,Xs=1027,Cl=1028,Il=1029,gd=1030,Pl=1031;var Ll=1033,Ro=33776,Co=33777,Io=33778,Po=33779,vc=35840,Mc=35841,Ec=35842,Sc=35843,bc=36196,wc=37492,Tc=37496,Ac=37808,Rc=37809,Cc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Nc=37815,Uc=37816,Bc=37817,Fc=37818,Oc=37819,zc=37820,Hc=37821,Lo=36492,kc=36494,Vc=36495,xd=36283,Gc=36284,Wc=36285,Xc=36286;var qs=2300,Ys=2301,La=2302,qh=2400,Yh=2401,Zh=2402,Kf=2500;var yd=0,na=1,Vr=2,Jf=3200,jf=3201;var _d=0,Qf=1,Vn="",Tt="srgb",Kt="srgb-linear",ia="linear",yt="srgb";var _s=7680;var $h=519,ep=512,tp=513,np=514,vd=515,ip=516,sp=517,rp=518,op=519,qc=35044;var Kh="300 es",ti=2e3,Do=2001,Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,Rr=Math.PI/180,Zs=180/Math.PI;function Bn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[s&255]+qt[s>>8&255]+qt[s>>16&255]+qt[s>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Zt(s,e,t){return Math.max(e,Math.min(t,s))}function Dl(s,e){return(s%e+e)%e}function ap(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function cp(s,e,t){return s!==e?(t-s)/(e-s):0}function Cr(s,e,t){return(1-t)*s+t*e}function lp(s,e,t,n){return Cr(s,e,1-Math.exp(-t*n))}function hp(s,e=1){return e-Math.abs(Dl(s,e*2)-e)}function up(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function dp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function fp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function pp(s,e){return s+Math.random()*(e-s)}function mp(s){return s*(.5-Math.random())}function gp(s){s!==void 0&&(Jh=s);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xp(s){return s*Rr}function yp(s){return s*Zs}function _p(s){return(s&s-1)===0&&s!==0}function vp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ep(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Oe={DEG2RAD:Rr,RAD2DEG:Zs,generateUUID:Bn,clamp:Zt,euclideanModulo:Dl,mapLinear:ap,inverseLerp:cp,lerp:Cr,damp:lp,pingpong:hp,smoothstep:up,smootherstep:dp,randInt:fp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:xp,radToDeg:yp,isPowerOfTwo:_p,ceilPowerOfTwo:vp,floorPowerOfTwo:Mp,setQuaternionFromProperEuler:Ep,normalize:gt,denormalize:Nn},Fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],y=i[4],_=i[7],b=i[2],A=i[5],R=i[8];return r[0]=o*x+a*v+c*b,r[3]=o*g+a*y+c*A,r[6]=o*p+a*_+c*R,r[1]=l*x+h*v+u*b,r[4]=l*g+h*y+u*A,r[7]=l*p+h*_+u*R,r[2]=d*x+f*v+m*b,r[5]=d*g+f*y+m*A,r[8]=d*p+f*_+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Da.makeScale(e,t)),this}rotate(e){return this.premultiply(Da.makeRotation(-e)),this}translate(e,t){return this.premultiply(Da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Da=new ke;function Md(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sp(){let s=Dr("canvas");return s.style.display="block",s}var jh={};function wr(s){s in jh||(jh[s]=!0,console.warn(s))}function bp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wp(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Tp(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ke={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?ia:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qh=[.64,.33,.3,.6,.15,.06],eu=[.2126,.7152,.0722],tu=[.3127,.329],nu=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[Kt]:{primaries:Qh,whitePoint:tu,transfer:ia,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:eu,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:Qh,whitePoint:tu,transfer:yt,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:eu,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}});var vs,Yc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vs===void 0&&(vs=Dr("canvas")),vs.width=e.width,vs.height=e.height;let n=vs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ap=0,No=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Na(i[o].image)):r.push(Na(i[o]))}else r=Na(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Na(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rp=0,Ht=class s extends Ri{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ei,i=ei,r=Rt,o=nn,a=sn,c=si,l=s.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Bn(),this.name="",this.source=new No(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=cd;Ht.DEFAULT_ANISOTROPY=1;var Ye=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,b=(p+1)/2,A=(h+d)/4,R=(u+x)/4,I=(m+g)/4;return y>_&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=R/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=I/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=R/r,i=I/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends Ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new No(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uo=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),A=Math.atan2(b,p*v);g=Math.sin(g*A)/b,a=Math.sin(a*A)/b}let _=a*v;if(c=c*g+d*_,l=l*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new C,su=new Qt,Nt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),to.subVectors(this.max,xr),Ms.subVectors(e.a,xr),Es.subVectors(e.b,xr),Ss.subVectors(e.c,xr),_i.subVectors(Es,Ms),vi.subVectors(Ss,Es),Ji.subVectors(Ms,Ss);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Ji.z,Ji.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Ji.z,0,-Ji.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Ji.y,Ji.x,0];return!Ba(t,Ms,Es,Ss,to)||(t=[1,0,0,0,1,0,0,0,1],!Ba(t,Ms,Es,Ss,to))?!1:(no.crossVectors(_i,vi),t=[no.x,no.y,no.z],Ba(t,Ms,Es,Ss,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new C,new C,new C,new C,new C,new C,new C,new C],In=new C,eo=new Nt,Ms=new C,Es=new C,Ss=new C,_i=new C,vi=new C,Ji=new C,xr=new C,to=new C,no=new C,ji=new C;function Ba(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ji.fromArray(s,r);let a=i.x*Math.abs(ji.x)+i.y*Math.abs(ji.y)+i.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Cp=new Nt,yr=new C,Fa=new C,fn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Fa)),this.expandByPoint(yr.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new C,Oa=new C,io=new C,Mi=new C,za=new C,so=new C,Ha=new C,$s=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oa.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Oa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(io),a=Mi.dot(this.direction),c=-Mi.dot(io),l=Mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Oa).addScaledVector(io,d),f}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,i,r){za.subVectors(t,e),so.subVectors(n,e),Ha.crossVectors(za,so);let o=this.direction.dot(Ha),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,e);let c=a*this.direction.dot(so.crossVectors(Mi,so));if(c<0)return null;let l=a*this.direction.dot(za.cross(Mi));if(l<0||c+l>o)return null;let h=-a*Mi.dot(Ha);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,Pp)}lookAt(e,t,n){let i=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ei.crossVectors(n,hn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ei.crossVectors(n,hn)),Ei.normalize(),ro.crossVectors(hn,Ei),i[0]=Ei.x,i[4]=ro.x,i[8]=hn.x,i[1]=Ei.y,i[5]=ro.y,i[9]=hn.y,i[2]=Ei.z,i[6]=ro.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],y=n[7],_=n[11],b=n[15],A=i[0],R=i[4],I=i[8],E=i[12],M=i[1],L=i[5],D=i[9],U=i[13],N=i[2],V=i[6],k=i[10],j=i[14],H=i[3],te=i[7],re=i[11],ne=i[15];return r[0]=o*A+a*M+c*N+l*H,r[4]=o*R+a*L+c*V+l*te,r[8]=o*I+a*D+c*k+l*re,r[12]=o*E+a*U+c*j+l*ne,r[1]=h*A+u*M+d*N+f*H,r[5]=h*R+u*L+d*V+f*te,r[9]=h*I+u*D+d*k+f*re,r[13]=h*E+u*U+d*j+f*ne,r[2]=m*A+x*M+g*N+p*H,r[6]=m*R+x*L+g*V+p*te,r[10]=m*I+x*D+g*k+p*re,r[14]=m*E+x*U+g*j+p*ne,r[3]=v*A+y*M+_*N+b*H,r[7]=v*R+y*L+_*V+b*te,r[11]=v*I+y*D+_*k+b*re,r[15]=v*E+y*U+_*j+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,y=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,_=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,b=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,A=t*v+n*y+i*_+r*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=v*R,e[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*R,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*R,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*R,e[4]=y*R,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*R,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*R,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*R,e[8]=_*R,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*R,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*R,e[12]=b*R,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*g+t*u*g)*R,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*R,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,v=c*l,y=c*h,_=c*u,b=n.x,A=n.y,R=n.z;return i[0]=(1-(x+p))*b,i[1]=(f+_)*b,i[2]=(m-y)*b,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(d+p))*A,i[6]=(g+v)*A,i[7]=0,i[8]=(m+y)*R,i[9]=(g-v)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=bs.set(i[0],i[1],i[2]).length(),o=bs.set(i[4],i[5],i[6]).length(),a=bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Pn.copy(this);let l=1/r,h=1/o,u=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ti){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(a===ti)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Do)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ti){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h,m,x;if(a===ti)m=(o+r)*u,x=-2*u;else if(a===Do)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new C,Pn=new we,Ip=new C(0,0,0),Pp=new C(1,1,1),Ei=new C,ro=new C,hn=new C,ru=new we,ou=new Qt,Gn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lp=0,au=new C,ws=new Qt,$n=new we,oo=new C,_r=new C,Dp=new C,Np=new Qt,cu=new C(1,0,0),lu=new C(0,1,0),hu=new C(0,0,1),uu={type:"added"},Up={type:"removed"},Ts={type:"childadded",child:null},ka={type:"childremoved",child:null},Ct=class s extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new Gn,n=new Qt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new ke}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(_r,oo,this.up):$n.lookAt(oo,_r,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),ws.setFromRotationMatrix($n),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up),ka.child=e,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ct.DEFAULT_UP=new C(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new C,Kn=new C,Va=new C,Jn=new C,As=new C,Rs=new C,du=new C,Ga=new C,Wa=new C,Xa=new C,qa=new Ye,Ya=new Ye,Za=new Ye,rs=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ln.subVectors(e,t),i.cross(Ln);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ln.subVectors(i,t),Kn.subVectors(n,t),Va.subVectors(e,t);let o=Ln.dot(Ln),a=Ln.dot(Kn),c=Ln.dot(Va),l=Kn.dot(Kn),h=Kn.dot(Va),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return qa.setScalar(0),Ya.setScalar(0),Za.setScalar(0),qa.fromBufferAttribute(e,t),Ya.fromBufferAttribute(e,n),Za.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(qa,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(e,t,n,i){return Ln.subVectors(n,t),Kn.subVectors(e,t),Ln.cross(Kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Ln.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;As.subVectors(i,n),Rs.subVectors(r,n),Ga.subVectors(e,n);let c=As.dot(Ga),l=Rs.dot(Ga);if(c<=0&&l<=0)return t.copy(n);Wa.subVectors(e,i);let h=As.dot(Wa),u=Rs.dot(Wa);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(As,o);Xa.subVectors(e,r);let f=As.dot(Xa),m=Rs.dot(Xa);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Rs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return du.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(du,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},ao={h:0,s:0,l:0};function $a(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Dl(e,1),t=Zt(t,0,1),n=Zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$a(o,r,e+1/3),this.g=$a(o,r,e),this.b=$a(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Ke.fromWorkingColorSpace(Yt.copy(this),e),Math.round(Zt(Yt.r*255,0,255))*65536+Math.round(Zt(Yt.g*255,0,255))*256+Math.round(Zt(Yt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,r=Yt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Tt){Ke.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(ao);let n=Cr(Si.h,ao.h,t),i=Cr(Si.s,ao.s,t),r=Cr(Si.l,ao.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ae;Ae.NAMES=Ed;var Bp=0,pn=class extends Ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Bn(),this.name="",this.blending=Bs,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hc&&(n.blendSrc=this.blendSrc),this.blendDst!==uc&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},at=class extends pn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new C,co=new Fe,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qc&&(e.usage=this.usage),e}};var Nr=class extends ot{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Fo=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oo=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fp=0,Mn=new we,Ka=new Ct,Cs=new C,un=new Nt,vr=new Nt,zt=new C,At=class s extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Md(e)?Oo:Fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(un.min,vr.min),un.expandByPoint(zt),zt.addVectors(un.max,vr.max),un.expandByPoint(zt)):(un.expandByPoint(vr.min),un.expandByPoint(vr.max))}un.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)zt.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(e,l),zt.add(Cs)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new C,c[I]=new C;let l=new C,h=new C,u=new C,d=new Fe,f=new Fe,m=new Fe,x=new C,g=new C;function p(I,E,M){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[I].add(x),a[E].add(x),a[M].add(x),c[I].add(g),c[E].add(g),c[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,E=v.length;I<E;++I){let M=v[I],L=M.start,D=M.count;for(let U=L,N=L+D;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new C,_=new C,b=new C,A=new C;function R(I){b.fromBufferAttribute(i,I),A.copy(b);let E=a[I];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),_.crossVectors(A,E);let L=_.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,E=v.length;I<E;++I){let M=v[I],L=M.start,D=M.count;for(let U=L,N=L+D;U<N;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new we,Qi=new $s,lo=new fn,pu=new C,ho=new C,uo=new C,fo=new C,Ja=new C,po=new C,mu=new C,mo=new C,Z=class extends Ct{constructor(e=new At,t=new at){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ja.fromBufferAttribute(u,e),o?po.addScaledVector(Ja,h):po.addScaledVector(Ja.sub(t),h))}t.add(po)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(lo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(lo,pu)===null||Qi.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(fu.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(fu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,b=y;_<b;_+=3){let A=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);i=go(this,p,e,n,l,h,u,A,R,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=go(this,o,e,n,l,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,b=y;_<b;_+=3){let A=_,R=_+1,I=_+2;i=go(this,p,e,n,l,h,u,A,R,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,_=g+2;i=go(this,o,e,n,l,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Op(s,e,t,n,i,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===En,a),c===null)return null;mo.copy(a),mo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(mo);return l<t.near||l>t.far?null:{distance:l,point:mo.clone(),object:s}}function go(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ho),s.getVertexPosition(c,uo),s.getVertexPosition(l,fo);let h=Op(s,e,t,n,ho,uo,fo,mu);if(h){let u=new C;rs.getBarycoord(mu,ho,uo,fo,u),i&&(h.uv=rs.getInterpolatedAttribute(i,a,c,l,u,new Fe)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,c,l,u,new Fe)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new C,materialIndex:0};rs.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var Ie=class s extends At{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function m(x,g,p,v,y,_,b,A,R,I,E){let M=_/R,L=b/I,D=_/2,U=b/2,N=A/2,V=R+1,k=I+1,j=0,H=0,te=new C;for(let re=0;re<k;re++){let ne=re*L-U;for(let Ce=0;Ce<V;Ce++){let Ve=Ce*M-D;te[x]=Ve*v,te[g]=ne*y,te[p]=N,l.push(te.x,te.y,te.z),te[x]=0,te[g]=0,te[p]=A>0?1:-1,h.push(te.x,te.y,te.z),u.push(Ce/R),u.push(1-re/I),j+=1}}for(let re=0;re<I;re++)for(let ne=0;ne<R;ne++){let Ce=d+ne+V*re,Ve=d+ne+V*(re+1),Y=d+(ne+1)+V*(re+1),Q=d+(ne+1)+V*re;c.push(Ce,Ve,Q),c.push(Ve,Y,Q),H+=6}a.addGroup(f,H,E),f+=H,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ks(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let n=Ks(s[t]);for(let i in n)e[i]=n[i]}return e}function zp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Sd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Hp={clone:Ks,merge:jt},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends pn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zo=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new C,gu=new Fe,xu=new Fe,Lt=class extends zo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,gu,xu),t.subVectors(xu,gu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ps=1,Kc=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Lt(Is,Ps,e,t);i.layers=this.layers,this.add(i);let r=new Lt(Is,Ps,e,t);r.layers=this.layers,this.add(r);let o=new Lt(Is,Ps,e,t);o.layers=this.layers,this.add(o);let a=new Lt(Is,Ps,e,t);a.layers=this.layers,this.add(a);let c=new Lt(Is,Ps,e,t);c.layers=this.layers,this.add(c);let l=new Lt(Is,Ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ho=class extends Ht{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jc=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ho(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ie(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ti});r.uniforms.tEquirect.value=t;let o=new Z(i,r),a=t.minFilter;return t.minFilter===nn&&(t.minFilter=Rt),new Kc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ja=new C,Gp=new C,Wp=new ke,Dn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ja.subVectors(n,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wp.getNormalMatrix(e),i=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new fn,xo=new C,as=class{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(c-r,d-l,g-f,_-p).normalize(),n[1].setComponents(c+r,d+l,g+f,_+p).normalize(),n[2].setComponents(c+o,d+h,g+m,_+v).normalize(),n[3].setComponents(c-o,d-h,g-m,_-v).normalize(),n[4].setComponents(c-a,d-u,g-x,_-y).normalize(),t===ti)n[5].setComponents(c+a,d+u,g+x,_+y).normalize();else if(t===Do)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(xo.x=i.normal.x>0?e.max.x:e.min.x,xo.y=i.normal.y>0?e.max.y:e.min.y,xo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xp(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Wn=class s extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*d-o;for(let y=0;y<l;y++){let _=y*u-r;m.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),b=v+1+l*(p+1),A=v+1+l*p;f.push(y,_,A),f.push(_,b,A)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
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
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Wm=`struct PhysicalMaterial {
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
}`,Xm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,yg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:qp,alphahash_pars_fragment:Yp,alphamap_fragment:Zp,alphamap_pars_fragment:$p,alphatest_fragment:Kp,alphatest_pars_fragment:Jp,aomap_fragment:jp,aomap_pars_fragment:Qp,batching_pars_vertex:em,batching_vertex:tm,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:lm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:dm,color_pars_vertex:fm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:xm,displacementmap_pars_vertex:ym,displacementmap_vertex:_m,emissivemap_fragment:vm,emissivemap_pars_fragment:Mm,colorspace_fragment:Em,colorspace_pars_fragment:Sm,envmap_fragment:bm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Om,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Im,fog_fragment:Pm,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Bm,lights_pars_begin:Fm,lights_toon_fragment:zm,lights_toon_pars_fragment:Hm,lights_phong_fragment:km,lights_phong_pars_fragment:Vm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:Jm,map_fragment:jm,map_pars_fragment:Qm,map_particle_fragment:e0,map_particle_pars_fragment:t0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:c0,normal_fragment_begin:l0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:d0,normal_vertex:f0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:y0,opaque_fragment:_0,packing:v0,premultiplied_alpha_fragment:M0,project_vertex:E0,dithering_fragment:S0,dithering_pars_fragment:b0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:I0,skinbase_vertex:P0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:N0,specularmap_fragment:U0,specularmap_pars_fragment:B0,tonemapping_fragment:F0,tonemapping_pars_fragment:O0,transmission_fragment:z0,transmission_pars_fragment:H0,uv_pars_fragment:k0,uv_pars_vertex:V0,uv_vertex:G0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:Y0,backgroundCube_frag:Z0,cube_vert:$0,cube_frag:K0,depth_vert:J0,depth_frag:j0,distanceRGBA_vert:Q0,distanceRGBA_frag:eg,equirect_vert:tg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:yg,points_vert:_g,points_frag:vg,shadow_vert:Mg,shadow_frag:Eg,sprite_vert:Sg,sprite_frag:bg},ae={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},kn={basic:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:jt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:jt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:jt([ae.points,ae.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:jt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:jt([ae.common,ae.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:jt([ae.sprite,ae.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:jt([ae.common,ae.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:jt([ae.lights,ae.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};kn.physical={uniforms:jt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var yo={r:0,b:0,g:0},ts=new Gn,wg=new we;function Tg(s,e,t,n,i,r,o){let a=new Ae(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,_=m(v);_===null?p(a,c):_&&_.isColor&&(p(_,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===ta)?(h===void 0&&(h=new Z(new Ie(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Ks(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ts.copy(y.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(ts)),h.material.toneMapped=Ke.getTransfer(_.colorSpace)!==yt,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Z(new Wn(2,2),new Sn({name:"BackgroundMaterial",uniforms:Ks(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(yo,Sd(s)),n.buffers.color.setClear(yo.r,yo.g,yo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g}}function Ag(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,L,D,U,N){let V=!1,k=u(U,D,L);r!==k&&(r=k,l(r.object)),V=f(M,U,D,N),V&&m(M,U,D,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(M,L,D,U),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,D){let U=D.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let V=N[L.id];V===void 0&&(V={},N[L.id]=V);let k=V[U];return k===void 0&&(k=d(c()),V[U]=k),k}function d(M){let L=[],D=[],U=[];for(let N=0;N<t;N++)L[N]=0,D[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,L,D,U){let N=r.attributes,V=L.attributes,k=0,j=D.getAttributes();for(let H in j)if(j[H].location>=0){let re=N[H],ne=V[H];if(ne===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),re===void 0||re.attribute!==ne||ne&&re.data!==ne.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function m(M,L,D,U){let N={},V=L.attributes,k=0,j=D.getAttributes();for(let H in j)if(j[H].location>=0){let re=V[H];re===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));let ne={};ne.attribute=re,re&&re.data&&(ne.data=re.data),N[H]=ne,k++}r.attributes=N,r.attributesNum=k,r.index=U}function x(){let M=r.newAttributes;for(let L=0,D=M.length;L<D;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let D=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;D[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),N[M]!==L&&(s.vertexAttribDivisor(M,L),N[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let D=0,U=L.length;D<U;D++)L[D]!==M[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function y(M,L,D,U,N,V,k){k===!0?s.vertexAttribIPointer(M,L,D,N,V):s.vertexAttribPointer(M,L,D,U,N,V)}function _(M,L,D,U){x();let N=U.attributes,V=D.getAttributes(),k=L.defaultAttributeValues;for(let j in V){let H=V[j];if(H.location>=0){let te=N[j];if(te===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){let re=te.normalized,ne=te.itemSize,Ce=e.get(te);if(Ce===void 0)continue;let Ve=Ce.buffer,Y=Ce.type,Q=Ce.bytesPerElement,pe=Y===s.INT||Y===s.UNSIGNED_INT||te.gpuType===Tl;if(te.isInterleavedBufferAttribute){let oe=te.data,ye=oe.stride,_e=te.offset;if(oe.isInstancedInterleavedBuffer){for(let Ne=0;Ne<H.locationSize;Ne++)p(H.location+Ne,oe.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ne=0;Ne<H.locationSize;Ne++)g(H.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let Ne=0;Ne<H.locationSize;Ne++)y(H.location+Ne,ne/H.locationSize,Y,re,ye*Q,(_e+ne/H.locationSize*Ne)*Q,pe)}else{if(te.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)p(H.location+oe,te.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let oe=0;oe<H.locationSize;oe++)g(H.location+oe);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let oe=0;oe<H.locationSize;oe++)y(H.location+oe,ne/H.locationSize,Y,re,ne*Q,ne/H.locationSize*oe*Q,pe)}}else if(k!==void 0){let re=k[j];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(H.location,re);break;case 3:s.vertexAttrib3fv(H.location,re);break;case 4:s.vertexAttrib4fv(H.location,re);break;default:s.vertexAttrib1fv(H.location,re)}}}}v()}function b(){I();for(let M in n){let L=n[M];for(let D in L){let U=L[D];for(let N in U)h(U[N].object),delete U[N];delete L[D]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let D in L){let U=L[D];for(let N in U)h(U[N].object),delete U[N];delete L[D]}delete n[M.id]}function R(M){for(let L in n){let D=n[L];if(D[M.id]===void 0)continue;let U=D[M.id];for(let N in U)h(U[N].object),delete U[N];delete D[M.id]}}function I(){E(),o=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Rg(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==sn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==si&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Un&&!I)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:A}}function Ig(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Dn,a=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=h(m,d,y,f);for(let b=0;b!==y;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Pg(s){let e=new WeakMap;function t(o,a){return a===Gs?o.mapping=ks:a===_c&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gs||a===_c)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jc(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ci=class extends zo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Us=4,yu=[.125,.215,.35,.446,.526,.582],os=20,Qa=new Ci,_u=new Ae,ec=null,tc=0,nc=0,ic=!1,is=(1+Math.sqrt(5))/2,Ls=1/is,vu=[new C(-is,Ls,0),new C(is,Ls,0),new C(-Ls,0,is),new C(Ls,0,is),new C(0,is,-Ls),new C(0,is,Ls),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ec,tc,nc),this._renderer.xr.enabled=ic,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:us,format:sn,colorSpace:Kt,depthBuffer:!1},i=Mu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(r)),this._blurMaterial=Dg(r,e,t)}return i}_compileMaterial(e){let t=new Z(this._lodPlanes[0],e);this._renderer.compile(t,Qa)}_sceneToCubeUV(e,t,n,i){let a=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_u),h.toneMapping=Ai,h.autoClear=!1;let f=new at({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new Z(new Ie,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(_u),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;_o(i,v*y,p>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ks||e.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Z(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;_o(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vu[(i-r-1)%vu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Z(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*os-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let p=[],v=0;for(let R=0;R<os;++R){let I=R/x,E=Math.exp(-I*I/2);p.push(E),R===0?v+=E:R<g&&(v+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let _=this._sizeLods[i],b=3*_*(i>y-Us?i-y+Us:0),A=4*(this._cubeSize-_);_o(t,b,A,3*_,2*_),c.setRenderTarget(t),c.render(u,Qa)}};function Lg(s){let e=[],t=[],n=[],i=s,r=s-Us+1+yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Us?c=yu[o-s+Us-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,I=A>2?0:-1,E=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(E,x*m*A),y.set(d,g*m*A);let M=[A,A,A,A,A,A];_.set(M,p*m*A)}let b=new At;b.setAttribute("position",new ot(v,x)),b.setAttribute("uv",new ot(y,g)),b.setAttribute("faceIndex",new ot(_,p)),e.push(b),i>Us&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mu(s,e,t){let n=new dn(s,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Dg(s,e,t){let n=new Float32Array(os),i=new C(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Eu(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Su(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Nl(){return`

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
	`}function Ng(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gs||c===_c,h=c===ks||c===Vs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ko(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ko(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ug(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Bg(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){let b=v[y+0],A=v[y+1],R=v[y+2];d.push(b,A,A,R,R,b)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let b=y+0,A=y+1,R=y+2;d.push(b,A,A,R,R,b)}}else return;let g=new(Md(d)?Oo:Fo)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Fg(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Og(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function zg(s,e,t){let n=new WeakMap,i=new Ye;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*b*4*u),R=new Uo(A,_,b,u);R.type=Un,R.needsUpdate=!0;let I=y*4;for(let M=0;M<u;M++){let L=g[M],D=p[M],U=v[M],N=_*b*4*M;for(let V=0;V<L.count;V++){let k=V*I;f===!0&&(i.fromBufferAttribute(L,V),A[N+k+0]=i.x,A[N+k+1]=i.y,A[N+k+2]=i.z,A[N+k+3]=0),m===!0&&(i.fromBufferAttribute(D,V),A[N+k+4]=i.x,A[N+k+5]=i.y,A[N+k+6]=i.z,A[N+k+7]=0),x===!0&&(i.fromBufferAttribute(U,V),A[N+k+8]=i.x,A[N+k+9]=i.y,A[N+k+10]=i.z,A[N+k+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new Fe(_,b)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Hg(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Js=class extends Ht{constructor(e,t,n,i,r,o,a,c,l,h=Fs){if(h!==Fs&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fs&&(n=ri),n===void 0&&h===Xs&&(n=Ws),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wd=new Ht,bu=new Js(1,1),Td=new Uo,Ad=new $c,Rd=new Ho,wu=[],Tu=[],Au=new Float32Array(16),Ru=new Float32Array(9),Cu=new Float32Array(4);function or(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=wu[i];if(r===void 0&&(r=new Float32Array(i),wu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ut(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function sa(s,e){let t=Tu[e];t===void 0&&(t=new Int32Array(e),Tu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function kg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2fv(this.addr,e),Bt(t,e)}}function Gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;s.uniform3fv(this.addr,e),Bt(t,e)}}function Wg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4fv(this.addr,e),Bt(t,e)}}function Xg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Cu.set(n),s.uniformMatrix2fv(this.addr,!1,Cu),Bt(t,n)}}function qg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Ru.set(n),s.uniformMatrix3fv(this.addr,!1,Ru),Bt(t,n)}}function Yg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Au.set(n),s.uniformMatrix4fv(this.addr,!1,Au),Bt(t,n)}}function Zg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $g(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2iv(this.addr,e),Bt(t,e)}}function Kg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3iv(this.addr,e),Bt(t,e)}}function Jg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4iv(this.addr,e),Bt(t,e)}}function jg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2uiv(this.addr,e),Bt(t,e)}}function ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3uiv(this.addr,e),Bt(t,e)}}function tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4uiv(this.addr,e),Bt(t,e)}}function nx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bu.compareFunction=vd,r=bu):r=wd,t.setTexture2D(e||r,i)}function ix(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ad,i)}function sx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Rd,i)}function rx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Td,i)}function ox(s){switch(s){case 5126:return kg;case 35664:return Vg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Qg;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ax(s,e){s.uniform1fv(this.addr,e)}function cx(s,e){let t=or(e,this.size,2);s.uniform2fv(this.addr,t)}function lx(s,e){let t=or(e,this.size,3);s.uniform3fv(this.addr,t)}function hx(s,e){let t=or(e,this.size,4);s.uniform4fv(this.addr,t)}function ux(s,e){let t=or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dx(s,e){let t=or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fx(s,e){let t=or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function px(s,e){s.uniform1iv(this.addr,e)}function mx(s,e){s.uniform2iv(this.addr,e)}function gx(s,e){s.uniform3iv(this.addr,e)}function xx(s,e){s.uniform4iv(this.addr,e)}function yx(s,e){s.uniform1uiv(this.addr,e)}function _x(s,e){s.uniform2uiv(this.addr,e)}function vx(s,e){s.uniform3uiv(this.addr,e)}function Mx(s,e){s.uniform4uiv(this.addr,e)}function Ex(s,e,t){let n=this.cache,i=e.length,r=sa(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||wd,r[o])}function Sx(s,e,t){let n=this.cache,i=e.length,r=sa(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ad,r[o])}function bx(s,e,t){let n=this.cache,i=e.length,r=sa(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Rd,r[o])}function wx(s,e,t){let n=this.cache,i=e.length,r=sa(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Td,r[o])}function Tx(s){switch(s){case 5126:return ax;case 35664:return cx;case 35665:return lx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return yx;case 36294:return _x;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}var jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},el=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Iu(s,e){s.seq.push(e),s.map[e.id]=e}function Ax(s,e,t){let n=s.name,i=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),o=sc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Iu(t,l===void 0?new jc(a,s,e):new Qc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new el(a),Iu(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Ax(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Pu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Rx=37297,Cx=0;function Ix(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Lu=new ke;function Px(s){Ke._getMatrix(Lu,Ke.workingColorSpace,s);let e=`mat3( ${Lu.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case ia:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Du(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Ix(s.getShaderSource(e),o)}else return i}function Lx(s,e){let t=Px(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dx(s,e){let t;switch(e){case Gf:t="Linear";break;case Wf:t="Reinhard";break;case Xf:t="Cineon";break;case bl:t="ACESFilmic";break;case Yf:t="AgX";break;case Zf:t="Neutral";break;case qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vo=new C;function Nx(){Ke.getLuminanceCoefficients(vo);let s=vo.x.toFixed(4),e=vo.y.toFixed(4),t=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function Bx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Tr(s){return s!==""}function Nu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(s){return s.replace(Ox,Hx)}var zx=new Map;function Hx(s,e){let t=Xe[e];if(t===void 0){let n=zx.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tl(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(s){return s.replace(kx,Vx)}function Vx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Fu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===od?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Wx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case Vs:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function qx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ad:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function Yx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Zx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Gx(t),l=Wx(t),h=Xx(t),u=qx(t),d=Yx(t),f=Ux(t),m=Bx(r),x=i.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Tr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(g=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),o=tl(o),o=Nu(o,t),o=Uu(o,t),a=tl(a),a=Nu(a,t),a=Uu(a,t),o=Bu(o),a=Bu(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+o,_=v+p+a,b=Pu(i,i.VERTEX_SHADER,y),A=Pu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,b),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(L){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(x).trim(),U=i.getShaderInfoLog(b).trim(),N=i.getShaderInfoLog(A).trim(),V=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,b,A);else{let j=Du(i,b,"vertex"),H=Du(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+j+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||N==="")&&(k=!1);k&&(L.diagnostics={runnable:V,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:N,prefix:p}})}i.deleteShader(b),i.deleteShader(A),I=new zs(i,x),E=Fx(i,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Rx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=A,this}var $x=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new il(e),t.set(e,n)),n}},il=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};function Kx(s,e,t,n,i,r,o){let a=new Bo,c=new nl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,M,L,D,U){let N=D.fog,V=U.geometry,k=E.isMeshStandardMaterial?D.environment:null,j=(E.isMeshStandardMaterial?t:e).get(E.envMap||k),H=j&&j.mapping===ta?j.image.height:null,te=m[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=re!==void 0?re.length:0,Ce=0;V.morphAttributes.position!==void 0&&(Ce=1),V.morphAttributes.normal!==void 0&&(Ce=2),V.morphAttributes.color!==void 0&&(Ce=3);let Ve,Y,Q,pe;if(te){let mt=kn[te];Ve=mt.vertexShader,Y=mt.fragmentShader}else Ve=E.vertexShader,Y=E.fragmentShader,c.update(E),Q=c.getVertexShaderID(E),pe=c.getFragmentShaderID(E);let oe=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),_e=U.isInstancedMesh===!0,Ne=U.isBatchedMesh===!0,Je=!!E.map,Ue=!!E.matcap,xt=!!j,F=!!E.aoMap,Ot=!!E.lightMap,Ge=!!E.bumpMap,qe=!!E.normalMap,Te=!!E.displacementMap,pt=!!E.emissiveMap,Re=!!E.metalnessMap,P=!!E.roughnessMap,S=E.anisotropy>0,G=E.clearcoat>0,K=E.dispersion>0,ee=E.iridescence>0,$=E.sheen>0,Se=E.transmission>0,he=S&&!!E.anisotropyMap,me=G&&!!E.clearcoatMap,nt=G&&!!E.clearcoatNormalMap,ie=G&&!!E.clearcoatRoughnessMap,ge=ee&&!!E.iridescenceMap,Pe=ee&&!!E.iridescenceThicknessMap,De=$&&!!E.sheenColorMap,xe=$&&!!E.sheenRoughnessMap,et=!!E.specularMap,We=!!E.specularColorMap,Mt=!!E.specularIntensityMap,B=Se&&!!E.transmissionMap,ce=Se&&!!E.thicknessMap,q=!!E.gradientMap,J=!!E.alphaMap,fe=E.alphaTest>0,ue=!!E.alphaHash,ze=!!E.extensions,It=Ai;E.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(It=s.toneMapping);let Xt={shaderID:te,shaderType:E.type,shaderName:E.name,vertexShader:Ve,fragmentShader:Y,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:pe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&U._colorsTexture!==null,instancing:_e,instancingColor:_e&&U.instanceColor!==null,instancingMorph:_e&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Kt,alphaToCoverage:!!E.alphaToCoverage,map:Je,matcap:Ue,envMap:xt,envMapMode:xt&&j.mapping,envMapCubeUVHeight:H,aoMap:F,lightMap:Ot,bumpMap:Ge,normalMap:qe,displacementMap:d&&Te,emissiveMap:pt,normalMapObjectSpace:qe&&E.normalMapType===Qf,normalMapTangentSpace:qe&&E.normalMapType===_d,metalnessMap:Re,roughnessMap:P,anisotropy:S,anisotropyMap:he,clearcoat:G,clearcoatMap:me,clearcoatNormalMap:nt,clearcoatRoughnessMap:ie,dispersion:K,iridescence:ee,iridescenceMap:ge,iridescenceThicknessMap:Pe,sheen:$,sheenColorMap:De,sheenRoughnessMap:xe,specularMap:et,specularColorMap:We,specularIntensityMap:Mt,transmission:Se,transmissionMap:B,thicknessMap:ce,gradientMap:q,opaque:E.transparent===!1&&E.blending===Bs&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:fe,alphaHash:ue,combine:E.combine,mapUv:Je&&x(E.map.channel),aoMapUv:F&&x(E.aoMap.channel),lightMapUv:Ot&&x(E.lightMap.channel),bumpMapUv:Ge&&x(E.bumpMap.channel),normalMapUv:qe&&x(E.normalMap.channel),displacementMapUv:Te&&x(E.displacementMap.channel),emissiveMapUv:pt&&x(E.emissiveMap.channel),metalnessMapUv:Re&&x(E.metalnessMap.channel),roughnessMapUv:P&&x(E.roughnessMap.channel),anisotropyMapUv:he&&x(E.anisotropyMap.channel),clearcoatMapUv:me&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:De&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(E.sheenRoughnessMap.channel),specularMapUv:et&&x(E.specularMap.channel),specularColorMapUv:We&&x(E.specularColorMap.channel),specularIntensityMapUv:Mt&&x(E.specularIntensityMap.channel),transmissionMapUv:B&&x(E.transmissionMap.channel),thicknessMapUv:ce&&x(E.thicknessMap.channel),alphaMapUv:J&&x(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(qe||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Je||J),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:Je&&E.map.isVideoTexture===!0&&Ke.getTransfer(E.map.colorSpace)===yt,decodeVideoTextureEmissive:pt&&E.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(E.emissiveMap.colorSpace)===yt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rt,flipSided:E.side===rn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ze&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&E.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let L in E.defines)M.push(L),M.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(v(M,E),y(M,E),M.push(s.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function v(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function y(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let M=m[E.type],L;if(M){let D=kn[M];L=Hp.clone(D.uniforms)}else L=E.uniforms;return L}function b(E,M){let L;for(let D=0,U=h.length;D<U;D++){let N=h[D];if(N.cacheKey===M){L=N,++L.usedTimes;break}}return L===void 0&&(L=new Zx(s,M,E,r),h.push(L)),L}function A(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function R(E){c.remove(E)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function Jx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function jx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ou(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||jx),n.length>1&&n.sort(d||Ou),i.length>1&&i.sort(d||Ou)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Qx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new zu,s.set(n,[o])):i>=r.length?(o=new zu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ey(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ae};break;case"SpotLight":t={position:new C,direction:new C,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function ty(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ny=0;function iy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function sy(s){let e=new ey,t=ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,r=new we,o=new we;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,b=0,A=0,R=0;l.sort(iy);for(let E=0,M=l.length;E<M;E++){let L=l[E],D=L.color,U=L.intensity,N=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],U);R++}else if(L.isDirectionalLight){let k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=k,f++}else if(L.isSpotLight){let k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(D).multiplyScalar(U),k.distance=N,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[x]=k;let j=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,j.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=j.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=V,_++}x++}else if(L.isRectAreaLight){let k=e.get(L);k.color.copy(D).multiplyScalar(U),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=k,g++}else if(L.isPointLight){let k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let j=L.shadow,H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=k,m++}else if(L.isHemisphereLight){let k=e.get(L);k.skyColor.copy(L.color).multiplyScalar(U),k.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=k,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=R,n.version=ny++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Hu(s){let e=new sy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ry(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Hu(s),e.set(i,[a])):r>=o.length?(a=new Hu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sl=class extends pn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends pn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`;function cy(s,e,t){let n=new as,i=new Fe,r=new Fe,o=new Ye,a=new sl({depthPacking:jf}),c=new rl,l={},h=t.maxTextureSize,u={[En]:rn,[rn]:En,[rt]:rt},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:oy,fragmentShader:ay}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Z(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let p=this.type;this.render=function(A,R,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let E=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ti),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==Qn&&this.type===Qn,N=p===Qn&&this.type!==Qn;for(let V=0,k=A.length;V<k;V++){let j=A[V],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let te=H.getFrameExtents();if(i.multiply(te),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/te.x),i.x=r.x*te.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/te.y),i.y=r.y*te.y,H.mapSize.y=r.y)),H.map===null||U===!0||N===!0){let ne=this.type!==Qn?{minFilter:$t,magFilter:$t}:{};H.map!==null&&H.map.dispose(),H.map=new dn(i.x,i.y,ne),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let re=H.getViewportCount();for(let ne=0;ne<re;ne++){let Ce=H.getViewport(ne);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),D.viewport(o),H.updateMatrices(j,ne),n=H.getFrustum(),_(R,I,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Qn&&v(H,I),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(E,M,L)};function v(A,R){let I=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new dn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,I,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,I,f,x,null)}function y(A,R,I,E){let M=null,L=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let D=M.uuid,U=R.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let V=N[U];V===void 0&&(V=M.clone(),N[U]=V,R.addEventListener("dispose",b)),M=V}if(M.visible=R.visible,M.wireframe=R.wireframe,E===Qn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=s.properties.get(M);D.light=I}return M}function _(A,R,I,E,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let U=e.update(A),N=A.material;if(Array.isArray(N)){let V=U.groups;for(let k=0,j=V.length;k<j;k++){let H=V[k],te=N[H.materialIndex];if(te&&te.visible){let re=y(A,te,E,M);A.onBeforeShadow(s,A,R,I,U,re,H),s.renderBufferDirect(I,null,U,re,A,H),A.onAfterShadow(s,A,R,I,U,re,H)}}}else if(N.visible){let V=y(A,N,E,M);A.onBeforeShadow(s,A,R,I,U,V,null),s.renderBufferDirect(I,null,U,V,A,null),A.onAfterShadow(s,A,R,I,U,V,null)}}let D=A.children;for(let U=0,N=D.length;U<N;U++)_(D[U],R,I,E,M)}function b(A){A.target.removeEventListener("dispose",b);for(let I in l){let E=l[I],M=A.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var ly={[dc]:fc,[pc]:xc,[mc]:yc,[Hs]:gc,[fc]:dc,[xc]:pc,[yc]:mc,[gc]:Hs};function hy(s,e){function t(){let B=!1,ce=new Ye,q=null,J=new Ye(0,0,0,0);return{setMask:function(fe){q!==fe&&!B&&(s.colorMask(fe,fe,fe,fe),q=fe)},setLocked:function(fe){B=fe},setClear:function(fe,ue,ze,It,Xt){Xt===!0&&(fe*=It,ue*=It,ze*=It),ce.set(fe,ue,ze,It),J.equals(ce)===!1&&(s.clearColor(fe,ue,ze,It),J.copy(ce))},reset:function(){B=!1,q=null,J.set(-1,0,0,0)}}}function n(){let B=!1,ce=!1,q=null,J=null,fe=null;return{setReversed:function(ue){if(ce!==ue){let ze=e.get("EXT_clip_control");ce?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let It=fe;fe=null,this.setClear(It)}ce=ue},getReversed:function(){return ce},setTest:function(ue){ue?oe(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(ue){q!==ue&&!B&&(s.depthMask(ue),q=ue)},setFunc:function(ue){if(ce&&(ue=ly[ue]),J!==ue){switch(ue){case dc:s.depthFunc(s.NEVER);break;case fc:s.depthFunc(s.ALWAYS);break;case pc:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case mc:s.depthFunc(s.EQUAL);break;case gc:s.depthFunc(s.GEQUAL);break;case xc:s.depthFunc(s.GREATER);break;case yc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ue}},setLocked:function(ue){B=ue},setClear:function(ue){fe!==ue&&(ce&&(ue=1-ue),s.clearDepth(ue),fe=ue)},reset:function(){B=!1,q=null,J=null,fe=null,ce=!1}}}function i(){let B=!1,ce=null,q=null,J=null,fe=null,ue=null,ze=null,It=null,Xt=null;return{setTest:function(mt){B||(mt?oe(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(mt){ce!==mt&&!B&&(s.stencilMask(mt),ce=mt)},setFunc:function(mt,Rn,Xn){(q!==mt||J!==Rn||fe!==Xn)&&(s.stencilFunc(mt,Rn,Xn),q=mt,J=Rn,fe=Xn)},setOp:function(mt,Rn,Xn){(ue!==mt||ze!==Rn||It!==Xn)&&(s.stencilOp(mt,Rn,Xn),ue=mt,ze=Rn,It=Xn)},setLocked:function(mt){B=mt},setClear:function(mt){Xt!==mt&&(s.clearStencil(mt),Xt=mt)},reset:function(){B=!1,ce=null,q=null,J=null,fe=null,ue=null,ze=null,It=null,Xt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,b=null,A=null,R=new Ae(0,0,0),I=0,E=!1,M=null,L=null,D=null,U=null,N=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=j>=2);let te=null,re={},ne=s.getParameter(s.SCISSOR_BOX),Ce=s.getParameter(s.VIEWPORT),Ve=new Ye().fromArray(ne),Y=new Ye().fromArray(Ce);function Q(B,ce,q,J){let fe=new Uint8Array(4),ue=s.createTexture();s.bindTexture(B,ue),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<q;ze++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(ce+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return ue}let pe={};pe[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(s.DEPTH_TEST),o.setFunc(Hs),Ge(!1),qe(kh),oe(s.CULL_FACE),F(Ti);function oe(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function ye(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function _e(B,ce){return u[B]!==ce?(s.bindFramebuffer(B,ce),u[B]=ce,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ce),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ne(B,ce){let q=f,J=!1;if(B){q=d.get(ce),q===void 0&&(q=[],d.set(ce,q));let fe=B.textures;if(q.length!==fe.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,ze=fe.length;ue<ze;ue++)q[ue]=s.COLOR_ATTACHMENT0+ue;q.length=fe.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function Je(B){return m!==B?(s.useProgram(B),m=B,!0):!1}let Ue={[ss]:s.FUNC_ADD,[bf]:s.FUNC_SUBTRACT,[wf]:s.FUNC_REVERSE_SUBTRACT};Ue[Tf]=s.MIN,Ue[Af]=s.MAX;let xt={[Rf]:s.ZERO,[Cf]:s.ONE,[If]:s.SRC_COLOR,[hc]:s.SRC_ALPHA,[Bf]:s.SRC_ALPHA_SATURATE,[Nf]:s.DST_COLOR,[Lf]:s.DST_ALPHA,[Pf]:s.ONE_MINUS_SRC_COLOR,[uc]:s.ONE_MINUS_SRC_ALPHA,[Uf]:s.ONE_MINUS_DST_COLOR,[Df]:s.ONE_MINUS_DST_ALPHA,[Ff]:s.CONSTANT_COLOR,[Of]:s.ONE_MINUS_CONSTANT_COLOR,[zf]:s.CONSTANT_ALPHA,[Hf]:s.ONE_MINUS_CONSTANT_ALPHA};function F(B,ce,q,J,fe,ue,ze,It,Xt,mt){if(B===Ti){x===!0&&(ye(s.BLEND),x=!1);return}if(x===!1&&(oe(s.BLEND),x=!0),B!==Sf){if(B!==g||mt!==E){if((p!==ss||_!==ss)&&(s.blendEquation(s.FUNC_ADD),p=ss,_=ss),mt)switch(B){case Bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vh:s.blendFunc(s.ONE,s.ONE);break;case Gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,b=null,A=null,R.set(0,0,0),I=0,g=B,E=mt}return}fe=fe||ce,ue=ue||q,ze=ze||J,(ce!==p||fe!==_)&&(s.blendEquationSeparate(Ue[ce],Ue[fe]),p=ce,_=fe),(q!==v||J!==y||ue!==b||ze!==A)&&(s.blendFuncSeparate(xt[q],xt[J],xt[ue],xt[ze]),v=q,y=J,b=ue,A=ze),(It.equals(R)===!1||Xt!==I)&&(s.blendColor(It.r,It.g,It.b,Xt),R.copy(It),I=Xt),g=B,E=!1}function Ot(B,ce){B.side===rt?ye(s.CULL_FACE):oe(s.CULL_FACE);let q=B.side===rn;ce&&(q=!q),Ge(q),B.blending===Bs&&B.transparent===!1?F(Ti):F(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let J=B.stencilWrite;a.setTest(J),J&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(B){M!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),M=B)}function qe(B){B!==Mf?(oe(s.CULL_FACE),B!==L&&(B===kh?s.cullFace(s.BACK):B===Ef?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),L=B}function Te(B){B!==D&&(k&&s.lineWidth(B),D=B)}function pt(B,ce,q){B?(oe(s.POLYGON_OFFSET_FILL),(U!==ce||N!==q)&&(s.polygonOffset(ce,q),U=ce,N=q)):ye(s.POLYGON_OFFSET_FILL)}function Re(B){B?oe(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function P(B){B===void 0&&(B=s.TEXTURE0+V-1),te!==B&&(s.activeTexture(B),te=B)}function S(B,ce,q){q===void 0&&(te===null?q=s.TEXTURE0+V-1:q=te);let J=re[q];J===void 0&&(J={type:void 0,texture:void 0},re[q]=J),(J.type!==B||J.texture!==ce)&&(te!==q&&(s.activeTexture(q),te=q),s.bindTexture(B,ce||pe[B]),J.type=B,J.texture=ce)}function G(){let B=re[te];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(B){Ve.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Ve.copy(B))}function xe(B){Y.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Y.copy(B))}function et(B,ce){let q=l.get(ce);q===void 0&&(q=new WeakMap,l.set(ce,q));let J=q.get(B);J===void 0&&(J=s.getUniformBlockIndex(ce,B.name),q.set(B,J))}function We(B,ce){let J=l.get(ce).get(B);c.get(ce)!==J&&(s.uniformBlockBinding(ce,J,B.__bindingPointIndex),c.set(ce,J))}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},te=null,re={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,b=null,A=null,R=new Ae(0,0,0),I=0,E=!1,M=null,L=null,D=null,U=null,N=null,Ve.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:ye,bindFramebuffer:_e,drawBuffers:Ne,useProgram:Je,setBlending:F,setMaterial:Ot,setFlipSided:Ge,setCullFace:qe,setLineWidth:Te,setPolygonOffset:pt,setScissorTest:Re,activeTexture:P,bindTexture:S,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:ge,texImage3D:Pe,updateUBOMapping:et,uniformBlockBinding:We,texStorage2D:nt,texStorage3D:ie,texSubImage2D:$,texSubImage3D:Se,compressedTexSubImage2D:he,compressedTexSubImage3D:me,scissor:De,viewport:xe,reset:Mt}}function ku(s,e,t,n){let i=uy(n);switch(t){case dd:return s*e;case pd:return s*e;case md:return s*e*2;case Cl:return s*e/i.components*i.byteLength;case Il:return s*e/i.components*i.byteLength;case gd:return s*e*2/i.components*i.byteLength;case Pl:return s*e*2/i.components*i.byteLength;case fd:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case Ll:return s*e*4/i.components*i.byteLength;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Io:case Po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:case Sc:return Math.max(s,16)*Math.max(e,8)/4;case vc:case Ec:return Math.max(s,8)*Math.max(e,8)/2;case bc:case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Lo:case kc:case Vc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xd:case Gc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wc:case Xc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uy(s){switch(s){case si:case ld:return{byteLength:1,components:1};case Lr:case hd:case us:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case ri:case Tl:case Un:return{byteLength:4,components:1};case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function dy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return f?new OffscreenCanvas(P,S):Dr("canvas")}function x(P,S,G){let K=1,ee=Re(P);if((ee.width>G||ee.height>G)&&(K=G/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(K*ee.width),Se=Math.floor(K*ee.height);u===void 0&&(u=m($,Se));let he=S?m($,Se):u;return he.width=$,he.height=Se,he.getContext("2d").drawImage(P,0,0,$,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Se+")."),he}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,S,G,K,ee=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=S;if(S===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),S===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),S===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),S===s.RGBA){let Se=ee?ia:Ke.getTransfer(K);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=Se===yt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(P,S){let G;return P?S===null||S===ri||S===Ws?G=s.DEPTH24_STENCIL8:S===Un?G=s.DEPTH32F_STENCIL8:S===Lr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ri||S===Ws?G=s.DEPTH_COMPONENT24:S===Un?G=s.DEPTH_COMPONENT32F:S===Lr&&(G=s.DEPTH_COMPONENT16),G}function b(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==$t&&P.minFilter!==Rt?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function A(P){let S=P.target;S.removeEventListener("dispose",A),I(S),S.isVideoTexture&&h.delete(S)}function R(P){let S=P.target;S.removeEventListener("dispose",R),M(S)}function I(P){let S=n.get(P);if(S.__webglInit===void 0)return;let G=P.source,K=d.get(G);if(K){let ee=K[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(P),Object.keys(K).length===0&&d.delete(G)}n.remove(P)}function E(P){let S=n.get(P);s.deleteTexture(S.__webglTexture);let G=P.source,K=d.get(G);delete K[S.__cacheKey],o.memory.textures--}function M(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ee=0;ee<S.__webglFramebuffer[K].length;ee++)s.deleteFramebuffer(S.__webglFramebuffer[K][ee]);else s.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)s.deleteFramebuffer(S.__webglFramebuffer[K]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=P.textures;for(let K=0,ee=G.length;K<ee;K++){let $=n.get(G[K]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(P)}let L=0;function D(){L=0}function U(){let P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function N(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function V(P,S){let G=n.get(P);if(P.isVideoTexture&&Te(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,P,S);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function k(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function j(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,S);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function H(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Q(G,P,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}let te={[ii]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Pr]:s.MIRRORED_REPEAT},re={[$t]:s.NEAREST,[wl]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[Rt]:s.LINEAR,[Ar]:s.LINEAR_MIPMAP_NEAREST,[nn]:s.LINEAR_MIPMAP_LINEAR},ne={[ep]:s.NEVER,[op]:s.ALWAYS,[tp]:s.LESS,[vd]:s.LEQUAL,[np]:s.EQUAL,[rp]:s.GEQUAL,[ip]:s.GREATER,[sp]:s.NOTEQUAL};function Ce(P,S){if(S.type===Un&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Rt||S.magFilter===Ar||S.magFilter===Ns||S.magFilter===nn||S.minFilter===Rt||S.minFilter===Ar||S.minFilter===Ns||S.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,te[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,te[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,te[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,re[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$t||S.minFilter!==Ns&&S.minFilter!==nn||S.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ve(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",A));let K=S.source,ee=d.get(K);ee===void 0&&(ee={},d.set(K,ee));let $=N(S);if($!==P.__cacheKey){ee[$]===void 0&&(ee[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[$].usedTimes++;let Se=ee[P.__cacheKey];Se!==void 0&&(ee[P.__cacheKey].usedTimes--,Se.usedTimes===0&&E(S)),P.__cacheKey=$,P.__webglTexture=ee[$].texture}return G}function Y(P,S,G){let K=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=s.TEXTURE_3D);let ee=Ve(P,S),$=S.source;t.bindTexture(K,P.__webglTexture,s.TEXTURE0+G);let Se=n.get($);if($.version!==Se.__version||ee===!0){t.activeTexture(s.TEXTURE0+G);let he=Ke.getPrimaries(Ke.workingColorSpace),me=S.colorSpace===Vn?null:Ke.getPrimaries(S.colorSpace),nt=S.colorSpace===Vn||he===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ie=x(S.image,!1,i.maxTextureSize);ie=pt(S,ie);let ge=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),De=y(S.internalFormat,ge,Pe,S.colorSpace,S.isVideoTexture);Ce(K,S);let xe,et=S.mipmaps,We=S.isVideoTexture!==!0,Mt=Se.__version===void 0||ee===!0,B=$.dataReady,ce=b(S,ie);if(S.isDepthTexture)De=_(S.format===Xs,S.type),Mt&&(We?t.texStorage2D(s.TEXTURE_2D,1,De,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,De,ie.width,ie.height,0,ge,Pe,null));else if(S.isDataTexture)if(et.length>0){We&&Mt&&t.texStorage2D(s.TEXTURE_2D,ce,De,et[0].width,et[0].height);for(let q=0,J=et.length;q<J;q++)xe=et[q],We?B&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,xe.width,xe.height,ge,Pe,xe.data):t.texImage2D(s.TEXTURE_2D,q,De,xe.width,xe.height,0,ge,Pe,xe.data);S.generateMipmaps=!1}else We?(Mt&&t.texStorage2D(s.TEXTURE_2D,ce,De,ie.width,ie.height),B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,ge,Pe,ie.data)):t.texImage2D(s.TEXTURE_2D,0,De,ie.width,ie.height,0,ge,Pe,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){We&&Mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,De,et[0].width,et[0].height,ie.depth);for(let q=0,J=et.length;q<J;q++)if(xe=et[q],S.format!==sn)if(ge!==null)if(We){if(B)if(S.layerUpdates.size>0){let fe=ku(xe.width,xe.height,S.format,S.type);for(let ue of S.layerUpdates){let ze=xe.data.subarray(ue*fe/xe.data.BYTES_PER_ELEMENT,(ue+1)*fe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,ue,xe.width,xe.height,1,ge,ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,xe.width,xe.height,ie.depth,ge,xe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,De,xe.width,xe.height,ie.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,xe.width,xe.height,ie.depth,ge,Pe,xe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,q,De,xe.width,xe.height,ie.depth,0,ge,Pe,xe.data)}else{We&&Mt&&t.texStorage2D(s.TEXTURE_2D,ce,De,et[0].width,et[0].height);for(let q=0,J=et.length;q<J;q++)xe=et[q],S.format!==sn?ge!==null?We?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,xe.width,xe.height,ge,xe.data):t.compressedTexImage2D(s.TEXTURE_2D,q,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?B&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,xe.width,xe.height,ge,Pe,xe.data):t.texImage2D(s.TEXTURE_2D,q,De,xe.width,xe.height,0,ge,Pe,xe.data)}else if(S.isDataArrayTexture)if(We){if(Mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,De,ie.width,ie.height,ie.depth),B)if(S.layerUpdates.size>0){let q=ku(ie.width,ie.height,S.format,S.type);for(let J of S.layerUpdates){let fe=ie.data.subarray(J*q/ie.data.BYTES_PER_ELEMENT,(J+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,ge,Pe,fe)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Pe,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,ie.width,ie.height,ie.depth,0,ge,Pe,ie.data);else if(S.isData3DTexture)We?(Mt&&t.texStorage3D(s.TEXTURE_3D,ce,De,ie.width,ie.height,ie.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Pe,ie.data)):t.texImage3D(s.TEXTURE_3D,0,De,ie.width,ie.height,ie.depth,0,ge,Pe,ie.data);else if(S.isFramebufferTexture){if(Mt)if(We)t.texStorage2D(s.TEXTURE_2D,ce,De,ie.width,ie.height);else{let q=ie.width,J=ie.height;for(let fe=0;fe<ce;fe++)t.texImage2D(s.TEXTURE_2D,fe,De,q,J,0,ge,Pe,null),q>>=1,J>>=1}}else if(et.length>0){if(We&&Mt){let q=Re(et[0]);t.texStorage2D(s.TEXTURE_2D,ce,De,q.width,q.height)}for(let q=0,J=et.length;q<J;q++)xe=et[q],We?B&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,ge,Pe,xe):t.texImage2D(s.TEXTURE_2D,q,De,ge,Pe,xe);S.generateMipmaps=!1}else if(We){if(Mt){let q=Re(ie);t.texStorage2D(s.TEXTURE_2D,ce,De,q.width,q.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Pe,ie)}else t.texImage2D(s.TEXTURE_2D,0,De,ge,Pe,ie);g(S)&&p(K),Se.__version=$.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Q(P,S,G){if(S.image.length!==6)return;let K=Ve(P,S),ee=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let $=n.get(ee);if(ee.version!==$.__version||K===!0){t.activeTexture(s.TEXTURE0+G);let Se=Ke.getPrimaries(Ke.workingColorSpace),he=S.colorSpace===Vn?null:Ke.getPrimaries(S.colorSpace),me=S.colorSpace===Vn||Se===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let nt=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!nt&&!ie?ge[J]=x(S.image[J],!0,i.maxCubemapSize):ge[J]=ie?S.image[J].image:S.image[J],ge[J]=pt(S,ge[J]);let Pe=ge[0],De=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),et=y(S.internalFormat,De,xe,S.colorSpace),We=S.isVideoTexture!==!0,Mt=$.__version===void 0||K===!0,B=ee.dataReady,ce=b(S,Pe);Ce(s.TEXTURE_CUBE_MAP,S);let q;if(nt){We&&Mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,et,Pe.width,Pe.height);for(let J=0;J<6;J++){q=ge[J].mipmaps;for(let fe=0;fe<q.length;fe++){let ue=q[fe];S.format!==sn?De!==null?We?B&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,ue.width,ue.height,De,ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,et,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,ue.width,ue.height,De,xe,ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,et,ue.width,ue.height,0,De,xe,ue.data)}}}else{if(q=S.mipmaps,We&&Mt){q.length>0&&ce++;let J=Re(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,et,J.width,J.height)}for(let J=0;J<6;J++)if(ie){We?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,De,xe,ge[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,et,ge[J].width,ge[J].height,0,De,xe,ge[J].data);for(let fe=0;fe<q.length;fe++){let ze=q[fe].image[J].image;We?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,ze.width,ze.height,De,xe,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,et,ze.width,ze.height,0,De,xe,ze.data)}}else{We?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,De,xe,ge[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,et,De,xe,ge[J]);for(let fe=0;fe<q.length;fe++){let ue=q[fe];We?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,De,xe,ue.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,et,De,xe,ue.image[J])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),$.__version=ee.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function pe(P,S,G,K,ee,$){let Se=r.convert(G.format,G.colorSpace),he=r.convert(G.type),me=y(G.internalFormat,Se,he,G.colorSpace),nt=n.get(S),ie=n.get(G);if(ie.__renderTarget=S,!nt.__hasExternalTextures){let ge=Math.max(1,S.width>>$),Pe=Math.max(1,S.height>>$);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,me,ge,Pe,S.depth,0,Se,he,null):t.texImage2D(ee,$,me,ge,Pe,0,Se,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),qe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,ee,ie.__webglTexture,0,Ge(S)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,ee,ie.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(P,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){let K=S.depthTexture,ee=K&&K.isDepthTexture?K.type:null,$=_(S.stencilBuffer,ee),Se=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=Ge(S);qe(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,$,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,P)}else{let K=S.textures;for(let ee=0;ee<K.length;ee++){let $=K[ee],Se=r.convert($.format,$.colorSpace),he=r.convert($.type),me=y($.internalFormat,Se,he,$.colorSpace),nt=Ge(S);G&&qe(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,me,S.width,S.height):qe(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,me,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,me,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let ee=K.__webglTexture,$=Ge(S);if(S.depthTexture.format===Fs)qe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(S.depthTexture.format===Xs)qe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function _e(P){let S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=K}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ye(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=s.createRenderbuffer(),oe(S.__webglDepthbuffer[K],P,!1);else{let ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,$)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),oe(S.__webglDepthbuffer,P,!1);else{let K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(P,S,G){let K=n.get(P);S!==void 0&&pe(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&_e(P)}function Je(P){let S=P.texture,G=n.get(P),K=n.get(S);P.addEventListener("dispose",R);let ee=P.textures,$=P.isWebGLCubeRenderTarget===!0,Se=ee.length>1;if(Se||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=S.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[he]=[];for(let me=0;me<S.mipmaps.length;me++)G.__webglFramebuffer[he][me]=s.createFramebuffer()}else G.__webglFramebuffer[he]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)G.__webglFramebuffer[he]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Se)for(let he=0,me=ee.length;he<me;he++){let nt=n.get(ee[he]);nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&qe(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let he=0;he<ee.length;he++){let me=ee[he];G.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[he]);let nt=r.convert(me.format,me.colorSpace),ie=r.convert(me.type),ge=y(me.internalFormat,nt,ie,me.colorSpace,P.isXRRenderTarget===!0),Pe=Ge(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ge,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,G.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Ce(s.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)pe(G.__webglFramebuffer[he][me],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,me);else pe(G.__webglFramebuffer[he],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let he=0,me=ee.length;he<me;he++){let nt=ee[he],ie=n.get(nt);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),Ce(s.TEXTURE_2D,nt),pe(G.__webglFramebuffer,P,nt,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,0),g(nt)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),Ce(he,S),S.mipmaps&&S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)pe(G.__webglFramebuffer[me],P,S,s.COLOR_ATTACHMENT0,he,me);else pe(G.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,he,0);g(S)&&p(he),t.unbindTexture()}P.depthBuffer&&_e(P)}function Ue(P){let S=P.textures;for(let G=0,K=S.length;G<K;G++){let ee=S[G];if(g(ee)){let $=v(P),Se=n.get(ee).__webglTexture;t.bindTexture($,Se),p($),t.unbindTexture()}}}let xt=[],F=[];function Ot(P){if(P.samples>0){if(qe(P)===!1){let S=P.textures,G=P.width,K=P.height,ee=s.COLOR_BUFFER_BIT,$=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(P),he=S.length>1;if(he)for(let me=0;me<S.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let me=0;me<S.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);let nt=n.get(S[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,G,K,0,0,G,K,ee,s.NEAREST),c===!0&&(xt.length=0,F.length=0,xt.push(s.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.resolveDepthBuffer===!1&&(xt.push($),F.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let me=0;me<S.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);let nt=n.get(S[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,nt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Ge(P){return Math.min(i.maxSamples,P.samples)}function qe(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function pt(P,S){let G=P.colorSpace,K=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Kt&&G!==Vn&&(Ke.getTransfer(G)===yt?(K!==sn||ee!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Ne,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=qe}function fy(s,e){function t(n,i=Vn){let r,o=Ke.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===Al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return s.BYTE;if(n===hd)return s.SHORT;if(n===Lr)return s.UNSIGNED_SHORT;if(n===Tl)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===us)return s.HALF_FLOAT;if(n===dd)return s.ALPHA;if(n===fd)return s.RGB;if(n===sn)return s.RGBA;if(n===pd)return s.LUMINANCE;if(n===md)return s.LUMINANCE_ALPHA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===Xs)return s.DEPTH_STENCIL;if(n===Cl)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===gd)return s.RG;if(n===Pl)return s.RG_INTEGER;if(n===Ll)return s.RGBA_INTEGER;if(n===Ro||n===Co||n===Io||n===Po)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===Mc||n===Ec||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===wc||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===wc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Bc||n===Fc||n===Oc||n===zc||n===Hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===kc||n===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xd||n===Gc||n===Wc||n===Xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ol=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ze=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},py={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(py)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`,al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Ht,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends Ri{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new al,g=t.getContextAttributes(),p=null,v=null,y=[],_=[],b=new Fe,A=null,R=new Lt;R.viewport=new Ye;let I=new Lt;I.viewport=new Ye;let E=[R,I],M=new ol,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=y[Y];return Q===void 0&&(Q=new Ir,y[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=y[Y];return Q===void 0&&(Q=new Ir,y[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=y[Y];return Q===void 0&&(Q=new Ir,y[Y]=Q),Q.getHandSpace()};function U(Y){let Q=_.indexOf(Y.inputSource);if(Q===-1)return;let pe=y[Q];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,l||o),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<y.length;Y++){let Q=_[Y];Q!==null&&(_[Y]=null,y[Y].disconnect(Q))}L=null,D=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",N),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0){let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new dn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,pe=null,oe=null;g.depth&&(oe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=g.stencil?Xs:Fs,pe=g.stencil?Ws:ri);let ye={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ye),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new dn(d.textureWidth,d.textureHeight,{format:sn,type:si,depthTexture:new Js(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Y){for(let Q=0;Q<Y.removed.length;Q++){let pe=Y.removed[Q],oe=_.indexOf(pe);oe>=0&&(_[oe]=null,y[oe].disconnect(pe))}for(let Q=0;Q<Y.added.length;Q++){let pe=Y.added[Q],oe=_.indexOf(pe);if(oe===-1){for(let _e=0;_e<y.length;_e++)if(_e>=_.length){_.push(pe),oe=_e;break}else if(_[_e]===null){_[_e]=pe,oe=_e;break}if(oe===-1)break}let ye=y[oe];ye&&ye.connect(pe)}}let k=new C,j=new C;function H(Y,Q,pe){k.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(pe.matrixWorld);let oe=k.distanceTo(j),ye=Q.projectionMatrix.elements,_e=pe.projectionMatrix.elements,Ne=ye[14]/(ye[10]-1),Je=ye[14]/(ye[10]+1),Ue=(ye[9]+1)/ye[5],xt=(ye[9]-1)/ye[5],F=(ye[8]-1)/ye[0],Ot=(_e[8]+1)/_e[0],Ge=Ne*F,qe=Ne*Ot,Te=oe/(-F+Ot),pt=Te*-F;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(pt),Y.translateZ(Te),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ye[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Re=Ne+Te,P=Je+Te,S=Ge-pt,G=qe+(oe-pt),K=Ue*Je/P*Re,ee=xt*Je/P*Re;Y.projectionMatrix.makePerspective(S,G,K,ee,Re,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Q=Y.near,pe=Y.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(pe=x.depthFar)),M.near=I.near=R.near=Q,M.far=I.far=R.far=pe,(L!==M.near||D!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,D=M.far),R.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,M.layers.mask=R.layers.mask|I.layers.mask;let oe=Y.parent,ye=M.cameras;te(M,oe);for(let _e=0;_e<ye.length;_e++)te(ye[_e],oe);ye.length===2?H(M,R,I):M.projectionMatrix.copy(R.projectionMatrix),re(Y,M,oe)};function re(Y,Q,pe){pe===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ne=null;function Ce(Y,Q){if(h=Q.getViewerPose(l||o),m=Q,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let oe=!1;pe.length!==M.cameras.length&&(M.cameras.length=0,oe=!0);for(let _e=0;_e<pe.length;_e++){let Ne=pe[_e],Je=null;if(f!==null)Je=f.getViewport(Ne);else{let xt=u.getViewSubImage(d,Ne);Je=xt.viewport,_e===0&&(e.setRenderTargetTextures(v,xt.colorTexture,d.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(v))}let Ue=E[_e];Ue===void 0&&(Ue=new Lt,Ue.layers.enable(_e),Ue.viewport=new Ye,E[_e]=Ue),Ue.matrix.fromArray(Ne.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ne.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Je.x,Je.y,Je.width,Je.height),_e===0&&(M.matrix.copy(Ue.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),oe===!0&&M.cameras.push(Ue)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let _e=u.getDepthInformation(pe[0]);_e&&_e.isValid&&_e.texture&&x.init(e,_e,i.renderState)}}for(let pe=0;pe<y.length;pe++){let oe=_[pe],ye=y[pe];oe!==null&&ye!==void 0&&ye.update(oe,Q,l||o)}ne&&ne(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let Ve=new bd;Ve.setAnimationLoop(Ce),this.setAnimationLoop=function(Y){ne=Y},this.dispose=function(){}}},ns=new Gn,xy=new we;function yy(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Sd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,ns.copy(_),ns.x*=-1,ns.y*=-1,ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(ns)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _y(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=i[v.id];_===void 0&&(m(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));let b=y.program;n.updateUBOMapping(v,b);let A=e.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),b=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],_=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,M=I.length;E<M;E++){let L=I[E];if(f(L,A,E,b)===!0){let D=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],N=0;for(let V=0;V<U.length;V++){let k=U[V],j=x(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,D+N,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,_,b){let A=v.value,R=y+"_"+_;if(b[R]===void 0)return typeof A=="number"||typeof A=="boolean"?b[R]=A:b[R]=A.clone(),!0;{let I=b[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return b[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function m(v){let y=v.uniforms,_=0,b=16;for(let R=0,I=y.length;R<I;R++){let E=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,L=E.length;M<L;M++){let D=E[M],U=Array.isArray(D.value)?D.value:[D.value];for(let N=0,V=U.length;N<V;N++){let k=U[N],j=x(k),H=_%b,te=H%j.boundary,re=H+te;_+=te,re!==0&&b-re<j.storage&&(_+=b-re),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=j.storage}}}let A=_%b;return A>0&&(_+=b-A),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Vo=class{constructor(e={}){let{canvas:t=Sp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=Ai,this.toneMappingExposure=1;let _=this,b=!1,A=0,R=0,I=null,E=-1,M=null,L=new Ye,D=new Ye,U=null,N=new Ae(0),V=0,k=t.width,j=t.height,H=1,te=null,re=null,ne=new Ye(0,0,k,j),Ce=new Ye(0,0,k,j),Ve=!1,Y=new as,Q=!1,pe=!1,oe=new we,ye=new we,_e=new C,Ne=new Ye,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function xt(){return I===null?H:1}let F=n;function Ot(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${El}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),F===null){let O="webgl2";if(F=Ot(O,w),F===null)throw Ot(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ge,qe,Te,pt,Re,P,S,G,K,ee,$,Se,he,me,nt,ie,ge,Pe,De,xe,et,We,Mt,B;function ce(){Ge=new Ug(F),Ge.init(),We=new fy(F,Ge),qe=new Cg(F,Ge,e,We),Te=new hy(F,Ge),qe.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),pt=new Og(F),Re=new Jx,P=new dy(F,Ge,Te,Re,qe,We,pt),S=new Pg(_),G=new Ng(_),K=new Xp(F),Mt=new Ag(F,K),ee=new Bg(F,K,pt,Mt),$=new Hg(F,ee,K,pt),De=new zg(F,qe,P),ie=new Ig(Re),Se=new Kx(_,S,G,Ge,qe,Mt,ie),he=new yy(_,Re),me=new Qx,nt=new ry(Ge),Pe=new Tg(_,S,G,Te,$,f,c),ge=new cy(_,$,qe),B=new _y(F,pt,qe,Te),xe=new Rg(F,Ge,pt),et=new Fg(F,Ge,pt),pt.programs=Se.programs,_.capabilities=qe,_.extensions=Ge,_.properties=Re,_.renderLists=me,_.shadowMap=ge,_.state=Te,_.info=pt}ce();let q=new cl(_,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(k,j,!1))},this.getSize=function(w){return w.set(k,j)},this.setSize=function(w,O,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,j=O,t.width=Math.floor(w*H),t.height=Math.floor(O*H),W===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(k*H,j*H).floor()},this.setDrawingBufferSize=function(w,O,W){k=w,j=O,H=W,t.width=Math.floor(w*W),t.height=Math.floor(O*W),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(ne)},this.setViewport=function(w,O,W,X){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,O,W,X),Te.viewport(L.copy(ne).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Ce)},this.setScissor=function(w,O,W,X){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,O,W,X),Te.scissor(D.copy(Ce).multiplyScalar(H).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(w){Te.setScissorTest(Ve=w)},this.setOpaqueSort=function(w){te=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(w=!0,O=!0,W=!0){let X=0;if(w){let z=!1;if(I!==null){let se=I.texture.format;z=se===Ll||se===Pl||se===Il}if(z){let se=I.texture.type,de=se===si||se===ri||se===Lr||se===Ws||se===Al||se===Rl,ve=Pe.getClearColor(),Me=Pe.getClearAlpha(),Be=ve.r,He=ve.g,Ee=ve.b;de?(m[0]=Be,m[1]=He,m[2]=Ee,m[3]=Me,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=Be,x[1]=He,x[2]=Ee,x[3]=Me,F.clearBufferiv(F.COLOR,0,x))}else X|=F.COLOR_BUFFER_BIT}O&&(X|=F.DEPTH_BUFFER_BIT),W&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),me.dispose(),nt.dispose(),Re.dispose(),S.dispose(),G.dispose(),$.dispose(),Mt.dispose(),B.dispose(),Se.dispose(),q.dispose(),q.removeEventListener("sessionstart",Dh),q.removeEventListener("sessionend",Nh),Ki.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=pt.autoReset,O=ge.enabled,W=ge.autoUpdate,X=ge.needsUpdate,z=ge.type;ce(),pt.autoReset=w,ge.enabled=O,ge.autoUpdate=W,ge.needsUpdate=X,ge.type=z}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ze(w){let O=w.target;O.removeEventListener("dispose",ze),It(O)}function It(w){Xt(w),Re.remove(w)}function Xt(w){let O=Re.get(w).programs;O!==void 0&&(O.forEach(function(W){Se.releaseProgram(W)}),w.isShaderMaterial&&Se.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,W,X,z,se){O===null&&(O=Je);let de=z.isMesh&&z.matrixWorld.determinant()<0,ve=yf(w,O,W,X,z);Te.setMaterial(X,de);let Me=W.index,Be=1;if(X.wireframe===!0){if(Me=ee.getWireframeAttribute(W),Me===void 0)return;Be=2}let He=W.drawRange,Ee=W.attributes.position,st=He.start*Be,Et=(He.start+He.count)*Be;se!==null&&(st=Math.max(st,se.start*Be),Et=Math.min(Et,(se.start+se.count)*Be)),Me!==null?(st=Math.max(st,0),Et=Math.min(Et,Me.count)):Ee!=null&&(st=Math.max(st,0),Et=Math.min(Et,Ee.count));let bt=Et-st;if(bt<0||bt===1/0)return;Mt.setup(z,X,ve,W,Me);let tn,ct=xe;if(Me!==null&&(tn=K.get(Me),ct=et,ct.setIndex(tn)),z.isMesh)X.wireframe===!0?(Te.setLineWidth(X.wireframeLinewidth*xt()),ct.setMode(F.LINES)):ct.setMode(F.TRIANGLES);else if(z.isLine){let be=X.linewidth;be===void 0&&(be=1),Te.setLineWidth(be*xt()),z.isLineSegments?ct.setMode(F.LINES):z.isLineLoop?ct.setMode(F.LINE_LOOP):ct.setMode(F.LINE_STRIP)}else z.isPoints?ct.setMode(F.POINTS):z.isSprite&&ct.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ct.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))ct.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let be=z._multiDrawStarts,qn=z._multiDrawCounts,lt=z._multiDrawCount,Cn=Me?K.get(Me).bytesPerElement:1,ys=Re.get(X).currentProgram.getUniforms();for(let ln=0;ln<lt;ln++)ys.setValue(F,"_gl_DrawID",ln),ct.render(be[ln]/Cn,qn[ln])}else if(z.isInstancedMesh)ct.renderInstances(st,bt,z.count);else if(W.isInstancedBufferGeometry){let be=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,qn=Math.min(W.instanceCount,be);ct.renderInstances(st,bt,qn)}else ct.render(st,bt)};function mt(w,O,W){w.transparent===!0&&w.side===rt&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,Qr(w,O,W),w.side=En,w.needsUpdate=!0,Qr(w,O,W),w.side=rt):Qr(w,O,W)}this.compile=function(w,O,W=null){W===null&&(W=w),p=nt.get(W),p.init(O),y.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==W&&w.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let X=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let se=z.material;if(se)if(Array.isArray(se))for(let de=0;de<se.length;de++){let ve=se[de];mt(ve,W,z),X.add(ve)}else mt(se,W,z),X.add(se)}),y.pop(),p=null,X},this.compileAsync=function(w,O,W=null){let X=this.compile(w,O,W);return new Promise(z=>{function se(){if(X.forEach(function(de){Re.get(de).currentProgram.isReady()&&X.delete(de)}),X.size===0){z(w);return}setTimeout(se,10)}Ge.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Rn=null;function Xn(w){Rn&&Rn(w)}function Dh(){Ki.stop()}function Nh(){Ki.start()}let Ki=new bd;Ki.setAnimationLoop(Xn),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(w){Rn=w,q.setAnimationLoop(w),w===null?Ki.stop():Ki.start()},q.addEventListener("sessionstart",Dh),q.addEventListener("sessionend",Nh),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,O,I),p=nt.get(w,y.length),p.init(O),y.push(p),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(ye),pe=this.localClippingEnabled,Q=ie.init(this.clippingPlanes,pe),g=me.get(w,v.length),g.init(),v.push(g),q.enabled===!0&&q.isPresenting===!0){let se=_.xr.getDepthSensingMesh();se!==null&&Pa(se,O,-1/0,_.sortObjects)}Pa(w,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(te,re),Ue=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ue&&Pe.addToRenderList(g,w),this.info.render.frame++,Q===!0&&ie.beginShadows();let W=p.state.shadowsArray;ge.render(W,w,O),Q===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,z=g.transmissive;if(p.setupLights(),O.isArrayCamera){let se=O.cameras;if(z.length>0)for(let de=0,ve=se.length;de<ve;de++){let Me=se[de];Bh(X,z,w,Me)}Ue&&Pe.render(w);for(let de=0,ve=se.length;de<ve;de++){let Me=se[de];Uh(g,w,Me,Me.viewport)}}else z.length>0&&Bh(X,z,w,O),Ue&&Pe.render(w),Uh(g,w,O);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(_,w,O),Mt.resetDefaultState(),E=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Q===!0&&ie.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Pa(w,O,W,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){X&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);let de=$.update(w),ve=w.material;ve.visible&&g.push(w,de,ve,W,Ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let de=$.update(w),ve=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ne.copy(de.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(ve)){let Me=de.groups;for(let Be=0,He=Me.length;Be<He;Be++){let Ee=Me[Be],st=ve[Ee.materialIndex];st&&st.visible&&g.push(w,de,st,W,Ne.z,Ee)}}else ve.visible&&g.push(w,de,ve,W,Ne.z,null)}}let se=w.children;for(let de=0,ve=se.length;de<ve;de++)Pa(se[de],O,W,X)}function Uh(w,O,W,X){let z=w.opaque,se=w.transmissive,de=w.transparent;p.setupLightsView(W),Q===!0&&ie.setGlobalState(_.clippingPlanes,W),X&&Te.viewport(L.copy(X)),z.length>0&&jr(z,O,W),se.length>0&&jr(se,O,W),de.length>0&&jr(de,O,W),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Bh(w,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new dn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?us:si,minFilter:nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let se=p.state.transmissionRenderTarget[X.id],de=X.viewport||L;se.setSize(de.z,de.w);let ve=_.getRenderTarget();_.setRenderTarget(se),_.getClearColor(N),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Ue&&Pe.render(W);let Me=_.toneMapping;_.toneMapping=Ai;let Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Q===!0&&ie.setGlobalState(_.clippingPlanes,X),jr(w,W,X),P.updateMultisampleRenderTarget(se),P.updateRenderTargetMipmap(se),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ee=0,st=O.length;Ee<st;Ee++){let Et=O[Ee],bt=Et.object,tn=Et.geometry,ct=Et.material,be=Et.group;if(ct.side===rt&&bt.layers.test(X.layers)){let qn=ct.side;ct.side=rn,ct.needsUpdate=!0,Fh(bt,W,X,tn,ct,be),ct.side=qn,ct.needsUpdate=!0,He=!0}}He===!0&&(P.updateMultisampleRenderTarget(se),P.updateRenderTargetMipmap(se))}_.setRenderTarget(ve),_.setClearColor(N,V),Be!==void 0&&(X.viewport=Be),_.toneMapping=Me}function jr(w,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,se=w.length;z<se;z++){let de=w[z],ve=de.object,Me=de.geometry,Be=X===null?de.material:X,He=de.group;ve.layers.test(W.layers)&&Fh(ve,O,W,Me,Be,He)}}function Fh(w,O,W,X,z,se){w.onBeforeRender(_,O,W,X,z,se),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(_,O,W,X,w,se),z.transparent===!0&&z.side===rt&&z.forceSinglePass===!1?(z.side=rn,z.needsUpdate=!0,_.renderBufferDirect(W,O,X,z,w,se),z.side=En,z.needsUpdate=!0,_.renderBufferDirect(W,O,X,z,w,se),z.side=rt):_.renderBufferDirect(W,O,X,z,w,se),w.onAfterRender(_,O,W,X,z,se)}function Qr(w,O,W){O.isScene!==!0&&(O=Je);let X=Re.get(w),z=p.state.lights,se=p.state.shadowsArray,de=z.state.version,ve=Se.getParameters(w,z.state,se,O,W),Me=Se.getProgramCacheKey(ve),Be=X.programs;X.environment=w.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(w.isMeshStandardMaterial?G:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",ze),Be=new Map,X.programs=Be);let He=Be.get(Me);if(He!==void 0){if(X.currentProgram===He&&X.lightsStateVersion===de)return zh(w,ve),He}else ve.uniforms=Se.getUniforms(w),w.onBeforeCompile(ve,_),He=Se.acquireProgram(ve,Me),Be.set(Me,He),X.uniforms=ve.uniforms;let Ee=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=ie.uniform),zh(w,ve),X.needsLights=vf(w),X.lightsStateVersion=de,X.needsLights&&(Ee.ambientLightColor.value=z.state.ambient,Ee.lightProbe.value=z.state.probe,Ee.directionalLights.value=z.state.directional,Ee.directionalLightShadows.value=z.state.directionalShadow,Ee.spotLights.value=z.state.spot,Ee.spotLightShadows.value=z.state.spotShadow,Ee.rectAreaLights.value=z.state.rectArea,Ee.ltc_1.value=z.state.rectAreaLTC1,Ee.ltc_2.value=z.state.rectAreaLTC2,Ee.pointLights.value=z.state.point,Ee.pointLightShadows.value=z.state.pointShadow,Ee.hemisphereLights.value=z.state.hemi,Ee.directionalShadowMap.value=z.state.directionalShadowMap,Ee.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ee.spotShadowMap.value=z.state.spotShadowMap,Ee.spotLightMatrix.value=z.state.spotLightMatrix,Ee.spotLightMap.value=z.state.spotLightMap,Ee.pointShadowMap.value=z.state.pointShadowMap,Ee.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=He,X.uniformsList=null,He}function Oh(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=zs.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function zh(w,O){let W=Re.get(w);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function yf(w,O,W,X,z){O.isScene!==!0&&(O=Je),P.resetTextureUnits();let se=O.fog,de=X.isMeshStandardMaterial?O.environment:null,ve=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Kt,Me=(X.isMeshStandardMaterial?G:S).get(X.envMap||de),Be=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ee=!!W.morphAttributes.position,st=!!W.morphAttributes.normal,Et=!!W.morphAttributes.color,bt=Ai;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=_.toneMapping);let tn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ct=tn!==void 0?tn.length:0,be=Re.get(X),qn=p.state.lights;if(Q===!0&&(pe===!0||w!==M)){let vn=w===M&&X.id===E;ie.setState(X,w,vn)}let lt=!1;X.version===be.__version?(be.needsLights&&be.lightsStateVersion!==qn.state.version||be.outputColorSpace!==ve||z.isBatchedMesh&&be.batching===!1||!z.isBatchedMesh&&be.batching===!0||z.isBatchedMesh&&be.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&be.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&be.instancing===!1||!z.isInstancedMesh&&be.instancing===!0||z.isSkinnedMesh&&be.skinning===!1||!z.isSkinnedMesh&&be.skinning===!0||z.isInstancedMesh&&be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&be.instancingMorph===!1&&z.morphTexture!==null||be.envMap!==Me||X.fog===!0&&be.fog!==se||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ie.numPlanes||be.numIntersection!==ie.numIntersection)||be.vertexAlphas!==Be||be.vertexTangents!==He||be.morphTargets!==Ee||be.morphNormals!==st||be.morphColors!==Et||be.toneMapping!==bt||be.morphTargetsCount!==ct)&&(lt=!0):(lt=!0,be.__version=X.version);let Cn=be.currentProgram;lt===!0&&(Cn=Qr(X,O,z));let ys=!1,ln=!1,mr=!1,wt=Cn.getUniforms(),Hn=be.uniforms;if(Te.useProgram(Cn.program)&&(ys=!0,ln=!0,mr=!0),X.id!==E&&(E=X.id,ln=!0),ys||M!==w){Te.buffers.depth.getReversed()?(oe.copy(w.projectionMatrix),wp(oe),Tp(oe),wt.setValue(F,"projectionMatrix",oe)):wt.setValue(F,"projectionMatrix",w.projectionMatrix),wt.setValue(F,"viewMatrix",w.matrixWorldInverse);let xi=wt.map.cameraPosition;xi!==void 0&&xi.setValue(F,_e.setFromMatrixPosition(w.matrixWorld)),qe.logarithmicDepthBuffer&&wt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&wt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,ln=!0,mr=!0)}if(z.isSkinnedMesh){wt.setOptional(F,z,"bindMatrix"),wt.setOptional(F,z,"bindMatrixInverse");let vn=z.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),wt.setValue(F,"boneTexture",vn.boneTexture,P))}z.isBatchedMesh&&(wt.setOptional(F,z,"batchingTexture"),wt.setValue(F,"batchingTexture",z._matricesTexture,P),wt.setOptional(F,z,"batchingIdTexture"),wt.setValue(F,"batchingIdTexture",z._indirectTexture,P),wt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&wt.setValue(F,"batchingColorTexture",z._colorsTexture,P));let gr=W.morphAttributes;if((gr.position!==void 0||gr.normal!==void 0||gr.color!==void 0)&&De.update(z,W,Cn),(ln||be.receiveShadow!==z.receiveShadow)&&(be.receiveShadow=z.receiveShadow,wt.setValue(F,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Hn.envMap.value=Me,Hn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Hn.envMapIntensity.value=O.environmentIntensity),ln&&(wt.setValue(F,"toneMappingExposure",_.toneMappingExposure),be.needsLights&&_f(Hn,mr),se&&X.fog===!0&&he.refreshFogUniforms(Hn,se),he.refreshMaterialUniforms(Hn,X,H,j,p.state.transmissionRenderTarget[w.id]),zs.upload(F,Oh(be),Hn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(zs.upload(F,Oh(be),Hn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&wt.setValue(F,"center",z.center),wt.setValue(F,"modelViewMatrix",z.modelViewMatrix),wt.setValue(F,"normalMatrix",z.normalMatrix),wt.setValue(F,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let vn=X.uniformsGroups;for(let xi=0,yi=vn.length;xi<yi;xi++){let Hh=vn[xi];B.update(Hh,Cn),B.bind(Hh,Cn)}}return Cn}function _f(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function vf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,O,W){Re.get(w.texture).__webglTexture=O,Re.get(w.depthTexture).__webglTexture=W;let X=Re.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){let W=Re.get(w);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,W=0){I=w,A=O,R=W;let X=!0,z=null,se=!1,de=!1;if(w){let Me=Re.get(w);if(Me.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(F.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Me.__hasExternalTextures)P.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ee=w.depthTexture;if(Me.__boundDepthTexture!==Ee){if(Ee!==null&&Re.has(Ee)&&(w.width!==Ee.image.width||w.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(de=!0);let He=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[O])?z=He[O][W]:z=He[O],se=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?z=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[W]:z=He,L.copy(w.viewport),D.copy(w.scissor),U=w.scissorTest}else L.copy(ne).multiplyScalar(H).floor(),D.copy(Ce).multiplyScalar(H).floor(),U=Ve;if(Te.bindFramebuffer(F.FRAMEBUFFER,z)&&X&&Te.drawBuffers(w,z),Te.viewport(L),Te.scissor(D),Te.setScissorTest(U),se){let Me=Re.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,W)}else if(de){let Me=Re.get(w.texture),Be=O||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,W||0,Be)}E=-1},this.readRenderTargetPixels=function(w,O,W,X,z,se,de){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){Te.bindFramebuffer(F.FRAMEBUFFER,ve);try{let Me=w.texture,Be=Me.format,He=Me.type;if(!qe.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&W>=0&&W<=w.height-z&&F.readPixels(O,W,X,z,We.convert(Be),We.convert(He),se)}finally{let Me=I!==null?Re.get(I).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(w,O,W,X,z,se,de){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){let Me=w.texture,Be=Me.format,He=Me.type;if(!qe.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-X&&W>=0&&W<=w.height-z){Te.bindFramebuffer(F.FRAMEBUFFER,ve);let Ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.bufferData(F.PIXEL_PACK_BUFFER,se.byteLength,F.STREAM_READ),F.readPixels(O,W,X,z,We.convert(Be),We.convert(He),0);let st=I!==null?Re.get(I).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,st);let Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bp(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,se),F.deleteBuffer(Ee),F.deleteSync(Et),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,W=0){w.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),z=Math.floor(w.image.width*X),se=Math.floor(w.image.height*X),de=O!==null?O.x:0,ve=O!==null?O.y:0;P.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,de,ve,z,se),Te.unbindTexture()},this.copyTextureToTexture=function(w,O,W=null,X=null,z=0){w.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],O=arguments[2],z=arguments[3]||0,W=null);let se,de,ve,Me,Be,He,Ee,st,Et,bt=w.isCompressedTexture?w.mipmaps[z]:w.image;W!==null?(se=W.max.x-W.min.x,de=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,Me=W.min.x,Be=W.min.y,He=W.isBox3?W.min.z:0):(se=bt.width,de=bt.height,ve=bt.depth||1,Me=0,Be=0,He=0),X!==null?(Ee=X.x,st=X.y,Et=X.z):(Ee=0,st=0,Et=0);let tn=We.convert(O.format),ct=We.convert(O.type),be;O.isData3DTexture?(P.setTexture3D(O,0),be=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),be=F.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),be=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let qn=F.getParameter(F.UNPACK_ROW_LENGTH),lt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Cn=F.getParameter(F.UNPACK_SKIP_PIXELS),ys=F.getParameter(F.UNPACK_SKIP_ROWS),ln=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),F.pixelStorei(F.UNPACK_SKIP_ROWS,Be),F.pixelStorei(F.UNPACK_SKIP_IMAGES,He);let mr=w.isDataArrayTexture||w.isData3DTexture,wt=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Hn=Re.get(w),gr=Re.get(O),vn=Re.get(Hn.__renderTarget),xi=Re.get(gr.__renderTarget);Te.bindFramebuffer(F.READ_FRAMEBUFFER,vn.__webglFramebuffer),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let yi=0;yi<ve;yi++)mr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(w).__webglTexture,z,He+yi),w.isDepthTexture?(wt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(O).__webglTexture,z,Et+yi),F.blitFramebuffer(Me,Be,se,de,Ee,st,se,de,F.DEPTH_BUFFER_BIT,F.NEAREST)):wt?F.copyTexSubImage3D(be,z,Ee,st,Et+yi,Me,Be,se,de):F.copyTexSubImage2D(be,z,Ee,st,Et+yi,Me,Be,se,de);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else wt?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(be,z,Ee,st,Et,se,de,ve,tn,ct,bt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(be,z,Ee,st,Et,se,de,ve,tn,bt.data):F.texSubImage3D(be,z,Ee,st,Et,se,de,ve,tn,ct,bt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,z,Ee,st,se,de,tn,ct,bt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,z,Ee,st,bt.width,bt.height,tn,bt.data):F.texSubImage2D(F.TEXTURE_2D,z,Ee,st,se,de,tn,ct,bt);F.pixelStorei(F.UNPACK_ROW_LENGTH,qn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,lt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Cn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ys),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ln),z===0&&O.generateMipmaps&&F.generateMipmap(be),Te.unbindTexture()},this.copyTextureToTexture3D=function(w,O,W=null,X=null,z=0){return w.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],O=arguments[3],z=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,W,X,z)},this.initRenderTarget=function(w){Re.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Te.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,Te.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}},Go=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var js=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new C,Br=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Vu=new C,Gu=new Ye,Wu=new Ye,vy=new C,Xu=new we,Mo=new C,rc=new fn,qu=new we,oc=new $s,Wo=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new we,this.bindMatrixInverse=new we,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(i),e.ray.intersectsSphere(rc)!==!1&&(qu.copy(i).invert(),oc.copy(e.ray).applyMatrix4(qu),!(this.boundingBox!==null&&oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Gu.fromBufferAttribute(i.attributes.skinIndex,e),Wu.fromBufferAttribute(i.attributes.skinWeight,e),Vu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Wu.getComponent(r);if(o!==0){let a=Gu.getComponent(r);Xu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(vy.copy(Vu).applyMatrix4(Xu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Fr=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ii=class extends Ht{constructor(e=null,t=1,n=1,i,r,o,a,c,l=$t,h=$t,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yu=new we,My=new we,Xo=class s{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new we)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new we;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:My;Yu.multiplyMatrices(a,t[r]),Yu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ii(t,e,e,sn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fr),this.bones.push(o),this.boneInverses.push(new we().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},cs=class extends ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ds=new we,Zu=new we,Eo=[],$u=new Nt,Ey=new we,Mr=new Z,Er=new fn,mn=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ey)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),$u.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union($u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Er.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ds),Zu.multiplyMatrices(n,Ds),Mr.matrixWorld=Zu,Mr.raycast(e,Eo);for(let o=0,a=Eo.length;o<a;o++){let c=Eo[o];c.instanceId=r,c.object=this,t.push(c)}Eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(i*this.count),i,this.count,Cl,Un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Or=class extends pn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qo=new C,Yo=new C,Ku=new we,Sr=new $s,So=new fn,ac=new C,Ju=new C,Qs=class extends Ct{constructor(e=new At,t=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)qo.fromBufferAttribute(t,i-1),Yo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qo.distanceTo(Yo);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(i),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;Ku.copy(i).invert(),Sr.copy(e.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),v=h.getX(x+1),y=bo(this,e,Sr,c,p,v);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=bo(this,e,Sr,c,x,g);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=bo(this,e,Sr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=bo(this,e,Sr,c,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bo(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(qo.fromBufferAttribute(o,i),Yo.fromBufferAttribute(o,r),t.distanceSqToSegment(qo,Yo,ac,Ju)>n)return;ac.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ac);if(!(c<e.near||c>e.far))return{distance:c,point:Ju.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var ju=new C,Qu=new C,Zo=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ju.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ju.distanceTo(Qu);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$o=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ls=class extends pn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ed=new we,ll=new $s,wo=new fn,To=new C,er=class extends Ct{constructor(e=new At,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;ed.copy(i).invert(),ll.copy(e.ray).applyMatrix4(ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);To.fromBufferAttribute(u,g),td(To,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)To.fromBufferAttribute(u,m),td(To,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function td(s,e,t,n,i,r,o){let a=ll.distanceSqToPoint(s);if(a<t){let c=new C;ll.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var zr=class extends Ht{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class s extends At{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new C,h=new Fe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},it=class s extends At{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function v(){let _=new C,b=new C,A=0,R=(t-e)/n;for(let I=0;I<=r;I++){let E=[],M=I/r,L=M*(t-e)+e;for(let D=0;D<=i;D++){let U=D/i,N=U*c+a,V=Math.sin(N),k=Math.cos(N);b.x=L*V,b.y=-M*n+g,b.z=L*k,u.push(b.x,b.y,b.z),_.set(V,R,k).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-M),E.push(m++)}x.push(E)}for(let I=0;I<i;I++)for(let E=0;E<r;E++){let M=x[E][I],L=x[E+1][I],D=x[E+1][I+1],U=x[E][I+1];(e>0||E!==0)&&(h.push(M,L,U),A+=3),(t>0||E!==r-1)&&(h.push(L,D,U),A+=3)}l.addGroup(p,A,0),p+=A}function y(_){let b=m,A=new Fe,R=new C,I=0,E=_===!0?e:t,M=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let L=m;for(let D=0;D<=i;D++){let N=D/i*c+a,V=Math.cos(N),k=Math.sin(N);R.x=E*k,R.y=g*M,R.z=E*V,u.push(R.x,R.y,R.z),d.push(0,M,0),A.x=V*.5+.5,A.y=k*.5*M+.5,f.push(A.x,A.y),m++}for(let D=0;D<i;D++){let U=b+D,N=L+D;_===!0?h.push(N,N+1,U):h.push(N+1,N,U),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tr=class s extends it{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hl=class s extends At{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new C,_=new C,b=new C;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],_),f(t[A+2],b),c(y,_,b,v)}function c(v,y,_,b){let A=b+1,R=[];for(let I=0;I<=A;I++){R[I]=[];let E=v.clone().lerp(_,I/A),M=y.clone().lerp(_,I/A),L=A-I;for(let D=0;D<=L;D++)D===0&&I===A?R[I][D]=E:R[I][D]=E.clone().lerp(M,D/L)}for(let I=0;I<A;I++)for(let E=0;E<2*(A-I)-1;E++){let M=Math.floor(E/2);E%2===0?(d(R[I][M+1]),d(R[I+1][M]),d(R[I][M])):(d(R[I][M+1]),d(R[I+1][M+1]),d(R[I+1][M]))}}function l(v){let y=new C;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new C;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(_,1-b)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],b=o[v+4],A=Math.max(y,_,b),R=Math.min(y,_,b);A>.9&&R<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let v=new C,y=new C,_=new C,b=new C,A=new Fe,R=new Fe,I=new Fe;for(let E=0,M=0;E<r.length;E+=9,M+=6){v.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),A.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),b.copy(v).add(y).add(_).divideScalar(3);let L=g(b);x(A,M+0,v,L),x(R,M+2,y,L),x(I,M+4,_,L)}}function x(v,y,_,b){b<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Ko=class s extends hl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var nr=class s extends At{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new C,m=new Fe;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,y=v,_=v+n+1,b=v+n+2,A=v+1;a.push(y,_,A),a.push(_,b,A)}}this.setIndex(a),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gn=class s extends At{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let A=b/t;u.x=-e*Math.cos(i+A*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+A*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+_,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],_=h[p][v],b=h[p+1][v],A=h[p+1][v+1];(p!==0||o>0)&&f.push(y,_,A),(p!==n-1||c<Math.PI)&&f.push(_,b,A)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ai=class s extends At{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,v=(i+1)*f+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Le=class extends pn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends Le{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ao(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Sy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function by(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Cd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends Pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-n;break;case Zh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,c=2*n-t;break;case Zh:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[l+b]+y*o[c+b]+_*o[u+b];return r}},dl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},fl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Ys:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Sy(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ys;var Li=class extends bn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=qs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends bn{};Jo.prototype.ValueTypeName="color";var ci=class extends bn{};ci.prototype.ValueTypeName="number";var pl=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},li=class extends bn{InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends bn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=qs;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends bn{};hi.prototype.ValueTypeName="vector";var jo=class{constructor(e="",t=-1,n=[],i=Kf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Bn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ty(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=by(c);c=nd(c,1,h),l=nd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ci(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];Cd(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){let y=d[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new ci(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(hi,f+".position",d,"pos",i),n(li,f+".quaternion",d,"rot",i),n(hi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function wy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ci;case"vector":case"vector2":case"vector3":case"vector4":return hi;case"color":return Jo;case"quaternion":return li;case"bool":case"boolean":return Li;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ty(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wy(s.type);if(s.times===void 0){let t=[],n=[];Cd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var wi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ml=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Ay=new ml,ui=class{constructor(e){this.manager=e!==void 0?e:Ay,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={},gl=class extends Error{constructor(e,t){super(e),this.response=t}},Hr=class extends ui{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:i});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=jn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let A=0,R=h.length;A<R;A++){let I=h[A];I.onProgress&&I.onProgress(b)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new gl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{wi.add(e,l);let h=jn[e];delete jn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=jn[e];if(h===void 0)throw this.manager.itemError(e),l;delete jn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var xl=class extends ui{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Dr("img");function c(){h(),wi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ir=class extends ui{constructor(e){super(e)}load(e,t,n,i){let r=new Ht,o=new xl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},sr=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qo=class extends sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cc=new we,id=new C,sd=new C,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;id.setFromMatrixPosition(e.matrixWorld),t.position.copy(id),sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sd),t.updateMatrixWorld(),cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yl=class extends kr{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},rr=class extends sr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},rd=new we,br=new C,lc=new C,_l=class extends kr{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(e.matrixWorld),n.position.copy(br),lc.copy(n.position),lc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lc),n.updateMatrixWorld(),i.makeTranslation(-br.x,-br.y,-br.z),rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rd)}},Ni=class extends sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _l}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vl=class extends kr{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ui=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ea=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return wi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),wi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(e,c),r.manager.itemStart(e)}};var Ul="\\[\\]\\.:\\/",Ry=new RegExp("["+Ul+"]","g"),Bl="[^"+Ul+"]",Cy="[^"+Ul.replace("\\.","")+"]",Iy=/((?:WC+[\/:])*)/.source.replace("WC",Bl),Py=/(WCOD+)?/.source.replace("WCOD",Cy),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),Dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),Ny=new RegExp("^"+Iy+Py+Ly+Dy+"$"),Uy=["material","materials","bones","map"],Ml=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ry,"")}static parseTrackName(e){let t=Ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Uy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ml;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);var _t=150,vt=213,Ft=-1.194,Gr=420,ar=1450,Bi=2100;function je(s,e,t=0,n=new C){return n.set(s-_t,t,e-vt)}var Wt={minX:-139,maxX:-27,minZ:22,maxZ:104,waterY:Ft,bedY:-1.55};function Fi(s,e){return s>=Wt.minX&&s<=Wt.maxX&&e>=Wt.minZ&&e<=Wt.maxZ}var Id=[{name:"\u6210\u8FBE\u697C",minX:105-_t,maxX:141.5-_t,minZ:91.5-vt,maxZ:116.5-vt,minY:-.2,maxY:22},{name:"\u6587\u660C\u697C\u897F\u5385",minX:149.8-_t,maxX:170.5-_t,minZ:236-vt,maxZ:260.5-vt,minY:-.2,maxY:16},{name:"\u5317\u82D1\u5B66\u751F\u98DF\u5802",minX:37-_t,maxX:89.5-_t,minZ:106-vt,maxZ:133.5-vt,minY:3.5,maxY:12},{name:"\u6587\u660C\u82D1\u552E\u9910\u5385",minX:152-_t,maxX:205-_t,minZ:336-vt,maxZ:372-vt,minY:-.2,maxY:6.5}];function Wr(s,e,t){for(let n=0;n<Id.length;n++){let i=Id[n];if(s>=i.minX&&s<=i.maxX&&t>=i.minZ&&t<=i.maxZ&&e>=i.minY&&e<=i.maxY)return i.name}return""}var cr=[{id:"gate",name:"\u65B0\u6C11\u897F\u8DEF \xB7 \u5357\u95E8",x:120.88,y:393.1,z:.08,tx:124.27,ty:370.8,indoor:!1},{id:"arch",name:"\u4E07\u91CC\u6F84\u6F88\u574A",x:115.9,y:341.6,z:.12,tx:93.6,ty:337,indoor:!1},{id:"hill",name:"\u7B14\u67B6\u5C71 \xB7 \u8BFB\u4E66\u957F\u5ECA",x:80.1,y:253.1,z:4.5,tx:79,ty:274,indoor:!1},{id:"pond",name:"\u781A\u6C60 \xB7 \u53CC\u6865",x:83.3,y:239.3,z:.05,tx:97.65,ty:246.3,indoor:!1},{id:"laixiu",name:"\u6765\u79C0\u697C \xB7 \u8DE8\u8857\u8FDE\u5ECA",x:147.1,y:239.7,z:.08,tx:132.9,ty:214.1,indoor:!1},{id:"track",name:"\u7530\u5F84\u573A \xB7 \u949F\u697C\u505C\u673A\u576A",x:193.1,y:175.3,z:.12,tx:139.3,ty:154.7,indoor:!1},{id:"intl",name:"\u56FD\u9645\u90E8 \xB7 \u6FC2\u6EAA\u697C",x:133.55,y:304.5,z:.1,tx:162.8,ty:306.6,indoor:!1},{id:"history",name:"\u6821\u53F2\u9648\u5217\u5BA4",x:58.5,y:168.7,z:.08,tx:57.1,ty:150.6,indoor:!1},{id:"canteen_ext",name:"\u5317\u82D1 \xB7 \u5B66\u751F\u98DF\u5802",x:106.3,y:119.35,z:.08,tx:89.1,ty:119.7,indoor:!1},{id:"gym",name:"\u4E1C\u533A \xB7 \u4F53\u80B2\u9986",x:222.2,y:165,z:.12,tx:277.5,ty:159.7,indoor:!1},{id:"north_gate",name:"\u5317\u95E8 \xB7 \u5355\u8F66\u68DA",x:143.5,y:67,z:.08,tx:143.5,ty:45,indoor:!1},{id:"dacheng",name:"\u5927\u6210\u697C \xB7 \u4E2D\u5EAD",x:71.1,y:204.27,z:.12,tx:55.9,ty:187.8,indoor:!1},{id:"court",name:"\u7BEE\u7403\u573A",x:220.8,y:266.9,z:.08,tx:233,ty:247,indoor:!1},{id:"confucius",name:"\u5B54\u5B50\u50CF\u5E7F\u573A",x:77.6,y:334.2,z:.12,tx:64.6,ty:332.68,indoor:!1},{id:"chengda_foyer",name:"[\u5BA4\u5185] \u6210\u8FBE\u697C \xB7 \u79D1\u521B\u4E2D\u5FC3\u6311\u7A7A\u5385",x:135.8,y:107.84,z:.72,tx:129.5,ty:107.84,indoor:!0},{id:"chengda_4f",name:"[\u5BA4\u5185] \u6210\u8FBE\u697C4F \xB7 \u53CC\u8349\u576A\u4E0E013\u6559\u5BA4",x:118.2,y:101.6,z:11.22,tx:118.2,ty:95,indoor:!0},{id:"wenchang_atrium",name:"[\u5BA4\u5185] \u6587\u660C\u697C \xB7 44\u7EA7\u5927\u53F0\u9636\u4E0E\u5706\u6D1E\u5ECA",x:153.75,y:253.1,z:.15,tx:154.1,ty:243.4,indoor:!0},{id:"dining_hall",name:"[\u5BA4\u5185] \u5317\u82D1\u98DF\u5802\u4E8C\u5C42 \xB7 \u5F69\u8272\u8FDE\u6392\u9910\u684C",x:83.4,y:119.7,z:4.55,tx:60,ty:119.7,indoor:!0}];function Fl(s,e,t){if(e>ar)return"SDZ-LEO \xB7 \u8FD1\u5730\u8F68\u9053\u7A7A\u95F4\u7AD9";if(e>Gr)return"\u5E73\u6D41\u5C42 \xB7 \u9AD8\u7A7A\u6F14\u8BAD\u7A7A\u57DF";if(e>35)return"\u4E39\u9633\u8001\u57CE\u4E0A\u7A7A \xB7 \u6218\u672F\u7A7A\u57DF";let n=s+_t,i=t+vt;return n>=105&&n<=141&&i>=91.5&&i<=116.5?e>10.2?i<100.1?"\u6210\u8FBE\u697C4F \xB7 \u9AD8\u4E09(013)\u6559\u5BA4":"\u6210\u8FBE\u697C4F \xB7 \u53CC\u8349\u576A\u8FDE\u5ECA":e>3.6?"\u6210\u8FBE\u697C \xB7 \u5377\u94C1\u56DE\u5ECA":"\u6210\u8FBE\u697C \xB7 \u79D1\u521B\u4E2D\u5FC3\u95E8\u5385":n>=150&&n<=170.5&&i>=236&&i<=260.5?e>6.5?"\u6587\u660C\u697C3F \xB7 302\u8BED\u6587\u7EC4\u5706\u6D1E\u5ECA":"\u6587\u660C\u697C \xB7 \u6311\u7A7A\u897F\u5385\u4E0E\u5927\u53F0\u9636":i>366&&n<154?"\u65B0\u6C11\u897F\u8DEF \xB7 \u5357\u95E8":n>253&&i<128?"\u4E1C\u533A\u516C\u5BD3":n>252&&i<196?"\u4F53\u80B2\u9986":n>202&&i>232&&i<287||n>251&&i>=196&&i<=232?"\u7BEE\u7403\u573A":n>220&&i>141&&i<182?"\u4F53\u80B2\u9986\u770B\u53F0":n>=159&&i<232?"\u7530\u5F84\u573A":n>150&&i>=342?e<4?"\u6587\u660C\u82D1 \xB7 \u552E\u9910\u5927\u5385":"\u6587\u660C\u82D1":n>145&&i>279?"\u56FD\u9645\u90E8 \xB7 \u6FC2\u6EAA\u697C":n<122&&i>=320?"\u5B54\u5B50\u5E7F\u573A \xB7 \u4E07\u91CC\u6F84\u6F88\u574A":n<128&&i>233&&i<320?Math.abs(i-246)<5.7&&Math.abs(n-80.12)<2.5?"\u9501\u7FE0\u6865":Math.abs(i-246)<5.7&&Math.abs(n-97.65)<2.5?"\u73AF\u9752\u6865":Math.abs(n-91)<3.2&&i>299&&i<318?"\u5B66\u601D\u6865":n>29&&n<102&&i>255&&i<299?"\u7B14\u67B6\u5C71":"\u781A\u6C60":i>265&&n<146?"\u5357\u95E8\u6797\u836B\u9053":i<78?n<139?"\u5317\u82D1 \xB7 \u5355\u8F66\u68DA":"\u5317\u95E8":i<139&&n<118?e>3.8?"\u5B66\u751F\u98DF\u5802 \xB7 \u4E8C\u5C42\u5927\u5385":"\u5B66\u751F\u98DF\u5802":i<175&&n<99?"\u6821\u53F2\u9648\u5217\u5BA4":i<175?"\u4E34\u64CD\u573A\u949F\u697C":i<208&&n<110?"\u5927\u6210\u697C":i<253&&n<151?"\u6765\u79C0\u697C":"\u6821\u56ED\u4E3B\u5E72\u9053"}function ra(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new At,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Pd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Pd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Pd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ot(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Ol(s,e){if(e===yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Vr||e===na){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Vr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var oa=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ui.extractUrlBase(e);o=Ui.resolveURL(l,this.path)}else o=Ui.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Hr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Bd){try{o[$e.KHR_BINARY_GLTF]=new oh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new fh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:o[u]=new Gl;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[u]=new ah(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[u]=new ch;break;case $e.KHR_MESH_QUANTIZATION:o[u]=new lh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function By(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vl=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Kt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ni(h),l.distance=u;break;case"spot":l=new rr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Gl=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return at}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(i)}},Wl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Xl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(a,a)}return Promise.all(r)}},ql=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Yl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Zl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},$l=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(a[0],a[1],a[2],Kt),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},jl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(a[0],a[1],a[2],Kt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},nh=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ih=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},sh=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},rh=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==wn.TRIANGLES&&l.mode!==wn.TRIANGLE_STRIP&&l.mode!==wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new we,g=new C,p=new Qt,v=new C(1,1,1),y=new mn(m.geometry,m.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(g,p,v));for(let _ in c)if(_==="_COLOR_0"){let b=c[_];y.instanceColor=new cs(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Ct.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Bd="glTF",Xr=12,Ld={JSON:1313821514,BIN:5130562},oh=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xr,r=new DataView(e,Xr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Ld.JSON){let l=new Uint8Array(e,Xr+o,a);this.content=n.decode(l)}else if(c===Ld.BIN){let l=Xr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ah=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=uh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=uh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=lr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,Kt,d)})})}},ch=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},lh=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},aa=class extends Pi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,v=1-g,y=p-d+u;for(let _=0;_!==a;_++){let b=o[x+_+a],A=o[x+_+c]*h,R=o[m+_+a],I=o[m+_]*h;r[_]=v*b+y*A+g*R+p*I}return r}},Fy=new Qt,hh=class extends aa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Fy.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dd={9728:$t,9729:Rt,9984:wl,9985:Ar,9986:Ns,9987:nn},Nd={33071:ei,33648:Pr,10497:ii},zl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Oy={CUBICSPLINE:void 0,LINEAR:Ys,STEP:qs},Hl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),s.DefaultMaterial}function ds(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Hy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ky(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vy(s){let e,t=s.extensions&&s.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kl(t.attributes):e=s.indices+":"+kl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+kl(s.targets[n]);return e}function kl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function dh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Wy=new we,fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new By,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ir(this.options.manager):this.textureLoader=new ea(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ds(r,a,i),di(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ui.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=zl[i.type],a=lr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ot(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=zl[i.type],l=lr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(v);y||(x=new l(a,p*f,i.count*f/h),y=new Ur(x,f/h),t.cache.add(v,y)),g=new Br(y,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new ot(x,c,m);if(i.sparse!==void 0){let p=zl.SCALAR,v=lr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new v(o[1],y,i.sparse.count*p),A=new l(o[2],_,i.sparse.count*c);a!==null&&(g=new ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,I=b.length;R<I;R++){let E=b[R];if(g.setX(E,A[R*c]),c>=2&&g.setY(E,A[R*c+1]),c>=3&&g.setZ(E,A[R*c+2]),c>=4&&g.setW(E,A[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Dd[d.magFilter]||Rt,h.minFilter=Dd[d.minFilter]||nn,h.wrapS=Nd[d.wrapS]||ii,h.wrapT=Nd[d.wrapT]||ii,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==Rt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Ht(x);g.needsUpdate=!0,d(g)}),t.load(Ui.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),di(u,o),u.userData.mimeType=o.mimeType||Gy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ls,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Or,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Le}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){let u=i[$e.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Kt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Tt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=rt);let h=r.alphaMode||Hl.OPAQUE;if(h===Hl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Hl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==at&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==at&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==at){let u=r.emissiveFactor;a.emissive=new Ae().setRGB(u[0],u[1],u[2],Kt)}return r.emissiveTexture!==void 0&&o!==at&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),di(u,r),t.associations.set(u,{materials:e}),r.extensions&&ds(i,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ud(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Vy(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ud(new At,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?zy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,v=l[f];if(g.mode===wn.TRIANGLES||g.mode===wn.TRIANGLE_STRIP||g.mode===wn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Wo(x,v):new Z(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===wn.TRIANGLE_STRIP?p.geometry=Ol(p.geometry,na):g.mode===wn.TRIANGLE_FAN&&(p.geometry=Ol(p.geometry,Vr));else if(g.mode===wn.LINES)p=new Zo(x,v);else if(g.mode===wn.LINE_STRIP)p=new Qs(x,v);else if(g.mode===wn.LINE_LOOP)p=new $o(x,v);else if(g.mode===wn.POINTS)p=new er(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&ky(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),di(p,r),g.extensions&&ds(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ds(i,u[0],r),u[0];let d=new Ze;r.extensions&&ds(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(Oe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ci(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new we;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Xo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let v=0,y=d.length;v<y;v++){let _=d[v],b=f[v],A=m[v],R=x[v],I=g[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let E=n._createAnimationTracks(_,b,A,R,I);if(E)for(let M=0;M<E.length;M++)p.push(E[M])}return new jo(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Wy)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Fr:l.length>1?h=new Ze:l.length===1?h=l[0]:h=new Ct,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),di(h,r),r.extensions&&ds(n,h,r),r.matrix!==void 0){let u=new we;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ze;n.name&&(r.name=i.createUniqueName(n.name)),di(r,n),n.extensions&&ds(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof pn||d instanceof Ht)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Oi[r.path]===Oi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Oi[r.path]){case Oi.weights:l=ci;break;case Oi.rotation:l=li;break;case Oi.position:case Oi.scale:l=hi;break;default:switch(n.itemSize){case 1:l=ci;break;case 2:case 3:default:l=hi;break}break}let h=i.interpolation!==void 0?Oy[i.interpolation]:Ys,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Oi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=dh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof li?hh:aa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Xy(s,e,t){let n=e.attributes,i=new Nt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=dh(lr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=dh(lr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ud(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=uh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),di(s,e),Xy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Hy(s,e.targets,t):s})}function qy(s){let e=s.material,t=s.geometry;return!e||e.type!=="MeshStandardMaterial"||e.transparent||e.opacity!==1||e.alphaTest||e.vertexColors||Object.values(e).some(n=>n?.isTexture)||Object.keys(t.morphAttributes).length||t.getAttribute("color")?null:[e.roughness,e.metalness,e.side,e.flatShading,e.emissive.getHexString(),e.emissiveIntensity,e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits,!!t.index,Object.keys(t.attributes).sort().join(",")].join("/")}function Yy(s,e){let t=new Map,n=[];for(let i of s){let r=qy(i);if(!r){n.push({geometry:i.geometry,material:i.material,matrix:i===e?new we:i.matrix});continue}t.has(r)||t.set(r,[]),t.get(r).push(i)}for(let i of t.values()){if(i.length===1){let c=i[0];n.push({geometry:c.geometry,material:c.material,matrix:c===e?new we:c.matrix});continue}let r=i.map(c=>{let l=c.geometry.clone();c!==e&&l.applyMatrix4(c.matrix);let h=c.material.color,u=new Float32Array(l.getAttribute("position").count*3);for(let d=0;d<u.length;d+=3)u[d]=h.r,u[d+1]=h.g,u[d+2]=h.b;return l.setAttribute("color",new ot(u,3)),l}),o=ra(r);for(let c of r)c.dispose();if(!o){for(let c of i)n.push({geometry:c.geometry,material:c.material,matrix:c===e?new we:c.matrix});continue}let a=i[0].material.clone();a.color.setRGB(1,1,1),a.vertexColors=!0,o.computeBoundingSphere(),o.computeBoundingBox(),n.push({geometry:o,material:a,matrix:new we})}return n}function Fd(s){let e=s.scene,t=s.parser,n=new Map,i={sourceMeshes:0,instancedMeshes:0,templatePlacements:0};e.updateWorldMatrix(!0,!0),e.traverse(a=>{a.isMesh&&i.sourceMeshes++;let c=t.associations.get(a)?.nodes,l=t.json.nodes[c]?.mesh;if(l===void 0||s.animations.length)return;let h=a.isMesh&&!a.children.length?[a]:a.children;!h.length||!h.every(u=>u.isMesh&&!u.isSkinnedMesh&&!u.isInstancedMesh&&!u.children.length&&!u.morphTargetInfluences&&!Array.isArray(u.material))||(n.has(l)||n.set(l,[]),n.get(l).push({obj:a,parts:Array.from(h)}))});let r=e.matrixWorld.clone().invert(),o=new we;for(let[a,c]of n){let l=c[0],h=c.length>1;if(!h&&l.parts.length<2||h&&c.some(({obj:f})=>f.matrixWorld.determinant()<0))continue;let u=Yy(l.parts,l.obj);if(!h){if(u.length===l.parts.length)continue;for(let f of l.parts)l.obj.remove(f);for(let f of u){let m=new Z(f.geometry,f.material);m.applyMatrix4(f.matrix),l.obj.add(m)}continue}let d=new Map;for(let{obj:f}of c){let m=r.clone().multiply(f.matrixWorld),x=m.elements,g=Math.floor(x[12]/75)+","+Math.floor(x[14]/75);d.has(g)||d.set(g,[]),d.get(g).push(m),f.removeFromParent()}i.templatePlacements+=c.length;for(let f of d.values())for(let m of u){let x=new mn(m.geometry,m.material,f.length);x.name=t.json.meshes[a].name,f.forEach((g,p)=>x.setMatrixAt(p,o.multiplyMatrices(g,m.matrix))),x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.computeBoundingBox(),e.add(x),i.instancedMeshes++}}return i}var zd=Math.PI*2,Zy=["#c6bbaa","#bab7ac","#c7c5bc","#bca79c","#d2c8b8","#d5cbbd"],$y=["#8b7b71","#8a6c60","#757e81","#92877c","#7b7a70"],Od=["#876b47","#99844e","#716c43","#b29a65","#79794d","#968257"];function Hd(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296)}function Ky(){let r=new Uint8Array(1179648),o=Hd(817301);for(let c=0;c<8*4;c++){let u=function(b,A,R,I,E){for(let M=Math.max(0,A);M<Math.min(96,I);M++){let L=((h+96-1-M)*768+l+Math.max(0,b))*4;for(let D=Math.max(0,b);D<Math.min(96,R);D++,L+=4)r[L]=E[0],r[L+1]=E[1],r[L+2]=E[2],r[L+3]=255}},l=c%8*96,h=Math.floor(c/8)*96,d=c%4,f=[222-d*3,219-d*3,208-d*3];u(0,0,96,96,f);for(let b=0;b<310;b++){let A=Math.floor(o()*96),R=Math.floor(o()*96),I=Math.round(o()*11)-6;u(A,R,A+1+Math.floor(o()*3),R+1,f.map(E=>E+I))}if(c%6===2)for(let b=8;b<96;b+=11)u(0,b,96,b+1,[208,207,196]);let m=c>=24,x=c>=16&&c<20,g=m?22:21+c%3*2,p=x?33:m?8:13,v=x?62:m?88:80+c%4,y=m?90:68;u(p-3,g-2,v+4,y+5,[174,177,166]),u(p-2,g-2,v+2,y+2,[215,212,196]),u(p,g,v,y,[82,96,98]);let _=x?2:m?4:c%3===1?3:2;for(let b=0;b<_;b++){let A=p+2+Math.round((v-p-4)*b/_),R=p+Math.round((v-p-4)*(b+1)/_);for(let I=g+2;I<y-1;I++){let E=(I-g)/(y-g),M=(c*11+b*13)%21;u(A,I,R,I+1,[Math.round(142+M-33*E),Math.round(164+M-34*E),Math.round(176+M-29*E)])}if((b+c)%4===0&&!x){let I=Math.max(4,Math.floor((R-A)*.38));u(A,g+2,A+I,y-4,[186,181,160]),I>5&&u(A+2,g+2,A+3,y-5,[162,159,145])}(b+c)%5===3&&u(A,g+3,R,g+9,[167,177,169]),u(A,g+3,A+1,y-2,[191,199,190]),m&&(u(A,40,R,42,[203,207,192]),u(A+3,61,A+4,72,[214,209,193]))}if(x)for(let b=g+10;b<y;b+=8)u(p+1,b,v-1,b+2,[182,185,172]);if(m||(u(p-4,y+1,v+4,y+4,[202,201,185]),u(p-4,y+4,v+4,y+6,[158,158,143])),c%8===3||c%8===6){u(68,73,92,86,[148,149,137]),u(67,71,91,83,[202,202,188]);for(let b=73;b<81;b+=2)u(70,b,80,b+1,[147,155,147]);u(83,74,88,79,[166,173,163]),u(86,85,88,95,[168,166,155])}if(c>=20&&c<24){u(10,62,85,65,[117,130,125]),u(10,71,85,73,[137,145,136]);for(let b=12;b<85;b+=7)u(b,62,b+1,77,[106,121,118]);u(8,77,87,83,[206,201,184])}if(m){let b=[[155,156,129],[159,121,98],[128,149,145],[159,148,119]][c%4];u(6,9,90,21,b),u(5,20,91,23,b.map(A=>A-16)),u(5,23,91,25,[173,166,146])}}let a=new Ii(r,768,384);return a.colorSpace=Tt,a.magFilter=Rt,a.minFilter=nn,a.generateMipmaps=!0,a.needsUpdate=!0,a}var ph=new Map;function mh(s){return ph.has(s)||ph.set(s,new Ae(s)),ph.get(s)}var fi=class{constructor(e=!1){this.xyz=[],this.colors=[],this.indices=[],this.uv=e?[]:null}polygon(e,t,n=0){let i=this.xyz.length/3,r=mh(t),o=[[0,0],[1,0],[1,1],[0,1]];e.forEach(([a,c,l],h)=>{if(this.xyz.push(a-150,l,c-213),this.colors.push(r.r,r.g,r.b),this.uv){let[u,d]=o[h];this.uv.push((n%8+(.012+.976*u))/8,(Math.floor(n/8)+(.012+.976*d))/4)}});for(let a=1;a<e.length-1;a++)this.indices.push(i,i+a+1,i+a)}finish(e,t,n){if(!this.indices.length)return;let i=new At;i.setAttribute("position",new tt(this.xyz,3)),i.setAttribute("color",new tt(this.colors,3)),this.uv&&i.setAttribute("uv",new tt(this.uv,2)),i.setIndex(this.indices),i.computeVertexNormals(),i.computeBoundingSphere();let r=new Z(i,t);r.name=e,r.receiveShadow=!0,n.add(r)}};function qr(s,e,t){let n=Math.cos(t),i=Math.sin(t);return(r,o,a)=>[s+n*r-i*o,e+i*r+n*o,a]}function zi(s,e,t,n,i,r,o,a,c){let l=(h,u,d)=>e(t+h*r/2,n+u*o/2,i+d*a);s.polygon([l(-1,-1,1),l(1,-1,1),l(1,1,1),l(-1,1,1)],c),s.polygon([l(1,1,0),l(-1,1,0),l(-1,1,1),l(1,1,1)],c),s.polygon([l(-1,-1,0),l(1,-1,0),l(1,-1,1),l(-1,-1,1)],c),s.polygon([l(-1,1,0),l(-1,-1,0),l(-1,-1,1),l(-1,1,1)],c),s.polygon([l(1,-1,0),l(1,1,0),l(1,1,1),l(1,-1,1)],c)}function Jy(s,e,t,n){let i=o=>o[Math.floor(n()*o.length)];[{n:11,at:o=>[-12+o*35,-14],yaw:0},{n:11,at:o=>[-56,2+o*43],yaw:-Math.PI/2},{n:10,at:o=>[-1+o*36,410+o*5.4],yaw:Math.PI+.149},{n:10,at:o=>[360-Math.max(0,o-4)*7,12+o*43],yaw:Math.PI/2},{n:7,at:o=>[-107,7+o*66],yaw:-Math.PI/2,far:!0},{n:7,at:o=>[-28+o*68,-77],yaw:0,far:!0},{n:7,at:o=>[433,12+o*66],yaw:Math.PI/2,far:!0}].forEach(({n:o,at:a,yaw:c,far:l},h)=>{let u=new fi(!0),d=new fi,f=[[[-161,-155],[505,-155],[505,15.8],[-161,15.8]],[[-161,15.8],[-22.65,15.8],[-22.65,380.1],[-161,380.1]],[[-161,360.95],[410,446.85],[505,552],[-161,552]],[[322.7,15.8],[505,15.8],[505,552],[285.4,426.2],[322.7,202.5]]];h<4&&d.polygon(f[h].map(([m,x])=>[m,x,-1.02-h*.018]),"#a6a69a");for(let m=0;m<o;m++){let[x,g]=a(m),p=qr(x,g,c),v=l?35+n()*12:26+n()*6,y=l?17:13+n()*4,_=l?7+Math.floor(n()*5):3+Math.floor(n()*4),b=3.05+n()*.17,A=-.78,R=A+b*_,I=i(Zy),E=i($y),M="#"+mh(I).clone().lerp(mh("#f6f5ed"),.38).getHexString();zi(d,p,0,1,-2.1,v+2.25,y+7,1.36,"#aaa99c");let L=[{span:v,d:y,point:(D,U,N)=>p(-D,U,N)},{span:v,d:y,point:(D,U,N)=>p(D,-U,N)},{span:y,d:v,point:(D,U,N)=>p(U,D,N)},{span:y,d:v,point:(D,U,N)=>p(-U,-D,N)}];for(let D=0;D<4;D++){let{span:U,d:N,point:V}=L[D],k=N/2,j=Math.max(2,Math.round(U/(D<2?3.85:4.6)));for(let H=0;H<_;H++){let te=A+H*b,re=te+b;for(let ne=0;ne<j;ne++){let Ce=(-.5+ne/j)*U,Ve=(-.5+(ne+1)/j)*U,Y=(ne*13+H*7+m*3)%16;if(D>1&&ne===1&&(Y=16+H%4),D===0&&ne%3===0&&H>0&&(Y=20+(H+ne)%4),D===0&&h===2&&H===0&&(Y=24+(ne+m)%8),u.polygon([V(Ce,k,te),V(Ve,k,te),V(Ve,k,re),V(Ce,k,re)],M,Y),D===0&&!l&&H>0&&ne%3===0){let Q=Ce+.03,pe=Ve-.03,oe=te+.37,ye=te+.72,_e=k+.54;d.polygon([V(Q,_e,oe),V(pe,_e,oe),V(pe,_e,ye),V(Q,_e,ye)],"#b4b2a5"),d.polygon([V(Q,k,ye),V(Q,_e,ye),V(pe,_e,ye),V(pe,k,ye)],"#cec9b9"),d.polygon([V(Q,k,oe),V(Q,_e,oe),V(Q,_e,ye),V(Q,k,ye)],I)}}}}if(!l){let D=y/2,U=v+.45;zi(d,p,0,D+1.47,-.77,U,2.56,.155,"#c5c2b6");for(let N=-v/2+2.8;N<v/2-.3;N+=3.2)d.polygon([p(N,D+.22,-.608),p(N+.024,D+.22,-.608),p(N+.024,D+2.7,-.608),p(N,D+2.7,-.608)],"#979b91");if(h===2){let N=["#9e8472","#77958f","#9e9a7c"][m%3],V=D+.14,k=v*.35;d.polygon([p(-k,V,2.02),p(k,V,2.02),p(k,V+.69,1.83),p(-k,V+.69,1.83)],N),d.polygon([p(k,V+.69,1.68),p(-k,V+.69,1.68),p(-k,V+.69,1.83),p(k,V+.69,1.83)],N);let j=v*.47;zi(d,p,j,D+.07,-.57,.095,.1,R+.52,"#a4a499");for(let H=2.5;H<R-.8;H+=3.12)zi(d,p,j,D+.073,H,.13,.14,.053,"#838a82")}}if(zi(d,p,0,0,R-.025,v+.41,y+.42,.25,"#c8c5b7"),_<=6&&m%4!==1){let D=R+.22,U=D+1.45+n()*.85,N=v/2+.14,V=y/2+.17;d.polygon([p(-N,-V,D),p(N,-V,D),p(N-.39,0,U),p(-N+.39,0,U)],E),d.polygon([p(N,V,D),p(-N,V,D),p(-N+.39,0,U),p(N-.39,0,U)],E);for(let k of[-1,1])d.polygon([p(k*N,-V,D),p(k*N,V,D),p(k*(N-.39),0,U)],I)}else zi(d,p,v*.15,y*-.1,R+.21,5.5,4.3,1.8,I),zi(d,p,v*.15,y*-.1,R+2,5.78,4.52,.18,"#b0afa0"),m%3===0&&zi(d,p,-v*.25,y*.16,R+.23,3.1,2.42,1.1,"#999e98")}u.finish("\u8857\u697C\u7A97\u5899 "+h,e,s),d.finish("\u8857\u697C\u6A90\u53E3 "+h,t,s)})}function jy(s,e,t,n,i,r){let o=t[0]-e[0],a=t[1]-e[1],c=Math.hypot(o,a);if(!c)return;let l=-a/c*n/2,h=o/c*n/2;s.polygon([[e[0]+l,e[1]+h,i],[e[0]-l,e[1]-h,i],[t[0]-l,t[1]-h,i],[t[0]+l,t[1]+h,i]],r)}function kd(s,e,t,n,i){let r=i()*zd,o=.062+i()*.092,a=o*(.2+i()*.13),c=qr(e,t,r),l=Od[Math.floor(i()*Od.length)],h=c(-o*.55,0,n),u=c(o*.48,0,n+.004),d=c(.006,0,n+.008+i()*.008),f=c(-o*.08,a,n+.0015),m=c(o*.1,-a*.82,n+.001);s.polygon([h,f,d],l),s.polygon([d,f,u],l),s.polygon([h,d,m],l),s.polygon([d,u,m],l)}function Qy(s,e,t,n,i){let r=["#798353","#7e8756","#687949","#95965e","#929865","#85915d"],o=.7+i()*.85;for(let a=0;a<6+Math.floor(i()*4);a++){let c=i()*zd,l=e+(i()-.5)*.15,h=t+(i()-.5)*.15,u=qr(l,h,c),d=(.014+i()*.025)*o,f=(.09+i()*.22)*o,m=f*(.32+i()*.74),x=r[Math.floor(i()*r.length)];s.polygon([u(0,-d,n),u(0,d,n),u(m*.39,d*.6,n+f*.75),u(m*.39,-d*.6,n+f*.75)],x),s.polygon([u(m*.39,-d*.6,n+f*.75),u(m*.39,d*.6,n+f*.75),u(m,0,n+f)],x)}}function e_(s,e,t){let n=[[[123.5,376.5],[127.2,352],9.45],[[127.2,352],[143.6,240],9.45],[[143.6,240],[145.76,221],8.4],[[145.76,209],[143.6,179],8.4],[[143.6,179],[143.6,50],8.54],[[39,168.3],[143.45,174.6],5.3],[[145,262.2],[207.5,268.3],5.5],[[125,361.1],[43,350.4],5.9],[[22,370.4],[96,381.5],18],[[149,389.4],[228,401.2],18]],i=[new fi,new fi,new fi];for(let[r,o,a]of n){let c=Math.hypot(o[0]-r[0],o[1]-r[1]),l=Math.atan2(o[1]-r[1],o[0]-r[0]),h=qr(r[0],r[1],l),u=i[r[1]<183?0:r[1]<330?1:2];for(let d=8+t()*3;d<c-4;d+=17+t()*9){let f=t()<.5?-1:1,m=f*(a/2-.52),x=(g,p,v,y,_,b)=>u.polygon([h(g-v/2,p-y/2,_),h(g+v/2,p-y/2,_),h(g+v/2,p+y/2,_),h(g-v/2,p+y/2,_)],b);x(d,m,.86,.39,.082,"#535a56"),x(d,m,.8,.335,.088,"#878981");for(let g=-4;g<=4;g++)x(d+g*.079,m,.032,.244,.095,"#4d5652");x(d,m,.73,.035,.102,"#929188");for(let g=0;g<3+Math.floor(t()*6);g++){let p=h(d+(t()-.5)*3,f*(a/2-.12-t()*.44),.088);kd(u,...p,t)}}for(let d=7+t()*6;d<c-8;d+=15+t()*15){let f=(t()<.5?-1:1)*(a*.32+t()*a*.08),m=h(d,f,.078);for(let x=1;x<4;x++){let g=h(d+x*.52+t()*.21,f+(t()-.5)*.24,.078);jy(u,m,g,.018+t()*.015,.084,"#6d7474"),m=g}}}i.forEach((r,o)=>r.finish("\u8DEF\u7F18\u94F8\u94C1\u96E8\u7B85\u4E0E\u843D\u53F6 "+o,e,s))}function t_(s,e,t){let n=new fi,i=new fi;for(let[a,c,l,h,u]of[[154.5,136.5,6.6,134,340],[76,161,28,3.1,64],[35,201,5,23,54],[58,230,30,3,72],[150,271,11,8,60],[199,340,42,4.7,75],[103.4,141,3.1,18,45]])for(let d=0;d<u;d++)Qy(n,a+(t()-.5)*l,c+(t()-.5)*h,.31,t);let r=[[35,232],[64,231.8],[84,234],[116,233],[125,239],[122,271],[118,295],[106,315],[92,319],[73,315],[45,312],[27,317],[23,337]],o=[];for(let a=0;a<r.length-1;a++){let c=r[Math.max(a-1,0)],l=r[a],h=r[a+1],u=r[Math.min(a+2,r.length-1)];for(let d=0;d<5;d++){let f=d/5;o.push([0,1].map(m=>.5*(2*l[m]+(-c[m]+h[m])*f+(2*c[m]-5*l[m]+4*h[m]-u[m])*f*f+(-c[m]+3*l[m]-3*h[m]+u[m])*f*f*f)))}}o.push(r[r.length-1]);for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a],h=Math.hypot(l[0]-c[0],l[1]-c[1]),u=qr(c[0],c[1],Math.atan2(l[1]-c[1],l[0]-c[0]));for(let d=1;d<h-.7;d+=.8+t()*1.4){let f=t()<.5?1:-1,m=u(d,f*(1+t()*.36),.081);for(let x=0;x<2+Math.floor(t()*4);x++)kd(i,m[0]+(t()-.5)*.72,m[1]+(t()-.5)*.48,m[2],t)}}n.finish("\u6811\u6C60\u811A\u8FB9\u9EA6\u51AC",e,s),i.finish("\u73AF\u781A\u6C60\u6B65\u9053\u843D\u53F6",e,s)}function Vd(){let s=new Ze;s.name="\u8857\u666F\u8865\u666F";let e=Ky(),t=new Le({map:e,vertexColors:!0,roughness:.91}),n=new Le({vertexColors:!0,roughness:.93,side:rt}),i=Hd(19960413);return Jy(s,t,n,i),e_(s,n,i),t_(s,n,i),s}var yn=4,ca=.28,la=.38,Gd=1.68,n_=1.15,Yr=1e-7,gh=(s,e)=>s+e*65536,Vt=new C,Q_=new C,ev=new C,tv=new C,nv=new C,iv=new C,sv=new C,rv=new C,ov=new C,Wd=new Nt,xh=new we,Xd=new Float64Array(18),fs=new Float64Array(18),ps={x:0,z:0},i_=[{matchName:/环青桥/,matchMat:/^#(?:A19F90|C2C0B1|BEBCAC|C4C0B1|D1CAB9)$/i,minX:-53.58,maxX:-51.12,minZ:27.35,maxZ:29.15,minY:-2,maxY:5},{matchName:/内庭与北楼/,minX:105.5-_t,maxX:140.5-_t,minZ:100.05-vt,maxZ:115.65-vt,minY:-.2,maxY:11.4},{matchName:/内庭与北楼/,minX:114.6-_t,maxX:131.4-_t,minZ:99.4-vt,maxZ:100.9-vt,minY:11,maxY:14.5},{matchName:/过街廊与文体楼/,minX:150.2-_t,maxX:169.9-_t,minZ:236.4-vt,maxZ:259.65-vt,minY:-.1,maxY:11.05},{matchName:/学生食堂/,minX:38-_t,maxX:88.2-_t,minZ:107.2-vt,maxZ:132.2-vt,minY:4.42,maxY:9.8},{matchName:/环池步道与花架/,minX:88.8-_t,maxX:93.2-_t,minZ:300.6-vt,maxZ:320.2-vt,minY:-.8,maxY:1.5}];function Yd(s){s.updateMatrixWorld(!0);let e=0;for(let t=s.children.length-1;t>=0;t--){let n=s.children[t],i=n.userData?.name||n.name||"";if(/^~?(cam[012]|cedar|willow|gold|hedge)(?:[.\d_]|$)/i.test(i)){let r=n.position.x+_t,o=n.position.z+vt,a=r>=105.5&&r<=139.8&&o>=99.5&&o<=116,c=r>=150&&r<=170&&o>=237&&o<=260;if(a||c){s.remove(n);continue}}}for(let t of s.children){let n=t.userData?.name||t.name||"",i=i_.filter(r=>r.matchName.test(n));i.length&&t.traverse(r=>{if(!r.isMesh||!r.geometry?.attributes?.position)return;let o=r.material?.name||"",a=i.filter(x=>!x.matchMat||x.matchMat.test(o));if(!a.length)return;let c=r.geometry,l=c.attributes.position,h=c.index,u=h?h.count:l.count,d=new Float32Array(l.count*3);for(let x=0;x<l.count;x++)Vt.fromBufferAttribute(l,x).applyMatrix4(r.matrixWorld),d[x*3]=Vt.x,d[x*3+1]=Vt.y,d[x*3+2]=Vt.z;let f=[],m=0;for(let x=0;x<u;x+=3){let g=h?h.getX(x):x,p=h?h.getX(x+1):x+1,v=h?h.getX(x+2):x+2,y=g*3,_=p*3,b=v*3,A=(d[y]+d[_]+d[b])/3,R=(d[y+1]+d[_+1]+d[b+1])/3,I=(d[y+2]+d[_+2]+d[b+2])/3,E=!1;for(let M=0;M<a.length;M++){let L=a[M];if(A>=L.minX&&A<=L.maxX&&R>=L.minY&&R<=L.maxY&&I>=L.minZ&&I<=L.maxZ){E=!0;break}}E?m++:f.push(g,p,v)}if(m>0){let x=c.clone();x.setIndex(f),r.geometry=x,e+=m}})}return e}function qd(s,e,t,n,i){let r=0;for(let o=0;o<e;o++){let a=(o+e-1)%e*3,c=o*3,l=i?s[c+1]>=n:s[c+1]<=n,h=i?s[a+1]>=n:s[a+1]<=n;if(l!==h){let u=s[c+1]-s[a+1],d=Math.abs(u)>1e-9?(n-s[a+1])/u:0;t[r++]=s[a]+d*(s[c]-s[a]),t[r++]=n,t[r++]=s[a+2]+d*(s[c+2]-s[a+2])}l&&(t[r++]=s[c],t[r++]=s[c+1],t[r++]=s[c+2])}return r/3}function s_(s,e,t,n,i,r,o){if(e<s.minX-r||e>s.maxX+r||t<s.minZ-r||t>s.maxZ+r||n>=s.hi||i<=s.lo)return!1;let a=qd(s.v,3,Xd,n,!0);if(!a||(a=qd(Xd,a,fs,i,!1),!a))return!1;let c=1/0,l=0,h=0,u=!1,d=!1;for(let m=0;m<a;m++){let x=m*3,g=(m+1)%a*3,p=fs[g]-fs[x],v=fs[g+2]-fs[x+2],y=e-fs[x],_=t-fs[x+2],b=p*_-v*y;b>1e-8&&(u=!0),b<-1e-8&&(d=!0);let A=Math.max(0,Math.min(1,(y*p+_*v)/(p*p+v*v||1))),R=y-p*A,I=_-v*A,E=R*R+I*I;E<c&&(c=E,l=R,h=I)}if(c>r*r&&(u===d||Math.abs(s.ny)<1e-7))return!1;let f=Math.sqrt(c);if(f>1e-6)o.x=l/f,o.z=h/f;else{let m=Math.hypot(s.nx,s.nz)||1;o.x=s.nx/m,o.z=s.nz/m}return!0}function yh(s,e,t){if(e<s.minX-1e-5||e>s.maxX+1e-5||t<s.minZ-1e-5||t>s.maxZ+1e-5)return null;let n=s.v,i=e-n[0],r=t-n[2],o=(i*(n[8]-n[2])-r*(n[6]-n[0]))*s.inv,a=((n[3]-n[0])*r-(n[5]-n[2])*i)*s.inv;return o<-1e-5||a<-1e-5||o+a>1.00001?null:n[1]+o*(n[4]-n[1])+a*(n[7]-n[1])}function r_(s,e){let t=`${s} ${e}`;return/玻璃|glass|@/i.test(t)?"glass":/砚池|375845|water/i.test(t)?"water":/草|grass|turf|笔架山|林下/i.test(t)?"grass":/木|wood|timber|oak|cherry|桌|椅/i.test(t)?"wood":/铁|钢|铝|steel|iron|metal|车/i.test(t)?"metal":/田径|跑道|球场/i.test(t)?"track":"stone"}var ha=class{constructor(){this.cells=new Map,this.templates=new Map,this.samples=[],this.bounds=new Nt,this.faceCount=0,this.floorCount=0,this.wallCount=0,this.proxyCount=0,this._rayStamp=0}_cellAt(e,t){return this.cells.get(gh(Math.floor(e/yn),Math.floor(t/yn)))}_store(e,t,n=0){let i=Math.floor((e.minX-n)/yn),r=Math.floor((e.maxX+n)/yn),o=Math.floor((e.minZ-n)/yn),a=Math.floor((e.maxZ+n)/yn);for(let c=i;c<=r;c++)for(let l=o;l<=a;l++){let h=gh(c,l),u=this.cells.get(h);u||(u={floor:[],wall:[],shell:[],proxy:[],ray:[]},this.cells.set(h,u)),u[t].push(e)}}_addProxy(e,t){let n=[];if(e.traverse(M=>{M.isMesh&&n.push(M)}),!n.length)return;let i=n[0].geometry.uuid,r=this.templates.get(i);if(!r){let M=new Nt,L=e.matrixWorld.clone().invert(),D=t==="tree";for(let U of n){if(D&&U!==n[0])continue;let N=U.geometry;if(xh.multiplyMatrices(L,U.matrixWorld),D){let V=N.attributes.position;for(let k=0;k<V.count;k++)Vt.fromBufferAttribute(V,k).applyMatrix4(xh),Vt.y>.4&&Vt.y<1.35&&M.expandByPoint(Vt)}else N.boundingBox||N.computeBoundingBox(),Wd.copy(N.boundingBox).applyMatrix4(xh),M.union(Wd)}M.isEmpty()&&M.set(new C(-.24,0,-.24),new C(.24,1,.24)),r={box:M},this.templates.set(i,r)}let o=r.box,a=e.matrixWorld.elements,c=(o.min.x+o.max.x)*.5,l=(o.min.z+o.max.z)*.5;Vt.set(c,0,l).applyMatrix4(e.matrixWorld);let h=Vt.x,u=Vt.z,d=Math.hypot(a[0],a[2])||1,f=Math.hypot(a[8],a[10])||1,m=a[0]/d,x=a[2]/d,g=a[8]/f,p=a[10]/f,v=t==="hedge"?.67:t==="car"?.92:.9,y=Math.max(.08,(o.max.x-o.min.x)*.5*d*v),_=Math.max(.08,(o.max.z-o.min.z)*.5*f*v),b=Math.abs(m)*y+Math.abs(g)*_,A=Math.abs(x)*y+Math.abs(p)*_,R=a[13],I=R+(t==="tree"?0:o.min.y)*a[5],E=t==="tree"?R+3.5*a[5]:R+o.max.y*a[5];this._store({x:h,z:u,ux:m,uz:x,vx:g,vz:p,rx:y,rz:_,lo:I,hi:E,minX:h-b,maxX:h+b,minZ:u-A,maxZ:u+A,round:t!=="car",kind:t},"proxy",ca),this.proxyCount++}_ingestMesh(e,t,n=!1){let i=e.geometry,r=i?.attributes?.position;if(!r)return;let o=e.material?.name||"";if(/砚池.*@|@375845/i.test(o))return;let a=/林下山径/.test(t),c=/锁翠桥|环青桥|学思桥/.test(t),l=/读书亭|山顶读书长廊/.test(t),h=/总图|田径场|球场|岸线与环山水道|池北扶栏与小径|环池步道|禁停黄格/.test(t),u=/教学区|北苑|东区|南区|校史陈列室|南门|孔子广场/.test(t),d=n||/来秀楼|体育馆与看台|国际部|文昌苑|成达|文昌|食堂|台阶|梯|露台/.test(t),f=/#c4bba6|#c9c0a8|slab|step/i.test(o),m=/#afa798|#c6bcac|#82856a|#868673|#a4a192|#bcb3a0/i.test(o),x=a&&/#(?:6b7b47|6e8148|73864e|6a804b|718149)/i.test(o),g=/临水叠石/.test(t),p=r_(t,o),v=e.userData?.sdz_tier==="micro"||/书脊|花束|铁树|单车|吊扇/.test(t),y=new Float32Array(r.count*3);for(let R=0;R<r.count;R++)Vt.fromBufferAttribute(r,R).applyMatrix4(e.matrixWorld),y[3*R]=Vt.x,y[3*R+1]=Vt.y,y[3*R+2]=Vt.z;let _=i.index,b=_?.array,A=_?.count??r.count;for(let R=0;R<A;R+=3){let I=(b?b[R]:R)*3,E=(b?b[R+1]:R+1)*3,M=(b?b[R+2]:R+2)*3,L=y[I],D=y[I+1],U=y[I+2],N=y[E],V=y[E+1],k=y[E+2],j=y[M],H=y[M+1],te=y[M+2],re=Math.min(D,V,H),ne=Math.max(D,V,H);if(ne<-2||re>26)continue;let Ce=N-L,Ve=V-D,Y=k-U,Q=j-L,pe=H-D,oe=te-U,ye=Ve*oe-Y*pe,_e=Y*Q-Ce*oe,Ne=Ce*pe-Ve*Q,Je=Math.hypot(ye,_e,Ne);if(Je<1e-6)continue;let Ue=_e/Je,xt=Math.min(L,N,j),F=Math.max(L,N,j),Ot=Math.min(U,k,te),Ge=Math.max(U,k,te),qe=F-xt,Te=Ge-Ot,pt=!g&&!v&&(n?Ue>.56&&Je>.002&&re>=-.35:(h||a||c&&(f||qe>2.2||Te>2.2)||l&&m||d||ne<.42||ne>9.5)&&(Ue>.56||h&&ne<.35&&Math.abs(Ue)>.97)&&re>=-.25&&Je>.0012),Re=!n&&u&&Math.abs(Ue)>.97&&Je>.065,P=!v&&ne>-.1&&(!pt&&Math.abs(Ue)<.58||Ue<-.58&&ne>.39&&re<18),S={v:[L,D,U,N,V,k,j,H,te],minX:xt,maxX:F,minZ:Ot,maxZ:Ge,lo:re,hi:ne,nx:ye,ny:_e,nz:Ne,inv:_e?-1/_e:0,naturalSlope:x,role:p,rayStamp:0};this.faceCount++,pt&&(this._store(S,"floor"),this.floorCount++,this.bounds.expandByPoint(Vt.set(L,D,U)),this.bounds.expandByPoint(Vt.set(N,V,k)),this.bounds.expandByPoint(Vt.set(j,H,te)),!n&&Je>3&&h&&this.samples.push([(L+N+j)/3,(U+k+te)/3])),P&&(this._store(S,"wall",ca),this.wallCount++),Re&&this._store(S,"shell"),(pt||P)&&Je>.004&&this._store(S,"ray")}}ingestCampus(e){e.updateMatrixWorld(!0);let t=e.children.some(n=>/总图|教学区/.test(n.userData?.name||n.name));for(let n of e.children){let i=n.userData?.name||n.name||"",r=/^~?(cam[012]|cedar|willow|gold)(?:[.\d_]|$)/i.test(i)?"tree":/^~?car[0-9]/i.test(i)?"car":/^~?hedge/i.test(i)?"hedge":null;if(r){this._addProxy(n,r);continue}t&&(/菖蒲芒苇|岸坡低灌|零星荷叶|铭牌|檐顶校庆|四盏红灯笼/.test(i)||!/｜|南门/.test(i))||n.traverse(o=>{o.isMesh&&this._ingestMesh(o,i,!1)})}}ingestInteriors(e){e.updateMatrixWorld(!0),e.traverse(t=>{if(!t.isMesh)return;let n=t.name||t.parent?.name||"interior";if(/课桌|餐桌|单车|自行车|回收车/.test(n)){this._addProxy(t,"car");return}this._ingestMesh(t,n,!0)})}floorAt(e,t,n=1/0,i=-1/0){let r=this._cellAt(e,t);if(!r)return null;let o=-1/0,a=r.floor;for(let c=0;c<a.length;c++){let l=a[c];if(l.naturalSlope&&l.hi>n+1e-4){let u=yh(l,e,t);if(u!==null&&u>n+1e-4)return null}if(l.lo>n||l.hi<i||l.hi<=o)continue;let h=yh(l,e,t);h!==null&&h<=n+1e-4&&h>=i-1e-4&&h>o&&(o=h)}return o===-1/0?null:o}blocked(e,t,n,i=Gd,r=ca){let o=this._cellAt(e,n);if(!o)return!1;ps.x=0,ps.z=0;let a=t+la+.02,c=t+i,l=o.proxy;for(let m=0;m<l.length;m++){let x=l[m];if(a>=x.hi||c<=x.lo)continue;let g=e-x.x,p=n-x.z,v=g*x.ux+p*x.uz,y=g*x.vx+p*x.vz,_,b;if(x.round){let R=x.rx+r,I=x.rz+r;if((v/R)**2+(y/I)**2>=1)continue;_=v/(R*R),b=y/(I*I)}else if(_=v-Math.max(-x.rx,Math.min(x.rx,v)),b=y-Math.max(-x.rz,Math.min(x.rz,y)),_*_+b*b>=r*r)continue;let A=Math.hypot(_,b)||1;return ps.x=(_*x.ux+b*x.vx)/A,ps.z=(_*x.uz+b*x.vz)/A,!0}let h=o.wall;for(let m=0;m<h.length;m++)if(s_(h[m],e,n,a,c,r,ps))return!0;if(Wr(e,t,n))return!1;let u=0,d=t+.88,f=o.shell;for(let m=0;m<f.length;m++){let x=f[m];if(x.lo>d)continue;let g=yh(x,e+19e-5,n+13e-5);g!==null&&g<d&&(u+=x.ny<0?1:-1)}return u>0}heightAt(e,t,n=1/0){if(!Number.isFinite(e)||!Number.isFinite(t))return null;let i=this.floorAt(e,t,n);return i!==null&&!this.blocked(e,i,t)?i:Fi(e,t)?Wt.bedY:null}spawn(e,t,n=null){if(this.bounds.isEmpty())return new C(e,n??.1,t);let i=n!==null?n+1.2:1/0,r=this.floorAt(e,t,i,n!==null?n-1.5:-1/0);if(r!==null&&!this.blocked(e,r,t))return new C(e,r,t);for(let o=.5;o<=18;o+=.5){let a=Math.ceil(2*Math.PI*o/.8);for(let c=0;c<a;c++){let l=2*Math.PI*c/a,h=e+o*Math.cos(l),u=t+o*Math.sin(l);if(r=this.floorAt(h,u,i,n!==null?n-1.5:-1/0),r!==null&&!this.blocked(h,r,u))return new C(h,r,u)}}return r=this.heightAt(e,t),new C(e,r??n??.12,t)}moveCharacter(e,t,n,i={}){let r=i.crouch?n_:Gd,o=i.radius??ca,a=!!i.airborne;if(!Number.isFinite(t)||!Number.isFinite(n))return{grounded:!a,inWater:!1};let c=Math.hypot(t,n);if(c>=Yr){let f=Math.min(24,Math.ceil(c/.19)),m=t/f,x=n/f,g=(p,v)=>{let y=e.x+p,_=e.z+v;if(a)return this.blocked(y,e.y,_,r,o)?!1:(e.x=y,e.z=_,!0);let b=this.floorAt(y,_,e.y+la,e.y-.55);if(b!==null)return this.blocked(y,b,_,r,o)?!1:(e.x=y,e.y=b,e.z=_,!0);let A=this.floorAt(y,_,e.y+la,-2),R=Fi(y,_);return A!==null&&A<e.y-.55||R?this.blocked(y,e.y,_,r,o)?!1:(e.x=y,e.z=_,!0):!this._cellAt(y,_)&&Math.abs(y)<420&&Math.abs(_)<420?(e.x=y,e.z=_,e.y=Math.max(-.78,e.y),!0):!1};for(let p=0;p<f;p++){if(g(m,x))continue;let v=ps.x,y=ps.z,_=m*v+x*y;if(!(_<0&&Math.hypot(m-v*_,x-y*_)>1e-5&&g(m-v*_,x-y*_))){if(Math.abs(m)>Math.abs(x)){if(Math.abs(m)>Yr&&g(m,0)||Math.abs(x)>Yr&&g(0,x))continue}else if(Math.abs(x)>Yr&&g(0,x)||Math.abs(m)>Yr&&g(m,0))continue;break}}}let l=Fi(e.x,e.z)&&e.y<Ft-.15,h=this.floorAt(e.x,e.z,e.y+la,-2),u=h!==null?h:Fi(e.x,e.z)?Wt.bedY:-.78;return{grounded:e.y<=u+.06,groundY:u,inWater:l}}raycastWorld(e,t,n=250,i=null){let r=e.x,o=e.y,a=e.z,c=t.x,l=t.y,h=t.z,u=++this._rayStamp,d=n,f=null,m=Math.floor(r/yn),x=Math.floor(a/yn),g=c>0?1:c<0?-1:0,p=h>0?1:h<0?-1:0,v=Math.abs(c)>1e-8?Math.abs(yn/c):1e12,y=Math.abs(h)>1e-8?Math.abs(yn/h):1e12,_=g!==0?((m+(g>0?1:0))*yn-r)/c:1e12,b=p!==0?((x+(p>0?1:0))*yn-a)/h:1e12,A=0,R=Math.min(200,Math.ceil(n/yn)+4);for(let U=0;U<R&&A<d;U++){let N=this.cells.get(gh(m,x));if(N){let V=N.ray;for(let k=0;k<V.length;k++){let j=V[k];if(j.rayStamp===u)continue;j.rayStamp=u;let H=j.v,te=H[3]-H[0],re=H[4]-H[1],ne=H[5]-H[2],Ce=H[6]-H[0],Ve=H[7]-H[1],Y=H[8]-H[2],Q=l*Y-h*Ve,pe=h*Ce-c*Y,oe=c*Ve-l*Ce,ye=te*Q+re*pe+ne*oe;if(Math.abs(ye)<1e-8)continue;let _e=1/ye,Ne=r-H[0],Je=o-H[1],Ue=a-H[2],xt=(Ne*Q+Je*pe+Ue*oe)*_e;if(xt<0||xt>1)continue;let F=Je*ne-Ue*re,Ot=Ue*te-Ne*ne,Ge=Ne*re-Je*te,qe=(c*F+l*Ot+h*Ge)*_e;if(qe<0||xt+qe>1)continue;let Te=(Ce*F+Ve*Ot+Y*Ge)*_e;Te>.001&&Te<d&&(d=Te,f=j)}}_<b?(A=_,_+=v,m+=g):(A=b,b+=y,x+=p)}if(l<-1e-5&&o>Ft){let U=(Ft-o)/l;if(U>.001&&U<d){let N=r+c*U,V=a+h*U;Fi(N,V)&&(d=U,f={nx:0,ny:1,nz:0,role:"water"})}}if(!f)return null;let I=i||{point:new C,normal:new C,distance:0,role:"stone"};I.point.set(r+c*d,o+l*d,a+h*d);let E=Math.hypot(f.nx,f.ny,f.nz)||1,M=f.nx/E,L=f.ny/E,D=f.nz/E;return M*c+L*l+D*h>0&&(M=-M,L=-L,D=-D),I.normal.set(M,L,D),I.distance=d,I.role=f.role,I}};var Kd=0,o_=1,a_=2,c_=3,vh=4,l_=5,h_=6,u_=7,d_=8,f_=9,p_=10,m_=11,g_=12,x_=13,Jd=new Map;function Tn(s,e){for(let t of e.split(/\s+/))Jd.set(parseInt(t,16),s)}Tn(o_,"777D80 7E8078");Tn(a_,"ADAEAB B4B3A8 C5C4BA CCC8BD C5C1B6 D5CEB9 D9D0BB D2CCBC A49D91 C9C2AF CCC8B8 A6A698");Tn(c_,"E9E4D7 E6DFCE ECE0CC EADCC8 EADCC9 EBD8B8 E3DECA E5D6B9 E2DCCA E8E3D8 E9BFA1 E4E2D8 E5E0D7 E5DACA DEDFD9 CE8D73 CA9679 E3BB95");Tn(x_,"F7F4EA CBD3D0 B1B8B9 D9DDDB E3DFD2 E0D7B7");Tn(vh,"D7D1C4 D6D2C8 C3BBA6 CBC1AD C7BDA8 CDC3AE C5BCA8 D0CBB9 D9D4C1 D7D0BC D3CDBA DDD6C2 A39E8E C9C5B4 CCC6B4 A5A8A5 B7BDB9 C6BDAB");Tn(l_,"899190 9A9390 B9BBAF C6C7BB BDBFB3 C2C3B7 C3C4B7 C0C2B6 BEC0B5 A8B2B2 C3C4BD");Tn(h_,"748750 667441 5D743B 798850 6B7B47 73864E 6E8148 6A804B 718149 91A074 96A477 87986C 8D9B70 9CA87D 99A679");Tn(d_,"B86457 AB7061 B16053 BA7F73 B17B70 719882 C57C72 6F778B B67F79 75948B 627F87 8A918C");Tn(f_,"EEEADF E8C368 DAAF53 E0B957 E9E2D0 E5E5D5 E6E2CE DDDFD9");Tn(g_,"A89677 CCBA91 C4AE88 B4AB8A");Tn(p_,"373839 454A4B 656969 4D5050 515451 5D5955 353B3C 484B4E 616362 4D5052 545453 474A4C 55575A 494C4D 5D5B58 5A5754 68625D 474E4E 5A6060 4D5252 525653 494747 656460");Tn(m_,"703E3D 4E3637 573832 714C42 895F42 7B573D 654936 7E5E48 8D7157 98776E A27972 8D6760 A27D73 9C766B 694D3E 7C5B44 4F3E33 634D3A 775E48 715640 72543D 885137 A3714A 90603A A16A3C 96603C 765038 B07A49");var y_=Uint8Array.from({length:4097},(s,e)=>{let t=e/4096;return Math.round(255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055))}),_h=s=>y_[Math.min(4096,Math.max(0,Math.round(s*4096)))],Zd=(s,e,t)=>_h(s)<<16|_h(e)<<8|_h(t),__=/实拍题字|校徽|灯笼|小旗|流苏|伸缩门|宣传橱窗|球门和网|升旗设施|环冠高杆|扶手与排窗|场馆屋面钢肋|岸坡低灌|菖蒲|荷叶|行道树木样本/;function v_(s,e){if(s.isInstancedMesh)return"";for(let t=s;t&&t!==e;t=t.parent){if(__.test(t.name))return"";if(/教学区|北苑|东区|南区|总图|南苑|南门|田径场|球场/.test(t.name))return t.name}return""}function $d(s,e){let t=Jd.get(s);if(t)return t;if(/锁翠桥|环青桥|错缝砌筑|临水叠石|池北扶栏/.test(e))return vh;if(/孔子广场|读书亭|单檐馆舍/.test(e)){let n=s>>16,i=s>>8&255,r=s&255;if(n>130&&i>120&&r>95&&n-i<34&&i-r<39)return vh}return Kd}function Hi(s,e,t=0){let n=Math.imul(s+1031,1597334677)^Math.imul(e+3253,3812015801)^t;return n=Math.imul(n^n>>>16,2246822519),((n^n>>>13)>>>0)/4294967296}function M_(s){let t=new Uint8Array(262144);function n(r,o,a,c){let l=r*a/256,h=o*a/256,u=Math.floor(l),d=Math.floor(h),f=l-u,m=h-d,x=f*f*(3-2*f),g=m*m*(3-2*m),p=Hi(u%a,d%a,c),v=Hi((u+1)%a,d%a,c),y=Hi(u%a,(d+1)%a,c),_=Hi((u+1)%a,(d+1)%a,c);return(p+(v-p)*x)*(1-g)+(y+(_-y)*x)*g}for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(o+r*256)*4;t[a]=255*(.6*Hi(o,r)+.27*n(o,r,80,91)+.13*n(o,r,36,58)),t[a+1]=255*(.48*n(o,r,4,251)+.29*n(o,r,9,753)+.15*n(o,r,21,3)+.08*n(o,r,47,58));let c=o/64,l=r/64,h=Math.floor(c),u=Math.floor(l),d=10,f=10;for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++){let p=(h+g+4)%4,v=(u+x+4)%4,y=h+g+.13+.74*Hi(p,v,77)-c,_=u+x+.13+.74*Hi(p,v,239)-l,b=y*y+_*_;b<d?(f=d,d=b):b<f&&(f=b)}t[a+2]=255*Math.max(0,1-(Math.sqrt(f)-Math.sqrt(d))/.032);let m=(o+Math.floor(r*.5))%256;t[a+3]=255*(.64*n(m,r,104,73)+.36*n(m,r>>2,128,449))}let i=new Ii(t,256,256,sn);return i.colorSpace=Vn,i.wrapS=i.wrapT=ii,i.magFilter=Rt,i.minFilter=nn,i.generateMipmaps=!0,i.anisotropy=Math.min(8,s?.capabilities?.getMaxAnisotropy?.()||1),i.needsUpdate=!0,i}function E_(s){let e=s.getAttribute("position"),t=s.getAttribute("normal"),n=e.count,i=s.index,r=i?i.count:n,o=Int32Array.from({length:n},(d,f)=>f);function a(d){for(;d!==o[d];)o[d]=o[o[d]],d=o[d];return d}let c=d=>i?i.getX(d):d;for(let d=0;d+2<r;d+=3){let f=a(c(d)),m=a(c(d+1)),x=a(c(d+2));o[m]=f,o[x]=f}let l=new Map,h=new Uint8Array(n*3),u=new Float32Array(n);for(let d=0;d<n;d++){let f=t.getX(d),m=t.getZ(d),x=Math.hypot(f,m)||1,g=(m*e.getX(d)-f*e.getZ(d))/x,p=e.getY(d);u[d]=g;let v=a(d);if(!l.has(v))l.set(v,[g,g,p,p]);else{let y=l.get(v);y[0]=Math.min(y[0],g),y[1]=Math.max(y[1],g),y[2]=Math.min(y[2],p),y[3]=Math.max(y[3],p)}}for(let d=0;d<n;d++){let f=l.get(a(d)),m=f[1]-f[0],x=f[3]-f[2];h[d*3]=255*(u[d]-f[0])/Math.max(.001,m),h[d*3+1]=255*(e.getY(d)-f[2])/Math.max(.001,x),h[d*3+2]=m>.65&&m<5.8&&x>.75&&x<3.7?1+Math.floor(254*Hi(Math.round(f[0]*10),Math.round(f[2]*10),84)):0}return new Nr(h,3,!0)}var S_=`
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
`,b_=`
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
`;function w_(s,e,t,n){let i=s.clone(),r=s.onBeforeCompile,o=s.customProgramCacheKey();return t&&(i.defines={...i.defines,CAMPUS_GLASS:1}),i.onBeforeCompile=function(a,c){r.call(this,a,c),a.uniforms.campusAtlas={value:e},a.uniforms.uWetness=n,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
`+S_).replace("#include <color_fragment>",`#include <color_fragment>
`+b_).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(surfaceRough>=0.)roughnessFactor=clamp(surfaceRough,.08,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(vCampusRole>.5&&abs(vCampusRole-7.)>.4) normal=surfaceBump(normal,-vViewPosition,surfaceRelief);`)},i.customProgramCacheKey=()=>o+"|sdzgta-surface-5"+(t?"g":"m"),i}function jd(s,e,t){let n=new Map,i=[],r;return s.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return;let a=v_(o,s),c=o.material,l=o.geometry;if(!a||!c?.isMeshStandardMaterial||c.transparent||c.emissive?.getHex()||/砚池\s*@|@375845/i.test(c.name)||!l?.attributes?.normal)return;let h=/玻璃|@[0-9a-f]{6}/i.test(c.name)||c.metalness>.35&&c.roughness<.27,u=l.getAttribute("color"),d=l.getAttribute("position").count,f=new Uint8Array(d),m=!1;if(h)f.fill(u_),m=!0;else if(u&&c.vertexColors){let x=-1,g=Kd;for(let p=0;p<d;p++){let v=Zd(u.getX(p),u.getY(p),u.getZ(p));v!==x&&(g=$d(v,a),x=v),f[p]=g,g&&(m=!0)}}else{let{r:x,g,b:p}=c.color,v=$d(Zd(x,g,p),a);v&&(f.fill(v),m=!0)}m&&(r||(r=M_(e)),l.getAttribute("campusRole")||(l.setAttribute("campusRole",new Nr(f,1)),h&&l.setAttribute("campusPane",E_(l))),n.has(c)||n.set(c,w_(c,r,h,t)),i.push([o,c]),o.material=n.get(c))}),{texture:r,dispose(){for(let[o,a]of i)o.material=a;for(let o of n.values())o.dispose();r?.dispose()}}}function T_(s){let e=new Uint8Array(s),t=new DataView(s),n=4,i=new Map;for(;n<e.length;){let r="";for(let d=0;d<8;d++){let f=e[n+d];f&&(r+=String.fromCharCode(f))}n+=8;let o=t.getUint32(n,!0),a=t.getUint32(n+4,!0);n+=8;let c=n;n+=o*6;let l=new Float32Array(a*9),h=new Uint8Array(a*9);for(let d=0;d<a;d++){for(let f=0;f<3;f++){let m=c+t.getUint16(n+f*2,!0)*6;for(let x=0;x<3;x++)l[9*d+3*f+x]=t.getInt16(m+x*2,!0)/2048,h[9*d+3*f+x]=e[n+6+x]}n+=9}let u=new At;u.setAttribute("position",new ot(l,3)),u.setAttribute("color",new ot(h,3,!0)),u.computeVertexNormals(),u.computeBoundingSphere(),i.set("~"+r,u)}return i}async function ef(s="/assets"){let[e,t]=await Promise.all([fetch(`${s}/canopy.bin`).then(i=>{if(!i.ok)throw new Error("canopy.bin fetch failed");return i.arrayBuffer()}),new Promise((i,r)=>{new ir().load(`${s}/contact.jpg`,i,void 0,r)})]);return t.anisotropy=4,{trees:T_(e),contact:t}}function A_(s,e){let t=s.onBeforeCompile,n=s.customProgramCacheKey();s.onBeforeCompile=function(i,r){t.call(this,i,r),i.uniforms.groundContactMap={value:e},i.vertexShader=`varying vec3 vAtlasPoint;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAtlasPoint=(modelMatrix*vec4(transformed,1.0)).xyz;`),i.fragmentShader=`uniform sampler2D groundContactMap; varying vec3 vAtlasPoint;
`+i.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
       float contactFactor=texture2D(groundContactMap,vec2(.5+vAtlasPoint.x/360.,.5-(vAtlasPoint.z-5.)/432.)).r;
       float shadowWeight=1.-smoothstep(.24,2.18,abs(vAtlasPoint.y));
       float ambient=1.-shadowWeight*(1.-contactFactor);
       reflectedLight.indirectDiffuse *= .39+.61*ambient;
       reflectedLight.directDiffuse *= .78+.22*ambient;`)},s.customProgramCacheKey=()=>n+"-sdzgta-footprint-2"}function Qd(s,e){let t=s.customProgramCacheKey();s.onBeforeCompile=n=>{n.uniforms.uBreeze=e,n.vertexShader=`uniform float uBreeze; varying float vTip;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec2 origin=instanceMatrix[3].xz;float t=uBreeze;
       vTip=smoothstep(2.35,8.5,position.y);
       float wave=sin(dot(origin,vec2(.171,.231))+t*1.27+position.y*.3)*.064+sin(t*1.99+position.x*1.6+origin.y*.42)*.024;
       transformed.xz+=vTip*vec2(wave,.33*wave+.02*sin(t*1.2+position.z));`),n.fragmentShader=`varying float vTip;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(vec3(.79,.81,.79),vec3(1.12,1.18,.88),vTip);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.085,.104,.056)*vTip;
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>t+"-sdzgta-breeze-v3"}function tf(s,e,t,n=64){let i=new Set,r=new Set,o=[],a=new Map,c=new Map,l=new C,h=new C(1e5,1e5,1e5),u=-1;s.traverse(f=>{if(!f.isMesh||!f.material?.isMeshStandardMaterial)return;let m=f.material;if(f.isInstancedMesh&&e.trees.has(f.name)){r.has(m)||(Qd(m,t),r.add(m));let x=[];c.set(f,x);for(let g=0;g<f.count;g++){let p=new we;f.getMatrixAt(g,p);let v={name:f.name,tree:f,matrix:p,origin:new C().setFromMatrixPosition(p),near:!1,d:0};x.push(v),o.push(v)}}else!f.isInstancedMesh&&!i.has(m)&&m.roughness>.35&&!m.emissive.getHex()&&(A_(m,e.contact),i.add(m))});for(let[f,m]of e.trees){let x=new Le({vertexColors:!0,roughness:.69,side:rt});Qd(x,t);let g=new mn(m,x,n);g.name="detail"+f,g.count=0,g.visible=!1,g.receiveShadow=!0,g.castShadow=!0,s.add(g),a.set(f,g)}function d(f,m){l.copy(f.position);let x=l.y<38?Math.min(n,m):0;if(u===x&&l.distanceToSquared(h)<16)return;h.copy(l),u=x;let g=[],p=x>24?48*48:34*34;for(let y=0;y<o.length;y++){let _=o[y];_.d=(_.origin.x-l.x)**2+(_.origin.z-l.z)**2,_.near&&(_.d*=.85),_.d<p&&x>0&&g.push(_),_.near=!1}g.sort((y,_)=>y.d-_.d);for(let y of a.values())y.count=0;let v=Math.min(x,g.length);for(let y=0;y<v;y++){let _=g[y];_.near=!0;let b=a.get(_.name);b&&b.count<n&&b.setMatrixAt(b.count++,_.matrix)}for(let y of a.values())y.visible=y.count>0,y.visible&&(y.computeBoundingSphere(),y.instanceMatrix.needsUpdate=!0);for(let[y,_]of c){y.count=0;for(let b=0;b<_.length;b++)_[b].near||y.setMatrixAt(y.count++,_[b].matrix);y.instanceMatrix.needsUpdate=!0,y.visible=y.count>0}}return{update:d,dispose(){for(let f of a.values())f.removeFromParent(),f.material.dispose(),f.dispose()}}}function nf(s,e,t=!1){let n=null;if(s.traverse(D=>{D.isMesh&&D.material?.name?.includes("375845")&&(n=D)}),!n)return{update:()=>!1,addRipple:()=>{},dispose:()=>{}};let i=new Lt,r=new we,o=new C,a=new C,c=t?512:1024,l=t?288:576,h=new dn(c,l,{depthBuffer:!0,minFilter:Rt,magFilter:Rt}),u=n.material.clone();n.material=u,n.castShadow=!1,u.metalness=.02,u.roughness=.26;let d={value:0},f=[new Ye(0,0,-100,0),new Ye(0,0,-100,0),new Ye(0,0,-100,0),new Ye(0,0,-100,0)],m=0,x=new C,g=new Qt,p=new Dn(new C(0,1,0),-Ft),v=new Ye,y=new Ye,_=new as,b=new we,A=new Nt(new C(Wt.minX,Ft-.12,Wt.minZ),new C(Wt.maxX,Ft+.12,Wt.maxZ)),R=-1e3,I=-1,E=!1;u.customProgramCacheKey=()=>"sdzgta-yan-pond-v2",u.onBeforeCompile=D=>{Object.assign(D.uniforms,{uWaterTime:e,uRefl:{value:h.texture},uReflMat:{value:r},uBlend:d,uRipples:{value:f}}),D.vertexShader=`varying vec3 vWave;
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
       #include <opaque_fragment>`)};function M(D,U,N=1){f[m].set(D,U,e.value,N),m=m+1&3}function L(D,U,N,V,k,j,H){if(!k||N.position.y<Ft+.18||N.position.y>160||A.distanceToPoint(N.position)>(H?95:55))return d.value=0,E=!1,!1;if(N.updateMatrixWorld(),_.setFromProjectionMatrix(b.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse)),!_.intersectsBox(A))return E=!1,d.value=0,!1;d.value=1;let te=H?42:95;if(E&&!j&&(V-R<te||x.distanceToSquared(N.position)<5e-4&&g.angleTo(N.quaternion)<.001&&I===N.fov))return!0;E=!0,R=V,I=N.fov,x.copy(N.position),g.copy(N.quaternion),i.position.copy(N.position),i.position.y=2*Ft-N.position.y,N.getWorldDirection(o),o.y*=-1,a.set(0,1,0).applyQuaternion(N.quaternion),a.y*=-1,i.up.copy(a).negate(),i.lookAt(o.add(i.position)),i.far=N.far,i.near=N.near,i.updateMatrixWorld(),i.projectionMatrix.copy(N.projectionMatrix),r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let re=p.clone().applyMatrix4(i.matrixWorldInverse);v.set(re.normal.x,re.normal.y,re.normal.z,re.constant);let ne=i.projectionMatrix.elements;y.set((Math.sign(v.x)+ne[8])/ne[0],(Math.sign(v.y)+ne[9])/ne[5],-1,(1+ne[10])/ne[14]),v.multiplyScalar(2/v.dot(y)),ne[2]=v.x,ne[6]=v.y,ne[10]=v.z+1-12e-5,ne[14]=v.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert();let Ce=D.getRenderTarget(),Ve=D.shadowMap.needsUpdate;n.visible=!1,D.shadowMap.needsUpdate=!1;try{D.setRenderTarget(h),D.clear(),D.render(U,i)}finally{D.setRenderTarget(Ce),D.shadowMap.needsUpdate=Ve,n.visible=!0}return!0}return{update:L,addRipple:M,dispose(){h.dispose(),u.dispose()}}}var ua=class{constructor(){this.items=[],this._lastCam=new C(1e6,1e6,1e6)}registerInteriorRoot(e){e.updateMatrixWorld(!0);let t=new Nt;e.traverse(n=>{if(!n.isMesh)return;let i=n.userData?.sdz_tier==="micro"||/书脊|单车|自行车|花束|课桌|餐桌|回收车|铁树/.test(n.name),r=n.userData?.sdz_zone||"campus_detail";n.castShadow=!i&&!n.material?.transparent,n.receiveShadow=!0,t.setFromObject(n);let o=t.getCenter(new C),a=i?54:r==="campus_detail"?165:98;this.items.push({obj:n,center:o,maxRange:a})})}update(e,t=1){if(this.items.length===0||e.distanceToSquared(this._lastCam)<9)return;this._lastCam.copy(e);let n=Math.max(.65,Math.min(1.25,t/60));for(let i=0;i<this.items.length;i++){let r=this.items[i],o=r.maxRange*n;r.obj.visible=e.distanceToSquared(r.center)<=o*o}}};function sf(s,e=!0){let t=new Fe,n=new dn(1,1,{minFilter:Rt,magFilter:Rt,type:us,samples:Math.min(2,s.capabilities.maxSamples||0),depthTexture:new Js(1,1,ri)}),i=new js,r=new Ci(-1,1,1,-1,0,2),o={hdr:{value:n.texture},zMap:{value:n.depthTexture},size:{value:t},focal:{value:new Fe(1,1)},logFar:{value:1},uAOStrength:{value:e?1:0},uBloomStrength:{value:.24},uDamageFlash:{value:0}},a=new Sn({uniforms:o,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 coord;
      void main() { coord = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,fragmentShader:`
      uniform sampler2D hdr, zMap;
      uniform vec2 size, focal;
      uniform float logFar, uAOStrength, uBloomStrength, uDamageFlash;
      varying vec2 coord;

      vec3 readPoint(vec2 p) {
        float z = exp2(texture2D(zMap, p).r * logFar) - 1.0;
        return vec3((2.0 * p - 1.0) * z / focal, -z);
      }

      void main() {
        vec3 c = texture2D(hdr, coord).rgb;
        vec2 px = 1.0 / max(size, vec2(1.0));

        // 1. Short-range Log-Depth SSAO (zero extra geometry pass!)
        if (uAOStrength > 0.01) {
          vec3 P = readPoint(coord);
          float depth = -P.z;
          if (depth > 0.2 && depth < 85.0) {
            vec3 a = readPoint(coord + vec2(px.x, 0.0)) - P;
            vec3 b = P - readPoint(coord - vec2(px.x, 0.0));
            vec3 d = readPoint(coord + vec2(0.0, px.y)) - P;
            vec3 e = P - readPoint(coord - vec2(0.0, px.y));
            vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(d.z) < abs(e.z) ? d : e));
            if (dot(n, P) > 0.0) n = -n;
            float radius = clamp(0.24 + depth * 0.022, 0.28, 1.45);
            float range = clamp(size.y * focal.y * 0.5 * radius / max(0.1, depth), 4.0, 48.0);
            float occlusion = 0.0;
            float seed = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            vec2 v = vec2(cos(6.283185 * seed), sin(6.283185 * seed));
            for (int j = 0; j < 8; j++) {
              float k = (float(j) + 0.55) / 8.0;
              vec2 ofst = round(v * (1.15 + range * k * k));
              vec3 delta = readPoint(coord + ofst * px) - P;
              float r2 = dot(delta, delta) + 0.00001;
              float facing = max(0.0, dot(delta, n) * inversesqrt(r2) - 0.08);
              occlusion += facing * (1.0 - smoothstep(0.03, 1.0, r2 / (radius * radius)));
              v = mat2(-0.73737, 0.67549, -0.67549, -0.73737) * v;
            }
            c *= 1.0 - clamp(occlusion * 0.19, 0.0, 0.44) * uAOStrength * (1.0 - smoothstep(42.0, 85.0, depth));
          }
        }

        // 2. High-threshold selective HDR Bloom (>1.15 only: muzzle flash, sun glint, LEDs, digital voxel fx)
        if (uBloomStrength > 0.01) {
          vec3 bloom = vec3(0.0);
          vec2 o1 = px * 2.5;
          vec2 o2 = px * 5.2;
          vec3 s0 = texture2D(hdr, coord + vec2(o1.x, 0.0)).rgb;
          vec3 s1 = texture2D(hdr, coord - vec2(o1.x, 0.0)).rgb;
          vec3 s2 = texture2D(hdr, coord + vec2(0.0, o1.y)).rgb;
          vec3 s3 = texture2D(hdr, coord - vec2(0.0, o1.y)).rgb;
          vec3 s4 = texture2D(hdr, coord + o2).rgb;
          vec3 s5 = texture2D(hdr, coord - o2).rgb;
          vec3 s6 = texture2D(hdr, coord + vec2(o2.x, -o2.y)).rgb;
          vec3 s7 = texture2D(hdr, coord + vec2(-o2.x, o2.y)).rgb;
          bloom += max(s0 - 1.15, 0.0) + max(s1 - 1.15, 0.0) + max(s2 - 1.15, 0.0) + max(s3 - 1.15, 0.0);
          bloom += (max(s4 - 1.15, 0.0) + max(s5 - 1.15, 0.0) + max(s6 - 1.15, 0.0) + max(s7 - 1.15, 0.0)) * 0.65;
          c += bloom * (uBloomStrength * 0.16);
        }

        // 3. Subtle lens vignette & crisp filmic saturation
        vec2 edge = coord - 0.5;
        float dist2 = dot(edge, edge);
        c *= 1.028 - 0.28 * dist2;
        c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.055);

        // Tactical shield/hit rim indicator (cyan-amber digital feedback, zero blood!)
        if (uDamageFlash > 0.005) {
          float rim = smoothstep(0.18, 0.52, length(edge));
          c = mix(c, vec3(1.15, 0.35, 0.12), rim * uDamageFlash * 0.52);
        }

        gl_FragColor = vec4(max(c, vec3(0.0)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),c=new Z(new Wn(2,2),a);return c.frustumCulled=!1,i.add(c),{uniforms:o,render(l,h){s.getDrawingBufferSize(t),(n.width!==t.x||n.height!==t.y)&&n.setSize(Math.max(1,t.x),Math.max(1,t.y)),o.focal.value.set(h.projectionMatrix.elements[0],h.projectionMatrix.elements[5]),o.logFar.value=Math.log2(h.far+1),s.setRenderTarget(n),s.render(l,h);let u={calls:s.info.render.calls,triangles:s.info.render.triangles};return s.setRenderTarget(null),s.render(i,r),u},dispose(){n.dispose(),a.dispose(),c.geometry.dispose()}}}var da=class{constructor(e,t){this.renderer=e,this.isMobile=t,this.mode="auto",this.emaMs=16.6,this.fps=60,this.frames=0,this.scale=t?Math.min(window.devicePixelRatio||1,1.15):Math.min(window.devicePixelRatio||1,1.25),this.usePost=!t,this.nearTrees=t?18:48,this.microRange=t?44:68,this.pondQuality=!t,this._lastAdjust=0,this.applyScale()}setMode(e){this.mode=e;let t=window.devicePixelRatio||1;e==="ultra"?(this.scale=Math.min(t,this.isMobile?1.45:1.75),this.usePost=!0,this.nearTrees=this.isMobile?28:64,this.microRange=72,this.pondQuality=!0):e==="perf"?(this.scale=this.isMobile?1:1.15,this.usePost=!1,this.nearTrees=16,this.microRange=36,this.pondQuality=!1):(this.scale=Math.min(t,this.isMobile?1.25:1.5),this.usePost=!this.isMobile,this.nearTrees=this.isMobile?20:64,this.microRange=this.isMobile?44:60,this.pondQuality=!this.isMobile),this.applyScale()}applyScale(){this.renderer.setPixelRatio(this.scale),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}tick(e,t){if(e>1&&e<200&&(this.emaMs=this.emaMs*.92+e*.08,this.fps=Math.round(1e3/Math.max(4,this.emaMs))),this.frames++,this.mode!=="auto"||t-this._lastAdjust<2200||this.frames<45)return;let n=Math.min(window.devicePixelRatio||1,this.isMobile?1.35:1.55),i=this.isMobile?.92:1.1;this.emaMs>23.5&&this.scale>i?(this.scale=Math.max(i,+(this.scale-.12).toFixed(2)),this.nearTrees=Math.max(12,this.nearTrees-8),this.applyScale(),this._lastAdjust=t):this.emaMs<13.5&&this.scale<n&&(this.scale=Math.min(n,+(this.scale+.08).toFixed(2)),this.applyScale(),this._lastAdjust=t)}};function R_(s){s.updateWorldMatrix(!0,!0);let e=new Map,t=[],n=(o,a)=>/成达|教室|倒扣椅|木桌/.test(o)?"chengda":/文昌西厅|文昌楼|语文组|青花/.test(o)?"wenchang":/北苑餐厅|学生食堂|八人桌/.test(o)?"canteen_n":/文昌苑|窗口|承诺书|连体桌/.test(o)?"canteen_s":"campus_detail";s.traverse(o=>{if(!o.isMesh||!o.geometry?.attributes?.position)return;let a=o.material;if(!a||Array.isArray(a)||!a.isMeshStandardMaterial||a.map||a.normalMap){t.push(o);return}let c=o.name||o.parent?.name||"",l=o.userData?.sdz_tier==="micro"||/书脊|单车|自行车|花束|课桌|餐桌|回收车|铁树/.test(c)?"micro":"struct",h=n(c,o.position),u=a.emissive&&a.emissive.getHex()!==0&&a.emissiveIntensity>.01,d=a.transparent?`glass_${Math.round(a.opacity*20)}`:u?`emit_${a.emissive.getHexString()}_${Math.round(a.emissiveIntensity*10)}`:`pbr_${Math.round(a.roughness*8)}_${Math.round(a.metalness*8)}`,f=`${h}|${l}|${d}`,m=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();m.applyMatrix4(o.matrixWorld);let x=new Set(["position","normal"]);for(let y of Object.keys(m.attributes))x.has(y)||m.deleteAttribute(y);m.attributes.normal||m.computeVertexNormals();let g=m.attributes.position.count,p=new Float32Array(g*3),v=a.color;for(let y=0;y<g;y++)p[y*3]=v.r,p[y*3+1]=v.g,p[y*3+2]=v.b;if(m.setAttribute("color",new ot(p,3)),!e.has(f)){let y=new Le({color:16777215,vertexColors:!0,roughness:a.roughness,metalness:a.metalness,transparent:a.transparent,opacity:a.opacity,emissive:u?a.emissive.clone():new Ae(0),emissiveIntensity:u?a.emissiveIntensity:0,side:a.transparent?rt:En});e.set(f,{zone:h,tier:l,mat:y,geos:[]})}e.get(f).geos.push(m)});let i=new Ze;i.name="SDZ_Interiors_V4_Batched";let r=0;for(let[o,a]of e){if(!a.geos.length)continue;let c=ra(a.geos,!1);for(let h of a.geos)h.dispose();if(!c)continue;c.computeBoundingSphere(),c.computeBoundingBox();let l=new Z(c,a.mat);l.name=`interior_${o}`,l.userData.sdz_zone=a.zone,l.userData.sdz_tier=a.tier,l.castShadow=a.tier!=="micro"&&!a.mat.transparent,l.receiveShadow=!0,i.add(l),r++}for(let o of t)i.attach(o),r++;return{mergedRoot:i,drawCalls:r}}var fa=class{constructor(e,t,n,i=!1){this.scene=e,this.renderer=t,this.atmosphere=n,this.isMobile=i,this.collider=new ha,this.culling=new ua,this.breezeUniform={value:0},this.loader=new oa,this.campusRoot=null,this.interiorsRoot=null,this.scenery=null,this.surfaces=null,this.nature=null,this.pond=null,this.interiorsLoaded=!1,this.interiorsReady=null,this.stats={portalCuts:0,campusBatched:null,interiorDrawCalls:0}}async _fetchWithProgress(e,t){let n=await fetch(e);if(!n.ok)throw new Error(`Failed to fetch ${e} (${n.status})`);let i=Number(n.headers.get("content-length"))||0;if(!n.body||!i||!t)return await n.arrayBuffer();let r=n.body.getReader(),o=[],a=0;for(;;){let{done:h,value:u}=await r.read();if(h)break;o.push(u),a+=u.byteLength,t(a,i)}let c=new Uint8Array(a),l=0;for(let h of o)c.set(h,l),l+=h.byteLength;return c.buffer}async load(e=()=>{}){e(5,"\u6B63\u5728\u8FDE\u63A5\u7701\u4E39\u4E2D\u6570\u5B57\u5B6A\u751F\u5E95\u5EA7\u2026");let[t,n]=await Promise.all([this._fetchWithProgress("/assets/campus.glb",(a,c)=>{let l=8+Math.round(a/c*58);e(l,`\u52A0\u8F7D\u6821\u56ED\u5B9E\u666F\u5EFA\u7B51\u4E0E\u5730\u5F62 (${(a/1048576).toFixed(1)} / ${(c/1048576).toFixed(1)} MB)`)}),ef("/assets")]);e(70,"\u6B63\u5728\u89E3\u6790\u7701\u4E39\u4E2D\u4E09\u7EF4\u51E0\u4F55\u4E0E\u591A\u5C42\u7269\u7406\u78B0\u649E\u2026");let i=await this.loader.parseAsync(t,""),r=i.scene;r.updateMatrixWorld(!0),this.stats.portalCuts=Yd(r),this.collider.ingestCampus(r),this.stats.campusBatched=Fd(i),r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),this.campusRoot=r,this.scene.add(r);let o=new Z(new Wn(3200,3200),new Le({color:11974829,roughness:.96,metalness:0}));o.rotation.x=-Math.PI/2,o.position.set(0,-1.65,5),o.receiveShadow=!0,this.scene.add(o),this.surfaces=jd(r,this.renderer,this.atmosphere.wetnessUniform),this.nature=tf(r,n,this.breezeUniform,this.isMobile?24:52),this.pond=nf(r,this.breezeUniform,this.isMobile),this.scenery=Vd(),this.scene.add(this.scenery),e(92,"\u6B63\u5728\u5408\u5E76\u5E76\u6302\u8F7D\u7701\u4E39\u4E2D v4 \u7CBE\u7EC6\u5BA4\u5185\u5EFA\u7B51\u2026"),this.interiorsReady=this._loadInteriors().catch(a=>{console.warn("[SDZGTA] interiors_v4.glb load warning:",a)}),await Promise.race([this.interiorsReady,new Promise(a=>setTimeout(a,4500))]),e(100,"\u6570\u5B57\u5B6A\u751F\u6F14\u8BAD\u573A\u5C31\u7EEA\uFF01")}async _loadInteriors(){let e=await this._fetchWithProgress("/assets/interiors_v4.glb"),n=(await this.loader.parseAsync(e,"")).scene;n.updateMatrixWorld(!0),this.collider.ingestInteriors(n);let{mergedRoot:i,drawCalls:r}=R_(n);this.stats.interiorDrawCalls=r,this.culling.registerInteriorRoot(i),this.interiorsRoot=i,this.scene.add(i),this.interiorsLoaded=!0,this.renderer.shadowMap.needsUpdate=!0}update(e,t,n,i){this.breezeUniform.value=t*.001;let r=e.position.y,o=r<180;return this.scenery&&(this.scenery.visible=r<420),this.nature&&this.nature.update(e,i.nearTrees),this.interiorsLoaded&&this.culling.update(e.position,i.microRange),{reflecting:this.pond?this.pond.update(this.renderer,this.scene,e,t,o,this.renderer.shadowMap.needsUpdate,i.pondQuality):!1}}};var hr=[{id:"rain1640",label:"\u96E8\u540E 16:40 \xB7 \u4E39\u4E2D\u665A\u6674",wetness:.72,sunDir:new C(-.72,.34,.6).normalize(),sunColor:16762504,sunIntensity:3.15,hemiSky:16771282,hemiGround:9405303,hemiIntensity:1.08,fillColor:10139871,fillIntensity:.48,fogColor:14272438,fogNearDensity:.0022,envIntensity:.34,exposure:.96,interiorLights:.65,skyStops:[[0,"#46618e"],[.28,"#7d92b6"],[.41,"#e8ae84"],[.485,"#ffc88c"],[.53,"#d7c3ab"],[.7,"#7d7b6f"],[1,"#666258"]],cloudTint:[255,224,188],sunAz:2.38,sunElev:.3},{id:"noon",label:"\u6B63\u5348\u6674\u7A7A \xB7 \u6F14\u8BAD\u6807\u51C6",wetness:.08,sunDir:new C(.67,.93,.59).normalize(),sunColor:16773074,sunIntensity:2.75,hemiSky:15201023,hemiGround:10328460,hemiIntensity:1.24,fillColor:10864636,fillIntensity:.42,fogColor:13031909,fogNearDensity:.002,envIntensity:.36,exposure:.97,interiorLights:.25,skyStops:[[0,"#4574ae"],[.28,"#729cc9"],[.42,"#a8c5dc"],[.495,"#d1dce0"],[.55,"#bbc5bf"],[.68,"#949c88"],[1,"#777e6e"]],cloudTint:[250,250,245],sunAz:.72,sunElev:.78},{id:"dusk",label:"\u66AE\u8272\u971E\u5149 \xB7 18:15",wetness:.35,sunDir:new C(-.84,.2,.5).normalize(),sunColor:16749652,sunIntensity:3.35,hemiSky:16765619,hemiGround:7035992,hemiIntensity:.86,fillColor:8097479,fillIntensity:.44,fogColor:14460301,fogNearDensity:.0026,envIntensity:.26,exposure:.94,interiorLights:1,skyStops:[[0,"#2e3866"],[.26,"#6d5e8e"],[.41,"#d97a66"],[.48,"#ffa66b"],[.54,"#9a7a70"],[.72,"#5a504e"],[1,"#3d3735"]],cloudTint:[255,186,146],sunAz:2.52,sunElev:.19},{id:"night",label:"\u591C\u95F4\u6F14\u8BAD \xB7 21:30",wetness:.48,sunDir:new C(.45,.72,-.52).normalize(),sunColor:9353471,sunIntensity:.82,hemiSky:2505052,hemiGround:1580066,hemiIntensity:.52,fillColor:3889282,fillIntensity:.3,fogColor:1252395,fogNearDensity:.0032,envIntensity:.16,exposure:1.05,interiorLights:1.65,skyStops:[[0,"#040812"],[.35,"#0b1529"],[.48,"#172844"],[.55,"#121b2c"],[1,"#090d14"]],cloudTint:[70,96,132],sunAz:4.1,sunElev:.65}];function Mh(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=(a,c)=>{let l=Math.imul(a,374761393)+Math.imul(c,668265263);return l=Math.imul(l^l>>>13,1274126177),((l^l>>>16)>>>0)/4294967296};return Oe.lerp(Oe.lerp(o(t,n),o(t+1,n),i),Oe.lerp(o(t,n+1),o(t+1,n+1),i),r)}function C_(s){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,512);for(let[h,u]of s.skyStops)r.addColorStop(h,u);i.fillStyle=r,i.fillRect(0,0,1024,512);let o=i.getImageData(0,0,1024,512),a=o.data,c=s.id==="night";for(let h=0;h<512/2;h++){let u=Math.PI*(.5-h/512),d=Math.sin(u),f=Math.cos(u)/(.1+d),m=Oe.smoothstep(d,.012,.14);for(let x=0;x<1024;x++){let g=2*Math.PI*x/1024,p=3.2*f*Math.cos(g)+6.4,v=3.2*f*Math.sin(g)+8.9,y=.53*Mh(p,v)+.26*Mh(p*2.12,v*2.12)+.14*Mh(p*4.5,v*4.5),_=(c?.35:.78)*m*Oe.smoothstep(y,.49,.7),b=Math.cos(g-s.sunAz)*Math.cos(u)*Math.cos(s.sunElev)+d*Math.sin(s.sunElev),A=c?Math.pow(Math.max(0,b),180)*.65:Math.pow(Math.max(0,b),22)*.36+Math.pow(Math.max(0,b),220)*.66+Math.pow(Math.max(0,b),8e3)*1.2,R=(h*1024+x)*4;for(let I=0;I<3;I++){let E=c?[120,155,220]:[142,107,80];a[R+I]=Math.min(255,Math.round(Oe.lerp(a[R+I],s.cloudTint[I],_)+A*E[I]))}}}i.putImageData(o,0,0);let l=new zr(n);return l.colorSpace=Tt,l.mapping=Gs,l}function I_(){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),i=n.createLinearGradient(0,0,0,512);i.addColorStop(0,"#010308"),i.addColorStop(.5,"#030816"),i.addColorStop(.56,"#143c7a"),i.addColorStop(.61,"#3c8be8"),i.addColorStop(.67,"#1d4468"),i.addColorStop(1,"#0c1c28"),n.fillStyle=i,n.fillRect(0,0,1024,512);let r=new zr(t);return r.colorSpace=Tt,r.mapping=Gs,r}function P_(){let s=new Ze;s.name="SDZ_LEO_Orbital_Station",s.position.set(0,Bi,0);let e=new Le({color:14212838,metalness:.62,roughness:.34}),t=new Le({color:2502459,metalness:.72,roughness:.42}),n=new Le({color:14262587,metalness:.85,roughness:.28}),i=new Le({color:1058900,metalness:.75,roughness:.22,emissive:596541,emissiveIntensity:.4}),r=new Le({color:3729663,emissive:2676479,emissiveIntensity:2.2,roughness:.2}),o=new Le({color:16755251,emissive:16746513,emissiveIntensity:1.9,roughness:.2}),a=new Z(new it(7,7,120,20),e);a.rotation.z=Math.PI/2,s.add(a);let c=new Z(new gn(14,24,18),e);s.add(c);let l=new Z(new ai(14.5,1.4,10,32),n);s.add(l);let h=new Ze,u=new Z(new ai(58,4.2,12,48),e);u.rotation.x=Math.PI/2,h.add(u);let d=new Z(new ai(53.5,.55,8,48),r);d.rotation.x=Math.PI/2,h.add(d);for(let b=0;b<4;b++){let A=b*Math.PI/2,R=new Z(new Ie(114,2.8,2.8),t);R.rotation.y=A,h.add(R)}s.add(h);for(let b of[-1,1])for(let A of[-1,1]){let R=new Z(new Ie(36,.6,18),i);R.position.set(b*44,0,A*24),s.add(R);let I=new Z(new it(.6,.6,22,8),t);I.rotation.x=Math.PI/2,I.position.set(b*44,0,A*12),s.add(I)}let f=[];for(let b=0;b<3;b++){let A=new Z(new ai(22,.7,8,32),b===2?o:r);A.position.set(0,-140-b*160,0),A.rotation.x=Math.PI/2,s.add(A),f.push(A)}let m=new Z(new nr(750,2600,48),new at({color:3901142,transparent:!0,opacity:.24,side:rt,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=-Bi+260,s.add(m);let x=new Float32Array(2400*3),g=new Float32Array(2400*3),p=994217,v=()=>(p=Math.imul(1664525,p)+1013904223>>>0,p/4294967296);for(let b=0;b<2400;b++){let A=v()*Math.PI*2,R=Math.acos(v()*.92-.12),I=1800+v()*1200;x[b*3]=I*Math.sin(R)*Math.cos(A),x[b*3+1]=I*Math.cos(R),x[b*3+2]=I*Math.sin(R)*Math.sin(A);let E=.72+v()*.28;g[b*3]=E,g[b*3+1]=E*(.94+v()*.06),g[b*3+2]=Math.min(1,E+.1)}let y=new At;y.setAttribute("position",new ot(x,3)),y.setAttribute("color",new ot(g,3));let _=new er(y,new ls({size:2.1,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1}));return s.add(_),{root:s,ringGroup:h,gates:f}}var pa=class{constructor(e,t,n=!1){this.scene=e,this.renderer=t,this.isMobile=n,this.presetIndex=0,this.skyCache=new Map,this.spaceTex=I_(),this.wetnessUniform={value:hr[0].wetness},this.inSpace=!1,this.hemi=new Qo(16771282,9405303,1.08),e.add(this.hemi),this.key=new hs(16762504,3.15),this.key.castShadow=!0;let i=Math.min(t.capabilities.maxTextureSize,n?2048:4096);this.key.shadow.mapSize.set(i,i),this.key.shadow.normalBias=.048,this.key.shadow.bias=-3e-5,e.add(this.key,this.key.target),this.fill=new hs(10139871,.48),this.fill.position.set(130,65,-95),e.add(this.fill),this.fog=new Go(14272438,.0022),e.fog=this.fog,this.interiorLights=[];let r=[{pos:je(133.5,107.84,3.6),color:16771527,dist:24,intensity:14},{pos:je(119,95.5,13.8),color:16054271,dist:20,intensity:11},{pos:je(154,249,5.2),color:16773332,dist:24,intensity:13},{pos:je(68,119.7,7.6),color:16774110,dist:28,intensity:14},{pos:je(176,353,2.9),color:16770244,dist:26,intensity:12},{pos:je(123,371,5.2),color:16766364,dist:32,intensity:10}];for(let o of r){let a=new Ni(o.color,o.intensity,o.dist,1.5);a.position.copy(o.pos),a.castShadow=!1,e.add(a),this.interiorLights.push({light:a,base:o.intensity})}this.station=P_(),this.station.root.visible=!1,e.add(this.station.root),this._lastFocus=new C(1e6,0,1e6),this._lastMode="",this.applyPreset(0)}get currentPreset(){return hr[this.presetIndex]}cyclePreset(){return this.applyPreset((this.presetIndex+1)%hr.length),this.currentPreset}applyPreset(e){this.presetIndex=(e%hr.length+hr.length)%hr.length;let t=this.currentPreset;if(this.skyCache.has(t.id)||this.skyCache.set(t.id,C_(t)),this.wetnessUniform.value=t.wetness,this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround),this.hemi.intensity=t.hemiIntensity,this.key.color.setHex(t.sunColor),this.key.intensity=t.sunIntensity,this.fill.color.setHex(t.fillColor),this.fill.intensity=t.fillIntensity,this.fog.color.setHex(t.fogColor),this.scene.environmentIntensity=t.envIntensity,this.renderer.toneMappingExposure=t.exposure,!this.inSpace){let n=this.skyCache.get(t.id);this.scene.background=n,this.scene.environment=n}for(let n of this.interiorLights)n.light.intensity=n.base*t.interiorLights,n.light.visible=t.interiorLights>.05;this._lastMode=""}update(e,t,n=!1){let i=this.currentPreset,r=e.y,o=r>ar,a=r>260;if(this.station.root.visible=a,a&&(this.station.ringGroup.rotation.y+=t*.14),r>Gr){let u=Oe.clamp((r-Gr)/(ar-Gr),0,1);if(this.fog.density=Oe.lerp(45e-5,15e-6,u),o!==this.inSpace){this.inSpace=o;let d=o?this.spaceTex:this.skyCache.get(i.id);this.scene.background=d,this.scene.environment=d}}else{if(this.inSpace){this.inSpace=!1;let u=this.skyCache.get(i.id);this.scene.background=u,this.scene.environment=u}this.fog.density=r>48?42e-5:i.fogNearDensity}let c=r<55?"near":"far",l=c==="near"?Math.round(e.x/10)*10:0,h=c==="near"?Math.round(e.z/10)*10:5;if(n||this._lastMode!==c||c==="near"&&(l!==this._lastFocus.x||h!==this._lastFocus.z)){this._lastMode=c,this._lastFocus.set(l,6,h);let u=c==="near"?this.isMobile?74:96:280;this.key.position.copy(this._lastFocus).addScaledVector(i.sunDir,620),this.key.target.position.copy(this._lastFocus),Object.assign(this.key.shadow.camera,{left:-u,right:u,top:u,bottom:-u,near:5,far:1350}),this.key.shadow.normalBias=c==="near"?.045:.12,this.key.shadow.bias=c==="near"?-3e-5:-8e-5,this.key.shadow.camera.updateProjectionMatrix(),this.key.target.updateMatrixWorld(),this.renderer.shadowMap.needsUpdate=!0}}};var ki=new we,Vi=new C,Gi=new Qt,Wi=new C,L_=new C(0,1,0),ma=new C,Eh=new Ae,ga=class{constructor(e){this.scene=e;let t=new Ie(.032,.032,1),n=new at({color:16770206});this.tracers=new mn(t,n,128),this.tracers.frustumCulled=!1,this.tracers.count=0,this.tracerItems=[],e.add(this.tracers);let i=new Ie(.09,.09,.09),r=new at({color:16777215});this.sparks=new mn(i,r,256),this.sparks.frustumCulled=!1,this.sparks.count=0,this.sparkItems=[],e.add(this.sparks);let o=new Ie(.16,.16,.16),a=new Le({color:16777215,emissive:2282478,emissiveIntensity:2.2,roughness:.25,metalness:.4});this.voxels=new mn(o,a,320),this.voxels.frustumCulled=!1,this.voxels.count=0,this.voxelItems=[],e.add(this.voxels);let c=new Ko(1,1),l=new Le({color:14213091,roughness:.96,transparent:!0,opacity:.68,depthWrite:!1});this.smokes=new mn(c,l,48),this.smokes.frustumCulled=!1,this.smokes.count=0,this.smokeItems=[],e.add(this.smokes),this.flashLight=new Ni(16758876,0,14,2),e.add(this.flashLight),this.flashTimer=0}spawnMuzzleFlash(e){this.flashLight.position.copy(e),this.flashLight.intensity=18,this.flashTimer=.045}spawnTracer(e,t,n=16770206){this.tracerItems.length>=128&&this.tracerItems.shift(),this.tracerItems.push({ax:e.x,ay:e.y,az:e.z,bx:t.x,by:t.y,bz:t.z,color:n,life:.09,maxLife:.09})}spawnImpact(e,t,n="stone"){let i=n==="water"?13430527:n==="metal"||n==="armor"?16759603:n==="shield"?3729663:n==="grass"?8096850:n==="wood"?10712140:14077890,r=n==="shield"||n==="armor"?10:7;for(let o=0;o<r;o++){this.sparkItems.length>=256&&this.sparkItems.shift();let a=n==="water"?2.4:3.2;this.sparkItems.push({x:e.x,y:e.y,z:e.z,vx:t.x*3.5+(Math.random()-.5)*a,vy:Math.max(1.2,t.y*3.8+Math.random()*2.8),vz:t.z*3.5+(Math.random()-.5)*a,scale:n==="water"?1.5:.9+Math.random()*.7,color:i,life:.35+Math.random()*.25,maxLife:.6})}}spawnExplosion(e,t=6){this.flashLight.position.copy(e),this.flashLight.intensity=42,this.flashTimer=.14;for(let n=0;n<28;n++){this.sparkItems.length>=256&&this.sparkItems.shift();let i=Math.random()*Math.PI*2,r=4+Math.random()*(t*1.8);this.sparkItems.push({x:e.x,y:e.y+.3,z:e.z,vx:Math.cos(i)*r,vy:3.5+Math.random()*7.5,vz:Math.sin(i)*r,scale:1.6+Math.random()*1.8,color:n%3===0?3729663:16751416,life:.55+Math.random()*.35,maxLife:.9})}}spawnDigitalDeconstruct(e,t=3729663){for(let n=0;n<36;n++){this.voxelItems.length>=320&&this.voxelItems.shift();let i=(Math.random()-.5)*.65,r=Math.random()*1.65,o=(Math.random()-.5)*.65;this.voxelItems.push({x:e.x+i,y:e.y+r,z:e.z+o,vx:i*2.2+(Math.random()-.5)*1.2,vy:1.4+Math.random()*2.6,vz:o*2.2+(Math.random()-.5)*1.2,spin:(Math.random()-.5)*6,rot:Math.random()*6.28,color:n%4===0?16765286:t,life:1.15+Math.random()*.45,maxLife:1.6})}}spawnSmokeCloud(e,t=12){for(let n=0;n<8;n++){this.smokeItems.length>=48&&this.smokeItems.shift();let i=n/8*Math.PI*2,r=n===0?0:1.4+Math.random()*1.6;this.smokeItems.push({x:e.x+Math.cos(i)*r,y:e.y+1.1+Math.random()*1.4,z:e.z+Math.sin(i)*r,baseRadius:2.2+Math.random()*1.3,life:t,maxLife:t})}}isInsideSmoke(e){for(let t=0;t<this.smokeItems.length;t++){let n=this.smokeItems[t],i=e.x-n.x,r=e.z-n.z;if(i*i+r*r<(n.baseRadius+1.2)**2)return!0}return!1}update(e){this.flashTimer>0&&(this.flashTimer-=e,this.flashTimer<=0&&(this.flashLight.intensity=0));let t=0;for(let o=this.tracerItems.length-1;o>=0;o--){let a=this.tracerItems[o];if(a.life-=e,a.life<=0){this.tracerItems.splice(o,1);continue}ma.set(a.bx-a.ax,a.by-a.ay,a.bz-a.az);let c=Math.max(.2,Math.min(18,ma.length()));ma.normalize(),Vi.set((a.ax+a.bx)*.5,(a.ay+a.by)*.5,(a.az+a.bz)*.5),Gi.setFromUnitVectors(new C(0,0,1),ma);let l=a.life/a.maxLife;Wi.set(l,l,c),ki.compose(Vi,Gi,Wi),this.tracers.setMatrixAt(t,ki),this.tracers.setColorAt(t,Eh.setHex(a.color)),t++}this.tracers.count=t,t>0&&(this.tracers.instanceMatrix.needsUpdate=!0,this.tracers.instanceColor&&(this.tracers.instanceColor.needsUpdate=!0));let n=0;for(let o=this.sparkItems.length-1;o>=0;o--){let a=this.sparkItems[o];if(a.life-=e,a.life<=0){this.sparkItems.splice(o,1);continue}a.vy-=11.5*e,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e;let c=a.life/a.maxLife*a.scale;Vi.set(a.x,a.y,a.z),Gi.identity(),Wi.set(c,c,c),ki.compose(Vi,Gi,Wi),this.sparks.setMatrixAt(n,ki),this.sparks.setColorAt(n,Eh.setHex(a.color)),n++}this.sparks.count=n,n>0&&(this.sparks.instanceMatrix.needsUpdate=!0,this.sparks.instanceColor&&(this.sparks.instanceColor.needsUpdate=!0));let i=0;for(let o=this.voxelItems.length-1;o>=0;o--){let a=this.voxelItems[o];if(a.life-=e,a.life<=0){this.voxelItems.splice(o,1);continue}a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.vx*=.96,a.vz*=.96,a.rot+=a.spin*e;let c=Math.max(.02,a.life/a.maxLife);Vi.set(a.x,a.y,a.z),Gi.setFromAxisAngle(L_,a.rot),Wi.set(c,c,c),ki.compose(Vi,Gi,Wi),this.voxels.setMatrixAt(i,ki),this.voxels.setColorAt(i,Eh.setHex(a.color)),i++}this.voxels.count=i,i>0&&(this.voxels.instanceMatrix.needsUpdate=!0,this.voxels.instanceColor&&(this.voxels.instanceColor.needsUpdate=!0));let r=0;for(let o=this.smokeItems.length-1;o>=0;o--){let a=this.smokeItems[o];if(a.life-=e,a.life<=0){this.smokeItems.splice(o,1);continue}let c=a.maxLife-a.life,l=Math.min(1,c*1.4),h=Math.min(1,a.life*.5),u=a.baseRadius*l*h;Vi.set(a.x,a.y+c*.08,a.z),Gi.identity(),Wi.set(u,u*.85,u),ki.compose(Vi,Gi,Wi),this.smokes.setMatrixAt(r,ki),r++}this.smokes.count=r,r>0&&(this.smokes.instanceMatrix.needsUpdate=!0)}};var xa=class{constructor(){this.ctx=null,this.noiseBuf=null,this.muted=!1,this.masterGain=null}unlock(){if(!this.muted){if(!this.ctx&&typeof window<"u"&&(window.AudioContext||window.webkitAudioContext)){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.42,this.masterGain.connect(this.ctx.destination);let t=Math.round(this.ctx.sampleRate*.45);this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);let n=this.noiseBuf.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}}setMuted(e){this.muted=!!e,this.masterGain&&(this.masterGain.gain.value=this.muted?0:.42)}playGunshot(e,t=!1,n=0){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let i=Math.max(.04,1/(1+n*.035)),r=this.ctx.currentTime,o={qbz191:{freq:1050,punch:140,dur:.14,gain:.55},akm:{freq:720,punch:95,dur:.19,gain:.68},awm:{freq:520,punch:68,dur:.34,gain:.85},s12k:{freq:620,punch:80,dur:.24,gain:.78},mp5k:{freq:1450,punch:185,dur:.095,gain:.44}},a=o[e]||o.qbz191,c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;let l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(a.freq*(t?1.18:1),r),l.Q.value=t?1.4:.85;let h=this.ctx.createGain();h.gain.setValueAtTime(.001,r),h.gain.exponentialRampToValueAtTime(a.gain*i,r+.004),h.gain.exponentialRampToValueAtTime(1e-4,r+a.dur*(t?1.45:1)),c.connect(l).connect(h).connect(this.masterGain),c.start(r),c.stop(r+a.dur*1.6);let u=this.ctx.createOscillator();u.type="triangle",u.frequency.setValueAtTime(a.punch,r),u.frequency.exponentialRampToValueAtTime(28,r+.09);let d=this.ctx.createGain();d.gain.setValueAtTime(a.gain*.72*i,r),d.gain.exponentialRampToValueAtTime(1e-4,r+.11),u.connect(d).connect(this.masterGain),u.start(r),u.stop(r+.12)}playHitConfirm(e=!1,t=!1){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i=this.ctx.createOscillator();i.type=e?"sine":"triangle",i.frequency.setValueAtTime(e?1680:980,n),i.frequency.exponentialRampToValueAtTime(e?2350:620,n+.07);let r=this.ctx.createGain();if(r.gain.setValueAtTime(.28,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.085),i.connect(r).connect(this.masterGain),i.start(n),i.stop(n+.09),t){let o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(880,n+.05),o.frequency.setValueAtTime(1320,n+.11);let a=this.ctx.createGain();a.gain.setValueAtTime(.22,n+.05),a.gain.exponentialRampToValueAtTime(1e-4,n+.28),o.connect(a).connect(this.masterGain),o.start(n+.05),o.stop(n+.29)}}playExplosion(e=0){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let t=Math.max(.08,1/(1+e*.025)),n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(420,n),r.frequency.exponentialRampToValueAtTime(65,n+.42);let o=this.ctx.createGain();o.gain.setValueAtTime(.9*t,n),o.gain.exponentialRampToValueAtTime(1e-4,n+.45),i.connect(r).connect(o).connect(this.masterGain),i.start(n),i.stop(n+.46)}playFootstep(e="stone",t=4){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;let r=this.ctx.createBiquadFilter();r.type="lowpass";let o=e==="water"?2100:e==="grass"?1400:e==="wood"?880:620;r.frequency.value=o+Math.random()*180;let a=this.ctx.createGain(),c=Math.min(.18,.055*(t/3.5));a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(c,n+.008),a.gain.exponentialRampToValueAtTime(1e-4,n+.11),i.connect(r).connect(a).connect(this.masterGain),i.start(n),i.stop(n+.12)}playReload(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime;for(let[t,n]of[[0,620],[.24,920]]){let i=this.ctx.createOscillator();i.type="square",i.frequency.setValueAtTime(n,e+t);let r=this.ctx.createGain();r.gain.setValueAtTime(.08,e+t),r.gain.exponentialRampToValueAtTime(1e-4,e+t+.045),i.connect(r).connect(this.masterGain),i.start(e+t),i.stop(e+t+.05)}}};var Xi={qbz191:{id:"qbz191",slot:1,name:"QBZ-191 \u7A81\u51FB\u6B65\u67AA",caliber:"5.56\xD745mm",category:"AR",damage:41,headMult:2.35,rpm:750,magSize:30,reserveMax:180,reloadTime:1.9,muzzleVel:880,gravityScale:1,spreadHip:.022,spreadAds:.0022,recoilPitch:.0155,recoilYaw:.0045,auto:!0,optic:"4x",adsFov:32,pellets:1,bodyColor:2764597,accentColor:4541780},akm:{id:"akm",slot:2,name:"AKM \u91CD\u578B\u7A81\u51FB\u6B65\u67AA",caliber:"7.62\xD739mm",category:"AR",damage:49,headMult:2.35,rpm:600,magSize:30,reserveMax:150,reloadTime:2.25,muzzleVel:715,gravityScale:1.15,spreadHip:.028,spreadAds:.0032,recoilPitch:.0235,recoilYaw:.0082,auto:!0,optic:"reddot",adsFov:52,pellets:1,bodyColor:2500136,accentColor:8145451},awm:{id:"awm",slot:3,name:"AWM \u6813\u52A8\u72D9\u51FB\u6B65\u67AA",caliber:".300 Win Mag",category:"SR",damage:108,headMult:2.5,rpm:38,magSize:5,reserveMax:30,reloadTime:2.8,muzzleVel:960,gravityScale:.9,spreadHip:.055,spreadAds:3e-4,recoilPitch:.052,recoilYaw:.006,auto:!1,optic:"8x",adsFov:14,pellets:1,bodyColor:4345145,accentColor:1974822},s12k:{id:"s12k",slot:4,name:"S12K \u6218\u672F\u9730\u5F39\u67AA",caliber:"12 Gauge",category:"SG",damage:22,headMult:1.65,rpm:240,magSize:8,reserveMax:48,reloadTime:2.35,muzzleVel:420,gravityScale:1.4,spreadHip:.058,spreadAds:.036,recoilPitch:.044,recoilYaw:.014,auto:!1,optic:"holo",adsFov:56,pellets:9,bodyColor:2237737,accentColor:3883078},mp5k:{id:"mp5k",slot:5,name:"MP5K \u51B2\u950B\u67AA",caliber:"9\xD719mm",category:"SMG",damage:31,headMult:2,rpm:900,magSize:35,reserveMax:210,reloadTime:1.6,muzzleVel:480,gravityScale:1.25,spreadHip:.015,spreadAds:.0038,recoilPitch:.0105,recoilYaw:.0052,auto:!0,optic:"holo",adsFov:54,pellets:1,bodyColor:2040616,accentColor:3752266}},ya=Object.values(Xi),Sh=[{id:"frag",name:"\u8109\u51B2\u7834\u7247\u96F7",color:16749624,fuse:2.3,radius:9.5,damage:115},{id:"smoke",name:"\u4F53\u79EF\u70DF\u96FE\u5F39",color:10467527,fuse:1.6,radius:6.5,damage:0},{id:"stun",name:"\u6218\u672F\u9707\u7206\u5F39",color:4581119,fuse:1.5,radius:8.5,damage:22}];function _a(s){let e=Xi[s]||Xi.qbz191,t=new Ze,n=new Le({color:e.bodyColor,metalness:.68,roughness:.36}),i=new Le({color:e.accentColor,metalness:.25,roughness:.58}),r=new Le({color:1711392,metalness:.82,roughness:.28}),o=new Le({color:3725823,emissive:1413045,emissiveIntensity:.7,roughness:.12,metalness:.2}),a=e.id==="awm",c=e.id==="mp5k",l=a?.56:c?.28:.42,h=a?.52:c?.16:.32,u=new Z(new Ie(.056,.088,l),n);u.position.set(0,0,0),t.add(u);let d=new Z(new Ie(.052,.068,h*.72),i);d.position.set(0,.006,-l*.5-h*.3),t.add(d);let f=new Z(new it(.011,.013,h,8),r);f.rotation.x=Math.PI/2,f.position.set(0,.018,-l*.5-h*.55),t.add(f);let m=new Z(new it(.017,.016,.055,8),r);m.rotation.x=Math.PI/2,m.position.set(0,.018,-l*.5-h-.02),t.add(m);let x=new Z(new Ie(.046,.095,c?.16:.24),i);x.position.set(0,-.018,l*.5+(c?.07:.11)),t.add(x);let g=new Z(new Ie(.036,.11,.048),r);g.position.set(0,-.078,l*.24),g.rotation.x=.28,t.add(g);let p=a?.09:e.id==="s12k"?.18:.165,v=new Z(new Ie(.032,p,.062),e.id==="akm"?i:r);if(v.position.set(0,-.095,-.05),v.rotation.x=e.id==="akm"?-.22:-.08,t.add(v),a||e.optic==="4x"){let y=a?.3:.16,_=new Z(new it(.024,.021,y,12),r);_.rotation.x=Math.PI/2,_.position.set(0,.072,-.03),t.add(_);let b=new Z(new oi(.02,10),o);b.position.set(0,.072,-.03+y*.505),t.add(b)}else{let y=new Z(new Ie(.044,.012,.072),r);y.position.set(0,.048,-.02),t.add(y);for(let R of[-.019,.019]){let I=new Z(new Ie(.005,.036,.056),r);I.position.set(R,.071,-.02),t.add(I)}let _=new Z(new Ie(.044,.005,.056),r);_.position.set(0,.09,-.02),t.add(_);let b=new Z(new Wn(.034,.032),new at({color:6477567,transparent:!0,opacity:.14,side:rt,depthWrite:!1}));b.position.set(0,.071,-.02),t.add(b);let A=new Z(new oi(.0028,10),new at({color:16722731,side:rt}));A.position.set(0,.071,-.022),t.add(A)}return t.userData.muzzleZ=-l*.5-h-.05,t}var qi=class{constructor(e={}){this.team=e.team||"alpha",this.role=e.role||"operator",this.scale=this.role==="juggernaut"?1.38:this.role==="pouncer"?.94:1,this.root=new Ze,this.root.scale.setScalar(this.scale);let t=this._palette(),n=new Le({color:t.armor,roughness:.54,metalness:.28}),i=new Le({color:t.cloth,roughness:.82,metalness:.06}),r=new Le({color:1777444,roughness:.55,metalness:.45}),o=new Le({color:t.visor,emissive:t.visor,emissiveIntensity:this.team==="synth"?1.8:.75,roughness:.16,metalness:.65});this.hips=new Ze,this.hips.position.y=.92,this.root.add(this.hips);let a=new Z(new Ie(.32,.16,.21),i);this.hips.add(a),this.torsoPivot=new Ze,this.torsoPivot.position.y=.08,this.hips.add(this.torsoPivot);let c=new Z(new it(.185,.16,.46,10),i);c.scale.set(1.08,1,.68),c.position.y=.24,c.castShadow=!0,this.torsoPivot.add(c);let l=new Z(new Ie(.36,.34,.25),n);l.position.set(0,.26,0),this.torsoPivot.add(l);for(let v=-1;v<=1;v++){let y=new Z(new Ie(.075,.12,.055),r);y.position.set(v*.095,.18,-.14),this.torsoPivot.add(y)}let h=new Z(new Ie(.14,.045,.265),o);h.position.set(0,.34,0),this.torsoPivot.add(h);let u=new Z(new Ie(.25,.3,.12),n);u.position.set(0,.25,.16),this.torsoPivot.add(u);let d=new Z(new it(.006,.008,.36,5),r);d.position.set(.1,.5,.17),this.torsoPivot.add(d),this.headPivot=new Ze,this.headPivot.position.set(0,.5,0),this.torsoPivot.add(this.headPivot);let f=new Z(new gn(.115,12,10),r);f.position.y=.12,this.headPivot.add(f);let m=new Z(new gn(.132,12,10,0,Math.PI*2,0,Math.PI*.62),n);m.position.y=.135,m.castShadow=!0,this.headPivot.add(m);let x=new Z(new Ie(.18,.068,.09),o);x.position.set(0,.125,-.09),this.headPivot.add(x),this.leftArm=this._buildLimb(.1,.56,i,n,-.25,.42),this.rightArm=this._buildLimb(.1,.56,i,n,.25,.42),this.torsoPivot.add(this.leftArm,this.rightArm),this.weaponMount=new Ze,this.weaponMount.position.set(-.04,-.42,-.2),this.rightArm.add(this.weaponMount),this.weaponMesh=null,this.weaponId=null,this.leftLeg=this._buildLeg(i,r,-.105),this.rightLeg=this._buildLeg(i,r,.105),this.hips.add(this.leftLeg,this.rightLeg),this.chute=new Ze,this.chute.visible=!1;let g=new Z(new gn(2.6,16,8,0,Math.PI*2,0,Math.PI*.42),new Le({color:t.chute,roughness:.75,side:rt}));g.scale.set(1.35,.65,.85),g.position.y=3.8,this.chute.add(g);for(let v of[-1.4,1.4])for(let y of[-.7,.7]){let _=new Z(new it(.01,.01,3,4),r);_.position.set(v*.5,2.3,y*.4),_.rotation.z=v*.26,_.rotation.x=-y*.14,this.chute.add(_)}this.root.add(this.chute);let p=new Z(new oi(.42,16),new at({color:0,transparent:!0,opacity:.34,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.025,this.root.add(p),this.shadowDisc=p,this.team!=="synth"&&this.setWeapon(e.weaponId||"qbz191"),this.phase=Math.random()*6.28}_palette(){return this.team==="synth"?this.role==="juggernaut"?{armor:4534324,cloth:2498594,visor:16726818,chute:3355443}:this.role==="pouncer"?{armor:4340308,cloth:2367536,visor:13122559,chute:3355443}:this.role==="disruptor"?{armor:3493176,cloth:2042657,visor:6750003,chute:3355443}:{armor:5392450,cloth:2959654,visor:16735787,chute:3355443}:this.team==="bravo"?{armor:9404003,cloth:5656129,visor:16755243,chute:12745528}:{armor:6583394,cloth:3951449,visor:3729663,chute:2975882}}_buildLimb(e,t,n,i,r,o){let a=new Ze;a.position.set(r,o,0);let c=new Z(new gn(e*.65,8,8),i);a.add(c);let l=new Z(new it(e*.54,e*.42,t*.92,8),n);return l.position.y=-t*.46,l.castShadow=!0,a.add(l),a}_buildLeg(e,t,n){let i=new Ze;i.position.set(n,-.04,0);let r=new Z(new it(.082,.058,.78,8),e);r.position.y=-.4,r.castShadow=!0,i.add(r);let o=new Z(new Ie(.11,.11,.12),t);o.position.set(0,-.42,-.03),i.add(o);let a=new Z(new Ie(.125,.13,.23),t);return a.position.set(0,-.82,-.035),i.add(a),i}setWeapon(e){this.weaponId!==e&&(this.weaponMesh&&this.weaponMount.remove(this.weaponMesh),this.weaponId=e,this.weaponMesh=_a(e),this.weaponMount.add(this.weaponMesh))}updateAnimation(e,t){let n=t.speed||0,i=!!t.crouch,r=t.lean||0,o=t.pitch||0,a=!!t.seated,c=!!t.parachute,l=!!t.downed;if(this.chute.visible=c,this.shadowDisc.visible=!a&&!c,a){this.hips.position.y=.62,this.torsoPivot.rotation.set(.08,0,0),this.leftLeg.rotation.x=-1.35,this.rightLeg.rotation.x=-1.35,this.leftArm.rotation.set(-.95,0,.15),this.rightArm.rotation.set(-.95,0,-.15);return}if(l){this.hips.position.y=.34,this.torsoPivot.rotation.set(-.7,0,.2),this.leftLeg.rotation.x=.9,this.rightLeg.rotation.x=.7,this.leftArm.rotation.set(-.5,0,.4),this.rightArm.rotation.set(-.5,0,-.4);return}this.phase+=e*(n>.3?Math.min(13,3.2+n*1.45):2);let h=Math.min(1,n/5.5),u=Math.sin(this.phase)*.78*h;if(this.hips.position.y=i?.64:.92+Math.abs(Math.cos(this.phase))*.035*h,this.torsoPivot.rotation.z=Oe.lerp(this.torsoPivot.rotation.z,-r*.28,Math.min(1,e*12)),this.torsoPivot.rotation.x=i?.22:h*.09,this.headPivot.rotation.x=Oe.clamp(o*.65,-.6,.6),this.leftLeg.rotation.x=c?.25:u,this.rightLeg.rotation.x=c?-.15:-u,this.team==="synth")this.leftArm.rotation.set(-.9+u*.6,0,.18),this.rightArm.rotation.set(-.9-u*.6,0,-.18);else{let d=Oe.clamp(o,-.85,.85);this.rightArm.rotation.set(-1.35+d,0,-.06),this.leftArm.rotation.set(-1.25+d,.38,.16)}}};var Fn=new C,pi=new C,va=new C,rf={point:new C,normal:new C,distance:0,role:"stone"},Ma=class{constructor(e,t,n,i,r,o){this.scene=e,this.camera=t,this.collider=n,this.vfx=i,this.audio=r,this.pond=o,this.inventory={};for(let a of ya)this.inventory[a.id]={ammo:a.magSize,reserve:a.reserveMax,auto:a.auto};this.activeId="qbz191",this.throwableIdx=0,this.throwableCounts={frag:3,smoke:3,stun:2},this.medkits=3,this.fireCooldown=0,this.reloading=!1,this.reloadTimer=0,this.recoilPitch=0,this.recoilYaw=0,this.spreadBloom=0,this.projectiles=[],this.grenades=[],this.viewModelPivot=new Ze,this.viewModelPivot.position.set(.22,-.22,-.42),this.camera.add(this.viewModelPivot),this.viewMesh=null,this.kickZ=0,this.equip("qbz191")}get activeDef(){return Xi[this.activeId]}get activeState(){return this.inventory[this.activeId]}get activeThrowable(){return Sh[this.throwableIdx]}equip(e){Xi[e]&&(this.activeId=e,this.reloading=!1,this.reloadTimer=0,this.viewMesh&&this.viewModelPivot.remove(this.viewMesh),this.viewMesh=_a(e),this.viewModelPivot.add(this.viewMesh))}equipSlot(e){let t=ya.find(n=>n.slot===e);t&&this.equip(t.id)}toggleFireMode(){return this.activeDef.auto?(this.activeState.auto=!this.activeState.auto,this.activeState.auto):!1}cycleThrowable(){return this.throwableIdx=(this.throwableIdx+1)%Sh.length,this.activeThrowable}startReload(){let e=this.activeDef,t=this.activeState;return this.reloading||t.ammo>=e.magSize||t.reserve<=0?!1:(this.reloading=!0,this.reloadTimer=e.reloadTime,this.audio?.playReload(),!0)}resupplyAll(){for(let e of ya)this.inventory[e.id].ammo=e.magSize,this.inventory[e.id].reserve=e.reserveMax;this.throwableCounts.frag=Math.max(this.throwableCounts.frag,3),this.throwableCounts.smoke=Math.max(this.throwableCounts.smoke,3),this.throwableCounts.stun=Math.max(this.throwableCounts.stun,2),this.medkits=Math.max(this.medkits,3)}fire(e,t,n={}){let i=this.activeDef,r=this.activeState;if(this.fireCooldown>0||this.reloading)return null;if(r.ammo<=0)return this.startReload(),null;r.ammo--,this.fireCooldown=60/i.rpm;let o=!!n.ads,a=(o?i.spreadAds:i.spreadHip)+this.spreadBloom,c=i.pellets||1,l=[];for(let m=0;m<c;m++){let x=(Math.random()-.5)*a*2,g=(Math.random()-.5)*a*2,p=(Math.random()-.5)*a*2,v=t.clone().add(new C(x,g,p)).normalize(),y={ownerId:n.ownerId||"local",team:n.team||"alpha",weaponId:i.id,damage:i.damage,headMult:i.headMult,gravity:9.81*i.gravityScale,pos:e.clone(),vel:v.multiplyScalar(i.muzzleVel),life:2.2};this.projectiles.push(y),l.push(y)}let h=o?.72:1,u=i.recoilPitch*h,d=(Math.random()-.42)*i.recoilYaw*2*h;this.recoilPitch+=u,this.recoilYaw+=d,this.spreadBloom=Math.min(.06,this.spreadBloom+(o?.0025:.008)),this.kickZ=Math.min(.09,this.kickZ+.045),this.vfx?.spawnMuzzleFlash(e);let f=!!Wr(e.x,e.y,e.z);return this.audio?.playGunshot(i.id,f,0),{weaponId:i.id,pitchKick:u,yawKick:d,origin:e.clone(),dir:t.clone(),ammoLeft:r.ammo}}spawnExternalShot(e,t,n,i,r,o){let a=Xi[n]||Xi.qbz191,c=r.clone().normalize();if(this.projectiles.push({ownerId:e,team:t,weaponId:a.id,damage:a.damage*(t==="alpha"?.85:.42),headMult:a.headMult,gravity:9.81*a.gravityScale,pos:i.clone(),vel:c.multiplyScalar(a.muzzleVel*.78),life:1.8}),this.vfx?.spawnMuzzleFlash(i),o){let l=i.distanceTo(o);l<140&&this.audio?.playGunshot(a.id,!!Wr(i.x,i.y,i.z),l)}}throwGrenade(e,t,n="local",i="alpha"){let r=this.activeThrowable;if((this.throwableCounts[r.id]||0)<=0)return null;this.throwableCounts[r.id]--;let o=new Z(new it(.055,.055,.14,10),new Le({color:r.color,metalness:.4,roughness:.4,emissive:r.color,emissiveIntensity:.35}));o.position.copy(e),this.scene.add(o);let a=t.clone().normalize().multiplyScalar(21.5);a.y+=5.2;let c={def:r,ownerId:n,team:i,pos:e.clone(),vel:a,fuse:r.fuse,mesh:o};return this.grenades.push(c),c}updateViewModel(e,t,n,i,r,o){let a=this.activeDef,c=n&&(a.optic==="4x"||a.optic==="8x");if(this.viewModelPivot.visible=t&&!o&&!c,!this.viewModelPivot.visible)return;this.kickZ=Oe.lerp(this.kickZ,0,Math.min(1,e*16));let l=n?0:.21,h=n?-.115:-.22,u=(n?-.31:-.42)+this.kickZ,d=i?Math.sin(performance.now()*.011)*(n?.0025:.009)*Math.min(1,r/5):0;this.viewModelPivot.position.x=Oe.lerp(this.viewModelPivot.position.x,l+d,Math.min(1,e*15)),this.viewModelPivot.position.y=Oe.lerp(this.viewModelPivot.position.y,h+Math.abs(d)*.6,Math.min(1,e*15)),this.viewModelPivot.position.z=Oe.lerp(this.viewModelPivot.position.z,u,Math.min(1,e*20)),this.viewModelPivot.rotation.x=this.kickZ*2.2}update(e,t,n,i){if(this.fireCooldown>0&&(this.fireCooldown=Math.max(0,this.fireCooldown-e)),this.spreadBloom=Math.max(0,this.spreadBloom-e*.055),this.recoilPitch=Oe.lerp(this.recoilPitch,0,Math.min(1,e*10)),this.recoilYaw=Oe.lerp(this.recoilYaw,0,Math.min(1,e*10)),this.reloading&&(this.reloadTimer-=e,this.reloadTimer<=0)){let r=this.activeDef,o=this.activeState,a=r.magSize-o.ammo,c=Math.min(a,o.reserve);o.ammo+=c,o.reserve-=c,this.reloading=!1}for(let r=this.projectiles.length-1;r>=0;r--){let o=this.projectiles[r];if(o.life-=e,o.life<=0){this.projectiles.splice(r,1);continue}Fn.copy(o.pos),o.vel.y-=o.gravity*e,va.copy(o.vel).multiplyScalar(e);let a=va.length();if(a<1e-5)continue;pi.copy(va).divideScalar(a);let c=this.collider.raycastWorld(Fn,pi,a,rf),l=c?c.distance:a,h=null,u="torso",d=l;if(t)for(let f=0;f<t.length;f++){let m=t[f];if(!m.alive||m.id===o.ownerId||m.team===o.team&&o.team!=="ffa")continue;let x=m.scale||1,g=.44*x,p=m.pos.y,v=p+(m.crouch?1.25:1.78)*x,y=m.pos.x-Fn.x,_=m.pos.z-Fn.z,b=y*pi.x+_*pi.z;if(b<0||b>d)continue;let A=Fn.x+pi.x*b,R=Fn.y+pi.y*b,I=Fn.z+pi.z*b;Math.hypot(A-m.pos.x,I-m.pos.z)<=g&&R>=p&&R<=v&&(d=b,h=m,u=R>=p+(m.crouch?.92:1.38)*x?"head":R<p+.72*x?"limb":"torso")}if(h){let f=Fn.clone().addScaledVector(pi,d);this.vfx?.spawnTracer(Fn,f,o.team==="alpha"?16770206:16743239),this.vfx?.spawnImpact(f,pi.clone().negate(),u==="head"?"shield":"armor"),n&&n({attackerId:o.ownerId,attackerTeam:o.team,target:h,weaponId:o.weaponId,zone:u,rawDamage:o.damage*(u==="head"?o.headMult:u==="limb"?.68:1),point:f}),this.projectiles.splice(r,1)}else c?(this.vfx?.spawnTracer(Fn,c.point,o.team==="alpha"?16770206:16743239),this.vfx?.spawnImpact(c.point,c.normal,c.role),c.role==="water"&&this.pond?.addRipple(c.point.x,c.point.z,.7),this.projectiles.splice(r,1)):(o.pos.add(va),Math.random()<.55&&this.vfx?.spawnTracer(Fn,o.pos,o.team==="alpha"?16770206:16743239))}for(let r=this.grenades.length-1;r>=0;r--){let o=this.grenades[r];o.fuse-=e,o.vel.y-=9.81*e;let a=o.vel.clone().multiplyScalar(e),c=a.length();if(c>1e-4){let l=this.collider.raycastWorld(o.pos,a.clone().divideScalar(c),c+.08,rf);if(l){o.pos.copy(l.point).addScaledVector(l.normal,.08);let h=o.vel.dot(l.normal);o.vel.addScaledVector(l.normal,-1.55*h),o.vel.multiplyScalar(.68)}else o.pos.add(a)}o.mesh.position.copy(o.pos),o.mesh.rotation.x+=e*7,o.fuse<=0&&(this.scene.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),o.def.id==="smoke"?this.vfx?.spawnSmokeCloud(o.pos,14):(this.vfx?.spawnExplosion(o.pos,o.def.radius),this.audio?.playExplosion(o.pos.distanceTo(this.camera.position)),i&&i(o)),this.grenades.splice(r,1))}}};var of={suv:{domain:"ground",name:"\u731B\u58EB CTV 4\xD74 \u6218\u672F\u7A81\u51FB\u8F66",maxSpeed:31,accel:16,turnRate:2.15,hp:650,camDist:7.4,camHeight:2.8},coupe:{domain:"ground",name:"\u730E\u5F71 GT \u9AD8\u901F\u5DE1\u903B\u8F7F\u8DD1",maxSpeed:42,accel:22,turnRate:2.45,hp:450,camDist:6.8,camHeight:2.3},boat:{domain:"water",name:"\u86DF\u9F99 RIB \u781A\u6C60\u6218\u672F\u5FEB\u8247",maxSpeed:24,accel:13,turnRate:1.95,hp:420,camDist:8.2,camHeight:3},heli:{domain:"air",name:"\u8702\u9E1F MH-6 \u8F7B\u578B\u6218\u672F\u76F4\u5347\u673A",maxSpeed:48,accel:22,turnRate:1.9,hp:580,camDist:11.5,camHeight:4},vtol:{domain:"air",name:"\u82CD\u7A79 VTOL \u5782\u76F4\u8D77\u964D\u6218\u673A",maxSpeed:88,accel:42,turnRate:2.1,hp:720,camDist:14,camHeight:4.5},shuttle:{domain:"space",name:"\u5929\u68AD SSTO \u7A7A\u5929\u8F68\u9053\u7A7F\u68AD\u673A",maxSpeed:260,accel:120,turnRate:1.65,hp:1200,camDist:18.5,camHeight:5.8}};function D_(s){let e=new Ze,t=s==="suv"?3884091:s==="coupe"?2503234:s==="boat"?3621194:s==="heli"?2962490:s==="vtol"?4936540:15001838,n=new Le({color:t,metalness:s==="coupe"||s==="shuttle"?.58:.35,roughness:s==="coupe"?.24:.42}),i=new Le({color:1580064,metalness:.65,roughness:.48}),r=new Le({color:1447705,roughness:.86,metalness:.05}),o=new Le({color:1913149,metalness:.35,roughness:.14,transparent:!0,opacity:.72}),a=new Le({color:16774619,emissive:16771509,emissiveIntensity:2.4}),c=new Le({color:16722731,emissive:16719390,emissiveIntensity:2}),l=new at({color:4909311,transparent:!0,opacity:.82}),h={wheels:[],frontWheels:[],rotors:[],plumes:[],headlight:null};if(s==="suv"||s==="coupe"){let u=s==="suv",d=u?2.15:1.98,f=u?4.65:4.45,m=u?.92:.66,x=new Z(new Ie(d,m,f),n);x.position.y=u?.86:.62,x.castShadow=!0,x.receiveShadow=!0,e.add(x);let g=new Z(new Ie(d*.88,u?.78:.56,f*(u?.54:.46)),o);g.position.set(0,u?1.66:1.18,u?.22:.18),g.castShadow=!0,e.add(g);let p=new Z(new Ie(d*.86,.08,f*(u?.52:.42)),n);p.position.set(0,u?2.06:1.46,u?.22:.18),e.add(p);let v=new Z(new Ie(d+.08,.3,.28),i);v.position.set(0,u?.52:.38,-f*.5),e.add(v);for(let R of[-.72,.72]){let I=new Z(new Ie(.32,.14,.08),a);I.position.set(R,u?.92:.68,-f*.5-.02),e.add(I);let E=new Z(new Ie(.36,.12,.08),c);E.position.set(R,u?.94:.68,f*.5+.02),e.add(E)}let y=new rr(16773590,0,48,Math.PI*.28,.55,1.4);y.position.set(0,1,-f*.52),y.target.position.set(0,.3,-22),e.add(y,y.target),h.headlight=y;let _=u?.44:.36,b=u?.3:.26,A=new it(_,_,b,14);A.rotateZ(Math.PI/2);for(let[R,I,E]of[[-1,-1.45,!0],[1,-1.45,!0],[-1,1.45,!1],[1,1.45,!1]]){let M=new Ze;M.position.set(R*(d*.5+.03),_,I);let L=new Z(A,r);L.castShadow=!0,M.add(L),e.add(M),h.wheels.push(L),E&&h.frontWheels.push(M)}}else if(s==="boat"){let u=new Z(new Ie(2.4,.62,5.4),n);u.position.y=.25,u.castShadow=!0,e.add(u);let d=new Z(new tr(1.22,1.9,4),n);d.rotation.set(-Math.PI/2,Math.PI/4,0),d.scale.set(1.38,1,.46),d.position.set(0,.32,-3.5),e.add(d);for(let g of[-1.22,1.22]){let p=new Z(new it(.28,.28,5.2,10),i);p.rotation.x=Math.PI/2,p.position.set(g,.46,0),e.add(p)}let f=new Z(new Ie(1.1,.95,.85),i);f.position.set(0,.85,-.35),e.add(f);let m=new Z(new Ie(1.06,.55,.08),o);m.position.set(0,1.45,-.68),m.rotation.x=-.35,e.add(m);let x=new Z(new Ie(.42,.82,.55),i);x.position.set(0,.48,2.85),e.add(x)}else if(s==="heli"){let u=new Z(new gn(1.35,16,12),n);u.scale.set(.86,.9,1.55),u.position.set(0,1.48,0),u.castShadow=!0,e.add(u);let d=new Z(new gn(1.18,14,10),o);d.scale.set(.84,.78,1.15),d.position.set(0,1.56,-.78),e.add(d);let f=new Z(new it(.14,.32,4.6,10),n);f.rotation.x=Math.PI/2,f.position.set(0,1.58,3.3),e.add(f);let m=new Z(new Ie(.12,1.35,.65),n);m.position.set(0,1.95,5.45),e.add(m);for(let y of[-.95,.95]){let _=new Z(new it(.06,.06,3.6,8),i);_.rotation.x=Math.PI/2,_.position.set(y,.14,0),e.add(_);let b=new Z(new it(.18,.18,1.35,10),i);b.rotation.x=Math.PI/2,b.position.set(y*1.28,1.05,-.2),e.add(b)}let x=new Z(new it(.11,.14,.85,8),i);x.position.set(0,2.75,.1),e.add(x);let g=new Ze;g.position.set(0,3.15,.1);for(let y=0;y<4;y++){let _=new Z(new Ie(7.8,.04,.24),i);_.rotation.y=y*Math.PI/4,g.add(_)}let p=new Z(new oi(3.9,24),new at({color:1909286,transparent:!0,opacity:.18,side:rt,depthWrite:!1}));p.rotation.x=-Math.PI/2,g.add(p),e.add(g),h.rotors.push(g);let v=new Z(new Ie(.05,1.45,.14),i);v.position.set(.24,2.05,5.55),e.add(v),h.rotors.push(v)}else if(s==="vtol"||s==="shuttle"){let u=s==="shuttle",d=u?1.38:1,f=new Z(new it(.82*d,1.22*d,9.2*d,14),n);f.rotation.x=Math.PI/2,f.position.set(0,1.55*d,0),f.castShadow=!0,e.add(f);let m=new Z(new tr(.82*d,3.2*d,14),u?i:n);m.rotation.x=-Math.PI/2,m.position.set(0,1.55*d,-6.2*d),e.add(m);let x=new Z(new gn(.82*d,12,10),o);x.scale.set(.9,.62,2.1),x.position.set(0,2.15*d,-2.8*d),e.add(x);let g=new Z(new Ie(8.8*d,.22*d,4.2*d),u?i:n);g.position.set(0,1.25*d,1.2*d),g.castShadow=!0,e.add(g);for(let p of[-1,1]){let v=new Z(new Ie(.18*d,2.1*d,1.8*d),n);v.position.set(p*2.2*d,2.35*d,3.5*d),v.rotation.z=-p*.22,e.add(v);let y=new Z(new it(.45*d,.56*d,1.1*d,12),i);y.rotation.x=Math.PI/2,y.position.set(p*.72*d,1.45*d,4.9*d),e.add(y);let _=new Z(new tr(.48*d,4.5*d,10),l);_.rotation.x=Math.PI/2,_.position.set(p*.72*d,1.45*d,7.3*d),_.visible=!1,e.add(_),h.plumes.push(_)}if(u){let p=new Z(new Ie(2.6,.18,12.2),i);p.position.set(0,.88,.2),e.add(p)}}return{group:e,refs:h}}var Ea=class{constructor(e,t,n,i){this.scene=e,this.collider=t,this.pond=n,this.vfx=i,this.vehicles=[],this.nextId=1}spawnDefaults(){this.spawn("suv",je(123.5,362,.12),Math.PI),this.spawn("suv",je(143.5,188,.12),0),this.spawn("coupe",je(138,294,.12),Math.PI),this.spawn("boat",je(112.5,274,Ft),.28),this.spawn("boat",je(105,296,Ft),-.45),this.spawn("heli",je(192,152,.15),-Math.PI*.5),this.spawn("heli",je(131.5,108,11.24),0),this.spawn("vtol",je(192,198,.15),0),this.spawn("shuttle",je(192,102,.18),0)}spawn(e,t,n=0){let i=of[e]||of.suv,{group:r,refs:o}=D_(e),a=t.clone();if(i.domain==="water")a.y=Ft;else if(this.collider){let l=this.collider.floorAt(a.x,a.z,a.y+1.5,a.y-2);l!==null&&(a.y=l+.04)}r.position.copy(a),r.rotation.y=n,this.scene.add(r);let c={id:`veh_${this.nextId++}`,type:e,domain:i.domain,spec:i,group:r,refs:o,pos:a,vel:new C,yaw:n,pitch:0,roll:0,speed:0,hp:i.hp,maxHp:i.hp,driverId:null,headlightsOn:!1,wakeTimer:0};return this.vehicles.push(c),c}findNearest(e,t=7.5){let n=null,i=t;for(let r of this.vehicles){let o=r.pos.distanceTo(e);o<i&&(i=o,n=r)}return n}findByType(e){return this.vehicles.find(t=>t.type===e)||null}toggleHeadlights(e){e?.refs?.headlight&&(e.headlightsOn=!e.headlightsOn,e.refs.headlight.intensity=e.headlightsOn?38:0)}update(e,t,n){for(let i of this.vehicles){let r=i===t&&n,o=r?n.forward-n.backward:0,a=r?n.left-n.right:0,c=r?n.up-n.down:0,l=r&&n.boost?1.45:1;if(i.domain==="ground"){let h=o*i.spec.accel*l;i.speed+=h*e;let u=r&&n.handbrake?5.5:o===0?2.6:.7;if(i.speed*=Math.max(0,1-u*e),i.speed=Oe.clamp(i.speed,-i.spec.maxSpeed*.4,i.spec.maxSpeed*l),Math.abs(i.speed)>.25){let p=i.speed>=0?1:-1;i.yaw+=a*i.spec.turnRate*p*Math.min(1,Math.abs(i.speed)/6)*e}let d=-Math.sin(i.yaw),f=-Math.cos(i.yaw),m=i.pos.x+d*i.speed*e,x=i.pos.z+f*i.speed*e;if(!this.collider?.blocked(m,i.pos.y+.15,x,1.8,1.15)&&!Fi(m,x)){i.pos.x=m,i.pos.z=x;let p=this.collider?.floorAt(m,x,i.pos.y+.8,i.pos.y-1.2);p!==null&&(i.pos.y=Oe.lerp(i.pos.y,p+.03,Math.min(1,e*14)))}else i.speed*=-.25;i.pitch=Oe.lerp(i.pitch,-o*.035,Math.min(1,e*8)),i.roll=Oe.lerp(i.roll,a*Math.min(1,Math.abs(i.speed)/14)*.06,Math.min(1,e*8));for(let p of i.refs.wheels)p.rotation.x-=i.speed*e/.4;for(let p of i.refs.frontWheels)p.rotation.y=Oe.lerp(p.rotation.y,a*.45,Math.min(1,e*12))}else if(i.domain==="water"){i.speed+=o*i.spec.accel*l*e,i.speed*=Math.max(0,1-1.45*e),i.speed=Oe.clamp(i.speed,-8,i.spec.maxSpeed*l),i.yaw+=a*i.spec.turnRate*(.35+.65*Math.min(1,Math.abs(i.speed)/6))*e;let h=-Math.sin(i.yaw),u=-Math.cos(i.yaw),d=Oe.clamp(i.pos.x+h*i.speed*e,Wt.minX+3,Wt.maxX-3),f=Oe.clamp(i.pos.z+u*i.speed*e,Wt.minZ+3,Wt.maxZ-3);this.collider?.blocked(d,Ft+.35,f,1.2,1.35)?i.speed*=-.3:(i.pos.x=d,i.pos.z=f);let x=performance.now()*.0022;i.pos.y=Ft+Math.sin(x+i.pos.x*.25)*.065,i.pitch=Oe.lerp(i.pitch,Math.max(0,i.speed/i.spec.maxSpeed)*.14,Math.min(1,e*6)),i.roll=Oe.lerp(i.roll,-a*Math.min(1,Math.abs(i.speed)/10)*.16,Math.min(1,e*6)),Math.abs(i.speed)>1.5&&(i.wakeTimer-=e,i.wakeTimer<=0&&(this.pond?.addRipple(i.pos.x-h*2.5,i.pos.z-u*2.5,Math.min(1.4,Math.abs(i.speed)/10)),i.wakeTimer=.26))}else if(i.domain==="air"||i.domain==="space"){let h=i.domain==="space",u=h&&i.pos.y>ar,d=r?n.yawLeft-n.yawRight+a*.65:0;i.yaw+=d*i.spec.turnRate*e;let f=-Math.sin(i.yaw),m=-Math.cos(i.yaw),x=Math.cos(i.yaw),g=-Math.sin(i.yaw),p=o*i.spec.accel*l,v=r?(n.strafeRight-n.strafeLeft)*i.spec.accel*.55:0,y=r?c*(h?l>1?140:75:22)*(i.type==="vtol"?1.4:1):0;i.vel.x+=(f*p+x*v)*e,i.vel.z+=(m*p+g*v)*e,i.vel.y+=y*e;let _=u?.45:r?1.5:2.8;i.vel.multiplyScalar(Math.max(0,1-_*e)),!r&&!u&&(i.vel.y-=9.81*e);let b=i.spec.maxSpeed*l;i.vel.length()>b&&i.vel.setLength(b),i.pos.addScaledVector(i.vel,e),i.pos.y=Math.min(Bi+450,i.pos.y);let A=this.collider?.floorAt(i.pos.x,i.pos.z,i.pos.y+1.2,-1.6)??-.78;i.pos.y<A+.08&&(i.pos.y=A+.08,i.vel.y<0&&(i.vel.y=0),i.vel.x*=.82,i.vel.z*=.82),i.speed=i.vel.length();let R=r?-o*(h?.42:.24)+(h&&c>0?.35:0):0,I=r?a*.28:0;i.pitch=Oe.lerp(i.pitch,R,Math.min(1,e*6)),i.roll=Oe.lerp(i.roll,I,Math.min(1,e*6));for(let M=0;M<i.refs.rotors.length;M++){let L=r||i.pos.y>A+.5?28:2.5;M===0?i.refs.rotors[M].rotation.y+=L*e:i.refs.rotors[M].rotation.x+=L*1.4*e}let E=r&&(Math.abs(o)>.1||c>.1||l>1);for(let M of i.refs.plumes)M.visible=E,E&&M.scale.set(1,.75+Math.random()*.65,1)}i.group.position.copy(i.pos),i.group.rotation.set(i.pitch,i.yaw,i.roll,"YXZ")}}};var ht=new C,ms=new C,N_={point:new C,normal:new C,distance:0,role:"stone"},af=["qbz191","akm","mp5k","s12k","awm"],bh={recruit:{acc:.14,react:1.15,speed:3.6,hpMult:.8},standard:{acc:.08,react:.72,speed:4.4,hpMult:1},ace:{acc:.04,react:.42,speed:5.2,hpMult:1.25}},Sa=class{constructor(e,t,n,i,r){this.scene=e,this.collider=t,this.weaponSys=n,this.vfx=i,this.audio=r,this.mode="sandbox",this.botCount=12,this.difficulty="standard",this.bots=[],this.nextBotId=1,this.wantedLevel=0,this.wantedScore=0,this.stuntRings=[],this.ringsCleared=0,this.zoneCenter=je(126,200,0),this.zoneRadius=210,this.zoneTargetRadius=210,this.zonePhase=1,this.zoneTimer=35,this.zoneMesh=this._buildBlueZoneMesh(),this.scene.add(this.zoneMesh),this.airdrops=[],this.matchVictory=!1,this.pveWave=1,this.pveRemaining=0,this.pveSpawnTimer=0,this.pveExtracted=!1,this.extractionBeacon=this._buildExtractionBeacon(),this.scene.add(this.extractionBeacon),this.waypoints=cr.map(o=>({name:o.name,pos:je(o.x,o.y,o.z),indoor:o.indoor}))}_buildBlueZoneMesh(){let e=new it(1,1,140,48,1,!0),t=new at({color:2529791,transparent:!0,opacity:.22,side:rt,depthWrite:!1}),n=new Z(e,t);return n.position.y=65,n.visible=!1,n}_buildExtractionBeacon(){let e=new Ze,t=new Z(new it(1.8,2.2,65,16,1,!0),new at({color:3732136,transparent:!0,opacity:.24,side:rt,depthWrite:!1}));t.position.y=32,e.add(t);let n=new Z(new nr(2.6,3.2,24),new at({color:3732136,side:rt}));return n.rotation.x=-Math.PI/2,n.position.y=.06,e.add(n),e.position.copy(je(128,108,11.22)),e.visible=!1,e}clearAll(){for(let e of this.bots)this.scene.remove(e.avatar.root);this.bots=[];for(let e of this.airdrops)this.scene.remove(e.group);this.airdrops=[];for(let e of this.stuntRings)this.scene.remove(e.mesh);this.stuntRings=[],this.zoneMesh.visible=!1,this.extractionBeacon.visible=!1,this.matchVictory=!1,this.pveExtracted=!1}configureMode(e,t=this.botCount,n=this.difficulty,i=null){if(this.clearAll(),this.mode=e,this.botCount=Math.max(0,Math.min(24,Number(t)||0)),this.difficulty=bh[n]?n:"standard",this.wantedLevel=0,this.wantedScore=0,this.ringsCleared=0,e==="sandbox"){this._setupSandboxStuntRings();let r=this.botCount;for(let o=0;o<r;o++){let a=o<Math.ceil(r*.25)?"alpha":"bravo";this._spawnBot({team:a,role:"operator",stopIdx:(o*3+2)%this.waypoints.length})}}else if(e==="pubg"){this.zoneCenter.copy(je(128,195,0)),this.zoneRadius=215,this.zoneTargetRadius=115,this.zonePhase=1,this.zoneTimer=30,this.zoneMesh.visible=!0,this.zoneMesh.position.set(this.zoneCenter.x,65,this.zoneCenter.z),this.zoneMesh.scale.set(this.zoneRadius,1,this.zoneRadius);let r=Math.max(6,this.botCount);for(let o=0;o<r;o++)this._spawnBot({team:"ffa",role:"operator",stopIdx:(o+1)%this.waypoints.length});this.spawnAirdrop(je(96,336,.12)),this.spawnAirdrop(je(190,168,.14))}else if(e==="pve"){let r=i||je(120.88,390,.12);for(let o=0;o<3;o++){let a=new C((o-1)*2.4,0,-2.2);this._spawnBot({team:"alpha",role:"operator",name:`Alpha-${o+2} \u6218\u672F\u961F\u53CB`,customPos:r.clone().add(a)})}this.pveWave=1,this.pveRemaining=8,this.pveSpawnTimer=1.5,this.extractionBeacon.visible=!0,this._spawnPveWaveBatch(r,5)}}_setupSandboxStuntRings(){let e=[je(132,315,2.6),je(82,268,1.5),je(170,160,28),je(124,108,22)],t=new at({color:16762941,side:rt});for(let n of e){let i=new Z(new ai(4.2,.22,8,24),t.clone());i.position.copy(n),this.scene.add(i),this.stuntRings.push({pos:n,mesh:i,cleared:!1})}}spawnAirdrop(e){let t=new Ze,n=this.collider?this.collider.spawn(e.x,e.z,e.y):e.clone();t.position.copy(n);let i=new Z(new Ie(1.5,1.35,1.5),new Le({color:1985930,roughness:.52,metalness:.25}));i.position.y=.68,i.castShadow=!0,t.add(i);let r=new Z(new Ie(1.56,.34,1.56),new Le({color:12725035,roughness:.65}));r.position.y=1.24,t.add(r);let o=new Z(new it(.18,.75,42,10,1,!0),new at({color:16731469,transparent:!0,opacity:.26,side:rt,depthWrite:!1}));o.position.y=22,t.add(o),this.scene.add(t);let a={id:`drop_${this.airdrops.length+1}`,pos:n,group:t,looted:!1};return this.airdrops.push(a),a}_spawnBot({team:e,role:t="operator",name:n=null,stopIdx:i=0,customPos:r=null}){let o=this.waypoints[i%this.waypoints.length],a=r||o.pos,c=this.collider?this.collider.spawn(a.x+(Math.random()-.5)*3,a.z+(Math.random()-.5)*3,a.y):a.clone(),l=bh[this.difficulty],h=af[this.nextBotId%af.length],u=new qi({team:e,role:t,weaponId:h});u.root.position.copy(c),this.scene.add(u.root);let d=t==="juggernaut"?420:t==="pouncer"?145:t==="disruptor"?130:t==="rusher"?75:100,f={id:`bot_${this.nextBotId++}`,name:n||(e==="synth"?t==="juggernaut"?"\u91CD\u88C5\u5DE8\u50CF [Tank]":t==="pouncer"?"\u730E\u8DC3\u4EFF\u751F\u4F53 [Hunter]":t==="disruptor"?"\u8109\u51B2\u6295\u63B7\u4F53 [Spitter]":`\u75BE\u88AD\u4EFF\u751F\u4F53-${this.nextBotId}`:`${e==="alpha"?"Alpha":"Bravo"}-Bot${this.nextBotId}`),team:e,role:t,scale:u.scale,avatar:u,pos:c,yaw:Math.random()*Math.PI*2,pitch:0,hp:Math.round(d*l.hpMult),maxHp:Math.round(d*l.hpMult),armor:e==="synth"?t==="juggernaut"?120:0:60,alive:!0,crouch:!1,weaponId:h,fireCd:.4+Math.random()*.8,targetWp:(i+1)%this.waypoints.length,strafeDir:Math.random()<.5?1:-1,strafeTimer:2+Math.random()*2,respawnTimer:0,leapCd:2.5};return this.bots.push(f),f}_spawnPveWaveBatch(e,t){let n=["rusher","rusher","rusher","pouncer","disruptor","juggernaut"];for(let i=0;i<t;i++){let r=Math.random()*Math.PI*2,o=24+Math.random()*22,a=new C(e.x+Math.cos(r)*o,e.y,e.z+Math.sin(r)*o),c=this.pveWave>=2&&i===t-1?"juggernaut":n[i%(this.pveWave===1?5:6)];this._spawnBot({team:"synth",role:c,customPos:a})}}triggerWanted(e=1,t=null){if(this.mode!=="sandbox")return;this.wantedScore+=e;let n=Math.min(5,Math.floor(this.wantedScore/2)+1);n>this.wantedLevel&&(this.wantedLevel=n,t&&this._spawnBot({team:"bravo",role:"operator",name:`\u8B66\u6212\u54CD\u5E94\u7279\u52E4-${this.wantedLevel}\u2605`,customPos:t.clone().add(new C(24,0,-18))}))}damageBot(e,t,n,i,r){if(!e.alive)return{eliminated:!1,damage:0};let o=e.armor>0?.65:1,a=Math.max(4,Math.round(t*o));if(e.armor>0&&(e.armor=Math.max(0,e.armor-Math.round(a*.45))),e.hp-=a,e.hp<=0){e.alive=!1,e.avatar.root.visible=!1,e.respawnTimer=this.mode==="sandbox"?9:-1;let c=e.team==="synth"?16736814:e.team==="bravo"?16758835:3729663;return this.vfx?.spawnDigitalDeconstruct(e.pos,c),r&&r(e,i,n==="head"),{eliminated:!0,damage:a}}return{eliminated:!1,damage:a}}getCombatActors(e,t=[]){let n=[];e&&n.push(e);for(let i of t)n.push(i);for(let i of this.bots)i.alive&&n.push(i);return n}update(e,t,n,i){let r=bh[this.difficulty],o=this.getCombatActors(t,n);if(this.mode==="sandbox")for(let a of this.stuntRings)a.mesh.rotation.y+=e*1.4,!a.cleared&&t.pos.distanceTo(a.pos)<5.5&&(a.cleared=!0,a.mesh.material.color.setHex(3732136),this.ringsCleared++,i?.onNotice?.(`\u7A7F\u73AF\u6F14\u8BAD\u5B8C\u6210 (${this.ringsCleared}/${this.stuntRings.length})`));if(this.mode==="pubg"){this.zoneTimer-=e,this.zoneTimer<=0&&(this.zonePhase=Math.min(5,this.zonePhase+1),this.zoneTargetRadius=Math.max(18,this.zoneRadius*.56),this.zoneTimer=28,i?.onNotice?.(`\u7535\u78C1\u6F14\u8BAD\u5708\u8FDB\u5165\u7B2C ${this.zonePhase} \u9636\u6BB5\u6536\u7F29\uFF01`)),this.zoneRadius>this.zoneTargetRadius&&(this.zoneRadius=Math.max(this.zoneTargetRadius,this.zoneRadius-e*3.2),this.zoneMesh.scale.set(this.zoneRadius,1,this.zoneRadius));let a=Math.hypot(t.pos.x-this.zoneCenter.x,t.pos.z-this.zoneCenter.z);t.alive&&a>this.zoneRadius&&i?.onZoneDamage?.(e*(2.5+this.zonePhase*1.8));for(let l of this.airdrops)!l.looted&&t.pos.distanceTo(l.pos)<3.2&&(l.looted=!0,l.group.visible=!1,this.weaponSys.resupplyAll(),i?.onAirdropLoot?.(l));let c=this.bots.filter(l=>l.alive).length;!this.matchVictory&&c===0&&this.bots.length>0&&t.alive&&(this.matchVictory=!0,i?.onVictory?.("\u5927\u5409\u5927\u5229 \xB7 \u7701\u4E39\u4E2D\u6218\u672F\u7ADE\u6280\u6F14\u8BAD\u4F18\u80DC\uFF01"))}if(this.mode==="pve"){let a=this.bots.filter(c=>c.alive&&c.team==="synth").length;if(this.pveRemaining>0&&a<10){if(this.pveSpawnTimer-=e,this.pveSpawnTimer<=0){let c=Math.min(3,this.pveRemaining);this.pveRemaining-=c,this._spawnPveWaveBatch(t.pos,c),this.pveSpawnTimer=5.5}}else this.pveRemaining<=0&&a===0&&!this.pveExtracted&&(this.pveWave++,this.pveWave<=3&&(this.pveRemaining=6+this.pveWave*3,this.pveSpawnTimer=4,i?.onNotice?.(`\u7B2C ${this.pveWave} \u6CE2\u667A\u68B0\u72C2\u6F6E\u6765\u88AD\uFF01\u6CE8\u610F\u7279\u611F\u4EFF\u751F\u4F53\uFF01`)));!this.pveExtracted&&t.pos.distanceTo(this.extractionBeacon.position)<4.5&&this.pveWave>=2&&(this.pveExtracted=!0,i?.onVictory?.("\u6210\u8FBE\u697C\u56DB\u5C42\u505C\u673A\u576A\u64A4\u79BB\u6210\u529F \xB7 PVE \u534F\u540C\u6F14\u8BAD\u901A\u5173\uFF01"))}for(let a=0;a<this.bots.length;a++){let c=this.bots[a];if(!c.alive){if(c.respawnTimer>0&&(c.respawnTimer-=e,c.respawnTimer<=0)){let m=this.waypoints[Math.floor(Math.random()*this.waypoints.length)];c.pos.copy(this.collider.spawn(m.pos.x,m.pos.z,m.pos.y)),c.hp=c.maxHp,c.armor=60,c.alive=!0,c.avatar.root.visible=!0}continue}this.mode==="pve"&&c.team==="alpha"&&t.downed&&c.pos.distanceTo(t.pos)<2.8&&i?.onSquadRevive?.(c.name);let l=null,h=c.team==="synth"?75:68;for(let m=0;m<o.length;m++){let x=o[m];if(!x.alive||x.id===c.id||c.team===x.team&&c.team!=="ffa"||this.vfx?.isInsideSmoke(x.pos))continue;let g=c.pos.distanceTo(x.pos);g<h&&(h=g,l=x)}let u=0,d=0,f=r.speed;if(c.team==="synth"){let m=l||t;ht.subVectors(m.pos,c.pos);let x=Math.hypot(ht.x,ht.z);c.yaw=Math.atan2(-ht.x,-ht.z);let g=c.role==="rusher"?1.38:c.role==="pouncer"?1.5:c.role==="juggernaut"?.92:1.05;if(f=r.speed*g,x>1.8)u=ht.x/x*f,d=ht.z/x*f;else if(c.fireCd-=e,c.fireCd<=0){c.fireCd=c.role==="juggernaut"?1.45:.95;let p=c.role==="juggernaut"?32:c.role==="pouncer"?18:11;m.id==="local"?i?.onPlayerDamaged?.(p,c.name,c.pos):m.avatar&&this.damageBot(m,p,"torso",c.id,i?.onBotEliminated)}if(c.role==="disruptor"&&x>6&&x<24&&(c.fireCd-=e,c.fireCd<=0)){c.fireCd=3.2,ms.copy(c.pos).add(new C(0,1.4,0));let p=m.pos.clone().add(new C(0,1,0)).sub(ms).normalize();this.weaponSys.spawnExternalShot(c.id,c.team,"mp5k",ms,p,t.pos)}}else if(c.team==="alpha"&&this.mode==="pve"&&(!l||h>32)){if(c.pos.distanceTo(t.pos)>5.5){ht.subVectors(t.pos,c.pos);let x=Math.hypot(ht.x,ht.z)||1;c.yaw=Math.atan2(-ht.x,-ht.z),u=ht.x/x*(r.speed*1.15),d=ht.z/x*(r.speed*1.15)}}else if(l){ht.subVectors(l.pos,c.pos);let m=Math.hypot(ht.x,ht.z)||1;c.yaw=Math.atan2(-ht.x,-ht.z),c.strafeTimer-=e,c.strafeTimer<=0&&(c.strafeDir*=-1,c.strafeTimer=1.6+Math.random()*2);let x=-ht.z/m,g=ht.x/m;if(u=x*c.strafeDir*2.6+(m>28?ht.x/m*2.5:0),d=g*c.strafeDir*2.6+(m>28?ht.z/m*2.5:0),c.fireCd-=e,c.fireCd<=0&&m<62){ms.set(c.pos.x,c.pos.y+1.42,c.pos.z);let p=l.pos.clone().add(new C(0,1.2,0)).sub(ms),v=p.length();p.divideScalar(Math.max(.01,v)),this.collider.raycastWorld(ms,p,v-.6,N_)||(p.x+=(Math.random()-.5)*r.acc,p.y+=(Math.random()-.5)*r.acc,p.z+=(Math.random()-.5)*r.acc,this.weaponSys.spawnExternalShot(c.id,c.team,c.weaponId,ms,p,t.pos)),c.fireCd=r.react*(.65+Math.random()*.7)}}else{let m=this.waypoints[c.targetWp].pos;this.mode==="pubg"&&Math.hypot(c.pos.x-this.zoneCenter.x,c.pos.z-this.zoneCenter.z)>this.zoneRadius*.85&&(m=this.zoneCenter),ht.subVectors(m,c.pos);let x=Math.hypot(ht.x,ht.z);x<4.5?c.targetWp=(c.targetWp+1+Math.floor(Math.random()*3))%this.waypoints.length:(c.yaw=Math.atan2(-ht.x,-ht.z),u=ht.x/x*(r.speed*.85),d=ht.z/x*(r.speed*.85))}this.collider.moveCharacter(c.pos,u*e,d*e,{crouch:c.crouch}),c.avatar.root.position.copy(c.pos),c.avatar.root.rotation.y=c.yaw,c.avatar.updateAnimation(e,{speed:Math.hypot(u,d),crouch:c.crouch,pitch:c.pitch})}}};var ba=class{constructor(e,t={}){this.scene=e,this.callbacks=t,this.ws=null,this.connected=!1,this.localId="local",this.roomId="sdz-main",this.callsign=`\u7279\u52E4-${Math.floor(100+Math.random()*899)}`,this.peers=new Map,this.pingMarkers=[],this.latencyMs=0,this._syncAcc=0,this._pingTimer=0}connect(e="sdz-main",t=null){if(this.roomId=e||"sdz-main",t&&(this.callsign=t),this.disconnect(),typeof window>"u"||location.protocol==="file:"){this.callbacks.onStatus?.("\u79BB\u7EBF\u5355\u673A\u6F14\u8BAD\u6A21\u5F0F");return}let i=`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws?room=${encodeURIComponent(this.roomId)}&name=${encodeURIComponent(this.callsign)}`;try{let r=new WebSocket(i);this.ws=r,r.onopen=()=>{this.connected=!0,this.callbacks.onStatus?.(`\u5DF2\u8054\u673A \xB7 \u623F\u95F4 ${this.roomId}`)},r.onmessage=o=>this._handleMessage(o.data),r.onclose=()=>{this.connected=!1,this.callbacks.onStatus?.("\u672C\u5730\u6F14\u8BAD\u6A21\u5F0F\uFF08\u7B49\u5F85\u91CD\u8FDE\uFF09")},r.onerror=()=>{this.connected=!1}}catch{this.connected=!1}}disconnect(){if(this.ws){try{this.ws.close()}catch{}this.ws=null}this.connected=!1;for(let e of this.peers.values())this.scene.remove(e.avatar.root);this.peers.clear()}_upsertPeer(e){if(!e||e.id===this.localId)return;let t=this.peers.get(e.id);if(t)Object.assign(t.state,e),t.targetPos.set(e.x||0,e.y||0,e.z||0),t.alive=e.alive!==!1,t.crouch=!!e.crouch,t.avatar.root.visible=t.alive,e.weaponId&&t.avatar.setWeapon(e.weaponId);else{let n=new qi({team:"alpha",role:"operator",weaponId:e.weaponId||"qbz191"});this.scene.add(n.root),t={id:e.id,name:e.name||e.id,team:e.team||"alpha",scale:1,state:{...e},pos:new C(e.x||0,e.y||0,e.z||0),targetPos:new C(e.x||0,e.y||0,e.z||0),alive:e.alive!==!1,crouch:!!e.crouch,avatar:n},n.root.position.copy(t.pos),this.peers.set(e.id,t),this.callbacks.onRosterChange?.(this.peers.size+1)}}_handleMessage(e){let t;try{t=JSON.parse(e)}catch{return}if(t.type==="welcome"){this.localId=t.id;for(let n of t.peers||[])this._upsertPeer(n);this.callbacks.onRosterChange?.(this.peers.size+1)}else if(t.type==="peer_join"||t.type==="peer_state")this._upsertPeer(t.peer);else if(t.type==="peer_leave"){let n=this.peers.get(t.id);n&&(this.scene.remove(n.avatar.root),this.peers.delete(t.id),this.callbacks.onRosterChange?.(this.peers.size+1))}else t.type==="peer_fire"?this.callbacks.onRemoteFire?.(t):t.type==="peer_hit"?t.targetId===this.localId&&this.callbacks.onLocalHit?.(t):t.type==="tactical_ping"?(this._spawnPingBeacon(t.pos,t.name),this.callbacks.onNotice?.(`${t.name} \u6807\u8BB0\u4E86\u6218\u672F\u4F4D\u7F6E`)):t.type==="echo_ack"&&(this.latencyMs=Math.max(1,Math.round(performance.now()-t.t)))}_spawnPingBeacon(e,t){if(!e)return;let n=new Z(new it(.12,.12,24,8),new at({color:16765286,transparent:!0,opacity:.72,depthWrite:!1}));n.position.set(e.x,e.y+12,e.z),this.scene.add(n),this.pingMarkers.push({mesh:n,life:8,label:t})}sendState(e){!this.connected||this.ws?.readyState!==1||this.ws.send(JSON.stringify({type:"state",...e}))}sendFire(e,t,n){!this.connected||this.ws?.readyState!==1||this.ws.send(JSON.stringify({type:"fire",weaponId:e,origin:{x:t.x,y:t.y,z:t.z},dir:{x:n.x,y:n.y,z:n.z}}))}sendHit(e,t,n,i){!this.connected||this.ws?.readyState!==1||this.ws.send(JSON.stringify({type:"hit",targetId:e,damage:t,zone:n,weaponId:i}))}sendPing(e){this._spawnPingBeacon(e,this.callsign),!(!this.connected||this.ws?.readyState!==1)&&this.ws.send(JSON.stringify({type:"ping",pos:{x:e.x,y:e.y,z:e.z}}))}getRemoteActors(){return Array.from(this.peers.values())}update(e,t){this._syncAcc+=e,this._syncAcc>=.05&&t&&(this._syncAcc=0,this.sendState(t)),this._pingTimer+=e,this._pingTimer>=3&&this.connected&&this.ws?.readyState===1&&(this._pingTimer=0,this.ws.send(JSON.stringify({type:"echo",t:performance.now()})));let n=Math.min(1,e*14);for(let i of this.peers.values())i.pos.lerp(i.targetPos,n),i.avatar.root.position.copy(i.pos),i.avatar.root.rotation.y=i.state.yaw||0,i.avatar.updateAnimation(e,{speed:i.state.speed||0,crouch:!!i.state.crouch,lean:i.state.lean||0,pitch:i.state.pitch||0,parachute:!!i.state.parachute,seated:!!i.state.vehicleId});for(let i=this.pingMarkers.length-1;i>=0;i--){let r=this.pingMarkers[i];r.life-=e,r.life<=0&&(this.scene.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.pingMarkers.splice(i,1))}}};var wa=class{constructor(e,t={}){this.root=e,this.handlers=t,this.joy={x:0,y:0,sprint:!1},this.firing=!1,this.vehicleBtns={forward:0,backward:0,left:0,right:0,up:0,down:0,boost:0},this._joyPid=null,this._lookPid=null,this._lookLast={x:0,y:0},this.enabled=!1,this.vehicleDomain=null,this._buildDOM(),this._bindEvents()}_buildDOM(){this.root.innerHTML=`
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

      <!-- \u53F3\u4E0B\u6B65\u6218\u6838\u5FC3\u6218\u672F\u52A8\u4F5C\u7C07 -->
      <div class="touch-right-actions" id="touchCombatRight">
        <button type="button" class="tbtn tbtn-ads" data-tap="ads">\u5F00\u955C</button>
        <button type="button" class="tbtn tbtn-jump" data-tap="jump">\u8DF3</button>
        <button type="button" class="tbtn tbtn-crouch" data-tap="crouch">\u8E72</button>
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

      <!-- \u4E0A\u4E0B\u8F66 / \u89C6\u89D2 / \u5168\u5C4F \u60AC\u6D6E\u5FEB\u6377\u6761 -->
      <div class="touch-context-bar">
        <button type="button" class="tbtn tbtn-ctx" id="touchInteractBtn" data-tap="interact">\u4EA4\u4E92/\u4E58\u964D F</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="view">\u89C6\u89D2 V</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="vehMenu">\u53EC\u5524\u8F7D\u5177</button>
      </div>
    `,this.stickBase=this.root.querySelector("#touchStickBase"),this.stickNub=this.root.querySelector("#touchStickNub"),this.lookZone=this.root.querySelector("#touchLookZone"),this.combatLeft=this.root.querySelector("#touchCombatLeft"),this.combatRight=this.root.querySelector("#touchCombatRight"),this.vehLeft=this.root.querySelector("#touchVehLeft"),this.vehRight=this.root.querySelector("#touchVehRight"),this.vehUp=this.root.querySelector("#touchVehUp"),this.vehDown=this.root.querySelector("#touchVehDown"),this.interactBtn=this.root.querySelector("#touchInteractBtn")}setEnabled(e){this.enabled=!!e,this.root.hidden=!this.enabled,document.body.classList.toggle("touch-mode",this.enabled)}setVehicleDomain(e){this.vehicleDomain=e;let t=!!e;this.stickBase.hidden=t,this.combatLeft.hidden=t,this.combatRight.hidden=t,this.vehLeft.hidden=!t,this.vehRight.hidden=!t;let n=e==="air"||e==="space";if(this.vehUp.hidden=!n,this.vehDown.hidden=!n,this.interactBtn.textContent=t?e==="space"?"\u518D\u5165\u8DF3\u4F1E F":"\u79BB\u5F00\u8F7D\u5177 F":"\u4E58\u964D/\u4EA4\u4E92 F",!t)for(let i of Object.keys(this.vehicleBtns))this.vehicleBtns[i]=0}_bindEvents(){let e=i=>{let r=this.stickBase.getBoundingClientRect(),o=r.width*.36,a=(i.clientX-(r.left+r.width/2))/o,c=(i.clientY-(r.top+r.height/2))/o,l=Math.hypot(a,c),h=l>1?1/l:1;this.joy.x=a*h,this.joy.y=c*h,this.joy.sprint=l>.88&&this.joy.y<-.35,this.stickNub.style.transform=`translate(${(this.joy.x*o).toFixed(1)}px, ${(this.joy.y*o).toFixed(1)}px)`};this.stickBase.addEventListener("pointerdown",i=>{i.preventDefault(),this._joyPid=i.pointerId,this.stickBase.setPointerCapture?.(i.pointerId),e(i)}),this.stickBase.addEventListener("pointermove",i=>{i.pointerId===this._joyPid&&e(i)});let t=i=>{i.pointerId===this._joyPid&&(this._joyPid=null,this.joy.x=0,this.joy.y=0,this.joy.sprint=!1,this.stickNub.style.transform="")};this.stickBase.addEventListener("pointerup",t),this.stickBase.addEventListener("pointercancel",t),this.lookZone.addEventListener("pointerdown",i=>{this._lookPid===null&&(this._lookPid=i.pointerId,this._lookLast.x=i.clientX,this._lookLast.y=i.clientY,this.lookZone.setPointerCapture?.(i.pointerId))}),this.lookZone.addEventListener("pointermove",i=>{if(i.pointerId!==this._lookPid)return;let r=i.clientX-this._lookLast.x,o=i.clientY-this._lookLast.y;this._lookLast.x=i.clientX,this._lookLast.y=i.clientY,this.handlers.onAimDelta?.(r,o)});let n=i=>{i.pointerId===this._lookPid&&(this._lookPid=null)};this.lookZone.addEventListener("pointerup",n),this.lookZone.addEventListener("pointercancel",n),this.root.querySelectorAll("[data-tap]").forEach(i=>{i.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),this.handlers.onAction?.(i.dataset.tap)})}),this.root.querySelectorAll('[data-hold="fire"]').forEach(i=>{let r=a=>{a.preventDefault(),a.stopPropagation(),this.firing=!0,i.classList.add("active"),this.handlers.onFireStart?.()},o=()=>{this.firing=!1,i.classList.remove("active")};i.addEventListener("pointerdown",r),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("pointerleave",o)}),this.root.querySelectorAll("[data-vhold]").forEach(i=>{let r=i.dataset.vhold,o=c=>{c.preventDefault(),c.stopPropagation(),this.vehicleBtns[r]=1,i.classList.add("active")},a=()=>{this.vehicleBtns[r]=0,i.classList.remove("active")};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("pointerleave",a)})}};var le=s=>document.getElementById(s),ur=new URLSearchParams(location.search),Ih=ur.get("touch")==="1"||matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,pr=Ih&&Math.min(window.innerWidth,window.innerHeight)<920;"serviceWorker"in navigator&&location.protocol!=="file:"&&navigator.serviceWorker.register("/sw.js").catch(()=>{});var xs=le("view"),en=new Vo({canvas:xs,antialias:!pr,logarithmicDepthBuffer:!0,powerPreference:"high-performance",alpha:!1});en.outputColorSpace=Tt;en.toneMapping=bl;en.toneMappingExposure=.96;en.shadowMap.enabled=!0;en.shadowMap.type=Sl;en.shadowMap.autoUpdate=!1;var df=en.getContext(),cf=df.getExtension("WEBGL_debug_renderer_info"),Rh=cf?df.getParameter(cf.UNMASKED_RENDERER_WEBGL):"WebGL2",Kr=/swiftshader|llvmpipe|software/i.test(Rh),On=new js,ft=new Lt(68,window.innerWidth/Math.max(1,window.innerHeight),.08,6500);On.add(ft);var mi=new da(en,pr||Kr),Ta=!Kr&&en.extensions.has("EXT_color_buffer_float")?sf(en,!pr):null,An=new pa(On,en,pr||Kr),Gt=new fa(On,en,An,pr||Kr),Yi=new ga(On),cn=new xa,T={id:"local",name:ur.get("name")||`\u7279\u52E4-${Math.floor(100+Math.random()*899)}`,team:"alpha",scale:1,pos:je(120.88,393.1,.08),vel:new C,yaw:0,pitch:.05,hp:100,maxHp:100,armor:100,maxArmor:100,alive:!0,downed:!1,crouch:!1,lean:0,firstPerson:!1,ads:!1,freeLook:!1,freeLookYawOffset:0,grounded:!0,parachute:!1,inWater:!1,vehicle:null,kills:0,stepPhase:0,lastStepHalf:0,damageFlash:0},on=new qi({team:"alpha",role:"operator",weaponId:"qbz191"});on.root.position.copy(T.pos);On.add(on.root);var Qe,zn,dt,an,ut=new Set,Jr=!1,Ph=!1,gs=null,$i=!1,dr=ur.get("mode")||"sandbox",lf=0;function Pt(s,e=2600){let t=le("noticeToast");t.textContent=s,t.hidden=!1,clearTimeout(lf),lf=setTimeout(()=>{t.hidden=!0},e)}function Aa(s){let e=le("killfeed"),t=document.createElement("div");for(t.className="kf-item",t.textContent=s,e.prepend(t);e.children.length>5;)e.lastChild.remove();setTimeout(()=>t.remove(),5500)}var Ra=0;function hf(s=!1){let e=le("hitMarker");e.classList.toggle("head",s),e.classList.add("show"),Ra=.14}var _n=new wa(le("touchHud"),{onAimDelta(s,e){let t=T.ads?.0022:.0044;T.yaw-=s*t,T.pitch=Oe.clamp(T.pitch-e*t,-1.42,1.42)},onFireStart(){cn.unlock(),Ia()},onAction(s){cn.unlock(),s==="ads"?T.ads=!T.ads:s==="jump"?ff():s==="crouch"?T.crouch=!T.crouch:s==="reload"?Qe?.startReload():s==="grenade"?Lh():s==="heal"?pf():s==="leanLeft"?T.lean=T.lean===-1?0:-1:s==="leanRight"?T.lean=T.lean===1?0:1:s==="view"?T.firstPerson=!T.firstPerson:s==="interact"?mf():s==="vehMenu"&&Zi("vehModal")}});_n.setEnabled(Ih);function $r(s){let e=typeof s=="number"?cr[s]:cr.find(i=>i.id===s);if(!e)return!1;T.vehicle&&fr(!1);let t=je(e.x,e.y,e.z),n=Gt.collider.spawn(t.x,t.z,e.z);return T.pos.copy(n),T.vel.set(0,0,0),T.parachute=!1,T.grounded=!0,T.yaw=Math.atan2(n.x+_t-e.tx,n.z+vt-e.ty),T.pitch=.03,on.root.position.copy(T.pos),An.update(T.pos,0,!0),Pt(`\u5DF2\u90E8\u7F72\u81F3\uFF1A${e.name}`),!0}function ff(){if(!T.vehicle){if(!T.grounded&&T.pos.y>4.5&&!T.parachute){T.parachute=!0,Pt("\u5DF2\u5C55\u5F00\u6218\u672F\u964D\u843D\u4F1E\uFF01");return}(T.grounded||T.inWater)&&(T.vel.y=5.4,T.grounded=!1,T.crouch=!1)}}function pf(){!Qe||Qe.medkits<=0||T.hp>=T.maxHp&&T.armor>=T.maxArmor||(Qe.medkits--,T.hp=Math.min(T.maxHp,T.hp+55),T.armor=Math.min(T.maxArmor,T.armor+50),Pt(`\u5DF2\u4F7F\u7528\u6218\u672F\u4FEE\u590D\u5305\uFF08\u5269\u4F59 ${Qe.medkits}\uFF09`))}function Lh(){if(!Qe||T.vehicle)return;let s=new C;ft.getWorldDirection(s);let e=ft.position.clone().addScaledVector(s,.7),t=Qe.throwGrenade(e,s,T.id,T.team);t&&Pt(`\u6295\u63B7 ${t.def.name}`)}function Ca(s){s&&(T.vehicle=s,T.ads=!1,T.parachute=!1,s.driverId=T.id,_n.setVehicleDomain(s.domain),Pt(`\u5DF2\u9A7E\u9A76\uFF1A${s.spec.name}`))}function fr(s=!0){let e=T.vehicle;if(!e)return;e.driverId=null,T.vehicle=null,_n.setVehicleDomain(null);let t=Math.cos(e.yaw)*2.8,n=-Math.sin(e.yaw)*2.8;T.pos.set(e.pos.x+t,e.pos.y+.5,e.pos.z+n),T.vel.set(0,0,0);let i=Gt.collider.floorAt(T.pos.x,T.pos.z,T.pos.y+1.5,-2)??0;s&&T.pos.y-i>12?(T.parachute=!0,T.grounded=!1,Pt("\u9AD8\u7A7A\u79BB\u673A \xB7 \u81EA\u52A8\u5C55\u5F00 HALO \u6218\u672F\u964D\u843D\u4F1E\uFF01")):(T.pos.y=Math.max(i+.05,e.pos.y),T.grounded=!0)}function mf(){if(T.vehicle){fr(!0);return}let s=zn.findNearest(T.pos,8.5);if(s){Ca(s);return}for(let e of dt.airdrops)if(!e.looted&&T.pos.distanceTo(e.pos)<4.5){e.looted=!0,e.group.visible=!1,Qe.resupplyAll(),T.armor=100,Pt("\u5DF2\u5F00\u542F\u8D85\u7EA7\u7A7A\u6295\u8865\u7ED9\u7BB1\uFF1A\u5168\u5F39\u836F + \u4E09\u7EA7\u62A4\u7532\u8865\u6EE1\uFF01");return}Pt("\u9644\u8FD1\u65E0\u8F7D\u5177\u6216\u8865\u7ED9\u7BB1\uFF08\u6309 J \u968F\u65F6\u53EC\u5524\u56DB\u57DF\u8F7D\u5177\uFF09")}function gf(s){if(gi(),s==="orbit_insert"){let i=zn.findByType("shuttle");i||(i=zn.spawn("shuttle",new C(0,Bi-110,85),0)),i.pos.set(0,Bi-35,95),i.vel.set(0,0,0),i.yaw=0,Ca(i),An.update(i.pos,0,!0),Pt("\u5929\u68AD SSTO \u5DF2\u62B5\u8FBE SDZ-LEO \u8FD1\u5730\u8F68\u9053\u6F14\u8BAD\u7A7A\u95F4\u7AD9 (2,065m)\uFF01\u6309 F \u53EF\u6267\u884C HALO \u518D\u5165\u8DF3\u4F1E");return}if(s==="halo_drop"){T.vehicle&&fr(!1),T.pos.copy(je(132,165,360)),T.vel.set(0,-4,0),T.parachute=!0,T.grounded=!1,Pt("\u5DF2\u542F\u52A8 360m \u9AD8\u7A7A HALO \u6218\u672F\u4F1E\u964D\uFF01WASD \u63A7\u4F1E\u843D\u5411\u7701\u4E39\u4E2D\u4EFB\u610F\u5C4B\u9876");return}if(T.vehicle&&fr(!1),s==="boat"){let i=zn.spawn("boat",je(112.5,274,Ft),.22);Ca(i);return}let e=new C(-Math.sin(T.yaw),0,-Math.cos(T.yaw)),t=T.pos.clone().addScaledVector(e,5.5),n=zn.spawn(s,t,T.yaw);Ca(n)}function Ia(){if(!Qe||$i||!T.alive)return;if(T.vehicle&&(T.vehicle.domain==="air"||T.vehicle.domain==="space")){let n=new C;ft.getWorldDirection(n);let i=T.vehicle.pos.clone().add(new C(0,1.4,0)).addScaledVector(n,3.8);Qe.spawnExternalShot(T.id,T.team,"akm",i,n,ft.position),Yi.spawnMuzzleFlash(i);return}if(T.vehicle)return;let s=new C;ft.getWorldDirection(s);let e=ft.position.clone().addScaledVector(s,T.firstPerson?.55:1.15),t=Qe.fire(e,s,{ads:T.ads,ownerId:T.id,team:T.team});t&&(T.pitch=Oe.clamp(T.pitch+t.pitchKick,-1.45,1.45),T.yaw+=t.yawKick,an.sendFire(t.weaponId,t.origin,t.dir))}function Zr(s,e,t){if(!T.alive)return;let n=T.armor>0?.62:1,i=Math.max(2,Math.round(s*n));if(T.armor>0&&(T.armor=Math.max(0,T.armor-Math.round(i*.5))),T.hp-=i,T.damageFlash=1,T.hp<=0){if(dt.mode==="pve"&&!T.downed){T.hp=35,T.downed=!0,Pt("\u6218\u672F\u62A4\u7532\u8FC7\u8F7D\u5012\u5730\uFF01AI \u5C0F\u961F\u961F\u53CB\u6B63\u5728\u8D76\u6765\u6570\u5B57\u4FEE\u590D\u6551\u63F4\u2026",4e3);return}T.hp=0,T.alive=!1,Yi.spawnDigitalDeconstruct(T.pos,3729663),Aa(`${e} [\u6570\u5B57\u89E3\u6784] ${T.name}`),Pt("\u5DF2\u89E6\u53D1\u865A\u62DF\u6570\u5B57\u89E3\u6784\u9000\u573A \xB7 3 \u79D2\u540E\u81EA\u52A8\u91CD\u65B0\u90E8\u7F72\u2026",3e3),setTimeout(()=>{T.hp=100,T.armor=100,T.alive=!0,T.downed=!1,$r(0)},3e3)}}var U_=["mapModal","vehModal","lobbyModal"];function gi(){for(let s of U_)le(s).hidden=!0;$i=!1}function Zi(s){let e=le(s),t=e.hidden;gi(),t&&(e.hidden=!1,$i=!0,ut.clear(),Jr=!1,document.pointerLockElement===xs&&document.exitPointerLock?.())}function B_(){let s=le("mapCanvasWrap"),e=le("stopList");cr.forEach((t,n)=>{let i=50+(t.x-150)/3.75,r=50+(t.y-218)/4.6875,o=document.createElement("button");o.type="button",o.className="map-pin"+(t.indoor?" indoor":""),o.style.left=`${i}%`,o.style.top=`${r}%`,o.textContent=String(n+1),o.title=t.name,o.onclick=()=>{$r(n),gi()},s.appendChild(o);let a=document.createElement("button");a.type="button",a.className="stop-item",a.textContent=`${String(n+1).padStart(2,"0")} \xB7 ${t.name}`,a.onclick=()=>{$r(n),gi()},e.appendChild(a)})}B_();le("btnMap").onclick=le("radarBox").onclick=()=>Zi("mapModal");le("closeMapBtn").onclick=gi;le("btnVehMenu").onclick=()=>Zi("vehModal");le("closeVehBtn").onclick=gi;le("btnLobby").onclick=()=>Zi("lobbyModal");le("closeLobbyBtn").onclick=gi;le("btnWeather").onclick=()=>{let s=An.cyclePreset();le("btnWeather").textContent=s.label.split(" \xB7 ")[0],le("optWeather").value=String(An.presetIndex),Pt(`\u5149\u5F71\u5207\u6362\uFF1A${s.label}`)};le("btnFullscreen").onclick=()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})};le("btnMute").onclick=()=>{cn.setMuted(!cn.muted),le("btnMute").textContent=cn.muted?"\u58F0\u97F3\uFF1A\u5173":"\u58F0\u97F3\uFF1A\u5F00"};document.querySelectorAll("[data-spawn-veh]").forEach(s=>{s.onclick=()=>gf(s.dataset.spawnVeh)});document.querySelectorAll("[data-mode]").forEach(s=>{s.onclick=()=>{dr=s.dataset.mode,document.querySelectorAll("[data-mode]").forEach(e=>e.classList.toggle("selected",e===s))}});le("applyLobbyBtn").onclick=()=>{let s=Number(le("optBots").value)||0,e=le("optDiff").value,t=Number(le("optWeather").value)||0,n=le("optQuality").value,i=le("optTouch").value,r=le("optRoom").value.trim()||"sdz-main";An.applyPreset(t),le("btnWeather").textContent=An.currentPreset.label.split(" \xB7 ")[0],mi.setMode(n),_n.setEnabled(i==="on"?!0:i==="off"?!1:Ih),dt.configureMode(dr,s,e,T.pos),r!==an.roomId&&an.connect(r,T.name),T.kills=0,T.hp=100,T.armor=100,gi(),Pt(`\u5DF2\u542F\u52A8\uFF1A${dr==="pubg"?"PUBG \u6218\u672F\u7ADE\u6280":dr==="pve"?"L4D2 \u667A\u68B0\u72C2\u6F6E PVE":"GTA5 \u5F00\u653E\u4E16\u754C\u6C99\u76D2"}\uFF08${s} Bots\uFF09`)};document.querySelectorAll("[data-slot]").forEach(s=>{s.onclick=()=>{Qe?.equipSlot(Number(s.dataset.slot)),on.setWeapon(Qe.activeId)}});window.addEventListener("keydown",s=>{if(!(s.target.tagName==="INPUT"||s.target.tagName==="SELECT")){if(cn.unlock(),s.code==="Escape"){Zi("lobbyModal");return}if(s.code==="KeyM"&&!s.repeat){Zi("mapModal");return}if(s.code==="KeyJ"&&!s.repeat){Zi("vehModal");return}if(!$i&&(ut.add(s.code),!s.repeat))if(s.code==="Space")s.preventDefault(),ff();else if(s.code==="KeyC")T.crouch=!T.crouch;else if(s.code==="KeyV")T.firstPerson=!T.firstPerson,Pt(T.firstPerson?"\u5207\u6362\uFF1A\u7B2C\u4E00\u4EBA\u79F0\u89C6\u89D2 (1P)":"\u5207\u6362\uFF1A\u7B2C\u4E09\u4EBA\u79F0\u8D8A\u80A9\u89C6\u89D2 (3P)");else if(s.code==="KeyQ")T.lean=T.lean===-1?0:-1;else if(s.code==="KeyE")T.lean=T.lean===1?0:1;else if(s.code==="KeyR")Qe?.startReload();else if(s.code==="KeyB"){let e=Qe?.toggleFireMode();Pt(e?"\u5F00\u706B\u6A21\u5F0F\uFF1A\u5168\u81EA\u52A8":"\u5F00\u706B\u6A21\u5F0F\uFF1A\u5355\u53D1\u70B9\u5C04")}else if(s.code==="KeyG")Lh();else if(s.code==="KeyT"){let e=Qe?.cycleThrowable();e&&Pt(`\u5207\u6362\u6295\u63B7\u7269\uFF1A${e.name}`)}else if(s.code==="KeyH")pf();else if(s.code==="KeyF")mf();else if(s.code==="KeyK"&&T.vehicle)zn.toggleHeadlights(T.vehicle);else if(s.code==="KeyL")le("btnWeather").click();else if(s.code==="F3"){s.preventDefault();let e=new C;ft.getWorldDirection(e);let t=Gt.collider.raycastWorld(ft.position,e,180);t&&an.sendPing(t.point)}else/^Digit[1-5]$/.test(s.code)&&(Qe?.equipSlot(Number(s.code.slice(5))),on.setWeapon(Qe.activeId))}});window.addEventListener("keyup",s=>ut.delete(s.code));window.addEventListener("blur",()=>{ut.clear(),Jr=!1,Ph=!1});xs.addEventListener("contextmenu",s=>s.preventDefault());xs.addEventListener("pointerdown",s=>{if(!($i||_n.enabled)){if(cn.unlock(),s.button===0)Jr=!0,document.pointerLockElement!==xs&&(xs.requestPointerLock?.()?.catch?.(()=>{}),gs={x:s.clientX,y:s.clientY}),Ia();else if(s.button===2)Ph=!0,T.ads=!0;else if(s.button===1){s.preventDefault();let e=new C;ft.getWorldDirection(e);let t=Gt.collider.raycastWorld(ft.position,e,180);t&&an.sendPing(t.point)}}});window.addEventListener("pointerup",s=>{s.button===0&&(Jr=!1,gs=null),s.button===2&&(Ph=!1,T.ads=!1)});window.addEventListener("mousemove",s=>{if($i||_n.enabled)return;let e=0,t=0;if(document.pointerLockElement===xs)e=s.movementX,t=s.movementY;else if(gs)e=s.clientX-gs.x,t=s.clientY-gs.y,gs.x=s.clientX,gs.y=s.clientY;else return;let n=T.ads?.0012:.0022;ut.has("AltLeft")||ut.has("AltRight")?T.freeLookYawOffset=Oe.clamp(T.freeLookYawOffset-e*n,-2.1,2.1):(T.yaw-=e*n,T.freeLookYawOffset=Oe.lerp(T.freeLookYawOffset,0,.25)),T.pitch=Oe.clamp(T.pitch-t*n,-1.44,1.44)});window.addEventListener("resize",()=>{ft.aspect=window.innerWidth/Math.max(1,window.innerHeight),ft.updateProjectionMatrix(),mi.applyScale()});var wh=new C,Th=new C,F_={point:new C,normal:new C,distance:0,role:"stone"},uf=performance.now(),Ah=0,Ch={calls:0,triangles:0};function O_(s){if(!T.alive)return;if(T.vehicle){let x=T.vehicle,g=_n.vehicleBtns,p={forward:(ut.has("KeyW")||ut.has("ArrowUp")?1:0)||g.forward,backward:(ut.has("KeyS")||ut.has("ArrowDown")?1:0)||g.backward,left:(ut.has("KeyA")||ut.has("ArrowLeft")?1:0)||g.left,right:(ut.has("KeyD")||ut.has("ArrowRight")?1:0)||g.right,up:(ut.has("Space")?1:0)||g.up,down:(ut.has("ControlLeft")||ut.has("KeyC")?1:0)||g.down,yawLeft:ut.has("KeyQ")?1:0,yawRight:ut.has("KeyE")?1:0,strafeLeft:0,strafeRight:0,boost:ut.has("ShiftLeft")||ut.has("ShiftRight")||!!g.boost,handbrake:ut.has("Space")&&x.domain==="ground"};zn.update(s,x,p),T.pos.copy(x.pos),T.yaw=x.yaw,on.root.visible=x.domain==="water"||x.type==="heli",on.root.position.set(x.pos.x,x.pos.y+.5,x.pos.z),on.root.rotation.y=x.yaw,on.updateAnimation(s,{seated:!0});return}zn.update(s,null,null);let e=(ut.has("KeyW")?1:0)-(ut.has("KeyS")?1:0)-_n.joy.y,t=(ut.has("KeyD")?1:0)-(ut.has("KeyA")?1:0)+_n.joy.x,n=(ut.has("ShiftLeft")||ut.has("ShiftRight")||_n.joy.sprint)&&e>.1&&!T.ads&&!T.crouch&&!T.downed,i=T.downed?1.3:T.parachute?11.5:T.crouch?2.45:T.ads?2.8:n?7.35:4.25,r=Math.hypot(e,t),o=r>1?1/r:1,a=Math.cos(T.yaw),c=Math.sin(T.yaw),l=(t*o*a-e*o*c)*i,h=(-t*o*c-e*o*a)*i,u=T.grounded?r>.05?14:18:3.5,d=1-Math.exp(-u*s);if(T.vel.x+=(l-T.vel.x)*d,T.vel.z+=(h-T.vel.z)*d,!T.grounded){let x=T.parachute?3.2:12.8;T.vel.y-=x*s,T.parachute&&T.vel.y<-5.8&&(T.vel.y=-5.8)}let f=Gt.collider.moveCharacter(T.pos,T.vel.x*s,T.vel.z*s,{crouch:T.crouch,airborne:!T.grounded});T.inWater=f.inWater,T.grounded?!f.grounded&&T.pos.y>f.groundY+.45&&(T.grounded=!1):(T.pos.y+=T.vel.y*s,T.pos.y<=f.groundY+.04&&(T.pos.y=f.groundY,T.vel.y=0,T.grounded=!0,T.parachute=!1,cn.playFootstep(T.inWater?"water":"stone",5.5)));let m=Math.hypot(T.vel.x,T.vel.z);if(T.grounded&&m>.5){T.stepPhase+=m*s*2.2;let x=Math.floor(T.stepPhase/Math.PI);x!==T.lastStepHalf&&(T.lastStepHalf=x,cn.playFootstep(T.inWater?"water":"stone",m))}on.root.visible=!T.firstPerson&&!T.ads,on.root.position.copy(T.pos),on.root.rotation.y=T.yaw,on.updateAnimation(s,{speed:m,crouch:T.crouch,lean:T.lean,pitch:T.pitch,parachute:T.parachute,downed:T.downed})}function z_(s){let e=Qe.activeDef,t=T.vehicle?T.vehicle.domain==="space"?76:70:T.ads?e.adsFov:T.firstPerson?72:64;Math.abs(ft.fov-t)>.08&&(ft.fov=Oe.lerp(ft.fov,t,Math.min(1,s*15)),ft.updateProjectionMatrix());let n=!T.vehicle&&T.ads&&(e.optic==="4x"||e.optic==="8x");le("scopeOverlay").hidden=!n,le("crosshair").style.opacity=n?"0":"1";let i=T.yaw+(ut.has("AltLeft")||ut.has("AltRight")?T.freeLookYawOffset:0);if(T.vehicle){let l=T.vehicle,h=l.spec.camDist,u=l.spec.camHeight,d=Math.sin(l.yaw)*h,f=Math.cos(l.yaw)*h,m=new C(l.pos.x+d,l.pos.y+u,l.pos.z+f);ft.position.lerp(m,Math.min(1,s*10)),ft.lookAt(l.pos.x-Math.sin(l.yaw)*6,l.pos.y+1.4,l.pos.z-Math.cos(l.yaw)*6);return}let r=T.downed?.55:T.crouch?1.15:1.62,o=T.lean*.42,a=Math.cos(i),c=-Math.sin(i);if(T.firstPerson||T.ads)ft.position.set(T.pos.x+a*o,T.pos.y+r,T.pos.z+c*o),ft.rotation.set(T.pitch,i,-T.lean*.12,"YXZ");else{let l=(T.lean===-1?-.58:.58)+o*.5,h=T.parachute?6.5:3.1;Th.set(T.pos.x+a*l,T.pos.y+r+.12,T.pos.z+c*l);let u=Math.cos(T.pitch),d=Math.sin(T.pitch);wh.set(Math.sin(i)*u,-d,Math.cos(i)*u).normalize();let f=Gt.collider.raycastWorld(Th,wh,h,F_),m=f?Math.max(.45,f.distance-.25):h;ft.position.copy(Th).addScaledVector(wh,m),ft.rotation.set(T.pitch,i,0,"YXZ")}}function H_(s){let e=Fl(T.pos.x,T.pos.y,T.pos.z);le("hudLocation").textContent=e,le("radarLoc").textContent=e,le("hudPerf").textContent=`${mi.fps} FPS \xB7 ${s.calls} DC`,le("hpBar").style.width=`${Math.max(0,T.hp)}%`,le("hpVal").textContent=String(Math.round(T.hp)),le("armorBar").style.width=`${Math.max(0,T.armor)}%`,le("armorVal").textContent=String(Math.round(T.armor)),le("hudStance").textContent=T.vehicle?`${T.vehicle.spec.name}`:`${T.parachute?"\u4F1E\u964D":T.crouch?"\u8E72\u59FF":T.inWater?"\u6D89\u6C34":"\u7AD9\u7ACB"} \xB7 ${T.firstPerson?"1P":"3P"}`;let t=Qe.activeThrowable;if(le("hudThrow").textContent=`${t.name.slice(0,3)} \xD7${Qe.throwableCounts[t.id]} | \u4FEE\u590D \xD7${Qe.medkits}`,T.vehicle){let l=T.vehicle,h=Math.round(l.speed*3.6);le("hudWeaponName").textContent=l.spec.name,le("hudWeaponMeta").textContent=`\u6D77\u62D4 ${Math.round(l.pos.y)}m \xB7 \u88C5\u7532 ${Math.round(l.hp)}/${l.maxHp}`,le("hudAmmo").innerHTML=`${h} <span>km/h</span>`}else{let l=Qe.activeDef,h=Qe.activeState;le("hudWeaponName").textContent=l.name,le("hudWeaponMeta").textContent=`${l.caliber} \xB7 ${Qe.reloading?"\u6362\u5F39\u4E2D\u2026":h.auto?"\u5168\u81EA\u52A8":"\u5355\u53D1"} \xB7 ${l.optic.toUpperCase()}`,le("hudAmmo").innerHTML=`${h.ammo} <span>/ ${h.reserve}</span>`,document.querySelectorAll("[data-slot]").forEach(u=>{u.classList.toggle("active",Number(u.dataset.slot)===l.slot)})}if(dt.mode==="pubg"){let l=dt.bots.filter(h=>h.alive).length+(T.alive?1:0);le("hudModeStats").textContent=`PUBG \u7F29\u5708\u7B2C${dt.zonePhase}\u9636 \xB7 \u5B58\u6D3B ${l} \xB7 \u6DD8\u6C70 ${T.kills}`}else if(dt.mode==="pve"){let l=dt.bots.filter(h=>h.alive&&h.team==="synth").length+dt.pveRemaining;le("hudModeStats").textContent=`L4D2 \u667A\u68B0\u72C2\u6F6E \u7B2C${dt.pveWave}\u6CE2 \xB7 \u6B8B\u4F59 ${l} \xB7 \u6DD8\u6C70 ${T.kills}`}else le("hudModeStats").textContent=`\u6C99\u76D2\u6F14\u8BAD \xB7 \u6DD8\u6C70 ${T.kills} \xB7 \u7A7F\u73AF ${dt.ringsCleared}/${dt.stuntRings.length}`;le("hudWanted").textContent=dt.wantedLevel>0?"\u2605".repeat(dt.wantedLevel):"";let n=T.vehicle?null:zn.findNearest(T.pos,7.5);n&&!$i?(le("interactPrompt").textContent=`\u6309 F \u9A7E\u9A76\uFF1A${n.spec.name}`,le("interactPrompt").hidden=!1):le("interactPrompt").hidden=!0;let i=T.pos.x+_t,r=T.pos.z+vt,o=.5+(i-150)/375,a=.5+(r-218)/468.75;le("radarImg").style.transform=`translate(${(-o*100).toFixed(2)}%, ${(-a*100).toFixed(2)}%)`,le("radarPlayer").style.transform=`translate(-50%, -50%) rotate(${(-T.yaw*180/Math.PI).toFixed(1)}deg)`,le("mapPlayerDot").style.left=`${(o*100).toFixed(2)}%`,le("mapPlayerDot").style.top=`${(a*100).toFixed(2)}%`;let c=le("mapZoneRing");if(dt.mode==="pubg"){let l=.5+(dt.zoneCenter.x+_t-150)/375,h=.5+(dt.zoneCenter.z+vt-218)/468.75,u=dt.zoneRadius*2/375*100,d=dt.zoneRadius*2/468.75*100;c.hidden=!1,c.style.left=`${(l*100).toFixed(2)}%`,c.style.top=`${(h*100).toFixed(2)}%`,c.style.width=`${u.toFixed(1)}%`,c.style.height=`${d.toFixed(1)}%`}else c.hidden=!0}function xf(s){requestAnimationFrame(xf);let e=s-uf;uf=s;let t=Math.min(.05,Math.max(.001,e*.001));if(!$i){(Jr||_n.firing)&&Qe?.activeState?.auto&&Ia(),O_(t),z_(t);let i=dt.getCombatActors(T,an.getRemoteActors());Qe.updateViewModel(t,T.firstPerson||T.ads,T.ads,Math.hypot(T.vel.x,T.vel.z)>.3,Math.hypot(T.vel.x,T.vel.z),!!T.vehicle),Qe.update(t,i,r=>{if(r.target.id==="local")Zr(r.rawDamage,r.attackerId,r.point);else if(r.target.avatar&&r.target.id.startsWith("bot_")){let o=dt.damageBot(r.target,r.rawDamage,r.zone,r.attackerId,(a,c,l)=>{c==="local"&&(T.kills++,dt.triggerWanted(1,T.pos),cn.playHitConfirm(l,!0)),Aa(`${c==="local"?T.name:c} ${l?"[\u7206\u5934\u89E3\u6784]":"[\u6570\u5B57\u89E3\u6784]"} ${a.name}`)});r.attackerId==="local"&&(hf(r.zone==="head"),o.eliminated||cn.playHitConfirm(r.zone==="head",!1))}else r.attackerId==="local"&&(hf(r.zone==="head"),cn.playHitConfirm(r.zone==="head",!1),an.sendHit(r.target.id,r.rawDamage,r.zone,r.weaponId))},r=>{for(let o of i){if(!o.alive)continue;let a=o.pos.distanceTo(r.pos);if(a<r.def.radius){let c=r.def.damage*(1-a/r.def.radius);o.id==="local"?Zr(c*.5,"\u8109\u51B2\u624B\u96F7",r.pos):o.id.startsWith("bot_")&&dt.damageBot(o,c,"torso",r.ownerId,(l,h)=>{h==="local"&&T.kills++,Aa(`${T.name} [\u8109\u51B2\u7206\u7834] ${l.name}`)})}}}),dt.update(t,T,an.getRemoteActors(),{onNotice:Pt,onZoneDamage:r=>Zr(r,"\u7535\u78C1\u6F14\u8BAD\u5708",T.pos),onAirdropLoot:()=>{T.armor=100,Pt("\u7A7A\u6295\u7BB1\u5DF2\u641C\u522E\uFF1A\u5168\u5F39\u836F + \u4E09\u7EA7\u62A4\u7532\u6EE1\u5145\uFF01")},onPlayerDamaged:(r,o,a)=>Zr(r,o,a),onSquadRevive:r=>{T.downed=!1,T.hp=75,Pt(`${r} \u5DF2\u5B8C\u6210\u6218\u672F\u6570\u5B57\u590D\u82CF\u6551\u63F4\uFF01`)},onBotEliminated:(r,o)=>Aa(`${o} [\u6570\u5B57\u89E3\u6784] ${r.name}`),onVictory:r=>Pt(r,6e3)}),an.update(t,{x:T.pos.x,y:T.pos.y,z:T.pos.z,yaw:T.yaw,pitch:T.pitch,speed:Math.hypot(T.vel.x,T.vel.z),crouch:T.crouch,lean:T.lean,parachute:T.parachute,weaponId:Qe.activeId,vehicleId:T.vehicle?.id||null,hp:T.hp,alive:T.alive,mode:dt.mode})}Yi.update(t),Ra>0&&(Ra-=t,Ra<=0&&le("hitMarker").classList.remove("show")),T.damageFlash>0&&(T.damageFlash=Math.max(0,T.damageFlash-t*2.8),Ta&&(Ta.uniforms.uDamageFlash.value=T.damageFlash)),An.update(ft.position,t,!1),Gt.update(ft,s,t,mi);let n;Ta&&mi.usePost&&ft.position.y<1400?n=Ta.render(On,ft):(en.render(On,ft),n={calls:en.info.render.calls,triangles:en.info.render.triangles}),Ch=n,mi.tick(e,s),Ah+=t,Ah>=.12&&(Ah=0,H_(n))}async function k_(){let s=le("splashBar"),e=le("splashMsg");await Gt.load((i,r)=>{s.style.width=`${i}%`,e.textContent=r}),Qe=new Ma(On,ft,Gt.collider,Yi,cn,Gt.pond),zn=new Ea(On,Gt.collider,Gt.pond,Yi),zn.spawnDefaults(),dt=new Sa(On,Gt.collider,Qe,Yi,cn);let t=ur.has("bots")?Number(ur.get("bots")):12;le("optBots").value=String(t),dt.configureMode(dr,t,"standard",T.pos),an=new ba(On,{onStatus:i=>{le("hudNet").textContent=i},onRosterChange:i=>{le("hudNet").textContent=`\u623F\u95F4 ${an.roomId} \xB7 ${i}\u4EBA\u5728\u7EBF`},onRemoteFire:i=>{Qe.spawnExternalShot(i.id,"alpha",i.weaponId,new C(i.origin.x,i.origin.y,i.origin.z),new C(i.dir.x,i.dir.y,i.dir.z),ft.position)},onLocalHit:i=>Zr(i.damage,i.attackerName||"\u8054\u673A\u7279\u52E4",T.pos),onNotice:Pt});let n=ur.get("room")||"sdz-main";le("optRoom").value=n,an.connect(n,T.name),$r(0),le("splash").classList.add("hidden"),setTimeout(()=>{le("splash").style.display="none"},400),window.__SDZGTA__={version:"1.0.0",gpuRenderer:Rh,isSoftwareGpu:Kr,isMobile:pr,ready:!0,waitInteriors:()=>Gt.interiorsReady,teleportStop:i=>$r(i),setPose:(i,r,o,a=0,c=0)=>{T.vehicle&&fr(!1),T.pos.copy(je(i,r,o)),T.yaw=a,T.pitch=c,T.vel.set(0,0,0),T.grounded=!0,T.parachute=!1,le("noticeToast").hidden=!0,An.update(T.pos,0,!0)},setView:({firstPerson:i,ads:r,weaponId:o})=>{o&&(Qe.equip(o),on.setWeapon(o)),typeof i=="boolean"&&(T.firstPerson=i),typeof r=="boolean"&&(T.ads=r)},setMode:(i,r=12)=>{dr=i,dt.configureMode(i,r,"standard",T.pos)},setWeather:i=>{An.applyPreset(i),le("btnWeather").textContent=An.currentPreset.label.split(" \xB7 ")[0]},setTouchHud:i=>_n.setEnabled(!!i),deployVehicle:i=>gf(i),exitVehicle:()=>fr(!0),fire:()=>Ia(),throwGrenade:()=>Lh(),toggleMap:()=>Zi("mapModal"),closeModals:()=>gi(),triggerDemoDeconstruct:()=>{let i=new C(-Math.sin(T.yaw),0,-Math.cos(T.yaw)),r=T.pos.clone().addScaledVector(i,5.5);Yi.spawnDigitalDeconstruct(r,3729663),Yi.spawnExplosion(r,4)},getMetrics:()=>({gpuRenderer:Rh,fps:mi.fps,emaMs:Number(mi.emaMs.toFixed(2)),dpr:mi.scale,drawCalls:Ch.calls,triangles:Ch.triangles,interiorsLoaded:Gt.interiorsLoaded,interiorDrawCalls:Gt.stats.interiorDrawCalls,portalCuts:Gt.stats.portalCuts,colliderFaces:Gt.collider.faceCount,mode:dt.mode,weather:An.currentPreset.id,pos:{x:+T.pos.x.toFixed(2),y:+T.pos.y.toFixed(2),z:+T.pos.z.toFixed(2)},sitePos:{x:+(T.pos.x+_t).toFixed(2),y:+(T.pos.z+vt).toFixed(2),z:+T.pos.y.toFixed(2)},area:Fl(T.pos.x,T.pos.y,T.pos.z),hp:T.hp,armor:T.armor,kills:T.kills,weapon:Qe.activeId,ammo:Qe.activeState.ammo,vehicle:T.vehicle?.type||null,botsAlive:dt.bots.filter(i=>i.alive).length,peersConnected:an.peers.size,wsConnected:an.connected,touchEnabled:_n.enabled})},requestAnimationFrame(xf)}k_().catch(s=>{console.error("[SDZGTA] Boot failed:",s),le("splashMsg").textContent=`\u542F\u52A8\u5931\u8D25\uFF1A${s.message}`});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
